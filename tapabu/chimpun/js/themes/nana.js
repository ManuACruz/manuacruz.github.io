// Theme: the lullaby (Nana). Six sleepy figures on a night-blue table, a slow song in three
// beats. Figures sleep with their eyes shut and open them on each note. Mats: house (plain),
// tree (rocking), mountain (high and slow, with echo), waves (flowing).

import { INK, MOUTH, TONGUE, cut, shape, brush, dab, sleepyEyes, mouthUnder, icon } from '../art.js?v=17';

// ---------- figures ----------
// Everybody is asleep: eyes shut while quiet (sleepyEyes), open on each note. Mouths stay
// tiny. The things (moon, star, cloud) hum a very small "o"; the animals keep their own mouth.
const CHEEK = '#f6b3c0';
// A small shut smile, shown while quiet.
const smile = (cx, y, w = 4.2) =>
  brush([[cx - w, y - w * 0.05], [cx - w * 0.6, y + w * 0.42], [cx, y + w * 0.62], [cx + w * 0.6, y + w * 0.42], [cx + w, y - w * 0.05]], 2.5, INK, 'm0');
// The little "o" of a hum, shown on a note.
const hum = (cx, y, r = 2.9) => `<g class="m1">${dab(cx, y, r, r * 1.18, 0, MOUTH)}</g>`;
// One soft pink dab on each cheek, mirrored about cx.
const cheeks = (cx, y, gap, w = 5.4, c = CHEEK) =>
  brush([[cx - gap - 3.4, y + 0.6], [cx - gap + 3.4, y - 0.4]], w, c) + brush([[cx + gap + 3.4, y + 0.6], [cx + gap - 3.4, y - 0.4]], w, c);
// The mouth of an animal with a nose (sheep, fox): a clean, straight line down from the nose
// (top: where it starts, under the nose), then the two curves of the "w", drawn from the
// middle outwards so they mirror. (cx, y): where the curves meet. On a note a small mouth
// opens under them. Draw the nose after it, so the nose sits over the top of the line.
const muzzle = (cx, y, top, k = 0.8) =>
  mouthUnder(cx, y, y + 3.1 * k, k) +
  [-1, 1].map((s) => brush([[cx, y], [cx + s * 4.5 * k, y + 3 * k], [cx + s * 8.5 * k, y - 1.5 * k]], 2.8 * k)).join('') +
  `<path d="M${cx} ${top}V${y + 0.4 * k}" fill="none" stroke="${INK}" stroke-width="${2.4 * k}" stroke-linecap="round"/>`;

// Moon: a full moon in a night cap. The cap flops over to the right and its pompom rests on
// the cheek. On the left the band ends in a soft round roll, a little wider than the head.
// Where the pieces meet, the paint runs through the outline's own points (the two ends of the
// band on the left, the two ends of the pompom) and overshoots from there, so no sliver of the
// neighbour's colour is left between a piece and the edge.
const CAP = '#7f86d6', CAP_L = '#a5aaee', CAP_D = '#5d64bb', FLEECE = '#fff9ee';
const moon = cut('moon',
  // from the left cheek, clockwise. The moon is a circle (middle 45.5, 62) and stays on it all
  // the way up to where the band begins (16.8, 48.2); no corners on this side: the band's end
  // swells out only a little, round, then runs into the cap. Then over the cap, down the
  // hanging tip to the pompom (corner), round the pompom to where it meets the cheek (corner),
  // and the chin.
  [[14.2, 66], [14.2, 59], [15.3, 53], [17.2, 47.8, 1], [15, 48.7], [13.2, 46.9], [12.6, 42.5], [13.8, 36.6], [17.5, 28], [26, 19.5], [38.5, 13],
   [53.5, 8.5], [69, 6.4], [81.5, 9.8], [89.5, 19], [92, 32], [91.5, 43], [90.5, 52.3, 1], [94.5, 56], [95.5, 62.5],
   [93, 68], [88, 71.2], [82, 70.5], [78.4, 68.1, 1], [74.5, 75.5], [68.5, 84.5], [60, 90.5], [50, 93], [39, 92.5],
   [28, 88], [19.5, 79]],
  '#fff1c4',
  // craters: one large, low on the right, one small, low on the left, one on the forehead
  shape([[58, 85.5], [61.5, 82], [67, 81.5], [71, 84.5], [70, 89], [64, 91], [59.5, 89.5]], '#f1dea0') +
  shape([[33, 86.5], [35.5, 84.5], [39, 85.5], [39.5, 88.5], [36.5, 90], [33.5, 89]], '#f1dea0') +
  shape([[48.6, 50.6], [50, 47.9], [53.5, 47], [56.6, 48.4], [57.2, 51.4], [54.6, 53.4], [50.6, 53.1]], '#f1dea0') +
  // the cap: its round part (its lower edge is hidden under the band)
  shape([[-6, 45, 1], [-6, -6, 1], [106, -6, 1], [106, 41, 1], [80, 39], [63, 35], [45, 34], [26, 36.5], [10, 42]], CAP) +
  // a stripe round it, the same curve as the band's top edge, a fixed step above it
  shape([[5, 32.4, 1], [13.8, 27.6], [26, 22], [45, 19.5], [63, 20], [84, 24, 1], [84, 28.5, 1], [63, 24.5], [45, 24], [26, 26.5],
    [13.8, 32.1], [5, 36.9, 1]], CAP_L) +
  // the band, a little askew. Its top edge runs through the outline's point at (13.8, 36.6), its
  // bottom edge through the corner at (17.2, 47.8), and both go on past the edge.
  shape([[5, 41.4, 1], [13.8, 36.6], [26, 31], [45, 28.5], [63, 29], [86, 33.3, 1], [86, 45.3, 1], [63, 41], [45, 40.5], [26, 43.5],
    [17.2, 47.8, 1], [14.5, 52, 1], [3, 56, 1]], FLEECE) +
  // the tip, flopped over in front of the band, narrowing down to the pompom, with one stripe
  // level with the middle of the band
  shape([[68.5, 0, 1], [70.3, 3.5], [74.5, 15], [77, 27], [78.2, 38], [78.6, 48], [78.6, 60, 1], [100, 60, 1], [100, 0, 1]], CAP) +
  shape([[78, 35, 1], [85, 35.7], [100, 35, 1], [100, 40.5, 1], [85, 41.2], [78.4, 40.5, 1]], CAP_L) +
  // its front edge, drawn the whole way down: it starts off the top and ends under the pompom
  brush([[70.3, 3.5], [74.5, 15], [77, 27], [78.2, 38], [78.6, 48], [78.6, 58]], 2.3, CAP_D) +
  // the pompom: a round ball over the end of the tip and the edge of the cheek. It runs
  // through the outline's two corners there and overshoots the outline between them.
  shape([[90.5, 52.3, 1], [99, 53], [101, 62.5], [97, 72], [88, 76.5], [81.5, 73.5], [78.4, 68.1, 1], [76.3, 64.8], [75.5, 60.5],
    [77, 55.8], [80.5, 52.3], [85.5, 51]], FLEECE) +
  sleepyEyes(45.5, 63.5, 13) + cheeks(45.5, 72, 19.5) +
  smile(45.5, 72.5) + hum(45.5, 74.5));

// Star: a fat, slightly tilted star with soft tips.
const star = cut('star',
  [[43, 13], [47.5, 10], [52, 12.5], [63.5, 31, 1], [85.5, 33.5], [90, 37], [89.5, 42], [74.5, 58.5, 1], [80, 81],
   [77.5, 86.5], [72.5, 87.5], [51.5, 77.5, 1], [32, 90], [27, 89.5], [24.5, 85], [26.5, 62, 1], [9.5, 47.5], [8.5, 42.5],
   [11.5, 38.5], [34, 33.5, 1]],
  '#ffd35a',
  sleepyEyes(50, 51, 9.5, 3.2) + cheeks(50, 58.5, 14.5, 4.8, '#ffb68f') +
  smile(50, 58.5, 3.6) + hum(50, 60.5, 2.7));

// Owl: the whole bird. Wings that follow the sides, a pale belly with three feather marks,
// dot eyes, a little beak that opens on a hoot.
const OWL = '#8f6fc0', OWL_D = '#7556a8', OWL_P = '#e2d4f5', OWL_M = '#b9a0e0';
const feather = (x, y, c) => brush([[x - 3.2, y - 2], [x, y + 1.7]], 2.2, c) + brush([[x + 3.2, y - 2], [x, y + 1.7]], 2.2, c);
// the outline from the right shoulder, round the bottom, up to the left shoulder
const owlLow = [[88, 51], [89, 64], [85, 77], [74, 87.5], [59, 92.5], [42, 92.5], [27, 88], [15.5, 77], [11.5, 64], [12, 51]];
const owlBody =
  shape([[3, 50], [13.5, 48.5], [21, 54], [24.5, 65], [22.5, 76], [16, 86, 1], [3, 90]], OWL_D) +
  shape([[97, 50], [86.5, 48.5], [79, 54], [75.5, 65], [77.5, 76], [84, 86, 1], [97, 90]], OWL_D) +
  shape([[34, 75], [40, 67], [50, 64.5], [60, 67], [66, 75], [65, 86], [58, 97], [42, 97], [35, 86]], OWL_P) +
  feather(43, 75.5, OWL_M) + feather(57, 75.5, OWL_M) + feather(50, 83.5, OWL_M);
// the pale face patch: two lobes, one round each eye, joined over the beak
const owlMask = shape([[50, 34], [41, 28.5], [29.5, 29], [21.5, 37], [21, 48], [28, 56], [40, 58], [50, 55], [60, 58], [72, 56], [79, 48],
  [78.5, 37], [70.5, 29], [59, 28.5]], OWL_P);
const owlFace =
  sleepyEyes(50, 44.5, 15, 3.8) +
  shape([[44.5, 51.5, 1], [50, 49.6], [55.5, 51.5, 1], [53, 57], [50, 61, 1], [47, 57]], '#f7a83a', 'm0') +
  `<g class="m1">${
    shape([[42.6, 53.2, 1], [50, 50.3], [57.4, 53.2, 1], [53.2, 60.2], [50, 63.4], [46.8, 60.2]], '#f7a83a') +
    shape([[46.5, 59.2], [50, 61.3], [53.5, 59.2], [52.8, 60.9], [50, 63.4], [47.2, 60.9]], '#e88f22') +
    shape([[45.5, 54.2], [50, 52.8], [54.5, 54.2], [52.2, 58.5], [50, 60.4], [47.8, 58.5]], MOUTH) +
    dab(50, 58.6, 1.6, 1.2, 0, TONGUE)}</g>`;

// A round head whose top corners rise into two tiny soft peaks, hardly more than a hint (the
// owner's pick of three; bigger tufts read as horns).
const owl = cut('owl',
  [[13.5, 40], [14, 30], [16, 22.5], [20.5, 18], [27.5, 21, 1], [38, 18], [50, 16.5], [62, 17.5], [72.5, 20.5, 1],
   [80, 17], [84.5, 21.5], [86, 30], [86.5, 40], ...owlLow],
  OWL,
  owlBody + owlMask + owlFace);

// Cloud: four puffs, each starting at a corner, and a flat belly.
const cloud = cut('cloud',
  [[7.5, 70], [8.5, 60], [14, 53], [21.5, 50.5], [27.5, 52.5, 1], [24, 42], [26, 30], [34, 21.5], [45, 18], [56, 20],
   [63.5, 26.5], [66.5, 35, 1], [74, 33], [83, 37.5], [88.5, 46], [88.5, 57.5, 1], [93, 63], [94, 71], [90, 79], [81, 83.5],
   [64, 85], [46, 86], [29, 84.5], [15, 80.5]],
  '#e3ecff',
  sleepyEyes(50, 64, 12.5) + cheeks(50, 72, 19.5) +
  smile(50, 72) + hum(50, 74));

// Sheep: the head. A cap of wool, ears out to the sides from under it, a small muzzle.
const sheep = cut('sheep',
  [[21, 46, 1], [12, 46.5], [5.5, 53], [7, 61], [14, 64], [22, 60.5, 1], [22.5, 71], [28, 82], [38, 90], [50, 92.5],
   [62, 90], [72, 82], [77.5, 71], [78, 61, 1], [86, 65.5], [93, 62], [94.5, 54], [88, 47.5], [79, 46.5, 1],
   [85, 39], [84, 28], [76, 22.5, 1], [73, 12.5], [61, 7], [51, 11, 1], [41, 5.5], [29, 9], [25, 18, 1], [16, 23], [14.5, 36]],
  '#dcb9a6',
  // inner ears
  shape([[20.5, 54.5, 1], [14.5, 50.5], [9.5, 54], [10, 59], [14.5, 60.5]], '#f4b9cd') +
  shape([[79.5, 54.5, 1], [86, 51.5], [90.5, 55], [89.5, 60.5], [85.5, 61.5]], '#f4b9cd') +
  // wool, with three curls on the brow
  shape([[100, 44, 1], [100, -6, 1], [0, -6, 1], [0, 44, 1], [21, 45, 1], [26, 49.5], [33, 50], [39.5, 45, 1], [45, 49.5], [55, 49.5],
    [60.5, 45, 1], [67, 50], [74, 49.5], [79, 45, 1]], '#fff6ea') +
  sleepyEyes(50, 63.5, 12.5) + cheeks(50, 72.5, 18.5) +
  muzzle(50, 83, 75) +
  shape([[44.6, 71.6], [47, 70.3], [50, 70.6], [53, 70.3], [55.4, 71.6], [54.2, 74.5], [51.6, 77], [50, 77.4], [48.4, 77], [45.8, 74.5]], '#ee7d92'));

// Fox: the head. Big ears from corner to corner, cheek fur out to a point on each side. The
// face is kept small and low in the head (more forehead, more cheek): white cheeks that start
// just under the cheek points and run down to the nose, a dark nose, eyes close together.
const fox = cut('fox',
  [[6.5, 59, 1], [11, 49], [17.5, 40, 1], [14.5, 24], [13.5, 7, 1], [27, 14.5], [40, 25.5, 1], [50, 23], [61, 25, 1], [73, 15.5],
   [87, 6, 1], [87.5, 23], [83.5, 39, 1], [89.5, 48], [93.5, 58, 1], [84, 70], [72, 81], [61, 89], [50, 92.5], [39, 89],
   [28, 81], [16, 70]],
  '#ec7f3b',
  // inner ears: the ear's own shape, set in, with a corner at each end of the root
  shape([[18, 14.5, 1], [26, 19.5], [33.5, 26.5, 1], [28, 31], [22, 34.5, 1], [19.2, 24.5]], '#6b3d26') +
  shape([[82.5, 13, 1], [82, 23.5], [79.5, 33.5, 1], [73.5, 30.5], [67.5, 26, 1], [75, 18.5]], '#6b3d26') +
  shape([[-4, 66, 1], [11, 64], [21, 62], [31, 62], [39.5, 64.5], [45.5, 69.5], [50, 75, 1], [54.5, 69.5], [60.5, 64.5], [69, 62],
    [79, 62], [89, 64], [104, 66, 1], [104, 104, 1], [-4, 104, 1]], '#fff6ea') +
  sleepyEyes(50, 56.5, 14, 3.3) +
  muzzle(50, 82.5, 75.5, 0.7) +
  shape([[44.6, 71.9], [46.95, 70.7], [50, 70.35], [53.05, 70.7], [55.4, 71.9], [54.2, 74.5], [51.75, 76.8], [50, 77.1], [48.25, 76.8], [45.8, 74.5]], INK));

// What the owner picks from (options-lab.html). The first of each list is the one in use.

// ---------- mats ----------
const wavesIcon = [36, 54, 72].map((y) => `<path d="M14 ${y} q9 -11 18 0 t18 0 t18 0 t18 0"/>`).join('');

export default {
  id: 'nana',

  figures: [
    { id: 'moon', svg: moon },
    { id: 'star', svg: star },
    { id: 'owl', svg: owl },
    { id: 'cloud', svg: cloud },
    { id: 'sheep', svg: sheep },
    { id: 'fox', svg: fox },
  ],

  mats: [
    { id: 'house', color: '#e9a85a', deep: '#b0733a',
      icon: icon(`<path d="M50 14 L88 46 H76 V84 H24 V46 H12 Z" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><rect x="41" y="54" width="18" height="18" rx="3" fill="#ffd35a"/>`) },
    { id: 'tree', color: '#6fb08d', deep: '#467f63',
      icon: icon(`<path d="M50 10 L72 40 H62 L80 66 H56 V88 H44 V66 H20 L38 40 H28 Z" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`) },
    { id: 'mountain', color: '#8087d9', deep: '#555cae', echo: 0.5, rev: 0.55,
      icon: icon(`<path d="M8 82 L38 28 L52 52 L64 36 L92 82 Z" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`) },
    { id: 'waves', color: '#5bacc8', deep: '#37809c',
      icon: `<svg class="icon" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round">${wavesIcon}</svg>` },
  ],

  look: {
    page: '#262452',
    table: 'linear-gradient(180deg, #3a3880, #29275c)',
    trayA: '#232154', trayB: '#1b1946', trayEdge: '#15133a',
    slot: 'rgba(0, 0, 0, .26)',
    veil: 'rgba(12, 10, 45, .55)',
    play: '#8c93e6', playDeep: '#5c63b8',
    glow: 0.14,
  },

  celebrate: {
    shape: 'star', count: 60, fall: 0.13, hop: 0.16,
    colors: ['#ffe9a3', '#ffffff', '#ffd35a', '#cfd6ff'],
  },

  song: {
    bpm: 72, stepsPerBeat: 4, beatsPerBar: 3, swing: 0, echoSteps: 4,
    room: { len: 2.2, level: 0.7 },
    prog: [
      { mel: 55, bass: 43, min: false }, // G
      { mel: 60, bass: 48, min: false }, // C
      { mel: 55, bass: 43, min: false }, // G
      { mel: 62, bass: 50, min: false }, // D
      { mel: 64, bass: 52, min: true },  // Em
      { mel: 60, bass: 48, min: false }, // C
      { mel: 62, bass: 50, min: false }, // D
      { mel: 55, bass: 43, min: false }, // G
    ],
  },

  // Sounds only this theme has. k is the engine's kit of building blocks.
  voices: (k) => {
    const v = {
      // a soft heartbeat
      thump(d, t, vol) {
        k.tone(d, 'sine', 100, t, 0.6 * vol, 0.3, 0.012, 58, 0.12);
        k.tone(d, 'triangle', 150, t, 0.16 * vol, 0.16, 0.012, 85, 0.1);
      },
      shh(d, t, vol) {
        k.noise(d, t, 0.22 * vol, 0.32, 'bandpass', 2600, 0.6, 0.08);
      },
      // a long breath of wind
      wind(d, t, vol) {
        k.noise(d, t, 0.35 * vol, 1.5, 'bandpass', 650, 0.9, 0.7);
      },
      drop(d, t, vol) {
        const f = 1100 + k.random() * 800;
        k.tone(d, 'sine', f, t, 0.2 * vol, 0.08, 0.003, f * 1.5, 0.05);
      },
      // an owl's "hoo": scoops up into the note and sags at the end
      hoo(d, t, midi, dur, vol) {
        const f = k.mtof(midi);
        const len = Math.max(0.16, dur);
        const end = k.heldEnd(t, 0.05, len, 0.14);
        const g = k.held(d, t, 0.05, 0.28 * vol, len, 0.14, 0.7);
        const h = k.gainNode(0.3);
        h.connect(g);
        for (const [o, m] of [[k.osc('sine', f * 0.86, t, end, g, f, 0.07), 1], [k.osc('sine', f * 1.72, t, end, h, f * 2, 0.07), 2]]) {
          o.frequency.setValueAtTime(f * m, t + len * 0.6);
          o.frequency.linearRampToValueAtTime(f * m * 0.94, t + len + 0.1);
        }
        k.noise(d, t, 0.03 * vol, len, 'lowpass', 900, 0.5, 0.04);
      },
      harp(d, t, midi, dur, vol) {
        const f = k.mtof(midi);
        const dec = Math.min(1.5, 0.95 * Math.pow(260 / f, 0.3));
        k.tone(d, 'triangle', f, t, 0.42 * vol, dec, 0.004);
        k.tone(d, 'sine', f * 2, t, 0.1 * vol, dec * 0.4, 0.004);
        k.tone(d, 'sine', f * 3, t, 0.04 * vol, 0.14, 0.003);
      },
      musicbox(d, t, midi, dur, vol) {
        const f = k.mtof(midi);
        k.tone(d, 'sine', f, t, 0.3 * vol, 1.0, 0.002);
        k.tone(d, 'sine', f * 2, t, 0.08 * vol, 0.5, 0.002);
        k.tone(d, 'sine', f * 6.27, t, 0.03 * vol, 0.07, 0.001);
      },
      // a hummed "oo"
      ooh(d, t, midi, dur, vol) {
        const f = k.mtof(midi);
        const a = 0.12, rel = 0.3;
        const end = k.heldEnd(t, a, dur, rel);
        const g = k.held(d, t, a, 0.1 * vol, dur, rel, 0.9);
        const lp = k.filter('lowpass', 1100, 0.7);
        lp.connect(g);
        const main = k.osc('sine', f, t, end, g);
        const body = k.osc('triangle', f, t, end, lp);
        k.vibrato(main, f, t, end, 4.6, 0.005, 0.45);
        k.vibrato(body, f, t, end, 4.6, 0.005, 0.45);
      },
      // a soft chord. Short ones swell less; hi is brighter.
      warm(d, t, midis, dur, vol, o = {}) {
        const short = dur < 0.5;
        const a = short ? 0.05 : 0.3, rel = short ? 0.35 : 0.6;
        const end = k.heldEnd(t, a, dur, rel);
        const g = k.held(d, t, a, (short ? 0.12 : 0.07) * vol, dur, rel, 0.9);
        const lp = k.filter('lowpass', o.hi ? 2400 : 1200, 0.4);
        lp.connect(g);
        for (const m of midis) for (const det of [-5, 5]) k.osc('triangle', k.mtof(m), t, end, lp).detune.value = det;
      },
    };
    v.warm.poly = true;
    return v;
  },

  parts: {
    // pulse: heartbeat, hush, wind and rain
    cloud: {
      rev: 0.15,
      hits: { h: ['thump'], q: ['thump', null, 0.6], s: ['shh'], W: ['wind'], d: ['drop'] },
      mats: [
        [['h...s...s...']],
        [['h...s.q.s...']],
        [['W...........', '......d...d.'], ['W...........', '....d.....d.']],
        [['h...........', '..d.ddd.d.dd'], ['h...........', 'd.dd..d.ddd.']],
      ],
      hello: [['h', 0], ['s', 0.2]],
    },
    // shimmer: twinkles
    star: {
      rev: 0.35, root: 'mel',
      mats: [
        { voice: 'glock', oct: 1, bars: ['5.......3...', '5.......7...'] },
        { voice: 'glock', oct: 1, bars: ['..5...7...5.', '..7...5...3.'] },
        { voice: 'glock', oct: 1, bars: ['7...........', '....8.......', '5...........', '........7...'] },
        { voice: 'glock', oct: 1, vel: 0.8, bars: ['5.7.8.7.5.7.', '5.7.8.9.8.7.'] },
      ],
      hello: { voice: 'glock', oct: 1, notes: [[5, 0, 0.3], [7, 0.12, 0.3]] },
    },
    // bass: hoots
    owl: {
      rev: 0.25, root: 'bass',
      mats: [
        { voice: 'hoo', oct: 1, bars: ['0---........'] },
        { voice: 'hoo', oct: 1, bars: ['0-..0---....'] },
        { voice: 'hoo', oct: 2, bars: ['0-----......'] },
        { voice: 'hoo', oct: 1, bars: ['0-..3-..5-..'] },
      ],
      hello: { voice: 'hoo', oct: 1, notes: [[0, 0, 0.16], [0, 0.26, 0.4]] },
    },
    // harmony: soft chords
    fox: {
      rev: 0.3, root: 'mel',
      mats: [
        { voice: 'warm', chord: [0, 2, 3], gate: 0.97, bars: ['0-----------'] },
        { voice: 'warm', chord: [0, 2, 3], bars: ['....0-..0-..'] },
        { voice: 'warm', chord: [0, 2, 3], gate: 0.97, oct: 1, opt: { hi: true }, bars: ['0-----------'] },
        { voice: 'warm', chord: [0, 2, 3], bars: ['0---0---0---'] },
      ],
      hello: { voice: 'warm', chord: [0, 2, 3], vel: 1, notes: [[0, 0, 0.4]] },
    },
    // pattern: harp and music box
    sheep: {
      rev: 0.3, root: 'mel',
      mats: [
        { voice: 'harp', bars: ['0...2...3...', '0...3...2...'] },
        { voice: 'harp', bars: ['0.....3.5...', '0.....2.3...'] },
        { voice: 'musicbox', oct: 1, bars: ['5.......3...', '7.......5...'] },
        { voice: 'harp', bars: ['0.2.3.5.3.2.', '0.2.3.5.7.5.'] },
      ],
      hello: { voice: 'harp', oct: 1, notes: [[0, 0, 0.3], [2, 0.12, 0.3], [3, 0.24, 0.3]] },
    },
    // melody: the moon hums
    moon: {
      rev: 0.35, root: 'mel',
      mats: [
        { voice: 'ooh', oct: 1, bars: ['2-------3---', '5-------4---', '3-------2---', '0-----------'] },
        { voice: 'ooh', oct: 1, bars: ['2-----3-5---', '4-----3-2---', '2-----3-5---', '3-----------'] },
        { voice: 'ooh', oct: 1, bars: ['5-----------', '4-----------', '7-----------', '5-----------'] },
        { voice: 'ooh', oct: 1, bars: ['2---3---5---', '4---3---2---', '2---3---4---', '5-------....'] },
      ],
      hello: { voice: 'ooh', oct: 1, notes: [[3, 0, 0.35]] },
    },
  },

  tok: { voice: 'musicbox', vel: 0.6, notes: [67, 69, 71, 74, 76, 79, 81, 83, 86, 88] },
  chime: { voice: 'musicbox', vel: 0.8, gap: 0.16, notes: [79, 83, 86] },

  // A rising harp chord, then a small, quiet audience.
  ending: {
    applause: { people: 16, dur: 4.2, gain: 0.65, lowpass: 3200 },
    play(V, d, t) {
      [55, 59, 62, 67, 71].forEach((m, i) => V.harp(d, t + i * 0.13, m, 0.5, 0.8));
      const t2 = t + 0.65;
      [79, 83, 86].forEach((m, i) => V.glock(d, t2 + i * 0.05, m, 0.5, 0.7));
      V.thump(d, t2, 0.7);
      return t2;
    },
  },
};
