/**
 * Clear any stuck Wi‑Fi / duo competition so solo modes always work.
 */
(function () {
  'use strict';

  function clearAll(reason) {
    try { window._7kDuoSession = null; } catch (e) {}
    try { window._7kLastSpellKey = null; } catch (e) {}
    try { window._7kLastSpellPollSig = null; } catch (e) {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    try {
      var hud = document.getElementById('duo-session-hud');
      if (hud) hud.style.display = 'none';
    } catch (e) {}
    try {
      var shell = document.getElementById('unified-comp-shell');
      if (shell) shell.classList.add('hidden');
    } catch (e) {}
    document.querySelectorAll('#ucs-invite-wait, .ucs-incoming, #wifi-comp-wait, [id^="ucs-in-inv-"], [id^="activity-invite-dialog-"]').forEach(function (el) {
      try { el.remove(); } catch (e) {}
    });
    var token = localStorage.getItem('sevenk_jwt');
    if (token) {
      fetch('/api/activity-invites/cleanup', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token }
      }).catch(function () {});
      // End active session if any
      fetch('/api/activity-session', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store'
      }).then(function (r) { return r.json(); }).then(function (d) {
        if (d && d.session && d.session.id) {
          return fetch('/api/activity-session/end', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ sessionId: d.session.id })
          });
        }
      }).catch(function () {});
    }
    var st = document.getElementById('spelling-status');
    if (st) st.textContent = 'All competitions cleared. You can play solo or vs computer.';
    console.log('[7k] competitions cleared', reason || '');
  }

  window._7kClearAllCompetitions = clearAll;

  function ensureBtn() {
    var host =
      document.getElementById('btn-spelling-end')?.parentElement ||
      document.querySelector('#books-view-spelling .btn-row') ||
      document.querySelector('#books-view-spelling');
    if (!host || document.getElementById('btn-clear-all-competitions')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.id = 'btn-clear-all-competitions';
    b.className = 'btn btn-sm btn-warning';
    b.textContent = '🧹 Clear competitions';
    b.title = 'Cancel invites and stuck multiplayer so solo works again';
    b.style.marginLeft = '6px';
    b.onclick = function () {
      clearAll('user');
      alert('Competitions and invites cleared. Spelling/games work in solo mode again.');
    };
    host.appendChild(b);
  }

  // On every load, clear stale duo so Start is never blocked
  try {
    if (window._7kDuoSession && window._7kDuoSession.status !== 'playing') {
      window._7kDuoSession = null;
    }
  } catch (e) {}

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      ensureBtn();
      clearAll('boot');
    });
  } else {
    ensureBtn();
    clearAll('boot');
  }
  setTimeout(ensureBtn, 1500);
})();
