// Theme: classical (Tutti). A little chamber orchestra on a cream table plays real pieces with
// recorded instruments: Beethoven, Mozart and Vivaldi take turns, one piece per song. The
// robin's violin plays the tune note for note and the peacock's glockenspiel picks out its
// main notes; the others accompany on the piece's own chords. Mats: laurel (as written),
// fountain (plucked), candle (soft, with echo), top hat (fast: repeated notes and running figures).
// The mouse, the robin and the top hat keep the ids `woodpecker`, `cricket` and `fan`: the
// recorded music is keyed to them.

import { INK, TONGUE, MOUTH, cut, shape, brush, dab, eyes, mouthSings, icon } from '../art.js?v=16';

// ---------- figures ----------
// Hand-cut tokens (tools/art/STYLE.md): a rough sawn outline, organic paint inside it, a tidy
// mirrored face with plain dot eyes.
const PINK = '#f4b9cd';
const CHEEK = '#f6b3c0';
const NOSE = '#ee7d92';
const BEAK = '#f7a83a';
const BEAK_D = '#e88f22';

// The same points on the other side of the face.
const flip = (pts, cx = 50) => pts.map(([x, y, c]) => [2 * cx - x, y, c]);
// A painted piece and its mirror image.
const both = (pts, c) => shape(pts, c) + shape(flip(pts), c);

// A beak seen from the front, as on the band's bird: shut while quiet, and on a note an open
// rim with the mouth inside it. (cx, y): the middle of its top edge. k: size.
function beak(cx, y, k = 1, top = BEAK, low = BEAK_D) {
  const at = (pts) => pts.map(([px, py, c]) => [cx + px * k, y + py * k, c]);
  return shape(at([[-9.5, 0, 1], [0, -3.4], [9.5, 0, 1], [5, 5.6], [0, 10.5, 1], [-5, 5.6]]), top, 'm0') +
    `<g class="m1">${shape(at([[-10.5, 0, 1], [0, -4.2], [10.5, 0, 1], [4.5, 10], [0, 14.5], [-4.5, 10]]), top)}${
      shape(at([[-5, 8.5], [0, 11.5], [5, 8.5], [4, 10.8], [0, 14.5], [-4, 10.8]]), low)}${
      shape(at([[-6.5, 1.3], [0, -0.6], [6.5, 1.3], [3.2, 7.5], [0, 10.2], [-3.2, 7.5]]), MOUTH)}${
      dab(cx, y + 7.6 * k, 2.2 * k, 1.6 * k, 0, TONGUE)}</g>`;
}

// The id stays "woodpecker" (the recorded music is keyed to it): it is drawn as a mouse.
// The head is the one it had when it was a face alone, a little smaller (drawn in the old
// coordinates and set down with hd); a small round body under it, a pale front, pink feet, and
// a pink tail curling up at its right.
const HD = 0.74, MX = 44; // MX: the middle of the mouse; the tail takes the room at its right
const hd = (pts) => pts.map(([x, y, c]) => [MX + HD * (x - 50), 6 + HD * (y - 6), c]);
const hy = (y) => 6 + HD * (y - 6);
const MOUSE = '#b9b2be', TAIL_PINK = '#eda3bb';
const FOOT = [[31, 93.5], [35.5, 90.5], [41.5, 92], [42.5, 100], [30, 100]];
const woodpecker = cut('woodpecker',
  // from the left of the neck, clockwise: the head (each big round ear starts at a corner and
  // ends in one), the body's right side, the tail (out, up, round its tip and back under), the
  // body's underside and left side
  [[29.5, 64.5, 1], ...hd([[23, 81], [16, 70], [15, 58], [19, 47, 1], [9, 38], [6.5, 25], [12, 13], [24, 7], [36, 11], [42, 22], [41, 33, 1], [50, 31],
   [59, 32.5, 1], [58, 21], [64, 10], [76, 6], [88, 11], [93.5, 23], [91, 37], [81, 46, 1], [85, 57], [84, 69], [77, 81]]), [58.5, 64.5, 1],
   [61.5, 70], [63.5, 78], [63.2, 87, 1], [68, 89.8], [73.5, 89.6], [77.5, 86], [79, 80], [81, 73.5], [84.5, 68.5], [88.5, 67.5], [90.5, 70.5], [89.5, 74.5],
   [86.5, 77.5], [85.5, 83], [83, 89.5], [77.5, 94], [70.5, 95.3], [63, 94.4], [56, 93.8], [44, 95], [33, 93.5], [26.5, 88], [24.5, 79], [26.5, 70]],
  MOUSE,
  // the tail: pink over everything at the right, then the body's own round painted back over it,
  // so the two meet along the body's edge
  shape([[60.5, 72, 1], [72, 64, 1], [104, 64, 1], [104, 104, 1], [60.5, 104, 1]], TAIL_PINK) +
  shape([[44, 60], [56, 62], [62, 69.5], [63.8, 78], [62.6, 86], [58, 93], [51, 100], [37, 100], [27, 96], [20, 80], [22, 66], [32, 60]], MOUSE) +
  // the pale front, down to the edge
  shape([[44, 70], [50.5, 71.5], [54.5, 77], [55, 86], [52, 100], [36, 100], [33, 86], [33.5, 77], [37.5, 71.5]], '#f1ecf1') +
  // feet
  shape(FOOT, TAIL_PINK) + shape(flip(FOOT, MX), TAIL_PINK) +
  // inner ears: the ear's shape, set in, narrow at the root
  shape(hd([[29, 38.5, 1], [20, 34.5], [13.5, 28.5], [12.5, 20.5], [17, 14], [25, 12.5], [32.5, 16], [36, 23.5], [34.5, 31.5]]), PINK) +
  shape(hd([[70.5, 38, 1], [65.5, 31], [63.5, 22.5], [67.5, 15], [76, 11.5], [84.5, 14.5], [88, 23], [86.5, 31.5], [80, 35.5]]), PINK) +
  // muzzle
  shape(hd([[35, 73], [40, 66], [50, 64], [60, 66], [65, 73], [60, 82], [50, 85], [40, 82]]), '#f1ecf1') +
  eyes(MX, hy(56), 15 * HD, 3.6 * 0.84) +
  mouthSings(MX, hy(74.5), 0.78) +
  shape(hd([[46, 66.5], [50, 65.3], [54, 66.5], [52, 70], [48, 70]]), NOSE) +   // nose, over the line
  [[[32, 71.5], [25.5, 69.8], [19.5, 70.6]], [[32, 75.5], [26, 76.8], [20.5, 79.2]]]
    .map((w) => brush(hd(w), 1.5, '#7d7486') + brush(hd(flip(w)), 1.5, '#7d7486')).join(''));

// One tail feather's "eye": a drop that points back at the root of the tail, gold, then blue,
// then a dark dot.
const TAIL = [50, 62];
function featherEye(x, y, k = 1) {
  const a = Math.atan2(TAIL[1] - y, TAIL[0] - x), co = Math.cos(a), si = Math.sin(a);
  const at = (pts) => pts.map(([px, py, c]) => [x + (px * co - py * si) * k, y + (px * si + py * co) * k, c]);
  return shape(at([[-9, 0.4], [-6.5, -6.4], [0.5, -7.6], [7, -4.4], [13, 0.4, 1], [6.5, 4.8], [0.5, 7.2], [-6.2, 6.2]]), '#f6cf5a') +
    shape(at([[-5.8, 0.3], [-3.8, -3.9], [0.8, -4.5], [4.8, -2.2], [7, 0.4], [4.4, 2.8], [0.6, 4.2], [-3.8, 3.7]]), '#3f7fe0') +
    dab(...at([[-1.2, 0]])[0].slice(0, 2), 2.5 * k, 2.1 * k, (a * 180) / Math.PI, '#27407f');
}
const FEATHERS = [[17.5, 55.5], [27, 33.5], [50, 19.5], [73, 33], [82.5, 55]];
const peacock = cut('peacock',
  // the open tail: five big rounded feathers with a corner between each two, then the breast
  [[9.5, 65.5], [6.3, 55], [10.5, 45.5], [17.5, 42.5, 1], [13.5, 34], [18.5, 24.5], [28.5, 20], [35.5, 23, 1], [39, 13], [49.5, 8.5],
   [60.5, 12], [64.5, 22, 1], [71.5, 19.5], [81.5, 23.5], [86.5, 33], [82.5, 42, 1], [89.5, 44.5], [94, 54], [90.5, 64.5], [80, 70.5],
   [67.5, 72.5, 1], [75.5, 81], [70.5, 90], [60, 94.5], [50, 95.5], [39, 94.5], [29, 90], [24.5, 81.5], [32.5, 73, 1], [20, 71.5]],
  '#4fb59a',
  FEATHERS.map(([x, y]) => brush([[50, 66], [(50 + x) / 2, (66 + y) / 2 - 1], [x, y]], 3, '#2f8f74')).join('') +
  FEATHERS.map(([x, y], i) => featherEye(x, y, i === 2 ? 0.88 : 1)).join('') +
  // crest
  brush([[47.5, 50], [45.5, 43.5]], 2.6, '#2c5fb8') + brush([[50, 49], [50, 42]], 2.6, '#2c5fb8') + brush([[52.5, 50], [54.5, 43.5]], 2.6, '#2c5fb8') +
  dab(45.2, 42.6, 2.1, 2.1, 0, '#f6cf5a') + dab(50, 40.8, 2.1, 2.1, 0, '#f6cf5a') + dab(54.8, 42.6, 2.1, 2.1, 0, '#f6cf5a') +
  // head and breast, down to the edge
  shape([[50, 47.5], [59, 50], [63.5, 58], [62, 66], [68, 73], [82, 82], [80, 100], [20, 100], [18, 82], [32, 73.5], [38, 66],
    [36.5, 58], [41, 50]], '#4a86dd') +
  eyes(50, 59, 7.5, 3) +
  beak(50, 65.5, 0.7));

const penguin = cut('penguin',
  // from the top of the head, clockwise; each flipper ends in a corner against the body
  [[50, 6], [62, 8], [73, 15], [79, 26], [82, 38], [87, 49], [93, 61], [94, 72], [88, 78], [82, 73, 1], [82, 83], [75, 91],
   [63, 95], [50, 96], [37, 95], [25, 91], [18, 84], [17, 75, 1], [11, 80], [6.5, 74], [7, 62], [13, 49], [18, 37], [21, 25],
   [28, 14], [39, 8]],
  '#3d4259',
  // flippers: a darker leaf whose outer edge is the body's edge
  shape([[15, 45], [4, 60], [2, 76], [11, 84], [18, 76], [22, 62], [20, 51]], '#2c3044') +
  shape([[85, 44], [96, 59], [98, 74], [88, 82], [81, 74], [78, 61], [80, 50]], '#2c3044') +
  // white face and front, down to the edge
  shape([[50, 31], [59, 25], [68, 28], [72, 38], [69, 50], [73, 63], [75, 77], [70, 93], [50, 100], [30, 93], [25, 77], [27, 63],
    [31, 50], [28, 38], [32, 28], [41, 25]], '#fffaf0') +
  // feet
  both([[29, 91], [36, 87.5], [45, 89.5], [46, 100], [28, 100]], BEAK) +
  // bow tie
  both([[49.5, 64.5], [39.5, 59, 1], [38, 65.5], [40, 72, 1], [49.5, 67.5]], '#dc4b5e') +
  shape([[46.5, 63.5], [50, 62.5], [53.5, 63.5], [54, 68.5], [50, 69.5], [46, 68.5]], '#b5364a') +
  brush([[29, 50], [35.5, 50.6]], 4.6, CHEEK) + brush(flip([[29, 50], [35.5, 50.6]]), 4.6, CHEEK) +
  eyes(50, 40, 11) +
  beak(50, 46, 0.8));

const hedgehog = cut('hedgehog',
  // seven sawn spikes (a corner in every valley), then the chin
  [[7, 71], [15, 57, 1], [6.5, 43], [20.5, 35, 1], [22, 19], [38, 22.5, 1], [48, 8.5], [62, 21, 1], [78, 18.5], [80, 35.5, 1],
   [94, 44], [85.5, 58, 1], [93, 72], [83, 80, 1], [76, 88], [64, 94], [50, 96], [36, 94], [24, 88], [17, 80, 1]],
  '#9c6b46',
  // one quill line down each spike
  [[[12, 70], [21, 67.5]], [[12, 45], [19.5, 47.5]], [[25.5, 24], [32, 34]], [[48.3, 15], [48.8, 29]], [[74.5, 23.5], [68, 34]],
   [[88.5, 46], [80.5, 48.5]], [[88, 70.5], [79, 68]]].map((q) => brush(q, 2.8, '#74492d')).join('') +
  // ears, tucked behind the face
  both([[20, 55], [21.5, 46.5], [28, 43], [34.5, 46.5], [35, 55], [27, 59]], '#e2a67f') +
  // face, down to the edge
  shape([[23, 69], [26.5, 56], [36, 47.5], [50, 45], [64, 47.5], [73.5, 56], [77, 69], [75, 81], [67, 92], [58, 100], [42, 100], [33, 92], [25, 81]], '#f8e3c2') +
  brush([[28.5, 75], [35.5, 76]], 5, CHEEK) + brush(flip([[28.5, 75], [35.5, 76]]), 5, CHEEK) +
  eyes(50, 64, 13) +
  mouthSings(50, 79.5) +
  shape([[45.2, 71.2], [50, 69.6], [54.8, 71.2], [53.2, 75.4], [50, 76.6], [46.8, 75.4]], INK));   // nose, over the line

// The id stays "cricket" (the recorded music is keyed to it): it is drawn as a robin.
const cricket = cut('cricket',
  // a round little bird from the front; each wing ends in a corner against the body
  [[9, 67], [11, 55], [16, 43], [22, 31], [32, 20.5], [45, 14.5], [58, 14.5], [70, 19.5], [79.5, 29], [85, 41], [89, 53], [92, 66],
   [90, 76], [84, 80, 1], [80, 87], [68, 93], [50, 95], [32, 93], [20, 87], [15, 80, 1], [10, 76]],
  '#a57650',
  // pale belly, down to the edge
  shape([[22, 70], [35, 62], [50, 60], [65, 62], [78, 70], [81, 86], [68, 100], [32, 100], [19, 86]], '#f8eedb') +
  // the red face and breast: narrow round the eyes, wide over the chest
  shape([[50, 25], [61, 27.5], [69, 34], [72.5, 44], [75.5, 55], [76, 66], [69, 74.5], [58, 78.5], [50, 79.5], [42, 78.5], [31, 74.5],
    [24, 66], [24.5, 55], [27.5, 44], [31, 34], [39, 27.5]], '#ee7b47') +
  // wings: a darker leaf whose outer edge is the body's edge
  shape([[15, 47], [4, 58], [2, 72], [10, 84], [19, 78], [25, 66], [23, 54]], '#7f5638') +
  shape([[85, 46], [96, 57], [98, 72], [89, 84], [81, 78], [75, 66], [77, 53]], '#7f5638') +
  eyes(50, 45, 13.5) +
  beak(50, 52, 0.9, '#ffd466', '#f2b23c'));

const snail = cut('snail',
  // the body from the side, looking left, with the head turned a little towards us: the neck
  // up at the front, two short feelers set apart, the shell, the tail
  [[6.5, 86], [6, 73], [7, 62], [8.5, 55], [6, 48.5], [5.8, 42], [9, 37.5], [14.5, 38], [17.5, 42.5], [18.5, 47.5], [22, 50],
   [25, 44.5], [27.5, 37.5], [32.5, 33], [38.5, 33.5, 1], [46, 23], [57, 14], [70, 10.5], [82, 14], [90, 24], [94, 38],
   [93, 53], [88.5, 66], [84.5, 73, 1], [90, 79], [95, 89.5, 1], [86, 95], [68, 96.5], [45, 96], [24, 96.5], [12, 94]],
  '#f6dc8e',
  // the shell, sitting on the foot
  shape([[35.5, 55], [36.8, 41], [44, 23], [57, 11], [71, 6], [84, 10], [93, 21], [98, 37], [97, 54], [92, 68], [86, 76],
    [76, 80.5], [62, 81.5], [48, 78.5], [39.5, 70]], '#ef9468') +
  // one spiral, from the middle out to where the shell opens
  brush([[62, 44.6], [62.8, 39.8], [68.3, 38], [73.5, 44.5], [71.1, 55], [60.6, 58.7], [51.3, 48.5], [53.8, 31.6], [68.7, 24.2],
    [83.2, 36.6], [82.2, 60], [63.8, 71.8], [44.5, 61]], 7, '#c7623c') +
  // the near feeler and the head, turned towards us, sit in front of the shell
  shape([[22.5, 52], [25, 44.5], [27.5, 37.5], [32.5, 32.5], [38.5, 33], [41.5, 38.5], [39.5, 45], [36, 50], [33, 55]], '#f6dc8e') +
  shape([[22, 50], [33, 50.5], [40.5, 56], [44, 66], [42, 77], [34, 85], [20, 88], [8, 84], [4, 70], [6, 56]], '#f6dc8e') +
  // the face: the far eye and cheek a touch smaller than the near ones
  brush([[7.8, 72.6], [11.6, 73]], 3.8, CHEEK) + brush([[39.5, 74.4], [33, 74]], 5, CHEEK) +
  dab(13, 64, 3, 3.7, -6) + dab(28.5, 64.5, 3.8, 4.6, 6) +
  brush([[16, 72.8], [18, 75.4], [20.4, 76.2], [22.8, 75.4], [24.8, 72.8]], 2.7, INK, 'm0') +
  `<g class="m1">${shape([[16, 73.2], [20.4, 71.6], [24.8, 73.2], [25, 77.6], [20.5, 80.8], [16, 77.8]], MOUTH)}${dab(20.5, 78.6, 2.4, 1.6, 0, TONGUE)}</g>`);

// ---------- mats ----------
// One bold white silhouette each (tools/art/STYLE.md): a laurel wreath, a fountain, a candle
// and a top hat.
const turn = (pts, x, y, deg) => {
  const a = (deg * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a);
  return pts.map(([px, py, c]) => [x + px * co - py * si, y + px * si + py * co, c]);
};
// A laurel leaf: round at its base, pointed at its tip. Four up each side of the wreath.
const leafAt = (deg, L = 25, W = 13) => {
  const a = (deg * Math.PI) / 180;
  return turn([[-L / 2, 0.4], [-L * 0.3, -W * 0.46], [L * 0.06, -W * 0.5], [L / 2, 0, 1], [L * 0.08, W * 0.5], [-L * 0.28, W * 0.44]],
    50 + Math.cos(a) * 29, 50 + Math.sin(a) * 29, deg + 68);
};
const laurelIcon = icon([113, 150, 188, 226].map((deg) => shape(leafAt(deg), '#fff') + shape(flip(leafAt(deg)), '#fff')).join(''));

const fountainIcon = icon(
  shape([[12, 68, 1], [88, 68, 1], [84, 79], [70, 87], [50, 89], [30, 87], [16, 79]], '#fff') +
  `<rect x="45" y="48" width="10" height="24"/>` +
  shape([[31, 45, 1], [69, 45, 1], [65, 52], [50, 55.5], [35, 52]], '#fff') +
  `<path d="M50 45 C50 13 27 11 21.5 37 M50 45 C50 13 73 11 78.5 37" stroke="#fff" stroke-width="8.5" stroke-linecap="round" fill="none"/>`);

const candleIcon = icon(
  shape([[51, 8, 1], [57.5, 18], [60, 27], [56.5, 35], [50, 37.5], [43.5, 35], [40, 27], [43.5, 17.5]], '#ffd35a') +
  `<rect x="38.5" y="43" width="23" height="40" rx="4"/><ellipse cx="50" cy="85" rx="24" ry="6.5"/>`);

// The id stays "fan" (the recorded music is keyed to it): the picture is a top hat. c: the
// mat's colour, for the ribbon.
const hatIcon = (c) => icon(`<g transform="rotate(-9 50 50) translate(0 4)">${
  shape([[28.5, 20, 1], [50, 17.5], [71.5, 20, 1], [67.5, 42], [68.5, 66, 1], [31.5, 66, 1], [32.5, 42]], '#fff')}${
  shape([[11, 67], [16, 61], [50, 63.5], [84, 61], [89, 67], [84, 73.5], [50, 76], [16, 73.5]], '#fff')}${
  `<rect x="30" y="43.5" width="40" height="8.5" fill="${c}"/>`}</g>`);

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
    { id: 'laurel', color: '#86b86b', deep: '#5d9044', icon: laurelIcon },
    { id: 'fountain', color: '#74b9e6', deep: '#4a8fc0', icon: fountainIcon },
    { id: 'candle', color: '#9484d6', deep: '#6a5aae', echo: 0.35, rev: 0.6, icon: candleIcon },
    { id: 'fan', color: '#ee8fa6', deep: '#c9647d', icon: hatIcon('#ee8fa6') },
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
