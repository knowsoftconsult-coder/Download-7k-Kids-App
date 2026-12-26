/**
 * 7k Kid Offline – Nearby peer link (Parent ↔ Kid, Friend ↔ Friend)
 *
 * Transport priority:
 *  1) Same Wi‑Fi / local network via WebRTC DataChannel + manual/QR signaling
 *  2) Optional Web Bluetooth (Chrome Android) for short pairing codes only
 *
 * True phone-to-phone Bluetooth data is limited in browsers; for production
 * native shells (Capacitor) can add classic Bluetooth. This module works fully
 * over local Wi‑Fi without the internet.
 */
(function (global) {
  'use strict';

  const Peer = {
    role: null, // 'host' | 'guest'
    pc: null,
    channel: null,
    localCode: null,
    onMessage: null,
    onStatus: null,
    connected: false
  };

  function status(msg) {
    if (typeof Peer.onStatus === 'function') Peer.onStatus(msg);
    console.log('[peer]', msg);
  }

  function iceServers() {
    // Empty ICE = host candidates only → works on same LAN without internet
    // Add public STUN only when online for wider NAT cases
    const list = [];
    if (navigator.onLine) {
      list.push({ urls: 'stun:stun.l.google.com:19302' });
    }
    return list;
  }

  function makePC() {
    const pc = new RTCPeerConnection({ iceServers: iceServers() });
    pc.onicecandidate = (e) => {
      if (!e.candidate && Peer._pendingOfferOrAnswer) {
        // gathering finished – signal payload is ready
      }
    };
    pc.onconnectionstatechange = () => {
      status('Connection: ' + pc.connectionState);
      Peer.connected = pc.connectionState === 'connected';
    };
    return pc;
  }

  function bindChannel(ch) {
    Peer.channel = ch;
    ch.onopen = () => {
      Peer.connected = true;
      status('Data channel open – nearby link ready');
    };
    ch.onclose = () => {
      Peer.connected = false;
      status('Data channel closed');
    };
    ch.onmessage = async (ev) => {
      let data = ev.data;
      try {
        data = JSON.parse(ev.data);
      } catch (_) {}
      if (global.OfflineDB && data && data.type) {
        try {
          await OfflineDB.putPeerMessage(data);
        } catch (_) {}
      }
      if (typeof Peer.onMessage === 'function') Peer.onMessage(data);
    };
  }

  /** Host (usually parent or kid inviting): create offer + short code payload */
  async function startHost() {
    Peer.role = 'host';
    Peer.pc = makePC();
    const ch = Peer.pc.createDataChannel('7k-nearby', { ordered: true });
    bindChannel(ch);
    const offer = await Peer.pc.createOffer();
    await Peer.pc.setLocalDescription(offer);
    await waitIce(Peer.pc);
    const payload = {
      v: 1,
      role: 'host',
      sdp: Peer.pc.localDescription
    };
    Peer.localCode = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    status('Share this pair code / QR with the other device');
    return Peer.localCode;
  }

  /** Guest: accept host payload, return answer payload to send back */
  async function joinAsGuest(hostPayloadB64) {
    Peer.role = 'guest';
    Peer.pc = makePC();
    Peer.pc.ondatachannel = (ev) => bindChannel(ev.channel);
    const host = JSON.parse(decodeURIComponent(escape(atob(hostPayloadB64.trim()))));
    await Peer.pc.setRemoteDescription(host.sdp);
    const answer = await Peer.pc.createAnswer();
    await Peer.pc.setLocalDescription(answer);
    await waitIce(Peer.pc);
    const payload = {
      v: 1,
      role: 'guest',
      sdp: Peer.pc.localDescription
    };
    return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  }

  /** Host finishes after receiving guest answer */
  async function acceptGuestAnswer(answerB64) {
    if (!Peer.pc) throw new Error('Start host first');
    const ans = JSON.parse(decodeURIComponent(escape(atob(answerB64.trim()))));
    await Peer.pc.setRemoteDescription(ans.sdp);
    status('Guest accepted – linking…');
  }

  function waitIce(pc, timeoutMs) {
    timeoutMs = timeoutMs || 2500;
    return new Promise((resolve) => {
      if (pc.iceGatheringState === 'complete') return resolve();
      const t = setTimeout(resolve, timeoutMs);
      pc.onicegatheringstatechange = () => {
        if (pc.iceGatheringState === 'complete') {
          clearTimeout(t);
          resolve();
        }
      };
    });
  }

  function send(obj) {
    if (!Peer.channel || Peer.channel.readyState !== 'open') {
      throw new Error('Nearby link not connected');
    }
    const payload = typeof obj === 'string' ? obj : JSON.stringify(obj);
    Peer.channel.send(payload);
  }

  /** Optional: broadcast a short pairing code over Web Bluetooth (Chrome Android) */
  async function advertiseBluetoothCode(codeShort) {
    if (!navigator.bluetooth) {
      status('Web Bluetooth not available on this browser');
      return false;
    }
    // Browsers cannot act as generic GATT servers in all environments.
    // We store a short code for manual entry and document native upgrade path.
    status('Bluetooth data channels need a native shell. Use Wi‑Fi QR pairing for now. Short code: ' + codeShort);
    return false;
  }

  function shortCodeFromPayload(b64) {
    // Human-friendly 6-char checksum for verbal/Bluetooth display
    let h = 0;
    for (let i = 0; i < b64.length; i++) h = (h * 31 + b64.charCodeAt(i)) >>> 0;
    return (h % 1000000).toString().padStart(6, '0');
  }

  function disconnect() {
    try {
      if (Peer.channel) Peer.channel.close();
      if (Peer.pc) Peer.pc.close();
    } catch (_) {}
    Peer.channel = null;
    Peer.pc = null;
    Peer.connected = false;
    status('Disconnected');
  }

  global.OfflinePeer = {
    startHost,
    joinAsGuest,
    acceptGuestAnswer,
    send,
    disconnect,
    advertiseBluetoothCode,
    shortCodeFromPayload,
    get connected() {
      return Peer.connected;
    },
    set onMessage(fn) {
      Peer.onMessage = fn;
    },
    set onStatus(fn) {
      Peer.onStatus = fn;
    }
  };
})(typeof window !== 'undefined' ? window : self);
