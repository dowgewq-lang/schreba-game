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

const GIST_ID = (process.env.GIST_ID || process.env.GITHUB_GIST_ID || '').trim();
const GIST_TOKEN = (process.env.GIST_TOKEN || process.env.GITHUB_GIST_TOKEN || '').trim();

let dbCache = null;
let gistTimer = null;
const mpRooms = new Map();
const roomEmotes = new Map(); // code -> [{ id, nick, emote, ts }]
const presenceMap = new Map(); // uid -> { ts, roomCode, roomMode }
const MAX_ROOM_PLAYERS = 4;
const VALID_MODES = new Set(['pvp', 'coop', 'free', 'duel2d', 'coop2d', 'duet2v2']);

function todayKey() {
  const d = new Date(Date.now() + 3 * 3600 * 1000); // UTC+3 consistent daily reset
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function sanitizeMutators(raw) {
  const m = raw && typeof raw === 'object' ? raw : {};
  return {
    lowGrav: Boolean(m.lowGrav),
    doubleSpeed: Boolean(m.doubleSpeed),
    lasersOnly: Boolean(m.lasersOnly),
    oneHp: Boolean(m.oneHp)
  };
}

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

function roomMaxPlayers(mode) {
  return (mode === 'duel2d' || mode === 'coop2d') ? 2 : MAX_ROOM_PLAYERS;
}

function publicRoomInfo(room) {
  const players = Object.values(room.players)
    .sort((a, b) => a.slot - b.slot)
    .map((p) => ({
      pid: p.pid,
      nick: p.nick,
      uid: p.uid || null,
      slot: p.slot,
      team: p.slot % 2,
      isHost: p.pid === room.hostPid
    }));
  return {
    code: room.code,
    mode: room.mode,
    mutators: sanitizeMutators(room.mutators),
    isPublic: !!room.isPublic,
    started: !!room.started,
    hostPid: room.hostPid,
    hostNick: room.hostNick,
    maxPlayers: roomMaxPlayers(room.mode),
    playerCount: players.length,
    players
  };
}

function ensureDbShape(d) {
  if (!d || typeof d !== 'object') d = {};
  if (!d.accounts || typeof d.accounts !== 'object') d.accounts = {};
  if (!d.sessions || typeof d.sessions !== 'object') d.sessions = {};
  if (!d.dailyRuns || typeof d.dailyRuns !== 'object') d.dailyRuns = {};
  if (!d.clans || typeof d.clans !== 'object') d.clans = {};
  return d;
}

function loadDb() {
  if (dbCache) return ensureDbShape(dbCache);
  try {
    if (fs.existsSync(DB_FILE)) {
      dbCache = ensureDbShape(JSON.parse(fs.readFileSync(DB_FILE, 'utf8')));
      return dbCache;
    }
  } catch (_) {}
  dbCache = ensureDbShape({});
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
        dbCache = ensureDbShape(parsed);
        fs.writeFileSync(DB_FILE, JSON.stringify(dbCache, null, 2), 'utf8');
        console.log('Hydrated DB from private GitHub Gist:', Object.keys(dbCache.accounts).length, 'accounts');
      }
    }
  } catch (_) {}
}

function saveDb(db) {
  dbCache = ensureDbShape(db);
  try {
    const tmp = DB_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(dbCache, null, 2), 'utf8');
    fs.renameSync(tmp, DB_FILE);
  } catch (_) {
    try { fs.writeFileSync(DB_FILE, JSON.stringify(dbCache, null, 2), 'utf8'); } catch (__) {}
  }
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
    const db = loadDb();
    return sendJson(res, 200, {
      ok: true,
      service: 'schreba-game-auth',
      persistentGist: Boolean(GIST_ID && GIST_TOKEN),
      activeRooms: mpRooms.size,
      accountCount: Object.keys(db.accounts).length,
      clanCount: Object.keys(db.clans).length,
      dailyKey: todayKey()
    });
  }

  // =========================================================================
  // 4-Player Public & Private Multiplayer Room Relay (Web + Android APK)
  // =========================================================================
  if (pathname === '/api/room/public' && req.method === 'GET') {
    cleanupRooms();
    const list = [];
    for (const room of mpRooms.values()) {
      const info = publicRoomInfo(room);
      if (info.isPublic && info.playerCount > 0 && info.playerCount < info.maxPlayers) {
        list.push({
          code: info.code,
          hostNick: info.hostNick,
          mode: info.mode,
          mutators: info.mutators,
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

  if (pathname === '/api/room/info' && req.method === 'GET') {
    cleanupRooms();
    const cleanCode = String(urlObj.searchParams.get('code') || '').replace(/\D/g, '').slice(0, 4);
    const room = mpRooms.get(cleanCode);
    if (!room) return sendJson(res, 404, { error: 'Комната не найдена' });
    return sendJson(res, 200, { ok: true, room: publicRoomInfo(room) });
  }

  if (pathname === '/api/room/create' && req.method === 'POST') {
    try {
      cleanupRooms();
      const { code, pid, nick, uid, mode, isPublic, mutators } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      if (cleanCode.length !== 4) return sendJson(res, 400, { error: 'Нужен 4-значный код' });
      const cleanPid = String(pid || ('p_' + crypto.randomBytes(6).toString('hex'))).slice(0, 32);
      const cleanNick = String(nick || 'Хост').trim().slice(0, 16) || 'Хост';
      const dbCheck = loadDb();
      const accCheck = dbCheck.accounts && dbCheck.accounts[cleanNick.toLowerCase()];
      if (accCheck && accCheck.banned && !accCheck.verified) {
        return sendJson(res, 403, { error: 'Аккаунт забанен! Причина: ' + (accCheck.banReason || 'Нарушение правил'), banned: true });
      }
      const cleanMode = VALID_MODES.has(mode) ? mode : 'pvp';
      const cleanUid = Number(uid) || (accCheck && accCheck.uid) || null;
      const now = Date.now();
      const room = {
        code: cleanCode,
        mode: cleanMode,
        mutators: sanitizeMutators(mutators),
        isPublic: isPublic !== false,
        started: false,
        hostPid: cleanPid,
        hostNick: cleanNick,
        players: {
          [cleanPid]: {
            pid: cleanPid,
            nick: cleanNick,
            uid: cleanUid,
            slot: 0,
            state: null,
            events: [],
            seen: now
          }
        },
        updatedAt: now
      };
      if (cleanUid) presenceMap.set(cleanUid, { ts: now, roomCode: cleanCode, roomMode: cleanMode });
      mpRooms.set(cleanCode, room);
      return sendJson(res, 200, { ok: true, pid: cleanPid, slot: 0, room: publicRoomInfo(room) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка создания комнаты' });
    }
  }

  if (pathname === '/api/room/join' && req.method === 'POST') {
    try {
      cleanupRooms();
      const { code, pid, nick, uid } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const room = mpRooms.get(cleanCode);
      if (!room) return sendJson(res, 404, { error: 'Комната #' + cleanCode + ' не найдена' });
      const now = Date.now();
      pruneRoomPlayers(room, now);
      const cleanPid = String(pid || ('p_' + crypto.randomBytes(6).toString('hex'))).slice(0, 32);
      const cleanNick = String(nick || 'Игрок').trim().slice(0, 16) || 'Игрок';
      const dbJoin = loadDb();
      const accJoin = dbJoin.accounts && dbJoin.accounts[cleanNick.toLowerCase()];
      if (accJoin && accJoin.banned && !accJoin.verified) {
        return sendJson(res, 403, { error: 'Аккаунт забанен! Причина: ' + (accJoin.banReason || 'Нарушение правил'), banned: true });
      }

      if (room.players[cleanPid]) {
        room.players[cleanPid].nick = cleanNick;
        room.players[cleanPid].seen = now;
      } else {
        const roomCap = roomMaxPlayers(room.mode);
        const usedSlots = new Set(Object.values(room.players).map((p) => p.slot));
        let freeSlot = -1;
        for (let s = 0; s < roomCap; s++) {
          if (!usedSlots.has(s)) { freeSlot = s; break; }
        }
        if (freeSlot === -1) {
          return sendJson(res, 409, { error: 'Комната #' + cleanCode + ' заполнена (' + roomCap + '/' + roomCap + ')' });
        }
        const cleanUid = Number(uid) || (accJoin && accJoin.uid) || null;
        room.players[cleanPid] = {
          pid: cleanPid,
          nick: cleanNick,
          uid: cleanUid,
          slot: freeSlot,
          state: null,
          events: [],
          seen: now
        };
        if (cleanUid) presenceMap.set(cleanUid, { ts: now, roomCode: cleanCode, roomMode: room.mode });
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
      room.mode = VALID_MODES.has(mode) ? mode : 'pvp';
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
      if (VALID_MODES.has(mode)) room.mode = mode;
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
      if (me.uid) presenceMap.set(me.uid, { ts: now, roomCode: cleanCode, roomMode: room.mode });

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

  function ensureAccountUid(db, acc) {
    if (!db.nextUid || db.nextUid < 1001) {
      let maxId = 1000;
      for (const a of Object.values(db.accounts || {})) {
        if (a && typeof a.uid === 'number' && a.uid > maxId) maxId = a.uid;
      }
      db.nextUid = maxId + 1;
    }
    if (!acc.uid) {
      acc.uid = db.nextUid++;
    }
    if (typeof acc.verified !== 'boolean') acc.verified = false;
    if (typeof acc.banned !== 'boolean') acc.banned = false;
    return acc.uid;
  }

  function findAccountByTarget(db, target) {
    const raw = String(target || '').trim();
    if (!raw) return null;
    const numMatch = raw.match(/^#?(\d+)$/);
    if (numMatch) {
      const uid = Number(numMatch[1]);
      for (const [norm, acc] of Object.entries(db.accounts || {})) {
        ensureAccountUid(db, acc);
        if (acc.uid === uid) return { norm, acc };
      }
    }
    const norm = raw.toLowerCase();
    if (db.accounts && db.accounts[norm]) {
      ensureAccountUid(db, db.accounts[norm]);
      return { norm, acc: db.accounts[norm] };
    }
    return null;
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
      const acc = {
        nick: cleanNick,
        salt,
        hash,
        verified: false,
        banned: false,
        banReason: '',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        progress: progress || null,
        openWorld: openWorld || null
      };
      ensureAccountUid(db, acc);
      db.accounts[norm] = acc;
      db.sessions[token] = norm;
      saveDb(db);
      return sendJson(res, 200, {
        ok: true,
        uid: acc.uid,
        nick: cleanNick,
        verified: false,
        token,
        progress: progress || null,
        openWorld: openWorld || null
      });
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
      ensureAccountUid(db, acc);
      if (acc.banned && !acc.verified) {
        return sendJson(res, 403, {
          error: 'Аккаунт забанен! Причина: ' + (acc.banReason || 'Нарушение правил'),
          banned: true
        });
      }
      const token = crypto.randomBytes(24).toString('hex');
      db.sessions[token] = norm;
      saveDb(db);
      return sendJson(res, 200, {
        ok: true,
        uid: acc.uid,
        nick: acc.nick,
        verified: !!acc.verified,
        token,
        createdAt: acc.createdAt,
        progress: acc.progress || null,
        openWorld: acc.openWorld || null
      });
    } catch (_) {
      return sendJson(res, 400, { error: 'Некорректный запрос.' });
    }
  }

  // Auto-restore account after free-tier container restart/redeploy (preserves uid & verified)
  if (pathname === '/api/restore' && req.method === 'POST') {
    try {
      const { nick, salt, hash, uid, verified, createdAt, progress, openWorld } = await readBody(req);
      const cleanNick = String(nick || '').trim();
      const norm = cleanNick.toLowerCase();
      if (cleanNick.length < 3 || cleanNick.length > 16 || !salt || !hash || String(hash).length !== 64) {
        return sendJson(res, 400, { error: 'Некорректные данные восстановления.' });
      }
      const db = loadDb();
      const existing = db.accounts[norm];
      if (existing) {
        ensureAccountUid(db, existing);
        if (existing.salt !== salt || existing.hash !== hash) {
          return sendJson(res, 409, { error: 'Аккаунт уже существует на сервере.' });
        }
        if (existing.banned && !existing.verified) {
          return sendJson(res, 403, {
            error: 'Аккаунт забанен! Причина: ' + (existing.banReason || 'Нарушение правил'),
            banned: true
          });
        }
        if (progress && !existing.progress) existing.progress = progress;
        if (openWorld && !existing.openWorld) existing.openWorld = openWorld;
        existing.updatedAt = Date.now();
      } else {
        const accNew = {
          uid: typeof uid === 'number' && uid >= 1001 ? uid : undefined,
          nick: cleanNick,
          salt: String(salt),
          hash: String(hash),
          verified: Boolean(verified),
          banned: false,
          banReason: '',
          createdAt: Number(createdAt) || Date.now(),
          updatedAt: Date.now(),
          progress: progress || null,
          openWorld: openWorld || null
        };
        ensureAccountUid(db, accNew);
        if (accNew.uid >= (db.nextUid || 1001)) db.nextUid = accNew.uid + 1;
        db.accounts[norm] = accNew;
      }
      const token = crypto.randomBytes(24).toString('hex');
      db.sessions[token] = norm;
      saveDb(db);
      const acc = db.accounts[norm];
      return sendJson(res, 200, {
        ok: true,
        uid: acc.uid,
        nick: acc.nick,
        verified: !!acc.verified,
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
      if (db.accounts[norm].banned && !db.accounts[norm].verified) {
        return sendJson(res, 403, { error: 'Аккаунт забанен.', banned: true });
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

  // =========================================================================
  // Admin Panel API: Accounts list, Ban / Unban (by Nick or #ID), Verified ✓
  // =========================================================================
  if (pathname === '/api/admin/accounts' && req.method === 'GET') {
    const db = loadDb();
    let changed = false;
    const list = Object.values(db.accounts || {}).map((acc) => {
      const hadUid = !!acc.uid;
      ensureAccountUid(db, acc);
      if (!hadUid) changed = true;
      return {
        uid: acc.uid,
        nick: acc.nick,
        verified: !!acc.verified,
        banned: !!acc.banned,
        banReason: acc.banReason || '',
        coins: acc.progress && typeof acc.progress.coins === 'number' ? acc.progress.coins : 1000
      };
    });
    if (changed) saveDb(db);
    list.sort((a, b) => a.uid - b.uid);
    return sendJson(res, 200, { ok: true, accounts: list });
  }

  if (pathname === '/api/admin/ban' && req.method === 'POST') {
    try {
      const { target, reason } = await readBody(req);
      const db = loadDb();
      const found = findAccountByTarget(db, target);
      if (!found) return sendJson(res, 404, { error: 'Игрок «' + String(target || '') + '» не найден.' });
      if (found.acc.verified) {
        return sendJson(res, 403, {
          error: 'Невозможно забанить ' + found.acc.nick + ' (#' + found.acc.uid + ') — у него есть галочка ✓ (иммунитет)!'
        });
      }
      found.acc.banned = true;
      found.acc.banReason = String(reason || 'Забанен администратором').trim().slice(0, 100);
      found.acc.updatedAt = Date.now();
      // Invalidate active sessions of banned user
      for (const [tok, n] of Object.entries(db.sessions || {})) {
        if (n === found.norm) delete db.sessions[tok];
      }
      saveDb(db);
      return sendJson(res, 200, {
        ok: true,
        account: { uid: found.acc.uid, nick: found.acc.nick, banned: true, banReason: found.acc.banReason }
      });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка при бане.' });
    }
  }

  if (pathname === '/api/admin/unban' && req.method === 'POST') {
    try {
      const { target } = await readBody(req);
      const db = loadDb();
      const found = findAccountByTarget(db, target);
      if (!found) return sendJson(res, 404, { error: 'Игрок «' + String(target || '') + '» не найден.' });
      found.acc.banned = false;
      found.acc.banReason = '';
      found.acc.updatedAt = Date.now();
      saveDb(db);
      return sendJson(res, 200, {
        ok: true,
        account: { uid: found.acc.uid, nick: found.acc.nick, banned: false }
      });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка при разбане.' });
    }
  }

  if (pathname === '/api/admin/verify' && req.method === 'POST') {
    try {
      const { target, verified } = await readBody(req);
      const db = loadDb();
      const found = findAccountByTarget(db, target);
      if (!found) return sendJson(res, 404, { error: 'Игрок «' + String(target || '') + '» не найден.' });
      found.acc.verified = Boolean(verified);
      if (found.acc.verified) {
        found.acc.banned = false;
        found.acc.banReason = '';
      }
      found.acc.updatedAt = Date.now();
      saveDb(db);
      return sendJson(res, 200, {
        ok: true,
        account: { uid: found.acc.uid, nick: found.acc.nick, verified: found.acc.verified }
      });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка выдачи галочки.' });
    }
  }


  // =========================================================================
  // 3D & 2D Quick Emotes Relay (/api/room/emote)
  // =========================================================================
  if (pathname === '/api/room/emote' && req.method === 'POST') {
    try {
      const { code, nick, emote } = await readBody(req);
      const cleanCode = String(code || '').replace(/\D/g, '').slice(0, 4);
      const cleanEmote = String(emote || '').trim().slice(0, 8);
      if (cleanCode.length !== 4 || !cleanEmote) return sendJson(res, 400, { error: 'Неверная эмоция' });
      const arr = roomEmotes.get(cleanCode) || [];
      const item = { id: Date.now() + '_' + Math.random().toString(36).slice(2, 6), nick: String(nick || 'Игрок').slice(0, 16), emote: cleanEmote, ts: Date.now() };
      arr.push(item);
      if (arr.length > 24) arr.splice(0, arr.length - 24);
      roomEmotes.set(cleanCode, arr);
      return sendJson(res, 200, { ok: true, item });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка отправки эмоции' });
    }
  }

  if (pathname === '/api/room/emote' && req.method === 'GET') {
    const cleanCode = String(urlObj.searchParams.get('code') || '').replace(/\D/g, '').slice(0, 4);
    const since = Number(urlObj.searchParams.get('since') || 0);
    const now = Date.now();
    const arr = (roomEmotes.get(cleanCode) || []).filter((e) => now - e.ts < 15000);
    roomEmotes.set(cleanCode, arr);
    return sendJson(res, 200, { ok: true, emotes: arr.filter((e) => e.ts > since), now });
  }

  // =========================================================================
  // Helpers for Public Profiles, Presence, Leaderboards, Friends, Clans, Daily
  // =========================================================================
  function getAuthAccount(reqObj) {
    const auth = String(reqObj.headers.authorization || '');
    const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    const db = loadDb();
    const norm = token && db.sessions[token];
    if (!norm || !db.accounts[norm]) return null;
    ensureAccountUid(db, db.accounts[norm]);
    return { db, norm, acc: db.accounts[norm] };
  }

  function extractPublicSummary(db, acc) {
    ensureAccountUid(db, acc);
    const pr = acc.progress && typeof acc.progress === 'object' ? acc.progress : {};
    const pf = pr.profile && typeof pr.profile === 'object' ? pr.profile : {};
    const rk = pf.ranked && typeof pf.ranked === 'object' ? pf.ranked : {};
    const ny = pr.newYearEvent && typeof pr.newYearEvent === 'object' ? pr.newYearEvent : {};
    const bs = pr.bossStats && typeof pr.bossStats === 'object' ? pr.bossStats : {};
    const achObj = pr.progress && pr.progress.achievements ? pr.progress.achievements : {};
    const achCount = Object.values(achObj).filter(Boolean).length;
    const pres = presenceMap.get(acc.uid);
    const now = Date.now();
    const online = Boolean(pres && (now - pres.ts < 45000));
    const clan = acc.clanTag && db.clans[acc.clanTag] ? db.clans[acc.clanTag] : null;
    return {
      uid: acc.uid,
      nick: acc.nick,
      verified: Boolean(acc.verified),
      title: typeof pf.equippedTitle === 'string' ? pf.equippedTitle : (rk.title ? 'Легенда' : ''),
      clanTag: clan ? clan.tag : '',
      clanName: clan ? clan.name : '',
      skin: pf.selectedSkin || 'original',
      frame: pf.frame || 'standard',
      avatar: pf.avatar || 'preset:0',
      accessory: pf.accessory || 'none',
      mmr: Number(rk.mmr) || 0,
      bestScore: Number(pr.best) || 0,
      bossWins: Number(bs.wins) || 0,
      bossBestTime: Number(bs.bestTime) || 0,
      treeCount: Array.isArray(ny.tree) ? ny.tree.length : 0,
      indexCount: ny.index && typeof ny.index === 'object' ? Object.values(ny.index).filter((v) => v > 0).length : 0,
      achCount,
      coins: typeof pr.coins === 'number' ? pr.coins : 1000,
      online,
      roomCode: online && pres && pres.roomCode ? pres.roomCode : '',
      roomMode: online && pres && pres.roomMode ? pres.roomMode : '',
      updatedAt: acc.updatedAt || acc.createdAt || 0
    };
  }

  // Presence heartbeat
  if (pathname === '/api/presence' && req.method === 'POST') {
    try {
      const ctxAuth = getAuthAccount(req);
      if (!ctxAuth) return sendJson(res, 200, { ok: false });
      const { roomCode, roomMode } = await readBody(req);
      presenceMap.set(ctxAuth.acc.uid, {
        ts: Date.now(),
        roomCode: String(roomCode || '').replace(/\D/g, '').slice(0, 4),
        roomMode: String(roomMode || '').slice(0, 16)
      });
      return sendJson(res, 200, { ok: true, uid: ctxAuth.acc.uid });
    } catch (_) {
      return sendJson(res, 200, { ok: false });
    }
  }

  // Global Leaderboard (#8)
  if (pathname === '/api/leaderboard' && req.method === 'GET') {
    const db = loadDb();
    const metric = String(urlObj.searchParams.get('metric') || 'mmr');
    const period = String(urlObj.searchParams.get('period') || 'all');
    const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
    const rows = [];
    for (const acc of Object.values(db.accounts || {})) {
      if (!acc || (acc.banned && !acc.verified)) continue;
      const sum = extractPublicSummary(db, acc);
      if (period === 'week' && sum.updatedAt < weekAgo) continue;
      if (metric === 'bossTime' && (!sum.bossBestTime || sum.bossBestTime <= 0)) continue;
      rows.push(sum);
    }
    if (metric === 'best') rows.sort((a, b) => b.bestScore - a.bestScore || b.mmr - a.mmr);
    else if (metric === 'bossTime') rows.sort((a, b) => a.bossBestTime - b.bossBestTime);
    else if (metric === 'tree') rows.sort((a, b) => b.treeCount - a.treeCount || b.indexCount - a.indexCount);
    else rows.sort((a, b) => b.mmr - a.mmr || b.bestScore - a.bestScore);
    return sendJson(res, 200, { ok: true, metric, period, rows: rows.slice(0, 50) });
  }

  // Public Profile + Decorated Christmas Tree Viewer (#11)
  if (pathname === '/api/profile/public' && req.method === 'GET') {
    const target = urlObj.searchParams.get('target') || '';
    const db = loadDb();
    const found = findAccountByTarget(db, target);
    if (!found) return sendJson(res, 404, { error: 'Игрок не найден' });
    const sum = extractPublicSummary(db, found.acc);
    const ny = found.acc.progress && found.acc.progress.newYearEvent ? found.acc.progress.newYearEvent : {};
    return sendJson(res, 200, {
      ok: true,
      profile: Object.assign({}, sum, {
        tree: Array.isArray(ny.tree) ? ny.tree.slice(0, 50) : [],
        decor: ny.decor && typeof ny.decor === 'object' ? ny.decor : { topper: 'star', garland: 'warm', bg: 'winter' }
      })
    });
  }

  // Daily Run Leaderboard (#2)
  if (pathname === '/api/daily' && req.method === 'GET') {
    const db = loadDb();
    const key = todayKey();
    const bucket = db.dailyRuns[key] && typeof db.dailyRuns[key] === 'object' ? db.dailyRuns[key] : {};
    const rows = Object.values(bucket).sort((a, b) => b.score - a.score || a.ts - b.ts).slice(0, 30);
    return sendJson(res, 200, { ok: true, dateKey: key, rows });
  }

  if (pathname === '/api/daily' && req.method === 'POST') {
    try {
      const { score, nick, uid, skin } = await readBody(req);
      const cleanScore = Math.max(0, Math.min(999999, Math.floor(Number(score) || 0)));
      const ctxAuth = getAuthAccount(req);
      const cleanNick = ctxAuth ? ctxAuth.acc.nick : (String(nick || 'Игрок').trim().slice(0, 16) || 'Игрок');
      const cleanUid = ctxAuth ? ctxAuth.acc.uid : (Number(uid) || null);
      const db = loadDb();
      const key = todayKey();
      if (!db.dailyRuns[key]) db.dailyRuns[key] = {};
      const entryKey = cleanUid ? ('u_' + cleanUid) : ('n_' + cleanNick.toLowerCase());
      const prev = db.dailyRuns[key][entryKey];
      if (!prev || cleanScore > prev.score) {
        db.dailyRuns[key][entryKey] = {
          uid: cleanUid,
          nick: cleanNick,
          verified: Boolean(ctxAuth && ctxAuth.acc.verified),
          skin: String(skin || 'original').slice(0, 24),
          score: cleanScore,
          ts: Date.now()
        };
        // Keep only last 14 days
        const keys = Object.keys(db.dailyRuns).sort();
        while (keys.length > 14) { delete db.dailyRuns[keys.shift()]; }
        saveDb(db);
      }
      const rows = Object.values(db.dailyRuns[key]).sort((a, b) => b.score - a.score || a.ts - b.ts).slice(0, 30);
      return sendJson(res, 200, { ok: true, dateKey: key, rows });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка сохранения рекорда дня' });
    }
  }

  // Friends & Invites (#9)
  if (pathname === '/api/friends' && req.method === 'GET') {
    const ctxAuth = getAuthAccount(req);
    if (!ctxAuth) return sendJson(res, 401, { error: 'Войдите в аккаунт для списка друзей' });
    const { db, acc } = ctxAuth;
    if (!Array.isArray(acc.friends)) acc.friends = [];
    const list = [];
    for (const fuid of acc.friends) {
      const f = findAccountByTarget(db, '#' + fuid);
      if (f && f.acc) list.push(extractPublicSummary(db, f.acc));
    }
    list.sort((a, b) => (b.online ? 1 : 0) - (a.online ? 1 : 0) || b.mmr - a.mmr);
    return sendJson(res, 200, { ok: true, myUid: acc.uid, friends: list });
  }

  if (pathname === '/api/friends/add' && req.method === 'POST') {
    try {
      const ctxAuth = getAuthAccount(req);
      if (!ctxAuth) return sendJson(res, 401, { error: 'Войдите в аккаунт, чтобы добавлять друзей' });
      const { target } = await readBody(req);
      const { db, acc } = ctxAuth;
      const found = findAccountByTarget(db, target);
      if (!found) return sendJson(res, 404, { error: 'Игрок «' + String(target || '') + '» не найден' });
      if (found.acc.uid === acc.uid) return sendJson(res, 400, { error: 'Нельзя добавить самого себя' });
      if (!Array.isArray(acc.friends)) acc.friends = [];
      if (!acc.friends.includes(found.acc.uid)) {
        if (acc.friends.length >= 50) return sendJson(res, 400, { error: 'Максимум 50 друзей' });
        acc.friends.push(found.acc.uid);
        // Mutual friend link for convenience
        if (!Array.isArray(found.acc.friends)) found.acc.friends = [];
        if (!found.acc.friends.includes(acc.uid) && found.acc.friends.length < 50) {
          found.acc.friends.push(acc.uid);
        }
        saveDb(db);
      }
      return sendJson(res, 200, { ok: true, friend: extractPublicSummary(db, found.acc) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка добавления друга' });
    }
  }

  if (pathname === '/api/friends/remove' && req.method === 'POST') {
    try {
      const ctxAuth = getAuthAccount(req);
      if (!ctxAuth) return sendJson(res, 401, { error: 'Войдите в аккаунт' });
      const { uid } = await readBody(req);
      const { db, acc } = ctxAuth;
      if (Array.isArray(acc.friends)) {
        acc.friends = acc.friends.filter((id) => id !== Number(uid));
        saveDb(db);
      }
      return sendJson(res, 200, { ok: true });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка удаления друга' });
    }
  }

  // Seasonal Clans (#12)
  function serializeClan(db, clan) {
    const members = [];
    let rating = 0;
    for (const muid of (clan.members || [])) {
      const f = findAccountByTarget(db, '#' + muid);
      if (f && f.acc) {
        const s = extractPublicSummary(db, f.acc);
        members.push(s);
        rating += s.mmr + Math.round(s.bestScore * 2) + s.bossWins * 50;
      }
    }
    members.sort((a, b) => b.mmr - a.mmr);
    return {
      tag: clan.tag,
      name: clan.name,
      emblem: clan.emblem || '⚡',
      leaderUid: clan.leaderUid,
      memberCount: members.length,
      rating,
      members
    };
  }

  if (pathname === '/api/clans' && req.method === 'GET') {
    const db = loadDb();
    const list = Object.values(db.clans || {}).map((c) => serializeClan(db, c)).filter((c) => c.memberCount > 0);
    list.sort((a, b) => b.rating - a.rating);
    const ctxAuth = getAuthAccount(req);
    const myTag = ctxAuth && ctxAuth.acc.clanTag && db.clans[ctxAuth.acc.clanTag] ? ctxAuth.acc.clanTag : '';
    return sendJson(res, 200, { ok: true, myTag, clans: list.slice(0, 30) });
  }

  if (pathname === '/api/clans/create' && req.method === 'POST') {
    try {
      const ctxAuth = getAuthAccount(req);
      if (!ctxAuth) return sendJson(res, 401, { error: 'Войдите в аккаунт, чтобы создать клан' });
      const { name, tag, emblem } = await readBody(req);
      const cleanName = String(name || '').trim().slice(0, 20);
      const cleanTag = String(tag || '').trim().toUpperCase().replace(/[^A-ZА-ЯЁ0-9]/g, '').slice(0, 5);
      const cleanEmblem = String(emblem || '⚡').trim().slice(0, 4);
      if (cleanName.length < 3 || cleanTag.length < 2) {
        return sendJson(res, 400, { error: 'Название (от 3 симв.) и тег (2–5 симв.) обязательны' });
      }
      const { db, acc } = ctxAuth;
      if (db.clans[cleanTag]) return sendJson(res, 409, { error: 'Клан с тегом [' + cleanTag + '] уже существует' });
      // Leave old clan if any
      if (acc.clanTag && db.clans[acc.clanTag]) {
        db.clans[acc.clanTag].members = (db.clans[acc.clanTag].members || []).filter((id) => id !== acc.uid);
        if (db.clans[acc.clanTag].members.length === 0) delete db.clans[acc.clanTag];
      }
      const clan = { tag: cleanTag, name: cleanName, emblem: cleanEmblem, leaderUid: acc.uid, members: [acc.uid], createdAt: Date.now() };
      db.clans[cleanTag] = clan;
      acc.clanTag = cleanTag;
      saveDb(db);
      return sendJson(res, 200, { ok: true, clan: serializeClan(db, clan) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка создания клана' });
    }
  }

  if (pathname === '/api/clans/join' && req.method === 'POST') {
    try {
      const ctxAuth = getAuthAccount(req);
      if (!ctxAuth) return sendJson(res, 401, { error: 'Войдите в аккаунт, чтобы вступить в клан' });
      const { tag } = await readBody(req);
      const cleanTag = String(tag || '').trim().toUpperCase().replace(/[^A-ZА-ЯЁ0-9]/g, '').slice(0, 5);
      const { db, acc } = ctxAuth;
      const clan = db.clans[cleanTag];
      if (!clan) return sendJson(res, 404, { error: 'Клан [' + cleanTag + '] не найден' });
      if ((clan.members || []).length >= 20) return sendJson(res, 409, { error: 'В клане максимум 20 участников' });
      if (acc.clanTag && acc.clanTag !== cleanTag && db.clans[acc.clanTag]) {
        db.clans[acc.clanTag].members = (db.clans[acc.clanTag].members || []).filter((id) => id !== acc.uid);
        if (db.clans[acc.clanTag].members.length === 0) delete db.clans[acc.clanTag];
      }
      if (!clan.members.includes(acc.uid)) clan.members.push(acc.uid);
      acc.clanTag = cleanTag;
      saveDb(db);
      return sendJson(res, 200, { ok: true, clan: serializeClan(db, clan) });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка вступления в клан' });
    }
  }

  if (pathname === '/api/clans/leave' && req.method === 'POST') {
    try {
      const ctxAuth = getAuthAccount(req);
      if (!ctxAuth) return sendJson(res, 401, { error: 'Войдите в аккаунт' });
      const { db, acc } = ctxAuth;
      if (acc.clanTag && db.clans[acc.clanTag]) {
        const clan = db.clans[acc.clanTag];
        clan.members = (clan.members || []).filter((id) => id !== acc.uid);
        if (clan.members.length === 0) delete db.clans[acc.clanTag];
        else if (clan.leaderUid === acc.uid) clan.leaderUid = clan.members[0];
      }
      acc.clanTag = '';
      saveDb(db);
      return sendJson(res, 200, { ok: true });
    } catch (_) {
      return sendJson(res, 400, { error: 'Ошибка выхода из клана' });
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
