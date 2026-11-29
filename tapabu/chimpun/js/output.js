// Tapabú audio output, shared by every game. (Edit shared/audio-output.js and run
// `node shared/sync.mjs`; each game holds a copy so it still builds on its own.)
//
// A game connects its sound to output.input instead of to ctx.destination. Between the two:
//
//   input -> low cut -> gentle compressor -> limiter -> trim -> soft ceiling -> speakers
//
// Why: phone and tablet speakers cannot play deep bass and distort trying, and several
// sounds at once add up past full scale and clip. The low cut removes what the speaker
// cannot play; the compressor and limiter hold the sum down; the ceiling is a last guarantee
// that nothing reaches full scale, however many sounds play together.
//
// output.admit(when, seconds) is a cap on how many sounds may play at once: call it before
// starting a sound and skip the sound if it says no. output.meters() tells how hard the
// compressor and limiter are working.

export function createOutput(ctx, opts = {}) {
  const {
    level = 1,       // gain going in; lower it if the limiter works all the time
    lowCut = 100,    // Hz; everything below is rolled off
    shelf = -4,      // dB taken off the low end below ~220 Hz
    maxVoices = 48,  // admit() refuses sounds beyond this many at once
  } = opts;

  const input = ctx.createGain();
  input.gain.value = level;
  let tail = input;
  const add = (make) => {
    try {
      const node = make();
      tail.connect(node);
      tail = node;
    } catch {
      /* this browser lacks the node: carry on without it */
    }
  };

  add(() => {
    const f = ctx.createBiquadFilter();
    f.type = 'highpass'; f.frequency.value = lowCut; f.Q.value = 0.7;
    return f;
  });
  add(() => {
    const f = ctx.createBiquadFilter();
    f.type = 'lowshelf'; f.frequency.value = 220; f.gain.value = shelf;
    return f;
  });
  let comp = null, limiter = null;
  add(() => {
    const c = ctx.createDynamicsCompressor();
    c.threshold.value = -18; c.knee.value = 12; c.ratio.value = 3; c.attack.value = 0.006; c.release.value = 0.2;
    return (comp = c);
  });
  add(() => {
    const c = ctx.createDynamicsCompressor();
    c.threshold.value = -8; c.knee.value = 0; c.ratio.value = 20; c.attack.value = 0.001; c.release.value = 0.09;
    return (limiter = c);
  });
  // The compressors add gain of their own; trim brings the result back under the ceiling's bend.
  add(() => {
    const g = ctx.createGain();
    g.gain.value = 0.8;
    return g;
  });
  // Soft ceiling: untouched below 0.6, then bends over and never passes 0.83 (-1.6 dB).
  add(() => {
    const shaper = ctx.createWaveShaper();
    const n = 2049, curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1, ax = Math.abs(x);
      curve[i] = Math.sign(x) * (ax <= 0.6 ? ax : 0.6 + 0.25 * Math.tanh((ax - 0.6) / 0.25));
    }
    shaper.curve = curve;
    shaper.oversample = '2x';
    return shaper;
  });
  tail.connect(ctx.destination);

  // Sounds booked so far, as [start, end] on the context's clock.
  let booked = [];
  function admit(when, seconds) {
    const now = ctx.currentTime;
    const start = Math.max(when, now);
    booked = booked.filter((b) => b[1] > now);
    let together = 0;
    for (const b of booked) if (b[0] <= start && b[1] > start) together++;
    if (together >= maxVoices) return false;
    booked.push([start, start + seconds]);
    return true;
  }

  // How hard the stage is working right now, in dB taken off (0 = idle). A limiter that works
  // all the time is a sign the game sends too much: lower its level instead.
  const meters = () => ({ comp: comp ? -comp.reduction : 0, limiter: limiter ? -limiter.reduction : 0 });

  return { input, admit, meters };
}
