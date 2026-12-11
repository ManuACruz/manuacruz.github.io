// La oración arriba, frase a frase como un subtítulo: la frase actual se rellena de oro palabra a palabra,
// las rezadas quedan doradas y suben, y la siguiente aparece poco a poco en blanco.
import { tiempos, frases } from './rosario.js';

export class Subtitulo {
  constructor(el) {
    this.el = el;
    this.lineas = [];
    this.total = 1;
    this.actual = -1;
    this.pend = 0;
  }

  set(texto, velocidad) {
    const { palabras, total } = tiempos(texto, velocidad);
    this.total = total;
    this.el.textContent = '';
    const cinta = document.createElement('div');
    cinta.className = 'cinta';
    this.cinta = cinta;
    this.el.appendChild(cinta);
    this.lineas = frases(palabras).map((grupo) => {
      const div = document.createElement('div');
      div.className = 'linea';
      grupo.forEach((p, k) => {
        const s = document.createElement('span');
        s.className = 'w';
        s.textContent = p.limpia;
        p.el = s;
        p.st = 0;
        div.appendChild(s);
        if (k < grupo.length - 1) div.appendChild(document.createTextNode(' '));
      });
      cinta.appendChild(div);
      return { el: div, palabras: grupo, ini: grupo[0].ini, fin: grupo[grupo.length - 1].fin, cls: '' };
    });
    this.actual = -1;
    this.ajustar();
    this.render(-1);
    this.pend = 3; // se reajusta en los próximos cuadros por si el navegador aún no maquetó
  }

  tick() {
    if (this.pend > 0) {
      this.pend--;
      this.ajustar();
      this.colocar();
    }
  }

  // t en segundos desde el comienzo de la oración
  render(t) {
    const L = this.lineas;
    if (!L.length) return;
    let cur = L.findIndex((l) => t < l.fin);
    if (cur < 0) cur = L.length; // todas rezadas
    for (const l of L) {
      for (const p of l.palabras) {
        const st = t >= p.fin ? 2 : t >= p.ini ? 1 : 0;
        if (st === 1) p.el.style.setProperty('--p', (((t - p.ini) / (p.fin - p.ini)) * 100).toFixed(1) + '%');
        if (st !== p.st) {
          p.st = st;
          p.el.className = st === 2 ? 'w ok' : st === 1 ? 'w on' : 'w';
        }
      }
    }
    // la siguiente frase aparece cuando la actual va por la mitad
    const enCurso = L[cur];
    const avance = enCurso ? (t - enCurso.ini) / Math.max(0.01, enCurso.fin - enCurso.ini) : 1;
    L.forEach((l, i) => {
      const d = i - cur;
      let cls;
      if (cur >= L.length) cls = d >= -3 ? 'hecha' : 'fuera';
      else if (d === 0) cls = 'actual';
      else if (d === -1) cls = 'hecha';
      else if (d === -2) cls = 'hecha lejos';
      else if (d === 1) cls = avance > 0.45 ? 'prox' : 'prox oculta';
      else cls = 'fuera';
      if (cls !== l.cls) {
        l.cls = cls;
        l.el.className = 'linea ' + cls;
      }
    });
    if (cur !== this.actual) {
      this.actual = cur;
      this.colocar();
    }
  }

  // Desplaza la cinta para que la frase actual quede a una altura fija de la caja (top: 56% en el CSS),
  // así la caja puede crecer o encoger sin recalcular nada.
  colocar() {
    const L = this.lineas;
    if (!L.length || !this.cinta) return;
    const i = Math.min(Math.max(0, this.actual), L.length - 1);
    const l = L[i].el;
    this.cinta.style.transform = `translateY(${(-(l.offsetTop + l.offsetHeight / 2)).toFixed(1)}px)`;
  }

  completo() {
    this.render(this.total + 1);
  }

  // La letra no cambia con la caja (que crece y encoge según el momento): la fija main.js al maquetar.
  fijarLetra(fs) {
    this.fs = fs;
    this.ajustar();
    this.pend = 2;
  }

  ajustar() {
    if (this.fs) this.el.style.fontSize = this.fs.toFixed(1) + 'px';
  }
}
