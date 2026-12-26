/**
 * Network connect: Connecting → Connected, host confirms, shared play.
 */
(function () {
  'use strict';

  window.showOfflineLanding = function () {};
  window.addEventListener('offline', function (e) { e.stopImmediatePropagation(); }, true);

  var sock = null;

  function setStatus(msg, ok) {
    var el = document.getElementById('wifi-status');
    if (!el) return;
    el.textContent = msg;
    el.style.color = ok === true ? '#86efac' : ok === false ? '#fca5a5' : '#e2e8f0';
  }

  function join(origin, code) {
    origin = String(origin || '').trim();
    if (!origin) return setStatus('Enter a host address', false);
    if (!/^https?:\/\//i.test(origin)) origin = 'http://' + origin;
    origin = origin.replace(/\/$/, '');
    setStatus('Connecting…');
    if (typeof io !== 'function') return setStatus('Socket not ready. Restart the app.', false);
    try { if (sock) sock.disconnect(); } catch (e) {}
    sock = io(origin, { path: '/quiz-socket', transports: ['websocket', 'polling'], timeout: 8000, reconnection: true });
    window._wifiSocket = sock;
    sock.on('connect', function () {
      setStatus('Connecting…');
      sock.emit('wifi:join', {
        code: (code || 'LAN').trim() || 'LAN',
        name: (window.DB && DB.currentUser && (DB.currentUser.fullName || DB.currentUser.username)) || 'Player',
        game: 'any'
      });
    });
    sock.on('wifi:joined', function (p) {
      var n = (p.players || []).length;
      setStatus(n > 1 ? 'Connected — ' + n + ' devices' : 'Connected', true);
      window._wifiMode = n > 1 ? 'together' : 'host';
    });
    sock.on('wifi:peer', function (p) {
      setStatus('Connected — ' + ((p && p.name) || 'a device') + ' joined', true);
      window._wifiMode = 'together';
    });
    sock.on('wifi:matched', function (p) {
      var names = ((p && p.players) || []).map(function (x) { return x.name; }).join(' & ');
      setStatus('Connected' + (names ? ' — ' + names : ''), true);
      window._wifiMode = 'together';
    });
    sock.on('wifi:peer-left', function () {
      setStatus('Connected — other device left', true);
    });
    sock.on('wifi:data', function (payload) {
      window.dispatchEvent(new CustomEvent('sevenk-wifi-data', { detail: payload || {} }));
      var st = document.getElementById('wifi-status');
      if (st) st.textContent = 'Connected — data from ' + ((payload && payload.from) || 'other device');
    });
    sock.on('wifi:move', function (payload) {
      window.dispatchEvent(new CustomEvent('sevenk-wifi-move', { detail: payload || {} }));
    });
    sock.on('connect_error', function () {
      setStatus('Could not connect. Same Wi‑Fi? Host app open?', false);
    });
    window.sevenkWifiSend = function (payload) {
      if (sock && sock.connected) sock.emit('wifi:move', payload || {});
    };
    try { localStorage.setItem('sevenk_saved_host', origin); } catch (e) {}
  }

  function mount() {
    if (document.getElementById('wifi-play-bar')) return;
    var bar = document.createElement('div');
    bar.id = 'wifi-play-bar';
    bar.style.cssText = 'position:fixed;bottom:52px;right:12px;z-index:900;background:#0f172a;color:#e2e8f0;border-radius:12px;padding:0.5rem 0.6rem;font-size:0.8rem;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:280px';
    bar.innerHTML =
      '<strong>Network connect</strong>' +
      '<div id="wifi-host-list" style="max-height:90px;overflow:auto;margin:0.3rem 0"></div>' +
      '<input id="wifi-host" placeholder="Host address" style="width:100%;padding:0.3rem;border-radius:6px;border:0;margin-bottom:0.25rem" />' +
      '<div style="display:flex;gap:0.3rem;flex-wrap:wrap">' +
      '<button type="button" id="btn-wifi-join" class="btn btn-sm btn-primary">Connect</button>' +
      '<button type="button" id="btn-wifi-host" class="btn btn-sm btn-success">I am host</button>' +
      '<button type="button" id="btn-wifi-shortcut" class="btn btn-sm btn-secondary">Save icon</button>' +
      '</div>' +
      '<p id="wifi-status" style="margin:0.35rem 0 0">Not connected</p>';
    document.body.appendChild(bar);

    document.getElementById('btn-wifi-host').onclick = function () {
      setStatus('Connecting…');
      join(location.origin, 'LAN');
    };
    document.getElementById('btn-wifi-join').onclick = function () {
      var host = (document.getElementById('wifi-host').value || '').trim();
      if (!host) return setStatus('Paste the host Wi‑Fi link first', false);
      setStatus('Connecting…');
      join(host, 'LAN');
    };
    document.getElementById('btn-wifi-shortcut').onclick = function () {
      var url = (document.getElementById('wifi-host').value || '').trim() || location.origin;
      if (!/^https?:\/\//i.test(url)) url = 'http://' + url;
      try { localStorage.setItem('sevenk_saved_host', url); } catch (e) {}
      var body = '[InternetShortcut]\r\nURL=' + url + '\r\n';
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([body], { type: 'text/plain' }));
      a.download = '7k Kid Host.url';
      a.click();
      setStatus('Icon saved. Next time open it — it connects if the host is on.', true);
    };

    // Landing Wi‑Fi button also starts a connection
    document.addEventListener('click', function (e) {
      if (e.target && e.target.id === 'btn-copy-lan') {
        setStatus('Connecting…');
        join(location.origin, 'LAN');
      }
    });

    refreshHosts();
    setInterval(refreshHosts, 3000);
    autoReconnect();
  }

  function refreshHosts() {
    var box = document.getElementById('wifi-host-list');
    if (!box) return;
    fetch('/api/network/hosts').then(function (r) { return r.json(); }).then(function (data) {
      var hosts = (data && data.hosts) || [];
      if (!hosts.length) { box.innerHTML = ''; return; }
      box.innerHTML = hosts.map(function (h) {
        return '<button type="button" class="btn btn-sm btn-outline" data-url="' + h.url + '" style="display:block;width:100%;margin:0.15rem 0;text-align:left">📡 ' +
          (h.name || '7k Kid Host') + '</button>';
      }).join('');
      box.querySelectorAll('[data-url]').forEach(function (btn) {
        btn.onclick = function () {
          document.getElementById('wifi-host').value = btn.getAttribute('data-url');
          setStatus('Connecting…');
          join(btn.getAttribute('data-url'), 'LAN');
        };
      });
    }).catch(function () {});
  }

  function autoReconnect() {
    var saved = '';
    try { saved = localStorage.getItem('sevenk_saved_host') || ''; } catch (e) {}
    if (!saved) return;
    fetch(saved + '/api/standalone/info', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) return;
      setStatus('Connecting…');
      join(saved, 'LAN');
    }).catch(function () {});
  }

  // Share spelling / quiz / game actions with the other device
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var map = [
      ['#btn-spelling-start', 'spelling-start'],
      ['#btn-spelling-next', 'spelling-next'],
      ['#btn-arena-join', 'quiz-join'],
      ['#btn-arena-submit', 'quiz-submit']
    ];
    for (var i = 0; i < map.length; i++) {
      if (t.closest(map[i][0]) && window.sevenkWifiSend) {
        window.sevenkWifiSend({ kind: map[i][1], at: Date.now() });
      }
    }
  }, true);

  window.addEventListener('sevenk-wifi-move', function (ev) {
    var d = ev.detail || {};
    var st = document.getElementById('wifi-status');
    if (st && d.kind) st.textContent = 'Connected — shared: ' + d.kind;
  });

  window.sevenkWifiJoin = join;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setTimeout(function () { if (window.sevenkWifiJoin) window.sevenkWifiJoin(location.origin, 'LAN'); }, 1500); // auto host join
})();

  window.addEventListener('sevenk-wifi-data', function (ev) {
    var d = ev.detail || {};
    if (d.kind === 'db-patch' && d.patch && window.DB) {
      Object.keys(d.patch).forEach(function (k) { DB[k] = d.patch[k]; });
      try { localStorage.setItem('sevenk_db', JSON.stringify(DB)); } catch (e) {}
    }
  });
  // Push local saves to the other device on the host link
  var _origSet = Storage.prototype.setItem;
  Storage.prototype.setItem = function (key, value) {
    _origSet.apply(this, arguments);
    if (key && String(key).indexOf('sevenk') === 0 && window.sevenkWifiSend && !window._wifiApplying) {
      try { window.sevenkWifiSend({ kind: 'storage', key: key, value: value }); } catch (e) {}
    }
  };
  window.addEventListener('sevenk-wifi-move', function (ev) {
    var d = ev.detail || {};
    if (d.kind === 'storage' && d.key) {
      window._wifiApplying = true;
      try { localStorage.setItem(d.key, d.value); } catch (e) {}
      window._wifiApplying = false;
    }
  });
