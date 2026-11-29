// Theme: the sea (Chapuzón). Six sea animals on blue water play a made-up calypso. The tune is
// invented, but the steel drum, marimba, hand drums, shakers and the wave are recordings; the
// whale and the bubbles are synthesised.
// Mats: starfish (plain), boat (bouncy, the tune in thirds), anchor (deep, slow, rolled, with
// echo), coral (fast).

import { INK, TONGUE, eye, cheek, line, wrap, icon } from '../art.js?v=12';

// ---------- figures ----------
const dots = (pts, r, c) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const tri = (d, c, cls = '') => `<path ${cls ? `class="${cls}" ` : ''}d="${d}" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
const smile = (x, y, w = 6) => line(`M${x - w} ${y} Q${x} ${y + w * 0.9} ${x + w} ${y}`, 2.6, INK, 'm0');
const open = (x, y, rx = 4.8, ry = 5.4) =>
  `<g class="m1"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${INK}"/><ellipse cx="${x}" cy="${y + ry * 0.45}" rx="${rx * 0.6}" ry="${ry * 0.4}" fill="${TONGUE}"/></g>`;

const whale = wrap('whale',
  `<rect x="46" y="15" width="8" height="18" rx="4"/><circle cx="39" cy="14" r="8.5"/><circle cx="61" cy="14" r="8.5"/>
<ellipse cx="10" cy="67" rx="9" ry="15" transform="rotate(22 10 67)"/><ellipse cx="90" cy="67" rx="9" ry="15" transform="rotate(-22 90 67)"/>
<ellipse cx="50" cy="60" rx="40" ry="33"/>`,
  '#4f9fe0',
  `<rect x="46" y="15" width="8" height="18" rx="4" fill="#dff1ff"/>${dots([[39, 14], [61, 14]], 8.5, '#dff1ff')}
<ellipse cx="10" cy="67" rx="9" ry="15" transform="rotate(22 10 67)" fill="#3a84c6"/><ellipse cx="90" cy="67" rx="9" ry="15" transform="rotate(-22 90 67)" fill="#3a84c6"/>
<ellipse cx="50" cy="60" rx="40" ry="33" fill="#4f9fe0"/>
<ellipse cx="50" cy="78" rx="29" ry="15" fill="#d3ebff"/>
${line('M38 76 v9 M46 77 v10 M54 77 v10 M62 76 v9', 2, '#a3cdf0')}
${line('M33 64 Q50 77 67 64', 2.8, INK, 'm0')}
<g class="m1"><path d="M33 63 Q50 86 67 63 Z" fill="${INK}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="50" cy="72" rx="8" ry="3.4" fill="${TONGUE}"/></g>
${eye(27, 53)}${eye(73, 53)}${cheek(20, 64, 4.8)}${cheek(80, 64, 4.8)}`);

const ARMS = [[19, 72, 28], [37, 84, 9], [63, 84, -9], [81, 72, -28]];
const arm = ([x, y, r], c) => `<ellipse cx="${x}" cy="${y}" rx="9.5" ry="17" transform="rotate(${r} ${x} ${y})"${c ? ` fill="${c}"` : ''}/>`;
const octopus = wrap('octopus',
  `${ARMS.map((a) => arm(a)).join('')}<ellipse cx="50" cy="42" rx="33" ry="32"/><ellipse cx="50" cy="64" rx="33" ry="15"/>`,
  '#b07be0',
  `${ARMS.map((a) => arm(a, '#9a62cf')).join('')}
${dots([[17, 78], [21, 68], [36, 90], [38, 81], [64, 90], [62, 81], [83, 78], [79, 68]], 2.6, '#e3ccf7')}
<ellipse cx="50" cy="42" rx="33" ry="32" fill="#b07be0"/><ellipse cx="50" cy="64" rx="33" ry="15" fill="#b07be0"/>
${dots([[30, 22], [39, 15], [26, 32]], 3, '#c79bee')}
${smile(50, 56, 6)}${open(50, 59)}
${eye(37, 43, 5)}${eye(63, 43, 5)}${cheek(26, 54)}${cheek(74, 54)}`);

const fish = wrap('fish',
  `<path d="M70 55 L97 31 L97 79 Z"/><path d="M28 34 Q46 8 66 34 Z"/><path d="M38 78 Q50 96 60 78 Z"/><ellipse cx="44" cy="55" rx="36" ry="27"/>`,
  '#ffcf3f',
  `${tri('M70 55 L97 31 L97 79 Z', '#ff9a3c')}${tri('M28 34 Q46 8 66 34 Z', '#ff9a3c')}${tri('M38 78 Q50 96 60 78 Z', '#ff9a3c')}
${line('M80 47 L93 39 M82 55 H94 M80 63 L93 71', 2, '#e87a1c')}
<ellipse cx="44" cy="55" rx="36" ry="27" fill="#ffcf3f"/>
${line('M56 42 q6 6 0 12 M65 49 q6 6 0 12 M56 56 q6 6 0 12 M47 49 q6 6 0 12', 2.2, '#f0ac1c')}
<ellipse cx="50" cy="66" rx="9" ry="5.5" transform="rotate(24 50 66)" fill="#ff9a3c"/>
<circle cx="27" cy="47" r="9.5" fill="#fff"/>${eye(26, 48, 5.2)}
${line('M12 61 Q17 66 23 61', 2.6, INK, 'm0')}${open(16, 62, 4.6, 5.2)}
${cheek(33, 63, 4.8)}`);

const turtle = wrap('turtle',
  `<ellipse cx="12" cy="71" rx="12" ry="8" transform="rotate(-26 12 71)"/><ellipse cx="88" cy="71" rx="12" ry="8" transform="rotate(26 88 71)"/>
<ellipse cx="50" cy="40" rx="40" ry="30"/><ellipse cx="50" cy="65" rx="30" ry="28"/>`,
  '#3f9e5a',
  `<ellipse cx="12" cy="71" rx="12" ry="8" transform="rotate(-26 12 71)" fill="#8fd67a"/><ellipse cx="88" cy="71" rx="12" ry="8" transform="rotate(26 88 71)" fill="#8fd67a"/>
<ellipse cx="50" cy="40" rx="40" ry="30" fill="#3f9e5a"/>
<path d="M50 14 L63 21 L63 34 L50 40 L37 34 L37 21 Z" fill="#62bd72"/>
<path d="M22 24 L34 20 L34 35 L20 40 Z M78 24 L66 20 L66 35 L80 40 Z" fill="#62bd72"/>
<ellipse cx="50" cy="65" rx="30" ry="28" fill="#a6e08a"/>
${dots([[46.5, 69], [53.5, 69]], 1.2, '#5fa84a')}
${smile(50, 75, 7)}${open(50, 78)}
${eye(38, 61)}${eye(62, 61)}${cheek(28, 72)}${cheek(72, 72)}`);

const BUMPS = [[17, 40], [31, 25], [50, 19], [69, 25], [83, 40]];
const shell = wrap('shell',
  `${BUMPS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13"/>`).join('')}<path d="M6 44 H94 L60 92 H40 Z"/><rect x="38" y="84" width="24" height="11" rx="5.5"/>`,
  '#ff9ec0',
  `<rect x="38" y="84" width="24" height="11" rx="5.5" fill="#f27aa6"/>
${line('M50 90 L17 36 M50 90 L31 22 M50 90 L50 15 M50 90 L69 22 M50 90 L83 36', 2.4, '#f27aa6')}
<ellipse cx="50" cy="56" rx="27" ry="19" fill="#ffb4cf"/>
${smile(50, 62, 6)}${open(50, 65)}
${eye(39, 52)}${eye(61, 52)}${cheek(29, 62, 4.8)}${cheek(71, 62, 4.8)}`);

const seagull = wrap('seagull',
  `<ellipse cx="15" cy="68" rx="10" ry="21" transform="rotate(14 15 68)"/><ellipse cx="85" cy="68" rx="10" ry="21" transform="rotate(-14 85 68)"/>
<ellipse cx="50" cy="70" rx="31" ry="25"/><circle cx="50" cy="35" r="26"/>`,
  '#fbf7ee',
  `<ellipse cx="15" cy="68" rx="10" ry="21" transform="rotate(14 15 68)" fill="#a9b6c6"/><ellipse cx="85" cy="68" rx="10" ry="21" transform="rotate(-14 85 68)" fill="#a9b6c6"/>
<ellipse cx="14" cy="80" rx="5.5" ry="9" transform="rotate(18 14 80)" fill="#56606e"/><ellipse cx="86" cy="80" rx="5.5" ry="9" transform="rotate(-18 86 80)" fill="#56606e"/>
<ellipse cx="50" cy="70" rx="31" ry="25" fill="#fbf7ee"/><circle cx="50" cy="35" r="26" fill="#fbf7ee"/>
${line('M42 76 q4 4 8 0 M50 76 q4 4 8 0 M46 84 q4 4 8 0', 2, '#d9d2c2')}
<ellipse cx="42" cy="95" rx="7" ry="3.4" fill="#ff9a2e"/><ellipse cx="58" cy="95" rx="7" ry="3.4" fill="#ff9a2e"/>
<g class="m0">${tri('M41 43 H59 L50 57 Z', '#ffb52e')}<circle cx="50" cy="51" r="2" fill="#e8553a"/></g>
<g class="m1"><ellipse cx="50" cy="50" rx="6.5" ry="5.5" fill="#7a2d1a"/>${tri('M40 41 H60 L50 47.5 Z', '#ffb52e')}${tri('M43 55 H57 L50 63 Z', '#f08a1c')}</g>
${eye(38, 31)}${eye(62, 31)}${cheek(29, 42, 4.8)}${cheek(71, 42, 4.8)}`);

// ---------- mats ----------
const starIcon = icon(`<path d="${Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 19 : 40;
  return `${i ? 'L' : 'M'}${(50 + Math.cos(a) * r).toFixed(1)} ${(53 + Math.sin(a) * r).toFixed(1)}`;
}).join(' ')} Z" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>`);
const boatIcon = icon(`<path d="M12 66 H88 L75 86 H25 Z" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
<rect x="47" y="12" width="5" height="52" rx="2.5"/><path d="M56 16 L84 58 H56 Z M43 26 L20 58 H43 Z" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`);
const strokeIcon = (inner, w) => `<svg class="icon" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
const anchorIcon = strokeIcon(`<circle cx="50" cy="20" r="8"/><path d="M50 28 V86 M34 44 H66 M20 60 Q24 86 50 86 Q76 86 80 60 M12 66 L20 58 L28 67 M72 67 L80 58 L88 66"/>`, 7);
const coralIcon = strokeIcon(`<path d="M50 90 V50 M50 72 Q32 68 30 48 M50 62 Q68 58 70 40 M50 50 Q45 32 54 18 M30 48 Q21 44 21 32 M70 40 Q79 35 77 23 M30 56 Q38 50 37 40"/>`, 9);

// ---------- the song ----------
// A made-up calypso in C: eight bars over C F G C, F C G C. A step is a sixteenth note; most
// bars fall 3 + 3 + 2, the lilt calypso shares with half the Caribbean.
const TUNE = [
  'E5:3 G5:3 E5:2 C5:3 E5:3 G5:2',
  'A5:3 A5:3 G5:2 F5:6 r:2',
  'D5:3 G5:3 D5:2 B4:3 D5:3 G5:2',
  'E5:3 D5:3 C5:6 r:4',
  'A5:3 F5:3 A5:2 C6:3 A5:3 F5:2',
  'G5:3 E5:3 G5:2 E5:4 C5:4',
  'D5:3 E5:3 F5:2 D5:3 B4:3 D5:2',
  'G5:3 E5:3 D5:2 C5:6 r:2',
];
// The note a third below, staying in C major: steel bands play tunes in pairs like this.
const C_MAJOR = [0, 2, 4, 5, 7, 9, 11];
const thirdBelow = (m) => {
  let n = m;
  for (let steps = 0; steps < 2;) { n--; if (C_MAJOR.includes(n % 12)) steps++; }
  return n;
};

export default {
  id: 'chapuzon',

  figures: [
    { id: 'whale', svg: whale },
    { id: 'octopus', svg: octopus },
    { id: 'fish', svg: fish },
    { id: 'turtle', svg: turtle },
    { id: 'shell', svg: shell },
    { id: 'seagull', svg: seagull },
  ],

  mats: [
    { id: 'starfish', color: '#ffd66b', deep: '#dba632', icon: starIcon },
    { id: 'boat', color: '#ff8a6b', deep: '#d45f42', icon: boatIcon },
    { id: 'anchor', color: '#5257c4', deep: '#383c99', echo: 0.42, rev: 0.5, icon: anchorIcon },
    { id: 'coral', color: '#57cba9', deep: '#2f9c7c', icon: coralIcon },
  ],

  look: {
    page: '#1f6fc0',
    table: 'repeating-linear-gradient(96deg, rgba(255,255,255,.07) 0 3px, transparent 3px 17px, rgba(255,255,255,.04) 17px 19px, transparent 19px 39px), linear-gradient(180deg, #3d9de8, #1f6fc0)',
    trayA: '#f3dba4', trayB: '#e6c784', trayEdge: '#cfa962',
    slot: 'rgba(120, 80, 20, .17)',
    veil: 'rgba(8, 40, 90, .45)',
    play: '#ff8a6b', playDeep: '#d45f42',
    glow: 0.26,
  },

  // Bubbles float up instead of confetti falling.
  celebrate: {
    shape: 'bubble', count: 80, fall: 0.2, hop: 0.32,
    colors: ['#ffffff', '#d8f1ff', '#bfe6ff'],
  },

  // Recordings this theme plays (sets in samples/index.js).
  samples: ['steel', 'marimba', 'ocean', 'conga_open', 'tumba_open', 'quinto_open', 'conga_mute', 'bongo_hi', 'shake_down', 'shake_up'],

  song: {
    bpm: 104, stepsPerBeat: 4, beatsPerBar: 4, swing: 0, echoSteps: 3,
    room: { len: 1.4, level: 0.55 },
    key: { tonic: 0, minor: false }, // C major: digits count the key's seven notes from the chord's root
    prog: [
      { mel: 60, bass: 48 }, // C
      { mel: 53, bass: 53 }, // F
      { mel: 55, bass: 55 }, // G
      { mel: 60, bass: 48 }, // C
      { mel: 53, bass: 53 }, // F
      { mel: 60, bass: 48 }, // C
      { mel: 55, bass: 55 }, // G
      { mel: 60, bass: 48 }, // C
    ],
  },

  voices: (k) => {
    const DRUM = { open: ['conga_open', 0.8], low: ['tumba_open', 0.85], hi: ['quinto_open', 0.8], slap: ['bongo_hi', 0.6], heel: ['conga_mute', 0.4] };
    const v = {
      // kind: 'open' the middle drum ringing, 'low' the big drum, 'hi' the small one, 'slap' a sharp
      // crack, 'heel' a soft thud
      conga(d, t, vol, kind = 'open') {
        const [name, gain] = DRUM[kind];
        k.sample(d, t, name, 0, gain * vol);
      },
      shaker(d, t, vol, down) {
        k.sample(d, t, down ? 'shake_down' : 'shake_up', 0, (down ? 0.55 : 0.42) * vol);
      },
      // a wave rolling in and out (an ocean drum)
      wave(d, t, vol) {
        k.sample(d, t, 'ocean', 0, 0.42 * vol);
      },
      // steel drum. third: with the note a third below. roll: a long note is kept ringing with
      // quick soft strokes, the way pan players hold a note.
      pan(d, t, midi, dur, vol, o = {}) {
        const strike = (at, m, g, ring = 1.3) => k.sample(d, at, 'steel', m, g, { dur: ring, release: 0.3 });
        const g = 0.68 * vol;
        if (o.roll && dur > 0.35) {
          for (let x = 0, i = 0; x < dur - 0.04; x += 0.085, i++) strike(t + x, midi, g * (i ? 0.4 : 0.8), 0.5);
        } else strike(t, midi, g);
        if (o.third) strike(t, thirdBelow(midi), g * 0.7);
      },
      // marimba chord, the notes a hair apart like a strum. roll: kept ringing with quick strokes.
      mallets(d, t, midis, dur, vol, o = {}) {
        const gap = o.strum ?? 0.014;
        const chord = (at, g) => midis.forEach((m, i) => k.sample(d, at + i * gap, 'marimba', m, g, { dur: 0.9, release: 0.3 }));
        const g = 0.14 * vol;
        if (o.roll && dur > 0.35) for (let x = 0, i = 0; x < dur - 0.04; x += 0.1, i++) chord(t + x, g * (i ? 0.5 : 0.8));
        else chord(t, g);
      },
      // a bubble: a quick "bloop" that rises into its note
      bubble(d, t, midi, dur, vol) {
        const f = k.mtof(midi);
        k.tone(d, 'sine', f * 0.55, t, 0.62 * vol, 0.17, 0.004, f, 0.05);
        k.tone(d, 'sine', f * 1.1, t + 0.004, 0.12 * vol, 0.05, 0.002, f * 2, 0.04);
      },
      // a whale's voice: swims up into each note. song: a long call that rises a fifth and sinks back.
      whale(d, t, midi, dur, vol, o = {}) {
        const f = k.mtof(midi);
        const a = o.song ? 0.25 : 0.04, rel = o.song ? 0.5 : 0.1;
        const glide = o.song ? Math.min(0.3, dur * 0.3) : Math.min(0.09, dur * 0.5);
        const end = k.heldEnd(t, a, dur, rel);
        const g = k.held(d, t, a, (o.song ? 0.13 : dur < 0.25 ? 0.26 : 0.15) * vol, dur, rel, 0.85);
        const lp = k.filter('lowpass', 900, 0.7);
        lp.connect(g);
        const upper = k.gainNode(0.4);
        upper.connect(lp);
        const parts = [[k.osc('sine', f * 0.82, t, end, g, f, glide), 1], [k.osc('triangle', f * 1.64, t, end, upper, f * 2, glide), 2]];
        if (o.song && dur > 1) {
          for (const [osc, m] of parts) {
            osc.frequency.setValueAtTime(f * m, t + dur * 0.45);
            osc.frequency.exponentialRampToValueAtTime(f * m * 1.498, t + dur * 0.7);
            osc.frequency.exponentialRampToValueAtTime(f * m, t + dur * 0.98);
            k.vibrato(osc, f * m, t, end, 4.2, 0.006, 0.6);
          }
        }
      },
    };
    v.mallets.poly = true;
    return v;
  },

  parts: {
    // bass: the whale sings it
    whale: {
      rev: 0.2, root: 'bass',
      mats: [
        { voice: 'whale', gate: 0.92, bars: ['0-------4-------'] },
        { voice: 'whale', gate: 0.7, bars: ['0..4..7.0..4..7.'] },
        { voice: 'whale', oct: 1, gate: 0.95, opt: { song: true }, bars: ['0---------------'] },
        { voice: 'whale', gate: 0.7, bars: ['0.0.4.4.7.7.4.4.'] },
      ],
      hello: { voice: 'whale', oct: 1, opt: { song: true }, notes: [[0, 0, 0.6]] },
    },
    // pulse: eight arms on the hand drums
    octopus: {
      rev: 0.08,
      hits: { o: ['conga', 'open'], l: ['conga', 'low'], q: ['conga', 'hi'], s: ['conga', 'slap'], t: ['conga', 'heel', 0.7] },
      mats: [
        [['l.......l.......', '....o.o.....o.o.']],
        [['l..l....l..l....', '....s.o.....s.oo']],
        [['l.........t.o...']],
        [['l...l...l...l...', '..t.s.oo..t.s.oo']],
      ],
      hello: [['l', 0], ['o', 0.13], ['s', 0.26]],
    },
    // pattern: bubbles
    fish: {
      rev: 0.2, root: 'mel',
      mats: [
        { voice: 'bubble', oct: 1, bars: ['0..2..4.0..2..4.', '0..2..4.7..4..2.'] },
        { voice: 'bubble', oct: 1, bars: ['..0.2...4.7.4...', '..0.2...4.2.0...'] },
        { voice: 'bubble', oct: 2, vel: 1.1, bars: ['0.....4.....7...', '9.....7.....4...'] },
        { voice: 'bubble', oct: 1, vel: 0.65, bars: ['0247974202479742'] },
      ],
      hello: { voice: 'bubble', oct: 1, notes: [[0, 0, 0.1], [2, 0.09, 0.1], [4, 0.18, 0.1]] },
    },
    // harmony: marimba chords
    turtle: {
      rev: 0.16, root: 'mel',
      mats: [
        { voice: 'mallets', chord: [0, 2, 4], bars: ['0...0...0...0...'] },
        { voice: 'mallets', chord: [0, 2, 4], bars: ['..0...0...0...0.'] },
        { voice: 'mallets', chord: [0, 2, 4], oct: 1, gate: 0.97, vel: 0.8, opt: { roll: true }, bars: ['0---------------'] },
        { voice: 'mallets', chord: [0, 2, 4], bars: ['0..0..0.0..0..0.'] },
      ],
      hello: { voice: 'mallets', chord: [0, 2, 4], opt: { strum: 0.05 }, notes: [[0, 0, 0.2]] },
    },
    // shimmer: shakers, and on the deep mat the sea you hear in a shell
    shell: {
      rev: 0.12,
      hits: { X: ['shaker', true], x: ['shaker', false], W: ['wave'] },
      mats: [
        [['X.x.X.x.X.x.X.x.']],
        [['..X.x.X...X.x.X.']],
        [['W...............', '........x.......'], ['................', '....x.......x...']],
        [['XxXxXxXxXxXxXxXx']],
      ],
      hello: [['X', 0], ['x', 0.1], ['X', 0.2]],
    },
    // melody: the steel drum plays the tune on every mat
    seagull: {
      rev: 0.2, root: 'mel',
      mats: [
        { voice: 'pan', tune: TUNE, gate: 0.95 },
        { voice: 'pan', tune: TUNE, gate: 0.6, opt: { third: true } },
        { voice: 'pan', tune: TUNE, oct: -1, gate: 0.98, vel: 0.9, opt: { roll: true } },
        { voice: 'pan', tune: TUNE, chop: 1, gate: 0.9, vel: 0.75 },
      ],
      hello: { voice: 'pan', oct: 1, notes: [[2, 0, 0.15], [4, 0.12, 0.3]] },
    },
  },

  tok: { voice: 'pan', vel: 0.5, notes: [60, 62, 64, 67, 69, 72, 74, 76, 79, 81] },
  chime: { voice: 'pan', vel: 0.8, gap: 0.12, notes: [72, 76, 79] },

  // "Cha-pu-zón!": three notes up, then a rolled chord, a big drum and a wave breaking.
  ending: {
    applause: { people: 48, dur: 4.8, gain: 0.9 },
    play(V, d, t) {
      [72, 76, 79].forEach((m, i) => V.pan(d, t + i * 0.1, m, 0.2, 0.8));
      const t2 = t + 0.34;
      [72, 76, 79, 84].forEach((m) => V.pan(d, t2, m, 0.9, 0.7, { roll: true }));
      V.mallets(d, t2, [48, 55, 60, 64], 0.5, 1);
      V.conga(d, t2, 1, 'low');
      V.conga(d, t2, 0.8, 'slap');
      V.wave(d, t2, 1);
      return t2;
    },
  },
};
