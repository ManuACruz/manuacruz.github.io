// La forma central: un canvas WebGL con un shader de líquido dorado.
// La forma se define por SDF (y hacia arriba), parecida al trazado de formas.js.
import { FORMA_ID } from './formas.js';

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform float uTime, uFill, uShape, uFlash, uFull, uCalm, uPx;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float ndot(vec2 a, vec2 b) { return a.x * b.x - a.y * b.y; }
float dot2(vec2 v) { return dot(v, v); }
float sdBox(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float sdRhombus(vec2 p, vec2 b) {
  p = abs(p);
  float h = clamp((-2.0 * ndot(p, b) + ndot(b, b)) / dot(b, b), -1.0, 1.0);
  float d = length(p - 0.5 * b * vec2(1.0 - h, 1.0 + h));
  return d * sign(p.x * b.y + p.y * b.x - b.x * b.y);
}
float sdHeart(vec2 p) {
  p.x = abs(p.x);
  if (p.y + p.x > 1.0) return sqrt(dot2(p - vec2(0.25, 0.75))) - sqrt(2.0) / 4.0;
  return sqrt(min(dot2(p - vec2(0.0, 1.0)), dot2(p - 0.5 * max(p.x + p.y, 0.0)))) * sign(p.x - p.y);
}
float sdEqTri(vec2 p, float r) {
  const float k = 1.7320508;
  p.x = abs(p.x) - r;
  p.y = p.y + r / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  p.x -= clamp(p.x, -2.0 * r, 0.0);
  return -length(p) * sign(p.y);
}
float sdUnevenCapsule(vec2 p, float r1, float r2, float h) {
  p.x = abs(p.x);
  float b = (r1 - r2) / h;
  float a = sqrt(1.0 - b * b);
  float k = dot(p, vec2(-b, a));
  if (k < 0.0) return length(p) - r1;
  if (k > a * h) return length(p - vec2(0.0, h)) - r2;
  return dot(p, vec2(a, b)) - r1;
}
float sdStar5(vec2 p, float r, float rf) {
  const vec2 k1 = vec2(0.809016994375, -0.587785252292);
  const vec2 k2 = vec2(-0.809016994375, -0.587785252292);
  p.x = abs(p.x);
  p -= 2.0 * max(dot(k1, p), 0.0) * k1;
  p -= 2.0 * max(dot(k2, p), 0.0) * k2;
  p.x = abs(p.x);
  p.y -= r;
  vec2 ba = rf * vec2(-k1.y, k1.x) - vec2(0.0, 1.0);
  float h = clamp(dot(p, ba) / dot(ba, ba), 0.0, r);
  return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y);
}
float shape(vec2 p) {
  if (uShape < 0.5) return length(p) - 0.78;
  if (uShape < 1.5) {
    float v = sdBox(p, vec2(0.13, 0.81));
    float h = sdBox(p - vec2(0.0, 0.32), vec2(0.56, 0.13));
    return min(v, h) - 0.04;
  }
  if (uShape < 2.5) return sdRhombus(p, vec2(0.62, 0.88)) - 0.03;
  if (uShape < 3.5) return sdHeart((p + vec2(0.0, 0.86)) / 1.56) * 1.56;
  if (uShape < 4.5) return min(sdBox(p, vec2(0.19, 0.68)), sdBox(p, vec2(0.68, 0.19))) - 0.08;
  if (uShape < 5.5) return sdEqTri(p + vec2(0.0, 0.25), 0.78) - 0.06;
  if (uShape < 6.5) return sdUnevenCapsule(p + vec2(0.0, 0.3), 0.55, 0.06, 0.95);
  return sdStar5(p + vec2(0.0, 0.08), 0.86, 0.5) - 0.05;
}

void main() {
  vec2 p = (vUv * 2.0 - 1.0) * 1.38;
  float aa = uPx * 1.5;
  float d = shape(p);
  float inside = smoothstep(aa, -aa, d);

  // nivel del líquido con superficie ondulada (se calma al llenarse)
  float lvl = mix(-0.95, 0.98, uFill);
  float amp = 0.04 * (1.0 - uCalm * 0.7) * (1.0 - smoothstep(0.88, 1.0, uFill));
  float surf = lvl + amp * sin(p.x * 7.0 + uTime * 2.6) + amp * 0.6 * sin(p.x * 13.0 - uTime * 3.7 + 1.3);
  float liquid = smoothstep(aa, -aa, p.y - surf);
  if (uFill <= 0.001) liquid = 0.0;
  if (uFill >= 0.999) liquid = 1.0;

  // oro: claro en la superficie, ámbar en el fondo
  float depth = clamp((surf - p.y) / 1.7, 0.0, 1.0);
  vec3 gold = mix(vec3(1.0, 0.93, 0.62), vec3(0.97, 0.72, 0.18), smoothstep(0.0, 0.22, depth));
  gold = mix(gold, vec3(0.6, 0.36, 0.05), smoothstep(0.3, 1.1, depth));
  float c = sin(p.x * 9.0 + uTime * 1.3 + sin(p.y * 7.0 - uTime)) * sin(p.y * 8.0 - uTime * 1.7 + sin(p.x * 5.0 + uTime * 0.8));
  gold += vec3(1.0, 0.86, 0.45) * pow(max(c, 0.0), 3.0) * 0.4;
  gold += vec3(1.0, 0.96, 0.75) * exp(-abs(p.y - surf) * 55.0) * 0.9 * (1.0 - uFull);

  // burbujas que suben
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float bx = (hash(vec2(fi, 1.0)) - 0.5) * 1.1;
    float sp = 0.18 + hash(vec2(fi, 2.0)) * 0.25;
    float by = -0.95 + fract(uTime * sp + hash(vec2(fi, 3.0))) * (surf + 0.95);
    float br = 0.018 + hash(vec2(fi, 4.0)) * 0.022;
    float bd = length(p - vec2(bx + 0.03 * sin(uTime * 2.0 + fi), by));
    gold += vec3(1.0, 0.97, 0.8) * smoothstep(br, br - aa * 1.5, bd) * smoothstep(br * 0.4, br, bd) * 0.9;
  }

  // destellos que parpadean
  vec2 g = p * 9.0; vec2 id = floor(g); vec2 f = fract(g) - 0.5;
  float h = hash(id);
  float tw = pow(max(0.0, sin(uTime * (1.5 + h * 3.0) + h * 40.0)), 24.0);
  vec2 off = (vec2(hash(id + 3.1), hash(id + 7.7)) - 0.5) * 0.6;
  gold += vec3(1.0, 0.98, 0.85) * smoothstep(0.09, 0.0, length(f - off)) * tw * 1.4;

  // brillo que recorre la forma cuando está llena
  float band = exp(-pow((p.x + p.y) - (mod(uTime * 1.1, 5.0) - 2.5) * 1.4, 2.0) * 6.0);
  gold += vec3(1.0, 0.97, 0.8) * band * 0.55 * uFull;
  gold += vec3(1.0, 0.95, 0.75) * uFlash * 0.6;

  // cristal vacío
  vec3 glass = vec3(0.17, 0.15, 0.3);
  float rimIn = smoothstep(-0.1, 0.0, d);
  glass += vec3(0.55, 0.52, 0.72) * rimIn * 0.45;
  glass += vec3(0.8) * exp(-dot2((p - vec2(-0.28, 0.42)) * vec2(2.4, 4.0))) * 0.12;

  vec3 col = mix(glass, gold, liquid);
  float alpha = mix(0.62, 1.0, liquid);

  // borde
  float edge = smoothstep(aa * 1.6, 0.0, abs(d) - 0.014);
  vec3 edgeCol = mix(vec3(0.66, 0.63, 0.8), vec3(1.0, 0.86, 0.45), max(liquid, uFill * 0.6));
  col = mix(col, edgeCol, edge * 0.85);
  alpha = max(alpha * inside, edge);

  // halo exterior y rayos
  float od = max(d, 0.0);
  float glow = exp(-od * mix(9.0, 4.5, uFlash)) * (0.22 * uFill + 1.0 * uFlash + 0.4 * uFull * (0.65 + 0.35 * sin(uTime * 3.0)));
  float ang = atan(p.y, p.x);
  float rays = pow(0.5 + 0.5 * sin(ang * 12.0 + uTime * 0.7), 10.0) * exp(-od * 2.6) * (uFull * 0.45 + uFlash * 0.8);
  vec2 q = abs(vUv * 2.0 - 1.0);
  float borde = smoothstep(1.0, 0.72, max(q.x, q.y)) * smoothstep(1.0, 0.8, length(vUv * 2.0 - 1.0));
  float halo = clamp((glow + rays) * (1.0 - inside) * borde, 0.0, 1.0);
  vec3 haloCol = vec3(1.0, 0.82, 0.38);

  vec3 rgb = col * alpha + haloCol * halo * (1.0 - alpha);
  float a = alpha + halo * (1.0 - alpha);
  gl_FragColor = vec4(rgb, a);
}`;

export class Liquido {
  constructor(canvas) {
    this.canvas = canvas;
    this.u = { time: 0, fill: 0, shape: 0, flash: 0, full: 0, calm: 0 };
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: true });
    this.gl = gl;
    if (!gl) return; // sin WebGL: main.js usa el respaldo 2D
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.loc = {};
    for (const k of ['uTime', 'uFill', 'uShape', 'uFlash', 'uFull', 'uCalm', 'uPx']) this.loc[k] = gl.getUniformLocation(prog, k);
    gl.clearColor(0, 0, 0, 0);
  }

  setForma(forma) {
    this.u.shape = FORMA_ID[forma];
  }

  resize(cssSize) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const px = Math.max(64, Math.round(cssSize * dpr));
    if (this.canvas.width !== px) {
      this.canvas.width = this.canvas.height = px;
    }
    this.canvas.style.width = this.canvas.style.height = cssSize + 'px';
  }

  draw() {
    const gl = this.gl;
    if (!gl) return;
    const u = this.u, L = this.loc;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(L.uTime, u.time);
    gl.uniform1f(L.uFill, u.fill);
    gl.uniform1f(L.uShape, u.shape);
    gl.uniform1f(L.uFlash, u.flash);
    gl.uniform1f(L.uFull, u.full);
    gl.uniform1f(L.uCalm, u.calm);
    gl.uniform1f(L.uPx, (2 * 1.38) / this.canvas.width);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}
