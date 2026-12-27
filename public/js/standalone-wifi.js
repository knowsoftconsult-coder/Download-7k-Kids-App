/**
 * Network sockets only — old brown/dark "Network connect" bar REMOVED.
 * Multi-Client UI lives in multiclient.js (bottom-right).
 */
(function () {
  'use strict';

  window.showOfflineLanding = function () {};
  window.addEventListener('offline', function (e) { e.stopImmediatePropagation(); }, true);

  var sock = null;

  function join(origin, code) {
    origin = String(origin || '').trim();
    if (!origin) return;
    if (!/^https?:\/\//i.test(origin)) origin = 'http://' + origin;
    origin = origin.replace(/\/$/, '');
    if (typeof io !== 'function') return;
    try { if (sock) sock.disconnect(); } catch (e) {}
    sock = io(origin, { path: '/quiz-socket', transports: ['websocket', 'polling'], timeout: 8000, reconnection: true });
    window._wifiSocket = sock;
    sock.on('connect', function () {
      sock.emit('wifi:join', {
        code: (code || 'LAN').trim() || 'LAN',
        name: (window.DB && DB.currentUser && (DB.currentUser.fullName || DB.currentUser.username)) || 'Player',
        game: 'any'
      });
    });
    sock.on('wifi:joined', function (p) {
      window._wifiMode = ((p.players || []).length > 1) ? 'together' : 'host';
    });
    sock.on('wifi:peer', function () { window._wifiMode = 'together'; });
    sock.on('wifi:matched', function () { window._wifiMode = 'together'; });
    sock.on('wifi:data', function (payload) {
      window.dispatchEvent(new CustomEvent('sevenk-wifi-data', { detail: payload || {} }));
    });
    sock.on('wifi:move', function (payload) {
      window.dispatchEvent(new CustomEvent('sevenk-wifi-move', { detail: payload || {} }));
    });
    window.sevenkWifiSend = function (payload) {
      if (sock && sock.connected) sock.emit('wifi:move', payload || {});
    };
    try { localStorage.setItem('sevenk_saved_host', origin); } catch (e) {}
  }

  window.sevenkWifiJoin = join;

  function removeLegacyBars() {
    ['wifi-play-bar', 'standalone-lan-bar'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });
  }

  function boot() {
    removeLegacyBars();
    try {
      if (location.protocol === 'http:' || location.protocol === 'https:') {
        join(location.origin, 'LAN');
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setInterval(removeLegacyBars, 3000);
})();
