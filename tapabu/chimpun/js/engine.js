// Sound engine shared by every Chimpún theme. Everything is synthesised, there are no audio files.
//
// One clock drives every figure, so whatever is on the mats plays in time. The theme says how
// long a bar is and which chords the song walks through, for ever. A pattern is a string with
// one character per step. For tuned parts a digit starts a note, '-' holds it and '.' is a
// rest. A digit is not a pitch but a place in the current chord's scale, so every pattern fits
// every chord and nothing can sound wrong. By default that is a five-note scale (0 root,
// 2 third, 3 fifth, 5 the root an octave up). A song with a key uses the key's seven notes
// instead, counted from the chord's root (0 root, 2 third, 4 fifth, 7 the octave), which
// allows runs and trills. For percussion parts each letter is a hit the theme names.
//
// A theme supplies: song (tempo, bar length, chords), parts (one per figure: patterns per mat),
// mats (echo / room per mat), optional voices of its own, and the touch, start and ending sounds.

import INDEX from '../samples/index.js?v=14';
import { createOutput } from './output.js?v=14';

const SAMPLE_BASE = new URL('../samples/', import.meta.url);
const LOOK = 0.2;  // how far ahead notes are handed to the audio clock
const SAFE = 0.03; // a step closer than this (or already past) is dropped, not played late
const STAGGER = 0.0025; // seconds between one figure's note and the next figure's on the same step
const END = 0.5;        // level of the closing chord and the clapping
const MASTER = 0.5; // overall level going into the output stage
const CROWD = 0.4;      // n figures playing are turned down by n to this power (0.5 would keep the power the same)
const CROWD_BASS = 1.5; // dB of low end taken off for each figure after the first
const MAJ = [0, 2, 4, 7, 9];
const MIN = [0, 2, 3, 7, 10];

export const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const KEY_MAJ = [0, 2, 4, 5, 7, 9, 11];
const KEY_MIN = [0, 2, 3, 5, 7, 8, 10];
// scale: semitones above the root, any length.
export const degToMidi = (root, scale, deg) => {
  const n = scale.length, o = Math.floor(deg / n);
  return root + scale[deg - o * n] + 12 * o;
};

// One bar of a chord-relative pattern: a digit starts a note, '-' holds it, '.' rests.
function parse(str, STEPS) {
  if (str.length !== STEPS) console.warn(`pattern is not ${STEPS} steps:`, str);
  const at = new Array(STEPS).fill(null);
  const hold = new Array(STEPS).fill(null);
  for (let i = 0; i < STEPS; i++) {
    const c = str[i];
    if (c >= '0' && c <= '9') {
      let len = 1;
      while (i + len < STEPS && str[i + len] === '-') len++;
      const n = { step: i, deg: +c, len };
      at[i] = n;
      for (let k = 1; k < len; k++) hold[i + k] = n;
    }
  }
  return { at, hold };
}

// A real tune, written out note by note. One string per bar; each token is a note name with
// octave (middle C is C4), a colon and its length in steps, or r for a rest: 'F#5:4 r:2 A5:2'.
const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function parseTune(bars, STEPS) {
  return bars.map((bar) => {
    const at = new Array(STEPS).fill(null);
    const hold = new Array(STEPS).fill(null);
    let s = 0;
    for (const tok of bar.trim().split(/\s+/)) {
      const [name, d] = tok.split(':');
      const len = +d;
      const m = /^([A-G])([#b]?)(-?\d)$/.exec(name);
      if (m) {
        const n = { step: s, len, midi: 12 * (+m[3] + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) };
        if (s < STEPS) at[s] = n;
        for (let k = 1; k < len && s + k < STEPS; k++) hold[s + k] = n;
      } else if (name !== 'r') console.warn('not a note:', tok);
      s += len;
    }
    if (s !== STEPS) console.warn(`tune bar is ${s} steps, not ${STEPS}:`, bar);
    return { at, hold };
  });
}

// Fetches and decodes the recordings a theme asks for (names of sets in samples/index.js).
// Decoding starts at once, before the first touch, on an offline context; the buffers play in
// any context. Until a recording has arrived, its notes are simply silent.
export function loadSamples(names = []) {
  const store = { sets: {}, ready: false, done: null };
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const dec = new OAC(1, 1, 44100);
  const decode = (ab) => new Promise((res, rej) => {
    const p = dec.decodeAudioData(ab, res, rej);
    if (p && p.catch) p.catch(rej);
  });
  const jobs = [];
  for (const name of names) {
    const list = INDEX[name];
    if (!list) { console.warn('no such recording set:', name); continue; }
    const set = store.sets[name] = list.map(([midi]) => ({ midi, buf: null }));
    list.forEach(([, file], i) => jobs.push(
      fetch(new URL(file, SAMPLE_BASE)).then((r) => r.arrayBuffer()).then(decode)
        .then((buf) => { set[i].buf = buf; })
        .catch((e) => console.warn('recording failed:', file, e))));
  }
  store.done = Promise.all(jobs).then(() => { store.ready = true; });
  return store;
}

export function createEngine(ctx, theme, opts = {}) {
  const onNote = opts.onNote || (() => {});
  const sr = ctx.sampleRate;
  // opts.random: a seeded generator, so that a render can be repeated exactly.
  const rnd = opts.random || Math.random;
  const samples = opts.samples || { sets: {} };

  // A theme has one song, or a list of songs that take turns: each new song is the next one.
  function compileSong(def) {
    const song = def.song;
    const SPB = song.stepsPerBeat || 4;
    const STEPS = SPB * (song.beatsPerBar || 4);
    // Each chord's scale. In a song with a key, the key's notes counted from the chord's root.
    const keyPcs = song.key ? (song.key.minor ? KEY_MIN : KEY_MAJ).map((x) => (x + song.key.tonic) % 12) : null;
    const PROG = song.prog.map((c) => ({
      ...c,
      scale: c.scale || (keyPcs ? keyPcs.map((pc) => (pc - c.mel + 120) % 12).sort((a, b) => a - b) : c.min ? MIN : MAJ),
    }));
    const c = {
      def, song, parts: def.parts, STEPS, PROG, compiled: {},
      SD: 60 / song.bpm / SPB,          // one step, in seconds
      SWING: song.swing || 0,           // off-beat steps arrive this fraction of a step late
      CS: song.chordSteps || STEPS,     // how long one chord lasts; a bar unless the song says so
    };
    for (const id of IDS) {
      const p = def.parts[id];
      if (p.hits) {
        for (const bars of p.mats) for (const rows of bars) for (const r of rows) {
          if (r.length !== STEPS) console.warn(`pattern is not ${STEPS} steps:`, r);
        }
        c.compiled[id] = p.mats;
      } else c.compiled[id] = p.mats.map((m) => (m.tune ? parseTune(m.tune, STEPS) : m.bars.map((s) => parse(s, STEPS))));
    }
    return c;
  }
  const IDS = theme.figures.map((f) => f.id);
  const songs = (theme.songs || [{ song: theme.song, parts: theme.parts }]).map(compileSong);
  let cur = songs[0], songIdx = -1;
  const chordAt = (i) => cur.PROG[Math.floor(i / cur.CS) % cur.PROG.length];

  // Everything sums into master, which goes out through Tapabú's shared output stage (deep bass
  // cut, limiter, soft ceiling), so the mix cannot distort a small speaker.
  // opts.render: for making the stem files (tools/stems). The mix then goes straight out, with
  // no output stage and no crowd level, so that separately rendered parts add up exactly.
  const output = opts.render ? (() => {
    const input = ctx.createGain();
    input.gain.value = MASTER;
    input.connect(ctx.destination);
    return { input, meters: () => ({ comp: 0, limiter: 0 }) };
  })() : createOutput(ctx, { level: MASTER });
  // The mix makes room as it fills up. Every figure that joins turns the whole mix down a
  // little (so six figures are fuller than one, not louder) and takes some more of the low
  // end away, where sounds pile up first. That keeps the sum under the limiter instead of
  // leaning on it: a limiter that works all the time is what makes a phone speaker crackle.
  const mix = ctx.createGain();
  const crowdShelf = ctx.createBiquadFilter();
  crowdShelf.type = 'lowshelf'; crowdShelf.frequency.value = 260; crowdShelf.gain.value = 0;
  mix.connect(crowdShelf); crowdShelf.connect(output.input);
  const master = mix;
  // On a phone the two channels are two tiny speakers, often an earpiece and a main one. Six
  // figures on the same mat used to sit on the same side and load one of them alone, so
  // phones (opts.light) keep everything close to the middle. opts.wide brings the spread back.
  const WIDTH = opts.light && !opts.wide ? 0.2 : 1;
  // For the ?debug readout: the loudest moment in each channel lately, in dB.
  let taps = null;
  function levels() {
    if (!taps) {
      const split = ctx.createChannelSplitter(2);
      crowdShelf.connect(split);
      taps = [0, 1].map((c) => { const a = ctx.createAnalyser(); a.fftSize = 2048; split.connect(a, c); return a; });
      taps.buf = new Float32Array(2048);
    }
    return taps.map((a) => {
      a.getFloatTimeDomainData(taps.buf);
      let pk = 0;
      for (const x of taps.buf) pk = Math.max(pk, Math.abs(x));
      return 20 * Math.log10(pk || 1e-6);
    });
  }
  let crowdSize = 0;
  function crowd() {
    let n = 0;
    for (const id of IDS) if (voices[id].zone >= 0) n++;
    crowdSize = n;
    if (opts.render) return;
    const now = ctx.currentTime;
    mix.gain.setTargetAtTime(n > 1 ? Math.pow(n, -CROWD) : 1, now, 0.2);
    crowdShelf.gain.setTargetAtTime(-CROWD_BASS * Math.max(0, n - 1), now, 0.2);
  }

  const noiseBuf = ctx.createBuffer(1, sr * 2, sr);
  {
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = rnd() * 2 - 1;
  }

  const gainNode = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
  const filter = (type, freq, q = 0.7) => {
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    return f;
  };

  // Room
  // On phones (opts.light) the room is mono and a little shorter: half the work or less, and
  // a phone speaker is mono anyway. opts.dry leaves the room and the echo out (for testing).
  const room = theme.room || songs[0].song.room || {};
  const conv = ctx.createConvolver();
  {
    const n = Math.floor(sr * Math.min(room.len || 1.3, opts.light ? 1.6 : 9));
    const chans = opts.light ? 1 : 2;
    const ir = ctx.createBuffer(chans, n, sr);
    for (let c = 0; c < chans; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < n; i++) d[i] = (rnd() * 2 - 1) * Math.pow(1 - i / n, 3) * Math.min(1, i / (sr * 0.004));
    }
    conv.buffer = ir;
  }
  const revIn = gainNode(1);
  const revOut = gainNode(room.level ?? 0.6);
  if (!opts.dry) { revIn.connect(conv); conv.connect(revOut); revOut.connect(master); }

  // Echo
  const echoIn = gainNode(1);
  const delay = ctx.createDelay(2);
  delay.delayTime.value = cur.SD * (cur.song.echoSteps || 3);
  const echoLp = filter('lowpass', 2400);
  const echoFb = gainNode(0.36);
  const echoOut = gainNode(0.7);
  echoIn.connect(delay); delay.connect(echoLp); echoLp.connect(echoFb); echoFb.connect(delay);
  if (!opts.dry) { echoLp.connect(echoOut); echoOut.connect(master); }

  function makeStrip(rev) {
    const input = gainNode(1);
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const post = pan || input;
    if (pan) input.connect(pan);
    const revSend = gainNode(rev);
    const echoSend = gainNode(0);
    post.connect(master);
    post.connect(revSend); revSend.connect(revIn);
    post.connect(echoSend); echoSend.connect(echoIn);
    return { input, pan, revSend, echoSend };
  }

  // ---- building blocks, also handed to a theme's own voices ----
  function hit(dest, t, a, peak, d) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(Math.max(peak, 0.0002), t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
    g.connect(dest);
    return g;
  }
  function held(dest, t, a, peak, dur, rel, sus = 0.8) {
    const g = ctx.createGain();
    const d = Math.max(a + 0.01, dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.linearRampToValueAtTime(peak * sus, t + d);
    g.gain.linearRampToValueAtTime(0, t + d + rel);
    g.connect(dest);
    return g;
  }
  const heldEnd = (t, a, dur, rel) => t + Math.max(a + 0.01, dur) + rel + 0.03;
  function osc(type, f, t, end, dest, glideTo = 0, glideTime = 0.05) {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + glideTime);
    o.connect(dest);
    o.start(t);
    o.stop(end);
    return o;
  }
  function tone(dest, type, f, t, peak, d, a = 0.003, glideTo = 0, glideTime = 0.05) {
    return osc(type, f, t, t + a + d + 0.03, hit(dest, t, a, peak, d), glideTo, glideTime);
  }
  function noise(dest, t, peak, d, ftype, freq, q = 0.7, a = 0.002) {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    s.loop = true;
    const f = filter(ftype, freq, q);
    s.connect(f); f.connect(hit(dest, t, a, peak, d));
    s.start(t, rnd() * 1.5);
    s.stop(t + a + d + 0.03);
  }
  function vibrato(o, f, t, end, rate = 5.3, depth = 0.006, fadeIn = 0.3) {
    const l = ctx.createOscillator();
    l.frequency.value = rate;
    const lg = ctx.createGain();
    lg.gain.setValueAtTime(0, t);
    lg.gain.linearRampToValueAtTime(f * depth, t + fadeIn);
    l.connect(lg); lg.connect(o.frequency);
    l.start(t); l.stop(end);
  }
  // A recording from samples/index.js. midi: the note wanted (the nearest recording is retuned
  // to it), 0 for an unpitched hit. o: dur (cut the note off after this long), attack, release, rate,
  // skip (start this far into the recording, for a quicker start on bowed and blown notes).
  function sample(dest, t, name, midi, peak, o = {}) {
    const set = samples.sets[name];
    if (!set) return null;
    let best = null;
    for (const x of set) if (x.buf && (!best || Math.abs(x.midi - midi) < Math.abs(best.midi - midi))) best = x;
    if (!best) return null;
    const src = ctx.createBufferSource();
    src.buffer = best.buf;
    const rate = (o.rate || 1) * (midi && best.midi ? Math.pow(2, (midi - best.midi) / 12) : 1);
    src.playbackRate.value = rate;
    const g = ctx.createGain();
    const skip = o.skip || 0;
    const a = o.attack || (skip ? 0.012 : 0), rel = o.release ?? 0.08;
    const full = (best.buf.duration - skip) / rate;
    if (a > 0) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); }
    else g.gain.setValueAtTime(peak, t);
    let end = t + full;
    if (o.dur != null && Math.max(a, o.dur) + rel < full) {
      const off = t + Math.max(a, o.dur);
      g.gain.setValueAtTime(peak, off);
      g.gain.linearRampToValueAtTime(0, off + rel);
      end = off + rel;
    }
    src.connect(g); g.connect(dest);
    src.start(t, skip); src.stop(end + 0.02);
    return src;
  }
  const kit = { ctx, random: rnd, get SD() { return cur.SD; }, hit, held, heldEnd, osc, tone, noise, vibrato, gainNode, filter, mtof, sample };

  // ---- stock voices ----
  // Percussion: (dest, time, loudness, extra). Tuned: (dest, time, midi note, length, loudness, options).
  const V = {
    kick(d, t, v) {
      tone(d, 'sine', 175, t, 0.95 * v, 0.26, 0.002, 52, 0.11);
      tone(d, 'triangle', 240, t, 0.3 * v, 0.1, 0.002, 80, 0.07);
    },
    snare(d, t, v) {
      noise(d, t, 0.42 * v, 0.14, 'bandpass', 2300, 0.7);
      tone(d, 'triangle', 215, t, 0.3 * v, 0.07, 0.002, 170, 0.05);
    },
    clap(d, t, v) {
      noise(d, t, 0.3 * v, 0.02, 'bandpass', 1300, 1.2, 0.001);
      noise(d, t + 0.012, 0.3 * v, 0.02, 'bandpass', 1300, 1.2, 0.001);
      noise(d, t + 0.025, 0.4 * v, 0.12, 'bandpass', 1300, 1.2, 0.001);
    },
    tom(d, t, v, f = 180) {
      tone(d, 'sine', f * 1.5, t, 0.7 * v, 0.3, 0.003, f, 0.08);
      tone(d, 'triangle', f * 1.5, t, 0.18 * v, 0.12, 0.003, f, 0.08);
    },
    wood(d, t, v) {
      tone(d, 'sine', 1050, t, 0.3 * v, 0.05, 0.001);
      tone(d, 'sine', 1580, t, 0.14 * v, 0.035, 0.001);
    },
    shake(d, t, v, loud) {
      noise(d, t, (loud ? 0.5 : 0.3) * v, loud ? 0.07 : 0.04, 'highpass', 5500, 0.7, 0.008);
    },
    tamb(d, t, v) {
      noise(d, t, 0.5 * v, 0.14, 'bandpass', 8500, 1.6, 0.003);
      noise(d, t, 0.22 * v, 0.05, 'highpass', 4000, 0.7, 0.003);
    },
    triangle(d, t, v) {
      tone(d, 'sine', 3950, t, 0.17 * v, 1.3, 0.001);
      tone(d, 'sine', 5270, t, 0.085 * v, 0.9, 0.001);
      tone(d, 'sine', 7900, t, 0.04 * v, 0.45, 0.001);
    },
    cymbal(d, t, v) {
      noise(d, t, 0.2 * v, 1.3, 'highpass', 6000, 0.7, 0.004);
    },
    // A plucked bass with a little upward croak at the start of each note. hi: brighter, always plucked.
    bass(d, t, midi, dur, v, o = {}) {
      const f = mtof(midi);
      const pluck = o.hi || dur < 0.2;
      const tail = o.hi ? 0.34 : 0.22;
      const g = pluck ? hit(d, t, 0.006, 0.5 * v, tail) : held(d, t, 0.008, 0.26 * v, dur, 0.07, 0.6);
      const end = t + (pluck ? tail : dur + 0.08) + 0.05;
      const lp = filter('lowpass', o.hi ? 1500 : 750, 1);
      lp.connect(g);
      osc('triangle', f * 1.1, t, end, g, f, 0.05);
      const sq = gainNode(0.24);
      sq.connect(lp);
      osc('square', f * 1.1, t, end, sq, f, 0.05);
    },
    marimba(d, t, midi, dur, v) {
      const f = mtof(midi);
      tone(d, 'sine', f, t, 0.4 * v, Math.min(0.75, 0.55 * Math.pow(330 / f, 0.4)), 0.003);
      tone(d, 'sine', f * 4, t, 0.13 * v, 0.08, 0.002);
    },
    glock(d, t, midi, dur, v) {
      const f = mtof(midi);
      tone(d, 'sine', f, t, 0.28 * v, 1.25, 0.002);
      tone(d, 'sine', f * 2.76, t, 0.1 * v, 0.5, 0.002);
      tone(d, 'sine', f * 5.4, t, 0.025 * v, 0.2, 0.002);
    },
    // soft: slow and pure. chirp: quick, with a small scoop up into the note.
    flute(d, t, midi, dur, v, o = {}) {
      const f = mtof(midi);
      const a = o.soft ? 0.07 : o.chirp ? 0.012 : 0.03;
      const rel = o.soft ? 0.22 : 0.08;
      const end = heldEnd(t, a, dur, rel);
      const g = held(d, t, a, (o.soft ? 0.13 : 0.17) * v, dur, rel, 0.85);
      const f0 = o.chirp ? f * 0.92 : f;
      const main = osc('sine', f0, t, end, g, o.chirp ? f : 0, 0.035);
      const h = gainNode(o.soft ? 0.08 : 0.2);
      h.connect(g);
      osc('triangle', f0 * 2, t, end, h, o.chirp ? f * 2 : 0, 0.035);
      if (dur > 0.25) vibrato(main, f, t, end);
      noise(d, t, 0.045 * v, Math.min(0.12, dur), 'bandpass', f * 2, 3, 0.01);
    },
    // Squeeze-box chords: short stabs or long held ones. hi: a soft shimmer instead of reeds.
    pad(d, t, midis, dur, v, o = {}) {
      const stab = dur < 0.3;
      const a = o.hi ? 0.25 : stab ? 0.012 : 0.06;
      const rel = o.hi ? 0.5 : stab ? 0.07 : 0.14;
      const end = heldEnd(t, a, dur, rel);
      const g = held(d, t, a, (o.hi ? 0.07 : stab ? 0.1 : 0.075) * v, dur, rel, 0.9);
      const lp = filter('lowpass', o.hi ? 2600 : 1500, 0.4);
      lp.connect(g);
      for (const m of midis) {
        for (const det of [-7, 7]) osc(o.hi ? 'triangle' : 'sawtooth', mtof(m), t, end, lp).detune.value = det;
      }
    },
  };
  V.pad.poly = true; // takes the whole chord in one call
  if (theme.voices) Object.assign(V, theme.voices(kit));

  // ---- parts ----
  const voices = {};
  for (const id of IDS) voices[id] = { id, zone: -1, entered: false, seg: null, strip: makeStrip(cur.parts[id].rev ?? 0.15) };
  const free = makeStrip(0.25); // touches on the bare table, the closing chord

  const vel = () => 0.88 + rnd() * 0.2;

  // spec: { voice, oct, opt, chord } - a mat's settings or a hello's.
  function playTuned(dest, t, spec, root, ch, deg, dur, v) {
    const base = (root === 'bass' ? ch.bass : ch.mel) + 12 * (spec.oct || 0);
    const fn = V[spec.voice];
    if (!spec.chord) { fn(dest, t, degToMidi(base, ch.scale, deg), dur, v, spec.opt); return; }
    const midis = spec.chord.map((dg) => degToMidi(base, ch.scale, deg + dg));
    if (fn.poly) fn(dest, t, midis, dur, v, spec.opt);
    else for (const m of midis) fn(dest, t, m, dur, v, spec.opt);
  }

  // One step of one figure. Returns how long the figure should look busy, 0 if it rested.
  function playPart(v, i, t, ch) {
    const bar = Math.floor(i / cur.STEPS), s = i % cur.STEPS;
    const part = cur.parts[v.id];
    const z = v.zone;
    if (part.hits) {
      const bars = cur.compiled[v.id][z];
      let any = false;
      for (const row of bars[bar % bars.length]) {
        const h = part.hits[row[s]];
        if (!h) continue;
        any = true;
        V[h[0]](v.seg, t, vel() * (h[2] ?? 1), h[1]);
      }
      return any ? cur.SD : 0;
    }
    const mat = part.mats[z];
    const bars = cur.compiled[v.id][z];
    const b = bars[bar % bars.length];
    const h = b.hold[s];
    let n = b.at[s];
    // Dropped on a mat in the middle of a long note: join it now instead of waiting for the next one.
    if (!n && v.entered && h) n = { ...h, len: h.step + h.len - s };
    // chop: a long note is struck again every so many steps.
    if (!n && mat.chop && h && (s - h.step) % mat.chop === 0) n = { ...h, len: h.step + h.len - s };
    if (!n) return 0;
    // grid: only the notes that start on these steps (an outline of a tune).
    if (mat.grid && n.step % mat.grid) return 0;
    const len = mat.chop ? Math.min(n.len, mat.chop) : n.len;
    const dur = len * cur.SD * (mat.gate ?? 0.9);
    const vol = vel() * (mat.vel ?? 1);
    if (n.midi != null) {
      // a real tune: the note is written out, not counted from the chord
      V[mat.voice](v.seg, t, n.midi + 12 * (mat.oct || 0), dur, vol, mat.opt);
    } else {
      // ahead: a note this close before a chord change already plays the coming chord.
      if (mat.ahead && i % cur.CS >= cur.CS - mat.ahead) ch = chordAt(i + cur.CS);
      playTuned(v.seg, t, mat, part.root, ch, n.deg, dur, vol);
    }
    return Math.max(dur, cur.SD);
  }

  // ---- clock ----
  let running = false, t0 = 0, stepIdx = 0, timer = 0, curStep = 0;
  const stepTime = (i) => t0 + i * cur.SD + (i % 2 ? cur.SWING * cur.SD : 0);

  function doStep(i, t) {
    curStep = i;
    const ch = chordAt(i);
    // Each figure plays a hair after the one before it, as players do. Six notes that start in
    // the very same instant add up to one sharp spike; a few milliseconds apart they do not.
    let k = 0;
    for (const id of IDS) {
      const v = voices[id];
      if (v.zone < 0) continue;
      const tv = t + k++ * STAGGER;
      const len = playPart(v, i, tv, ch);
      v.entered = false;
      if (len) onNote(id, tv, len);
    }
  }
  // Notes are handed to the audio clock a little ahead of time. If the page was busy and a
  // step's moment has gone by, the step is dropped: played late, the missed steps would all
  // land at once, as a pop. Figures then join whatever long note they should be holding.
  let lastTick = 0, worstGap = 0, dropped = 0;
  function tick() {
    if (!running) return;
    const now = ctx.currentTime;
    if (lastTick) worstGap = Math.max(worstGap, now - lastTick);
    lastTick = now;
    let missed = 0;
    while (stepTime(stepIdx) < now + SAFE) { stepIdx++; missed++; }
    if (missed) {
      dropped += missed;
      for (const id of IDS) voices[id].entered = true;
    }
    let tt;
    while ((tt = stepTime(stepIdx)) < now + LOOK) {
      doStep(stepIdx, tt);
      stepIdx++;
    }
  }
  function start() {
    songIdx = (songIdx + 1) % songs.length;
    cur = songs[songIdx];
    delay.delayTime.setValueAtTime(cur.SD * (cur.song.echoSteps || 3), ctx.currentTime);
    running = true;
    lastTick = 0;
    t0 = ctx.currentTime + 0.06;
    stepIdx = 0;
    curStep = 0;
    clearInterval(timer);
    timer = setInterval(tick, 25);
    tick();
  }
  function stop() {
    running = false;
    clearInterval(timer);
  }

  // Each stay on a mat gets its own little bus, so leaving the mat can cut that stay's
  // ringing notes without touching anything else.
  function setVoice(id, zone, pan) {
    const v = voices[id];
    setPan(id, pan);
    if (zone === v.zone) return;
    const now = ctx.currentTime;
    if (v.seg) {
      const old = v.seg;
      old.gain.setTargetAtTime(0, now, 0.03);
      setTimeout(() => old.disconnect(), 600);
      v.seg = null;
    }
    v.zone = zone;
    if (zone >= 0) {
      v.seg = gainNode(1);
      v.seg.connect(v.strip.input);
      // In a render a part is cut into pieces that overlap; a note held over from the piece
      // before is already in that piece's tail, so it must not be struck again here.
      v.entered = !opts.render;
      const mat = theme.mats[zone];
      v.strip.echoSend.gain.setTargetAtTime(mat.echo || 0, now, 0.03);
      v.strip.revSend.gain.setTargetAtTime(mat.rev ?? cur.parts[id].rev ?? 0.15, now, 0.03);
    }
    crowd();
  }
  function setPan(id, pan) {
    const p = voices[id].strip.pan;
    if (p) p.pan.setTargetAtTime(Math.max(-0.7, Math.min(0.7, pan)) * WIDTH, ctx.currentTime, 0.05);
  }

  // The figure's own sound, once, when it is touched.
  // chord, at: which chord of the song to play it in and when (renders); otherwise the chord
  // sounding now, at once.
  function hello(id, chord, at) {
    const part = cur.parts[id];
    const h = part.hello;
    if (!h) return;
    const d = voices[id].strip.input;
    const t = at ?? ctx.currentTime + 0.01;
    if (part.hits) {
      for (const [c, at] of h) {
        const x = part.hits[c];
        V[x[0]](d, t + at, 0.9 * (x[2] ?? 1), x[1]);
      }
      return;
    }
    const ch = chord != null ? cur.PROG[chord] : running ? chordAt(curStep) : cur.PROG[0];
    for (const [deg, at, dur] of h.notes) playTuned(d, t + at, h, part.root, ch, deg, dur, h.vel ?? 0.9);
  }

  // A touch on the bare table: one quiet note, higher towards the right.
  function tok(x01) {
    const k = cur.def.tok || theme.tok;
    const i = Math.max(0, Math.min(k.notes.length - 1, Math.floor(x01 * k.notes.length)));
    if (free.pan) free.pan.pan.setTargetAtTime((x01 * 1.2 - 0.6) * WIDTH, ctx.currentTime, 0.01);
    tokAt(i, ctx.currentTime + 0.01);
  }
  function tokAt(i, t) {
    const k = cur.def.tok || theme.tok;
    V[k.voice](free.input, t, k.notes[i], 0.3, k.vel ?? 0.55);
  }
  function chime() {
    chimeAt(ctx.currentTime + 0.03);
  }
  function chimeAt(t) {
    const k = cur.def.chime || theme.chime;
    k.notes.forEach((m, i) => V[k.voice](free.input, t + i * k.gap, m, 0.3, k.vel ?? 0.8));
  }
  // The closing chord. Returns when the clapping should start.
  function tada(at) {
    if (free.pan) free.pan.pan.setTargetAtTime(0, ctx.currentTime, 0.01);
    return (cur.def.ending || theme.ending).play(V, endBus, at || ctx.currentTime + 0.03);
  }
  // The closing chord and the clapping have a level of their own: they are many sounds at once
  // with nothing else playing, and would otherwise be the loudest moment of the game.
  const endBus = gainNode(END);
  const endRoom = gainNode(0.2);
  endBus.connect(master); endBus.connect(endRoom); endRoom.connect(revIn);

  // ---- applause ----
  // A crowd of people, each clapping at their own speed and with their own hand sound,
  // over a bed of hiss for the rest of the room. Built once into a buffer.
  const clapCfg = { people: 48, dur: 4.8, gain: 0.9, lowpass: 0, ...(theme.ending.applause || {}) };
  let clapBuf = null, clapNow = null;
  function makeApplause() {
    const dur = clapCfg.dur;
    const n = Math.floor(sr * dur);
    const buf = ctx.createBuffer(2, n, sr);
    const L = buf.getChannelData(0), R = buf.getChannelData(1);
    const env = (t) => Math.min(1, t / 0.22) * Math.pow(Math.min(1, Math.max(0, (dur - t) / 1.7)), 1.6);
    const clapLen = Math.floor(sr * 0.03);
    for (let p = 0; p < clapCfg.people; p++) {
      const rate = 3.3 + rnd() * 2.3;
      const f = 850 + rnd() * 1700;
      const r = 0.9 + rnd() * 0.05;
      const a1 = 2 * r * Math.cos((2 * Math.PI * f) / sr), a2 = -r * r;
      const decay = sr * (0.0028 + rnd() * 0.002);
      const pan = 0.15 + rnd() * 0.7;
      const level = (0.5 + rnd() * 0.5) * (1 - r) * 6;
      const endAt = dur - 0.25 - rnd() * 1.5;
      let t = rnd() * (rnd() < 0.3 ? 0.7 : 0.3);
      while (t < endAt) {
        const amp = level * env(t) * (0.8 + rnd() * 0.4);
        const base = Math.floor(t * sr);
        let y1 = 0, y2 = 0;
        for (let i = 0; i < clapLen && base + i < n; i++) {
          const y = (rnd() * 2 - 1) * Math.exp(-i / decay) + a1 * y1 + a2 * y2;
          y2 = y1; y1 = y;
          L[base + i] += y * amp * (1 - pan);
          R[base + i] += y * amp * pan;
        }
        t += (1 / rate) * (0.85 + rnd() * 0.3);
      }
    }
    let peak = 0;
    for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
    const k = 0.8 / (peak || 1);
    let l1 = 0, l2 = 0, r1 = 0, r2 = 0;
    for (let i = 0; i < n; i++) {
      const e = env(i / sr) * 0.1;
      const wl = rnd() * 2 - 1, wr = rnd() * 2 - 1;
      l1 += (wl - l1) * 0.4; l2 += (wl - l2) * 0.07;
      r1 += (wr - r1) * 0.4; r2 += (wr - r2) * 0.07;
      L[i] = L[i] * k + (l1 - l2) * e;
      R[i] = R[i] * k + (r1 - r2) * e;
    }
    return buf;
  }
  function prepare() {
    if (!clapBuf) clapBuf = makeApplause();
  }
  function applause(at) {
    prepare();
    hush();
    const s = ctx.createBufferSource();
    s.buffer = clapBuf;
    const g = gainNode(clapCfg.gain);
    const send = gainNode(0.12);
    if (clapCfg.lowpass) { const lp = filter('lowpass', clapCfg.lowpass, 0.5); s.connect(lp); lp.connect(g); }
    else s.connect(g);
    g.connect(endBus); g.connect(send); send.connect(revIn);
    s.start(at || ctx.currentTime + 0.05);
    clapNow = { s, g };
  }
  function hush() {
    if (!clapNow) return;
    const { s, g } = clapNow;
    clapNow = null;
    g.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
    try { s.stop(ctx.currentTime + 0.7); } catch { /* already ended */ }
  }

  return {
    ctx, start, stop, setVoice, setPan, hello, tok, chime, tada, applause, hush, prepare, doStep,
    tokAt, chimeAt,
    isRunning: () => running,
    levels,
    // for the ?debug readout: figures playing, and dB the output stage is taking off
    // gap: the longest the clock went unserved since last asked (ms); dropped: steps skipped
    // because the page was too busy to schedule them in time.
    stats: () => {
      const s = { on: crowdSize, gap: Math.round(worstGap * 1000), dropped, ...output.meters() };
      worstGap = 0;
      return s;
    },
    bpm: () => cur.song.bpm,
    songCount: songs.length,
    // The next start() plays song i (for testing; normally the songs just take turns).
    cue: (i) => {
      songIdx = i - 1; cur = songs[i];
      delay.delayTime.value = cur.SD * (cur.song.echoSteps || 3);
    },
    // The current song as the engine sees it: step length, steps per bar, chords, parts.
    song: () => cur,
    now: () => ctx.currentTime - (ctx.outputLatency || ctx.baseLatency || 0),
    resume: () => { if (ctx.state !== 'running' && ctx.resume) ctx.resume().catch(() => {}); },
    suspend: () => { if (ctx.state === 'running' && ctx.suspend) ctx.suspend().catch(() => {}); },
  };
}
