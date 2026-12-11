// Comprobación rápida: node tools/check.mjs
// Secuencia del rosario, textos, misterios, emblemas y stickers completos.
import { construirSecuencia, misteriosDelDia, tiempos, EN_LINEA } from '../src/rosario.js';
import { UI, ORACIONES, MISTERIOS, FINALES } from '../src/textos.js';
import { NUM_EMBLEMAS, emblema } from '../src/misterios.js';
import { STICKERS, fondoBelen } from '../src/belen.js';

let fallos = 0;
const ok = (cond, msg) => {
  console.log(`  ${cond ? 'OK  ' : 'FALLO'} ${msg}`);
  if (!cond) fallos++;
};

const seq = construirSecuencia();
ok(seq.length === EN_LINEA + FINALES.length && seq.length === 66, `secuencia de ${seq.length} oraciones (66)`);
ok(seq.filter((s) => s.tipo === 'am').length === 53, '53 Ave Marías');
ok(seq.slice(0, 60).every((s, i) => s.tipo === (i % 12 === 0 ? 'pn' : i % 12 === 11 ? 'gloria' : 'am')), 'decenas: Padre Nuestro, 10 Ave Marías, Gloria');
ok(seq[65].tipo === 'salve' && seq[65].forma === 'corazon', 'termina con la Salve (corazón)');
ok(seq.every((s) => ORACIONES[s.tipo]?.texto), 'todas las oraciones tienen texto');

const dias = [0, 1, 2, 3, 4, 5, 6].map((d) => misteriosDelDia(new Date(2026, 11, 6 + d)));
ok(dias.join(',') === 'gloriosos,gozosos,dolorosos,gloriosos,luminosos,dolorosos,gozosos', 'misterios por día: ' + dias.join(','));
for (const [k, m] of Object.entries(MISTERIOS)) ok(m.lista.length === 5 && m.lista.every((x) => x.titulo && x.frase && x.cita && x.fruto), `${k}: 5 misterios completos`);
ok(NUM_EMBLEMAS === 20, `${NUM_EMBLEMAS} emblemas (20)`);
for (const set of Object.keys(MISTERIOS)) for (let n = 0; n < 5; n++) emblema(set, n);

for (const [k, o] of Object.entries(ORACIONES)) {
  const t = tiempos(o.texto, 1);
  console.log(`       ${o.nombre}: ${t.palabras.length} palabras, ${t.total.toFixed(1)} s a velocidad normal`);
  ok(t.total > 3 && t.total < 80, `${k}: duración razonable`);
}
const total = seq.reduce((s, x) => s + tiempos(ORACIONES[x.tipo].texto, 1).total, 0);
console.log(`       Rosario entero: ${(total / 60).toFixed(1)} min de lectura`);

ok(STICKERS.length === 13 && new Set(STICKERS.map((s) => s.id)).size === 13, '13 stickers con id único');
ok(STICKERS.every((s) => s.svg.startsWith('<svg') && s.svg.includes('</svg>') && !s.svg.includes('PIEL')), 'stickers con SVG válido');
ok(fondoBelen().includes('</svg>'), 'fondo del Belén');

ok(UI.meses.length === 12 && UI.diasSemana.length === 7, 'registro: meses y días de la semana');
ok(UI.intencionIdeas.length >= 3 && typeof UI.hasRezadoPor('x') === 'string', 'intención: ideas y textos');

console.log(fallos ? `\n${fallos} fallo(s)` : '\nTodo bien.');
process.exit(fallos ? 1 : 0);
