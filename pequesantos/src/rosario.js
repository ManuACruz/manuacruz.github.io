// Reglas puras del Rosario: misterios del día, secuencia de oraciones y tiempos de lectura.
// Sin DOM: tools/check.mjs lo importa en Node.
import { ORACIONES, MISTERIOS, FINALES } from './textos.js';

export const FORMA = { pn: 'cruz', am: 'circulo', gloria: 'rombo', salve: 'corazon' };
export const DECENAS = 5;
export const POR_DECENA = 12; // Padre Nuestro + 10 Ave Marías + Gloria
export const EN_LINEA = DECENAS * POR_DECENA; // 60

// Domingo = 0. Lunes y sábado gozosos, martes y viernes dolorosos, miércoles y domingo gloriosos, jueves luminosos.
const POR_DIA = ['gloriosos', 'gozosos', 'dolorosos', 'gloriosos', 'luminosos', 'dolorosos', 'gozosos'];
export function misteriosDelDia(fecha = new Date()) {
  return POR_DIA[fecha.getDay()];
}

export function hoy(fecha = new Date()) {
  const p = (n) => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${p(fecha.getMonth() + 1)}-${p(fecha.getDate())}`;
}

// Cada elemento: { i, tipo, forma, decena (0-4, o -1 en los rezos finales), enDecena, etiqueta }
export function construirSecuencia() {
  const seq = [];
  for (let d = 0; d < DECENAS; d++) {
    for (let k = 0; k < POR_DECENA; k++) {
      const tipo = k === 0 ? 'pn' : k === POR_DECENA - 1 ? 'gloria' : 'am';
      const etiqueta = tipo === 'am' ? `Ave María ${k} de 10` : ORACIONES[tipo].nombre;
      seq.push({ i: seq.length, tipo, forma: FORMA[tipo], decena: d, enDecena: k, etiqueta });
    }
  }
  for (const f of FINALES) {
    seq.push({ i: seq.length, tipo: f.tipo, forma: FORMA[f.tipo], decena: -1, enDecena: -1, etiqueta: f.etiqueta });
  }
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
