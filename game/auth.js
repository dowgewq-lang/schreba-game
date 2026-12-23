/* Schreba Game — Dual-Mode Account Registration & Login (Web + Android APK + Optional Cloud API) */
(function (global) {
  'use strict';

  const ACCOUNTS_KEY = 'schreba_accounts_v1';
  const SESSION_KEY = 'schreba_session_v1';
  const PROGRESS_KEY = 'schreba_progress_v1';
  const OPENWORLD_KEY = 'schreba_openworld_v1';

  // Pure-JS SHA-256 fallback so hashing works in Android WebView (file://) without HTTPS crypto.subtle
  function sha256Pure(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    let result = '';
    const words = [];
    const utf8 = unescape(encodeURIComponent(ascii));
    const bitLength = utf8.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    const padded = utf8 + '\x80' + '\x00'.repeat((64 - ((utf8.length + 9) % 64)) % 64);
    for (let i = 0; i < padded.length; i++) {
      words[i >> 2] |= padded.charCodeAt(i) << ((3 - (i % 4)) * 8);
    }
    words[words.length] = (bitLength / maxWord) | 0;
    words[words.length] = bitLength | 0;

    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 =
          hash[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) +
          k[i] +
          (w[i] = i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  async function hashPassword(password, salt) {
    const payload = 'schreba-v1:' + salt + ':' + password;
    try {
      if (global.crypto && global.crypto.subtle && global.TextEncoder) {
        const data = new TextEncoder().encode(payload);
        const buf = await global.crypto.subtle.digest('SHA-256', data);
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      }
    } catch (_) {}
    return sha256Pure(payload);
  }

  function makeSalt() {
    let s = '';
    for (let i = 0; i < 16; i++) {
      s += Math.floor(Math.random() * 16).toString(16);
    }
    return s;
  }

  function safeReadJson(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWriteJson(key, value) {
    try {
      if (value === null || value === undefined) {
        global.localStorage.removeItem(key);
      } else {
        global.localStorage.setItem(key, JSON.stringify(value));
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function normalizeNick(nick) {
    return String(nick || '').trim().toLowerCase();
  }

  function validateCredentials(nick, password) {
    const cleanNick = String(nick || '').trim();
    const cleanPass = String(password || '');
    if (cleanNick.length < 3 || cleanNick.length > 16) {
      return { ok: false, error: 'Ник должен быть от 3 до 16 символов.' };
    }
    if (!/^[a-zA-Zа-яА-ЯёЁ0-9_\-\s]+$/.test(cleanNick)) {
      return { ok: false, error: 'Ник может содержать только буквы, цифры, пробел, _ и -.' };
    }
    if (cleanPass.length < 4 || cleanPass.length > 64) {
      return { ok: false, error: 'Пароль должен быть от 4 до 64 символов.' };
    }
    return { ok: true, nick: cleanNick, normNick: normalizeNick(cleanNick), password: cleanPass };
  }

  const DEFAULT_CLOUD_API = 'https://schreba-game-m27u.onrender.com';

  function getApiBase() {
    if (typeof global.SCHREBA_API_URL === 'string' && global.SCHREBA_API_URL.trim()) {
      return global.SCHREBA_API_URL.trim().replace(/\/+$/, '');
    }
    return DEFAULT_CLOUD_API;
  }

  function readActiveProgress() {
    return safeReadJson(PROGRESS_KEY, null);
  }

  function readActiveOpenWorld() {
    return safeReadJson(OPENWORLD_KEY, null);
  }

  function writeNickToActiveProgress(nick, accountProgress, accountOpenWorld) {
    const base = accountProgress && typeof accountProgress === 'object'
      ? JSON.parse(JSON.stringify(accountProgress))
      : (readActiveProgress() || {});
    if (!base.profile || typeof base.profile !== 'object') base.profile = {};
    base.profile.nick = nick;
    safeWriteJson(PROGRESS_KEY, base);
    if (accountOpenWorld && typeof accountOpenWorld === 'object') {
      safeWriteJson(OPENWORLD_KEY, accountOpenWorld);
    }
    return base;
  }

  function emitChange(user) {
    try {
      global.dispatchEvent(new CustomEvent('schreba-auth-change', { detail: { user: user || null } }));
    } catch (_) {}
  }

  function getAccounts() {
    return safeReadJson(ACCOUNTS_KEY, {});
  }

  function getCurrentUser() {
    const session = safeReadJson(SESSION_KEY, null);
    if (!session || !session.normNick) return null;
    const accounts = getAccounts();
    const acc = accounts[session.normNick];
    if (!acc) {
      return {
        uid: session.uid || null,
        nick: session.nick,
        normNick: session.normNick,
        verified: Boolean(session.verified),
        mode: session.mode || 'local',
        createdAt: session.loggedInAt || Date.now()
      };
    }
    return {
      uid: acc.uid || session.uid || null,
      nick: acc.nick,
      normNick: session.normNick,
      verified: Boolean(acc.verified || session.verified),
      mode: session.mode || 'local',
      createdAt: acc.createdAt || Date.now(),
      updatedAt: acc.updatedAt || Date.now()
    };
  }

  function setLocalVerified(verified) {
    const session = safeReadJson(SESSION_KEY, null);
    if (!session || !session.normNick) return false;
    session.verified = Boolean(verified);
    safeWriteJson(SESSION_KEY, session);
    const accounts = getAccounts();
    if (accounts[session.normNick]) {
      accounts[session.normNick].verified = Boolean(verified);
      safeWriteJson(ACCOUNTS_KEY, accounts);
    }
    emitChange(getCurrentUser());
    return true;
  }

  function syncCurrentProgress() {
    const session = safeReadJson(SESSION_KEY, null);
    if (!session || !session.normNick) return false;
    const accounts = getAccounts();
    const acc = accounts[session.normNick];
    const progress = readActiveProgress();
    const openWorld = readActiveOpenWorld();
    if (acc) {
      if (progress) acc.progress = progress;
      if (openWorld) acc.openWorld = openWorld;
      acc.updatedAt = Date.now();
      accounts[session.normNick] = acc;
      safeWriteJson(ACCOUNTS_KEY, accounts);
    }
    const api = getApiBase();
    if (api && session.token) {
      fetch(api + '/api/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + session.token
        },
        body: JSON.stringify({ progress, openWorld })
      }).catch(() => {});
    }
    return true;
  }

  async function register(nick, password) {
    const check = validateCredentials(nick, password);
    if (!check.ok) return check;

    const api = getApiBase();
    if (api) {
      try {
        const res = await fetch(api + '/api/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nick: check.nick,
            password: check.password,
            progress: readActiveProgress(),
            openWorld: readActiveOpenWorld()
          })
        });
        const data = await res.json();
        if (!res.ok) return { ok: false, error: data.error || 'Ошибка регистрации на сервере.' };
        const accounts = getAccounts();
        const salt = makeSalt();
        const hash = await hashPassword(check.password, salt);
        const savedProgress = writeNickToActiveProgress(data.nick || check.nick, data.progress, data.openWorld);
        accounts[check.normNick] = {
          uid: data.uid || null,
          nick: data.nick || check.nick,
          verified: Boolean(data.verified),
          salt,
          hash,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          progress: savedProgress,
          openWorld: readActiveOpenWorld()
        };
        safeWriteJson(ACCOUNTS_KEY, accounts);
        safeWriteJson(SESSION_KEY, {
          uid: data.uid || null,
          normNick: check.normNick,
          nick: data.nick || check.nick,
          verified: Boolean(data.verified),
          token: data.token || '',
          mode: 'cloud',
          loggedInAt: Date.now()
        });
        const user = getCurrentUser();
        emitChange(user);
        return { ok: true, user, mode: 'cloud' };
      } catch (_) {}
    }

    const accounts = getAccounts();
    if (accounts[check.normNick]) {
      return { ok: false, error: 'Аккаунт с таким ником уже существует. Нажмите «Войти».' };
    }

    syncCurrentProgress();
    const salt = makeSalt();
    const hash = await hashPassword(check.password, salt);
    const savedProgress = writeNickToActiveProgress(check.nick, null, null);
    const savedOpenWorld = readActiveOpenWorld();

    accounts[check.normNick] = {
      uid: null,
      nick: check.nick,
      verified: false,
      salt,
      hash,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      progress: savedProgress,
      openWorld: savedOpenWorld
    };
    safeWriteJson(ACCOUNTS_KEY, accounts);
    safeWriteJson(SESSION_KEY, {
      uid: null,
      normNick: check.normNick,
      nick: check.nick,
      verified: false,
      token: '',
      mode: 'local',
      loggedInAt: Date.now()
    });

    const user = getCurrentUser();
    emitChange(user);
    return { ok: true, user, mode: 'local' };
  }

  async function restoreAccountToCloud(acc, normNick) {
    const api = getApiBase();
    if (!api || !acc || !acc.salt || !acc.hash) return null;
    try {
      const res = await fetch(api + '/api/restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uid: acc.uid || undefined,
          nick: acc.nick,
          verified: Boolean(acc.verified),
          salt: acc.salt,
          hash: acc.hash,
          createdAt: acc.createdAt || Date.now(),
          progress: acc.progress || readActiveProgress(),
          openWorld: acc.openWorld || readActiveOpenWorld()
        })
      });
      const data = await res.json();
      if (res.status === 403 && data && data.banned) {
        safeWriteJson(SESSION_KEY, null);
        emitChange(null);
        return { banned: true, error: data.error };
      }
      if (!res.ok) return null;
      if (data && data.ok && data.token) {
        const accounts = getAccounts();
        if (accounts[normNick]) {
          if (data.uid) accounts[normNick].uid = data.uid;
          accounts[normNick].verified = Boolean(data.verified);
          safeWriteJson(ACCOUNTS_KEY, accounts);
        }
        const session = safeReadJson(SESSION_KEY, null);
        if (session && session.normNick === normNick) {
          if (data.uid) session.uid = data.uid;
          session.verified = Boolean(data.verified);
          session.token = data.token;
          session.mode = 'cloud';
          safeWriteJson(SESSION_KEY, session);
          emitChange(getCurrentUser());
        }
        return data;
      }
    } catch (_) {}
    return null;
  }

  async function login(nick, password) {
    const check = validateCredentials(nick, password);
    if (!check.ok) return check;

    const api = getApiBase();
    if (api) {
      try {
        const res = await fetch(api + '/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nick: check.nick, password: check.password })
        });
        const data = await res.json();
        if (res.status === 403 && data && data.banned) {
          return { ok: false, error: data.error || 'Аккаунт забанен!', banned: true };
        }
        if (res.ok) {
          syncCurrentProgress();
          const accounts = getAccounts();
          const salt = makeSalt();
          const hash = await hashPassword(check.password, salt);
          const restored = writeNickToActiveProgress(data.nick || check.nick, data.progress, data.openWorld);
          accounts[check.normNick] = {
            uid: data.uid || null,
            nick: data.nick || check.nick,
            verified: Boolean(data.verified),
            salt,
            hash,
            createdAt: data.createdAt || Date.now(),
            updatedAt: Date.now(),
            progress: restored,
            openWorld: data.openWorld || readActiveOpenWorld()
          };
          safeWriteJson(ACCOUNTS_KEY, accounts);
          safeWriteJson(SESSION_KEY, {
            uid: data.uid || null,
            normNick: check.normNick,
            nick: data.nick || check.nick,
            verified: Boolean(data.verified),
            token: data.token || '',
            mode: 'cloud',
            loggedInAt: Date.now()
          });
          const user = getCurrentUser();
          emitChange(user);
          return { ok: true, user, mode: 'cloud' };
        }
        const localAccounts = getAccounts();
        const localAcc = localAccounts[check.normNick];
        if (localAcc && (await hashPassword(check.password, localAcc.salt)) === localAcc.hash) {
          const restoredCloud = await restoreAccountToCloud(localAcc, check.normNick);
          if (restoredCloud && restoredCloud.banned) {
            return { ok: false, error: restoredCloud.error || 'Аккаунт забанен!', banned: true };
          }
          syncCurrentProgress();
          writeNickToActiveProgress(localAcc.nick, localAcc.progress, localAcc.openWorld);
          safeWriteJson(SESSION_KEY, {
            uid: (restoredCloud && restoredCloud.uid) || localAcc.uid || null,
            normNick: check.normNick,
            nick: localAcc.nick,
            verified: Boolean((restoredCloud && restoredCloud.verified) || localAcc.verified),
            token: restoredCloud ? restoredCloud.token : '',
            mode: restoredCloud ? 'cloud' : 'local',
            loggedInAt: Date.now()
          });
          const user = getCurrentUser();
          emitChange(user);
          return { ok: true, user, mode: restoredCloud ? 'cloud' : 'local' };
        }
        return { ok: false, error: data.error || 'Неверный ник или пароль.' };
      } catch (_) {}
    }

    const accounts = getAccounts();
    const acc = accounts[check.normNick];
    if (!acc) {
      return { ok: false, error: 'Аккаунт не найден. Сначала зарегистрируйтесь.' };
    }
    const hash = await hashPassword(check.password, acc.salt);
    if (hash !== acc.hash) {
      return { ok: false, error: 'Неверный пароль. Попробуйте ещё раз.' };
    }

    syncCurrentProgress();
    writeNickToActiveProgress(acc.nick, acc.progress, acc.openWorld);
    safeWriteJson(SESSION_KEY, {
      uid: acc.uid || null,
      normNick: check.normNick,
      nick: acc.nick,
      verified: Boolean(acc.verified),
      token: '',
      mode: 'local',
      loggedInAt: Date.now()
    });

    const user = getCurrentUser();
    emitChange(user);
    return { ok: true, user, mode: 'local' };
  }

  function logout() {
    syncCurrentProgress();
    safeWriteJson(SESSION_KEY, null);
    emitChange(null);
    return { ok: true };
  }

  function listLocalAccounts() {
    const accounts = getAccounts();
    return Object.keys(accounts).map((k) => ({
      uid: accounts[k].uid || null,
      nick: accounts[k].nick,
      verified: Boolean(accounts[k].verified),
      createdAt: accounts[k].createdAt || 0,
      coins: accounts[k].progress && typeof accounts[k].progress.coins === 'number' ? accounts[k].progress.coins : 1000
    }));
  }

  // Silently re-sync active logged-in account back to cloud (picks up uid, verified ✓, or ban)
  setTimeout(() => {
    const session = safeReadJson(SESSION_KEY, null);
    if (!session || !session.normNick) return;
    const acc = getAccounts()[session.normNick];
    if (acc && acc.salt && acc.hash) {
      restoreAccountToCloud(acc, session.normNick);
    }
  }, 1500);

  function getToken() {
    const session = safeReadJson(SESSION_KEY, null);
    return (session && session.token) ? String(session.token) : '';
  }

  function pingPresence(roomCode, roomMode) {
    const api = getApiBase();
    const token = getToken();
    if (!api || !token) return;
    fetch(api + '/api/presence', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify({ roomCode: roomCode || '', roomMode: roomMode || '' })
    }).catch(() => {});
  }

  function exportBackupCode() {
    try {
      const payload = {
        v: 1,
        progress: readActiveProgress(),
        openWorld: readActiveOpenWorld(),
        ts: Date.now()
      };
      return 'SCHREBA1:' + btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    } catch (_) {
      return '';
    }
  }

  function importBackupCode(code) {
    try {
      const raw = String(code || '').trim();
      if (!raw.startsWith('SCHREBA1:')) return { ok: false, error: 'Неверный формат кода переноса' };
      const parsed = JSON.parse(decodeURIComponent(escape(atob(raw.slice(9)))));
      if (!parsed || typeof parsed !== 'object' || !parsed.progress) {
        return { ok: false, error: 'Код повреждён или пуст' };
      }
      safeWriteJson(PROGRESS_KEY, parsed.progress);
      if (parsed.openWorld) safeWriteJson(OPENWORLD_KEY, parsed.openWorld);
      syncCurrentProgress();
      return { ok: true };
    } catch (_) {
      return { ok: false, error: 'Не удалось расшифровать код переноса' };
    }
  }

  setInterval(() => {
    try { pingPresence('', ''); } catch (_) {}
  }, 25000);

  global.SchrebaAuth = {
    register,
    login,
    logout,
    getCurrentUser,
    getToken,
    getApiBase,
    pingPresence,
    exportBackupCode,
    importBackupCode,
    setLocalVerified,
    syncCurrentProgress,
    listLocalAccounts,
    SESSION_KEY,
    ACCOUNTS_KEY
  };
})(window);
