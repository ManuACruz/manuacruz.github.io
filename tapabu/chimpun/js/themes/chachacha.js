// Theme: salsa (Chachachá). Six tropical animals on a turquoise table play two songs made up
// for this game, in turn, with recorded instruments. The parrot's trumpet plays the tune note
// for note, in its middle register; the toucan's piano plays each song's own riff. One bar
// holds a whole 2-3 clave (a step is an eighth note), so every pattern stays lined up with it;
// the chord changes twice a bar. Mats: palm (as written), pineapple (cha-cha-chá), shell
// (bolero, soft, with echo), chili (mambo, with the piano montuno and the bass tumbao).

import { INK, TONGUE, eye, cheek, line, wrap, icon } from '../art.js?v=14';

// ---------- figures ----------
const tri = (d, c, cls = '') => `<path ${cls ? `class="${cls}" ` : ''}d="${d}" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
const dots = (pts, r, c) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');

const FACE = '#f1d2a4';
const monkey = wrap('monkey',
  `<circle cx="13" cy="48" r="13"/><circle cx="87" cy="48" r="13"/><ellipse cx="50" cy="54" rx="35" ry="36"/>`,
  '#9a6238',
  `${dots([[13, 48], [87, 48]], 7, '#e8b98a')}
<ellipse cx="50" cy="54" rx="35" ry="36" fill="#9a6238"/>
${line('M45 20 q5 7 10 -1', 2.8, '#7a4a26')}
<circle cx="37" cy="46" r="15" fill="${FACE}"/><circle cx="63" cy="46" r="15" fill="${FACE}"/><ellipse cx="50" cy="68" rx="24" ry="18" fill="${FACE}"/>
${dots([[46.5, 62], [53.5, 62]], 1.5, INK)}
${line('M38 70 Q50 81 62 70', 2.8, INK, 'm0')}
<g class="m1"><path d="M38 69 Q50 89 62 69 Z" fill="${INK}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="50" cy="77.5" rx="6" ry="3" fill="${TONGUE}"/></g>
${eye(38, 47)}${eye(62, 47)}${cheek(27, 64)}${cheek(73, 64)}`);

const crab = wrap('crab',
  `<circle cx="17" cy="24" r="14"/><circle cx="83" cy="24" r="14"/>
<ellipse cx="24" cy="44" rx="6" ry="13" transform="rotate(-22 24 44)"/><ellipse cx="76" cy="44" rx="6" ry="13" transform="rotate(22 76 44)"/>
<circle cx="40" cy="38" r="10"/><circle cx="60" cy="38" r="10"/><ellipse cx="50" cy="65" rx="39" ry="25"/>`,
  '#ef5d48',
  `<path d="M17 24 L5 12 L21 9 Z" fill="#b83a2a"/><path d="M83 24 L95 12 L79 9 Z" fill="#b83a2a"/>
<ellipse cx="50" cy="65" rx="39" ry="25" fill="#ef5d48"/>
<ellipse cx="50" cy="77" rx="25" ry="10.5" fill="#f8937c"/>
${line('M15 62 l7 5 M17 71 l7 5 M85 62 l-7 5 M83 71 l-7 5', 3, '#c9412f')}
${dots([[40, 38], [60, 38]], 7.5, '#fff')}
${eye(40, 38.6, 4)}${eye(60, 38.6, 4)}
${line('M41 60 Q50 68 59 60', 2.8, INK, 'm0')}
<g class="m1"><ellipse cx="50" cy="63" rx="6.5" ry="6" fill="${INK}"/><ellipse cx="50" cy="66" rx="3.6" ry="2.3" fill="${TONGUE}"/></g>
${cheek(28, 63)}${cheek(72, 63)}`);

const flamingo = wrap('flamingo',
  `<circle cx="50" cy="30" r="22"/><rect x="42" y="44" width="16" height="32" rx="8"/><ellipse cx="50" cy="78" rx="32" ry="16"/>`,
  '#ff8eb1',
  `<ellipse cx="26" cy="78" rx="9" ry="12" transform="rotate(24 26 78)" fill="#f5689a"/><ellipse cx="74" cy="78" rx="9" ry="12" transform="rotate(-24 74 78)" fill="#f5689a"/>
${line('M46.5 56 V68', 3, '#ffb4cc')}
<path class="m1" d="M45 52 Q50 63 55 52 Z" fill="#7a2d1a" stroke="#7a2d1a" stroke-width="2" stroke-linejoin="round"/>
<path d="M41 33 Q50 28 59 33 L56 50 Q50 58 44 50 Z" fill="#fff3df"/>
<path d="M45 44 H55 L56 50 Q50 58 44 50 Z" fill="${INK}"/>
${eye(37, 27)}${eye(63, 27)}${cheek(31, 38, 4.6)}${cheek(69, 38, 4.6)}`);

const toucan = wrap('toucan',
  `<ellipse cx="38" cy="58" rx="27" ry="34"/><path d="M50 22 Q92 14 97 46 Q78 52 52 47 Z"/>`,
  '#2c2832',
  `<ellipse cx="22" cy="64" rx="8" ry="18" transform="rotate(12 22 64)" fill="#47414f"/>
<ellipse cx="46" cy="53" rx="13" ry="16" fill="#fff6dd"/>
<ellipse cx="40" cy="88" rx="10" ry="4.5" fill="#e8453a"/>
<path d="M50 22 Q92 14 97 46 Q78 52 52 47 Z" fill="#ffab2e"/>
<path d="M51 24 Q88 17 95 40 Q84 25 52 30 Z" fill="#ffe066"/>
<path d="M90 30 Q97 38 97 46 Q92 48 88 47 Q92 40 90 30 Z" fill="#e8453a"/>
${line('M53 38 Q76 37 93 43.5', 1.9, '#a85a10', 'm0')}
<path class="m1" d="M53 36 Q76 34.5 93 42.5 Q76 42.5 54 41 Z" fill="#5a1f14"/>
<circle cx="40" cy="31" r="8.2" fill="#63c3e6"/>
${eye(40, 31, 4.6)}`);

const parrot = wrap('parrot',
  `<ellipse cx="43" cy="17" rx="5.5" ry="11" transform="rotate(-22 43 17)"/><ellipse cx="57" cy="17" rx="5.5" ry="11" transform="rotate(22 57 17)"/><ellipse cx="50" cy="14" rx="5.5" ry="12"/><circle cx="50" cy="57" r="36"/>`,
  '#e8473c',
  `<ellipse cx="17" cy="62" rx="7" ry="15" transform="rotate(14 17 62)" fill="#ffd23f"/><ellipse cx="83" cy="62" rx="7" ry="15" transform="rotate(-14 83 62)" fill="#ffd23f"/>
<ellipse cx="18" cy="72" rx="4.5" ry="9" transform="rotate(20 18 72)" fill="#3f8fe0"/><ellipse cx="82" cy="72" rx="4.5" ry="9" transform="rotate(-20 82 72)" fill="#3f8fe0"/>
${line('M41 80 q3 3.5 6 0 M53 80 q3 3.5 6 0 M47 86.5 q3 3.5 6 0', 2, '#c2332a')}
${dots([[36, 47], [64, 47]], 12.5, '#fff8ee')}
${tri('M44.5 62 H55.5 L50 70 Z', '#3b2a1f', 'm0')}
<g class="m1">${tri('M44 65 H56 L50 77 Z', '#3b2a1f')}<ellipse cx="50" cy="69" rx="3" ry="2.2" fill="${TONGUE}"/></g>
<path d="M40 53 Q50 44 60 53 Q58 63 50 67.5 Q42 63 40 53 Z" fill="#f7e9c8"/>
${eye(36, 47)}${eye(64, 47)}`);

const pelican = wrap('pelican',
  `<ellipse cx="14" cy="64" rx="10" ry="18" transform="rotate(16 14 64)"/><ellipse cx="86" cy="64" rx="10" ry="18" transform="rotate(-16 86 64)"/>
<ellipse cx="50" cy="64" rx="34" ry="26"/><circle cx="50" cy="28" r="23"/><rect x="37" y="30" width="26" height="66" rx="13"/>`,
  '#fbf4e6',
  `<ellipse cx="14" cy="64" rx="6" ry="13" transform="rotate(16 14 64)" fill="#e2d6bf"/><ellipse cx="86" cy="64" rx="6" ry="13" transform="rotate(-16 86 64)" fill="#e2d6bf"/>
<ellipse cx="50" cy="64" rx="34" ry="26" fill="#fbf4e6"/><circle cx="50" cy="28" r="23" fill="#fbf4e6"/>
<rect x="37" y="34" width="26" height="62" rx="13" fill="#ffc94a"/>
<ellipse class="m1" cx="50" cy="86" rx="9.5" ry="7" fill="#b0531a"/>
<rect x="44" y="32" width="12" height="51" rx="6" fill="#ff9a2e"/><circle cx="50" cy="80" r="3" fill="#e8553a"/>
${eye(37, 26)}${eye(63, 26)}${cheek(28, 37, 4.6)}${cheek(72, 37, 4.6)}`);

// ---------- mats ----------
const palmIcon = icon(`<path d="M45 92 C45 68 49 54 55 41 L62 44 C57 56 55 70 56 92 Z"/>
<path d="M58 42 C44 28 26 30 12 44 C28 38 44 40 58 47 Z"/><path d="M58 42 C50 22 34 12 18 15 C32 21 46 30 55 45 Z"/>
<path d="M58 42 C62 24 76 12 92 15 C80 21 69 31 62 45 Z"/><path d="M58 42 C72 31 88 35 95 50 C83 42 71 42 60 47 Z"/>
<circle cx="54" cy="47" r="5"/><circle cx="63" cy="48" r="4.5"/>`);
const pineIcon = (c) => icon(`<path d="M50 40 L41 14 L50 25 L58 9 L57 27 L69 17 L60 40 Z"/>
<ellipse cx="50" cy="64" rx="22" ry="27"/>
<path d="M33 52 L62 86 M30 66 L50 90 M44 40 L71 72 M67 52 L38 86 M70 66 L50 90 M56 40 L29 72" stroke="${c}" stroke-width="2.6" fill="none"/>`);
const shellIcon = (c) => icon(`<path d="M50 88 L10 46 C12 16 88 16 90 46 Z"/><rect x="38" y="82" width="24" height="9" rx="4"/>
<path d="M50 84 L24 34 M50 84 L38 25 M50 84 L50 22 M50 84 L62 25 M50 84 L76 34" stroke="${c}" stroke-width="3" stroke-linecap="round" fill="none"/>`);
const chiliIcon = icon(`<path d="M34 30 C20 50 30 80 72 90 C82 92 87 86 81 82 C58 74 52 54 55 36 C50 26 40 24 34 30 Z"/>
<path d="M46 28 C46 18 52 12 60 12" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`);

// ---------- the songs ----------
// Both are original: no existing tune is used. The trumpet stays between C4 and D5.
// Chord roots, kept in one octave so the accompaniment sits in the same place for every chord.
const ROOT = { C: 60, D: 62, E: 64, F: 53, G: 55, A: 57, B: 59 };
const chordsOf = (text) => text.split(/[\s|]+/).filter(Boolean).map((n) => ({ mel: ROOT[n[0]], bass: ROOT[n[0]] - 12 }));

// "Cha-cha-chá!": three hits together, then the crowd, with a couple of whistles.
// v: the waiting chord. i: the last chord. top: the piano's last notes.
const ending = ({ v, i, top }) => ({
  play(V, d, t) {
    const all = (at, vol) => {
      V.bones(d, at, v, 0.1, vol);
      V.piano(d, at, v[2], 0.2, vol * 0.8, { oct: true });
      V.conga(d, at, vol, 'slap');
      V.bell(d, at, vol * 0.8, false);
    };
    all(t, 0.8);
    all(t + 0.17, 0.8);
    const t2 = t + 0.34;
    V.bones(d, t2, i, 0.5, 1);
    top.forEach((m) => V.piano(d, t2, m, 0.4, 0.7));
    V.conga(d, t2, 1, 'low');
    V.bell(d, t2, 1, true);
    V.cymbal(d, t2, 1);
    V.whistle(d, t2 + 0.9, 1);
    V.whistle(d, t2 + 2.3, 0.7);
    return t2;
  },
});

// One song. T: the key note's pitch class. chords: two per bar. tune: one string per bar (see
// parseTune in engine.js). riff: the piano's own figure for this song, as { bars } or { tune }.
function song({ bpm, T, chords, tune, riff, tok, chime, end }) {
  return {
    song: {
      bpm, stepsPerBeat: 4, beatsPerBar: 4, swing: 0, echoSteps: 3,
      chordSteps: 8, // two chords a bar
      key: { tonic: T, minor: false }, // digits count the key's seven notes from the chord's root
      prog: chordsOf(chords),
    },
    parts: {
      // pulse: congas, and a cowbell on the lively mats
      monkey: {
        rev: 0.08,
        hits: { o: ['conga', 'open'], l: ['conga', 'low'], q: ['conga', 'hi'], s: ['conga', 'slap'], t: ['conga', 'heel', 0.7], B: ['bell', true], b: ['bell', false, 0.75] },
        mats: [
          [['..s...oo..s...oo', 't...t...t...t...']],
          [['..s...oo..s...oo', 'B.b.B.b.B.b.B.b.']],
          [['l.....o.....t.o.']],
          [['ttstttoottstlloo', 'B.b.B.bbB.b.B.bb']],
        ],
        hello: [['s', 0], ['o', 0.13], ['o', 0.26]],
      },
      // shimmer: claves (the 2-3 clave everything hangs on), gourd and maracas
      crab: {
        rev: 0.12,
        hits: { c: ['clave'], X: ['maraca', true], x: ['maraca', false], G: ['guiro', true], g: ['guiro', false] },
        mats: [
          [['..c.c...c..c..c.']],
          [['G.ggG.ggG.ggG.gg']],
          [['X...x.x.X...x.x.']],
          [['XxXxXxXxXxXxXxXx', '..c.c...c..c..c.']],
        ],
        hello: [['c', 0], ['c', 0.15]],
      },
      // bass
      flamingo: {
        rev: 0.05, root: 'bass',
        mats: [
          { voice: 'baby', bars: ['0-....4-0-....4-'] },
          { voice: 'baby', bars: ['0..4..7.0..4..7.'] },
          { voice: 'baby', oct: 1, bars: ['0.......0.....4.'] },
          // the tumbao: the last note of each chord is already the next chord's
          { voice: 'baby', ahead: 2, bars: ['...4..0....4..0.'] },
        ],
        hello: { voice: 'baby', oct: 1, notes: [[0, 0, 0.3]] },
      },
      // pattern: piano
      toucan: {
        rev: 0.14, root: 'mel',
        mats: [
          { voice: 'piano', ...riff, opt: { oct: true } },
          { voice: 'piano', opt: { oct: true }, bars: ['0..2.4..0..2.4..', '0..2.4..0..4.7..'] },
          { voice: 'piano', ...riff, oct: 1, vel: 1.2 },
          // the montuno
          { voice: 'piano', opt: { oct: true }, ahead: 1, vel: 0.85, bars: ['0.24.7.4.2.4.7.4'] },
        ],
        hello: { voice: 'piano', opt: { oct: true }, notes: [[0, 0, 0.2], [2, 0.1, 0.2], [4, 0.2, 0.2]] },
      },
      // melody: trumpet, the tune itself on every mat, always in the same middle octave
      parrot: {
        rev: 0.22, root: 'mel',
        mats: [
          { voice: 'trumpet', tune, gate: 0.95 },
          { voice: 'trumpet', tune, gate: 0.6, chop: 4 },
          { voice: 'trumpet', tune, gate: 1, opt: { soft: true } },
          { voice: 'trumpet', tune, chop: 2, gate: 0.7, vel: 0.85 },
        ],
        hello: { voice: 'trumpet', notes: [[2, 0, 0.12], [4, 0.14, 0.3]] },
      },
      // harmony: trombones
      pelican: {
        rev: 0.18, root: 'mel',
        mats: [
          { voice: 'bones', chord: [0, 2, 4], gate: 0.92, vel: 0.5, bars: ['0-------0-------'] },
          { voice: 'bones', chord: [0, 2, 4], gate: 0.8, bars: ['0.....000.....00'] },
          { voice: 'bones', chord: [0, 2, 4], gate: 0.96, opt: { hi: true }, bars: ['0-------0-------'] },
          { voice: 'bones', chord: [0, 2, 4], gate: 0.8, bars: ['..0.0...0..0..0.'] },
        ],
        hello: { voice: 'bones', chord: [0, 2, 4], vel: 1, notes: [[0, 0, 0.26]] },
      },
    },
    tok: { voice: 'piano', vel: 0.6, notes: tok },
    chime: { voice: 'piano', vel: 0.8, gap: 0.12, notes: chime },
    ending: ending(end),
  };
}

// Song one, in C: a call of three rising notes, answered each time by "cha-cha-chá".
// The chords go round C F | G F | C F | G G; the tune takes that round twice.
const coco = song({
  bpm: 84, T: 0,
  chords: 'C F | G F | C F | G G',
  tune: [
    'E4:2 G4:2 C5:2 r:2 A4:1 A4:1 A4:2 r:4',
    'B4:2 A4:2 G4:2 r:2 A4:1 A4:1 A4:2 r:4',
    'E4:2 G4:2 C5:2 r:2 C5:1 C5:1 C5:2 r:4',
    'D5:2 B4:2 G4:2 r:2 G4:1 G4:1 G4:2 r:4',
    'G4:2 E4:2 G4:2 C5:2 A4:4 F4:2 A4:2',
    'G4:2 B4:2 D5:4 C5:2 A4:2 F4:4',
    'E4:2 G4:2 C5:4 C5:2 A4:2 F4:2 A4:2',
    'B4:2 D5:2 B4:2 G4:2 G4:1 G4:1 G4:2 r:4',
  ],
  // up through the first chord, down through the second
  riff: { bars: ['0..2..4.7..4..2.'] },
  tok: [60, 62, 64, 67, 69, 72, 74, 76, 79, 81],
  chime: [64, 67, 72],
  end: { v: [55, 59, 62], i: [48, 52, 55, 60], top: [48, 60, 64, 67, 72, 76] },
});

// Song two, in F, a little faster: two chords only (F, then C7), and a tune whose last two
// notes of each bar lean into the first note of the next: "cha-cha | chá".
const pina = song({
  bpm: 92, T: 5,
  chords: 'F C',
  tune: [
    'A4:2 r:2 A4:2 C5:2 Bb4:2 r:2 G4:2 G4:2',
    'A4:4 r:2 F4:2 E4:2 G4:2 Bb4:2 G4:2',
    'A4:2 r:2 A4:2 C5:2 Bb4:2 r:2 G4:2 G4:2',
    'F4:4 r:4 C4:2 E4:2 G4:2 Bb4:2',
    'C5:2 r:2 C5:2 A4:2 Bb4:2 r:2 G4:2 G4:2',
    'A4:4 r:2 F4:2 G4:2 E4:2 C4:2 E4:2',
    'F4:2 A4:2 C5:2 A4:2 Bb4:2 G4:2 E4:2 G4:2',
    'F4:6 r:2 C5:1 C5:1 C5:2 r:4',
  ],
  riff: { tune: ['F4:2 A4:1 C5:2 A4:1 C5:2 E4:2 G4:1 Bb4:2 G4:1 Bb4:2'] },
  tok: [53, 55, 57, 60, 62, 65, 67, 69, 72, 74],
  chime: [60, 65, 69],
  end: { v: [48, 52, 55], i: [53, 57, 60, 65], top: [41, 53, 65, 69, 72, 77] },
});

export default {
  id: 'chachacha',

  figures: [
    { id: 'monkey', svg: monkey },
    { id: 'crab', svg: crab },
    { id: 'flamingo', svg: flamingo },
    { id: 'toucan', svg: toucan },
    { id: 'parrot', svg: parrot },
    { id: 'pelican', svg: pelican },
  ],

  mats: [
    { id: 'palm', color: '#8fd45c', deep: '#5fae35', icon: palmIcon },
    { id: 'pineapple', color: '#ffd04a', deep: '#e0a62a', icon: pineIcon('#ffd04a') },
    { id: 'shell', color: '#ff93b4', deep: '#e0648b', echo: 0.38, rev: 0.45, icon: shellIcon('#ff93b4') },
    { id: 'chili', color: '#f0553f', deep: '#c43424', icon: chiliIcon },
  ],

  look: {
    page: '#1d949c',
    table: 'repeating-linear-gradient(92deg, rgba(255,255,255,.05) 0 2px, transparent 2px 11px, rgba(0,40,50,.05) 11px 12px, transparent 12px 27px), linear-gradient(180deg, #2bb5b2, #1d949c)',
    trayA: '#f27a5e', trayB: '#e2634a', trayEdge: '#c84e38',
    slot: 'rgba(90, 20, 0, .2)',
    veil: 'rgba(8, 60, 70, .45)',
    play: '#ffb52e', playDeep: '#d98a12',
    glow: 0.28,
  },

  celebrate: {
    shape: 'confetti', count: 180, fall: 0.36, hop: 0.34,
    colors: ['#ff5d48', '#ffd04a', '#8fd45c', '#2bb5b2', '#ff93b4', '#ff9d3f', '#ffffff'],
  },

  // Recordings this theme plays (sets in samples/index.js).
  samples: ['conga_open', 'tumba_open', 'quinto_open', 'conga_mute', 'bongo_hi', 'claves', 'bell_lo', 'bell_hi',
    'guiro_long', 'guiro_short', 'shake_down', 'shake_up', 'bass', 'piano', 'trumpet', 'trombone'],

  room: { len: 1.1, level: 0.5 },

  voices: (k) => {
    const DRUM = { open: ['conga_open', 0.8], low: ['tumba_open', 0.85], hi: ['quinto_open', 0.8], slap: ['bongo_hi', 0.6], heel: ['conga_mute', 0.4] };
    const v = {
      // kind: 'open' the middle drum ringing, 'low' the big drum, 'hi' the small one, 'slap' a sharp
      // crack, 'heel' a soft thud
      conga(d, t, vol, kind = 'open') {
        const [name, gain] = DRUM[kind];
        k.sample(d, t, name, 0, gain * vol);
      },
      clave(d, t, vol) {
        k.sample(d, t, 'claves', 0, 0.8 * vol);
      },
      // cowbell: open is the low, ringing end
      bell(d, t, vol, open) {
        k.sample(d, t, open ? 'bell_lo' : 'bell_hi', 0, 0.5 * vol);
      },
      // a scraped gourd: the long scrape, or a short tap
      guiro(d, t, vol, long) {
        k.sample(d, t, long ? 'guiro_long' : 'guiro_short', 0, 0.42 * vol);
      },
      maraca(d, t, vol, down) {
        k.sample(d, t, down ? 'shake_down' : 'shake_up', 0, (down ? 0.42 : 0.32) * vol);
      },
      // someone in the crowd whistles: up, and up again
      whistle(d, t, vol) {
        const g = k.held(d, t, 0.02, 0.06 * vol, 0.5, 0.1, 0.9);
        const o = k.osc('sine', 1500, t, t + 0.75, g);
        o.frequency.exponentialRampToValueAtTime(2700, t + 0.17);
        o.frequency.setValueAtTime(1700, t + 0.25);
        o.frequency.exponentialRampToValueAtTime(3000, t + 0.5);
      },
      // plucked double bass; it rings on by itself
      baby(d, t, midi, dur, vol) {
        k.sample(d, t, 'bass', midi, 0.55 * vol);
      },
      // oct: doubled an octave higher, the way a montuno is played
      piano(d, t, midi, dur, vol, o = {}) {
        const cut = { dur: Math.max(dur, 0.3), release: 0.3 };
        k.sample(d, t, 'piano', midi, 0.25 * vol, cut);
        if (o.oct) k.sample(d, t, 'piano', midi + 12, 0.18 * vol, cut);
      },
      // soft: quieter, with a gentler start
      trumpet(d, t, midi, dur, vol, o = {}) {
        k.sample(d, t, 'trumpet', midi, (o.soft ? 0.3 : 0.42) * vol, { dur, attack: o.soft ? 0.07 : 0, release: o.soft ? 0.25 : 0.1 });
      },
      // a row of trombones. hi: soft, swelling in.
      bones(d, t, midis, dur, vol, o = {}) {
        for (const m of midis) k.sample(d, t, 'trombone', m, (o.hi ? 0.12 : 0.27) * vol, { dur, attack: o.hi ? 0.12 : 0, release: o.hi ? 0.35 : 0.1 });
      },
    };
    v.bones.poly = true;
    return v;
  },

  // One song per turn.
  songs: [coco, pina],

  ending: { applause: { people: 60, dur: 5.2, gain: 0.95 } },
};
