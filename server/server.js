'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'accounts.json');
const SITE_ROOT = path.resolve(__dirname, '..');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const GIST_ID = (process.env.GIST_ID || '').trim();
const GIST_TOKEN = (process.env.GIST_TOKEN || '').trim();

let dbCache = null;
let gistTimer = null;
const mpRooms = new Map();

function cleanupRooms() {
  const cutoff = Date.now() - 20 * 60 * 1000;
  for (const [k, r] of mpRooms.entries()) {
    if (!r || r.updatedAt < cutoff) mpRooms.delete(k);
  }
}

function publicRoomInfo(room) {
  return {
    code: room.code,
    mode: room.mode,
    started: !!room.started,
    hostNick: room.hostNick,
    guestNick: room.guestNick
  };
}

function loadDb() {
  if (dbCache) return dbCache;
  try {
    if (fs.existsSync(DB_FILE)) {
      dbCache = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      return dbCache;
    }
  } catch (_) {}
  dbCache = { accounts: {}, sessions: {} };
  return dbCache;
}

function scheduleGistSync() {
  if (!GIST_ID || !GIST_TOKEN || typeof fetch !== 'function') return;
  clearTimeout(gistTimer);
  gistTimer = setTimeout(async () => {
    try {
      const payload = JSON.stringify(loadDb());
      await fetch(`https://api.github.com/gists/${GIST_ID}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${GIST_TOKEN}`,
          'Accept': 'application/vnd.github+json',
          'Content-Type': 'application/json',
          'User-Agent': 'schreba-game-server'
        },
        body: JSON.stringify({ files: { 'accounts.json': { content: payload } } })
      });
    } catch (_) {}
  }, 1200);
}

async function hydrateFromGist() {
  if (!GIST_ID || !GIST_TOKEN || typeof fetch !== 'function') return;
  try {
    const res = await fetch(`https://api.github.com/gists/${GIST_ID}`, {
      headers: {
        'Authorization': `Bearer ${GIST_TOKEN}`,
        'Accept': 'application/vnd.github+json',
        'User-Agent': 'schreba-game-server'
      }
    });
    if (!res.ok) return;
    const data = await res.json();
    const content = data && data.files && data.files['accounts.json'] && data.files['accounts.json'].content;
    if (content) {
      const parsed = JSON.parse(content);
      if (parsed && typeof parsed.accounts === 'object') {
        dbCache = { accounts: parsed.accounts || {}, sessions: parsed.sessions || {} };
        fs.writeFileSync(DB_FILE, JSON.stringify(dbCache, null, 2), 'utf8');
        console.log('Hydrated accounts from private GitHub Gist:', Object.keys(dbCache.accounts).length);
      }
    }
  } catch (_) {}
}

function saveDb(db) {
  dbCache = db;
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
  } catch (_) {}
  scheduleGistSync();
}

function hashPassword(password, salt) {
  return crypto.createHash('sha256').update(`schreba-v1:${salt}:${password}`).digest('hex');
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) reject(new Error('Body too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.apk': 'application/vnd.android.package-archive',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml'
};

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    });
    return res.end();
  }

  if (pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, service: 'schreba-game-auth', persistentGist: Boolean(GIST_ID && GIST_TOKEN), activeRooms: mpRooms.size });
  }

  // =========================================================================
  // Real-Time Multiplayer Room Relay (4G/5G & Cross-Play Web <-> APK Fallback)
  // =========================================================================
  if (pathname === '/api/room/create' && req.method === 'POST') {
    try {
      cleanupRooms();
      const { code, nick, mode } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      if (cleanCode.length !== 4) return sendJson(res, 400, { error: 'Нужен 4-значный код' });
      const cleanMode = mode === 'coop' || mode === 'free' ? mode : 'pvp';
      const room = {
        code: cleanCode,
        mode: cleanMode,
        started: false,
        hostNick: String(nick || 'Хост').trim().slice(0, 16) || 'Хост',
        guestNick: '',
        hostState: null,
        guestState: null,
        hostEvents: [],
        guestEvents: [],
        hostSeen: Date.now(),
        guestSeen: 0,
        updatedAt: Date.now()
      };
      mpRooms.set(cleanCode, room);
      return sendJson(res, 200, { ok: true, room: publicRoomInfo(room) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка создания комнаты' });
    }
  }

  if (pathname === '/api/room/join' && req.method === 'POST') {
    try {
      cleanupRooms();
      const { code, nick } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната #' + cleanCode + ' не найдена' });
      room.guestNick = String(nick || 'Друг').trim().slice(0, 16) || 'Друг';
      room.guestSeen = Date.now();
      room.updatedAt = Date.now();
      return sendJson(res, 200, { ok: true, room: publicRoomInfo(room) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка входа в комнату' });
    }
  }

  if (pathname === '/api/room/mode' && req.method === 'POST') {
    try {
      const { code, mode } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната не найдена' });
      room.mode = mode === 'coop' || mode === 'free' ? mode : 'pvp';
      room.updatedAt = Date.now();
      return sendJson(res, 200, { ok: true, room: publicRoomInfo(room) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка смены режима' });
    }
  }

  if (pathname === '/api/room/start' && req.method === 'POST') {
    try {
      const { code, mode } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната не найдена' });
      if (mode === 'coop' || mode === 'free' || mode === 'pvp') room.mode = mode;
      room.started = true;
      room.updatedAt = Date.now();
      return sendJson(res, 200, { ok: true, room: publicRoomInfo(room) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка запуска матча' });
    }
  }

  if (pathname === '/api/room/sync' && req.method === 'POST') {
    try {
      const { code, role, nick, state, events } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната закрыта' });
      const now = Date.now();
      room.updatedAt = now;
      const incomingEvents = Array.isArray(events) ? events.slice(0, 24) : [];
      let peerState = null;
      let peerEvents = [];
      if (role === 'host') {
        if (nick) room.hostNick = String(nick).slice(0, 16);
        if (state) room.hostState = state;
        room.hostSeen = now;
        if (incomingEvents.length) {
          room.guestEvents.push(...incomingEvents);
          if (room.guestEvents.length > 40) room.guestEvents.splice(0, room.guestEvents.length - 40);
        }
        peerState = room.guestState;
        peerEvents = room.hostEvents.splice(0, room.hostEvents.length);
      } else {
        if (nick) room.guestNick = String(nick).slice(0, 16);
        if (state) room.guestState = state;
        room.guestSeen = now;
        if (incomingEvents.length) {
          room.hostEvents.push(...incomingEvents);
          if (room.hostEvents.length > 40) room.hostEvents.splice(0, room.hostEvents.length - 40);
        }
        peerState = room.hostState;
        peerEvents = room.guestEvents.splice(0, room.guestEvents.length);
      }
      const peerConnected = role === 'host'
        ? (room.guestSeen > 0 && now - room.guestSeen < 12000)
        : (room.hostSeen > 0 && now - room.hostSeen < 12000);
      return sendJson(res, 200, {
        ok: true,
        room: publicRoomInfo(room),
        peerConnected,
        peerState,
        peerEvents
      });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка синхронизации' });
    }
  }

  if (pathname === '/api/register' && req.method === 'POST') {
    try {
      const { nick, password, progress, openWorld } = await readBody(req);
      const cleanNick = String(nick || '').trim();
      const norm = cleanNick.toLowerCase();
      if (cleanNick.length < 3 || cleanNick.length > 16 || String(password || '').length < 4) {
        return sendJson(res, 400, { error: 'Ник (3–16 символов) и пароль (от 4 символов) обязательны.' });
      }
      const db = loadDb();
      if (db.accounts[norm]) {
        return sendJson(res, 409, { error: 'Аккаунт с таким ником уже существует.' });
      }
      const salt = crypto.randomBytes(16).toString('hex');
      const hash = hashPassword(password, salt);
      const token = crypto.randomBytes(24).toString('hex');
      db.accounts[norm] = {
        nick: cleanNick,
        salt,
        hash,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        progress: progress || null,
        openWorld: openWorld || null
      };
      db.sessions[token] = norm;
      saveDb(db);
      return sendJson(res, 200, { ok: true, nick: cleanNick, token, progress: progress || null, openWorld: openWorld || null });
    } catch (e) {
      return sendJson(res, 400, { error: 'Некорректный запрос.' });
    }
  }

  if (pathname === '/api/login' && req.method === 'POST') {
    try {
      const { nick, password } = await readBody(req);
      const norm = String(nick || '').trim().toLowerCase();
      const db = loadDb();
      const acc = db.accounts[norm];
      if (!acc || hashPassword(String(password || ''), acc.salt) !== acc.hash) {
        return sendJson(res, 401, { error: 'Неверный ник или пароль.' });
      }
      const token = crypto.randomBytes(24).toString('hex');
      db.sessions[token] = norm;
      saveDb(db);
      return sendJson(res, 200, {
        ok: true,
        nick: acc.nick,
        token,
        createdAt: acc.createdAt,
        progress: acc.progress || null,
        openWorld: acc.openWorld || null
      });
    } catch (_) {
      return sendJson(res, 400, { error: 'Некорректный запрос.' });
    }
  }

  // Auto-restore account after free-tier container restart/redeploy
  if (pathname === '/api/restore' && req.method === 'POST') {
    try {
      const { nick, salt, hash, createdAt, progress, openWorld } = await readBody(req);
      const cleanNick = String(nick || '').trim();
      const norm = cleanNick.toLowerCase();
      if (cleanNick.length < 3 || cleanNick.length > 16 || !salt || !hash || String(hash).length !== 64) {
        return sendJson(res, 400, { error: 'Некорректные данные восстановления.' });
      }
      const db = loadDb();
      const existing = db.accounts[norm];
      if (existing) {
        if (existing.salt !== salt || existing.hash !== hash) {
          return sendJson(res, 409, { error: 'Аккаунт уже существует на сервере.' });
        }
        if (progress && !existing.progress) existing.progress = progress;
        if (openWorld && !existing.openWorld) existing.openWorld = openWorld;
        existing.updatedAt = Date.now();
      } else {
        db.accounts[norm] = {
          nick: cleanNick,
          salt: String(salt),
          hash: String(hash),
          createdAt: Number(createdAt) || Date.now(),
          updatedAt: Date.now(),
          progress: progress || null,
          openWorld: openWorld || null
        };
      }
      const token = crypto.randomBytes(24).toString('hex');
      db.sessions[token] = norm;
      saveDb(db);
      const acc = db.accounts[norm];
      return sendJson(res, 200, {
        ok: true,
        nick: acc.nick,
        token,
        createdAt: acc.createdAt,
        progress: acc.progress || null,
        openWorld: acc.openWorld || null
      });
    } catch (_) {
      return sendJson(res, 400, { error: 'Не удалось восстановить аккаунт.' });
    }
  }

  if (pathname === '/api/save' && req.method === 'POST') {
    try {
      const auth = String(req.headers.authorization || '');
      const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
      const db = loadDb();
      const norm = db.sessions[token];
      if (!norm || !db.accounts[norm]) {
        return sendJson(res, 401, { error: 'Сессия недействительна.' });
      }
      const { progress, openWorld } = await readBody(req);
      if (progress) db.accounts[norm].progress = progress;
      if (openWorld) db.accounts[norm].openWorld = openWorld;
      db.accounts[norm].updatedAt = Date.now();
      saveDb(db);
      return sendJson(res, 200, { ok: true });
    } catch (_) {
      return sendJson(res, 400, { error: 'Не удалось сохранить прогресс.' });
    }
  }

  // Static file serving for full-stack deployment
  const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const fullPath = path.resolve(SITE_ROOT, relPath);
  if (!fullPath.startsWith(SITE_ROOT) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }
  const ext = path.extname(fullPath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(fullPath).pipe(res);
});

hydrateFromGist().finally(() => {
  server.listen(PORT, () => {
    console.log(`Schreba Game server listening on port ${PORT}`);
  });
});
