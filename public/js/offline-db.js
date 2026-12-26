/**
 * 7k Kid Offline – IndexedDB local store (device-first data)
 * Stores users, activities, progress, quiz seeds, peer messages, sync queue.
 */
(function (global) {
  'use strict';
  const DB_NAME = 'sevenk_kid_offline_v1';
  const DB_VER = 1;
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
        if (!db.objectStoreNames.contains('syncQueue')) {
          const s = db.createObjectStore('syncQueue', { keyPath: 'id', autoIncrement: true });
          s.createIndex('byStatus', 'status');
        }
        if (!db.objectStoreNames.contains('peerInbox')) {
          db.createObjectStore('peerInbox', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('progress')) {
          db.createObjectStore('progress', { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  function tx(store, mode, fn) {
    return openDB().then(
      (db) =>
        new Promise((resolve, reject) => {
          const t = db.transaction(store, mode);
          const s = t.objectStore(store);
          const result = fn(s);
          t.oncomplete = () => resolve(result);
          t.onerror = () => reject(t.error);
        })
    );
  }

  const OfflineDB = {
    async get(key, fallback) {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const r = db.transaction('kv').objectStore('kv').get(key);
        r.onsuccess = () => resolve(r.result === undefined ? fallback : r.result);
        r.onerror = () => reject(r.error);
      });
    },
    async set(key, value) {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const r = db.transaction('kv', 'readwrite').objectStore('kv').put(value, key);
        r.onsuccess = () => resolve(true);
        r.onerror = () => reject(r.error);
      });
    },
    async enqueueSync(item) {
      const row = Object.assign({ status: 'pending', createdAt: Date.now() }, item);
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const r = db.transaction('syncQueue', 'readwrite').objectStore('syncQueue').add(row);
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      });
    },
    async listPendingSync() {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const r = db.transaction('syncQueue').objectStore('syncQueue').getAll();
        r.onsuccess = () => resolve((r.result || []).filter((x) => x.status === 'pending'));
        r.onerror = () => reject(r.error);
      });
    },
    async markSyncDone(id) {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const store = db.transaction('syncQueue', 'readwrite').objectStore('syncQueue');
        const g = store.get(id);
        g.onsuccess = () => {
          const row = g.result;
          if (!row) return resolve(false);
          row.status = 'done';
          store.put(row);
          resolve(true);
        };
        g.onerror = () => reject(g.error);
      });
    },
    async saveProgress(key, data) {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const r = db.transaction('progress', 'readwrite').objectStore('progress').put({ key, data, updatedAt: Date.now() });
        r.onsuccess = () => resolve(true);
        r.onerror = () => reject(r.error);
      });
    },
    async getProgress(key) {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const r = db.transaction('progress').objectStore('progress').get(key);
        r.onsuccess = () => resolve(r.result ? r.result.data : null);
        r.onerror = () => reject(r.error);
      });
    },
    async putPeerMessage(msg) {
      const db = await openDB();
      const row = Object.assign({ id: msg.id || 'pm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7), receivedAt: Date.now() }, msg);
      return new Promise((resolve, reject) => {
        const r = db.transaction('peerInbox', 'readwrite').objectStore('peerInbox').put(row);
        r.onsuccess = () => resolve(row);
        r.onerror = () => reject(r.error);
      });
    },
    async listPeerMessages() {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const r = db.transaction('peerInbox').objectStore('peerInbox').getAll();
        r.onsuccess = () => resolve(r.result || []);
        r.onerror = () => reject(r.error);
      });
    }
  };

  global.OfflineDB = OfflineDB;
})(typeof window !== 'undefined' ? window : self);
