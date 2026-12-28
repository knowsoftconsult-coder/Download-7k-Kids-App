/**
 * Math Spin — wheel + objective quiz
 * 1 point = $100 · bag totals 150 pts → $15,000 if all correct (no bonus)
 * Modes: solo | cpu | hotseat | wifi (optional)
 */
(function () {
  'use strict';

  // 20 questions · sum = 150 points → $15,000 at $100/pt
  var POINT_BAG = [20, 20, 10, 10, 10, 10, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5];
  var USD_PER_POINT = 100;
  var TARGET_USD = 15000;
  var LEVEL_NEED = [0, 10000, 25000, 50000, 100000, 175000, 275000, 400000];
  var LS_KEY = 'sevenk_math_spin_v1';
  var PAYSTACK_LINK = 'https://paystack.shop/pay/pmbcd27kp6';

  var state = {
    mode: 'solo', subject: 'math', level: 1, usd: 0,
    bank: [], trial: [], index: 0, turn: 1,
    scores: { 1: 0, 2: 0 }, names: { 1: 'You', 2: 'Friend' },
    active: false, spinning: false, current: null, choice: null,
    timer: null, timeLeft: 30, rotation: 0, targetRot: 0, anim: null,
    wheelSegs: []
  };

  function $(id) { return document.getElementById(id); }
  function speak(t) {
    try {
      if (!window.speechSynthesis) return;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(t));
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function beep(ok) {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var o = ctx.createOscillator(); var g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.frequency.value = ok ? 880 : 200;
      g.gain.value = 0.07;
      o.start(); setTimeout(function () { o.stop(); ctx.close(); }, ok ? 200 : 350);
    } catch (e) {}
  }
  
  var spinAudio = { ctx: null, nodes: [] };
  function stopSpinSound() {
    try {
      spinAudio.nodes.forEach(function (n) {
        try { n.stop(); } catch (e) {}
      });
      spinAudio.nodes = [];
    } catch (e) {}
  }
  function playSpinSound(durationMs) {
    stopSpinSound();
    try {
      var ctx = spinAudio.ctx || new (window.AudioContext || window.webkitAudioContext)();
      spinAudio.ctx = ctx;
      if (ctx.state === 'suspended') ctx.resume();
      var now = ctx.currentTime;
      var dur = Math.max(1.5, (durationMs || 4200) / 1000);

      // Rhythmic tick oscillator (spinning ratchet feel)
      var tick = ctx.createOscillator();
      var tickGain = ctx.createGain();
      var tickFilter = ctx.createBiquadFilter();
      tick.type = 'square';
      tick.frequency.setValueAtTime(8, now);
      tick.frequency.exponentialRampToValueAtTime(2.2, now + dur);
      tickFilter.type = 'bandpass';
      tickFilter.frequency.value = 1200;
      tickFilter.Q.value = 4;
      tickGain.gain.setValueAtTime(0.04, now);
      tickGain.gain.exponentialRampToValueAtTime(0.012, now + dur * 0.85);
      tickGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      tick.connect(tickFilter);
      tickFilter.connect(tickGain);
      tickGain.connect(ctx.destination);
      tick.start(now);
      tick.stop(now + dur + 0.05);

      // Whoosh noise (filtered white noise)
      var bufferSize = Math.floor(ctx.sampleRate * dur);
      var buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
      var noise = ctx.createBufferSource();
      noise.buffer = buffer;
      var noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.setValueAtTime(2800, now);
      noiseFilter.frequency.exponentialRampToValueAtTime(400, now + dur);
      var noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.0001, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.09, now + 0.15);
      noiseGain.gain.exponentialRampToValueAtTime(0.05, now + dur * 0.6);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + dur + 0.05);

      // Rising then falling tone
      var tone = ctx.createOscillator();
      var toneGain = ctx.createGain();
      tone.type = 'sawtooth';
      tone.frequency.setValueAtTime(180, now);
      tone.frequency.exponentialRampToValueAtTime(520, now + dur * 0.35);
      tone.frequency.exponentialRampToValueAtTime(140, now + dur);
      toneGain.gain.setValueAtTime(0.03, now);
      toneGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      tone.connect(toneGain);
      toneGain.connect(ctx.destination);
      tone.start(now);
      tone.stop(now + dur + 0.05);

      spinAudio.nodes = [tick, noise, tone];
    } catch (e) {}
  }
  function playLandSound() {
    try {
      var ctx = spinAudio.ctx || new (window.AudioContext || window.webkitAudioContext)();
      spinAudio.ctx = ctx;
      if (ctx.state === 'suspended') ctx.resume();
      var now = ctx.currentTime;
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.setValueAtTime(660, now);
      o.frequency.exponentialRampToValueAtTime(220, now + 0.28);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now);
      o.stop(now + 0.35);
    } catch (e) {}
  }

function loadSave() {
    try {
      var d = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
      if (d.level) state.level = Math.min(7, Math.max(1, d.level));
      if (typeof d.usd === 'number') state.usd = d.usd;
    } catch (e) {}
  }
  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify({ level: state.level, usd: state.usd })); } catch (e) {}
  }
  function nextNeed() {
    return state.level >= 7 ? LEVEL_NEED[7] : (LEVEL_NEED[state.level + 1] || LEVEL_NEED[7]);
  }
  function updateHud() {
    var need = nextNeed();
    var prev = LEVEL_NEED[state.level] || 0;
    var pct = state.level >= 7 ? 100 : Math.max(0, Math.min(100, ((state.usd - prev) / Math.max(1, need - prev)) * 100));
    if ($('math-spin-level')) $('math-spin-level').textContent = 'Level ' + state.level + (state.level >= 7 ? ' (Max)' : '');
    if ($('math-spin-usd')) $('math-spin-usd').textContent = '$' + state.usd.toLocaleString();
    if ($('math-spin-prog')) $('math-spin-prog').style.width = pct + '%';
    if ($('math-spin-prog-label')) {
      $('math-spin-prog-label').textContent = state.level >= 7
        ? 'Max level — keep spinning for fun!'
        : 'Earn $' + need.toLocaleString() + ' total for Level ' + (state.level + 1) + ' · Full trial ≈ $' + TARGET_USD.toLocaleString() + ' if all correct';
    }
    var s = $('math-spin-scores');
    if (s) {
      s.textContent = state.mode === 'solo'
        ? ('Trial points: ' + state.scores[1] + ' · ~$' + (state.scores[1] * USD_PER_POINT).toLocaleString())
        : (state.names[1] + ': ' + state.scores[1] + ' · ' + state.names[2] + ': ' + state.scores[2]);
    }
  }

  function genMathQuestions(n) {
    var ops = [
      function () { var a = 2 + Math.floor(Math.random() * 20), b = 2 + Math.floor(Math.random() * 20); return { q: 'What is ' + a + ' + ' + b + '?', a: String(a + b) }; },
      function () { var a = 10 + Math.floor(Math.random() * 40), b = 1 + Math.floor(Math.random() * 15); return { q: 'What is ' + a + ' − ' + b + '?', a: String(a - b) }; },
      function () { var a = 2 + Math.floor(Math.random() * 12), b = 2 + Math.floor(Math.random() * 12); return { q: 'What is ' + a + ' × ' + b + '?', a: String(a * b) }; },
      function () { var b = 2 + Math.floor(Math.random() * 10), a = b * (2 + Math.floor(Math.random() * 10)); return { q: 'What is ' + a + ' ÷ ' + b + '?', a: String(a / b) }; },
      function () { var a = 10 + Math.floor(Math.random() * 90); return { q: 'What is 10% of ' + a + '?', a: String(Math.round(a * 0.1)) }; },
      function () { var a = 5 + Math.floor(Math.random() * 20); return { q: 'What is ' + a + ' squared (' + a + '²)?', a: String(a * a) }; },
      function () { var a = 3 + Math.floor(Math.random() * 9), b = 3 + Math.floor(Math.random() * 9), c = 1 + Math.floor(Math.random() * 8); return { q: 'What is ' + a + ' + ' + b + ' × ' + c + '? (multiply first)', a: String(a + b * c) }; },
      function () { var a = 20 + Math.floor(Math.random() * 80); return { q: 'Half of ' + a + ' is?', a: String(a / 2) }; }
    ];
    var out = [];
    for (var i = 0; i < n; i++) {
      var item = ops[Math.floor(Math.random() * ops.length)]();
      var correct = item.a;
      var opts = [correct];
      while (opts.length < 4) {
        var noise = String(Number(correct) + (Math.floor(Math.random() * 11) - 5));
        if (noise !== correct && opts.indexOf(noise) < 0) opts.push(noise);
      }
      // shuffle opts
      for (var j = opts.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = opts[j]; opts[j] = opts[k]; opts[k] = tmp;
      }
      out.push({ question: item.q, options: opts, answer: correct.toLowerCase(), subject: 'math' });
    }
    return out;
  }

  async function loadBank() {
    state.bank = [];
    try {
      var res = await fetch('/competition-questions-seed.json', { cache: 'force-cache' });
      var data = await res.json();
      var list = Array.isArray(data) ? data : (data.questions || data.items || []);
      state.bank = list.map(function (q, i) {
        return {
          question: q.question || q.q || '',
          options: q.options || q.choices || [q.a, q.b, q.c, q.d].filter(Boolean),
          answer: String(q.answer || q.correct || q.correctAnswer || '').trim(),
          subject: String(q.subject || q.category || '').toLowerCase()
        };
      }).filter(function (q) { return q.question; });
    } catch (e) {}
  }

  function isMathQ(q) {
    if (/math|numer|arith|algebra|geometry|percent|fraction|number|calculus/.test(q.subject || '')) return true;
    if (/what is \d|[\d]+\s*[+\-×x*/÷=]|percent|%|squared|÷|×/.test((q.question || '').toLowerCase())) return true;
    return false;
  }

  function normalizeAnswer(ans, options) {
    var a = String(ans || '').trim();
    if (/^[A-D]$/i.test(a) && options && options.length) {
      var idx = a.toUpperCase().charCodeAt(0) - 65;
      return String(options[idx] || a).trim().toLowerCase();
    }
    return a.toLowerCase();
  }

  function buildTrial() {
    var bag = POINT_BAG.slice();
    for (var i = bag.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = bag[i]; bag[i] = bag[j]; bag[j] = t;
    }
    var qs;
    if (state.subject === 'math') {
      var math = (state.bank || []).filter(isMathQ);
      qs = math.length >= 12 ? math.slice() : genMathQuestions(40);
      if (math.length >= 12) {
        for (var i = qs.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = qs[i]; qs[i] = qs[j]; qs[j] = tmp;
        }
      }
    } else {
      qs = (state.bank || []).slice();
      for (var i = qs.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = qs[i]; qs[i] = qs[j]; qs[j] = tmp;
      }
      if (qs.length < 20) qs = qs.concat(genMathQuestions(20));
    }
    state.trial = [];
    state.wheelSegs = [];
    for (var k = 0; k < POINT_BAG.length; k++) {
      var q = qs[k % qs.length];
      var opts = (q.options || []).slice(0, 4);
      if (opts.length < 2) {
        var gen = genMathQuestions(1)[0];
        q = gen; opts = gen.options;
      }
      var ans = normalizeAnswer(q.answer, opts);
      var item = { n: k + 1, pts: bag[k], question: q.question, options: opts, answer: ans, used: false };
      state.trial.push(item);
      state.wheelSegs.push({ n: k + 1, pts: bag[k], label: String(bag[k]), item: item });
    }
  }

  var COLORS = ['#6366f1','#22c55e','#f59e0b','#ef4444','#06b6d4','#a855f7','#ec4899','#14b8a6','#eab308','#3b82f6'];

  function drawWheel() {
    var canvas = $('math-spin-wheel');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    var cx = W / 2, cy = H / 2, R = Math.min(cx, cy) - 14;
    var segs = state.wheelSegs.length ? state.wheelSegs : [{ label: '5', pts: 5 }];
    var n = segs.length;
    var arc = (Math.PI * 2) / n;
    ctx.clearRect(0, 0, W, H);

    ctx.beginPath();
    ctx.arc(cx, cy, R + 8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15,23,42,0.28)';
    ctx.fill();

    for (var i = 0; i < n; i++) {
      var start = state.rotation + i * arc;
      var end = start + arc;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, start, end);
      ctx.closePath();
      var grd = ctx.createRadialGradient(cx, cy, R * 0.12, cx, cy, R);
      var c = COLORS[i % COLORS.length];
      grd.addColorStop(0, '#ffffff');
      grd.addColorStop(0.4, c);
      grd.addColorStop(1, c);
      ctx.fillStyle = grd;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 2;
      ctx.stroke();
      var mid = start + arc / 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(mid);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 14px Nunito,Segoe UI,sans-serif';
      ctx.fillText(segs[i].label, R - 14, 5);
      ctx.restore();
    }

    // Center SPIN button (drawn)
    var hubR = 48;
    ctx.beginPath();
    ctx.arc(cx, cy, hubR, 0, Math.PI * 2);
    var hubG = ctx.createRadialGradient(cx - 8, cy - 8, 6, cx, cy, hubR);
    hubG.addColorStop(0, '#c7d2fe');
    hubG.addColorStop(1, '#4f46e5');
    ctx.fillStyle = hubG;
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px Nunito,sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.spinning ? '…' : 'SPIN', cx, cy);
  }

  function hitHub(ev) {
    var canvas = $('math-spin-wheel');
    if (!canvas) return false;
    var rect = canvas.getBoundingClientRect();
    var scaleX = canvas.width / rect.width;
    var scaleY = canvas.height / rect.height;
    var x = (ev.clientX - rect.left) * scaleX;
    var y = (ev.clientY - rect.top) * scaleY;
    var cx = canvas.width / 2, cy = canvas.height / 2;
    var dx = x - cx, dy = y - cy;
    return Math.sqrt(dx * dx + dy * dy) <= 48;
  }

  function animateSpin(onDone) {
    if (state.anim) cancelAnimationFrame(state.anim);
    var start = performance.now();
    var from = state.rotation;
    var to = state.targetRot;
    var dur = 4000 + Math.random() * 900;
    playSpinSound(dur);
    function ease(t) { return 1 - Math.pow(1 - t, 3); }
    function frame(now) {
      var t = Math.min(1, (now - start) / dur);
      state.rotation = from + (to - from) * ease(t);
      drawWheel();
      if (t < 1) state.anim = requestAnimationFrame(frame);
      else {
        state.spinning = false;
        state.rotation = to % (Math.PI * 2);
        stopSpinSound();
        playLandSound();
        drawWheel();
        if (onDone) onDone();
      }
    }
    state.spinning = true;
    state.anim = requestAnimationFrame(frame);
  }

  function openBoard() {
    document.querySelectorAll('#panel-puzzle .game-board-wrap').forEach(function (el) {
      el.classList.add('hidden');
    });
    $('game-math-spin')?.classList.remove('hidden');
    updateHud();
    drawWheel();
  }

  function startTrial() {
    state.mode = ($('math-spin-mode') && $('math-spin-mode').value) || 'solo';
    state.subject = ($('math-spin-subject') && $('math-spin-subject').value) || 'math';
    if (state.mode === 'wifi') {
      alert('Wi‑Fi invite is optional. Using same-device friend mode so play is never blocked.');
      state.mode = 'hotseat';
      if ($('math-spin-mode')) $('math-spin-mode').value = 'hotseat';
    }
    state.names[2] = state.mode === 'cpu' ? 'Computer' : 'Player 2';
    state.scores = { 1: 0, 2: 0 };
    state.index = 0;
    state.turn = 1;
    state.active = true;
    state.current = null;
    buildTrial();
    drawWheel();
    updateHud();
    if ($('btn-math-spin-spin')) $('btn-math-spin-spin').disabled = false;
    if ($('btn-math-spin-end')) $('btn-math-spin-end').disabled = false;
    if ($('btn-math-spin-start')) $('btn-math-spin-start').disabled = true;
    $('math-spin-qbox')?.classList.add('hidden');
    var log = 'Trial: ' + POINT_BAG.length + ' spins · max ~$' + TARGET_USD.toLocaleString() + ' if all correct. ' + state.names[1] + ' spins first — tap SPIN in the centre.';
    if ($('math-spin-log')) $('math-spin-log').textContent = log;
    speak(state.names[1] + ' spins first.');
  }

  function endTrial(announce) {
    state.active = false;
    clearInterval(state.timer);
    state.timer = null;
    if ($('btn-math-spin-spin')) $('btn-math-spin-spin').disabled = true;
    if ($('btn-math-spin-end')) $('btn-math-spin-end').disabled = true;
    if ($('btn-math-spin-start')) $('btn-math-spin-start').disabled = false;
    $('math-spin-qbox')?.classList.add('hidden');
    if (!announce) return;
    var msg = state.mode === 'solo'
      ? ('Trial over! You scored ' + state.scores[1] + ' points (~$' + (Math.max(0, state.scores[1]) * USD_PER_POINT).toLocaleString() + ').')
      : (state.names[1] + ' ' + state.scores[1] + ', ' + state.names[2] + ' ' + state.scores[2] + '.');
    if ($('math-spin-log')) $('math-spin-log').textContent = msg;
    speak(msg);
    maybeLevelUp();
  }

  function maybeLevelUp() {
    var need = nextNeed();
    if (state.level < 7 && state.usd >= need) {
      state.level += 1;
      save();
      updateHud();
      beep(true);
      var line = 'Congratulations! You moved to level ' + state.level + '. Next level will be tougher!';
      if ($('math-spin-log')) $('math-spin-log').textContent = line;
      speak(line);
    } else save();
  }

  function doSpin() {
    if (!state.active || state.spinning || state.current) return;
    if (!state.wheelSegs.length || state.index >= state.trial.length) {
      endTrial(true);
      return;
    }
    var n = state.wheelSegs.length;
    var arc = (Math.PI * 2) / n;
    var pick = Math.floor(Math.random() * n);
    var targetMid = -Math.PI / 2 - (pick + 0.5) * arc;
    var spins = 5 + Math.floor(Math.random() * 3);
    state.targetRot = state.rotation + spins * Math.PI * 2 + (targetMid - (state.rotation % (Math.PI * 2)));
    if ($('math-spin-log')) {
      $('math-spin-log').textContent = state.names[state.turn] + ' is spinning… (' + n + ' left on wheel)';
    }
    animateSpin(function () {
      // Remove landed segment so it cannot be asked again
      var landed = state.wheelSegs.splice(pick, 1)[0];
      var item = null;
      if (landed && landed.item) {
        item = landed.item;
      } else {
        // Fallback: pull next unused trial item
        item = state.trial[state.index] || null;
        if (landed && item) item.pts = landed.pts;
      }
      if (!item) {
        endTrial(true);
        return;
      }
      // Keep trial index in sync with remaining work
      state.current = item;
      state.choice = null;
      drawWheel(); // show wheel without the used segment
      if ($('math-spin-log')) {
        $('math-spin-log').textContent =
          'Landed on ' + item.pts + ' pts · ' + state.wheelSegs.length + ' segments left';
      }
      showQuestion(item);
    });
  }

  function showQuestion(item) {
    var box = $('math-spin-qbox');
    if (!box) return;
    box.classList.remove('hidden');
    var qt = $('math-spin-qtext');
    if (qt) {
      qt.textContent = item.question;
      qt.style.fontWeight = '900';
      qt.style.fontSize = '1.35rem';
      qt.style.color = '#0f172a';
      qt.style.lineHeight = '1.35';
    }
    if ($('math-spin-qpts')) $('math-spin-qpts').textContent = String(item.pts);
    var ch = $('math-spin-choices');
    ch.innerHTML = '';
    state.choice = null;
    (item.options || []).forEach(function (opt) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'math-spin-choice';
      b.textContent = opt;
      b.onclick = function () {
        if (state.mode === 'cpu' && state.turn === 2) return;
        state.choice = String(opt);
        ch.querySelectorAll('.math-spin-choice').forEach(function (x) { x.classList.remove('selected'); });
        b.classList.add('selected');
        if ($('btn-math-spin-submit')) $('btn-math-spin-submit').disabled = false;
      };
      ch.appendChild(b);
    });
    if ($('btn-math-spin-submit')) $('btn-math-spin-submit').disabled = true;
    state.timeLeft = 30;
    if ($('math-spin-timer')) $('math-spin-timer').textContent = '30';
    clearInterval(state.timer);
    state.timer = setInterval(function () {
      state.timeLeft -= 1;
      if ($('math-spin-timer')) $('math-spin-timer').textContent = String(Math.max(0, state.timeLeft));
      if (state.timeLeft <= 0) {
        clearInterval(state.timer);
        state.timer = null;
        resolveAnswer(true);
      }
    }, 1000);
    // Voice + bold text together
    speak('For ' + item.pts + ' points. ' + item.question);
    if ($('math-spin-status')) $('math-spin-status').textContent = 'Select one answer, then Submit.';

    if (state.mode === 'cpu' && state.turn === 2) {
      setTimeout(function () {
        if (!state.current) return;
        var opts = item.options || [];
        var correct = item.answer;
        var pickOpt = opts.find(function (o) { return String(o).trim().toLowerCase() === correct; }) || opts[0];
        var acc = 0.4 + state.level * 0.07;
        if (Math.random() > acc && opts.length > 1) pickOpt = opts[Math.floor(Math.random() * opts.length)];
        state.choice = String(pickOpt);
        resolveAnswer(false);
      }, 2000 + Math.random() * 2500);
    }
  }

  function resolveAnswer(late) {
    if (!state.current) return;
    clearInterval(state.timer);
    state.timer = null;
    var item = state.current;
    var elapsed = late ? 31 : (30 - state.timeLeft);
    var typed = String(state.choice || '').trim().toLowerCase();
    var correct = typed && typed === String(item.answer || '').toLowerCase();
    var gained = 0;
    var note = '';
    if (late || !typed) {
      gained = -item.pts;
      note = 'Too late — lost ' + item.pts + ' points.';
      beep(false);
    } else if (!correct) {
      gained = -item.pts;
      note = 'Wrong — lost ' + item.pts + ' points. Answer: ' + item.answer;
      beep(false);
    } else if (elapsed <= 10) {
      gained = Math.round(item.pts * 1.2);
      note = 'Fast answer! +' + gained + ' (includes 20% bonus).';
      beep(true);
    } else {
      gained = item.pts;
      note = 'Correct! +' + gained + ' points.';
      beep(true);
    }
    state.scores[state.turn] = (state.scores[state.turn] || 0) + gained;
    if (state.turn === 1 && gained > 0) state.usd += gained * USD_PER_POINT;
    updateHud();
    if ($('math-spin-status')) $('math-spin-status').textContent = note;
    if ($('math-spin-log')) $('math-spin-log').textContent = state.names[state.turn] + ': ' + note;
    speak(note);
    state.current = null;
    state.index += 1;
    if ($('btn-math-spin-submit')) $('btn-math-spin-submit').disabled = true;
    setTimeout(function () {
      $('math-spin-qbox')?.classList.add('hidden');
      if (!state.wheelSegs.length || state.index >= state.trial.length) { endTrial(true); return; }
      state.turn = state.mode === 'solo' ? 1 : (state.turn === 1 ? 2 : 1);
      if ($('math-spin-log')) $('math-spin-log').textContent = state.names[state.turn] + "'s turn — tap SPIN in the centre of the wheel.";
      if (state.mode === 'cpu' && state.turn === 2) setTimeout(doSpin, 800);
    }, 1500);
  }

  function wire() {
    loadSave();
    updateHud();
    $('btn-open-math-spin')?.addEventListener('click', async function () {
      openBoard();
      if (!state.bank.length) await loadBank();
      if (!state.wheelSegs.length) {
        state.wheelSegs = POINT_BAG.map(function (p, i) { return { n: i + 1, pts: p, label: String(p) }; });
      }
      drawWheel();
    });
    $('btn-math-spin-back')?.addEventListener('click', function () {
      endTrial(false);
      $('game-math-spin')?.classList.add('hidden');
    });
    $('btn-math-spin-start')?.addEventListener('click', async function () {
      if (!state.bank.length) await loadBank();
      startTrial();
    });
    $('btn-math-spin-spin')?.addEventListener('click', function () {
      if (state.mode === 'cpu' && state.turn === 2) return;
      doSpin();
    });
    $('math-spin-wheel')?.addEventListener('click', function (ev) {
      if (!hitHub(ev)) return;
      if (state.mode === 'cpu' && state.turn === 2) return;
      doSpin();
    });
    $('btn-math-spin-end')?.addEventListener('click', function () { endTrial(true); });
    $('btn-math-spin-submit')?.addEventListener('click', function () {
      if (!state.current || state.choice == null) return;
      resolveAnswer(false);
    });
    setInterval(function () {
      if (!state.spinning && $('game-math-spin') && !$('game-math-spin').classList.contains('hidden') && !state.current) {
        state.rotation += 0.0025;
        drawWheel();
      }
    }, 32);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wire);
  else wire();
})();
