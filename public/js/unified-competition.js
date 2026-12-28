/**
 * Unified competition shell — spelling & games use the same turn flow as Quiz.
 * - 60s invite timeout → clear invites, fallback solo (spelling) / vs CPU (games)
 * - No consecutive invites while one is pending
 * - Fullscreen attractive play area with progress, end, winner, word lists
 */
(function () {
  'use strict';

  var INVITE_MS = 60000;
  var pendingInvite = null;
  var inviteTimer = null;
  var shell = null;

  function token() {
    return localStorage.getItem('sevenk_jwt') || '';
  }
  function me() {
    try { return (window.DB && DB.currentUser) || null; } catch (e) { return null; }
  }
  function meId() {
    var u = me();
    return u ? String(u.id) : '';
  }
  function meName() {
    var u = me();
    return (u && (u.fullName || u.username)) || 'You';
  }
  function sock() {
    return window._wifiSocket || window._arenaSocket || window._scrabbleSocket || null;
  }

  function ensureShell() {
    if (shell && document.body.contains(shell)) return shell;
    shell = document.createElement('div');
    shell.id = 'unified-comp-shell';
    shell.className = 'unified-comp-shell hidden';
    shell.innerHTML =
      '<div class="ucs-bg"></div>' +
      '<div class="ucs-top">' +
      '  <div class="ucs-title" id="ucs-title">Competition</div>' +
      '  <div class="ucs-vs" id="ucs-vs">You vs Friend</div>' +
      '  <button type="button" class="ucs-end" id="ucs-end">⏹ End</button>' +
      '</div>' +
      '<div class="ucs-progress-wrap"><div class="ucs-progress" id="ucs-progress"></div></div>' +
      '<div class="ucs-body">' +
      '  <div class="ucs-main" id="ucs-main"></div>' +
      '  <aside class="ucs-side" id="ucs-side">' +
      '    <h4>Words</h4>' +
      '    <div class="ucs-words-ok" id="ucs-ok"></div>' +
      '    <div class="ucs-words-bad" id="ucs-bad"></div>' +
      '    <div class="ucs-scores" id="ucs-scores"></div>' +
      '  </aside>' +
      '</div>' +
      '<div class="ucs-winner hidden" id="ucs-winner"></div>';
    document.body.appendChild(shell);
    document.getElementById('ucs-end').onclick = function () {
      endCompetition('ended');
    };
    return shell;
  }

  function openShell(opts) {
    opts = opts || {};
    var el = ensureShell();
    el.classList.remove('hidden');
    document.body.classList.add('ucs-active');
    document.getElementById('ucs-title').textContent = opts.title || 'Competition';
    document.getElementById('ucs-vs').textContent =
      (opts.you || meName()) + '  vs  ' + (opts.them || 'Opponent');
    document.getElementById('ucs-ok').innerHTML = '';
    document.getElementById('ucs-bad').innerHTML = '';
    document.getElementById('ucs-scores').textContent = '';
    document.getElementById('ucs-winner').classList.add('hidden');
    setProgress(0);
    // Move game board into shell if provided
    if (opts.mountId) {
      var src = document.getElementById(opts.mountId);
      var main = document.getElementById('ucs-main');
      if (src && main) {
        src.classList.remove('hidden');
        main.innerHTML = '';
        main.appendChild(src);
      }
    }
    /* Fullscreen is optional — user clicks the Full screen button */
  }

  function setProgress(pct) {
    var bar = document.getElementById('ucs-progress');
    if (!bar) return;
    pct = Math.max(0, Math.min(100, pct));
    bar.style.width = pct + '%';
  }

  function addWord(word, ok) {
    var host = document.getElementById(ok ? 'ucs-ok' : 'ucs-bad');
    if (!host) return;
    var span = document.createElement('span');
    span.className = ok ? 'ucs-chip ok' : 'ucs-chip bad';
    span.textContent = word;
    host.appendChild(span);
  }

  function showWinner(text, levelUp) {
    var w = document.getElementById('ucs-winner');
    if (!w) return;
    w.classList.remove('hidden');
    w.innerHTML =
      '<div class="ucs-winner-card">' +
      '<div class="ucs-trophy">🏆</div>' +
      '<h2>' + (text || 'Winner!') + '</h2>' +
      (levelUp ? '<p class="ucs-level-up">Level up! ✨</p><div class="ucs-level-anim"></div>' : '') +
      '<button type="button" class="btn btn-primary" id="ucs-winner-close">Continue</button>' +
      '</div>';
    document.getElementById('ucs-winner-close').onclick = function () {
      endCompetition('done');
    };
  }

  function endCompetition(reason) {
    try {
      var sess = window._7kDuoSession;
      if (sess && sess.id && token()) {
        fetch('/api/activity-session/end', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
          body: JSON.stringify({ sessionId: sess.id })
        }).catch(function () {});
      }
    } catch (e) {}
    window._7kDuoSession = null;
    if (shell) {
      shell.classList.add('hidden');
      try {
        if (document.fullscreenElement) document.exitFullscreen();
      } catch (e) {}
    }
    document.body.classList.remove('ucs-active');
    clearPendingInvite(true);
    window.dispatchEvent(new CustomEvent('ucs-ended', { detail: { reason: reason } }));
  }

  function clearPendingInvite(serverCleanup) {
    pendingInvite = null;
    if (inviteTimer) {
      clearTimeout(inviteTimer);
      inviteTimer = null;
    }
    if (serverCleanup && token()) {
      fetch('/api/activity-invites/cleanup', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token() }
      }).catch(function () {});
    }
  }

  /** Send invite — blocks if one already pending */
  window._7kSendCompetitionInvite = async function (activityType, friendId, kidCode) {
    if (pendingInvite) {
      alert('You already have a pending invite. Wait for a response (max 60 seconds).');
      return null;
    }
    var body = { activityType: activityType || 'spelling' };
    if (friendId) body.toFriendId = friendId;
    if (kidCode) body.toKidCode = kidCode;
    var res = await fetch('/api/activity-invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
      body: JSON.stringify(body)
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) {
      alert(data.error || 'Could not send invite');
      return null;
    }
    pendingInvite = data.invite || { id: data.inviteId, activityType: activityType };
    // 60s timeout → clear + fallback
    if (inviteTimer) clearTimeout(inviteTimer);
    inviteTimer = setTimeout(function () {
      clearPendingInvite(true);
      fallbackAfterTimeout(activityType);
    }, INVITE_MS);
    showInviteCountdown(activityType);
    return data;
  };

  function showInviteCountdown(activityType) {
    var old = document.getElementById('ucs-invite-wait');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'ucs-invite-wait';
    ov.innerHTML =
      '<div class="ucs-wait-card">' +
      '<h3>Invite sent</h3>' +
      '<p>Waiting for friend to accept…</p>' +
      '<div class="ucs-wait-count" id="ucs-wait-count">60</div>' +
      '<button type="button" class="btn btn-secondary" id="ucs-wait-cancel">Cancel</button>' +
      '</div>';
    document.body.appendChild(ov);
    var left = 60;
    var t = setInterval(function () {
      left -= 1;
      var el = document.getElementById('ucs-wait-count');
      if (el) el.textContent = String(Math.max(0, left));
      if (left <= 0) {
        clearInterval(t);
        ov.remove();
      }
    }, 1000);
    document.getElementById('ucs-wait-cancel').onclick = function () {
      clearInterval(t);
      ov.remove();
      clearPendingInvite(true);
      fallbackAfterTimeout(activityType);
    };
    window._ucsInviteWaitTimer = t;
  }

  function hideInviteCountdown() {
    var ov = document.getElementById('ucs-invite-wait');
    if (ov) ov.remove();
    if (window._ucsInviteWaitTimer) clearInterval(window._ucsInviteWaitTimer);
  }

  function fallbackAfterTimeout(activityType) {
    hideInviteCountdown();
    var type = String(activityType || '').toLowerCase();
    if (type === 'spelling') {
      alert('No response in 60s — starting solo spelling.');
      try {
        document.querySelector('.books-subtab[data-books-view="spelling"]')?.click();
        document.getElementById('btn-spelling-next')?.click();
      } catch (e) {}
    } else {
      alert('No response in 60s — playing vs computer.');
      try {
        document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
        if (type === 'scrabble') {
          document.getElementById('btn-open-scrabble')?.click();
          var mode = document.getElementById('scrabble-mode');
          if (mode) mode.value = 'cpu';
        } else if (type === 'chess') {
          document.getElementById('btn-open-chess')?.click();
        }
      } catch (e) {}
    }
  }

  // Incoming invite UI with 60s auto-reject
  window.addEventListener('sevenk-show-activity-invite', function (ev) {
    var inv = ev.detail;
    if (!inv) return;
    showIncomingInvite(inv);
  });
  window.addEventListener('sevenk-activity-invite', function (ev) {
    var inv = ev.detail;
    if (!inv) return;
    var mid = meId();
    if (mid && String(inv.toId) === mid) showIncomingInvite(inv);
  });

  function showIncomingInvite(inv) {
    if (document.getElementById('ucs-in-inv-' + inv.id)) return;
    var dlg = document.createElement('div');
    dlg.id = 'ucs-in-inv-' + inv.id;
    dlg.className = 'ucs-incoming';
    var expires = inv.expiresAt ? new Date(inv.expiresAt).getTime() : Date.now() + INVITE_MS;
    dlg.innerHTML =
      '<div class="ucs-wait-card">' +
      '<h3>🎮 Challenge!</h3>' +
      '<p><strong>' + String(inv.fromName || 'Friend').replace(/</g, '') + '</strong> invited you to <strong>' +
      String(inv.activityType || 'play').replace(/</g, '') + '</strong></p>' +
      '<div class="ucs-wait-count" id="ucs-in-count-' + inv.id + '">60</div>' +
      '<div class="ucs-in-btns">' +
      '<button type="button" class="btn btn-success" data-a="1">Accept</button>' +
      '<button type="button" class="btn btn-secondary" data-a="0">Reject</button>' +
      '</div></div>';
    document.body.appendChild(dlg);
    var iv = setInterval(function () {
      var left = Math.max(0, Math.ceil((expires - Date.now()) / 1000));
      var el = document.getElementById('ucs-in-count-' + inv.id);
      if (el) el.textContent = String(left);
      if (left <= 0) {
        clearInterval(iv);
        respond(false);
      }
    }, 400);
    function respond(accept) {
      clearInterval(iv);
      dlg.remove();
      fetch('/api/activity-invite/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
        body: JSON.stringify({ inviteId: inv.id, accept: !!accept })
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (accept && data.session) {
            window._7kDuoSession = data.session;
            startFromSession(data.session);
          } else if (!accept) {
            // host will fall back via timeout
          }
        })
        .catch(function () {});
    }
    dlg.querySelector('[data-a="1"]').onclick = function () { respond(true); };
    dlg.querySelector('[data-a="0"]').onclick = function () { respond(false); };
  }

  function startFromSession(session) {
    // Optional only — never block solo if this fails
    try { if (!session) return; } catch (e) { return; }
    hideInviteCountdown();
    clearPendingInvite(false);
    var type = String(session.activityType || '').toLowerCase();
    var them =
      String(session.hostId) === meId() ? session.guestName : session.hostName;
    if (type === 'spelling') {
      openShell({ title: '🔤 Spelling Competition', them: them, you: meName() });
      try {
        document.querySelector('.books-subtab[data-books-view="spelling"]')?.click();
        var area = document.getElementById('books-view-spelling') || document.getElementById('spelling-play-area');
        if (area) {
          document.getElementById('ucs-main').appendChild(area);
          area.classList.remove('hidden');
        }
      } catch (e) {}
      if (typeof window._7kDuoSpellingSync === 'function') {
        setTimeout(window._7kDuoSpellingSync, 500);
      }
    } else if (type === 'scrabble') {
      openShell({ title: 'Scrabble', them: them });
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () {
        document.getElementById('btn-open-scrabble')?.click();
        if (typeof window._7kStartScrabbleFromDuo === 'function') {
          window._7kStartScrabbleFromDuo(session);
        }
      }, 400);
    } else if (type === 'chess') {
      openShell({ title: 'Chess', them: them });
      document.querySelector('.dash-tab[data-panel="puzzle"]')?.click();
      setTimeout(function () {
        document.getElementById('btn-open-chess')?.click();
      }, 400);
    } else {
      openShell({ title: session.activityLabel || 'Match', them: them });
    }
  }

  // Hook spelling results into side chips
  window.addEventListener('7k-spelling-result', function (ev) {
    var d = ev.detail || {};
    if (d.word) addWord(d.word, !!d.correct);
    if (typeof d.progress === 'number') setProgress(d.progress);
  });

  // Periodic cleanup of expired invites
  setInterval(function () {
    if (!token()) return;
    fetch('/api/activity-invites/cleanup', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token() }
    }).catch(function () {});
  }, 20000);

  // Kid → parent progress push (fixes missing parent dashboard data)
  function pushProgressToFamily() {
    var u = me();
    if (!u || u.role !== 'kid') return;
    var s = sock();
    var payload = {
      kind: 'kid-progress',
      userId: u.id,
      name: u.fullName || u.username,
      data: {
        balance: u.balance,
        scores: u.scores || {},
        puzzleScores: (window.DB && DB.puzzleScores) || [],
        spellingScore: (window.DB && DB.spellingScore) || null,
        lastActive: new Date().toISOString()
      }
    };
    try {
      if (s && s.connected) s.emit('family:push', payload);
    } catch (e) {}
    // Also POST mirror if API exists
    try {
      fetch('/api/family/push-progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token() },
        body: JSON.stringify(payload)
      }).catch(function () {});
    } catch (e) {}
  }
  setInterval(pushProgressToFamily, 15000);
  window.addEventListener('sevenk-activity-done', pushProgressToFamily);

  // Intercept essay submit-ish events
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.id) return;
    if (/essay|submit-speech|btn-save-essay/i.test(t.id)) {
      setTimeout(function () {
        var u = me();
        if (!u || u.role !== 'kid') return;
        var body =
          (document.getElementById('essay-body') || document.getElementById('speech-text') || {}).value || '';
        if (!body) return;
        var s = sock();
        var msg = {
          kind: 'essay',
          userId: u.id,
          name: u.fullName || u.username,
          title: 'Essay / speech',
          essay: String(body).slice(0, 8000)
        };
        try { if (s && s.connected) s.emit('family:push', msg); } catch (e) {}
      }, 300);
    }
  });

  // When parent receives family:sync, merge into DB and refresh dashboard
  function bindFamilySync() {
    var s = sock();
    if (!s || s._ucsFamBound) return;
    s._ucsFamBound = true;
    s.on('family:sync', function (payload) {
      try {
        if (!window.DB) return;
        if (payload && payload.kind === 'kid-progress' && payload.userId) {
          DB.kidProgressMirror = DB.kidProgressMirror || {};
          DB.kidProgressMirror[String(payload.userId)] = payload.data;
          if (typeof saveData === 'function') saveData(DB);
          if (typeof window.renderParentDashboard === 'function') window.renderParentDashboard();
        }
        if (payload && payload.kind === 'essay') {
          DB.essays = DB.essays || [];
          DB.essays.unshift(payload);
          if (typeof window.renderParentDashboard === 'function') window.renderParentDashboard();
        }
        if (payload && payload.tree) {
          DB.familyTrees = DB.familyTrees || [];
          var ix = DB.familyTrees.findIndex(function (x) { return x.id === payload.tree.id; });
          if (ix >= 0) DB.familyTrees[ix] = payload.tree;
          else DB.familyTrees.push(payload.tree);
        }
      } catch (e) {}
    });
  }
  setInterval(bindFamilySync, 2000);

  // Fullscreen is user-controlled via .btn-game-fs only (no auto enter)


  window.UnifiedCompetition = {
    openShell: openShell,
    end: endCompetition,
    setProgress: setProgress,
    addWord: addWord,
    showWinner: showWinner,
    startFromSession: startFromSession
  };
})();
