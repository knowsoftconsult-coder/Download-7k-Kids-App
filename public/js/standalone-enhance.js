/**
 * Standalone enhancements:
 * - Collapsible Wi-Fi panel
 * - Draggable drawing stamps + brush types
 * - Investment graph
 * - Maths follow-along is already in library seed
 */
(function () {
  'use strict';

  function collapseWifi() {
    var bar = document.getElementById('wifi-play-bar');
    if (!bar || bar.dataset.collapsible) return;
    bar.dataset.collapsible = '1';
    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.textContent = 'Wi‑Fi play ▾';
    toggle.className = 'btn btn-sm btn-secondary';
    toggle.style.marginBottom = '0.3rem';
    var body = document.createElement('div');
    body.id = 'wifi-play-body';
    while (bar.firstChild) body.appendChild(bar.firstChild);
    bar.appendChild(toggle);
    bar.appendChild(body);
    var open = true;
    toggle.onclick = function () {
      open = !open;
      body.style.display = open ? 'block' : 'none';
      toggle.textContent = open ? 'Wi‑Fi play ▾' : 'Wi‑Fi play ▸';
    };
  }

  function brushes() {
    var canvas = document.getElementById('art-canvas');
    if (!canvas || document.getElementById('brush-types')) return;
    var palette = document.getElementById('stamp-palette') || canvas.parentElement;
    var box = document.createElement('div');
    box.id = 'brush-types';
    box.style.cssText = 'display:flex;flex-wrap:wrap;gap:0.35rem;align-items:center;margin:0.4rem 0';
    box.innerHTML =
      '<span class="stamp-label">Brush:</span>' +
      '<button type="button" class="btn btn-sm btn-primary" data-brush="pen">Pen</button>' +
      '<button type="button" class="btn btn-sm btn-secondary" data-brush="marker">Marker</button>' +
      '<button type="button" class="btn btn-sm btn-secondary" data-brush="crayon">Crayon</button>' +
      '<button type="button" class="btn btn-sm btn-secondary" data-brush="spray">Spray</button>' +
      '<button type="button" class="btn btn-sm btn-secondary" data-brush="eraser">Eraser</button>';
    palette.parentElement.insertBefore(box, palette);
    window._drawBrush = 'pen';
    box.querySelectorAll('[data-brush]').forEach(function (btn) {
      btn.onclick = function () {
        window._drawBrush = btn.dataset.brush;
        box.querySelectorAll('[data-brush]').forEach(function (b) {
          b.classList.toggle('btn-primary', b === btn);
          b.classList.toggle('btn-secondary', b !== btn);
        });
      };
    });
    var ctx = canvas.getContext('2d');
    var drawing = false;
    var last = null;
    function pos(e) {
      var r = canvas.getBoundingClientRect();
      var x = (e.clientX - r.left) * (canvas.width / r.width);
      var y = (e.clientY - r.top) * (canvas.height / r.height);
      return { x: x, y: y };
    }
    canvas.addEventListener('pointerdown', function (e) {
      if (e.target !== canvas) return;
      drawing = true;
      last = pos(e);
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!drawing || !last) return;
      var p = pos(e);
      var brush = window._drawBrush || 'pen';
      var color = (document.getElementById('draw-color') || {}).value || '#1e293b';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (brush === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.lineWidth = 22;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = color;
        ctx.lineWidth = brush === 'marker' ? 14 : brush === 'crayon' ? 8 : 3;
        if (brush === 'crayon') ctx.globalAlpha = 0.55;
        else ctx.globalAlpha = 1;
      }
      if (brush === 'spray') {
        ctx.globalAlpha = 0.4;
        for (var i = 0; i < 12; i++) {
          ctx.fillStyle = color;
          ctx.fillRect(p.x + (Math.random() - 0.5) * 16, p.y + (Math.random() - 0.5) * 16, 2, 2);
        }
      } else {
        ctx.beginPath();
        ctx.moveTo(last.x, last.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      last = p;
    });
    canvas.addEventListener('pointerup', function () { drawing = false; last = null; });
    canvas.addEventListener('pointerleave', function () { drawing = false; last = null; });
  }

  function stamps() {
    var layer = document.getElementById('art-object-layer');
    var canvas = document.getElementById('art-canvas');
    if (!layer || !canvas) return;
    layer.style.pointerEvents = 'none';
    layer.querySelectorAll('.art-obj').forEach(function (el) {
      if (el.dataset.dragWired) return;
      el.dataset.dragWired = '1';
      el.style.pointerEvents = 'auto';
      el.style.touchAction = 'none';
      el.style.cursor = 'grab';
      var drag = null;
      el.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var r = canvas.getBoundingClientRect();
        drag = {
          id: e.pointerId,
          dx: e.clientX - el.getBoundingClientRect().left,
          dy: e.clientY - el.getBoundingClientRect().top
        };
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      });
      el.addEventListener('pointermove', function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        var r = canvas.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width) * 100;
        var y = ((e.clientY - r.top) / r.height) * 100;
        el.style.left = Math.max(2, Math.min(98, x)) + '%';
        el.style.top = Math.max(2, Math.min(98, y)) + '%';
        el.style.transform = 'translate(-50%, -50%)';
      });
      el.addEventListener('pointerup', function () { drag = null; });
    });
  }

  function investGraph() {
    var box = document.getElementById('kid-invest-box') || document.getElementById('parent-invest-list');
    if (!box || document.getElementById('invest-graph')) return;
    var wrap = document.createElement('div');
    wrap.id = 'invest-graph';
    wrap.style.margin = '0.6rem 0';
    wrap.innerHTML = '<canvas id="invest-chart" width="420" height="160" style="width:100%;max-width:420px;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0"></canvas><p class="hint" id="invest-graph-note"></p>';
    box.parentElement.insertBefore(wrap, box);
    drawGraph();
  }

  function drawGraph() {
    var c = document.getElementById('invest-chart');
    if (!c || !window.DB) return;
    var ctx = c.getContext('2d');
    var list = (DB.investments || []).filter(function (x) { return x.status === 'approved'; });
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = '#0f172a';
    ctx.font = '13px Segoe UI, sans-serif';
    if (!list.length) {
      ctx.fillText('No approved investments yet. Propose one for a parent to accept.', 12, 80);
      return;
    }
    var max = Math.max.apply(null, list.map(function (x) { return Number(x.amount) + Number(x.roi || 0); })) || 1;
    list.forEach(function (inv, i) {
      var x = 40 + i * 70;
      var h1 = (Number(inv.amount) / max) * 110;
      var h2 = (Number(inv.roi || 0) / max) * 110;
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(x, 140 - h1, 22, h1);
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(x + 24, 140 - h2, 22, h2);
    });
    ctx.fillStyle = '#2563eb';
    ctx.fillRect(12, 12, 10, 10);
    ctx.fillStyle = '#0f172a';
    ctx.fillText('Capital', 26, 22);
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(90, 12, 10, 10);
    ctx.fillStyle = '#0f172a';
    ctx.fillText('Income (ROI)', 104, 22);
    var note = document.getElementById('invest-graph-note');
    if (note) note.textContent = 'Blue = money invested. Green = income parents added from the investment.';
  }

  function boot() {
    collapseWifi();
    brushes();
    stamps();
    investGraph();
    drawGraph();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setInterval(function () { collapseWifi(); stamps(); drawGraph(); }, 2000);
})();
