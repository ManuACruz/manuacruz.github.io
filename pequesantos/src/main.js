// PequeSantos: pantallas, flujo del rezo, guardado y ganchos de prueba (window.PS).
import { ORACIONES, MISTERIOS, ORDINALES, UI } from './textos.js';
import { construirSecuencia, misteriosDelDia, misterio, hoy, EN_LINEA, POR_DECENA, INICIO } from './rosario.js';
import { Camino } from './camino.js';
import { Liquido } from './liquido.js';
import { Subtitulo } from './subtitulo.js';
import { emblema } from './misterios.js';
import { Album } from './album.js';
import { Registro, vela, semana, intenciones } from './registro.js';
import { estilo } from './cuentas.js';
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
const registro = Object.assign({ rosarios: [] }, leer('registro', {}));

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
const aplicarCuentas = () => (camino.colores = estilo(ajustes.cuentas).colores);
const registroUI = new Registro($('registro-cuerpo'), registro, ajustes, () => {
  guardar('ajustes', ajustes);
  aplicarCuentas();
});
aplicarCuentas();

const S = {
  pantalla: 'inicio', fase: 'nada', t: 0, pausa: false,
  set: 'gozosos', seq: [], idx: 0, rezo: 0, idle: 0,
  rosario: false, W: 1, H: 1, panelAccion: null,
  Z: { t: 0.44, g: 0.36, s: 0.2 }, zonas: null, // peso de las tres franjas: texto, gota, huecos
  acelera: false, scrollIdle: 0, intencion: '', extras: { letanias: false, papa: false },
};
// La gota de oración: posición, escala de animación (s), escala de su franja (z), opacidad.
const F = { x: 0, y: 0, s: 1, z: 1, a: 0, tam: 200, ox: 0, oy: 0, tx: 0, ty: 0 };
const pad2 = (n) => String(n).padStart(2, '0');

const singular = (set) => set.slice(0, -1); // gozosos -> gozoso
const vibrar = (ms) => {
  try { if (!ajustes.tranquilo && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ms); } catch {}
};

// ---------- disposición: tres franjas verticales (texto, gota, huecos) ----------
// Cada momento del rezo da más sitio a lo que importa: el texto mientras se reza,
// los huecos cuando hay que colocar la gota, el camino entero al cerrar una decena.
const TOP = 60, BOT = 6, MED = 54;
const COLOCAR = ['llena', 'lista', 'arrastrando', 'volviendo', 'encajando'];
// Los rezos iniciales y finales usan las mismas franjas que las decenas; solo cambian al formar
// el círculo y al final, cuando lo que importa es ver el rosario entero.
function pesos() {
  const f = S.fase;
  if (f === 'fin') return [0, 0, 1];
  if (f === 'anuncio' || f === 'pregunta') return [0.5, 0.22, 0.28];
  if (f === 'decena') return [0.4, 0.18, 0.42];
  if (f === 'circulo') return [0.26, 0.14, 0.6];
  if (COLOCAR.includes(f)) return [0.2, 0.4, 0.4];
  if (f === 'pausa') return [0.38, 0.34, 0.28];
  return [0.44, 0.36, 0.2];
}

function zonas() {
  const W = S.W, A = S.H - TOP - BOT, Z = S.Z;
  const hT = Z.t * A, hG = Z.g * A, hS = Z.s * A;
  const yG = TOP + hT, yS = yG + hG;
  const hM = MED; // fila de medallones, al pie de la franja de la gota
  return {
    texto: { x: W * 0.05, y: TOP, w: W * 0.9, h: hT },
    gota: { x: W / 2, y: yG + (hG - hM) / 2, diam: Math.max(40, Math.min((hG - hM) * 0.9, W * 0.44)) },
    medallones: yS - hM - 2,
    huecos: { x: 0, y: yS, w: W, h: hS },
    libre: { x: 0, y: TOP, w: W, h: hT + hG },
  };
}

const cajas = new Map();
function ponerCaja(el, r) {
  const k = [r.x, r.y, r.w, r.h].map((v) => Math.round(v)).join(',');
  if (cajas.get(el) === k) return;
  cajas.set(el, k);
  Object.assign(el.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' });
}

function actualizarZonas(k) {
  const [t, g, h] = pesos();
  const Z = S.Z;
  Z.t = lerp(Z.t, t, k); Z.g = lerp(Z.g, g, k); Z.s = lerp(Z.s, h, k);
  const z = (S.zonas = zonas());
  ponerCaja($('oracion'), z.texto);
  ponerCaja($('panel'), z.libre);
  F.z = z.gota.diam / (F.tam * 0.565);
  if (['rezando', 'llena', 'lista'].includes(S.fase)) {
    F.x = z.gota.x;
    F.y = z.gota.y;
  }
  camino.region = z.huecos;
  camino.franja = S.fase === 'circulo' || S.fase === 'fin' ? 1 - camino.morph : 1;
}

function aplicarLayout() {
  S.W = innerWidth; S.H = innerHeight;
  camino.resize(S.W, S.H);
  F.tam = Math.round(Math.min(S.W * 0.8, S.H * 0.55));
  liquido.resize(F.tam);
  // letra fija, pensada para la franja de texto mientras se reza
  const A = S.H - TOP - BOT;
  sub.fijarLetra(Math.max(16, Math.min(32, (A * 0.44 - 50) / 5.6, (S.W * 0.9) / 15)));
  actualizarZonas(1);
}
addEventListener('resize', aplicarLayout);

// ---------- pantallas ----------
function irA(p) {
  S.pantalla = p;
  for (const id of ['inicio', 'album', 'final', 'intencion', 'registro']) $(id).hidden = id !== p;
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
  if (p === 'registro') registroUI.render();
}

function pintarInicio() {
  const set = misteriosDelDia();
  const prog = progresoDeHoy();
  $('inicio-hoy').textContent = UI.hoy(MISTERIOS[set].nombre);
  $('btn-rezar').querySelector('span').textContent = prog && prog.idx > 0 ? UI.continuar : UI.rezar;
  $('inicio-cuenta').textContent = `${album.ganados.length}/${STICKERS.length}`;
  $('inicio-rosarios').textContent = registro.rosarios.length || '';
  // una vela por cada día rezado de esta semana (sin rachas: un día sin rezar no rompe nada)
  $('inicio-velas').innerHTML = semana(registro)
    .map((d) => `<div class="${d.esHoy ? 'hoy' : ''}">${vela(d.rezado)}<span>${d.letra}</span></div>`)
    .join('');
  // el sticker de hoy: en silueta si aún no se ha ganado
  const premio = $('inicio-premio');
  const ganadoHoy = album.ultimoDia === hoy();
  const st = ganadoHoy ? STICKERS.find((x) => x.id === album.ganados[album.ganados.length - 1]) : STICKERS.find((x) => !album.ganados.includes(x.id));
  premio.hidden = !st;
  if (st) {
    premio.classList.toggle('silueta', !ganadoHoy);
    premio.querySelector('.premio-img').innerHTML = st.svg;
    premio.querySelector('span').textContent = ganadoHoy ? UI.premioYa(st.nombre) : UI.premioHoy;
  }
}

// ---------- medallones: los cinco misterios, que se van pintando con cada Ave María ----------
function pintarMedallones() {
  const gajo = (k) => {
    const p = (a) => `${(50 + 46 * Math.cos(a)).toFixed(2)},${(50 + 46 * Math.sin(a)).toFixed(2)}`;
    const a0 = -Math.PI / 2 + (k * Math.PI) / 5, a1 = a0 + Math.PI / 5;
    return `<path d="M50,50 L${p(a0)} A46,46 0 0 1 ${p(a1)} Z"/>`;
  };
  const tapa = `<svg class="tapa" viewBox="0 0 100 100">${Array.from({ length: 10 }, (_, k) => gajo(k)).join('')}</svg>`;
  $('medallones').innerHTML = [0, 1, 2, 3, 4].map((d) => `<div class="medallon">${emblema(S.set, d)}${tapa}</div>`).join('');
  S.gajos = [-1, -1, -1, -1, -1];
}

// Estado de cada medallón según S.idx. Devuelve el gajo recién descubierto de la decena actual, si lo hay.
function actualizarMedallones(destello) {
  const els = $('medallones').children;
  if (!els.length) return;
  const it = S.seq[Math.min(S.idx, S.seq.length - 1)];
  const dActual = it.zona === 'decena' ? it.decena : -1;
  for (let d = 0; d < 5; d++) {
    const base = inicioDecena(d);
    const n = clamp(S.idx - base - 1, 0, 10); // Ave Marías ya colocadas en esta decena
    const hecha = S.idx >= base + POR_DECENA;
    els[d].className = 'medallon' + (hecha ? ' hecha' : d === dActual ? ' actual' : ' pend');
    const gajos = els[d].querySelectorAll('.tapa path');
    gajos.forEach((g, k) => g.classList.toggle('visto', hecha || k < n));
    if (destello && d === dActual && n > S.gajos[d] && n > 0 && !ajustes.tranquilo) {
      const r = els[d].getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 7, { color: ORO, kind: 'star', speed: 120, g: 60, size: 3, life: 0.6, screen: true });
    }
    S.gajos[d] = n;
  }
}

function progresoDeHoy() {
  const p = leer('progreso', null);
  return p && p.dia === hoy() ? p : null;
}
function guardarProgreso() {
  guardar('progreso', { dia: hoy(), set: S.set, idx: S.idx, intencion: S.intencion, extras: S.extras });
}

function mostrarTexto(v) {
  $('oracion').classList.toggle('ve', v);
}

// Panel en la zona libre. o.boton/o.accion es el botón principal; o.no/o.accionNo, uno opcional.
function panel(o) {
  const el = $('panel');
  el.querySelector('.emblema').innerHTML = o.emblema || '';
  el.querySelector('.emblema').hidden = !o.emblema;
  el.querySelector('.sup').textContent = o.sup || '';
  el.querySelector('h2').textContent = o.titulo || '';
  el.querySelector('.frase').textContent = o.frase || '';
  el.querySelector('.pie').textContent = o.pie || '';
  $('panel-si').innerHTML = `${o.boton} <span>▸</span>`;
  $('panel-no').textContent = o.no || '';
  $('panel-no').hidden = !o.no;
  S.panelAccion = o.accion;
  S.panelNo = o.accionNo || null;
  el.hidden = false;
  el.classList.remove('sale');
  void el.offsetWidth;
  el.classList.add('entra');
}
function cerrarPanel(ya) {
  const el = $('panel');
  S.panelAccion = null;
  S.panelNo = null;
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
for (const [id, k] of [['panel-si', 'panelAccion'], ['panel-no', 'panelNo']]) {
  $(id).addEventListener('click', () => {
    const a = S[k];
    if (!a) return;
    cerrarPanel();
    a();
  });
}

// ---------- flujo del rosario ----------
// Al empezar un Rosario nuevo se pregunta la intención (opcional); al retomarlo, no.
function empezarRosario() {
  const prog = progresoDeHoy();
  if (prog) return arrancar(prog);
  $('int-texto').value = '';
  pintarIdeas();
  irA('intencion');
}

const zona = (i) => S.seq[i]?.zona;
const inicioDecena = (d) => INICIO + d * POR_DECENA;
const FIN0 = INICIO + EN_LINEA; // primer rezo final (la Salve)

// Qué grupos del camino se ven: solo el que se está rezando, salvo al formar el círculo y al final.
function verGrupos(inicio, decena, final) {
  Object.assign(camino.alfaObj, { inicio, decena, final });
}
function gruposDe(i) {
  const z = zona(i);
  verGrupos(z === 'inicio' ? 1 : 0, z === 'decena' ? 1 : 0, z === 'final' ? 1 : 0);
}

function arrancar(prog) {
  if (prog) S.intencion = prog.intencion || '';
  S.extras = Object.assign({ letanias: false, papa: false }, prog?.extras);
  S.set = prog ? prog.set : misteriosDelDia();
  S.seq = construirSecuencia(S.extras);
  camino.reset(S.seq);
  S.rosario = false;
  S.idx = prog ? Math.min(prog.idx, S.seq.length - 1) : 0;
  for (let i = 0; i < S.idx; i++) camino.estado[i] = 1;
  if (S.idx >= FIN0) {
    camino.morph = 1;
    S.rosario = true;
  }
  gruposDe(S.idx);
  Object.assign(camino.alfa, camino.alfaObj);
  camino.actual = S.idx;
  irA('rosario');
  const it = S.seq[S.idx];
  S.fase = it.zona === 'decena' && it.enDecena === 0 ? 'anuncio' : 'rezando';
  aplicarLayout();
  pintarMedallones();
  actualizarMedallones(false);
  $('barra-titulo').textContent = MISTERIOS[S.set].nombre;
  $('barra-intencion').textContent = S.intencion ? `${UI.rezasPor}: ${S.intencion}` : '';
  if (S.fase === 'anuncio') anuncio(it.decena);
  else empezarOracion(S.idx);
}

function anuncio(d) {
  S.fase = 'anuncio';
  camino.modo = 'foco';
  camino.actual = inicioDecena(d);
  camino.llamar = false;
  camino.rango = null;
  gruposDe(camino.actual);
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
    accion: () => empezarOracion(inicioDecena(d)),
  });
}

function supDe(it) {
  if (it.zona === 'inicio') return UI.comienzo;
  if (it.zona === 'decena') return `${ORDINALES[it.decena]} misterio ${singular(S.set)}`;
  return it.grupo === 'papa' ? UI.porElPapa : UI.rezosFinales;
}

function empezarOracion(i) {
  S.idx = i;
  const it = S.seq[i];
  camino.actual = i;
  camino.llamar = false;
  camino.modo = 'foco';
  camino.ola = null;
  camino.rango = null;
  gruposDe(i);
  liquido.setForma(it.forma);
  Object.assign(liquido.u, { fill: 0, full: 0, flash: 0 });
  killTweens(F);
  S.fase = 'rezando';
  actualizarZonas(0);
  Object.assign(F, { s: 0.5, a: 0 });
  tween(F, { s: 1, a: 1 }, 0.55, { ease: ease.backOut });
  $('etiqueta').innerHTML = `<span class="sup">${supDe(it)}</span><span class="nom">${it.etiqueta}</span>`;
  sub.set(ORACIONES[it.tipo].texto, VEL[ajustes.velocidad] * RAPIDO);
  mostrarTexto(true);
  S.rezo = -0.6;
  S.acelera = false;
  actualizarMedallones(false);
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
  if (!ajustes.tranquilo) ring(F.x, F.y, { size: radioGota() * 0.7, size1: radioGota() * 2, color: '#ffe08a', width: 6, life: 0.7, screen: true });
  vibrar(12);
  after(0.55, () => {
    if (S.fase !== 'llena') return;
    S.fase = 'lista';
    S.idle = 0;
    camino.llamar = true;
  });
}

function escalaSlot() {
  return (TAM[S.seq[S.idx].forma] * camino.cam.s * (camino.esc[S.idx] || 1) * 2.76) / (F.tam * F.z);
}

const radioGota = () => F.tam * F.z * F.s * 0.29;

function empezarArrastre(x, y) {
  S.fase = 'arrastrando';
  killTweens(F);
  F.ox = F.x - x;
  F.oy = F.y - y;
  F.tx = F.x;
  F.ty = F.y;
  S.idle = 0;
}

function soltarGota(toque) {
  if (S.fase !== 'arrastrando') return;
  const sl = camino.slot(S.idx);
  const d = Math.hypot(F.x - sl.x, F.y - sl.y);
  if (toque || d < Math.max(80, radioGota() * 1.4)) return encajar();
  S.fase = 'volviendo';
  const g = S.zonas.gota;
  tween(F, { x: g.x, y: g.y, s: 1 }, 0.5, {
    ease: ease.backOut,
    done: () => {
      S.fase = 'lista';
      S.idle = 0;
    },
  });
}

// ---------- entrada: un solo puntero sobre la pantalla del rezo ----------
// Mantener la gota mientras se reza acelera la oración; con la gota llena, se arrastra a su hueco;
// sobre la franja de huecos, arrastrar en horizontal desplaza el camino para ver cómo vas.
const lienzo = $('camino');
const P = { id: null, modo: null, x0: 0, y0: 0, lx: 0, t0: 0, movido: false };
lienzo.addEventListener('pointerdown', (e) => {
  if (P.id !== null || S.pantalla !== 'rosario' || S.pausa || !S.zonas) return;
  const x = e.clientX, y = e.clientY;
  const enGota = F.a > 0.5 && Math.hypot(x - F.x, y - F.y) < Math.max(48, radioGota() * 1.3);
  let modo = null;
  if (enGota && S.fase === 'rezando') {
    modo = 'acelerar';
    S.acelera = true;
  } else if (enGota && S.fase === 'lista') {
    modo = 'gota';
    empezarArrastre(x, y);
  } else if (y >= S.zonas.huecos.y - 16 && camino.modo === 'foco' && zona(camino.actual) === 'decena') {
    modo = 'scroll';
    camino.agarrado = true;
  }
  if (!modo) return;
  Object.assign(P, { id: e.pointerId, modo, x0: x, y0: y, lx: x, t0: performance.now(), movido: false });
  try { lienzo.setPointerCapture(e.pointerId); } catch {}
  e.preventDefault();
});
lienzo.addEventListener('pointermove', (e) => {
  if (e.pointerId !== P.id) return;
  const x = e.clientX, y = e.clientY;
  if (!P.movido && Math.hypot(x - P.x0, y - P.y0) > 10) P.movido = true;
  if (P.modo === 'gota' && S.fase === 'arrastrando') {
    F.tx = x + F.ox;
    F.ty = y + F.oy;
  } else if (P.modo === 'scroll') {
    camino.scroll -= (x - P.lx) / camino.cam.s;
    S.scrollIdle = 0;
  }
  P.lx = x;
});
function finPuntero(e) {
  if (e.pointerId !== P.id) return;
  const toque = !P.movido && performance.now() - P.t0 < 450;
  const modo = P.modo;
  P.id = null;
  P.modo = null;
  if (modo === 'acelerar') S.acelera = false;
  else if (modo === 'gota') soltarGota(toque);
  else if (modo === 'scroll') {
    camino.agarrado = false;
    S.scrollIdle = 0;
    if (toque && S.fase === 'lista') {
      const sl = camino.slot(S.idx);
      if (Math.hypot(e.clientX - sl.x, e.clientY - sl.y) < 60) encajar();
    }
  }
}
lienzo.addEventListener('pointerup', finPuntero);
lienzo.addEventListener('pointercancel', finPuntero);
lienzo.addEventListener(
  'wheel',
  (e) => {
    if (S.pantalla !== 'rosario' || camino.modo !== 'foco' || zona(camino.actual) !== 'decena') return;
    camino.scroll += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) / camino.cam.s;
    S.scrollIdle = 0;
    e.preventDefault();
  },
  { passive: false },
);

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
  actualizarMedallones(true);
  if (S.idx < S.seq.length) guardarProgreso();
  const ultimaDe = (grupo) => it.zona === 'final' && it.grupo === grupo && S.seq[i + 1]?.grupo !== grupo;
  let sigue = null;
  if (it.zona === 'inicio' && it.k === INICIO - 1) sigue = () => anuncio(0);
  else if (it.zona === 'decena' && it.enDecena === POR_DECENA - 1) sigue = () => finDecena(it.decena);
  else if (ultimaDe('salve')) sigue = preguntarLetanias;
  else if (ultimaDe('letanias')) sigue = preguntarPapa;
  else if (ultimaDe('papa')) sigue = finRosario;
  if (sigue) {
    S.fase = 'pausa';
    camino.actual = -1;
    return after(0.35, sigue);
  }
  S.fase = 'pausa';
  camino.actual = i + 1;
  after(0.5, () => empezarOracion(i + 1));
}

function finDecena(d) {
  S.fase = 'decena';
  camino.modo = 'ver';
  camino.actual = -1;
  camino.ola = { t0: S.t + 0.55, a: inicioDecena(d), b: inicioDecena(d) + POR_DECENA - 1 };
  camino.rango = [camino.ola.a, camino.ola.b];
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
  camino.rango = null;
  S.rosario = true;
  verGrupos(1, 1, 0);
  tween(camino, { morph: 1 }, 3.6, {
    ease: ease.sineInOut,
    done: () => {
      camino.ola = { t0: S.t, a: 0, b: FIN0 - 1 };
      const m = camino.aPantalla(camino.medalla());
      if (!ajustes.tranquilo) burst(m.x, m.y, 20, { color: ORO, kind: 'star', speed: 300, g: 100, size: 4, life: 1, screen: true });
      after(1.4, () => {
        if (S.fase !== 'circulo') return;
        panel({ titulo: UI.rosarioFormado, frase: UI.rosarioFormadoFrase, boton: UI.rezarSalve, accion: () => empezarOracion(FIN0) });
      });
    },
  });
}

// Rezos finales opcionales: se pregunta al terminar la Salve y al terminar las Letanías.
function ampliar(clave) {
  S.extras[clave] = true;
  S.seq = construirSecuencia(S.extras);
  camino.ampliar(S.seq);
}
function preguntarLetanias() {
  S.fase = 'pregunta';
  panel({
    emblema: '',
    titulo: UI.letaniasPregunta,
    frase: UI.letaniasFrase,
    boton: UI.letaniasSi,
    accion: () => {
      ampliar('letanias');
      empezarOracion(S.seq.findIndex((x) => x.grupo === 'letanias'));
    },
    no: UI.letaniasNo,
    accionNo: preguntarPapa,
  });
}
function preguntarPapa() {
  S.fase = 'pregunta';
  panel({
    titulo: UI.papaPregunta,
    frase: UI.papaFrase,
    boton: UI.papaSi,
    accion: () => {
      ampliar('papa');
      empezarOracion(S.seq.findIndex((x) => x.grupo === 'papa'));
    },
    no: UI.terminar,
    accionNo: finRosario,
  });
}

function finRosario() {
  S.fase = 'fin';
  camino.modo = 'ver';
  camino.actual = -1;
  S.rosario = true;
  verGrupos(1, 1, 1);
  camino.ola = { t0: S.t + 0.6, a: 0, b: S.seq.length - 1 };
  guardar('progreso', null);
  const ahora = new Date();
  registro.rosarios.push({ fecha: hoy(ahora), hora: `${pad2(ahora.getHours())}:${pad2(ahora.getMinutes())}`, set: S.set, intencion: S.intencion || '' });
  guardar('registro', registro);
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
  S.fase = 'fin';
  camino.visible = 1; // el rosario dorado sigue detrás
  const carta = $('carta');
  carta.classList.remove('gira');
  carta.hidden = premio.tipo !== 'nuevo';
  if (premio.tipo === 'nuevo') {
    carta.querySelector('.frente').innerHTML = `<div class="sticker">${premio.s.svg}</div><b>${premio.s.nombre}</b>`;
    setTimeout(() => carta.classList.add('gira'), 900);
  }
  $('final-int').textContent = S.intencion ? UI.hasRezadoPor(S.intencion) : '';
  $('final-msg').textContent = premio.tipo === 'nuevo' ? UI.stickerNuevo : premio.tipo === 'ya' ? UI.stickerYa : UI.albumCompleto;
}

// ---------- bucle ----------
function logica(dt) {
  if (S.pantalla !== 'rosario') return;
  if (S.fase === 'rezando') {
    S.rezo += dt * (S.acelera ? 3.5 : 1);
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
    const cerca = clamp(1 - Math.hypot(F.x - sl.x, F.y - sl.y) / (radioGota() * 4), 0, 1);
    F.s = lerp(1, Math.max(escalaSlot(), 0.35), cerca * 0.7);
  }
}

function paso(dt) {
  S.t += dt;
  updateTweens(dt);
  updateParticles(dt);
  logica(dt);
  if (S.zonas) actualizarZonas(1 - Math.exp(-dt * 3.5));
  // el camino desplazado a mano vuelve solo a la oración actual
  if (!camino.agarrado && camino.scroll !== 0) {
    S.scrollIdle += dt;
    if (S.scrollIdle > (S.fase === 'lista' ? 1 : 2.5)) camino.scroll = 0;
  }
  camino.update(dt);
  liquido.u.time += dt;
  liquido.u.calm = S.acelera ? -1.2 : ajustes.tranquilo ? 1 : 0;
}

function dibujar() {
  camino.draw(S.t, ajustes.tranquilo);
  sub.tick();
  const fe = $('forma');
  let s = F.s * F.z, y = F.y;
  if (S.acelera && S.fase === 'rezando') s *= 0.94 + 0.02 * Math.sin(S.t * 30);
  if (S.fase === 'lista') {
    s *= 1 + 0.035 * Math.sin(S.t * 4);
    y += Math.sin(S.t * 2.6) * 4;
  }
  fe.style.transform = `translate(${F.x - F.tam / 2}px, ${y - F.tam / 2}px) scale(${s})`;
  fe.style.opacity = F.a;
  // medallones: al pie de la franja de la gota, solo mientras se reza
  const med = $('medallones');
  const rezo = S.pantalla === 'rosario' && ['rezando', ...COLOCAR, 'pausa'].includes(S.fase);
  med.hidden = S.pantalla !== 'rosario';
  if (!med.hidden && S.zonas) {
    med.classList.toggle('fuera', !rezo);
    med.classList.toggle('tenue', rezo && S.seq[Math.min(S.idx, S.seq.length - 1)]?.zona === 'inicio');
    med.style.transform = `translate(-50%, ${(S.zonas.medallones + (MED - 50) / 2).toFixed(0)}px)`;
  }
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
$('dbg-registro').onclick = () => {
  const sets = Object.keys(MISTERIOS), ints = ['', 'Por mi familia', 'Por la paz', 'Por el abuelo'];
  for (let k = 0; k < 10; k++) {
    const d = new Date(Date.now() - Math.floor(Math.random() * 45) * 86400000);
    registro.rosarios.push({ fecha: hoy(d), hora: `${pad2(17 + (k % 4))}:${pad2((k * 7) % 60)}`, set: sets[k % 4], intencion: ints[k % 4] });
  }
  registro.rosarios.sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
  guardar('registro', registro);
  $('dbg-msg').textContent = 'Añadidos 10 rezos de prueba.';
};
$('dbg-cuentas').onclick = () => {
  ajustes.todasCuentas = true;
  guardar('ajustes', ajustes);
  $('dbg-msg').textContent = 'Todas las cuentas desbloqueadas (en Mi registro).';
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
$('btn-registro').onclick = () => irA('registro');
$('btn-registro-volver').onclick = () => irA('inicio');
$('btn-int-empezar').onclick = () => {
  S.intencion = $('int-texto').value.trim().slice(0, 200);
  arrancar(null);
};
$('btn-int-saltar').onclick = () => {
  S.intencion = '';
  arrancar(null);
};
$('int-titulo').textContent = UI.intencionTitulo;
$('int-ayuda').textContent = UI.intencionAyuda;
$('int-texto').placeholder = UI.intencionHueco;
function pintarIdeas() {
  const cont = $('int-ideas');
  cont.innerHTML = '';
  const chip = (texto, veces) => {
    const b = document.createElement('button');
    b.className = 'opc';
    b.textContent = texto;
    if (veces) b.insertAdjacentHTML('beforeend', `<small>×${veces}</small>`);
    b.onclick = () => ($('int-texto').value = texto);
    cont.appendChild(b);
  };
  // primero las intenciones propias (las más recientes), luego las ideas fijas que no se repitan
  const mias = intenciones(registro).slice(0, 5);
  mias.forEach((o) => chip(o.texto, o.veces));
  const usadas = new Set(mias.map((o) => o.texto.toLowerCase()));
  UI.intencionIdeas.filter((t) => !usadas.has(t.toLowerCase())).forEach((t) => chip(t));
}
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
  S, F, camino, liquido, album, ajustes, registro,
  get fase() { return S.fase; },
  get idx() { return S.idx; },
  pausa(v = !S.pausa) { S.pausa = v; return S.pausa; },
  paso(seg = 1 / 60) {
    const n = Math.max(1, Math.round(seg * 60));
    for (let i = 0; i < n; i++) paso(1 / 60);
    dibujar();
    return S.fase;
  },
  rezar(intencion = '') {
    if (progresoDeHoy()) return arrancar(progresoDeHoy());
    S.intencion = intencion;
    arrancar(null);
  },
  completar,
  // Completa el tramo actual: el comienzo, una decena o lo que quede del final.
  saltarDecena() {
    if (S.pantalla !== 'rosario') return S.fase;
    cerrarPanel(true);
    clearTweens();
    const it = S.seq[S.idx];
    let fin = S.seq.length - 1;
    if (it.zona === 'inicio') fin = INICIO - 1;
    else if (it.zona === 'decena') fin = inicioDecena(it.decena) + POR_DECENA - 1;
    for (let i = 0; i <= fin; i++) camino.estado[i] = 1;
    S.idx = fin + 1;
    actualizarMedallones(false);
    F.a = 0;
    mostrarTexto(false);
    if (it.zona === 'inicio') anuncio(0);
    else if (it.zona === 'decena') {
      guardarProgreso();
      finDecena(it.decena);
    } else preguntarLetanias();
    return S.fase + ' ' + S.idx;
  },
  terminar() {
    if (S.pantalla !== 'rosario') arrancar(null);
    cerrarPanel(true);
    clearTweens();
    camino.estado.fill(1);
    camino.morph = 1;
    F.a = 0;
    mostrarTexto(false);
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
