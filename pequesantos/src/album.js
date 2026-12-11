// Álbum de stickers: el Belén de fondo y una bandeja con los 13 stickers.
// Los ganados se arrastran libremente sobre la escena; la posición se guarda.
import { STICKERS, fondoBelen } from './belen.js';
import { UI } from './textos.js';

export class Album {
  constructor(root, datos, guardar) {
    this.root = root;
    this.d = datos; // { ganados: [id], colocados: { id: { x, y } }, ultimoDia, nuevo }
    this.guardar = guardar;
    root.innerHTML = `
      <div class="album-escena"><div class="belen">${fondoBelen()}</div><div class="capa"></div></div>
      <div class="album-bandeja"></div>
      <p class="album-ayuda">${UI.albumAyuda}</p>`;
    this.escena = root.querySelector('.album-escena');
    this.capa = root.querySelector('.capa');
    this.bandeja = root.querySelector('.album-bandeja');
    this.flot = null;
  }

  def(id) {
    return STICKERS.find((s) => s.id === id);
  }

  render() {
    const { ganados, colocados } = this.d;
    this.capa.innerHTML = '';
    for (const id of Object.keys(colocados)) {
      const s = this.def(id);
      if (!s || !ganados.includes(id)) continue;
      const el = document.createElement('div');
      el.className = 'sticker puesto';
      el.innerHTML = s.svg;
      el.style.left = colocados[id].x * 100 + '%';
      el.style.top = colocados[id].y * 100 + '%';
      el.style.width = s.ancho + '%';
      this.engancha(el, id);
      this.capa.appendChild(el);
    }
    this.bandeja.innerHTML = '';
    for (const s of STICKERS) {
      const hueco = document.createElement('div');
      hueco.className = 'hueco';
      const el = document.createElement('div');
      el.innerHTML = s.svg;
      if (!ganados.includes(s.id)) {
        el.className = 'sticker bloq';
        hueco.title = '¿?';
      } else if (colocados[s.id]) {
        el.className = 'sticker usado';
        hueco.title = s.nombre;
      } else {
        el.className = 'sticker libre' + (this.d.nuevo === s.id ? ' nuevo' : '');
        hueco.title = s.nombre;
        this.engancha(el, s.id);
      }
      hueco.appendChild(el);
      const nom = document.createElement('span');
      nom.textContent = ganados.includes(s.id) ? s.nombre : '?';
      hueco.appendChild(nom);
      this.bandeja.appendChild(hueco);
    }
    const n = this.root.closest('section')?.querySelector('.album-cuenta');
    if (n) n.textContent = `${ganados.length} / ${STICKERS.length}`;
  }

  engancha(el, id) {
    el.addEventListener('pointerdown', (e) => {
      if (this.flot) return;
      e.preventDefault();
      const s = this.def(id);
      const r = this.escena.getBoundingClientRect();
      const f = document.createElement('div');
      f.className = 'sticker flotante';
      f.innerHTML = s.svg;
      f.style.width = (s.ancho / 100) * r.width + 'px';
      document.body.appendChild(f);
      this.flot = { el: f, id, pid: e.pointerId, origen: el };
      el.classList.add('cogido');
      const mover = (ev) => {
        if (ev.pointerId !== this.flot.pid) return;
        f.style.left = ev.clientX + 'px';
        f.style.top = ev.clientY + 'px';
      };
      const soltar = (ev) => {
        if (ev.pointerId !== this.flot.pid) return;
        window.removeEventListener('pointermove', mover);
        window.removeEventListener('pointerup', soltar);
        window.removeEventListener('pointercancel', soltar);
        const rr = this.escena.getBoundingClientRect();
        const x = (ev.clientX - rr.left) / rr.width, y = (ev.clientY - rr.top) / rr.height;
        if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
          this.d.colocados[id] = { x: Math.min(0.97, Math.max(0.03, x)), y: Math.min(0.95, Math.max(0.05, y)) };
          if (this.d.nuevo === id) this.d.nuevo = null;
        } else {
          delete this.d.colocados[id];
        }
        f.remove();
        this.flot = null;
        this.guardar();
        this.render();
      };
      window.addEventListener('pointermove', mover);
      window.addEventListener('pointerup', soltar);
      window.addEventListener('pointercancel', soltar);
      mover(e);
    });
  }
}
