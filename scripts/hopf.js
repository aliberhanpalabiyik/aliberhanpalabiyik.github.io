// The Hopf fibration, drawn on a canvas.
// Each circle is the fibre over one point of the 2-sphere, projected
// stereographically from the 3-sphere into ordinary space.
(function () {
  const canvas = document.getElementById('hopf');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const TAU = 2 * Math.PI;
  const latitudes = [0.5, 0.95, 1.4];   // polar angles on the 2-sphere
  const counts = [9, 15, 21];           // fibres per latitude
  const M = 96, PIECE = 4;              // points per fibre, segments per drawn piece
  const fibres = [];
  latitudes.forEach((theta, li) => {
    const a = Math.cos(theta / 2), b = Math.sin(theta / 2);
    for (let k = 0; k < counts[li]; k++) {
      const phi = TAU * k / counts[li];
      const pts = [];
      for (let j = 0; j <= M; j++) {
        const t = TAU * j / M;
        const x1 = a * Math.cos(t), x2 = a * Math.sin(t);
        const x3 = b * Math.cos(t + phi), x4 = b * Math.sin(t + phi);
        const d = 1 - x4;
        pts.push([x1 / d, x2 / d, x3 / d]);
      }
      fibres.push({ pts: pts, hue: 360 * k / counts[li] });
    }
  });

  let yaw = 0.6, pitch = 1.05, W = 0, H = 0, visible = true, dragging = false, last = null;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    const r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function draw() {
    if (!W) return;
    const dark = document.body.classList.contains('quarto-dark') || !!canvas.closest('.chalkboard');   // light chalk on the board
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const R = 2.3, D = 11, scale = Math.min(W, H) / 2 / R * 0.98;
    const pieces = [];
    for (const f of fibres) {
      const P = f.pts.map(function (p) {
        const x = p[0] * cy - p[1] * sy, y0 = p[0] * sy + p[1] * cy;   // spin about the axis of symmetry
        const y = y0 * cp - p[2] * sp, z = y0 * sp + p[2] * cp;        // tilt towards the viewer
        const k = D / (D - z) * scale;
        return [W / 2 + x * k, H / 2 - y * k, z];
      });
      for (let j = 0; j < M; j += PIECE) {
        let z = 0;
        for (let i = j; i <= j + PIECE; i++) z += P[i][2];
        pieces.push({ P: P, j: j, z: z / (PIECE + 1), hue: f.hue });
      }
    }
    pieces.sort(function (p, q) { return p.z - q.z; });
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const pc of pieces) {
      const depth = Math.max(0, Math.min(1, (pc.z + 3) / 6));   // 0 = far, 1 = near
      ctx.strokeStyle = 'hsla(' + pc.hue + ',' + (dark ? '55%,78%' : '58%,40%') + ',' + (0.3 + 0.7 * depth) + ')';
      ctx.lineWidth = 0.8 + 1.3 * depth;
      ctx.beginPath();
      ctx.moveTo(pc.P[pc.j][0], pc.P[pc.j][1]);
      for (let i = pc.j + 1; i <= pc.j + PIECE; i++) ctx.lineTo(pc.P[i][0], pc.P[i][1]);
      ctx.stroke();
    }
  }

  let then = 0;
  function tick(now) {
    if (visible && !dragging && !still) { yaw += Math.min(50, now - then) * 0.00022; draw(); }
    then = now;
    requestAnimationFrame(tick);
  }

  canvas.addEventListener('pointerdown', function (e) { dragging = true; last = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    yaw += (e.clientX - last[0]) * 0.008;
    pitch = Math.max(0.1, Math.min(Math.PI - 0.1, pitch + (e.clientY - last[1]) * 0.008));
    last = [e.clientX, e.clientY];
    draw();
  });
  const stop = function () { dragging = false; };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointercancel', stop);

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
  new MutationObserver(draw).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  requestAnimationFrame(tick);
})();
