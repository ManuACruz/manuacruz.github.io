// Hopper himself: a squishy frog-ish blob with a wide mouth and a long sticky tongue.
// Pure presentation: reads the sim's character, never changes it.
import { R } from './sim.js';
import { spring, clamp, lerp, ease, rand } from './fx.js';
import { INK, line, trace, ellipsePts, quadPts, hatch, wax, grain, layer, mix } from './crayon.js';

// Hopper's look (the user's pick, 2026-12-20): a wide, low, slightly lopsided green bean with two eye bumps on
// its top corners, dot eyes in their outer halves, a very wide mouth, crayon hatching and darker spots.
// Body space: x right (the way he faces), y down, feet on y = R.
const LOOK = {
  // the outline point at angle a (c = cos a, s = sin a, j = jelly wobble)
  shape: (c, s, j) => (s > 0 ? [c * (50 + 4 * s) * j, -6 + 33 * Math.pow(s, 0.6)] : [c * 50 * j, -6 + 36 * s * j * (1 + 0.1 * c)]),
  bumps: [[-43, -27, 12.5], [46, -30, 12.5]], // [x, y, r]
  eyes: [[-47, -28], [50, -31]],
  eyeR: 4.8,
  mouth: { L: [-31, -6], R: [36, -9], smile: [3, 12], open: 38 },
  cheeks: [[-38, 2], [43, -1]],
  spots: [[-20, -30, 7], [6, -37, 5], [25, -25, 7.5], [-3, -21, 4], [-36, -14, 4], [40, -12, 4], [12, -26, 3.5]], // [x, y, size]
};

const C = {
  body: '#93d64f',
  bodyLight: '#b8ec74',
  bodyDark: '#4f9a2a',
  mouth: '#6b1230',
  tongue: '#ff6f9c',
};

export class Blob {
  constructor() {
    this.reset(0, 0);
  }

  reset(x, y) {
    this.X = x;
    this.Y = y;
    this.vx = this.vy = 0;
    this.q = 1; // squash: <1 squashed, >1 stretched (vertical)
    this.vq = 0;
    this.ang = 0;
    this.vang = 0;
    this.face = 1;
    this.fs = 1;
    this.sx = this.sy = 1;
    this.st = 1; // stretch along velocity
    this.sa = 0;
    this.pupX = this.pupY = 0;
    this.blinkT = 2;
    this.blinkP = 1;
    this.mood = 'idle';
    this.moodT = 0;
    this.mouth = 0;
    this.tongue = { pin: null, ext: 0, rel: 0, rx: 0, ry: 0, whip: 0 };
    this.walkPh = 0;
    this.t = rand(0, 10);
    this.wob = 0;
    this.lick = 0;
    this.lickT = 5;
    this.ox = 0;
    this.oy = 0;
    this.bob = 0;
    this.state = 'stand';
    this.scale = 1;
    this.alpha = 1;
  }

  // --- reactions (called by the game on sim events) ---
  squash(amount) {
    this.vq -= amount; // negative velocity squashes
    this.wob = Math.min(1.5, this.wob + amount * 0.08);
  }

  stretch(amount) {
    this.vq += amount;
  }

  setMood(m, dur = 0.8) {
    this.mood = m;
    this.moodT = dur;
  }

  grab(pin) {
    const tg = this.tongue;
    if (tg.pin && tg.pin !== pin) this.release();
    if (tg.pin === pin) return;
    tg.pin = pin;
    tg.ext = 0;
    tg.whip = 1;
  }

  release() {
    const tg = this.tongue;
    if (!tg.pin) return false;
    const tip = this.tip();
    tg.rx = tip.x;
    tg.ry = tip.y;
    tg.rel = 1;
    tg.pin = null;
    return true;
  }

  // --- simulation of the look ---
  update(dt, ch, look) {
    this.t += dt;
    const nx = ch.x + this.ox, ny = ch.y + this.oy;
    let ivx = (nx - this.X) / Math.max(dt, 1e-4), ivy = (ny - this.Y) / Math.max(dt, 1e-4);
    if (Math.hypot(nx - this.X, ny - this.Y) > 200) ivx = ivy = 0;
    const k = 1 - Math.exp(-dt * 18);
    this.vx = lerp(this.vx, ivx, k);
    this.vy = lerp(this.vy, ivy, k);
    this.X = nx;
    this.Y = ny;
    const st = ch.state;
    this.state = st;

    // squash spring (jelly)
    let tq = 1;
    if (st === 'stand' || st === 'won' || st === 'hang') tq = 1 + 0.035 * Math.sin(this.t * 3.1);
    [this.q, this.vq] = spring(this.q, tq, this.vq, 420, 10, dt);
    this.q = clamp(this.q, 0.45, 1.7);
    this.wob = Math.max(0, this.wob - dt * 1.2);

    // waddle
    if (st === 'walk') {
      const prev = this.walkPh;
      this.walkPh += dt * 15;
      if (Math.floor(prev / Math.PI) !== Math.floor(this.walkPh / Math.PI)) {
        this.vq -= 2.2;
        this.onStep && this.onStep();
      }
    } else this.walkPh = 0;
    const bobT = st === 'walk' ? Math.abs(Math.sin(this.walkPh)) * 7 : 0;
    this.bob = lerp(this.bob, bobT, 1 - Math.exp(-dt * 30));

    // tilt
    let ta = 0;
    const pin = ch.pin;
    const attached = pin && (st === 'hang' || st === 'swing' || st === 'travel');
    // on the tongue, face the pin's side (a little twirl as a swing passes under it)
    let ft = ch.face;
    if (attached) {
      const dx = pin.x - ch.x;
      if (this.attFace == null) this.attFace = ch.face;
      if (Math.abs(dx) > 25) this.attFace = Math.sign(dx);
      ft = this.attFace;
    } else this.attFace = null;
    if (attached) {
      // body hangs below the tongue, tilted back so the face looks up at the pin
      ta = Math.atan2(pin.x - ch.x, -(pin.y - ch.y)) - ft * 0.5;
      if (st === 'travel') ta *= 0.8;
    } else if (st === 'air' || st === 'dead') ta = clamp(this.vx / 1700, -0.5, 0.5);
    else if (st === 'walk') ta = Math.sin(this.walkPh) * 0.1 + ch.face * 0.06;
    [this.ang, this.vang] = spring(this.ang, ta, this.vang, st === 'swing' ? 500 : 240, st === 'swing' ? 26 : 13, dt);

    // stretch along velocity in flight
    const sp = Math.hypot(this.vx, this.vy);
    const tst = st === 'air' || st === 'travel' || st === 'dead' ? 1 + clamp((sp - 150) / 2600, 0, 0.42) : 1;
    this.st = lerp(this.st, tst, 1 - Math.exp(-dt * 20));
    if (sp > 60) this.sa = Math.atan2(this.vy, this.vx);

    // facing flip (thin in the middle of a turn)
    this.face += (ft - this.face) * (1 - Math.exp(-dt * 14));
    this.fs = Math.sign(this.face || 1) * Math.max(0.18, Math.abs(this.face));
    this.sy = this.q;
    this.sx = 1 / Math.pow(this.q, 0.85);

    // eyes
    let lx = 0, ly = 0;
    if (look) {
      const dx = look.x - this.X, dy = look.y - (this.Y - 40);
      const c = Math.cos(this.ang), s = Math.sin(this.ang);
      lx = (dx * c + dy * s) * Math.sign(this.fs);
      ly = -dx * s + dy * c;
      const d = Math.hypot(lx, ly) || 1;
      const m = Math.min(1, d / 120) * 4.6;
      lx = (lx / d) * m;
      ly = (ly / d) * m;
    } else if (st === 'air') ly = this.vy > 0 ? 3.5 : -3;
    this.pupX = lerp(this.pupX, lx, 1 - Math.exp(-dt * 16));
    this.pupY = lerp(this.pupY, ly, 1 - Math.exp(-dt * 16));
    this.blinkT -= dt;
    if (this.blinkT <= 0) {
      this.blinkP = 0;
      this.blinkT = rand(1.8, 4.5);
      if (Math.random() < 0.2) this.blinkT = 0.25; // double blink
    }
    this.blinkP = Math.min(1, this.blinkP + dt / 0.17);
    if (this.moodT > 0) {
      this.moodT -= dt;
      if (this.moodT <= 0) this.mood = 'idle';
    }

    // tongue
    const tg = this.tongue;
    if (tg.pin) tg.ext = Math.min(1, tg.ext + dt / 0.1);
    else if (tg.rel > 0) tg.rel = Math.max(0, tg.rel - dt / 0.14);
    tg.whip = Math.max(0, tg.whip - dt * 3);

    // idle lip-lick
    if (st === 'stand' && !tg.pin && tg.rel === 0 && this.mood === 'idle') {
      this.lickT -= dt;
      if (this.lickT <= 0) {
        this.lick = 0.0001;
        this.lickT = rand(3.5, 7);
      }
    }
    if (this.lick > 0) {
      this.lick += dt / 0.55;
      if (this.lick >= 1) this.lick = 0;
    }

    // mouth
    let tm = 0;
    if (tg.pin || tg.rel > 0) tm = 0.9;
    else if (this.mood === 'happy' || st === 'won') tm = 0.85;
    else if (this.mood === 'scared' || st === 'dead') tm = 0.7;
    else if (this.lick > 0) tm = 0.45;
    else if (st === 'air') tm = this.vy < 0 ? 0.55 : 0.35;
    this.mouth = lerp(this.mouth, tm, 1 - Math.exp(-dt * 22));
  }

  // local body point -> world
  toWorld(lx, ly) {
    let x = lx * this.fs * this.sx * this.scale, y = ((ly - R) * this.sy + R) * this.scale;
    const c = Math.cos(this.ang), s = Math.sin(this.ang);
    [x, y] = [x * c - y * s, x * s + y * c];
    if (this.st !== 1) {
      const ca = Math.cos(this.sa), sa = Math.sin(this.sa);
      let u = x * ca + y * sa, v = -x * sa + y * ca;
      u *= this.st;
      v /= this.st;
      x = u * ca - v * sa;
      y = u * sa + v * ca;
    }
    return { x: x + this.X, y: y + this.Y - this.bob };
  }

  mouthPos() {
    const m = LOOK.mouth;
    return this.toWorld((m.L[0] + m.R[0]) / 2, (m.L[1] + m.R[1]) / 2 + 3 + 12 * this.mouth);
  }

  tip() {
    const tg = this.tongue, m = this.mouthPos();
    if (tg.pin) {
      const e = ease.backOut(tg.ext);
      return { x: lerp(m.x, tg.pin.cx, e), y: lerp(m.y, tg.pin.cy, e) };
    }
    if (tg.rel > 0) {
      const e = tg.rel * tg.rel;
      return { x: lerp(m.x, tg.rx, e), y: lerp(m.y, tg.ry, e) };
    }
    return m;
  }

  // --- drawing (world space) ---
  // The body goes through a small layer of its own: there the crayon outline is cut down to one
  // silhouette, the wax goes in behind it and paper grain is eaten into both, without touching the page.
  draw(ctx) {
    const M = ctx.getTransform();
    const sd = Math.hypot(M.a, M.b) * Math.max(1, this.scale);
    const half = Math.max(8, Math.ceil(125 * sd)), size = half * 2;
    const wx = this.X, wy = this.Y - this.bob - 12;
    const ox = Math.round(M.a * wx + M.c * wy + M.e) - half, oy = Math.round(M.b * wx + M.d * wy + M.f) - half;
    const L = this.layerFor(size), lx = L.getContext('2d');
    lx.setTransform(1, 0, 0, 1, 0, 0);
    lx.globalCompositeOperation = 'source-over';
    lx.globalAlpha = 1;
    lx.clearRect(0, 0, size + 2, size + 2);
    lx.setTransform(M.a, M.b, M.c, M.d, M.e - ox, M.f - oy);
    lx.translate(this.X, this.Y - this.bob);
    if (this.st !== 1) {
      lx.rotate(this.sa);
      lx.scale(this.st, 1 / this.st);
      lx.rotate(-this.sa);
    }
    lx.rotate(this.ang);
    lx.scale(this.scale, this.scale);
    lx.translate(0, R);
    lx.scale(this.fs * this.sx, this.sy);
    lx.translate(0, -R);
    this.drawBody(lx);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha *= this.alpha;
    ctx.drawImage(L, 0, 0, size, size, ox, oy, size, size);
    ctx.restore();
    this.drawTongue(ctx);
  }

  layerFor(size) {
    const c = this.layerC;
    if (c && c.width >= size && c.height >= size) return c;
    return (this.layerC = layer(Math.max(size, c?.width || 0), Math.max(size, c?.height || 0)));
  }

  // The outline, sampled along its smoothing curves (body space).
  bodyPts() {
    const N = 20, t = this.t, w = this.wob;
    const pts = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const c = Math.cos(a), s = Math.sin(a);
      const j = 1 + w * 0.06 * Math.sin(a * 3 + t * 11) + 0.015 * Math.sin(a * 2 - t * 2.7);
      pts.push(LOOK.shape(c, s, j));
    }
    const out = [];
    for (let i = 0; i < N; i++) {
      const p = pts[i], n = pts[(i + 1) % N], q = pts[(i + N - 1) % N];
      const a0 = (q[0] + p[0]) / 2, a1 = (q[1] + p[1]) / 2, b0 = (p[0] + n[0]) / 2, b1 = (p[1] + n[1]) / 2;
      for (let k = 0; k < 4; k++) {
        const s = k / 4, u = 1 - s;
        out.push([u * u * a0 + 2 * u * s * p[0] + s * s * b0, u * u * a1 + 2 * u * s * p[1] + s * s * b1]);
      }
    }
    return out;
  }

  // 1. the crayon outline of body and eye bumps, paper grain in the line only; 2. their insides cut away, so
  // one silhouette line is left; 3. the colour behind it, right up to the line (opaque); 4. the texture,
  // cheeks, dot eyes and the wide mouth. Nothing in it is random, so it never boils.
  drawBody(ctx) {
    const body = this.bodyPts();
    const parts = [body, ...LOOK.bumps.map(([x, y, r]) => ellipsePts(x, y, r, r, 24))];
    parts.forEach((p, i) => line(ctx, p, { closed: true, color: INK, width: 8.5, seed: 101 + i, amp: 1.3, freq: 14 }));
    grain(ctx, 0.38, 0.5, 2);
    grain(ctx, 0.2, 0.35, 4);
    const path = () => {
      ctx.beginPath();
      for (const p of parts) {
        ctx.moveTo(p[0][0], p[0][1]);
        for (let i = 1; i < p.length; i++) ctx.lineTo(p[i][0], p[i][1]);
        ctx.closePath();
      }
    };
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    path();
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-over';
    ctx.fillStyle = C.body;
    path();
    ctx.fill();
    ctx.restore();

    ctx.save();
    path();
    ctx.clip();
    this.texture(ctx);
    ctx.restore();

    const pink = mix(C.body, '#ff5c96', 0.6);
    LOOK.cheeks.forEach(([cx, cy], i) => wax(ctx, ellipsePts(cx, cy, 6.5, 4, 14), { color: pink, seed: 180 + i, offset: [0, 0], amp: 0.6 }));
    LOOK.eyes.forEach((e, i) => this.drawDot(ctx, e, LOOK.eyeR, i));
    this.drawMouth(ctx);
  }

  // The crayon texture inside the body (body space, clipped to it): light hatching and darker spots.
  texture(ctx) {
    hatch(ctx, { x0: -66, y0: -80, x1: 66, y1: 40 }, { color: C.bodyLight, under: C.body, seed: 5, gap: 6, alpha: 0.55, width: 2, slope: 0.6 });
    const dark = mix(C.body, C.bodyDark, 0.5);
    for (const [x, y, s] of LOOK.spots) wax(ctx, ellipsePts(x, y, s * 1.2, s, 14), { color: dark, seed: 300 + x, offset: [0, 0], amp: 0.8 });
  }

  // A dot eye. It shifts a little to look, blinks to a dash, squints when happy, crosses when dizzy,
  // shrinks when scared. No eyebrows (the user's call): a sad Hopper drops his eyes a little and frowns.
  drawDot(ctx, [ex, ey], r, i) {
    const mood = this.mood, st = this.state, pen = { color: INK, amp: 0.4, seed: 130 + i };
    if (mood === 'happy' || st === 'won') {
      line(ctx, quadPts(ex - 6, ey + 2, ex, ey - 7, ex + 6, ey + 2, 6), { ...pen, width: 3.8 });
      return;
    }
    if (mood === 'dizzy' || st === 'dead') {
      line(ctx, [[ex - 5, ey - 5], [ex + 5, ey + 5]], { ...pen, width: 3.2 });
      line(ctx, [[ex + 5, ey - 5], [ex - 5, ey + 5]], { ...pen, width: 3.2, seed: 134 + i });
      return;
    }
    if (this.blinkP < 1) {
      line(ctx, [[ex - 5, ey], [ex + 5, ey]], { ...pen, width: 3.2 });
      return;
    }
    const sad = mood === 'sad' ? 2 : 0;
    const x = ex + this.pupX * 0.45, y = ey + sad + this.pupY * 0.45, rr = mood === 'scared' ? r * 0.7 : r;
    wax(ctx, ellipsePts(x, y, rr, rr * 1.15, 14), { color: INK, seed: 138 + i, offset: [0, 0], amp: 0.5 });
  }

  // The wide mouth between the eyes: a smile line when shut, opening downwards.
  drawMouth(ctx) {
    const o = this.mouth, m = LOOK.mouth, [Lx, Ly] = m.L, [Rx, Ry] = m.R;
    const mx = m.smile[0], my = (Ly + Ry) / 2;
    const pen = { color: INK, width: 4.5, amp: 0.6 };
    if (this.mood === 'sad' && o < 0.2) {
      line(ctx, quadPts(Lx + 6, Ly + 4, mx, my - 8, Rx - 6, Ry + 4), { ...pen, seed: 140 });
      return;
    }
    if (o < 0.06) {
      line(ctx, quadPts(Lx, Ly, mx, m.smile[1], Rx, Ry), { ...pen, seed: 141 });
      line(ctx, quadPts(Lx - 3, Ly - 4, Lx - 1, Ly + 1, Lx + 2, Ly + 2, 5), { ...pen, width: 3, seed: 142 });
      line(ctx, quadPts(Rx + 3, Ry - 4, Rx + 1, Ry + 1, Rx - 2, Ry + 2, 5), { ...pen, width: 3, seed: 143 });
      return;
    }
    const top = quadPts(Lx, Ly, mx, my + 4 * (1 - o) - 2, Rx, Ry, 12);
    const bot = quadPts(Rx, Ry, mx + 3, my + 11 + m.open * o, Lx, Ly, 12);
    const rim = [...top, ...bot.slice(1, -1)];
    trace(ctx, rim, true);
    ctx.fillStyle = C.mouth;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = C.tongue;
    ctx.beginPath();
    ctx.ellipse(mx + 3, my + 8 + m.open * o * 0.55, 19, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    line(ctx, rim, { ...pen, closed: true, seed: 144 });
  }

  drawTongue(ctx) {
    const tg = this.tongue;
    const m = this.mouthPos();
    if (this.lick > 0 && !tg.pin && tg.rel === 0) {
      // a little lip-lick
      const k = Math.sin(this.lick * Math.PI);
      const f = Math.sign(this.fs);
      const a = this.ang - 0.9 * f + this.lick * 1.6 * f;
      const len = 26 * k;
      const tx = m.x + Math.sin(a) * len * f, ty = m.y - Math.cos(a) * len * 0.6;
      this.strokeTongue(ctx, m.x, m.y, (m.x + tx) / 2 + 6 * f, (m.y + ty) / 2 + 6, tx, ty, 10, 7);
      return;
    }
    if (!tg.pin && tg.rel <= 0) return;
    const p = this.tip();
    const dx = p.x - m.x, dy = p.y - m.y;
    const d = Math.hypot(dx, dy) || 1;
    const nx = -dy / d, ny = dx / d;
    const wig = tg.pin ? Math.sin(this.t * 34) * 22 * tg.whip + Math.sin(this.t * 2.3) * 3 : Math.sin(this.t * 40) * 14 * tg.rel;
    // the tongue leaves the mouth forwards, then bends towards the pin (so it never crosses the eyes)
    const f = Math.sign(this.fs), ca = Math.cos(this.ang), sa = Math.sin(this.ang);
    const fx = f * ca + 0.35 * sa, fy = f * sa - 0.35 * ca;
    const k = clamp(d * 0.3, 8, 55);
    const cx = m.x + fx * k + nx * wig, cy = m.y + fy * k + ny * wig;
    const w = clamp(15 - d / 60, 9, 14);
    this.strokeTongue(ctx, m.x, m.y, cx, cy, p.x, p.y, w, w * 0.8);
  }

  strokeTongue(ctx, x0, y0, cx, cy, x1, y1, w, tipR) {
    ctx.lineCap = 'round';
    line(ctx, quadPts(x0, y0, cx, cy, x1, y1, 14), { color: INK, width: w + 5, seed: 150, amp: 0.7 });
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(x1, y1, tipR + 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = C.tongue;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.stroke();
    ctx.fillStyle = C.tongue;
    ctx.beginPath();
    ctx.arc(x1, y1, tipR, 0, Math.PI * 2);
    ctx.fill();
    // centre groove + shine
    ctx.strokeStyle = mix(C.tongue, '#ffffff', 0.35);
    ctx.lineWidth = Math.max(2, w * 0.22);
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.stroke();
    ctx.fillStyle = mix(C.tongue, '#ffffff', 0.6);
    ctx.beginPath();
    ctx.arc(x1 - tipR * 0.3, y1 - tipR * 0.35, tipR * 0.3, 0, Math.PI * 2);
    ctx.fill();
  }
}
