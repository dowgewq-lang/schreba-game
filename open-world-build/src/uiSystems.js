import { CHARACTER_BIOS } from './characters.js';
import { CLUES, HYPOTHESES, CHAPTERS, ENDINGS } from './campaignData.js';
import { DISTRICTS, BRIDGES } from './worldMap.js';
import { WEATHER_PRESETS } from './atmosphereAudio.js';

// =========================================================================
// Minimalist Cinematic HUD, Hero Phone, Interactive Evidence Board,
// Branching Cinema Subtitles & Dialogue Log, Keypad & Power-Grid Minigames
// =========================================================================

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function createUISystems(state, callbacks) {
  const $ = (id) => document.getElementById(id);

  // Toast queue
  let toastTimer = null;
  function showToast(msg, duration = 3200) {
    const el = $('nycToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), duration);
  }

  // ---- Dialogue & Cinema Subtitles Engine ----
  let dlgQueue = [];
  let dlgOnComplete = null;
  let dlgActive = false;

  function pushDialogueLog(who, color, text) {
    state.dialogueLog.push({ who, color, text, ch: state.chapterId });
    if (state.dialogueLog.length > 80) state.dialogueLog.shift();
  }

  function showDialogue(entries, onComplete) {
    if (!entries || !entries.length) {
      if (onComplete) onComplete();
      return;
    }
    dlgQueue = entries.slice();
    dlgOnComplete = onComplete || null;
    dlgActive = true;
    renderCurrentDialogue();
  }

  function renderCurrentDialogue() {
    const box = $('cinemaSubtitleBox');
    if (!box) return;
    if (!dlgQueue.length) {
      box.classList.remove('open');
      dlgActive = false;
      const done = dlgOnComplete;
      dlgOnComplete = null;
      if (done) done();
      return;
    }
    const cur = dlgQueue[0];
    const bio = CHARACTER_BIOS[cur.charId] || CHARACTER_BIOS.mason;
    const who = cur.who || bio.name;
    const color = bio.color || '#fde047';
    $('subSpeaker').textContent = who;
    $('subSpeaker').style.color = color;
    $('subRole').textContent = bio.role || '';
    $('subText').textContent = cur.text;
    pushDialogueLog(who, color, cur.text);

    const choicesWrap = $('subChoices');
    const nextBtn = $('btnSubNext');
    choicesWrap.innerHTML = '';

    if (cur.choices && cur.choices.length) {
      nextBtn.style.display = 'none';
      cur.choices.forEach((ch) => {
        const locked = (ch.requireClue && !state.clues[ch.requireClue]) ||
                       (ch.requireHyp && !state.hypotheses[ch.requireHyp]);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nyc-choice-btn' + (locked ? ' locked' : '');
        btn.disabled = locked;
        btn.textContent = locked ? '🔒 ' + ch.label + ' (нужна улика)' : ch.label;
        btn.onclick = () => {
          callbacks.audioSfx('click');
          if (ch.trust) callbacks.applyTrust(ch.trust);
          if (ch.flag) Object.assign(state.flags, ch.flag);
          dlgQueue.shift();
          if (ch.reply) {
            if (typeof ch.reply === 'string') {
              dlgQueue.unshift({ who, charId: cur.charId, text: ch.reply });
            } else {
              dlgQueue.unshift(ch.reply);
            }
          }
          callbacks.saveGame();
          renderCurrentDialogue();
        };
        choicesWrap.appendChild(btn);
      });
    } else {
      nextBtn.style.display = 'inline-flex';
    }
    box.classList.add('open');
  }

  function advanceDialogue() {
    if (!dlgActive) return false;
    const cur = dlgQueue[0];
    if (cur && cur.choices && cur.choices.length) return true; // must pick a choice
    dlgQueue.shift();
    callbacks.audioSfx('click');
    renderCurrentDialogue();
    return true;
  }

  $('btnSubNext')?.addEventListener('click', advanceDialogue);

  // ---- Incoming Phone Call Banner ----
  let activeCall = null;
  function triggerIncomingCall(callSpec, onFinished) {
    activeCall = { spec: callSpec, onFinished };
    const banner = $('callBanner');
    if (!banner) return;
    $('callCallerName').textContent = callSpec.from || 'Входящий звонок';
    banner.classList.add('open');
    callbacks.audioSfx('phone_ring');
  }

  $('btnAnswerCall')?.addEventListener('click', () => {
    if (!activeCall) return;
    const { spec, onFinished } = activeCall;
    activeCall = null;
    $('callBanner')?.classList.remove('open');
    const entries = [];
    (spec.lines || []).forEach((line, idx) => {
      const isLast = idx === spec.lines.length - 1;
      entries.push({
        who: spec.from,
        charId: spec.charId || 'cross',
        text: '📞 ' + line,
        choices: isLast && spec.choices ? spec.choices : undefined
      });
    });
    showDialogue(entries, onFinished);
  });

  $('btnDeclineCall')?.addEventListener('click', () => {
    if (!activeCall) return;
    const { spec, onFinished } = activeCall;
    activeCall = null;
    $('callBanner')?.classList.remove('open');
    // Put missed call into SMS so player never gets stuck!
    addSms(spec.charId || 'clara', 'Пропущенный звонок: ' + (spec.lines || []).join(' '));
    showToast('Звонок сброшен — расшифровка сохранена в телефоне [P]');
    if (onFinished) onFinished();
  });

  // ---- SMS & Notes ----
  function addSms(charId, text) {
    state.sms.unshift({
      id: Date.now() + Math.random(),
      from: charId,
      text,
      ch: state.chapterId,
      unread: true
    });
    if (state.sms.length > 30) state.sms.pop();
    callbacks.audioSfx('sms');
    updateBadges();
  }

  function updateBadges() {
    const unreadSms = state.sms.filter((m) => m.unread).length;
    const pb = $('phoneBadge');
    if (pb) {
      pb.textContent = unreadSms > 0 ? String(unreadSms) : '';
      pb.style.display = unreadSms > 0 ? 'inline-flex' : 'none';
    }
    // Check if there are linkable clues not yet deduced
    let linkable = 0;
    for (const h of HYPOTHESES) {
      if (!state.hypotheses[h.id] && state.clues[h.pair[0]] && state.clues[h.pair[1]]) linkable++;
    }
    const bb = $('boardBadge');
    if (bb) {
      bb.textContent = linkable > 0 ? String(linkable) : '';
      bb.style.display = linkable > 0 ? 'inline-flex' : 'none';
    }
  }

  // ---- Hero Phone Modal (Calls/Trust, Messages, Notes/Log, 5-Borough Interactive Map) ----
  let currentPhoneTab = 'map';

  function openPhone(tab = null) {
    if (tab) currentPhoneTab = tab;
    if (currentPhoneTab === 'sms') {
      state.sms.forEach((m) => { m.unread = false; });
      updateBadges();
    }
    renderPhone();
    $('phoneModal')?.classList.add('open');
  }

  function closePhone() {
    $('phoneModal')?.classList.remove('open');
  }

  function renderPhone() {
    document.querySelectorAll('[data-phone-tab]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-phone-tab') === currentPhoneTab);
    });
    const body = $('phoneBody');
    if (!body) return;

    if (currentPhoneTab === 'sms') {
      if (!state.sms.length) {
        body.innerHTML = '<div class="ph-empty">Сообщений пока нет. Исследуйте Нью-Йорк.</div>';
        return;
      }
      body.innerHTML = state.sms.map((m) => {
        const bio = CHARACTER_BIOS[m.from] || CHARACTER_BIOS.clara;
        return `<div class="ph-msg">
          <div class="ph-msg-head"><span style="color:${bio.color};font-weight:900">${esc(bio.name)}</span><span>Глава ${m.ch}</span></div>
          <div class="ph-msg-txt">${esc(m.text)}</div>
        </div>`;
      }).join('');
    } else if (currentPhoneTab === 'trust') {
      const ids = ['clara', 'callahan', 'eddie', 'nora'];
      body.innerHTML = `<div class="ph-sec-title">Отношения и доверие команды</div>` +
        ids.map((id) => {
          const bio = CHARACTER_BIOS[id];
          const val = Math.max(-3, Math.min(5, state.trust[id] || 0));
          const pct = Math.round(((val + 3) / 8) * 100);
          const status = val >= 3 ? 'Полное доверие' : (val >= 1 ? 'Союзник' : (val <= -1 ? 'Напряжение' : 'Осторожность'));
          return `<div class="ph-trust-card">
            <div class="ph-trust-head"><b style="color:${bio.color}">${esc(bio.name)}</b><span>${status} (${val >= 0 ? '+' + val : val})</span></div>
            <div class="ph-trust-role">${esc(bio.role)}</div>
            <div class="ph-bar"><div class="ph-bar-fill" style="width:${pct}%;background:${bio.color}"></div></div>
          </div>`;
        }).join('') +
        `<div class="ph-sec-title" style="margin-top:12px">Журнал диалогов (${state.dialogueLog.length})</div>
        <div class="ph-log-list">${state.dialogueLog.slice(-18).reverse().map((l) =>
          `<div class="ph-log-item"><b style="color:${l.color}">${esc(l.who)}:</b> ${esc(l.text)}</div>`
        ).join('') || '<div class="ph-empty">Диалогов ещё не было.</div>'}</div>`;
    } else if (currentPhoneTab === 'notes') {
      const ch = CHAPTERS.find((c) => c.id === state.chapterId) || CHAPTERS[0];
      const cluesList = Object.keys(state.clues).map((id) => CLUES[id]).filter(Boolean);
      const hypsList = Object.keys(state.hypotheses).map((id) => HYPOTHESES.find((h) => h.id === id)).filter(Boolean);
      body.innerHTML = `
        <div class="ph-note-box">
          <div style="font-size:11px;color:#c084fc;font-weight:800">${esc(ch.act)}</div>
          <div style="font-size:15px;font-weight:900;color:#fde047;margin:2px 0 4px">${esc(ch.title)}</div>
          <div style="font-size:12.5px;color:#e2e8f0">${esc(ch.objective)}</div>
        </div>
        <div class="ph-sec-title">Раскрытые гипотезы (${hypsList.length}/${HYPOTHESES.length})</div>
        ${hypsList.map((h) => `<div class="ph-msg"><b style="color:#4ade80">✔ ${esc(h.title)}</b><div class="ph-msg-txt">${esc(h.desc)}</div></div>`).join('') || '<div class="ph-empty">Связывайте улики на Доске улик [B].</div>'}
        <div class="ph-sec-title" style="margin-top:10px">Собранные улики (${cluesList.length}/${Object.keys(CLUES).length})</div>
        ${cluesList.map((c) => `<div class="ph-msg"><b>${c.icon} ${esc(c.title)}</b> <span style="color:#94a3b8;font-size:10px">(${esc(c.district)})</span><div class="ph-msg-txt">${esc(c.summary)}</div></div>`).join('') || '<div class="ph-empty">Улик пока нет.</div>'}
      `;
    } else {
      // Interactive 5-Borough NYC Map + Fast Travel
      body.innerHTML = `
        <div class="ph-map-wrap">
          <canvas id="nycBigMapCanvas" width="380" height="240"></canvas>
        </div>
        <div class="ph-sec-title">Быстрое перемещение — 5 боро Нью-Йорка</div>
        <div class="ph-travel-grid">
          ${DISTRICTS.map((d) => `
            <button type="button" class="ph-travel-btn" data-fast-travel="${d.id}">
              <span style="color:${d.color};font-weight:900">${esc(d.name)}</span>
              <small>${esc(d.borough)} • ${esc(d.sub)}</small>
            </button>
          `).join('')}
        </div>
      `;
      drawBigNYCMap(body.querySelector('#nycBigMapCanvas'));
      body.querySelectorAll('[data-fast-travel]').forEach((btn) => {
        btn.onclick = () => {
          const did = btn.getAttribute('data-fast-travel');
          const d = DISTRICTS.find((x) => x.id === did);
          if (d) {
            callbacks.fastTravel(d.x, d.z, d.name);
            closePhone();
          }
        };
      });
    }
  }

  function drawBigNYCMap(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.fillStyle = '#07182b';
    ctx.fillRect(0, 0, W, H);
    const sx = (x) => ((x + 560) / 1340) * W;
    const sz = (z) => ((z + 830) / 1770) * H;

    // Landmasses
    ctx.fillStyle = '#1f2937';
    ctx.strokeStyle = 'rgba(148,163,184,0.4)';
    ctx.lineWidth = 1;
    const lands = [
      [-175, 135, -620, 345, 'МАНХЭТТЕН'],
      [245, 640, 15, 560, 'БРУКЛИН'],
      [245, 740, -380, 15, 'КВИНС'],
      [-75, 455, -810, -430, 'БРОНКС'],
      [-535, -105, 565, 910, 'СТАТЕН-АЙЛЕНД']
    ];
    for (const [x1, x2, z1, z2, label] of lands) {
      const rx = sx(x1), ry = sz(z1), rw = sx(x2) - rx, rh = sz(z2) - ry;
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.fillStyle = 'rgba(226,232,240,0.72)';
      ctx.font = '800 8px Inter, sans-serif';
      const ly = label === 'МАНХЭТТЕН' ? ry + rh - 10 : ry + 11;
      ctx.fillText(label, rx + 4, ly);
      ctx.fillStyle = '#1f2937';
    }
    // Central Park green
    ctx.fillStyle = '#166534';
    ctx.fillRect(sx(-115), sz(-470), sx(85) - sx(-115), sz(-220) - sz(-470));

    // All 7 Bridges
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2;
    for (const b of BRIDGES) {
      ctx.beginPath();
      ctx.moveTo(sx(b.x1), sz(b.z1));
      ctx.lineTo(sx(b.x2), sz(b.z2));
      ctx.stroke();
    }

    // Objective marker
    const obj = callbacks.getActiveObjectivePos();
    if (obj) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(sx(obj.x), sz(obj.z), 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    // Player dot
    const p = callbacks.getPlayerPos();
    if (p) {
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(sx(p.x), sz(p.z), 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  document.querySelectorAll('[data-phone-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      currentPhoneTab = b.getAttribute('data-phone-tab');
      if (currentPhoneTab === 'sms') {
        state.sms.forEach((m) => { m.unread = false; });
        updateBadges();
      }
      renderPhone();
    });
  });
  $('btnOpenPhone')?.addEventListener('click', () => openPhone());
  $('btnClosePhone')?.addEventListener('click', closePhone);

  // ---- Interactive Evidence Board (Connect 2 clues with red detective string!) ----
  let selectedClueId = null;

  function openEvidenceBoard() {
    selectedClueId = null;
    renderEvidenceBoard();
    $('boardModal')?.classList.add('open');
  }

  function closeEvidenceBoard() {
    $('boardModal')?.classList.remove('open');
  }

  function renderEvidenceBoard() {
    const grid = $('boardCluesGrid');
    const hypWrap = $('boardHypsList');
    const hint = $('boardHint');
    if (!grid || !hypWrap) return;

    const ownedIds = Object.keys(state.clues).filter((id) => CLUES[id]);
    if (!ownedIds.length) {
      grid.innerHTML = '<div class="ph-empty" style="grid-column:1/-1">Улик пока нет. Найдите первые зацепки у Бруклинского моста в Главе 1.</div>';
    } else {
      grid.innerHTML = ownedIds.map((id) => {
        const c = CLUES[id];
        const sel = selectedClueId === id;
        const linked = HYPOTHESES.some((h) => state.hypotheses[h.id] && h.pair.includes(id));
        return `<button type="button" class="ev-card ${sel ? 'selected' : ''} ${linked ? 'linked' : ''}" data-ev-clue="${id}">
          <div class="ev-card-top"><span>${c.icon} ${esc(c.kind)}</span>${linked ? '<span class="ev-tag">СВЯЗАНО</span>' : ''}</div>
          <div class="ev-card-title">${esc(c.title)}</div>
          <div class="ev-card-desc">${esc(c.summary)}</div>
        </button>`;
      }).join('');
    }

    hint.textContent = selectedClueId
      ? `Выбрано: «${CLUES[selectedClueId].title}» — выбери вторую улику, чтобы протянуть нить и проверить связь.`
      : 'Нажми на две связанные улики, чтобы протянуть красную нить и открыть новую гипотезу для диалогов и концовки.';

    grid.querySelectorAll('[data-ev-clue]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-ev-clue');
        if (!selectedClueId) {
          selectedClueId = id;
          callbacks.audioSfx('click');
          renderEvidenceBoard();
          return;
        }
        if (selectedClueId === id) {
          selectedClueId = null;
          renderEvidenceBoard();
          return;
        }
        // Check if pair matches a Hypothesis!
        const pair = [selectedClueId, id];
        const match = HYPOTHESES.find((h) => h.pair.includes(pair[0]) && h.pair.includes(pair[1]));
        selectedClueId = null;
        if (match) {
          if (state.hypotheses[match.id]) {
            showToast('Эта гипотеза уже раскрыта!');
          } else {
            state.hypotheses[match.id] = true;
            callbacks.audioSfx('clue');
            callbacks.saveGame();
            updateBadges();
            showToast('🧵 Новая гипотеза: ' + match.title, 4200);
          }
        } else {
          showToast('Прямой связи между этими уликами нет — попробуй другую пару.');
        }
        renderEvidenceBoard();
      };
    });

    hypWrap.innerHTML = HYPOTHESES.map((h) => {
      const done = !!state.hypotheses[h.id];
      const ready = !done && state.clues[h.pair[0]] && state.clues[h.pair[1]];
      return `<div class="ev-hyp ${done ? 'done' : (ready ? 'ready' : '')}">
        <div class="ev-hyp-title">${done ? '🧵 ' + esc(h.title) : (ready ? '💡 Можно связать две имеющиеся улики!' : '🔒 Нераскрытая гипотеза')}</div>
        <div class="ev-hyp-desc">${done ? esc(h.desc) : (ready ? 'Подсказка: сопоставь ' + esc(CLUES[h.pair[0]].kind) + ' и ' + esc(CLUES[h.pair[1]].kind) : 'Продолжай расследование, чтобы собрать нужные улики.')}</div>
      </div>`;
    }).join('');
  }

  $('btnOpenBoard')?.addEventListener('click', openEvidenceBoard);
  $('btnCloseBoard')?.addEventListener('click', closeEvidenceBoard);

  // ---- Interactive Minigame Modal (Keypad Lock in Ch.2 + Power-Grid Router in Ch.5) ----
  function openKeypadMinigame(expectedCode, hintText, onSuccess) {
    const modal = $('minigameModal');
    const body = $('minigameBody');
    $('minigameTitle').textContent = '🔐 Кодовый замок портового архива';
    let entered = '';
    const render = () => {
      body.innerHTML = `
        <p style="font-size:12.5px;color:#cbd5e1;margin:0 0 10px">${esc(hintText)}</p>
        <div class="kp-screen">${esc(entered.padEnd(4, '•'))}</div>
        <div class="kp-grid">
          ${['1','2','3','4','5','6','7','8','9','C','0','OK'].map((k) =>
            `<button type="button" class="kp-btn" data-kp="${k}">${k}</button>`
          ).join('')}
        </div>
      `;
      body.querySelectorAll('[data-kp]').forEach((b) => {
        b.onclick = () => {
          const k = b.getAttribute('data-kp');
          callbacks.audioSfx('click');
          if (k === 'C') entered = '';
          else if (k === 'OK') {
            if (entered === expectedCode) {
              modal.classList.remove('open');
              callbacks.audioSfx('clue');
              onSuccess();
              return;
            }
            showToast('Неверный код! Подсказка из диктофона: узел 48-15');
            entered = '';
          } else if (entered.length < 4) {
            entered += k;
          }
          render();
        };
      });
    };
    render();
    modal.classList.add('open');
  }

  function openPowerGridMinigame(onSuccess) {
    const modal = $('minigameModal');
    const body = $('minigameBody');
    $('minigameTitle').textContent = '⚡ Схема энергосети Таймс-сквер';
    // 3 overloaded substations: align each node to target voltage (2, 3, 1 -> sum 6 balanced)
    const nodes = [
      { name: 'Узел A (42-я улица)', val: 0, target: 2 },
      { name: 'Узел B (Бродвей)', val: 1, target: 3 },
      { name: 'Узел C (Мидтаун-Юг)', val: 3, target: 1 }
    ];
    const render = () => {
      const solved = nodes.every((n) => n.val === n.target);
      body.innerHTML = `
        <p style="font-size:12.5px;color:#cbd5e1;margin:0 0 10px">Переключи фазы трёх узлов, чтобы стабилизировать перегрузку до запуска импульса Кросса:</p>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
          ${nodes.map((n, i) => `
            <div class="pg-row ${n.val === n.target ? 'ok' : ''}">
              <div>
                <div style="font-weight:800;font-size:13px">${esc(n.name)}</div>
                <div style="font-size:11px;color:${n.val === n.target ? '#4ade80' : '#fca5a5'}">Фаза: ${n.val + 1} / Цель: ${n.target + 1}</div>
              </div>
              <button type="button" class="nyc-btn" data-pg="${i}">Переключить ⚡</button>
            </div>
          `).join('')}
        </div>
        <button type="button" class="nyc-btn nyc-btn-accent" id="btnPgConfirm" style="width:100%" ${solved ? '' : 'disabled'}>${solved ? 'Применить перенаправление' : 'Выровняй все 3 фазы'}</button>
      `;
      body.querySelectorAll('[data-pg]').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.getAttribute('data-pg'));
          nodes[i].val = (nodes[i].val + 1) % 4;
          callbacks.audioSfx('click');
          render();
        };
      });
      const okBtn = body.querySelector('#btnPgConfirm');
      if (okBtn) {
        okBtn.onclick = () => {
          modal.classList.remove('open');
          callbacks.audioSfx('clue');
          onSuccess();
        };
      }
    };
    render();
    modal.classList.add('open');
  }

  $('btnCloseMinigame')?.addEventListener('click', () => $('minigameModal')?.classList.remove('open'));

  // ---- Ending Screen ----
  function showEndingModal(endingKey) {
    const end = ENDINGS[endingKey] || ENDINGS.clean_light;
    const modal = $('endingModal');
    if (!modal) return;
    $('endingTitle').textContent = end.title;
    $('endingTitle').style.color = end.color;
    $('endingSub').textContent = end.subtitle;
    $('endingBody').innerHTML = end.epilogue.map((p) => `<p>${esc(p)}</p>`).join('') +
      `<div class="end-stats">
        <span>Собрано улик: <b>${Object.keys(state.clues).length}/${Object.keys(CLUES).length}</b></span>
        <span>Гипотез: <b>${Object.keys(state.hypotheses).length}/${HYPOTHESES.length}</b></span>
        <span>Награда: <b>+600 XP Сезонного пропуска и +800 монет</b></span>
      </div>`;
    modal.classList.add('open');
  }

  // ---- Pause Menu & Chapter Selector & Free Roam Weather ----
  function renderPauseModal() {
    const chList = $('pauseChaptersList');
    if (chList) {
      chList.innerHTML = CHAPTERS.map((c) => {
        const unlocked = c.id <= state.maxUnlockedChapter || state.completed;
        const cur = c.id === state.chapterId && !state.freeRoam;
        return `<button type="button" class="ch-pill ${cur ? 'active' : ''}" data-jump-ch="${c.id}" ${unlocked ? '' : 'disabled'}>
          <span>${unlocked ? (cur ? '▶ ' : '') : '🔒 '}Гл.${c.id}: ${esc(c.title.replace(/^Глава \d+\.\s*/, ''))}</span>
          <small>${esc(c.borough)}</small>
        </button>`;
      }).join('');
      chList.querySelectorAll('[data-jump-ch]').forEach((b) => {
        b.onclick = () => {
          const id = Number(b.getAttribute('data-jump-ch'));
          $('pauseModal')?.classList.remove('open');
          callbacks.startChapter(id);
        };
      });
    }
    const wList = $('pauseWeatherList');
    if (wList) {
      wList.innerHTML = Object.entries(WEATHER_PRESETS).map(([k, v]) =>
        `<button type="button" class="w-pill" data-set-weather="${k}">${esc(v.label)}</button>`
      ).join('');
      wList.querySelectorAll('[data-set-weather]').forEach((b) => {
        b.onclick = () => {
          callbacks.setWeather(b.getAttribute('data-set-weather'));
          showToast('Погода: ' + WEATHER_PRESETS[b.getAttribute('data-set-weather')].label);
        };
      });
    }
  }

  // ---- Rotating Minimap / Compass Radar ----
  function drawRadar(playerPos, playerYaw, objectivePos, districtColor = '#38bdf8') {
    const canvas = $('radarCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const cx = W * 0.5, cy = H * 0.5, R = W * 0.46;

    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = 'rgba(8, 16, 30, 0.88)';
    ctx.fillRect(0, 0, W, H);

    // Subtle concentric range rings
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 1;
    for (const rr of [R * 0.35, R * 0.7]) {
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
    }

    const scale = 0.28; // world units -> radar px
    const sinY = Math.sin(playerYaw);
    const cosY = Math.cos(playerYaw);
    const toRadar = (wx, wz) => {
      const dx = wx - playerPos.x;
      const dz = wz - playerPos.z;
      // Rotate so player's facing direction is UP
      const rx = -(dx * cosY - dz * sinY) * scale;
      const ry = -(dx * sinY + dz * cosY) * scale;
      return { x: cx + rx, y: cy + ry };
    };

    // Draw nearby bridges on radar
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
    ctx.lineWidth = 2.5;
    for (const b of BRIDGES) {
      const p1 = toRadar(b.x1, b.z1);
      const p2 = toRadar(b.x2, b.z2);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    // Objective beacon (clamped to radar edge if far!)
    if (objectivePos) {
      const op = toRadar(objectivePos.x, objectivePos.z);
      let ox = op.x - cx, oy = op.y - cy;
      const d = Math.hypot(ox, oy);
      if (d > R - 7) {
        ox = (ox / d) * (R - 7);
        oy = (oy / d) * (R - 7);
      }
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(cx + ox, cy + oy, 4.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    // North indicator N
    const np = toRadar(playerPos.x, playerPos.z - 220);
    const nd = Math.hypot(np.x - cx, np.y - cy) || 1;
    const nx = cx + ((np.x - cx) / nd) * (R - 9);
    const ny = cy + ((np.y - cy) / nd) * (R - 9);
    ctx.fillStyle = '#fb7185';
    ctx.font = '900 9.5px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', nx, ny);

    // Player arrow at center
    ctx.fillStyle = districtColor;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 6);
    ctx.lineTo(cx + 4.5, cy + 5);
    ctx.lineTo(cx, cy + 2.5);
    ctx.lineTo(cx - 4.5, cy + 5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();

    // Outer compass ring
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
  }

  return {
    showToast,
    showDialogue,
    advanceDialogue,
    isDialogueOpen: () => dlgActive,
    triggerIncomingCall,
    addSms,
    updateBadges,
    openPhone,
    closePhone,
    openEvidenceBoard,
    closeEvidenceBoard,
    openKeypadMinigame,
    openPowerGridMinigame,
    showEndingModal,
    renderPauseModal,
    drawRadar
  };
}
