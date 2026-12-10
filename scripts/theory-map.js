// A map of some dividing lines between first-order theories.
// The picture is a grid of tiles. Each class of theories is a union of tiles,
// and the darker a tile, the more classes it lies in.
// Edit CLASSES and EXAMPLES to change the texts.
(function () {
  const host = document.getElementById('theory-map');
  if (!host) return;
  const Qp = 'ℚ<tspan dy="4" font-size="72%">p</tspan><tspan dy="-4">​</tspan>';
  const X = [16, 372, 652, 784], Y = [16, 176, 316, 584];
  // tile: [x1, y1, x2, y2, shade, class shown when you point at it]
  const TILES = {
    A: [X[0], Y[0], X[1], Y[1], 1, 'nsop1'],
    B: [X[0], Y[1], X[1], Y[2], 2, 'simple'],
    C: [X[1], Y[1], X[2], Y[2], 1, 'ntp2'],
    D: [X[1], Y[2], X[2], Y[3], 2, 'nip'],
    E: [X[0], Y[2], X[1], Y[3], 3, 'stable']
  };
  // nested boxes: [x, y, width, height, class]
  const BOXES = [
    [30, 388, 328, 182, 'superstable'], [44, 432, 300, 124, 'omega'], [58, 476, 272, 66, 'sm'], [386, 476, 252, 94, 'omin']
  ];
  // class: name, tiles it covers, label position, description
  const CLASSES = {
    nsop1: ['NSOP₁', 'ABE', [34, 48], 'No formula has the 1-strong order property, and Kim-independence is symmetric over models. Examples that are not simple: ω-free PAC fields, and infinite-dimensional vector spaces with a generic bilinear form.'],
    ntp2: ['NTP₂', 'BCDE', [390, 208], 'No formula has the tree property of the second kind. Every simple theory and every NIP theory is NTP₂. Ultraproducts of the p-adic numbers are NTP₂ but neither simple nor NIP.'],
    simple: ['simple', 'BE', [34, 208], 'No formula has the tree property, so forking is symmetric and transitive. A theory is simple exactly when it is both NTP₁ and NTP₂. Unstable examples: the random graph, pseudofinite fields, ACFA.'],
    nip: ['NIP', 'DE', [390, 348], 'No formula has the independence property, so every uniformly definable family of sets has finite VC dimension. Unstable examples: the p-adic numbers, algebraically closed valued fields, Presburger arithmetic.'],
    stable: ['stable', 'E', [34, 348], 'No formula has the order property. Equivalently, the theory is both NIP and NSOP. Separably closed fields and free groups are stable but not superstable.'],
    superstable: ['superstable', '', [46, 416], 'Stable in every sufficiently large cardinal. The integers as a group, (ℤ, +), are superstable but not ω-stable.'],
    omega: ['ω-stable', '', [60, 460], 'Only countably many types over every countable set of parameters. Example: differentially closed fields of characteristic 0.'],
    sm: ['strongly minimal', '', [74, 503], 'Every definable subset of every model is finite or cofinite. Examples: algebraically closed fields, vector spaces, infinite sets.'],
    omin: ['o-minimal', '', [402, 503], 'Ordered structures in which every definable subset of the line is a finite union of points and intervals. Examples: real closed fields and dense linear orders.']
  };
  // example theories: [x, y, text]
  const EXAMPLES = [
    [34, 72, 'ω-free PAC fields · generic bilinear forms'],
    [34, 232, 'random graph · pseudofinite fields · ACFA'],
    [390, 232, 'ultraproducts of ' + Qp],
    [390, 372, Qp + ' · ACVF · Presburger arithmetic'],
    [108, 348, 'separably closed fields · free groups'],
    [170, 416, '(ℤ, +)'],
    [146, 460, 'DCF₀'],
    [74, 526, 'ACF · vector spaces · infinite sets'],
    [402, 526, 'RCF · (ℚ, <)']
  ];
  const DEFAULT = ['A map of first-order theories', 'Point at a region, or tap it, to see what it means and which tiles belong to it. Darker tiles lie in more classes.'];
  const OUTSIDE = ['Everything else', 'Peano arithmetic and ZFC can encode every one of these combinatorial patterns, so they lie outside every region.'];

  let svg = '<svg viewBox="0 0 800 600" role="img" aria-label="A map of classes of first-order theories: stable, simple, NIP, NTP2 and NSOP1, with example theories in each region.">';
  svg += '<rect class="tm-universe" data-key="outside" x="' + X[0] + '" y="' + Y[0] + '" width="' + (X[3] - X[0]) + '" height="' + (Y[3] - Y[0]) + '" rx="10"/>';
  svg += '<text class="tm-ex" x="766" y="48" text-anchor="end">Peano arithmetic · ZFC</text>';
  for (const id in TILES) {
    const t = TILES[id];
    svg += '<rect class="tm-tile tm-s' + t[4] + '" data-tile="' + id + '" data-key="' + t[5] + '" tabindex="0" x="' + (t[0] + 2) + '" y="' + (t[1] + 2) + '" width="' + (t[2] - t[0] - 4) + '" height="' + (t[3] - t[1] - 4) + '" rx="8"/>';
  }
  for (const b of BOXES) svg += '<rect class="tm-box" data-box="' + b[4] + '" data-key="' + b[4] + '" tabindex="0" x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="8"/>';
  for (const k in CLASSES) svg += '<text class="tm-label" x="' + CLASSES[k][2][0] + '" y="' + CLASSES[k][2][1] + '">' + CLASSES[k][0] + '</text>';
  for (const e of EXAMPLES) svg += '<text class="tm-ex" x="' + e[0] + '" y="' + e[1] + '">' + e[2] + '</text>';
  svg += '</svg>';
  host.innerHTML = '<div class="tm-scroll">' + svg + '</div><div class="tm-info" aria-live="polite"><strong></strong><span></span></div>';

  const title = host.querySelector('.tm-info strong'), text = host.querySelector('.tm-info span');
  let pinned = null;
  function show(key) {
    const c = CLASSES[key];
    host.querySelectorAll('.tm-tile').forEach(function (el) { el.classList.toggle('on', !!c && c[1].indexOf(el.dataset.tile) >= 0); });
    host.querySelectorAll('.tm-box').forEach(function (el) { el.classList.toggle('on', el.dataset.box === key); });
    const t = c ? [c[0], c[3]] : (key === 'outside' ? OUTSIDE : DEFAULT);
    title.textContent = t[0]; text.textContent = t[1];
  }
  host.querySelectorAll('[data-key]').forEach(function (el) {
    const key = el.dataset.key;
    el.addEventListener('pointerenter', function () { show(key); });
    el.addEventListener('focus', function () { show(key); });
    el.addEventListener('click', function () { pinned = key; show(key); });
  });
  host.querySelector('svg').addEventListener('pointerleave', function () { show(pinned); });
  show(null);
})();
