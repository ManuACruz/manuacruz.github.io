// A level's crayon art, baked once when the level loads: a back layer (sun, clouds, hills, far props) and a
// front layer (the blocks: wax earth, a grass band, tufts and pebbles). Pins, goals, stickers and Hopper
// are drawn live on top. Seeded by the level id, so a level always looks the same.
// Three outline layers (the user's rule): Hopper has the dark ink line; what he touches (blocks, the goal)
// is outlined in a darker shade of its own colour; decoration (sky, hills, tufts, flowers) has no outline.
import { rng, hash, line, wax, mix, edgeOf, ellipsePts, roundRectPts, paperGrain, layer } from './crayon.js';

// One look per world (index = the level's world). Pairs are [fill, hatch].
export const THEMES = [
  { name: 'meadow', earth: ['#e2bd8e', '#bf8a50'], top: ['#8cc152', '#5b9a33'], hills: [['#d4e9b5', '#a8cf88'], ['#bfe0a3', '#8fc27a']], prop: 'flowers' },
  { name: 'woods', earth: ['#c99a6b', '#9a6a3c'], top: ['#6fae4a', '#477f2c'], hills: [['#c6dfb0', '#98c27f'], ['#a9cf94', '#7aa866']], prop: 'trees' },
  { name: 'pond', earth: ['#d8c9a3', '#ab9a6e'], top: ['#7cc46a', '#4f9a3f'], hills: [['#cfe6d8', '#9fcab4'], ['#b5d9c6', '#85b79d']], water: ['#bfe3ef', '#7fbcd2'], prop: 'reeds' },
  { name: 'hive', earth: ['#f3c969', '#d39a2a'], top: ['#f6a53a', '#c9771a'], hills: [['#f4e2b4', '#e2c385'], ['#efd59c', '#d7b46a']], prop: 'hex' },
];

export function levelBounds(L) {
  let x0 = 0, x1 = L.w, y1 = L.h;
  for (const b of L.blocks) {
    x0 = Math.min(x0, b.x);
    x1 = Math.max(x1, b.x + b.w);
    y1 = Math.max(y1, Math.min(b.y + b.h, L.h + 300));
  }
  return { x0: x0 - 220, y0: -220, x1: x1 + 220, y1: y1 + 40 };
}

// Resolution (canvas px per world unit), capped so phones keep the canvases within their limits.
function fit(k, w, h) {
  return Math.max(0.2, Math.min(k, 4096 / w, 4096 / h, Math.sqrt(12e6 / (w * h))));
}

// k: canvas px per world unit wanted for the front layer (the back layer is softer and cheaper).
export function bakeLevel(L, world, k) {
  const th = THEMES[world % THEMES.length] || THEMES[0];
  const B = levelBounds(L), w = B.x1 - B.x0, h = B.y1 - B.y0;
  const seed = hash(String(L.raw?.id || L.name || 'level'));
  const mk = (kk) => {
    const c = layer(w * kk, h * kk), x = c.getContext('2d');
    x.setTransform(kk, 0, 0, kk, -B.x0 * kk, -B.y0 * kk);
    return { c, x, k: kk };
  };
  const back = mk(fit(k * 0.7, w, h)), front = mk(fit(k, w, h));
  drawBack(back.x, L, th, B, seed);
  paperGrain(back.x, 0.4);
  for (const b of L.blocks) drawBlock(front.x, b, th, seed + b.i * 101, L);
  paperGrain(front.x, 0.45);
  return { B, back: back.c, front: front.c, k };
}

function cloudPts(cx, cy, w, h, k = 3) {
  const out = [];
  for (let i = 0; i < 80; i++) {
    const a = (i / 80) * Math.PI * 2, f = 1 + 0.17 * Math.abs(Math.sin(a * k));
    out.push([cx + Math.cos(a) * w * f, cy + Math.sin(a) * h * f]);
  }
  return out;
}

function hillPts(B, y0, amp, per, ph) {
  const top = [];
  for (let x = B.x0; x <= B.x1 + 12; x += 12) top.push([x, y0 + amp * Math.sin(x / per + ph) + amp * 0.4 * Math.sin(x / (per * 0.37) + ph * 2)]);
  return top;
}

function drawBack(x, L, th, B, seed) {
  const r = rng(seed);
  // sun
  const sx = L.w * (0.62 + 0.3 * r()), sy = 70 + r() * 40;
  wax(x, ellipsePts(sx, sy, 40, 40, 40), { color: '#ffd35c', hatchColor: '#f2a02c', seed: seed + 1, offset: [0, 0] });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + r() * 0.2;
    line(x, [[sx + Math.cos(a) * 52, sy + Math.sin(a) * 52], [sx + Math.cos(a) * 68, sy + Math.sin(a) * 68]], { color: '#f2a02c', width: 3, seed: seed + 3 + i });
  }
  // clouds
  const n = Math.max(2, Math.round(L.w / 520));
  for (let i = 0; i < n; i++) {
    const cx = ((i + 0.3 + r() * 0.4) / n) * L.w, cy = 50 + r() * 120;
    if (Math.abs(cx - sx) < 140 && Math.abs(cy - sy) < 90) continue;
    const pts = cloudPts(cx, cy, 55 + r() * 40, 18 + r() * 10, 2.5 + r());
    wax(x, pts, { color: '#fffefa', hatchColor: '#c9dbe6', seed: seed + 20 + i, hatchAlpha: 0.55, offset: [0, 0] });
  }
  // far props that stand on the far hill
  const h1 = hillPts(B, L.h * 0.56, 34, 150 + r() * 60, r() * 6);
  const h2 = hillPts(B, L.h * 0.72, 22, 90 + r() * 40, r() * 6);
  if (th.prop === 'hex') drawHexes(x, L, r, seed);
  [h1, h2].forEach((top, j) => {
    if (j === 1 && th.prop === 'trees') drawTrees(x, h1, r, seed, th);
    const poly = [...top, [B.x1 + 12, B.y1 + 20], [B.x0, B.y1 + 20]];
    wax(x, poly, { color: th.hills[j][0], hatchColor: th.hills[j][1], seed: seed + 40 + j, gap: 6, hatchAlpha: 0.3, offset: [0, 0] });
  });
  if (th.water) {
    const wy = L.h - 46, top = [];
    for (let xx = B.x0; xx <= B.x1 + 12; xx += 12) top.push([xx, wy + 4 * Math.sin(xx / 40 + seed)]);
    wax(x, [...top, [B.x1 + 12, B.y1 + 20], [B.x0, B.y1 + 20]], { color: th.water[0], hatchColor: th.water[1], seed: seed + 60, gap: 5, hatchAlpha: 0.35, offset: [0, 0] });
    for (let i = 0; i < L.w / 90; i++) {
      const wx = B.x0 + r() * (B.x1 - B.x0), wyy = wy + 18 + r() * 50;
      line(x, [[wx, wyy], [wx + 8, wyy - 4], [wx + 16, wyy], [wx + 24, wyy - 4]], { color: '#6aa6bd', width: 2, seed: seed + 70 + i });
    }
  }
}

function drawTrees(x, top, r, seed, th) {
  for (let i = 0; i < top.length; i += 18 + Math.floor(r() * 10)) {
    const [tx, ty] = top[i], h = 70 + r() * 50;
    line(x, [[tx, ty + 10], [tx + 2, ty - h * 0.6]], { color: '#7d5128', width: 6, seed: seed + 200 + i });
    const pts = cloudPts(tx + 2, ty - h * 0.75, 30 + r() * 12, 34 + r() * 14, 2 + r());
    wax(x, pts, { color: '#86bf6a', hatchColor: '#5e9a47', seed: seed + 300 + i, gap: 5, hatchAlpha: 0.4, offset: [0, 0] });
  }
}

function drawHexes(x, L, r, seed) {
  const n = Math.round(L.w / 160);
  for (let i = 0; i < n; i++) {
    const cx = r() * L.w, cy = 40 + r() * L.h * 0.45, s = 16 + r() * 16;
    const pts = Array.from({ length: 6 }, (_, k) => [cx + Math.cos((k * Math.PI) / 3) * s, cy + Math.sin((k * Math.PI) / 3) * s]);
    const deep = r() < 0.5;
    wax(x, pts, { color: deep ? '#f7d886' : '#fbe6a6', hatchColor: '#ecc25a', seed: seed + 500 + i, offset: [0, 0] });
  }
}

function drawBlock(x, b, th, seed, L) {
  const r = rng(seed);
  const body = roundRectPts(b.x, b.y, b.w, b.h, 14);
  wax(x, body, { color: th.earth[0], hatchColor: th.earth[1], seed, gap: 6, hatchAlpha: 0.3 });
  // pebbles
  const deep = Math.min(b.h, 300);
  const n = Math.floor((b.w * deep) / 9000);
  for (let i = 0; i < n; i++) {
    const px = b.x + 16 + r() * (b.w - 32), py = b.y + 36 + r() * (deep - 50);
    if (py > b.y + b.h - 14 || b.w < 40) continue;
    line(x, ellipsePts(px, py, 3 + r() * 5, 2 + r() * 3, 10), { closed: true, color: th.earth[1], width: 1.8, seed: seed + 10 + i });
  }
  // the grass band along the top
  if (b.w >= 24) {
    const band = [[b.x - 2, b.y + 12], [b.x + 5, b.y - 2]];
    for (let xx = b.x + 14; xx < b.x + b.w - 10; xx += 10) band.push([xx, b.y - 2]);
    band.push([b.x + b.w - 5, b.y - 2], [b.x + b.w + 2, b.y + 12]);
    const edge = [];
    for (let xx = b.x + b.w + 2; xx >= b.x - 2; xx -= 8) edge.push([xx, b.y + 15 + 4 * Math.sin(xx / 23 + seed)]);
    line(x, body, { closed: true, color: edgeOf(th.earth[1]), width: 4, seed: seed + 9 });
    wax(x, [...band, ...edge], { color: th.top[0], hatchColor: th.top[1], seed: seed + 3, offset: [1, 1], hatchAlpha: 0.45, gap: 4 });
    line(x, edge, { color: th.top[1], width: 2.2, seed: seed + 4 });
    line(x, band, { color: edgeOf(th.top[1]), width: 4, seed: seed + 8 });
  } else line(x, body, { closed: true, color: edgeOf(th.earth[1]), width: 4, seed: seed + 9 });
  // tufts and props on the top
  for (let tx = b.x + 14 + r() * 20; tx < b.x + b.w - 14; tx += 26 + r() * 40) {
    if (th.prop === 'hex') {
      if (r() < 0.25) line(x, [[tx, b.y + 14], [tx + 1, b.y + 26 + r() * 14]], { color: th.top[1], width: 4, seed: seed + tx });
      continue;
    }
    const k = r() < 0.5 ? 2 : 3;
    for (let j = 0; j < k; j++) {
      const lean = (j - (k - 1) / 2) * 4;
      line(x, [[tx + j * 4, b.y - 1], [tx + j * 4 + lean, b.y - 9 - r() * 5]], { color: th.top[1], width: 2, seed: seed + tx + j });
    }
    if (th.prop === 'flowers' && r() < 0.18) flower(x, tx + 10, b.y - 2, r, seed + tx);
    if (th.prop === 'trees' && r() < 0.08) mushroom(x, tx + 10, b.y - 1, seed + tx);
  }
  if (th.prop === 'reeds' && b.y > L.h * 0.45) {
    for (const ex of [b.x + 10, b.x + b.w - 14]) reeds(x, ex, b.y - 1, r, seed + ex);
  }
}

function flower(x, fx, gy, r, seed) {
  const h = 16 + r() * 10, cy = gy - h;
  line(x, [[fx, gy], [fx - 1, cy]], { color: '#5b9a33', width: 2, seed });
  const col = ['#ff8fab', '#ffd23f', '#b8a4ff', '#ffffff'][Math.floor(r() * 4)];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const pts = ellipsePts(fx + Math.cos(a) * 5, cy + Math.sin(a) * 5, 4, 4, 10);
    wax(x, pts, { color: col, hatchColor: mix(col, '#c77d3a', 0.4), seed: seed + i, offset: [0, 0], amp: 0.5 });
  }
  wax(x, ellipsePts(fx, cy, 3, 3, 8), { color: '#f2a02c', seed: seed + 20, offset: [0, 0], amp: 0.3 });
}

function mushroom(x, mx, gy, seed) {
  const cap = [[mx - 11, gy - 10], [mx - 9, gy - 17], [mx, gy - 21], [mx + 9, gy - 17], [mx + 11, gy - 10]];
  wax(x, [[mx - 3, gy], [mx - 3, gy - 10], [mx + 3, gy - 10], [mx + 3, gy]], { color: '#fff6e6', seed, offset: [0.5, 0.5], amp: 0.4 });
  wax(x, cap, { color: '#e8463c', hatchColor: '#a92a25', seed: seed + 1, offset: [0, 0], amp: 0.5 });
}

function reeds(x, rx, gy, r, seed) {
  for (let i = 0; i < 3; i++) {
    const h = 34 + r() * 26, lean = (i - 1) * 6;
    line(x, [[rx + i * 5, gy], [rx + i * 5 + lean, gy - h]], { color: '#4f8a3a', width: 2.4, seed: seed + i });
    if (i !== 1) continue;
    const pts = ellipsePts(rx + 5 + lean * 0.9, gy - h * 0.85, 3.2, 8, 12);
    wax(x, pts, { color: '#8a5a33', seed: seed + 7, offset: [0, 0], amp: 0.4 });
  }
}
