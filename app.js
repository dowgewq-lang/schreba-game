(function () {
  'use strict';

  const SAVE_KEY = 'schreba_progress_v1';

  const RARITY_LABELS = {
    common: 'Обычный',
    rare: 'Редкий',
    epic: 'Эпический',
    legendary: 'Легендарный',
    mythic: 'Мифический'
  };

  const SKINS = [
    { id: 'original', name: 'Оригинальный', rarity: 'common', price: 0, fx: 'Аура: Искры', useHero: true },
    { id: 'camo', name: 'Камуфляж', rarity: 'common', price: 600, fx: 'Аура: Классика' },
    { id: 'cyber', name: 'Киберпанк', rarity: 'rare', price: 1500, fx: 'Аура: Пиксели' },
    { id: 'rocker', name: 'Рокер', rarity: 'rare', price: 1800, fx: 'Аура: Искры пламени' },
    { id: 'ice', name: 'Ледяной', rarity: 'epic', price: 3000, fx: 'Аура: Морозный след' },
    { id: 'magma', name: 'Магма', rarity: 'epic', price: 3500, fx: 'Аура: Угли и жар' },
    { id: 'royal', name: 'Королевский', rarity: 'legendary', price: 5500, fx: 'Аура: Королевское сияние' },
    { id: 'galaxy', name: 'Галактика', rarity: 'legendary', price: 6500, fx: 'Аура: Звёздная пыль' },
    { id: 'ghost', name: 'Кибер-Призрак', rarity: 'mythic', price: 10000, fx: 'Аура: Призрачный шлейф' },
    { id: 'void', name: 'Пустота', rarity: 'mythic', price: 12000, fx: 'Аура: Аура пустоты' },
    { id: 's11', name: 'Бизнес-Класс', rarity: 'common', price: 800, fx: 'Аура: Классика HD' },
    { id: 's12', name: 'Хеллоу Китти', rarity: 'epic', price: 3600, fx: 'Аура: Розовые искры' },
    { id: 's13', name: 'Панда', rarity: 'rare', price: 1700, fx: 'Аура: Бамбук HD' },
    { id: 's14', name: 'Спецназ', rarity: 'common', price: 650, fx: 'Аура: Тактика HD' },
    { id: 's15', name: 'Кибер-Граффити', rarity: 'rare', price: 2100, fx: 'Аура: Неон-пиксели' },
    { id: 's16', name: 'Космонавт', rarity: 'epic', price: 3300, fx: 'Аура: Звёздная пыль' },
    { id: 's17', name: 'Император', rarity: 'legendary', price: 5600, fx: 'Аура: Имперское золото' },
    { id: 's18', name: 'Рубиновый Граф', rarity: 'rare', price: 2200, fx: 'Аура: Алые искры' },
    { id: 's19', name: 'Снежная Королева', rarity: 'legendary', price: 5400, fx: 'Аура: Морозный след' },
    { id: 's20', name: 'Золотой Дракон', rarity: 'legendary', price: 6400, fx: 'Аура: Золотое сияние' },
    { id: 's31', name: 'Инферно', rarity: 'epic', price: 3900, fx: 'Аура: Угли и жар' },
    { id: 's32', name: 'Абсолютный Ноль', rarity: 'legendary', price: 5900, fx: 'Аура: Крио-мороз' },
    { id: 's33', name: 'Небесный Страж', rarity: 'legendary', price: 6100, fx: 'Аура: Небесное сияние' },
    { id: 's34', name: 'Чёрный Рыцарь', rarity: 'epic', price: 4100, fx: 'Аура: Тёмная сталь' },
    { id: 's35', name: 'Санта-Жреба', rarity: 'epic', price: 4000, fx: 'Аура: Новогодний мороз' },
    { id: 's36', name: 'Пиратский Клад', rarity: 'rare', price: 2400, fx: 'Аура: Золото пиратов' },
    { id: 's37', name: 'Владыка Тьмы', rarity: 'legendary', price: 7200, fx: 'Аура: Тёмная пустота' },
    { id: 's38', name: 'Тень Улиц', rarity: 'common', price: 950, fx: 'Аура: Стелс HD' },
    { id: 's39', name: 'Канеки Кен', rarity: 'mythic', price: 15000, fx: 'Аура: Багровая пустота' },
    { id: 's40', name: 'Пепельный Демон', rarity: 'epic', price: 4300, fx: 'Аура: Пепел и пламя' }
  ];

  const RANKS = [
    { id: 'bronze', name: 'Бронза', min: 0, max: 499, text: 'Стартовый ранг' },
    { id: 'silver', name: 'Серебро', min: 500, max: 999, text: '+500 монет' },
    { id: 'gold', name: 'Золото', min: 1000, max: 1499, text: '+1 500 монет' },
    { id: 'platinum', name: 'Платина', min: 1500, max: 1999, text: '+3 000 монет' },
    { id: 'diamond', name: 'Алмаз', min: 2000, max: 2599, text: '+5 000 монет + неоновая голубая аура' },
    { id: 'cosmos', name: 'Космос', min: 2600, max: 3199, text: '+8 000 монет' },
    { id: 'galaxy', name: 'Галактика', min: 3200, max: 3899, text: '+12 000 монет + космический след' },
    { id: 'master', name: 'Мастер', min: 3900, max: 4599, text: '+20 000 монет + огненная аура' },
    { id: 'grandmaster', name: 'Грандмастер', min: 4600, max: 5399, text: '+35 000 монет + рамка профиля' },
    { id: 'legend', name: 'Легенда', min: 5400, max: Infinity, text: '+50 000 монет + титул «Легенда»' }
  ];

  const SKILLS = [
    {
      id: 'magnet',
      name: 'Магнит для капучино',
      desc: 'Увеличивает радиус подбора чашек Жребой.',
      maxBonus: '5 ур.: +52% радиус'
    },
    {
      id: 'turbo',
      name: 'Турбо-тяга Galaxy Toilet',
      desc: 'Жреба быстрее летает влево и вправо.',
      maxBonus: '5 ур.: +48% скорость'
    },
    {
      id: 'espresso',
      name: 'Двойной эспрессо (Удача)',
      desc: 'Чаще выпадают золотые чашки (+3 очка).',
      maxBonus: '5 ур.: +10% шанс'
    },
    {
      id: 'spare',
      name: 'Запасная кружка (Щит)',
      desc: 'Шанс спасти упавшую чашку без потери жизни и стартовый щит в дуэли.',
      maxBonus: '5 ур.: 25% спасение'
    }
  ];

  const ACHIEVEMENT_TOTAL = 35;

  const gameFrame = document.getElementById('gameFrame');
  const stageShell = document.getElementById('stageShell');
  const btnFullscreen = document.getElementById('btnFullscreen');
  const btnTheater = document.getElementById('btnTheater');
  const btnExitTheater = document.getElementById('btnExitTheater');
  const btnReload = document.getElementById('btnReload');
  const btnLaunchOpenWorld = document.getElementById('btnLaunchOpenWorld');
  const btnLaunchBoss = document.getElementById('btnLaunchBoss');
  const btnLaunchCappuccino = document.getElementById('btnLaunchCappuccino');
  const btnLaunchDuel = document.getElementById('btnLaunchDuel');

  const brandMark = document.getElementById('brandMark');
  const imgBannerOpenWorld = document.getElementById('imgBannerOpenWorld');
  const imgBannerBoss = document.getElementById('imgBannerBoss');
  const imgBannerCappuccino = document.getElementById('imgBannerCappuccino');
  const imgBannerRanked = document.getElementById('imgBannerRanked');
  const imgBannerNewYear = document.getElementById('imgBannerNewYear');
  const btnLaunchNewYear = document.getElementById('btnLaunchNewYear');
  const skinsGrid = document.getElementById('skinsGrid');
  const ranksList = document.getElementById('ranksList');
  const skillsList = document.getElementById('skillsList');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

  const statNick = document.getElementById('statNick');
  const statCoins = document.getElementById('statCoins');
  const statBest = document.getElementById('statBest');
  const statRankIcon = document.getElementById('statRankIcon');
  const statRankName = document.getElementById('statRankName');
  const statMmr = document.getElementById('statMmr');
  const statAch = document.getElementById('statAch');

  let cachedImages = null;
  let currentRarity = 'all';
  let currentRankIdx = 0;

  function formatNumber(n) {
    return Number(n || 0).toLocaleString('ru-RU');
  }

  function rankIndexForMMR(mmr) {
    for (let i = RANKS.length - 1; i >= 0; i--) {
      if (mmr >= RANKS[i].min) return i;
    }
    return 0;
  }

  function formatMmrRange(rank) {
    if (!Number.isFinite(rank.max)) {
      return formatNumber(rank.min) + '+ MMR';
    }
    return formatNumber(rank.min) + '–' + formatNumber(rank.max) + ' MMR';
  }

  function getSkinSrc(skin) {
    if (!cachedImages) return '';
    if (skin.useHero) return cachedImages.hero || '';
    return (cachedImages.skins && cachedImages.skins[skin.id]) || '';
  }

  function renderSkins() {
    const filtered = currentRarity === 'all'
      ? SKINS
      : SKINS.filter((s) => s.rarity === currentRarity);

    skinsGrid.innerHTML = '';
    for (const skin of filtered) {
      const card = document.createElement('article');
      card.className = 'skin-card';
      card.dataset.skinId = skin.id;
      card.dataset.rarity = skin.rarity;

      const thumb = document.createElement('div');
      thumb.className = 'skin-thumb';
      const img = document.createElement('img');
      img.alt = 'Скин «' + skin.name + '»';
      img.loading = 'lazy';
      const src = getSkinSrc(skin);
      if (src) img.src = src;
      thumb.appendChild(img);

      const meta = document.createElement('div');
      meta.className = 'skin-meta';

      const rarity = document.createElement('span');
      rarity.className = 'skin-rarity';
      rarity.dataset.rarity = skin.rarity;
      rarity.textContent = RARITY_LABELS[skin.rarity] || skin.rarity;

      const price = document.createElement('span');
      price.className = skin.price === 0 ? 'skin-price skin-price-free' : 'skin-price';
      price.textContent = skin.price === 0 ? 'Бесплатно' : formatNumber(skin.price) + ' мон.';

      meta.appendChild(rarity);
      meta.appendChild(price);

      const name = document.createElement('h3');
      name.className = 'skin-name';
      name.textContent = skin.name;

      const fx = document.createElement('p');
      fx.className = 'skin-fx';
      fx.textContent = skin.fx;

      card.appendChild(thumb);
      card.appendChild(meta);
      card.appendChild(name);
      card.appendChild(fx);
      skinsGrid.appendChild(card);
    }
  }

  function renderRanks() {
    ranksList.innerHTML = '';
    RANKS.forEach((rk, idx) => {
      const row = document.createElement('div');
      row.className = 'rank-row' + (idx === currentRankIdx ? ' is-current' : '');
      row.dataset.rankId = rk.id;

      const img = document.createElement('img');
      img.className = 'rank-emblem';
      img.alt = 'Эмблема ранга «' + rk.name + '»';
      if (cachedImages && cachedImages.ranks && cachedImages.ranks[rk.id]) {
        img.src = cachedImages.ranks[rk.id];
      }

      const main = document.createElement('div');
      main.className = 'rank-main';

      const nameLine = document.createElement('div');
      nameLine.className = 'rank-name-line';

      const nameEl = document.createElement('span');
      nameEl.className = 'rank-name';
      nameEl.textContent = rk.name;
      nameLine.appendChild(nameEl);

      if (idx === currentRankIdx) {
        const badge = document.createElement('span');
        badge.className = 'rank-current-tag';
        badge.textContent = 'Текущий';
        nameLine.appendChild(badge);
      }

      const reward = document.createElement('div');
      reward.className = 'rank-reward';
      reward.textContent = rk.text;

      main.appendChild(nameLine);
      main.appendChild(reward);

      const mmr = document.createElement('div');
      mmr.className = 'rank-mmr';
      mmr.textContent = formatMmrRange(rk);

      row.appendChild(img);
      row.appendChild(main);
      row.appendChild(mmr);
      ranksList.appendChild(row);
    });
  }

  function renderSkills() {
    skillsList.innerHTML = '';
    for (const sk of SKILLS) {
      const row = document.createElement('div');
      row.className = 'skill-row';

      const top = document.createElement('div');
      top.className = 'skill-top';

      const name = document.createElement('span');
      name.className = 'skill-name';
      name.textContent = sk.name;

      const max = document.createElement('span');
      max.className = 'skill-max';
      max.textContent = sk.maxBonus;

      top.appendChild(name);
      top.appendChild(max);

      const desc = document.createElement('p');
      desc.className = 'skill-desc';
      desc.textContent = sk.desc;

      row.appendChild(top);
      row.appendChild(desc);
      skillsList.appendChild(row);
    }
  }

  function applyImages(imgs) {
    if (!imgs) return;
    cachedImages = imgs;

    if (imgs.bannerOpenWorld && imgBannerOpenWorld && imgBannerOpenWorld.getAttribute('src') !== imgs.bannerOpenWorld) {
      imgBannerOpenWorld.src = imgs.bannerOpenWorld;
    }
    if (imgs.bannerBoss && imgBannerBoss && imgBannerBoss.getAttribute('src') !== imgs.bannerBoss) {
      imgBannerBoss.src = imgs.bannerBoss;
    }
    if (imgs.banner && imgBannerCappuccino.getAttribute('src') !== imgs.banner) {
      imgBannerCappuccino.src = imgs.banner;
    }
    if (imgs.bannerRanked && imgBannerRanked.getAttribute('src') !== imgs.bannerRanked) {
      imgBannerRanked.src = imgs.bannerRanked;
    }
    if (imgs.ny && imgs.ny.banner && imgBannerNewYear && imgBannerNewYear.getAttribute('src') !== imgs.ny.banner) {
      imgBannerNewYear.src = imgs.ny.banner;
    }
    if (imgs.hero && !brandMark.querySelector('img')) {
      const brandImg = document.createElement('img');
      brandImg.src = imgs.hero;
      brandImg.alt = '';
      brandMark.innerHTML = '';
      brandMark.appendChild(brandImg);
    }

    renderSkins();
    renderRanks();
    updateRankChipIcon();
  }

  function updateRankChipIcon() {
    if (!cachedImages || !cachedImages.ranks) return;
    const rk = RANKS[currentRankIdx] || RANKS[0];
    const src = cachedImages.ranks[rk.id];
    if (src) {
      statRankIcon.src = src;
      statRankIcon.hidden = false;
    }
  }

  function hydrateFromGame() {
    try {
      const win = gameFrame.contentWindow;
      if (win && win.SCHREBA_IMAGES && win.SCHREBA_IMAGES.hero) {
        applyImages(win.SCHREBA_IMAGES);
        return true;
      }
    } catch (_) {
      // Ignore transient access errors while iframe navigates
    }
    return false;
  }

  function syncProgress() {
    let nick = 'player';
    let coins = 1000;
    let best = 0;
    let mmr = 0;
    let unlockedAch = 0;

    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const d = JSON.parse(raw);
        if (d && typeof d === 'object') {
          if (typeof d.coins === 'number') coins = d.coins;
          if (typeof d.best === 'number') best = d.best;
          if (d.profile && typeof d.profile === 'object') {
            if (typeof d.profile.nick === 'string' && d.profile.nick.trim()) {
              nick = d.profile.nick.trim();
            }
            if (d.profile.ranked && typeof d.profile.ranked.mmr === 'number') {
              mmr = Math.max(0, Math.round(d.profile.ranked.mmr));
            }
          }
          if (d.progress && d.progress.achievements && typeof d.progress.achievements === 'object') {
            unlockedAch = Object.values(d.progress.achievements).filter((v) => v === true).length;
          }
        }
      }
    } catch (_) {
      // Fallback to default display values if storage unavailable
    }

    const nextRankIdx = rankIndexForMMR(mmr);
    const rk = RANKS[nextRankIdx] || RANKS[0];

    statNick.textContent = nick;
    statCoins.textContent = formatNumber(coins);
    statBest.textContent = formatNumber(best);
    statRankName.textContent = rk.name;
    statMmr.textContent = formatNumber(mmr) + ' MMR';
    statAch.textContent = unlockedAch + ' / ' + ACHIEVEMENT_TOTAL;

    if (nextRankIdx !== currentRankIdx) {
      currentRankIdx = nextRankIdx;
      renderRanks();
    }
    updateRankChipIcon();
  }

  function setTheater(enabled) {
    stageShell.classList.toggle('is-theater', enabled);
    btnTheater.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    btnTheater.textContent = enabled ? 'Обычный размер' : 'Широкий экран';
    document.body.style.overflow = enabled ? 'hidden' : '';
    if (enabled) {
      focusGame();
    }
  }

  function focusGame() {
    try {
      gameFrame.focus();
      if (gameFrame.contentWindow) {
        gameFrame.contentWindow.focus();
      }
    } catch (_) {}
  }

  function scrollToStageAndFocus() {
    const playEl = document.getElementById('play');
    if (playEl) {
      playEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(focusGame, 320);
  }

  // Filter buttons
  for (const btn of filterBtns) {
    btn.addEventListener('click', () => {
      currentRarity = btn.dataset.rarity || 'all';
      for (const b of filterBtns) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      renderSkins();
    });
  }

  function isFullscreenActive() {
    return stageShell.classList.contains('is-theater') || document.fullscreenElement === stageShell;
  }

  function updateFullscreenOrientationLock() {
    const active = isFullscreenActive();
    const isPortrait = window.innerHeight > window.innerWidth;
    const shouldBlock = active && isPortrait;
    stageShell.classList.toggle('is-fullscreen-portrait', shouldBlock);
    if (shouldBlock && document.activeElement === gameFrame) {
      try { gameFrame.blur(); } catch (_) {}
    } else if (active && !isPortrait) {
      focusGame();
    }
  }

  function tryLockLandscape() {
    try {
      if (screen.orientation && typeof screen.orientation.lock === 'function') {
        screen.orientation.lock('landscape').catch(() => {});
      }
    } catch (_) {}
  }

  function tryUnlockOrientation() {
    try {
      if (screen.orientation && typeof screen.orientation.unlock === 'function') {
        screen.orientation.unlock();
      }
    } catch (_) {}
  }

  // Stage controls
  btnTheater.addEventListener('click', () => {
    const isActive = stageShell.classList.contains('is-theater');
    setTheater(!isActive);
    if (!isActive) tryLockLandscape();
    else tryUnlockOrientation();
    updateFullscreenOrientationLock();
  });

  btnExitTheater.addEventListener('click', async () => {
    if (document.fullscreenElement) {
      try { await document.exitFullscreen(); } catch (_) {}
    }
    setTheater(false);
    tryUnlockOrientation();
    updateFullscreenOrientationLock();
  });

  const btnExitRotateOverlay = document.getElementById('btnExitRotateOverlay');
  if (btnExitRotateOverlay) {
    btnExitRotateOverlay.addEventListener('click', async () => {
      if (document.fullscreenElement) {
        try { await document.exitFullscreen(); } catch (_) {}
      }
      setTheater(false);
      tryUnlockOrientation();
      updateFullscreenOrientationLock();
    });
  }

  btnFullscreen.addEventListener('click', async () => {
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch (_) {}
      tryUnlockOrientation();
      updateFullscreenOrientationLock();
      return;
    }
    if (typeof stageShell.requestFullscreen === 'function') {
      try {
        await stageShell.requestFullscreen();
        tryLockLandscape();
        updateFullscreenOrientationLock();
        return;
      } catch (_) {
        // Fallback to theater mode if browser blocks fullscreen API (e.g. iPhone Safari)
      }
    }
    setTheater(true);
    tryLockLandscape();
    updateFullscreenOrientationLock();
  });

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement) tryUnlockOrientation();
    updateFullscreenOrientationLock();
  });
  window.addEventListener('resize', updateFullscreenOrientationLock);
  window.addEventListener('orientationchange', () => {
    setTimeout(updateFullscreenOrientationLock, 80);
  });

  btnReload.addEventListener('click', () => {
    try {
      if (gameFrame.contentWindow) {
        gameFrame.contentWindow.location.reload();
      } else {
        gameFrame.src = gameFrame.getAttribute('src');
      }
    } catch (_) {
      gameFrame.src = './game/schreba-game.html';
    }
    setTimeout(focusGame, 200);
  });

  if (btnLaunchOpenWorld) {
    btnLaunchOpenWorld.addEventListener('click', () => {
      gameFrame.src = './game/open-world.html?v=1.0-r13';
      scrollToStageAndFocus();
    });
  }
  if (btnLaunchBoss) btnLaunchBoss.addEventListener('click', scrollToStageAndFocus);
  if (btnLaunchNewYear) btnLaunchNewYear.addEventListener('click', scrollToStageAndFocus);
  btnLaunchCappuccino.addEventListener('click', scrollToStageAndFocus);
  btnLaunchDuel.addEventListener('click', scrollToStageAndFocus);

  // Cross-Play Rooms shortcuts
  ['btnLaunchRooms', 'btnLaunchRooms2D', 'btnLaunchRooms3D'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => {
        gameFrame.src = './game/schreba-game.html?v=1.0-r13#rooms';
        scrollToStageAndFocus();
      });
    }
  });

  // Website Registration & Login modal (synced with game + APK auth.js)
  const navAuthBtn = document.getElementById('navAuthBtn');
  const btnHeroAuth = document.getElementById('btnHeroAuth');
  const siteAuthModal = document.getElementById('siteAuthModal');
  const siteAuthClose = document.getElementById('siteAuthClose');
  const siteAuthGuest = document.getElementById('siteAuthGuest');
  const siteAuthUser = document.getElementById('siteAuthUser');
  const siteTabLogin = document.getElementById('siteTabLogin');
  const siteTabRegister = document.getElementById('siteTabRegister');
  const siteAuthForm = document.getElementById('siteAuthForm');
  const siteAuthNick = document.getElementById('siteAuthNick');
  const siteAuthPass = document.getElementById('siteAuthPass');
  const siteAuthError = document.getElementById('siteAuthError');
  const siteAuthSubmit = document.getElementById('siteAuthSubmit');
  const siteUserNick = document.getElementById('siteUserNick');
  const siteUserMeta = document.getElementById('siteUserMeta');
  const siteAuthPlayRooms = document.getElementById('siteAuthPlayRooms');
  const siteAuthLogout = document.getElementById('siteAuthLogout');

  let siteAuthMode = 'register';

  function setSiteAuthMode(mode) {
    siteAuthMode = mode === 'login' ? 'login' : 'register';
    if (siteTabLogin) siteTabLogin.classList.toggle('is-active', siteAuthMode === 'login');
    if (siteTabRegister) siteTabRegister.classList.toggle('is-active', siteAuthMode === 'register');
    if (siteAuthSubmit) {
      siteAuthSubmit.textContent = siteAuthMode === 'login' ? 'Войти в аккаунт' : 'Создать аккаунт';
    }
    if (siteAuthError) {
      siteAuthError.textContent = '';
      siteAuthError.style.display = 'none';
    }
  }

  function updateAuthUI() {
    const user = window.SchrebaAuth ? window.SchrebaAuth.getCurrentUser() : null;
    const badgeHtml = user && user.verified
      ? ' <span style="display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;border-radius:50%;background:#38bdf8;color:#07131e;font-size:11px;font-weight:900;margin-left:4px" title="Галочка · Иммунитет от бана">✓</span>'
      : '';
    const idLabel = user && user.uid ? (' · ID #' + user.uid) : '';
    if (navAuthBtn) {
      if (user) {
        navAuthBtn.innerHTML = '<span class="nav-user-dot"></span>' + user.nick + badgeHtml;
      } else {
        navAuthBtn.textContent = window.innerWidth <= 520 ? 'Вход' : 'Вход / Регистрация';
      }
    }
    if (btnHeroAuth) {
      btnHeroAuth.innerHTML = user ? ('Аккаунт: ' + user.nick + badgeHtml) : 'Войти / Регистрация';
    }
    if (user) {
      if (siteAuthGuest) siteAuthGuest.style.display = 'none';
      if (siteAuthUser) siteAuthUser.style.display = 'block';
      if (siteUserNick) siteUserNick.innerHTML = user.nick + badgeHtml;
      if (siteUserMeta) {
        const coinsText = statCoins ? statCoins.textContent : '1 000';
        const bestText = statBest ? statBest.textContent : '0';
        const premTxt = user.verified ? ' · Галочка ✓ (Иммунитет)' : '';
        siteUserMeta.textContent = 'Монеты: ' + coinsText + ' · Рекорд: ' + bestText + idLabel + premTxt;
      }
    } else {
      if (siteAuthGuest) siteAuthGuest.style.display = 'block';
      if (siteAuthUser) siteAuthUser.style.display = 'none';
      setSiteAuthMode(siteAuthMode);
    }
  }

  function openSiteAuth(mode) {
    if (!siteAuthModal) return;
    if (mode === 'login' || mode === 'register') siteAuthMode = mode;
    if (siteAuthPass) siteAuthPass.value = '';
    updateAuthUI();
    siteAuthModal.classList.add('is-open');
  }

  function closeSiteAuth() {
    if (siteAuthModal) siteAuthModal.classList.remove('is-open');
  }

  if (navAuthBtn) navAuthBtn.addEventListener('click', () => openSiteAuth());
  if (btnHeroAuth) btnHeroAuth.addEventListener('click', () => openSiteAuth());
  if (siteAuthClose) siteAuthClose.addEventListener('click', closeSiteAuth);
  if (siteAuthModal) {
    siteAuthModal.addEventListener('click', (e) => {
      if (e.target === siteAuthModal) closeSiteAuth();
    });
  }
  if (siteTabLogin) siteTabLogin.addEventListener('click', () => setSiteAuthMode('login'));
  if (siteTabRegister) siteTabRegister.addEventListener('click', () => setSiteAuthMode('register'));

  if (siteAuthForm) {
    siteAuthForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!window.SchrebaAuth) return;
      const nick = siteAuthNick ? siteAuthNick.value : '';
      const pass = siteAuthPass ? siteAuthPass.value : '';
      if (siteAuthSubmit) siteAuthSubmit.disabled = true;
      const res = siteAuthMode === 'login'
        ? await window.SchrebaAuth.login(nick, pass)
        : await window.SchrebaAuth.register(nick, pass);
      if (siteAuthSubmit) siteAuthSubmit.disabled = false;
      if (!res.ok) {
        if (siteAuthError) {
          siteAuthError.textContent = res.error || 'Не удалось выполнить вход.';
          siteAuthError.style.display = 'block';
        }
        return;
      }
      syncProgress();
      updateAuthUI();
      // Refresh iframe so the game immediately reflects the newly signed-in account
      try {
        if (gameFrame && gameFrame.contentWindow) gameFrame.contentWindow.location.reload();
      } catch (_) {}
    });
  }

  if (siteAuthPlayRooms) {
    siteAuthPlayRooms.addEventListener('click', () => {
      closeSiteAuth();
      gameFrame.src = './game/schreba-game.html#rooms';
      scrollToStageAndFocus();
    });
  }

  if (siteAuthLogout) {
    siteAuthLogout.addEventListener('click', () => {
      if (window.SchrebaAuth) window.SchrebaAuth.logout();
      syncProgress();
      updateAuthUI();
      try {
        if (gameFrame && gameFrame.contentWindow) gameFrame.contentWindow.location.reload();
      } catch (_) {}
    });
  }

  window.addEventListener('schreba-auth-change', () => {
    syncProgress();
    updateAuthUI();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (siteAuthModal && siteAuthModal.classList.contains('is-open')) closeSiteAuth();
      if (stageShell.classList.contains('is-theater')) setTheater(false);
    }
  });

  // Iframe hydration & live progress polling
  gameFrame.addEventListener('load', () => {
    hydrateFromGame();
    syncProgress();
    updateAuthUI();
  });

  window.addEventListener('storage', (e) => {
    if (!e.key || e.key === SAVE_KEY || (window.SchrebaAuth && e.key === window.SchrebaAuth.SESSION_KEY)) {
      syncProgress();
      updateAuthUI();
    }
  });

  // Initial static render + hydration retries
  renderSkins();
  renderRanks();
  renderSkills();
  syncProgress();
  updateAuthUI();

  if (!hydrateFromGame()) {
    let attempts = 0;
    const timer = setInterval(() => {
      attempts += 1;
      if (hydrateFromGame() || attempts >= 50) {
        clearInterval(timer);
      }
    }, 100);
  }

  setInterval(() => {
    if (!document.hidden) {
      syncProgress();
      updateAuthUI();
    }
  }, 2000);

  // Kinetic scroll-reveal motion
  const revealTargets = Array.from(document.querySelectorAll('.mode-card, .panel, .crossplay-banner'));
  if ('IntersectionObserver' in window && revealTargets.length) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal-up');
      el.style.transitionDelay = Math.min(idx * 55, 220) + 'ms';
      io.observe(el);
    });
    setTimeout(() => {
      revealTargets.forEach((el) => el.classList.add('is-visible'));
    }, 1200);
  }
})();
