/**
 * Shared unlock logic (user app and admin app).
 * Code = mix of (Paystack reference OR admin machine code) + user machine code.
 */
(function () {
  'use strict';

  var TRIAL_MS = 48 * 60 * 60 * 1000;
  var YEAR_MS = 365 * 24 * 60 * 60 * 1000;
  var PAY_URL = 'https://paystack.shop/pay/pmbcd27kp6';
  var WA_URL = 'https://chat.whatsapp.com/LSUlMYFUt5198PHf0wEhcQ';
  var KEY_DEVICE = 'sevenk_device_id_v1';
  var KEY_TRIAL = 'sevenk_trial_started_v1';
  var KEY_LICENSE = 'sevenk_license_v1';
  var IS_ADMIN_APP = /[?&]admin=1\b/.test(location.search) || localStorage.getItem('sevenk_admin_app') === '1';
  fetch('/api/standalone/info').then(function (r) { return r.json(); }).then(function (info) {
    if (info && info.isAdmin) {
      IS_ADMIN_APP = true;
      localStorage.setItem('sevenk_admin_app', '1');
      document.title = '7k Kid Admin';
      showAdminMark();
      adminTools();
      stripAdminPrivileges();
    }
  }).catch(function () {});

  function deviceId() {
    var id = localStorage.getItem(KEY_DEVICE);
    if (id && id.length >= 8) return id;
    var seed = [
      navigator.userAgent || '',
      navigator.language || '',
      screen.width + 'x' + screen.height,
      String(screen.colorDepth || ''),
      (Intl.DateTimeFormat().resolvedOptions().timeZone || ''),
      String(navigator.hardwareConcurrency || '')
    ].join('|');
    var hash = 0;
    for (var i = 0; i < seed.length; i++) hash = ((hash << 5) - hash) + seed.charCodeAt(i) | 0;
    id = '7K-' + Math.abs(hash).toString(16).toUpperCase().padStart(6, '0').slice(0, 6)
      + '-' + Date.now().toString(36).toUpperCase().slice(-4);
    localStorage.setItem(KEY_DEVICE, id);
    return id;
  }

  function trialStart() {
    var t = Number(localStorage.getItem(KEY_TRIAL) || 0);
    if (!t) {
      t = Date.now();
      localStorage.setItem(KEY_TRIAL, String(t));
    }
    return t;
  }

  function license() {
    try { return JSON.parse(localStorage.getItem(KEY_LICENSE) || 'null'); } catch (e) { return null; }
  }

  function isLicensed() {
    var lic = license();
    if (!lic || !lic.until) return false;
    if (lic.device !== deviceId()) return false;
    return Date.now() < Number(lic.until);
  }

  function trialLeft() {
    return Math.max(0, trialStart() + TRIAL_MS - Date.now());
  }

  function allowed() {
    if (IS_ADMIN_APP) return true;
    return isLicensed() || trialLeft() > 0;
  }

  /** Same formula in user app and admin app. */
  function makeUnlockCode(userMachine, paymentRefOrAdminMachine) {
    var s = '7K-PAY-2026|' + String(userMachine || '').trim().toUpperCase()
      + '|' + String(paymentRefOrAdminMachine || '').trim().toUpperCase();
    var h = 0;
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i) | 0;
    return 'OK-' + Math.abs(h).toString(36).toUpperCase().slice(0, 10);
  }

  function unlockWith(referenceOrAdminCode) {
    var token = String(referenceOrAdminCode || '').trim();
    if (token.length < 4) return null;
    var id = deviceId();
    var code = makeUnlockCode(id, token);
    localStorage.setItem(KEY_LICENSE, JSON.stringify({
      device: id,
      token: token.toUpperCase(),
      code: code,
      until: Date.now() + YEAR_MS
    }));
    return code;
  }

  function panel() {
    if (IS_ADMIN_APP) return;
    var el = document.getElementById('sub-panel');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sub-panel';
      el.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.72);display:flex;align-items:center;justify-content:center;padding:1rem';
      el.innerHTML =
        '<div style="background:#fff;border-radius:16px;max-width:500px;width:100%;padding:1.4rem;color:#0f172a">' +
        '<h2 style="margin:0 0 .4rem">Support the developer</h2>' +
        '<p>Your <strong>48-hour free use</strong> on this device has ended. Please support the developer by purchasing the full package (<strong>₦50,000</strong>) for this device. One payment unlocks this machine for <strong>12 months</strong>.</p>' +
        '<p>After payment, enter the <strong>Paystack reference</strong> or the <strong>code from admin</strong>, then click <strong>I have paid</strong>. This app mixes that with your machine number and creates the unlock code for 12 months.</p>' +
        '<p class="hint">This device number (saved at install): <strong id="sub-device"></strong></p>' +
        '<button type="button" class="btn btn-success" id="btn-sub-pay" style="width:100%;margin:.35rem 0">Subscribe — open Paystack</button>' +
        '<button type="button" class="btn btn-secondary" id="btn-sub-wa" style="width:100%;margin:.15rem 0">WhatsApp admin for help</button>' +
        '<div class="form-group" style="margin-top:.7rem"><label>Paystack reference or admin code</label>' +
        '<input id="sub-ref" placeholder="Payment reference" style="width:100%;padding:.5rem" /></div>' +
        '<button type="button" class="btn btn-primary" id="btn-sub-paid" style="width:100%">I have paid — create unlock code</button>' +
        '<p id="sub-status" class="hint" style="margin-top:.4rem"></p>' +
        '<p id="sub-code-out" style="font-weight:700"></p>' +
        '</div>';
      document.body.appendChild(el);
      document.getElementById('btn-sub-pay').onclick = function () {
        window.open(PAY_URL, '_blank', 'noopener');
        document.getElementById('sub-status').textContent = 'Paystack opened. After payment, paste the reference and click I have paid.';
      };
      document.getElementById('btn-sub-wa').onclick = function () {
        var msg = encodeURIComponent('Hello admin, I paid for 7k Kid. Device number: ' + deviceId());
        window.open(WA_URL, '_blank', 'noopener');
      };
      document.getElementById('btn-sub-paid').onclick = function () {
        var code = unlockWith(document.getElementById('sub-ref').value);
        if (code) {
          document.getElementById('sub-code-out').textContent = 'Unlock code created: ' + code;
          document.getElementById('sub-status').textContent = 'This device is unlocked for 12 months.';
          setTimeout(function () { el.style.display = 'none'; }, 1200);
        } else {
          document.getElementById('sub-status').textContent = 'Enter the Paystack reference (at least 4 characters).';
        }
      };
    }
    var dev = document.getElementById('sub-device');
    if (dev) dev.textContent = deviceId();
    el.style.display = allowed() ? 'none' : 'flex';
  }

  function stripAdminPrivileges() {
    if (!IS_ADMIN_APP) return;
    var hidePanels = ['admin-free-sub', 'admin-billing', 'admin-account', 'users', 'backup-a', 'activity-monitor'];
    hidePanels.forEach(function (name) {
      var tab = document.querySelector('.dash-tab[data-panel="' + name + '"]');
      if (tab) tab.style.display = 'none';
      var panel = document.getElementById('panel-' + name);
      if (panel) panel.style.display = 'none';
    });
    // No Paystack, payment, or premium controls in the admin app
    document.querySelectorAll('a[href*="paystack"], #btn-landing-support, #btn-enrol-paystack, #btn-paystack-support, #btn-parent-support, #screen-payment, #screen-enrol-support').forEach(function (el) {
      el.style.display = 'none';
    });
    document.querySelectorAll('[id*="premium"], [id*="paywall"], [id*="billing"]').forEach(function (el) {
      if (el.id === 'admin-unlock-card') return;
      if (el.closest && el.closest('#screen-admin')) el.style.display = 'none';
    });
    // Open on Library Books
    var books = document.querySelector('#screen-admin .dash-tab[data-panel="admin-books"]');
    if (books) books.click();
  }

  function showAdminMark() {
    if (document.getElementById('admin-app-banner')) return;
    var b = document.createElement('div');
    b.id = 'admin-app-banner';
    b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:30000;background:#7c2d12;color:#fff;text-align:center;padding:0.45rem;font-weight:700';
    b.textContent = '7k KID ADMIN — content tools + unlock codes. Not the family app.';
    document.body.appendChild(b);
    document.body.style.paddingTop = '2.2rem';
  }

  function adminTools() {
    if (!IS_ADMIN_APP) return;
    stripAdminPrivileges();
    if (document.getElementById('admin-unlock-card')) return;
    var card = document.createElement('div');
    card.id = 'admin-unlock-card';
    card.style.cssText = 'position:fixed;bottom:12px;left:12px;z-index:20000;background:#fff;color:#0f172a;border-radius:14px;padding:0.8rem;width:min(92vw,380px);box-shadow:0 12px 40px rgba(0,0,0,.3)';
    card.innerHTML =
      '<strong>Admin — create unlock code</strong>' +
      '<p class="hint" style="margin:.3rem 0">Mix Paystack reference <em>or</em> this admin machine code with the user machine number.</p>' +
      '<p class="hint">Your admin machine: <strong id="admin-machine"></strong></p>' +
      '<input id="adm-user-machine" placeholder="User machine number" style="width:100%;margin:.2rem 0;padding:.4rem" />' +
      '<input id="adm-ref" placeholder="Paystack reference OR leave blank to use admin machine" style="width:100%;margin:.2rem 0;padding:.4rem" />' +
      '<button type="button" class="btn btn-sm btn-primary" id="btn-adm-make">Generate unlock code</button>' +
      '<p id="adm-out" style="font-weight:700;margin:.4rem 0 0"></p>';
    document.body.appendChild(card);
    document.getElementById('admin-machine').textContent = deviceId();
    document.getElementById('btn-adm-make').onclick = function () {
      var userM = document.getElementById('adm-user-machine').value;
      var ref = document.getElementById('adm-ref').value.trim();
      var token = ref || deviceId();
      if (!userM || token.length < 4) {
        document.getElementById('adm-out').textContent = 'Enter the user machine number.';
        return;
      }
      document.getElementById('adm-out').textContent = makeUnlockCode(userM, token);
    };
  }

  window.sevenkLicense = {
    deviceId: deviceId,
    makeUnlockCode: makeUnlockCode,
    allowed: allowed,
    isAdminApp: IS_ADMIN_APP
  };

  
  function showTrialEndingSoon() {
    if (IS_ADMIN_APP) return;
    if (isLicensed()) return;
    var left = trialLeft();
    var TWELVE = 12 * 60 * 60 * 1000;
    if (left <= 0 || left > TWELVE) {
      var old = document.getElementById('trial-ending-soon');
      if (old && old.parentNode) old.parentNode.removeChild(old);
      return;
    }
    if (document.getElementById('trial-ending-soon')) return;
    var hours = Math.max(1, Math.ceil(left / (60 * 60 * 1000)));
    var bar = document.createElement('div');
    bar.id = 'trial-ending-soon';
    bar.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:35000;background:linear-gradient(90deg,#b45309,#d97706);color:#fff;padding:0.55rem 0.75rem;display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;justify-content:center;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.2)';
    bar.innerHTML = '<span>⏳ Your free trial ends in about <strong>' + hours + ' hour' + (hours === 1 ? '' : 's') + '</strong>. Subscribe to keep learning on this device.</span>' +
      '<button type="button" class="btn btn-sm" id="btn-trial-subscribe" style="background:#fff;color:#9a3412;font-weight:800;border:none;padding:0.35rem 0.75rem;border-radius:999px;cursor:pointer">Subscribe</button>' +
      '<button type="button" class="btn btn-sm" id="btn-trial-dismiss" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.5);padding:0.3rem 0.6rem;border-radius:999px;cursor:pointer">Dismiss</button>';
    document.body.appendChild(bar);
    document.body.style.paddingTop = (parseInt(document.body.style.paddingTop || '0', 10) + 48) + 'px';
    document.getElementById('btn-trial-subscribe').onclick = function () {
      try {
        var pay = document.getElementById('btn-parent-subscribe-premium') || document.getElementById('btn-paywall-subscribe') || document.getElementById('btn-landing-support');
        if (pay) pay.click();
        else if (typeof showPaywall === 'function') showPaywall({ allowed: false, trialActive: false });
        else window.open('https://paystack.shop/pay/pmbcd27kp6', '_blank');
      } catch (e) {
        window.open('https://paystack.shop/pay/pmbcd27kp6', '_blank');
      }
    };
    document.getElementById('btn-trial-dismiss').onclick = function () {
      if (bar.parentNode) bar.parentNode.removeChild(bar);
    };
  }

  trialStart();
  try { showTrialEndingSoon(); setInterval(showTrialEndingSoon, 60 * 1000); } catch (e) {}
  function boot() {
    adminTools();
    if (!allowed()) panel();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setInterval(function () {
    if (IS_ADMIN_APP) stripAdminPrivileges();
    else if (!allowed()) panel();
  }, 2000);
})();
