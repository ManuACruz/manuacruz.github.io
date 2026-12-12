// Reglas puras del Rosario: misterios del día, secuencia de oraciones y tiempos de lectura.
// Sin DOM: tools/check.mjs lo importa en Node.
import { ORACIONES, MISTERIOS } from './textos.js';

// Cada oración tiene su forma. Las cuatro primeras son de la visión de Manu; las otras, para los rezos añadidos.
export const FORMA = {
  pn: 'cruz', am: 'circulo', gloria: 'rombo', salve: 'corazon',
  senal: 'senal', credo: 'triangulo', jaculatoria: 'llama', letanias: 'estrella',
};
export const DECENAS = 5;
export const POR_DECENA = 13; // Padre Nuestro + 10 Ave Marías + Gloria + jaculatoria
export const EN_LINEA = DECENAS * POR_DECENA; // 65 cuentas en la línea (y luego en el círculo)

// Comienzo: en el colgante del rosario, de la cruz hacia arriba.
export const INICIALES = [
  { tipo: 'senal', etiqueta: 'La señal de la cruz' },
  { tipo: 'credo', etiqueta: 'Credo' },
  { tipo: 'pn', etiqueta: 'Padre Nuestro' },
  { tipo: 'am', etiqueta: 'Ave María por la fe' },
  { tipo: 'am', etiqueta: 'Ave María por la esperanza' },
  { tipo: 'am', etiqueta: 'Ave María por la caridad' },
  { tipo: 'gloria', etiqueta: 'Gloria' },
];
export const INICIO = INICIALES.length; // índice de la primera cuenta de la línea
export const PAPA = [
  { tipo: 'pn', etiqueta: 'Padre Nuestro' },
  { tipo: 'am', etiqueta: 'Ave María 1 de 3' },
  { tipo: 'am', etiqueta: 'Ave María 2 de 3' },
  { tipo: 'am', etiqueta: 'Ave María 3 de 3' },
  { tipo: 'gloria', etiqueta: 'Gloria' },
];

// Domingo = 0. Lunes y sábado gozosos, martes y viernes dolorosos, miércoles y domingo gloriosos, jueves luminosos.
const POR_DIA = ['gloriosos', 'gozosos', 'dolorosos', 'gloriosos', 'luminosos', 'dolorosos', 'gozosos'];
export function misteriosDelDia(fecha = new Date()) {
  return POR_DIA[fecha.getDay()];
}

export function hoy(fecha = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${p(fecha.getMonth() + 1)}-${p(fecha.getDate())}`;
}

// Cada elemento: { i, tipo, forma, zona ('inicio' | 'decena' | 'final'), k (orden dentro de su zona),
// decena (0-4, o -1), enDecena, etiqueta, grupo (solo en los finales: 'salve' | 'letanias' | 'papa') }.
// extras: { letanias, papa } añade los rezos finales opcionales.
export function construirSecuencia(extras = {}) {
  const seq = [];
  const meter = (o) => seq.push({ i: seq.length, forma: FORMA[o.tipo], decena: -1, enDecena: -1, ...o });
  INICIALES.forEach((o, k) => meter({ ...o, zona: 'inicio', k }));
  for (let d = 0; d < DECENAS; d++) {
    for (let e = 0; e < POR_DECENA; e++) {
      const tipo = e === 0 ? 'pn' : e === 11 ? 'gloria' : e === 12 ? 'jaculatoria' : 'am';
      const etiqueta = tipo === 'am' ? `Ave María ${e} de 10` : ORACIONES[tipo].nombre;
      meter({ tipo, zona: 'decena', k: d * POR_DECENA + e, decena: d, enDecena: e, etiqueta });
    }
  }
  let k = 0;
  meter({ tipo: 'salve', zona: 'final', k: k++, grupo: 'salve', etiqueta: 'La Salve' });
  if (extras.letanias) meter({ tipo: 'letanias', zona: 'final', k: k++, grupo: 'letanias', etiqueta: ORACIONES.letanias.nombre });
  if (extras.papa) for (const o of PAPA) meter({ ...o, zona: 'final', k: k++, grupo: 'papa' });
  return seq;
}

export function misterio(set, decena) {
  return MISTERIOS[set].lista[decena];
}

// Reparte el tiempo de lectura entre las palabras. velocidad 1 = normal.
// Devuelve { palabras: [{ texto, ini, fin }], total } en segundos.
export function tiempos(texto, velocidad = 1) {
  const trozos = texto.split(/\s+/).filter(Boolean);
  let t = 0;
  const palabras = trozos.map((w) => {
    const letras = w.replace(/[^\p{L}]/gu, '').length;
    let d = 0.16 + 0.05 * letras;
    if (/[,;:]$/.test(w)) d += 0.22;
    if (/[.!?]$/.test(w)) d += 0.42;
    d /= velocidad;
    const p = { texto: w, limpia: w.replace(/[,;:.]+$/, ''), ini: t, fin: t + d };
    t += d;
    return p;
  });
  return { palabras, total: t };
}

// Agrupa las palabras en frases cortas para mostrarlas línea a línea. Corta en la puntuación y une los
// trozos de menos de 12 letras con el anterior ("Dios te salve, María"), o con el siguiente si el anterior
// cierra una oración ("Ea, pues, Señora"). La primera letra de cada frase va en mayúscula.
export function frases(palabras) {
  const trozos = [];
  let g = [];
  palabras.forEach((p, i) => {
    g.push(p);
    if (/[,;:.!?]$/.test(p.texto) || i === palabras.length - 1) {
      trozos.push(g);
      g = [];
    }
  });
  const largo = (arr) => arr.reduce((n, p) => n + p.limpia.length + 1, 0) - 1;
  const cierra = (arr) => /[.!?]$/.test(arr[arr.length - 1].texto);
  const out = [];
  let pendiente = null; // trozo corto que espera al siguiente
  for (let t of trozos) {
    if (pendiente) {
      t = pendiente.concat(t);
      pendiente = null;
    }
    if (largo(t) >= 12) out.push(t);
    else if (out.length && !cierra(out[out.length - 1])) out[out.length - 1] = out[out.length - 1].concat(t);
    else pendiente = t;
  }
  if (pendiente) out.push(pendiente);
  for (const grupo of out) {
    const p = grupo[0];
    p.limpia = p.limpia.replace(/^([¡¿]?)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase());
  }
  return out;
}
