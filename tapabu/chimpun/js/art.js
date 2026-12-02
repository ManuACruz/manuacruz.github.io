// Drawing helpers shared by the themes. A figure is a painted cut-out with a pale wood rim
// and a darker copy below it for thickness. Shapes with class m0 show while a figure is
// quiet, m1 while it sounds a note (a mouth that opens, eyes that wake up).

export const WOOD = '#f2d6a6';
export const WOOD_D = '#b98a4f';
export const INK = '#3b2a1f';
export const PINK = '#ff8fa3';
export const TONGUE = '#ff6f86';

export const eye = (x, y, r = 4.4) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.35}" r="${r * 0.32}" fill="#fff"/>`;
export const cheek = (x, y, r = 5.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PINK}" opacity=".55"/>`;
export const line = (d, w = 2.6, c = INK, cls = '') =>
  `<path ${cls ? `class="${cls}" ` : ''}d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// An eye that is closed while quiet and opens on a note.
export const sleepy = (x, y, r = 4.4, c = INK) =>
  `${line(`M${x - r} ${y - r * 0.2} Q${x} ${y + r} ${x + r} ${y - r * 0.2}`, 2.4, c, 'm0')}<g class="m1">${eye(x, y, r)}</g>`;

// sil: the outline shapes. color: the paint over all of it. paint: everything drawn on top.
export function wrap(id, sil, color, paint) {
  return `<svg viewBox="-12 -12 124 124" aria-hidden="true">
<defs><g id="sil-${id}">${sil}</g></defs>
<use href="#sil-${id}" transform="translate(0 6)" fill="${WOOD_D}" stroke="${WOOD_D}" stroke-width="9" stroke-linejoin="round"/>
<use href="#sil-${id}" fill="${WOOD}" stroke="${WOOD}" stroke-width="9" stroke-linejoin="round"/>
<use href="#sil-${id}" fill="${color}"/>
${paint}</svg>`;
}

// ---------- hand-made shapes ----------
// Figures drawn with these look sawn and painted by hand: outlines run through hand-placed
// points (never a perfect circle, never symmetric) and lines are brush strokes that swell
// and thin out.

const P = (n) => +n.toFixed(1);
// A smooth curve through the points (Catmull-Rom), as an SVG path. A point written
// [x, y, 1] is a corner: the line turns sharply there (where an ear starts, an ear tip).
function spline(pts, closed) {
  const n = pts.length;
  const g = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${P(pts[0][0])} ${P(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const a = p1[2] ? p1 : [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const b = p2[2] ? p2 : [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${P(a[0])} ${P(a[1])} ${P(b[0])} ${P(b[1])} ${P(p2[0])} ${P(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
export const blob = (pts) => spline(pts, true);
// A filled patch of paint through the points.
export const shape = (pts, fill, cls = '') => `<path ${cls ? `class="${cls}" ` : ''}d="${blob(pts)}" fill="${fill}"/>`;
// A painted dot: an oval, a little tilted, with no shine.
export const dab = (x, y, rx, ry = rx, rot = 0, c = INK) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''} fill="${c}"/>`;

function sample(pts, per = 8) {
  const n = pts.length, out = [];
  const g = (i) => pts[Math.max(0, Math.min(n - 1, i))];
  for (let i = 0; i < n - 1; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((a) => 0.5 * (2 * p1[a] + (-p0[a] + p2[a]) * t + (2 * p0[a] - 5 * p1[a] + 4 * p2[a] - p3[a]) * t2 + (-p0[a] + 3 * p1[a] - 3 * p2[a] + p3[a]) * t3)));
    }
  }
  out.push(pts[n - 1]);
  return out;
}
// One brush stroke along the points: it lands, swells, and lifts off thinner than it began.
export function brush(pts, w, c = INK, cls = '', opacity = 1) {
  const s = sample(pts), m = s.length, L = [], R = [];
  for (let i = 0; i < m; i++) {
    const a = s[Math.max(0, i - 1)], b = s[Math.min(m - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len; ty /= len;
    const t = i / (m - 1);
    const h = (w / 2) * (0.3 + 0.7 * Math.pow(Math.sin(Math.PI * t), 0.6)) * (1.12 - 0.3 * t);
    L.push(`${P(s[i][0] - ty * h)} ${P(s[i][1] + tx * h)}`);
    R.push(`${P(s[i][0] + ty * h)} ${P(s[i][1] - tx * h)}`);
  }
  return `<path ${cls ? `class="${cls}" ` : ''}d="M${L.join('L')}L${R.reverse().join('L')}Z" fill="${c}" stroke="${c}" stroke-width=".9" stroke-linejoin="round"${opacity < 1 ? ` opacity="${opacity}"` : ''}/>`;
}

// A hand-cut figure. pts: the outline. color: the base coat. paint: what is painted on it
// (kept inside the outline). over: anything allowed to stick out past the edge. more: path
// data for further bits of the same piece of wood (they must touch the outline and run the
// same way round, clockwise).
export function cut(id, pts, color, paint, over = '', more = '') {
  return `<svg viewBox="-12 -12 124 124" aria-hidden="true">
<defs><path id="sil-${id}" d="${blob(pts)}${more}"/><clipPath id="clip-${id}"><use href="#sil-${id}"/></clipPath></defs>
<use href="#sil-${id}" transform="translate(0 6)" fill="${WOOD_D}" stroke="${WOOD_D}" stroke-width="9" stroke-linejoin="round"/>
<use href="#sil-${id}" fill="${WOOD}" stroke="${WOOD}" stroke-width="9" stroke-linejoin="round"/>
<use href="#sil-${id}" fill="${color}"/>
<g clip-path="url(#clip-${id})">${paint}</g>${over}</svg>`;
}

// ---------- faces ----------
// The house face, as settled on the band's tokens. Face details are mirrored about the
// middle of the face (the outline need not be).

// Two plain dot eyes. cx: the middle of the face. gap: from the middle to each eye.
export const eyes = (cx, y, gap, r = 3.6, c = INK) =>
  dab(cx - gap, y, r, r * 1.22, -6, c) + dab(cx + gap, y, r, r * 1.22, 6, c);
// Eyes that are shut while quiet (a small downward curve) and open on a note.
export const sleepyEyes = (cx, y, gap, r = 3.6, c = INK) =>
  [-1, 1].map((k) => { // five points, so the lid is a round curve and not a "v"
    const x = cx + k * gap;
    return brush([[x - r * 1.2, y - r * 0.25], [x - r * 0.75, y + r * 0.45], [x, y + r * 0.75], [x + r * 0.75, y + r * 0.45], [x + r * 1.2, y - r * 0.25]], r * 0.62, c, 'm0');
  }).join('') +
  `<g class="m1">${eyes(cx, y, gap, r, c)}</g>`;
// Eyes squeezed shut, "> <", for while a figure sings (its mouth open): pieces with class
// b0 hide then and pieces with class b1 show, like m0 and m1.
// centres: [[x, y], [x, y]], left eye first. r: about the eye's size.
export const squeeze = (centres, r = 3.6, c = INK) =>
  `<g class="b1">${centres.map(([x, y], i) => {
    const k = i ? -1 : 1, w = r * 0.95, h = r * 0.9;
    return `<path d="M${P(x - k * w)} ${P(y - h)} L${P(x + k * w * 0.8)} ${P(y)} L${P(x - k * w)} ${P(y + h)}" fill="none" stroke="${c}" stroke-width="${P(r * 0.62)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('')}</g>`;
// Dot eyes that squeeze shut while the figure sings: eyes() plus the squeezed pair.
export const blinkEyes = (cx, y, gap, r = 3.6, c = INK) =>
  `<g class="b0">${eyes(cx, y, gap, r, c)}</g>${squeeze([[cx - gap, y], [cx + gap, y]], r, c)}`;

// The "w" mouth: a short line down from the nose, then two small curves. (cx, y) is where
// the curves meet. k: size. It stays while the token sings.
export const mouthW = (cx, y, k = 1, c = INK) =>
  brush([[cx, y - 5.5 * k], [cx, y - 0.6 * k]], 2.2 * k, c) +
  brush([[cx - 8.5 * k, y - 1.5 * k], [cx - 4.5 * k, y + 3 * k], [cx, y]], 2.8 * k, c) +
  brush([[cx, y], [cx + 4.5 * k, y + 3 * k], [cx + 8.5 * k, y - 1.5 * k]], 2.8 * k, c);
// What opens under a mouthW while the token sings: a small mouth hanging from the line, in
// warm red with the tongue on the bottom. Draw it BEFORE mouthW so the line covers its top.
// For any other mouth line: yc is where its two curves meet, yb the bottom of the curves.
export const MOUTH = '#96403f';
export const mouthUnder = (cx, yc, yb, k = 1) =>
  `<g class="m1">${shape([[cx - 5 * k, yb - 1.2 * k], [cx - 2.5 * k, yb - 0.6 * k], [cx, yc + 0.8 * k], [cx + 2.5 * k, yb - 0.6 * k], [cx + 5 * k, yb - 1.2 * k],
    [cx + 4.3 * k, yb + 3.2 * k], [cx, yb + 5.6 * k], [cx - 4.3 * k, yb + 3.2 * k]], MOUTH)}${
    shape([[cx - 2.6 * k, yb + 3.5 * k], [cx, yb + 2.5 * k], [cx + 2.6 * k, yb + 3.5 * k], [cx + 1.8 * k, yb + 5 * k], [cx, yb + 5.4 * k], [cx - 1.8 * k, yb + 5 * k]], TONGUE)}</g>`;
// Both together, for a token drawn in code: the open mouth under the line.
export const mouthSings = (cx, y, k = 1, c = INK) => mouthUnder(cx, y, y + 3.1 * k, k) + mouthW(cx, y, k, c);

// A figure from stored art (js/themes/<theme>.art.js, written by tools/art/import.py from the
// Illustrator sheet). t: { color, clip, sil, paint, sing }. sing: the pieces that appear while
// it sounds a note; left out, the sheet's own are used.
export function token(id, t, sing = t.sing) {
  const paint = t.paint + sing;
  return `<svg viewBox="-12 -12 124 124" aria-hidden="true">
<defs><g id="sil-${id}">${t.sil}</g>${t.clip ? `<clipPath id="clip-${id}">${t.sil}</clipPath>` : ''}</defs>
<use href="#sil-${id}" transform="translate(0 6)" fill="${WOOD_D}" stroke="${WOOD_D}" stroke-width="9" stroke-linejoin="round"/>
<use href="#sil-${id}" fill="${WOOD}" stroke="${WOOD}" stroke-width="9" stroke-linejoin="round"/>
<use href="#sil-${id}" fill="${t.color}"/>
${t.clip ? `<g clip-path="url(#clip-${id})">${paint}</g>` : paint}</svg>`;
}

// A mat's picture, drawn in white over the mat's colour.
export const icon = (inner) => `<svg class="icon" viewBox="0 0 100 100" aria-hidden="true" fill="#fff">${inner}</svg>`;
