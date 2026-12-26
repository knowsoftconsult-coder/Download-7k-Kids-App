/**
 * Standalone: always open login from the landing Login button.
 * Works offline. Does not block other buttons.
 */
(function () {
  'use strict';
  window.SEVENK_ENTRY = 'standalone-spa';
  window.API_BASE = '';

  function showAuthCard(tab) {
    tab = tab || 'login';
    var actions = document.querySelector('.landing-actions');
    if (actions) actions.classList.add('hidden');
    var narr = document.querySelector('.narrative-card');
    if (narr) narr.classList.add('hidden');
    var logo = document.querySelector('.logo-area-float');
    if (logo) logo.classList.add('hidden');
    var card = document.getElementById('auth-card');
    if (card) {
      card.classList.remove('hidden');
      card.style.display = 'block';
      card.style.pointerEvents = 'auto';
      try { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
    }
    document.querySelectorAll('#auth-card .tab').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-tab') === tab);
    });
    var formId = tab === 'register' ? 'form-register' : 'form-login';
    document.querySelectorAll('#auth-card .form-panel').forEach(function (panel) {
      panel.classList.toggle('active', panel.id === formId);
    });
  }
  window.standaloneShowAuth = showAuthCard;

  // Capture-phase: fires even if something else tries to stop the click
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#btn-go-login-landing') || t.id === 'btn-go-login-landing') {
      e.preventDefault();
      showAuthCard('login');
    }
    if (t.closest('#btn-enrol-kid') || t.id === 'btn-enrol-kid') {
      e.preventDefault();
      showAuthCard('register');
    }
  }, true);

  function wire() {
    var btn = document.getElementById('btn-go-login-landing');
    if (btn) btn.onclick = function (e) { e.preventDefault(); showAuthCard('login'); };
    var enrol = document.getElementById('btn-enrol-kid');
    if (enrol) enrol.onclick = function (e) { e.preventDefault(); showAuthCard('register'); };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
  window.addEventListener('load', wire);
})();
