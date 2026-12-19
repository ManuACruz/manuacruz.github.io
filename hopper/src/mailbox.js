// The goal prop: a red post box on a wooden post, seen three-quarter on (the user's pick, 2026-12-20): its round
// door faces front right, lighter, and the body runs back to the left behind it. Kept simple on purpose: no
// lines on the door or body, no emoji. The flag arm on its side lies flat (yellow) while the goal waits and
// swings straight up (green) when it is done.
// Drawn live (the flag moves) and outlined in a darker shade of its own colour, like everything Hopper touches
// (crayon.js edgeOf). Ground at y = 0, up is negative; it stays within GOAL_W x GOAL_H (sim.js), which the
// camera frames, plus its flag. Its walk button is buried in the ground under it.
import { PAPER, line, wax, mix, edgeOf, ellipsePts, quadPts } from './crayon.js';

const DONE = ['#3bceac', '#1f9e80'];
const WAIT = ['#ffd23f', '#d9a21c'];
const RED = ['#ff7b6b', '#d9493c'];
const RED_LIT = ['#ff9e92', '#df5e52'];
const WOOD = ['#c8915a', '#9a6634'];
const DARK = '#3a2a2a';

const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const lerp = (a, b, t) => a + (b - a) * t;

// A box with straight sides and a round top, x0..x1, from y0 (bottom) up to top.
function arch(x0, x1, y0, shoulder, top, n = 16) {
  const cx = (x0 + x1) / 2, hw = (x1 - x0) / 2, out = [[x0, y0], [x0, shoulder]];
  for (let i = 1; i < n; i++) {
    const a = Math.PI + (i / n) * Math.PI;
    out.push([cx + Math.cos(a) * hw, shoulder + Math.sin(a) * (shoulder - top)]);
  }
  out.push([x1, shoulder], [x1, y0]);
  return out;
}

// o: { dim (not the current goal), done, flag (0 down .. 1 up, springs past 1), t (seconds), seed }
export function drawMailbox(ctx, o) {
  const tone = (c) => (o.dim ? mix(c, PAPER, 0.6) : c);
  // a filled shape outlined in its own darker colour
  const paint = (pts, [c, h], sd, w = 3.4) => {
    wax(ctx, pts, { color: tone(c), hatchColor: tone(h), seed: o.seed + sd, offset: [1, 0.8], amp: 0.8, hatchAlpha: 0.4 });
    line(ctx, pts, { closed: true, color: tone(edgeOf(h)), width: w, seed: o.seed + sd + 1, amp: 0.6 });
  };
  // the post, the body running back, the round door in front with its latch
  paint(rect(-13, -56, 1, 2), WOOD, 1);
  const top = -104;
  paint([[-44, -58], [31, -52], [31, top], [-30, -100], ...quadPts(-30, -100, -44, -99, -44, -86, 6).slice(1)], RED, 3);
  paint(arch(14, 48, -52, -86, top), RED_LIT, 7);
  wax(ctx, ellipsePts(31, top + 3, 3.4, 2.6, 10), { color: tone(DARK), seed: o.seed + 11, offset: [0, 0], amp: 0.5 });
  // the flag arm, turning on its pin: flat and pointing back while waiting, straight up when done
  const f = Math.min(1.15, Math.max(0, o.flag)), a = lerp(Math.PI, Math.PI / 2, f), len = lerp(34, 40, Math.min(1, f));
  const px = -10, py = -82, ux = Math.cos(a), uy = -Math.sin(a), vx = -uy, vy = ux;
  const at = (l, s) => [px + ux * l + vx * s, py + uy * l + vy * s];
  const col = o.done ? DONE : WAIT;
  paint([at(-3, -2.5), at(len, -2.5), at(len, 2.5), at(-3, 2.5)], col, 13, 2.2);
  paint([at(len - 15, -2), at(len + 3, -2), at(len + 3, 13), at(len - 15, 13)], col, 15, 2.2);
  wax(ctx, ellipsePts(px, py, 2.6, 2.6, 8), { color: tone(DARK), seed: o.seed + 17, offset: [0, 0], amp: 0.5 });
}
