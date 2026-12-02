// Theme: the kitchen band (Cacharros). Six kitchen things on a checked tablecloth bang out a
// bouncy shuffle. The wood clicks, shaker, scraper and struck glasses are recordings; the pot,
// the lids and the kettle's whistle are synthesised.
// Mats: fork and knife (plain, id `plate`), fried egg (bouncy), bubbles (high and slow, with
// echo, id `drop`), flame (fast).

import { INK, TONGUE, MOUTH, WOOD, cut, shape, brush, eyes, icon } from '../art.js?v=17';

// ---------- figures ----------
// Hand-cut kitchen things (see tools/art/STYLE.md). Each one is the whole object with a small
// face on it: dot eyes, a small smile while quiet, a small round "o" while it sings.
const DARK = '#5a4a50'; // handles and knobs: the same warm charcoal on every piece

// The quiet mouth: one small curved stroke. (cx, y) is the middle of the smile.
const smile = (cx, y, w = 5.4) =>
  brush([[cx - w, y - 1.5], [cx - w * 0.5, y + 1.3], [cx, y + 2.2], [cx + w * 0.5, y + 1.3], [cx + w, y - 1.5]], 2.7, INK, 'm0');
// The singing mouth: a small round "o", red inside, the tongue at the bottom.
const oh = (cx, y, r = 4.4) =>
  `<g class="m1">${shape([[cx - r * 0.96, y - r * 0.08], [cx - r * 0.64, y - r * 0.86], [cx, y - r * 1.04], [cx + r * 0.64, y - r * 0.86],
    [cx + r * 0.96, y - r * 0.08], [cx + r * 0.72, y + r * 0.82], [cx, y + r * 1.08], [cx - r * 0.72, y + r * 0.82]], MOUTH)}${
    shape([[cx - r * 0.56, y + r * 0.62], [cx, y + r * 0.36], [cx + r * 0.56, y + r * 0.62], [cx + r * 0.4, y + r * 0.92], [cx, y + r * 1.0], [cx - r * 0.4, y + r * 0.92]], TONGUE)}</g>`;
const mouth = (cx, y, r) => smile(cx, y) + oh(cx, y + 1.6, r);
// One soft dab each side, mirrored.
const cheeks = (cx, y, gap, c = '#f4a9b8') =>
  brush([[cx - gap - 3.4, y - 0.7], [cx - gap + 3.4, y + 0.5]], 4.6, c) + brush([[cx + gap + 3.4, y - 0.7], [cx + gap - 3.4, y + 0.5]], 4.6, c);

// A wooden spoon: the bowl on top, the handle down.
const spoon = cut('spoon',
  [[22, 38], [23.5, 24], [32, 12.5], [46, 6.5], [60, 8.5], [72, 17], [77.5, 30], [76.5, 44], [70, 56], [61, 64.5],
   [58.5, 73], [58, 84], [57, 91.5], [50.5, 95.5], [44, 92.5], [42.5, 84], [42, 73], [40, 64.5], [29.5, 55.5], [23, 47]],
  '#d79c62',
  // the hollow of the bowl: the bowl's own shape, set in
  shape([[29.5, 38], [30.5, 27], [37, 18], [47, 13.5], [58, 15], [66.5, 21.5], [70.5, 31], [69.5, 43], [64, 52.5], [55, 58], [45.5, 58.5], [36, 53.5], [31, 46.5]], '#e9bd89') +
  cheeks(50, 44.5, 14) + eyes(50, 37, 10.5, 3.4) + mouth(50, 45));

// A whisk: a balloon of wires, a metal collar, a red handle.
const WIRE = '#a9bac9';
const whisk = cut('whisk',
  [[23, 40], [24, 26], [31.5, 14], [43, 7], [54, 6], [66, 11], [74.5, 22], [77, 35], [74, 48], [67, 58], [59.5, 65, 1],
   [59.5, 76], [59, 87], [55.5, 93.5], [49.5, 95], [43.5, 92.5], [41, 86], [41, 76], [41, 65, 1], [33, 58], [26, 49.5]],
  '#eef2f4',
  // wires: one along each edge, and the loop in the middle
  brush([[44, 65], [33.5, 55], [27.5, 40], [29.5, 25], [38, 13.5], [49.5, 9.5]], 3, WIRE) +
  brush([[56, 65], [66.5, 55], [72.5, 39], [70, 24], [61.5, 13.5], [50.5, 9.5]], 3, WIRE) +
  brush([[48, 65], [42.5, 54], [40, 39], [42, 23], [49.6, 9.5]], 3, WIRE) +
  brush([[52, 65], [57.5, 54], [60, 39], [58, 23], [50.4, 9.5]], 3, WIRE) +
  shape([[30, 70, 1], [50, 69], [70, 70, 1], [70, 102, 1], [30, 102, 1]], '#e8604a') +
  shape([[36, 62.5, 1], [50, 63.5], [64, 62.5, 1], [64, 70.5, 1], [50, 71.8], [36, 70.5, 1]], '#b3c0cc') +
  eyes(50, 38, 16, 3.4) + mouth(50, 46.5, 4));

// A cooking pot with two handles.
const pot = cut('pot',
  [[12, 39.5], [14.5, 34.5], [32, 33], [50, 33.5], [68, 32.5], [85.5, 34], [88, 39.5], [85.5, 45], [83.5, 51, 1], [91.5, 51.5],
   [94, 57.5], [91.5, 64.5], [83.5, 66, 1], [83, 80], [80, 89.5], [70, 93.5], [50, 94.5], [30, 94], [20, 89.5], [17, 80],
   [16.5, 67.5, 1], [8.5, 67], [6, 60], [8.5, 53], [16.5, 52, 1], [14.5, 45.5]],
  '#f9b53c',
  shape([[-5, 48, 1], [16.5, 52, 1], [16.5, 67.5, 1], [-5, 72, 1]], DARK) +
  shape([[105, 47, 1], [83.5, 51, 1], [83.5, 66, 1], [105, 70, 1]], DARK) +
  // the rim
  shape([[5, 25, 1], [95, 25, 1], [95, 46.2, 1], [50, 46.8], [5, 46.4, 1]], '#e3911f') +
  cheeks(50, 76, 21.5, '#f6a07c') + eyes(50, 66, 13) + mouth(50, 75, 4.8));

// A pan lid: a shallow dome, a thin rim, a knob on top.
const lid = cut('lid',
  [[6, 84.5], [7.5, 79], [11, 77, 1], [12.5, 65], [19.5, 54.5], [31, 47.5], [43.5, 44.5, 1], [44.5, 39], [41.5, 33.5], [41, 26.5],
   [45.5, 21], [52, 19.5], [57.5, 23], [59.5, 29.5], [56.5, 36], [56.5, 44, 1], [69.5, 47], [81, 54], [88, 64.5], [89.5, 76.5, 1],
   [93, 78.5], [94, 84], [91.5, 89], [70, 90.5], [50, 90], [30, 91], [8.5, 89.5]],
  '#63c4ba',
  shape([[35, 0, 1], [65, 0, 1], [65, 44.2, 1], [35, 44.7, 1]], DARK) +
  shape([[0, 78.3, 1], [25, 79], [50, 78.2], [75, 79.2], [100, 78.3, 1], [100, 100, 1], [0, 100, 1]], '#3f9f97') +
  cheeks(50, 69.5, 22, '#f6b3c0') + eyes(50, 62, 13) + mouth(50, 69, 4));

// A kettle: the handle arches over the lid, the spout points up to the right.
const kettle = cut('kettle',
  [[8, 68], [9.5, 56], [14, 47.5, 1], [16.5, 32], [26, 18], [41, 11.5], [56, 17], [65.5, 31], [67.5, 46.5, 1], [72.5, 52, 1],
   [85.5, 34.5, 1], [94, 43, 1], [88.5, 56.5], [79, 69, 1], [76.5, 79], [71, 88.5], [60, 93.5], [41, 95], [22, 93.5], [12, 87], [8.5, 78]],
  '#ea5b4c',
  // the handle, the gap under it, the knob of the lid, then the body over them
  shape([[0, -5, 1], [69.5, -5, 1], [69.5, 50, 1], [0, 50, 1]], DARK) +
  shape([[24.5, 52], [26.5, 34.5], [32.5, 25.5], [41, 22], [49.5, 25], [55.5, 33.5], [57.5, 52]], WOOD) +
  shape([[36, 42], [36.8, 37.2], [41, 34.8], [45.2, 37.2], [46, 42], [41, 46]], DARK) +
  shape([[0, 56, 1], [8, 54], [14, 47.5], [27, 43.3], [41, 42], [55, 43.2], [67.5, 46.5], [73, 52], [78, 56, 1], [78, 75, 1], [0, 75, 1]], '#ea5b4c') +
  // the spout, a shade darker
  shape([[70, 47, 1], [75.5, 58], [77.5, 68], [76, 80, 1], [100, 84, 1], [100, 20, 1]], '#cf4539') +
  cheeks(41, 75.5, 21, '#f8a79b') + eyes(41, 66.5, 12.5) + mouth(41, 75, 4.6),
  // steam from the spout while it whistles
  `<g class="m1">${shape([[89, 26], [91.5, 22], [96, 22.5], [98, 26.5], [95.5, 30.5], [90.5, 30]], '#fff')}${
    shape([[92.5, 13], [96.5, 8], [103, 8.5], [106, 14], [103, 19.5], [96.5, 19.5]], '#fff')}${
    shape([[87, 2.5], [90, -1], [94.5, 0], [96, 4], [93, 7.5], [88.5, 6.5]], '#fff')}</g>`);

// A glass of water with a straw.
const glass = cut('glass',
  [[19.5, 23.5, 1], [34, 22], [48, 23], [57, 22, 1], [60.5, 6.5, 1], [67.5, 5], [74, 8, 1], [71.5, 22.5, 1], [80.5, 22, 1], [79, 46],
   [76, 71], [73, 89], [68, 94], [50, 95.5], [32, 94.5], [27, 89.5], [24.5, 71], [21.5, 46]],
  '#e4f3f8',
  shape([[50, -5, 1], [80, -5, 1], [71.5, 22.6, 1], [57, 22.1, 1]], '#ec5d50') +
  // the straw seen through the glass, down to the water
  shape([[57, 22, 1], [71.5, 22.5, 1], [65, 52, 1], [50.5, 52, 1]], '#f4aaa1') +
  shape([[10, 48.5, 1], [30, 49.5], [50, 48.5], [70, 49.8], [90, 48.5, 1], [90, 105, 1], [10, 105, 1]], '#93d2ef') +
  cheeks(50, 76, 19.5, '#f4b9cd') + eyes(50, 67, 12.5) + mouth(50, 75.5, 4.6));

// ---------- mats ----------
// A fork and a knife, the same height.
const plateIcon = icon(`<path d="M21 17.5 Q21 14 24.5 14 Q28 14 28 17.5 V34 Q28 37 30.25 37 Q32.5 37 32.5 34 V17.5 Q32.5 14 36 14 Q39.5 14 39.5 17.5 V34 Q39.5 37 41.75 37 Q44 37 44 34 V17.5 Q44 14 47.5 14 Q51 14 51 17.5 V40 Q51 51 42 54 V82 Q42 87 36 87 Q30 87 30 82 V54 Q21 51 21 40 Z"/>
<path d="M80 20 Q80 14 75 14 Q60.5 21 60.5 44 Q60.5 52 68 55 V82 Q68 87 74 87 Q80 87 80 82 Z"/>`);
// A fried egg.
const eggIcon = icon(`${shape([[13, 52], [17, 37], [28, 25], [42, 22], [54, 17], [68, 20], [80, 30], [87, 45], [84, 60], [74, 72], [60, 84], [44, 81], [29, 84], [17, 70]], '#fff')}
<circle cx="52" cy="50" r="15" fill="#ff9d3f"/>`);
// Three soap bubbles.
const dropIcon = (c) => icon(`<circle cx="41" cy="61" r="25"/><circle cx="71" cy="32" r="14"/><circle cx="26" cy="21" r="8.5"/>
<path d="M26.5 57 Q28 46 38 42.5" stroke="${c}" stroke-width="5.5" stroke-linecap="round" fill="none"/>`);
const flameIcon = (c) => icon(`<path d="M50 12.2 C58 30.2 78 41 76 60.8 C75 77 63 87.8 50 87.8 C37 87.8 25 77 24 60.8 C23 50 30 42.8 37 34.7 C39 44.6 43 48.2 48 46.4 C44 35.6 46 23 50 12.2 Z"/>
<path d="M50 50 C56 59 62 62.6 61 71.6 C60 77.5 55 80.5 50 80.5 C45 80.5 40 77.5 39 71.6 C38 64.4 45 59 50 50 Z" fill="${c}"/>`);

export default {
  id: 'cacharros',

  figures: [
    { id: 'spoon', svg: spoon },
    { id: 'whisk', svg: whisk },
    { id: 'pot', svg: pot },
    { id: 'lid', svg: lid },
    { id: 'kettle', svg: kettle },
    { id: 'glass', svg: glass },
  ],

  mats: [
    { id: 'plate', color: '#58c7c2', deep: '#2f9d98', icon: plateIcon },
    { id: 'egg', color: '#ffd04a', deep: '#e0a62a', icon: eggIcon },
    { id: 'drop', color: '#8ecbff', deep: '#5c9fdb', echo: 0.45, rev: 0.45, icon: dropIcon('#8ecbff') },
    { id: 'flame', color: '#ff8a4c', deep: '#d9602a', icon: flameIcon('#ff8a4c') },
  ],

  look: {
    page: '#f3cdbd',
    // a red and white checked tablecloth
    table: 'repeating-linear-gradient(0deg, rgba(226, 74, 60, .3) 0 16px, transparent 16px 32px), repeating-linear-gradient(90deg, rgba(226, 74, 60, .3) 0 16px, transparent 16px 32px), #fff4e4',
    veil: 'rgba(90, 30, 20, .42)',
    play: '#e8453a', playDeep: '#b5352a',
    glow: 0.28,
  },

  celebrate: {
    shape: 'confetti', count: 160, fall: 0.35, hop: 0.32,
    colors: ['#e8453a', '#ffd04a', '#58c7c2', '#8ecbff', '#ff8a4c', '#ffffff'],
  },

  // Recordings this theme plays (sets in samples/index.js).
  samples: ['claves', 'claves_hi', 'tumba_mute', 'bell_lo_mute', 'bell_hi_mute', 'shake_hi_down', 'shake_hi_up',
    'guiro_long', 'guiro_short', 'glock'],

  song: {
    bpm: 116, stepsPerBeat: 4, beatsPerBar: 4, swing: 0.18, echoSteps: 3,
    room: { len: 0.9, level: 0.5 }, // a small tiled room
    prog: [
      { mel: 60, bass: 48, min: false }, // C
      { mel: 65, bass: 53, min: false }, // F
      { mel: 60, bass: 48, min: false }, // C
      { mel: 67, bass: 55, min: false }, // G
      { mel: 60, bass: 48, min: false }, // C
      { mel: 65, bass: 53, min: false }, // F
      { mel: 67, bass: 55, min: false }, // G
      { mel: 60, bass: 48, min: false }, // C
    ],
  },

  voices: (k) => {
    const v = {
      // wooden spoons knocked together. hi: the smaller pair
      spoon(d, t, vol, hi) {
        k.sample(d, t, hi ? 'claves_hi' : 'claves', 0, 0.7 * vol);
      },
      // a thump on the table
      knock(d, t, vol) {
        k.sample(d, t, 'tumba_mute', 0, 0.85 * vol);
      },
      // a frying pan hit with the spoon. hi: the small pan
      pan(d, t, vol, hi) {
        k.sample(d, t, hi ? 'bell_hi_mute' : 'bell_lo_mute', 0, 0.5 * vol);
      },
      // the whisk shaken in a bowl
      whisk(d, t, vol, down) {
        k.sample(d, t, down ? 'shake_hi_down' : 'shake_hi_up', 0, (down ? 0.56 : 0.42) * vol);
      },
      // the whisk dragged over a grater: a long scrape or a short one
      scrape(d, t, vol, long) {
        k.sample(d, t, long ? 'guiro_long' : 'guiro_short', 0, 0.5 * vol);
      },
      // the whisk tapping the rim of a bowl
      ting(d, t, vol) {
        k.sample(d, t, 'glock', 100, 0.25 * vol);
      },
      // A pot hit with a spoon: the click of the wood, the pot's note sagging a little, and
      // the out-of-tune ring of sheet metal on top.
      pot(d, t, midi, dur, vol) {
        const f = k.mtof(midi);
        k.sample(d, t, 'claves', 0, 0.24 * vol);
        k.tone(d, 'triangle', f * 1.07, t, 0.62 * vol, 0.42, 0.002, f, 0.09);
        k.tone(d, 'sine', f * 2.32, t, 0.21 * vol, 0.24, 0.002);
        k.tone(d, 'sine', f * 3.63, t, 0.12 * vol, 0.13, 0.002);
        k.tone(d, 'sine', f * 5.15, t, 0.065 * vol, 0.07, 0.001);
      },
      // A pan lid struck on its dome: it rings on its note, with a clank at the start. soft: rings longer.
      lid(d, t, midi, dur, vol, o = {}) {
        const f = k.mtof(midi);
        k.tone(d, 'triangle', f, t, 0.3 * vol, o.soft ? 0.95 : 0.5, 0.002);
        k.tone(d, 'sine', f * 2, t, 0.13 * vol, o.soft ? 0.6 : 0.34, 0.002);
        k.tone(d, 'sine', f * 3.01, t, 0.07 * vol, 0.22, 0.002);
        k.tone(d, 'sine', f * 5.43, t, 0.045 * vol, 0.11, 0.001);
        k.noise(d, t, 0.05 * vol, 0.03, 'bandpass', Math.min(9000, f * 6), 2, 0.001);
      },
      // The kettle whistles: steam pushes each note up from below. soft: slower and gentler.
      whistle(d, t, midi, dur, vol, o = {}) {
        const f = k.mtof(midi);
        const a = o.soft ? 0.09 : 0.03, rel = o.soft ? 0.25 : 0.07;
        const end = k.heldEnd(t, a, dur, rel);
        const g = k.held(d, t, a, (o.soft ? 0.125 : 0.165) * vol, dur, rel, 0.9);
        const main = k.osc('sine', f * 0.8, t, end, g, f, o.soft ? 0.13 : 0.05);
        const h = k.gainNode(0.07);
        h.connect(g);
        k.osc('sine', f * 1.6, t, end, h, f * 2, o.soft ? 0.13 : 0.05);
        if (dur > 0.3) k.vibrato(main, f, t, end, 6.5, 0.007, 0.25);
        k.noise(d, t, 0.035 * vol, Math.max(0.1, dur), 'bandpass', f * 2, 1.4, 0.02);
      },
      // Wet fingers round the rims of glasses: slow, pure, singing chords. soft: slower still.
      rim(d, t, midis, dur, vol, o = {}) {
        const a = o.soft ? 0.5 : 0.22, rel = 0.5;
        const end = k.heldEnd(t, a, dur, rel);
        const g = k.held(d, t, a, 0.06 * vol, dur, rel, 0.95);
        const h = k.gainNode(0.1);
        h.connect(g);
        for (const m of midis) {
          const f = k.mtof(m);
          for (const det of [-4, 4]) k.osc('sine', f, t, end, g).detune.value = det;
          k.osc('sine', f * 2, t, end, h);
        }
      },
      // glasses tapped with a spoon
      clink(d, t, midi, dur, vol) {
        k.sample(d, t, 'glock', midi, 0.33 * vol);
      },
    };
    v.rim.poly = true;
    return v;
  },

  parts: {
    // pulse: the wooden spoon on the table, on its twin and on the pans
    spoon: {
      rev: 0.08,
      hits: { k: ['knock'], c: ['spoon', false], C: ['spoon', true], p: ['pan', false], P: ['pan', true, 0.8] },
      mats: [
        [['k.......k.k.....', '....c.......c...']],
        [['k..k....k..k....', '....p.......p.P.']],
        [['k.........k.....', '......C.......c.']],
        [['k.k...k.k.k...k.', '....p.......p.pP', '..c.C.c...c.C.c.']],
      ],
      hello: [['c', 0], ['C', 0.12], ['c', 0.24]],
    },
    // shimmer: the whisk
    whisk: {
      rev: 0.1,
      hits: { X: ['whisk', true], x: ['whisk', false], G: ['scrape', true], g: ['scrape', false], t: ['ting'] },
      mats: [
        [['X.x.X.x.X.x.X.x.']],
        [['G...g.g.G...g.g.']],
        [['t.......x.....t.']],
        [['XxxxXxxxXxxxXxxx']],
      ],
      hello: [['X', 0], ['x', 0.1], ['X', 0.2]],
    },
    // bass: the big pot
    pot: {
      rev: 0.08, root: 'bass',
      mats: [
        { voice: 'pot', bars: ['0.....0.3.....3.', '0.....0.3...2.3.'] },
        { voice: 'pot', bars: ['0..5..0...3.5...'] },
        { voice: 'pot', oct: 1, bars: ['0.........3.....'] },
        { voice: 'pot', bars: ['0.0.3.3.5.5.3.2.', '0.0.3.3.5.3.2.1.'] },
      ],
      hello: { voice: 'pot', notes: [[0, 0, 0.3], [3, 0.16, 0.3]] },
    },
    // pattern: pan lids, each with its own note
    lid: {
      rev: 0.16, root: 'mel',
      mats: [
        { voice: 'lid', bars: ['0.3.2.3.0.3.2.3.', '0.3.2.3.5.3.2.3.'] },
        { voice: 'lid', bars: ['0..3..5.3..2..0.', '0..3..5.7..5..3.'] },
        { voice: 'lid', oct: 1, opt: { soft: true }, bars: ['5.....3...2.....', '5.....7...3.....'] },
        { voice: 'lid', vel: 0.8, bars: ['0325032503257523', '0325032575235320'] },
      ],
      hello: { voice: 'lid', oct: 1, notes: [[0, 0, 0.2], [3, 0.11, 0.2]] },
    },
    // melody: the kettle whistles the tune
    kettle: {
      rev: 0.2, root: 'mel',
      mats: [
        { voice: 'whistle', oct: 1, gate: 0.92,
          bars: ['3.3.5---4---3---', '2.2.3---5-------', '3.3.5---4---3---', '2---0-------....'] },
        { voice: 'whistle', oct: 1, gate: 0.8,
          bars: ['3..5..3.2..3..5.', '4..3..2.3---....', '3..5..3.2..3..5.', '5---5---5---....'] },
        { voice: 'whistle', oct: 1, gate: 0.95, opt: { soft: true },
          bars: ['5-------3-------', '4-------5-------', '3-------5-------', '5---------------'] },
        { voice: 'whistle', oct: 1, gate: 0.85,
          bars: ['5.5.4.3.5.5.4.3.', '2323232-3---....', '5.5.4.3.5.7.5.4.', '3454345-5---....'] },
      ],
      hello: { voice: 'whistle', oct: 1, notes: [[3, 0, 0.1], [5, 0.13, 0.22]] },
    },
    // harmony: glasses, sung round the rim or clinked
    glass: {
      rev: 0.25, root: 'mel',
      mats: [
        { voice: 'rim', oct: 1, chord: [0, 2, 3], gate: 0.96, bars: ['0---------------'] },
        { voice: 'clink', oct: 1, chord: [0, 2, 3], bars: ['..0...0...0...0.'] },
        { voice: 'rim', oct: 1, chord: [0, 2, 3], gate: 0.96, opt: { soft: true }, bars: ['0---------------'] },
        { voice: 'clink', oct: 1, chord: [0, 2, 3], vel: 0.85, bars: ['0..0..0.0..0..0.'] },
      ],
      hello: { voice: 'clink', oct: 1, chord: [0, 2, 3], vel: 1, notes: [[0, 0, 0.3]] },
    },
  },

  tok: { voice: 'clink', vel: 0.7, notes: [72, 74, 76, 79, 81, 84, 86, 88, 91, 93] },
  chime: { voice: 'clink', vel: 0.9, gap: 0.11, notes: [84, 88, 91] },

  // Three knocks of the spoons, then everything in the kitchen at once.
  ending: {
    applause: { people: 48, dur: 4.8, gain: 0.9 },
    play(V, d, t) {
      [0, 0.1, 0.2].forEach((at, i) => V.spoon(d, t + at, 0.9, i % 2 === 1));
      const t2 = t + 0.32;
      V.knock(d, t2, 1);
      V.pot(d, t2, 48, 0.4, 1);
      V.pan(d, t2, 1, false);
      [72, 76, 79, 84].forEach((m, i) => V.lid(d, t2 + i * 0.02, m, 0.5, 0.8, { soft: true }));
      [84, 88, 91].forEach((m, i) => V.clink(d, t2 + 0.03 * i, m, 0.5, 0.9));
      V.cymbal(d, t2, 0.9);
      return t2;
    },
  },
};
