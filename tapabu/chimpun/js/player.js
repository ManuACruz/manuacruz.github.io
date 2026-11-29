// Chimpún's sound on the device: it only plays files. Nothing is synthesised here.
//
// Every figure on every mat was rendered beforehand into short audio files (tools/stems). A
// part is a row of segments that repeat; each segment file carries its own ring-out, so
// segments overlap by simply being started one after another. The whole song runs on one
// clock (t0), so whatever is on the mats is in time, and a figure that joins starts at the
// right place in its part.
//
// The graph is tiny and never changes shape: one gain per sounding figure, a master gain, one
// soft ceiling. The work for the device is the same for one figure or six, and does not
// depend on how busy the page is: sources are queued seconds ahead on the audio clock.

const AHEAD = 6;       // seconds: every segment that starts this soon is already queued
const MARGIN = 0.05;   // never start anything sooner than this from now
const MP3_LEAD = 1105; // samples an MP3 decoder adds in front when it does not strip its padding

// The rate the device plays at. Audio decoded at that rate needs no resampling while it plays.
let knownRate = 0;
function deviceRate() {
  if (!knownRate) {
    try {
      const c = new (window.AudioContext || window.webkitAudioContext)();
      knownRate = c.sampleRate;
      c.close();
    } catch { knownRate = 44100; }
  }
  return knownRate;
}

// ---------- the files ----------
// base: URL of a theme's stems folder. Fetches index.json, then files on demand. Decoded audio
// is kept within a byte budget; what is sounding is never dropped.
export function loadStems(base, opts = {}) {
  const lowMem = (navigator.deviceMemory || 8) <= 2;
  const budget = opts.budget || (lowMem ? 24 : 48) * 1024 * 1024;
  let held = new Set();      // names never dropped: the touch sounds and ending of the piece being played
  const bytes = new Map();   // name -> Promise<ArrayBuffer> (compressed)
  const decoded = new Map(); // name -> { buf, used, pins }
  const waiting = new Map(); // name -> Promise<AudioBuffer>
  let size = 0, clock = 0, chain = Promise.resolve(), dec = null;
  const bank = { index: null, ready: null, failed: false };

  const url = (name) => new URL(`${name}.mp3?h=${bank.index.hash}`, base);
  function fetchBytes(name, tries = 3) {
    if (!bytes.has(name)) {
      const go = (left) => fetch(url(name)).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
        .catch((e) => { if (left > 1) return new Promise((res) => setTimeout(res, 800)).then(() => go(left - 1)); bytes.delete(name); throw e; });
      bytes.set(name, go(tries));
    }
    return bytes.get(name);
  }
  function decode(ab) {
    // On an offline context, so it works before the first touch. At the device's own rate
    // where known (no resampling while playing); at the files' rate on small devices.
    if (!dec) {
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      dec = new OAC(1, 1, lowMem ? bank.index.rate : (opts.rate || deviceRate()));
    }
    return new Promise((res, rej) => {
      const p = dec.decodeAudioData(ab.slice(0), res, rej);
      if (p && p.catch) p.catch(rej);
    });
  }
  function evict() {
    if (size <= budget) return;
    const old = [...decoded.entries()].filter(([name, d]) => !d.pins && !held.has(name)).sort((a, b) => a[1].used - b[1].used);
    for (const [name, d] of old) {
      if (size <= budget) break;
      size -= d.buf.length * 4 * d.buf.numberOfChannels;
      decoded.delete(name);
    }
  }
  // The decoded audio if it is here already, else null.
  bank.buffer = (name) => {
    const d = decoded.get(name);
    if (!d) return null;
    d.used = ++clock;
    return d.buf;
  };
  // Fetch and decode; one decode at a time.
  bank.want = (name) => {
    if (decoded.has(name)) return Promise.resolve(bank.buffer(name));
    if (!waiting.has(name)) {
      const job = fetchBytes(name).then((ab) => (chain = chain.catch(() => {}).then(() => decode(ab)))).then((buf) => {
        decoded.set(name, { buf, used: ++clock, pins: 1 });
        size += buf.length * 4 * buf.numberOfChannels;
        evict(); // the one just decoded is held while this runs, so it is not the one dropped
        decoded.get(name).pins = 0;
        return buf;
      }).finally(() => waiting.delete(name));
      job.catch(() => {});
      waiting.set(name, job);
    }
    return waiting.get(name);
  };
  bank.pin = (name, on) => { const d = decoded.get(name); if (d) d.pins = Math.max(0, d.pins + (on ? 1 : -1)); if (!on) evict(); };
  // These files are decoded now and stay, whatever else comes and goes. The music's files are
  // many and are dropped when memory is short; a touch sound or the ending must never be.
  bank.hold = (names) => { held = new Set(names); for (const n of names) bank.want(n).catch(() => {}); evict(); };
  // Bring files down in the background, one after another, without decoding them.
  bank.prefetch = (names) => names.reduce((p, n) => p.then(() => fetchBytes(n, 1)).catch(() => {}), Promise.resolve());
  bank.stats = () => ({ decoded: decoded.size, mb: +(size / 1048576).toFixed(1) });

  bank.ready = (opts.index ? Promise.resolve(opts.index) : fetch(new URL(`index.json?v=${opts.v || ''}`, base)).then((r) => { if (!r.ok) throw new Error('no stems'); return r.json(); }))
    .then((index) => { bank.index = index; return index; })
    .catch((e) => { bank.failed = true; throw e; });
  if (opts.memory) { // a bank over audio already in memory (tests)
    bank.want = (name) => Promise.resolve(bank.buffer(name));
    bank.buffer = (name) => opts.memory[name] || null;
    bank.pin = () => {};
    bank.hold = () => {};
    bank.prefetch = () => Promise.resolve();
  }
  return bank;
}

// ---------- the player ----------
// Same contract as the engine (js/engine.js), so the game does not care which one it has.
export function createPlayer(theme, bank, opts = {}) {
  const onNote = opts.onNote || (() => {});
  const index = bank.index;
  const IDS = theme.figures.map((f) => f.id);
  const AC = opts.AudioContext || window.AudioContext || window.webkitAudioContext;
  let ctx, master, belt, touch;
  let songI = -1, song = index.songs[0], running = false, t0 = 0, seq = 0, dead = false;
  const voices = {};
  IDS.forEach((id, i) => { voices[id] = { id, i, zone: -1, stay: null }; });
  let notes = [];        // note events not yet handed to the game
  const sounding = [];   // touch sounds playing now
  let endShot = null, timer = 0, created = 0;

  function build() {
    ctx = opts.ctx || new AC({ latencyHint: 'balanced' });
    master = ctx.createGain();
    touch = ctx.createGain();
    // The last stage: straight up to -3 dB, then it bends over. It only matters in the rare
    // instant when a touch sound lands on the loudest moment of a full mix.
    belt = ctx.createWaveShaper();
    const curve = new Float32Array(2049), knee = 0.708, top = 0.95;
    for (let k = 0; k < 2049; k++) {
      const x = k / 1024 - 1, ax = Math.abs(x);
      curve[k] = Math.sign(x) * (ax <= knee ? ax : knee + (top - knee) * Math.tanh((ax - knee) / (top - knee)));
    }
    belt.curve = curve;
    master.connect(belt); touch.connect(belt); belt.connect(opts.destination || ctx.destination);
  }
  build();

  const file = (name) => `${songI < 0 ? 0 : songI}/${name}`;
  // How far the decoded audio starts late: some browsers leave the MP3 padding in.
  const lead = (buf, len) => (buf.duration - len > 0.02 ? MP3_LEAD / index.rate : 0);
  const playing = () => IDS.reduce((n, id) => n + (voices[id].zone >= 0 ? 1 : 0), 0);
  // The whole mix is turned down a little for every figure that plays. The change slides over
  // a fraction of a second: done in an instant it is heard as a click on what is already
  // sounding. It is complete by `until` (the moment a joining figure starts).
  function level(until) {
    const n = playing(), now = ctx.currentTime;
    const target = n > 1 ? Math.pow(n, -index.crowd) : 1;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(target, Math.max(now + 0.06, until));
  }

  // ----- a figure's stay on a mat -----
  function enter(v) {
    const part = song.parts[v.id][v.zone];
    const now = ctx.currentTime;
    // on the next step of the song, never sooner than MARGIN from now
    const soon = now + Math.max(MARGIN, 2 * (ctx.baseLatency || 0));
    const tIn = t0 + Math.max(0, Math.ceil((soon - t0) / song.sd - 1e-6)) * song.sd;
    const gain = ctx.createGain();
    created++;
    gain.connect(master);
    v.stay = { token: ++seq, gain, tIn, part, queued: new Set(), asked: new Set(), bufs: new Map(), srcs: new Set() };
    level(tIn);
    schedule();
  }
  function leave(v) {
    const s = v.stay;
    if (!s) return;
    v.stay = null;
    const now = ctx.currentTime, tau = s.part.echo ? 0.35 : 0.06;
    s.gain.gain.cancelScheduledValues(now);
    s.gain.gain.setTargetAtTime(0, now, tau);
    notes = notes.filter((n) => n.token !== s.token);
    setTimeout(() => {
      for (const src of s.srcs) { try { src.stop(); } catch { /* not started */ } }
      s.gain.disconnect();
    }, tau * 7000);
  }

  // Queue every segment of every sounding part that starts within AHEAD seconds, and any that
  // is under way and not yet sounding (a part that just joined, a file that just arrived).
  function schedule() {
    if (!running) return;
    const now = ctx.currentTime;
    for (const id of IDS) {
      const v = voices[id], s = v.stay;
      if (!s) continue;
      const { period, segs } = s.part, shift = v.i * index.stagger;
      const longest = Math.max(...segs.map((g) => song.segs[g.file].len));
      const first = Math.max(0, Math.floor((now - t0 - longest) / period));
      const last = Math.floor((now + AHEAD - t0) / period);
      for (let n = first; n <= last; n++) {
        for (let j = 0; j < segs.length; j++) {
          const key = n * 64 + j;
          if (s.queued.has(key)) continue;
          const info = song.segs[segs[j].file];
          const S = t0 + n * period + segs[j].at + shift;
          if (S > now + AHEAD) continue;
          // on whole samples, both in time and in the file: a source that starts between two
          // samples is interpolated for its whole length, which dulls it slightly
          const at = Math.round(Math.max(S, s.tIn + shift, now + 0.02) * ctx.sampleRate) / ctx.sampleRate;
          if (at > S + info.len - 0.03) { s.queued.add(key); continue; } // already over
          const name = file(segs[j].file);
          const buf = s.bufs.get(key) || bank.buffer(name);
          if (!buf) {
            // not here yet: ask once; when it comes, this runs again and the part starts where
            // the song is by then. A file that cannot be had is skipped, never asked for again.
            if (!s.asked.has(key)) {
              s.asked.add(key);
              bank.want(name).then((b) => {
                if (v.stay !== s) return;
                if (b) s.bufs.set(key, b); else s.queued.add(key);
                schedule();
              }, () => { s.queued.add(key); });
            }
            continue;
          }
          s.bufs.delete(key);
          const src = ctx.createBufferSource();
          created++;
          src.buffer = buf;
          // A file's own beginning is silence into its first note. Started part-way through (a
          // figure that just joined, a file that arrived late) it would begin with a jump, so
          // that source fades in over a hundredth of a second.
          let fadeIn = null;
          if (at - S > 0.003) {
            fadeIn = ctx.createGain();
            created++;
            fadeIn.gain.setValueAtTime(0, at);
            fadeIn.gain.linearRampToValueAtTime(1, at + 0.012);
            src.connect(fadeIn); fadeIn.connect(s.gain);
          } else src.connect(s.gain);
          src.start(at, Math.max(0, Math.round((at - S + lead(buf, info.len)) * buf.sampleRate) / buf.sampleRate));
          bank.pin(name, true);
          s.srcs.add(src);
          src.onended = () => { s.srcs.delete(src); bank.pin(name, false); if (fadeIn) fadeIn.disconnect(); };
          s.queued.add(key);
          for (const [t, len] of info.notes) {
            const tn = S + t;
            if (tn >= at - 0.002) notes.push({ id, t: tn, len, token: s.token });
          }
        }
      }
    }
  }
  function tick() {
    if (!running) return;
    schedule();
    const until = ctx.currentTime + 0.15;
    const due = notes.filter((n) => n.t < until).sort((a, b) => a.t - b.t);
    if (due.length) {
      notes = notes.filter((n) => n.t >= until);
      for (const n of due) onNote(n.id, n.t, n.len);
    }
  }

  function start() {
    songI = (songI + 1) % index.songs.length;
    song = index.songs[songI];
    bank.hold([`${songI}/shots`, `${songI}/hello`]);
    running = true;
    t0 = ctx.currentTime + 0.08;
    notes = [];
    for (const id of IDS) if (voices[id].zone >= 0) enter(voices[id]);
    clearInterval(timer);
    timer = setInterval(tick, 100);
    tick();
    // the piece after this one, while this one plays
    const next = (songI + 1) % index.songs.length;
    if (next !== songI) bank.prefetch([`${next}/shots`, ...IDS.map((id) => `${next}/${index.songs[next].parts[id][0].segs[0].file}`)]);
  }
  function stop() {
    running = false;
    clearInterval(timer);
    for (const id of IDS) leave(voices[id]);
    notes = [];
  }
  function setVoice(id, zone) {
    const v = voices[id];
    if (zone === v.zone) return;
    leave(v);
    v.zone = zone;
    if (zone >= 0 && running) enter(v);
    else level(ctx.currentTime + 0.25);
  }
  // Decode a figure's files as soon as it is touched, so they are there when it lands.
  function warm(id) {
    const s = index.songs[running ? songI : (songI + 1) % index.songs.length];
    const pre = running ? `${songI}` : `${(songI + 1) % index.songs.length}`;
    const pos = running ? ctx.currentTime - t0 : 0;
    for (const part of s.parts[id]) {
      const at = ((pos % part.period) + part.period) % part.period;
      let j = 0;
      for (let k = 0; k < part.segs.length; k++) if (part.segs[k].at <= at) j = k;
      bank.want(`${pre}/${part.segs[j].file}`).catch(() => {});
    }
  }

  // ----- touch sounds: all in two files, played by position -----
  function shot(name, when, dest = touch) {
    const m = song.marks[name];
    if (!m) return null;
    const buf = bank.buffer(file(m.file));
    if (!buf) { bank.want(file(m.file)).catch(() => {}); return null; }
    const now = ctx.currentTime;
    for (let k = sounding.length - 1; k >= 0; k--) if (sounding[k].end < now) sounding.splice(k, 1);
    if (dest === touch) {
      // a small hand can land on the table many times a second
      if (sounding.some((x) => x.name === name && now - x.at < 0.06)) return null;
      if (sounding.length >= 3) { const old = sounding.shift(); old.g.gain.setTargetAtTime(0, now, 0.02); }
    }
    const src = ctx.createBufferSource(), g = ctx.createGain();
    created += 2;
    src.buffer = buf;
    src.connect(g); g.connect(dest);
    src.start(when, m.start + lead(buf, song.fileLen[m.file]), m.len);
    src.onended = () => g.disconnect();
    const rec = { name, at: now, end: when + m.len, g, src };
    if (dest === touch) sounding.push(rec);
    return rec;
  }
  function hello(id) {
    const chords = song.chords;
    const step = running ? Math.max(0, Math.floor((ctx.currentTime - t0) / song.sd)) : 0;
    const c = chords[Math.floor(step / song.chordSteps) % chords.length];
    if (!shot(`hello-${id}-${c}`, ctx.currentTime + 0.01)) shot(`hello-${id}`, ctx.currentTime + 0.01);
  }
  const tok = (x01) => shot(`tok${Math.max(0, Math.min(song.toks - 1, Math.floor(x01 * song.toks)))}`, ctx.currentTime + 0.01);
  const chime = () => shot('chime', ctx.currentTime + 0.03);
  // The closing chord and the clapping are one recording. Returns when the clapping starts.
  function tada() {
    hush();
    const when = ctx.currentTime + 0.03;
    endShot = shot('end', when, belt);
    if (!endShot && song.marks.end) {
      // its file is not here (it always should be): play it the moment it is, if that is soon
      const asked = ctx.currentTime, name = file(song.marks.end.file);
      bank.want(name).then(() => { if (!endShot && !running && ctx.currentTime - asked < 1.5) endShot = shot('end', ctx.currentTime + 0.03, belt); }, () => {});
    }
    return when + (song.marks.end ? song.marks.end.at || 0 : 0);
  }
  function hush() {
    if (!endShot) return;
    const { g, src } = endShot;
    endShot = null;
    g.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
    try { src.stop(ctx.currentTime + 0.7); } catch { /* already ended */ }
  }

  // ----- the context's life -----
  // Sound starts on the first touch. If the context was interrupted (a call, the lock screen
  // on some phones) and does not come back, a new one is built on the next touch.
  function resume() {
    if (dead) { rebuild(); return; }
    if (ctx.state === 'running') return;
    const was = ctx.currentTime;
    if (ctx.resume) ctx.resume().catch(() => {});
    setTimeout(() => { if (ctx.state !== 'running' || ctx.currentTime === was) dead = true; }, 400);
  }
  function rebuild() {
    dead = false;
    if (opts.ctx) return;
    const was = running;
    clearInterval(timer);
    for (const id of IDS) voices[id].stay = null;
    try { ctx.close(); } catch { /* gone already */ }
    build();
    if (ctx.resume) ctx.resume().catch(() => {});
    if (was) { songI--; start(); }
  }
  const suspend = () => { if (ctx.state === 'running' && ctx.suspend) ctx.suspend().catch(() => {}); };

  // ----- at start: the touch sounds of the first piece, then its parts, plain mat first -----
  bank.hold(['0/shots', '0/hello']);
  const order = [];
  for (let z = 0; z < 4; z++) for (const id of IDS) for (const g of index.songs[0].parts[id][z].segs) order.push(`0/${g.file}`);
  bank.prefetch([...new Set(order)]);

  let tap = null;
  return {
    get ctx() { return ctx; },
    start, stop, setVoice, setPan: () => {}, warm, hello, tok, chime, tada, applause: () => {}, hush, prepare: () => {},
    resume, suspend, tick,
    isRunning: () => running,
    bpm: () => song.bpm,
    songCount: index.songs.length,
    cue: (i) => { songI = i - 1; song = index.songs[i]; },
    now: () => ctx.currentTime - (ctx.outputLatency || ctx.baseLatency || 0),
    // for the ?debug readout and the test page
    stats: () => ({ on: playing(), gap: 0, dropped: 0, comp: 0, limiter: 0, created, t0, ...bank.stats() }),
    levels: () => {
      if (!tap) { tap = ctx.createAnalyser(); tap.fftSize = 2048; belt.connect(tap); tap.buf = new Float32Array(2048); }
      tap.getFloatTimeDomainData(tap.buf);
      let pk = 0;
      for (const x of tap.buf) pk = Math.max(pk, Math.abs(x));
      const d = 20 * Math.log10(pk || 1e-6);
      return [d, d];
    },
  };
}
