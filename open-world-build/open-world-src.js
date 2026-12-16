import * as THREE from 'three';
import { Peer } from 'peerjs';

(function () {
  'use strict';

  const OW_SAVE_KEY = 'schreba_openworld_v1';
  const MAIN_SAVE_KEY = 'schreba_progress_v1';

  // =========================================================================
  // Zones & Story Definition
  // =========================================================================
  const ZONES = [
    { id: 'plaza', name: 'Площадь Капучино', x: 0, z: 0, color: '#e2a447', fog: 0x1a1026, radius: 75 },
    { id: 'neon', name: 'Ночной Неон-Сити', x: 0, z: -135, color: '#22d3ee', fog: 0x0b102c, radius: 75 },
    { id: 'ice', name: 'Ледяной Хребет', x: -135, z: 0, color: '#7dd3fc', fog: 0x0d1f38, radius: 75 },
    { id: 'volcano', name: 'Долина Обжарки', x: 135, z: 0, color: '#fb923c', fog: 0x260f08, radius: 75 },
    { id: 'citadel', name: 'Лапшичная Цитадель', x: 0, z: 145, color: '#ef4444', fog: 0x210612, radius: 78 }
  ];

  const DIALOGUES = {
    plaza_intro: [
      { who: 'Бариста Капуч', role: 'Хранитель Площади Капучино', text: 'Жреба! Наконец-то ты прилетел на своём Samsung Galaxy Toilet! У нас беда мирового масштаба.' },
      { who: 'Бариста Капуч', role: 'Хранитель Площади Капучино', text: 'Злодей Зворочив захватил Южную Цитадель и выкрал три Кофейных Ядра, чтобы залить весь мир гигантской лапшой!' },
      { who: 'Бариста Капуч', role: 'Хранитель Площади Капучино', text: 'Лети на Север в Ночной Неон-Сити и найди нашего хакера Кибер-Бина. Он поможет вернуть Ядро Скорости! (Открой карту клавишей M для быстрого перелёта.)' }
    ],
    neon_intro: [
      { who: 'Кибер-Бин', role: 'Неоновый хакер-дрон', text: 'Бип-боп! Привет, Жреба! Мои сканеры засекли Ядро Скорости прямо над небоскрёбами Неон-Сити.' },
      { who: 'Кибер-Бин', role: 'Неоновый хакер-дрон', text: 'Пролети сквозь 3 светящихся энергокольца в небе (Space — взлёт, Shift — турбо), чтобы зарядить стабилизатор!' }
    ],
    neon_done: [
      { who: 'Кибер-Бин', role: 'Неоновый хакер-дрон', text: 'Идеально! Ядро Скорости твоё — теперь твой Турбо-ускоритель работает на полную мощность!' },
      { who: 'Кибер-Бин', role: 'Неоновый хакер-дрон', text: 'Держи курс на Запад, к Ледяному Хребту. Леди Фрост ждёт тебя у хрустального озера!' }
    ],
    ice_intro: [
      { who: 'Леди Фрост', role: 'Хранительница Ледяного Хребта', text: 'Добро пожаловать в морозные пики, Жреба. Приспешники Зворочива расставили здесь 3 ледяных Лапше-Тотема.' },
      { who: 'Леди Фрост', role: 'Хранительница Ледяного Хребта', text: 'Разбей все 3 тотема выстрелами горячего кофе (клавиша F или клик мышью) и получишь Ядро Льда с Кофейным Щитом!' }
    ],
    ice_done: [
      { who: 'Леди Фрост', role: 'Хранительница Ледяного Хребта', text: 'Тотемы разрушены! Ядро Льда активировало твой 3D Кофейный Щит (клавиша 3 или Q).' },
      { who: 'Леди Фрост', role: 'Хранительница Ледяного Хребта', text: 'Теперь лети на Восток, в Долину Обжарки. Мастер Эспрессо выкует для тебя последнее оружие!' }
    ],
    volcano_intro: [
      { who: 'Мастер Эспрессо', role: 'Кузнец Долины Обжарки', text: 'Ха! Славный реактивный агрегат, Жреба! Но против Зворочива одних стаканчиков мало.' },
      { who: 'Мастер Эспрессо', role: 'Кузнец Долины Обжарки', text: 'Подлети и зажги 3 вулканические жаровни в долине (клавиша E рядом с жаровней или пролети сквозь них), чтобы пробудить Ядро Пламени!' }
    ],
    volcano_done: [
      { who: 'Мастер Эспрессо', role: 'Кузнец Долины Обжарки', text: 'Мощь вулкана в твоих очках! Ты открыл Двойной Красный Лазер из глаз (клавиша 2 или R)!' },
      { who: 'Мастер Эспрессо', role: 'Кузнец Долины Обжарки', text: 'Все 3 Ядра собраны! Лети на Юг в Лапшичную Цитадель и останови Босса Зворочива раз и навсегда!' }
    ],
    boss_intro: [
      { who: 'Босс Зворочив', role: 'Повелитель Спагетти', text: 'ААААА! ТЫ ВСЁ-ТАКИ ДОБРАЛСЯ ДО МОЕЙ ЦИТАДЕЛИ, ЖРЕБА?!' },
      { who: 'Босс Зворочив', role: 'Повелитель Спагетти', text: 'НЕ БЫВАТЬ КОФЕ В ЭТОМ МИРЕ! ПОПРОБУЙ МОИ ГИГАНТСКИЕ СПАГЕТТИ И БОЛОНЬЕЗЕ-МЕТЕОРЫ!' }
    ],
    boss_victory: [
      { who: 'Бариста Капуч', role: 'Хранитель Площади Капучино', text: 'НЕВЕРОЯТНО! Босс Зворочив повержен, а Кофейные Ядра вернули гармонию во все пять земель!' },
      { who: 'Бариста Капуч', role: 'Хранитель Площади Капучино', text: 'Ты получил +1 500 монет в основной профиль! Теперь открыт свободный режим: исследуй 3D-мир, собирай золотые чашки или сразись со Зворочивым снова!' }
    ]
  };

  // =========================================================================
  // Persistent State
  // =========================================================================
  const state = {
    chapter: 1, // 1..5, 6 = completed (free roam)
    talkedPlaza: false,
    talkedNeon: false,
    talkedIce: false,
    talkedVolcano: false,
    ringsCleared: [false, false, false],
    totemsCleared: [false, false, false],
    braziersCleared: [false, false, false],
    cores: { speed: false, ice: false, flame: false },
    goldenCups: [], // array of bools (15)
    bossDefeated: false,
    bossWins: 0
  };
  for (let i = 0; i < 15; i++) state.goldenCups.push(false);

  function loadSave() {
    try {
      const raw = localStorage.getItem(OW_SAVE_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return;
      if (typeof d.chapter === 'number') state.chapter = Math.max(1, Math.min(6, d.chapter));
      state.talkedPlaza = !!d.talkedPlaza;
      state.talkedNeon = !!d.talkedNeon;
      state.talkedIce = !!d.talkedIce;
      state.talkedVolcano = !!d.talkedVolcano;
      if (Array.isArray(d.ringsCleared) && d.ringsCleared.length === 3) state.ringsCleared = d.ringsCleared.map(Boolean);
      if (Array.isArray(d.totemsCleared) && d.totemsCleared.length === 3) state.totemsCleared = d.totemsCleared.map(Boolean);
      if (Array.isArray(d.braziersCleared) && d.braziersCleared.length === 3) state.braziersCleared = d.braziersCleared.map(Boolean);
      if (d.cores) {
        state.cores.speed = !!d.cores.speed;
        state.cores.ice = !!d.cores.ice;
        state.cores.flame = !!d.cores.flame;
      }
      if (Array.isArray(d.goldenCups) && d.goldenCups.length === 15) state.goldenCups = d.goldenCups.map(Boolean);
      state.bossDefeated = !!d.bossDefeated;
      if (typeof d.bossWins === 'number') state.bossWins = d.bossWins;
    } catch (_) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(OW_SAVE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function rewardMainCoins(amount) {
    try {
      const raw = localStorage.getItem(MAIN_SAVE_KEY);
      const d = raw ? JSON.parse(raw) : { coins: 1000 };
      d.coins = Math.floor((Number(d.coins) || 1000) + amount);
      localStorage.setItem(MAIN_SAVE_KEY, JSON.stringify(d));
    } catch (_) {}
  }

  loadSave();
  // =========================================================================
  // Serverless P2P Multiplayer (PeerJS + Google STUN, 25Hz lerp + reliable combat)
  // =========================================================================
  const urlParams = new URLSearchParams(window.location.search);
  const mp = {
    enabled: urlParams.get('mp') === 'host' || urlParams.get('mp') === 'join',
    isHost: urlParams.get('mp') === 'host',
    code: (urlParams.get('code') || '').replace(/\D/g, '').slice(0, 4),
    mode: (urlParams.get('mode') === 'coop' || urlParams.get('mode') === 'free') ? urlParams.get('mode') : 'pvp', // 'pvp' | 'coop' | 'free'
    nick: (urlParams.get('nick') || 'Игрок').trim().slice(0, 16) || 'Игрок',
    peer: null,
    moveConn: null,   // reliable: false (25Hz position/transform stream)
    evConn: null,     // reliable: true (shots, damage, HP, respawn, boss state)
    connected: false,
    matchStarted: false,
    helloAck: false,
    pingMs: 0,
    pingAcc: 0,
    helloAcc: 0,
    myKills: 0,
    remoteKills: 0,
    respawnT: 0,
    sendAcc: 0,
    remote: {
      nick: 'Друг',
      hp: 100,
      maxHp: 100,
      hasPos: false,
      targetPos: new THREE.Vector3(2.5, 2.5, 10),
      targetYaw: Math.PI / 2,
      yaw: Math.PI / 2,
      fwd: 0,
      right: 0,
      turbo: false,
      laser: false,
      shield: false,
      alive: true
    }
  };

  if (mp.enabled) {
    // Unlock all 3D combat abilities immediately in multiplayer rooms
    state.cores.speed = true;
    state.cores.ice = true;
    state.cores.flame = true;
  }

  function makeNameTagSprite(nick, hp, maxHp) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 72;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sp = new THREE.Sprite(mat);
    sp.scale.set(4.6, 1.3, 1);
    sp.userData = { canvas: c, tex, lastNick: '', lastHp: -1 };
    updateNameTagSprite(sp, nick, hp, maxHp);
    return sp;
  }

  function updateNameTagSprite(sp, nick, hp, maxHp) {
    const u = sp.userData;
    const hpR = Math.max(0, Math.ceil(hp));
    if (u.lastNick === nick && u.lastHp === hpR) return;
    u.lastNick = nick;
    u.lastHp = hpR;
    const g = u.canvas.getContext('2d');
    g.clearRect(0, 0, 256, 72);
    g.fillStyle = 'rgba(14, 6, 28, 0.82)';
    g.fillRect(16, 6, 224, 58);
    g.strokeStyle = '#38bdf8';
    g.lineWidth = 3;
    g.strokeRect(16, 6, 224, 58);
    g.fillStyle = '#ffffff';
    g.font = '800 22px Inter, Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(nick, 128, 26);
    g.fillStyle = 'rgba(255,255,255,0.18)';
    g.fillRect(34, 44, 188, 12);
    const pct = Math.max(0, Math.min(1, hp / Math.max(1, maxHp)));
    g.fillStyle = pct > 0.35 ? '#4ade80' : '#fb7185';
    g.fillRect(34, 44, 188 * pct, 12);
    u.tex.needsUpdate = true;
  }


  // =========================================================================
  // Procedural Web Audio SFX
  // =========================================================================
  let audioCtx = null;
  function isSfxAllowed() {
    try {
      const raw = localStorage.getItem(MAIN_SAVE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d && d.profile && d.profile.music && d.profile.music.sfx === false) return false;
      }
    } catch (_) {}
    return true;
  }

  function playSfx(kind) {
    if (!isSfxAllowed()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const tone = (f1, f2, dur, type, vol, delay) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        const t0 = now + (delay || 0);
        osc.type = type || 'triangle';
        osc.frequency.setValueAtTime(f1, t0);
        if (f2) osc.frequency.exponentialRampToValueAtTime(f2, t0 + dur);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(vol || 0.08, t0 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      };
      if (kind === 'shoot') tone(420, 720, 0.1, 'triangle', 0.06);
      else if (kind === 'laser') tone(820, 240, 0.25, 'sawtooth', 0.07);
      else if (kind === 'shield') tone(440, 960, 0.2, 'sine', 0.08);
      else if (kind === 'ring') { tone(587, 880, 0.12, 'triangle', 0.08, 0); tone(880, 1174, 0.18, 'triangle', 0.08, 0.07); }
      else if (kind === 'cup') { tone(660, 990, 0.1, 'sine', 0.08, 0); tone(990, 1320, 0.14, 'triangle', 0.07, 0.06); }
      else if (kind === 'hit') tone(260, 150, 0.08, 'square', 0.06);
      else if (kind === 'hurt') tone(180, 62, 0.22, 'sawtooth', 0.1);
      else if (kind === 'talk') tone(480, 560, 0.05, 'sine', 0.045);
      else if (kind === 'win') {
        tone(523, 523, 0.12, 'triangle', 0.09, 0);
        tone(659, 659, 0.12, 'triangle', 0.09, 0.11);
        tone(784, 1046, 0.3, 'triangle', 0.1, 0.22);
      }
    } catch (_) {}
  }

  // =========================================================================
  // Terrain Height Function (Shared by Mesh & Physics)
  // =========================================================================
  function getGroundHeight(x, z) {
    // Keep flat plateaus around each of the 5 zone centers and along cardinal roads
    const dPlaza = Math.hypot(x, z);
    const dNeon = Math.hypot(x, z + 135);
    const dIce = Math.hypot(x + 135, z);
    const dVolc = Math.hypot(x - 135, z);
    const dCit = Math.hypot(x, z - 145);

    const onRoadNS = Math.abs(x) < 11 && z > -145 && z < 155;
    const onRoadEW = Math.abs(z) < 11 && x > -145 && x < 145;

    let h = Math.sin(x * 0.032) * Math.cos(z * 0.032) * 3.8 + Math.sin((x + z) * 0.018) * 2.2;
    // Slight ridge elevation in West (Ice) and East (Volcano)
    if (x < -70) h += Math.max(0, (-x - 70) * 0.045);
    if (x > 70) h += Math.max(0, (x - 70) * 0.035);

    // Flatten plateaus & roads smoothly
    const flatFactor = (dist, rad) => Math.max(0, Math.min(1, (dist - rad) / 26));
    let m = 1;
    m = Math.min(m, flatFactor(dPlaza, 32));
    m = Math.min(m, flatFactor(dNeon, 36));
    m = Math.min(m, flatFactor(dIce, 34));
    m = Math.min(m, flatFactor(dVolc, 34));
    m = Math.min(m, flatFactor(dCit, 38));
    if (onRoadNS) m = Math.min(m, Math.max(0, (Math.abs(x) - 6) / 5));
    if (onRoadEW) m = Math.min(m, Math.max(0, (Math.abs(z) - 6) / 5));

    return h * m;
  }

  // =========================================================================
  // Procedural Canvas Textures
  // =========================================================================
  function makeSamsungBadgeTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 96;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 256, 96);
    g.fillStyle = '#ffffff';
    g.font = '900 34px "Montserrat", Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('SAMSUNG', 128, 34);
    g.fillStyle = '#e9d5ff';
    g.font = '600 22px "Inter", Arial, sans-serif';
    g.fillText('Galaxy Toilet', 128, 68);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeBuildingWindowTexture(accentHex) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 256;
    const g = c.getContext('2d');
    g.fillStyle = '#0e0a1f';
    g.fillRect(0, 0, 128, 256);
    for (let y = 10; y < 246; y += 16) {
      for (let x = 10; x < 118; x += 18) {
        const lit = ((x * 13 + y * 7) % 11) > 3;
        g.fillStyle = lit ? (accentHex || '#38bdf8') : '#1c1538';
        g.globalAlpha = lit ? (0.45 + ((x + y) % 5) * 0.11) : 0.7;
        g.fillRect(x, y, 10, 9);
      }
    }
    g.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeBologneseTexture() {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#8f1d14';
    g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 90; i++) {
      const x = (i * 37) % 128;
      const y = (i * 53) % 128;
      const r = 3 + (i % 6);
      g.fillStyle = i % 3 === 0 ? '#c8321e' : i % 3 === 1 ? '#5c120c' : '#e0a952';
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // =========================================================================
  // Sculpted 3D Character Models (Photo-Accurate + 4 New Heroes)
  // =========================================================================

  // 1. 3D Жреба на Samsung Galaxy Toilet (Photo-accurate)
  function createSchreba3D() {
    const root = new THREE.Group();

    const blackGloss = new THREE.MeshStandardMaterial({ color: 0x110e18, roughness: 0.16, metalness: 0.72 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x241d33, roughness: 0.3, metalness: 0.8 });
    const neonPurple = new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0xa855f7, emissiveIntensity: 2.2, roughness: 0.2 });
    const furBrown = new THREE.MeshStandardMaterial({ color: 0x8a4726, roughness: 0.78 });
    const furCream = new THREE.MeshStandardMaterial({ color: 0xf4dec8, roughness: 0.75 });
    const earInner = new THREE.MeshStandardMaterial({ color: 0xe7b698, roughness: 0.82 });
    const jumpsuit = new THREE.MeshStandardMaterial({ color: 0xd9431f, roughness: 0.65 });
    const strapMat = new THREE.MeshStandardMaterial({ color: 0x261d1c, roughness: 0.6 });
    const glassesMat = new THREE.MeshStandardMaterial({ color: 0x070709, roughness: 0.08, metalness: 0.9, emissive: 0x000000, emissiveIntensity: 0 });

    // Galaxy Toilet Bowl (curved glossy pod)
    const bowlPts = [
      new THREE.Vector2(0.0, -0.75),
      new THREE.Vector2(0.55, -0.68),
      new THREE.Vector2(0.92, -0.35),
      new THREE.Vector2(1.06, 0.18),
      new THREE.Vector2(1.02, 0.56),
      new THREE.Vector2(0.84, 0.58),
      new THREE.Vector2(0.75, 0.15)
    ];
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlPts, 28), blackGloss);
    bowl.scale.set(1.0, 1.0, 1.18);
    bowl.position.y = 0.25;
    root.add(bowl);

    // Lower neon-purple LED rings
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.036, 12, 32), neonPurple);
    ring1.rotation.x = Math.PI / 2;
    ring1.scale.set(1, 1.16, 1);
    ring1.position.y = 0.05;
    root.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.03, 12, 32), neonPurple);
    ring2.rotation.x = Math.PI / 2;
    ring2.scale.set(1, 1.15, 1);
    ring2.position.y = -0.22;
    root.add(ring2);

    // Raised Curved Backrest Lid (behind Жреба, +Z is back, -Z is forward)
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 1.45, 0.88);
    lidGroup.rotation.x = -0.14;
    const lidBody = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.92, 1.65, 24, 1, false, -Math.PI * 0.35, Math.PI * 0.7), blackGloss);
    lidBody.scale.set(1, 1, 0.42);
    lidBody.rotation.y = Math.PI;
    lidGroup.add(lidBody);
    const lidRim = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.032, 10, 28, Math.PI), neonPurple);
    lidRim.position.set(0, 0.18, -0.05);
    lidRim.scale.set(1, 1.25, 1);
    lidGroup.add(lidRim);
    root.add(lidGroup);

    // Front Control Dashboard + SAMSUNG Galaxy Toilet Badge
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.14, 0.42), darkMetal);
    dash.position.set(0, 0.82, -0.82);
    dash.rotation.x = 0.32;
    root.add(dash);
    const dashGlow = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.3), neonPurple);
    dashGlow.position.set(0, 0.88, -0.82);
    dashGlow.rotation.x = 0.32;
    root.add(dashGlow);

    const badgeMat = new THREE.MeshBasicMaterial({ map: makeSamsungBadgeTexture(), transparent: true });
    const badge = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.42), badgeMat);
    badge.position.set(0, 0.36, -1.25);
    badge.rotation.y = Math.PI;
    root.add(badge);

    // Dual Side-Rear Jet Thrusters + Animated Plasma Flames
    const flames = [];
    for (const side of [-1, 1]) {
      const thGroup = new THREE.Group();
      thGroup.position.set(side * 1.12, 0.12, 0.25);
      thGroup.rotation.z = side * -0.25;
      thGroup.rotation.x = 0.25;
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.88, 16), darkMetal);
      nozzle.rotation.x = Math.PI / 2;
      thGroup.add(nozzle);
      const nRing = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.035, 10, 20), neonPurple);
      nRing.position.z = 0.42;
      thGroup.add(nRing);

      const flameMat = new THREE.MeshBasicMaterial({ color: 0xe879f9, transparent: true, opacity: 0.88 });
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.25, 1.15, 12), flameMat);
      flame.rotation.x = Math.PI / 2;
      flame.position.z = 0.96;
      thGroup.add(flame);

      const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 });
      const core = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.72, 10), coreMat);
      core.rotation.x = Math.PI / 2;
      core.position.z = 0.78;
      thGroup.add(core);

      flames.push(flame);
      root.add(thGroup);
    }

    // Steering Wheel
    const wheelGroup = new THREE.Group();
    wheelGroup.position.set(0, 1.05, -0.58);
    wheelGroup.rotation.x = 0.55;
    const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 10, 22), blackGloss);
    wheelGroup.add(wheelRim);
    const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 12), darkMetal);
    wheelHub.rotation.x = Math.PI / 2;
    wheelGroup.add(wheelHub);
    root.add(wheelGroup);

    // Жреба Hero Body (Red-Orange Jumpsuit + Straps + Arms holding wheel)
    const bodyGroup = new THREE.Group();
    bodyGroup.position.set(0, 0.92, 0.06);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.34, 8, 16), jumpsuit);
    bodyGroup.add(torso);
    for (const side of [-1, 1]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.36), strapMat);
      strap.position.set(side * 0.16, 0.06, -0.02);
      bodyGroup.add(strap);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.36, 6, 10), jumpsuit);
      arm.position.set(side * 0.28, 0.06, -0.28);
      arm.rotation.x = 1.15;
      arm.rotation.z = side * 0.25;
      bodyGroup.add(arm);
      const paw = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), furBrown);
      paw.position.set(side * 0.24, 0.13, -0.52);
      bodyGroup.add(paw);
    }

    // Жреба Fox Head (Warm chestnut + Cream cheeks + Oversized Fox Ears + Aviator Sunglasses)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.62, -0.02);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.46, 20, 18), furBrown);
    skull.scale.set(1.06, 0.95, 1.0);
    headGroup.add(skull);

    // Cream cheeks & muzzle
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.34, 16, 14), furCream);
    muzzle.position.set(0, -0.1, -0.22);
    muzzle.scale.set(1.18, 0.72, 0.88);
    headGroup.add(muzzle);

    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), glassesMat);
    nose.position.set(0, -0.06, -0.5);
    headGroup.add(nose);

    // Iconic Oversized Upright Curved Fox Ears
    const ears = [];
    for (const side of [-1, 1]) {
      const earPivot = new THREE.Group();
      earPivot.position.set(side * 0.34, 0.28, 0.02);
      earPivot.rotation.z = side * -0.42;
      earPivot.rotation.y = side * -0.18;

      const outerEar = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.78, 14), furBrown);
      outerEar.scale.set(1.0, 1.0, 0.38);
      outerEar.position.y = 0.34;
      earPivot.add(outerEar);

      const innerEar = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.58, 12), earInner);
      innerEar.scale.set(1.0, 1.0, 0.28);
      innerEar.position.set(0, 0.32, -0.06);
      earPivot.add(innerEar);

      ears.push(earPivot);
      headGroup.add(earPivot);
    }

    // Glossy Black Aviator Sunglasses
    const lensMeshes = [];
    for (const side of [-1, 1]) {
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.175, 14, 12), glassesMat);
      lens.scale.set(1.12, 0.9, 0.34);
      lens.position.set(side * 0.2, 0.06, -0.42);
      lensMeshes.push(lens);
      headGroup.add(lens);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.04), darkMetal);
    bridge.position.set(0, 0.1, -0.46);
    headGroup.add(bridge);

    bodyGroup.add(headGroup);
    root.add(bodyGroup);

    // 3D Coffee Shield Dome (toggled when shield active)
    const shieldMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, wireframe: false });
    const shieldDome = new THREE.Mesh(new THREE.SphereGeometry(2.15, 22, 18), shieldMat);
    shieldDome.position.y = 0.9;
    shieldDome.visible = false;
    root.add(shieldDome);

    // Twin Red Eye Laser Beams (forward -Z when firing!)
    const laserGroup = new THREE.Group();
    laserGroup.position.set(0, 1.58, -0.45);
    const laserBeamMat = new THREE.MeshBasicMaterial({ color: 0xff2244, transparent: true, opacity: 0.9 });
    const laserCoreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (const side of [-1, 1]) {
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 48, 10), laserBeamMat);
      beam.rotation.x = Math.PI / 2;
      beam.position.set(side * 0.19, 0, -24);
      laserGroup.add(beam);
      const bcore = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 48, 8), laserCoreMat);
      bcore.rotation.x = Math.PI / 2;
      bcore.position.set(side * 0.19, 0, -24);
      laserGroup.add(bcore);
    }
    laserGroup.visible = false;
    root.add(laserGroup);

    // Under-hover purple light
    const hoverLight = new THREE.PointLight(0xa855f7, 2.8, 14);
    hoverLight.position.set(0, -0.6, 0);
    root.add(hoverLight);

    root.userData = { flames, wheelGroup, headGroup, ears, glassesMat, shieldDome, laserGroup };
    return root;
  }

  // 2. 3D Босс Зворочив (Photo-accurate giant spaghetti baby swinging on ropes)
  function createZvorochiv3D() {
    const root = new THREE.Group();
    const pastaSkin = new THREE.MeshStandardMaterial({ color: 0xe69f5c, roughness: 0.62 });
    const pastaStrand = new THREE.MeshStandardMaterial({ color: 0xf4c76b, roughness: 0.48 });
    const sauceMat = new THREE.MeshStandardMaterial({ map: makeBologneseTexture(), roughness: 0.25, metalness: 0.1 });
    const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
    const pupilMat = new THREE.MeshStandardMaterial({ color: 0x1a0d08, roughness: 0.15 });
    const mouthDark = new THREE.MeshStandardMaterial({ color: 0x3b070c, roughness: 0.7 });

    const bodyPivot = new THREE.Group();
    root.add(bodyPivot);

    // Chubby Pasta-Wrapped Torso coated in glossy Bolognese Sauce
    const torso = new THREE.Mesh(new THREE.SphereGeometry(1.55, 22, 18), sauceMat);
    torso.scale.set(1.05, 1.22, 0.92);
    bodyPivot.add(torso);

    // Sculpted Spaghetti Coils wrapping around torso & belly
    for (let i = 0; i < 6; i++) {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(1.48 - Math.abs(i - 2.5) * 0.1, 0.11, 8, 24), pastaStrand);
      coil.rotation.x = Math.PI / 2 + (i % 2 === 0 ? 0.18 : -0.18);
      coil.position.y = -0.9 + i * 0.36;
      bodyPivot.add(coil);
    }

    // Expressive Round Baby Head
    const head = new THREE.Group();
    head.position.set(0, 2.35, 0.18);
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(1.38, 24, 20), pastaSkin);
    cranium.scale.set(1.04, 0.98, 1.0);
    head.add(cranium);

    // Wavy Spaghetti Hair Curls on top of head
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      const curl = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.11, 8, 16), pastaStrand);
      curl.position.set(Math.cos(ang) * 0.65, 1.05 + (i % 2) * 0.14, Math.sin(ang) * 0.55);
      curl.rotation.set(ang * 0.5, ang, 0.4);
      head.add(curl);
    }

    // Huge Expressive Wide-Open Eyes + Angry Furrowed Brows
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 14), eyeWhite);
      eye.position.set(side * 0.48, 0.12, 1.15);
      head.add(eye);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), pupilMat);
      pupil.position.set(side * 0.45, 0.1, 1.38);
      head.add(pupil);
      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.46, 6, 8), pastaStrand);
      brow.position.set(side * 0.48, 0.52, 1.24);
      brow.rotation.z = side * -0.35 + Math.PI / 2;
      head.add(brow);
    }

    // Button Nose + Wide Screaming Mouth
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), pastaSkin);
    nose.position.set(0, -0.1, 1.38);
    head.add(nose);

    const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), mouthDark);
    mouth.scale.set(1.05, 1.15, 0.55);
    mouth.position.set(0, -0.58, 1.18);
    head.add(mouth);

    bodyPivot.add(head);

    // Chubby Arms Raised Gripping Spaghetti Swing Ropes + Chubby Legs
    for (const side of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 1.15, 8, 12), pastaSkin);
      arm.position.set(side * 1.95, 1.25, 0.2);
      arm.rotation.z = side * -0.75;
      bodyPivot.add(arm);

      const fist = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), pastaSkin);
      fist.position.set(side * 2.55, 1.85, 0.25);
      bodyPivot.add(fist);

      // Thick Braided Spaghetti Rope rising high up
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 18, 10), pastaStrand);
      rope.position.set(side * 4.4, 10.2, 0.25);
      rope.rotation.z = side * -0.22;
      bodyPivot.add(rope);

      // Loose dangling noodles from hands
      for (let d = 0; d < 3; d++) {
        const strand = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 1.5 + d * 0.35, 6), pastaStrand);
        strand.position.set(side * (2.35 + d * 0.18), 0.95 - d * 0.15, 0.25);
        strand.rotation.z = side * 0.15;
        bodyPivot.add(strand);
      }

      // Chubby Legs
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.48, 1.1, 8, 12), pastaSkin);
      leg.position.set(side * 0.85, -2.05, 0.35);
      leg.rotation.x = -0.35;
      leg.rotation.z = side * 0.22;
      bodyPivot.add(leg);
    }

    const bossLight = new THREE.PointLight(0xff4422, 3.5, 32);
    bossLight.position.set(0, 1, 2);
    bodyPivot.add(bossLight);

    root.userData = { bodyPivot, sauceMat, pastaSkin };
    return root;
  }

  // 3. New Hero 1: Бариста Капуч (Central Plaza)
  function createBaristaKapuch3D() {
    const g = new THREE.Group();
    const porcelain = new THREE.MeshStandardMaterial({ color: 0xfaf5ef, roughness: 0.22 });
    const foamMat = new THREE.MeshStandardMaterial({ color: 0xf4cfa0, roughness: 0.7 });
    const apronMat = new THREE.MeshStandardMaterial({ color: 0x3b2316, roughness: 0.75 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xe2a447, metalness: 0.82, roughness: 0.25 });
    const eyeGlow = new THREE.MeshBasicMaterial({ color: 0xffb703 });

    // Espresso apron body
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.72, 1.35, 18), apronMat);
    body.position.y = 0.85;
    g.add(body);

    // Copper bow-tie
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.14), brassMat);
    tie.position.set(0, 1.4, 0.52);
    g.add(tie);

    // Porcelain Cappuccino-Cup Head
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.56, 1.05, 22), porcelain);
    cup.position.y = 2.05;
    g.add(cup);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 10, 18), porcelain);
    handle.position.set(0.76, 2.05, 0);
    g.add(handle);

    // Swirled Latte Foam Crown
    const foam = new THREE.Mesh(new THREE.SphereGeometry(0.68, 18, 12), foamMat);
    foam.scale.set(1, 0.45, 1);
    foam.position.y = 2.6;
    g.add(foam);

    // Glowing amber eyes
    for (const s of [-1, 1]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), eyeGlow);
      e.position.set(s * 0.25, 2.08, 0.65);
      g.add(e);
    }

    // Brass Steam-Wand Staff
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.6, 10), brassMat);
    staff.position.set(-0.88, 1.45, 0.2);
    g.add(staff);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), eyeGlow);
    orb.position.set(-0.88, 2.82, 0.2);
    g.add(orb);

    const pt = new THREE.PointLight(0xe2a447, 2.5, 14);
    pt.position.set(0, 2.6, 1);
    g.add(pt);
    return g;
  }

  // 4. New Hero 2: Кибер-Бин (Night Neon City)
  function createCyberBean3D() {
    const g = new THREE.Group();
    const obsidian = new THREE.MeshStandardMaterial({ color: 0x161224, metalness: 0.85, roughness: 0.18 });
    const cyanGlow = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const wingMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.55, side: THREE.DoubleSide });

    // Coffee-bean shaped hovering hull
    const hull = new THREE.Mesh(new THREE.SphereGeometry(0.85, 20, 18), obsidian);
    hull.scale.set(0.88, 1.18, 0.78);
    hull.position.y = 2.0;
    g.add(hull);

    // Glowing cyan visor + digital eyes
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.24), new THREE.MeshStandardMaterial({ color: 0x061b29, emissive: 0x0ea5e9, emissiveIntensity: 0.6 }));
    visor.position.set(0, 2.1, 0.58);
    g.add(visor);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.16, 0.06), cyanGlow);
      eye.position.set(s * 0.22, 2.12, 0.71);
      g.add(eye);
      // Holographic data wings
      const wing = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.55), wingMat);
      wing.position.set(s * 1.15, 2.25, -0.15);
      wing.rotation.y = s * -0.4;
      wing.rotation.z = s * 0.35;
      g.add(wing);
    }

    // Orbiting holographic ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.04, 10, 32), cyanGlow);
    ring.rotation.x = Math.PI / 2.4;
    ring.position.y = 1.95;
    g.add(ring);
    g.userData.ring = ring;

    const pt = new THREE.PointLight(0x22d3ee, 2.8, 16);
    pt.position.set(0, 2.2, 1);
    g.add(pt);
    return g;
  }

  // 5. New Hero 3: Леди Фрост (Ice Ridge)
  function createLadyFrost3D() {
    const g = new THREE.Group();
    const frostFur = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.55 });
    const cloakMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.45, roughness: 0.18, transparent: true, opacity: 0.88 });
    const crystalMat = new THREE.MeshStandardMaterial({ color: 0xbae6fd, emissive: 0x7dd3fc, emissiveIntensity: 1.2, roughness: 0.1 });

    // Crystalline Cloak Body
    const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.88, 1.95, 8), cloakMat);
    cloak.position.y = 1.05;
    g.add(cloak);

    // Frost Fox Head + Pointed Ice Ears
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.52, 18, 16), frostFur);
    head.position.y = 2.28;
    g.add(head);
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.65, 8), frostFur);
      ear.position.set(s * 0.36, 2.75, 0);
      ear.rotation.z = s * -0.35;
      g.add(ear);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), crystalMat);
      eye.position.set(s * 0.19, 2.32, 0.46);
      g.add(eye);
    }

    // Floating Ice Crown + Staff
    const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), crystalMat);
    crown.position.y = 3.05;
    g.add(crown);
    g.userData.crown = crown;

    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.7, 8), crystalMat);
    staff.position.set(0.85, 1.45, 0.25);
    g.add(staff);

    const pt = new THREE.PointLight(0x7dd3fc, 2.8, 16);
    pt.position.set(0, 2.4, 1);
    g.add(pt);
    return g;
  }

  // 6. New Hero 4: Мастер Эспрессо (Volcanic Roast Valley)
  function createMasterEspresso3D() {
    const g = new THREE.Group();
    const basalt = new THREE.MeshStandardMaterial({ color: 0x291c18, roughness: 0.82, metalness: 0.35 });
    const copper = new THREE.MeshStandardMaterial({ color: 0xc97442, roughness: 0.32, metalness: 0.85 });
    const magma = new THREE.MeshBasicMaterial({ color: 0xff6b00 });

    // Heavy Golem Torso + Molten Core
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.65, 1.15), basalt);
    torso.position.y = 1.65;
    g.add(torso);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.48, 14, 12), magma);
    core.position.set(0, 1.72, 0.45);
    g.add(core);
    g.userData.core = core;

    // Copper Shoulder Pads + Twin Brass Chimneys
    for (const s of [-1, 1]) {
      const sh = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), copper);
      sh.position.set(s * 1.02, 2.2, 0);
      g.add(sh);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.25, 0.48), basalt);
      arm.position.set(s * 1.12, 1.42, 0.15);
      g.add(arm);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.95, 0.56), basalt);
      leg.position.set(s * 0.45, 0.48, 0);
      g.add(leg);
      const chim = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.95, 10), copper);
      chim.position.set(s * 0.55, 2.85, -0.32);
      g.add(chim);
    }

    // Golem Head + Glowing Visor
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.72, 0.8), copper);
    head.position.y = 2.82;
    g.add(head);
    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.18, 0.1), magma);
    visor.position.set(0, 2.84, 0.39);
    g.add(visor);

    const pt = new THREE.PointLight(0xf97316, 3.0, 18);
    pt.position.set(0, 2.0, 1.2);
    g.add(pt);
    return g;
  }

  // Helper: 3D Spinning Golden Cappuccino Cup
  function createCupMesh3D(golden) {
    const g = new THREE.Group();
    const cupMat = new THREE.MeshStandardMaterial({
      color: golden ? 0xfacc15 : 0x9333ea,
      emissive: golden ? 0xd97706 : 0x7e22ce,
      emissiveIntensity: golden ? 0.65 : 0.45,
      roughness: 0.25,
      metalness: golden ? 0.6 : 0.2
    });
    const lidMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.32, 0.92, 14), cupMat);
    g.add(body);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.48, 0.18, 14), lidMat);
    lid.position.y = 0.52;
    g.add(lid);
    return g;
  }

  // Helper: 3D Noodle Projectile
  function createNoodleMesh3D(isBomb) {
    const g = new THREE.Group();
    const pastaMat = new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xd97706, emissiveIntensity: 0.4, roughness: 0.4 });
    const sauceMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x991b1b, emissiveIntensity: 0.5, roughness: 0.25 });
    if (isBomb) {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(1.15, 14, 12), sauceMat);
      g.add(ball);
      for (let i = 0; i < 3; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.16, 8, 18), pastaMat);
        ring.rotation.set(i * 1.1, i * 0.7, 0);
        g.add(ring);
      }
    } else {
      for (let i = -1; i <= 1; i++) {
        const str = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.85, 8), pastaMat);
        str.position.set(i * 0.26, 0, 0);
        str.rotation.z = i * 0.18;
        g.add(str);
      }
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), sauceMat);
      g.add(drop);
    }
    return g;
  }

  // =========================================================================
  // Three.js Scene Setup & Open World Construction
  // =========================================================================
  const container = document.getElementById('worldCanvasWrap');
  const IS_MOBILE_3D = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 0 && window.innerWidth < 1100);
  const renderer = new THREE.WebGLRenderer({ antialias: !IS_MOBILE_3D, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_MOBILE_3D ? 1.15 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x130b24);
  scene.fog = new THREE.FogExp2(0x130b24, 0.0042);

  const camera = new THREE.PerspectiveCamera(58, Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight), 0.4, 520);

  function syncRendererSize() {
    const w = Math.max(1, container.clientWidth || window.innerWidth || 800);
    const h = Math.max(1, container.clientHeight || window.innerHeight || 450);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  syncRendererSize();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(syncRendererSize).observe(container);
  }
  window.addEventListener('orientationchange', () => setTimeout(syncRendererSize, 120));
  setTimeout(syncRendererSize, 180);

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0xd8b4fe, 0x261815, 1.15);
  scene.add(hemiLight);
  const dirLight = new THREE.DirectionalLight(0xfff1d6, 1.45);
  dirLight.position.set(80, 140, 60);
  scene.add(dirLight);

  // Starfield Sky Dome
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(900 * 3);
  for (let i = 0; i < 900; i++) {
    const theta = ((i * 73.1) % 360) * Math.PI / 180;
    const phi = Math.acos(0.15 + ((i * 29.7) % 85) / 100);
    const rad = 290 + (i % 50);
    starPos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = rad * Math.cos(phi);
    starPos[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starField = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xf5ebff, size: 1.8, transparent: true, opacity: 0.85 }));
  scene.add(starField);

  // Sculpted Vertex-Colored 440x440 Open World Terrain
  const terrainGeo = new THREE.PlaneGeometry(440, 440, 96, 96);
  terrainGeo.rotateX(-Math.PI / 2);
  const posAttr = terrainGeo.attributes.position;
  const colors = new Float32Array(posAttr.count * 3);
  const cTmp = new THREE.Color();

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = getGroundHeight(x, z);
    posAttr.setY(i, y);

    // Biome vertex coloring
    const onRoad = (Math.abs(x) < 7 && z > -145 && z < 155) || (Math.abs(z) < 7 && x > -145 && x < 145);
    if (onRoad) {
      cTmp.setHex(0x3a2a24);
    } else if (Math.hypot(x, z) < 34) {
      cTmp.setHex(0x3a283e); // Central Plaza
    } else if (z < -68) {
      cTmp.setHex(0x161430); // Night Neon City
    } else if (x < -68) {
      cTmp.setHex(0x7cc4e8); // Ice Ridge
    } else if (x > 68) {
      cTmp.setHex(0x361811); // Volcanic Roast Valley
    } else if (z > 75) {
      cTmp.setHex(0x2e0f18); // Spaghetti Citadel
    } else {
      cTmp.setHex(0x21192e);
    }
    colors[i * 3] = cTmp.r;
    colors[i * 3 + 1] = cTmp.g;
    colors[i * 3 + 2] = cTmp.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();
  const terrainMesh = new THREE.Mesh(
    terrainGeo,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.08 })
  );
  scene.add(terrainMesh);

  // Glowing Road Strips leading N/S/E/W from Plaza
  const roadGlowMat = new THREE.MeshBasicMaterial({ color: 0xe2a447, transparent: true, opacity: 0.65 });
  for (const [rx, rz, rw, rl] of [[0, -68, 0.5, 130], [0, 72, 0.5, 135], [-68, 0, 130, 0.5], [68, 0, 130, 0.5]]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(rw, 0.14, rl), roadGlowMat);
    strip.position.set(rx, 0.12, rz);
    scene.add(strip);
  }

  // ---- BIOME 1: Central Cappuccino Plaza (0, 0) ----
  const plazaGroup = new THREE.Group();
  const plazaRing = new THREE.Mesh(
    new THREE.RingGeometry(24, 27, 48),
    new THREE.MeshBasicMaterial({ color: 0xe2a447, side: THREE.DoubleSide })
  );
  plazaRing.rotation.x = -Math.PI / 2;
  plazaRing.position.y = 0.12;
  plazaGroup.add(plazaRing);

  // Giant Cappuccino Tower Landmark at (0, -24)
  const towerBase = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 7.2, 12, 16), new THREE.MeshStandardMaterial({ color: 0x2a183b, roughness: 0.4 }));
  towerBase.position.set(0, 6, -24);
  plazaGroup.add(towerBase);
  const giantCup = createCupMesh3D(true);
  giantCup.scale.setScalar(8.5);
  giantCup.position.set(0, 16.5, -24);
  plazaGroup.add(giantCup);
  scene.add(plazaGroup);

  // ---- BIOME 2: Night Neon City (0, -135) ----
  const bldTexCyan = makeBuildingWindowTexture('#38bdf8');
  const bldTexPink = makeBuildingWindowTexture('#e879f9');
  const neonPositions = [
    [-28, -118, 12, 34, 12], [28, -118, 13, 40, 12],
    [-36, -145, 14, 48, 14], [36, -145, 14, 44, 14],
    [-22, -172, 15, 54, 14], [22, -172, 15, 50, 14],
    [0, -182, 16, 62, 16]
  ];
  neonPositions.forEach(([bx, bz, bw, bh, bd], idx) => {
    const mat = new THREE.MeshStandardMaterial({ map: idx % 2 === 0 ? bldTexCyan : bldTexPink, roughness: 0.35 });
    const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), mat);
    m.position.set(bx, getGroundHeight(bx, bz) + bh * 0.5 - 1, bz);
    scene.add(m);
  });

  // Chapter 2 Objective: 3 Glowing Sky Rings in Neon City
  const skyRings = [];
  const ringCoords = [[0, 11, -112], [-18, 16, -136], [18, 14, -156]];
  ringCoords.forEach(([rx, ry, rz], idx) => {
    const mat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(5.2, 0.35, 12, 32), mat);
    mesh.position.set(rx, ry, rz);
    mesh.rotation.y = idx === 0 ? 0 : idx === 1 ? 0.5 : -0.5;
    scene.add(mesh);
    skyRings.push({ mesh, idx, pos: new THREE.Vector3(rx, ry, rz) });
  });

  // ---- BIOME 3: Ice Crystal Ridge (-135, 0) ----
  const iceSpireMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0284c7, emissiveIntensity: 0.35, roughness: 0.12, transparent: true, opacity: 0.85 });
  const spireSpots = [[-115, -24, 16], [-155, -28, 22], [-162, 12, 26], [-125, 32, 18], [-150, 34, 20]];
  spireSpots.forEach(([sx, sz, sh]) => {
    const sp = new THREE.Mesh(new THREE.ConeGeometry(4.8, sh, 6), iceSpireMat);
    sp.position.set(sx, getGroundHeight(sx, sz) + sh * 0.5 - 1, sz);
    scene.add(sp);
  });
  // Frozen reflective lake
  const iceLake = new THREE.Mesh(
    new THREE.CircleGeometry(24, 32),
    new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.08, metalness: 0.55 })
  );
  iceLake.rotation.x = -Math.PI / 2;
  iceLake.position.set(-135, 0.14, 0);
  scene.add(iceLake);

  // Chapter 3 Objective: 3 Frozen Noodle-Totems to destroy with coffee shots
  const totems = [];
  const totemCoords = [[-122, -16], [-150, -8], [-132, 20]];
  totemCoords.forEach(([tx, tz], idx) => {
    const tg = new THREE.Group();
    const ty = getGroundHeight(tx, tz);
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 5.2, 8), new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.4 }));
    pillar.position.y = 2.6;
    tg.add(pillar);
    const iceCage = new THREE.Mesh(new THREE.OctahedronGeometry(2.6, 0), iceSpireMat);
    iceCage.position.y = 3.2;
    tg.add(iceCage);
    tg.position.set(tx, ty, tz);
    scene.add(tg);
    totems.push({ group: tg, idx, hp: 3, pos: new THREE.Vector3(tx, ty + 3, tz) });
  });

  // ---- BIOME 4: Volcanic Roast Valley (135, 0) ----
  const lavaMat = new THREE.MeshBasicMaterial({ color: 0xff5500 });
  const lavaPool = new THREE.Mesh(new THREE.CircleGeometry(22, 28), lavaMat);
  lavaPool.rotation.x = -Math.PI / 2;
  lavaPool.position.set(135, 0.15, 0);
  scene.add(lavaPool);
  const volcRocks = [[118, -28, 18], [156, -24, 24], [164, 18, 22], [122, 30, 16]];
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x261512, roughness: 0.9 });
  volcRocks.forEach(([rx, rz, rh]) => {
    const rk = new THREE.Mesh(new THREE.ConeGeometry(7.5, rh, 7), rockMat);
    rk.position.set(rx, getGroundHeight(rx, rz) + rh * 0.5 - 1, rz);
    scene.add(rk);
  });

  // Chapter 4 Objective: 3 Volcanic Coffee Braziers to ignite
  const braziers = [];
  const brazierCoords = [[120, -14], [148, -12], [144, 18]];
  brazierCoords.forEach(([bx, bz], idx) => {
    const bg = new THREE.Group();
    const by = getGroundHeight(bx, bz);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 1.3, 2.4, 12), rockMat);
    bowl.position.y = 1.2;
    bg.add(bowl);
    const flame = new THREE.Mesh(new THREE.ConeGeometry(1.5, 3.8, 10), new THREE.MeshBasicMaterial({ color: 0xff6b00 }));
    flame.position.y = 3.6;
    flame.visible = false;
    bg.add(flame);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.16, 8, 20), new THREE.MeshBasicMaterial({ color: 0xfb923c }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 2.4;
    bg.add(ring);
    bg.position.set(bx, by, bz);
    scene.add(bg);
    braziers.push({ group: bg, flame, ring, idx, pos: new THREE.Vector3(bx, by + 2.5, bz) });
  });

  // ---- BIOME 5: Spaghetti Citadel (0, 145) ----
  const citMat = new THREE.MeshStandardMaterial({ color: 0x230d19, roughness: 0.7 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xf4c76b, roughness: 0.45 });
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const px = Math.cos(ang) * 34;
    const pz = 145 + Math.sin(ang) * 34;
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.6, 26, 10), citMat);
    pil.position.set(px, 12.5, pz);
    scene.add(pil);
    // Golden spaghetti cable draping toward center
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 34, 8), ropeMat);
    cable.position.set(px * 0.5, 22, 145 + Math.sin(ang) * 17);
    cable.rotation.z = Math.cos(ang) * 1.1;
    cable.rotation.x = Math.sin(ang) * 1.1;
    scene.add(cable);
  }
  const citArenaRing = new THREE.Mesh(
    new THREE.RingGeometry(28, 31, 48),
    new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide })
  );
  citArenaRing.rotation.x = -Math.PI / 2;
  citArenaRing.position.set(0, 0.16, 145);
  scene.add(citArenaRing);

  // ---- Place the 4 Story NPCs + 3D Boss Zvorochiv ----
  const npcBarista = createBaristaKapuch3D();
  npcBarista.position.set(8, getGroundHeight(8, -10), -10);
  npcBarista.rotation.y = -0.6;
  scene.add(npcBarista);

  const npcCyber = createCyberBean3D();
  npcCyber.position.set(0, getGroundHeight(0, -135), -135);
  scene.add(npcCyber);

  const npcFrost = createLadyFrost3D();
  npcFrost.position.set(-135, getGroundHeight(-135, 4), 4);
  npcFrost.rotation.y = Math.PI * 0.5;
  scene.add(npcFrost);

  const npcMaster = createMasterEspresso3D();
  npcMaster.position.set(135, getGroundHeight(135, 4), 4);
  npcMaster.rotation.y = -Math.PI * 0.5;
  scene.add(npcMaster);

  const boss3D = createZvorochiv3D();
  boss3D.position.set(0, 11.5, 160);
  boss3D.rotation.y = Math.PI;
  scene.add(boss3D);

  const NPCS = [
    { id: 'barista', name: 'Бариста Капуч', mesh: npcBarista, pos: new THREE.Vector3(8, 2, -10) },
    { id: 'cyber', name: 'Кибер-Бин', mesh: npcCyber, pos: new THREE.Vector3(0, 2, -135) },
    { id: 'frost', name: 'Леди Фрост', mesh: npcFrost, pos: new THREE.Vector3(-135, 2, 4) },
    { id: 'master', name: 'Мастер Эспрессо', mesh: npcMaster, pos: new THREE.Vector3(135, 2, 4) }
  ];

  // ---- 15 Collectible Golden Cappuccino Cups across all 5 Biomes ----
  const cupCoords = [
    [-16, 2.5, -14], [18, 2.5, 12], [0, 5.5, 24],
    [-14, 3.5, -100], [16, 4.5, -128], [0, 8.5, -162],
    [-95, 3.5, -8], [-145, 3.5, -20], [-125, 3.5, 16],
    [95, 3.5, 8], [148, 4.5, 14], [130, 5.5, -24],
    [-18, 3.5, 128], [18, 3.5, 128], [0, 6.5, 168]
  ];
  const goldenCupObjs = cupCoords.map(([cx, cy, cz], idx) => {
    const m = createCupMesh3D(true);
    m.scale.setScalar(1.35);
    const gy = getGroundHeight(cx, cz) + cy;
    m.position.set(cx, gy, cz);
    m.visible = !state.goldenCups[idx];
    scene.add(m);
    return { mesh: m, idx, baseY: gy, pos: new THREE.Vector3(cx, gy, cz) };
  });

  // ---- Floating 3D Objective Beacon Pillar ----
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.32, side: THREE.DoubleSide });
  const beaconMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 2.2, 65, 12, 1, true), beaconMat);
  beaconMesh.position.y = 32;
  scene.add(beaconMesh);

  // ---- Player 3D Жреба ----
  const hero3D = createSchreba3D();
  hero3D.position.set(0, 2.5, 12);
  scene.add(hero3D);

  // ---- Remote Player 3D Жреба (for PeerJS Multiplayer) ----
  const remoteHero3D = createSchreba3D();
  const remoteTag = makeNameTagSprite('Друг', 100, 100);
  remoteTag.position.set(0, 3.45, 0);
  remoteHero3D.add(remoteTag);
  const remoteHalo = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 2.0, 28),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  remoteHalo.rotation.x = -Math.PI / 2;
  remoteHalo.position.y = -0.65;
  remoteHero3D.add(remoteHalo);
  remoteHero3D.visible = false;
  scene.add(remoteHero3D);
  const remoteShots = [];

  // =========================================================================
  // Gameplay State (Physics, Camera, Combat, Boss, Dialogue)
  // =========================================================================
  const player = {
    pos: new THREE.Vector3(0, 2.5, 12),
    vel: new THREE.Vector3(),
    yaw: 0,
    hp: 100,
    maxHp: 100,
    shield: 0,
    shieldT: 0,
    laserT: 0,
    laserTick: 0,
    fireCd: 0,
    laserCd: 0,
    shieldCd: 0,
    turboEnergy: 100
  };

  const camState = { yaw: 0, pitch: 0.28, dist: 13.5, dragging: false, lastX: 0, lastY: 0 };
  const keys = {};
  const touchStick = { active: false, dx: 0, dy: 0, id: null, cx: 0, cy: 0 };
  const touchBtns = { up: false, turbo: false };

  const playerShots = [];
  const bossNoodles = [];

  const bossBattle = {
    active: false,
    hp: 800,
    maxHp: 800,
    atkCd: 1.0,
    bombCd: 3.8,
    phase: 1,
    hitFlash: 0,
    swingT: 0
  };

  let dialogueQueue = [];
  let dialogueCallback = null;
  let mapOpen = false;
  let paused = false;

  // =========================================================================
  // DOM HUD References
  // =========================================================================
  const elZone = document.getElementById('hudZone');
  const elQuestTitle = document.getElementById('hudQuestTitle');
  const elQuestDesc = document.getElementById('hudQuestDesc');
  const elHpFill = document.getElementById('hudHpFill');
  const elHpText = document.getElementById('hudHpText');
  const elTurboFill = document.getElementById('hudTurboFill');
  const elCupsCount = document.getElementById('hudCups');
  const elCores = document.getElementById('hudCores');
  const elPrompt = document.getElementById('interactPrompt');
  const elDialogue = document.getElementById('dialogueBox');
  const elDlgWho = document.getElementById('dlgWho');
  const elDlgRole = document.getElementById('dlgRole');
  const elDlgText = document.getElementById('dlgText');
  const elBossHud = document.getElementById('bossHud');
  const elBossHpFill = document.getElementById('bossHpFill');
  const elBossHpText = document.getElementById('bossHpText');
  const elMapModal = document.getElementById('mapModal');
  const elPauseModal = document.getElementById('pauseModal');
  const elToast = document.getElementById('owToast');
  const elBtnLaser = document.getElementById('btnSkillLaser');
  const elBtnShield = document.getElementById('btnSkillShield');
  const radarCanvas = document.getElementById('radarCanvas');
  const rctx = radarCanvas.getContext('2d');
  const elMpBanner = document.getElementById('mpBanner');
  const elMpDot = document.getElementById('mpDot');
  const elMpModeTag = document.getElementById('mpModeTag');
  const elMpCodeTag = document.getElementById('mpCodeTag');
  const elMpStatusText = document.getElementById('mpStatusText');
  const elQuestCard = document.getElementById('questCard');
  const btnMpCopy = document.getElementById('btnMpCopy');

  const MP_RELAY_API = 'https://schreba-game-m27u.onrender.com';
  const elMpLobby = document.getElementById('mpLobbyOverlay');
  const elMpLobbyMode = document.getElementById('mpLobbyModeLabel');
  const elMpLobbyCode = document.getElementById('mpLobbyCode');
  const elMpLobbyDot = document.getElementById('mpLobbyDot');
  const elMpLobbyStatus = document.getElementById('mpLobbyStatus');
  const elLobbyHostNick = document.getElementById('lobbyHostNick');
  const elLobbyGuestNick = document.getElementById('lobbyGuestNick');
  const elLobbyGuestState = document.getElementById('lobbyGuestState');
  const elLobbySlotGuest = document.getElementById('lobbySlotGuest');
  const lobbyModeBtns = Array.from(document.querySelectorAll('[data-lobby-mode]'));
  const btnLobbyCopy = document.getElementById('btnLobbyCopy');
  const btnLobbyStart = document.getElementById('btnLobbyStart');
  const btnLobbyLeave = document.getElementById('btnLobbyLeave');

  const relayState = {
    active: false,
    connected: false,
    outEvents: [],
    lastSyncMs: 0,
    inFlight: false,
    latestMyState: null,
    timer: null
  };

  function isP2pOpen() {
    return Boolean((mp.evConn && mp.evConn.open) || (mp.moveConn && mp.moveConn.open));
  }

  function isAnyMpConnected() {
    return Boolean(mp.connected || relayState.connected || isP2pOpen());
  }

  function mpSendMove(payload) {
    relayState.latestMyState = payload;
    // Prefer direct P2P channel when open (25Hz); Render Cloud Relay syncs automatically as fallback
    if (mp.moveConn && mp.moveConn.open) {
      try { mp.moveConn.send(payload); return; } catch (_) {}
    }
    if (mp.evConn && mp.evConn.open) {
      try { mp.evConn.send(payload); } catch (_) {}
    }
  }

  function mpSendEvent(payload) {
    let sentP2p = false;
    if (mp.evConn && mp.evConn.open) {
      try { mp.evConn.send(payload); sentP2p = true; } catch (_) {}
    } else if (mp.moveConn && mp.moveConn.open) {
      try { mp.moveConn.send(payload); sentP2p = true; } catch (_) {}
    }
    if (!sentP2p && mp.enabled) {
      relayState.outEvents.push(payload);
      if (relayState.outEvents.length > 24) relayState.outEvents.shift();
    }
  }

  function modeLabelFor(m) {
    if (m === 'coop') return 'Босс 3D (Кооператив)';
    if (m === 'free') return 'Свободный полёт (Вдвоём)';
    return '1 на 1 (Дуэль PvP)';
  }

  function updateMpBannerUI() {
    if (!mp.enabled) return;
    const connectedNow = isAnyMpConnected();
    mp.connected = connectedNow;
    elMpBanner.classList.add('open');
    elQuestCard.style.display = 'none';
    elMpCodeTag.textContent = '#' + mp.code;
    elMpDot.classList.toggle('ok', connectedNow);
    if (elMpLobbyDot) elMpLobbyDot.classList.toggle('ok', connectedNow);

    const modeTitle = modeLabelFor(mp.mode);
    if (elMpLobbyMode) elMpLobbyMode.textContent = modeTitle.toUpperCase();
    if (elMpLobbyCode) elMpLobbyCode.textContent = mp.code;

    lobbyModeBtns.forEach((btn) => {
      const m = btn.getAttribute('data-lobby-mode');
      btn.classList.toggle('active', m === mp.mode);
      btn.disabled = !mp.isHost;
    });

    if (elLobbyHostNick) {
      elLobbyHostNick.textContent = mp.isHost ? mp.nick : (connectedNow ? mp.remote.nick : 'Хост #' + mp.code);
    }
    if (elLobbyGuestNick) {
      elLobbyGuestNick.textContent = mp.isHost
        ? (connectedNow ? mp.remote.nick : 'Ожидание…')
        : mp.nick;
    }
    if (elLobbySlotGuest) {
      elLobbySlotGuest.classList.toggle('ready', connectedNow || !mp.isHost);
    }
    if (elLobbyGuestState) {
      if (mp.isHost) {
        elLobbyGuestState.textContent = connectedNow ? 'Подключён ✓' : ('Введите код #' + mp.code);
        elLobbyGuestState.classList.toggle('wait', !connectedNow);
      } else {
        elLobbyGuestState.textContent = connectedNow ? 'Подключён ✓' : 'Подключение…';
        elLobbyGuestState.classList.toggle('wait', !connectedNow);
      }
    }

    if (mp.mode === 'pvp') {
      elMpModeTag.textContent = '1 на 1 • Счёт ' + mp.myKills + ' : ' + mp.remoteKills;
    } else if (mp.mode === 'coop') {
      elMpModeTag.textContent = 'Кооператив vs Босс';
    } else {
      elMpModeTag.textContent = 'Свободный мир (2 игрока)';
    }

    const viaTxt = isP2pOpen() ? 'P2P' : (relayState.connected ? 'Облако' : '');
    const pingTxt = mp.pingMs > 0 ? ' • ' + mp.pingMs + ' мс' : '';
    const transportTxt = viaTxt ? ' [' + viaTxt + pingTxt + ']' : pingTxt;
    let statusStr;
    if (!connectedNow) {
      statusStr = mp.isHost ? 'Комната #' + mp.code + ' открыта — ждём друга…' : 'Подключение к комнате #' + mp.code + '…';
    } else {
      statusStr = 'Подключено: ' + mp.remote.nick + transportTxt;
    }
    elMpStatusText.textContent = statusStr;
    if (elMpLobbyStatus) elMpLobbyStatus.textContent = statusStr;

    if (btnLobbyStart) {
      if (mp.isHost) {
        btnLobbyStart.style.display = '';
        btnLobbyStart.disabled = !connectedNow;
        btnLobbyStart.classList.toggle('locked', !connectedNow);
        btnLobbyStart.textContent = connectedNow ? 'Начать матч ▶' : 'Ждём друга…';
      } else {
        btnLobbyStart.style.display = '';
        btnLobbyStart.disabled = true;
        btnLobbyStart.classList.add('locked');
        btnLobbyStart.textContent = connectedNow ? 'Ждём старт хоста…' : 'Подключение…';
      }
    }
    if (elMpLobby) {
      elMpLobby.classList.toggle('open', !mp.matchStarted);
    }
  }

  // Spawn BOTH players close together (4-5m apart) in direct line of sight on flat ground!
  function applyMultiplayerSpawn() {
    if (!mp.enabled) return;
    let sx, sz, yaw, rx, rz, ryaw;
    if (mp.mode === 'coop') {
      // Side by side in front of 3D Boss Zvorochiv (4.4m apart)
      sx = mp.isHost ? -2.2 : 2.2;
      sz = 122;
      yaw = Math.PI;
      rx = mp.isHost ? 2.2 : -2.2;
      rz = 122;
      ryaw = Math.PI;
      bossBattle.maxHp = 1400;
      bossBattle.hp = 1400;
      bossBattle.active = mp.matchStarted;
      elBossHud.classList.toggle('open', mp.matchStarted);
    } else {
      // Facing each other on flat open Central Plaza (5m apart, clear direct line of sight)
      sx = mp.isHost ? -2.5 : 2.5;
      sz = 10;
      yaw = mp.isHost ? -Math.PI * 0.5 : Math.PI * 0.5;
      rx = mp.isHost ? 2.5 : -2.5;
      rz = 10;
      ryaw = mp.isHost ? Math.PI * 0.5 : -Math.PI * 0.5;
      bossBattle.active = false;
      elBossHud.classList.remove('open');
    }
    const sy = getGroundHeight(sx, sz) + 2.2;
    const ry = getGroundHeight(rx, rz) + 2.2;
    player.pos.set(sx, sy, sz);
    player.yaw = yaw;
    camState.yaw = yaw;
    player.vel.set(0, 0, 0);
    player.hp = player.maxHp;
    player.shield = 0;

    mp.remote.targetPos.set(rx, ry, rz);
    mp.remote.targetYaw = ryaw;
    mp.remote.yaw = ryaw;
    if (!mp.remote.hasPos) {
      remoteHero3D.position.set(rx, ry, rz);
      remoteHero3D.rotation.y = ryaw;
    }
  }

  function buildMyMovePacket() {
    const p = {
      t: 'mv',
      x: +player.pos.x.toFixed(2),
      y: +player.pos.y.toFixed(2),
      z: +player.pos.z.toFixed(2),
      yaw: +player.yaw.toFixed(3),
      f: 0, r: 0, tb: false, ls: player.laserT > 0, sh: player.shield > 0,
      hp: Math.ceil(player.hp),
      maxHp: player.maxHp
    };
    if (mp.isHost && mp.mode === 'coop') {
      p.bx = +boss3D.position.x.toFixed(2);
      p.by = +boss3D.position.y.toFixed(2);
      p.bz = +boss3D.position.z.toFixed(2);
      p.bhp = Math.ceil(bossBattle.hp);
      p.bmax = bossBattle.maxHp;
      p.bph = bossBattle.phase;
    }
    return p;
  }

  function sendInitialPositionNow() {
    const pkt = buildMyMovePacket();
    relayState.latestMyState = pkt;
    mpSendEvent(pkt);
  }

  function startMultiplayerMatch(fromRemote) {
    mp.matchStarted = true;
    mp.remote.hasPos = false;
    applyMultiplayerSpawn();
    if (mp.mode === 'coop') {
      bossBattle.active = true;
      elBossHud.classList.add('open');
    }
    remoteHero3D.visible = isAnyMpConnected();
    updateNameTagSprite(remoteTag, mp.remote.nick, mp.remote.hp, mp.remote.maxHp);
    updateMpBannerUI();
    sendInitialPositionNow();
    if (!fromRemote && mp.isHost) {
      mpSendEvent({ t: 'startMatch', mode: mp.mode });
      fetch(MP_RELAY_API + '/api/room/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: mp.code, mode: mp.mode })
      }).catch(() => {});
    }
    playSfx('ring');
    showToast(
      mp.mode === 'coop'
        ? 'Кооперативный бой против 3D Босса Зворочива начался!'
        : mp.mode === 'free'
          ? 'Свободный 3D-полёт вдвоём начался!'
          : 'Матч 1 на 1 начался!'
    );
  }

  function handleMpPacket(data) {
    if (!data || typeof data !== 'object') return;
    if (data.t === 'ping') {
      mpSendEvent({ t: 'pong', ts: data.ts });
      return;
    }
    if (data.t === 'pong') {
      if (typeof data.ts === 'number') {
        mp.pingMs = Math.max(1, Math.min(999, Math.round(performance.now() - data.ts)));
        updateMpBannerUI();
      }
      return;
    }
    if (data.t === 'mode') {
      if (!mp.isHost && (data.mode === 'coop' || data.mode === 'pvp' || data.mode === 'free')) {
        mp.mode = data.mode;
        applyMultiplayerSpawn();
        updateMpBannerUI();
        showToast('Хост выбрал режим: ' + modeLabelFor(mp.mode));
      }
      return;
    }
    if (data.t === 'mv') {
      const groundSafeY = Math.max(getGroundHeight(data.x || 0, data.z || 0) + 1.65, Number(data.y) || 2.2);
      mp.remote.targetPos.set(Number(data.x) || 0, groundSafeY, Number(data.z) || 0);
      mp.remote.targetYaw = Number(data.yaw) || 0;
      if (!mp.remote.hasPos) {
        mp.remote.hasPos = true;
        remoteHero3D.position.copy(mp.remote.targetPos);
        mp.remote.yaw = mp.remote.targetYaw;
        remoteHero3D.rotation.y = mp.remote.yaw;
      }
      mp.remote.fwd = data.f || 0;
      mp.remote.right = data.r || 0;
      mp.remote.turbo = !!data.tb;
      mp.remote.laser = !!data.ls;
      mp.remote.shield = !!data.sh;
      if (typeof data.hp === 'number') mp.remote.hp = data.hp;
      if (typeof data.maxHp === 'number') mp.remote.maxHp = data.maxHp;
      remoteHero3D.visible = mp.remote.alive;
      if (!mp.isHost && mp.mode === 'coop' && typeof data.bhp === 'number') {
        boss3D.position.set(data.bx, data.by, data.bz);
        bossBattle.hp = data.bhp;
        bossBattle.maxHp = data.bmax || 1400;
        bossBattle.phase = data.bph || 1;
        bossBattle.active = mp.matchStarted && bossBattle.hp > 0;
        elBossHud.classList.toggle('open', bossBattle.active);
      }
      return;
    }
    if (data.t === 'hello') {
      mp.remote.nick = String(data.nick || 'Друг').slice(0, 16);
      if (!mp.isHost && (data.mode === 'coop' || data.mode === 'pvp' || data.mode === 'free')) {
        mp.mode = data.mode;
        applyMultiplayerSpawn();
      }
      mp.connected = true;
      remoteHero3D.visible = true;
      updateNameTagSprite(remoteTag, mp.remote.nick, mp.remote.hp, mp.remote.maxHp);
      updateMpBannerUI();
      mpSendEvent({ t: 'helloAck', nick: mp.nick, mode: mp.mode, started: mp.matchStarted });
      sendInitialPositionNow();
      if (!mp.helloAck) {
        mp.helloAck = true;
        showToast('Игрок ' + mp.remote.nick + ' подключился!');
        playSfx('ring');
      }
      return;
    }
    if (data.t === 'helloAck') {
      mp.remote.nick = String(data.nick || 'Друг').slice(0, 16);
      if (!mp.isHost && (data.mode === 'coop' || data.mode === 'pvp' || data.mode === 'free')) {
        mp.mode = data.mode;
        applyMultiplayerSpawn();
      }
      mp.connected = true;
      mp.helloAck = true;
      remoteHero3D.visible = true;
      updateNameTagSprite(remoteTag, mp.remote.nick, mp.remote.hp, mp.remote.maxHp);
      updateMpBannerUI();
      sendInitialPositionNow();
      if (!mp.isHost && data.started && !mp.matchStarted) {
        startMultiplayerMatch(true);
      }
      return;
    }
    if (data.t === 'startMatch') {
      if (data.mode === 'coop' || data.mode === 'pvp' || data.mode === 'free') mp.mode = data.mode;
      if (!mp.matchStarted) startMultiplayerMatch(true);
      return;
    }
    if (data.t === 'shot') {
      const m = createCupMesh3D(false);
      m.position.set(data.x, data.y, data.z);
      scene.add(m);
      remoteShots.push({ mesh: m, vel: new THREE.Vector3(data.vx, data.vy, data.vz), life: 1.9 });
      return;
    }
    if (data.t === 'hitPlayer' && mp.mode === 'pvp' && mp.matchStarted && mp.respawnT <= 0) {
      let dmg = Math.max(1, Number(data.dmg) || 15);
      if (player.shield > 0) {
        const abs = Math.min(player.shield, dmg);
        player.shield -= abs;
        dmg -= abs;
      }
      if (dmg > 0) {
        player.hp = Math.max(0, player.hp - dmg);
        playSfx('hurt');
      }
      if (player.hp <= 0) {
        mp.remoteKills += 1;
        mp.respawnT = 3.0;
        updateMpBannerUI();
        mpSendEvent({ t: 'killed' });
        showToast('Вас победил ' + mp.remote.nick + '! Возрождение через 3 сек…');
      }
      return;
    }
    if (data.t === 'killed') {
      mp.myKills += 1;
      mp.remote.alive = false;
      remoteHero3D.visible = false;
      updateMpBannerUI();
      playSfx('win');
      showToast('Победа в стычке! Счёт ' + mp.myKills + ' : ' + mp.remoteKills);
      return;
    }
    if (data.t === 'respawn') {
      mp.remote.alive = true;
      mp.remote.hp = 100;
      mp.remote.targetPos.set(data.x, data.y, data.z);
      remoteHero3D.position.set(data.x, data.y, data.z);
      remoteHero3D.visible = true;
      return;
    }
    if (data.t === 'bossDmg' && mp.isHost && mp.mode === 'coop' && bossBattle.active) {
      damageBoss3D(Number(data.dmg) || 24);
      return;
    }
    if (data.t === 'bossNoodle' && !mp.isHost && mp.mode === 'coop') {
      const mesh = createNoodleMesh3D(!!data.bomb);
      mesh.position.set(data.x, data.y, data.z);
      scene.add(mesh);
      bossNoodles.push({ mesh, vel: new THREE.Vector3(data.vx, data.vy, data.vz), bomb: !!data.bomb, life: 3.4 });
      return;
    }
    if (data.t === 'bossWin' && !mp.isHost) {
      bossBattle.active = false;
      bossBattle.hp = 0;
      elBossHud.classList.remove('open');
      bossNoodles.forEach((n) => scene.remove(n.mesh));
      bossNoodles.length = 0;
      rewardMainCoins(1500);
      playSfx('win');
      showToast('Кооперативная победа! +1 500 монет!');
    }
  }

  function copyRoomCode() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(mp.code).then(
        () => showToast('Код ' + mp.code + ' скопирован!'),
        () => showToast('Код комнаты: ' + mp.code)
      );
    } else {
      showToast('Код комнаты: ' + mp.code);
    }
  }

  async function startCloudRelay() {
    relayState.active = true;
    const role = mp.isHost ? 'host' : 'guest';
    const endpoint = mp.isHost ? '/api/room/create' : '/api/room/join';
    try {
      const res = await fetch(MP_RELAY_API + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: mp.code, nick: mp.nick, mode: mp.mode })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.room) {
          if (!mp.isHost && data.room.mode) {
            mp.mode = data.room.mode;
            applyMultiplayerSpawn();
          }
          if (!mp.isHost && data.room.hostNick) {
            mp.remote.nick = data.room.hostNick;
            updateNameTagSprite(remoteTag, mp.remote.nick, mp.remote.hp, mp.remote.maxHp);
          }
          updateMpBannerUI();
        }
      }
    } catch (_) {}

    const tickRelay = async () => {
      if (!relayState.active || relayState.inFlight) return;
      // If direct PeerJS P2P is connected during gameplay, poll relay slowly (1.5s) just as backup;
      // otherwise poll rapidly (~100ms in game, ~600ms in lobby) for crisp real-time sync!
      const interval = isP2pOpen() && mp.matchStarted ? 1500 : (mp.matchStarted ? 95 : 550);
      const now = performance.now();
      if (now - relayState.lastSyncMs < interval) return;
      relayState.lastSyncMs = now;
      relayState.inFlight = true;
      const t0 = performance.now();
      try {
        const outEv = relayState.outEvents.splice(0, relayState.outEvents.length);
        const stateToSend = relayState.latestMyState || buildMyMovePacket();
        const res = await fetch(MP_RELAY_API + '/api/room/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: mp.code, role, nick: mp.nick, state: stateToSend, events: outEv })
        });
        if (res.ok) {
          const data = await res.json();
          const rtt = Math.max(1, Math.min(999, Math.round(performance.now() - t0)));
          if (!isP2pOpen()) mp.pingMs = rtt;
          const wasConn = relayState.connected;
          relayState.connected = !!data.peerConnected;
          if (data.room) {
            const peerNick = mp.isHost ? data.room.guestNick : data.room.hostNick;
            if (peerNick && peerNick !== mp.remote.nick) {
              mp.remote.nick = peerNick;
              updateNameTagSprite(remoteTag, mp.remote.nick, mp.remote.hp, mp.remote.maxHp);
            }
            if (!mp.isHost && data.room.mode && data.room.mode !== mp.mode) {
              mp.mode = data.room.mode;
              applyMultiplayerSpawn();
            }
            if (!mp.isHost && data.room.started && !mp.matchStarted) {
              startMultiplayerMatch(true);
            }
          }
          if (relayState.connected && !wasConn && !mp.helloAck) {
            mp.helloAck = true;
            remoteHero3D.visible = true;
            showToast('Игрок ' + mp.remote.nick + ' подключился!');
            playSfx('ring');
          }
          if (relayState.connected && !isP2pOpen() && data.peerState) {
            handleMpPacket(data.peerState);
          }
          if (Array.isArray(data.peerEvents)) {
            for (const ev of data.peerEvents) handleMpPacket(ev);
          }
          updateMpBannerUI();
        }
      } catch (_) {
      } finally {
        relayState.inFlight = false;
      }
    };

    relayState.timer = setInterval(tickRelay, 90);
    tickRelay();
  }

  function initPeerMultiplayer() {
    if (!mp.enabled || mp.code.length !== 4) return;
    applyMultiplayerSpawn();
    updateMpBannerUI();

    if (btnMpCopy) btnMpCopy.addEventListener('click', copyRoomCode);
    if (btnLobbyCopy) btnLobbyCopy.addEventListener('click', copyRoomCode);

    // Host live mode switcher inside Lobby
    lobbyModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!mp.isHost) return;
        const m = btn.getAttribute('data-lobby-mode');
        if (m !== 'pvp' && m !== 'coop' && m !== 'free') return;
        mp.mode = m;
        applyMultiplayerSpawn();
        updateMpBannerUI();
        mpSendEvent({ t: 'mode', mode: m });
        fetch(MP_RELAY_API + '/api/room/mode', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: mp.code, mode: m })
        }).catch(() => {});
      });
    });

    if (btnLobbyStart) {
      btnLobbyStart.addEventListener('click', () => {
        if (mp.isHost && isAnyMpConnected()) startMultiplayerMatch(false);
      });
    }
    if (btnLobbyLeave) {
      btnLobbyLeave.addEventListener('click', () => {
        relayState.active = false;
        if (relayState.timer) clearInterval(relayState.timer);
        if (mp.peer) { try { mp.peer.destroy(); } catch (_) {} }
        window.location.href = './schreba-game.html#rooms';
      });
    }

    // 1. Start Render Cloud Relay immediately (100% reliable on 4G/5G/iPhone/Android/Web)
    startCloudRelay();

    // 2. Also start direct PeerJS P2P in parallel for ultra-low latency when NAT allows
    const peerCfg = {
      debug: 1,
      config: {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
          { urls: 'stun:stun2.l.google.com:19302' }
        ]
      }
    };

    const roomPeerId = 'schreba-openworld-3d-v2-' + mp.code;
    const peer = mp.isHost ? new Peer(roomPeerId, peerCfg) : new Peer(undefined, peerCfg);
    mp.peer = peer;

    function onChannelOpen(conn, isMove) {
      mp.connected = true;
      updateMpBannerUI();
      if (!isMove) {
        mpSendEvent({ t: 'hello', nick: mp.nick, mode: mp.mode });
        sendInitialPositionNow();
        mpSendEvent({ t: 'ping', ts: performance.now() });
        if (!mp.isHost && !mp.moveConn && mp.peer && !mp.peer.destroyed) {
          try {
            const cMove = mp.peer.connect(roomPeerId, { label: 'move', reliable: false, serialization: 'json' });
            attachConn(cMove);
          } catch (_) {}
        }
      }
    }

    function attachConn(conn) {
      const isMove = conn.label === 'move';
      if (isMove) mp.moveConn = conn;
      else mp.evConn = conn;

      if (conn.open) {
        onChannelOpen(conn, isMove);
      } else {
        conn.on('open', () => onChannelOpen(conn, isMove));
      }
      conn.on('data', handleMpPacket);
      conn.on('close', () => {
        if (isMove) mp.moveConn = null;
        else mp.evConn = null;
        if (!isAnyMpConnected()) {
          mp.connected = false;
          mp.helloAck = false;
          mp.pingMs = 0;
          remoteHero3D.visible = false;
          updateMpBannerUI();
          showToast('Второй игрок отключился');
        }
      });
    }

    peer.on('open', () => {
      if (mp.isHost) {
        updateMpBannerUI();
      } else {
        const cEv = peer.connect(roomPeerId, { label: 'events', reliable: true, serialization: 'json' });
        attachConn(cEv);
      }
    });

    peer.on('connection', (conn) => {
      attachConn(conn);
    });

    peer.on('disconnected', () => {
      if (!peer.destroyed) {
        try { peer.reconnect(); } catch (_) {}
      }
    });

    peer.on('error', () => {
      // Cloud Relay keeps room working even if PeerJS signaling/NAT fails!
      updateMpBannerUI();
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    elToast.textContent = msg;
    elToast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elToast.classList.remove('show'), 2600);
  }

  function startDialogue(lines, onDone) {
    dialogueQueue = lines.slice();
    dialogueCallback = onDone || null;
    showNextDialogue();
  }

  function showNextDialogue() {
    if (dialogueQueue.length === 0) {
      elDialogue.classList.remove('open');
      const cb = dialogueCallback;
      dialogueCallback = null;
      if (cb) cb();
      return;
    }
    const line = dialogueQueue.shift();
    elDlgWho.textContent = line.who;
    elDlgRole.textContent = line.role;
    elDlgText.textContent = line.text;
    elDialogue.classList.add('open');
    playSfx('talk');
  }

  function getActiveObjective() {
    if (state.chapter === 1) {
      return { title: 'Глава 1: Площадь Капучино', desc: 'Поговори с Баристой Капучем на площади [E]', target: NPCS[0].pos, color: 0xe2a447 };
    }
    if (state.chapter === 2) {
      if (!state.talkedNeon) {
        return { title: 'Глава 2: Неоновый след', desc: 'Лети на Север в Неон-Сити и найди Кибер-Бина [E]', target: NPCS[1].pos, color: 0x22d3ee };
      }
      const rem = state.ringsCleared.filter((v) => !v).length;
      const nextRing = skyRings.find((r) => !state.ringsCleared[r.idx]);
      return {
        title: 'Глава 2: Энергокольца (' + (3 - rem) + '/3)',
        desc: 'Пролети сквозь 3 светящихся кольца в небе Неон-Сити',
        target: nextRing ? nextRing.pos : NPCS[1].pos,
        color: 0x22d3ee
      };
    }
    if (state.chapter === 3) {
      if (!state.talkedIce) {
        return { title: 'Глава 3: Холодная обжарка', desc: 'Лети на Запад на Ледяной Хребет к Леди Фрост [E]', target: NPCS[2].pos, color: 0x7dd3fc };
      }
      const rem = state.totemsCleared.filter((v) => !v).length;
      const nextT = totems.find((t) => !state.totemsCleared[t.idx]);
      return {
        title: 'Глава 3: Лапше-Тотемы (' + (3 - rem) + '/3)',
        desc: 'Разбей 3 тотема выстрелами кофе [F / Клик]',
        target: nextT ? nextT.pos : NPCS[2].pos,
        color: 0x7dd3fc
      };
    }
    if (state.chapter === 4) {
      if (!state.talkedVolcano) {
        return { title: 'Глава 4: Кузница Эспрессо', desc: 'Лети на Восток в Долину Обжарки к Мастеру Эспрессо [E]', target: NPCS[3].pos, color: 0xfb923c };
      }
      const rem = state.braziersCleared.filter((v) => !v).length;
      const nextB = braziers.find((b) => !state.braziersCleared[b.idx]);
      return {
        title: 'Глава 4: Жаровни (' + (3 - rem) + '/3)',
        desc: 'Зажги 3 вулканические жаровни (подлети ближе)',
        target: nextB ? nextB.pos : NPCS[3].pos,
        color: 0xfb923c
      };
    }
    if (state.chapter === 5) {
      return {
        title: 'Глава 5: Цитадель Спагетти',
        desc: bossBattle.active ? 'Победи 3D Босса Зворочива! Кофе [F], Лазер [2], Щит [3]' : 'Лети на Юг в Цитадель и сразись со Зворочивым!',
        target: new THREE.Vector3(0, 8, 152),
        color: 0xef4444
      };
    }
    return {
      title: 'Свободный режим 3D',
      desc: 'Исследуй мир, собери 15 золотых чашек или сразись со Зворочивым на Юге!',
      target: null,
      color: 0xfacc15
    };
  }

  function syncWorldObjectsVisibility() {
    skyRings.forEach((r) => {
      r.mesh.visible = state.chapter >= 2 && !state.ringsCleared[r.idx];
    });
    totems.forEach((t) => {
      t.group.visible = !state.totemsCleared[t.idx];
    });
    braziers.forEach((b) => {
      b.flame.visible = !!state.braziersCleared[b.idx];
    });
    goldenCupObjs.forEach((c) => {
      c.mesh.visible = !state.goldenCups[c.idx];
    });
  }
  syncWorldObjectsVisibility();

  // =========================================================================
  // Player Combat Actions (Coffee Throw, Eye Laser, Coffee Shield)
  // =========================================================================
  function fireCoffeeShot() {
    if (player.fireCd > 0 || elDialogue.classList.contains('open') || mapOpen || paused) return;
    player.fireCd = 0.28;
    const dir = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw)).normalize();
    // Auto-aim gently toward Boss Zvorochiv if in Citadel fight
    if (bossBattle.active) {
      const toBoss = boss3D.position.clone().sub(player.pos);
      if (toBoss.length() < 75) dir.copy(toBoss.normalize());
    }
    const mesh = createCupMesh3D(false);
    mesh.position.copy(player.pos).add(new THREE.Vector3(0, 1.0, 0)).addScaledVector(dir, 1.5);
    scene.add(mesh);
    const vShot = dir.multiplyScalar(58);
    playerShots.push({ mesh, vel: vShot, life: 1.9 });
    if (mp.enabled && mp.connected) {
      mpSendEvent({ t: 'shot', x: mesh.position.x, y: mesh.position.y, z: mesh.position.z, vx: vShot.x, vy: vShot.y, vz: vShot.z });
    }
    playSfx('shoot');
  }

  function activateEyeLaser() {
    if (!state.cores.flame) {
      showToast('Лазер откроется в Главе 4 (Долина Обжарки)');
      return;
    }
    if (player.laserCd > 0) {
      showToast('Лазер перезаряжается (' + player.laserCd.toFixed(1) + 'с)');
      return;
    }
    player.laserT = 2.6;
    player.laserCd = 7.5;
    player.laserTick = 0;
    playSfx('laser');
    showToast('Двойной Лазер из глаз!');
  }

  function activateCoffeeShield() {
    if (!state.cores.ice) {
      showToast('Щит откроется в Главе 3 (Ледяной Хребет)');
      return;
    }
    if (player.shieldCd > 0) {
      showToast('Щит перезаряжается (' + player.shieldCd.toFixed(1) + 'с)');
      return;
    }
    player.shield = 60;
    player.shieldT = 5.5;
    player.shieldCd = 9.0;
    player.hp = Math.min(player.maxHp, player.hp + 20);
    playSfx('shield');
    showToast('Кофейный Щит +60 / +20 HP!');
  }

  function startBossBattle3D() {
    bossBattle.active = true;
    bossBattle.hp = bossBattle.maxHp;
    bossBattle.atkCd = 1.1;
    bossBattle.bombCd = 3.5;
    bossBattle.phase = 1;
    player.hp = player.maxHp;
    elBossHud.classList.add('open');
  }

  function handleInteract() {
    if (elDialogue.classList.contains('open')) {
      showNextDialogue();
      return;
    }
    if (mapOpen || paused) return;

    // Check nearby NPCs
    for (const npc of NPCS) {
      if (player.pos.distanceTo(npc.pos) < 13) {
        if (npc.id === 'barista') {
          if (state.chapter === 1) {
            startDialogue(DIALOGUES.plaza_intro, () => {
              state.talkedPlaza = true;
              state.chapter = 2;
              syncWorldObjectsVisibility();
              saveProgress();
              showToast('Глава 2 открыта: лети в Ночной Неон-Сити!');
            });
          } else if (state.chapter >= 6) {
            showToast('Бариста Капуч: «Славная победа, Жреба! Исследуй мир!»');
          } else {
            showToast('Бариста Капуч: «Следуй за золотым лучом-маяком!»');
          }
          return;
        }
        if (npc.id === 'cyber') {
          if (state.chapter === 2 && !state.talkedNeon) {
            startDialogue(DIALOGUES.neon_intro, () => {
              state.talkedNeon = true;
              syncWorldObjectsVisibility();
              saveProgress();
            });
          } else {
            showToast('Кибер-Бин: «Пролетай сквозь голубые кольца в небе!»');
          }
          return;
        }
        if (npc.id === 'frost') {
          if (state.chapter === 3 && !state.talkedIce) {
            startDialogue(DIALOGUES.ice_intro, () => {
              state.talkedIce = true;
              syncWorldObjectsVisibility();
              saveProgress();
            });
          } else {
            showToast('Леди Фрост: «Разбей 3 Лапше-Тотема горячим кофе (F)!»');
          }
          return;
        }
        if (npc.id === 'master') {
          if (state.chapter === 4 && !state.talkedVolcano) {
            startDialogue(DIALOGUES.volcano_intro, () => {
              state.talkedVolcano = true;
              syncWorldObjectsVisibility();
              saveProgress();
            });
          } else {
            showToast('Мастер Эспрессо: «Зажги все 3 вулканические жаровни!»');
          }
          return;
        }
      }
    }

    // Check if near Boss Zvorochiv in Free Roam to re-fight
    if (state.chapter === 6 && !bossBattle.active && player.pos.distanceTo(new THREE.Vector3(0, 4, 145)) < 28) {
      startDialogue(DIALOGUES.boss_intro, startBossBattle3D);
    }
  }

  function fastTravelTo(zoneId) {
    const z = ZONES.find((item) => item.id === zoneId);
    if (!z) return;
    const tx = z.x;
    const tz = z.id === 'citadel' ? z.z - 22 : z.z + 12;
    player.pos.set(tx, getGroundHeight(tx, tz) + 2.8, tz);
    player.vel.set(0, 0, 0);
    const faceYaw = z.id === 'citadel' ? Math.PI : z.id === 'ice' ? Math.PI * 0.5 : z.id === 'volcano' ? -Math.PI * 0.5 : 0;
    player.yaw = faceYaw;
    camState.yaw = faceYaw;
    mapOpen = false;
    elMapModal.classList.remove('open');
    showToast('Перелёт: ' + z.name);
    playSfx('ring');
  }

  // =========================================================================
  // Input Listeners (Keyboard, Mouse Orbit, HUD Buttons, Touch Controls)
  // =========================================================================
  window.addEventListener('keydown', (e) => {
    const code = e.code;
    keys[code] = true;
    if (code === 'KeyE') { e.preventDefault(); handleInteract(); }
    else if (code === 'KeyF') { e.preventDefault(); fireCoffeeShot(); }
    else if (code === 'Digit2' || code === 'KeyR') { e.preventDefault(); activateEyeLaser(); }
    else if (code === 'Digit3' || code === 'KeyQ') { e.preventDefault(); activateCoffeeShield(); }
    else if (code === 'KeyM') {
      e.preventDefault();
      mapOpen = !mapOpen;
      elMapModal.classList.toggle('open', mapOpen);
    } else if (code === 'Escape') {
      if (mapOpen) { mapOpen = false; elMapModal.classList.remove('open'); }
      else if (elDialogue.classList.contains('open')) { showNextDialogue(); }
      else {
        paused = !paused;
        elPauseModal.classList.toggle('open', paused);
      }
    }
  });
  window.addEventListener('keyup', (e) => { keys[e.code] = false; });

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (e.button === 0) {
      camState.dragging = true;
      camState.lastX = e.clientX;
      camState.lastY = e.clientY;
    }
  });
  window.addEventListener('pointermove', (e) => {
    if (!camState.dragging) return;
    const dx = e.clientX - camState.lastX;
    const dy = e.clientY - camState.lastY;
    camState.lastX = e.clientX;
    camState.lastY = e.clientY;
    camState.yaw -= dx * 0.0055;
    camState.pitch = Math.max(0.08, Math.min(0.82, camState.pitch + dy * 0.0045));
  });
  window.addEventListener('pointerup', () => { camState.dragging = false; });
  renderer.domElement.addEventListener('dblclick', () => fireCoffeeShot());

  // HUD Button Wiring
  document.getElementById('btnBackModes').addEventListener('click', () => {
    saveProgress();
    if (mp.peer) { try { mp.peer.destroy(); } catch (_) {} }
    window.location.href = mp.enabled ? './schreba-game.html#rooms' : './schreba-game.html#modes';
  });
  document.getElementById('btnOpenMap').addEventListener('click', () => {
    mapOpen = !mapOpen;
    elMapModal.classList.toggle('open', mapOpen);
  });
  document.getElementById('btnCloseMap').addEventListener('click', () => {
    mapOpen = false;
    elMapModal.classList.remove('open');
  });
  document.querySelectorAll('[data-travel]').forEach((btn) => {
    btn.addEventListener('click', () => fastTravelTo(btn.getAttribute('data-travel')));
  });
  document.getElementById('btnDlgNext').addEventListener('click', showNextDialogue);
  document.getElementById('btnSkillCoffee').addEventListener('click', fireCoffeeShot);
  elBtnLaser.addEventListener('click', activateEyeLaser);
  elBtnShield.addEventListener('click', activateCoffeeShield);
  document.getElementById('btnInteract').addEventListener('click', handleInteract);
  document.getElementById('btnPauseResume').addEventListener('click', () => { paused = false; elPauseModal.classList.remove('open'); });
  document.getElementById('btnPauseReset').addEventListener('click', () => {
    localStorage.removeItem(OW_SAVE_KEY);
    window.location.reload();
  });
  document.getElementById('btnPauseExit').addEventListener('click', () => {
    saveProgress();
    window.location.href = './schreba-game.html#modes';
  });

  // Virtual Thumbstick & Mobile Action Buttons
  const stickBase = document.getElementById('touchStick');
  const stickKnob = document.getElementById('touchKnob');
  if (stickBase) {
    stickBase.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      const r = stickBase.getBoundingClientRect();
      touchStick.active = true;
      touchStick.id = e.pointerId;
      touchStick.cx = r.left + r.width * 0.5;
      touchStick.cy = r.top + r.height * 0.5;
      stickBase.setPointerCapture(e.pointerId);
    });
    stickBase.addEventListener('pointermove', (e) => {
      if (!touchStick.active || e.pointerId !== touchStick.id) return;
      const maxR = 38;
      let dx = e.clientX - touchStick.cx;
      let dy = e.clientY - touchStick.cy;
      const d = Math.hypot(dx, dy);
      if (d > maxR) { dx = (dx / d) * maxR; dy = (dy / d) * maxR; }
      touchStick.dx = dx / maxR;
      touchStick.dy = dy / maxR;
      stickKnob.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
    });
    const endStick = () => {
      touchStick.active = false;
      touchStick.dx = 0;
      touchStick.dy = 0;
      stickKnob.style.transform = 'translate(0px, 0px)';
    };
    stickBase.addEventListener('pointerup', endStick);
    stickBase.addEventListener('pointercancel', endStick);
  }
  const btnTouchUp = document.getElementById('btnTouchUp');
  if (btnTouchUp) {
    btnTouchUp.addEventListener('pointerdown', (e) => { e.stopPropagation(); touchBtns.up = true; });
    btnTouchUp.addEventListener('pointerup', () => { touchBtns.up = false; });
    btnTouchUp.addEventListener('pointercancel', () => { touchBtns.up = false; });
  }
  const btnTouchTurbo = document.getElementById('btnTouchTurbo');
  if (btnTouchTurbo) {
    btnTouchTurbo.addEventListener('pointerdown', (e) => { e.stopPropagation(); touchBtns.turbo = true; });
    btnTouchTurbo.addEventListener('pointerup', () => { touchBtns.turbo = false; });
    btnTouchTurbo.addEventListener('pointercancel', () => { touchBtns.turbo = false; });
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // =========================================================================
  // Mini-Map Radar Renderer
  // =========================================================================
  function drawRadar(obj) {
    const rw = radarCanvas.width, rh = radarCanvas.height;
    const cx = rw * 0.5, cy = rh * 0.5;
    rctx.clearRect(0, 0, rw, rh);

    rctx.save();
    rctx.beginPath();
    rctx.arc(cx, cy, cx - 2, 0, Math.PI * 2);
    rctx.fillStyle = 'rgba(12, 6, 24, 0.84)';
    rctx.fill();
    rctx.strokeStyle = 'rgba(226, 164, 71, 0.55)';
    rctx.lineWidth = 2;
    rctx.stroke();
    rctx.clip();

    const scale = 0.29;
    // Cardinal roads
    rctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    rctx.lineWidth = 2;
    rctx.beginPath();
    rctx.moveTo(cx, cy - 150 * scale); rctx.lineTo(cx, cy + 150 * scale);
    rctx.moveTo(cx - 150 * scale, cy); rctx.lineTo(cx + 150 * scale, cy);
    rctx.stroke();

    // Zone dots
    for (const z of ZONES) {
      const zx = cx + z.x * scale;
      const zy = cy + z.z * scale;
      rctx.fillStyle = z.color;
      rctx.beginPath();
      rctx.arc(zx, zy, 5, 0, Math.PI * 2);
      rctx.fill();
    }

    // Objective target pulsing ring
    if (obj && obj.target) {
      const ox = cx + obj.target.x * scale;
      const oy = cy + obj.target.z * scale;
      rctx.strokeStyle = '#fde047';
      rctx.lineWidth = 2;
      rctx.beginPath();
      rctx.arc(ox, oy, 7 + Math.sin(performance.now() * 0.008) * 2.5, 0, Math.PI * 2);
      rctx.stroke();
    }

    // Remote multiplayer player cyan dot
    if (mp.enabled && mp.connected && mp.remote.alive) {
      const rpx = cx + remoteHero3D.position.x * scale;
      const rpy = cy + remoteHero3D.position.z * scale;
      rctx.fillStyle = '#38bdf8';
      rctx.beginPath();
      rctx.arc(rpx, rpy, 5.5, 0, Math.PI * 2);
      rctx.fill();
      rctx.strokeStyle = '#ffffff';
      rctx.lineWidth = 1.5;
      rctx.stroke();
    }

    // Player triangle
    const px = cx + player.pos.x * scale;
    const py = cy + player.pos.z * scale;
    rctx.save();
    rctx.translate(px, py);
    rctx.rotate(-player.yaw);
    rctx.fillStyle = '#ffffff';
    rctx.beginPath();
    rctx.moveTo(0, -6);
    rctx.lineTo(4.5, 5);
    rctx.lineTo(-4.5, 5);
    rctx.closePath();
    rctx.fill();
    rctx.restore();

    rctx.restore();
  }

  // =========================================================================
  // Main Simulation & Render Loop
  // =========================================================================
  let prevNow = performance.now();
  let elapsed = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) / 1000));
    prevNow = now;
    if (paused) {
      renderer.render(scene, camera);
      return;
    }
    elapsed += dt;

    // Cooldowns
    if (player.fireCd > 0) player.fireCd = Math.max(0, player.fireCd - dt);
    if (player.laserCd > 0) player.laserCd = Math.max(0, player.laserCd - dt);
    if (player.shieldCd > 0) player.shieldCd = Math.max(0, player.shieldCd - dt);
    if (player.shieldT > 0) {
      player.shieldT = Math.max(0, player.shieldT - dt);
      if (player.shieldT <= 0) player.shield = 0;
    }

    // Movement input
    const canMove = !elDialogue.classList.contains('open') && !mapOpen && (!mp.enabled || mp.matchStarted);
    let inFwd = 0, inRight = 0, inUp = 0;
    let turbo = false;

    if (canMove) {
      if (keys.KeyW || keys.ArrowUp) inFwd += 1;
      if (keys.KeyS || keys.ArrowDown) inFwd -= 1;
      if (keys.KeyD || keys.ArrowRight) inRight += 1;
      if (keys.KeyA || keys.ArrowLeft) inRight -= 1;
      if (touchStick.active) {
        inRight += touchStick.dx;
        inFwd -= touchStick.dy;
      }
      if (keys.Space || touchBtns.up) inUp += 1;
      if (keys.KeyC) inUp -= 1;
      turbo = (keys.ShiftLeft || keys.ShiftRight || touchBtns.turbo) && player.turboEnergy > 4;
    }

    const turboBoost = turbo ? (state.cores.speed ? 1.95 : 1.55) : 1.0;
    if (turbo && (Math.abs(inFwd) > 0.1 || Math.abs(inRight) > 0.1)) {
      player.turboEnergy = Math.max(0, player.turboEnergy - 28 * dt);
    } else {
      player.turboEnergy = Math.min(100, player.turboEnergy + 22 * dt);
    }

    const baseSpeed = 24 * turboBoost;
    const camSin = Math.sin(camState.yaw);
    const camCos = Math.cos(camState.yaw);
    const moveX = (-camSin * inFwd + camCos * inRight);
    const moveZ = (-camCos * inFwd - camSin * inRight);
    const moveLen = Math.hypot(moveX, moveZ);

    if (moveLen > 0.05) {
      const nx = moveX / Math.max(1, moveLen);
      const nz = moveZ / Math.max(1, moveLen);
      player.vel.x += (nx * baseSpeed - player.vel.x) * Math.min(1, dt * 7);
      player.vel.z += (nz * baseSpeed - player.vel.z) * Math.min(1, dt * 7);
      const targetYaw = Math.atan2(-nx, -nz);
      let diff = targetYaw - player.yaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      player.yaw += diff * Math.min(1, dt * 9);
    } else {
      player.vel.x *= Math.pow(0.06, dt);
      player.vel.z *= Math.pow(0.06, dt);
    }

    // Vertical hover / flight physics
    const groundY = getGroundHeight(player.pos.x, player.pos.z) + 1.85;
    if (inUp > 0) {
      player.vel.y += (18 - player.vel.y) * Math.min(1, dt * 6);
    } else if (inUp < 0) {
      player.vel.y += (-18 - player.vel.y) * Math.min(1, dt * 6);
    } else {
      // Gentle hover stabilization
      const targetHover = Math.max(groundY, player.pos.y - 3.2 * dt);
      player.vel.y += ((targetHover - player.pos.y) * 5 - player.vel.y) * Math.min(1, dt * 5);
    }

    player.pos.addScaledVector(player.vel, dt);
    player.pos.x = Math.max(-205, Math.min(205, player.pos.x));
    player.pos.z = Math.max(-205, Math.min(205, player.pos.z));
    const minY = getGroundHeight(player.pos.x, player.pos.z) + 1.65;
    if (player.pos.y < minY) { player.pos.y = minY; if (player.vel.y < 0) player.vel.y = 0; }
    if (player.pos.y > 42) player.pos.y = 42;

    // Update Hero 3D Model Animation
    hero3D.position.copy(player.pos);
    hero3D.position.y += Math.sin(elapsed * 3.8) * 0.18;
    hero3D.rotation.y = player.yaw;
    hero3D.rotation.z = -inRight * 0.16;
    hero3D.rotation.x = inFwd * 0.1;

    const u = hero3D.userData;
    const flameScale = (turbo ? 1.7 : 0.95) + Math.sin(elapsed * 36) * 0.18;
    u.flames.forEach((f) => f.scale.set(1, flameScale, 1));
    u.wheelGroup.rotation.z = -inRight * 0.5;
    u.ears[0].rotation.z = 0.42 + Math.sin(elapsed * 6) * 0.05;
    u.ears[1].rotation.z = -0.42 - Math.sin(elapsed * 6) * 0.05;
    u.shieldDome.visible = player.shield > 0 || player.shieldT > 0;
    u.laserGroup.visible = player.laserT > 0;
    u.glassesMat.emissive.setHex(player.laserT > 0 ? 0xff1133 : 0x000000);
    u.glassesMat.emissiveIntensity = player.laserT > 0 ? 2.5 : 0;

    // Eye Laser Continuous Damage
    if (player.laserT > 0) {
      player.laserT = Math.max(0, player.laserT - dt);
      player.laserTick -= dt;
      if (player.laserTick <= 0) {
        player.laserTick = 0.14;
        // Damage Boss if facing roughly towards him
        if (bossBattle.active) {
          const toB = boss3D.position.clone().sub(player.pos);
          const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
          if (toB.length() < 62 && toB.clone().setY(0).normalize().dot(fwd) > 0.65) {
            if (mp.enabled && !mp.isHost) mpSendEvent({ t: 'bossDmg', dmg: 24 });
            else damageBoss3D(24);
          }
        }
        // PvP Eye Laser hit on remote player
        if (mp.enabled && mp.connected && mp.mode === 'pvp' && mp.remote.alive) {
          const toR = remoteHero3D.position.clone().sub(player.pos);
          const fwd = new THREE.Vector3(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
          if (toR.length() < 52 && toR.clone().setY(0).normalize().dot(fwd) > 0.72) {
            mpSendEvent({ t: 'hitPlayer', dmg: 14 });
            playSfx('hit');
          }
        }
        // Also shatter nearby totems in laser path
        totems.forEach((tm) => {
          if (state.totemsCleared[tm.idx]) return;
          if (player.pos.distanceTo(tm.pos) < 38) hitTotem(tm, 2);
        });
      }
    }

    // Animate NPCs & Landmarks
    giantCup.rotation.y = elapsed * 0.45;
    if (npcCyber.userData.ring) npcCyber.userData.ring.rotation.z = elapsed * 1.4;
    npcCyber.position.y = getGroundHeight(0, -135) + Math.sin(elapsed * 2.8) * 0.35;
    if (npcFrost.userData.crown) npcFrost.userData.crown.rotation.y = elapsed * 1.6;
    if (npcMaster.userData.core) {
      const sc = 1 + Math.sin(elapsed * 5) * 0.08;
      npcMaster.userData.core.scale.setScalar(sc);
    }

    // Golden Cups Collection
    goldenCupObjs.forEach((c) => {
      if (state.goldenCups[c.idx]) return;
      c.mesh.rotation.y = elapsed * 2.2 + c.idx;
      c.mesh.position.y = c.baseY + Math.sin(elapsed * 3 + c.idx) * 0.45;
      if (player.pos.distanceTo(c.mesh.position) < 4.2) {
        state.goldenCups[c.idx] = true;
        c.mesh.visible = false;
        rewardMainCoins(100);
        saveProgress();
        playSfx('cup');
        showToast('Золотой капучино! +100 монет (' + state.goldenCups.filter(Boolean).length + '/15)');
      }
    });

    // Chapter 2: Sky Rings Check
    if (state.chapter === 2 && state.talkedNeon) {
      skyRings.forEach((r) => {
        if (state.ringsCleared[r.idx]) return;
        r.mesh.rotation.z = elapsed * 1.5;
        if (player.pos.distanceTo(r.pos) < 6.4) {
          state.ringsCleared[r.idx] = true;
          r.mesh.visible = false;
          playSfx('ring');
          const doneCount = state.ringsCleared.filter(Boolean).length;
          showToast('Энергокольцо пройдено (' + doneCount + '/3)!');
          if (doneCount === 3) {
            state.cores.speed = true;
            state.chapter = 3;
            saveProgress();
            startDialogue(DIALOGUES.neon_done);
          } else {
            saveProgress();
          }
        }
      });
    }

    // Chapter 4: Volcanic Braziers Check
    if (state.chapter === 4 && state.talkedVolcano) {
      braziers.forEach((b) => {
        if (state.braziersCleared[b.idx]) return;
        b.ring.rotation.z = elapsed * 2;
        if (player.pos.distanceTo(b.pos) < 6.5) {
          state.braziersCleared[b.idx] = true;
          b.flame.visible = true;
          playSfx('ring');
          const doneCount = state.braziersCleared.filter(Boolean).length;
          showToast('Жаровня зажжена (' + doneCount + '/3)!');
          if (doneCount === 3) {
            state.cores.flame = true;
            state.chapter = 5;
            saveProgress();
            startDialogue(DIALOGUES.volcano_done);
          } else {
            saveProgress();
          }
        }
      });
    }

    // Chapter 5 Trigger: Entering Spaghetti Citadel Arena
    if (state.chapter === 5 && !bossBattle.active && !elDialogue.classList.contains('open')) {
      if (player.pos.distanceTo(new THREE.Vector3(0, 4, 145)) < 36) {
        startDialogue(DIALOGUES.boss_intro, startBossBattle3D);
      }
    }

    // Update Player Coffee Shots
    for (let i = playerShots.length - 1; i >= 0; i--) {
      const s = playerShots[i];
      s.mesh.position.addScaledVector(s.vel, dt);
      s.mesh.rotation.x += 6 * dt;
      s.life -= dt;
      let remove = s.life <= 0;

      // Hit Totems (Chapter 3)
      if (!remove && state.chapter === 3 && state.talkedIce) {
        for (const tm of totems) {
          if (state.totemsCleared[tm.idx]) continue;
          if (s.mesh.position.distanceTo(tm.pos) < 4.2) {
            hitTotem(tm, 1);
            remove = true;
            break;
          }
        }
      }

      // Hit 3D Boss Zvorochiv
      if (!remove && bossBattle.active) {
        if (s.mesh.position.distanceTo(boss3D.position) < 4.8) {
          if (mp.enabled && !mp.isHost) mpSendEvent({ t: 'bossDmg', dmg: 26 });
          else damageBoss3D(26);
          remove = true;
        }
      }
      // Hit Remote Player in PvP 1v1
      if (!remove && mp.enabled && mp.connected && mp.mode === 'pvp' && mp.remote.alive) {
        if (s.mesh.position.distanceTo(remoteHero3D.position) < 3.0) {
          mpSendEvent({ t: 'hitPlayer', dmg: 18 });
          playSfx('hit');
          remove = true;
        }
      }

      if (remove) {
        scene.remove(s.mesh);
        playerShots.splice(i, 1);
      }
    }

    // Update 3D Boss Zvorochiv Swing & Noodle Attacks
    bossBattle.swingT += dt;
    const swAmp = bossBattle.active ? 18 : 8;
    boss3D.position.x = Math.sin(bossBattle.swingT * (bossBattle.phase >= 2 ? 1.45 : 0.95)) * swAmp;
    boss3D.position.y = 11.5 + Math.cos(bossBattle.swingT * 2.1) * 1.4;
    boss3D.userData.bodyPivot.rotation.z = Math.cos(bossBattle.swingT * 0.95) * 0.14;
    if (bossBattle.hitFlash > 0) {
      bossBattle.hitFlash = Math.max(0, bossBattle.hitFlash - dt);
      boss3D.userData.pastaSkin.emissive.setHex(bossBattle.hitFlash > 0 ? 0x662200 : 0x000000);
    }

    if (bossBattle.active && (!mp.enabled || mp.isHost)) {
      bossBattle.phase = bossBattle.hp < bossBattle.maxHp * 0.45 ? 2 : 1;
      bossBattle.atkCd -= dt;
      if (bossBattle.atkCd <= 0) {
        bossBattle.atkCd = bossBattle.phase === 2 ? 0.85 : 1.25;
        spawnBossNoodle(false);
      }
      bossBattle.bombCd -= dt;
      if (bossBattle.bombCd <= 0) {
        bossBattle.bombCd = bossBattle.phase === 2 ? 2.8 : 4.0;
        spawnBossNoodle(true);
      }
    }

    // Update Boss 3D Noodles
    for (let i = bossNoodles.length - 1; i >= 0; i--) {
      const nd = bossNoodles[i];
      nd.mesh.position.addScaledVector(nd.vel, dt);
      nd.mesh.rotation.x += 4.5 * dt;
      nd.mesh.rotation.y += 3.2 * dt;
      nd.life -= dt;
      let rem = nd.life <= 0 || nd.mesh.position.y < 0;

      if (!rem && nd.mesh.position.distanceTo(player.pos) < (nd.bomb ? 3.2 : 2.3)) {
        let dmg = nd.bomb ? 22 : 12;
        if (player.shield > 0) {
          const abs = Math.min(player.shield, dmg);
          player.shield -= abs;
          dmg -= abs;
        }
        if (dmg > 0) {
          player.hp = Math.max(0, player.hp - dmg);
          playSfx('hurt');
        }
        if (player.hp <= 0) {
          bossBattle.active = false;
          elBossHud.classList.remove('open');
          player.hp = player.maxHp;
          player.pos.set(0, 3, 108);
          showToast('Жреба отступил! Подлечись и попробуй снова!');
        }
        rem = true;
      }

      if (rem) {
        scene.remove(nd.mesh);
        bossNoodles.splice(i, 1);
      }
    }

    // Current Zone Detection & Dynamic Fog
    let nearestZone = ZONES[0];
    let bestD = Infinity;
    for (const z of ZONES) {
      const d = Math.hypot(player.pos.x - z.x, player.pos.z - z.z);
      if (d < bestD) { bestD = d; nearestZone = z; }
    }
    scene.fog.color.lerp(new THREE.Color(nearestZone.fog), dt * 2.5);
    scene.background.lerp(new THREE.Color(nearestZone.fog), dt * 2.5);

    // Objective Beacon & HUD Update
    const obj = getActiveObjective();
    if (obj.target) {
      beaconMesh.visible = true;
      beaconMesh.position.set(obj.target.x, 32, obj.target.z);
      beaconMat.color.setHex(obj.color);
    } else {
      beaconMesh.visible = false;
    }

    // Nearby NPC Interaction Prompt
    let nearLabel = '';
    for (const npc of NPCS) {
      if (player.pos.distanceTo(npc.pos) < 13) {
        nearLabel = 'Нажми [E] — поговорить с ' + npc.name;
        break;
      }
    }
    if (!nearLabel && state.chapter === 6 && !bossBattle.active && player.pos.distanceTo(new THREE.Vector3(0, 4, 145)) < 28) {
      nearLabel = 'Нажми [E] — реванш с 3D Боссом Зворочивым';
    }
    elPrompt.textContent = nearLabel;
    elPrompt.classList.toggle('show', !!nearLabel && !elDialogue.classList.contains('open') && !mapOpen);

    // Update DOM HUD
    elZone.textContent = nearestZone.name;
    elZone.style.borderColor = nearestZone.color;
    elQuestTitle.textContent = obj.title;
    elQuestDesc.textContent = obj.desc;
    elHpFill.style.width = Math.round((player.hp / player.maxHp) * 100) + '%';
    elHpText.textContent = Math.ceil(player.hp) + ' HP' + (player.shield > 0 ? ' (+' + Math.ceil(player.shield) + ' щит)' : '');
    elTurboFill.style.width = Math.round(player.turboEnergy) + '%';
    elCupsCount.textContent = state.goldenCups.filter(Boolean).length + ' / 15';
    const coreCount = (state.cores.speed ? 1 : 0) + (state.cores.ice ? 1 : 0) + (state.cores.flame ? 1 : 0);
    elCores.textContent = coreCount + ' / 3';

    elBtnLaser.classList.toggle('locked', !state.cores.flame);
    elBtnShield.classList.toggle('locked', !state.cores.ice);
    elBtnLaser.textContent = !state.cores.flame ? 'Лазер 🔒' : (player.laserCd > 0 ? 'Лазер ' + player.laserCd.toFixed(1) + 'с' : 'Лазер [2]');
    elBtnShield.textContent = !state.cores.ice ? 'Щит 🔒' : (player.shieldCd > 0 ? 'Щит ' + player.shieldCd.toFixed(1) + 'с' : 'Щит [3]');

    if (bossBattle.active) {
      elBossHpFill.style.width = Math.round((bossBattle.hp / bossBattle.maxHp) * 100) + '%';
      elBossHpText.textContent = Math.ceil(bossBattle.hp) + ' / ' + bossBattle.maxHp + ' HP';
    }

    // Multiplayer 25Hz movement sync (reliable: false) + smooth lerp for remote player
    if (mp.enabled) {
      if (mp.respawnT > 0) {
        mp.respawnT = Math.max(0, mp.respawnT - dt);
        hero3D.visible = false;
        if (mp.respawnT <= 0) {
          hero3D.visible = true;
          player.hp = player.maxHp;
          player.shield = 0;
          const rx = (Math.random() - 0.5) * 26;
          const rz = mp.mode === 'coop' ? 120 : (Math.random() - 0.5) * 26;
          player.pos.set(rx, getGroundHeight(rx, rz) + 2.8, rz);
          mpSendEvent({ t: 'respawn', x: player.pos.x, y: player.pos.y, z: player.pos.z });
          showToast('Вы возродились!');
        }
      }
      if (mp.connected) {
        mp.pingAcc += dt;
        if (mp.pingAcc >= 1.5) {
          mp.pingAcc = 0;
          mpSendEvent({ t: 'ping', ts: performance.now() });
        }
        if (!mp.helloAck) {
          mp.helloAcc += dt;
          if (mp.helloAcc >= 1.2) {
            mp.helloAcc = 0;
            mpSendEvent({ t: 'hello', nick: mp.nick, mode: mp.mode });
            sendInitialPositionNow();
          }
        }
        mp.sendAcc += dt;
        if (mp.sendAcc >= 0.04) { // 25 Hz
          mp.sendAcc = 0;
          const pkt = {
            t: 'mv',
            x: +player.pos.x.toFixed(2),
            y: +player.pos.y.toFixed(2),
            z: +player.pos.z.toFixed(2),
            yaw: +player.yaw.toFixed(3),
            f: +inFwd.toFixed(2),
            r: +inRight.toFixed(2),
            tb: turbo,
            ls: player.laserT > 0,
            sh: player.shield > 0 || player.shieldT > 0,
            hp: Math.ceil(player.hp),
            maxHp: player.maxHp
          };
          if (mp.isHost && mp.mode === 'coop') {
            pkt.bx = +boss3D.position.x.toFixed(2);
            pkt.by = +boss3D.position.y.toFixed(2);
            pkt.bz = +boss3D.position.z.toFixed(2);
            pkt.bhp = Math.ceil(bossBattle.hp);
            pkt.bmax = bossBattle.maxHp;
            pkt.bph = bossBattle.phase;
          }
          mpSendMove(pkt);
        }

        // Smooth interpolation (lerp) for remote 3D player
        const lk = 1 - Math.exp(-16 * dt);
        remoteHero3D.position.lerp(mp.remote.targetPos, lk);
        let yDiff = mp.remote.targetYaw - mp.remote.yaw;
        while (yDiff > Math.PI) yDiff -= Math.PI * 2;
        while (yDiff < -Math.PI) yDiff += Math.PI * 2;
        mp.remote.yaw += yDiff * lk;
        remoteHero3D.rotation.y = mp.remote.yaw;
        remoteHero3D.rotation.z = -mp.remote.right * 0.16;
        remoteHero3D.rotation.x = mp.remote.fwd * 0.1;
        const ru = remoteHero3D.userData;
        ru.shieldDome.visible = mp.remote.shield;
        ru.laserGroup.visible = mp.remote.laser;
        ru.glassesMat.emissive.setHex(mp.remote.laser ? 0xff1133 : 0x000000);
        ru.glassesMat.emissiveIntensity = mp.remote.laser ? 2.5 : 0;
        const rFlame = (mp.remote.turbo ? 1.7 : 0.95) + Math.sin(elapsed * 36) * 0.15;
        ru.flames.forEach((f) => f.scale.set(1, rFlame, 1));
        updateNameTagSprite(remoteTag, mp.remote.nick, mp.remote.hp, mp.remote.maxHp);
      }

      for (let i = remoteShots.length - 1; i >= 0; i--) {
        const rs = remoteShots[i];
        rs.mesh.position.addScaledVector(rs.vel, dt);
        rs.mesh.rotation.x += 6 * dt;
        rs.life -= dt;
        if (rs.life <= 0) {
          scene.remove(rs.mesh);
          remoteShots.splice(i, 1);
        }
      }
    }

    // Smooth 3rd-Person Chase Camera
    const camTarget = new THREE.Vector3(player.pos.x, player.pos.y + 2.2, player.pos.z);
    const desiredCam = new THREE.Vector3(
      camTarget.x + Math.sin(camState.yaw) * Math.cos(camState.pitch) * camState.dist,
      camTarget.y + Math.sin(camState.pitch) * camState.dist,
      camTarget.z + Math.cos(camState.yaw) * Math.cos(camState.pitch) * camState.dist
    );
    const camFloor = getGroundHeight(desiredCam.x, desiredCam.z) + 1.5;
    if (desiredCam.y < camFloor) desiredCam.y = camFloor;
    camera.position.lerp(desiredCam, Math.min(1, dt * 8));
    camera.lookAt(camTarget);

    drawRadar(obj);
    renderer.render(scene, camera);
  }

  function hitTotem(tm, dmg) {
    tm.hp -= dmg;
    playSfx('hit');
    if (tm.hp <= 0 && !state.totemsCleared[tm.idx]) {
      state.totemsCleared[tm.idx] = true;
      tm.group.visible = false;
      playSfx('ring');
      const done = state.totemsCleared.filter(Boolean).length;
      showToast('Лапше-Тотем разрушен (' + done + '/3)!');
      if (done === 3) {
        state.cores.ice = true;
        state.chapter = 4;
        saveProgress();
        startDialogue(DIALOGUES.ice_done);
      } else {
        saveProgress();
      }
    }
  }

  function spawnBossNoodle(isBomb) {
    const dir = player.pos.clone().add(new THREE.Vector3(0, 1.2, 0)).sub(boss3D.position).normalize();
    const mesh = createNoodleMesh3D(isBomb);
    mesh.position.copy(boss3D.position);
    scene.add(mesh);
    const nv = dir.multiplyScalar(isBomb ? 28 : 36);
    bossNoodles.push({ mesh, vel: nv, bomb: isBomb, life: 3.4 });
    if (mp.enabled && mp.isHost && mp.connected && mp.mode === 'coop') {
      mpSendEvent({ t: 'bossNoodle', x: mesh.position.x, y: mesh.position.y, z: mesh.position.z, vx: nv.x, vy: nv.y, vz: nv.z, bomb: isBomb });
    }
  }

  function damageBoss3D(amount) {
    if (!bossBattle.active) return;
    bossBattle.hp = Math.max(0, bossBattle.hp - amount);
    bossBattle.hitFlash = 0.14;
    playSfx('hit');
    if (bossBattle.hp <= 0) {
      bossBattle.active = false;
      elBossHud.classList.remove('open');
      bossNoodles.forEach((n) => scene.remove(n.mesh));
      bossNoodles.length = 0;
      state.bossDefeated = true;
      state.bossWins += 1;
      state.chapter = 6;
      rewardMainCoins(1500);
      saveProgress();
      playSfx('win');
      if (mp.enabled && mp.isHost && mp.mode === 'coop') {
        mpSendEvent({ t: 'bossWin' });
        showToast('Кооперативная победа! +1 500 монет!');
      } else {
        startDialogue(DIALOGUES.boss_victory);
      }
    }
  }

  // Greet on very first launch
  if (state.chapter === 1 && !state.talkedPlaza) {
    setTimeout(() => showToast('Добро пожаловать в Schreba: open world! Подойди к Баристе Капучу [E]'), 500);
  }

  initPeerMultiplayer();
  requestAnimationFrame(animate);
})();
