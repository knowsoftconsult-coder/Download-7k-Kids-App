/**
 * Math Spin — fixed-segment wheel + objective quiz (upgraded)
 * - Wheel always keeps original segment count; treated slices stay empty / greyed
 * - Subsequent spins never pick treated slices; empty land snaps to next available
 * - Leaves 3–5 questions unasked when the trial ends
 * - Objective answers as glass buttons; select → "Is that your final answer?"
 * - Submit → announce correct answer, green/red highlights, score & earnings
 * - Question shown on level panel; pictures + formula-friendly text supported
 * - Bank filtered for ages ~7–16 (KS2–KS4 / similar)
 * 1 point = $100 · bag totals 150 pts → $15,000 if all correct (no bonus)
 * Modes: solo | cpu | hotseat | wifi (optional)
 */
(function () {
  'use strict';

  var POINT_BAG = [20, 20, 10, 10, 10, 10, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5];
  var USD_PER_POINT = 100;
  var TARGET_USD = 15000;
  var LEVEL_NEED = [0, 10000, 25000, 50000, 100000, 175000, 275000, 400000];
  var LS_KEY = 'sevenk_math_spin_v2';
  var MIN_LEFT_UNASKED = 3;   // at least 3 left on wheel when game ends
  var MAX_LEFT_UNASKED = 5;   // prefer ending with up to 5 left
  var AGE_MIN = 7;
  var AGE_MAX = 16;

  var state = {
    mode: 'solo', subject: 'math', level: 1, usd: 0,
    bank: [], trial: [], index: 0, turn: 1,
    scores: { 1: 0, 2: 0 }, names: { 1: 'You', 2: 'Friend' },
    active: false, spinning: false, current: null, choice: null,
    timer: null, timeLeft: 30, rotation: 0, targetRot: 0, anim: null,
    wheelSegs: [],          // fixed length; used segments stay with used:true
    askedCount: 0,
    targetAsk: 0            // how many to ask this trial (bag - leftover)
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

      // Rhythmic tick (ratchet)
      var tick = ctx.createOscillator();
      var tickGain = ctx.createGain();
      var tickFilter = ctx.createBiquadFilter();
      tick.type = 'square';
      tick.frequency.setValueAtTime(10, now);
      tick.frequency.exponentialRampToValueAtTime(2.0, now + dur);
      tickFilter.type = 'bandpass';
      tickFilter.frequency.value = 1400;
      tickFilter.Q.value = 5;
      tickGain.gain.setValueAtTime(0.05, now);
      tickGain.gain.exponentialRampToValueAtTime(0.015, now + dur * 0.85);
      tickGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      tick.connect(tickFilter);
      tickFilter.connect(tickGain);
      tickGain.connect(ctx.destination);
      tick.start(now);
      tick.stop(now + dur + 0.05);

      // Whoosh noise
      var bufferSize = Math.floor(ctx.sampleRate * dur);
      var buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
      var noise = ctx.createBufferSource();
      noise.buffer = buffer;
      var noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'lowpass';
      noiseFilter.frequency.setValueAtTime(3200, now);
      noiseFilter.frequency.exponentialRampToValueAtTime(350, now + dur);
      var noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.0001, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.1, now + 0.12);
      noiseGain.gain.exponentialRampToValueAtTime(0.04, now + dur * 0.55);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + dur + 0.05);

      // Rising / falling tone
      var tone = ctx.createOscillator();
      var toneGain = ctx.createGain();
      tone.type = 'sawtooth';
      tone.frequency.setValueAtTime(160, now);
      tone.frequency.exponentialRampToValueAtTime(560, now + dur * 0.32);
      tone.frequency.exponentialRampToValueAtTime(120, now + dur);
      toneGain.gain.setValueAtTime(0.035, now);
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
      o.frequency.setValueAtTime(720, now);
      o.frequency.exponentialRampToValueAtTime(240, now + 0.3);
      g.gain.setValueAtTime(0.1, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now);
      o.stop(now + 0.36);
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
    // Show current / last asked question on the level panel
    var qPanel = $('math-spin-current-q');
    if (qPanel) {
      if (state.current && state.current.question) {
        qPanel.textContent = state.current.question;
        qPanel.classList.remove('hidden');
      } else if (!state.active) {
        qPanel.textContent = '';
        qPanel.classList.add('hidden');
      }
    }
  }

  function extractOptions(q) {
    var raw = q.options || q.choices || [q.a, q.b, q.c, q.d].filter(Boolean);
    if (!raw || !raw.length) return [];
    return raw.map(function (o) {
      if (o == null) return '';
      if (typeof o === 'string' || typeof o === 'number') return String(o).trim();
      if (typeof o === 'object') {
        return String(o.text || o.label || o.value || o.option || o.answer || '').trim();
      }
      return String(o).trim();
    }).filter(Boolean);
  }

  function extractAnswer(q, options) {
    var ans = q.answer != null ? q.answer : (q.correct != null ? q.correct : q.correctAnswer);
    ans = String(ans == null ? '' : ans).trim();
    if (/^[A-D]$/i.test(ans) && options && options.length) {
      var idx = ans.toUpperCase().charCodeAt(0) - 65;
      if (idx >= 0 && idx < options.length) return String(options[idx]).trim().toLowerCase();
    }
    // If answer is still a letter object
    if (typeof q.correct === 'object' && q.correct && q.correct.text) {
      return String(q.correct.text).trim().toLowerCase();
    }
    return ans.toLowerCase();
  }

  function ageAllowed(q) {
    // Prefer explicit minAge/maxAge; else map British KS / grade to ~7–16
    var minA = q.minAge != null ? Number(q.minAge) : null;
    var maxA = q.maxAge != null ? Number(q.maxAge) : null;
    if (minA != null && maxA != null) {
      return maxA >= AGE_MIN && minA <= AGE_MAX;
    }
    var level = String(q.level || q.ks || q.keyStage || '').toUpperCase();
    var grade = String(q.grade || '').toLowerCase();
    // KS1 ≈ 5–7 (borderline), KS2 ≈ 7–11, KS3 ≈ 11–14, KS4 ≈ 14–16
    if (/KS1|YEAR\s*[1-2]|GRADE\s*[1-2]/.test(level) || /year\s*[1-2]/.test(grade)) return false;
    if (/KS2|KS3|KS4|YEAR\s*(7|8|9|10|11|12|13)|GRADE\s*(6|7|8|9|10|11|12)/.test(level + ' ' + grade)) return true;
    if (/year\s*(7|8|9|10|11)/.test(grade)) return true;
    // Default allow math-ish items without level when bank is thin
    return true;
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
      function () { var a = 20 + Math.floor(Math.random() * 80); return { q: 'Half of ' + a + ' is?', a: String(a / 2) }; },
      function () { var a = 2 + Math.floor(Math.random() * 8), b = 2 + Math.floor(Math.random() * 8); return { q: 'What is the mean of ' + a + ' and ' + b + '?', a: String((a + b) / 2) }; },
      function () { var a = 12 + Math.floor(Math.random() * 30); return { q: 'What is the square root of ' + (a * a) + '?', a: String(a) }; }
    ];
    var out = [];
    for (var i = 0; i < n; i++) {
      var item = ops[Math.floor(Math.random() * ops.length)]();
      var correct = item.a;
      var opts = [correct];
      while (opts.length < 4) {
        var noise = String(Number(correct) + (Math.floor(Math.random() * 11) - 5) || Math.floor(Math.random() * 50));
        if (noise !== correct && opts.indexOf(noise) < 0) opts.push(noise);
      }
      for (var j = opts.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1));
        var tmp = opts[j]; opts[j] = opts[k]; opts[k] = tmp;
      }
      out.push({
        question: item.q,
        options: opts,
        answer: String(correct).toLowerCase(),
        subject: 'math',
        imageUrl: null,
        formula: null
      });
    }
    return out;
  }

  async function loadBank() {
    state.bank = [];
    // Prefer admin-saved bank (from download/upload + edit UI)
    try {
      var adminBank = JSON.parse(localStorage.getItem('sevenk_math_spin_bank_v1') || localStorage.getItem('sevenk_math_spin_bank_admin_v1') || '[]');
      if (Array.isArray(adminBank) && adminBank.length) {
        state.bank = adminBank.map(function (q) {
          var opts = extractOptions(q);
          return {
            question: q.question || q.q || '',
            options: opts,
            answer: extractAnswer(q, opts),
            subject: String(q.subject || 'math').toLowerCase(),
            level: q.level || '',
            grade: q.grade || '',
            minAge: q.minAge,
            maxAge: q.maxAge,
            imageUrl: q.imageUrl || q.image || null,
            formula: q.formula || null
          };
        }).filter(function (q) { return q.question && ageAllowed(q); });
      }
    } catch (e) {}
    var sources = [
      '/competition-questions-seed.json',
      '/data/math-spin-questions.json',
      '/admin/math-spin-bank.json'
    ];
    for (var s = 0; s < sources.length; s++) {
      try {
        var res = await fetch(sources[s], { cache: 'no-cache' });
        if (!res.ok) continue;
        var data = await res.json();
        var list = Array.isArray(data) ? data : (data.questions || data.items || data.bank || []);
        var mapped = list.map(function (q) {
          var opts = extractOptions(q);
          var ans = extractAnswer(q, opts);
          return {
            question: q.question || q.q || q.prompt || '',
            options: opts,
            answer: ans,
            subject: String(q.subject || q.category || '').toLowerCase(),
            level: q.level || q.ks || '',
            grade: q.grade || '',
            minAge: q.minAge,
            maxAge: q.maxAge,
            imageUrl: q.imageUrl || q.image || q.picture || q.img || null,
            formula: q.formula || q.latex || null,
            raw: q
          };
        }).filter(function (q) {
          return q.question && ageAllowed(q);
        });
        if (mapped.length) {
          // Merge; admin-local items already present keep priority
          if (state.bank.length < 8) state.bank = state.bank.concat(mapped);
        }
      } catch (e) {}
    }
  }

  function isMathQ(q) {
    if (/math|numer|arith|algebra|geometry|percent|fraction|number|calculus|stat/.test(q.subject || '')) return true;
    if (/what is \d|[\d]+\s*[+\-×x*/÷=]|percent|%|squared|÷|×|mean|median|mode/.test((q.question || '').toLowerCase())) return true;
    return false;
  }

  function availableSegs() {
    return state.wheelSegs.filter(function (s) { return s && !s.used; });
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

    // Leave 3–5 unasked: choose leftover randomly in [MIN_LEFT_UNASKED, MAX_LEFT_UNASKED]
    var leave = MIN_LEFT_UNASKED + Math.floor(Math.random() * (MAX_LEFT_UNASKED - MIN_LEFT_UNASKED + 1));
    state.targetAsk = Math.max(1, POINT_BAG.length - leave);
    state.askedCount = 0;

    state.trial = [];
    state.wheelSegs = [];
    for (var k = 0; k < POINT_BAG.length; k++) {
      var q = qs[k % qs.length];
      var opts = (q.options || []).slice(0, 4);
      if (opts.length < 2) {
        var gen = genMathQuestions(1)[0];
        q = gen;
        opts = gen.options.slice();
      }
      // Ensure plain strings
      opts = opts.map(function (o) { return typeof o === 'object' ? String(o.text || o.label || '') : String(o); }).filter(Boolean);
      while (opts.length < 4) {
        opts.push(String(Math.floor(Math.random() * 99)));
      }
      var ans = String(q.answer || '').toLowerCase();
      if (!ans && opts.length) ans = String(opts[0]).toLowerCase();
      var item = {
        n: k + 1,
        pts: bag[k],
        question: q.question,
        options: opts,
        answer: ans,
        used: false,
        imageUrl: q.imageUrl || null,
        formula: q.formula || null
      };
      state.trial.push(item);
      state.wheelSegs.push({
        n: k + 1,
        pts: bag[k],
        label: String(bag[k]),
        item: item,
        used: false
      });
    }
  }

  var COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4', '#a855f7', '#ec4899', '#14b8a6', '#eab308', '#3b82f6'];

  function drawWheel() {
    var canvas = $('math-spin-wheel');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var W = canvas.width, H = canvas.height;
    var cx = W / 2, cy = H / 2, R = Math.min(cx, cy) - 14;
    // ALWAYS use full original segment count — never shrink the pie
    var segs = state.wheelSegs.length ? state.wheelSegs : POINT_BAG.map(function (p, i) {
      return { label: String(p), pts: p, used: false };
    });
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
      var used = !!(segs[i] && segs[i].used);

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, start, end);
      ctx.closePath();

      if (used) {
        // Empty / treated slice — visible removal
        ctx.fillStyle = 'rgba(148,163,184,0.35)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(100,116,139,0.7)';
        ctx.lineWidth = 2;
        ctx.stroke();
        // Hatch marks
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = 'rgba(71,85,105,0.45)';
        ctx.lineWidth = 1.5;
        for (var h = -R; h < R * 2; h += 10) {
          ctx.beginPath();
          ctx.moveTo(cx - R + h, cy - R);
          ctx.lineTo(cx - R + h + R, cy + R);
          ctx.stroke();
        }
        ctx.restore();
        // Check / empty label
        var midU = start + arc / 2;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(midU);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#64748b';
        ctx.font = 'bold 13px Nunito,Segoe UI,sans-serif';
        ctx.fillText('✓', R - 12, 5);
        ctx.restore();
      } else {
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
    }

    // Center SPIN hub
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
    var x = (ev.clientX - rect.left) * (canvas.width / rect.width);
    var y = (ev.clientY - rect.top) * (canvas.height / rect.height);
    var cx = canvas.width / 2, cy = canvas.height / 2;
    var dx = x - cx, dy = y - cy;
    return (dx * dx + dy * dy) <= (48 * 48);
  }

  function animateSpin(onDone) {
    var from = state.rotation;
    var to = state.targetRot;
    var duration = 3800 + Math.random() * 1200;
    var start = performance.now();
    playSpinSound(duration);

    function easeOutCubic(t) {
      return 1 - Math.pow(1 - t, 3);
    }
    function frame(now) {
      var t = Math.min(1, (now - start) / duration);
      var e = easeOutCubic(t);
      state.rotation = from + (to - from) * e;
      drawWheel();
      if (t < 1) {
        state.anim = requestAnimationFrame(frame);
      } else {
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

  function pickAvailableIndex(preferred) {
    var segs = state.wheelSegs;
    var n = segs.length;
    if (!n) return -1;
    var start = ((preferred % n) + n) % n;
    // Prefer exact preferred if available
    if (segs[start] && !segs[start].used) return start;
    // Move slightly to next available (clockwise)
    for (var step = 1; step < n; step++) {
      var i = (start + step) % n;
      if (segs[i] && !segs[i].used) return i;
    }
    return -1;
  }

  function doSpin() {
    if (!state.active || state.spinning || state.current) return;
    var avail = availableSegs();
    if (!avail.length || state.askedCount >= state.targetAsk) {
      endTrial(true);
      return;
    }
    var n = state.wheelSegs.length;
    var arc = (Math.PI * 2) / n;
    // Random among available only
    var availIdx = [];
    for (var i = 0; i < n; i++) {
      if (state.wheelSegs[i] && !state.wheelSegs[i].used) availIdx.push(i);
    }
    var preferred = availIdx[Math.floor(Math.random() * availIdx.length)];
    var pick = preferred;
    var targetMid = -Math.PI / 2 - (pick + 0.5) * arc;
    var spins = 5 + Math.floor(Math.random() * 3);
    state.targetRot = state.rotation + spins * Math.PI * 2 + (targetMid - (state.rotation % (Math.PI * 2)));
    if ($('math-spin-log')) {
      $('math-spin-log').textContent =
        state.names[state.turn] + ' is spinning… (' + availIdx.length + ' open on wheel, will leave some unasked)';
    }
    animateSpin(function () {
      // If landed index somehow used, snap to next available
      var landedIdx = pickAvailableIndex(pick);
      if (landedIdx < 0) {
        endTrial(true);
        return;
      }
      var landed = state.wheelSegs[landedIdx];
      // Mark treated — do NOT remove from array; keep pie full with empty slice
      landed.used = true;
      if (landed.item) landed.item.used = true;

      var item = landed.item;
      if (!item) {
        endTrial(true);
        return;
      }
      state.current = item;
      state.choice = null;
      drawWheel(); // same segment count; treated slice empty
      if ($('math-spin-log')) {
        $('math-spin-log').textContent =
          'Landed on ' + item.pts + ' pts · ' + availableSegs().length + ' still open on wheel';
      }
      showQuestion(item);
    });
  }

  function renderQuestionText(el, item) {
    if (!el || !item) return;
    // Support simple formula markers; browsers show unicode/math fine
    var text = item.question || '';
    if (item.formula) {
      text = text + '  ' + item.formula;
    }
    el.textContent = text;
    el.style.fontWeight = '900';
    el.style.fontSize = '1.35rem';
    el.style.color = '#0f172a';
    el.style.lineHeight = '1.35';
  }

  function showQuestion(item) {
    var box = $('math-spin-qbox');
    if (!box) return;
    box.classList.remove('hidden');
    renderQuestionText($('math-spin-qtext'), item);
    if ($('math-spin-qpts')) $('math-spin-qpts').textContent = String(item.pts);

    // Picture for duration of question
    var imgHost = $('math-spin-qimg');
    if (imgHost) {
      imgHost.innerHTML = '';
      if (item.imageUrl) {
        var img = document.createElement('img');
        img.src = item.imageUrl;
        img.alt = 'Question illustration';
        img.style.maxWidth = '100%';
        img.style.maxHeight = '180px';
        img.style.borderRadius = '12px';
        img.style.margin = '0.4rem 0';
        imgHost.appendChild(img);
        imgHost.classList.remove('hidden');
      } else {
        imgHost.classList.add('hidden');
      }
    }

    var ch = $('math-spin-choices');
    if (!ch) return;
    ch.innerHTML = '';
    state.choice = null;
    var opts = item.options || [];
    if (!opts.length) {
      // Last-resort generated distractors so buttons always appear
      var gen = genMathQuestions(1)[0];
      opts = gen.options;
      item.options = opts;
      if (!item.answer) item.answer = String(gen.answer).toLowerCase();
    }
    opts.forEach(function (opt, idx) {
      var label = typeof opt === 'object' ? String(opt.text || opt.label || '') : String(opt);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'math-spin-choice';
      b.setAttribute('data-opt', label);
      // Glass / transparent look so answer is readable on any bg
      b.style.cssText = [
        'background:rgba(255,255,255,0.55)',
        'backdrop-filter:blur(8px)',
        '-webkit-backdrop-filter:blur(8px)',
        'border:2px solid rgba(99,102,241,0.45)',
        'border-radius:14px',
        'padding:0.7rem 1rem',
        'margin:0.35rem 0',
        'width:100%',
        'font-weight:800',
        'font-size:1.1rem',
        'color:#0f172a',
        'cursor:pointer',
        'text-align:left',
        'transition:background 0.15s,border-color 0.15s,transform 0.1s'
      ].join(';');
      b.innerHTML = '<span style="opacity:0.7;margin-right:0.5rem">' + String.fromCharCode(65 + idx) + '.</span> ' + label;
      b.onclick = function () {
        if (state.mode === 'cpu' && state.turn === 2) return;
        if (!state.current) return;
        state.choice = label;
        ch.querySelectorAll('.math-spin-choice').forEach(function (x) {
          x.classList.remove('selected');
          x.style.background = 'rgba(255,255,255,0.55)';
          x.style.borderColor = 'rgba(99,102,241,0.45)';
          x.style.transform = 'scale(1)';
        });
        b.classList.add('selected');
        b.style.background = 'rgba(99,102,241,0.35)';
        b.style.borderColor = '#4f46e5';
        b.style.transform = 'scale(1.02)';
        if ($('btn-math-spin-submit')) $('btn-math-spin-submit').disabled = false;
        speak('Is that your final answer?');
        if ($('math-spin-status')) {
          $('math-spin-status').textContent = 'Selected: ' + label + ' — tap Submit if that is your final answer.';
        }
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

    // Bold question (+ picture) on panel ABOVE the wheel
    showQuestionOnPanel(item);
    updateHud();
    speak('For ' + item.pts + ' points. ' + item.question);
    if ($('math-spin-status')) $('math-spin-status').textContent = 'Select one answer, then Submit.';

    if (state.mode === 'cpu' && state.turn === 2) {
      setTimeout(function () {
        if (!state.current) return;
        var correct = item.answer;
        var pickOpt = opts.find(function (o) {
          return String(typeof o === 'object' ? o.text : o).trim().toLowerCase() === correct;
        }) || opts[0];
        var pickLabel = typeof pickOpt === 'object' ? String(pickOpt.text || '') : String(pickOpt);
        var acc = 0.4 + state.level * 0.07;
        if (Math.random() > acc && opts.length > 1) {
          var r = opts[Math.floor(Math.random() * opts.length)];
          pickLabel = typeof r === 'object' ? String(r.text || '') : String(r);
        }
        state.choice = pickLabel;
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
    var correctAns = String(item.answer || '').trim().toLowerCase();
    var correct = typed && typed === correctAns;
    var gained = 0;
    var note = '';

    // Visual: green correct, red others
    var ch = $('math-spin-choices');
    if (ch) {
      ch.querySelectorAll('.math-spin-choice').forEach(function (btn) {
        var val = (btn.getAttribute('data-opt') || '').trim().toLowerCase();
        if (val === correctAns) {
          btn.style.background = 'rgba(34,197,94,0.55)';
          btn.style.borderColor = '#16a34a';
          btn.style.color = '#052e16';
        } else if (state.choice && val === typed) {
          btn.style.background = 'rgba(239,68,68,0.5)';
          btn.style.borderColor = '#dc2626';
        } else {
          btn.style.opacity = '0.55';
        }
        btn.disabled = true;
        btn.style.cursor = 'default';
      });
    }

    if (late || !typed) {
      gained = -item.pts;
      note = 'Too late — lost ' + item.pts + ' points. The correct answer is ' + item.answer + '.';
      beep(false);
    } else if (!correct) {
      gained = -item.pts;
      note = 'Wrong — lost ' + item.pts + ' points. The correct answer is ' + item.answer + '.';
      beep(false);
    } else if (elapsed <= 10) {
      gained = Math.round(item.pts * 1.2);
      note = 'Correct! The correct answer is ' + item.answer + '. Fast bonus — +' + gained + ' points.';
      beep(true);
    } else {
      gained = item.pts;
      note = 'Correct! The correct answer is ' + item.answer + '. +' + gained + ' points.';
      beep(true);
    }

    state.scores[state.turn] = (state.scores[state.turn] || 0) + gained;
    if (state.turn === 1 && gained > 0) state.usd += gained * USD_PER_POINT;
    state.askedCount += 1;
    updateHud();
    if ($('math-spin-status')) $('math-spin-status').textContent = note;
    if ($('math-spin-log')) $('math-spin-log').textContent = state.names[state.turn] + ': ' + note;
    speak(note.indexOf('The correct answer is') >= 0 ? note : ('The correct answer is ' + item.answer + '. ' + note));
    state.current = null;
    state.index += 1;
    if ($('btn-math-spin-submit')) $('btn-math-spin-submit').disabled = true;

    setTimeout(function () {
      $('math-spin-qbox')?.classList.add('hidden');
      hideQuestionPanel();
      var left = availableSegs().length;
      if (!left || state.askedCount >= state.targetAsk || left <= MIN_LEFT_UNASKED - 1) {
        endTrial(true);
        return;
      }
      state.turn = state.mode === 'solo' ? 1 : (state.turn === 1 ? 2 : 1);
      if ($('math-spin-log')) {
        $('math-spin-log').textContent =
          state.names[state.turn] + "'s turn — tap SPIN. " + left + ' still open (some will stay unasked).';
      }
      if (state.mode === 'cpu' && state.turn === 2) setTimeout(doSpin, 800);
    }, 2200);
  }

  function openBoard() {
    document.querySelectorAll('#panel-puzzle .game-board-wrap').forEach(function (el) {
      el.classList.add('hidden');
    });
    $('game-math-spin')?.classList.remove('hidden');
    ensureHudQuestionSlot();
    updateHud();
    if (!state.wheelSegs.length) {
      state.wheelSegs = POINT_BAG.map(function (p, i) {
        return { n: i + 1, pts: p, label: String(p), used: false };
      });
    }
    drawWheel();
  }

  function ensureHudQuestionSlot() {
    // Bold question + picture panel ABOVE the spinning wheel (player always sees it)
    var board = $('game-math-spin');
    var wheel = $('math-spin-wheel');
    var panel = $('math-spin-question-panel');
    if (!panel) {
      panel = document.createElement('div');
      panel.id = 'math-spin-question-panel';
      panel.setAttribute('aria-live', 'polite');
      panel.style.cssText = [
        'display:none',
        'width:100%',
        'max-width:720px',
        'margin:0 auto 0.75rem auto',
        'padding:0.85rem 1.1rem',
        'background:linear-gradient(135deg,#eef2ff 0%,#f8fafc 100%)',
        'border:3px solid #4f46e5',
        'border-radius:16px',
        'box-shadow:0 8px 24px rgba(79,70,229,0.18)',
        'text-align:center',
        'box-sizing:border-box'
      ].join(';');
      panel.innerHTML =
        '<div id="math-spin-qpts-badge" style="display:inline-block;background:#4f46e5;color:#fff;font-weight:900;font-size:0.85rem;padding:0.2rem 0.65rem;border-radius:999px;margin-bottom:0.4rem;"></div>' +
        '<div id="math-spin-current-q" style="font-weight:900;font-size:clamp(1.15rem,2.8vw,1.55rem);color:#0f172a;line-height:1.35;letter-spacing:-0.01em;"></div>' +
        '<div id="math-spin-qimg" class="hidden" style="margin-top:0.55rem;"></div>' +
        '<div id="math-spin-q-formula" class="hidden" style="margin-top:0.35rem;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:1rem;color:#312e81;font-weight:700;"></div>';
      // Insert above the wheel when possible
      if (wheel && wheel.parentNode) {
        wheel.parentNode.insertBefore(panel, wheel);
      } else if (board) {
        board.insertBefore(panel, board.firstChild);
      } else {
        document.body.appendChild(panel);
      }
    }
    // Also keep qbox image host for answer area if present
    if ($('math-spin-qbox') && !$('math-spin-qbox-img')) {
      var host = document.createElement('div');
      host.id = 'math-spin-qbox-img';
      host.className = 'hidden';
      var qt = $('math-spin-qtext');
      if (qt && qt.parentNode) qt.parentNode.insertBefore(host, qt.nextSibling);
      else $('math-spin-qbox').appendChild(host);
    }
  }

  function showQuestionOnPanel(item) {
    ensureHudQuestionSlot();
    var panel = $('math-spin-question-panel');
    if (!panel || !item) return;
    panel.style.display = 'block';
    var qEl = $('math-spin-current-q');
    if (qEl) {
      qEl.textContent = item.question || '';
      qEl.style.fontWeight = '900';
    }
    var badge = $('math-spin-qpts-badge');
    if (badge) badge.textContent = item.pts + ' pts';
    var imgHost = $('math-spin-qimg');
    if (imgHost) {
      imgHost.innerHTML = '';
      if (item.imageUrl) {
        var img = document.createElement('img');
        img.src = item.imageUrl;
        img.alt = 'Question picture';
        img.style.cssText = 'max-width:100%;max-height:220px;border-radius:12px;border:2px solid #c7d2fe;object-fit:contain;background:#fff;';
        imgHost.appendChild(img);
        imgHost.classList.remove('hidden');
        imgHost.style.display = 'block';
      } else {
        imgHost.classList.add('hidden');
        imgHost.style.display = 'none';
      }
    }
    var formEl = $('math-spin-q-formula');
    if (formEl) {
      if (item.formula) {
        formEl.textContent = item.formula;
        formEl.classList.remove('hidden');
        formEl.style.display = 'block';
      } else {
        formEl.textContent = '';
        formEl.classList.add('hidden');
        formEl.style.display = 'none';
      }
    }
  }

  function hideQuestionPanel() {
    var panel = $('math-spin-question-panel');
    if (panel) panel.style.display = 'none';
    var imgHost = $('math-spin-qimg');
    if (imgHost) { imgHost.innerHTML = ''; imgHost.classList.add('hidden'); }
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
    hideQuestionPanel();
    var leave = POINT_BAG.length - state.targetAsk;
    var log = 'Trial: up to ' + state.targetAsk + ' spins (about ' + leave + ' left unasked on the wheel). Max ~$' +
      TARGET_USD.toLocaleString() + ' if all correct. ' + state.names[1] + ' spins first — tap SPIN in the centre.';
    if ($('math-spin-log')) $('math-spin-log').textContent = log;
    speak(state.names[1] + ' spins first.');
  }

  function endTrial(announce) {
    // Kill session mid-way or at natural end
    state.active = false;
    clearInterval(state.timer);
    state.timer = null;
    state.current = null;
    if ($('btn-math-spin-spin')) $('btn-math-spin-spin').disabled = true;
    if ($('btn-math-spin-end')) $('btn-math-spin-end').disabled = true;
    if ($('btn-math-spin-start')) $('btn-math-spin-start').disabled = false;
    $('math-spin-qbox')?.classList.add('hidden');
    hideQuestionPanel();
    maybeLevelUp();
    if (!announce) return;
    var left = availableSegs().length;
    var msg = state.mode === 'solo'
      ? ('Trial over! You scored ' + state.scores[1] + ' points (~$' + (Math.max(0, state.scores[1]) * USD_PER_POINT).toLocaleString() + '). ' + left + ' question(s) left unasked on the wheel.')
      : (state.names[1] + ' ' + state.scores[1] + ', ' + state.names[2] + ' ' + state.scores[2] + '. ' + left + ' left unasked.');
    if ($('math-spin-log')) $('math-spin-log').textContent = msg;
    speak(msg);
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

  function wire() {
    loadSave();
    ensureHudQuestionSlot();
    updateHud();
    $('btn-open-math-spin')?.addEventListener('click', async function () {
      openBoard();
      if (!state.bank.length) await loadBank();
      if (!state.wheelSegs.length) {
        state.wheelSegs = POINT_BAG.map(function (p, i) {
          return { n: i + 1, pts: p, label: String(p), used: false };
        });
      }
      drawWheel();
    });
    $('btn-math-spin-back')?.addEventListener('click', function () {
      // Stopping halfway concludes and kills the session
      endTrial(true);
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
    $('btn-math-spin-end')?.addEventListener('click', function () {
      endTrial(true);
    });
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
