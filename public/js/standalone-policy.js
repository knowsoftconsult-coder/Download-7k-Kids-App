/**
 * Standalone policy:
 * - No subscription / trial timeout for kids
 * - Parent can use Admin features (same device)
 * - Parent ↔ kid linking helpers on same device + Wi‑Fi
 */
(function () {
  'use strict';

  window.SEVENK_STANDALONE = true;
  window._premiumBlocked = false;
  window._accessStatus = {
    allowed: true,
    premium: true,
    trialActive: true,
    standalone: true,
    priceLabel: 'Standalone – unlimited'
  };

  function forceHidePaywall() {
    var m = document.getElementById('paywall-modal');
    if (m) { m.style.display = 'none'; m.classList.add('hidden'); m.style.pointerEvents = 'none'; }
    var s = document.getElementById('login-security-modal');
    if (s && s.style.display !== 'flex') { s.style.display = 'none'; s.style.pointerEvents = 'none'; }
  }
  function unlockAll() {
    forceHidePaywall();
    window._premiumBlocked = false;
    window._accessStatus = window._accessStatus || {};
    window._accessStatus.allowed = true;
    window._accessStatus.premium = true;
    window._accessStatus.trialActive = true;
    const modal = document.getElementById('paywall-modal');
    if (modal) {
      modal.style.display = 'none';
      modal.classList.add('hidden');
    }
  }

  function patchGates() {
    unlockAll();
    window.ensureTrialStarted = async function () {
      return { ok: true, trialActive: true, premium: true, standalone: true };
    };
    window.fetchAccessStatus = async function () {
      unlockAll();
      return window._accessStatus;
    };
    window.runAccessGate = async function () {
      unlockAll();
      return window._accessStatus;
    };
    window.showPaywall = function () {
      unlockAll();
    };
    window.hidePaywall = function () {
      unlockAll();
    };
    window.isLearningRewardsBlocked = function () {
      return false;
    };
    window.guardLearningOrRewards = function () {
      return true;
    };
    window.showSubscriptionPaymentFallback = function () {};
  }

  function ensureParentAdminButton() {
    const parentScreen = document.getElementById('screen-parent');
    if (!parentScreen || document.getElementById('btn-standalone-open-admin')) return;
    const bar = document.createElement('div');
    bar.id = 'standalone-parent-admin-bar';
    bar.style.cssText =
      'margin:0.75rem;padding:0.75rem;border-radius:12px;background:linear-gradient(180deg,#EEF2FF,#E0E7FF);border:1px solid #A5B4FC';
    bar.innerHTML =
      '<strong>Standalone:</strong> Parent can also open Admin on this device. ' +
      '<button type="button" class="btn btn-sm btn-primary" id="btn-standalone-open-admin">Open Admin panel</button> ' +
      '<button type="button" class="btn btn-sm btn-secondary" id="btn-standalone-open-kid">Switch to Kid view</button>';
    const dash = parentScreen.querySelector('.dashboard') || parentScreen;
    dash.insertBefore(bar, dash.firstChild);

    document.getElementById('btn-standalone-open-admin').onclick = function () {
      if (typeof renderAdminDashboard === 'function') {
        try {
          renderAdminDashboard();
        } catch (_) {}
      }
      if (typeof showScreen === 'function') showScreen('screen-admin');
    };
    document.getElementById('btn-standalone-open-kid').onclick = function () {
      if (typeof renderKidDashboard === 'function') {
        try {
          renderKidDashboard();
        } catch (_) {}
      }
      if (typeof showScreen === 'function') showScreen('screen-kid');
    };
  }

  function ensureFamilyLinkBox() {
    const parentScreen = document.getElementById('screen-parent');
    if (!parentScreen || document.getElementById('standalone-family-link')) return;
    const box = document.createElement('div');
    box.id = 'standalone-family-link';
    box.className = 'withdraw-box';
    box.style.margin = '0.75rem';
    box.innerHTML =
      '<h3 style="margin:0 0 0.4rem">🔗 Link child on this device / Wi‑Fi</h3>' +
      '<p class="hint">Enter the kid unique code (demo kid code: <strong>KID-123456</strong> or <strong>123456</strong>). Works on the same PC or when parent opens this app from another device on the same Wi‑Fi.</p>' +
      '<div class="form-row" style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:end">' +
      '<div class="form-group" style="margin:0;flex:1;min-width:140px"><label>Kid unique code</label>' +
      '<input type="text" id="standalone-link-code" placeholder="KID-123456" /></div>' +
      '<button type="button" class="btn btn-primary" id="btn-standalone-link-kid">Link child</button></div>' +
      '<p id="standalone-link-status" class="hint" style="margin-top:0.4rem"></p>';
    const dash = parentScreen.querySelector('.dashboard') || parentScreen;
    dash.insertBefore(box, dash.firstChild);

    document.getElementById('btn-standalone-link-kid').onclick = async function () {
      const status = document.getElementById('standalone-link-status');
      const code = (document.getElementById('standalone-link-code') || {}).value || '';
      const token = localStorage.getItem('sevenk_jwt');
      if (!token) {
        status.textContent = 'Sign in as parent first.';
        return;
      }
      status.textContent = 'Linking…';
      try {
        const res = await fetch('/api/parent/link-kid', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token
          },
          body: JSON.stringify({ code: code.trim() })
        });
        const data = await res.json().catch(function () {
          return {};
        });
        if (!res.ok) {
          status.textContent = data.error || 'Could not link';
          return;
        }
        status.textContent =
          'Linked: ' +
          ((data.kid && (data.kid.fullName || data.kid.username)) || 'child') +
          '. Refresh parent dashboard if needed.';
        if (typeof syncFamilyFromServer === 'function') {
          try {
            await syncFamilyFromServer();
          } catch (_) {}
        }
        if (typeof renderParentDashboard === 'function') {
          try {
            renderParentDashboard();
          } catch (_) {}
        }
      } catch (e) {
        status.textContent = 'Network error – is the local server running?';
      }
    };
  }

  function ensureAdminParentNote() {
    const admin = document.getElementById('screen-admin');
    if (!admin || document.getElementById('standalone-admin-note')) return;
    const note = document.createElement('div');
    note.id = 'standalone-admin-note';
    note.style.cssText =
      'margin:0.75rem;padding:0.65rem;border-radius:12px;background:#ECFDF5;border:1px solid #6EE7B7';
    note.innerHTML =
      '<strong>Standalone:</strong> No subscription timer. Parents signed in on this device can use Admin. ' +
      '<button type="button" class="btn btn-sm btn-secondary" id="btn-standalone-back-parent">Back to Parent</button>';
    const dash = admin.querySelector('.dashboard') || admin;
    dash.insertBefore(note, dash.firstChild);
    document.getElementById('btn-standalone-back-parent').onclick = function () {
      if (typeof renderParentDashboard === 'function') {
        try {
          renderParentDashboard();
        } catch (_) {}
      }
      if (typeof showScreen === 'function') showScreen('screen-parent');
    };
  }

  function onScreenChange() {
    unlockAll();
    const active = document.querySelector('.screen.active')?.id || '';
    if (active === 'screen-parent') {
      ensureParentAdminButton();
      ensureFamilyLinkBox();
    }
    if (active === 'screen-admin') ensureAdminParentNote();
  }

  // Observe screen switches
  function boot() {
    patchGates();
    onScreenChange();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () {
    patchGates();
    onScreenChange();
  });
})();
