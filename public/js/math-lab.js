/**
 * 7k Kid – Math Lab (formulas + graphs + step-by-step solutions)
 * Loads alongside the existing Math Problem Board. Does not replace handwriting solve.
 */
(function mathLab() {
  'use strict';

  var FORMULAS = [
    { id: 'linear', label: 'Linear equation (ax + b = c)', graph: true },
    { id: 'quadratic', label: 'Quadratic equation (ax² + bx + c = 0)', graph: true },
    { id: 'linear_graph', label: 'Graph linear (y = mx + c)', graph: true },
    { id: 'quadratic_graph', label: 'Graph quadratic (y = ax² + bx + c)', graph: true },
    { id: 'sqrt', label: 'Square root (√x)', graph: false },
    { id: 'cbrt', label: 'Cube root (∛x)', graph: false },
    { id: 'power', label: 'Power (xⁿ)', graph: false },
    { id: 'log', label: 'Logarithm (log_b x)', graph: false },
    { id: 'ln', label: 'Natural log (ln x)', graph: false },
    { id: 'sin', label: 'Sine (sin θ°)', graph: false },
    { id: 'cos', label: 'Cosine (cos θ°)', graph: false },
    { id: 'tan', label: 'Tangent (tan θ°)', graph: false },
    { id: 'area_rect', label: 'Area of rectangle (L × W)', graph: false },
    { id: 'area_triangle', label: 'Area of triangle (½ × base × height)', graph: false },
    { id: 'area_circle', label: 'Area of circle (πr²)', graph: false },
    { id: 'area_square', label: 'Area of square (side²)', graph: false },
    { id: 'perimeter_rect', label: 'Perimeter of rectangle (2L + 2W)', graph: false },
    { id: 'pythagoras', label: 'Pythagoras (a² + b² = c²)', graph: false },
    { id: 'percent', label: 'Percentage (part of whole)', graph: false },
    { id: 'simple_interest', label: 'Simple interest (P × R × T / 100)', graph: false }
  ];

  function el(id) { return document.getElementById(id); }

  function ensureUI() {
    var panel = el('panel-math-board');
    if (!panel || el('math-lab-box')) return;

    var box = document.createElement('div');
    box.id = 'math-lab-box';
    box.className = 'withdraw-box math-lab-box';
    box.style.cssText = 'margin-top:1.25rem;padding-top:1rem;border-top:2px solid #93c5fd';
    box.innerHTML = [
      '<h3 style="margin:0 0 0.4rem">📐 Math Lab – Formulas & Graphs</h3>',
      '<p class="hint" style="margin:0 0 0.75rem">Choose a formula, enter the numbers, then press <strong>Solve</strong>. Linear and quadratic types also draw a graph with numbered axes.</p>',
      '<div class="form-group">',
      '  <label for="math-lab-formula">Formula</label>',
      '  <select id="math-lab-formula"></select>',
      '</div>',
      '<div id="math-lab-fields" class="math-lab-fields"></div>',
      '<div class="btn-row" style="margin-top:0.6rem;display:flex;flex-wrap:wrap;gap:0.45rem">',
      '  <button type="button" class="btn btn-success" id="btn-math-lab-solve">Solve</button>',
      '  <button type="button" class="btn btn-secondary" id="btn-math-lab-clear">Clear</button>',
      '</div>',
      '<div id="math-lab-result" class="withdraw-box" style="margin-top:0.75rem;display:none;background:linear-gradient(180deg,#EEF2FF,#E0E7FF);border-color:#A5B4FC">',
      '  <p style="margin:0;font-size:1.1rem"><strong>Answer:</strong> <span id="math-lab-answer">—</span></p>',
      '  <div id="math-lab-steps" class="math-lab-steps" style="margin-top:0.55rem"></div>',
      '</div>',
      '<div id="math-lab-graph-wrap" class="math-lab-graph-wrap" style="display:none;margin-top:0.9rem">',
      '  <h4 style="margin:0 0 0.35rem">📊 Graph</h4>',
      '  <canvas id="math-lab-graph" width="640" height="400" aria-label="Math graph with x and y axes"></canvas>',
      '  <p id="math-lab-graph-caption" class="hint" style="margin-top:0.35rem"></p>',
      '</div>'
    ].join('\n');

    // Insert after the first withdraw-box (handwriting board) if possible
    var firstBox = panel.querySelector('.withdraw-box');
    if (firstBox && firstBox.parentNode) {
      firstBox.parentNode.insertBefore(box, firstBox.nextSibling);
    } else {
      panel.appendChild(box);
    }

    var sel = el('math-lab-formula');
    FORMULAS.forEach(function (f) {
      var opt = document.createElement('option');
      opt.value = f.id;
      opt.textContent = f.label;
      sel.appendChild(opt);
    });

    sel.addEventListener('change', renderFields);
    el('btn-math-lab-solve').addEventListener('click', solve);
    el('btn-math-lab-clear').addEventListener('click', clearAll);
    renderFields();
  }

  function num(id, def) {
    var v = parseFloat(String((el(id) && el(id).value) || '').replace(/,/g, ''));
    return Number.isFinite(v) ? v : (def != null ? def : NaN);
  }

  function fieldHTML(fields) {
    return fields.map(function (f) {
      return '<div class="form-group" style="margin:0.35rem 0">' +
        '<label for="' + f.id + '">' + f.label + '</label>' +
        '<input type="number" step="any" id="' + f.id + '" value="' + (f.value != null ? f.value : '') + '" placeholder="' + (f.ph || '') + '" />' +
        '</div>';
    }).join('');
  }

  function renderFields() {
    var id = (el('math-lab-formula') || {}).value || 'linear';
    var host = el('math-lab-fields');
    if (!host) return;
    var html = '';
    switch (id) {
      case 'linear':
        html = fieldHTML([
          { id: 'ml-a', label: 'a (coefficient of x)', value: 2, ph: '2' },
          { id: 'ml-b', label: 'b (constant on left)', value: 3, ph: '3' },
          { id: 'ml-c', label: 'c (right side)', value: 11, ph: '11' }
        ]) + '<p class="hint">Form: <code>ax + b = c</code> → example 2x + 3 = 11</p>';
        break;
      case 'quadratic':
        html = fieldHTML([
          { id: 'ml-a', label: 'a (x² coefficient)', value: 1, ph: '1' },
          { id: 'ml-b', label: 'b (x coefficient)', value: -5, ph: '-5' },
          { id: 'ml-c', label: 'c (constant)', value: 6, ph: '6' }
        ]) + '<p class="hint">Form: <code>ax² + bx + c = 0</code> → example x² − 5x + 6 = 0</p>';
        break;
      case 'linear_graph':
        html = fieldHTML([
          { id: 'ml-m', label: 'm (slope / gradient)', value: 2, ph: '2' },
          { id: 'ml-c', label: 'c (y-intercept)', value: -1, ph: '-1' }
        ]) + '<p class="hint">Form: <code>y = mx + c</code></p>';
        break;
      case 'quadratic_graph':
        html = fieldHTML([
          { id: 'ml-a', label: 'a', value: 1, ph: '1' },
          { id: 'ml-b', label: 'b', value: 0, ph: '0' },
          { id: 'ml-c', label: 'c', value: -4, ph: '-4' }
        ]) + '<p class="hint">Form: <code>y = ax² + bx + c</code></p>';
        break;
      case 'sqrt':
      case 'cbrt':
      case 'ln':
        html = fieldHTML([{ id: 'ml-x', label: 'x (value)', value: 16, ph: '16' }]);
        break;
      case 'power':
        html = fieldHTML([
          { id: 'ml-x', label: 'Base x', value: 2, ph: '2' },
          { id: 'ml-n', label: 'Power n', value: 8, ph: '8' }
        ]);
        break;
      case 'log':
        html = fieldHTML([
          { id: 'ml-b', label: 'Base b', value: 10, ph: '10' },
          { id: 'ml-x', label: 'x (argument)', value: 100, ph: '100' }
        ]);
        break;
      case 'sin':
      case 'cos':
      case 'tan':
        html = fieldHTML([{ id: 'ml-deg', label: 'Angle θ in degrees', value: 30, ph: '30' }]);
        break;
      case 'area_rect':
      case 'perimeter_rect':
        html = fieldHTML([
          { id: 'ml-l', label: 'Length L', value: 8, ph: '8' },
          { id: 'ml-w', label: 'Width W', value: 5, ph: '5' }
        ]);
        break;
      case 'area_triangle':
        html = fieldHTML([
          { id: 'ml-base', label: 'Base', value: 10, ph: '10' },
          { id: 'ml-h', label: 'Height', value: 6, ph: '6' }
        ]);
        break;
      case 'area_circle':
        html = fieldHTML([{ id: 'ml-r', label: 'Radius r', value: 7, ph: '7' }]);
        break;
      case 'area_square':
        html = fieldHTML([{ id: 'ml-s', label: 'Side length', value: 9, ph: '9' }]);
        break;
      case 'pythagoras':
        html = fieldHTML([
          { id: 'ml-a', label: 'Side a', value: 3, ph: '3' },
          { id: 'ml-b', label: 'Side b', value: 4, ph: '4' }
        ]) + '<p class="hint">Finds hypotenuse c where a² + b² = c²</p>';
        break;
      case 'percent':
        html = fieldHTML([
          { id: 'ml-part', label: 'Part', value: 25, ph: '25' },
          { id: 'ml-whole', label: 'Whole', value: 200, ph: '200' }
        ]);
        break;
      case 'simple_interest':
        html = fieldHTML([
          { id: 'ml-p', label: 'Principal P', value: 1000, ph: '1000' },
          { id: 'ml-r', label: 'Rate R (% per year)', value: 5, ph: '5' },
          { id: 'ml-t', label: 'Time T (years)', value: 3, ph: '3' }
        ]);
        break;
      default:
        html = '<p class="hint">Select a formula.</p>';
    }
    host.innerHTML = html;
  }

  function showResult(answer, steps, showGraph) {
    var box = el('math-lab-result');
    var ans = el('math-lab-answer');
    var st = el('math-lab-steps');
    if (box) box.style.display = 'block';
    if (ans) ans.textContent = answer;
    if (st) {
      st.innerHTML = (steps || []).map(function (s, i) {
        return '<div class="math-lab-step"><span class="math-lab-step-n">' + (i + 1) + '.</span> ' + s + '</div>';
      }).join('');
    }
    var gw = el('math-lab-graph-wrap');
    if (gw) gw.style.display = showGraph ? 'block' : 'none';
  }

  function clearAll() {
    var box = el('math-lab-result');
    if (box) box.style.display = 'none';
    var gw = el('math-lab-graph-wrap');
    if (gw) gw.style.display = 'none';
    renderFields();
  }

  function roundNice(n, d) {
    if (!Number.isFinite(n)) return String(n);
    var p = Math.pow(10, d == null ? 6 : d);
    var v = Math.round(n * p) / p;
    return String(v);
  }

  function deg2rad(d) { return d * Math.PI / 180; }

  function solve() {
    var id = (el('math-lab-formula') || {}).value || 'linear';
    try {
      switch (id) {
        case 'linear': return solveLinear();
        case 'quadratic': return solveQuadratic();
        case 'linear_graph': return graphLinear();
        case 'quadratic_graph': return graphQuadratic();
        case 'sqrt': return solveSqrt();
        case 'cbrt': return solveCbrt();
        case 'power': return solvePower();
        case 'log': return solveLog();
        case 'ln': return solveLn();
        case 'sin': return solveTrig('sin');
        case 'cos': return solveTrig('cos');
        case 'tan': return solveTrig('tan');
        case 'area_rect': return solveAreaRect();
        case 'area_triangle': return solveAreaTriangle();
        case 'area_circle': return solveAreaCircle();
        case 'area_square': return solveAreaSquare();
        case 'perimeter_rect': return solvePerimRect();
        case 'pythagoras': return solvePythagoras();
        case 'percent': return solvePercent();
        case 'simple_interest': return solveSI();
        default:
          showResult('Unknown formula', ['Please choose a formula from the list.'], false);
      }
    } catch (e) {
      showResult('Could not solve', [String(e && e.message ? e.message : e)], false);
    }
  }

  function solveLinear() {
    var a = num('ml-a'), b = num('ml-b'), c = num('ml-c');
    if (![a, b, c].every(Number.isFinite)) {
      showResult('Enter numbers for a, b and c', [], false);
      return;
    }
    if (a === 0) {
      showResult(b === c ? 'True for all x (identity)' : 'No solution', [
        'Equation: ' + a + 'x + ' + b + ' = ' + c,
        'Because a = 0, this is not a linear equation in x.',
        b === c ? 'Left side equals right side always.' : 'Left side never equals right side.'
      ], false);
      return;
    }
    var x = (c - b) / a;
    var steps = [
      'Start with: <code>' + a + 'x + ' + b + ' = ' + c + '</code>',
      'Subtract ' + b + ' from both sides: <code>' + a + 'x = ' + (c - b) + '</code>',
      'Divide both sides by ' + a + ': <code>x = ' + (c - b) + ' ÷ ' + a + '</code>',
      'Solution: <strong>x = ' + roundNice(x) + '</strong>'
    ];
    showResult('x = ' + roundNice(x), steps, true);
    // Graph y = ax + b - c so the root is where the line crosses the x-axis
    drawFunction(function (xv) { return a * xv + b - c; }, 'y = ' + a + 'x + (' + b + ' − ' + c + ')  [root at y = 0]', [x]);
  }

  function solveQuadratic() {
    var a = num('ml-a'), b = num('ml-b'), c = num('ml-c');
    if (![a, b, c].every(Number.isFinite)) {
      showResult('Enter numbers for a, b and c', [], false);
      return;
    }
    if (a === 0) {
      showResult('a cannot be 0 for a quadratic', ['If a = 0 the equation is linear, not quadratic.'], false);
      return;
    }
    var disc = b * b - 4 * a * c;
    var steps = [
      'Equation: <code>' + a + 'x² + (' + b + ')x + (' + c + ') = 0</code>',
      'Discriminant Δ = b² − 4ac = (' + b + ')² − 4(' + a + ')(' + c + ') = <strong>' + roundNice(disc) + '</strong>'
    ];
    var roots = [];
    if (disc < 0) {
      steps.push('Δ < 0 → no real roots (the parabola does not cross the x-axis).');
      showResult('No real roots', steps, true);
      drawFunction(function (xv) { return a * xv * xv + b * xv + c; }, 'y = ' + a + 'x² + (' + b + ')x + (' + c + ')', []);
      return;
    }
    var s = Math.sqrt(disc);
    var x1 = (-b + s) / (2 * a);
    var x2 = (-b - s) / (2 * a);
    roots = disc === 0 ? [x1] : [x1, x2];
    steps.push('x = (−b ± √Δ) / (2a)');
    steps.push('x₁ = (' + (-b) + ' + √' + roundNice(disc) + ') / ' + (2 * a) + ' = <strong>' + roundNice(x1) + '</strong>');
    if (disc > 0) {
      steps.push('x₂ = (' + (-b) + ' − √' + roundNice(disc) + ') / ' + (2 * a) + ' = <strong>' + roundNice(x2) + '</strong>');
    } else {
      steps.push('Repeated root (touches x-axis once).');
    }
    showResult(disc === 0 ? ('x = ' + roundNice(x1)) : ('x = ' + roundNice(x1) + '  or  x = ' + roundNice(x2)), steps, true);
    drawFunction(function (xv) { return a * xv * xv + b * xv + c; }, 'y = ' + a + 'x² + (' + b + ')x + (' + c + ')', roots);
  }

  function graphLinear() {
    var m = num('ml-m'), c = num('ml-c');
    if (![m, c].every(Number.isFinite)) {
      showResult('Enter m and c', [], false);
      return;
    }
    var steps = [
      'Equation: <code>y = ' + m + 'x + (' + c + ')</code>',
      'Gradient (slope) m = ' + m,
      'Y-intercept c = ' + c + ' (crosses y-axis at (0, ' + c + '))',
      m !== 0 ? 'X-intercept: set y = 0 → x = ' + roundNice(-c / m) : 'Horizontal line (never crosses x-axis unless c = 0)'
    ];
    var roots = m !== 0 ? [-c / m] : [];
    showResult('y = ' + m + 'x + (' + c + ')', steps, true);
    drawFunction(function (xv) { return m * xv + c; }, 'y = ' + m + 'x + (' + c + ')', roots);
  }

  function graphQuadratic() {
    var a = num('ml-a'), b = num('ml-b'), c = num('ml-c');
    if (![a, b, c].every(Number.isFinite)) {
      showResult('Enter a, b and c', [], false);
      return;
    }
    var vertexX = a !== 0 ? -b / (2 * a) : 0;
    var vertexY = a * vertexX * vertexX + b * vertexX + c;
    var disc = b * b - 4 * a * c;
    var roots = [];
    if (a !== 0 && disc >= 0) {
      var s = Math.sqrt(disc);
      roots.push((-b + s) / (2 * a));
      if (disc > 0) roots.push((-b - s) / (2 * a));
    }
    var steps = [
      'Equation: <code>y = ' + a + 'x² + (' + b + ')x + (' + c + ')</code>',
      'Vertex at x = −b/(2a) = <strong>' + roundNice(vertexX) + '</strong>, y = <strong>' + roundNice(vertexY) + '</strong>',
      'Opens ' + (a > 0 ? 'upwards' : a < 0 ? 'downwards' : 'n/a (not quadratic)'),
      roots.length ? ('X-intercepts: ' + roots.map(function (r) { return roundNice(r); }).join(', ')) : 'No real x-intercepts'
    ];
    showResult('Vertex (' + roundNice(vertexX) + ', ' + roundNice(vertexY) + ')', steps, true);
    drawFunction(function (xv) { return a * xv * xv + b * xv + c; }, 'y = ' + a + 'x² + (' + b + ')x + (' + c + ')', roots);
  }

  function solveSqrt() {
    var x = num('ml-x');
    if (!Number.isFinite(x)) return showResult('Enter x', [], false);
    if (x < 0) return showResult('No real square root', ['Square root is not defined for negative numbers in real numbers.', 'x = ' + x], false);
    var r = Math.sqrt(x);
    showResult('√' + x + ' = ' + roundNice(r), [
      'We need a number that multiplies by itself to give ' + x + '.',
      '√' + x + ' = <strong>' + roundNice(r) + '</strong>',
      'Check: ' + roundNice(r) + ' × ' + roundNice(r) + ' = ' + roundNice(r * r)
    ], false);
  }

  function solveCbrt() {
    var x = num('ml-x');
    if (!Number.isFinite(x)) return showResult('Enter x', [], false);
    var r = Math.cbrt ? Math.cbrt(x) : Math.sign(x) * Math.pow(Math.abs(x), 1 / 3);
    showResult('∛' + x + ' = ' + roundNice(r), [
      'Cube root: a number that cubes to ' + x + '.',
      '∛' + x + ' = <strong>' + roundNice(r) + '</strong>',
      'Check: ' + roundNice(r) + '³ = ' + roundNice(r * r * r)
    ], false);
  }

  function solvePower() {
    var x = num('ml-x'), n = num('ml-n');
    if (![x, n].every(Number.isFinite)) return showResult('Enter base and power', [], false);
    var r = Math.pow(x, n);
    showResult(x + '<sup>' + n + '</sup> = ' + roundNice(r), [
      'Compute ' + x + ' raised to the power ' + n + '.',
      x + 'ⁿ = ' + x + '<sup>' + n + '</sup> = <strong>' + roundNice(r) + '</strong>'
    ], false);
  }

  function solveLog() {
    var b = num('ml-b'), x = num('ml-x');
    if (![b, x].every(Number.isFinite)) return showResult('Enter base and x', [], false);
    if (b <= 0 || b === 1 || x <= 0) {
      return showResult('Invalid log input', ['Need base b > 0, b ≠ 1, and x > 0.'], false);
    }
    var r = Math.log(x) / Math.log(b);
    showResult('log<sub>' + b + '</sub>(' + x + ') = ' + roundNice(r), [
      'log_b(x) means: “b to what power gives x?”',
      'log<sub>' + b + '</sub>(' + x + ') = <strong>' + roundNice(r) + '</strong>',
      'Check: ' + b + '<sup>' + roundNice(r) + '</sup> ≈ ' + roundNice(Math.pow(b, r))
    ], false);
  }

  function solveLn() {
    var x = num('ml-x');
    if (!Number.isFinite(x) || x <= 0) return showResult('Need x > 0', [], false);
    var r = Math.log(x);
    showResult('ln(' + x + ') = ' + roundNice(r), [
      'Natural log uses base e ≈ 2.71828',
      'ln(' + x + ') = <strong>' + roundNice(r) + '</strong>'
    ], false);
  }

  function solveTrig(kind) {
    var deg = num('ml-deg');
    if (!Number.isFinite(deg)) return showResult('Enter angle in degrees', [], false);
    var rad = deg2rad(deg);
    var r = kind === 'sin' ? Math.sin(rad) : kind === 'cos' ? Math.cos(rad) : Math.tan(rad);
    var label = kind + '(' + deg + '°)';
    showResult(label + ' = ' + roundNice(r, 8), [
      'Convert degrees to radians: θ × π/180 = ' + roundNice(rad, 8) + ' rad',
      label + ' = <strong>' + roundNice(r, 8) + '</strong>',
      'Note: calculator mode is degrees for the angle you typed.'
    ], false);
  }

  function solveAreaRect() {
    var L = num('ml-l'), W = num('ml-w');
    if (![L, W].every(Number.isFinite)) return showResult('Enter L and W', [], false);
    var a = L * W;
    showResult('Area = ' + roundNice(a), [
      'Area of rectangle = length × width',
      a + ' = ' + L + ' × ' + W,
      'Area = <strong>' + roundNice(a) + '</strong> square units'
    ], false);
  }

  function solveAreaTriangle() {
    var base = num('ml-base'), h = num('ml-h');
    if (![base, h].every(Number.isFinite)) return showResult('Enter base and height', [], false);
    var a = 0.5 * base * h;
    showResult('Area = ' + roundNice(a), [
      'Area of triangle = ½ × base × height',
      '½ × ' + base + ' × ' + h + ' = <strong>' + roundNice(a) + '</strong> square units'
    ], false);
  }

  function solveAreaCircle() {
    var r = num('ml-r');
    if (!Number.isFinite(r)) return showResult('Enter radius', [], false);
    var a = Math.PI * r * r;
    showResult('Area = ' + roundNice(a), [
      'Area of circle = πr²',
      'π ≈ 3.14159',
      'π × ' + r + '² = π × ' + roundNice(r * r) + ' = <strong>' + roundNice(a) + '</strong> square units'
    ], false);
  }

  function solveAreaSquare() {
    var s = num('ml-s');
    if (!Number.isFinite(s)) return showResult('Enter side', [], false);
    var a = s * s;
    showResult('Area = ' + roundNice(a), [
      'Area of square = side × side',
      s + ' × ' + s + ' = <strong>' + roundNice(a) + '</strong> square units'
    ], false);
  }

  function solvePerimRect() {
    var L = num('ml-l'), W = num('ml-w');
    if (![L, W].every(Number.isFinite)) return showResult('Enter L and W', [], false);
    var p = 2 * (L + W);
    showResult('Perimeter = ' + roundNice(p), [
      'Perimeter of rectangle = 2(L + W)',
      '2(' + L + ' + ' + W + ') = 2(' + (L + W) + ') = <strong>' + roundNice(p) + '</strong> units'
    ], false);
  }

  function solvePythagoras() {
    var a = num('ml-a'), b = num('ml-b');
    if (![a, b].every(Number.isFinite)) return showResult('Enter sides a and b', [], false);
    var c = Math.sqrt(a * a + b * b);
    showResult('c = ' + roundNice(c), [
      'Pythagoras: a² + b² = c²',
      a + '² + ' + b + '² = ' + roundNice(a * a) + ' + ' + roundNice(b * b) + ' = ' + roundNice(a * a + b * b),
      'c = √' + roundNice(a * a + b * b) + ' = <strong>' + roundNice(c) + '</strong>'
    ], false);
  }

  function solvePercent() {
    var part = num('ml-part'), whole = num('ml-whole');
    if (![part, whole].every(Number.isFinite) || whole === 0) return showResult('Enter part and whole (whole ≠ 0)', [], false);
    var pct = (part / whole) * 100;
    showResult(roundNice(pct) + '%', [
      'Percentage = (part ÷ whole) × 100',
      '(' + part + ' ÷ ' + whole + ') × 100 = <strong>' + roundNice(pct) + '%</strong>'
    ], false);
  }

  function solveSI() {
    var P = num('ml-p'), R = num('ml-r'), T = num('ml-t');
    if (![P, R, T].every(Number.isFinite)) return showResult('Enter P, R and T', [], false);
    var I = (P * R * T) / 100;
    showResult('Interest = ' + roundNice(I), [
      'Simple Interest I = (P × R × T) / 100',
      'I = (' + P + ' × ' + R + ' × ' + T + ') / 100 = <strong>' + roundNice(I) + '</strong>',
      'Amount (P + I) = <strong>' + roundNice(P + I) + '</strong>'
    ], false);
  }

  // ——— Graphing ———
  function drawFunction(fn, caption, roots) {
    var canvas = el('math-lab-graph');
    var wrap = el('math-lab-graph-wrap');
    var cap = el('math-lab-graph-caption');
    if (!canvas || !wrap) return;
    wrap.style.display = 'block';
    if (cap) cap.textContent = caption || '';

    var W = canvas.width, H = canvas.height;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);

    // Plot window
    var xMin = -10, xMax = 10, yMin = -10, yMax = 10;
    // Auto-scale a bit from samples
    var samples = [];
    for (var i = 0; i <= 200; i++) {
      var xv = xMin + (xMax - xMin) * (i / 200);
      var yv = fn(xv);
      if (Number.isFinite(yv)) samples.push(yv);
    }
    if (samples.length) {
      var yminS = Math.min.apply(null, samples);
      var ymaxS = Math.max.apply(null, samples);
      var pad = Math.max(2, (ymaxS - yminS) * 0.15);
      yMin = Math.min(-2, Math.floor(yminS - pad));
      yMax = Math.max(2, Math.ceil(ymaxS + pad));
      if (yMax - yMin < 6) { yMin -= 3; yMax += 3; }
    }
    // Include roots in view
    (roots || []).forEach(function (r) {
      if (Number.isFinite(r)) {
        if (r < xMin + 1) xMin = Math.floor(r - 2);
        if (r > xMax - 1) xMax = Math.ceil(r + 2);
      }
    });

    function tx(x) { return ((x - xMin) / (xMax - xMin)) * W; }
    function ty(y) { return H - ((y - yMin) / (yMax - yMin)) * H; }

    // Background
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = 'rgba(148,163,184,0.25)';
    ctx.lineWidth = 1;
    ctx.font = '11px Nunito, sans-serif';
    ctx.fillStyle = '#94a3b8';

    var xStep = niceStep(xMax - xMin);
    var yStep = niceStep(yMax - yMin);

    for (var gx = Math.ceil(xMin / xStep) * xStep; gx <= xMax; gx += xStep) {
      var px = tx(gx);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, H);
      ctx.stroke();
      if (Math.abs(gx) > 1e-9) {
        ctx.fillText(String(roundNice(gx, 4)), px + 3, ty(0) - 4);
      }
    }
    for (var gy = Math.ceil(yMin / yStep) * yStep; gy <= yMax; gy += yStep) {
      var py = ty(gy);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(W, py);
      ctx.stroke();
      if (Math.abs(gy) > 1e-9) {
        ctx.fillText(String(roundNice(gy, 4)), tx(0) + 4, py - 3);
      }
    }

    // Axes
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, ty(0));
    ctx.lineTo(W, ty(0));
    ctx.moveTo(tx(0), 0);
    ctx.lineTo(tx(0), H);
    ctx.stroke();

    // Axis labels
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 13px Nunito, sans-serif';
    ctx.fillText('x', W - 16, ty(0) - 8);
    ctx.fillText('y', tx(0) + 8, 16);
    ctx.fillText('0', tx(0) - 12, ty(0) + 14);

    // Curve
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    var started = false;
    for (var j = 0; j <= 500; j++) {
      var x = xMin + (xMax - xMin) * (j / 500);
      var y = fn(x);
      if (!Number.isFinite(y) || y < yMin - 50 || y > yMax + 50) {
        started = false;
        continue;
      }
      var X = tx(x), Y = ty(y);
      if (!started) { ctx.moveTo(X, Y); started = true; }
      else ctx.lineTo(X, Y);
    }
    ctx.stroke();

    // Mark roots
    (roots || []).forEach(function (r) {
      if (!Number.isFinite(r)) return;
      var rx = tx(r), ry = ty(0);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(rx, ry, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.font = 'bold 12px Nunito, sans-serif';
      ctx.fillText('(' + roundNice(r, 3) + ', 0)', rx + 8, ry - 8);
    });
  }

  function niceStep(range) {
    var raw = range / 8;
    var pow = Math.pow(10, Math.floor(Math.log10(Math.max(raw, 1e-6))));
    var n = raw / pow;
    var step = n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10;
    return step * pow;
  }

  // unused helper kept for compatibility
  function drawGraphLinear() {}

  function boot() {
    ensureUI();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // Re-inject if panel is swapped in dynamically
  document.querySelectorAll('.dash-tab[data-panel="math-board"]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      setTimeout(ensureUI, 50);
    });
  });
})();
