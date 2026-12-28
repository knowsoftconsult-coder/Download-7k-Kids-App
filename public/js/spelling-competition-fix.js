/**
 * Spelling helpers — do NOT replace core Start/End in app.js.
 * - Keep OSK usable
 * - Bridge submit results to competition shell
 * - Never force fullscreen
 */
(function () {
  'use strict';

  function ensureStartWorks() {
    var btn = document.getElementById('btn-spelling-start');
    if (!btn || btn.dataset.ucsBound) return;
    btn.dataset.ucsBound = '1';
    btn.addEventListener('click', function () {
      // If core handler left session stuck, reset and allow start
      try {
        if (btn.disabled) {
          btn.disabled = false;
        }
      } catch (e) {}
    }, true);
  }

  // Soften readonly: allow OSK; do not steal focus forever
  function softInput() {
    var input = document.getElementById('spelling-input');
    if (!input) return;
    // Keep readonly so mobile keyboard stays closed; OSK writes to value
    input.setAttribute('inputmode', 'none');
    input.setAttribute('autocomplete', 'off');
    // Remove aggressive blur handlers added elsewhere by cloning
  }

  document.addEventListener('click', function (ev) {
    if (!ev.target || ev.target.id !== 'btn-spelling-submit') return;
    setTimeout(function () {
      var status = document.getElementById('spelling-status');
      var input = document.getElementById('spelling-input');
      var word = (input && input.value) || '';
      var txt = (status && status.textContent) || '';
      var correct = /correct|well done|right|✓|nice/i.test(txt);
      var wrong = /wrong|try again|incorrect|✗|not quite/i.test(txt);
      if (!word && !correct && !wrong) return;
      window.dispatchEvent(new CustomEvent('7k-spelling-result', {
        detail: { word: word || 'word', correct: !!correct }
      }));
    }, 250);
  }, true);

  function init() {
    ensureStartWorks();
    softInput();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setTimeout(init, 800);
})();
