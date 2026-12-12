// Registro de rezos: cuántos Rosarios llevas, un calendario con una vela por día rezado,
// por quién has rezado y el estilo de las cuentas de tu rosario.
import { UI, MISTERIOS } from './textos.js';
import { hoy } from './rosario.js';
import { ESTILOS, disponible } from './cuentas.js';

const pad = (n) => String(n).padStart(2, '0');
const clave = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const escapar = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Una vela pequeña, encendida o apagada.
export function vela(encendida) {
  const llama = encendida
    ? '<path d="M12 1.5c2.6 3 4 5 4 7a4 4 0 0 1-8 0c0-2 1.4-4 4-7z" fill="#ffc94a"/><path d="M12 5.5c1.2 1.6 1.8 2.6 1.8 3.6a1.8 1.8 0 0 1-3.6 0c0-1 .6-2 1.8-3.6z" fill="#fff6d5"/>'
    : '';
  const cera = encendida ? '#fff3d6' : 'rgba(200,192,235,0.35)';
  return `<svg class="vela${encendida ? ' on' : ''}" viewBox="0 0 24 32" aria-hidden="true">${llama}
    <path d="M12 11v3" stroke="${encendida ? '#7a5a1c' : 'rgba(200,192,235,0.5)'}" stroke-width="1.4" stroke-linecap="round"/>
    <rect x="7.5" y="14" width="9" height="16" rx="2.5" fill="${cera}"/></svg>`;
}

// Días con algún Rosario: Set de 'AAAA-MM-DD'.
export const diasRezados = (datos) => new Set(datos.rosarios.map((r) => r.fecha));

// Los siete días (lunes a domingo) de la semana de `fecha`: [{ fecha, letra, rezado, esHoy }].
export function semana(datos, fecha = new Date()) {
  const dias = diasRezados(datos);
  const lunes = new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate() - ((fecha.getDay() + 6) % 7));
  return UI.diasSemana.map((letra, i) => {
    const f = hoy(new Date(lunes.getFullYear(), lunes.getMonth(), lunes.getDate() + i));
    return { fecha: f, letra, rezado: dias.has(f), esHoy: f === hoy(fecha) };
  });
}

// Intenciones ya usadas, agrupadas sin distinguir mayúsculas: [{ texto, veces, ultima }], la más reciente primero.
export function intenciones(datos) {
  const m = new Map();
  for (const r of datos.rosarios) {
    const t = (r.intencion || '').trim();
    if (!t) continue;
    const k = t.toLowerCase();
    const o = m.get(k) || { texto: t, veces: 0, ultima: '' };
    o.veces++;
    const cuando = `${r.fecha} ${r.hora}`;
    if (cuando >= o.ultima) {
      o.ultima = cuando;
      o.texto = t;
    }
    m.set(k, o);
  }
  return [...m.values()].sort((a, b) => b.ultima.localeCompare(a.ultima));
}

export class Registro {
  // ajustes.cuentas guarda el estilo elegido; alCambiar() avisa para guardarlo y aplicarlo.
  constructor(root, datos, ajustes, alCambiar) {
    this.root = root;
    this.d = datos; // { rosarios: [{ fecha: 'AAAA-MM-DD', hora: 'HH:MM', set, intencion }] }
    this.ajustes = ajustes;
    const h = new Date();
    this.mes = { y: h.getFullYear(), m: h.getMonth() };
    this.sel = hoy();
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-acc]');
      if (!b) return;
      const acc = b.dataset.acc;
      if (acc === 'prev' || acc === 'next') {
        this.mes.m += acc === 'prev' ? -1 : 1;
        if (this.mes.m < 0) { this.mes.m = 11; this.mes.y--; }
        if (this.mes.m > 11) { this.mes.m = 0; this.mes.y++; }
      } else if (acc === 'dia') this.sel = b.dataset.fecha;
      else if (acc === 'cuenta') {
        this.ajustes.cuentas = b.dataset.id;
        alCambiar();
      }
      this.render();
    });
  }

  porDia() {
    const m = new Map();
    for (const r of this.d.rosarios) {
      if (!m.has(r.fecha)) m.set(r.fecha, []);
      m.get(r.fecha).push(r);
    }
    return m;
  }

  render() {
    const { y, m } = this.mes;
    const dias = this.porDia();
    const total = this.d.rosarios.length;
    const n = new Date(y, m + 1, 0).getDate();
    const hueco = (new Date(y, m, 1).getDay() + 6) % 7; // lunes primero
    let celdas = '';
    for (let i = 0; i < hueco; i++) celdas += '<span class="dia vacio"></span>';
    for (let d = 1; d <= n; d++) {
      const f = clave(y, m, d);
      const r = dias.get(f) || [];
      const cls = ['dia', r.length ? 'rezado' : '', f === hoy() ? 'hoy' : '', f === this.sel ? 'sel' : ''].join(' ');
      const marca = r.length ? `${vela(true)}${r.length > 1 ? `<i>×${r.length}</i>` : ''}` : '';
      celdas += `<button class="${cls}" data-acc="dia" data-fecha="${f}"><b>${d}</b>${marca}</button>`;
    }
    const sel = dias.get(this.sel) || [];
    const [sy, sm, sd] = this.sel.split('-').map(Number);
    const detalle = sel.length
      ? sel
          .map(
            (r) => `<li><span class="hora">${r.hora}</span><span class="set">${MISTERIOS[r.set]?.nombre || ''}</span>` +
              (r.intencion ? `<span class="int">«${escapar(r.intencion)}»</span>` : '') + '</li>',
          )
          .join('')
      : `<li class="nada">${UI.sinRezos}</li>`;

    const ints = intenciones(this.d);
    const porQuien = ints.length
      ? `<div class="reg-seccion"><h4>${UI.heRezadoPor}</h4><ul class="reg-ints">${ints
          .map((o) => `<li><span>${escapar(o.texto)}</span><b>${UI.nRosarios(o.veces)}</b></li>`)
          .join('')}</ul></div>`
      : '';

    const actual = this.ajustes.cuentas || 'oro';
    const estilos = ESTILOS.map((e) => {
      const libre = disponible(e, total, this.ajustes.todasCuentas);
      const c = e.colores;
      const bola = `<span class="bola" style="background: radial-gradient(circle at 35% 30%, ${c[0]}, ${c[1]} 45%, ${c[2]}); box-shadow: 0 0 10px ${c[3]}"></span>`;
      return libre
        ? `<button class="estilo${e.id === actual ? ' on' : ''}" data-acc="cuenta" data-id="${e.id}">${bola}<b>${e.nombre}</b></button>`
        : `<div class="estilo bloq">${bola}<b>${e.nombre}</b><small>${UI.aLosN(e.desde)}</small></div>`;
    }).join('');

    this.root.innerHTML = `
      <div class="reg-resumen"><b>${UI.rosariosTotal(total)}</b><span>${UI.velas(diasRezados(this.d).size)}</span></div>
      <div class="reg-cal">
        <div class="reg-mes"><button class="round" data-acc="prev" aria-label="Mes anterior">‹</button>
          <h3>${UI.meses[m]} ${y}</h3><button class="round" data-acc="next" aria-label="Mes siguiente">›</button></div>
        <div class="reg-sem">${UI.diasSemana.map((d) => `<span>${d}</span>`).join('')}</div>
        <div class="reg-dias">${celdas}</div>
      </div>
      <div class="reg-detalle"><h4>${sd} de ${UI.meses[sm - 1]} de ${sy}</h4><ul>${detalle}</ul></div>
      ${porQuien}
      <div class="reg-seccion"><h4>${UI.miRosario}</h4><p class="reg-nota">${UI.miRosarioAyuda}</p><div class="reg-estilos">${estilos}</div></div>`;
  }
}
