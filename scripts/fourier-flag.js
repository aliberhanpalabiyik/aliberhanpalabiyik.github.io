// The crescent and star of the Turkish flag, each traced by a sum of rotating circles (a Fourier series).
// Proportions follow the official construction of the flag: height 1, length 1.5.
(function () {
  const canvas = document.getElementById('fourier-flag');
  if (!canvas) return;
  const slider = document.getElementById('fourier-n'), out = document.getElementById('fourier-n-out');
  const play = document.getElementById('fourier-play'), tables = document.getElementById('fourier-coeffs');
  const ctx = canvas.getContext('2d');
  const TAU = 2 * Math.PI, K = 600, MAXN = 100, PERIOD = 16000;

  function crescent() {
    const R1 = 0.25, c1 = 0.5, R2 = 0.2, c2 = 0.5625;
    const xt = (R1 * R1 - R2 * R2 - c1 * c1 + c2 * c2) / (2 * (c2 - c1));     // where the two circles meet
    const yt = Math.sqrt(R1 * R1 - (xt - c1) * (xt - c1));
    const a1 = Math.atan2(yt, xt - c1), a2 = Math.atan2(yt, xt - c2);
    const L1 = R1 * (TAU - 2 * a1), L2 = R2 * (TAU - 2 * a2), pts = [];
    for (let k = 0; k < K; k++) {
      const s = (L1 + L2) * k / K;
      if (s < L1) { const a = a1 + s / R1; pts.push([c1 + R1 * Math.cos(a), 0.5 - R1 * Math.sin(a)]); }
      else { const a = TAU - a2 - (s - L1) / R2; pts.push([c2 + R2 * Math.cos(a), 0.5 - R2 * Math.sin(a)]); }
    }
    return pts;
  }
  function star() {
    const R = 0.125, r = R * Math.sin(Math.PI / 10) / Math.sin(3 * Math.PI / 10);
    const cx = 0.5625 - 0.2 + 1 / 3 + R, V = [], pts = [];
    for (let i = 0; i < 10; i++) {
      const a = Math.PI + i * Math.PI / 5, q = i % 2 ? r : R;      // first point faces the crescent
      V.push([cx + q * Math.cos(a), 0.5 - q * Math.sin(a)]);
    }
    for (let k = 0; k < K; k++) {
      const u = 10 * k / K, i = Math.floor(u), f = u - i, p = V[i], q = V[(i + 1) % 10];
      pts.push([p[0] + f * (q[0] - p[0]), p[1] + f * (q[1] - p[1])]);
    }
    return pts;
  }
  // Fourier coefficients c_n of the closed curve, largest circles first
  function coefficients(pts) {
    const all = [];
    for (let n = -MAXN; n <= MAXN; n++) {
      let re = 0, im = 0;
      for (let k = 0; k < K; k++) {
        const a = -TAU * n * k / K, c = Math.cos(a), s = Math.sin(a);
        re += pts[k][0] * c - pts[k][1] * s; im += pts[k][0] * s + pts[k][1] * c;
      }
      all.push({ n: n, re: re / K, im: im / K, r: Math.hypot(re, im) / K });
    }
    const centre = all.find(function (c) { return c.n === 0; });
    const rest = all.filter(function (c) { return c.n !== 0; }).sort(function (a, b) { return b.r - a.r; });
    return { centre: centre, rest: rest };
  }
  function point(F, N, t, chain) {
    let x = F.centre.re, y = F.centre.im;
    if (chain) chain.push([x, y, 0]);
    for (let i = 0; i < N; i++) {
      const c = F.rest[i], a = TAU * c.n * t, cs = Math.cos(a), sn = Math.sin(a);
      x += c.re * cs - c.im * sn; y += c.re * sn + c.im * cs;
      if (chain) { chain[chain.length - 1][2] = c.r; chain.push([x, y, 0]); }
    }
    return [x, y];
  }

  const shapes = [['Crescent', crescent()], ['Star', star()]].map(function (s) { return { name: s[0], pts: s[1], F: coefficients(s[1]), curve: [] }; });
  let N = 10, W = 0, H = 0, visible = true, t = 0, then = 0, building = null;
  const STEPS = 480;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fmt(v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(3); }
  function table() {
    if (!tables) return;
    tables.innerHTML = shapes.map(function (s) {
      let rows = '<tr><td>0</td><td>' + fmt(s.F.centre.re) + (s.F.centre.im < 0 ? ' − ' : ' + ') + Math.abs(s.F.centre.im).toFixed(3) + 'i</td><td>centre</td></tr>';
      for (let i = 0; i < 6; i++) {
        const c = s.F.rest[i];
        rows += '<tr class="' + (i < N ? '' : 'off') + '"><td>' + (c.n < 0 ? '−' + (-c.n) : c.n) + '</td><td>' + fmt(c.re) + (c.im < 0 ? ' − ' : ' + ') + Math.abs(c.im).toFixed(3) + 'i</td><td>' + c.r.toFixed(3) + '</td></tr>';
      }
      return '<table><caption>' + s.name + '</caption><thead><tr><th>n</th><th>c<sub>n</sub></th><th>radius |c<sub>n</sub>|</th></tr></thead><tbody>' + rows + '</tbody></table>';
    }).join('');
  }
  function setN(n) {
    N = n;
    if (out) out.textContent = n;
    if (slider && +slider.value !== n) slider.value = n;
    shapes.forEach(function (s) { s.curve = []; for (let k = 0; k <= STEPS; k++) s.curve.push(point(s.F, N, k / STEPS)); });
    table();
    draw();
  }
  function path(pts, u) {
    ctx.beginPath();
    pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0] * u, p[1] * u); else ctx.moveTo(p[0] * u, p[1] * u); });
  }
  function draw() {
    if (!W) return;
    const u = H;                                   // one flag unit = the height of the flag
    ctx.fillStyle = '#E30A17'; ctx.fillRect(0, 0, W, H);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    shapes.forEach(function (s) {
      path(s.pts, u); ctx.closePath(); ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fill();
    });
    shapes.forEach(function (s) {
      const chain = []; point(s.F, N, t, chain);
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,.34)';
      chain.forEach(function (c) { if (c[2] * u > 1.5) { ctx.beginPath(); ctx.arc(c[0] * u, c[1] * u, c[2] * u, 0, TAU); ctx.stroke(); } });
      ctx.strokeStyle = 'rgba(255,255,255,.65)'; path(chain, u); ctx.stroke();
      ctx.lineWidth = 1.4; ctx.strokeStyle = 'rgba(255,255,255,.38)'; path(s.curve, u); ctx.stroke();
      // the freshly drawn part of the curve, brightest at the pen
      const head = Math.round(t * STEPS), TRAIL = Math.round(STEPS * 0.6), PARTS = 24;
      ctx.lineWidth = 2.6;
      for (let p = 0; p < PARTS; p++) {
        ctx.strokeStyle = 'rgba(255,255,255,' + (0.15 + 0.85 * (p + 1) / PARTS).toFixed(2) + ')';
        ctx.beginPath();
        const from = head - TRAIL + Math.floor(TRAIL * p / PARTS), to = head - TRAIL + Math.floor(TRAIL * (p + 1) / PARTS);
        for (let k = from; k <= to; k++) {
          const q = s.curve[((k % STEPS) + STEPS) % STEPS];
          if (k === from) ctx.moveTo(q[0] * u, q[1] * u); else ctx.lineTo(q[0] * u, q[1] * u);
        }
        ctx.stroke();
      }
      const pen = chain[chain.length - 1];
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(pen[0] * u, pen[1] * u, 3.5, 0, TAU); ctx.fill();
    });
  }
  function resize() {
    const r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }
  function tick(now) {
    if (visible && !still) { t = (t + Math.min(50, now - then) / PERIOD) % 1; draw(); }
    then = now;
    requestAnimationFrame(tick);
  }
  function stopBuilding() { if (building) { clearInterval(building); building = null; if (play) play.textContent = '▶ Build it up'; } }
  if (slider) slider.addEventListener('input', function () { stopBuilding(); setN(+slider.value); });
  if (play) play.addEventListener('click', function () {
    if (building) { stopBuilding(); return; }
    play.textContent = '❚❚ Pause';
    setN(1);
    building = setInterval(function () { if (N >= MAXN) stopBuilding(); else setN(N + 1); }, 320);
  });
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
  setN(slider ? +slider.value : N);
  requestAnimationFrame(tick);
})();
