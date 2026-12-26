/**
 * Offline-stable standalone: keep buttons clickable without internet.
 * Local server on this PC is enough; internet is optional.
 */
(function () {
  'use strict';
  window.SEVENK_ENTRY = 'standalone-spa';
  window._premiumBlocked = false;

  function freeUI() {
    window._premiumBlocked = false;
    var ids = ['paywall-modal', 'login-security-modal', 'nearby-panel'];
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (id === 'nearby-panel' && !el.classList.contains('hidden')) return;
      el.style.display = 'none';
      el.classList.add('hidden');
      el.style.pointerEvents = 'none';
    });
  }

  function onNet() {
    freeUI();
    if (typeof window.runAccessGate === 'function') {
      // Policy already replaces this to always allow
    }
  }

  window.addEventListener('online', onNet);
  window.addEventListener('offline', onNet);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', freeUI);
  else freeUI();
  setInterval(freeUI, 2500);
})();
