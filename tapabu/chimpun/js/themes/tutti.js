// Theme: classical (Tutti). A little chamber orchestra on a cream table plays real pieces with
// recorded instruments: Beethoven, Mozart and Vivaldi take turns, one piece per song. The
// cricket's violin plays the tune note for note and the peacock's glockenspiel picks out its
// main notes; the others accompany on the piece's own chords. Mats: laurel (as written),
// fountain (plucked), candle (soft, with echo), fan (fast: repeated notes and running figures).

import { INK, TONGUE, eye, cheek, line, wrap, icon } from '../art.js?v=13';

// ---------- figures ----------
const BEAK = '#f7a43a';
const tri = (d, c, cls = '') => `<path ${cls ? `class="${cls}" ` : ''}d="${d}" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>`;
const dots = (pts, r, c) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');

const woodpecker = wrap('woodpecker',
  `<ellipse cx="34" cy="14" rx="15" ry="9" transform="rotate(-18 34 14)"/><ellipse cx="40" cy="62" rx="25" ry="30"/><circle cx="46" cy="31" r="19"/><path d="M60 23 L96 31 L60 39 Z"/>`,
  '#2e2b36',
  `<ellipse cx="34" cy="14" rx="15" ry="9" transform="rotate(-18 34 14)" fill="#e3423c"/>
<circle cx="46" cy="31" r="19" fill="#2e2b36"/>
<path d="M27.6 27 A19 19 0 0 1 64 25 Q46 15 27.6 27 Z" fill="#e3423c"/>
<ellipse cx="50" cy="36" rx="11" ry="8" fill="#fff8ee"/>
<path d="M61 24.5 L95 31 L61 37.5 Z" fill="#9a94a3"/>
${line('M62 31 H92', 1.6, '#5d5866', 'm0')}<path class="m1" d="M62 28.8 L92 30.4 L92 31.6 L62 33.8 Z" fill="#5a2a1a"/>
<ellipse cx="46" cy="69" rx="15" ry="21" fill="#fff8ee"/>
${dots([[42, 60], [50, 65], [43, 71], [50, 77], [45, 83]], 1.8, INK)}
${dots([[22, 56], [27, 62], [21, 67], [27, 73], [23, 79]], 1.8, '#fff8ee')}
${eye(51, 32, 4.2)}`);

const SPOTS = [[13, 48], [20, 29], [33, 15], [50, 10], [67, 15], [80, 29], [87, 48]];
const peacock = wrap('peacock',
  `<ellipse cx="50" cy="42" rx="46" ry="40"/><ellipse cx="50" cy="72" rx="19" ry="21"/>`,
  '#3fa98a',
  `${line(SPOTS.map(([x, y]) => `M50 62 L${x} ${y}`).join(' '), 2.4, '#2c8a6f')}
${dots(SPOTS, 6.5, '#f2c74e')}${dots(SPOTS, 4.2, '#2b6fd6')}${dots(SPOTS, 1.9, '#1d2f6f')}
${line('M46 30 L43 21 M50 29 V19 M54 30 L57 21', 1.8, '#1d4fa8')}
${dots([[43, 20], [50, 18], [57, 20]], 2.3, '#f2c74e')}
<ellipse cx="50" cy="72" rx="19" ry="21" fill="#2f6fd6"/><rect x="43" y="40" width="14" height="24" rx="7" fill="#2f6fd6"/><circle cx="50" cy="40" r="11.5" fill="#2f6fd6"/>
<ellipse cx="50" cy="79" rx="11" ry="10.5" fill="#5c93ea"/>
${tri('M47 44 H53 L50 48.5 Z', BEAK, 'm0')}
<g class="m1"><ellipse cx="50" cy="47.5" rx="3.4" ry="3.2" fill="#5a2a1a"/>${tri('M47 43.2 H53 L50 45.6 Z', BEAK)}${tri('M48 50.4 H52 L50 52.4 Z', '#e08a22')}</g>
${eye(45.3, 38, 2.7)}${eye(54.7, 38, 2.7)}`);

const penguin = wrap('penguin',
  `<ellipse cx="13" cy="62" rx="8" ry="17" transform="rotate(18 13 62)"/><ellipse cx="87" cy="62" rx="8" ry="17" transform="rotate(-18 87 62)"/><ellipse cx="50" cy="52" rx="33" ry="42"/>`,
  '#2f3345',
  `<ellipse cx="50" cy="52" rx="33" ry="42" fill="#2f3345"/>
<ellipse cx="50" cy="65" rx="22" ry="27" fill="#fffaf0"/><circle cx="41" cy="38" r="12" fill="#fffaf0"/><circle cx="59" cy="38" r="12" fill="#fffaf0"/>
<ellipse cx="40" cy="91" rx="8" ry="3.6" fill="${BEAK}"/><ellipse cx="60" cy="91" rx="8" ry="3.6" fill="${BEAK}"/>
${tri('M44.5 44 H55.5 L50 50.5 Z', BEAK, 'm0')}
<g class="m1"><ellipse cx="50" cy="49" rx="5" ry="4.6" fill="#5a2a1a"/>${tri('M44.5 43.5 H55.5 L50 47 Z', BEAK)}${tri('M46.5 52.5 H53.5 L50 55.5 Z', '#e08a22')}</g>
<path d="M50 61 L39 55 V67 Z M50 61 L61 55 V67 Z" fill="#d8344a" stroke="#d8344a" stroke-width="2" stroke-linejoin="round"/><circle cx="50" cy="61" r="3.2" fill="#b3243a"/>
${dots([[50, 73], [50, 81]], 1.8, INK)}
${eye(41, 38)}${eye(59, 38)}${cheek(31, 48, 4.4)}${cheek(69, 48, 4.4)}`);

const spikes = Array.from({ length: 15 }, (_, i) => {
  const a = Math.PI * (1.14 - (i * 1.28) / 14), r = i % 2 ? 36 : 46;
  return `${i ? 'L' : 'M'}${(50 + Math.cos(a) * r).toFixed(1)} ${(58 - Math.sin(a) * r).toFixed(1)}`;
}).join(' ') + ' Z';
const hedgehog = wrap('hedgehog',
  `<path d="${spikes}"/><ellipse cx="50" cy="63" rx="36" ry="30"/>`,
  '#8b5a3a',
  `${line('M50 18 v9 M38 21 l2 9 M62 21 l-2 9 M27 29 l5 8 M73 29 l-5 8 M18 42 l8 5 M82 42 l-8 5', 2.4, '#6b4128')}
<ellipse cx="50" cy="69" rx="28" ry="23" fill="#f7e1bd"/>
<circle cx="25" cy="55" r="6.5" fill="#e9b98f"/><circle cx="75" cy="55" r="6.5" fill="#e9b98f"/>
<ellipse cx="50" cy="71" rx="4.8" ry="3.7" fill="${INK}"/>
${line('M50 75 q-4 5.5 -8.5 2.5 M50 75 q4 5.5 8.5 2.5', 2.4, INK, 'm0')}
<g class="m1"><ellipse cx="50" cy="81" rx="5.2" ry="5.6" fill="${INK}"/><ellipse cx="50" cy="83.8" rx="3" ry="2.1" fill="${TONGUE}"/></g>
${eye(39, 63)}${eye(61, 63)}${cheek(29, 73)}${cheek(71, 73)}`);

const cricket = wrap('cricket',
  `<ellipse cx="15" cy="56" rx="8" ry="24" transform="rotate(-16 15 56)"/><ellipse cx="85" cy="56" rx="8" ry="24" transform="rotate(16 85 56)"/>
<ellipse cx="38" cy="17" rx="4.5" ry="15" transform="rotate(-18 38 17)"/><ellipse cx="62" cy="17" rx="4.5" ry="15" transform="rotate(18 62 17)"/><circle cx="33" cy="5" r="5.5"/><circle cx="67" cy="5" r="5.5"/>
<circle cx="50" cy="47" r="26"/><ellipse cx="50" cy="76" rx="25" ry="17"/>`,
  '#8fc84a',
  `<ellipse cx="15" cy="56" rx="4.5" ry="19" transform="rotate(-16 15 56)" fill="#5f9a2e"/><ellipse cx="85" cy="56" rx="4.5" ry="19" transform="rotate(16 85 56)" fill="#5f9a2e"/>
${dots([[33, 5], [67, 5]], 3.2, '#d3ea9c')}
<ellipse cx="50" cy="76" rx="25" ry="17" fill="#8fc84a"/><circle cx="50" cy="47" r="26" fill="#8fc84a"/>
<ellipse cx="50" cy="80" rx="16" ry="10.5" fill="#d3ea9c"/>${line('M38 78 Q50 82 62 78 M41 84.5 Q50 88 59 84.5', 1.7, '#8fc84a')}
<circle cx="39" cy="44" r="10" fill="#fff"/><circle cx="61" cy="44" r="10" fill="#fff"/>
${eye(39, 45, 4.8)}${eye(61, 45, 4.8)}
${line('M43 59 Q50 65 57 59', 2.6, INK, 'm0')}
<g class="m1"><ellipse cx="50" cy="62" rx="5" ry="5.4" fill="${INK}"/><ellipse cx="50" cy="64.6" rx="2.9" ry="2" fill="${TONGUE}"/></g>
${cheek(29, 58, 4.4)}${cheek(71, 58, 4.4)}`);

const swirl = Array.from({ length: 56 }, (_, i) => {
  const a = i * 0.3, r = 27 - i * 0.44;
  return `${i ? 'L' : 'M'}${(62 + Math.cos(a) * r).toFixed(1)} ${(47 + Math.sin(a) * r).toFixed(1)}`;
}).join(' ');
const snail = wrap('snail',
  `<rect x="5" y="72" width="90" height="22" rx="11"/><ellipse cx="19" cy="62" rx="13" ry="19"/>
<ellipse cx="11" cy="38" rx="4" ry="12" transform="rotate(-10 11 38)"/><ellipse cx="27" cy="36" rx="4" ry="12" transform="rotate(10 27 36)"/><circle cx="9" cy="27" r="6"/><circle cx="29" cy="25" r="6"/>
<circle cx="62" cy="47" r="33"/>`,
  '#f6dc8e',
  `<circle cx="62" cy="47" r="33" fill="#e9825a"/>
${line(swirl, 3.6, '#b9502f')}
${line('M16 86 H88', 2, '#d9b85a')}
${eye(9, 27, 3.3)}${eye(29, 25, 3.3)}
${line('M11 66 Q16.5 71.5 22 66', 2.3, INK, 'm0')}
<ellipse class="m1" cx="16.5" cy="68.5" rx="4" ry="4.6" fill="${INK}"/>
${cheek(26, 70, 3.8)}`);

// ---------- mats ----------
const leaves = Array.from({ length: 11 }, (_, k) => {
  const deg = 130 + k * 28, a = (Math.PI / 180) * deg;
  const x = (50 + Math.cos(a) * 30).toFixed(1), y = (50 - Math.sin(a) * 30).toFixed(1);
  return `<ellipse cx="${x}" cy="${y}" rx="10.5" ry="5.2" transform="rotate(${115 - deg} ${x} ${y})"/>`;
}).join('');
const fountainIcon = icon(`<path d="M16 66 H84 C84 82 68 89 50 89 C32 89 16 82 16 66 Z"/><rect x="45.5" y="44" width="9" height="24"/>
<path d="M32 40 H68 C66 48 58 51 50 51 C42 51 34 48 32 40 Z"/>
<path d="M50 36 C50 20 38 14 30 28 M50 36 C50 20 62 14 70 28" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
<circle cx="28" cy="38" r="3.4"/><circle cx="72" cy="38" r="3.4"/><circle cx="50" cy="14" r="3.6"/>`);
const candleIcon = icon(`<path d="M50 10 C61 23 59 34 50 37 C41 34 39 23 50 10 Z"/><rect x="40" y="42" width="20" height="40" rx="4"/><ellipse cx="50" cy="86" rx="27" ry="6.5"/>`);
const fanIcon = (c) => icon(`<path d="M50 88 L6 58 A53 53 0 0 1 94 58 Z"/><circle cx="50" cy="86" r="6"/>
<path d="M50 84 L21 42 M50 84 L35 36 M50 84 L50 34 M50 84 L65 36 M50 84 L79 42" stroke="${c}" stroke-width="2.6" stroke-linecap="round" fill="none"/>`);

// ---------- the pieces ----------
// Chord roots, kept in one octave so the accompaniment sits in the same place for every chord.
const ROOT = { C: 60, 'C#': 61, D: 62, 'D#': 63, E: 64, F: 65, 'F#': 66, G: 55, 'G#': 56, A: 57, 'A#': 58, B: 59 };
const chord = (name) => {
  const mel = ROOT[/^[A-G]#?/.exec(name)[0]];
  return { mel, bass: mel - 12 };
};
// Chords are written bar by bar: one name for the whole bar, two for its halves, four for its
// beats. Each becomes four chords, one per beat.
const chordsOf = (text) => text.split('|').flatMap((bar) => {
  const c = bar.trim().split(/\s+/);
  return [0, 1, 2, 3].map((beat) => chord(c[Math.floor((beat * c.length) / 4)]));
});

// The last chord: a drum roll under the waiting chord, then everyone together.
const ending = (T) => ({
  play(V, d, t) {
    V.timp(d, t, T - 17, 0.8, 0.9, { roll: true });
    V.horn(d, t, [T - 5, T - 1, T + 2], 0.75, 0.9);
    V.violin(d, t, T + 14, 0.75, 0.7);
    const t2 = t + 0.9;
    V.timp(d, t2, T - 12, 0.5, 1);
    V.horn(d, t2, [T - 12, T, T + 4, T + 7], 1.2, 1);
    V.cello(d, t2, T - 24, 1.2, 0.8);
    V.violin(d, t2, T + 24, 1.2, 0.7);
    [0, 4, 7, 12, 16, 19, 24].forEach((x, i) => V.harpsi(d, t2 + i * 0.035, T + x, 0.5, 0.6));
    return t2 + 0.15;
  },
});

// One piece: its tune, its chords, and the same kind of accompaniment for all of them.
// T is the key note; tune is one string per bar (see parseTune in engine.js).
function piece({ bpm, T, chords, tune }) {
  return {
    song: {
      bpm, stepsPerBeat: 4, beatsPerBar: 4, swing: 0, echoSteps: 4, chordSteps: 4,
      key: { tonic: T % 12, minor: false },
      prog: chordsOf(chords),
    },
    parts: {
      // pulse: kettledrum on the chord's root
      woodpecker: {
        rev: 0.25, root: 'bass',
        mats: [
          { voice: 'timp', bars: ['0.......0.......'] },
          { voice: 'timp', bars: ['0..0....0..0....'] },
          { voice: 'timp', gate: 1, opt: { roll: true }, bars: ['0-------0-------'] },
          { voice: 'timp', vel: 0.6, bars: ['0.000.000.000.00'] },
        ],
        hello: { voice: 'timp', notes: [[0, 0, 0.3], [0, 0.17, 0.3]] },
      },
      // shimmer: glockenspiel picks out the tune's main notes, more of them on the busier mats
      peacock: {
        rev: 0.35, root: 'mel',
        mats: [
          { voice: 'glock', tune, oct: 1, grid: 8 },
          { voice: 'glock', tune, oct: 1, grid: 4 },
          { voice: 'glock', tune, oct: 1, grid: 16, vel: 1.2 },
          { voice: 'glock', tune, oct: 1, grid: 2, vel: 0.8 },
        ],
        hello: { voice: 'glock', oct: 2, notes: [[4, 0, 0.3], [7, 0.12, 0.3]] },
      },
      // bass: cello, bowed or plucked
      penguin: {
        rev: 0.2, root: 'bass',
        mats: [
          { voice: 'cello', gate: 0.95, bars: ['0-------0-------'] },
          { voice: 'pizz', bars: ['0...4...0...4...'] },
          { voice: 'cello', oct: 1, gate: 1, opt: { soft: true }, bars: ['0-------0-------'] },
          { voice: 'cello', gate: 0.8, vel: 1.4, bars: ['0.2.4.2.0.2.4.2.'] },
        ],
        hello: { voice: 'pizz', oct: 1, notes: [[0, 0, 0.3]] },
      },
      // pattern: harpsichord, broken chords
      hedgehog: {
        rev: 0.25, root: 'mel',
        mats: [
          { voice: 'harpsi', bars: ['0.2.4.2.0.2.4.2.'] },
          { voice: 'harpsi', bars: ['0..24..20..24..2'] },
          { voice: 'harpsi', oct: 1, vel: 1.6, bars: ['4...2...4...2...'] },
          { voice: 'harpsi', vel: 0.75, bars: ['0424042404240424'] },
        ],
        hello: { voice: 'harpsi', oct: 1, notes: [[0, 0, 0.2], [2, 0.09, 0.2], [4, 0.18, 0.3]] },
      },
      // melody: violin, the tune itself on every mat
      cricket: {
        rev: 0.3, root: 'mel',
        mats: [
          { voice: 'violin', tune, gate: 0.95 },
          { voice: 'pizz', tune, vel: 1.3 },
          { voice: 'violin', tune, gate: 1, opt: { soft: true } },
          { voice: 'violin', tune, chop: 2, gate: 0.7, vel: 0.85 },
        ],
        hello: { voice: 'violin', oct: 1, notes: [[4, 0, 0.12], [7, 0.14, 0.3]] },
      },
      // harmony: horns
      snail: {
        rev: 0.3, root: 'mel',
        mats: [
          { voice: 'horn', chord: [0, 2, 4], gate: 0.96, vel: 0.5, bars: ['0-------0-------'] },
          { voice: 'horn', chord: [0, 2, 4], gate: 0.7, bars: ['0.....0.0.....0.'] },
          { voice: 'horn', chord: [0, 2, 4], gate: 1, opt: { hi: true }, bars: ['0-------0-------'] },
          { voice: 'horn', chord: [0, 2, 4], gate: 0.55, vel: 0.85, bars: ['0.0.0.0.0.0.0.0.'] },
        ],
        hello: { voice: 'horn', chord: [0, 2, 4], vel: 1, notes: [[0, 0, 0.3]] },
      },
    },
    tok: { voice: 'glock', vel: 0.6, notes: [0, 2, 4, 7, 9, 12, 14, 16, 19, 21].map((x) => T + 12 + x) },
    chime: { voice: 'harpsi', vel: 0.7, gap: 0.12, notes: [T + 12, T + 16, T + 19] },
    ending: ending(T),
  };
}

// Beethoven: the "Ode to Joy" theme from the ninth symphony, in D as he wrote it. 16 bars.
const ODE = ['F#5:4 F#5:4 G5:4 A5:4', 'A5:4 G5:4 F#5:4 E5:4', 'D5:4 D5:4 E5:4 F#5:4'];
const beethoven = piece({
  bpm: 104, T: 62,
  chords: 'D | A | D | D A | D | A | D | A D | A D | A D | A | E A | D | A | D | A D',
  tune: [
    ...ODE, 'F#5:6 E5:2 E5:8',
    ...ODE, 'E5:6 D5:2 D5:8',
    'E5:4 E5:4 F#5:4 D5:4', 'E5:4 F#5:2 G5:2 F#5:4 D5:4', 'E5:4 F#5:2 G5:2 F#5:4 E5:4', 'D5:4 E5:4 A4:8',
    ...ODE, 'E5:6 D5:2 D5:8',
  ],
});

// Mozart: Eine kleine Nachtmusik, K. 525, the opening of the first movement (first violin,
// bars 1 to 10), in G. Notes from the Mutopia Project edition; trills and grace notes left out.
const mozart = piece({
  bpm: 112, T: 67,
  chords: 'G | G | D | D | G | D | G | D | G D G D | G D G G',
  tune: [
    'G5:4 r:2 D5:2 G5:4 r:2 D5:2',
    'G5:2 D5:2 G5:2 B5:2 D6:4 r:4',
    'C6:4 r:2 A5:2 C6:4 r:2 A5:2',
    'C6:2 A5:2 F#5:2 A5:2 D5:4 r:4',
    'G5:2 r:2 G5:6 B5:2 A5:2 G5:2',
    'G5:2 F#5:2 F#5:6 A5:2 C6:2 F#5:2',
    'A5:2 G5:2 G5:6 B5:2 A5:2 G5:2',
    'G5:2 F#5:2 F#5:6 A5:2 C6:2 F#5:2',
    'G5:2 G5:2 F#5:2 E5:1 F#5:1 G5:2 G5:2 A5:2 G5:1 A5:1',
    'B5:2 B5:2 C6:2 B5:1 C6:1 D6:4 r:4',
  ],
});

// Vivaldi: Spring, from The Four Seasons, the opening of the first movement (bars 1 to 13),
// in E. Notes from the Mutopia Project edition. The last bar ends with the pickup note that
// leads back to the start.
const SPRING = 'G#5:2 G#5:2 G#5:2 F#5:1 E5:1 B5:6 B5:1 A5:1';
const SPRING2 = 'B5:2 A5:1 G#5:1 A5:2 B5:2 C#6:2 B5:4 E5:2';
const vivaldi = piece({
  bpm: 96, T: 64,
  chords: 'E | E | E A B B | E | E | E A B B | E E A E | E E A E | A E E B | E | A E E E | A E A E | E B E E',
  tune: [
    SPRING, SPRING, 'G#5:2 A5:1 B5:1 A5:2 G#5:2 F#5:2 D#5:2 B4:2 E5:2',
    SPRING, SPRING, 'G#5:2 A5:1 B5:1 A5:2 G#5:2 F#5:4 r:2 E5:2',
    SPRING2, SPRING2,
    'C#6:2 B5:4 A5:2 G#5:2 F#5:1 E5:1 F#5:4',
    'E5:4 r:2 E5:2 B5:2 A5:1 G#5:1 A5:2 B5:2',
    'C#6:2 B5:4 E5:2 B5:2 A5:1 G#5:1 A5:2 B5:2',
    'C#6:2 B5:4 E5:2 C#6:2 B5:4 A5:2',
    'G#5:2 F#5:1 E5:1 F#5:4 E5:4 r:2 E5:2',
  ],
});

export default {
  id: 'tutti',

  figures: [
    { id: 'woodpecker', svg: woodpecker },
    { id: 'peacock', svg: peacock },
    { id: 'penguin', svg: penguin },
    { id: 'hedgehog', svg: hedgehog },
    { id: 'cricket', svg: cricket },
    { id: 'snail', svg: snail },
  ],

  mats: [
    { id: 'laurel', color: '#86b86b', deep: '#5d9044', icon: icon(leaves) },
    { id: 'fountain', color: '#74b9e6', deep: '#4a8fc0', icon: fountainIcon },
    { id: 'candle', color: '#9484d6', deep: '#6a5aae', echo: 0.35, rev: 0.6, icon: candleIcon },
    { id: 'fan', color: '#ee8fa6', deep: '#c9647d', icon: fanIcon('#ee8fa6') },
  ],

  look: {
    page: '#e9d9b3',
    table: 'repeating-linear-gradient(92deg, rgba(150,110,40,.045) 0 2px, transparent 2px 13px, rgba(150,110,40,.03) 13px 14px, transparent 14px 29px), linear-gradient(180deg, #f4e9cf, #e9d9b3)',
    trayA: '#a82a3c', trayB: '#8f1f31', trayEdge: '#701626',
    slot: 'rgba(0, 0, 0, .22)',
    veil: 'rgba(60, 20, 30, .4)',
    play: '#caa43c', playDeep: '#a17f22',
    glow: 0.26,
  },

  celebrate: {
    shape: 'petal', count: 70, fall: 0.17, hop: 0.2,
    colors: ['#e8475f', '#f58aa0', '#ffd1dc', '#fff4f0', '#c9304a'],
  },

  // Recordings this theme plays (sets in samples/index.js).
  samples: ['timpani', 'glock', 'cello', 'cello_pizz', 'violin', 'violin_pizz', 'harpsi', 'horn'],
  room: { len: 2.2, level: 0.7 },

  // One piece per song, in turn.
  songs: [beethoven, mozart, vivaldi],

  voices: (k) => {
    const v = {
      // kettledrum, tuned to the chord. roll: a soft roll that swells and fades.
      timp(d, t, midi, dur, vol, o = {}) {
        if (!o.roll) { k.sample(d, t, 'timpani', midi, 0.9 * vol); return; }
        const n = Math.max(3, Math.round(dur / 0.08));
        for (let i = 0; i < n; i++) {
          k.sample(d, t + i * 0.08, 'timpani', midi, (0.14 + 0.3 * Math.sin((Math.PI * i) / (n - 1))) * vol, { dur: 0.25, release: 0.2 });
        }
      },
      glock(d, t, midi, dur, vol) {
        k.sample(d, t, 'glock', midi, 0.5 * vol);
      },
      // bowed. soft: slower and quieter.
      cello(d, t, midi, dur, vol, o = {}) {
        k.sample(d, t, 'cello', midi, (o.soft ? 0.3 : 0.32) * vol, { dur, attack: o.soft ? 0.12 : 0, release: o.soft ? 0.35 : 0.16 });
      },
      // plucked: cello below, violin above
      pizz(d, t, midi, dur, vol) {
        k.sample(d, t, midi < 58 ? 'cello_pizz' : 'violin_pizz', midi, 0.55 * vol);
      },
      harpsi(d, t, midi, dur, vol) {
        k.sample(d, t, 'harpsi', midi, 0.21 * vol, { dur: Math.max(dur, 0.35), release: 0.3 });
      },
      // soft: slow bow, far away
      violin(d, t, midi, dur, vol, o = {}) {
        k.sample(d, t, 'violin', midi, (o.soft ? 0.36 : 0.42) * vol, { dur, attack: o.soft ? 0.1 : 0, release: o.soft ? 0.3 : 0.12 });
      },
      // French horns. hi: softer, swelling in.
      horn(d, t, midis, dur, vol, o = {}) {
        for (const m of midis) k.sample(d, t, 'horn', m, (o.hi ? 0.11 : 0.24) * vol, { dur, attack: o.hi ? 0.15 : 0.02, release: o.hi ? 0.4 : 0.18 });
      },
    };
    v.horn.poly = true;
    return v;
  },

  ending: { applause: { people: 64, dur: 5.6, gain: 0.85, lowpass: 5200 } },
};
