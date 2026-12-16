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
const MAX_ROOM_PLAYERS = 4;

function pruneRoomPlayers(room, now) {
  for (const [pid, p] of Object.entries(room.players)) {
    if (now - p.seen > 15000) {
      delete room.players[pid];
    }
  }
  const remaining = Object.values(room.players);
  if (remaining.length === 0) return false;
  if (!room.players[room.hostPid]) {
    remaining.sort((a, b) => a.slot - b.slot);
    room.hostPid = remaining[0].pid;
    room.hostNick = remaining[0].nick;
  } else {
    room.hostNick = room.players[room.hostPid].nick;
  }
  return true;
}

function cleanupRooms() {
  const now = Date.now();
  const cutoff = now - 20 * 60 * 1000;
  for (const [k, r] of mpRooms.entries()) {
    if (!r || r.updatedAt < cutoff || !pruneRoomPlayers(r, now)) {
      mpRooms.delete(k);
    }
  }
}

function publicRoomInfo(room) {
  const players = Object.values(room.players)
    .sort((a, b) => a.slot - b.slot)
    .map((p) => ({
      pid: p.pid,
      nick: p.nick,
      slot: p.slot,
      isHost: p.pid === room.hostPid
    }));
  return {
    code: room.code,
    mode: room.mode,
    isPublic: !!room.isPublic,
    started: !!room.started,
    hostPid: room.hostPid,
    hostNick: room.hostNick,
    maxPlayers: MAX_ROOM_PLAYERS,
    playerCount: players.length,
    players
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
  // 4-Player Public & Private Multiplayer Room Relay (Web + Android APK)
  // =========================================================================
  if (pathname === '/api/room/public' && req.method === 'GET') {
    cleanupRooms();
    const list = [];
    for (const room of mpRooms.values()) {
      const info = publicRoomInfo(room);
      if (info.isPublic && info.playerCount > 0 && info.playerCount < MAX_ROOM_PLAYERS) {
        list.push({
          code: info.code,
          hostNick: info.hostNick,
          mode: info.mode,
          playerCount: info.playerCount,
          maxPlayers: info.maxPlayers,
          started: info.started,
          updatedAt: room.updatedAt
        });
      }
    }
    list.sort((a, b) => b.updatedAt - a.updatedAt);
    return sendJson(res, 200, { ok: true, rooms: list });
  }

  if (pathname === '/api/room/create' && req.method === 'POST') {
    try {
      cleanupRooms();
      const { code, pid, nick, mode, isPublic } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      if (cleanCode.length !== 4) return sendJson(res, 400, { error: 'Нужен 4-значный код' });
      const cleanPid = String(pid || ('p_' + crypto.randomBytes(6).toString('hex'))).slice(0, 32);
      const cleanNick = String(nick || 'Хост').trim().slice(0, 16) || 'Хост';
      const cleanMode = mode === 'coop' || mode === 'free' ? mode : 'pvp';
      const now = Date.now();
      const room = {
        code: cleanCode,
        mode: cleanMode,
        isPublic: isPublic !== false,
        started: false,
        hostPid: cleanPid,
        hostNick: cleanNick,
        players: {
          [cleanPid]: {
            pid: cleanPid,
            nick: cleanNick,
            slot: 0,
            state: null,
            events: [],
            seen: now
          }
        },
        updatedAt: now
      };
      mpRooms.set(cleanCode, room);
      return sendJson(res, 200, { ok: true, pid: cleanPid, slot: 0, room: publicRoomInfo(room) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка создания комнаты' });
    }
  }

  if (pathname === '/api/room/join' && req.method === 'POST') {
    try {
      cleanupRooms();
      const { code, pid, nick } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната #' + cleanCode + ' не найдена' });
      const now = Date.now();
      pruneRoomPlayers(room, now);
      const cleanPid = String(pid || ('p_' + crypto.randomBytes(6).toString('hex'))).slice(0, 32);
      const cleanNick = String(nick || 'Игрок').trim().slice(0, 16) || 'Игрок';

      if (room.players[cleanPid]) {
        room.players[cleanPid].nick = cleanNick;
        room.players[cleanPid].seen = now;
      } else {
        const usedSlots = new Set(Object.values(room.players).map((p) => p.slot));
        let freeSlot = -1;
        for (let s = 0; s < MAX_ROOM_PLAYERS; s++) {
          if (!usedSlots.has(s)) { freeSlot = s; break; }
        }
        if (freeSlot === -1) {
          return sendJson(res, 409, { error: 'Комната #' + cleanCode + ' заполнена (4/4)' });
        }
        room.players[cleanPid] = {
          pid: cleanPid,
          nick: cleanNick,
          slot: freeSlot,
          state: null,
          events: [],
          seen: now
        };
      }
      room.updatedAt = now;
      return sendJson(res, 200, { ok: true, pid: cleanPid, slot: room.players[cleanPid].slot, room: publicRoomInfo(room) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка входа в комнату' });
    }
  }

  if (pathname === '/api/room/mode' && req.method === 'POST') {
    try {
      const { code, pid, mode } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната не найдена' });
      if (pid && room.hostPid && pid !== room.hostPid) {
        return sendJson(res, 403, { error: 'Только хост может менять режим' });
      }
      room.mode = mode === 'coop' || mode === 'free' ? mode : 'pvp';
      room.updatedAt = Date.now();
      return sendJson(res, 200, { ok: true, room: publicRoomInfo(room) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка смены режима' });
    }
  }

  if (pathname === '/api/room/visibility' && req.method === 'POST') {
    try {
      const { code, pid, isPublic } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната не найдена' });
      if (pid && room.hostPid && pid !== room.hostPid) {
        return sendJson(res, 403, { error: 'Только хост может менять видимость' });
      }
      room.isPublic = Boolean(isPublic);
      room.updatedAt = Date.now();
      return sendJson(res, 200, { ok: true, room: publicRoomInfo(room) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка смены видимости' });
    }
  }

  if (pathname === '/api/room/start' && req.method === 'POST') {
    try {
      const { code, pid, mode } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната не найдена' });
      if (pid && room.hostPid && pid !== room.hostPid) {
        return sendJson(res, 403, { error: 'Только хост может начать матч' });
      }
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
      const { code, pid, nick, state, events } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната закрыта' });
      const now = Date.now();
      pruneRoomPlayers(room, now);
      const cleanPid = String(pid || '').slice(0, 32);
      if (!cleanPid || !room.players[cleanPid]) {
        return sendJson(res, 404, { error: 'Игрок не в комнате' });
      }
      const me = room.players[cleanPid];
      if (nick) me.nick = String(nick).slice(0, 16);
      if (state) me.state = state;
      me.seen = now;
      room.updatedAt = now;

      const incomingEvents = Array.isArray(events) ? events.slice(0, 24) : [];
      if (incomingEvents.length) {
        for (const [otherPid, other] of Object.entries(room.players)) {
          if (otherPid === cleanPid) continue;
          for (const ev of incomingEvents) {
            if (ev && ev.targetPid && ev.targetPid !== otherPid) continue;
            other.events.push(Object.assign({}, ev, { fromPid: cleanPid, fromNick: me.nick }));
          }
          if (other.events.length > 50) other.events.splice(0, other.events.length - 50);
        }
      }

      const peerStates = {};
      for (const [otherPid, other] of Object.entries(room.players)) {
        if (otherPid === cleanPid) continue;
        if (other.state) {
          peerStates[otherPid] = Object.assign({}, other.state, {
            pid: otherPid,
            nick: other.nick,
            slot: other.slot,
            isHost: otherPid === room.hostPid
          });
        }
      }
      const peerEvents = me.events.splice(0, me.events.length);
      return sendJson(res, 200, {
        ok: true,
        room: publicRoomInfo(room),
        peerStates,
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
