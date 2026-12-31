/* Buket aster "realistic" - Canvas 2D + point cloud 3D, tanpa library.
   Pakai: muat file ini lewat tag script di akhir body.
   Kontrol: klik = ulang dari awal, spasi = jeda. */
(() => {
'use strict';

// ---------- PENGATURAN ----------
const CFG = {
  W: 540, H: 760,          // resolusi render
  DURATION: 19,            // lama satu putaran (detik)
  PETALS_OUTER: 19,        // kelopak luar per bunga
  PETALS_INNER: 14,        // kelopak dalam per bunga
  STITCH: true,            // tekstur sulaman / diamond art
  SEED: 7
};

// ---------- KANVAS ----------
const { W, H } = CFG;
let view = null, ctx = null;
const layer = document.createElement('canvas');
layer.width = W; layer.height = H;
const lctx = layer.getContext('2d');
const img = lctx.createImageData(W, H);
const pix = new Uint32Array(img.data.buffer);
const depth = new Float32Array(W * H);

// ---------- UTIL ----------
let seed = CFG.SEED;
const rnd = (a = 0, b = 1) => a + (b - a) * ((seed = (seed * 16807) % 2147483647) / 2147483647);
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const norm = v => { const l = Math.hypot(...v) || 1; return [v[0]/l, v[1]/l, v[2]/l]; };
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
const LIGHT = norm([-0.45, 0.62, 0.65]);

// ---------- KAMERA + RASTER ----------
const CAM = 1500, CX = W / 2, CY = H / 2;
let cosY = 1, sinY = 0;

// titik (x,y,z) dengan normal dan warna dasar. y ke atas.
function plot(x, y, z, nx, ny, nz, r, g, b, shade = 1, size = 2) {
  const X = x * cosY + z * sinY, Z = z * cosY - x * sinY;
  const NX = nx * cosY + nz * sinY, NZ = nz * cosY - nx * sinY;
  const p = CAM / (CAM - Z);
  const sx = (CX + X * p) | 0, sy = (CY - y * p) | 0;
  if (sx < 0 || sy < 0 || sx >= W - 1 || sy >= H - 1) return;

  // pencahayaan dua sisi + kilau tipis
  const flip = NZ < 0 ? -1 : 1;
  const d = (NX * LIGHT[0] + ny * LIGHT[1] + NZ * LIGHT[2]) * flip;
  const diff = clamp((d + 0.35) / 1.35);
  const spec = d > 0.82 ? (d - 0.82) * 130 : 0;
  const lit = (0.18 + 0.80 * diff) * shade * clamp(0.86 + Z / 520, 0.5, 1.08);
  const R = Math.min(255, r * lit + spec), G = Math.min(255, g * lit + spec), B = Math.min(255, b * lit + spec);
  const c = 0xff000000 | (B << 16) | (G << 8) | R;

  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const k = (sy + j) * W + sx + i;
    if (Z > depth[k]) { depth[k] = Z; pix[k] = c; }
  }
}

// ---------- DATA BUKET ----------
const KNOT = [0, -150, 10];
// posisi kepala bunga: [x, y, z, ukuran]
const HEADS = [
  [-68, 215, -5, 1.00], [ 34, 252, -35, 0.98], [  2, 166, 45, 1.02], [ 78, 172, -10, 0.92],
  [-112,128, 10, 0.88], [-47, 108, 68, 1.00], [ 40,  67, 88, 1.18], [113,  82,  5, 0.90],
  [-95,  30, 50, 0.93], [-22,  30, 78, 0.90], [ 24, 130, -55, 1.00], [ 96,  22, -40, 0.85],
  [-30, 190, -70, 0.95]
];

const flowers = HEADS.map(([x, y, z, s], i) => {
  const axis = norm([x / 250 + rnd(-.12, .12), (y - 100) / 330 + 0.22 + rnd(-.1, .1), 0.9 + z / 300]);
  const e1 = norm(cross([0, 1, 0], axis)), e2 = cross(axis, e1);
  const petals = [];
  for (let ring = 0; ring < 2; ring++) {
    const n = ring ? CFG.PETALS_INNER : CFG.PETALS_OUTER;
    const off = rnd(0, 6.28);
    for (let k = 0; k < n; k++) petals.push({
      ring, a: off + k / n * 6.2832 + rnd(-.09, .09),
      len: (ring ? 35 : 50) * s * rnd(.88, 1.08),
      wid: (ring ? 5.4 : 6.6) * s * rnd(.85, 1.12),
      lift: rnd(-.14, .14), skew: rnd(-.12, .12), tone: rnd(.9, 1.04),
      delay: rnd(0, 1.5) + i * 0.06,
      from: [rnd(-230, 230), rnd(150, 430), rnd(-150, 150)], spin: rnd(-5, 5)
    });
  }
  return { c: [x, y, z], s, axis, e1, e2, petals, phase: rnd(0, 6.28), grow: rnd(0, .4) };
});

// ---------- KELOPAK ----------
const NU = 30, NV = 9;
const radial = new Float32Array(NU), up = new Float32Array(NU), sinB = new Float32Array(NU), cosB = new Float32Array(NU);

function drawPetal(f, p, open, gold, fly, hx, hy, hz) {
  const { axis: A, e1, e2, s } = f;
  const ang = p.a + (1 - fly) * p.spin;
  const ca = Math.cos(ang), sa = Math.sin(ang);
  // arah radial (d) dan samping (t) kelopak pada bidang bunga
  const dx = e1[0]*ca + e2[0]*sa, dy = e1[1]*ca + e2[1]*sa, dz = e1[2]*ca + e2[2]*sa;
  const tx = e2[0]*ca - e1[0]*sa, ty = e2[1]*ca - e1[1]*sa, tz = e2[2]*ca - e1[2]*sa;

  const len = p.len * (0.45 + 0.55 * open);
  const bend0 = lerp(1.35, p.ring ? 0.38 : 0.10, open) + p.lift * open;
  const curl = lerp(0.55, p.ring ? -0.2 : -0.5, open);
  let r = 10 * s, h = p.ring * 2.5;
  for (let i = 0; i < NU; i++) {
    const u = i / (NU - 1), b = bend0 + curl * u * u;
    cosB[i] = Math.cos(b); sinB[i] = Math.sin(b);
    radial[i] = r; up[i] = h;
    r += cosB[i] * len / NU; h += sinB[i] * len / NU;
  }

  // posisi terbang: dari titik acak menuju bunga
  const q = 1 - fly;
  const ox = hx + (p.from[0] - hx) * q + Math.sin(q * 5 + p.spin) * 40 * q;
  const oy = hy + (p.from[1] - hy) * q;
  const oz = hz + (p.from[2] - hz) * q;

  // putih -> emas
  const br = lerp(235, 238, gold) * p.tone, bg = lerp(232, 160, gold) * p.tone, bb = lerp(220, 42, gold) * p.tone;

  for (let i = 0; i < NU; i++) {
    const u = i / (NU - 1);
    const tip = Math.pow(clamp(1 - Math.pow(clamp((u - .62) / .38), 2.4), .04), .55);
    const half = p.wid * (0.4 + 0.6 * smooth(0, .6, u)) * tip;
    const ao = 0.52 + 0.48 * smooth(0, .55, u);
    for (let j = 0; j < NV; j++) {
      const v = j / (NV - 1) * 2 - 1;
      const relief = half * (0.42 * v * v + 0.13 * Math.cos(v * 8.2));
      const slope = 0.84 * v - 1.07 * Math.sin(v * 8.2);      // turunan relief -> normal
      const side = half * v + p.skew * len * u * u;
      const rad = radial[i] - sinB[i] * relief, hgt = up[i] + cosB[i] * relief;
      // normal = normal tulang daun dikurangi kemiringan melintang
      let nx = -sinB[i]*dx + cosB[i]*A[0] - slope*tx;
      let ny = -sinB[i]*dy + cosB[i]*A[1] - slope*ty;
      let nz = -sinB[i]*dz + cosB[i]*A[2] - slope*tz;
      const il = 1 / Math.sqrt(nx*nx + ny*ny + nz*nz);
      const vein = (j === 2 || j === 6) ? 0.84 : 1;
      const warm = 1 - smooth(0, .35, u);
      plot(ox + dx*rad + tx*side + A[0]*hgt,
           oy + dy*rad + ty*side + A[1]*hgt,
           oz + dz*rad + tz*side + A[2]*hgt,
           nx*il, ny*il, nz*il,
           br, bg - 18 * warm, bb - 45 * warm * (1 - gold), ao * vein);
    }
  }
}

// ---------- PUTIK (cakram kuning, pola spiral Fibonacci) ----------
function drawDisc(f, scale, gold, hx, hy, hz) {
  const { axis: A, e1, e2 } = f;
  const R = 15.5 * f.s * scale, N = 620;
  for (let i = 0; i < N; i++) {
    const q = Math.sqrt((i + .5) / N), a = i * 2.39996;
    const cx = Math.cos(a) * q, cy = Math.sin(a) * q;
    const bump = (i % 3) * 0.9;
    const h = 4 + R * 0.55 * Math.sqrt(1 - q * q * .85) + bump;
    const lx = e1[0]*cx + e2[0]*cy, ly = e1[1]*cx + e2[1]*cy, lz = e1[2]*cx + e2[2]*cy;
    const n = norm([lx*.85 + A[0]*(1.1-q*.5), ly*.85 + A[1]*(1.1-q*.5), lz*.85 + A[2]*(1.1-q*.5)]);
    const edge = smooth(.6, 1, q), centre = 1 - smooth(0, .45, q);
    plot(hx + lx*R + A[0]*h, hy + ly*R + A[1]*h, hz + lz*R + A[2]*h,
      n[0], n[1], n[2],
      lerp(228, 250, edge) - 25 * centre, lerp(138, 178, edge) - 6 * gold, 22 + 20 * centre,
      bump ? 1.08 : .72);
  }
}

// ---------- BATANG, DAUN ----------
function bezier(a, b, c, t) {
  const m = 1 - t;
  return [0, 1, 2].map(i => m*m*a[i] + 2*m*t*b[i] + t*t*c[i]);
}

function tube(p0, p1, p2, t0, t1, radius, col, steps) {
  for (let i = 0; i <= steps; i++) {
    const t = t0 + (t1 - t0) * i / steps;
    const P = bezier(p0, p1, p2, t);
    for (let j = -3; j <= 3; j++) {
      const a = j / 3 * 1.45, nx = Math.sin(a), nz = Math.cos(a);
      plot(P[0] + nx*radius, P[1], P[2] + nz*radius, nx, .15, nz, col[0], col[1], col[2],
           (i % 4 === 0 ? .82 : 1));
    }
  }
}

const stems = flowers.map((f, i) => ({
  f,
  tail: [(i - 6) * 9 + rnd(-4, 4), -335 + rnd(-14, 10), 10 + rnd(-25, 25)],
  knot: [(i - 6) * 1.7, KNOT[1], KNOT[2] + rnd(-9, 9)],
  col: [rnd(75, 110), rnd(125, 158), rnd(35, 52)]
}));

function drawStem(st, grow, head) {
  const { tail, knot, col } = st;
  const mid = [(tail[0] + knot[0]) / 2 * .8, (tail[1] + knot[1]) / 2, knot[2]];
  tube(tail, mid, knot, 0, clamp(grow * 2.4), 2.6, col, 130);
  if (grow > .4) {
    const ctrl = [knot[0] + (head[0] - knot[0]) * .22, lerp(knot[1], head[1], .62), lerp(knot[2], head[2], .4)];
    tube(knot, ctrl, head, 0, clamp((grow - .4) / .6), 2.3, col, 190);
  }
}

const leaves = Array.from({ length: 13 }, (_, i) => ({
  base: [rnd(-12, 12), rnd(-135, -80), rnd(0, 35)],
  dir: norm([(i % 2 ? 1 : -1) * rnd(.35, 1), rnd(.25, 1.1), rnd(-.1, .5)]),
  len: rnd(65, 120), wid: rnd(10, 17)
}));

function drawLeaf(l, g) {
  const side = norm(cross(l.dir, [0, 0, 1])), n = norm(cross(side, l.dir));
  const L = l.len * g, NL = 80, NW = 14;
  for (let i = 0; i < NL; i++) {
    const u = i / (NL - 1), w = l.wid * g * Math.pow(Math.sin(Math.PI * Math.min(.98, u * .92 + .05)), .8);
    for (let j = -NW; j <= NW; j++) {
      const v = j / NW, s = w * v * (1 + .08 * Math.sin(u * 34)), lift = Math.abs(v) * w * .45 - u * u * 20;
      const rib = j === 0 ? 1.45 : ((i + Math.abs(j) * 2) % 11 === 0 ? 1.18 : 1);
      plot(l.base[0] + l.dir[0]*L*u + side[0]*s + n[0]*lift,
           l.base[1] + l.dir[1]*L*u + side[1]*s + n[1]*lift,
           l.base[2] + l.dir[2]*L*u + side[2]*s + n[2]*lift,
           n[0] - side[0]*v*.6, n[1] - side[1]*v*.6, n[2] - side[2]*v*.6,
           58, 122, 38, rib);
    }
  }
}

// ---------- PITA SATIN ----------
function ribbon(path, width, g, col) {
  const N = 150, M = 26;
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1);
    if (u > g) break;
    const a = path(u), b = path(u + .004);
    const tl = Math.hypot(b[0]-a[0], b[1]-a[1]) || 1;
    const px = -(b[1]-a[1]) / tl, py = (b[0]-a[0]) / tl;
    const w = width(u);
    for (let j = 0; j < M; j++) {
      const v = j / (M - 1) * 2 - 1;
      const phase = v * 4.2 + u * 5;
      const fold = Math.sin(phase) * 3.6 + Math.sin(u * 7) * 5;
      const slope = Math.cos(phase) * .75;
      const n = norm([-px * slope + Math.cos(u * 6.5) * .35, -py * slope + .12, 1]);
      const hem = Math.abs(v) > .86 ? 1.14 : 1;
      plot(a[0] + px*w*v, a[1] + py*w*v, a[2] + fold, n[0], n[1], n[2], col[0], col[1], col[2], hem);
    }
  }
}

function drawBow(g, gold) {
  const col = [lerp(208, 210, gold), lerp(146, 118, gold), lerp(82, 38, gold)];
  const [kx, ky] = KNOT, z = 100;
  for (const d of [-1, 1]) {
    // simpul lingkar
    ribbon(u => {
      const a = u * Math.PI * 2;
      const x = Math.sin(a / 2) * 98, y = Math.sin(a) * 30 + Math.sin(a / 2) * 14;
      return [kx + d * x, ky + y, z + Math.sin(a) * 14];
    }, u => 4 + 19 * Math.pow(Math.sin(Math.PI * u), .6), clamp(g * 1.6), col);
    // ekor pita
    ribbon(u => [kx + d * (u * 76 + Math.sin(u * 5) * 9), ky - u * (d < 0 ? 150 : 132), z - 5 + Math.sin(u * 4) * 12],
      u => 9 + 14 * u - (u > .94 ? (u - .94) * 120 : 0), clamp(g * 1.6 - .5), col);
  }
  // ikatan tengah
  if (g > .2) ribbon(u => [kx - 17 + u * 34, ky + Math.sin(u * Math.PI) * 3, z + 12 + Math.sin(u * Math.PI) * 10],
    () => 14, 1, col);
}

// ---------- KELOPAK GUGUR & KILAU ----------
const drift = Array.from({ length: 34 }, () => ({
  x: rnd(-240, 240), y: rnd(0, 760), z: rnd(-80, 160), v: rnd(14, 36), ph: rnd(0, 6.28), s: rnd(3.5, 7.5)
}));

function drawDrift(t, gold) {
  for (const d of drift) {
    const y = 380 - ((d.y + t * d.v) % 760), x = d.x + Math.sin(t * .9 + d.ph) * 26;
    const a = t * 1.3 + d.ph, c = Math.cos(a), s = Math.sin(a), tilt = Math.sin(t * 1.8 + d.ph);
    for (let i = -8; i <= 8; i++) for (let j = -4; j <= 4; j++) {
      const u = i / 8, v = j / 4;
      if (u*u + v*v > 1) continue;
      const lx = u * d.s, ly = v * d.s * .38 * (.35 + .65 * Math.abs(tilt));
      plot(x + lx*c - ly*s, y + lx*s + ly*c, d.z, tilt * .5, .4, .8, 225, lerp(222, 160, gold), lerp(208, 60, gold), .9);
    }
  }
}

const sparks = Array.from({ length: 55 }, () => ({ x: rnd(-190, 190), y: rnd(-220, 300), ph: rnd(0, 6.28), v: rnd(.7, 2) }));

function drawSparks(t, alpha) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const s of sparks) {
    const k = Math.pow(Math.max(0, Math.sin(t * s.v + s.ph)), 12) * alpha;
    if (k < .03) continue;
    const x = CX + s.x, y = CY - s.y, r = 3 + 8 * k;
    ctx.strokeStyle = `rgba(255,238,200,${k})`;
    ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke();
  }
  ctx.restore();
}

// ---------- PASCA-PROSES: bayangan + tekstur sulaman ----------
const out = new Uint32Array(W * H);
function postProcess() {
  const sx = Math.round(LIGHT[0] * 7), sy = -Math.round(LIGHT[1] * 7);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const k = y * W + x, c = pix[k];
    if (!c) { out[k] = 0xff000000; continue; }
    let m = 1;
    const z = depth[k];
    for (let s = 1; s <= 2; s++) {          // apakah ada benda lain menutupi cahaya?
      const xx = x + sx * s, yy = y + sy * s;
      if (xx < 0 || xx >= W || yy < 0 || yy >= H) break;
      const diff = depth[yy * W + xx] - z;
      if (diff > 9 && diff < 110) m -= .17;
    }
    if (CFG.STITCH) m *= (y % 3 === 0 ? .74 : 1.06) * ((x + (y / 3 | 0)) % 3 === 0 ? .88 : 1.04)
                       * (1 + ((((x * 73) ^ (y * 151)) & 15) - 7.5) * .009);
    const r = Math.min(255, (c & 255) * m), g = Math.min(255, ((c >> 8) & 255) * m), b = Math.min(255, ((c >> 16) & 255) * m);
    out[k] = 0xff000000 | (b << 16) | (g << 8) | r;
  }
  pix.set(out);
}

// ---------- SATU FRAME ----------
function render(t) {
  pix.fill(0); depth.fill(-1e9);
  const yaw = Math.sin(t * .55) * .2;
  cosY = Math.cos(yaw); sinY = Math.sin(yaw);

  const gold = smooth(8.8, 10.4, t) * (1 - smooth(13.2, 14.8, t));   // fase senja
  const bowG = smooth(3.4, 5.0, t);

  flowers.forEach((f, i) => {
    const grow = smooth(f.grow, f.grow + 1.9, t);
    if (grow <= 0) return;
    const sway = Math.sin(t * 1.1 + f.phase) * 3.5;
    const head = [f.c[0] + sway, f.c[1] + Math.cos(t * .9 + f.phase) * 2, f.c[2]];
    drawStem(stems[i], grow, head);
    if (grow < .93) {
      // kuncup ikut naik di ujung batang
      const st = stems[i], k = grow > .4 ? (grow - .4) / .6 : 0;
      const ctrl = [st.knot[0] + (head[0] - st.knot[0]) * .22, lerp(st.knot[1], head[1], .62), lerp(st.knot[2], head[2], .4)];
      const tip = k ? bezier(st.knot, ctrl, head, k)
        : bezier(st.tail, [(st.tail[0] + st.knot[0]) * .4, (st.tail[1] + st.knot[1]) / 2, st.knot[2]], st.knot, clamp(grow * 2.4));
      drawDisc(f, .42, gold, ...tip);
      return;
    }

    const bud = smooth(1.6, 2.3, t);
    for (const p of f.petals) {
      const fly = smooth(2.0 + p.delay, 3.5 + p.delay, t);
      const open = smooth(2.9 + p.delay, 4.6 + p.delay, t) * (1 - gold * (p.ring ? .72 : .6));
      // sebelum terbang masuk: kelopak dalam membentuk kuncup
      if (t < 2.0 + p.delay) { if (p.ring && bud > 0) drawPetal(f, p, .02, .55, 1, ...head); continue; }
      drawPetal(f, p, open, gold, p.ring ? 1 : fly, ...head);
    }
    const budScale = lerp(.42, 1, smooth(2.6, 4.2, t));
    drawDisc(f, budScale, gold, ...head);
  });

  const leafG = smooth(1.8, 3.6, t);
  if (leafG > 0) leaves.forEach(l => drawLeaf(l, leafG));
  if (bowG > 0) drawBow(bowG, gold);
  if (t > 3) drawDrift(t, gold);

  postProcess();
  lctx.putImageData(img, 0, 0);

  const fade = smooth(0, .4, t) * (1 - smooth(CFG.DURATION - .8, CFG.DURATION, t));
  ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = fade;
  ctx.drawImage(layer, 0, 0);
  // cahaya lembut (bloom)
  ctx.save();
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = fade * .14; ctx.filter = 'blur(9px)';
  ctx.drawImage(layer, 0, 0);
  ctx.restore();
  drawSparks(t, fade);
  ctx.globalAlpha = 1;
}

// ---------- LOOP & API ----------
let time = 0, last = null, paused = false, rafId = 0, hostEl = null;

function loop(now) {
  if (!ctx) return;
  if (last !== null && !paused) time = (time + Math.min(.1, (now - last) / 1000)) % CFG.DURATION;
  last = now;
  render(time);
  rafId = requestAnimationFrame(loop);
}

function mount(container) {
  unmount();
  hostEl = container;
  view = document.createElement('canvas');
  view.width = W;
  view.height = H;
  view.style.cssText = 'display:block;width:min(100%, 380px);max-height:62vh;aspect-ratio:540/760;object-fit:contain;margin:0 auto;border-radius:10px;cursor:pointer;';
  view.addEventListener('click', () => { time = 0; paused = false; });
  hostEl.appendChild(view);
  ctx = view.getContext('2d');
  time = 0;
  last = null;
  paused = false;
  rafId = requestAnimationFrame(loop);
}

function unmount() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  ctx = null;
  if (view && view.parentNode) view.parentNode.removeChild(view);
  view = null;
  hostEl = null;
}

window.BungaBouquet = {
  mount,
  unmount,
  togglePause() { paused = !paused; return paused; },
  seek(t) { time = t; paused = true; if (ctx) render(t); }
};
})();
