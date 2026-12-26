/**
 * User app:
 * - Remove Free Premium, Traffic & Security, Billing, Account from Admin.
 * - Parent can open library / spelling / videos / quiz tools without an admin login.
 */
(function () {
  'use strict';

  var BLOCKED = ['admin-free-sub', 'activity-monitor', 'admin-billing', 'admin-account'];
  var PARENT_TOOLS = [
    { panel: 'admin-books', label: 'Library Books' },
    { panel: 'admin-spelling', label: 'Spelling Lists' },
    { panel: 'admin-videos', label: 'Learning Videos' },
    { panel: 'admin-quiz-comp', label: 'Quiz Competition' },
    { panel: 'admin-music-skills', label: 'Music & Skills' },
    { panel: 'admin-add', label: 'Add Activity' }
  ];

  function hideBlocked() {
    BLOCKED.forEach(function (name) {
      document.querySelectorAll('.dash-tab[data-panel="' + name + '"]').forEach(function (el) {
        el.style.display = 'none';
      });
      var panel = document.getElementById('panel-' + name);
      if (panel) panel.style.display = 'none';
    });
  }

  function openTool(panelName) {
    hideBlocked();
    if (typeof showScreen === 'function') showScreen('screen-admin');
    document.querySelectorAll('#screen-admin .dash-tab').forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-panel') === panelName);
    });
    document.querySelectorAll('#screen-admin .panel').forEach(function (p) {
      p.classList.toggle('active', p.id === 'panel-' + panelName);
    });
    var note = document.getElementById('standalone-admin-note');
    if (!note) {
      var admin = document.getElementById('screen-admin');
      var dash = admin && (admin.querySelector('.dashboard') || admin);
      if (dash) {
        note = document.createElement('div');
        note.id = 'standalone-admin-note';
        note.style.cssText = 'margin:0.75rem;padding:0.65rem;border-radius:12px;background:#ECFDF5;border:1px solid #6EE7B7';
        note.innerHTML = '<strong>Parent tools.</strong> Upload books, spelling, and videos here. No separate admin login. <button type="button" class="btn btn-sm btn-secondary" id="btn-back-parent-tools">Back to Parent</button>';
        dash.insertBefore(note, dash.firstChild);
        document.getElementById('btn-back-parent-tools').onclick = function () {
          if (typeof showScreen === 'function') showScreen('screen-parent');
        };
      }
    }
  }

  function addParentTabs() {
    var tabs = document.querySelector('#screen-parent .dash-tabs');
    if (!tabs || document.getElementById('btn-parent-lib-books')) return;
    PARENT_TOOLS.forEach(function (tool) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dash-tab';
      btn.id = 'btn-parent-' + tool.panel;
      btn.textContent = tool.label;
      btn.onclick = function () { openTool(tool.panel); };
      tabs.appendChild(btn);
    });
  }

  function boot() {
    hideBlocked();
    addParentTabs();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setInterval(hideBlocked, 2000);
})();
