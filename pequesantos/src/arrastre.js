// Arrastre con un dedo (Pointer Events). Distingue toque y arrastre, como el álbum de Hopper.
export function arrastrable(el, cb) {
  let id = null, x0 = 0, y0 = 0, t0 = 0, movido = false;
  el.addEventListener('pointerdown', (e) => {
    if (id !== null || !cb.puede(e)) return;
    id = e.pointerId;
    x0 = e.clientX; y0 = e.clientY; t0 = performance.now(); movido = false;
    try { el.setPointerCapture(id); } catch {}
    cb.inicio?.(e.clientX, e.clientY, e);
    e.preventDefault();
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    if (!movido && Math.hypot(e.clientX - x0, e.clientY - y0) > 10) movido = true;
    if (movido) cb.mover?.(e.clientX, e.clientY, e);
  });
  const fin = (e) => {
    if (e.pointerId !== id) return;
    id = null;
    const toque = !movido && performance.now() - t0 < 450;
    cb.soltar?.(e.clientX, e.clientY, toque, e);
  };
  el.addEventListener('pointerup', fin);
  el.addEventListener('pointercancel', fin);
}
