/**
 * 7k Kid Offline – Sync engine
 * - Queues writes while offline
 * - Flushes to cloud API when online
 * - Can also exchange progress via OfflinePeer (nearby parent/friend)
 */
(function (global) {
  'use strict';

  const Sync = {
    cloudBase: '', // same origin by default
    flushing: false
  };

  function online() {
    return typeof navigator !== 'undefined' && navigator.onLine;
  }

  async function mirrorLocalAppState() {
    // Keep a copy of the legacy localStorage DB inside IndexedDB for durability
    try {
      const raw = localStorage.getItem('sevenk_kid_data_v1');
      if (raw && global.OfflineDB) {
        await OfflineDB.set('app_state_snapshot', JSON.parse(raw));
      }
    } catch (_) {}
  }

  async function restoreIfNeeded() {
    try {
      const existing = localStorage.getItem('sevenk_kid_data_v1');
      if (existing) return;
      if (!global.OfflineDB) return;
      const snap = await OfflineDB.get('app_state_snapshot', null);
      if (snap) localStorage.setItem('sevenk_kid_data_v1', JSON.stringify(snap));
    } catch (_) {}
  }

  async function queueMutation(type, body) {
    if (!global.OfflineDB) return;
    await OfflineDB.enqueueSync({ type, body, url: '/api/sync' });
    await mirrorLocalAppState();
  }

  async function flushCloud() {
    if (!online() || Sync.flushing || !global.OfflineDB) return { flushed: 0 };
    Sync.flushing = true;
    let flushed = 0;
    try {
      const pending = await OfflineDB.listPendingSync();
      const token = localStorage.getItem('sevenk_jwt');
      for (const item of pending) {
        try {
          const res = await fetch(item.url || '/api/sync', {
            method: 'POST',
            headers: Object.assign(
              { 'Content-Type': 'application/json' },
              token ? { Authorization: 'Bearer ' + token } : {}
            ),
            body: JSON.stringify(item.body || {})
          });
          if (res.ok || res.status === 503) {
            // 503 offline response from SW – keep pending
            if (res.status !== 503) {
              await OfflineDB.markSyncDone(item.id);
              flushed++;
            }
          }
        } catch (_) {
          break;
        }
      }
    } finally {
      Sync.flushing = false;
    }
    return { flushed };
  }

  /** Send current progress snapshot to a nearby parent/friend over WebRTC */
  async function shareProgressToPeer() {
    if (!global.OfflinePeer || !OfflinePeer.connected) throw new Error('No nearby device linked');
    let state = null;
    try {
      state = JSON.parse(localStorage.getItem('sevenk_kid_data_v1') || 'null');
    } catch (_) {}
    const msg = {
      type: 'progress_share',
      id: 'share_' + Date.now(),
      from: (state && state.currentUser && (state.currentUser.fullName || state.currentUser.username)) || 'Kid',
      at: new Date().toISOString(),
      // Only send a safe subset
      payload: {
        currentUser: state && state.currentUser ? {
          id: state.currentUser.id,
          role: state.currentUser.role,
          fullName: state.currentUser.fullName,
          username: state.currentUser.username,
          uniqueCode: state.currentUser.uniqueCode
        } : null,
        activities: (state && state.activities) || [],
        readingProgress: (state && state.readingProgress) || {},
        competitionSettings: (state && state.competitionSettings) || null
      }
    };
    OfflinePeer.send(msg);
    return msg;
  }

  function wirePeerReceive() {
    if (!global.OfflinePeer) return;
    OfflinePeer.onMessage = async function (data) {
      if (!data || !data.type) return;
      if (data.type === 'progress_share' && global.OfflineDB) {
        await OfflineDB.saveProgress('peer_' + (data.id || Date.now()), data.payload);
        const ev = new CustomEvent('7k-peer-progress', { detail: data });
        window.dispatchEvent(ev);
      }
    };
  }

  function start() {
    restoreIfNeeded();
    mirrorLocalAppState();
    wirePeerReceive();
    window.addEventListener('online', () => {
      flushCloud();
    });
    // periodic snapshot
    setInterval(mirrorLocalAppState, 30000);
    setInterval(flushCloud, 60000);
  }

  global.OfflineSync = {
    start,
    queueMutation,
    flushCloud,
    shareProgressToPeer,
    mirrorLocalAppState,
    restoreIfNeeded
  };
})(typeof window !== 'undefined' ? window : self);
