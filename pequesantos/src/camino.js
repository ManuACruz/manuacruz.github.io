// El camino de oraciones y la cámara que lo sigue. Tres grupos de cuentas:
// - el colgante (rezos iniciales), que cuelga en vertical de la medalla, de la cruz hacia arriba;
// - la línea de las cinco decenas, que al final se dobla en el círculo del rosario;
// - los rezos finales, en fila dentro del círculo (la Salve en el centro).
// Cada grupo tiene su opacidad (alfa) para enseñar solo lo que importa en cada momento.
import { TAM, trazar } from './formas.js';
import { EN_LINEA, POR_DECENA, INICIO } from './rosario.js';
import { clamp, lerp, drawParticles } from './fx.js';

const GAP = 0.8; // espacio extra entre decenas (unidad = separación entre cuentas)

export class Camino {
  constructor(canvas) {
    this.cv = canvas;
    this.ctx = canvas.getContext('2d');
    this.W = 1; this.H = 1; this.dpr = 1;
    this.estrellas = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: 0.4 + Math.random() * 1.3, f: Math.random() * 6.28 }));
    // posición en línea de cada cuenta y longitud total (con el hueco de cierre del círculo)
    this.lx = [];
    let x = 0;
    for (let i = 0; i < EN_LINEA; i++) {
      if (i > 0 && i % POR_DECENA === 0) x += GAP;
      this.lx.push(x);
      x += 1;
    }
    const first = this.lx[0], last = this.lx[EN_LINEA - 1];
    this.mid = (first + last) / 2;
    this.L = last - first + 1 + GAP;
    this.cam = { x: 0, y: 0, s: 50, ax: 0, ay: 0 };
    this.colores = ['#fff6c8', '#f4bd3a', '#a8690c', 'rgba(255,196,70,0.85)']; // estilo de las cuentas hechas
    this.reset([]);
  }

  reset(seq) {
    this.seq = seq;
    this.estado = new Array(seq.length).fill(0); // 0 vacía, 1 dorada
    this.pop = new Array(seq.length).fill(-9);
    this.esc = new Array(seq.length).fill(0.8); // tamaño mostrado de cada hueco (se suaviza)
    this.av = new Array(seq.length).fill(1); // opacidad propia de cada cuenta (se suaviza)
    this.tPrev = null;
    this.actual = 0;
    this.llamar = false; // la forma está lista: el hueco llama más la atención
    this.morph = 0; // 0 línea, 1 círculo
    this.alfa = { inicio: 1, decena: 0, final: 0 }; // opacidad de cada grupo (se suaviza hacia alfaObj)
    this.alfaObj = { inicio: 1, decena: 0, final: 0 };
    this.ola = null; // { t0, a, b }: ola de brillo sobre un tramo
    this.modo = 'foco'; // 'foco' sigue la cuenta actual, 'ver' encuadra todo en la región
    this.region = { x: 0, y: 0, w: 1, h: 1 };
    this.franja = 1; // opacidad de la banda inferior
    this.visible = 1;
    this.primerCuadro = true;
    this.rango = null; // [a, b]: cuentas a encuadrar en modo 'ver' si la línea entera no cabe
    this.scroll = 0; // desplazamiento manual del camino (en cuentas), para ver cómo vas
    this.agarrado = false;
    this.foco = 0;
  }

  // Cambia la secuencia por otra más larga (rezos finales opcionales) sin perder el estado.
  ampliar(seq) {
    const n0 = this.seq.length;
    this.seq = seq;
    for (let i = n0; i < seq.length; i++) {
      this.estado.push(0);
      this.pop.push(-9);
      this.esc.push(0.4);
      this.av.push(1);
    }
  }

  resize(W, H) {
    this.W = W; this.H = H;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.cv.width = Math.round(W * this.dpr);
    this.cv.height = Math.round(H * this.dpr);
    this.cv.style.width = W + 'px';
    this.cv.style.height = H + 'px';
    const g = this.ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1a1636');
    g.addColorStop(0.55, '#262052');
    g.addColorStop(1, '#2f2560');
    this.fondo = g;
  }

  radioCirculo() {
    return this.L / (Math.PI * 2);
  }

  // Punto de la línea a una distancia s de su centro, doblada según morph.
  doblar(s) {
    if (this.morph < 1e-4) return { x: s, y: 0 };
    const r = this.L / (this.morph * Math.PI * 2);
    const a = s / r;
    return { x: r * Math.sin(a), y: r * (1 - Math.cos(a)) };
  }

  // Posición en el mundo de la cuenta i (y hacia abajo).
  pos(i) {
    const it = this.seq[i];
    if (!it) return { x: 0, y: 0 };
    if (it.zona === 'decena') return this.doblar(this.lx[it.k] - this.mid);
    if (it.zona === 'inicio') {
      const m = this.medalla();
      return { x: m.x, y: m.y + 1 + (INICIO - 1 - it.k) * 1.05 };
    }
    return { x: it.k * 1.1, y: this.radioCirculo() * this.morph };
  }

  // La medalla une el colgante con los dos extremos de la línea: a la izquierda de la línea
  // mientras es recta, abajo del todo cuando se cierra el círculo.
  medalla() {
    const p = this.doblar(-this.L / 2);
    return { x: p.x, y: p.y + 0.25 * this.morph };
  }

  aPantalla(p) {
    const c = this.cam;
    return { x: c.ax + (p.x - c.x) * c.s, y: c.ay + (p.y - c.y) * c.s };
  }

  slot(i) {
    return this.aPantalla(this.pos(i));
  }

  // Caja de las cuentas a..b (por defecto, las de los grupos que se quieren ver).
  caja(a = 0, b = this.seq.length - 1) {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let i = a; i <= b; i++) {
      if (this.alfaObj[this.seq[i].zona] < 0.5) continue;
      const p = this.pos(i);
      x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
    }
    return { x0: x0 - 0.7, x1: x1 + 0.7, y0: y0 - 0.7, y1: y1 + 0.7 };
  }

  objetivo() {
    const R = this.region;
    if (this.modo === 'foco') {
      // entre una oración y otra (actual = -1) la cámara se queda donde estaba
      if (this.actual >= 0) this.foco = this.actual;
      const f = this.foco ?? 0;
      const p = this.pos(f);
      if (this.seq[f]?.zona === 'decena') {
        // solo se enseña (y se recorre) la decena que se está rezando
        const d0 = INICIO + this.seq[f].decena * POR_DECENA;
        const x0 = this.pos(d0).x, x1 = this.pos(d0 + POR_DECENA - 1).x;
        this.scroll = clamp(this.scroll, x0 - p.x, x1 - p.x);
      } else this.scroll = 0;
      return { x: p.x + this.scroll, y: p.y, s: clamp(Math.min(R.w * 0.17, R.h * 0.5), 40, 96), ax: R.x + R.w / 2, ay: R.y + R.h / 2 };
    }
    let b = this.caja();
    let s = Math.min(R.w / (b.x1 - b.x0), R.h / (b.y1 - b.y0), 72);
    // en pantallas estrechas la línea entera queda diminuta: se encuadra la decena que importa
    if (this.rango && this.morph < 0.01 && s < 20) {
      b = this.caja(Math.max(INICIO, this.rango[0] - 2), Math.min(INICIO + EN_LINEA - 1, this.rango[1] + 2));
      s = Math.min(R.w / (b.x1 - b.x0), R.h / (b.y1 - b.y0), 72);
    }
    return { x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2, s, ax: R.x + R.w / 2, ay: R.y + R.h / 2 };
  }

  update(dt) {
    const ka = 1 - Math.exp(-dt * 5);
    for (const z in this.alfa) this.alfa[z] += (this.alfaObj[z] - this.alfa[z]) * ka;
    const o = this.objetivo();
    const k = this.primerCuadro ? 1 : 1 - Math.exp(-dt * 4.5);
    this.primerCuadro = false;
    const c = this.cam;
    c.x = lerp(c.x, o.x, this.agarrado ? 1 : k); c.y = lerp(c.y, o.y, k); c.s = lerp(c.s, o.s, k);
    c.ax = lerp(c.ax, o.ax, k); c.ay = lerp(c.ay, o.ay, k);
  }

  draw(t, tranquilo) {
    const { ctx, W, H, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = this.fondo;
    ctx.fillRect(0, 0, W, H);
    for (const e of this.estrellas) {
      const a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * (tranquilo ? 0.4 : 0.9) + e.f));
      ctx.globalAlpha = a;
      ctx.fillStyle = '#fff6dd';
      ctx.beginPath();
      ctx.arc(e.x * W, e.y * H, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!this.seq.length || this.visible <= 0) {
      drawParticles(ctx, true);
      return;
    }

    ctx.globalAlpha = this.visible;
    // banda inferior
    if (this.franja > 0.01) {
      const R = this.region;
      const g = ctx.createLinearGradient(0, R.y - 24, 0, R.y + R.h);
      g.addColorStop(0, 'rgba(10,8,30,0)');
      g.addColorStop(0.3, `rgba(10,8,30,${0.35 * this.franja})`);
      g.addColorStop(1, `rgba(10,8,30,${0.55 * this.franja})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, R.y - 24, W, R.h + 24);
    }

    const s = this.cam.s;
    const n = this.seq.length;
    const dt = this.tPrev == null ? 0 : Math.min(0.1, Math.max(0, t - this.tPrev));
    this.tPrev = t;
    const ks = 1 - Math.exp(-dt * 9);
    const pts = [];
    for (let i = 0; i < n; i++) pts.push(this.aPantalla(this.pos(i)));

    const A = this.alfa, vis = this.visible;
    const P0 = INICIO, P1 = INICIO + EN_LINEA - 1; // primera y última cuenta de la línea
    // Siguiendo una cuenta de la línea solo se ve su decena: el Rosario entero abruma.
    const itF = this.seq[this.foco];
    const sola = this.modo === 'foco' && itF?.zona === 'decena' ? itF.decena : -1;
    this.solaK = (this.solaK ?? 0) + ((sola >= 0 ? 1 : 0) - (this.solaK ?? 0)) * ks;
    const entera = 1 - this.solaK; // lo que solo se ve con la línea entera

    // Siguiendo una cuenta, el camino no sale de su franja: el colgante vertical
    // se metería detrás de la gota. Se recorta con un borde suave arriba.
    const recorte = this.modo === 'foco';
    const techo = this.region.y - s * 0.35;
    ctx.save();
    if (recorte) {
      ctx.beginPath();
      ctx.rect(0, techo, W, H - techo);
      ctx.clip();
    }

    // cordón: de la cruz del colgante a la medalla y, desde ella, toda la línea
    const lw = Math.max(1, s * 0.05);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = lw;
    const cerrado = this.morph > 0.985;
    const med = this.aPantalla(this.medalla());
    const trazo = (lista, color, alfa) => {
      if (alfa <= 0.01 || lista.length < 2) return;
      ctx.globalAlpha = vis * alfa;
      ctx.strokeStyle = color;
      ctx.beginPath();
      lista.forEach((q, k) => (k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)));
      ctx.stroke();
    };
    const GRIS = 'rgba(190,180,230,0.28)', ORO = 'rgba(255,205,90,0.7)';
    const colg = pts.slice(0, INICIO);
    const linea = pts.slice(P0, P1 + 1);
    let hechasC = 0, hechasL = 0;
    for (let i = 0; i < INICIO; i++) if (this.estado[i]) hechasC = i + 1;
    for (let i = P0; i <= P1; i++) if (this.estado[i]) hechasL = i - P0 + 1;
    trazo([...colg, med], GRIS, A.inicio);
    trazo(colg.slice(0, hechasC), ORO, A.inicio);
    if (hechasC === INICIO) trazo([colg[INICIO - 1], med], ORO, A.inicio);
    trazo([med, ...linea], GRIS, A.decena * entera);
    if (hechasL) trazo([med, ...linea.slice(0, hechasL)], ORO, A.decena * entera);
    if (sola >= 0) {
      const a = sola * POR_DECENA, b = a + POR_DECENA;
      trazo(linea.slice(a, b), GRIS, A.decena * this.solaK);
      if (hechasL > a + 1) trazo(linea.slice(a, Math.min(b, hechasL)), ORO, A.decena * this.solaK);
    }
    if (cerrado) {
      const k = clamp((this.morph - 0.985) / 0.015, 0, 1);
      trazo([pts[P1], med], hechasL === EN_LINEA ? ORO : GRIS, A.decena * k);
    }
    // fila de los rezos finales
    const fin = pts.slice(P1 + 1);
    trazo(fin, GRIS, A.final);
    // medalla de unión
    const am = Math.max(A.inicio, A.decena * entera);
    if (am > 0.01) {
      ctx.globalAlpha = vis * am;
      this.cuenta(ctx, med.x, med.y, s * 0.22, 'circulo', 1, 0, t, tranquilo);
    }

    // separadores entre decenas y número de cada decena
    ctx.globalAlpha = vis * A.decena * entera;
    ctx.strokeStyle = 'rgba(255,224,138,0.55)';
    ctx.lineWidth = Math.max(1.5, s * 0.05);
    for (let d = 1; d < 5 && A.decena * entera > 0.01; d++) {
      const a = pts[P0 + d * POR_DECENA - 1], b = pts[P0 + d * POR_DECENA];
      const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
      const nx = -dy / l, ny = dx / l, L = s * 0.42;
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      ctx.beginPath();
      ctx.moveTo(mx - nx * L, my - ny * L);
      ctx.lineTo(mx + nx * L, my + ny * L);
      ctx.stroke();
    }
    if (this.morph < 0.15 && s > 30 && A.decena * entera > 0.01) {
      ctx.globalAlpha = vis * A.decena * entera * (1 - this.morph / 0.15);
      ctx.font = `700 ${Math.round(s * 0.26)}px ui-rounded, "Segoe UI", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let d = 0; d < 5; d++) {
        const a = pts[P0 + d * POR_DECENA];
        const hecha = this.estado[P0 + d * POR_DECENA + POR_DECENA - 1];
        ctx.fillStyle = hecha ? 'rgba(255,214,110,0.85)' : 'rgba(200,192,235,0.55)';
        ctx.fillText(`${d + 1}ª decena`, a.x, a.y - s * 0.8);
      }
    }
    ctx.globalAlpha = vis;

    // cuentas
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      const it = this.seq[i];
      this.av[i] += ((sola >= 0 && it.zona === 'decena' && it.decena !== sola ? 0 : 1) - this.av[i]) * ks;
      let ag = A[it.zona] * this.av[i];
      if (recorte) ag *= clamp((p.y - techo) / (s * 0.7), 0, 1);
      if (ag <= 0.01) continue;
      ctx.globalAlpha = vis * ag;
      const forma = this.seq[i].forma;
      // tamaño del hueco según su estado: pendiente pequeño, actual grande, esperando la forma aún más
      const objetivo = this.estado[i] ? 1 : i === this.actual ? (this.llamar ? 1.6 : 1.28) : 0.78;
      this.esc[i] += (objetivo - this.esc[i]) * ks;
      let r = TAM[forma] * s * this.esc[i];
      if (p.x < -r * 3 || p.x > W + r * 3 || p.y < -r * 3 || p.y > H + r * 3) continue;
      const tp = t - this.pop[i];
      if (tp >= 0 && tp < 0.6) r *= 1 + 0.45 * Math.sin((tp / 0.6) * Math.PI) * (1 - tp / 0.6);
      let ola = 0;
      if (this.ola && i >= this.ola.a && i <= this.ola.b) {
        const x = (t - this.ola.t0) * 14 - (i - this.ola.a);
        ola = Math.exp(-(x * x) / 4);
        r *= 1 + 0.35 * ola;
      }
      const esActual = i === this.actual && !this.estado[i];
      this.cuenta(ctx, p.x, p.y, r, forma, this.estado[i], esActual ? (this.llamar ? 2 : 1) : 0, t, tranquilo, ola);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
    drawParticles(ctx, true);
  }

  // Dibuja una cuenta. llamada: 0 nada, 1 resaltada, 2 esperando la forma.
  cuenta(ctx, x, y, r, forma, dorada, llamada, t, tranquilo, ola = 0) {
    ctx.save();
    ctx.translate(x, y);
    if (llamada) {
      const vel = llamada === 2 ? 6 : 3.2;
      const pulso = 0.5 + 0.5 * Math.sin(t * vel);
      const k = 1 + (llamada === 2 ? 0.1 : 0.04) * pulso;
      ctx.save();
      ctx.scale(k, k);
      ctx.shadowColor = 'rgba(255,215,120,0.95)';
      ctx.shadowBlur = r * (llamada === 2 ? 1.6 : 1) * (0.6 + 0.4 * pulso);
      trazar(ctx, forma, r);
      ctx.fillStyle = `rgba(255,225,150,${llamada === 2 ? 0.28 + 0.2 * pulso : 0.14})`;
      ctx.fill();
      ctx.lineWidth = Math.max(1.5, r * 0.14);
      ctx.strokeStyle = `rgba(255,224,140,${0.6 + 0.4 * pulso})`;
      ctx.stroke();
      ctx.restore();
      if (llamada === 2 && !tranquilo) {
        // anillo que se expande hacia fuera
        const f = (t * 1.2) % 1;
        ctx.globalAlpha *= 1 - f;
        ctx.strokeStyle = 'rgba(255,224,140,0.9)';
        ctx.lineWidth = Math.max(1, r * 0.08);
        ctx.scale(1.2 + f * 1.1, 1.2 + f * 1.1);
        trazar(ctx, forma, r);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }
    trazar(ctx, forma, r);
    if (dorada) {
      const g = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.05, 0, 0, r * 1.05);
      const c = this.colores;
      g.addColorStop(0, c[0]);
      g.addColorStop(0.45, c[1]);
      g.addColorStop(1, c[2]);
      ctx.shadowColor = c[3];
      ctx.shadowBlur = r * (tranquilo ? 0.5 : 0.9 + 0.3 * Math.sin(t * 2 + x * 0.05)) + ola * r * 2;
      ctx.fillStyle = g;
      ctx.fill();
      if (ola > 0.05) {
        ctx.fillStyle = `rgba(255,250,225,${ola * 0.7})`;
        ctx.fill();
      }
    } else {
      ctx.fillStyle = `rgba(120,112,165,${0.32 + ola * 0.4})`;
      ctx.fill();
      ctx.lineWidth = Math.max(1, r * 0.12);
      ctx.strokeStyle = `rgba(195,188,230,${0.5 + ola * 0.5})`;
      ctx.stroke();
    }
    ctx.restore();
  }
}
