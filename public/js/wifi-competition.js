/* WIFI competition is optional secondary path — disabled auto-intercept */
var WIFI_COMP_DISABLED = true;
/**
 * Wi‑Fi competition join — turn-based like Quiz Arena.
 * Join → wait for peer → create shared session → alternate turns → declare winner.
 */
(function () {
  'use strict';

  var WAIT_MS = 25000;
  var waitTimer = null;
  var pendingGame = null;
  var overlay = null;
  var sessionCreating = false;

  function sock() {
    return window._wifiSocket || window._arenaSocket || null;
  }

  function ensureSocket() {
    if (WIFI_COMP_DISABLED) return null;
    var s = sock();
    if (s && s.connected) return s;
    if (typeof io === 'function') {
      try {
        s = io(location.origin, { path: '/quiz-socket', transports: ['websocket', 'polling'], reconnection: true });
        window._wifiSocket = s;
        bind(s);
        return s;
      } catch (e) {}
    }
    return null;
  }

  function playerName() {
    try {
      if (window.DB && DB.currentUser) return DB.currentUser.fullName || DB.currentUser.username || 'Player';
    } catch (e) {}
    return 'Player';
  }

  function playerId() {
    try {
      if (window.DB && DB.currentUser) return DB.currentUser.id;
    } catch (e) {}
    return null;
  }

  function showWaiting(game) {
    if (WIFI_COMP_DISABLED) return;
    hideWaiting();
    overlay = document.createElement('div');
    overlay.id = 'wifi-comp-wait';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:50000;background:rgba(15,23,42,0.55);display:flex;align-items:center;justify-content:center;padding:1rem';
    overlay.innerHTML =
      '<div style="background:#fff;border-radius:16px;padding:1.25rem 1.4rem;max-width:360px;width:100%;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,.25)">' +
      '<h3 style="margin:0 0 .5rem">Waiting for opponent…</h3>' +
      '<p class="hint" style="margin:0 0 .75rem">Join <strong>' + game + '</strong> on the same Wi‑Fi. You will take turns. If no one joins, you play solo.</p>' +
      '<p id="wifi-comp-countdown" style="font-weight:800;font-size:1.4rem;margin:0 0 .75rem">25s</p>' +
      '<button type="button" class="btn btn-secondary" id="wifi-comp-cancel">Cancel</button>' +
      '</div>';
    document.body.appendChild(overlay);
    document.getElementById('wifi-comp-cancel').onclick = function () {
      clearWait();
      hideWaiting();
    };
  }

  function hideWaiting() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
  }

  function clearWait() {
    if (waitTimer) { clearInterval(waitTimer); waitTimer = null; }
    pendingGame = null;
  }

  function openSolo(game) {
    hideWaiting();
    clearWait();
    window._7kDuoSession = null;
    if (game === 'spelling') {
      document.querySelector('.dash-tab[data-panel="books"]')?.click();
      setTimeout(function () {
        document.querySelector('.books-subtab[data-books-view="spelling"]')?.click();
        setTimeout(function () { document.getElementById('btn-spelling-start')?.click(); }, 200);
      }, 150);
    } else if (game === 'scrabble') {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-open-scrabble')?.click(); }, 150);
    } else if (game === 'chess') {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () { document.getElementById('btn-open-chess')?.click(); }, 150);
    }
  }

  async function createOrJoinSession(game, players) {
    if (sessionCreating) return null;
    sessionCreating = true;
    try {
      var token = localStorage.getItem('sevenk_jwt');
      if (!token) return null;
      var me = playerId();
      var meName = playerName();
      var others = (players || []).filter(function (p) {
        return p && String(p.name || '') !== String(meName);
      });
      var opp = others[0] || {};
      // Host = alphabetically first id or first in list
      var amHost = true;
      if (players && players.length >= 2) {
        var names = players.map(function (p) { return String(p.name || ''); }).sort();
        amHost = names[0] === String(meName);
      }
      if (!amHost) {
        // Wait for host to create, then poll
        for (var i = 0; i < 15; i++) {
          await new Promise(function (r) { setTimeout(r, 400); });
          var r0 = await fetch('/api/activity-session', {
            headers: { Authorization: 'Bearer ' + token },
            cache: 'no-store'
          });
          var d0 = await r0.json().catch(function () { return {}; });
          if (d0.session && d0.session.status === 'active') return d0.session;
        }
        return null;
      }
      var res = await fetch('/api/activity-session/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({
          activityType: game === 'game' ? 'spelling' : game,
          opponentId: opp.userId || opp.id || null,
          opponentName: opp.name || 'Friend',
          opponentSocketId: opp.id || null
        })
      });
      var data = await res.json().catch(function () { return {}; });
      return data.session || null;
    } catch (e) {
      return null;
    } finally {
      sessionCreating = false;
    }
  }

  async function openMatched(game, players) {
    hideWaiting();
    clearWait();
    var sess = await createOrJoinSession(game, players);
    if (sess) {
      window._7kDuoSession = sess;
      try {
        if (typeof showAppDialog === 'function') {
          showAppDialog({
            title: 'Competition started',
            message: 'Take turns. Watch and listen while your friend plays. Winner is declared at the end — same as Quiz Arena.',
            type: 'success',
            icon: '🏆'
          });
        }
      } catch (e) {}
    }
    window._7kWifiCompetition = { game: game, players: players || [], session: sess, at: Date.now() };

    if (game === 'spelling' || game === 'game') {
      document.querySelector('.dash-tab[data-panel="books"]')?.click();
      setTimeout(function () {
        document.querySelector('.books-subtab[data-books-view="spelling"]')?.click();
        setTimeout(function () {
          // Do NOT click Start (solo path). Competition uses server turns only.
          try {
            if (typeof window._7kSetDuoTurnUI === 'function') window._7kSetDuoTurnUI(false);
          } catch (e) {}
          if (typeof window._7kDuoSpellingSync === 'function') window._7kDuoSpellingSync();
          else if (typeof window.duoSpellingSync === 'function') window.duoSpellingSync();
        }, 400);
      }, 150);
    } else if (game === 'scrabble') {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () {
        document.getElementById('btn-open-scrabble')?.click();
        setTimeout(function () {
          var mode = document.getElementById('scrabble-mode');
          if (mode) { mode.value = 'online'; mode.dispatchEvent(new Event('change')); }
        }, 300);
      }, 150);
    } else if (game === 'chess') {
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () {
        document.getElementById('btn-open-chess')?.click();
        var mode = document.getElementById('chess-mode');
        if (mode) { mode.value = 'friend'; mode.dispatchEvent(new Event('change')); }
      }, 150);
    }
  }

  function announceOpponentMove(move, scores) {
    if (!move) return;
    var status = document.getElementById('spelling-status');
    var name = move.name || 'Friend';
    try {
      if (typeof window._7kShowOpponentMoveBoard === 'function') {
        window._7kShowOpponentMoveBoard(move, scores, true);
      }
      if (typeof window._7kSetDuoTurnUI === 'function') window._7kSetDuoTurnUI(true);
    } catch (e) {}
    if (move.correct) {
      if (status) status.textContent = name + ' spelled correctly! Your turn — spell now.';
      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(name + ' got it right. Now it is your turn.');
          window.speechSynthesis.speak(u);
        }
      } catch (e) {}
    } else {
      if (status) status.textContent = name + ' missed. Word was ' + String(move.word || '').toUpperCase() + '. Your turn.';
      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          var u2 = new SpeechSynthesisUtterance(name + ' missed. The correct spelling was ' + String(move.word || '') + '. Now it is your turn.');
          window.speechSynthesis.speak(u2);
        }
      } catch (e) {}
    }
  }

  function bind(s) {
    if (!s || s._7kCompBound) return;
    s._7kCompBound = true;
    s.on('wifi:matched', function (p) {
      if (!pendingGame) return;
      if (p && p.game && p.game !== 'any' && p.game !== pendingGame) return;
      openMatched(pendingGame, p && p.players);
    });
    s.on('wifi:solo', function () {
      if (!pendingGame) return;
      openSolo(pendingGame);
    });
    s.on('wifi:peer', function (p) {
      if (!pendingGame) return;
      var n = (p && p.players && p.players.length) || 0;
      if (n >= 2) openMatched(pendingGame, p.players);
    });
    s.on('activity:move', function (p) {
      if (!p) return;
      var me = String(playerId() || '');
      if (p.lastMove && String(p.lastMove.by) !== me) {
        announceOpponentMove(p.lastMove, p.scores);
      }
      if (window._7kDuoSession && p.sessionId === window._7kDuoSession.id) {
        if (p.scores) window._7kDuoSession.scores = p.scores;
        if (p.turnPlayerId) window._7kDuoSession.turnPlayerId = p.turnPlayerId;
        if (p.rounds != null) window._7kDuoSession.rounds = p.rounds;
        if (p.finished) {
          window._7kDuoSession.status = 'done';
          window._7kDuoSession.winnerId = p.winnerId;
          window._7kDuoSession.winnerName = p.winnerName;
          if (typeof window._7kAnnounceSpellingWinner === 'function') {
            window._7kAnnounceSpellingWinner(window._7kDuoSession, p);
          }
        } else if (typeof window._7kDuoSpellingSync === 'function') {
          setTimeout(function () { window._7kDuoSpellingSync(); }, 600);
        }
      }
    });
    s.on('activity:session', function (p) {
      if (p && p.session) {
        var me = String(playerId() || '');
        var ids = (p.session.playerIds || []).map(String);
        if (ids.indexOf(me) >= 0 || String(p.session.hostId) === me || String(p.session.guestId) === me) {
          window._7kDuoSession = p.session;
          if (p.session.status === 'done' && typeof window._7kAnnounceSpellingWinner === 'function') {
            window._7kAnnounceSpellingWinner(p.session, p);
          }
        }
      }
    });
  }

  function joinCompetition(game) {
    game = String(game || 'spelling').toLowerCase();
    var s = ensureSocket();
    if (!s) {
      alert('Network not ready. Open the app via the host Wi‑Fi URL, then try again.');
      return;
    }
    bind(s);
    pendingGame = game;
    showWaiting(game);
    var left = Math.round(WAIT_MS / 1000);
    var cd = document.getElementById('wifi-comp-countdown');
    if (waitTimer) clearInterval(waitTimer);
    waitTimer = setInterval(function () {
      left -= 1;
      if (cd) cd.textContent = left + 's';
      if (left <= 0) {
        if (pendingGame) openSolo(pendingGame);
      }
    }, 1000);
    var code = 'LAN-' + game.toUpperCase();
    s.emit('wifi:join', {
      code: code,
      name: playerName(),
      game: game,
      userId: playerId()
    });
  }

  window.joinWifiCompetition = joinCompetition;

  document.addEventListener('click', function (ev) {
    var btn = ev.target && ev.target.closest && ev.target.closest('[data-wifi-comp]');
    if (!btn) return;
    ev.preventDefault();
    joinCompetition(btn.getAttribute('data-wifi-comp'));
  });

  // Bind existing socket if already connected
  setTimeout(function () {
    var s = sock();
    if (s) bind(s);
  }, 800);
})();
