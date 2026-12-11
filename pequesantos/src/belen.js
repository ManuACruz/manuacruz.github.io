// Arte SVG del álbum: el fondo del Belén y los 13 stickers (provisionales, dibujados en código).
const PIEL = '#f6d2b0', PIEL2 = '#e9b78f', PIEL_OSC = '#8d5a3b';

function cara(o) {
  const ojos = o.piel === PIEL_OSC ? '#2a1a12' : '#5a3a2a';
  return (
    `<circle cx="50" cy="38" r="17" fill="${o.piel}"/>` +
    (o.pelo ? `<path d="M33 39 Q32 19 50 18 Q68 19 67 39 Q63 27 50 26 Q37 27 33 39Z" fill="${o.pelo}"/>` : '') +
    (o.barba ? `<path d="M34 40 Q35 63 50 66 Q65 63 66 40 Q60 52 50 52 Q40 52 34 40Z" fill="${o.barba}"/>` : '') +
    `<circle cx="40" cy="44" r="3" fill="#ff9aa2" opacity=".45"/><circle cx="60" cy="44" r="3" fill="#ff9aa2" opacity=".45"/>` +
    `<path d="M40.5 38 q3 2.6 6 0 M53.5 38 q3 2.6 6 0" stroke="${ojos}" stroke-width="1.7" fill="none" stroke-linecap="round"/>` +
    `<path d="M46 46 q4 3 8 0" stroke="${o.barba ? '#f8e1c8' : '#b5524a'}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`
  );
}

// Figura de pie, vista de frente. viewBox 100x140.
function persona(o) {
  const p = o.piel || PIEL;
  return `<svg viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg">
    ${o.alas ? `<g fill="#fffdf6" stroke="#e6dcc2" stroke-width="1.5"><path d="M42 66 Q8 38 4 72 Q12 96 42 86Z"/><path d="M58 66 Q92 38 96 72 Q88 96 58 86Z"/></g>` : ''}
    ${o.baston === 'recto' ? `<line x1="76" y1="30" x2="72" y2="136" stroke="#8a5f38" stroke-width="4.5" stroke-linecap="round"/>` : ''}
    ${o.baston === 'cayado' ? `<path d="M74 136 L78 34 Q79 20 68 20 Q60 21 61 30" stroke="#8a5f38" stroke-width="4.5" fill="none" stroke-linecap="round"/>` : ''}
    ${o.aureola ? `<circle cx="50" cy="36" r="24" fill="#ffe08a" opacity=".35"/><circle cx="50" cy="36" r="24" fill="none" stroke="#f2b934" stroke-width="3.5"/>` : ''}
    <path d="M37 58 Q50 52 63 58 L80 131 Q50 140 20 131Z" fill="${o.tunica}"/>
    ${o.manto ? `<path d="M36 58 Q22 92 20 131 Q31 137 41 137 Q37 98 45 62Z" fill="${o.manto}"/><path d="M64 58 Q78 92 80 131 Q69 137 59 137 Q63 98 55 62Z" fill="${o.manto}"/>` : ''}
    ${o.cinturon ? `<path d="M30 92 Q50 98 70 92 L71 98 Q50 104 29 98Z" fill="${o.cinturon}"/>` : ''}
    ${o.velo ? `<path d="M29 46 Q27 14 50 13 Q73 14 71 46 L76 76 Q66 66 64 48 Q64 26 50 25 Q36 26 36 48 Q34 66 24 76Z" fill="${o.velo}"/>` : ''}
    ${cara({ piel: p, pelo: o.velo ? null : o.pelo, barba: o.barba })}
    ${o.cinta ? `<path d="M33 30 Q50 22 67 30 L67 35 Q50 27 33 35Z" fill="${o.cinta}"/>` : ''}
    ${o.corona ? `<path d="M37 25 L35 11 L43 18 L50 7 L57 18 L65 11 L63 25Z" fill="#f2b934" stroke="#c98a12" stroke-width="1.2"/><circle cx="50" cy="19" r="2" fill="#d0467a"/>` : ''}
    ${o.regalo ? o.regalo : `<circle cx="45" cy="86" r="5.5" fill="${p}"/><circle cx="55" cy="86" r="5.5" fill="${p}"/>`}
  </svg>`;
}

const cofre = `<rect x="38" y="78" width="24" height="16" rx="2" fill="#f2b934" stroke="#b07a10" stroke-width="1.5"/><rect x="36" y="74" width="28" height="6" rx="2" fill="#ffd56a" stroke="#b07a10" stroke-width="1.2"/><circle cx="50" cy="86" r="2.4" fill="#d0467a"/><circle cx="37" cy="88" r="4.5" fill="PIEL"/><circle cx="63" cy="88" r="4.5" fill="PIEL"/>`;
const incensario = `<path d="M40 80 h20 l-3 14 h-14Z" fill="#c9a24a" stroke="#8a6a20" stroke-width="1.2"/><path d="M42 80 Q50 70 58 80Z" fill="#e6c46a"/><path d="M50 70 q-4 -6 0 -10 q4 -4 0 -9" stroke="#d8d0e8" stroke-width="2" fill="none" opacity=".8"/><circle cx="39" cy="88" r="4.5" fill="PIEL"/><circle cx="61" cy="88" r="4.5" fill="PIEL"/>`;
const tarro = `<path d="M43 76 h14 v4 c4 2 5 6 5 10 c0 5 -4 7 -12 7 c-8 0 -12 -2 -12 -7 c0 -4 1 -8 5 -10Z" fill="#9b6fd0" stroke="#5e3d8c" stroke-width="1.2"/><rect x="42" y="73" width="16" height="4" rx="1.5" fill="#f2b934"/><circle cx="38" cy="90" r="4.5" fill="PIEL"/><circle cx="62" cy="90" r="4.5" fill="PIEL"/>`;

const niño = `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
  <circle cx="60" cy="38" r="18" fill="#ffe08a" opacity=".4"/>
  <path d="M18 50 L102 50 L90 78 L30 78Z" fill="#a0703e" stroke="#7a522a" stroke-width="2"/>
  <path d="M26 78 L18 88 M94 78 L102 88" stroke="#7a522a" stroke-width="5" stroke-linecap="round"/>
  <path d="M16 52 Q24 38 34 46 Q42 34 54 44 Q62 34 72 44 Q82 34 90 46 Q98 38 104 52Z" fill="#f3d27a"/>
  <g stroke="#e0b44a" stroke-width="1.5"><line x1="24" y1="48" x2="20" y2="40"/><line x1="96" y1="48" x2="101" y2="41"/><line x1="70" y1="46" x2="74" y2="38"/></g>
  <ellipse cx="62" cy="44" rx="24" ry="10" fill="#fffaf0" stroke="#e6dcc2" stroke-width="1.5"/>
  <path d="M46 44 q8 -4 16 0 M54 48 q8 -4 16 0" stroke="#e6dcc2" stroke-width="1.5" fill="none"/>
  <circle cx="40" cy="40" r="10" fill="${PIEL}"/>
  <path d="M31 38 Q32 29 41 30 Q47 31 48 36 Q42 33 31 38Z" fill="#c98a4e"/>
  <path d="M36 41 q2 1.6 4 0 M42 41 q2 1.6 4 0" stroke="#5a3a2a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  <circle cx="37" cy="45" r="1.8" fill="#ff9aa2" opacity=".5"/><path d="M39 46 q2 1.6 4 0" stroke="#b5524a" stroke-width="1.2" fill="none"/>
  <circle cx="40" cy="38" r="14" fill="none" stroke="#f2b934" stroke-width="2.5"/>
</svg>`;

const mula = `<svg viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg">
  <g fill="#8d8b98"><rect x="40" y="70" width="9" height="34" rx="4"/><rect x="58" y="72" width="9" height="32" rx="4"/><rect x="88" y="72" width="9" height="32" rx="4"/><rect x="104" y="70" width="9" height="34" rx="4"/></g>
  <path d="M118 62 q14 8 10 28" stroke="#6d6b78" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="78" cy="64" rx="44" ry="22" fill="#a3a1ae"/>
  <path d="M46 56 Q36 36 30 24 L46 18 Q54 34 62 50Z" fill="#a3a1ae"/>
  <path d="M30 20 Q18 22 14 34 Q12 44 22 46 Q32 46 38 38Z" fill="#a3a1ae"/>
  <ellipse cx="18" cy="40" rx="9" ry="7" fill="#e8e4ee"/>
  <path d="M34 22 L30 2 L40 18Z M40 22 L44 3 L46 20Z" fill="#8d8b98"/>
  <path d="M42 20 Q54 30 60 48" stroke="#5e5c68" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M26 28 q2.5 2 5 0" stroke="#2a2a33" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <circle cx="15" cy="39" r="1.3" fill="#555"/>
</svg>`;

const buey = `<svg viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg">
  <g fill="#7a4b2c"><rect x="44" y="70" width="11" height="34" rx="4"/><rect x="62" y="72" width="11" height="32" rx="4"/><rect x="92" y="72" width="11" height="32" rx="4"/><rect x="108" y="70" width="11" height="34" rx="4"/></g>
  <path d="M124 58 q10 10 6 30" stroke="#6a3f24" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="84" cy="62" rx="44" ry="25" fill="#9a6440"/>
  <ellipse cx="96" cy="58" rx="14" ry="9" fill="#f4ead8" opacity=".85"/>
  <path d="M16 26 Q6 18 10 8 Q16 18 26 22Z M50 26 Q60 18 56 8 Q50 18 40 22Z" fill="#f6efe0"/>
  <ellipse cx="33" cy="40" rx="20" ry="22" fill="#9a6440"/>
  <ellipse cx="12" cy="32" rx="7" ry="4" fill="#7a4b2c"/><ellipse cx="54" cy="32" rx="7" ry="4" fill="#7a4b2c"/>
  <ellipse cx="33" cy="54" rx="14" ry="10" fill="#e9b3a4"/>
  <circle cx="28" cy="55" r="1.6" fill="#7a4b3c"/><circle cx="38" cy="55" r="1.6" fill="#7a4b3c"/>
  <path d="M23 38 q3 2.4 6 0 M37 38 q3 2.4 6 0" stroke="#2a1a12" stroke-width="1.8" fill="none" stroke-linecap="round"/>
</svg>`;

const oveja = `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg">
  <g fill="#3a3640"><rect x="36" y="58" width="7" height="26" rx="3"/><rect x="50" y="60" width="7" height="24" rx="3"/><rect x="70" y="60" width="7" height="24" rx="3"/><rect x="84" y="58" width="7" height="26" rx="3"/></g>
  <g fill="#fbf8f0" stroke="#e4ddcc" stroke-width="1.5">
    <circle cx="44" cy="44" r="15"/><circle cx="62" cy="36" r="17"/><circle cx="80" cy="42" r="15"/><circle cx="90" cy="54" r="12"/><circle cx="68" cy="56" r="15"/><circle cx="46" cy="58" r="13"/>
  </g>
  <ellipse cx="26" cy="44" rx="12" ry="14" fill="#3a3640"/>
  <ellipse cx="14" cy="38" rx="7" ry="3.5" fill="#3a3640"/><ellipse cx="38" cy="36" rx="6" ry="3" fill="#3a3640"/>
  <circle cx="28" cy="32" r="7" fill="#fbf8f0"/>
  <path d="M19 44 q2.4 2 5 0 M28 44 q2.4 2 5 0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
</svg>`;

const camello = `<svg viewBox="0 0 150 130" xmlns="http://www.w3.org/2000/svg">
  <g fill="#b98a52"><rect x="52" y="78" width="9" height="48" rx="4"/><rect x="68" y="80" width="9" height="46" rx="4"/><rect x="100" y="80" width="9" height="46" rx="4"/><rect x="116" y="78" width="9" height="48" rx="4"/></g>
  <path d="M130 66 q10 8 6 24" stroke="#a87a44" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M46 80 Q44 54 70 50 Q82 26 96 48 Q110 30 124 52 Q138 62 132 82 Q90 96 46 80Z" fill="#d2a468"/>
  <path d="M74 52 Q96 60 120 54 L124 70 Q96 78 70 68Z" fill="#c0392b"/><path d="M74 60 Q96 68 121 62" stroke="#f2b934" stroke-width="2.5" fill="none"/>
  <path d="M52 66 Q36 56 32 34 L42 30 Q46 50 62 58Z" fill="#d2a468"/>
  <path d="M30 22 Q14 22 12 34 Q12 42 22 42 L40 38 Q44 26 30 22Z" fill="#d2a468"/>
  <path d="M30 22 L34 14 L37 23Z" fill="#b98a52"/>
  <path d="M24 30 q2.5 2 5 0" stroke="#3a2a1a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  <path d="M13 38 q4 2 8 0" stroke="#8a5f38" stroke-width="1.5" fill="none"/>
</svg>`;

const estrella = `<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M58 46 Q30 70 4 96 Q40 76 66 54Z" fill="#ffe7a6" opacity=".55"/>
  <path d="M60 50 Q44 78 30 98 Q54 76 68 56Z" fill="#fff6d5" opacity=".7"/>
  <circle cx="74" cy="34" r="26" fill="#ffe08a" opacity=".35"/>
  <path d="M74 4 L81 25 L103 26 L86 39 L92 61 L74 48 L56 61 L62 39 L45 26 L67 25Z" fill="#ffd34d" stroke="#e0a526" stroke-width="2" stroke-linejoin="round"/>
  <path d="M74 14 L78 27 L91 28 L81 36 L84 49 L74 41Z" fill="#fff6d5" opacity=".8"/>
</svg>`;

// ancho: tamaño en el Belén, en % del ancho de la escena
export const STICKERS = [
  { id: 'maria', nombre: 'María', ancho: 10, svg: persona({ tunica: '#f4efe6', manto: '#4a78c2', velo: '#4a78c2', aureola: true }) },
  { id: 'jose', nombre: 'San José', ancho: 10, svg: persona({ tunica: '#6f8f5e', manto: '#9a6b3f', pelo: '#5a3b22', barba: '#5a3b22', baston: 'recto', aureola: true }) },
  { id: 'nino', nombre: 'El Niño Jesús', ancho: 12, svg: niño },
  { id: 'mula', nombre: 'La mula', ancho: 14, svg: mula },
  { id: 'buey', nombre: 'El buey', ancho: 14, svg: buey },
  { id: 'angel', nombre: 'El ángel', ancho: 12, svg: persona({ tunica: '#fffaf0', cinturon: '#f2b934', pelo: '#e9c46a', alas: true, aureola: true }) },
  { id: 'estrella', nombre: 'La estrella', ancho: 10, svg: estrella },
  { id: 'melchor', nombre: 'Melchor', ancho: 10, svg: persona({ tunica: '#e9c46a', manto: '#8a2d5a', pelo: '#eeeeee', barba: '#f4f4f4', corona: true, regalo: cofre.replaceAll('PIEL', PIEL) }) },
  { id: 'gaspar', nombre: 'Gaspar', ancho: 10, svg: persona({ tunica: '#3f8a6a', manto: '#c0632b', pelo: '#a3562a', barba: '#a3562a', corona: true, piel: PIEL2, regalo: incensario.replaceAll('PIEL', PIEL2) }) },
  { id: 'baltasar', nombre: 'Baltasar', ancho: 10, svg: persona({ tunica: '#6a3fa0', manto: '#e0a526', pelo: '#1e1410', barba: '#1e1410', corona: true, piel: PIEL_OSC, regalo: tarro.replaceAll('PIEL', PIEL_OSC) }) },
  { id: 'camello', nombre: 'El camello', ancho: 15, svg: camello },
  { id: 'pastor', nombre: 'El pastor', ancho: 10, svg: persona({ tunica: '#a0784e', manto: '#e8dcc0', pelo: '#3b2a1a', cinta: '#c0392b', baston: 'cayado', piel: PIEL2 }) },
  { id: 'oveja', nombre: 'La oveja', ancho: 10, svg: oveja },
];

// Fondo: noche sobre Belén con el portal en el centro. viewBox 1600x1000.
export function fondoBelen() {
  let est = '';
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 90; i++) {
    est += `<circle cx="${(rnd() * 1600).toFixed(0)}" cy="${(rnd() * 520).toFixed(0)}" r="${(0.8 + rnd() * 2.2).toFixed(1)}" opacity="${(0.4 + rnd() * 0.6).toFixed(2)}"/>`;
  }
  return `<svg viewBox="0 0 1600 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120f2e"/><stop offset=".6" stop-color="#2d2563"/><stop offset="1" stop-color="#4a3a7a"/></linearGradient>
      <linearGradient id="suelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e5a3e"/><stop offset="1" stop-color="#4a3b28"/></linearGradient>
      <radialGradient id="luz" cx="50%" cy="60%" r="55%"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1600" height="1000" fill="url(#cielo)"/>
    <g fill="#fff6dd">${est}</g>
    <path d="M0 600 Q200 520 420 560 Q520 500 640 540 L640 700 L0 700Z" fill="#2a2350"/>
    <g fill="#3a3168">
      <rect x="120" y="500" width="60" height="70"/><rect x="190" y="520" width="50" height="50"/><path d="M190 520 a25 25 0 0 1 50 0Z"/>
      <rect x="250" y="490" width="44" height="80"/><rect x="300" y="515" width="70" height="55"/><path d="M310 515 a25 25 0 0 1 50 0Z"/><rect x="380" y="530" width="40" height="40"/>
    </g>
    <g fill="#ffd98a" opacity=".7"><rect x="140" y="520" width="8" height="10"/><rect x="262" y="510" width="7" height="10"/><rect x="330" y="535" width="8" height="10"/></g>
    <path d="M900 620 Q1150 520 1400 580 Q1500 560 1600 590 L1600 720 L900 720Z" fill="#2a2350"/>
    <path d="M0 690 Q400 620 800 660 Q1200 620 1600 680 L1600 1000 L0 1000Z" fill="url(#suelo)"/>
    <path d="M1380 700 Q1372 560 1400 440" stroke="#5a4028" stroke-width="16" fill="none" stroke-linecap="round"/>
    <g fill="#3f6b4a"><path d="M1400 440 Q1330 420 1290 470 Q1350 440 1400 450Z"/><path d="M1400 440 Q1470 410 1520 460 Q1450 435 1400 450Z"/><path d="M1400 440 Q1360 380 1300 380 Q1360 400 1398 446Z"/><path d="M1400 440 Q1450 370 1510 380 Q1450 400 1402 446Z"/><path d="M1400 440 Q1400 380 1420 350 Q1410 400 1404 444Z"/></g>
    <ellipse cx="800" cy="700" rx="380" ry="230" fill="url(#luz)"/>
    <path d="M520 470 L800 330 L1080 470Z" fill="#4a3424"/>
    <rect x="560" y="470" width="480" height="300" fill="#3b2a1d"/>
    <rect x="560" y="470" width="480" height="300" fill="url(#luz)" opacity=".9"/>
    <g fill="#7a5233"><rect x="540" y="450" width="34" height="340" rx="6"/><rect x="1026" y="450" width="34" height="340" rx="6"/><rect x="783" y="340" width="34" height="130"/></g>
    <path d="M490 480 L800 310 L1110 480 L1090 500 L800 345 L510 500Z" fill="#9a7a48"/>
    <g stroke="#7a5f34" stroke-width="5" opacity=".7"><line x1="560" y1="470" x2="800" y2="342"/><line x1="1040" y1="470" x2="800" y2="342"/></g>
    <path d="M600 780 Q700 740 800 770 Q900 740 1000 780 L1010 800 L590 800Z" fill="#e0b44a" opacity=".9"/>
    <g stroke="#c8962e" stroke-width="3"><line x1="640" y1="780" x2="630" y2="760"/><line x1="720" y1="770" x2="728" y2="748"/><line x1="880" y1="768" x2="872" y2="746"/><line x1="960" y1="778" x2="970" y2="758"/></g>
    <g fill="#5a4a34" opacity=".6"><ellipse cx="300" cy="880" rx="60" ry="14"/><ellipse cx="1250" cy="900" rx="80" ry="16"/><ellipse cx="160" cy="760" rx="40" ry="10"/></g>
  </svg>`;
}
