// The crayon art under each button, on the paper: it ties the solid 3D button (pinart.js) to the drawing.
// Torn paper (the user's pick, 2026-12-19): the button pokes through a hole torn in the page, with white
// fibres at the torn edge; the hole glows in the button's colour when lit and is dark when not.
// Opaque, pre-rendered per type, size and light, in the same units as pinart.js (pin radius = 30).
import { rng, hash, line, wax, ellipsePts, grain, wobble, resample, trace, layer } from './crayon.js';
import { PAINT } from './pinart.js';

const U = 30;
const cache = new Map();

export function pinBack(type, r, lit) {
  const R0 = Math.max(8, Math.ceil(r / 4) * 4);
  const key = type + ':' + R0 + ':' + (lit ? 1 : 0);
  let s = cache.get(key);
  if (s !== undefined) return s;
  const size = Math.ceil(R0 * 4.3), c = layer(size, size), x = c.getContext('2d');
  const k = R0 / U;
  x.setTransform(k, 0, 0, k, size / 2, size / 2);
  torn(x, PAINT[type] || PAINT.A, lit, hash('back' + type + '3under'));
  grain(x, 0.3, 0.5, 2);
  s = { c, R0 };
  if (cache.size > 200) cache.clear();
  cache.set(key, s);
  return s;
}

// A ragged closed outline round (0, 0): rad plus a little noise, jag for small tears.
function ragged(rad, seed, jag) {
  const r = rng(seed), out = [];
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    out.push([Math.cos(a), Math.sin(a), a]);
  }
  const w = wobble(out.map(([cx, cy]) => [cx * rad, cy * rad]), 1.6, seed, 10);
  return w.map(([px, py], i) => {
    const j = (r() - 0.5) * jag * (i % 2 ? 1 : 0.4);
    const a = out[i][2];
    return [px + Math.cos(a) * j, py + Math.sin(a) * j];
  });
}

// The hole: a white torn rim, then the inside in the button's dark shade with its colour lit up, so the
// paper's edge leaves a shadow crescent at the top left.
function torn(x, p, lit, seed) {
  const rim = ragged(37.5, seed, 3.2), hole = ragged(33.5, seed + 3, 2.4);
  x.fillStyle = '#fffdf8';
  trace(x, resample(rim, true, 2), true);
  x.fill();
  line(x, rim, { closed: true, color: '#c9bea6', width: 1.4, seed: seed + 5, amp: 0.4 });
  x.save();
  trace(x, hole, true);
  x.clip();
  x.fillStyle = lit ? p.d : '#141115';
  x.fillRect(-40, -40, 80, 80);
  wax(x, ellipsePts(3.5, 4.5, 32, 32, 36), { color: lit ? p.c : '#2c272e', hatchColor: lit ? p.t : '#3a343c', seed: seed + 7, offset: [0, 0], amp: 1, gap: 3.5, hatchAlpha: 0.5 });
  x.restore();
}
