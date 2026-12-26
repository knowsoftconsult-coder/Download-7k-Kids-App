/**
 * 7k Kid Offline Edition – boot + UI for nearby link & offline status
 */
(function () {
  'use strict';

  function ensureBanner() {
    if (document.getElementById('offline-status-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'offline-status-bar';
    bar.innerHTML = [
      '<span id="offline-net-label">● Checking network…</span>',
      '<button type="button" id="btn-open-nearby" class="btn btn-sm btn-secondary">Nearby link</button>',
      '<button type="button" id="btn-offline-sync-now" class="btn btn-sm btn-primary">Sync now</button>'
    ].join(' ');
    bar.style.cssText = [
      'position:fixed', 'bottom:0', 'left:0', 'right:0', 'z-index:800',
      'display:flex', 'flex-wrap:wrap', 'gap:0.4rem', 'align-items:center',
      'justify-content:center', 'padding:0.45rem 0.6rem',
      'background:rgba(15,23,42,0.94)', 'color:#e2e8f0', 'font-size:0.85rem',
      'border-top:1px solid rgba(148,163,184,0.35)'
    ].join(';');
    document.body.appendChild(bar);

    const panel = document.createElement('div');
    panel.id = 'nearby-panel';
    panel.className = 'hidden';
    panel.style.cssText = 'position:fixed;z-index:801;left:50%;top:50%;transform:translate(-50%,-50%);width:min(96vw,420px);background:#fff;color:#0f172a;border-radius:16px;padding:1rem;box-shadow:0 20px 50px rgba(0,0,0,0.35)';
    panel.innerHTML = [
      '<h3 style="margin:0 0 0.5rem">📡 Nearby Parent / Friend</h3>',
      '<p class="hint" style="margin:0 0 0.6rem">Works on the same Wi‑Fi without internet. Share the host code, then paste the guest answer.</p>',
      '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.5rem">',
      '  <button type="button" class="btn btn-sm btn-success" id="btn-nearby-host">I am Host</button>',
      '  <button type="button" class="btn btn-sm btn-primary" id="btn-nearby-guest">I am Guest</button>',
      '  <button type="button" class="btn btn-sm btn-secondary" id="btn-nearby-share-progress">Share progress</button>',
      '  <button type="button" class="btn btn-sm btn-danger" id="btn-nearby-close">Close</button>',
      '</div>',
      '<label>Host code (copy to other device)</label>',
      '<textarea id="nearby-host-code" rows="3" style="width:100%;font-size:0.75rem"></textarea>',
      '<label style="margin-top:0.4rem;display:block">Guest answer</label>',
      '<textarea id="nearby-guest-code" rows="3" style="width:100%;font-size:0.75rem"></textarea>',
      '<div style="margin-top:0.45rem;display:flex;gap:0.4rem;flex-wrap:wrap">',
      '  <button type="button" class="btn btn-sm btn-primary" id="btn-nearby-accept-answer">Host: accept answer</button>',
      '  <button type="button" class="btn btn-sm btn-success" id="btn-nearby-make-answer">Guest: create answer</button>',
      '</div>',
      '<p id="nearby-status" class="hint" style="margin-top:0.5rem"></p>',
      '<p class="hint">Bluetooth: browsers cannot fully stream app data over classic Bluetooth. Use Wi‑Fi nearby link; native app shell can add Bluetooth later.</p>'
    ].join('');
    document.body.appendChild(panel);

    function setStatus(t) {
      const el = document.getElementById('nearby-status');
      if (el) el.textContent = t;
    }

    document.getElementById('btn-open-nearby').onclick = () => {
      panel.classList.toggle('hidden');
    };
    document.getElementById('btn-nearby-close').onclick = () => panel.classList.add('hidden');

    document.getElementById('btn-nearby-host').onclick = async () => {
      try {
        if (!window.OfflinePeer) return setStatus('Peer module missing');
        OfflinePeer.onStatus = setStatus;
        const code = await OfflinePeer.startHost();
        document.getElementById('nearby-host-code').value = code;
        setStatus('Host ready. Short ref: ' + OfflinePeer.shortCodeFromPayload(code));
      } catch (e) {
        setStatus(String(e.message || e));
      }
    };

    document.getElementById('btn-nearby-make-answer').onclick = async () => {
      try {
        const hostCode = document.getElementById('nearby-host-code').value.trim();
        if (!hostCode) return setStatus('Paste host code first');
        OfflinePeer.onStatus = setStatus;
        const answer = await OfflinePeer.joinAsGuest(hostCode);
        document.getElementById('nearby-guest-code').value = answer;
        setStatus('Answer created – send it back to the host device');
      } catch (e) {
        setStatus(String(e.message || e));
      }
    };

    document.getElementById('btn-nearby-accept-answer').onclick = async () => {
      try {
        const ans = document.getElementById('nearby-guest-code').value.trim();
        if (!ans) return setStatus('Paste guest answer');
        await OfflinePeer.acceptGuestAnswer(ans);
        setStatus('Linking…');
      } catch (e) {
        setStatus(String(e.message || e));
      }
    };

    document.getElementById('btn-nearby-share-progress').onclick = async () => {
      try {
        await OfflineSync.shareProgressToPeer();
        setStatus('Progress shared to nearby device');
      } catch (e) {
        setStatus(String(e.message || e));
      }
    };

    document.getElementById('btn-offline-sync-now').onclick = async () => {
      const r = await OfflineSync.flushCloud();
      updateNet();
      alert(navigator.onLine ? ('Sync finished. Flushed: ' + r.flushed) : 'Still offline – data kept on device');
    };
  }

  function updateNet() {
    const el = document.getElementById('offline-net-label');
    if (!el) return;
    if (navigator.onLine) {
      el.textContent = '● Online – cloud sync available';
      el.style.color = '#4ade80';
    } else {
      el.textContent = '● Offline – using on-device data';
      el.style.color = '#fbbf24';
    }
  }

  function registerSW() {
    // Standalone desktop: local server is the source of truth. SW caused broken buttons after offline.
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.getRegistrations().then(function (regs) {
      regs.forEach(function (r) { r.unregister(); });
    });
  }

  function boot() {
    ensureBanner();
    updateNet();
    window.addEventListener('online', updateNet);
    window.addEventListener('offline', updateNet);
    if (window.OfflineSync) OfflineSync.start();
    registerSW();

    // Prefetch competition seed into cache/IDB
    fetch('/competition-questions-seed.json')
      .then((r) => r.json())
      .then((seed) => {
        if (window.OfflineDB) OfflineDB.set('competition_seed', seed);
        try {
          const raw = localStorage.getItem('sevenk_kid_data_v1');
          const db = raw ? JSON.parse(raw) : {};
          if (!db.competitionQuestions || !db.competitionQuestions.length) {
            db.competitionQuestions = seed;
            localStorage.setItem('sevenk_kid_data_v1', JSON.stringify(db));
          }
        } catch (_) {}
      })
      .catch(() => {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
