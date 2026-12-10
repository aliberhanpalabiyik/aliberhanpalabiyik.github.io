// A map of some dividing lines between first-order theories.
// Regions overlap exactly as the classes do. Edit the texts in REGIONS to change what is shown.
(function () {
  const host = document.getElementById('theory-map');
  if (!host) return;
  const Qp = 'ℚ<tspan dy="4" font-size="72%">p</tspan><tspan dy="-4">​</tspan>';
  // key, [x, y, width, height], label position, label anchor, name, description
  const REGIONS = [
    ['nsop1', [30, 40, 340, 550], [46, 66], 'start', 'NSOP₁',
      'No formula has the 1-strong order property, and Kim-independence is symmetric over models. Examples that are not simple: ω-free PAC fields, and infinite-dimensional vector spaces with a generic bilinear form.'],
    ['ntp2', [24, 184, 628, 412], [638, 210], 'end', 'NTP₂',
      'No formula has the tree property of the second kind. Every simple theory and every NIP theory is NTP₂. Ultraproducts of the p-adic numbers are NTP₂ but neither simple nor NIP.'],
    ['simple', [36, 196, 328, 388], [50, 222], 'start', 'simple',
      'No formula has the tree property, so forking is symmetric and transitive. A theory is simple exactly when it is both NTP₁ and NTP₂. Unstable examples: the random graph, pseudofinite fields, ACFA.'],
    ['nip', [36, 336, 610, 248], [632, 362], 'end', 'NIP',
      'No formula has the independence property, so every uniformly definable family of sets has finite VC dimension. Unstable examples: the p-adic numbers, algebraically closed valued fields, Presburger arithmetic.'],
    ['stable', [36, 336, 328, 248], [50, 362], 'start', 'stable',
      'No formula has the order property. Equivalently, the theory is both NIP and NSOP. Separably closed fields and free groups are stable but not superstable.'],
    ['superstable', [46, 398, 300, 178], [60, 420], 'start', 'superstable',
      'Stable in every sufficiently large cardinal. The integers as a group, (ℤ, +), are superstable but not ω-stable.'],
    ['omega', [56, 444, 250, 124], [70, 466], 'start', 'ω-stable',
      'Only countably many types over every countable set of parameters. Example: differentially closed fields of characteristic 0.'],
    ['sm', [66, 490, 200, 70], [80, 512], 'start', 'strongly minimal',
      'Every definable subset of every model is finite or cofinite. Examples: algebraically closed fields, vector spaces, infinite sets.'],
    ['omin', [386, 478, 244, 92], [400, 502], 'start', 'o-minimal',
      'Ordered structures in which every definable subset of the line is a finite union of points and intervals. Examples: real closed fields and dense linear orders.']
  ];
  // Example theories: x, y, anchor, text
  const EXAMPLES = [
    [46, 90, 'start', 'ω-free PAC fields'], [46, 110, 'start', 'generic bilinear forms'],
    [638, 234, 'end', 'ultraproducts of ' + Qp],
    [50, 246, 'start', 'random graph'], [50, 266, 'start', 'pseudofinite fields · ACFA'],
    [632, 386, 'end', Qp + ' · ACVF'], [632, 406, 'end', 'Presburger arithmetic'],
    [130, 362, 'start', 'separably closed fields'], [130, 382, 'start', 'free groups'],
    [176, 420, 'start', '(ℤ, +)'],
    [150, 466, 'start', 'DCF₀'],
    [80, 534, 'start', 'ACF · vector spaces'],
    [400, 524, 'start', 'RCF · (ℚ, <)'],
    [768, 66, 'end', 'Peano arithmetic · ZFC']
  ];
  const DEFAULT = ['A map of first-order theories', 'Hover over a region, or tap it, to see what it means.'];
  const OUTSIDE = ['Everything else', 'Peano arithmetic and ZFC can encode every one of these combinatorial patterns, so they lie outside every region.'];

  let svg = '<svg viewBox="0 0 800 620" role="img" aria-label="A map of classes of first-order theories: stable, simple, NIP, NTP2 and NSOP1, with example theories in each region.">';
  svg += '<rect class="tm-universe" data-key="outside" x="8" y="14" width="784" height="598" rx="14"/>';
  for (const r of REGIONS) {
    svg += '<g class="tm-region" data-key="' + r[0] + '" tabindex="0"><rect x="' + r[1][0] + '" y="' + r[1][1] + '" width="' + r[1][2] + '" height="' + r[1][3] + '" rx="10"/>' +
      '<text class="tm-label" x="' + r[2][0] + '" y="' + r[2][1] + '" text-anchor="' + r[3] + '">' + r[4] + '</text></g>';
  }
  for (const e of EXAMPLES) svg += '<text class="tm-ex" x="' + e[0] + '" y="' + e[1] + '" text-anchor="' + e[2] + '">' + e[3] + '</text>';
  svg += '</svg>';
  host.innerHTML = '<div class="tm-scroll">' + svg + '</div><div class="tm-info" aria-live="polite"><strong></strong><span></span></div>';

  const title = host.querySelector('.tm-info strong'), text = host.querySelector('.tm-info span');
  let pinned = null;
  function show(key) {
    host.querySelectorAll('.tm-region').forEach(function (g) { g.classList.toggle('active', g.dataset.key === key); });
    const r = REGIONS.find(function (x) { return x[0] === key; });
    const t = r ? [r[4], r[5]] : (key === 'outside' ? OUTSIDE : DEFAULT);
    title.textContent = t[0]; text.textContent = t[1];
  }
  host.querySelectorAll('[data-key]').forEach(function (el) {
    const key = el.dataset.key;
    el.addEventListener('pointerenter', function () { show(key); });
    el.addEventListener('focus', function () { show(key); });
    el.addEventListener('click', function (ev) { pinned = key; show(key); ev.stopPropagation(); });
  });
  host.querySelector('svg').addEventListener('pointerleave', function () { show(pinned); });
  show(null);
})();
