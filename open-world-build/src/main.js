import * as THREE from 'three';
import { createNYCTextures } from './textures.js';
import { sampleWorldHeight, getDistrictAt, WATER_Y } from './worldMap.js';
import { buildNYCWorld } from './cityBuilder.js';
import { createLivingCity } from './livingCity.js';
import { createAtmosphereAndAudio } from './atmosphereAudio.js';
import { createCharacterMesh, createPlayerCar } from './characters.js';
import { CHAPTERS, CLUES, HYPOTHESES, ENDINGS } from './campaignData.js';
import { createUISystems } from './uiSystems.js';

// =========================================================================
// SCHREBA 3D NEW YORK — «ТЕНЬ НАД ГУДЗОНОМ»
// =========================================================================

const NYC_SAVE_KEY = 'schreba_nyc_save_v1';
const MAIN_SAVE_KEY = 'schreba_progress_v1';

function awardMainGameRewards(coinsDelta, xpDelta) {
  try {
    const raw = localStorage.getItem(MAIN_SAVE_KEY);
    const data = raw ? JSON.parse(raw) : {};
    data.coins = (Number(data.coins) || 0) + coinsDelta;
    if (!data.seasonPass || typeof data.seasonPass !== 'object') {
      data.seasonPass = { season: 1, xp: 0, claimedFree: {}, claimedPrem: {} };
    }
    data.seasonPass.xp = (Number(data.seasonPass.xp) || 0) + xpDelta;
    localStorage.setItem(MAIN_SAVE_KEY, JSON.stringify(data));
  } catch (_) {}
}

function defaultState() {
  return {
    chapterId: 1,
    maxUnlockedChapter: 1,
    completed: false,
    freeRoam: false,
    clues: {},
    hypotheses: {},
    trust: { clara: 0, callahan: 0, eddie: 0, nora: 0 },
    flags: {},
    sms: [
      {
        id: 1,
        from: 'clara',
        text: 'Мейсон, я жду сигнала у DUMBO. Осмотри набережную у Бруклинского моста — полиция пропустила главную зацепку.',
        ch: 1,
        unread: true
      }
    ],
    dialogueLog: []
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(NYC_SAVE_KEY);
    if (!raw) return defaultState();
    const d = JSON.parse(raw);
    const base = defaultState();
    return {
      ...base,
      ...d,
      clues: d.clues || {},
      hypotheses: d.hypotheses || {},
      trust: { ...base.trust, ...(d.trust || {}) },
      flags: d.flags || {},
      sms: Array.isArray(d.sms) ? d.sms : base.sms,
      dialogueLog: Array.isArray(d.dialogueLog) ? d.dialogueLog : []
    };
  } catch (_) {
    return defaultState();
  }
}

function boot() {
  const wrap = document.getElementById('worldCanvasWrap');
  if (!wrap) return;
  const $ = (id) => document.getElementById(id);

  // ---- Renderer & Scene ----
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth <= 860;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  wrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.25, 1650);

  // ---- Build 5-Borough NYC, Living Traffic & Weather/Audio ----
  const textures = createNYCTextures();
  const worldRefs = buildNYCWorld(scene, textures);
  const livingCity = createLivingCity(scene, textures);
  const atmo = createAtmosphereAndAudio(scene, worldRefs);

  // ---- Player (Mason Reed) + Undercover NYC Sedan ----
  const mason = createCharacterMesh('mason', false);
  scene.add(mason.root);
  const playerCar = createPlayerCar();
  scene.add(playerCar);

  const player = {
    pos: new THREE.Vector3(288, 0, 235),
    yaw: -1.55,
    pitch: -0.14,
    camMode: '3p', // '3p' | '1p'
    inCar: false,
    onFerry: false,
    moving: false,
    sprint: false
  };

  // ---- Campaign State & Dynamic Chapter Objects ----
  const state = loadState();
  const urlParams = new URLSearchParams(window.location.search);
  const mpEnabled = urlParams.get('mp') === 'host' || urlParams.get('mp') === 'join';
  const mpCode = (urlParams.get('code') || '').replace(/\D/g, '').slice(0, 4);
  const mpNick = (urlParams.get('nick') || 'Игрок').slice(0, 16);
  if (mpEnabled) {
    state.freeRoam = true;
    const mpBanner = $('mpBanner');
    if (mpBanner) {
      mpBanner.classList.add('open');
      $('mpCodeTag').textContent = '#' + (mpCode || '0000');
      $('mpModeTag').textContent = '3D NYC ОНЛАЙН';
      $('mpStatusText').textContent = 'Свободный Нью-Йорк (' + mpNick + ')';
      $('mpDot')?.classList.add('ok');
    }
  }

  function saveGame() {
    try {
      localStorage.setItem(NYC_SAVE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  const chapterGroup = new THREE.Group();
  scene.add(chapterGroup);

  let activeChapter = null;
  let chapterStep = {
    collected: {},
    interactables: [], // { id, label, x, z, radius, mesh, done, onInteract }
    npcs: [],          // { id, actor, x, z, yaw }
    courier: null,     // { actor, pathIdx, pos, distWarning }
    guardBeam: null,
    midCallTriggered: false,
    chaseTimer: 0,
    chaseCpIdx: 0,
    stealthAlert: 0,
    ferryDone: false,
    gridDone: false
  };

  function clearChapterObjects() {
    while (chapterGroup.children.length) {
      chapterGroup.remove(chapterGroup.children[0]);
    }
    chapterStep = {
      collected: {},
      interactables: [],
      npcs: [],
      courier: null,
      guardBeam: null,
      midCallTriggered: false,
      chaseTimer: 0,
      chaseCpIdx: 0,
      stealthAlert: 0,
      ferryDone: false,
      gridDone: false
    };
    player.onFerry = false;
    livingCity.ferryState.controlledByChapter = false;
    $('mechanicMeter').classList.remove('open');
  }

  function createBeaconMarker(x, z, color = '#facc15', height = 18) {
    const g = new THREE.Group();
    const h = sampleWorldHeight(x, z);
    const y = h.onLand ? h.y : 0;
    g.position.set(x, y, z);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.55, 24),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.14;
    g.add(ring);

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.7, height, 10, 1, true),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
    );
    beam.position.y = height * 0.5;
    g.add(beam);

    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.65, 0),
      new THREE.MeshBasicMaterial({ color })
    );
    orb.position.y = 1.85;
    g.add(orb);

    chapterGroup.add(g);
    return { g, orb, ring };
  }

  function addChapterNPC(charId, x, z, yaw = 0) {
    const actor = createCharacterMesh(charId, true);
    const h = sampleWorldHeight(x, z);
    actor.root.position.set(x, h.onLand ? h.y : 0, z);
    actor.root.rotation.y = yaw;
    chapterGroup.add(actor.root);
    chapterStep.npcs.push({ id: charId, actor, x, z, yaw });
    return actor;
  }

  function grantClue(clueId) {
    if (!clueId || !CLUES[clueId]) return;
    if (!state.clues[clueId]) {
      state.clues[clueId] = true;
      atmo.audio.playSfx('clue');
      ui.showToast('🔎 Улика добавлена на Доску [B]: ' + CLUES[clueId].title, 3800);
      ui.updateBadges();
      saveGame();
    }
  }

  function applyTrust(deltaMap) {
    const msgs = [];
    for (const [k, v] of Object.entries(deltaMap)) {
      state.trust[k] = Math.max(-3, Math.min(5, (state.trust[k] || 0) + v));
      const names = { clara: 'Клара', callahan: 'Каллахан', eddie: 'Эдди', nora: 'Нора' };
      msgs.push(`${names[k] || k} ${v > 0 ? '+' + v : v}`);
    }
    if (msgs.length) ui.showToast('Доверие: ' + msgs.join(' • '), 2600);
    saveGame();
  }

  function getActiveObjectivePos() {
    if (state.freeRoam) return null;
    if (chapterStep.courier && !chapterStep.courier.done) {
      return { x: chapterStep.courier.pos.x, z: chapterStep.courier.pos.z };
    }
    for (const it of chapterStep.interactables) {
      if (!it.done) return { x: it.x, z: it.z };
    }
    return null;
  }

  // ---- UI Systems Instance ----
  const ui = createUISystems(state, {
    audioSfx: (type) => atmo.audio.playSfx(type),
    applyTrust,
    saveGame,
    getPlayerPos: () => player.pos,
    getActiveObjectivePos,
    setWeather: (key) => atmo.setPreset(key),
    fastTravel: (x, z, name) => {
      const h = sampleWorldHeight(x, z);
      player.pos.set(x, h.onLand ? h.y : 0, z);
      player.onFerry = false;
      ui.showToast('📍 Перемещение: ' + name);
    },
    startChapter: (id) => startChapter(id)
  });

  function updateObjectiveHUD(title, desc) {
    $('hudChapterTitle').textContent = title;
    $('hudObjectiveDesc').textContent = desc;
  }

  function setCarMode(enable) {
    if (player.onFerry) {
      player.inCar = false;
      playerCar.visible = false;
      mason.root.visible = player.camMode === '3p';
      return;
    }
    player.inCar = !!enable;
    playerCar.visible = player.inCar;
    mason.root.visible = !player.inCar && player.camMode === '3p';
    const btnCar = $('btnToggleCar');
    if (btnCar) btnCar.textContent = player.inCar ? '🚶 Выйти [F]' : '🚕 Машина [F]';
  }

  function completeChapter(ch) {
    awardMainGameRewards(250, 180);
    ui.showToast(`✅ ${ch.title} пройдена! +250 монет • +180 XP Пропуска`, 3800);
    if (ch.smsAfter) ui.addSms(ch.smsAfter.from, ch.smsAfter.text);

    const nextId = ch.id + 1;
    if (nextId <= CHAPTERS.length) {
      state.chapterId = nextId;
      state.maxUnlockedChapter = Math.max(state.maxUnlockedChapter, nextId);
      saveGame();
      setTimeout(() => startChapter(nextId), 1100);
    } else {
      state.completed = true;
      state.freeRoam = true;
      saveGame();
    }
  }

  // ---- Dynamic Traitor Determination (Act IV Chapter 10) ----
  function resolveTraitor() {
    // If player pressured Nora or has lower trust with Nora than Clara -> Nora leaked routes;
    // Otherwise Clara cut a desperate side-deal to get her father's case files!
    const noraTrust = state.trust.nora || 0;
    const claraTrust = state.trust.clara || 0;
    if (state.flags.noraTone === 'pressure' || noraTrust <= claraTrust) {
      state.flags.traitorId = 'nora';
      return 'nora';
    }
    state.flags.traitorId = 'clara';
    return 'clara';
  }

  // ---- Final 3 Endings Resolver (Act V Chapter 13) ----
  function computeEnding(finalChoice) {
    const hyps = Object.keys(state.hypotheses).length;
    const totalTrust = (state.trust.clara || 0) + (state.trust.callahan || 0) + (state.trust.eddie || 0) + (state.trust.nora || 0);
    if (finalChoice === 'deal' || state.flags.crossDeal) {
      return 'quiet_deal';
    }
    if (finalChoice === 'expose' && (totalTrust >= 2 || hyps >= 2 || state.flags.savedAlly)) {
      return 'clean_light';
    }
    return 'ash_in_bay';
  }

  // ---- Start Any Chapter (1..13) ----
  function startChapter(chapterId) {
    clearChapterObjects();
    const ch = CHAPTERS.find((c) => c.id === chapterId) || CHAPTERS[0];
    activeChapter = ch;
    state.chapterId = ch.id;
    state.freeRoam = false;
    state.maxUnlockedChapter = Math.max(state.maxUnlockedChapter, ch.id);
    saveGame();

    atmo.setPreset(ch.weather);
    const sh = sampleWorldHeight(ch.spawn.x, ch.spawn.z);
    player.pos.set(ch.spawn.x, sh.onLand ? sh.y : 0, ch.spawn.z);
    player.yaw = ch.spawn.yaw || 0;
    setCarMode(!!ch.autoCar);

    updateObjectiveHUD(`${ch.act} • ${ch.title}`, ch.objective);
    ui.updateBadges();

    // ---- Setup Chapter-Specific Gameplay Mechanics ----
    if (ch.mechanic === 'inspect_clues') {
      let found = 0;
      ch.targets.forEach((tg) => {
        const mk = createBeaconMarker(tg.x, tg.z, tg.color, 14);
        const item = {
          id: tg.id,
          label: 'Осмотреть: ' + tg.label,
          x: tg.x,
          z: tg.z,
          radius: 7,
          mesh: mk.g,
          done: false,
          onInteract() {
            this.done = true;
            this.mesh.visible = false;
            grantClue(tg.clueId);
            found++;
            updateObjectiveHUD(`${ch.act} • ${ch.title}`, `Найдено улик у Бруклинского моста: ${found}/${ch.targets.length}`);
            if (found >= ch.targets.length) {
              ui.showDialogue(ch.outroDialogue, () => completeChapter(ch));
            }
          }
        };
        chapterStep.interactables.push(item);
      });
      if (ch.introCall) {
        setTimeout(() => ui.triggerIncomingCall(ch.introCall), 900);
      }
    } else if (ch.mechanic === 'stealth_keypad') {
      // Rotating guard spotlight patrolling in front of DUMBO port archive
      const beam = new THREE.Mesh(
        new THREE.ConeGeometry(8, 22, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })
      );
      beam.position.set(ch.guardPatrol.cx, 2.2, ch.guardPatrol.cz);
      beam.rotation.x = Math.PI / 2;
      chapterGroup.add(beam);
      chapterStep.guardBeam = { mesh: beam, cx: ch.guardPatrol.cx, cz: ch.guardPatrol.cz, angle: 0 };

      const mk = createBeaconMarker(ch.target.x, ch.target.z, ch.target.color, 15);
      chapterStep.interactables.push({
        id: 'archive_door',
        label: 'Взломать кодовый замок архива',
        x: ch.target.x,
        z: ch.target.z,
        radius: 7,
        mesh: mk.g,
        done: false,
        onInteract() {
          ui.openKeypadMinigame(ch.keypadCode, ch.keypadHint, () => {
            this.done = true;
            this.mesh.visible = false;
            grantClue(ch.rewardClue);
            ui.showDialogue(ch.outroDialogue, () => completeChapter(ch));
          });
        }
      });
    } else if (ch.mechanic === 'dialogue_vetting') {
      addChapterNPC('callahan', ch.npcs[0].x, ch.npcs[0].z, ch.npcs[0].yaw);
      addChapterNPC('clara', ch.npcs[1].x, ch.npcs[1].z, ch.npcs[1].yaw);
      const mk1 = createBeaconMarker(ch.npcs[0].x, ch.npcs[0].z, '#c084fc', 14);
      const mk2 = createBeaconMarker(ch.npcs[1].x, ch.npcs[1].z, '#fb7185', 14);
      mk2.g.visible = false;

      const step2 = {
        id: 'talk_clara',
        label: 'Поговорить с Кларой Вэнс',
        x: ch.npcs[1].x,
        z: ch.npcs[1].z,
        radius: 8,
        mesh: mk2.g,
        done: true, // unlocked after Callahan
        onInteract() {
          this.done = true;
          this.mesh.visible = false;
          ui.showDialogue(ch.dialogue2, () => {
            grantClue(ch.rewardClue);
            completeChapter(ch);
          });
        }
      };

      const step1 = {
        id: 'talk_callahan',
        label: 'Поговорить с детективом Каллаханом',
        x: ch.npcs[0].x,
        z: ch.npcs[0].z,
        radius: 8,
        mesh: mk1.g,
        done: false,
        onInteract() {
          this.done = true;
          this.mesh.visible = false;
          ui.showDialogue(ch.dialogue1, () => {
            step2.done = false;
            mk2.g.visible = true;
            updateObjectiveHUD(`${ch.act} • ${ch.title}`, 'Встреться с журналисткой Кларой Вэнс в южной части Променада [E]');
          });
        }
      };
      chapterStep.interactables.push(step1, step2);
    } else if (ch.mechanic === 'tail_courier') {
      const cActor = addChapterNPC('courier', ch.courierPath[0].x, ch.courierPath[0].z, Math.PI);
      chapterStep.courier = {
        actor: cActor,
        path: ch.courierPath,
        idx: 1,
        pos: new THREE.Vector3(ch.courierPath[0].x, 0, ch.courierPath[0].z),
        done: false
      };
      addChapterNPC('nora', ch.noraPos.x, ch.noraPos.z, -Math.PI / 2);
      const mkNora = createBeaconMarker(ch.noraPos.x, ch.noraPos.z, '#22d3ee', 14);
      mkNora.g.visible = false;
      chapterStep.interactables.push({
        id: 'talk_nora',
        label: 'Переговоры с Норой Чэнь',
        x: ch.noraPos.x,
        z: ch.noraPos.z,
        radius: 8,
        mesh: mkNora.g,
        done: true,
        onInteract() {
          this.done = true;
          this.mesh.visible = false;
          grantClue(ch.rewardClue);
          ui.showDialogue(ch.outroDialogue, () => completeChapter(ch));
        }
      });
      $('mechanicMeter').classList.add('open');
    } else if (ch.mechanic === 'grid_blackout') {
      const mkPanel = createBeaconMarker(ch.panelPos.x, ch.panelPos.z, '#22d3ee', 16);
      const mkCross = createBeaconMarker(ch.crossPos.x, ch.crossPos.z, '#f59e0b', 18);
      mkCross.g.visible = false;
      const crossActor = addChapterNPC('cross', ch.crossPos.x, ch.crossPos.z, 0);
      crossActor.root.visible = false;

      const stepCross = {
        id: 'meet_cross',
        label: 'Подойти к Виктору Кроссу в темноте',
        x: ch.crossPos.x,
        z: ch.crossPos.z,
        radius: 9,
        mesh: mkCross.g,
        done: true,
        onInteract() {
          this.done = true;
          this.mesh.visible = false;
          grantClue(ch.rewardClue);
          ui.showDialogue(ch.outroDialogue, () => completeChapter(ch));
        }
      };
      const stepPanel = {
        id: 'grid_panel',
        label: 'Вскрыть щиток энергосети Таймс-сквер',
        x: ch.panelPos.x,
        z: ch.panelPos.z,
        radius: 8,
        mesh: mkPanel.g,
        done: false,
        onInteract() {
          ui.openPowerGridMinigame(() => {
            this.done = true;
            this.mesh.visible = false;
            // TRIGGER DRAMATIC TIMES SQUARE BLACKOUT!
            atmo.setPreset('blackout_night');
            atmo.audio.playSfx('thunder');
            ui.showToast('⚡ ВНЕЗАПНЫЙ БЛЭКАУТ НА ТАЙМС-СКВЕР! Прорвись к источнику сигнала!', 4200);
            crossActor.root.visible = true;
            mkCross.g.visible = true;
            stepCross.done = false;
            updateObjectiveHUD(`${ch.act} • Блэкаут!`, 'Проберись через погасшую Таймс-сквер к Виктору Кроссу [E]');
          });
        }
      };
      chapterStep.interactables.push(stepPanel, stepCross);
    } else if (ch.mechanic === 'bridge_blackmail') {
      const mk = createBeaconMarker(ch.target.x, ch.target.z, ch.target.color, 20);
      chapterStep.interactables.push({
        id: 'lic_arrival',
        label: 'Въехать в Лонг-Айленд-Сити',
        x: ch.target.x,
        z: ch.target.z,
        radius: 16,
        mesh: mk.g,
        done: false,
        onInteract() {
          this.done = true;
          this.mesh.visible = false;
          ui.showDialogue(ch.outroDialogue, () => completeChapter(ch));
        }
      });
    } else if (ch.mechanic === 'triangulate_board') {
      let scanned = 0;
      ch.targets.forEach((tg) => {
        const mk = createBeaconMarker(tg.x, tg.z, tg.color, 16);
        chapterStep.interactables.push({
          id: tg.id,
          label: 'Снять координаты: ' + tg.label,
          x: tg.x,
          z: tg.z,
          radius: 8,
          mesh: mk.g,
          done: false,
          onInteract() {
            this.done = true;
            this.mesh.visible = false;
            atmo.audio.playSfx('clue');
            scanned++;
            updateObjectiveHUD(`${ch.act} • ${ch.title}`, `Триангуляция вокруг Unisphere: ${scanned}/${ch.targets.length}`);
            if (scanned >= ch.targets.length) {
              grantClue(ch.rewardClue);
              ui.showDialogue(ch.outroDialogue, () => completeChapter(ch));
            }
          }
        });
      });
    } else if (ch.mechanic === 'bronx_chase') {
      chapterStep.chaseTimer = ch.timeLimit;
      chapterStep.chaseCpIdx = 0;
      addChapterNPC('eddie', ch.eddiePos.x, ch.eddiePos.z, -Math.PI / 2);
      const cpMarkers = ch.checkpoints.map((cp, idx) => {
        const mk = createBeaconMarker(cp.x, cp.z, idx === ch.checkpoints.length - 1 ? '#4ade80' : '#c084fc', 22);
        mk.g.visible = idx === 0;
        return mk;
      });
      ch.checkpoints.forEach((cp, idx) => {
        chapterStep.interactables.push({
          id: 'bx_cp_' + idx,
          label: cp.label,
          x: cp.x,
          z: cp.z,
          radius: 14,
          mesh: cpMarkers[idx].g,
          done: idx !== 0,
          autoTrigger: idx < ch.checkpoints.length - 1,
          onInteract() {
            this.done = true;
            this.mesh.visible = false;
            if (idx < ch.checkpoints.length - 1) {
              atmo.audio.playSfx('click');
              const nxt = chapterStep.interactables[idx + 1];
              nxt.done = false;
              nxt.mesh.visible = true;
              ui.showToast('🚇 Пройдено: ' + cp.label + ' — жми к депо Эдди!');
            } else {
              $('mechanicMeter').classList.remove('open');
              setCarMode(false);
              ui.showDialogue(ch.outroDialogue, () => completeChapter(ch));
            }
          }
        });
      });
      $('mechanicMeter').classList.add('open');
    } else if (ch.mechanic === 'ferry_interrogation') {
      // Place Mason & Witness Ross directly aboard the live Staten Island Ferry crossing Upper NY Bay past Statue of Liberty!
      setCarMode(false);
      player.onFerry = true;
      livingCity.ferryState.controlledByChapter = true;
      livingCity.ferryState.t = 0.08;
      const rossActor = createCharacterMesh('witness', true);
      chapterGroup.add(rossActor.root);
      chapterStep.npcs.push({ id: 'witness', actor: rossActor, onFerryOffset: new THREE.Vector3(0, 7.1, 7) });
      chapterStep.interactables.push({
        id: 'interrogate_ross',
        label: 'Допросить диспетчера Росса на палубе',
        x: 0,
        z: 0,
        radius: 12,
        onFerry: true,
        done: false,
        onInteract() {
          this.done = true;
          ui.showDialogue(ch.dialogue, () => {
            grantClue(ch.rewardClue);
            player.onFerry = false;
            livingCity.ferryState.controlledByChapter = false;
            completeChapter(ch);
          });
        }
      });
      ui.showToast('⛴️ Паром отходит в грозу мимо Статуи Свободы! Подойди к Россу [E]', 4000);
    } else if (ch.mechanic === 'lighthouse_ambush') {
      const mk1 = createBeaconMarker(ch.targets[0].x, ch.targets[0].z, ch.targets[0].color, 18);
      const mk2 = createBeaconMarker(ch.targets[1].x, ch.targets[1].z, ch.targets[1].color, 20);
      mk2.g.visible = false;

      const traitorId = resolveTraitor();
      const traitorActor = addChapterNPC(traitorId, ch.targets[1].x, ch.targets[1].z, Math.PI / 2);
      traitorActor.root.visible = false;

      const step2 = {
        id: 'lh_reveal',
        label: 'Выйти к лучу маяка',
        x: ch.targets[1].x,
        z: ch.targets[1].z,
        radius: 10,
        mesh: mk2.g,
        done: true,
        onInteract() {
          this.done = true;
          this.mesh.visible = false;
          const revealDialogue = traitorId === 'nora'
            ? [
                { who: 'Нора Чэнь', charId: 'nora', text: 'Не делай резких движений, Мейсон. Ты сам выбрал угрозы вместо доверия в Сохо. Виктор Кросс предложил чистый выход — и я передала ему твои координаты.' },
                { who: 'Мейсон Рид', charId: 'mason', text: 'Так это ты велела Россу утопить контейнер?! Кросс уничтожит весь город ради этих бумаг!' },
                { who: 'Нора Чэнь', charId: 'nora', text: '...Чёрт. В реестре действительно код полного блэкаута пяти боро — он мне соврал! Уходи к мосту Джорджа Вашингтона, я задержу его охрану!' }
              ]
            : [
                { who: 'Клара Вэнс', charId: 'clara', text: 'Прости, Мейсон... Ты не доверял мне, а Кросс пообещал отдать архив по пожару дома моего отца в обмен на время твоего парома.' },
                { who: 'Мейсон Рид', charId: 'mason', text: 'Клара?! Он использует твою боль, чтобы закрыть дело и запустить блэкаут — и в этом контейнере доказательство, что Дэвид пытался нас спасти!' },
                { who: 'Клара Вэнс', charId: 'clara', text: 'Боже... Что я наделала. Забирай реестр и гони на мост Джорджа Вашингтона! Я исправлю это — я солью материалы в эфир!' }
              ];
          ui.showDialogue(revealDialogue, () => completeChapter(ch));
        }
      };

      const step1 = {
        id: 'sunk_container',
        label: 'Поднять чёрный реестр из контейнера №409',
        x: ch.targets[0].x,
        z: ch.targets[0].z,
        radius: 10,
        mesh: mk1.g,
        done: false,
        onInteract() {
          this.done = true;
          this.mesh.visible = false;
          grantClue(ch.targets[0].clueId);
          ui.showToast('🚨 ЗАСАДА! Кто-то из команды стоит у маяка Статен-Айленда!', 3800);
          traitorActor.root.visible = true;
          mk2.g.visible = true;
          step2.done = false;
          updateObjectiveHUD(`${ch.act} • Разоблачение`, 'Прорвись к маяку Статен-Айленда и узнай, кто предал команду [E]');
        }
      };
      chapterStep.interactables.push(step1, step2);
    } else if (ch.mechanic === 'gwb_pursuit') {
      const mk = createBeaconMarker(ch.target.x, ch.target.z, ch.target.color, 24);
      chapterStep.interactables.push({
        id: 'gwb_relay',
        label: 'Отключить мобильный ретранслятор Кросса',
        x: ch.target.x,
        z: ch.target.z,
        radius: 13,
        mesh: mk.g,
        done: false,
        onInteract() {
          this.done = true;
          this.mesh.visible = false;
          atmo.audio.playSfx('clue');
          setCarMode(false);
          ui.showDialogue(ch.outroDialogue, () => completeChapter(ch));
        }
      });
    } else if (ch.mechanic === 'park_choice') {
      addChapterNPC('eddie', ch.choiceA.x, ch.choiceA.z, 0);
      addChapterNPC('courier', ch.choiceB.x, ch.choiceB.z, -1.2);
      const mkA = createBeaconMarker(ch.choiceA.x, ch.choiceA.z, ch.choiceA.color, 18);
      const mkB = createBeaconMarker(ch.choiceB.x, ch.choiceB.z, ch.choiceB.color, 18);

      const finishChoice = (savedAlly) => {
        chapterStep.interactables.forEach((i) => { i.done = true; if (i.mesh) i.mesh.visible = false; });
        state.flags.savedAlly = savedAlly;
        if (savedAlly) {
          applyTrust({ eddie: +2, callahan: +1 });
          ui.showDialogue(ch.dialogueA, () => completeChapter(ch));
        } else {
          grantClue('david_case');
          applyTrust({ eddie: -2 });
          ui.showDialogue(ch.dialogueB, () => completeChapter(ch));
        }
      };

      chapterStep.interactables.push(
        { id: 'save_eddie', label: ch.choiceA.label, x: ch.choiceA.x, z: ch.choiceA.z, radius: 9, mesh: mkA.g, done: false, onInteract: () => finishChoice(true) },
        { id: 'get_case', label: ch.choiceB.label, x: ch.choiceB.x, z: ch.choiceB.z, radius: 9, mesh: mkB.g, done: false, onInteract: () => finishChoice(false) }
      );
    } else if (ch.mechanic === 'fidi_finale') {
      addChapterNPC('cross', ch.crossPos.x, ch.crossPos.z, 0);
      if ((state.trust.callahan || 0) >= 0) addChapterNPC('callahan', ch.crossPos.x - 5, ch.crossPos.z + 3, 0.4);
      if ((state.trust.clara || 0) >= 0) addChapterNPC('clara', ch.crossPos.x + 5, ch.crossPos.z + 3, -0.4);
      const mk = createBeaconMarker(ch.crossPos.x, ch.crossPos.z, '#fde047', 26);

      chapterStep.interactables.push({
        id: 'finale_cross',
        label: 'Финальный разговор с Виктором Кроссом',
        x: ch.crossPos.x,
        z: ch.crossPos.z,
        radius: 10,
        mesh: mk.g,
        done: false,
        onInteract() {
          this.done = true;
          this.mesh.visible = false;
          const hypsCount = Object.keys(state.hypotheses).length;
          const finaleDlg = [
            {
              who: 'Виктор Кросс', charId: 'cross',
              text: 'Вот и рассвет над Гудзоном, Мейсон. Ты прошёл все пять боро, но рука всё ещё на рубильнике у меня. Один шаг — и мы либо уходим из этой истории победителями, либо сгорим вместе.'
            },
            {
              who: 'Мейсон Рид', charId: 'mason',
              text: `Финальное решение (раскрыто гипотез на Доске: ${hypsCount}/${HYPOTHESES.length}):`,
              choices: [
                {
                  label: 'Обнародовать все улики и арестовать Кросса при поддержке команды (Путь «Чистого света»)',
                  reply: { who: 'Виктор Кросс', charId: 'cross', text: 'Ты собрал против меня весь этот город... Что ж, ученик превзошёл наставника.' },
                  flag: { finalPick: 'expose' }
                },
                {
                  label: 'Заключить тихую сделку: отменить блэкаут и освободить Дэвида без суда (Путь «Тихой сделки»)',
                  reply: { who: 'Виктор Кросс', charId: 'cross', text: 'Разумный выбор. Дэвид выйдет через десять минут. А Нью-Йорк будет спать спокойно.' },
                  flag: { finalPick: 'deal' }
                },
                {
                  label: 'Аварийно затопить технический тоннель, чтобы сорвать схему любой ценой (Путь «Пепла»)',
                  reply: { who: 'Виктор Кросс', charId: 'cross', text: 'Безумец! Ты только что похоронил и мои серверы, и следы собственного брата!' },
                  flag: { finalPick: 'flood' }
                }
              ]
            }
          ];
          ui.showDialogue(finaleDlg, () => {
            const endKey = computeEnding(state.flags.finalPick);
            awardMainGameRewards(800, 600);
            state.completed = true;
            state.freeRoam = true;
            saveGame();
            ui.showEndingModal(endKey);
          });
        }
      });
    }
  }

  // ---- Controls (Keyboard, Mouse Drag Look, Touch Joystick & Drag Look) ----
  const keys = {};
  const touchMove = { x: 0, y: 0 };

  window.addEventListener('keydown', (e) => {
    atmo.audio.init();
    keys[e.code] = true;
    if (e.code === 'KeyE' || e.code === 'Space') {
      if (ui.isDialogueOpen()) {
        e.preventDefault();
        ui.advanceDialogue();
      } else if (e.code === 'KeyE') {
        tryInteract();
      }
    } else if (e.code === 'KeyV') {
      toggleCamera();
    } else if (e.code === 'KeyF') {
      setCarMode(!player.inCar);
    } else if (e.code === 'KeyP' || e.code === 'KeyM') {
      if ($('phoneModal')?.classList.contains('open')) ui.closePhone();
      else ui.openPhone(e.code === 'KeyM' ? 'map' : null);
    } else if (e.code === 'KeyB') {
      if ($('boardModal')?.classList.contains('open')) ui.closeEvidenceBoard();
      else ui.openEvidenceBoard();
    } else if (e.code === 'KeyL') {
      ui.openPhone('trust');
    } else if (e.code === 'Escape') {
      const pm = $('pauseModal');
      if (pm?.classList.contains('open')) pm.classList.remove('open');
      else {
        ui.renderPauseModal();
        pm?.classList.add('open');
      }
    }
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });

  // Mouse & Touch Look on 3D Canvas
  let lookActive = false;
  let lookPointerId = null;
  let lastX = 0, lastY = 0;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    atmo.audio.init();
    if (lookPointerId !== null) return;
    lookActive = true;
    lookPointerId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!lookActive || e.pointerId !== lookPointerId) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    player.yaw -= dx * 0.0046;
    player.pitch = Math.max(-0.58, Math.min(0.45, player.pitch - dy * 0.0038));
  });
  const endLook = (e) => {
    if (e.pointerId === lookPointerId) {
      lookActive = false;
      lookPointerId = null;
    }
  };
  window.addEventListener('pointerup', endLook);
  window.addEventListener('pointercancel', endLook);

  // Virtual Touch Stick (iPhone / Android)
  const stickEl = $('touchStick');
  const knobEl = $('touchKnob');
  let stickId = null;
  if (stickEl && knobEl) {
    const updateStick = (clientX, clientY) => {
      const rect = stickEl.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const maxR = rect.width * 0.38;
      let dx = clientX - cx, dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) { dx = (dx / dist) * maxR; dy = (dy / dist) * maxR; }
      knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
      touchMove.x = dx / maxR;
      touchMove.y = dy / maxR;
    };
    stickEl.addEventListener('pointerdown', (e) => {
      atmo.audio.init();
      e.stopPropagation();
      stickId = e.pointerId;
      stickEl.setPointerCapture?.(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });
    stickEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== stickId) return;
      e.stopPropagation();
      updateStick(e.clientX, e.clientY);
    });
    const resetStick = (e) => {
      if (e.pointerId !== stickId) return;
      stickId = null;
      touchMove.x = 0;
      touchMove.y = 0;
      knobEl.style.transform = 'translate(0px, 0px)';
    };
    stickEl.addEventListener('pointerup', resetStick);
    stickEl.addEventListener('pointercancel', resetStick);
  }

  // HUD Button Wiring
  function toggleCamera() {
    player.camMode = player.camMode === '3p' ? '1p' : '3p';
    mason.root.visible = !player.inCar && player.camMode === '3p';
    const b = $('btnToggleCam');
    if (b) b.textContent = player.camMode === '1p' ? '👁️ 1-е лицо [V]' : '🎥 3-е лицо [V]';
    ui.showToast(player.camMode === '1p' ? 'Камера от первого лица' : 'Камера от третьего лица', 1600);
  }

  $('btnToggleCam')?.addEventListener('click', toggleCamera);
  $('btnToggleCar')?.addEventListener('click', () => setCarMode(!player.inCar));
  $('btnInteract')?.addEventListener('click', () => {
    if (ui.isDialogueOpen()) ui.advanceDialogue();
    else tryInteract();
  });
  $('btnPause')?.addEventListener('click', () => {
    ui.renderPauseModal();
    $('pauseModal')?.classList.add('open');
  });
  $('btnPauseResume')?.addEventListener('click', () => $('pauseModal')?.classList.remove('open'));
  $('btnPauseFreeRoam')?.addEventListener('click', () => {
    clearChapterObjects();
    state.freeRoam = true;
    $('pauseModal')?.classList.remove('open');
    updateObjectiveHUD('Свободный Нью-Йорк (5 боро)', 'Исследуй Манхэттен, Бруклин, Квинс, Бронкс, Статен-Айленд и 7 мостов!');
  });
  $('btnPauseMute')?.addEventListener('click', (e) => {
    atmo.audio.setMuted(!atmo.audio.muted);
    e.currentTarget.textContent = atmo.audio.muted ? '🔇 Звук города: ВЫКЛ' : '🔊 Звук города: ВКЛ';
  });
  $('btnPauseReset')?.addEventListener('click', () => {
    Object.assign(state, defaultState());
    saveGame();
    $('pauseModal')?.classList.remove('open');
    startChapter(1);
    ui.showToast('Кампания «Тень над Гудзоном» начата заново');
  });
  $('btnPauseExit')?.addEventListener('click', () => { window.location.href = './schreba-game.html'; });
  $('btnBackModes')?.addEventListener('click', () => { window.location.href = './schreba-game.html'; });
  $('btnEndingFreeRoam')?.addEventListener('click', () => {
    $('endingModal')?.classList.remove('open');
    clearChapterObjects();
    state.freeRoam = true;
    updateObjectiveHUD('Свободный Нью-Йорк (5 боро)', 'Кампания пройдена! Исследуй город или переиграй главы через Паузу.');
  });
  $('btnEndingReplay')?.addEventListener('click', () => {
    $('endingModal')?.classList.remove('open');
    Object.assign(state, defaultState());
    saveGame();
    startChapter(1);
  });

  // ---- Nearest Interactive Prompt ----
  let nearestItem = null;
  function tryInteract() {
    if (nearestItem && !nearestItem.done) {
      nearestItem.onInteract();
    }
  }

  // ---- Window Resize ----
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ---- Start Saved Chapter or Free Roam ----
  if (state.freeRoam) {
    atmo.setPreset('evening_dusk');
    player.pos.set(-18, 0, -50);
    updateObjectiveHUD('Свободный 3D Нью-Йорк', 'Все 5 боро и 7 мостов открыты! Открой телефон [P] для карты и телепорта.');
  } else {
    startChapter(state.chapterId || 1);
  }

  // ---- Expose deterministic inspection hooks for Playwright QA ----
  window.__NYC_DEBUG__ = {
    state,
    player,
    teleport(x, z, yaw = 0, weather = null) {
      if (weather) atmo.setPreset(weather);
      const h = sampleWorldHeight(x, z);
      player.pos.set(x, h.onLand ? h.y : 0, z);
      player.yaw = yaw;
      player.onFerry = false;
    },
    startChapter,
    toggleCamera,
    setCarMode,
    openPhone: (tab) => ui.openPhone(tab),
    openBoard: () => ui.openEvidenceBoard(),
    grantClue,
    showEnding: (k) => ui.showEndingModal(k)
  };

  // ---- Main 60 FPS Simulation & Render Loop ----
  const clock = new THREE.Clock();
  let elapsed = 0;

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, clock.getDelta());
    elapsed += dt;

    // 1. Movement Input (disabled while modal or dialogue open)
    const modalOpen = Boolean(
      ui.isDialogueOpen() ||
      $('phoneModal')?.classList.contains('open') ||
      $('boardModal')?.classList.contains('open') ||
      $('minigameModal')?.classList.contains('open') ||
      $('pauseModal')?.classList.contains('open') ||
      $('endingModal')?.classList.contains('open')
    );

    let inFwd = 0, inRight = 0;
    if (!modalOpen) {
      if (keys.KeyW || keys.ArrowUp) inFwd += 1;
      if (keys.KeyS || keys.ArrowDown) inFwd -= 1;
      if (keys.KeyD || keys.ArrowRight) inRight += 1;
      if (keys.KeyA || keys.ArrowLeft) inRight -= 1;
      if (Math.abs(touchMove.x) > 0.08 || Math.abs(touchMove.y) > 0.08) {
        inRight += touchMove.x;
        inFwd -= touchMove.y;
      }
    }

    const lenIn = Math.hypot(inFwd, inRight);
    player.moving = lenIn > 0.08;
    player.sprint = Boolean(keys.ShiftLeft || keys.ShiftRight);

    if (player.onFerry) {
      // Advance ferry gently across the bay past Statue of Liberty!
      livingCity.ferryState.t = Math.min(0.88, livingCity.ferryState.t + dt * 0.014);
      const fp = livingCity.ferryState.pos;
      const fy = livingCity.ferryState.yaw;
      player.pos.set(fp.x - Math.sin(fy) * 4, fp.y + 7.1, fp.z - Math.cos(fy) * 4);
      for (const n of chapterStep.npcs) {
        if (n.onFerryOffset) {
          n.actor.root.position.set(
            fp.x + Math.sin(fy) * 5,
            fp.y + 7.1,
            fp.z + Math.cos(fy) * 5
          );
          n.actor.root.rotation.y = fy + Math.PI;
        }
      }
      for (const it of chapterStep.interactables) {
        if (it.onFerry) {
          it.x = fp.x + Math.sin(fy) * 5;
          it.z = fp.z + Math.cos(fy) * 5;
        }
      }
    } else if (player.moving) {
      const nf = inFwd / Math.max(1, lenIn);
      const nr = inRight / Math.max(1, lenIn);
      const speed = player.inCar ? 42 : (player.sprint ? 17.5 : 11.5);
      const sinY = Math.sin(player.yaw);
      const cosY = Math.cos(player.yaw);
      // Forward vector in Three.js with yaw=0 looking toward -Z: (-sinY, -cosY)
      const vx = (-sinY * nf + cosY * nr) * speed * dt;
      const vz = (-cosY * nf - sinY * nr) * speed * dt;

      let nx = Math.max(-525, Math.min(725, player.pos.x + vx));
      let nz = Math.max(-795, Math.min(895, player.pos.z + vz));

      // Gentle AABB collision against buildings
      const pad = player.inCar ? 1.8 : 0.7;
      for (const c of worldRefs.colliders) {
        if (nx > c.x1 - pad && nx < c.x2 + pad && nz > c.z1 - pad && nz < c.z2 + pad) {
          const penL = Math.abs(nx - (c.x1 - pad));
          const penR = Math.abs((c.x2 + pad) - nx);
          const penT = Math.abs(nz - (c.z1 - pad));
          const penB = Math.abs((c.z2 + pad) - nz);
          const m = Math.min(penL, penR, penT, penB);
          if (m === penL) nx = c.x1 - pad;
          else if (m === penR) nx = c.x2 + pad;
          else if (m === penT) nz = c.z1 - pad;
          else nz = c.z2 + pad;
        }
      }

      const hNext = sampleWorldHeight(nx, nz);
      if (hNext.onLand) {
        player.pos.x = nx;
        player.pos.z = nz;
        player.pos.y += (hNext.y - player.pos.y) * Math.min(1, dt * 16);
      }
    } else {
      const hCur = sampleWorldHeight(player.pos.x, player.pos.z);
      if (hCur.onLand) player.pos.y += (hCur.y - player.pos.y) * Math.min(1, dt * 14);
    }

    // Update Mason / Player Car transforms
    mason.root.position.copy(player.pos);
    mason.root.rotation.y = player.yaw + Math.PI;
    mason.animate(elapsed, player.moving && !player.inCar, player.sprint ? 1.4 : 1.0);

    playerCar.position.copy(player.pos);
    playerCar.rotation.y = player.yaw + Math.PI;

    // 2. Smooth 1st-Person & 3rd-Person Camera
    const sinY = Math.sin(player.yaw);
    const cosY = Math.cos(player.yaw);
    if (player.camMode === '1p') {
      const eyeH = player.inCar ? 1.85 : 1.72;
      camera.position.set(player.pos.x, player.pos.y + eyeH, player.pos.z);
      camera.lookAt(
        player.pos.x - sinY * 20,
        player.pos.y + eyeH + Math.sin(player.pitch) * 16,
        player.pos.z - cosY * 20
      );
    } else {
      const dist = player.inCar ? 11.5 : 6.4;
      const height = player.inCar ? 4.4 : 3.2;
      const targetCamX = player.pos.x + sinY * dist;
      const targetCamZ = player.pos.z + cosY * dist;
      const targetCamY = player.pos.y + height - Math.sin(player.pitch) * 3.5;
      camera.position.lerp(new THREE.Vector3(targetCamX, Math.max(player.pos.y + 1.2, targetCamY), targetCamZ), Math.min(1, dt * 11));
      camera.lookAt(
        player.pos.x - sinY * 6,
        player.pos.y + 1.75 + Math.sin(player.pitch) * 4,
        player.pos.z - cosY * 6
      );
    }

    // 3. Chapter Active Mechanics Tick
    if (activeChapter && !state.freeRoam) {
      // Stealth guard rotating beam (Ch.2)
      if (chapterStep.guardBeam) {
        const gb = chapterStep.guardBeam;
        gb.angle += dt * 1.1;
        gb.mesh.rotation.z = gb.angle;
        const bx = gb.cx + Math.sin(gb.angle) * 10;
        const bz = gb.cz + Math.cos(gb.angle) * 10;
        if (Math.hypot(player.pos.x - bx, player.pos.z - bz) < 5.2) {
          chapterStep.stealthAlert += dt;
          if (chapterStep.stealthAlert > 0.65) {
            chapterStep.stealthAlert = 0;
            player.pos.set(activeChapter.spawn.x, 0, activeChapter.spawn.z);
            ui.showToast('🔦 Охранник заметил тебя! Попробуй обойти луч фонаря сбоку.', 3200);
          }
        } else {
          chapterStep.stealthAlert = Math.max(0, chapterStep.stealthAlert - dt);
        }
      }

      // Crowd tailing courier (Ch.4)
      if (chapterStep.courier && !chapterStep.courier.done) {
        const cr = chapterStep.courier;
        const tgt = cr.path[cr.idx];
        const dx = tgt.x - cr.pos.x, dz = tgt.z - cr.pos.z;
        const dSeg = Math.hypot(dx, dz);
        const pDist = Math.hypot(player.pos.x - cr.pos.x, player.pos.z - cr.pos.z);

        const meterFill = $('mechanicMeterFill');
        const meterLabel = $('mechanicMeterLabel');
        if (pDist < 7.5) {
          meterLabel.textContent = `⚠ Слишком близко к курьеру (${Math.round(pDist)} м)! Отступи!`;
          meterFill.style.background = '#ef4444';
          meterFill.style.width = '100%';
        } else if (pDist > 36) {
          meterLabel.textContent = `⚠ Теряешь курьера (${Math.round(pDist)} м)! Догоняй!`;
          meterFill.style.background = '#f59e0b';
          meterFill.style.width = '25%';
        } else {
          meterLabel.textContent = `👁️ Оптимальная дистанция слежки: ${Math.round(pDist)} м`;
          meterFill.style.background = '#4ade80';
          meterFill.style.width = '72%';
        }

        if (dSeg < 1.2) {
          cr.idx++;
          if (cr.idx >= cr.path.length) {
            cr.done = true;
            cr.actor.root.visible = false;
            $('mechanicMeter').classList.remove('open');
            const noraIt = chapterStep.interactables[0];
            if (noraIt) { noraIt.done = false; noraIt.mesh.visible = true; }
            updateObjectiveHUD(`${activeChapter.act} • Сохо`, 'Курьер скрылся у тайной точки. Поговори с Норой Чэнь [E]');
            ui.showToast('Курьер привёл тебя к Норе Чэнь в Сохо!');
          }
        } else {
          const spd = 6.2 * dt;
          cr.pos.x += (dx / dSeg) * spd;
          cr.pos.z += (dz / dSeg) * spd;
          cr.actor.root.position.set(cr.pos.x, 0, cr.pos.z);
          cr.actor.root.rotation.y = Math.atan2(dx, dz);
          cr.actor.animate(elapsed, true, 0.9);
        }
      }

      // Mid-Queensboro Bridge Blackmail Phone Call (Ch.6)
      if (activeChapter.mechanic === 'bridge_blackmail' && !chapterStep.midCallTriggered && player.pos.x > 165) {
        chapterStep.midCallTriggered = true;
        ui.triggerIncomingCall(activeChapter.midBridgeCall);
      }

      // Bronx Elevated Chase Timer (Ch.8)
      if (activeChapter.mechanic === 'bronx_chase' && chapterStep.chaseTimer > 0 && !modalOpen) {
        chapterStep.chaseTimer -= dt;
        const pct = Math.max(0, (chapterStep.chaseTimer / activeChapter.timeLimit) * 100);
        $('mechanicMeterLabel').textContent = `🚨 Погоня под эстакадами Бронкса — успей к депо Эдди: ${Math.ceil(chapterStep.chaseTimer)} с`;
        $('mechanicMeterFill').style.width = pct + '%';
        $('mechanicMeterFill').style.background = pct < 25 ? '#ef4444' : '#c084fc';
        if (chapterStep.chaseTimer <= 0) {
          ui.showToast('Люди Кросса перекрыли проспект! Попробуй ещё раз на машине [F].', 3200);
          startChapter(8);
        }
      }
    }

    // Animate NPCs & Beacon Orbs + Check Proximity Interaction
    for (const n of chapterStep.npcs) {
      if (n.id !== 'courier') n.actor.animate(elapsed, false);
    }
    nearestItem = null;
    let bestD = Infinity;
    for (const it of chapterStep.interactables) {
      if (it.done) continue;
      if (it.mesh && it.mesh.children[2]) {
        it.mesh.children[2].rotation.y += dt * 2.2;
      }
      const d = Math.hypot(player.pos.x - it.x, player.pos.z - it.z);
      if (it.autoTrigger && d < it.radius) {
        it.onInteract();
        continue;
      }
      if (d < it.radius && d < bestD) {
        bestD = d;
        nearestItem = it;
      }
    }

    const promptEl = $('interactPrompt');
    if (promptEl) {
      if (nearestItem && !modalOpen) {
        promptEl.textContent = `[E] ${nearestItem.label}`;
        promptEl.classList.add('show');
      } else {
        promptEl.classList.remove('show');
      }
    }

    // 4. Update World, Traffic, Trains, Ferry, Pedestrians, Atmosphere & Audio
    worldRefs.update(dt, elapsed);
    livingCity.update(dt, elapsed, atmo.getPresetKey());

    let nearTrainDist = 999;
    for (const tr of livingCity.trains) {
      const d = tr.mesh.position.distanceTo(player.pos);
      if (d < nearTrainDist) nearTrainDist = d;
    }
    const nearWater = player.onFerry || player.pos.y > 4 || Math.abs(player.pos.x - 190) < 85 || player.pos.z > 315;
    atmo.update(dt, elapsed, player.pos, nearTrainDist, nearWater);

    // 5. Update District Badge & Rotating Radar
    const dist = getDistrictAt(player.pos.x, player.pos.z);
    const zoneEl = $('hudZone');
    if (zoneEl) {
      zoneEl.innerHTML = `<span style="color:${dist.color}">●</span> ${dist.borough}: ${dist.name} <span style="opacity:0.65">• ${atmo.getPresetLabel()}</span>`;
    }
    ui.drawRadar(player.pos, player.yaw, getActiveObjectivePos(), dist.color);

    renderer.render(scene, camera);
  }

  animate();
}

boot();
