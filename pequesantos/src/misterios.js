// Emblemas SVG sencillos de los 20 misterios (provisionales, hasta tener ilustraciones finales).
const L = '#ffe7a6', W = '#fffaf0', G = '#f2b934', AZ = '#9cc7ff', MA = '#c9965a', VE = '#9fd39a';
let uid = 0;

const estrella = (cx, cy, r, fill = W, puntas = 5) => {
  let d = '';
  for (let i = 0; i < puntas * 2; i++) {
    const a = (i * Math.PI) / puntas - Math.PI / 2, rr = i % 2 ? r * 0.45 : r;
    d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1);
  }
  return `<path d="${d}Z" fill="${fill}"/>`;
};
const rayos = (cx, cy, r1, r2, n, color = L, desde = 0, hasta = Math.PI * 2) => {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a = desde + ((hasta - desde) * (i + 0.5)) / n;
    s += `<line x1="${(cx + Math.cos(a) * r1).toFixed(1)}" y1="${(cy + Math.sin(a) * r1).toFixed(1)}" x2="${(cx + Math.cos(a) * r2).toFixed(1)}" y2="${(cy + Math.sin(a) * r2).toFixed(1)}"/>`;
  }
  return `<g stroke="${color}" stroke-width="2.4" stroke-linecap="round" opacity=".8">${s}</g>`;
};
const corazon = (cx, cy, s, fill) =>
  `<path transform="translate(${cx} ${cy}) scale(${s / 10})" d="M0 9 C-3 6 -10 2 -9 -3 C-8 -9 -1 -9 0 -4 C1 -9 8 -9 9 -3 C10 2 3 6 0 9Z" fill="${fill}"/>`;
const templo = (cx, cy, s = 1) =>
  `<g transform="translate(${cx} ${cy}) scale(${s})" fill="${W}"><path d="M-22 -12 L0 -26 L22 -12Z"/><rect x="-22" y="-11" width="44" height="4"/>` +
  `<rect x="-18" y="-6" width="5" height="22"/><rect x="-7" y="-6" width="5" height="22"/><rect x="2" y="-6" width="5" height="22"/><rect x="13" y="-6" width="5" height="22"/>` +
  `<rect x="-24" y="16" width="48" height="5"/></g>`;
const paloma = (cx, cy, s = 1, fill = W) =>
  `<path transform="translate(${cx} ${cy}) scale(${s})" fill="${fill}" d="M-14 2 C-8 -2 -2 -1 2 2 C4 -8 10 -14 18 -14 C12 -8 10 -2 8 3 C12 3 15 5 16 7 C10 8 4 8 0 7 C-4 9 -10 9 -14 6 L-18 8 L-16 3Z"/>`;
const nube = (cx, cy, s = 1) =>
  `<g transform="translate(${cx} ${cy}) scale(${s})" fill="${W}"><circle cx="-12" cy="2" r="8"/><circle cx="0" cy="-3" r="11"/><circle cx="12" cy="2" r="8"/><rect x="-20" y="2" width="40" height="8" rx="4"/></g>`;
const cruz = (cx, cy, h, fill = W, rot = 0) =>
  `<g transform="translate(${cx} ${cy}) rotate(${rot})" fill="${fill}"><rect x="${-h * 0.07}" y="${-h / 2}" width="${h * 0.14}" height="${h}" rx="1"/><rect x="${-h * 0.3}" y="${-h * 0.28}" width="${h * 0.6}" height="${h * 0.13}" rx="1"/></g>`;
const llama = (cx, cy, s = 1) =>
  `<path transform="translate(${cx} ${cy}) scale(${s})" fill="#ffb347" d="M0 -10 C4 -5 6 -1 4 4 C3 7 -3 7 -4 4 C-6 -1 -2 -4 0 -10Z"/><path transform="translate(${cx} ${cy + 1}) scale(${s * 0.5})" fill="${W}" d="M0 -10 C4 -5 6 -1 4 4 C3 7 -3 7 -4 4 C-6 -1 -2 -4 0 -10Z"/>`;
const colina = (fill = '#3d356e') => `<path d="M8 82 Q50 58 92 82 L92 100 L8 100Z" fill="${fill}"/>`;

const DIBUJOS = {
  gozosos: [
    // Anunciación: azucena
    () => `<path d="M50 82 V44" stroke="${VE}" stroke-width="3"/><path d="M50 66 C42 62 36 64 31 58 C40 56 46 58 50 66Z M50 60 C58 56 64 58 69 52 C60 50 54 52 50 60Z" fill="${VE}"/>` +
      `<path d="M50 46 C40 38 37 27 43 20 C45 31 49 35 50 46Z M50 46 C60 38 63 27 57 20 C55 31 51 35 50 46Z M50 46 C46 34 46 23 50 14 C54 23 54 34 50 46Z" fill="${W}"/>` + estrella(26, 26, 5, L) + estrella(74, 30, 3.5, L),
    // Visitación: dos corazones
    () => corazon(41, 52, 15, W) + corazon(60, 52, 15, L) + rayos(50, 52, 26, 33, 9, L, -Math.PI, 0),
    // Nacimiento: estrella sobre el pesebre
    () => rayos(50, 26, 10, 18, 8) + estrella(50, 26, 9, W) + `<path d="M30 64 L70 64 L63 80 L37 80Z" fill="${MA}"/><path d="M31 64 Q50 52 69 64Z" fill="#f3d27a"/><circle cx="50" cy="58" r="5" fill="#ffe0c2"/><circle cx="50" cy="58" r="8" fill="none" stroke="${L}" stroke-width="1.5"/>`,
    // Presentación: templo y dos tórtolas
    () => templo(50, 52, 1) + paloma(28, 80, 0.55) + paloma(72, 80, 0.55),
    // Hallado en el Templo: templo y rollo
    () => templo(50, 46, 0.9) + `<rect x="32" y="70" width="36" height="12" rx="3" fill="${L}"/><circle cx="32" cy="76" r="6" fill="${W}"/><circle cx="68" cy="76" r="6" fill="${W}"/><line x1="38" y1="74" x2="62" y2="74" stroke="${MA}" stroke-width="1.2"/><line x1="38" y1="78" x2="58" y2="78" stroke="${MA}" stroke-width="1.2"/>`,
  ],
  luminosos: [
    // Bautismo: paloma sobre el agua
    () => rayos(50, 30, 16, 22, 7, L, 0.3, Math.PI - 0.3) + paloma(50, 34, 1.2) + `<g fill="none" stroke="${AZ}" stroke-width="3" stroke-linecap="round"><path d="M22 66 q7 -6 14 0 t14 0 t14 0 t14 0"/><path d="M26 76 q6 -5 12 0 t12 0 t12 0 t12 0"/></g>`,
    // Caná: tinaja y vino
    () => `<path d="M38 36 h24 l-3 7 c10 5 12 18 8 28 c-3 7 -8 10 -17 10 c-9 0 -14 -3 -17 -10 c-4 -10 -2 -23 8 -28Z" fill="${MA}"/><rect x="36" y="32" width="28" height="5" rx="2" fill="${L}"/>` +
      `<path d="M50 50 C55 57 57 61 55 65 C53 69 47 69 45 65 C43 61 45 57 50 50Z" fill="#b8325a"/>` + estrella(72, 26, 4, L) + estrella(28, 30, 3, L),
    // Anuncio del Reino: sol sobre las colinas
    () => rayos(50, 62, 20, 32, 11, L, Math.PI, Math.PI * 2) + `<circle cx="50" cy="62" r="16" fill="${L}"/>` + colina('#5a4f99') + `<path d="M8 86 Q30 72 54 86 L54 100 L8 100Z" fill="#3d356e"/>`,
    // Transfiguración: monte con luz
    () => rayos(50, 34, 12, 26, 12) + `<circle cx="50" cy="34" r="10" fill="${W}"/><path d="M14 84 L42 44 L50 52 L58 44 L86 84Z" fill="#5a4f99"/><path d="M42 44 L50 52 L58 44 L54 40 L46 40Z" fill="${L}"/>`,
    // Eucaristía: cáliz y hostia
    () => `<circle cx="50" cy="30" r="12" fill="${W}"/>` + cruz(50, 30, 12, G) + rayos(50, 30, 14, 20, 10) +
      `<path d="M34 46 h32 c0 12 -7 18 -16 18 c-9 0 -16 -6 -16 -18Z" fill="${G}"/><rect x="47" y="63" width="6" height="12" fill="${G}"/><path d="M38 80 h24 l-4 -6 h-16Z" fill="${G}"/>`,
  ],
  dolorosos: [
    // Huerto de los Olivos: olivo y luna
    () => `<path d="M68 22 a10 10 0 1 0 8 15 a8 8 0 1 1 -8 -15Z" fill="${L}"/>` +
      `<path d="M48 84 C50 72 46 64 50 56" stroke="${MA}" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#7fae7a"><ellipse cx="38" cy="50" rx="13" ry="9"/><ellipse cx="56" cy="44" rx="15" ry="10"/><ellipse cx="50" cy="56" rx="14" ry="7"/></g>` +
      `<path d="M14 86 Q50 74 86 86 L86 92 L14 92Z" fill="#3d356e"/>`,
    // Flagelación: columna
    () => `<rect x="40" y="26" width="20" height="50" fill="${W}"/><rect x="35" y="20" width="30" height="7" rx="2" fill="${L}"/><rect x="35" y="75" width="30" height="7" rx="2" fill="${L}"/><g stroke="#d9cfa8" stroke-width="1.5"><line x1="45" y1="28" x2="45" y2="74"/><line x1="50" y1="28" x2="50" y2="74"/><line x1="55" y1="28" x2="55" y2="74"/></g>`,
    // Coronación de espinas
    () => {
      let d = '';
      for (let i = 0; i <= 28; i++) {
        const a = (i / 28) * Math.PI * 2, r = i % 2 ? 26 : 19;
        d += (i ? 'L' : 'M') + (50 + Math.cos(a) * r).toFixed(1) + ' ' + (52 + Math.sin(a) * r * 0.55).toFixed(1);
      }
      return `<path d="${d}Z" fill="none" stroke="#c7a46a" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="52" rx="22" ry="12" fill="none" stroke="${MA}" stroke-width="4"/>`;
    },
    // Cruz a cuestas
    () => `<path d="M10 84 Q50 64 90 84 L90 100 L10 100Z" fill="#3d356e"/>` + cruz(50, 50, 52, W, -28) + `<g fill="${L}" opacity=".7"><circle cx="24" cy="76" r="1.5"/><circle cx="32" cy="73" r="1.5"/><circle cx="76" cy="76" r="1.5"/></g>`,
    // Crucifixión: tres cruces en el monte
    () => colina() + cruz(50, 46, 46, W) + cruz(27, 60, 26, L) + cruz(73, 60, 26, L) + `<text x="50" y="31" font-size="5" text-anchor="middle" fill="${MA}" font-family="Georgia, serif">INRI</text>`,
  ],
  gloriosos: [
    // Resurrección: sepulcro vacío y amanecer
    () => rayos(48, 52, 26, 38, 11, L, Math.PI, Math.PI * 2) + `<path d="M24 80 V56 A24 24 0 0 1 72 56 V80Z" fill="#6b5fb0"/><path d="M36 80 V62 A12 12 0 0 1 60 62 V80Z" fill="${W}"/><circle cx="74" cy="70" r="13" fill="#8a7fc6"/>`,
    // Ascensión: nube y luz hacia arriba
    () => rayos(50, 50, 14, 38, 9, L, -Math.PI + 0.2, -0.2) + nube(50, 64, 1.3) + `<path d="M50 22 l6 10 h-12Z" fill="${W}"/>`,
    // Pentecostés: paloma y lenguas de fuego
    () => paloma(50, 30, 1.1) + llama(30, 66, 1.4) + llama(50, 72, 1.6) + llama(70, 66, 1.4) + rayos(50, 30, 18, 24, 7, L, 0.4, Math.PI - 0.4),
    // Asunción: luna, nube y estrellas
    () => nube(50, 70, 1.2) + `<path d="M42 40 a14 14 0 1 0 18 18 a11 11 0 1 1 -18 -18Z" fill="${L}"/>` + estrella(28, 30, 4) + estrella(72, 26, 5) + estrella(78, 50, 3),
    // Coronación de María: corona y doce estrellas
    () => {
      let s = '';
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
        s += estrella(50 + Math.cos(a) * 30, 52 + Math.sin(a) * 30, 3.4, L);
      }
      return s + `<path d="M34 64 L32 42 L41 52 L50 36 L59 52 L68 42 L66 64Z" fill="${G}"/><rect x="33" y="62" width="34" height="6" rx="2" fill="${L}"/><circle cx="50" cy="56" r="2.5" fill="#d0467a"/>`;
    },
  ],
};

// Medallón con el emblema del misterio n (0-4) del grupo dado.
export function emblema(set, n) {
  const id = 'em' + uid++;
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="${id}" cx="50%" cy="38%" r="65%"><stop offset="0" stop-color="#4a3f8c"/><stop offset="1" stop-color="#211b47"/></radialGradient>
      <clipPath id="${id}c"><circle cx="50" cy="50" r="44"/></clipPath>
    </defs>
    <circle cx="50" cy="50" r="47" fill="#c99227"/><circle cx="50" cy="50" r="45" fill="#ffe08a"/>
    <circle cx="50" cy="50" r="44" fill="url(#${id})"/>
    <g clip-path="url(#${id}c)">${DIBUJOS[set][n]()}</g>
  </svg>`;
}

export const NUM_EMBLEMAS = Object.values(DIBUJOS).reduce((n, l) => n + l.length, 0);
