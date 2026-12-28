/**
 * 7k Kid Standalone – local API (no Railway / no GitHub)
 * Runs on the kid (or parent) laptop and serves the LAN.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');
const dgram = require('dgram');
const crypto = require('crypto');
const { Server } = require('socket.io');
const deviceStore = require('./device-store');

// Packaged Electron: prefer resources; DB always in userData (writable)
const ROOT = process.env.SEVENK_ROOT
  ? process.env.SEVENK_ROOT
  : path.join(__dirname, '..');
const PUBLIC = fs.existsSync(path.join(ROOT, 'public'))
  ? path.join(ROOT, 'public')
  : path.join(__dirname, '..', 'public');
const DATA_DIR = process.env.SEVENK_USER_DATA
  ? path.join(process.env.SEVENK_USER_DATA, 'data')
  : path.join(ROOT, 'data');
const DB_FILE = path.join(DATA_DIR, 'local-db.json');
const PORT = Number(process.env.PORT) || 3080;
const IS_ADMIN_BUILD = process.env.SEVENK_ADMIN_APP === '1' || fs.existsSync(path.join(ROOT, 'ADMIN-BUILD.flag')) || fs.existsSync(path.join(__dirname, '..', 'ADMIN-BUILD.flag'));

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

function loadDB() {
  try {
    if (fs.existsSync(DB_FILE)) return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  } catch (_) {}
  return {
    users: [],
    activities: [],
    competitionQuestions: [],
    appSettings: { mode: 'standalone', version: '1.0.0' }
  };
}

function saveDB(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

let DB = loadDB();

// Seed rhyming library books (with 4-slide art) if none exist
(function seedLibrary() {
  try {
    if (DB.books && DB.books.length) return;
    const seedPath = path.join(PUBLIC, 'data', 'library-seed.json');
    if (!fs.existsSync(seedPath)) return;
    const seed = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
    DB.books = seed.books || [];
    saveDB(DB);
    console.log('Seeded', DB.books.length, 'library books on this device');
  } catch (e) {
    console.warn('library seed', e.message);
  }
})();


// Seed competition questions from public file if empty
try {
  const seedPath = path.join(PUBLIC, 'competition-questions-seed.json');
  if ((!DB.competitionQuestions || DB.competitionQuestions.length < 300) && fs.existsSync(seedPath)) {
    DB.competitionQuestions = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
    saveDB(DB);
    saveDB(DB);
  }
} catch (_) {}

const tokens = new Map(); // token -> userId

// ===== Multi-client slots (Client 1 … Client 10) =====
const MAX_CLIENTS = 10;
const CLIENT_TTL_MS = 45000;
const clientSlots = new Map(); // slot(1..10) -> { slot, label, name, role, userId, socketId, token, joinedAt, lastSeen, ip }
let hostJoinCode = String(Math.floor(1000 + Math.random() * 9000)); // 4-digit code shown on host
const clientTokens = new Map(); // clientSessionToken -> slot number

function listClients() {
  const out = [];
  for (let i = 1; i <= MAX_CLIENTS; i++) {
    const c = clientSlots.get(i);
    if (c) out.push({
      slot: i,
      label: 'Client ' + i,
      name: c.name || '',
      role: c.role || '',
      userId: c.userId || null,
      online: true,
      joinedAt: c.joinedAt,
      lastSeen: c.lastSeen
    });
    else out.push({ slot: i, label: 'Client ' + i, online: false });
  }
  return out;
}

function freeStaleClients() {
  const now = Date.now();
  for (const [slot, c] of clientSlots.entries()) {
    if (now - (c.lastSeen || 0) > CLIENT_TTL_MS) {
      if (c.token) clientTokens.delete(c.token);
      clientSlots.delete(slot);
    }
  }
}

function assignClientSlot(info) {
  freeStaleClients();
  for (let i = 1; i <= MAX_CLIENTS; i++) {
    if (!clientSlots.has(i)) {
      const sessionToken = crypto.randomBytes(16).toString('hex');
      const entry = {
        slot: i,
        label: 'Client ' + i,
        name: info.name || ('Client ' + i),
        role: info.role || 'guest',
        userId: info.userId || null,
        socketId: info.socketId || null,
        token: sessionToken,
        joinedAt: new Date().toISOString(),
        lastSeen: Date.now(),
        ip: info.ip || ''
      };
      clientSlots.set(i, entry);
      clientTokens.set(sessionToken, i);
      return entry;
    }
  }
  return null;
}

function releaseClientSlot(slotOrToken) {
  let slot = null;
  if (typeof slotOrToken === 'number') slot = slotOrToken;
  else if (clientTokens.has(slotOrToken)) slot = clientTokens.get(slotOrToken);
  else {
    for (const [s, c] of clientSlots.entries()) {
      if (c.socketId === slotOrToken || c.token === slotOrToken) { slot = s; break; }
    }
  }
  if (slot == null) return null;
  const c = clientSlots.get(slot);
  if (c && c.token) clientTokens.delete(c.token);
  clientSlots.delete(slot);
  return c;
}

function touchClient(slotOrToken) {
  let slot = null;
  if (typeof slotOrToken === 'number') slot = slotOrToken;
  else if (clientTokens.has(slotOrToken)) slot = clientTokens.get(slotOrToken);
  if (slot == null) return null;
  const c = clientSlots.get(slot);
  if (!c) return null;
  c.lastSeen = Date.now();
  return c;
}

function broadcastClients(ioRef) {
  if (!ioRef) return;
  ioRef.emit('clients:list', { ok: true, clients: listClients(), joinCode: hostJoinCode, max: MAX_CLIENTS });
}


function id() {
  return 'u_' + crypto.randomBytes(6).toString('hex');
}

function token() {
  return crypto.randomBytes(24).toString('hex');
}

function hash(pw) {
  return crypto.createHash('sha256').update(String(pw) + '7k-standalone-salt').digest('hex');
}

function normalizeKidCode(code) {
  return String(code || '')
    .trim()
    .toUpperCase()
    .replace(/^KID[-_\s]*/, '')
    .replace(/\s+/g, '');
}

function findKidByCode(code) {
  const want = normalizeKidCode(code);
  if (!want) return null;
  return (DB.users || []).find((u) => {
    if (!u || u.role !== 'kid') return false;
    const c = normalizeKidCode(u.uniqueCode || u.unique_code || '');
    return c && c === want;
  }) || null;
}

function linkParentToKid(parent, kid) {
  parent.linkedKids = parent.linkedKids || [];
  kid.linkedParents = kid.linkedParents || [];
  if (!parent.linkedKids.map(String).includes(String(kid.id))) parent.linkedKids.push(kid.id);
  if (!kid.linkedParents.map(String).includes(String(parent.id))) kid.linkedParents.push(parent.id);
  kid.parentId = parent.id;
  // persist into DB.users
  const pi = DB.users.findIndex((u) => u.id === parent.id);
  const ki = DB.users.findIndex((u) => u.id === kid.id);
  if (pi >= 0) DB.users[pi] = parent;
  if (ki >= 0) DB.users[ki] = kid;
  saveDB(DB);
}


function authUser(req) {
  const h = req.headers.authorization || '';
  const t = h.startsWith('Bearer ') ? h.slice(7) : '';
  const uid = tokens.get(t);
  if (!uid) return null;
  return (DB.users || []).find((u) => u.id === uid) || null;
}

function json(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS'
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (_) {
        resolve({});
      }
    });
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2'
};

function serveSocketIoClient(req, res) {
  const candidates = [
    path.join(ROOT, 'node_modules', 'socket.io', 'client-dist', 'socket.io.min.js'),
    path.join(__dirname, '..', 'node_modules', 'socket.io', 'client-dist', 'socket.io.min.js'),
    path.join(process.cwd(), 'node_modules', 'socket.io', 'client-dist', 'socket.io.min.js')
  ];
  for (const file of candidates) {
    if (fs.existsSync(file)) {
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'public, max-age=86400' });
      res.end(fs.readFileSync(file));
      return true;
    }
  }
  // Minimal stub so page JS does not crash offline
  res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
  res.end('window.io=window.io||function(){return{on:function(){},emit:function(){},disconnect:function(){}};};');
  return true;
}

function serveStatic(req, res, pathname) {
  let rel = pathname === '/' ? '/index.html' : pathname;
  rel = path.normalize(rel).replace(/^(\.\.[/\\])+/, '');
  const file = path.join(PUBLIC, rel);
  if (!file.startsWith(PUBLIC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    const index = path.join(PUBLIC, 'index.html');
    res.writeHead(200, { 'Content-Type': MIME['.html'] });
    res.end(fs.readFileSync(index));
    return;
  }
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
}

function getLanIPs() {
  const os = require('os');
  const ips = [];
  const ifs = os.networkInterfaces();
  for (const name of Object.keys(ifs)) {
    for (const info of ifs[name] || []) {
      if (info.family === 'IPv4' && !info.internal) ips.push(info.address);
    }
  }
  return ips;
}

async function handleApi(req, res, pathname) {
  if (req.method === 'OPTIONS') return json(res, 200, { ok: true });

  // Health / LAN info
  if (pathname === '/api/standalone/info' && req.method === 'GET') {
    freeStaleClients();
    return json(res, 200, {
      ok: true,
      mode: 'standalone',
      port: PORT,
      lanUrls: getLanIPs().map((ip) => `http://${ip}:${PORT}`),
      isAdmin: IS_ADMIN_BUILD,
      appName: IS_ADMIN_BUILD ? '7k Kid Admin' : '7k Kid',
      users: (DB.users || []).length,
      joinCode: hostJoinCode,
      clients: listClients(),
      clientsOnline: Array.from(clientSlots.keys()).length,
      maxClients: MAX_CLIENTS,
      message: 'Parents on the same Wi‑Fi open a LAN URL below, then Join as Client (slots 1–10).'
    });
  }

  // ----- Multi-client join / leave / list / heartbeat / kick -----
  if (pathname === '/api/clients/list' && req.method === 'GET') {
    freeStaleClients();
    return json(res, 200, {
      ok: true,
      clients: listClients(),
      joinCode: hostJoinCode,
      max: MAX_CLIENTS,
      online: clientSlots.size
    });
  }

  if (pathname === '/api/clients/join' && req.method === 'POST') {
    const body = await readBody(req);
    const code = String(body.joinCode || body.code || '').trim();
    if (code && code !== hostJoinCode) {
      return json(res, 403, { error: 'Wrong join code. Ask the host for the 4-digit code.' });
    }
    const ip = (req.socket && req.socket.remoteAddress) || '';
    const entry = assignClientSlot({
      name: String(body.name || body.fullName || 'Guest').slice(0, 40),
      role: String(body.role || 'guest').slice(0, 20),
      userId: body.userId || null,
      ip
    });
    if (!entry) {
      return json(res, 503, { error: 'Host is full (10 clients). Ask someone to leave.' });
    }
    // broadcast via global io if already created
    try { if (typeof io !== 'undefined') broadcastClients(io); } catch (_) {}
    return json(res, 200, {
      ok: true,
      slot: entry.slot,
      label: entry.label,
      clientToken: entry.token,
      joinCode: hostJoinCode,
      clients: listClients(),
      message: 'You are ' + entry.label
    });
  }

  if (pathname === '/api/clients/leave' && req.method === 'POST') {
    const body = await readBody(req);
    const t = body.clientToken || body.token || '';
    const released = releaseClientSlot(t) || (body.slot != null ? releaseClientSlot(Number(body.slot)) : null);
    try { if (typeof io !== 'undefined') broadcastClients(io); } catch (_) {}
    return json(res, 200, { ok: true, released: !!released, clients: listClients() });
  }

  if (pathname === '/api/clients/heartbeat' && req.method === 'POST') {
    const body = await readBody(req);
    const t = body.clientToken || body.token || '';
    const c = touchClient(t);
    if (!c) return json(res, 404, { error: 'Client session expired. Rejoin the host.' });
    if (body.name) c.name = String(body.name).slice(0, 40);
    if (body.role) c.role = String(body.role).slice(0, 20);
    if (body.userId) c.userId = body.userId;
    return json(res, 200, { ok: true, slot: c.slot, label: c.label, clients: listClients() });
  }

  if (pathname === '/api/clients/kick' && req.method === 'POST') {
    const user = authUser(req);
    // Allow kick from host machine without auth too (local admin convenience)
    const body = await readBody(req);
    const slot = Number(body.slot);
    if (!slot || slot < 1 || slot > MAX_CLIENTS) return json(res, 400, { error: 'Invalid slot' });
    const kicked = releaseClientSlot(slot);
    try {
      if (typeof io !== 'undefined' && kicked && kicked.socketId) {
        const s = io.sockets.sockets.get(kicked.socketId);
        if (s) s.emit('client:kicked', { slot, message: 'Host disconnected you' });
      }
      if (typeof io !== 'undefined') broadcastClients(io);
    } catch (_) {}
    return json(res, 200, { ok: true, kicked: !!kicked, clients: listClients() });
  }

  if (pathname === '/api/clients/new-code' && req.method === 'POST') {
    hostJoinCode = String(Math.floor(1000 + Math.random() * 9000));
    try { if (typeof io !== 'undefined') broadcastClients(io); } catch (_) {}
    return json(res, 200, { ok: true, joinCode: hostJoinCode });
  }

  if (pathname === '/api/network/hosts' && req.method === 'GET') {
    const list = Array.from(networkHosts.values());
    return json(res, 200, { ok: true, hosts: list });
  }

  // Register
  if (pathname === '/api/auth/register' && req.method === 'POST') {
    const body = await readBody(req);
    const username = String(body.username || body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const fullName = String(body.fullName || body.name || username);
    const role = body.role === 'parent' || body.role === 'admin' ? body.role : 'kid';
    if (!username || password.length < 4) return json(res, 400, { error: 'Username and password required' });
    if ((DB.users || []).some((u) => String(u.username).toLowerCase() === username)) {
      return json(res, 400, { error: 'Username already exists on this device network' });
    }
    const user = {
      id: id(),
      username,
      fullName,
      role: body.role === 'parent' || body.role === 'admin' ? body.role : (role || 'kid'),
      passwordHash: hash(password),
      uniqueCode: String(body.uniqueCode || Math.floor(100000 + Math.random() * 900000)),
      linkedParents: [],
      linkedKids: [],
      parentId: null,
      dob: body.dob || null,
      age: body.age || null,
      sex: body.sex || null,
      school: body.school || null,
      class: body.class || null,
      country: body.country || null,
      state: body.state || null,
      active: true,
      totalEarned: 0,
      potential: 0,
      expended: 0,
      balance: 0,
      createdAt: new Date().toISOString()
    };
    DB.users.push(user);
    saveDB(DB);
    const t = token();
    tokens.set(t, user.id);
    const safe = Object.assign({}, user);
    delete safe.passwordHash;
    return json(res, 200, { ok: true, token: t, user: safe });
  }

  // Login (kid / parent / admin on same device)
  if (pathname === '/api/auth/login' && req.method === 'POST') {
    const body = await readBody(req);
    const username = String(body.username || body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    const roleWanted = String(body.role || '').trim().toLowerCase();
    let user = (DB.users || []).find((u) => String(u.username).toLowerCase() === username);
    if (!user || user.passwordHash !== hash(password)) {
      return json(res, 401, { error: 'Invalid username or password' });
    }
    if (user.active === false) {
      return json(res, 403, { error: 'Account is paused. Ask a parent or admin.' });
    }
    // If UI sent a role, prefer matching user with that role when duplicates exist
    if (roleWanted && String(user.role).toLowerCase() !== roleWanted) {
      const alt = (DB.users || []).find(
        (u) => String(u.username).toLowerCase() === username && String(u.role).toLowerCase() === roleWanted && u.passwordHash === hash(password)
      );
      if (alt) user = alt;
      // else allow login anyway with actual role (same device standalone)
    }
    const t = token();
    tokens.set(t, user.id);
    const safe = Object.assign({}, user);
    delete safe.passwordHash;
    if (String(user.role) === 'parent') {
      safe.isAdmin = true;
      safe.canAccessAdmin = true;
    }
    if (String(user.role) === 'kid') {
      safe.premium = true;
      safe.paused = false;
      safe.trialActive = true;
    }
    return json(res, 200, {
      ok: true,
      token: t,
      user: safe,
      mustChangePassword: false,
      premiumCongrats: null,
      access: { allowed: true, premium: true, trialActive: true, standalone: true }
    });
  }

  // Me
  if (pathname === '/api/auth/me' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const safe = Object.assign({}, user);
    delete safe.passwordHash;
    return json(res, 200, { ok: true, user: safe });
  }

  // Session check (kid device watch) – always OK in standalone
  if (pathname === '/api/auth/session-check' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    return json(res, 200, { ok: true, pending: null, standalone: true });
  }

  if (pathname === '/api/auth/logout' && req.method === 'POST') {
    const h = req.headers.authorization || '';
    const t = h.startsWith('Bearer ') ? h.slice(7) : '';
    if (t) tokens.delete(t);
    return json(res, 200, { ok: true });
  }

  
  if (pathname === '/api/auth/pending-login-status' && req.method === 'GET') {
    return json(res, 200, { status: 'none', standalone: true });
  }

  // No subscription timeout in standalone
  if (pathname === '/api/trial/start' && req.method === 'POST') {
    return json(res, 200, { ok: true, trialActive: true, premium: true, allowed: true, standalone: true, daysLeft: 36500 });
  }
  if (pathname === '/api/access/status' && req.method === 'GET') {
    return json(res, 200, {
      ok: true,
      allowed: true,
      premium: true,
      trialActive: true,
      standalone: true,
      daysLeft: 36500,
      priceLabel: 'Standalone – unlimited'
    });
  }



  // Family sync pull
  if (pathname === '/api/family' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    // Return local family snapshot
    return json(res, 200, {
      ok: true,
      users: (DB.users || []).map((u) => {
        const s = Object.assign({}, u);
        delete s.passwordHash;
        return s;
      }),
      activities: DB.activities || [],
      competitionQuestions: DB.competitionQuestions || [],
      competitionSettings: DB.competitionSettings || {},
      investments: DB.investments || [],
      books: DB.books || [],
      appSettings: DB.appSettings || {}
    });
  }

  // Family sync push
  if (pathname === '/api/family' && (req.method === 'POST' || req.method === 'PUT')) {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    if (Array.isArray(body.activities)) DB.activities = body.activities;
    if (Array.isArray(body.investments)) DB.investments = body.investments;
    if (Array.isArray(body.books)) DB.books = body.books;
    if (body.competitionSettings) DB.competitionSettings = body.competitionSettings;
    if (Array.isArray(body.users)) {
      // merge non-password fields carefully
      body.users.forEach((incoming) => {
        if (!incoming || !incoming.id) return;
        const idx = DB.users.findIndex((u) => u.id === incoming.id);
        if (idx >= 0) {
          const keepHash = DB.users[idx].passwordHash;
          DB.users[idx] = Object.assign({}, DB.users[idx], incoming, { passwordHash: keepHash });
        }
      });
    }
    saveDB(DB);
    return json(res, 200, { ok: true });
  }

  // Link parent to kid by unique code (both endpoint paths used by the UI)
  async function handleLinkKid(req, res) {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    if (user.role !== 'parent' && user.role !== 'admin') {
      return json(res, 403, { error: 'Only a parent (or admin) can link a child' });
    }
    const body = await readBody(req);
    const code = body.code || body.uniqueCode || body.kidCode || '';
    const kid = findKidByCode(code);
    if (!kid) {
      return json(res, 404, {
        error: 'No kid found with that code on this device. Check the code (e.g. 123456 or KID-123456).'
      });
    }
    linkParentToKid(user, kid);
    const safeKid = Object.assign({}, kid);
    delete safeKid.passwordHash;
    const coParents = (kid.linkedParents || []).length;
    return json(res, 200, {
      ok: true,
      message: coParents > 1
        ? ('Linked successfully. This child is now shared with ' + coParents + ' parents/guardians on this host.')
        : 'Linked successfully',
      alreadyHadOtherParent: coParents > 1,
      kid: {
        id: kid.id,
        fullName: kid.fullName,
        username: kid.username,
        uniqueCode: kid.uniqueCode,
        linkedParents: kid.linkedParents || []
      }
    });
  }

  if (pathname === '/api/family/link' && req.method === 'POST') {
    return handleLinkKid(req, res);
  }
  if (pathname === '/api/parent/link-kid' && req.method === 'POST') {
    return handleLinkKid(req, res);
  }


  // Family sync used by app.js (GET pull, POST push)
  if (pathname === '/api/sync' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const users = (DB.users || []).map((u) => {
      const s = Object.assign({}, u);
      delete s.passwordHash;
      return s;
    });
    return json(res, 200, {
      users,
      activities: DB.activities || [],
      writings: DB.writings || [],
      puzzleScores: DB.puzzleScores || [],
      competitionQuestions: DB.competitionQuestions || [],
      competitionSettings: DB.competitionSettings || {},
      appSettings: DB.appSettings || {},
      resources: DB.resources || [],
      spellingWords: DB.spellingWords || [],
      activityInvites: DB.activityInvites || [],
      activitySessions: DB.activitySessions || []
    });
  }

  if (pathname === '/api/sync' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { offline: true, error: 'Not logged in' });
    const body = await readBody(req);

    function mergeById(existing, incoming) {
      const map = new Map();
      (existing || []).forEach((x) => { if (x && x.id != null) map.set(String(x.id), x); });
      (incoming || []).forEach((x) => {
        if (!x || x.id == null) return;
        const k = String(x.id);
        map.set(k, Object.assign({}, map.get(k) || {}, x));
      });
      return Array.from(map.values());
    }

    if (Array.isArray(body.activities)) DB.activities = mergeById(DB.activities, body.activities);
    if (Array.isArray(body.writings)) DB.writings = mergeById(DB.writings, body.writings);
    if (Array.isArray(body.puzzleScores)) DB.puzzleScores = mergeById(DB.puzzleScores, body.puzzleScores);
    if (Array.isArray(body.activityInvites)) DB.activityInvites = mergeById(DB.activityInvites, body.activityInvites);
    if (Array.isArray(body.activitySessions)) DB.activitySessions = mergeById(DB.activitySessions, body.activitySessions);
    if (body.competitionSettings) DB.competitionSettings = body.competitionSettings;
    if (Array.isArray(body.spellingWords)) DB.spellingWords = body.spellingWords;
    if (Array.isArray(body.books)) DB.books = body.books;
    if (Array.isArray(body.resources)) DB.resources = body.resources;
    if (Array.isArray(body.users)) {
      body.users.forEach((incoming) => {
        if (!incoming || !incoming.id) return;
        const idx = DB.users.findIndex((u) => u.id === incoming.id);
        if (idx >= 0) {
          const keepHash = DB.users[idx].passwordHash;
          const prev = DB.users[idx];
          DB.users[idx] = Object.assign({}, prev, incoming, {
            passwordHash: keepHash,
            friends: incoming.friends != null ? incoming.friends : prev.friends,
            friendInvites: incoming.friendInvites != null ? incoming.friendInvites : prev.friendInvites,
            linkedKids: incoming.linkedKids != null ? incoming.linkedKids : prev.linkedKids,
            linkedParents: incoming.linkedParents != null ? incoming.linkedParents : prev.linkedParents
          });
        } else if (incoming.role === 'kid' || incoming.role === 'parent') {
          // Allow new family members discovered via client (no passwordHash → inert until registered)
          DB.users.push(Object.assign({}, incoming));
        }
      });
    }
    if (body.currentUser && user) {
      const idx = DB.users.findIndex((u) => u.id === user.id);
      if (idx >= 0) {
        const keepHash = DB.users[idx].passwordHash;
        const rich = body.currentUser;
        DB.users[idx] = Object.assign({}, DB.users[idx], {
          blockedBooks: rich.blockedBooks != null ? rich.blockedBooks : DB.users[idx].blockedBooks,
          totalEarned: rich.totalEarned != null ? rich.totalEarned : DB.users[idx].totalEarned,
          balance: rich.balance != null ? rich.balance : DB.users[idx].balance,
          potential: rich.potential != null ? rich.potential : DB.users[idx].potential,
          expended: rich.expended != null ? rich.expended : DB.users[idx].expended,
          spellingScore: rich.spellingScore != null ? rich.spellingScore : DB.users[idx].spellingScore,
          lastActivity: rich.lastActivity != null ? rich.lastActivity : DB.users[idx].lastActivity,
          friends: rich.friends != null ? rich.friends : DB.users[idx].friends
        }, { passwordHash: keepHash });
      }
    }
    saveDB(DB);
    try {
      if (typeof io !== 'undefined') {
        io.emit('family:sync', { at: Date.now(), by: user.id });
      }
    } catch (_) {}
    return json(res, 200, { ok: true, standalone: true });
  }


  // Competition questions
  if (pathname === '/api/competition/questions' && req.method === 'GET') {
    return json(res, 200, { ok: true, questions: DB.competitionQuestions || [] });
  }

  if (pathname === '/api/admin/kids-for-premium' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    // Parent or admin can list kids
    if (user.role !== 'admin' && user.role !== 'parent') {
      return json(res, 403, { error: 'Parents and admins only' });
    }
    const kids = (DB.users || []).filter((u) => u.role === 'kid').map((u) => {
      const s = Object.assign({}, u);
      delete s.passwordHash;
      s.premium = true;
      s.paused = false;
      return s;
    });
    return json(res, 200, { ok: true, kids });
  }

  // ----- Device storage (admin library, spelling, pictures) -----
  if (pathname === '/api/admin/book-media' && req.method === 'POST') {
    const user = authUser(req);
    if (!user || (user.role !== 'admin' && user.role !== 'parent')) return json(res, 401, { error: 'Admin login required' });
    const raw = await deviceStore.readRaw(req);
    const parsed = deviceStore.parseMultipart(raw, req.headers['content-type'] || '');
    if (!parsed.files.length) return json(res, 400, { error: 'No files received' });
    const files = parsed.files.map((f) => deviceStore.saveFile(f));
    return json(res, 200, { ok: true, files });
  }

  if (pathname === '/api/library' && req.method === 'GET') {
    return json(res, 200, { ok: true, books: DB.books || [], resources: DB.resources || [] });
  }

  if (pathname === '/api/admin/books' && req.method === 'POST') {
    const user = authUser(req);
    if (!user || (user.role !== 'admin' && user.role !== 'parent')) return json(res, 401, { error: 'Admin login required' });
    const body = await readBody(req);
    DB.books = DB.books || [];
    const book = Object.assign({}, body, { id: body.id || ('book_' + Date.now()) });
    const i = DB.books.findIndex((b) => String(b.id) === String(book.id));
    if (i >= 0) DB.books[i] = book;
    else DB.books.unshift(book);
    saveDB(DB);
    return json(res, 200, { ok: true, book, message: 'Saved on this device' });
  }

  if (pathname.startsWith('/api/admin/books/') && req.method === 'DELETE') {
    const user = authUser(req);
    if (!user || (user.role !== 'admin' && user.role !== 'parent')) return json(res, 401, { error: 'Admin login required' });
    const id = decodeURIComponent(pathname.split('/').pop());
    DB.books = (DB.books || []).filter((b) => String(b.id) !== id);
    saveDB(DB);
    return json(res, 200, { ok: true });
  }

  if (pathname === '/api/admin/spelling/upload' && req.method === 'POST') {
    const user = authUser(req);
    if (!user || (user.role !== 'admin' && user.role !== 'parent')) return json(res, 401, { error: 'Admin login required' });
    const body = await readBody(req);
    const text = String(body.text || '');
    const mode = body.mode || 'replace';
    const rows = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const words = [];
    for (const line of rows) {
      const parts = line.split('|').map((s) => s.trim());
      if (parts.length < 2) continue;
      words.push({ grade: parts[0] || 'KS1', word: parts[1], meaning: parts[2] || '', id: 'sp_' + Date.now() + '_' + words.length });
    }
    if (mode === 'replace') DB.spellingWords = words;
    else DB.spellingWords = (DB.spellingWords || []).concat(words);
    saveDB(DB);
    return json(res, 200, { ok: true, count: DB.spellingWords.length, message: 'Saved ' + words.length + ' words on this device' });
  }

  if (pathname === '/api/spelling/words' && req.method === 'GET') {
    const u = new URL(req.url, 'http://127.0.0.1');
    const grade = u.searchParams.get('grade') || '';
    let words = DB.spellingWords || [];
    if (grade) words = words.filter((w) => String(w.grade).toLowerCase() === grade.toLowerCase());
    return json(res, 200, { ok: true, words });
  }

  if (pathname === '/api/admin/resources' && req.method === 'POST') {
    const user = authUser(req);
    if (!user || (user.role !== 'admin' && user.role !== 'parent')) return json(res, 401, { error: 'Admin login required' });
    const raw = await deviceStore.readRaw(req);
    const parsed = deviceStore.parseMultipart(raw, req.headers['content-type'] || '');
    let url = parsed.fields.url || '';
    if (parsed.files.length) url = deviceStore.saveFile(parsed.files[0]).url;
    const item = {
      id: 'res_' + Date.now(),
      title: parsed.fields.title || 'Untitled',
      type: parsed.fields.type || 'file',
      description: parsed.fields.description || '',
      keyStage: parsed.fields.keyStage || '',
      grade: parsed.fields.grade || '',
      url,
      createdAt: new Date().toISOString()
    };
    DB.resources = DB.resources || [];
    DB.resources.unshift(item);
    saveDB(DB);
    return json(res, 200, { ok: true, resource: item, message: 'Saved on this device' });
  }

  if (pathname === '/api/resources' && req.method === 'GET') {
    return json(res, 200, { ok: true, resources: DB.resources || [] });
  }

  if (pathname.startsWith('/api/admin/resources/') && req.method === 'DELETE') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Login required' });
    const id = decodeURIComponent(pathname.split('/').pop());
    DB.resources = (DB.resources || []).filter((r) => String(r.id) !== id);
    saveDB(DB);
    return json(res, 200, { ok: true });
  }


  // ----- Friends (same host = same Wi‑Fi, like quiz arena) -----
  function ensureUserFriends(u) {
    if (!u) return u;
    if (!Array.isArray(u.friends)) u.friends = [];
    if (!Array.isArray(u.friendInvites)) u.friendInvites = [];
    if (!Array.isArray(u.partyPosts)) u.partyPosts = [];
    return u;
  }

  function friendPublic(u) {
    if (!u) return null;
    return {
      id: u.id,
      name: u.fullName || u.username,
      username: u.username,
      code: u.uniqueCode || u.unique_code || '',
      role: u.role
    };
  }

  function persistUser(u) {
    const i = DB.users.findIndex((x) => x.id === u.id);
    if (i >= 0) DB.users[i] = u;
    saveDB(DB);
  }

  if (pathname === '/api/friends' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    ensureUserFriends(user);
    const friends = (user.friends || []).map((f) => {
      const full = (DB.users || []).find((x) => x.id === f.id) || f;
      return friendPublic(full) || f;
    });
    // Pending invites stored globally on each user
    const incoming = [];
    const outgoing = [];
    (DB.users || []).forEach((u) => {
      ensureUserFriends(u);
      (u.friendInvites || []).forEach((inv) => {
        if (inv.toId === user.id && inv.status === 'pending') {
          incoming.push({
            id: inv.id,
            fromId: inv.fromId,
            fromName: inv.fromName,
            fromCode: inv.fromCode,
            status: inv.status,
            createdAt: inv.createdAt
          });
        }
        if (inv.fromId === user.id && inv.status === 'pending') {
          outgoing.push({
            id: inv.id,
            toId: inv.toId,
            toName: inv.toName,
            status: inv.status,
            createdAt: inv.createdAt
          });
        }
      });
    });
    return json(res, 200, { ok: true, friends, incoming, outgoing });
  }

  if (pathname === '/api/friends/invite' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    if (user.role !== 'kid') return json(res, 403, { error: 'Only kids can add friends' });
    ensureUserFriends(user);
    const body = await readBody(req);
    const code = String(body.code || body.friendCode || body.uniqueCode || '').trim().toUpperCase().replace(/^KID[-_\s]*/, '');
    if (!code) return json(res, 400, { error: 'Enter a friend code' });
    const target = (DB.users || []).find((u) => {
      if (!u || u.role !== 'kid' || u.id === user.id) return false;
      const c = String(u.uniqueCode || u.unique_code || '').toUpperCase().replace(/^KID[-_\s]*/, '');
      return c && c === code;
    });
    if (!target) {
      return json(res, 404, { error: 'No kid found with that code on this host. Friend must be registered on the same Wi‑Fi host.' });
    }
    ensureUserFriends(target);
    // Already friends?
    if ((user.friends || []).some((f) => f.id === target.id)) {
      return json(res, 200, { ok: true, message: 'Already friends', friends: user.friends });
    }
    // Pending invite already?
    const already = (target.friendInvites || []).some(
      (inv) => inv.fromId === user.id && inv.status === 'pending'
    );
    if (already) {
      return json(res, 200, { ok: true, message: 'Invite already sent', friends: user.friends });
    }
    const inv = {
      id: 'finv_' + crypto.randomBytes(6).toString('hex'),
      fromId: user.id,
      fromName: user.fullName || user.username,
      fromCode: user.uniqueCode || user.unique_code || '',
      toId: target.id,
      toName: target.fullName || target.username,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    target.friendInvites.push(inv);
    persistUser(target);
    try {
      if (typeof io !== 'undefined') {
        io.emit('friends:update', { type: 'invite', toId: target.id, fromId: user.id });
      }
    } catch (_) {}
    return json(res, 200, {
      ok: true,
      message: 'Friend invite sent to ' + (target.fullName || target.username),
      friends: user.friends
    });
  }

  if (pathname === '/api/friends/respond' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    ensureUserFriends(user);
    const body = await readBody(req);
    const inviteId = body.inviteId || body.id;
    const accept = body.accept !== false && body.accept !== 'false' && body.action !== 'reject';
    // Find invite on any user (stored on recipient)
    let owner = null;
    let inv = null;
    for (const u of DB.users || []) {
      ensureUserFriends(u);
      const found = (u.friendInvites || []).find((x) => x.id === inviteId);
      if (found) {
        owner = u;
        inv = found;
        break;
      }
    }
    if (!inv || inv.toId !== user.id) {
      return json(res, 404, { error: 'Invite not found' });
    }
    inv.status = accept ? 'accepted' : 'rejected';
    inv.respondedAt = new Date().toISOString();
    if (accept) {
      const from = (DB.users || []).find((x) => x.id === inv.fromId);
      if (from) {
        ensureUserFriends(from);
        const a = friendPublic(user);
        const b = friendPublic(from);
        if (!(user.friends || []).some((f) => f.id === from.id)) user.friends.push(b);
        if (!(from.friends || []).some((f) => f.id === user.id)) from.friends.push(a);
        persistUser(from);
      }
    }
    persistUser(user);
    if (owner && owner.id !== user.id) persistUser(owner);
    else persistUser(user);
    try {
      if (typeof io !== 'undefined') io.emit('friends:update', { type: 'respond', inviteId, accept });
    } catch (_) {}
    return json(res, 200, {
      ok: true,
      message: accept ? 'You are now friends!' : 'Invite declined',
      friends: user.friends
    });
  }

  if (pathname === '/api/friends/remove' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    ensureUserFriends(user);
    const body = await readBody(req);
    const friendId = body.friendId || body.id;
    user.friends = (user.friends || []).filter((f) => f.id !== friendId);
    const other = (DB.users || []).find((x) => x.id === friendId);
    if (other) {
      ensureUserFriends(other);
      other.friends = (other.friends || []).filter((f) => f.id !== user.id);
      persistUser(other);
    }
    persistUser(user);
    return json(res, 200, { ok: true, friends: user.friends });
  }

  
  
  if (pathname === '/api/family/push-progress' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    DB.kidProgressMirror = DB.kidProgressMirror || {};
    const uid = String(body.userId || user.id);
    DB.kidProgressMirror[uid] = Object.assign({}, body.data || body, {
      updatedAt: new Date().toISOString(),
      name: body.name || user.fullName || user.username
    });
    saveDB(DB);
    try {
      if (typeof io !== 'undefined') {
        io.emit('family:sync', {
          kind: 'kid-progress',
          userId: uid,
          name: body.name || user.fullName || user.username,
          data: DB.kidProgressMirror[uid],
          at: Date.now()
        });
      }
    } catch (_) {}
    return json(res, 200, { ok: true });
  }

  if (pathname === '/api/family/essays' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const essays = DB.essays || [];
    // parents see kids' essays
    let list = essays;
    if (user.role === 'parent') {
      const kidIds = (DB.users || [])
        .filter((u) => u.role === 'kid' && (
          String(u.parentId) === String(user.id) ||
          (u.parentIds || []).map(String).includes(String(user.id))
        ))
        .map((u) => String(u.id));
      list = essays.filter((e) => kidIds.includes(String(e.userId)));
    }
    return json(res, 200, { ok: true, essays: list.slice(0, 50) });
  }

  // Merge family tree when a second parent shares kids with an existing parent
  if (pathname === '/api/family-tree/merge' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    if (user.role !== 'parent' && user.role !== 'admin') {
      return json(res, 403, { error: 'Parents only' });
    }
    const body = await readBody(req);
    const otherParentId = body.otherParentId || body.parentId;
    const kidIds = Array.isArray(body.kidIds) ? body.kidIds.map(String) : [];
    const other = (DB.users || []).find((u) => String(u.id) === String(otherParentId) && u.role === 'parent');
    if (!other) return json(res, 404, { error: 'Other parent not found' });
    DB.familyTrees = DB.familyTrees || [];
    let tree = DB.familyTrees.find((tr) =>
      (tr.parentIds || []).map(String).includes(String(user.id)) ||
      (tr.parentIds || []).map(String).includes(String(other.id))
    );
    if (!tree) {
      tree = {
        id: 'ft_' + crypto.randomBytes(4).toString('hex'),
        parentIds: [String(user.id), String(other.id)],
        kidIds: [],
        branches: [],
        createdAt: new Date().toISOString()
      };
      DB.familyTrees.push(tree);
    }
    tree.parentIds = Array.from(new Set((tree.parentIds || []).map(String).concat([String(user.id), String(other.id)])));
    const sharedKids = kidIds.length
      ? kidIds
      : (DB.users || [])
          .filter((u) => u.role === 'kid' && (
            String(u.parentId) === String(user.id) ||
            String(u.parentId) === String(other.id) ||
            (u.parentIds || []).map(String).includes(String(user.id)) ||
            (u.parentIds || []).map(String).includes(String(other.id))
          ))
          .map((u) => String(u.id));
    tree.kidIds = Array.from(new Set((tree.kidIds || []).map(String).concat(sharedKids)));
    // Branch: second parent ↔ shared kids ↔ first parent
    tree.branches = tree.branches || [];
    tree.branches.push({
      id: 'br_' + crypto.randomBytes(3).toString('hex'),
      fromParentId: String(user.id),
      toParentId: String(other.id),
      viaKidIds: sharedKids,
      at: new Date().toISOString()
    });
    // Tag kids with both parents
    sharedKids.forEach(function (kidId) {
      const kid = (DB.users || []).find((u) => String(u.id) === String(kidId));
      if (!kid) return;
      kid.parentIds = Array.from(new Set((kid.parentIds || []).map(String).concat([String(user.id), String(other.id)])));
      if (!kid.parentId) kid.parentId = user.id;
      persistUser(kid);
    });
    saveDB(DB);
    try { if (typeof io !== 'undefined') io.emit('family:sync', { tree, at: Date.now() }); } catch (_) {}
    return json(res, 200, { ok: true, tree });
  }

  if (pathname === '/api/family-tree' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const trees = (DB.familyTrees || []).filter((tr) =>
      (tr.parentIds || []).map(String).includes(String(user.id)) ||
      (user.role === 'kid' && (tr.kidIds || []).map(String).includes(String(user.id)))
    );
    return json(res, 200, { ok: true, trees });
  }

  // Activity invites (games / spelling / etc.) — same host, like quiz arena
  if (!DB.activityInvites) DB.activityInvites = [];

  if (pathname === '/api/activity-invite' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    if (user.role !== 'kid') return json(res, 403, { error: 'Kids only' });
    const body = await readBody(req);
    const toFriendId = body.toFriendId || body.friendId;
    const toCode = body.toKidCode || body.kidCode || body.uniqueCode || body.code || '';
    const activityType = body.activityType || body.activity || 'game';
    let friend = toFriendId ? (DB.users || []).find((u) => String(u.id) === String(toFriendId)) : null;
    if (!friend && toCode) {
      friend = findKidByCode(toCode);
    }
    if (!friend) return json(res, 404, { error: 'Friend not found on this host. Use their kid unique code (e.g. KID-123456) or choose a friend.' });
    DB.activityInvites = DB.activityInvites || [];
    // Expire stale pending invites (>60s)
    const nowMs = Date.now();
    DB.activityInvites.forEach(function (i) {
      if (i && i.status === 'pending' && i.expiresAt && new Date(i.expiresAt).getTime() < nowMs) {
        i.status = 'expired';
      }
    });
    // No consecutive invites until previous is accepted/rejected/expired
    const openOut = DB.activityInvites.find(function (i) {
      return i && i.status === 'pending' && String(i.fromId) === String(user.id);
    });
    if (openOut) {
      return json(res, 429, {
        error: 'You already have a pending invite. Wait for Accept/Reject or until it expires (60s).',
        invite: openOut
      });
    }
    const inv = {
      id: 'ainv_' + crypto.randomBytes(6).toString('hex'),
      fromId: user.id,
      fromName: user.fullName || user.username,
      toId: friend.id,
      toName: friend.fullName || friend.username,
      activityType,
      status: 'pending',
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 60000).toISOString()
    };
    DB.activityInvites.push(inv);
    saveDB(DB);
    try {
      if (typeof io !== 'undefined') {
        io.emit('activity:invite', inv);
      }
    } catch (_) {}
    return json(res, 200, {
      ok: true,
      message: 'Invite sent to ' + inv.toName + '. They can Accept on their device.',
      invite: inv
    });
  }

  
  if (pathname === '/api/activity-invites/cleanup' && req.method === 'POST') {
    const nowMs = Date.now();
    DB.activityInvites = (DB.activityInvites || []).map(function (i) {
      if (i && i.status === 'pending' && i.expiresAt && new Date(i.expiresAt).getTime() < nowMs) {
        i.status = 'expired';
      }
      return i;
    });
    // Drop very old non-pending
    DB.activityInvites = DB.activityInvites.filter(function (i) {
      if (!i) return false;
      if (i.status === 'pending') return true;
      const t0 = i.respondedAt || i.createdAt;
      return t0 && (nowMs - new Date(t0).getTime()) < 3600000;
    });
    saveDB(DB);
    return json(res, 200, { ok: true, remaining: DB.activityInvites.length });
  }

  if (pathname === '/api/activity-invites' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const list = (DB.activityInvites || []).filter(
      (i) => i.toId === user.id && i.status === 'pending'
    );
    return json(res, 200, { ok: true, incoming: list });
  }

  if (pathname === '/api/activity-invite/respond' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    const inviteId = body.inviteId || body.id;
    const accept = body.accept !== false && body.accept !== 'false';
    const inv = (DB.activityInvites || []).find((i) => i.id === inviteId);
    if (!inv || inv.toId !== user.id) return json(res, 404, { error: 'Invite not found' });
    inv.status = accept ? 'accepted' : 'rejected';
    inv.respondedAt = new Date().toISOString();
    saveDB(DB);
    let session = null;
    if (accept) {
      const hostId = inv.fromId;
      const guestId = user.id;
      const hostName = inv.fromName;
      const guestName = user.fullName || user.username;
      const DEFAULT_WORDS = [
        { word: 'apple', meaning: 'A round fruit' }, { word: 'brave', meaning: 'Not afraid' },
        { word: 'cloud', meaning: 'White in the sky' }, { word: 'dance', meaning: 'Move to music' },
        { word: 'eagle', meaning: 'A large bird' }, { word: 'fresh', meaning: 'New and clean' },
        { word: 'grape', meaning: 'A small fruit' }, { word: 'happy', meaning: 'Feeling joy' },
        { word: 'island', meaning: 'Land with water around' }, { word: 'jungle', meaning: 'Thick forest' },
        { word: 'kitten', meaning: 'Baby cat' }, { word: 'lemon', meaning: 'Sour yellow fruit' }
      ];
      let bank = Array.isArray(DB.spellingWords) ? DB.spellingWords.map(function (w) {
        return { word: String(w.word || '').trim(), meaning: String(w.meaning || '').trim() };
      }).filter(function (w) { return w.word; }) : [];
      if (bank.length < 5) bank = DEFAULT_WORDS.slice();
      for (let i = bank.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = bank[i]; bank[i] = bank[j]; bank[j] = t;
      }
      const startsAtMs = Date.now() + 10000;
      session = {
        id: 'sess_' + crypto.randomBytes(4).toString('hex'),
        activityType: inv.activityType || 'spelling',
        status: 'countdown',
        hostId, guestId, hostName, guestName,
        playerIds: [hostId, guestId],
        players: [
          { id: hostId, name: hostName },
          { id: guestId, name: guestName }
        ],
        scores: { [String(hostId)]: 0, [String(guestId)]: 0 },
        turnPlayerId: hostId,
        rounds: 0,
        maxRounds: 10,
        words: inv.activityType === 'spelling' || !inv.activityType ? bank.slice(0, 10) : [],
        currentWord: null,
        currentMeaning: null,
        lastMove: null,
        boardState: null,
        startedAt: new Date().toISOString(),
        startsAt: startsAtMs
      };
      // After 10s, mark active (clients also switch on timer)
      setTimeout(function () {
        try {
          const live = (DB.activitySessions || []).find((x) => x && x.id === session.id);
          if (live && live.status === 'countdown') {
            live.status = 'active';
            saveDB(DB);
            if (typeof io !== 'undefined') io.emit('activity:session', { session: live, event: 'active' });
          }
        } catch (_) {}
      }, 10000);
      DB.activitySessions = DB.activitySessions || [];
      DB.activitySessions.push(session);
      saveDB(DB);
    }
    try {
      if (typeof io !== 'undefined') {
        io.emit('activity:respond', { invite: inv, accept, session });
      }
    } catch (_) {}
    return json(res, 200, {
      ok: true,
      message: accept ? 'Joined! Starting together…' : 'Invite declined',
      session
    });
  }

  // Parent kids snapshot (full data on host)
  if (pathname === '/api/parent/kids' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    if (user.role !== 'parent' && user.role !== 'admin') {
      return json(res, 403, { error: 'Parents only' });
    }
    const linked = user.linkedKids || [];
    const kids = (DB.users || [])
      .filter((u) => u.role === 'kid' && (linked.includes(u.id) || linked.map(String).includes(String(u.id)) || user.role === 'admin'))
      .map((u) => {
        const s = Object.assign({}, u);
        delete s.passwordHash;
        return s;
      });
    return json(res, 200, { ok: true, kids });
  }



  // ========== Live activity sessions (turn-based spelling / games) ==========
  if (!DB.activitySessions) DB.activitySessions = [];

  const DEFAULT_SPELL_WORDS = [
    { word: 'apple', meaning: 'A round fruit' },
    { word: 'brave', meaning: 'Not afraid' },
    { word: 'cloud', meaning: 'White in the sky' },
    { word: 'dance', meaning: 'Move to music' },
    { word: 'eagle', meaning: 'A large bird' },
    { word: 'fresh', meaning: 'New and clean' },
    { word: 'grape', meaning: 'A small fruit' },
    { word: 'happy', meaning: 'Feeling joy' },
    { word: 'island', meaning: 'Land with water around' },
    { word: 'jungle', meaning: 'Thick forest' },
    { word: 'kitten', meaning: 'Baby cat' },
    { word: 'lemon', meaning: 'Sour yellow fruit' },
    { word: 'music', meaning: 'Songs and sound' },
    { word: 'night', meaning: 'When it is dark' },
    { word: 'ocean', meaning: 'Very big sea' },
    { word: 'pencil', meaning: 'Tool for writing' },
    { word: 'quiet', meaning: 'Little or no sound' },
    { word: 'river', meaning: 'Water that flows' },
    { word: 'sunny', meaning: 'Bright with sun' },
    { word: 'tiger', meaning: 'Striped big cat' }
  ];

  function getSpellBank() {
    const bank = Array.isArray(DB.spellingWords) ? DB.spellingWords : [];
    const cleaned = bank.map((w) => ({
      word: String(w.word || w.text || '').trim(),
      meaning: String(w.meaning || w.definition || '').trim()
    })).filter((w) => w.word);
    return cleaned.length >= 5 ? cleaned : DEFAULT_SPELL_WORDS;
  }

  function findSessionForUser(userId) {
    const list = DB.activitySessions || [];
    return list.find((s) =>
      s && s.status !== 'ended' &&
      (String(s.hostId) === String(userId) || String(s.guestId) === String(userId) ||
        (s.playerIds || []).map(String).includes(String(userId)))
    ) || null;
  }

  function saveSessions() {
    saveDB(DB);
  }

  function broadcastSession(sess, extra) {
    try {
      if (typeof io !== 'undefined') {
        io.emit('activity:session', Object.assign({ session: sess }, extra || {}));
      }
    } catch (_) {}
  }

  function makeSpellingSession(host, guest, activityType) {
    const bank = getSpellBank().slice();
    for (let i = bank.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = bank[i]; bank[i] = bank[j]; bank[j] = t;
    }
    const words = bank.slice(0, 10);
    const hostId = host.id;
    const guestId = guest.id;
    const sess = {
      id: 'sess_' + crypto.randomBytes(5).toString('hex'),
      activityType: activityType || 'spelling',
      status: 'active',
      hostId,
      guestId,
      hostName: host.fullName || host.username || 'Player 1',
      guestName: guest.fullName || guest.username || 'Player 2',
      playerIds: [hostId, guestId],
      players: [
        { id: hostId, name: host.fullName || host.username || 'Player 1' },
        { id: guestId, name: guest.fullName || guest.username || 'Player 2' }
      ],
      scores: { [String(hostId)]: 0, [String(guestId)]: 0 },
      turnPlayerId: hostId,
      rounds: 0,
      maxRounds: 10,
      words,
      currentWord: null,
      currentMeaning: null,
      lastMove: null,
      startedAt: new Date().toISOString()
    };
    DB.activitySessions = (DB.activitySessions || []).filter((s) =>
      !(s && (String(s.hostId) === String(hostId) || String(s.guestId) === String(hostId) ||
        String(s.hostId) === String(guestId) || String(s.guestId) === String(guestId)) && s.status === 'active')
    );
    DB.activitySessions.push(sess);
    saveSessions();
    return sess;
  }

  // Create session after Wi‑Fi competition match
  if (pathname === '/api/activity-session/create' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    const activityType = body.activityType || body.game || 'spelling';
    const opponentId = body.opponentId || body.guestId || body.player2Id;
    let opponent = (DB.users || []).find((u) => String(u.id) === String(opponentId));
    if (!opponent && body.opponentName) {
      // Guest from wifi may not be registered — synthetic player
      opponent = {
        id: body.opponentSocketId || ('guest_' + crypto.randomBytes(3).toString('hex')),
        fullName: body.opponentName,
        username: body.opponentName,
        role: 'kid'
      };
    }
    if (!opponent) return json(res, 400, { error: 'Opponent required' });
    // Only host creates (lower socket name / first caller wins) — if active exists return it
    const existing = findSessionForUser(user.id);
    if (existing && existing.status === 'active') {
      return json(res, 200, { ok: true, session: existing });
    }
    const sess = makeSpellingSession(user, opponent, activityType);
    broadcastSession(sess, { event: 'created' });
    return json(res, 200, { ok: true, session: sess });
  }

  if (pathname === '/api/activity-session' && req.method === 'GET') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const sess = findSessionForUser(user.id);
    return json(res, 200, { ok: true, session: sess });
  }

  if (pathname === '/api/activity-session/spelling-next' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    const sess = (DB.activitySessions || []).find((s) => s && String(s.id) === String(body.sessionId));
    if (!sess) return json(res, 404, { error: 'Session not found' });
    if (sess.status === 'done') return json(res, 200, { ok: true, session: sess, finished: true, yourTurn: false });
    if (String(sess.turnPlayerId) !== String(user.id)) {
      return json(res, 200, { ok: true, session: sess, yourTurn: false });
    }
    // Assign current word if missing
    if (!sess.currentWord) {
      const idx = Math.min(Number(sess.rounds) || 0, (sess.words || []).length - 1);
      const w = (sess.words || [])[idx] || DEFAULT_SPELL_WORDS[0];
      sess.currentWord = w.word;
      sess.currentMeaning = w.meaning || '';
      saveSessions();
    }
    return json(res, 200, {
      ok: true,
      session: sess,
      yourTurn: true,
      word: sess.currentWord,
      meaning: sess.currentMeaning || ''
    });
  }

  if (pathname === '/api/activity-session/spelling-turn' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    const sess = (DB.activitySessions || []).find((s) => s && String(s.id) === String(body.sessionId));
    if (!sess) return json(res, 404, { error: 'Session not found' });
    if (sess.status === 'done') {
      return json(res, 200, { ok: true, session: sess, finished: true });
    }
    if (String(sess.turnPlayerId) !== String(user.id)) {
      return json(res, 400, { error: "Not your turn — wait for your friend." });
    }
    const typed = String(body.typed || body.answer || '').trim().toLowerCase().replace(/\s+/g, '');
    const answer = String(sess.currentWord || '').trim().toLowerCase().replace(/\s+/g, '');
    if (!typed) return json(res, 400, { error: 'Type a spelling first' });
    const correct = typed === answer;
    const uid = String(user.id);
    if (!sess.scores) sess.scores = {};
    if (correct) sess.scores[uid] = (Number(sess.scores[uid]) || 0) + 1;

    const revealed = correct ? null : sess.currentWord;
    const playerName = user.fullName || user.username || 'Player';
    sess.lastMove = {
      by: uid,
      name: playerName,
      word: sess.currentWord,
      typed,
      correct,
      at: new Date().toISOString()
    };
    sess.rounds = (Number(sess.rounds) || 0) + 1;
    sess.currentWord = null;
    sess.currentMeaning = null;

    // Switch turn to the other player
    const otherId = (sess.playerIds || []).map(String).find((id) => id !== uid) ||
      (String(sess.hostId) === uid ? String(sess.guestId) : String(sess.hostId));
    sess.turnPlayerId = otherId;

    let finished = false;
    if (sess.rounds >= (sess.maxRounds || 10)) {
      sess.status = 'done';
      finished = true;
      const ids = (sess.playerIds || []).map(String);
      const a = ids[0], b = ids[1];
      const sa = Number(sess.scores[a]) || 0;
      const sb = Number(sess.scores[b]) || 0;
      sess.winnerId = sa === sb ? null : (sa > sb ? a : b);
      sess.winnerName = sess.winnerId
        ? (String(sess.hostId) === String(sess.winnerId) ? sess.hostName : sess.guestName)
        : null;
    }
    saveSessions();
    broadcastSession(sess, {
      event: finished ? 'finished' : 'turn',
      lastMove: sess.lastMove
    });
    try {
      if (typeof io !== 'undefined') {
        io.emit('activity:move', {
          sessionId: sess.id,
          activityType: sess.activityType,
          lastMove: sess.lastMove,
          turnPlayerId: sess.turnPlayerId,
          scores: sess.scores,
          rounds: sess.rounds,
          finished,
          winnerId: sess.winnerId || null,
          winnerName: sess.winnerName || null
        });
      }
    } catch (_) {}
    return json(res, 200, {
      ok: true,
      session: sess,
      correct,
      revealed,
      finished,
      scores: sess.scores,
      winnerId: sess.winnerId || null,
      winnerName: sess.winnerName || null
    });
  }

  if (pathname === '/api/activity-session/end' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    const sess = (DB.activitySessions || []).find((s) => s && String(s.id) === String(body.sessionId));
    if (sess) {
      sess.status = 'done';
      saveSessions();
      broadcastSession(sess, { event: 'ended' });
    }
    return json(res, 200, { ok: true, session: sess });
  }

  if (pathname === '/api/activity-session/scrabble-code' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    const sess = (DB.activitySessions || []).find((s) => s && String(s.id) === String(body.sessionId));
    if (sess) {
      sess.scrabbleCode = body.code || sess.scrabbleCode || ('SCR' + crypto.randomBytes(2).toString('hex').toUpperCase());
      saveSessions();
      return json(res, 200, { ok: true, code: sess.scrabbleCode, session: sess });
    }
    return json(res, 200, { ok: true, code: body.code || 'SOLO' });
  }



  // Shared game board snapshot (chess / scrabble / memory) — both devices see same board
  if (pathname === '/api/activity-session/board' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    const sess = (DB.activitySessions || []).find((x) => x && String(x.id) === String(body.sessionId));
    if (!sess) return json(res, 404, { error: 'Session not found' });
    // Only session players can update
    const uid = String(user.id);
    const allowed = (sess.playerIds || []).map(String).includes(uid) ||
      String(sess.hostId) === uid || String(sess.guestId) === uid;
    if (!allowed) return json(res, 403, { error: 'Not in this match' });
    // Optional turn check for strict games
    if (body.strictTurn && sess.turnPlayerId && String(sess.turnPlayerId) !== uid) {
      return json(res, 400, { error: "Not your turn" });
    }
    sess.boardState = body.boardState != null ? body.boardState : sess.boardState;
    sess.turnPlayerId = body.turnPlayerId != null ? body.turnPlayerId : sess.turnPlayerId;
    sess.lastMove = body.lastMove || sess.lastMove;
    if (body.scores) sess.scores = body.scores;
    if (body.status) sess.status = body.status;
    if (body.winnerId != null) sess.winnerId = body.winnerId;
    if (body.winnerName != null) sess.winnerName = body.winnerName;
    saveDB(DB);
    try {
      if (typeof io !== 'undefined') {
        io.emit('activity:board', {
          sessionId: sess.id,
          activityType: sess.activityType,
          boardState: sess.boardState,
          turnPlayerId: sess.turnPlayerId,
          lastMove: sess.lastMove,
          scores: sess.scores,
          status: sess.status,
          winnerId: sess.winnerId || null,
          winnerName: sess.winnerName || null,
          by: uid
        });
      }
    } catch (_) {}
    return json(res, 200, { ok: true, session: sess });
  }



  if (pathname === '/api/activity-session/leave' && req.method === 'POST') {
    const user = authUser(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const body = await readBody(req);
    const sess = (DB.activitySessions || []).find((x) => x && String(x.id) === String(body.sessionId));
    if (!sess) return json(res, 404, { error: 'Session not found' });
    const uid = String(user.id);
    const otherId = (sess.playerIds || []).map(String).find((id) => id !== uid) ||
      (String(sess.hostId) === uid ? String(sess.guestId) : String(sess.hostId));
    sess.status = 'done';
    sess.endedBy = uid;
    sess.endedReason = 'left';
    // Winner = opponent if scores unequal, else by presence
    const scores = sess.scores || {};
    const myScore = Number(scores[uid]) || 0;
    const theirScore = Number(scores[otherId]) || 0;
    if (myScore > theirScore) {
      sess.winnerId = uid;
      sess.winnerName = user.fullName || user.username;
    } else if (theirScore > myScore) {
      sess.winnerId = otherId;
      sess.winnerName = String(sess.hostId) === String(otherId) ? sess.hostName : sess.guestName;
    } else {
      // leaver forfeits on draw
      sess.winnerId = otherId;
      sess.winnerName = (String(sess.hostId) === String(otherId) ? sess.hostName : sess.guestName) || 'Opponent';
      sess.forfeit = true;
    }
    saveDB(DB);
    try {
      if (typeof io !== 'undefined') {
        io.emit('activity:session', { session: sess, event: 'left', leftBy: uid });
        io.emit('activity:board', {
          sessionId: sess.id,
          activityType: sess.activityType,
          boardState: sess.boardState,
          status: 'done',
          scores: sess.scores,
          winnerId: sess.winnerId,
          winnerName: sess.winnerName,
          lastMove: { summary: (user.fullName || user.username || 'Player') + ' left the match' },
          by: uid
        });
      }
    } catch (_) {}
    return json(res, 200, { ok: true, session: sess, message: 'You left the match' });
  }


  // Catch-all soft OK for unknown API so UI does not hard-fail
  if (pathname.startsWith('/api/')) {
    return json(res, 200, {
      ok: true,
      standalone: true,
      note: 'This endpoint is simplified in standalone mode',
      path: pathname
    });
  }

  return false;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    const pathname = url.pathname;
    if (pathname.startsWith('/api/')) {
      const handled = await handleApi(req, res, pathname);
      if (handled === false) return;
      return;
    }
    // Multi-page paths → SPA shell (standalone has no /kid/ folder)
    if (pathname.startsWith('/uploads/')) {
      if (deviceStore.serveUpload(res, pathname)) return;
    }
    if (pathname === '/quiz-socket/socket.io.js' || pathname === '/socket.io/socket.io.js' || pathname === '/socket.io/socket.io.min.js') {
      return serveSocketIoClient(req, res);
    }
    if (
      pathname === '/kid' || pathname === '/kid/' ||
      pathname === '/parent' || pathname === '/parent/' ||
      pathname === '/admin' || pathname === '/admin/' ||
      pathname === '/login.html' || pathname === '/login' || pathname === '/login/'
    ) {
      return serveStatic(req, res, '/');
    }
    serveStatic(req, res, pathname);
  } catch (e) {
    json(res, 500, { error: String(e.message || e) });
  }
});

// Socket.io for local multiplayer (same Wi‑Fi)
const io = new Server(server, {
  path: '/quiz-socket',
  cors: { origin: '*' }
});

const queue = []; // { socketId, user }
const rooms = new Map();

const wifiRooms = new Map(); // code -> Set of socket ids

function roomPlayers(code) {
  const set = wifiRooms.get(code);
  if (!set) return [];
  const out = [];
  for (const id of set) {
    const s = io.sockets.sockets.get(id);
    if (s) out.push({ id, name: s.data.name || 'Player', code });
  }
  return out;
}

io.on('connection', (socket) => {
  // Multi-client slot binding over Socket.IO
  socket.on('client:join', (payload) => {
    const code = String((payload && (payload.joinCode || payload.code)) || '').trim();
    if (code && code !== hostJoinCode) {
      socket.emit('client:error', { error: 'Wrong join code' });
      return;
    }
    const entry = assignClientSlot({
      name: (payload && payload.name) || 'Guest',
      role: (payload && payload.role) || 'guest',
      userId: payload && payload.userId,
      socketId: socket.id,
      ip: socket.handshake && socket.handshake.address
    });
    if (!entry) {
      socket.emit('client:error', { error: 'Host full (10 clients)' });
      return;
    }
    socket.data.clientSlot = entry.slot;
    socket.data.clientToken = entry.token;
    socket.join('clients');
    socket.emit('client:assigned', {
      ok: true,
      slot: entry.slot,
      label: entry.label,
      clientToken: entry.token,
      joinCode: hostJoinCode,
      clients: listClients()
    });
    broadcastClients(io);
  });

  socket.on('client:heartbeat', (payload) => {
    const t = (payload && payload.clientToken) || socket.data.clientToken;
    const c = touchClient(t);
    if (c) {
      c.socketId = socket.id;
      if (payload && payload.name) c.name = String(payload.name).slice(0, 40);
    }
  });

  socket.on('client:leave', () => {
    const slot = socket.data.clientSlot;
    if (slot) releaseClientSlot(slot);
    broadcastClients(io);
  });

  socket.on('client:list', () => {
    freeStaleClients();
    socket.emit('clients:list', { ok: true, clients: listClients(), joinCode: hostJoinCode, max: MAX_CLIENTS });
  });

  socket.on('state:push', (payload) => {
    socket.to('clients').emit('state:update', Object.assign({}, payload || {}, {
      fromSlot: socket.data.clientSlot || null,
      from: socket.data.name || null
    }));
  });

  // Relay friend / activity / family events to all devices on this host
  socket.on('friends:ping', () => {
    socket.broadcast.emit('friends:update', { type: 'ping', at: Date.now() });
  });
  socket.on('activity:relay', (payload) => {
    socket.broadcast.emit('activity:invite', payload || {});
  });
  socket.on('family:push', (payload) => {
    const msg = Object.assign({}, payload || {}, { at: Date.now() });
    // Persist kid activity snapshots so parent dashboard can read them
    try {
      if (msg.kind === 'kid-progress' && msg.userId && msg.data) {
        DB.kidProgressMirror = DB.kidProgressMirror || {};
        DB.kidProgressMirror[String(msg.userId)] = Object.assign({}, msg.data, { updatedAt: new Date().toISOString() });
        saveDB(DB);
      }
      if (msg.kind === 'essay' && msg.userId && msg.essay) {
        DB.essays = DB.essays || [];
        DB.essays.unshift({
          id: 'essay_' + Date.now(),
          userId: msg.userId,
          title: msg.title || 'Essay',
          body: msg.essay,
          at: new Date().toISOString()
        });
        if (DB.essays.length > 200) DB.essays.length = 200;
        saveDB(DB);
      }
    } catch (_) {}
    socket.broadcast.emit('family:sync', msg);
    // Also echo to all including other tabs on host
    io.emit('family:sync', msg);
  });

  socket.on('quiz:join-queue', (payload) => {
    const name = (payload && (payload.name || payload.username)) || 'Player';
    const code = String((payload && payload.code) || '').trim().toUpperCase();
    socket.data.name = name;
    socket.data.userId = payload && payload.userId;
    queue.push({ socketId: socket.id, name, userId: payload && payload.userId, code, subject: payload && payload.subject, level: payload && payload.level });
    socket.emit('quiz:queued', { ok: true, position: queue.length });
    tryMatch();
    setTimeout(() => {
      const still = queue.find((q) => q.socketId === socket.id);
      if (still) {
        const i = queue.findIndex((q) => q.socketId === socket.id);
        if (i >= 0) queue.splice(i, 1);
        startLiveQuiz([socket], still.subject, still.level);
      }
    }, 25000);
  });

  socket.on('quiz:submit-answer', (payload) => {
    const room = rooms.get(socket.data.roomId || (payload && payload.roomId));
    if (!room) return;
    const q = room.questions[room.index];
    if (!q) return;
    if (room.answers[socket.id]) return;
    const answer = String((payload && payload.answer) || '').toUpperCase();
    room.answers[socket.id] = answer;
    const player = room.players.find((p) => p.id === socket.id);
    if (player && answer === q.correct) {
      player.score += 10;
      player.correctCount += 1;
      io.to(room.roomId).emit('quiz:score-update', {
        scores: room.players.map((p) => ({ name: p.name, userId: p.userId, score: p.score })),
        firstCorrect: player.name,
        pointsAwarded: 10,
        maxScore: room.questions.length * 10
      });
    }
    if (Object.keys(room.answers).length >= room.players.length) endQuestion(room);
  });

  socket.on('wifi:data', (payload) => {
    const code = socket.data.code || 'LAN';
    socket.to('wifi:' + code).emit('wifi:data', Object.assign({}, payload || {}, { from: socket.data.name || 'Player' }));
  });

  // Two installs: join by kid unique code (same Wi-Fi, connected to this host)
  socket.on('wifi:join', (payload) => {
    const code = String((payload && payload.code) || '').trim().toUpperCase().replace(/^KID[-_\s]*/, '');
    const name = (payload && payload.name) || 'Player';
    const game = (payload && payload.game) || 'quiz';
    if (!code) code = 'LAN';
    socket.data.code = code;
    socket.data.name = name;
    socket.data.game = game;
    if (!wifiRooms.has(code)) wifiRooms.set(code, new Set());
    wifiRooms.get(code).add(socket.id);
    socket.join('wifi:' + code);
    const players = roomPlayers(code);
    socket.emit('wifi:joined', { code, players, you: name });
    socket.to('wifi:' + code).emit('wifi:peer', { code, players, name });
    if (players.length >= 2) {
      io.to('wifi:' + code).emit('wifi:matched', { code, game, players });
    } else {
      setTimeout(() => {
        if (roomPlayers(code).length < 2 && socket.connected) {
          socket.emit('wifi:solo', { code, message: 'No second player. Starting individual play.' });
        }
      }, 120000);
    }
  });

  socket.on('wifi:move', (payload) => {
    const code = socket.data.code;
    if (!code) return;
    socket.to('wifi:' + code).emit('wifi:move', Object.assign({}, payload || {}, { from: socket.data.name }));
  });

  socket.on('disconnect', () => {
    const i = queue.findIndex((q) => q.socketId === socket.id);
    if (i >= 0) queue.splice(i, 1);
    const code = socket.data.code;
    if (code && wifiRooms.has(code)) {
      wifiRooms.get(code).delete(socket.id);
      socket.to('wifi:' + code).emit('wifi:peer-left', { code, name: socket.data.name });
      if (wifiRooms.get(code).size === 0) wifiRooms.delete(code);
    }
    if (socket.data.clientSlot) {
      releaseClientSlot(socket.data.clientSlot);
      broadcastClients(io);
    }
  });
});

// Periodic stale client cleanup
setInterval(() => {
  const before = clientSlots.size;
  freeStaleClients();
  if (clientSlots.size !== before) broadcastClients(io);
}, 15000);

function pickQuestions(subject, level) {
  let qs = DB.competitionQuestions || [];
  if (subject && subject !== 'mix') qs = qs.filter((q) => (q.subject || '') === subject);
  if (level) qs = qs.filter((q) => (q.level || '') === level);
  if (qs.length < 5) qs = DB.competitionQuestions || [];
  return qs.slice().sort(() => Math.random() - 0.5).slice(0, 10);
}

function startLiveQuiz(playerSockets, subject, level) {
  const roomId = 'room_' + crypto.randomBytes(4).toString('hex');
  const questions = pickQuestions(subject, level);
  const players = playerSockets.map((s) => ({
    id: s.id,
    userId: s.data.userId || s.id,
    name: s.data.name || 'Player',
    score: 0,
    correctCount: 0
  }));
  const room = { roomId, questions, index: 0, players, answers: {}, timer: null, subject, level };
  rooms.set(roomId, room);
  playerSockets.forEach((s) => { s.join(roomId); s.data.roomId = roomId; });
  const names = players.map((p) => ({ name: p.name, userId: p.userId }));
  io.to(roomId).emit('quiz:matched', { roomId, opponent: names.map((n) => n.name).join(' & ') });
  io.to(roomId).emit('quiz:room-formed', { roomId, players: names, countdownSec: 3, timeSec: 25 });
  setTimeout(() => {
    io.to(roomId).emit('quiz:start', { roomId, players: names, timeSec: 25 });
    sendQuestion(room);
  }, 3000);
}

function sendQuestion(room) {
  if (!room || room.index >= room.questions.length) return finishQuiz(room);
  const q = room.questions[room.index];
  room.answers = {};
  io.to(room.roomId).emit('quiz:question', {
    index: room.index,
    total: room.questions.length,
    question: q.question,
    options: q.options,
    timeSec: 25,
    roomId: room.roomId
  });
  clearTimeout(room.timer);
  room.timer = setTimeout(() => endQuestion(room), 25000);
}

function endQuestion(room) {
  if (!room) return;
  const q = room.questions[room.index];
  const correct = q && q.correct;
  const correctText = (q.options || []).find((o) => o.letter === correct);
  const scores = room.players.map((p) => ({ name: p.name, userId: p.userId, score: p.score, correctCount: p.correctCount }));
  io.to(room.roomId).emit('quiz:question-end', {
    correct,
    correctText: correctText ? correctText.text : '',
    scores,
    index: room.index
  });
  room.index += 1;
  setTimeout(() => sendQuestion(room), 1500);
}

function finishQuiz(room) {
  if (!room) return;
  clearTimeout(room.timer);
  const ranking = room.players
    .map((p) => ({ name: p.name, userId: p.userId, score: p.score, correctCount: p.correctCount }))
    .sort((a, b) => b.score - a.score)
    .map((p, i) => Object.assign({}, p, { rank: i + 1, prize: i === 0 ? '1st' : i === 1 ? '2nd' : String(i + 1) }));
  io.to(room.roomId).emit('quiz:finished', {
    ranking,
    maxScore: room.questions.length * 10,
    totalQuestions: room.questions.length,
    pointsPerQuestion: 10
  });
  rooms.delete(room.roomId);
}

function tryMatch() {
  while (queue.length >= 2) {
    const a = queue.shift();
    const b = queue.shift();
    const sa = io.sockets.sockets.get(a.socketId);
    const sb = io.sockets.sockets.get(b.socketId);
    if (!sa || !sb) continue;
    sa.data.name = a.name;
    sb.data.name = b.name;
    sa.data.userId = a.userId;
    sb.data.userId = b.userId;
    startLiveQuiz([sa, sb], a.subject, a.level);
  }
}


function ensureBootstrapUsers() {
  DB.users = DB.users || [];
  const has = (u) => DB.users.some((x) => String(x.username).toLowerCase() === u);
  if (!has('admin')) {
    DB.users.push({
      id: id(), username: 'admin', fullName: 'Administrator', role: 'admin',
      passwordHash: hash('Admin123!'), uniqueCode: '000000', active: true,
      passwordChanged: false, createdAt: new Date().toISOString()
    });
  }
  if (!has('parent')) {
    DB.users.push({
      id: id(), username: 'parent', fullName: 'Demo Parent', role: 'parent',
      passwordHash: hash('Parent123!'), linkedKids: [], active: true,
      createdAt: new Date().toISOString()
    });
  }
  if (!has('kid')) {
    DB.users.push({
      id: id(), username: 'kid', fullName: 'Demo Kid', role: 'kid',
      passwordHash: hash('Kid12345!'), uniqueCode: 'KID-123456', linkedParents: [],
      active: true, totalEarned: 0, potential: 0, expended: 0, balance: 0,
      createdAt: new Date().toISOString()
    });
  }
  const parent = DB.users.find((u) => u.username === 'parent');
  const kid = DB.users.find((u) => u.username === 'kid');
  if (parent && kid) {
    parent.linkedKids = Array.from(new Set([...(parent.linkedKids || []), kid.id]));
    kid.linkedParents = Array.from(new Set([...(kid.linkedParents || []), parent.id]));
  }
  saveDB(DB);
}
ensureBootstrapUsers();


// LAN discovery: host appears as "7k Kid Host" (like a wireless display)
const networkHosts = new Map();
const DISCOVERY_PORT = 43080;
function startDiscovery() {
  const sock = dgram.createSocket({ type: 'udp4', reuseAddr: true });
  sock.on('message', (msg, rinfo) => {
    try {
      const data = JSON.parse(msg.toString());
      if (data && data.app === '7k-kid-host') {
        networkHosts.set(data.url, { name: data.name || '7k Kid Host', url: data.url, ip: rinfo.address, seen: Date.now() });
      }
    } catch (_) {}
  });
  sock.on('error', () => {});
  sock.bind(DISCOVERY_PORT, () => {
    try { sock.setBroadcast(true); } catch (_) {}
  });
  setInterval(() => {
    const ips = getLanIPs();
    const ip = ips[0];
    if (!ip) return;
    const payload = Buffer.from(JSON.stringify({
      app: '7k-kid-host',
      name: '7k Kid Host',
      url: 'http://' + ip + ':' + PORT,
      port: PORT
    }));
    sock.send(payload, 0, payload.length, DISCOVERY_PORT, '255.255.255.255', () => {});
  }, 2000);
  setInterval(() => {
    const now = Date.now();
    for (const [k, v] of networkHosts) if (now - v.seen > 10000) networkHosts.delete(k);
  }, 5000);
}

startDiscovery();
server.listen(PORT, '0.0.0.0', () => {
  const ips = getLanIPs();
  console.log('========================================');
  console.log(' 7k Kid STANDALONE + Multi-Client (1–10)');
  console.log(' Local:  http://127.0.0.1:' + PORT);
  ips.forEach((ip) => console.log(' Wi‑Fi:  http://' + ip + ':' + PORT));
  console.log(' Join code: ' + hostJoinCode);
  console.log(' Clients open the Wi‑Fi URL, then Join as Client');
  console.log('========================================');
});

module.exports = { server, PORT, getLanIPs };
