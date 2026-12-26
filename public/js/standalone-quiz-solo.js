/**
 * Quiz Arena: if no other player in 2 minutes, start for this kid only.
 */
(function () {
  'use strict';
  var WAIT_MS = 2 * 60 * 1000;
  var timer = null;
  var left = 0;
  var tick = null;
  var playing = false;
  var questions = [];
  var index = 0;
  var score = 0;

  function show(which) {
    if (typeof showArenaSection === 'function') showArenaSection(which);
  }
  function loadQuestions() {
    var bank = (window.DB && (DB.competitionQuestions || DB.questions)) || [];
    return bank.slice(0, 10);
  }
  function ask() {
    var q = questions[index];
    if (!q) return finish();
    playing = true;
    show('play');
    var prog = document.getElementById('arena-q-progress');
    var text = document.getElementById('arena-question-text');
    var opt = document.getElementById('arena-options');
    if (prog) prog.textContent = 'Solo · ' + (index + 1) + ' / ' + questions.length;
    if (text) text.textContent = q.question || q.text || '';
    if (opt) {
      var opts = q.options || [];
      opt.innerHTML = opts.map(function (o) {
        var letter = o.letter || o;
        var label = o.text || o;
        return '<div style="margin:0.35rem 0"><b>' + letter + ')</b> ' + label + '</div>';
      }).join('');
    }
    var sel = document.getElementById('arena-answer-select');
    if (sel) sel.value = '';
    var btn = document.getElementById('btn-arena-submit');
    if (btn) btn.disabled = false;
    var st = document.getElementById('arena-submit-status');
    if (st) st.textContent = 'Playing alone.';
  }
  function finish() {
    playing = false;
    show('results');
    var box = document.getElementById('arena-ranking');
    if (box) box.innerHTML = '<div class="report-item"><strong>Solo quiz</strong><p>Score: ' + score + ' / ' + questions.length + '</p></div>';
  }
  function startSolo() {
    if (playing) return;
    clearInterval(tick);
    questions = loadQuestions();
    if (!questions.length) {
      var st = document.getElementById('arena-queue-count');
      if (st) st.textContent = 'No questions on this device yet.';
      return;
    }
    index = 0;
    score = 0;
    ask();
  }
  function arm() {
    clearTimeout(timer);
    clearInterval(tick);
    left = Math.round(WAIT_MS / 1000);
    var el = document.getElementById('arena-queue-count');
    tick = setInterval(function () {
      left -= 1;
      if (el) el.textContent = 'Waiting… solo in ' + Math.max(0, left) + 's';
      if (left <= 0) clearInterval(tick);
    }, 1000);
    timer = setTimeout(startSolo, WAIT_MS);
  }
  function cancel() {
    clearTimeout(timer);
    clearInterval(tick);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#btn-arena-join')) arm();
    if (t.closest('#btn-arena-leave') || t.closest('#btn-arena-again')) { cancel(); playing = false; }
    if (t.closest('#btn-arena-submit') && playing) {
      var q = questions[index];
      var sel = document.getElementById('arena-answer-select');
      var ans = sel && sel.value;
      var correct = q && (q.correct || q.answer);
      if (ans && correct && String(ans).toUpperCase() === String(correct).toUpperCase()) score += 1;
      index += 1;
      setTimeout(ask, 300);
    }
  }, true);

  setInterval(function () {
    var s = window._arenaSocket || window.arenaSocket;
    if (s && !s._soloHook) {
      s._soloHook = true;
      s.on('quiz:queued', arm);
      s.on('quiz:solo', startSolo);
      s.on('quiz:matched', cancel);
      s.on('quiz:room-formed', cancel);
      s.on('quiz:start', cancel);
    }
  }, 1000);

  window.startSoloQuiz = startSolo;
})();
