/**
 * Shared game board over Wi‑Fi / activity session.
 * Chess (and other games) publish full board state so both screens match.
 */
(function () {
  'use strict';

  function sock() {
    return window._wifiSocket || window._arenaSocket || null;
  }

  function token() {
    return localStorage.getItem('sevenk_jwt') || '';
  }

  function sessionId() {
    var s = window._7kDuoSession;
    return s && s.id ? s.id : null;
  }

  function meId() {
    try { return String(DB.currentUser && DB.currentUser.id || ''); } catch (e) { return ''; }
  }

  /** Push board snapshot to host so the opponent receives activity:board */
  window._7kPushGameBoard = async function (boardState, extra) {
    extra = extra || {};
    var sid = sessionId();
    if (!sid || !token()) {
      // fallback: raw wifi move
      try {
        if (typeof window.sevenkWifiSend === 'function') {
          window.sevenkWifiSend({ type: 'board', boardState: boardState, extra: extra });
        }
      } catch (e) {}
      return null;
    }
    try {
      var res = await fetch('/api/activity-session/board', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
        body: JSON.stringify({
          sessionId: sid,
          boardState: boardState,
          turnPlayerId: extra.turnPlayerId,
          lastMove: extra.lastMove,
          scores: extra.scores,
          status: extra.status,
          winnerId: extra.winnerId,
          winnerName: extra.winnerName,
          strictTurn: !!extra.strictTurn
        })
      });
      return await res.json().catch(function () { return {}; });
    } catch (e) {
      return null;
    }
  };

  function applyChessBoard(state) {
    if (!state || !state.board) return;
    try {
      // chess is module-scoped in app.js — use global bridge
      if (typeof window._7kApplyChessState === 'function') {
        window._7kApplyChessState(state);
      }
    } catch (e) { console.warn('apply chess', e); }
  }

  function applyScrabbleBoard(state) {
    try {
      if (typeof window._7kApplyScrabbleState === 'function') {
        window._7kApplyScrabbleState(state);
      }
    } catch (e) { console.warn('apply scrabble', e); }
  }

  function onBoardPayload(p) {
    if (!p) return;
    // Ignore our own echo
    if (p.by && String(p.by) === meId()) return;
    if (window._7kDuoSession && p.sessionId && String(p.sessionId) !== String(window._7kDuoSession.id)) {
      // still allow if no session yet
    }
    if (window._7kDuoSession && p.sessionId) {
      window._7kDuoSession.boardState = p.boardState;
      if (p.turnPlayerId) window._7kDuoSession.turnPlayerId = p.turnPlayerId;
      if (p.scores) window._7kDuoSession.scores = p.scores;
      if (p.lastMove) window._7kDuoSession.lastMove = p.lastMove;
      if (p.status) window._7kDuoSession.status = p.status;
    }
    var type = (p.activityType || (window._7kDuoSession && window._7kDuoSession.activityType) || '').toLowerCase();
    if (type === 'chess' || type === 'game') applyChessBoard(p.boardState);
    if (type === 'scrabble') applyScrabbleBoard(p.boardState);

    // Status line
    try {
      var st = document.getElementById('chess-status') || document.getElementById('scrabble-status');
      if (st && p.lastMove && p.lastMove.summary) {
        st.textContent = 'Friend played: ' + p.lastMove.summary + (p.turnPlayerId && String(p.turnPlayerId) === meId() ? ' — Your turn' : ' — Waiting…');
      }
    } catch (e) {}
  }

  function bind(s) {
    if (!s || s._7kBoardBound) return;
    s._7kBoardBound = true;
    s.on('activity:board', onBoardPayload);
    s.on('activity:move', function (p) {
      if (p && p.boardState) onBoardPayload(p);
    });
    s.on('wifi:move', function (p) {
      if (p && p.type === 'board') onBoardPayload({ boardState: p.boardState, activityType: p.game || 'chess', lastMove: p.extra && p.extra.lastMove });
    });
  }

  setInterval(function () {
    var s = sock();
    if (s) bind(s);
  }, 1500);

  // Invite by unique code helper used by buttons
  window._7kSendInviteByCode = async function (activityType, kidCode, friendId) {
    var t = token();
    if (!t) { alert('Please log in first'); return; }
    var body = { activityType: activityType || 'game' };
    if (friendId) body.toFriendId = friendId;
    if (kidCode) body.toKidCode = kidCode;
    var res = await fetch('/api/activity-invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
      body: JSON.stringify(body)
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) throw new Error(data.error || 'Invite failed');
    return data;
  };
})();
