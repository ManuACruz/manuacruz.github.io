// Theme: salsa (Chachachá). Six tropical animals on a turquoise table play two songs made up
// for this game, in turn, with recorded instruments. The parrot's trumpet plays the tune note
// for note, in its middle register; the sloth's piano plays each song's own riff (the
// sloth and the jaguar cub keep the ids `toucan` and `pelican`: the recorded music is keyed to them). One bar
// holds a whole 2-3 clave (a step is an eighth note), so every pattern stays lined up with it;
// the chord changes twice a bar. Mats: palm (as written), pineapple (cha-cha-chá), shell
// (bolero, soft, with echo), chili (mambo, with the piano montuno and the bass tumbao).

import { INK, TONGUE, MOUTH, cut, shape, blob, brush, dab, eyes, mouthSings, mouthUnder, icon } from '../art.js?v=16';

// ---------- figures ----------
// Hand-cut tokens (tools/art/STYLE.md). Outlines are rough and lopsided; faces are mirrored
// about their own middle.
const flip = (pts) => pts.map(([x, y, c]) => [100 - x, y, c]);
// Points drawn about (0, 0), made k times bigger, turned rot degrees and set down at (cx, cy).
const place = (pts, cx, cy, k = 1, rot = 0) => {
  const a = (rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y, corner]) => [cx + k * (x * c - y * s), cy + k * (x * s + y * c), corner]);
};
// The same points turned rot degrees about (cx, cy).
const turn = (pts, cx, cy, rot) => place(pts.map(([x, y, c]) => [x - cx, y - cy, c]), cx, cy, 1, rot);
// A patch of paint and its mirror image.
const both = (pts, c) => shape(pts, c) + shape(flip(pts), c);
// A brush stroke and its mirror image.
const strokes = (pts, w, c) => brush(pts, w, c) + brush(flip(pts), w, c);
// A plain smile, for a face with no muzzle. (cx, y): its lowest point. w: half its width.
// k: how heavy the line and how big the mouth. While the token sings a small mouth opens
// under the line. The stroke is laid once each way, so both ends come out alike.
const smile = (cx, y, w = 9, c = INK, k = 1) => {
  const pts = [[cx - w, y - w * 0.4], [cx - w * 0.5, y - w * 0.1], [cx, y], [cx + w * 0.5, y - w * 0.1], [cx + w, y - w * 0.4]];
  return mouthUnder(cx, y - 0.6 * k, y + 0.3 * k, k) + brush(pts, 2.8 * k, c) + brush([...pts].reverse(), 2.8 * k, c);
};
// The singing mouth on its own: a small round "o", red inside, the tongue at the bottom
// (class m1). (cx, y): its middle. r: about its radius.
const oh = (cx, y, r = 4.4) =>
  `<g class="m1">${shape([[cx - r * 0.96, y - r * 0.08], [cx - r * 0.64, y - r * 0.86], [cx, y - r * 1.04], [cx + r * 0.64, y - r * 0.86],
    [cx + r * 0.96, y - r * 0.08], [cx + r * 0.72, y + r * 0.82], [cx, y + r * 1.08], [cx - r * 0.72, y + r * 0.82]], MOUTH)}${
    shape([[cx - r * 0.56, y + r * 0.62], [cx, y + r * 0.36], [cx + r * 0.56, y + r * 0.62], [cx + r * 0.4, y + r * 0.92], [cx, y + r * 1.0], [cx - r * 0.4, y + r * 0.92]], TONGUE)}</g>`;
// A smile while quiet (class m0) that becomes a round "o" while singing. (cx, y): the
// smile's lowest point. w: half its width. r: the size of the "o".
const smileOh = (cx, y, w = 9, r = 4.4, c = INK) => {
  const pts = [[cx - w, y - w * 0.4], [cx - w * 0.5, y - w * 0.1], [cx, y], [cx + w * 0.5, y - w * 0.1], [cx + w, y - w * 0.4]];
  return brush(pts, 2.8, c, 'm0') + brush([...pts].reverse(), 2.8, c, 'm0') + oh(cx, y - w * 0.15, r);
};

const PINK = '#f4b9cd';

// The monkey's face alone: the head and its two ears, filling the token. The face is the one
// the sitting monkey had, made bigger (drawn in the old coordinates and set down with mk).
const BROWN = '#9c6840', FACE = '#f4d8ae', EAR = '#e6b48a';
const MK = 1.18;
const mk = (pts) => pts.map(([x, y, c]) => [50 + MK * (x - 44.25), 50 + MK * (y - 36), c]);
const mkAt = (x, y) => mk([[x, y]])[0].slice(0, 2);
const monkey = cut('monkey',
  // from the chin, clockwise: left jaw, left ear, the top of the head, right ear, right jaw
  mk([[44.5, 63.5], [35, 61.5], [26, 57], [20.5, 49, 1], [13, 49.5], [8.5, 42.5], [10, 34], [16, 30.5],
   [20, 33, 1], [21.5, 22], [29, 13.5], [41, 9], [53, 9.5], [63, 15.5], [68, 25], [68.5, 32, 1], [73, 29.5], [79, 33.5],
   [80, 41.5], [76, 48], [69, 48.5, 1], [63.5, 56.5], [54.5, 61.5]]),
  BROWN,
  // inner ears: the ear's shape, set in, coming to a point at the root
  shape(mk([[19.5, 40.5, 1], [17, 34.5], [13.5, 35.5], [12, 41], [13.5, 45.5], [17, 46.5]]), EAR) +
  shape(mk([[69.5, 40.5, 1], [72, 33.5], [75.5, 35], [77, 40.5], [75.5, 45], [72, 46]]), EAR) +
  // the pale face, with the fur coming down to a point between the eyes
  shape(mk([[44, 26, 1], [51, 21], [58.5, 21.5], [63.5, 28], [64.5, 38], [62.5, 47], [56, 54.5], [44, 57], [32, 54.5], [25.5, 47],
    [23.5, 38], [24.5, 28], [29.5, 21.5], [37, 21]]), FACE) +
  // cheeks
  brush(mk([[28.5, 46.5], [33.5, 47.5]]), 4 * MK, PINK) + brush(mk([[59.5, 46.5], [54.5, 47.5]]), 4 * MK, PINK) +
  eyes(...mkAt(44, 37), 10.5 * MK, 3.4 * MK) +
  // the mouth: the two curves of a "w" while quiet (no line up to the nose), a small round
  // "o" while it sings
  brush(mk([[37.6, 48.7], [40.6, 52.1], [44, 49.8]]), 2.1 * MK, INK, 'm0') + brush(mk([[44, 49.8], [47.4, 52.1], [50.4, 48.7]]), 2.1 * MK, INK, 'm0') +
  oh(...mkAt(44, 51), 3.3 * MK) +
  dab(...mkAt(41.7, 44.3), 1.2 * MK, 1.5 * MK, -8) + dab(...mkAt(46.3, 44.3), 1.2 * MK, 1.5 * MK, 8));

// ---- crab: a flat, wide body with dot eyes and a big claw held up at each end ----
const CRAB = '#ee6a52', CRAB_CHEEK = '#f9b3ae';

// One claw: a round mitt on a narrower wrist, split at the top by a deep notch into a longer
// finger on the outside and a shorter one on the inside. Drawn about the mitt's middle for the
// left side, from the wrist's outer side round to its inner side.
const CLAW = [[-8.5, 14], [-12.5, 7], [-14.5, -3], [-13, -13], [-8, -21.5, 1], [0.5, -6, 1], [9.5, -16.5, 1], [13.5, -8],
  [14, 2], [11, 9.5], [8, 14]];
const clawL = (cx, cy, k = 1, rot = 0) => place(CLAW, cx, cy, k, rot);
// The right claw, the left one's mirror image, its points in clockwise order.
const clawR = (cx, cy, k = 1, rot = 0) => place(CLAW.map(([x, y, c]) => [-x, y, c]), cx, cy, k, rot).reverse();

// The body is a wide, soft oval, not quite twice as wide as tall; each claw grows straight out
// of one end of it, its outer side running on from the body's side, and leans out a little.
// Six little round feet peep out from under it, three each side.
const foot = (x, y, r = 3.4) => blob([0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
  const a = (i * Math.PI) / 4, k = i % 2 ? 0.96 : 1.04; // clockwise, like the body, so the two join into one piece
  return [x + Math.cos(a) * r * k, y + Math.sin(a) * r * 1.06 * k];
}));
const FEET = [[15.8, 83], [28.2, 90], [40.8, 92.5]];
const crab = cut('crab',
  // from the bottom, clockwise: the body's left end running up into the left claw, the body's
  // top, the right claw running down into the body's right end
  [[50, 91], [36, 89.6], [23.5, 85.4], [14.5, 78.5], [10.5, 69.5], [10.5, 61.5], ...clawL(19, 42, 0.86, -12),
   [28.5, 52.5, 1], [39, 49.5], [50, 49], [61, 49.5], [71.5, 52.5, 1], ...clawR(81, 42.5, 0.87, 13),
   [89.5, 62], [90, 70], [86, 79], [77, 85.8], [64.5, 89.6]],
  CRAB,
  strokes([[26, 71.5], [32, 72.5]], 5, CRAB_CHEEK) +
  eyes(50, 64, 13) +
  smileOh(50, 77, 8, 4.4),
  '', FEET.map(([x, y]) => foot(x, y) + foot(100.4 - x, y)).join(''));

// ---- hummingbird: three takes on one bird, differing in the feathers, the open beak, the
// breast and how big the head is against the wings ----
// The id stays "flamingo": the recorded music is keyed to it. (The flamingo's shape did not
// work; the hummingbird replaces it.)
// A round green bird, its wings out and buzzing at each side, its breast magenta; the long,
// fine beak points down. On a note it shuts its eyes, each a small "u".
const HUM = '#3fb79b', HUM_W = '#8fdcc4', GORGET = '#ec4f8e', BILL_D = '#4a3a33';
// Outlines: from the bottom, clockwise: the body's left side, the left wing (corner at its
// root, round tip), the head, the right wing, the body's right side.
// The head a little smaller than the body below it, the wings as wide as the token allows.
const HUM_SMALL_HEAD = [[50, 93], [35, 90.5], [24.5, 83], [20, 73.5, 1], [12, 72.5], [6, 66.5], [4.5, 56.5], [6.5, 47],
  [12.5, 42.5], [20, 46], [26, 51, 1], [28, 41.5], [34, 32.5], [42, 27.5], [50, 26], [58, 27.5], [66, 32.5], [72, 41.5],
  [74, 51, 1], [80.5, 45.5], [87.5, 42], [93.5, 46], [95.5, 56], [93.5, 66], [87.5, 72], [80, 73, 1], [75.5, 83], [65, 90.5]];
// The same with taller wings, reaching higher and lower.
const HUM_TALL_WINGS = [[50, 93], [35, 90.5], [25, 84], [21, 76.5, 1], [12, 76], [6, 70], [4.5, 59], [6, 47.5], [11.5, 40],
  [18.5, 40.5], [26, 49, 1], [28, 40.5], [34, 32], [42, 27.5], [50, 26], [58, 27.5], [66, 32], [72, 40.5], [74, 49, 1],
  [81.5, 40], [88.5, 39.5], [94, 47], [95.5, 59], [94, 70], [88, 75.5], [79, 76.5, 1], [75, 84], [65, 90.5]];
// The closed beak: long and fine, from its root between the eyes down to a sharp point.
const BEAK = [[45.5, 53.5, 1], [50, 51.5], [54.5, 53.5, 1], [52.8, 61], [51.2, 71], [50, 82, 1], [48.8, 71], [47.2, 61]];
// t: { id, outline, wings (inside the left wing, mirrored), breast }.
// An eye shut in a "u". The stroke is laid once each way, so both ends come out alike.
const shut = (x, y, r) => {
  const pts = [[x - r * 1.3, y - r * 0.55], [x - r * 0.85, y + r * 0.45], [x, y + r * 0.85], [x + r * 0.85, y + r * 0.45], [x + r * 1.3, y - r * 0.55]];
  return brush(pts, r * 0.72, INK, 'm1') + brush([...pts].reverse(), r * 0.72, INK, 'm1');
};
const hummer = (t) => cut(t.id, t.outline, HUM,
  t.wings + shape(t.breast, GORGET) +
  `<g class="m0">${eyes(50, 45.5, 12, 3.3)}</g>` + shut(38, 45.5, 3.3) + shut(62, 45.5, 3.3) +
  shape(BEAK, BILL_D));

// Wings: long pale feathers, each tapering to a point at the shoulder and fanning out to the
// wing's edge, green between them, so no straight edge shows where the wing meets the body.
const fanFeathers = both([[25, 57, 1], [18.5, 51], [11.5, 46], [3, 42], [1.5, 48.5], [9, 52.5], [17.5, 56.5]], HUM_W) +
  both([[25, 61, 1], [17, 58.3], [9, 57], [0, 57], [0, 63], [9, 63.3], [17, 63]], HUM_W) +
  both([[25, 65, 1], [17.5, 66], [10, 68.5], [2, 73], [7, 79], [13.5, 73.5], [19, 68.5]], HUM_W);
// The same fan, set in: each feather ends in a round tip inside the wing, a green rim round it.
const roundFeathers = both([[24.5, 57, 1], [19, 52], [13.5, 48.5], [9.5, 48], [8.5, 50.5], [12, 53.3], [18, 56.6]], HUM_W) +
  both([[24.5, 61, 1], [17.5, 58.6], [11, 57.6], [7.5, 59.2], [8.5, 62], [11.5, 62.6], [18, 62.6]], HUM_W) +
  both([[24.5, 65, 1], [18.5, 66.2], [13, 68], [9.5, 70.5], [11, 72.8], [14.5, 71.8], [19.5, 68.2]], HUM_W);
// Four feathers fanning over the taller wing, out to its edge.
const tallFeathers = both([[25.5, 55, 1], [20, 47.5], [14, 41], [7, 35], [3.5, 40.5], [10, 46], [17.5, 53.5]], HUM_W) +
  both([[25.5, 59, 1], [17.5, 54.5], [9.5, 51], [0, 49], [0, 55], [9, 56.5], [17.5, 58.8]], HUM_W) +
  both([[25.5, 63, 1], [17.5, 62.8], [9, 63.5], [0, 65], [1, 71], [9.5, 68.5], [18, 65.8]], HUM_W) +
  both([[25.5, 67, 1], [19, 69.5], [13, 73.5], [7.5, 80], [14, 82], [17.5, 76], [21.5, 71]], HUM_W);

// A: the smaller head; a fan of three long feathers running out to the wing's edge; a breast
// of middle size.
const hummingbirdA = hummer({
  id: 'hum-a', outline: HUM_SMALL_HEAD, wings: fanFeathers,
  breast: [[18, 90], [25, 79.5], [36, 72], [50, 69], [64, 72], [75, 79.5], [82, 90], [70, 100], [30, 100]],
});
// B: the smaller head; the three feathers set in with round tips; a smaller
// breast, low down.
const hummingbirdB = hummer({
  id: 'hum-b', outline: HUM_SMALL_HEAD, wings: roundFeathers,
  breast: [[23, 93], [29, 83], [39, 76.5], [50, 74], [61, 76.5], [71, 83], [77, 93], [62, 100], [38, 100]],
});
// C: taller wings with four feathers; a bigger breast.
const hummingbirdC = hummer({
  id: 'hum-c', outline: HUM_TALL_WINGS, wings: tallFeathers,
  breast: [[15, 88], [22, 76], [34, 68.5], [50, 65.5], [66, 68.5], [78, 76], [85, 88], [72, 100], [28, 100]],
});
const flamingo = hummingbirdA;

// A sloth. The id stays "toucan": the recorded music is keyed to it.
const toucan = cut('toucan',
  // from the left cheek, clockwise; a lick of fur on top
  [[9, 60], [10, 46], [16, 33], [26, 23.5], [36, 18], [42, 17, 1], [46, 9.5], [54, 6.5, 1], [55.5, 12.5], [59, 17, 1], [70, 21],
   [81, 30], [89, 43], [92, 57], [89, 71], [80, 83], [66, 91], [50, 93], [34, 91], [20, 83], [12, 72]],
  '#b89c7e',
  // the pale face
  shape([[50, 34, 1], [60, 30], [72, 34], [80, 45], [82, 58], [77, 71], [66, 80], [50, 84], [34, 80], [23, 71], [18, 58], [20, 45],
    [28, 34], [40, 30]], '#f7e8cf') +
  // dark patches, from the eyes outward and down
  both([[42, 51.5], [39, 45.5], [32, 43.5], [25, 47], [20, 55], [18, 63], [18.5, 70, 1], [24, 67], [31, 62], [38.5, 58]], '#8f6a4d') +
  eyes(50, 51.5, 15.5, 3.4) +
  smile(50, 73, 9, '#5d4030') +
  shape([[45.5, 60], [50, 58.6], [54.5, 60], [53, 64], [50, 65.2], [47, 64]], '#5d4030'));

// A scarlet macaw (token id "parrot"), the whole bird from the front: a plump body, a pale
// bare patch round each eye, the hooked beak between them, yellow and blue wings, and three
// soft feathers on top, swept to the right.
const MACAW = '#e5483d', BARE = '#fff6e6', HORN = '#f8d897', BEAK_D = '#4d3b35', WING_Y = '#ffcf45', WING_B = '#4a94dc';
const parrot = cut('parrot',
  // from the lower left, clockwise; the tuft starts at a corner and ends in one
  [[22, 85], [14, 75], [12, 63], [16, 52], [23, 43], [25, 33], [30, 24], [39, 18.5, 1], [37.5, 12], [41, 6.5], [47, 7],
   [48.5, 12, 1], [51, 7], [56.5, 6.5], [59.5, 10.5], [58.5, 14.5, 1], [63, 11], [67, 13], [66, 17.5], [62, 20, 1], [70.5, 25.5],
   [75, 34], [77, 43], [84, 52], [88, 63], [87, 75], [79, 86], [66, 92.5], [50, 94], [34, 92.5]],
  MACAW,
  // wings: yellow leaves on the body's edge, each with a blue feather set in
  both([[15, 60, 1], [22, 65], [26.5, 72], [26.5, 80], [23, 89, 1], [8, 95], [2, 78], [5, 62]], WING_Y) +
  both([[12, 71, 1], [18.5, 74.5], [21.5, 80], [20.5, 87, 1], [8, 93], [2, 82]], WING_B) +
  // the bare pale face: a cheek patch each side of the beak, the eye high in it
  both([[45, 46], [38, 42.5], [30, 43], [24.5, 48], [23, 55.5], [26, 63], [32.5, 68], [40, 69], [46, 66]], BARE) +
  eyes(50, 52, 15.5) +
  // the lower beak, dark: tucked under the hook while quiet, dropped while it sings, with the
  // mouth between
  shape([[43.5, 66], [50, 64], [56.5, 66], [55, 71.5], [50, 76], [45, 71.5]], BEAK_D, 'm0') +
  `<g class="m1">${shape([[42.5, 67], [50, 65], [57.5, 67], [56.5, 75], [50, 82], [43.5, 75]], BEAK_D)}${
    shape([[44.5, 66], [50, 64.5], [55.5, 66], [54.3, 73], [50, 77.5], [45.7, 73]], MOUTH)}${dab(50, 74.6, 2.3, 1.6, 0, TONGUE)}</g>` +
  // the big hooked upper beak
  shape([[38, 52.5, 1], [44, 47], [50, 45.5], [56, 47], [62, 52.5, 1], [60.5, 61], [55.5, 67], [50, 72.5, 1], [44.5, 67], [39.5, 61]], HORN));

// A jaguar cub. The id stays "pelican": the recorded music is keyed to it.
const SPOT = '#6f4722';
const pelican = cut('pelican',
  // from the left cheek, clockwise. Small round ears, each between two corners.
  [[9, 62], [10, 48], [16, 37, 1], [10, 28], [12, 17], [21, 11], [31, 14], [36, 24, 1], [50, 20], [64, 23, 1], [69, 13], [79, 9],
   [88, 15], [91, 26], [85, 37, 1], [91, 49], [91, 63], [84, 78], [68, 89], [50, 92], [32, 89], [16, 78]],
  '#f0b440',
  // inner ears: the ear's shape, set in
  shape([[19, 32, 1], [15.5, 26], [16.5, 19.5], [22, 16], [28.5, 18], [31.5, 25, 1]], '#fbe3bd') +
  shape([[68.5, 24, 1], [72, 16.5], [79, 14], [85, 18], [86.5, 25.5], [82, 32, 1]], '#fbe3bd') +
  // spots: one on the brow, a pair beside it, two on each cheek
  shape([[46.8, 28], [50, 26.5], [53.2, 28], [52.8, 33], [50, 35.5], [47.2, 33]], SPOT) +
  both([[31.5, 34.5], [35, 31], [39.5, 31.5], [41, 35], [38, 38.5], [33.5, 38.5]], SPOT) +
  both([[13.5, 56.5], [17, 53], [21.5, 54], [22.5, 58.5], [19.5, 62.5], [14.5, 61.5]], SPOT) +
  both([[19, 70.5], [23.5, 68], [27.5, 70], [28, 74.5], [24, 77.5], [19.5, 76]], SPOT) +
  // muzzle
  shape([[33, 70], [38, 62.5], [50, 60], [62, 62.5], [67, 70], [62, 79.5], [50, 83], [38, 79.5]], '#fff3e0') +
  eyes(50, 51, 16) +
  mouthSings(50, 71.5) +
  shape([[45.5, 63.2], [50, 62.2], [54.5, 63.2], [52, 67.5], [48, 67.5]], '#ee7d92'));   // nose, over the line

// ---------- mats ----------
// One bold silhouette each, in white.
const W = '#fff';
// ---- palm: the "umbrella" palm (four fronds hanging low, a leaning trunk) with its crown
// tilted a little to the right, the way the trunk leans, as if the wind were moving it ----
const mirror = (pts, cx) => pts.map(([x, y, c]) => [2 * cx - x, y, c]);
const UPPER = [[58, 44], [50, 27], [38, 18], [25, 19], [14, 29], [12, 44, 1], [22, 35], [33, 33], [45, 46]];
const LOWER = [[52, 38], [40, 36], [29, 41], [21, 52], [19, 64], [22, 76, 1], [29, 63], [38, 55], [52, 54]];
// A frond turned 10 degrees clockwise about the top of the trunk, and set 3 to the left.
const frond = (pts) => shape(turn(pts, 53, 45, 10).map(([x, y, c]) => [x - 3, y, c]), W);
const palmIcon = icon(
  shape([[22, 88, 1], [27, 78], [35, 63], [46, 47], [63, 47], [56, 62], [51, 77], [52, 88, 1]], W) +
  frond(UPPER) + frond(mirror(UPPER, 53)) + frond(LOWER) + frond(mirror(LOWER, 53)));
// A pineapple: a crown of five leaves and the fruit, cut into diamonds by four bold grooves
// (c: the mat's colour, for the grooves).
const pineIcon = (c) => icon(
  shape([[39, 48, 1], [32, 42], [23, 31, 1], [35, 35, 1], [35.5, 26], [33, 14, 1], [43.5, 27, 1], [46, 19], [50, 9, 1], [54, 19],
    [56.5, 27, 1], [67, 14, 1], [64.5, 26], [65, 35, 1], [77, 31, 1], [68, 42], [61, 48, 1]], W) +
  shape([[50, 44], [62, 46], [70, 54], [72.5, 66], [70, 78], [62, 86.5], [50, 88.5], [38, 86.5], [30, 78], [27.5, 66], [30, 54], [38, 46]], W) +
  `<path d="M31 57 L59 88 M41 46 L72 77 M69 57 L41 88 M59 46 L28 77" stroke="${c}" stroke-width="4.4" stroke-linecap="round" fill="none"/>`);
// A scallop: five ribs fanning out from the hinge, with a cut between each two.
const shellIcon = icon(
  shape([[12, 44], [17.8, 34.9, 1], [35, 57.5, 1], [22.2, 32.1, 1], [26, 22], [35.4, 20, 1], [44, 50.5, 1], [40.6, 19, 1], [50, 13],
    [59.4, 19, 1], [56, 50.5, 1], [64.6, 20, 1], [74, 22], [77.8, 32.1, 1], [65, 57.5, 1], [82.2, 34.9, 1], [88, 44], [84, 56],
    [60, 78, 1], [68, 80, 1], [66, 88, 1], [34, 88, 1], [32, 80, 1], [40, 78, 1], [16, 56]], W));
const chiliIcon = icon(`<path d="M34 30 C20 50 30 80 72 90 C82 92 87 86 81 82 C58 74 52 54 55 36 C50 26 40 24 34 30 Z"/>
<path d="M46 28 C46 18 52 12 60 12" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`);

// Options for the owner to pick from (see options-lab.html). The theme itself uses option A.
export const options = {
  tokens: {
    flamingo: [hummingbirdA, hummingbirdB, hummingbirdC],
  },
};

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
    { id: 'shell', color: '#ff93b4', deep: '#e0648b', echo: 0.38, rev: 0.45, icon: shellIcon },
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
