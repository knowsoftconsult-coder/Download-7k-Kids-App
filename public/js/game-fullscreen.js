/**
 * 7k Kid – Universal full-screen mode for games & activities
 * Covers: Chess, Memory, Scrabble, Triangle, Pattern, Classic Puzzle,
 *         Spelling, Quiz Arena, Drawing Pad, Math Board
 * Buttons stay clickable. Escape or "Exit full" leaves full-screen.
 */
(function universalGameFullscreen() {
  'use strict';

  var FS_CLASS = 'game-fs';
  var TARGETS = [
    { id: 'game-chess', toolbar: '.game-toolbar', label: 'Chess' },
    { id: 'game-memory', toolbar: '.game-toolbar', label: 'Memory' },
    { id: 'game-math-spin', toolbar: '.game-toolbar', label: 'Math Spin' },
    { id: 'game-scrabble', toolbar: '.game-toolbar', label: 'Scrabble' },
    { id: 'game-triangle', toolbar: '.game-toolbar', label: 'Triangle' },
    { id: 'game-pattern', toolbar: '.game-toolbar', label: 'Pattern' },
    { id: 'classic-puzzle-wrap', toolbar: '.game-toolbar', label: 'Puzzle' },
    { id: 'books-view-spelling', toolbar: null, label: 'Spelling', injectToolbar: true },
    { id: 'panel-arena', toolbar: null, label: 'Quiz Arena', injectToolbar: true },
    { id: 'arena-play', toolbar: null, label: 'Quiz', injectToolbar: true },
    { id: 'panel-draw', toolbar: null, label: 'Drawing', injectToolbar: true },
    { id: 'panel-math-board', toolbar: null, label: 'Math Board', injectToolbar: true }
  ];

  function isFs(el) {
    return el && el.classList.contains(FS_CLASS);
  }

  function enterFs(wrap) {
    if (!wrap) return;
    document.querySelectorAll('.' + FS_CLASS).forEach(function (el) {
      if (el !== wrap) leaveFs(el);
    });
    wrap.classList.add(FS_CLASS);
    wrap.classList.remove('hidden');
    document.body.classList.add('game-fs-active');
    document.body.style.overflow = 'hidden';
    updateBtn(wrap, true);
    try {
      var req = wrap.requestFullscreen || wrap.webkitRequestFullscreen || wrap.msRequestFullscreen;
      if (req && !document.fullscreenElement) {
        req.call(wrap).catch(function () {});
      }
    } catch (e) {}
    setTimeout(function () {
      try { window.dispatchEvent(new Event('resize')); } catch (e) {}
    }, 80);
  }

  function leaveFs(wrap) {
    if (!wrap) return;
    wrap.classList.remove(FS_CLASS);
    document.body.classList.remove('game-fs-active');
    document.body.style.overflow = '';
    updateBtn(wrap, false);
    try {
      if (document.fullscreenElement) {
        var exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
        if (exit) exit.call(document);
      }
    } catch (e) {}
  }

  function toggleFs(wrap) {
    if (isFs(wrap)) leaveFs(wrap);
    else enterFs(wrap);
  }

  function updateBtn(wrap, on) {
    wrap.querySelectorAll('.btn-game-fs').forEach(function (btn) {
      btn.textContent = on ? '⛶ Exit full' : '⛶ Full screen';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function makeButton(wrap) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm btn-secondary btn-game-fs';
    btn.textContent = '⛶ Full screen';
    btn.title = 'Expand to full screen (Esc to exit)';
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      toggleFs(wrap);
    });
    return btn;
  }

  function ensureButton(spec) {
    var wrap = document.getElementById(spec.id);
    if (!wrap) return;
    // Only one Full screen button — never inject a second
    if (wrap.querySelector('.btn-game-fs')) return;
    if (spec.id === 'books-view-spelling' || spec.id === 'spelling-play-area') {
      // Spelling already has its own chrome; only inject if truly missing
      if (document.querySelector('#books-view-spelling .btn-game-fs')) return;
    }

    var toolbar = spec.toolbar ? wrap.querySelector(spec.toolbar) : null;
    if (!toolbar && spec.injectToolbar) {
      toolbar = document.createElement('div');
      toolbar.className = 'game-toolbar game-toolbar-fs-injected';
      toolbar.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center;margin-bottom:0.6rem';
      var title = document.createElement('strong');
      title.textContent = (spec.label || 'Activity') + ' ';
      toolbar.appendChild(title);
      wrap.insertBefore(toolbar, wrap.firstChild);
    }
    if (!toolbar) {
      toolbar = document.createElement('div');
      toolbar.className = 'game-toolbar game-toolbar-fs-injected';
      toolbar.style.cssText = 'display:flex;justify-content:flex-end;margin-bottom:0.5rem';
      wrap.insertBefore(toolbar, wrap.firstChild);
    }
    toolbar.appendChild(makeButton(wrap));
  }

  function init() {
    TARGETS.forEach(ensureButton);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.' + FS_CLASS).forEach(leaveFs);
      }
    });

    var observer = new MutationObserver(function () {
      TARGETS.forEach(ensureButton);
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
