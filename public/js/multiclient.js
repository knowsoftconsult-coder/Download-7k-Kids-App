/**
 * 7k Kid Multi-Client (Client 1 … Client 10)
 * - Host holds all data (server)
 * - Other devices Join as Client N and force API traffic to the host
 * - Connected Clients panel on host
 */
(function () {
  'use strict';

  var STORAGE_HOST = 'sevenk_mc_host';
  var STORAGE_TOKEN = 'sevenk_mc_token';
  var STORAGE_SLOT = 'sevenk_mc_slot';
  var STORAGE_MODE = 'sevenk_mc_mode'; // 'host' | 'client'

  var state = {
    mode: localStorage.getItem(STORAGE_MODE) || 'host',
    hostUrl: localStorage.getItem(STORAGE_HOST) || '',
    clientToken: localStorage.getItem(STORAGE_TOKEN) || '',
    slot: Number(localStorage.getItem(STORAGE_SLOT) || 0) || 0,
    label: '',
    joinCode: '',
    clients: [],
    sock: null
  };

  function isClient() {
    return state.mode === 'client' && state.hostUrl && state.clientToken;
  }

  function normalizeOrigin(url) {
    url = String(url || '').trim();
    if (!url) return '';
    if (!/^https?:\/\//i.test(url)) url = 'http://' + url;
    return url.replace(/\/$/, '');
  }

  function apiUrl(path) {
    path = path || '';
    if (path.charAt(0) !== '/') path = '/' + path;
    if (isClient()) return state.hostUrl + path;
    return path;
  }

  // Force all relative /api and /uploads traffic to the host when in client mode
  var nativeFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    try {
      if (isClient()) {
        var url = typeof input === 'string' ? input : (input && input.url) || '';
        if (url && url.charAt(0) === '/' && !url.startsWith('//')) {
          url = state.hostUrl + url;
          if (typeof input === 'string') input = url;
          else if (input && typeof Request !== 'undefined') input = new Request(url, input);
        } else if (url && url.indexOf(location.origin) === 0 && url.indexOf('/api/') >= 0) {
          url = state.hostUrl + url.slice(location.origin.length);
          if (typeof input === 'string') input = url;
          else if (input && typeof Request !== 'undefined') input = new Request(url, input);
        }
      }
    } catch (e) {}
    return nativeFetch(input, init);
  };

  // Also set global API_BASE used by some standalone scripts
  function applyApiBase() {
    if (isClient()) {
      window.API_BASE = state.hostUrl;
      window.SEVENK_HOST_URL = state.hostUrl;
      window.SEVENK_CLIENT_SLOT = state.slot;
      window.SEVENK_IS_CLIENT = true;
    } else {
      window.API_BASE = window.API_BASE || '';
      window.SEVENK_IS_CLIENT = false;
      window.SEVENK_CLIENT_SLOT = 0;
    }
  }
  applyApiBase();

  function save() {
    try {
      localStorage.setItem(STORAGE_MODE, state.mode);
      localStorage.setItem(STORAGE_HOST, state.hostUrl || '');
      localStorage.setItem(STORAGE_TOKEN, state.clientToken || '');
      localStorage.setItem(STORAGE_SLOT, String(state.slot || 0));
    } catch (e) {}
    applyApiBase();
    updateBadge();
  }

  function setStatus(msg, ok) {
    var el = document.getElementById('mc-status');
    if (!el) return;
    el.textContent = msg;
    el.style.color = ok === true ? '#86efac' : ok === false ? '#fca5a5' : '#e2e8f0';
  }

  function renderClientList(list) {
    state.clients = list || [];
    var hostList = document.getElementById('mc-host-clients');
    var clientList = document.getElementById('mc-client-peers');
    function row(c) {
      var online = c.online ? '🟢' : '⚪';
      var name = c.online ? (c.name || c.label) : '— free —';
      var extra = c.online && c.role ? ' (' + c.role + ')' : '';
      return '<div style="display:flex;justify-content:space-between;gap:6px;padding:2px 0;font-size:0.78rem">' +
        '<span>' + online + ' <strong>' + (c.label || ('Client ' + c.slot)) + '</strong> ' + name + extra + '</span>' +
        (state.mode !== 'client' && c.online
          ? '<button type="button" data-kick="' + c.slot + '" style="font-size:0.7rem;padding:1px 6px;border-radius:4px;border:0;cursor:pointer;background:#7f1d1d;color:#fecaca">Kick</button>'
          : '') +
        '</div>';
    }
    var html = (list || []).map(row).join('');
    if (hostList) {
      hostList.innerHTML = html || '<em>No clients yet</em>';
      hostList.querySelectorAll('[data-kick]').forEach(function (btn) {
        btn.onclick = function () {
          kickClient(Number(btn.getAttribute('data-kick')));
        };
      });
    }
    if (clientList) clientList.innerHTML = html || '<em>Waiting…</em>';
  }

  function updateBadge() {
    var b = document.getElementById('mc-badge');
    if (!b) return;
    if (isClient()) {
      b.textContent = state.label || ('Client ' + state.slot);
      b.style.background = '#1d4ed8';
    } else {
      b.textContent = 'HOST';
      b.style.background = '#15803d';
    }
  }

  function connectSocket() {
    if (typeof io !== 'function') return;
    try { if (state.sock) state.sock.disconnect(); } catch (e) {}
    var origin = isClient() ? state.hostUrl : location.origin;
    state.sock = io(origin, {
      path: '/quiz-socket',
      transports: ['websocket', 'polling'],
      timeout: 8000,
      reconnection: true
    });
    window._mcSocket = state.sock;

    state.sock.on('connect', function () {
      if (isClient() && state.clientToken) {
        state.sock.emit('client:heartbeat', {
          clientToken: state.clientToken,
          name: currentName()
        });
      } else if (!isClient()) {
        state.sock.emit('client:list');
      }
    });

    state.sock.on('client:assigned', function (p) {
      if (!p || !p.ok) return;
      state.mode = 'client';
      state.slot = p.slot;
      state.label = p.label;
      state.clientToken = p.clientToken;
      state.joinCode = p.joinCode || state.joinCode;
      save();
      setStatus('Joined as ' + p.label, true);
      renderClientList(p.clients || []);
    });

    state.sock.on('clients:list', function (p) {
      if (!p) return;
      if (p.joinCode) {
        state.joinCode = p.joinCode;
        var codeEl = document.getElementById('mc-join-code');
        if (codeEl) codeEl.textContent = p.joinCode;
      }
      renderClientList(p.clients || []);
    });

    state.sock.on('client:kicked', function (p) {
      setStatus((p && p.message) || 'Host disconnected you', false);
      leaveClient(true);
    });

    state.sock.on('client:error', function (p) {
      setStatus((p && p.error) || 'Join failed', false);
    });

    state.sock.on('state:update', function (payload) {
      window.dispatchEvent(new CustomEvent('sevenk-state-update', { detail: payload || {} }));
    });

    // Same live channel as quiz arena — friends, invites, family data
    state.sock.on('friends:update', function (payload) {
      window.dispatchEvent(new CustomEvent('sevenk-friends-update', { detail: payload || {} }));
      try {
        if (typeof window.refreshFriendsFromServer === 'function') window.refreshFriendsFromServer();
        // friends module is IIFE — trigger via custom event only
      } catch (e) {}
    });
    state.sock.on('activity:invite', function (payload) {
      window.dispatchEvent(new CustomEvent('sevenk-activity-invite', { detail: payload || {} }));
    });
    state.sock.on('activity:respond', function (payload) {
      window.dispatchEvent(new CustomEvent('sevenk-activity-respond', { detail: payload || {} }));
    });
    state.sock.on('family:sync', function (payload) {
      window.dispatchEvent(new CustomEvent('sevenk-family-sync', { detail: payload || {} }));
      try {
        if (typeof window.syncFamilyFromServer === 'function') window.syncFamilyFromServer();
        else if (typeof window.pullFamilySync === 'function') window.pullFamilySync();
      } catch (e) {}
    });
  }

  function currentName() {
    try {
      if (window.DB && DB.currentUser) {
        return DB.currentUser.fullName || DB.currentUser.username || 'Guest';
      }
    } catch (e) {}
    return 'Guest';
  }

  function currentRole() {
    try {
      if (window.DB && DB.currentUser) return DB.currentUser.role || 'guest';
    } catch (e) {}
    return 'guest';
  }

  async function joinAsClient() {
    var hostInput = document.getElementById('mc-host-input');
    var codeInput = document.getElementById('mc-code-input');
    var host = normalizeOrigin((hostInput && hostInput.value) || state.hostUrl || '');
    var code = ((codeInput && codeInput.value) || '').trim();
    if (!host) return setStatus('Enter host Wi‑Fi address (e.g. 192.168.1.20:3080)', false);

    setStatus('Joining host…');
    try {
      var res = await nativeFetch(host + '/api/clients/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          joinCode: code,
          name: currentName(),
          role: currentRole()
        })
      });
      var data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus((data && data.error) || 'Could not join host', false);
        return;
      }
      state.mode = 'client';
      state.hostUrl = host;
      state.slot = data.slot;
      state.label = data.label;
      state.clientToken = data.clientToken;
      state.joinCode = data.joinCode || code;
      save();
      setStatus('You are ' + data.label + ' on ' + host, true);
      renderClientList(data.clients || []);
      connectSocket();
      if (state.sock) {
        state.sock.emit('client:join', {
          joinCode: state.joinCode,
          name: currentName(),
          role: currentRole()
        });
      }
    } catch (e) {
      setStatus('Network error. Same Wi‑Fi? Host app running?', false);
    }
  }

  async function leaveClient(silent) {
    var host = state.hostUrl;
    var token = state.clientToken;
    if (host && token) {
      try {
        await nativeFetch(host + '/api/clients/leave', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ clientToken: token })
        });
      } catch (e) {}
    }
    if (state.sock) {
      try { state.sock.emit('client:leave'); state.sock.disconnect(); } catch (e) {}
    }
    state.mode = 'host';
    state.hostUrl = '';
    state.clientToken = '';
    state.slot = 0;
    state.label = '';
    save();
    if (!silent) setStatus('Left host — this device is HOST mode again', true);
    connectSocket();
    refreshHostInfo();
  }

  async function kickClient(slot) {
    try {
      var res = await nativeFetch(apiUrl('/api/clients/kick'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slot: slot })
      });
      var data = await res.json();
      renderClientList(data.clients || []);
    } catch (e) {}
  }

  async function newJoinCode() {
    try {
      var res = await nativeFetch(apiUrl('/api/clients/new-code'), { method: 'POST' });
      var data = await res.json();
      if (data.joinCode) {
        state.joinCode = data.joinCode;
        var el = document.getElementById('mc-join-code');
        if (el) el.textContent = data.joinCode;
        setStatus('New join code: ' + data.joinCode, true);
      }
    } catch (e) {}
  }

  async function refreshHostInfo() {
    try {
      var res = await nativeFetch(apiUrl('/api/standalone/info'));
      var info = await res.json();
      if (info.joinCode) {
        state.joinCode = info.joinCode;
        var el = document.getElementById('mc-join-code');
        if (el) el.textContent = info.joinCode;
      }
      if (info.lanUrls && info.lanUrls[0]) {
        var urlEl = document.getElementById('mc-lan-url');
        if (urlEl) urlEl.textContent = info.lanUrls[0];
        var copyBtn = document.getElementById('mc-copy-url');
        if (copyBtn) {
          copyBtn.onclick = function () {
            navigator.clipboard.writeText(info.lanUrls[0]).then(function () {
              copyBtn.textContent = 'Copied!';
              setTimeout(function () { copyBtn.textContent = 'Copy Wi‑Fi link'; }, 1200);
            });
          };
        }
      }
      if (info.clients) renderClientList(info.clients);
    } catch (e) {}
  }

  function startHeartbeat() {
    setInterval(function () {
      if (!isClient() || !state.clientToken) return;
      nativeFetch(state.hostUrl + '/api/clients/heartbeat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientToken: state.clientToken,
          name: currentName(),
          role: currentRole()
        })
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.clients) renderClientList(d.clients);
        if (d && !d.ok) leaveClient(true);
      }).catch(function () {});
      if (state.sock && state.sock.connected) {
        state.sock.emit('client:heartbeat', {
          clientToken: state.clientToken,
          name: currentName()
        });
      }
    }, 12000);
  }

  function mountUI() {
    if (document.getElementById('mc-panel')) return;

    // Compact FAB bottom-right — never covers header logout / Help alarm
    var panel = document.createElement('div');
    panel.id = 'mc-panel';
    panel.style.cssText =
      'position:fixed;bottom:18px;right:18px;z-index:12000;' +
      'font-family:system-ui,sans-serif;font-size:0.85rem;pointer-events:auto;';

    panel.innerHTML =
      '<button type="button" id="mc-fab" title="Multi-Client connection" ' +
      'style="display:flex;align-items:center;gap:8px;border:2px solid #fbbf24;cursor:pointer;' +
      'background:linear-gradient(135deg,#1d4ed8,#7c3aed);color:#fff;border-radius:999px;' +
      'padding:0.7rem 1.1rem;box-shadow:0 10px 28px rgba(29,78,216,.55);font-weight:800;font-size:0.9rem">' +
      '<span id="mc-badge" style="font-size:0.7rem;padding:3px 8px;border-radius:999px;background:#16a34a;color:#fff">HOST</span>' +
      '<span>📡 Multi-Client</span>' +
      '<span id="mc-fab-chevron">▸</span></button>' +

      '<div id="mc-body" style="display:none;margin-top:8px;width:300px;max-width:92vw;' +
      'background:#0f172a;color:#e2e8f0;border-radius:14px;padding:0.75rem 0.85rem;' +
      'box-shadow:0 12px 32px rgba(0,0,0,.45)">' +

      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem">' +
      '<strong style="font-size:0.9rem">Connection</strong>' +
      '<button type="button" id="mc-close" style="background:transparent;border:0;color:#94a3b8;cursor:pointer;font-size:1.1rem" aria-label="Close">✕</button>' +
      '</div>' +

      '<div id="mc-host-section">' +
      '<div style="font-size:0.75rem;color:#94a3b8;margin-bottom:2px">Host join code</div>' +
      '<div style="display:flex;align-items:center;gap:6px;margin-bottom:0.4rem">' +
      '<span id="mc-join-code" style="font-size:1.35rem;font-weight:800;letter-spacing:0.12em;color:#fbbf24">----</span>' +
      '<button type="button" id="mc-new-code" style="font-size:0.7rem;padding:2px 8px;border:0;border-radius:6px;background:#1e293b;color:#e2e8f0;cursor:pointer">New</button>' +
      '</div>' +
      '<div style="font-size:0.72rem;color:#94a3b8;word-break:break-all" id="mc-lan-url">…</div>' +
      '<button type="button" id="mc-copy-url" style="margin:0.35rem 0;width:100%;padding:0.35rem;border:0;border-radius:8px;background:#1e293b;color:#e2e8f0;cursor:pointer">Copy Wi‑Fi link</button>' +
      '<div style="font-size:0.75rem;color:#94a3b8;margin:0.3rem 0 0.15rem">Connected clients (1–10)</div>' +
      '<div id="mc-host-clients" style="max-height:120px;overflow:auto;background:#020617;border-radius:8px;padding:0.35rem 0.45rem;margin-bottom:0.45rem"></div>' +
      '</div>' +

      '<div id="mc-client-section" style="border-top:1px solid #1e293b;padding-top:0.45rem;margin-top:0.25rem">' +
      '<div style="font-size:0.78rem;font-weight:600;margin-bottom:0.25rem">Join another host as Client</div>' +
      '<input id="mc-host-input" placeholder="192.168.1.20:3080" style="width:100%;box-sizing:border-box;padding:0.35rem 0.45rem;border-radius:8px;border:1px solid #334155;background:#020617;color:#e2e8f0;margin-bottom:0.3rem" />' +
      '<input id="mc-code-input" placeholder="4-digit join code" maxlength="6" style="width:100%;box-sizing:border-box;padding:0.35rem 0.45rem;border-radius:8px;border:1px solid #334155;background:#020617;color:#e2e8f0;margin-bottom:0.3rem" />' +
      '<div style="display:flex;gap:0.35rem;flex-wrap:wrap">' +
      '<button type="button" id="mc-join-btn" style="flex:1;padding:0.4rem;border:0;border-radius:8px;background:#2563eb;color:#fff;cursor:pointer;font-weight:600">Join as Client</button>' +
      '<button type="button" id="mc-leave-btn" style="padding:0.4rem 0.55rem;border:0;border-radius:8px;background:#334155;color:#e2e8f0;cursor:pointer">Leave</button>' +
      '</div>' +
      '<div id="mc-client-peers" style="max-height:90px;overflow:auto;margin-top:0.35rem;font-size:0.75rem"></div>' +
      '</div>' +
      '<p id="mc-status" style="margin:0.45rem 0 0;font-size:0.75rem;color:#94a3b8">Ready</p>' +
      '</div>';

    document.body.appendChild(panel);

    function setOpen(open) {
      var body = document.getElementById('mc-body');
      var chev = document.getElementById('mc-fab-chevron');
      if (!body) return;
      body.style.display = open ? 'block' : 'none';
      if (chev) chev.textContent = open ? '▾' : '▸';
    }

    document.getElementById('mc-fab').onclick = function () {
      var body = document.getElementById('mc-body');
      setOpen(body.style.display === 'none' || !body.style.display);
    };
    document.getElementById('mc-close').onclick = function () { setOpen(false); };
    document.getElementById('mc-join-btn').onclick = function () { joinAsClient(); };
    document.getElementById('mc-leave-btn').onclick = function () { leaveClient(false); };
    document.getElementById('mc-new-code').onclick = function () { newJoinCode(); };

    var savedHost = localStorage.getItem(STORAGE_HOST) || localStorage.getItem('sevenk_saved_host') || '';
    if (savedHost) {
      var inp = document.getElementById('mc-host-input');
      if (inp) inp.value = savedHost.replace(/^https?:\/\//, '');
    }

    updateBadge();
    refreshHostInfo();
    connectSocket();
    startHeartbeat();
    wireLiveRefresh();

    if (isClient()) {
      setStatus('Restored as ' + (state.label || ('Client ' + state.slot)), true);
      nativeFetch(state.hostUrl + '/api/clients/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ joinCode: '', name: currentName(), role: currentRole() })
      }).then(function (r) { return r.json(); }).then(function (data) {
        if (data && data.ok) {
          state.slot = data.slot;
          state.label = data.label;
          state.clientToken = data.clientToken;
          save();
          renderClientList(data.clients || []);
        }
      }).catch(function () {});
    } else {
      setStatus('This device is the HOST (server holds the data)', true);
    }

    setInterval(function () {
      if (!isClient()) refreshHostInfo();
    }, 8000);

    // Keep header logout + Help (alarm) always clickable above any overlay
    ensureHeaderClickable();
  }

  function ensureHeaderClickable() {
    try {
      document.querySelectorAll('.app-header, .header-right, .btn-logout-icon, .btn-emergency, #btn-kid-logout, #btn-parent-logout, #btn-admin-logout, #btn-kid-emergency').forEach(function (el) {
        if (!el) return;
        el.style.position = el.style.position || 'relative';
        el.style.zIndex = '20000';
        el.style.pointerEvents = 'auto';
      });
      document.querySelectorAll('.app-header').forEach(function (h) {
        h.style.zIndex = '20000';
      });
    } catch (e) {}
  }



  // Bridge: when host pushes family/friends events, refresh UI (works for all clients)
  function wireLiveRefresh() {
    window.addEventListener('sevenk-friends-update', function () {
      try {
        // Re-fetch friends list via existing UI code path
        var token = localStorage.getItem('sevenk_jwt');
        if (!token) return;
        fetch(apiUrl('/api/friends'), {
          headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' },
          cache: 'no-store'
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
          if (!data || !window.DB || !DB.currentUser) return;
          if (Array.isArray(data.friends)) DB.currentUser.friends = data.friends;
          DB.currentUser._pendingIncoming = data.incoming || [];
          DB.currentUser._pendingOutgoing = data.outgoing || [];
          if (typeof window._7kFillFriendSelects === 'function') window._7kFillFriendSelects();
          var ev = new Event('click');
          // Soft-refresh parent kids list if visible
          if (typeof window.renderParentKids === 'function') window.renderParentKids();
          if (typeof window.renderKids === 'function') window.renderKids();
        }).catch(function () {});
      } catch (e) {}
    });

    window.addEventListener('sevenk-activity-invite', function (ev) {
      try {
        var inv = ev.detail;
        if (!inv || !window.DB || !DB.currentUser) return;
        if (inv.toId !== DB.currentUser.id) return;
        // Trigger poll path used by app.js
        var token = localStorage.getItem('sevenk_jwt');
        if (!token) return;
        fetch(apiUrl('/api/activity-invites'), {
          headers: { Authorization: 'Bearer ' + token },
          cache: 'no-store'
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
          if (!data || !data.incoming) return;
          // app.js showIncoming is private — dispatch a DOM hint
          data.incoming.forEach(function (i) {
            window.dispatchEvent(new CustomEvent('sevenk-show-activity-invite', { detail: i }));
          });
        }).catch(function () {});
      } catch (e) {}
    });

    window.addEventListener('sevenk-family-sync', function () {
      try {
        var token = localStorage.getItem('sevenk_jwt');
        if (!token) return;
        fetch(apiUrl('/api/sync'), {
          headers: { Authorization: 'Bearer ' + token, 'Cache-Control': 'no-cache' },
          cache: 'no-store'
        }).then(function (r) { return r.ok ? r.json() : null; }).then(function (remote) {
          if (!remote || !window.DB) return;
          var current = DB.currentUser;
          if (Array.isArray(remote.users)) {
            // Merge users so parent sees kid balances / progress
            remote.users.forEach(function (ru) {
              if (!ru || !ru.id) return;
              var idx = (DB.users || []).findIndex(function (u) { return u.id === ru.id; });
              if (idx >= 0) {
                var keep = DB.users[idx].passwordHash;
                DB.users[idx] = Object.assign({}, DB.users[idx], ru);
                if (keep) DB.users[idx].passwordHash = keep;
              } else {
                DB.users = DB.users || [];
                DB.users.push(ru);
              }
            });
          }
          if (Array.isArray(remote.activities)) DB.activities = remote.activities;
          if (current) {
            DB.currentUser = (DB.users || []).find(function (u) { return u.id === current.id; }) || current;
          }
          if (payload && payload.kind === 'kid-progress' && payload.userId && window.DB) {
              DB.kidProgressMirror = DB.kidProgressMirror || {};
              DB.kidProgressMirror[String(payload.userId)] = payload.data || payload;
            }
            if (typeof window.renderParentDashboard === 'function') window.renderParentDashboard();
          if (typeof window.renderKidDashboard === 'function') window.renderKidDashboard();
          if (typeof window.renderParentKids === 'function') window.renderParentKids();
        }).catch(function () {});
      } catch (e) {}
    });

    // Periodically push local progress to host (parent page stays current)
    setInterval(function () {
      try {
        var token = localStorage.getItem('sevenk_jwt');
        if (!token || !window.DB) return;
        var payload = {
          users: (DB.users || []).map(function (u) {
            return {
              id: u.id,
              totalEarned: u.totalEarned,
              potential: u.potential,
              expended: u.expended,
              balance: u.balance,
              lastLocation: u.lastLocation,
              active: u.active,
              friends: u.friends,
              fullName: u.fullName,
              username: u.username,
              uniqueCode: u.uniqueCode,
              role: u.role,
              linkedKids: u.linkedKids,
              linkedParents: u.linkedParents
            };
          }),
          activities: DB.activities || []
        };
        fetch(apiUrl('/api/sync'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify(payload)
        }).catch(function () {});
        if (state.sock && state.sock.connected) {
          state.sock.emit('family:push', { by: DB.currentUser && DB.currentUser.id });
        }
      } catch (e) {}
    }, 25000);
  }


  // Public helpers for other scripts
  window.SevenKMultiClient = {
    isClient: isClient,
    getHostUrl: function () { return isClient() ? state.hostUrl : location.origin; },
    getSlot: function () { return state.slot; },
    getLabel: function () { return state.label || (isClient() ? 'Client ' + state.slot : 'HOST'); },
    join: joinAsClient,
    leave: leaveClient,
    apiUrl: apiUrl
  };

  function tryMount() {
    try { mountUI(); } catch (e) { console.warn('multiclient mount', e); }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tryMount);
  } else {
    tryMount();
  }
  // Retry in case other scripts rewrite body
  setTimeout(tryMount, 800);
  setTimeout(tryMount, 2500);
})();
