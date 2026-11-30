// Theme: the kitchen band (Cacharros). Six kitchen things on a checked tablecloth bang out a
// bouncy shuffle. The wood clicks, shaker, scraper and struck glasses are recordings; the pot,
// the lids and the kettle's whistle are synthesised.
// Mats: plate (plain), fried egg (bouncy), water drop (high and slow, with echo), flame (fast).

import { INK, TONGUE, eye, cheek, line, wrap, icon } from '../art.js?v=14';

// ---------- figures ----------
const DARK = '#4b4654';
const smile = (x, y, w = 6) => line(`M${x - w} ${y} Q${x} ${y + w} ${x + w} ${y}`, 2.7, INK, 'm0');
const open = (x, y, r = 5.4) =>
  `<g class="m1"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.08}" fill="${INK}"/><ellipse cx="${x}" cy="${y + r * 0.5}" rx="${r * 0.6}" ry="${r * 0.4}" fill="${TONGUE}"/></g>`;

const spoon = wrap('spoon',
  `<ellipse cx="50" cy="35" rx="27" ry="31"/><rect x="42" y="58" width="16" height="40" rx="8"/>`,
  '#d79a5c',
  `<ellipse cx="50" cy="34" rx="20" ry="24" fill="#e6b47a"/>
${line('M46.5 72 v15', 2.2, '#b97c42')}
<circle cx="50" cy="91" r="2.8" fill="#8a5a2c"/>
${eye(41, 31)}${eye(59, 31)}${cheek(33, 41, 4.8)}${cheek(67, 41, 4.8)}
${smile(50, 42)}${open(50, 45.5)}`);

const whisk = wrap('whisk',
  `<ellipse cx="50" cy="38" rx="29" ry="34"/><rect x="41" y="64" width="18" height="34" rx="9"/>`,
  '#e6edf3',
  `${line('M50 70 C18 58 20 10 50 6 C80 10 82 58 50 70 M50 70 C35 56 37 12 50 6 C63 12 65 56 50 70', 2.6, '#9db0c2')}
<rect x="41" y="64" width="18" height="34" rx="9" fill="#e8553a"/>
<rect x="41" y="64" width="18" height="7.5" rx="3.7" fill="#b9c3cd"/>
${eye(40, 35)}${eye(60, 35)}${cheek(31, 45, 4.8)}${cheek(69, 45, 4.8)}
${smile(50, 46)}${open(50, 49.5)}`);

const pot = wrap('pot',
  `<ellipse cx="9" cy="52" rx="9" ry="7"/><ellipse cx="91" cy="52" rx="9" ry="7"/><rect x="16" y="40" width="68" height="52" rx="14"/><rect x="12" y="32" width="76" height="14" rx="7"/>`,
  '#ffb52e',
  `<ellipse cx="9" cy="52" rx="9" ry="7" fill="${DARK}"/><ellipse cx="91" cy="52" rx="9" ry="7" fill="${DARK}"/>
<rect x="16" y="40" width="68" height="52" rx="14" fill="#ffb52e"/>
<rect x="12" y="32" width="76" height="14" rx="7" fill="#e8951a"/>
<ellipse cx="50" cy="36.5" rx="31" ry="3.2" fill="#8a5210"/>
${line('M25 55 v20', 4, '#ffd98a')}
${eye(38, 62)}${eye(62, 62)}${cheek(28, 73)}${cheek(72, 73)}
${smile(50, 73, 7)}${open(50, 77, 6)}`);

const lid = wrap('lid',
  `<circle cx="50" cy="20" r="10"/><rect x="45" y="24" width="10" height="12"/><path d="M8 74 Q8 34 50 32 Q92 34 92 74 Z"/><rect x="4" y="68" width="92" height="14" rx="7"/>`,
  '#5cc4bd',
  `<circle cx="50" cy="20" r="10" fill="${DARK}"/><rect x="45" y="24" width="10" height="12" fill="${DARK}"/>
<path d="M8 74 Q8 34 50 32 Q92 34 92 74 Z" fill="#5cc4bd"/>
<rect x="4" y="68" width="92" height="14" rx="7" fill="#3a9f98"/>
${line('M19 59 Q22 45 35 40', 4, '#aee8e3')}
${eye(38, 53)}${eye(62, 53)}${cheek(27, 61, 4.8)}${cheek(73, 61, 4.8)}
${smile(50, 60, 5.5)}${open(50, 62.5, 4.6)}`);

const kettle = wrap('kettle',
  `<path d="M22 46 Q46 -4 70 46 L62 46 Q46 10 30 46 Z"/><circle cx="46" cy="34" r="7"/><path d="M72 58 L94 36 L99 45 L80 72 Z"/><ellipse cx="46" cy="64" rx="35" ry="30"/>`,
  '#e8453a',
  `<path d="M22 46 Q46 -4 70 46 L62 46 Q46 10 30 46 Z" fill="${DARK}"/><circle cx="46" cy="34" r="7" fill="${DARK}"/>
<path d="M72 58 L94 36 L99 45 L80 72 Z" fill="#c7342b"/>
<ellipse cx="46" cy="64" rx="35" ry="30" fill="#e8453a"/>
<ellipse cx="46" cy="41" rx="19" ry="4.5" fill="#c7342b"/>
${line('M18 60 Q20 50 28 45', 4, '#f58a7d')}
<g class="m1"><circle cx="99" cy="27" r="5" fill="#fff"/><circle cx="104" cy="16" r="6.5" fill="#fff"/><circle cx="96" cy="8" r="4.5" fill="#fff"/></g>
${eye(34, 62)}${eye(58, 62)}
<circle cx="23" cy="72" r="5" fill="#ffc4ba" opacity=".75"/><circle cx="68" cy="72" r="5" fill="#ffc4ba" opacity=".75"/>
${smile(46, 73)}<ellipse class="m1" cx="46" cy="76" rx="4.2" ry="4.7" fill="${INK}"/>`);

const glass = wrap('glass',
  `<rect x="60" y="-6" width="9" height="44" rx="4.5" transform="rotate(16 64 16)"/><path d="M20 16 H80 L72 92 Q50 98 28 92 Z"/>`,
  '#e4f5fc',
  `<rect x="60" y="-6" width="9" height="44" rx="4.5" transform="rotate(16 64 16)" fill="#e8453a"/>
<path d="M20 16 H80 L72 92 Q50 98 28 92 Z" fill="#e4f5fc"/>
<rect x="60" y="14" width="9" height="34" rx="4.5" transform="rotate(16 64 16)" fill="#f2a79f"/>
<path d="M23.4 48 H76.6 L72 92 Q50 98 28 92 Z" fill="#8fd3f4"/>
<ellipse cx="50" cy="48" rx="26.6" ry="3.6" fill="#bfe8fb"/>
${line('M29 25 L33 72', 3.5, '#fff')}
<g class="m1"><circle cx="38" cy="56" r="2.4" fill="#fff" opacity=".85"/><circle cx="63" cy="57.5" r="1.9" fill="#fff" opacity=".85"/><circle cx="52" cy="54.5" r="1.5" fill="#fff" opacity=".85"/></g>
${eye(40, 66)}${eye(60, 66)}${cheek(32, 76, 4.8)}${cheek(68, 76, 4.8)}
${smile(50, 76)}${open(50, 79.5)}`);

// ---------- mats ----------
const plateIcon = (c) => icon(`<circle cx="52" cy="50" r="27"/><circle cx="52" cy="50" r="17" fill="none" stroke="${c}" stroke-width="3.5"/>
<path d="M11 20 V40 M17 20 V40 M23 20 V40 M11 40 Q17 50 23 40 M17 46 V82" stroke="#fff" stroke-width="4.5" stroke-linecap="round" fill="none"/>
<path d="M90 82 V20 Q82 30 83 54 H90" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`);
const eggIcon = icon(`<path d="M30 28 C44 14 66 20 76 32 C90 40 90 62 78 72 C70 88 46 90 34 78 C16 74 10 52 20 42 C20 34 24 30 30 28 Z"/>
<circle cx="52" cy="52" r="15" fill="#ff9d3f"/><circle cx="47" cy="47" r="4" fill="#ffd9a8"/>`);
const dropIcon = icon(`<path d="M46 10 C62 34 72 48 72 60 A26 26 0 1 1 20 60 C20 48 30 34 46 10 Z"/>
<circle cx="82" cy="34" r="8"/><circle cx="86" cy="60" r="5"/>`);
const flameIcon = (c) => icon(`<path d="M50 8 C58 28 78 40 76 62 C75 80 63 92 50 92 C37 92 25 80 24 62 C23 50 30 42 37 33 C39 44 43 48 48 46 C44 34 46 20 50 8 Z"/>
<path d="M50 50 C56 60 62 64 61 74 C60 82 55 86 50 86 C45 86 40 82 39 74 C38 66 45 60 50 50 Z" fill="${c}"/>`);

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
    { id: 'plate', color: '#58c7c2', deep: '#2f9d98', icon: plateIcon('#58c7c2') },
    { id: 'egg', color: '#ffd04a', deep: '#e0a62a', icon: eggIcon },
    { id: 'drop', color: '#8ecbff', deep: '#5c9fdb', echo: 0.45, rev: 0.45, icon: dropIcon },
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
