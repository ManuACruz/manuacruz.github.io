// The figures as ready-made pictures. Each figure's drawing (SVG) is turned once into two
// bitmaps, quiet and singing. The quiet one is always there and is never touched again; the
// singing one lies on top, has the same outline, and is only shown or hidden. So a note costs
// no drawing at all: showing and hiding shapes inside the SVG made the device paint the whole
// figure again at every note, and on some phones parts of it went missing for an instant.
//
// Until the pictures are ready, or if they cannot be made, the SVG itself is shown.

const HIDE = {
  quiet: '.m1,.b1{display:none}',
  sing: '.m0,.b0{display:none}',
};

async function bitmap(svg, css, px) {
  const text = svg.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" `)
    .replace(/(<svg [^>]*>)/, `$1<style>${css}</style>`);
  const src = new Image();
  src.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`;
  await src.decode();
  const cv = document.createElement('canvas');
  cv.width = cv.height = px;
  cv.getContext('2d').drawImage(src, 0, 0, px, px);
  const blob = await new Promise((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error('no bitmap'))), 'image/png'));
  cv.width = cv.height = 0; // give the memory back now
  const img = new Image();
  img.alt = '';
  img.draggable = false;
  img.src = URL.createObjectURL(blob);
  await img.decode();
  return img;
}

// figures: [{ el, svg }]. Returns fit(cssSize, dpr): makes the pictures for that size, and
// makes them again only when they would otherwise be stretched.
export function pictures(figures) {
  let have = 0, want = 0, busy = false;
  async function run() {
    if (busy) return;
    busy = true;
    while (want > have) {
      const px = want;
      for (const { el, svg } of figures) {
        try {
          const [quiet, sing] = [await bitmap(svg, HIDE.quiet, px), await bitmap(svg, HIDE.sing, px)];
          quiet.className = 'pic';
          sing.className = 'pic pic-sing';
          const old = [...el.querySelectorAll('img')];
          el.replaceChildren(quiet, sing);
          for (const o of old) URL.revokeObjectURL(o.src);
        } catch { /* this figure keeps what it shows */ }
      }
      have = px;
    }
    busy = false;
  }
  return (cssSize, dpr) => {
    // a figure is drawn up to about 1.3 times its size
    const px = Math.min(768, Math.ceil((cssSize * dpr * 1.25) / 32) * 32);
    if (px <= have * 1.1) return;
    want = Math.max(want, px);
    run();
  };
}
