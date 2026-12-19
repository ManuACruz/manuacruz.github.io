// The pins are chunky arcade buttons: the only "real" things on the paper, solid and matte, with a black
// bezel so they stand out from the pale crayon world and ask to be pressed. No crayon line, no shine.
// Four states: lit (enabled) or dark (disabled), each up or pressed. Lit buttons glow from inside: a
// bright cap and light in the gap round it. The button only: its shadow and whatever ties it to the
// drawing are crayon, in pinback.js. Sprites are pre-rendered per type, size, light and press depth.
import { layer, rng, hash } from './crayon.js';

// Per pin type: face, top tint, shade, deep shade, light tint (strong, saturated, for contrast).
export const PAINT = {
  A: { c: '#ff7a14', t: '#ff9d4d', d: '#c24f00', dd: '#4a1d00', l: '#ffc794' },
  B: { c: '#0fb3a3', t: '#3fd3c4', d: '#08776c', dd: '#032e2a', l: '#9df2e8' },
  C: { c: '#8d4cf0', t: '#a875ff', d: '#5a22b8', dd: '#200a47', l: '#d6bcff' },
};

const U = 30; // sprite units per pin radius (PIN_R)
const LIFT = 6.4; // how far the cap stands up out of the bezel, in sprite units
const TRAVEL = 5.8; // how far it goes down when pressed
export const PRESS_STEPS = 8; // press depth is drawn in steps of 1/8 (from -2/8, a little above rest, to 1)
const cache = new Map();

// r: the pin's radius in device pixels; lit: enabled; press: 0 up .. 1 pressed (a bit below 0 overshoots).
// -> { c, R0 }: the sprite (pin centre = canvas centre) drawn at R0 device px per pin radius. In world
// units it is c.width * (radius / R0) wide.
export function pinSprite(type, r, lit = true, press = 0) {
  const R0 = bucket(r);
  const st = Math.max(-2, Math.min(PRESS_STEPS, Math.round(press * PRESS_STEPS)));
  const key = type + ':' + R0 + ':' + (lit ? 1 : 0) + ':' + st;
  let s = cache.get(key);
  if (s) return s;
  const { c, x } = canvas(R0, 3.4);
  const p = PAINT[type] || PAINT.A, rn = rng(hash('pin' + type));
  bezel(x, rn, lit, p);
  cap(x, type, lit ? p : dim(p), rn, lit, LIFT - (st / PRESS_STEPS) * TRAVEL);
  s = { c, R0 };
  remember(key, s);
  return s;
}

function bucket(r) {
  return Math.max(8, Math.ceil(r / 4) * 4);
}

function canvas(R0, span) {
  const size = Math.ceil(R0 * span), c = layer(size, size), x = c.getContext('2d');
  const k = R0 / U;
  x.setTransform(k, 0, 0, k, size / 2, size / 2);
  x.lineCap = 'round';
  x.lineJoin = 'round';
  return { c, x };
}

function remember(key, s) {
  if (cache.size > 400) cache.clear();
  cache.set(key, s);
}

// ---------- colour ----------

function rgb(h) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(h, a) {
  const [r, g, b] = rgb(h);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function mix(h1, h2, k) {
  const a = rgb(h1), b = rgb(h2);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * k).toString(16).padStart(2, '0')).join('');
}

// The same plastic with the light off: darker and greyer, still its own colour.
function dim(p) {
  const g = '#3b3840';
  return { c: mix(p.c, g, 0.6), t: mix(p.t, g, 0.55), d: mix(p.d, '#211f24', 0.55), dd: mix(p.dd, '#0d0c0f', 0.4), l: mix(p.l, g, 0.6) };
}

// ---------- parts ----------

function circle(x, cx, cy, rad) {
  x.beginPath();
  x.arc(cx, cy, rad, 0, Math.PI * 2);
}

// Matte texture: tiny dark and light specks inside the current clip.
function specks(x, r, rad, n, a = 0.12) {
  x.save();
  for (let i = 0; i < n; i++) {
    const ang = r() * Math.PI * 2, d = Math.sqrt(r()) * rad, s = 0.4 + r() * 0.9;
    x.fillStyle = r() < 0.55 ? '#000' : '#fff';
    x.globalAlpha = a * (0.3 + r());
    x.fillRect(Math.cos(ang) * d, Math.sin(ang) * d, s, s);
  }
  x.restore();
}

function litEdge(x, cx, cy, rad, a = 0.2, w = 1.4) {
  x.strokeStyle = `rgba(255, 255, 255, ${a})`;
  x.lineWidth = w;
  x.beginPath();
  x.arc(cx, cy, rad, Math.PI * 1.05, Math.PI * 1.6);
  x.stroke();
}

const RIM = 29, WELL = 22.6, CAP = 19.5;

// The black ring the button sits in, and the well under the cap. When lit, light comes up the well.
function bezel(x, r, lit, p) {
  circle(x, 0, 3.5, RIM);
  x.fillStyle = '#0b090d';
  x.fill();
  circle(x, 0, 0, RIM);
  const g = x.createRadialGradient(-10, -12, 2, 0, 0, RIM + 1);
  g.addColorStop(0, '#4b4652');
  g.addColorStop(0.6, '#2a262f');
  g.addColorStop(1, '#17141a');
  x.fillStyle = g;
  x.fill();
  x.save();
  circle(x, 0, 0, RIM);
  x.clip();
  specks(x, r, RIM, 500, 0.1);
  x.restore();
  litEdge(x, 0, 0, RIM - 1.4);
  circle(x, 0, 1.2, WELL);
  x.fillStyle = '#060507';
  x.fill();
  if (lit) {
    const w = x.createRadialGradient(0, 1.2, CAP - 1, 0, 1.2, WELL);
    w.addColorStop(0, p.l);
    w.addColorStop(0.45, p.t);
    w.addColorStop(1, rgba(p.c, 0.15));
    x.fillStyle = w;
    circle(x, 0, 1.2, WELL);
    x.fill();
  }
}

// The cap: a short cylinder standing `lift` units up out of the well, matte. Lit, it glows from inside.
function cap(x, type, p, r, lit, lift) {
  const top = -lift, rad = CAP;
  circle(x, 0, 1.6, rad);
  x.fillStyle = p.dd;
  x.fill();
  const sg = x.createLinearGradient(-rad, 0, rad, 0);
  sg.addColorStop(0, p.d);
  sg.addColorStop(0.35, p.d);
  sg.addColorStop(1, p.dd);
  x.fillStyle = sg;
  x.fillRect(-rad, Math.min(top, 1.6), rad * 2, Math.abs(1.6 - top));
  circle(x, 0, top, rad);
  const cg = x.createRadialGradient(-6, top - 7, 1, 0, top, rad + 1);
  if (lit) {
    cg.addColorStop(0, p.l);
    cg.addColorStop(0.35, p.t);
    cg.addColorStop(0.8, p.c);
    cg.addColorStop(1, p.d);
  } else {
    cg.addColorStop(0, p.t);
    cg.addColorStop(0.55, p.c);
    cg.addColorStop(1, p.d);
  }
  x.fillStyle = cg;
  x.fill();
  x.save();
  circle(x, 0, top, rad);
  x.clip();
  specks(x, r, rad, 450, lit ? 0.07 : 0.1);
  if (lift < 2) {
    // sunk in the bezel: the rim shades the top of the cap
    const sh = x.createLinearGradient(0, top - rad, 0, top - rad + 9);
    sh.addColorStop(0, `rgba(0, 0, 0, ${0.35 * (2 - lift) / 2})`);
    sh.addColorStop(1, 'rgba(0, 0, 0, 0)');
    x.fillStyle = sh;
    x.fillRect(-rad, top - rad, rad * 2, 10);
  }
  x.restore();
  litEdge(x, 0, top, rad - 1.4, lit ? 0.4 : 0.18);
  symbol(x, type, top, lit);
}

function glyph(x, type) {
  x.beginPath();
  if (type === 'A') {
    x.moveTo(0, 9);
    x.lineTo(0, -9);
    x.moveTo(-7.5, -1.5);
    x.lineTo(0, -9);
    x.lineTo(7.5, -1.5);
  } else if (type === 'B') {
    x.arc(0, -5, 12, Math.PI * 0.2, Math.PI * 0.8);
  } else {
    x.moveTo(-8, -3.5);
    x.lineTo(0, 5.5);
    x.lineTo(8, -3.5);
  }
  x.stroke();
  if (type === 'B') {
    x.beginPath();
    x.arc(-9, 3, 3.2, 0, Math.PI * 2);
    x.arc(9, 3, 3.2, 0, Math.PI * 2);
    x.fill();
  }
}

// The symbol on the cap: bright cream when lit, a dull shade of the cap when dark.
function symbol(x, type, dy, lit) {
  x.save();
  x.translate(0, dy);
  x.scale(0.82, 0.82);
  x.lineWidth = 5.2;
  x.save();
  x.translate(0.6, 1.2);
  x.strokeStyle = x.fillStyle = lit ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.4)';
  glyph(x, type);
  x.restore();
  x.strokeStyle = x.fillStyle = lit ? '#fffaf0' : 'rgba(200, 196, 204, 0.55)';
  glyph(x, type);
  x.restore();
}
