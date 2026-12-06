// The splash screen, as in the other Tapabú games: "Chimpún" in small letters, this game's
// name in coloured letters that pop in one after another, and the author's line. It holds
// for a moment and fades out to the game. A tap skips it.
//
// Each page has <div id="splash" class="splash" data-name="Band" data-version="1.0.0"></div>
// (class "night" for a dark one) and loads this file on its own: it needs nothing from the
// game. data-version is Chimpún's version, small at the bottom: the same on every page, and
// raised on every release by `node shared/version.mjs chimpun`. The fonts ship with the game
// (splash.css), and the name only appears once they are ready, so it never flashes in a
// fallback font. `?nosplash` in the address skips it.

const FONT_WAIT_MS = 1200; // show it anyway if the fonts take longer than this
const HOLD_MS = 2400; // from the first letter to the start of the fade-out
const FADE_MS = 700; // must match .splash's opacity transition in splash.css

const el = document.getElementById('splash');
if (el) {
  if (/[?&]nosplash\b/.test(location.search)) el.remove();
  else run();
}

function run() {
  const name = el.dataset.name || 'Chimpún';
  const letters = [...name];
  const div = (cls, text) => {
    const d = document.createElement('div');
    d.className = cls;
    if (text) d.textContent = text;
    return d;
  };
  const big = div('splash-name');
  big.setAttribute('role', 'img');
  big.setAttribute('aria-label', name);
  big.style.setProperty('--n', letters.length);
  letters.forEach((ch, i) => {
    const s = document.createElement('span');
    s.textContent = ch;
    s.style.setProperty('--i', i);
    s.setAttribute('aria-hidden', 'true');
    big.append(s);
  });
  el.append(div('splash-over', 'Chimpún'), big, div('splash-by', 'by ManuACruz'));
  if (el.dataset.version) el.append(div('splash-version', `v${el.dataset.version}`));

  let done = false;
  let timer = 0;
  const leave = () => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    el.classList.add('out');
    setTimeout(() => el.remove(), FADE_MS + 60);
  };
  const enter = () => {
    el.classList.add('in');
    timer = setTimeout(leave, HOLD_MS);
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      leave();
    });
  };
  const fonts = document.fonts?.load
    ? Promise.all([document.fonts.load("800 1em 'Grandstander'"), document.fonts.load("700 1em 'Nunito'")])
    : Promise.resolve();
  Promise.race([fonts, new Promise((r) => setTimeout(r, FONT_WAIT_MS))])
    .catch(() => {})
    .then(enter);
}
