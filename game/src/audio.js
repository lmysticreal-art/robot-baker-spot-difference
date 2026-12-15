// audio.js — little WebAudio blips, no audio files, no network.
// The context is created lazily on the first user gesture so the
// browser never blocks it; screenshot and self-test modes stay silent.

let ctx = null;
let muted = false;

function ensure() {
  if (muted) return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A found difference: a bright two-note chime that climbs with the streak.
export function chime(streak = 1) {
  const base = 660 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.1);
}

// A miss: one low, soft thud. Friendly, not punishing.
export function thud() {
  tone(160, 0, 0.2, 'triangle', 0.14);
  tone(110, 0.02, 0.26, 'sine', 0.12);
}

// A hint: a gentle sparkle arpeggio.
export function sparkle() {
  tone(1046, 0, 0.18, 'sine', 0.1);
  tone(1318, 0.08, 0.18, 'sine', 0.1);
  tone(1568, 0.16, 0.26, 'sine', 0.1);
}

// Scene complete / grand total: a short warm fanfare.
export function fanfare() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.16));
  tone(1318, 0.55, 0.7, 'sine', 0.14);
}

export function setMuted(value) {
  muted = value;
  return muted;
}
export function isMuted() {
  return muted;
}
