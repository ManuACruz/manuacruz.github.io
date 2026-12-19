// Crayon on paper, the Sketchbook look: a still hand-drawn line in dark grey, wax fills with hatching that
// sit a little off the line, and paper-coloured grain in both. The line never boils: its wobble comes from
// a seeded noise along the stroke, so the same shape always draws the same way.
// Everything here is opaque: the crayon texture comes from mixed colours and paper specks, never from
// see-through paint, so nothing behind a shape shows through it.
// Canvas 2D only. Coordinates are whatever the context's transform says (world units in the game).

export const PAPER = '#f4ecd8';
export const INK = '#3d3d3d'; // Hopper, ground, props
export const INK_SOFT = '#8b877c'; // far things: hills, clouds, sun

// Hex colour a part of the way (k 0..1) to hex colour b.
export function mix(a, b, k) {
  const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16);
  const ch = (sh) => {
    const u = (p >> sh) & 255, v = (q >> sh) & 255;
    return Math.round(u + (v - u) * Math.max(0, Math.min(1, k)));
  };
  return '#' + ((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1);
}

// The outline of a surface or prop (what Hopper touches): its own colour, darker. Hopper keeps the INK
// line and decoration has none (the user's three outline layers).
export const edgeOf = (c) => mix(c, '#2a1d12', 0.45);

export function rng(seed) {
  let s = Math.floor(Math.abs(seed)) % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return (h >>> 0) % 2147483647 || 1;
}

const noiseCache = new Map();
function noise1(seed) {
  let n = noiseCache.get(seed);
  if (n) return n;
  const r = rng(seed * 7919 + 13), v = [];
  for (let i = 0; i < 64; i++) v.push(r() * 2 - 1);
  n = (t) => {
    const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f);
    return v[i & 63] * (1 - u) + v[(i + 1) & 63] * u;
  };
  if (noiseCache.size > 4000) noiseCache.clear();
  noiseCache.set(seed, n);
  return n;
}

// More points along a polyline, at most `step` apart.
export function resample(pts, closed, step = 4) {
  const out = [], n = pts.length, m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const a = pts[i], b = pts[(i + 1) % n];
    const k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let j = 0; j < k; j++) out.push([a[0] + ((b[0] - a[0]) * j) / k, a[1] + ((b[1] - a[1]) * j) / k]);
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}

// Push each point by a smooth noise of the distance along the line (freq = length of one wobble).
export function wobble(pts, amp, seed, freq = 16) {
  const a = noise1(seed), b = noise1(seed + 31);
  let L = 0;
  return pts.map((q, i) => {
    if (i) L += Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]);
    return [q[0] + amp * a(L / freq), q[1] + amp * b(L / freq)];
  });
}

export function trace(ctx, pts, closed) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  if (closed) ctx.closePath();
}

export function ellipsePts(cx, cy, rx, ry, n = 48) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return out;
}

export function roundRectPts(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  const out = [];
  const corner = (cx, cy, a0) => {
    for (let i = 0; i <= 6; i++) {
      const a = a0 + (i / 6) * (Math.PI / 2);
      out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
  };
  corner(x + w - r, y + r, -Math.PI / 2);
  corner(x + w - r, y + h - r, 0);
  corner(x + r, y + h - r, Math.PI / 2);
  corner(x + r, y + r, Math.PI);
  return out;
}

// Points of a quadratic curve.
export function quadPts(x0, y0, cx, cy, x1, y1, n = 16) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    out.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]);
  }
  return out;
}

// The crayon stroke: two thin passes that stray a little, like wax dragged twice, under one firm pass.
// All opaque, the same colour.
export function line(ctx, pts, { closed = false, color = INK, width = 3, seed = 1, amp = 1.4, freq = 16, step = 3 } = {}) {
  if (pts.length < 2) return;
  const p = resample(pts, closed, step);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = color;
  const passes = [[0.55, -0.8, 1], [0.4, 0.8, 2], [0.9, 0, 0]];
  for (const [w, d, k] of passes) {
    const q = wobble(p, amp, seed + k * 11, freq);
    ctx.lineWidth = width * w;
    trace(ctx, d ? q.map((v) => [v[0] + d, v[1] + d * 0.7]) : q, closed);
    ctx.stroke();
  }
  ctx.restore();
}

// Crayon dots along a path, `gap` apart: little wax dabs, each with its own seeded lumps. phase (0..1)
// slides them along the path. skip(x, y) -> true leaves a dot out.
export function dots(ctx, pts, { closed = false, gap = 14, r = 3, color = INK, seed = 1, phase = 0, skip = null } = {}) {
  if (pts.length < 2) return;
  const p = resample(pts, closed, 1.5);
  if (closed) p.push(p[0]);
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  let L = 0, next = (((phase % 1) + 1) % 1) * gap, i = 0;
  for (let j = 1; j < p.length; j++) {
    const d = Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]);
    while (next <= L + d) {
      const f = (next - L) / (d || 1), x = p[j - 1][0] + (p[j][0] - p[j - 1][0]) * f, y = p[j - 1][1] + (p[j][1] - p[j - 1][1]) * f;
      next += gap;
      const n = i++ + seed * 7;
      if (skip && skip(x, y)) continue;
      const q = rng(n * 131 + 17), rr = r * (0.85 + q() * 0.3), a0 = q() * 6;
      for (let k = 0; k < 7; k++) {
        const a = a0 + (k / 7) * Math.PI * 2, e = rr * (0.8 + q() * 0.35);
        k ? ctx.lineTo(x + Math.cos(a) * e, y + Math.sin(a) * e) : ctx.moveTo(x + Math.cos(a) * e, y + Math.sin(a) * e);
      }
      ctx.closePath();
    }
    L += d;
  }
  ctx.fill();
  ctx.restore();
}

function bounds(pts) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of pts) {
    if (x < x0) x0 = x;
    if (y < y0) y0 = y;
    if (x > x1) x1 = x;
    if (y > y1) y1 = y;
  }
  return { x0, y0, x1, y1 };
}

// Diagonal wax strokes over a box (inside whatever clip is set). With `under` (the fill's colour) each
// stroke is that colour mixed `alpha` of the way to `color`, opaque; without it, see-through.
export function hatch(ctx, b, { color, under = null, seed = 1, gap = 5, alpha = 0.35, width = 1.4, slope = 0.6 } = {}) {
  const r = rng(seed + 77), h = b.y1 - b.y0;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  const base = ctx.globalAlpha;
  for (let x = b.x0 - 4; x < b.x1 + h * slope + 4; x += gap) {
    const k = alpha * (0.4 + r() * 0.8);
    if (under) ctx.strokeStyle = mix(under, color, k);
    else ctx.globalAlpha = base * k;
    ctx.beginPath();
    ctx.moveTo(x, b.y0 - 4);
    ctx.quadraticCurveTo(x - (h * slope) / 2 + r() * 4 - 2, (b.y0 + b.y1) / 2, x - h * slope, b.y1 + 4);
    ctx.stroke();
  }
  ctx.restore();
}

// A wax fill: the colour sits a little off the line (offset) and wobbles on its own; hatching on top.
export function wax(ctx, pts, { color, hatchColor = null, seed = 1, alpha = 1, gap = 5, hatchAlpha = 0.35, offset = [2, 1.5], amp = 1.4 } = {}) {
  const p = wobble(resample(pts, true, 4), amp, seed + 5).map((v) => [v[0] + offset[0], v[1] + offset[1]]);
  ctx.save();
  trace(ctx, p, true);
  ctx.clip();
  const b = bounds(p);
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = color;
  ctx.fillRect(b.x0 - 2, b.y0 - 2, b.x1 - b.x0 + 4, b.y1 - b.y0 + 4);
  ctx.globalAlpha /= alpha;
  if (hatchColor) hatch(ctx, b, { color: hatchColor, under: alpha >= 1 ? color : null, seed, gap, alpha: hatchAlpha });
  ctx.restore();
}

// ---------- grain and paper ----------
const grainTex = new Map();
function grainTile(density) {
  let c = grainTex.get(density);
  if (c) return c;
  c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d'), im = x.createImageData(128, 128), r = rng(Math.floor(density * 1000) + 7);
  const pr = parseInt(PAPER.slice(1), 16);
  for (let i = 0; i < im.data.length; i += 4) {
    im.data[i] = (pr >> 16) & 255;
    im.data[i + 1] = (pr >> 8) & 255;
    im.data[i + 2] = pr & 255;
    im.data[i + 3] = r() < density ? Math.floor(255 * r()) : 0;
  }
  x.putImageData(im, 0, 0);
  grainTex.set(density, c);
  return c;
}

// Paper-coloured specks over everything drawn on this canvas so far, as if the paper's tooth showed
// through the wax (device pixels, `cell` px per grain). Painted on top (source-atop), not cut out, so
// the result stays opaque.
export function grain(ctx, amount, density = 0.5, cell = 2) {
  const c = ctx.canvas;
  ctx.save();
  ctx.setTransform(cell, 0, 0, cell, 0, 0);
  ctx.globalCompositeOperation = 'source-atop';
  ctx.globalAlpha = amount;
  ctx.fillStyle = ctx.createPattern(grainTile(density), 'repeat');
  ctx.fillRect(0, 0, c.width / cell + 1, c.height / cell + 1);
  ctx.restore();
}

// Both grains the Sketchbook uses: fine specks and coarser tooth.
export function paperGrain(ctx, amount = 0.45) {
  grain(ctx, amount, 0.5, 2);
  grain(ctx, amount * 0.6, 0.35, 5);
}

// A tile of cream paper (one tile pixel = one world unit where it is used as a pattern).
let paperTile = null;
export function paperCanvas() {
  if (paperTile) return paperTile;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d'), r = rng(9);
  x.fillStyle = PAPER;
  x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 700; i++) {
    x.fillStyle = `rgba(120, 95, 60, ${0.04 + r() * 0.07})`;
    x.fillRect(r() * 256, r() * 256, 0.6 + r() * 1.2, 0.6 + r() * 1.2);
  }
  for (let i = 0; i < 60; i++) {
    const x0 = r() * 256, y0 = r() * 256, a = r() * Math.PI, l = 3 + r() * 9;
    x.strokeStyle = r() < 0.5 ? 'rgba(150, 120, 80, 0.10)' : 'rgba(255, 255, 255, 0.35)';
    x.lineWidth = 0.7;
    x.beginPath();
    x.moveTo(x0, y0);
    x.lineTo(x0 + Math.cos(a) * l, y0 + Math.sin(a) * l);
    x.stroke();
  }
  paperTile = c;
  return c;
}

export function layer(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  return c;
}
