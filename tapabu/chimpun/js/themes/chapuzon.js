// Theme: the sea (Chapuzón). Six sea animals on blue water play a made-up calypso. The tune is
// invented, but the steel drum, marimba, hand drums, shakers and the wave are recordings; the
// whale and the bubbles are synthesised.
// Mats: starfish (plain), boat (bouncy, the tune in thirds), anchor (deep, slow, rolled, with
// echo), coral (fast).

import { INK, MOUTH, TONGUE, cut, shape, brush, dab, eyes, icon } from '../art.js?v=16';

// ---------- figures ----------
// Hand-cut tokens (see tools/art/STYLE.md). The fish is seen from the side and has one eye;
// the others face the viewer, with the face mirrored about its middle.

// A small smile for a face with no muzzle, shown while quiet, and the round "o" it sings.
const smile = (cx, y, w = 5.5) =>
  brush([[cx - w, y - w * 0.35], [cx - w * 0.55, y + w * 0.28], [cx, y + w * 0.48], [cx + w * 0.55, y + w * 0.28], [cx + w, y - w * 0.35]], 2.3, INK, 'm0');
const sings = (cx, y, r = 4.4) => `<g class="m1">${dab(cx, y, r, r * 1.14, 0, MOUTH)}${dab(cx, y + r * 0.58, r * 0.56, r * 0.38, 0, TONGUE)}</g>`;
// One soft pink dab on each cheek.
const cheeks = (cx, y, gap, c = '#f6b3c0', w = 5.2) =>
  brush([[cx - gap - 3.6, y - 0.6], [cx - gap + 3.6, y + 0.6]], w, c) + brush([[cx + gap + 3.6, y - 0.6], [cx + gap - 3.6, y + 0.6]], w, c);

// Whale, from the front: a round face, a flipper each side. The spout is part of the cut-out:
// a stem that parts in two.
const whale = cut('whale',
  // from the foot of the spout, clockwise: the right flipper, the belly, the left flipper, the spout
  [[58, 35, 1], [70, 37], [80, 44], [86, 53], [88.5, 60, 1], [93, 66], [94.5, 75], [91, 83.5], [85, 86, 1], [78, 90], [65, 93.5], [50, 94.5], [35, 93], [22, 89.5],
   [15, 85, 1], [8.5, 83], [5.5, 75], [7, 65.5], [12, 59, 1], [14, 52], [20, 43.5], [30, 37],
   [42.5, 35, 1], [43.5, 27], [42, 23.5, 1], [37, 27.5], [31, 26], [28.5, 18], [31.5, 10.5], [39.5, 6.5], [46.5, 9], [50, 15.5, 1],
   [54.5, 8.5], [62, 6.5], [69, 10], [72, 17], [70, 24], [64.5, 27], [58.5, 23.5, 1], [57, 27]],
  '#4f9fe0',
  // the water of the spout, and the two streams it parts into
  shape([[42, 36, 1], [50, 35], [58.5, 36, 1], [80, 22], [72, -2], [28, -2], [20, 22]], '#e6f5ff') +
  brush([[47.5, 31], [47, 21], [42, 13.5], [36, 15], [34.5, 21]], 2, '#b3d9f6') + brush([[53, 31], [53.5, 21], [58.5, 13], [64.5, 14.5], [66, 20.5]], 2, '#b3d9f6') +
  // flippers: a leaf down each side
  shape([[88.5, 59, 1], [82.5, 66], [81, 75.5], [85, 86.5, 1], [100, 92], [103, 72], [97, 57]], '#3a84c6') +
  shape([[12, 58, 1], [18, 65.5], [19.5, 75.5], [15, 85.5, 1], [0, 92], [-3, 72], [3, 57]], '#3a84c6') +
  // the pale belly, from the mouth line down, and its grooves
  shape([[28, 61, 1], [38.5, 66.5], [50, 68.5], [61.5, 66.5], [72, 61, 1], [78.5, 72], [76, 90], [50, 104], [24, 90], [21.5, 72]], '#d3ebff') +
  // (each runs from the mouth line off the bottom edge; the open mouth covers their tops)
  brush([[37, 65.8], [35.5, 85], [34, 108]], 2.6, '#a3cdf0') + brush([[45.7, 68], [45, 86], [44.5, 108]], 2.6, '#a3cdf0') +
  brush([[54.3, 68], [55, 86], [55.5, 108]], 2.6, '#a3cdf0') + brush([[63, 65.8], [64.5, 85], [66, 108]], 2.6, '#a3cdf0') +
  `<g class="m1">${shape([[28, 61, 1], [38.5, 66.5], [50, 68.5], [61.5, 66.5], [72, 61, 1], [64.5, 74], [50, 80], [35.5, 74]], MOUTH)}${
    shape([[43, 76.5], [50, 75], [57, 76.5], [54.5, 79.2], [50, 80.2], [45.5, 79.2]], TONGUE)}</g>` +
  brush([[28, 61], [38.5, 66.5], [50, 68.5], [61.5, 66.5], [72, 61]], 2.8) +
  cheeks(50, 58.5, 29.5, '#f4b9cd') +
  eyes(50, 51, 22.5, 3.8));

// Octopus: a big head and six short arms (always an even number) that fan out all round
// the bottom of the head; the top pair turn up.
const octopus = cut('octopus',
  // from the top of the head, clockwise: three arms down the right, three back up the left
  [[50, 6], [64, 7.5], [76, 14], [83, 25], [84.5, 37], [82, 46.5], [79.5, 53, 1], [86.5, 49.5], [92.5, 52], [94, 59], [91, 65.5], [85, 67.5],
   [73.5, 67, 1], [83.5, 75], [85.7, 80], [84, 84.6], [79.5, 86.9], [75, 85.4], [64.5, 76.5, 1], [67.7, 85.8], [67, 91.5], [63.8, 94.3], [59, 94], [55.5, 90.2],
   [50, 75, 1], [44.5, 90.5], [41, 94.5], [36, 94.5], [33, 91.5], [32.3, 85.8], [35.5, 76.5, 1], [25, 85.4], [20.5, 86.9], [16, 84.6], [14.3, 80], [16.5, 75],
   [26.5, 67, 1], [15, 67.5], [9, 65.5], [6, 59], [7.5, 51.5], [13.5, 49], [20.5, 53, 1], [18, 46.5], [15.5, 37], [17, 25], [24, 14], [36, 7.5]],
  '#b07be0',
  cheeks(50, 45, 23, '#e59ad0') + eyes(50, 35.5, 15.5, 4.2) + smile(50, 46, 6) + sings(50, 48.5, 4.8));

// Fish, swimming to the left: round and chubby, two broad pale stripes, soft round fins and
// a rounded fan of a tail.
const fish = cut('fish',
  // from the mouth, clockwise: the back fin, the tail, the belly fin
  [[8.5, 55.5], [10.7, 44.3], [17.1, 35.2], [23, 31, 1], [27, 22.5], [35, 17.5], [44, 17], [51.5, 21.5], [55, 32, 1], [61.5, 38],
   [65.5, 45.5, 1], [73, 38], [82, 31.5], [89.5, 32.5], [93.5, 41], [94, 55], [93.5, 69], [89.5, 77.5], [82, 78.5], [73, 72], [65.5, 64.5, 1],
   [61.5, 72], [54, 78.5, 1], [51, 87], [44.5, 90.5], [38, 88], [35.5, 82.8, 1], [26, 80.5], [17.1, 74.8], [10.7, 65.7]],
  '#ffcf3f',
  shape([[29, 18], [38, 20], [41, 38], [42.5, 55], [41, 72], [38, 94], [28.5, 94], [31, 72], [32, 55], [31, 38]], '#fff1c9') +
  shape([[48, 18], [56, 20], [58.5, 38], [59.5, 55], [58.5, 72], [56, 94], [47.5, 94], [50, 72], [51, 55], [50, 38]], '#fff1c9') +
  shape([[65, 43.5, 1], [67, 50], [67.5, 55], [67, 60], [65, 66.5, 1], [76, 96], [104, 90], [104, 20], [76, 14]], '#ff9a3c') +
  brush([[74, 50.5], [87, 43]], 2.4, '#e87a1c') + brush([[74, 59.5], [87, 67]], 2.4, '#e87a1c') +
  shape([[21.5, 31.8, 1], [30, 28.2], [38, 27], [47, 28.2], [56.5, 33, 1], [60, 12], [40, 4], [18, 12]], '#ff9a3c') +
  shape([[34, 82.7, 1], [45, 82.6], [55.5, 77.7, 1], [59, 94], [45, 98], [31, 94]], '#ff9a3c') +
  // the side fin
  shape([[43, 60], [48, 58.5], [53.5, 61.5], [56, 67], [52, 70], [46, 68]], '#ff9a3c') +
  // the cheek, the eye, the mouth
  brush([[23, 63], [29, 64.2]], 4.8 * 1.2, '#f9a98f') +
  dab(21.5, 49, 4.8, 4.8 * 1.2, -6) +
  brush([[16 - 4.8, 63 - 2], [16 - 2.6, 63 + 0.6], [16, 63 + 1.6], [16 + 2.6, 63 + 0.8], [16 + 4.8, 63 - 1.6]], 2.4, INK, 'm0') + sings(16, 63, 4.8 * 0.93));

// Turtle: a sea turtle, compact: a big round shell, a big round head with its face turned up
// to us, and four short, chubby flippers peeping out from under the shell.
const SKIN = '#a6e08a';
const LIMB = '#8fd67a'; // flippers, a shade darker than the head
const SHELL_D = '#3f9e5a';
const SHELL_L = '#6cc47c';
const turtleFace = (cx, y, k = 1) =>
  cheeks(cx, y + 7.5 * k, 12.5 * k, '#f4b9a6', 4.6 * k) + eyes(cx, y, 9.3 * k, 3.5 * k) + smile(cx, y + 9 * k, 4.8 * k) + sings(cx, y + 11 * k, 4 * k);
// A plate with its corners eased: the curve runs through each corner and the middle of each side.
const plate = (pts, c) => shape(pts.flatMap((p, i) => [p, [(p[0] + pts[(i + 1) % pts.length][0]) / 2, (p[1] + pts[(i + 1) % pts.length][1]) / 2]]), c);
// A plate drawn a little smaller than its place, so the dark shell shows between plates as seams.
const scute = (pts, k = 0.84) => {
  const cu = pts.reduce((n, p) => n + p[0], 0) / pts.length, cv = pts.reduce((n, p) => n + p[1], 0) / pts.length;
  return plate(pts.map(([u, v]) => [cu + k * (u - cu), cv + k * (v - cv)]), SHELL_L);
};
const across = (pts) => pts.map(([u, v, c]) => [-u, v, c]);

// Seen from above and a little from the front. Drawn head down about the middle of
// the shell, the two sides alike (u: across, v: along the body, towards the head), then
// turned rot degrees, made k times bigger and set down at (x, y).
// The right side of the outline, from the back of the shell to the neck: a small round back
// flipper, then a short broad front flipper.
const T_SIDE = [[0, -27], [10, -25, 1], [14.5, -30.5], [20.5, -33], [25.5, -30], [26.5, -24], [24.5, -17, 1],
  [28.8, -5, 1], [35.5, -8.5], [42.5, -9.5], [47, -5], [47, 2.5], [41.5, 9.5], [33, 14.5], [23.5, 18, 1]];
const T_HEAD = [0, 36], T_R = [1, 1.03, 0.99, 1.02, 1, 0.98, 1.02, 1, 1.03, 0.99, 1.01, 0.98];
// The head: a round, not quite even. from, to: degrees, clockwise from the right.
const headRound = (from, to, r = 21) => {
  const out = [];
  for (let d = from; d <= to; d += 30) {
    const a = (d * Math.PI) / 180, k = r * T_R[((d + 360) / 30) % 12 | 0];
    out.push([T_HEAD[0] + Math.cos(a) * k, T_HEAD[1] + Math.sin(a) * k]);
  }
  return out;
};
// The shell's plates as they look from the front: one big plate on top of the dome, set a
// little towards the back, and a ring of six round it. mid: plates on the middle line. sides:
// plates of the right side (the left side mirrors them).
const SHELL_3 = { mid: [
  [[-6, -12], [6, -12], [11.5, -3], [6.5, 6.5], [-6.5, 6.5], [-11.5, -3]],
  [[-6, -12], [-11, -21.3], [0, -23.4], [11, -21.3], [6, -12]],
  [[-6.5, 6.5], [6.5, 6.5], [14, 20], [0, 23.4], [-14, 20]],
], sides: [
  [[6, -12], [11, -21.3], [19, -16.5], [24, -10], [26.4, -3], [11.5, -3]],
  [[11.5, -3], [26.4, -3], [25, 6.5], [20.5, 14.5], [14, 20], [6.5, 6.5]],
] };
const T_SHELL = [[0, -27], [11.2, -25], [21.2, -19], [27.6, -9.8], [30, 1.1], [27.1, 12], [19.4, 20.7], [9.4, 25.9], [0, 27], [-9.4, 25.9],
  [-19.4, 20.7], [-27.1, 12], [-30, 1.1], [-27.6, -9.8], [-21.2, -19], [-11.2, -25]];
const turtleTop = (id, rot, k, x, y, plates) => {
  const a = (rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const sea = (pts) => pts.map(([u, v, corner]) => [x + k * (u * c - v * s), y + k * (u * s + v * c), corner]);
  const head = sea([T_HEAD])[0];
  return cut(id,
    [...sea(T_SIDE), ...sea(headRound(-30, 210)), ...sea(across(T_SIDE).reverse().slice(0, -1))],
    LIMB,
    shape(sea(T_SHELL), SHELL_D) +
    plates.mid.map((p) => scute(sea(p))).join('') + plates.sides.map((p) => scute(sea(p)) + scute(sea(across(p)))).join('') +
    // the head, over the front of the shell
    shape(sea(headRound(0, 330)), SKIN) +
    turtleFace(head[0], head[1] - 3 * k, 1.1 * k));
};
// Swimming down to the left at an angle.
const turtle = turtleTop('turtle', 32, 0.95, 49.5, 44.5, SHELL_3);


// Shell: a scallop, its hinge at the bottom.
const shell = cut('shell',
  // from the top lobe, clockwise: five lobes with a notch between each, then down to the hinge
  [[50, 7], [58, 8.5], [62.5, 15, 1], [68.5, 11.5], [78, 15], [83, 22], [82, 30, 1], [89, 32.5], [93, 42], [91.5, 53], [87.5, 64], [80, 74.5],
   [72, 83.5], [72, 90.5], [66.5, 94.5], [50, 95.5], [33.5, 94.5], [28, 90.5], [28.5, 83.5], [20, 74.5], [12.5, 64], [8, 52.5],
   [7.5, 42], [11.5, 33], [18.5, 31, 1], [17.5, 23], [22.5, 15.5], [32, 12], [37.5, 15, 1], [42, 8.5]],
  '#ff9ec0',
  // the hinge
  shape([[18, 86.5, 1], [34, 85.5], [50, 85], [66, 85.5], [82, 86.5, 1], [82, 102], [18, 102]], '#f27aa6') +
  // a groove runs in from each notch towards the hinge
  brush([[62.8, 13.5], [58.5, 36]], 3, '#f27aa6') + brush([[82.5, 28.5], [72, 46]], 3, '#f27aa6') +
  brush([[37.2, 13.5], [41.5, 36]], 3, '#f27aa6') + brush([[17.5, 29.5], [28, 46]], 3, '#f27aa6') +
  cheeks(50, 61, 18.5, '#ff7fa6') +
  eyes(50, 53, 12.5) +
  smile(50, 62.5) + sings(50, 65));

// Seagull, from the front: grey wings with dark tips, orange feet, a long yellow beak.
const BEAK = '#ffc02e';
const BEAK_D = '#f09a1c';
const seagull = cut('seagull',
  // from the top of the head, clockwise. Each wing ends in a corner at its tip.
  [[50, 7], [62, 9.5], [71, 17], [75, 28], [73, 38], [79, 45], [87, 55], [92, 67], [91, 77], [87, 85, 1], [80, 84], [73, 89], [62, 93],
   [50, 94], [38, 93.5], [26, 90], [19, 85], [12, 86.5, 1], [7, 78], [7, 67], [12, 55], [21, 45], [27, 38], [25, 27], [30, 16], [39, 9]],
  '#fbf7ee',
  // wings: a leaf along each side, dark at the tip
  shape([[77, 44, 1], [71, 55], [70, 67], [75, 78], [87, 86, 1], [102, 80], [102, 55], [90, 42]], '#a9b6c6') +
  shape([[72.5, 71, 1], [83, 73.5], [102, 66], [102, 88], [87, 86, 1], [76, 79.5]], '#56606e') +
  shape([[23, 44, 1], [29, 55], [30, 67.5], [25, 79], [12, 87.5, 1], [-2, 80], [-2, 55], [10, 42]], '#a9b6c6') +
  shape([[27.5, 72, 1], [17, 74.5], [-2, 67], [-2, 90], [12, 87.5, 1], [24, 80.5]], '#56606e') +
  // feet
  shape([[33, 91], [39.5, 87.5], [46, 90.5], [46, 102], [33, 102]], '#ff9a2e') + shape([[54, 90.5], [60.5, 87.5], [67, 91], [67, 102], [54, 102]], '#ff9a2e') +
  cheeks(50, 37, 17.5) +
  eyes(50, 27, 14) +
  // the beak, shut while quiet; its tip is the hook of the upper half
  `<g class="m0">${shape([[39.5, 32.5, 1], [50, 29.5], [60.5, 32.5, 1], [56, 40.5], [52, 47.5], [50, 48.6], [48, 47.5], [44, 40.5]], BEAK)}${
    shape([[46.2, 44.5, 1], [50, 43.2], [53.8, 44.5, 1], [52, 47.5], [50, 48.6], [48, 47.5]], BEAK_D)}</g>` +
  // and wide open on a note: the mouth, the lower half dropped to a point under it, the upper
  // half lifted over it
  `<g class="m1">${shape([[41, 35], [59, 35], [58, 43], [54.5, 50], [50, 55.5], [45.5, 50], [42, 43]], MOUTH)}${
    dab(50, 50, 2.6, 1.9, 0, TONGUE)}${
    shape([[41.5, 42, 1], [44, 49.5], [47.5, 56], [50, 58.8], [52.5, 56], [56, 49.5], [58.5, 42, 1], [55.5, 48], [52.5, 52.5], [50, 54.3], [47.5, 52.5], [44.5, 48]], BEAK_D)}${
    shape([[38.5, 32, 1], [50, 28.5], [61.5, 32, 1], [56.5, 37.5], [52, 42], [50, 43], [48, 42], [43.5, 37.5]], BEAK)}${
    shape([[47, 40.2, 1], [50, 39.2], [53, 40.2, 1], [52, 42], [50, 43], [48, 42]], BEAK_D)}</g>`);

// ---------- mats ----------
const starIcon = icon(`<path d="${Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 19 : 40;
  return `${i ? 'L' : 'M'}${(50 + Math.cos(a) * r).toFixed(1)} ${(53 + Math.sin(a) * r).toFixed(1)}`;
}).join(' ')} Z" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>`);
const boatIcon = icon(`<path d="M12 66 H88 L75 86 H25 Z" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
<rect x="47" y="12" width="5" height="52" rx="2.5"/><path d="M56 16 L84 58 H56 Z M43 26 L20 58 H43 Z" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`);
// Anchor: a ring, a bar across, and a thick crescent with pointed ends.
const anchorIcon = icon(`<circle cx="50" cy="24" r="8.5" fill="none" stroke="#fff" stroke-width="7"/>
<rect x="45" y="30" width="10" height="52" rx="3"/><rect x="29" y="39" width="42" height="9.5" rx="4.7"/>
${shape([[12, 48, 1], [16, 64], [26, 77], [39, 85.5], [50, 88], [61, 85.5], [74, 77], [84, 64], [88, 48, 1], [71, 57, 1], [68, 66], [60, 73], [50, 75.5], [40, 73], [32, 66], [29, 57, 1]], '#fff')}`);
// The fourth mat. Its id stays "coral", because the recorded music is keyed to that id, but
// it no longer shows a coral. Three options for the owner; the game uses A.
// A: a wave: one swell with a curling crest.
const waveIcon = icon(shape(
  [[12, 87, 1], [12.5, 72], [19, 54], [31, 38], [45, 25.5], [59, 18.5], [71, 17.5], [81, 22.5], [87, 32], [87, 42], [82, 49.5], [76.5, 51.5], [72.5, 48],
   [73.5, 42], [74.5, 36.5], [70, 31.5], [62.5, 30.5], [55, 34.5], [50.5, 43], [50, 53.5], [54, 63], [62.5, 70], [74, 73.5], [88, 74.5, 1], [88, 87, 1]], '#fff'));
// B: a life ring: a thick ring with four bands, a shade fainter.
const ringArc = (from, to, faint) => {
  const at = (a) => `${(50 + 27 * Math.cos((a * Math.PI) / 180)).toFixed(1)} ${(50 + 27 * Math.sin((a * Math.PI) / 180)).toFixed(1)}`;
  return `<path d="M${at(from)} A27 27 0 0 1 ${at(to)}" fill="none" stroke="#fff" stroke-width="20"${faint ? ' stroke-opacity=".5"' : ''}/>`;
};
const ringIcon = icon([0, 90, 180, 270].map((a) => ringArc(a + 56, a + 124) + ringArc(a + 34, a + 56, true)).join(''));
// C: a crab: a wide body, two eyes, two raised claws, six short legs.
const CLAW = [[12, 31], [12.5, 23], [18, 17.5], [25, 16], [24, 22], [20.5, 26.5, 1], [27, 24.5], [30.5, 28], [29, 35], [23.5, 40], [16.5, 39.5]];
const limbs = (d, w) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`;
const crabIcon = icon(
  shape([[27, 60], [29.5, 51], [37, 46], [50, 44.5], [63, 46], [70.5, 51], [73, 60], [70, 69], [61, 75], [50, 76.5], [39, 75], [30, 69]], '#fff') +
  dab(41.5, 42, 6, 6, 0, '#fff') + dab(58.5, 42, 6, 6, 0, '#fff') +
  shape(CLAW, '#fff') + shape(CLAW.map(([x, y, corner]) => [100 - x, y, corner]).reverse(), '#fff') +
  limbs('M32 52 L22 38 M68 52 L78 38', 9) +
  limbs('M31 62 L17 61 M32 68 L19 73 M37 73 L27 83 M69 62 L83 61 M68 68 L81 73 M63 73 L73 83', 7.5));
const coralIcon = ringIcon;   // the owner's pick: the life ring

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
