// PequeSantos: pantallas, flujo del rezo, guardado y ganchos de prueba (window.PS).
import { ORACIONES, MISTERIOS, ORDINALES, UI } from './textos.js';
import { construirSecuencia, misteriosDelDia, misterio, hoy, EN_LINEA, POR_DECENA } from './rosario.js';
import { Camino } from './camino.js';
import { Liquido } from './liquido.js';
import { Subtitulo } from './subtitulo.js';
import { arrastrable } from './arrastre.js';
import { emblema } from './misterios.js';
import { Album } from './album.js';
import { STICKERS } from './belen.js';
import { TAM } from './formas.js';
import { tween, after, updateTweens, killTweens, clearTweens, ease, burst, ring, updateParticles, particles, lerp, clamp } from './fx.js';

const $ = (id) => document.getElementById(id);
const PARAMS = new URLSearchParams(location.search);
const RAPIDO = PARAMS.has('rapido') ? 8 : 1;
const VEL = [0.75, 1, 1.35];
const ORO = ['#ffe08a', '#fff6d5', '#f2b934', '#ffd34d'];

// ---------- guardado ----------
const leer = (k, d) => {
  try {
    const v = localStorage.getItem('pequesantos.' + k);
    return v ? JSON.parse(v) : d;
  } catch {
    return d;
  }
};
const guardar = (k, v) => {
  try {
    if (v == null) localStorage.removeItem('pequesantos.' + k);
    else localStorage.setItem('pequesantos.' + k, JSON.stringify(v));
  } catch {}
};

const ajustes = Object.assign({ velocidad: 1, tranquilo: false, debug: PARAMS.has('debug') }, leer('ajustes', {}));
if (PARAMS.has('debug')) ajustes.debug = true;
const album = Object.assign({ ganados: [], colocados: {}, ultimoDia: null, nuevo: null }, leer('album', {}));

// ---------- estado ----------
const camino = new Camino($('camino'));
let liquido;
try {
  liquido = new Liquido($('forma'));
} catch (e) {
  console.error('Shader:', e);
  liquido = { u: { time: 0, fill: 0, flash: 0, full: 0, calm: 0 }, setForma() {}, resize() {}, draw() {} };
}
const sub = new Subtitulo($('texto'));
const albumUI = new Album($('album-cuerpo'), album, () => guardar('album', album));

const S = {
  pantalla: 'inicio', fase: 'nada', t: 0, pausa: false,
  set: 'gozosos', seq: [], idx: 0, rezo: 0, idle: 0,
  rosario: false, regionFija: null, W: 1, H: 1, regL: null, regR: null, reg: null,
  panelAccion: null,
};
const F = { x: 0, y: 0, s: 1, a: 0, tam: 200, ox: 0, oy: 0, tx: 0, ty: 0 };

const singular = (set) => set.slice(0, -1); // gozosos -> gozoso
const vibrar = (ms) => {
  try { if (!ajustes.tranquilo && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); } catch {}
};

// ---------- disposición ----------
function regiones(W, H, ros) {
  const land = W > H * 1.15;
  const top = 60;
  if (!ros && !land) {
    // móvil en vertical: frases en el tercio superior, forma debajo, camino abajo
    const fh = clamp(H * 0.16, 100, 150);
    const ty = Math.max(top, H * 0.12), th = H * 0.5 - ty;
    const tam = Math.min(W * 0.64, H * 0.34);
    return {
      texto: { x: W * 0.05, y: ty, w: W * 0.9, h: th },
      forma: { x: W / 2, y: Math.min(H * 0.69, H - fh - tam * 0.32), tam },
      franja: { x: 0, y: H - fh, w: W, h: fh },
      libre: { x: 0, y: top, w: W, h: H - fh - top },
    };
  }
  if (!ros) {
    const fh = clamp(H * 0.2, 96, 170);
    const th = (land ? H * 0.4 : H * 0.38) - top + 30;
    const y0 = top + th, y1 = H - fh;
    return {
      texto: { x: W * 0.06, y: top, w: W * 0.88, h: th },
      forma: { x: W / 2, y: (y0 + y1) / 2, tam: Math.min((y1 - y0) * 1.45, W * 0.62) },
      franja: { x: 0, y: H - fh, w: W, h: fh },
      libre: { x: 0, y: top, w: W, h: H - fh - top },
    };
  }
  if (land) {
    const th = H * 0.36, y0 = top + th, disp = H - y0 - 16;
    return {
      texto: { x: W * 0.5, y: top, w: W * 0.46, h: th },
      forma: { x: W * 0.73, y: y0 + disp / 2, tam: Math.min(disp * 1.4, W * 0.4) },
      franja: { x: 12, y: top, w: W * 0.46, h: H - top - 12 },
      libre: { x: W * 0.48, y: top, w: W * 0.52, h: H - top },
    };
  }
  const th = H * 0.24, y0 = top + th, y1 = H * 0.56;
  return {
    texto: { x: W * 0.06, y: top, w: W * 0.88, h: th },
    forma: { x: W / 2, y: (y0 + y1) / 2, tam: Math.min((y1 - y0) * 1.4, W * 0.5) },
    franja: { x: 12, y: H * 0.57, w: W - 24, h: H * 0.41 },
    libre: { x: 0, y: top, w: W, h: H * 0.56 - top },
  };
}

const lerpRect = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });
const ponerCaja = (el, r) => Object.assign(el.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });

function aplicarLayout() {
  const W = innerWidth, H = innerHeight;
  S.W = W; S.H = H;
  camino.resize(W, H);
  S.regL = regiones(W, H, false);
  S.regR = regiones(W, H, true);
  S.reg = S.rosario ? S.regR : S.regL;
  ponerCaja($('oracion'), S.reg.texto);
  ponerCaja($('panel'), S.reg.libre);
  F.tam = S.reg.forma.tam;
  liquido.resize(F.tam);
  if (['rezando', 'llena', 'lista'].includes(S.fase)) {
    F.x = S.reg.forma.x;
    F.y = S.reg.forma.y;
  }
  if (S.fase === 'fin') S.regionFija = { x: 16, y: 70, w: W - 32, h: H - 90 };
  sub.pend = 3;
}
addEventListener('resize', aplicarLayout);

// ---------- pantallas ----------
function irA(p) {
  S.pantalla = p;
  for (const id of ['inicio', 'album', 'final']) $(id).hidden = id !== p;
  const enRosario = p === 'rosario';
  $('barra').hidden = !enRosario;
  $('forma').style.visibility = enRosario ? 'visible' : 'hidden';
  camino.visible = enRosario ? 1 : 0;
  if (!enRosario) {
    clearTweens();
    cerrarPanel(true);
    mostrarTexto(false);
    S.fase = 'nada';
    F.a = 0;
  }
  if (p === 'inicio') pintarInicio();
  if (p === 'album') albumUI.render();
}

function pintarInicio() {
  const set = misteriosDelDia();
  const prog = progresoDeHoy();
  $('inicio-hoy').textContent = UI.hoy(MISTERIOS[set].nombre);
  $('btn-rezar').querySelector('span').textContent = prog && prog.idx > 0 ? UI.continuar : UI.rezar;
  $('inicio-cuenta').textContent = `${album.ganados.length}/${STICKERS.length}`;
}

function progresoDeHoy() {
  const p = leer('progreso', null);
  return p && p.dia === hoy() ? p : null;
}
function guardarProgreso() {
  guardar('progreso', { dia: hoy(), set: S.set, idx: S.idx });
}

function mostrarTexto(v) {
  $('oracion').classList.toggle('ve', v);
}

function panel(o) {
  const el = $('panel');
  el.querySelector('.emblema').innerHTML = o.emblema || '';
  el.querySelector('.emblema').hidden = !o.emblema;
  el.querySelector('.sup').textContent = o.sup || '';
  el.querySelector('h2').textContent = o.titulo || '';
  el.querySelector('.frase').textContent = o.frase || '';
  el.querySelector('.pie').textContent = o.pie || '';
  const b = el.querySelector('button');
  b.innerHTML = `${o.boton} <span>▸</span>`;
  S.panelAccion = o.accion;
  el.hidden = false;
  el.classList.remove('sale');
  void el.offsetWidth;
  el.classList.add('entra');
}
function cerrarPanel(ya) {
  const el = $('panel');
  S.panelAccion = null;
  if (el.hidden) return;
  el.classList.remove('entra');
  if (ya) {
    el.hidden = true;
    return;
  }
  el.classList.add('sale');
  setTimeout(() => {
    if (!S.panelAccion) el.hidden = true;
  }, 320);
}
$('panel').querySelector('button').addEventListener('click', () => {
  const a = S.panelAccion;
  if (!a) return;
  cerrarPanel();
  a();
});

// ---------- flujo del rosario ----------
function empezarRosario() {
  const prog = progresoDeHoy();
  S.set = prog ? prog.set : misteriosDelDia();
  S.seq = construirSecuencia();
  camino.reset(S.seq);
  S.rosario = false;
  S.regionFija = null;
  S.idx = prog ? Math.min(prog.idx, S.seq.length - 1) : 0;
  for (let i = 0; i < S.idx; i++) camino.estado[i] = 1;
  if (S.idx >= EN_LINEA) {
    camino.morph = 1;
    camino.colgante = 1;
    S.rosario = true;
  }
  camino.actual = S.idx;
  irA('rosario');
  aplicarLayout();
  $('barra-titulo').textContent = MISTERIOS[S.set].nombre;
  if (S.idx < EN_LINEA && S.idx % POR_DECENA === 0) anuncio(S.idx / POR_DECENA);
  else empezarOracion(S.idx);
}

function anuncio(d) {
  S.fase = 'anuncio';
  camino.modo = 'foco';
  camino.actual = d * POR_DECENA;
  camino.llamar = false;
  mostrarTexto(false);
  F.a = 0;
  const m = misterio(S.set, d);
  panel({
    emblema: emblema(S.set, d),
    sup: `${ORDINALES[d]} misterio ${singular(S.set)}`,
    titulo: m.titulo,
    frase: m.frase,
    pie: `${m.cita} · Fruto: ${m.fruto}`,
    boton: UI.empezarDecena,
    accion: () => empezarOracion(d * POR_DECENA),
  });
}

function empezarOracion(i) {
  S.idx = i;
  const it = S.seq[i];
  camino.actual = i;
  camino.llamar = false;
  camino.modo = S.rosario ? 'ver' : 'foco';
  camino.ola = null;
  liquido.setForma(it.forma);
  Object.assign(liquido.u, { fill: 0, full: 0, flash: 0 });
  const c = S.reg.forma;
  killTweens(F);
  Object.assign(F, { x: c.x, y: c.y, tam: c.tam, s: 0.5, a: 0 });
  liquido.resize(F.tam);
  tween(F, { s: 1, a: 1 }, 0.55, { ease: ease.backOut });
  const sup = it.decena >= 0 ? `${ORDINALES[it.decena]} misterio ${singular(S.set)}` : UI.rezosFinales;
  $('etiqueta').innerHTML = `<span class="sup">${sup}</span><span class="nom">${it.etiqueta}</span>`;
  sub.set(ORACIONES[it.tipo].texto, VEL[ajustes.velocidad] * RAPIDO);
  mostrarTexto(true);
  sub.ajustar();
  S.rezo = -0.6;
  S.fase = 'rezando';
  guardarProgreso();
}

function llena() {
  S.fase = 'llena';
  sub.completo();
  const u = liquido.u;
  u.fill = 1;
  u.flash = 1;
  tween(u, { flash: 0 }, 1.3, { ease: ease.quadOut });
  tween(u, { full: 1 }, 0.8);
  killTweens(F, 's');
  tween(F, { s: 1.22 }, 0.16, { ease: ease.quadOut, done: () => tween(F, { s: 1 }, 0.8, { ease: ease.elasticOut }) });
  const n = ajustes.tranquilo ? 8 : 26;
  burst(F.x, F.y, n, { color: ORO, kind: 'star', speed: 460, g: 140, size: 5, life: 1, screen: true });
  if (!ajustes.tranquilo) ring(F.x, F.y, { size: F.tam * 0.18, size1: F.tam * 0.55, color: '#ffe08a', width: 6, life: 0.7, screen: true });
  vibrar(12);
  after(0.55, () => {
    if (S.fase !== 'llena') return;
    S.fase = 'lista';
    S.idle = 0;
    camino.llamar = true;
  });
}

function escalaSlot() {
  return (TAM[S.seq[S.idx].forma] * camino.cam.s * (camino.esc[S.idx] || 1) * 2.76) / F.tam;
}

arrastrable($('forma'), {
  puede: () => S.pantalla === 'rosario' && S.fase === 'lista' && !S.pausa,
  inicio(x, y) {
    S.fase = 'arrastrando';
    killTweens(F);
    F.ox = F.x - x;
    F.oy = F.y - y;
    F.tx = F.x;
    F.ty = F.y;
    S.idle = 0;
  },
  mover(x, y) {
    F.tx = x + F.ox;
    F.ty = y + F.oy;
  },
  soltar(x, y, toque) {
    if (S.fase !== 'arrastrando') return;
    const sl = camino.slot(S.idx);
    const d = Math.hypot(F.x - sl.x, F.y - sl.y);
    if (toque || d < Math.max(80, F.tam * 0.4)) return encajar();
    S.fase = 'volviendo';
    const c = S.reg.forma;
    tween(F, { x: c.x, y: c.y, s: 1 }, 0.5, {
      ease: ease.backOut,
      done: () => {
        S.fase = 'lista';
        S.idle = 0;
      },
    });
  },
});

function encajar() {
  S.fase = 'encajando';
  camino.llamar = false;
  const sl = camino.slot(S.idx);
  killTweens(F);
  tween(F, { x: sl.x, y: sl.y, s: escalaSlot() }, 0.34, { ease: ease.cubicIn, done: encajado });
}

function encajado() {
  const i = S.idx, it = S.seq[i];
  F.a = 0;
  camino.estado[i] = 1;
  camino.pop[i] = S.t;
  const sl = camino.slot(i);
  burst(sl.x, sl.y, ajustes.tranquilo ? 5 : 16, { color: ORO, kind: 'star', speed: 260, g: 220, size: 4, life: 0.7, screen: true });
  ring(sl.x, sl.y, { size: 6, size1: 44, color: '#ffe08a', life: 0.45, width: 4, screen: true });
  vibrar(20);
  mostrarTexto(false);
  S.idx = i + 1;
  if (S.idx < S.seq.length) guardarProgreso();
  if (it.decena >= 0 && it.enDecena === POR_DECENA - 1) {
    S.fase = 'pausa';
    camino.actual = -1;
    return after(0.35, () => finDecena(it.decena));
  }
  if (i === S.seq.length - 1) {
    S.fase = 'pausa';
    camino.actual = -1;
    return after(0.35, finRosario);
  }
  S.fase = 'pausa';
  camino.actual = i + 1;
  after(0.5, () => empezarOracion(i + 1));
}

function finDecena(d) {
  S.fase = 'decena';
  camino.modo = 'ver';
  camino.actual = -1;
  camino.ola = { t0: S.t + 0.55, a: d * POR_DECENA, b: d * POR_DECENA + POR_DECENA - 1 };
  const m = misterio(S.set, d);
  after(1.5, () => {
    if (S.fase !== 'decena') return;
    panel({
      emblema: emblema(S.set, d),
      sup: UI.decenaHecha,
      titulo: m.titulo,
      frase: d < 4 ? '' : '¡Has rezado los cinco misterios!',
      boton: d < 4 ? UI.siguienteMisterio : '¡Formar mi rosario!',
      accion: () => (d < 4 ? anuncio(d + 1) : formarRosario()),
    });
  });
}

function formarRosario() {
  S.fase = 'circulo';
  camino.modo = 'ver';
  camino.actual = -1;
  camino.ola = null;
  S.rosario = true;
  aplicarLayout();
  tween(camino, { morph: 1 }, 3.6, {
    ease: ease.sineInOut,
    done: () => {
      camino.ola = { t0: S.t, a: 0, b: EN_LINEA - 1 };
      const m = camino.slot(EN_LINEA - 1);
      if (!ajustes.tranquilo) burst(m.x, m.y + 10, 20, { color: ORO, kind: 'star', speed: 300, g: 100, size: 4, life: 1, screen: true });
      tween(camino, { colgante: 1 }, 1.4, {
        delay: 0.4,
        ease: ease.linear,
        done: () => {
          camino.actual = EN_LINEA;
          panel({ titulo: UI.rosarioFormado, frase: 'Ahora, los rezos finales.', boton: UI.rezosFinales, accion: () => empezarOracion(EN_LINEA) });
        },
      });
    },
  });
}

function finRosario() {
  S.fase = 'fin';
  camino.modo = 'ver';
  camino.actual = -1;
  S.regionFija = { x: 16, y: 70, w: S.W - 32, h: S.H - 90 };
  camino.ola = { t0: S.t + 0.6, a: 0, b: S.seq.length - 1 };
  guardar('progreso', null);
  const premio = darStickerHoy();
  for (let k = 0; k < (ajustes.tranquilo ? 1 : 3); k++) {
    after(0.8 + k * 0.5, () => burst(S.W / 2, S.H * 0.45, 30, { color: ORO, kind: 'star', speed: 520, g: 160, size: 5, life: 1.3, screen: true }));
  }
  after(3.2, () => {
    if (S.fase === 'fin') mostrarFinal(premio);
  });
}

function darStickerHoy() {
  if (album.ultimoDia === hoy()) return { tipo: 'ya' };
  const s = STICKERS.find((x) => !album.ganados.includes(x.id));
  if (!s) return { tipo: 'completo' };
  album.ganados.push(s.id);
  album.ultimoDia = hoy();
  album.nuevo = s.id;
  guardar('album', album);
  return { tipo: 'nuevo', s };
}

function mostrarFinal(premio) {
  irA('final');
  camino.visible = 1; // el rosario dorado sigue detrás
  const carta = $('carta');
  carta.classList.remove('gira');
  carta.hidden = premio.tipo !== 'nuevo';
  if (premio.tipo === 'nuevo') {
    carta.querySelector('.frente').innerHTML = `<div class="sticker">${premio.s.svg}</div><b>${premio.s.nombre}</b>`;
    setTimeout(() => carta.classList.add('gira'), 900);
  }
  $('final-msg').textContent = premio.tipo === 'nuevo' ? UI.stickerNuevo : premio.tipo === 'ya' ? UI.stickerYa : UI.albumCompleto;
}

// ---------- bucle ----------
function logica(dt) {
  if (S.pantalla !== 'rosario') return;
  if (S.fase === 'rezando') {
    S.rezo += dt;
    sub.render(S.rezo);
    liquido.u.fill = clamp(S.rezo / sub.total, 0, 1);
    if (S.rezo >= sub.total) llena();
  } else if (S.fase === 'lista') {
    S.idle += dt;
  } else if (S.fase === 'arrastrando') {
    const k = 1 - Math.exp(-dt * 22);
    F.x = lerp(F.x, F.tx, k);
    F.y = lerp(F.y, F.ty, k);
    const sl = camino.slot(S.idx);
    const cerca = clamp(1 - Math.hypot(F.x - sl.x, F.y - sl.y) / (F.tam * 1.3), 0, 1);
    F.s = lerp(1, Math.max(escalaSlot(), 0.35), cerca * 0.7);
  }
}

function paso(dt) {
  S.t += dt;
  updateTweens(dt);
  updateParticles(dt);
  logica(dt);
  if (S.regL) {
    camino.region = S.regionFija || lerpRect(S.regL.franja, S.regR.franja, S.rosario ? camino.morph : 0);
    camino.franja = S.rosario ? 1 - camino.morph : 1;
  }
  camino.update(dt);
  liquido.u.time += dt;
  liquido.u.calm = ajustes.tranquilo ? 1 : 0;
}

function dibujar() {
  camino.draw(S.t, ajustes.tranquilo);
  sub.tick();
  const fe = $('forma');
  let s = F.s, y = F.y;
  if (S.fase === 'lista') {
    s *= 1 + 0.035 * Math.sin(S.t * 4);
    y += Math.sin(S.t * 2.6) * 4;
  }
  fe.style.transform = `translate(${F.x - F.tam / 2}px, ${y - F.tam / 2}px) scale(${s})`;
  fe.style.opacity = F.a;
  fe.style.cursor = S.fase === 'lista' ? 'grab' : S.fase === 'arrastrando' ? 'grabbing' : 'default';
  if (F.a > 0.01 && S.pantalla === 'rosario') liquido.draw();

  // mano-pista: va de la forma a su hueco si el niño no hace nada
  const pista = $('pista');
  const espera = S.idx < 2 ? 1.2 : 4;
  if (S.fase === 'lista' && S.idle > espera && !S.pausa) {
    const c = ((S.idle - espera) % 1.8) / 1.8;
    const sl = camino.slot(S.idx);
    const e = ease.cubicInOut(clamp(c * 1.25, 0, 1));
    pista.style.opacity = Math.sin(Math.PI * c).toFixed(2);
    pista.style.transform = `translate(${lerp(F.x, sl.x, e)}px, ${lerp(F.y, sl.y, e)}px)`;
    pista.hidden = false;
  } else pista.hidden = true;
}

let ultimo = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - ultimo) / 1000);
  ultimo = now;
  if (!S.pausa) paso(dt);
  dibujar();
  requestAnimationFrame(frame);
}

// ---------- ajustes ----------
function pintarAjustes() {
  const fila = (cont, opciones, actual, fn) => {
    cont.innerHTML = '';
    opciones.forEach((t, i) => {
      const b = document.createElement('button');
      b.textContent = t;
      b.className = 'opc' + (i === actual ? ' on' : '');
      b.onclick = () => {
        fn(i);
        guardar('ajustes', ajustes);
        pintarAjustes();
      };
      cont.appendChild(b);
    });
  };
  fila($('opc-velocidad'), UI.velocidades, ajustes.velocidad, (i) => (ajustes.velocidad = i));
  fila($('opc-efectos'), UI.efectosOpc, ajustes.tranquilo ? 1 : 0, (i) => (ajustes.tranquilo = i === 1));
  fila($('opc-debug'), ['No', 'Sí'], ajustes.debug ? 1 : 0, (i) => (ajustes.debug = i === 1));
  $('debug').hidden = !ajustes.debug;
  const enRezo = S.pantalla === 'rosario';
  $('dbg-decena').hidden = $('dbg-rosario').hidden = !enRezo;
  $('btn-reiniciar').hidden = false;
}

function abrirAjustes() {
  S.pausa = true;
  $('dbg-msg').textContent = '';
  pintarAjustes();
  $('ajustes').hidden = false;
}
$('btn-ajustes').onclick = abrirAjustes;
$('btn-ajustes-inicio').onclick = abrirAjustes;
const cerrarAjustes = () => {
  $('ajustes').hidden = true;
  S.pausa = false;
  if (S.pantalla === 'inicio') pintarInicio();
};
$('dbg-stickers').onclick = () => {
  album.ganados = STICKERS.map((x) => x.id);
  album.nuevo = null;
  guardar('album', album);
  albumUI.render();
  $('dbg-msg').textContent = `Desbloqueados los ${STICKERS.length} stickers.`;
};
$('dbg-borrar').onclick = () => {
  album.ganados = [];
  album.colocados = {};
  album.ultimoDia = null;
  album.nuevo = null;
  guardar('album', album);
  albumUI.render();
  $('dbg-msg').textContent = 'Álbum vacío.';
};
$('dbg-decena').onclick = () => {
  cerrarAjustes();
  PS.saltarDecena();
};
$('dbg-rosario').onclick = () => {
  cerrarAjustes();
  PS.terminar();
};
$('btn-cerrar-ajustes').onclick = cerrarAjustes;
$('btn-reiniciar').onclick = () => {
  cerrarAjustes();
  guardar('progreso', null);
  if (S.pantalla === 'rosario') empezarRosario();
  else pintarInicio();
};

// ---------- botones ----------
$('btn-rezar').onclick = empezarRosario;
$('btn-album').onclick = () => irA('album');
$('btn-volver').onclick = () => irA('inicio');
$('btn-album-volver').onclick = () => irA('inicio');
$('btn-final-album').onclick = () => irA('album');
$('btn-final-inicio').onclick = () => irA('inicio');

// ---------- ganchos de prueba ----------
function completar() {
  if (S.panelAccion) {
    const a = S.panelAccion;
    cerrarPanel(true);
    a();
  }
  if (S.fase === 'rezando') llena();
  if (S.fase === 'llena') {
    S.fase = 'lista';
    camino.llamar = true;
  }
  if (S.fase === 'lista') encajar();
  PS.paso(0.9);
  return S.fase + ' ' + S.idx;
}

window.PS = {
  S, F, camino, liquido, album, ajustes,
  get fase() { return S.fase; },
  get idx() { return S.idx; },
  pausa(v = !S.pausa) { S.pausa = v; return S.pausa; },
  paso(seg = 1 / 60) {
    const n = Math.max(1, Math.round(seg * 60));
    for (let i = 0; i < n; i++) paso(1 / 60);
    dibujar();
    return S.fase;
  },
  rezar: empezarRosario,
  completar,
  saltarDecena() {
    if (S.pantalla !== 'rosario' || S.idx >= EN_LINEA) return S.fase;
    cerrarPanel(true);
    clearTweens();
    const d = Math.floor(S.idx / POR_DECENA);
    for (let i = 0; i < (d + 1) * POR_DECENA; i++) camino.estado[i] = 1;
    S.idx = (d + 1) * POR_DECENA;
    F.a = 0;
    mostrarTexto(false);
    guardarProgreso();
    finDecena(d);
    return S.fase + ' ' + S.idx;
  },
  terminar() {
    if (S.pantalla !== 'rosario') empezarRosario();
    cerrarPanel(true);
    clearTweens();
    camino.estado.fill(1);
    camino.morph = 1;
    camino.colgante = 1;
    S.rosario = true;
    F.a = 0;
    mostrarTexto(false);
    aplicarLayout();
    finRosario();
    return S.fase;
  },
  darSticker() {
    album.ultimoDia = null;
    const r = darStickerHoy();
    if (S.pantalla === 'album') albumUI.render();
    return r.tipo + (r.s ? ' ' + r.s.id : '');
  },
  ir: irA,
  particulas: () => particles.length,
};

// ---------- arranque ----------
$('cargando').hidden = true;
aplicarLayout();
irA('inicio');
requestAnimationFrame(frame);
