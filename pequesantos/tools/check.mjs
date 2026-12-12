// Comprobación rápida: node tools/check.mjs
// Secuencia del rosario, textos, misterios, emblemas y stickers completos.
import { construirSecuencia, misteriosDelDia, tiempos, EN_LINEA, INICIO, POR_DECENA } from '../src/rosario.js';
import { FORMA_ID, TAM } from '../src/formas.js';
import { ESTILOS } from '../src/cuentas.js';
import { intenciones, semana } from '../src/registro.js';
import { UI, ORACIONES, MISTERIOS } from '../src/textos.js';
import { NUM_EMBLEMAS, emblema } from '../src/misterios.js';
import { STICKERS, fondoBelen } from '../src/belen.js';

let fallos = 0;
const ok = (cond, msg) => {
  console.log(`  ${cond ? 'OK  ' : 'FALLO'} ${msg}`);
  if (!cond) fallos++;
};

const seq = construirSecuencia();
const tipos = (a) => a.map((x) => x.tipo).join(' ');
ok(seq.length === INICIO + EN_LINEA + 1 && seq.length === 73, `secuencia de ${seq.length} oraciones (73)`);
ok(tipos(seq.slice(0, INICIO)) === 'senal credo pn am am am gloria', 'comienzo: señal de la cruz, Credo, Padre Nuestro, 3 Ave Marías, Gloria');
ok(seq.slice(INICIO, INICIO + EN_LINEA).every((s, i) => s.tipo === ['pn', ...Array(10).fill('am'), 'gloria', 'jaculatoria'][i % POR_DECENA]), 'decenas: Padre Nuestro, 10 Ave Marías, Gloria y jaculatoria');
ok(seq.filter((s) => s.tipo === 'am').length === 53, '53 Ave Marías');
ok(seq[seq.length - 1].tipo === 'salve' && seq[seq.length - 1].forma === 'corazon', 'termina con la Salve (corazón)');
const todo = construirSecuencia({ letanias: true, papa: true });
ok(tipos(todo.slice(INICIO + EN_LINEA)) === 'salve letanias pn am am am gloria', 'opcionales: Letanías y rezos por el Papa');
ok(todo.every((s, i) => s.i === i && FORMA_ID[s.forma] !== undefined && TAM[s.forma]), 'cada oración tiene forma conocida');
ok(todo.every((s) => ORACIONES[s.tipo]?.texto), 'todas las oraciones tienen texto');

const dias = [0, 1, 2, 3, 4, 5, 6].map((d) => misteriosDelDia(new Date(2026, 11, 6 + d)));
ok(dias.join(',') === 'gloriosos,gozosos,dolorosos,gloriosos,luminosos,dolorosos,gozosos', 'misterios por día: ' + dias.join(','));
for (const [k, m] of Object.entries(MISTERIOS)) ok(m.lista.length === 5 && m.lista.every((x) => x.titulo && x.frase && x.cita && x.fruto), `${k}: 5 misterios completos`);
ok(NUM_EMBLEMAS === 20, `${NUM_EMBLEMAS} emblemas (20)`);
for (const set of Object.keys(MISTERIOS)) for (let n = 0; n < 5; n++) emblema(set, n);

for (const [k, o] of Object.entries(ORACIONES)) {
  const t = tiempos(o.texto, 1);
  console.log(`       ${o.nombre}: ${t.palabras.length} palabras, ${t.total.toFixed(1)} s a velocidad normal`);
  ok(t.total > 3 && t.total < (k === 'letanias' ? 400 : 90), `${k}: duración razonable`);
}
const total = seq.reduce((s, x) => s + tiempos(ORACIONES[x.tipo].texto, 1).total, 0);
console.log(`       Rosario entero: ${(total / 60).toFixed(1)} min de lectura`);

ok(STICKERS.length === 13 && new Set(STICKERS.map((s) => s.id)).size === 13, '13 stickers con id único');
ok(STICKERS.every((s) => s.svg.startsWith('<svg') && s.svg.includes('</svg>') && !s.svg.includes('PIEL')), 'stickers con SVG válido');
ok(fondoBelen().includes('</svg>'), 'fondo del Belén');

ok(UI.meses.length === 12 && UI.diasSemana.length === 7, 'registro: meses y días de la semana');
ok(UI.intencionIdeas.length >= 3 && typeof UI.hasRezadoPor('x') === 'string', 'intención: ideas y textos');

ok(ESTILOS.every((e, i) => e.colores.length === 4 && (i === 0 ? e.desde === 0 : e.desde > ESTILOS[i - 1].desde)), 'estilos de cuentas con umbrales crecientes');
const prueba = { rosarios: [
  { fecha: '2026-12-01', hora: '18:00', set: 'gozosos', intencion: 'Por la abuela' },
  { fecha: '2026-12-02', hora: '18:00', set: 'gozosos', intencion: ' por la abuela ' },
  { fecha: '2026-12-02', hora: '19:00', set: 'gozosos', intencion: '' },
  { fecha: '2026-12-03', hora: '18:00', set: 'gozosos', intencion: 'Por la paz' },
] };
const ints = intenciones(prueba);
ok(ints.length === 2 && ints[0].texto === 'Por la paz' && ints[1].veces === 2, 'intenciones agrupadas y por fecha');
ok(semana(prueba, new Date(2026, 11, 3)).filter((d) => d.rezado).length === 3, 'velas de la semana');

console.log(fallos ? `\n${fallos} fallo(s)` : '\nTodo bien.');
process.exit(fallos ? 1 : 0);
