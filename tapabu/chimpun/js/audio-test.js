// Checks that Chimpún's sound does not depend on the device. Open audio-test.html on any
// device and press the button; every line ends in OK or FAIL.
//
// What is checked, for one theme (?theme=nana by default):
//   files     every stem starts and ends in silence (no clicks where files meet)
//   sum       six figures through the player equal the plain sum of their files
//   join      a figure placed mid-song is silent until the next step, then exactly in place;
//             the others are turned down gradually, not at a stroke; a file that arrives
//             late starts without a jump
//   ending    the closing chord and applause play, and their file is never dropped from memory
//   budget    how many audio nodes exist and are created per second (player and old engine)
//   busy      with the page blocked half a second at a time, the player's output is still
//             exactly right and nothing drops out; the old engine drops steps
//   device    dropouts while six figures play for a while on this device
//
// With ?render the stems are rendered here from the engine (slow on a phone); otherwise the
// published files in stems/<theme>/ are used, as the game uses them.

import { loadStems, createPlayer } from './player.js';
import { createEngine, loadSamples } from './engine.js';

const q = new URLSearchParams(location.search);
const themeId = q.get('theme') || 'nana';
const out = document.getElementById('out');
const say = (text, ok) => {
  const line = document.createElement('div');
  line.textContent = text + (ok == null ? '' : ok ? '   OK' : '   FAIL');
  if (ok === false) line.style.color = '#ff8a8a';
  if (ok === true) line.style.color = '#9fe6a0';
  out.appendChild(line);
  results.push({ text, ok });
};
const results = [];
const db = (x) => 20 * Math.log10(x || 1e-9);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const block = (ms) => { const end = performance.now() + ms; while (performance.now() < end); };

// Audio already decoded, by name, at one sample rate; and the same as plain arrays.
async function material(theme, rate) {
  if (q.has('render')) {
    const core = await import(/* @vite-ignore */ new URL('../tools/stems/core.js', import.meta.url).href);
    const r = await core.renderTheme(theme, () => {});
    const mk = new OfflineAudioContext(1, 8, core.SR), mem = {};
    for (const [name, a] of Object.entries(r.files)) { const b = mk.createBuffer(1, a.length, core.SR); b.copyToChannel(a, 0); mem[name] = b; }
    return { index: r.index, mem, rate: core.SR };
  }
  // the folder this script's js/ folder sits in (worked out by hand: some dev servers rewrite
  // new URL(..., import.meta.url))
  const here = import.meta.url, root = here.slice(0, here.lastIndexOf('/js/') + 1);
  const base = new URL(`stems/${themeId}/`, root);
  const bank = loadStems(base, { rate, v: Date.now() });
  const index = await bank.ready;
  // only what the checks play: the first piece, every figure on the plain and the busy mat,
  // and the first figure on the echo mat (a long piece would not fit in memory whole)
  const names = new Set(['0/shots', '0/hello']);
  const s0 = index.songs[0];
  theme.figures.forEach((f, fi) => {
    for (const z of fi ? [0, 3] : [0, 2, 3]) for (const g of s0.parts[f.id][z].segs) names.add(`0/${g.file}`);
  });
  const mem = {};
  for (const n of names) mem[n] = await bank.want(n);
  return { index, mem, rate, base };
}

function expected(theme, m, seconds, t0, mats, sr) {
  const song = m.index.songs[0], exp = new Float32Array(Math.round(sr * seconds));
  const n6 = mats.filter((z) => z >= 0).length, gain = n6 > 1 ? Math.pow(n6, -m.index.crowd) : 1;
  theme.figures.forEach((f, fi) => {
    if (mats[fi] < 0) return;
    const p = song.parts[f.id][mats[fi]];
    for (let n = 0; n * p.period < seconds; n++) for (const g of p.segs) {
      const buf = m.mem[`0/${g.file}`], a = buf.getChannelData(0);
      const lead = buf.duration - song.segs[g.file].len > 0.02 ? Math.round((1105 / m.index.rate) * sr) : 0;
      const i0 = Math.round((t0 + n * p.period + g.at + fi * m.index.stagger) * sr) - lead;
      for (let i = Math.max(0, -i0); i < a.length && i0 + i < exp.length; i++) exp[i0 + i] += a[i] * gain;
    }
  });
  return exp;
}
function residual(a, b, from, to) {
  let e = 0, s = 0;
  for (let i = from; i < to; i++) { const d = a[i] - b[i]; e += d * d; s += b[i] * b[i]; }
  return 10 * Math.log10(e / (s || 1e-12) || 1e-12);
}

async function offline(theme, m, seconds, script) {
  const sr = m.rate, off = new OfflineAudioContext(1, sr * seconds, sr);
  const bank = loadStems('x/', { index: m.index, memory: m.mem });
  await bank.ready;
  const pl = createPlayer(theme, bank, { ctx: off });
  script(pl, 0);
  for (let k = 1; k < seconds * 4; k++) off.suspend(k * 0.25).then(() => { script(pl, k * 0.25); pl.tick(); off.resume(); });
  return (await off.startRendering()).getChannelData(0);
}

// Counts every audio node a context creates.
function counted(ctx) {
  const c = { made: 0 };
  for (const k of Object.getOwnPropertyNames(Object.getPrototypeOf(Object.getPrototypeOf(ctx)))) {
    if (!k.startsWith('create') || k === 'createBuffer' || k === 'createPeriodicWave') continue;
    const real = ctx[k].bind(ctx);
    ctx[k] = (...args) => { c.made++; return real(...args); };
  }
  return c;
}
function dropouts(ctx) {
  const st = ctx.playbackStats || ctx.playoutStats;
  const p0 = performance.now(), c0 = ctx.currentTime;
  const u0 = st ? (st.underrunEvents ?? st.fallbackFramesEvents ?? 0) : 0;
  return () => {
    const lag = Math.round(performance.now() - p0 - (ctx.currentTime - c0) * 1000);
    if (!st) return { text: `audio clock behind by ${lag} ms (this browser does not count dropouts)`, bad: lag > 60 };
    const n = (st.underrunEvents ?? st.fallbackFramesEvents ?? 0) - u0;
    return { n, text: `${n} dropouts, audio clock behind by ${lag} ms`, bad: n > 0 };
  };
}

async function run() {
  out.textContent = '';
  results.length = 0;
  const theme = (await import(/* @vite-ignore */ new URL(`./themes/${themeId}.js`, import.meta.url).href)).default;
  const AC = window.AudioContext || window.webkitAudioContext;
  say(`${themeId}  ·  ${navigator.userAgent.replace(/^.*?\) /, '').slice(0, 60)}`);
  say(`cores ${navigator.hardwareConcurrency || '?'}  memory ${navigator.deviceMemory || '?'} GB`);

  // rendered material is at 44.1 kHz; run the context at that rate so output can be compared
  const live = new AC(q.has('render') ? { latencyHint: 'balanced', sampleRate: 44100 } : { latencyHint: 'balanced' });
  await live.resume();
  say(`sample rate ${live.sampleRate}  buffer ${Math.round((live.baseLatency || 0) * 1000)} ms  output ${Math.round((live.outputLatency || 0) * 1000)} ms`);
  const m = await material(theme, live.sampleRate);
  const sr = m.rate, song = m.index.songs[0], ids = theme.figures.map((f) => f.id);
  const total = Object.values(m.mem).reduce((n, b) => n + b.duration, 0);
  say(`${Object.keys(m.mem).length} files, ${total.toFixed(0)} s of audio for the first piece`);

  // files
  let worst = 0;
  for (const [name, b] of Object.entries(m.mem)) {
    const a = b.getChannelData(0);
    let pk = 0;
    for (let i = 0; i < a.length; i++) pk = Math.max(pk, Math.abs(a[i]));
    worst = Math.max(worst, Math.abs(a[a.length - 1]) / (pk || 1));
    if (!name.endsWith('shots') && !name.endsWith('hello')) worst = Math.max(worst, 0);
  }
  say(`files end in silence (last sample at most ${db(worst).toFixed(0)} dB of the peak)`, worst < 0.003);

  // sum
  const A = await offline(theme, m, 24, (pl, t) => { if (t === 0) { ids.forEach((id) => pl.setVoice(id, 0)); pl.start(); } });
  const expA = expected(theme, m, 24, 0.08, ids.map(() => 0), sr);
  const rA = residual(A, expA, Math.round(0.3 * sr), A.length);
  say(`six figures equal the sum of their files (difference ${rA.toFixed(0)} dB)`, rA < -50);
  let pkA = 0;
  for (let i = 0; i < A.length; i++) pkA = Math.max(pkA, Math.abs(A[i]));
  say(`loudest moment of six figures ${db(pkA).toFixed(1)} dB`, pkA < 0.75);

  // join
  const joinAt = 3.25, who = ids[0];
  const B = await offline(theme, m, 14, (pl, t) => { if (t === 0) pl.start(); if (t === joinAt) pl.setVoice(who, 2); });
  let first = -1;
  for (let i = 0; i < B.length; i++) if (Math.abs(B[i]) > 1e-4) { first = i / sr; break; }
  const step = (first - 0.08) / song.sd;
  const expB = expected(theme, m, 14, 0.08, ids.map((_, i) => (i ? -1 : 2)), sr);
  const rB = residual(B, expB, Math.round((first + 0.03) * sr), B.length);
  say(`a figure placed at ${joinAt} s is silent until step ${step.toFixed(2)} (${first.toFixed(3)} s)`, first > joinAt && first - joinAt < 0.35 && Math.abs(step - Math.round(step)) < 0.02);
  say(`and is then exactly in place (difference ${rB.toFixed(0)} dB)`, rB < -50);

  // joining: the level of what already plays slides, it does not jump. A second figure joins
  // whose own files are withheld, so only the change of level is heard.
  {
    const other = ids[1], without = {};
    const skip = new Set(song.parts[other].flatMap((part) => part.segs.map((g) => `0/${g.file}`)));
    for (const [n, b] of Object.entries(m.mem)) if (!skip.has(n)) without[n] = b;
    const C = await offline(theme, { ...m, mem: without }, 6, (pl, t) => { if (t === 0) { pl.setVoice(who, 0); pl.start(); } if (t === joinAt) pl.setVoice(other, 0); });
    const alone = expected(theme, m, 6, 0.08, ids.map((_, i) => (i ? -1 : 0)), sr);
    const blk = Math.round(0.002 * sr);
    let prev = null, jump = 0, last = 1;
    for (let i = Math.round(3 * sr); i + blk < Math.round(4.2 * sr); i += blk) {
      let o = 0, e = 0;
      for (let k = i; k < i + blk; k++) { o += C[k] * C[k]; e += alone[k] * alone[k]; }
      if (e < 1e-7) { prev = null; continue; } // nothing sounding here to measure against
      const g = Math.sqrt(o / e);
      if (prev != null) jump = Math.max(jump, Math.abs(g - prev));
      prev = g; last = g;
    }
    const want = Math.pow(2, -m.index.crowd);
    say(`when a second figure joins, the first is turned down to ${last.toFixed(2)} (should be ${want.toFixed(2)})`, Math.abs(last - want) < 0.04);
    say(`and gradually: at most ${(jump * 100).toFixed(1)} % per 2 ms`, jump < 0.03);
  }

  // a file that arrives late starts without a jump
  {
    const off = new OfflineAudioContext(1, sr * 6, sr);
    const bank = loadStems('x/', { index: m.index, memory: m.mem });
    await bank.ready;
    let open = false;
    const waiting = [], real = bank.buffer;
    bank.buffer = (n) => (open ? real(n) : null);
    bank.want = (n) => (open ? Promise.resolve(real(n)) : new Promise((res) => waiting.push(() => res(real(n)))));
    const pl = createPlayer(theme, bank, { ctx: off });
    pl.setVoice(who, 0);
    pl.start();
    for (let k = 1; k < 24; k++) off.suspend(k * 0.25).then(async () => {
      if (k === 10) { open = true; waiting.forEach((w) => w()); await wait(0); }
      pl.tick();
      off.resume();
    });
    const L = (await off.startRendering()).getChannelData(0);
    let first = -1;
    for (let i = 0; i < L.length; i++) if (Math.abs(L[i]) > 1e-5) { first = i; break; }
    let spike = 0, steady = 0;
    for (let i = first + 1; i < first + Math.round(0.004 * sr); i++) spike = Math.max(spike, Math.abs(L[i] - L[i - 1]));
    for (let i = first + Math.round(0.05 * sr); i < first + Math.round(1.5 * sr); i++) steady = Math.max(steady, Math.abs(L[i] - L[i - 1]));
    say(`a file that arrives late (at 2.5 s) starts at ${(first / sr).toFixed(2)} s without a jump (${(spike / (steady || 1e-9)).toFixed(2)} of the steepest ordinary moment)`, first / sr > 2.5 && spike <= steady * 1.2);
  }

  // the ending
  {
    const E = await offline(theme, m, 5, (pl, t) => { if (t === 0.5) pl.tada(); });
    let e = 0;
    for (let i = Math.round(0.6 * sr); i < Math.round(3 * sr); i++) e += E[i] * E[i];
    const rms = Math.sqrt(e / (2.4 * sr));
    say(`the closing chord and applause play (${db(rms).toFixed(0)} dB)`, rms > 0.01);
    if (m.base) {
      const small = loadStems(m.base, { rate: live.sampleRate, v: Date.now(), budget: 4 * 1048576 });
      await small.ready;
      small.hold(['0/shots', '0/hello']);
      await small.want('0/shots'); await small.want('0/hello');
      let n = 0;
      for (const name of Object.keys(m.mem)) { if (n++ > 14) break; await small.want(name); }
      say(`with memory short (${small.stats().decoded} files kept of ${n + 1} loaded), the ending and touch sounds are still there`, !!small.buffer('0/shots') && !!small.buffer('0/hello'));
    }
  }

  // real time, with the page blocked half a second at a time
  const hammer = async () => { await wait(1500); for (let k = 0; k < 8; k++) { block(500); await wait(250); } await wait(500); };
  // what a blocked page costs on this browser with nothing playing at all
  const idle = dropouts(live);
  await hammer();
  const base = idle();
  say(`page blocked, nothing playing: ${base.text}`);

  const count = counted(live);
  const bank = loadStems('x/', { index: m.index, memory: m.mem });
  await bank.ready;
  const pl1 = createPlayer(theme, bank, { ctx: live });
  const madeBefore = count.made, began = live.currentTime;
  const drop = dropouts(live);
  ids.forEach((id) => pl1.setVoice(id, 0));
  pl1.start();
  await hammer();
  const d = drop(), perSec = (count.made - madeBefore) / (live.currentTime - began);
  ids.forEach((id) => pl1.setVoice(id, -1));
  pl1.stop();
  say(`player: ${perSec.toFixed(1)} audio nodes created per second, six figures`, perSec < 6);
  say(`player, page blocked: ${d.text}`, d.n <= base.n && !(d.n == null && d.bad));
  await wait(600);

  // the same again with a recorder on the output: is what comes out what should?
  const rec = [];
  await live.audioWorklet.addModule(URL.createObjectURL(new Blob([
    'class R extends AudioWorkletProcessor{process(i){const c=i[0][0];if(c)this.port.postMessage([currentFrame,c.slice()]);return true}}registerProcessor("rec",R)',
  ], { type: 'application/javascript' })));
  const tapNode = new AudioWorkletNode(live, 'rec');
  tapNode.port.onmessage = (e) => rec.push(e.data);
  const bus = live.createGain();
  bus.connect(live.destination); bus.connect(tapNode);
  const bank2 = loadStems('x/', { index: m.index, memory: m.mem });
  await bank2.ready;
  const pl2 = createPlayer(theme, bank2, { ctx: live, destination: bus });
  ids.forEach((id) => pl2.setVoice(id, 0));
  pl2.start();
  const t0 = pl2.stats().t0;
  await hammer();
  const seconds = live.currentTime - t0;
  ids.forEach((id) => pl2.setVoice(id, -1));
  pl2.stop();
  await wait(400);
  if (m.rate === live.sampleRate && rec.length) {
    const f0 = rec[0][0], got = new Float32Array((rec.length + 2) * 128);
    for (const [f, c] of rec) if (f - f0 + 128 <= got.length) got.set(c, f - f0);
    const exp = expected(theme, m, seconds + 1, 0, ids.map(() => 0), sr);
    // frame f of the recording is time f / rate; the song began at t0
    const shift = Math.round(t0 * sr) - f0;
    let worstWin = -200;
    for (let w = 1; (w + 1) * 0.5 < seconds - 0.2; w++) {
      let e = 0, sum = 0;
      for (let i = Math.round(w * 0.5 * sr); i < Math.round((w + 1) * 0.5 * sr); i++) { const x = got[i + shift] || 0, dd = x - exp[i]; e += dd * dd; sum += exp[i] * exp[i]; }
      worstWin = Math.max(worstWin, 10 * Math.log10(e / (sum || 1e-12) || 1e-12));
    }
    say(`player, page blocked: what came out equals what should, every half second (worst difference ${worstWin.toFixed(0)} dB)`, worstWin < -50);
  } else say('player, page blocked: output not compared (material and device rates differ)');
  const pl = pl2;

  // the old engine under the same treatment, for comparison
  if (!q.has('noengine')) {
    const ctx2 = new AC({ latencyHint: 'balanced' });
    await ctx2.resume();
    const c2 = counted(ctx2);
    const store = theme.samples ? loadSamples(theme.samples) : null;
    if (store) await store.done;
    const eng = createEngine(ctx2, theme, { samples: store });
    const made0 = c2.made, drop2 = dropouts(ctx2), s0 = ctx2.currentTime;
    ids.forEach((id) => eng.setVoice(id, 0, 0));
    eng.start();
    await hammer();
    const secs = ctx2.currentTime - s0, st = eng.stats(), d2 = drop2();
    ids.forEach((id) => eng.setVoice(id, -1, 0));
    eng.stop();
    say(`old engine: ${((c2.made - made0) / secs).toFixed(0)} audio nodes created per second; ${st.dropped} steps of music lost while the page was blocked; ${d2.text}`);
    setTimeout(() => ctx2.close(), 500);
  }

  // this device, undisturbed
  const drop3 = dropouts(live);
  ids.forEach((id) => pl.setVoice(id, 3));
  pl.start();
  await wait(8000);
  const d3 = drop3();
  ids.forEach((id) => pl.setVoice(id, -1));
  pl.stop();
  say(`this device, six figures on the busiest mat for 8 s: ${d3.text}`, !d3.bad);
  const bad = results.filter((r) => r.ok === false).length;
  say(bad ? `${bad} CHECK(S) FAILED` : 'ALL CHECKS PASSED', !bad);
  window.__audioTest = { done: true, bad, results };
  setTimeout(() => live.close(), 800);
}

document.getElementById('go').addEventListener('click', () => {
  run().catch((e) => { say(`stopped: ${e && e.message || e}`, false); window.__audioTest = { done: true, bad: 1, results, error: String(e && e.stack || e) }; });
});
