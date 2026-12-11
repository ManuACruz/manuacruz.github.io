// Registro de rezos: cuántos Rosarios llevas y un calendario con el detalle de cada día.
import { UI, MISTERIOS } from './textos.js';
import { hoy } from './rosario.js';

const pad = (n) => String(n).padStart(2, '0');
const clave = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const escapar = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

export class Registro {
  constructor(root, datos) {
    this.root = root;
    this.d = datos; // { rosarios: [{ fecha: 'AAAA-MM-DD', hora: 'HH:MM', set, intencion }] }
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
    let enMes = 0;
    let celdas = '';
    for (let i = 0; i < hueco; i++) celdas += '<span class="dia vacio"></span>';
    for (let d = 1; d <= n; d++) {
      const f = clave(y, m, d);
      const r = dias.get(f) || [];
      if (r.length) enMes++;
      const cls = ['dia', r.length ? 'rezado' : '', f === hoy() ? 'hoy' : '', f === this.sel ? 'sel' : ''].join(' ');
      const cuentas = r.length ? `<i>${'●'.repeat(Math.min(3, r.length))}${r.length > 3 ? '+' : ''}</i>` : '';
      celdas += `<button class="${cls}" data-acc="dia" data-fecha="${f}"><b>${d}</b>${cuentas}</button>`;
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
    this.root.innerHTML = `
      <div class="reg-resumen"><b>${UI.rosariosTotal(total)}</b><span>${UI.diasMes(enMes)}</span></div>
      <div class="reg-cal">
        <div class="reg-mes"><button class="round" data-acc="prev" aria-label="Mes anterior">‹</button>
          <h3>${UI.meses[m]} ${y}</h3><button class="round" data-acc="next" aria-label="Mes siguiente">›</button></div>
        <div class="reg-sem">${UI.diasSemana.map((d) => `<span>${d}</span>`).join('')}</div>
        <div class="reg-dias">${celdas}</div>
      </div>
      <div class="reg-detalle"><h4>${sd} de ${UI.meses[sm - 1]} de ${sy}</h4><ul>${detalle}</ul></div>`;
  }
}
