/**
 * Tiny UI sound engine built on the Web Audio API.
 * Every sound is synthesised in code, so there are no audio files to load.
 *
 * Browsers block audio until the visitor interacts with the page, so the
 * opening sound is attempted on load and, if blocked, plays on the first
 * click, tap or key press instead.
 */

const STORAGE_KEY = 'nf-sound-muted';
const MASTER_VOLUME = 0.35;

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = readMuted();
const listeners = new Set<(muted: boolean) => void>();

function readMuted(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function getCtx(): AudioContext | null {
  if (ctx) return ctx;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  // iPhone/iPad: without this, the ring/silent switch mutes all Web Audio.
  const nav = navigator as Navigator & { audioSession?: { type: string } };
  if (nav.audioSession) {
    try { nav.audioSession.type = 'playback'; } catch { /* unsupported */ }
  }
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : MASTER_VOLUME;
  master.connect(ctx.destination);
  return ctx;
}

function ready(): AudioContext | null {
  if (muted) return null;
  const c = getCtx();
  if (!c || c.state !== 'running') return null;
  return c;
}

/**
 * Run a sound now if audio is unlocked. Inside a click or key press the
 * browser allows unlocking, so resume first and play as soon as it's ready.
 */
function play(fn: (c: AudioContext) => void, unlock = false) {
  if (muted) return;
  const c = getCtx();
  if (!c) return;
  if (c.state === 'running') return fn(c);
  if (!unlock) return;
  c.resume().then(() => { if (c.state === 'running' && !muted) fn(c); }).catch(() => {});
}

/** One enveloped oscillator note. */
function tone(
  c: AudioContext,
  { freq, endFreq, type = 'sine', start = 0, dur = 0.08, gain = 0.3 }: {
    freq: number; endFreq?: number; type?: OscillatorType; start?: number; dur?: number; gain?: number;
  },
) {
  const t = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(master!);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

/** A short burst of filtered noise, like a mechanical key. */
function noise(c: AudioContext, { start = 0, dur = 0.03, gain = 0.2, freq = 3000 } = {}) {
  const t = c.currentTime + start;
  const len = Math.ceil(c.sampleRate * dur);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = c.createBufferSource();
  src.buffer = buf;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = freq;
  bp.Q.value = 1.2;
  const g = c.createGain();
  g.gain.value = gain;
  src.connect(bp).connect(g).connect(master!);
  src.start(t);
}

/** Subtle tick for hovering over a button or link. */
export function playHover() {
  const c = ready();
  if (!c) return;
  tone(c, { freq: 2200, type: 'sine', dur: 0.035, gain: 0.08 });
}

/** Crisp click for pressing a button or link. */
export function playClick() {
  play((c) => {
    noise(c, { dur: 0.025, gain: 0.25, freq: 2500 });
    tone(c, { freq: 1100, endFreq: 600, type: 'triangle', dur: 0.06, gain: 0.18 });
  }, true);
}

/** Terminal-style key ticks that match the intro wordmark typing, then a soft boot chime. */
export function playIntro(letters: number, firstDelay: number, step: number) {
  const c = ready();
  if (!c) return false;
  for (let i = 0; i < letters; i++) {
    noise(c, { start: firstDelay + i * step, dur: 0.02, gain: 0.14, freq: 2800 + Math.random() * 1200 });
  }
  playChime(firstDelay + letters * step + 0.15);
  return true;
}

/** Two-note rising chime used as the "site opened" sound. */
export function playChime(start = 0) {
  play((c) => {
    tone(c, { freq: 523.25, type: 'sine', start, dur: 0.5, gain: 0.16 });
    tone(c, { freq: 783.99, type: 'sine', start: start + 0.12, dur: 0.7, gain: 0.14 });
    tone(c, { freq: 1567.98, type: 'sine', start: start + 0.12, dur: 0.4, gain: 0.03 });
  }, true);
}

export function isMuted() {
  return muted;
}

export function setMuted(next: boolean) {
  muted = next;
  try {
    localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
  } catch {
    /* storage unavailable */
  }
  if (master && ctx) master.gain.setTargetAtTime(next ? 0 : MASTER_VOLUME, ctx.currentTime, 0.02);
  listeners.forEach((fn) => fn(next));
}

export function onMutedChange(fn: (muted: boolean) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Try to start audio right away. Resolves true if audio is running now,
 * false if the browser is waiting for a user gesture.
 */
export async function tryStart(): Promise<boolean> {
  const c = getCtx();
  if (!c) return false;
  if (c.state === 'running') return true;
  try {
    await Promise.race([c.resume(), new Promise((r) => setTimeout(r, 150))]);
  } catch {
    /* blocked */
  }
  return c.state === 'running';
}

/**
 * Resume audio on the first user gesture that the browser accepts, then run
 * the callback once. Safari and iPhone only unlock audio on some events
 * (click, touchend, keydown), so keep listening until audio is really running.
 */
export function onFirstGesture(cb: () => void) {
  const events = ['pointerdown', 'mousedown', 'keydown', 'touchend', 'click'] as const;
  let done = false;
  const stop = () => events.forEach((e) => window.removeEventListener(e, handler, true));
  const handler = () => {
    if (done) return;
    const c = getCtx();
    if (!c) return stop();
    const finish = () => {
      if (done || c.state !== 'running') return;
      done = true;
      stop();
      cb();
    };
    if (c.state === 'running') return finish();
    c.resume().then(finish).catch(() => {});
  };
  events.forEach((e) => window.addEventListener(e, handler, true));
  return stop;
}
