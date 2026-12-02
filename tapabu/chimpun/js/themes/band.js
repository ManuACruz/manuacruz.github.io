// Theme: the band (Chimpún). Six wooden animals on a wooden table, a bright song in four
// beats with a little swing. Mats: sun (plain), flower (bouncy), cloud (high, slow, with
// echo), leaf (fast).

import { WOOD, TONGUE, MOUTH, icon, token, shape, dab, mouthUnder, squeeze } from '../art.js?v=16';
import art from './band.art.js?v=16';

// ---------- figures ----------
// The tokens are stored art, drawn by hand on the Illustrator sheet (art/chimpun-art.svg) and
// read back with tools/art/import.py. The pieces that appear while a token sings are drawn
// here for now (the sheet's singing row was not touched yet); once that row is edited on the
// sheet too, import it and drop these.

// The eyes on the sheet are the two turned ovals. They get class b0 and the squeezed pair
// ("> <") is added after them, to show while the token sings. The frog keeps its big eyes open.
const EYE = /<ellipse [^>]*transform="matrix\([^>]*\/>/g;
function blinking(t) {
  const found = t.paint.match(EYE) || [];
  if (found.length !== 2) return t;
  const at = found.map((e) => [+e.match(/ cx="([\d.]+)"/)[1], +e.match(/ cy="([\d.]+)"/)[1]]).sort((p, q) => p[0] - q[0]);
  let n = 0;
  const paint = t.paint.replace(EYE, (e) => e.replace('<ellipse ', '<ellipse class="b0" ') + (++n === 2 ? squeeze(at, 3.9) : ''));
  return { ...t, paint };
}

// under: the token's quiet mouth line stays while it sings and the new pieces go beneath it.
function fig(id, pieces, under = false) {
  const t = id === 'frog' ? art[id] : blinking(art[id]);
  if (pieces === undefined) return { id, svg: token(id, t) };
  const m1 = pieces.startsWith('<g class="m1">') ? pieces : `<g class="m1">${pieces}</g>`;
  if (!under) return { id, svg: token(id, t, m1) };
  const i = t.paint.search(/<\w+ class="m0"/);
  const paint = t.paint.slice(0, i) + m1 + t.paint.slice(i).replaceAll(' class="m0"', '');
  return { id, svg: token(id, { ...t, paint }, '') };
}

// Bear, bunny, cat: the "w" stays and a small mouth opens under its middle, hanging from
// the line (mouthUnder: the middle, where the two curves meet, the bottom of the curves).
const hang = (cx, yc, yb) => mouthUnder(cx, yc, yb);

// Bird: the beak seen from the front, open. An orange rim, the mouth inside it.
const beak =
  shape([[39.5, 54, 1], [50, 49.8], [60.5, 54, 1], [54.5, 64], [50, 68.5], [45.5, 64]], '#f7a83a') +
  shape([[45, 62.5], [50, 65.5], [55, 62.5], [54, 64.8], [50, 68.5], [46, 64.8]], '#e88f22') +
  shape([[43.5, 55.3], [50, 53.4], [56.5, 55.3], [53.2, 61.5], [50, 64.2], [46.8, 61.5]], MOUTH) +
  dab(50, 61.6, 2.2, 1.6, 0, TONGUE);

// Elephant: a trunk has no mouth. While it sounds, the end of the trunk shows bare pale wood, like
// the token's rim, under a round "w": two soft curves that meet in a point in the middle.
const trunk = shape([[37.5, 90], [40.5, 93.4], [45, 95.4], [48.4, 94.4], [51, 92.8], [53.6, 94.4], [57, 95.4], [61.5, 93.4],
  [64.5, 90], [65, 101], [51, 106], [37, 101]], WOOD);

const FIGURES = [
  fig('bear', hang(50, 71.5, 74.6), true),
  fig('bunny', hang(50, 76.8, 80), true),
  fig('frog'),
  fig('cat', hang(50, 70.8, 74), true),
  fig('bird', beak),
  fig('elephant', trunk),
];

// ---------- mats ----------
const rays = Array.from({ length: 8 }, (_, k) => {
  const a = (k * Math.PI) / 4;
  const p = (r) => `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`;
  return `M${p(30)} L${p(41)}`;
}).join(' ');
const petals = Array.from({ length: 5 }, (_, k) => {
  const a = -Math.PI / 2 + (k * Math.PI * 2) / 5;
  return `<circle cx="${(50 + Math.cos(a) * 21).toFixed(1)}" cy="${(50 + Math.sin(a) * 21).toFixed(1)}" r="15"/>`;
}).join('');

export default {
  id: 'band',

  figures: FIGURES,

  mats: [
    { id: 'sun', color: '#ffd35a', deep: '#e0a92a',
      icon: icon(`<circle cx="50" cy="50" r="20"/><path d="${rays}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`) },
    { id: 'flower', color: '#ff9db8', deep: '#e0708f',
      icon: icon(`${petals}<circle cx="50" cy="50" r="11" fill="#ffd35a"/>`) },
    { id: 'cloud', color: '#8ecbff', deep: '#5c9fdb', echo: 0.45, rev: 0.45,
      icon: icon(`<circle cx="33" cy="57" r="16"/><circle cx="51" cy="45" r="21"/><circle cx="70" cy="57" r="15"/><rect x="33" y="52" width="37" height="21" rx="8"/>`) },
    { id: 'leaf', color: '#9ddf82', deep: '#66b453',
      icon: icon(`<path d="M50 12 C84 26 86 64 50 90 C14 64 16 26 50 12 Z"/><path d="M50 26 V78 M50 44 L36 34 M50 44 L64 34 M50 60 L36 50 M50 60 L64 50" stroke="#9ddf82" stroke-width="3.5" stroke-linecap="round" fill="none"/>`) },
  ],

  look: {}, // the wooden table is the default look in style.css

  celebrate: {
    shape: 'confetti', count: 150, fall: 0.34, hop: 0.3,
    colors: ['#ff6b6b', '#ffd35a', '#6bcb77', '#4aa9ee', '#ff9db8', '#b28dff', '#ffffff'],
  },

  song: {
    bpm: 100, stepsPerBeat: 4, beatsPerBar: 4, swing: 0.12, echoSteps: 3,
    room: { len: 1.3, level: 0.6 },
    prog: [
      { mel: 60, bass: 48, min: false }, // C
      { mel: 57, bass: 45, min: true },  // Am
      { mel: 53, bass: 41, min: false }, // F
      { mel: 55, bass: 43, min: false }, // G
      { mel: 60, bass: 48, min: false }, // C
      { mel: 57, bass: 45, min: true },  // Am
      { mel: 62, bass: 50, min: true },  // Dm
      { mel: 55, bass: 43, min: false }, // G
    ],
  },

  parts: {
    // pulse
    bear: {
      rev: 0.06,
      hits: { k: ['kick'], s: ['snare'], c: ['clap'], t: ['tom', 150], T: ['tom', 215], w: ['wood'] },
      mats: [
        [['k.......k.k.....', '....s.......s...']],
        [['k..k....k..k....', '....c.......c.c.']],
        [['t.....T...t.T...', '..w.....w.....w.']],
        [['k.k...k.k.k...k.', '....s.......s.ss', '..w...w...w...w.']],
      ],
      hello: [['T', 0], ['t', 0.13]],
    },
    // shimmer
    bunny: {
      rev: 0.1,
      hits: { X: ['shake', true], x: ['shake', false], j: ['tamb'], g: ['triangle'] },
      mats: [
        [['X.x.X.x.X.x.X.x.']],
        [['..j...j...j..jj.']],
        [['g.......g.....g.']],
        [['XxxxXxxxXxxxXxxx']],
      ],
      hello: [['X', 0], ['x', 0.1], ['X', 0.2]],
    },
    // bass
    frog: {
      rev: 0.05, root: 'bass',
      mats: [
        { voice: 'bass', bars: ['0-----..0---3---', '0-----..0---2-3-'] },
        { voice: 'bass', bars: ['0..5..0...3.5...'] },
        { voice: 'bass', oct: 1, opt: { hi: true }, bars: ['0.....3.....5...'] },
        { voice: 'bass', bars: ['0.0.3.3.5.5.3.2.', '0.0.3.3.5.3.2.1.'] },
      ],
      hello: { voice: 'bass', oct: 1, notes: [[0, 0, 0.24]] },
    },
    // pattern
    cat: {
      rev: 0.2, root: 'mel',
      mats: [
        { voice: 'marimba', bars: ['0.2.3.5.3.2.3.2.'] },
        { voice: 'marimba', bars: ['0..2..3.5..3..2.', '0..2..3.5..7..5.'] },
        { voice: 'glock', oct: 1, bars: ['5.....3...7.....', '5.....8...7.....'] },
        { voice: 'marimba', vel: 0.8, bars: ['0235323502357532', '0235323575323532'] },
      ],
      hello: { voice: 'marimba', oct: 1, notes: [[0, 0, 0.2], [2, 0.11, 0.2]] },
    },
    // melody
    bird: {
      rev: 0.24, root: 'mel',
      mats: [
        { voice: 'flute', oct: 1, gate: 0.92,
          bars: ['2---3---5-------', '4---3---2-------', '2---3---5---4---', '3-------........'] },
        { voice: 'flute', oct: 1, gate: 0.92,
          bars: ['5..3..2.5..3..2.', '3..2..0.2---....', '5..3..2.5..3..4.', '5-------........'] },
        { voice: 'flute', oct: 1, gate: 0.92, opt: { soft: true },
          bars: ['7-------5-------', '4-------5-------', '5-------7-------', '5---------------'] },
        { voice: 'flute', oct: 1, gate: 0.92, opt: { chirp: true },
          bars: ['5.5.4.3.5.5.4.3.', '2323232-3---....', '5.5.4.3.5.7.5.4.', '3454345-5---....'] },
      ],
      hello: { voice: 'flute', oct: 1, opt: { chirp: true }, notes: [[5, 0, 0.09], [7, 0.12, 0.16]] },
    },
    // harmony
    elephant: {
      rev: 0.2, root: 'mel',
      mats: [
        { voice: 'pad', chord: [0, 2, 3], gate: 0.96, bars: ['0---------------'] },
        { voice: 'pad', chord: [0, 2, 3], gate: 0.8, bars: ['..0...0...0...0.'] },
        { voice: 'pad', chord: [0, 2, 3], gate: 0.96, oct: 1, opt: { hi: true }, bars: ['0---------------'] },
        { voice: 'pad', chord: [0, 2, 3], gate: 0.8, bars: ['0..0..0.0..0..0.'] },
      ],
      hello: { voice: 'pad', chord: [0, 2, 3], vel: 1, notes: [[0, 0, 0.28]] },
    },
  },

  tok: { voice: 'marimba', vel: 0.55, notes: [60, 62, 64, 67, 69, 72, 74, 76, 79, 81] },
  chime: { voice: 'marimba', vel: 0.8, gap: 0.11, notes: [72, 76, 79] },

  // "Chim-pún!"
  ending: {
    applause: { people: 48, dur: 4.8, gain: 0.9 },
    play(V, d, t) {
      [55, 59, 62, 67].forEach((m) => V.marimba(d, t, m, 0.3, 0.6));
      V.kick(d, t, 0.7);
      const t2 = t + 0.3;
      [48, 60, 64, 67, 72].forEach((m, i) => V.marimba(d, t2 + i * 0.012, m, 0.3, 0.75));
      [84, 88, 91, 96].forEach((m, i) => V.glock(d, t2 + i * 0.03, m, 0.3, 0.9));
      V.kick(d, t2, 0.9);
      V.cymbal(d, t2, 1);
      return t2;
    },
  },
};
