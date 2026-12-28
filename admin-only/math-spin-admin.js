/**
 * Math Spin – Admin Question Bank
 * - Download bank as plain text / JSON
 * - Upload text or JSON back
 * - Edit questions, attach pictures, set age 7–16, save
 *
 * Expects (optional) host page elements:
 *   #ms-admin-list, #ms-admin-editor, #ms-btn-download, #ms-btn-upload,
 *   #ms-file-upload, #ms-btn-add, #ms-btn-save, #ms-status
 * Or call MathSpinAdmin.mount(containerEl)
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'sevenk_math_spin_bank_admin_v1';
  var AGE_MIN = 7;
  var AGE_MAX = 16;

  var bank = [];

  function uid() {
    return 'ms-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function normalizeItem(raw) {
    raw = raw || {};
    var opts = raw.options || raw.choices || [];
    if (!Array.isArray(opts)) opts = [];
    opts = opts.map(function (o) {
      if (o == null) return '';
      if (typeof o === 'string' || typeof o === 'number') return String(o);
      return String(o.text || o.label || o.value || '');
    }).filter(Boolean);
    while (opts.length < 4) opts.push('');
    opts = opts.slice(0, 4);
    var ans = raw.answer != null ? raw.answer : (raw.correct != null ? raw.correct : '');
    ans = String(ans).trim();
    if (/^[A-D]$/i.test(ans) && opts.length) {
      var idx = ans.toUpperCase().charCodeAt(0) - 65;
      if (opts[idx]) ans = opts[idx];
    }
    return {
      id: raw.id || uid(),
      subject: String(raw.subject || 'math').toLowerCase(),
      question: String(raw.question || raw.q || '').trim(),
      options: opts,
      answer: ans,
      minAge: raw.minAge != null ? Number(raw.minAge) : AGE_MIN,
      maxAge: raw.maxAge != null ? Number(raw.maxAge) : AGE_MAX,
      imageUrl: raw.imageUrl || raw.image || raw.picture || '',
      formula: raw.formula || raw.latex || '',
      level: raw.level || '',
      grade: raw.grade || ''
    };
  }

  function loadLocal() {
    try {
      var d = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(d)) bank = d.map(normalizeItem);
    } catch (e) { bank = []; }
  }

  function saveLocal() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(bank)); } catch (e) {}
  }

  /** Plain-text export (human editable) */
  function toTextFile() {
    var lines = [];
    lines.push('# Math Spin Question Bank');
    lines.push('# Ages ' + AGE_MIN + '–' + AGE_MAX);
    lines.push('# Format per question (blank line separates questions):');
    lines.push('# Q: question text');
    lines.push('# A: option A');
    lines.push('# B: option B');
    lines.push('# C: option C');
    lines.push('# D: option D');
    lines.push('# ANSWER: correct option text OR letter A-D');
    lines.push('# AGE: min-max   e.g. AGE: 8-14');
    lines.push('# IMAGE: url or data URL (optional)');
    lines.push('# FORMULA: optional math formula text');
    lines.push('');
    bank.forEach(function (q, i) {
      lines.push('Q: ' + q.question);
      lines.push('A: ' + (q.options[0] || ''));
      lines.push('B: ' + (q.options[1] || ''));
      lines.push('C: ' + (q.options[2] || ''));
      lines.push('D: ' + (q.options[3] || ''));
      lines.push('ANSWER: ' + q.answer);
      lines.push('AGE: ' + (q.minAge || AGE_MIN) + '-' + (q.maxAge || AGE_MAX));
      if (q.imageUrl) lines.push('IMAGE: ' + q.imageUrl);
      if (q.formula) lines.push('FORMULA: ' + q.formula);
      if (q.subject) lines.push('SUBJECT: ' + q.subject);
      lines.push('');
    });
    return lines.join('\n');
  }

  function toJsonFile() {
    return JSON.stringify({ version: 1, ageMin: AGE_MIN, ageMax: AGE_MAX, questions: bank }, null, 2);
  }

  /** Parse plain text bank back into items */
  function fromTextFile(text) {
    var blocks = String(text || '').replace(/\r\n/g, '\n').split(/\n\s*\n/);
    var out = [];
    blocks.forEach(function (block) {
      var lines = block.split('\n').map(function (l) { return l.trim(); }).filter(function (l) {
        return l && !l.startsWith('#');
      });
      if (!lines.length) return;
      var item = { options: ['', '', '', ''], minAge: AGE_MIN, maxAge: AGE_MAX, subject: 'math' };
      lines.forEach(function (line) {
        var m = line.match(/^(Q|A|B|C|D|ANSWER|AGE|IMAGE|FORMULA|SUBJECT)\s*:\s*(.*)$/i);
        if (!m) {
          if (!item.question) item.question = line;
          return;
        }
        var key = m[1].toUpperCase();
        var val = m[2].trim();
        if (key === 'Q') item.question = val;
        else if (key === 'A') item.options[0] = val;
        else if (key === 'B') item.options[1] = val;
        else if (key === 'C') item.options[2] = val;
        else if (key === 'D') item.options[3] = val;
        else if (key === 'ANSWER') item.answer = val;
        else if (key === 'IMAGE') item.imageUrl = val;
        else if (key === 'FORMULA') item.formula = val;
        else if (key === 'SUBJECT') item.subject = val.toLowerCase();
        else if (key === 'AGE') {
          var am = val.match(/(\d+)\s*[-–to]+\s*(\d+)/i);
          if (am) { item.minAge = Number(am[1]); item.maxAge = Number(am[2]); }
        }
      });
      if (item.question) out.push(normalizeItem(item));
    });
    return out;
  }

  function fromJsonFile(text) {
    var data = JSON.parse(text);
    var list = Array.isArray(data) ? data : (data.questions || data.items || data.bank || []);
    return list.map(normalizeItem);
  }

  function downloadBlob(filename, content, mime) {
    var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function setStatus(el, msg, ok) {
    if (!el) return;
    el.textContent = msg;
    el.style.color = ok === false ? '#b91c1c' : (ok ? '#15803d' : '#334155');
  }

  function fileToDataUrl(file) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(r.result); };
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  function mount(root) {
    if (!root) return;
    loadLocal();
    root.innerHTML = '' +
      '<div class="ms-admin" style="font-family:Nunito,system-ui,sans-serif;max-width:960px;margin:0 auto;padding:1rem;">' +
      '<h2 style="margin:0 0 0.5rem;color:#312e81;">Math Spin – Question Bank (ages ' + AGE_MIN + '–' + AGE_MAX + ')</h2>' +
      '<p style="color:#475569;margin:0 0 1rem;">Download as text, edit offline, upload back. Add pictures per question. Changes save to this device and feed the game bank.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1rem;">' +
      '<button type="button" id="ms-btn-download-txt" class="ms-btn">Download as text (.txt)</button>' +
      '<button type="button" id="ms-btn-download-json" class="ms-btn">Download as JSON</button>' +
      '<label class="ms-btn" style="cursor:pointer;display:inline-block;">Upload text/JSON<input type="file" id="ms-file-upload" accept=".txt,.json,text/plain,application/json" style="display:none;"></label>' +
      '<button type="button" id="ms-btn-add" class="ms-btn primary">+ Add question</button>' +
      '<button type="button" id="ms-btn-save" class="ms-btn primary">Save bank</button>' +
      '</div>' +
      '<div id="ms-status" style="min-height:1.4em;margin-bottom:0.75rem;font-weight:700;"></div>' +
      '<div id="ms-admin-list"></div>' +
      '</div>';

    var style = document.createElement('style');
    style.textContent = '' +
      '.ms-admin .ms-btn{background:#e0e7ff;border:2px solid #6366f1;border-radius:10px;padding:0.45rem 0.85rem;font-weight:800;cursor:pointer;}' +
      '.ms-admin .ms-btn.primary{background:#4f46e5;color:#fff;}' +
      '.ms-admin .ms-card{background:#fff;border:2px solid #c7d2fe;border-radius:14px;padding:0.85rem;margin-bottom:0.75rem;}' +
      '.ms-admin .ms-card label{display:block;font-weight:700;font-size:0.85rem;color:#475569;margin-top:0.35rem;}' +
      '.ms-admin .ms-card input,.ms-admin .ms-card textarea{width:100%;box-sizing:border-box;padding:0.4rem 0.55rem;border-radius:8px;border:1px solid #cbd5e1;font:inherit;}' +
      '.ms-admin .ms-card .row{display:grid;grid-template-columns:1fr 1fr;gap:0.5rem;}' +
      '.ms-admin .ms-preview{max-width:180px;max-height:120px;border-radius:8px;margin-top:0.35rem;border:1px solid #e2e8f0;}';
    root.appendChild(style);

    var status = root.querySelector('#ms-status');
    var list = root.querySelector('#ms-admin-list');

    function render() {
      list.innerHTML = '';
      if (!bank.length) {
        list.innerHTML = '<p style="color:#64748b;">No questions yet. Add one or upload a text/JSON file.</p>';
        return;
      }
      bank.forEach(function (q, idx) {
        var card = document.createElement('div');
        card.className = 'ms-card';
        card.innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">' +
          '<strong>#' + (idx + 1) + '</strong>' +
          '<button type="button" data-del="' + idx + '" class="ms-btn" style="background:#fee2e2;border-color:#ef4444;">Delete</button>' +
          '</div>' +
          '<label>Question</label><textarea data-f="question" data-i="' + idx + '" rows="2"></textarea>' +
          '<div class="row">' +
          '<div><label>A</label><input data-f="o0" data-i="' + idx + '"></div>' +
          '<div><label>B</label><input data-f="o1" data-i="' + idx + '"></div>' +
          '<div><label>C</label><input data-f="o2" data-i="' + idx + '"></div>' +
          '<div><label>D</label><input data-f="o3" data-i="' + idx + '"></div>' +
          '</div>' +
          '<div class="row">' +
          '<div><label>Correct answer (text or A–D)</label><input data-f="answer" data-i="' + idx + '"></div>' +
          '<div><label>Age range (min–max)</label><input data-f="age" data-i="' + idx + '" placeholder="7-16"></div>' +
          '</div>' +
          '<label>Formula (optional)</label><input data-f="formula" data-i="' + idx + '">' +
          '<label>Picture URL or upload</label>' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center;">' +
          '<input data-f="imageUrl" data-i="' + idx + '" style="flex:1;min-width:160px;" placeholder="https://… or data:image…">' +
          '<label class="ms-btn" style="cursor:pointer;">Choose picture<input type="file" accept="image/*" data-pic="' + idx + '" style="display:none;"></label>' +
          '</div>' +
          '<div data-prev="' + idx + '"></div>';
        list.appendChild(card);

        card.querySelector('[data-f="question"]').value = q.question;
        card.querySelector('[data-f="o0"]').value = q.options[0] || '';
        card.querySelector('[data-f="o1"]').value = q.options[1] || '';
        card.querySelector('[data-f="o2"]').value = q.options[2] || '';
        card.querySelector('[data-f="o3"]').value = q.options[3] || '';
        card.querySelector('[data-f="answer"]').value = q.answer || '';
        card.querySelector('[data-f="age"]').value = (q.minAge || AGE_MIN) + '-' + (q.maxAge || AGE_MAX);
        card.querySelector('[data-f="formula"]').value = q.formula || '';
        card.querySelector('[data-f="imageUrl"]').value = q.imageUrl || '';
        if (q.imageUrl) {
          var prev = card.querySelector('[data-prev="' + idx + '"]');
          prev.innerHTML = '<img class="ms-preview" src="' + q.imageUrl.replace(/"/g, '&quot;') + '" alt="preview">';
        }
      });

      list.querySelectorAll('[data-f]').forEach(function (inp) {
        inp.addEventListener('change', function () {
          var i = Number(inp.getAttribute('data-i'));
          var f = inp.getAttribute('data-f');
          if (!bank[i]) return;
          if (f === 'question') bank[i].question = inp.value;
          else if (f === 'answer') bank[i].answer = inp.value;
          else if (f === 'formula') bank[i].formula = inp.value;
          else if (f === 'imageUrl') {
            bank[i].imageUrl = inp.value;
            render();
          } else if (f === 'age') {
            var m = String(inp.value).match(/(\d+)\s*[-–]\s*(\d+)/);
            if (m) { bank[i].minAge = Number(m[1]); bank[i].maxAge = Number(m[2]); }
          } else if (f && f.charAt(0) === 'o') {
            bank[i].options[Number(f.slice(1))] = inp.value;
          }
        });
      });
      list.querySelectorAll('[data-del]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          bank.splice(Number(btn.getAttribute('data-del')), 1);
          render();
        });
      });
      list.querySelectorAll('[data-pic]').forEach(function (inp) {
        inp.addEventListener('change', async function () {
          var i = Number(inp.getAttribute('data-pic'));
          var file = inp.files && inp.files[0];
          if (!file || !bank[i]) return;
          try {
            var dataUrl = await fileToDataUrl(file);
            bank[i].imageUrl = dataUrl;
            setStatus(status, 'Picture attached to question #' + (i + 1), true);
            render();
          } catch (e) {
            setStatus(status, 'Could not read picture', false);
          }
        });
      });
    }

    root.querySelector('#ms-btn-download-txt').onclick = function () {
      downloadBlob('math-spin-questions.txt', toTextFile(), 'text/plain;charset=utf-8');
      setStatus(status, 'Downloaded text bank (' + bank.length + ' questions)', true);
    };
    root.querySelector('#ms-btn-download-json').onclick = function () {
      downloadBlob('math-spin-questions.json', toJsonFile(), 'application/json');
      setStatus(status, 'Downloaded JSON bank (' + bank.length + ' questions)', true);
    };
    root.querySelector('#ms-file-upload').onchange = function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var text = String(reader.result || '');
          var parsed;
          if (/\.json$/i.test(file.name) || text.trim().charAt(0) === '{' || text.trim().charAt(0) === '[') {
            parsed = fromJsonFile(text);
          } else {
            parsed = fromTextFile(text);
          }
          if (!parsed.length) throw new Error('No questions found in file');
          bank = parsed;
          saveLocal();
          render();
          setStatus(status, 'Uploaded ' + bank.length + ' questions from ' + file.name, true);
          // Also expose for game
          try {
            localStorage.setItem('sevenk_math_spin_bank_v1', JSON.stringify(bank));
          } catch (e) {}
        } catch (err) {
          setStatus(status, 'Upload failed: ' + (err && err.message ? err.message : err), false);
        }
      };
      reader.readAsText(file);
    };
    root.querySelector('#ms-btn-add').onclick = function () {
      bank.push(normalizeItem({
        question: 'New question?',
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        answer: 'Option A',
        minAge: AGE_MIN,
        maxAge: AGE_MAX
      }));
      render();
    };
    root.querySelector('#ms-btn-save').onclick = function () {
      bank = bank.map(normalizeItem).filter(function (q) { return q.question; });
      saveLocal();
      try {
        localStorage.setItem('sevenk_math_spin_bank_v1', JSON.stringify(bank));
      } catch (e) {}
      setStatus(status, 'Saved ' + bank.length + ' questions (ages ' + AGE_MIN + '–' + AGE_MAX + '). Game will use this bank.', true);
    };

    render();
  }

  // Seed from sample if empty
  function seedIfEmpty(sample) {
    loadLocal();
    if (!bank.length && sample && sample.length) {
      bank = sample.map(normalizeItem);
      saveLocal();
    }
  }

  global.MathSpinAdmin = {
    mount: mount,
    loadLocal: loadLocal,
    getBank: function () { return bank.slice(); },
    setBank: function (list) { bank = (list || []).map(normalizeItem); saveLocal(); },
    toTextFile: toTextFile,
    fromTextFile: fromTextFile,
    downloadText: function () { downloadBlob('math-spin-questions.txt', toTextFile()); },
    downloadJson: function () { downloadBlob('math-spin-questions.json', toJsonFile()); },
    seedIfEmpty: seedIfEmpty,
    AGE_MIN: AGE_MIN,
    AGE_MAX: AGE_MAX
  };
})(typeof window !== 'undefined' ? window : this);
