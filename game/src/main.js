// main.js — game state and flow for The Robot Baker.
// Two near-identical SVG pictures per scene; click either side to mark
// a difference. Gold rings land on both panels, hints pulse, misses
// shake and cost time, and clearing a scene unlocks the next one.

import { SCENES, TOTAL, W, H } from './scenes.js';
import { paintBakery } from './paint-bakery.js';
import { paintMarket } from './paint-market.js';
import { paintGarden } from './paint-garden.js';
import { chime, thud, sparkle, fanfare, setMuted, isMuted } from './audio.js';
import { counterHTML, chip, clockChip, tabsHTML, messageHTML, PRAISE, MISS_NOTES, fmtTime } from './hud.js';

const PAINTERS = [paintBakery, paintMarket, paintGarden];
const HINTS_PER_SCENE = 3;
const MISS_PENALTY = 5;      // seconds added per miss
const HINT_COST = 50;        // points per hint
const $ = (id) => document.getElementById(id);

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const selftest = params.has('selftest');
const frozen = Boolean(shot) || selftest;   // screenshot states hold still

const state = {
  scene: 0,
  unlocked: 0,
  found: SCENES.map(() => new Set()),
  hintsLeft: SCENES.map(() => HINTS_PER_SCENE),
  hintIndex: -1,
  score: 0,
  streak: 0,
  bestStreak: 0,
  misses: 0,
  elapsed: 0,          // seconds in the current scene, penalties included
  totalElapsed: 0,
  playing: true,
  message: 'Find the eight differences — click either picture.',
  messageKind: '',
};

const scene = () => SCENES[state.scene];
const foundHere = () => state.found[state.scene];
const totalFound = () => state.found.reduce((n, s) => n + s.size, 0);

// ---------- rendering ----------

function panelHTML(variant) {
  const paint = PAINTERS[state.scene];
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${scene().name}, picture ${variant ? 'B' : 'A'}">` +
    paint(variant) + '</svg>';
  for (const i of foundHere()) {
    const d = scene().diffs[i];
    const size = (d.r * 1.55 / W) * 100;
    s += `<div class="marker" style="left:${d.x / W * 100}%;top:${d.y / H * 100}%;` +
      `width:${size}%;aspect-ratio:1"></div>`;
  }
  if (state.hintIndex >= 0 && !foundHere().has(state.hintIndex)) {
    const d = scene().diffs[state.hintIndex];
    const size = (d.r * 1.9 / W) * 100;
    s += `<div class="hint-ring" style="left:${d.x / W * 100}%;top:${d.y / H * 100}%;` +
      `width:${size}%;aspect-ratio:1"></div>`;
  }
  return s;
}

function render() {
  $('panel-a').innerHTML = panelHTML(0);
  $('panel-b').innerHTML = panelHTML(1);
  $('label-a').textContent = scene().name;
  $('label-b').textContent = scene().name;
  $('scene-tag').textContent =
    `${scene().tag} — ${scene().name}: two pictures, eight sneaky changes · ` +
    `${totalFound()} of ${TOTAL} across all scenes`;
  $('counter').innerHTML = counterHTML(foundHere().size, scene().diffs.length);
  $('chips').innerHTML =
    clockChip(state.elapsed, scene().par) +
    chip('Score', state.score) +
    chip('Streak', state.streak > 1 ? `×${state.streak}` : '—', 'streak') +
    chip('Misses', state.misses);
  $('tabs').innerHTML = tabsHTML(
    SCENES, state.scene, state.found.map((s) => s.size), state.unlocked);
  const hints = state.hintsLeft[state.scene];
  const hintBtn = $('hint-btn');
  hintBtn.textContent = hints > 0 ? `Hint (${hints} left · −${HINT_COST})` : 'No hints left';
  hintBtn.disabled = hints <= 0 || !state.playing;
  $('message').innerHTML = messageHTML(state.message, state.messageKind);
}

function say(text, kind = '') {
  state.message = text;
  state.messageKind = kind;
}

// ---------- play ----------

function guess(x, y, panelEl) {
  if (!state.playing) return false;
  const diffs = scene().diffs;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });

  if (best >= 0 && !foundHere().has(best)) {
    foundHere().add(best);
    if (state.hintIndex === best) state.hintIndex = -1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    chime(state.streak);
    const left = diffs.length - foundHere().size;
    say(left > 0
      ? `${PRAISE[(foundHere().size - 1) % PRAISE.length]} It was ${diffs[best].label}. +${gained} · ${left} to go.`
      : `Last one — ${diffs[best].label}! +${gained}`);
    render();
    if (left === 0) sceneComplete();
    return true;
  }

  if (best >= 0) {           // already ringed: gentle nudge, no penalty
    say(`Already found: ${diffs[best].label}. Keep hunting.`);
    render();
    return false;
  }

  state.misses += 1;
  state.streak = 0;
  state.elapsed += MISS_PENALTY;
  state.score = Math.max(0, state.score - 10);
  thud();
  say(MISS_NOTES[state.misses % MISS_NOTES.length], 'bad');
  render();
  if (panelEl) {
    panelEl.classList.remove('shake');
    void panelEl.offsetWidth;              // restart the animation
    panelEl.classList.add('shake');
    const xMark = document.createElement('div');
    xMark.className = 'miss-x';
    xMark.textContent = '✕';
    xMark.style.left = `${x / W * 100}%`;
    xMark.style.top = `${y / H * 100}%`;
    panelEl.appendChild(xMark);
    setTimeout(() => xMark.remove(), 850);
  }
  return false;
}

function useHint() {
  if (!state.playing || state.hintsLeft[state.scene] <= 0) return;
  const unfound = scene().diffs.map((_, i) => i).filter((i) => !foundHere().has(i));
  if (!unfound.length) return;
  state.hintIndex = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft[state.scene] -= 1;
  state.score = Math.max(0, state.score - HINT_COST);
  state.streak = 0;
  sparkle();
  say('The dashed ring is circling one difference…');
  render();
}

function goScene(i) {
  if (i < 0 || i >= SCENES.length || i > state.unlocked) return;
  state.scene = i;
  state.hintIndex = -1;
  state.elapsed = 0;
  state.playing = foundHere().size < scene().diffs.length;
  hideOverlay();
  say(state.playing
    ? `${scene().name}: eight differences hiding in plain sight.`
    : `${scene().name} already cleared — admire your gold rings, or restart it.`);
  render();
}

function restartScene() {
  state.found[state.scene] = new Set();
  state.hintsLeft[state.scene] = HINTS_PER_SCENE;
  state.hintIndex = -1;
  state.elapsed = 0;
  state.streak = 0;
  state.playing = true;
  hideOverlay();
  say(`${scene().name} reshuffled in your mind — eight to find again.`);
  render();
}

function sceneComplete() {
  state.playing = false;
  const underPar = state.elapsed <= scene().par;
  if (underPar) state.score += 150;
  fanfare();
  if (totalFound() === TOTAL) return grandWin(underPar);
  state.unlocked = Math.max(state.unlocked, Math.min(state.scene + 1, SCENES.length - 1));
  const next = SCENES[state.scene + 1];
  showOverlay(`
    <div class="stars">★ ★ ★</div>
    <h2>${scene().name} cleared!</h2>
    <p>8 of 8 in <b>${fmtTime(state.elapsed)}</b> (par ${fmtTime(scene().par)}${underPar ? ' — under par, +150 bonus!' : ''}).<br>
    Score so far: <b>${state.score}</b> · best streak ×${state.bestStreak} · ${state.misses} misses.<br>
    Next: <b>${next.name}</b> — ${totalFound()} of ${TOTAL} found in all.</p>
    <div class="row">
      <button type="button" class="action" id="ov-next">Play ${next.name} →</button>
      <button type="button" class="action ghost" id="ov-stay">Admire the rings</button>
    </div>`);
  $('ov-next').addEventListener('click', () => goScene(state.scene + 1));
  $('ov-stay').addEventListener('click', hideOverlay);
  render();
}

function grandWin(underPar) {
  showOverlay(`
    <div class="stars">★ ★ ★ ★ ★</div>
    <h2>Grand Baker of Sharp Eyes!</h2>
    <div class="big-total">24 / 24</div>
    <p>Every difference in the bakery, the market and the lantern garden — found.<br>
    Final score <b>${state.score}</b> · best streak ×${state.bestStreak} · ${state.misses} misses${underPar ? ' · finished under par!' : ''}.<br>
    The little robot is baking you a trophy loaf.</p>
    <div class="row">
      <button type="button" class="action" id="ov-again">Play again from Scene 1</button>
      <button type="button" class="action ghost" id="ov-stay">Admire the rings</button>
    </div>`);
  $('ov-again').addEventListener('click', () => {
    state.found = SCENES.map(() => new Set());
    state.hintsLeft = SCENES.map(() => HINTS_PER_SCENE);
    state.score = 0; state.misses = 0; state.streak = 0; state.bestStreak = 0;
    goScene(0);
  });
  $('ov-stay').addEventListener('click', hideOverlay);
  render();
}

function showOverlay(html) {
  $('overlay-card').innerHTML = html;
  $('overlay').classList.add('show');
  const first = $('overlay-card').querySelector('button');
  if (first) first.focus();
}
function hideOverlay() {
  $('overlay').classList.remove('show');
}

// ---------- input ----------

for (const id of ['panel-a', 'panel-b']) {
  $(id).addEventListener('click', (ev) => {
    const rect = ev.currentTarget.getBoundingClientRect();
    const x = (ev.clientX - rect.left) / rect.width * W;
    const y = (ev.clientY - rect.top) / rect.height * H;
    guess(x, y, ev.currentTarget);
  });
}
$('hint-btn').addEventListener('click', useHint);
$('restart-btn').addEventListener('click', restartScene);
$('sound-btn').addEventListener('click', (ev) => {
  setMuted(!isMuted());
  ev.currentTarget.textContent = isMuted() ? 'Sound: off' : 'Sound: on';
});
$('tabs').addEventListener('click', (ev) => {
  const btn = ev.target.closest('[data-scene]');
  if (btn) goScene(Number(btn.dataset.scene));
});
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'h' || ev.key === 'H') useHint();
  else if (ev.key === 'r' || ev.key === 'R') restartScene();
  else if (['1', '2', '3'].includes(ev.key)) goScene(Number(ev.key) - 1);
  else if (ev.key === 'Escape') hideOverlay();
});

// The clock: counts up against par, so time pressure is always visible.
if (!frozen) {
  setInterval(() => {
    if (!state.playing) return;
    state.elapsed += 1;
    state.totalElapsed += 1;
    $('chips').innerHTML =
      clockChip(state.elapsed, scene().par) +
      chip('Score', state.score) +
      chip('Streak', state.streak > 1 ? `×${state.streak}` : '—', 'streak') +
      chip('Misses', state.misses);
  }, 1000);
}

// ---------- screenshot states & self-test ----------
// ?shot=cover|market|garden|win renders a real mid-game state (found
// sets, score, clock) so screenshots show the actual game, and
// ?selftest=1 clicks every difference and reports into the DOM.

function preset(sceneIdx, foundIdx, opts = {}) {
  state.scene = sceneIdx;
  state.unlocked = SCENES.length - 1;
  state.found = SCENES.map(() => new Set());
  (opts.before || []).forEach((list, i) => list.forEach((d) => state.found[i].add(d)));
  foundIdx.forEach((d) => state.found[sceneIdx].add(d));
  state.score = opts.score ?? 0;
  state.streak = opts.streak ?? 0;
  state.bestStreak = state.streak;
  state.misses = opts.misses ?? 0;
  state.elapsed = opts.elapsed ?? 0;
  state.hintsLeft[sceneIdx] = opts.hints ?? HINTS_PER_SCENE;
  state.hintIndex = opts.hint ?? -1;
  state.playing = foundIdx.length < SCENES[sceneIdx].diffs.length;
  say(opts.message || state.message);
  render();
}

const all = SCENES.map((s) => s.diffs.map((_, i) => i));
if (shot === 'cover') {
  preset(0, [1, 2, 5], {
    score: 375, streak: 3, misses: 1, elapsed: 47, hints: 3,
    message: 'Sharp eyes! It was cookies on the tray. +150 · 5 to go.',
  });
} else if (shot === 'market') {
  preset(1, [0, 2, 4, 5], {
    before: [all[0]], score: 1240, streak: 4, misses: 2, elapsed: 68, hints: 2,
    message: 'Beautifully spotted! It was the balloon colour. +175 · 4 to go.',
  });
} else if (shot === 'garden') {
  preset(2, [0, 4], {
    before: [all[0], all[1]], score: 2215, streak: 2, misses: 3, elapsed: 96,
    hints: 2, hint: 1,
    message: 'The dashed ring is circling one difference…',
  });
} else if (shot === 'win') {
  preset(2, all[2], {
    before: [all[0], all[1]], score: 3480, streak: 8, misses: 4, elapsed: 131, hints: 1,
    message: 'Last one — a fence lantern gone dark! +275',
  });
  state.bestStreak = 8;
  grandWin(true);
} else if (selftest) {
  setMuted(true);
  const log = [];
  SCENES.forEach((s, i) => {
    state.unlocked = SCENES.length - 1;
    goScene(i);
    s.diffs.forEach((d) => guess(d.x, d.y, null));
    log.push(`${s.id}:${state.found[i].size}/${s.diffs.length}`);
    hideOverlay();
  });
  const ok = totalFound() === TOTAL;
  document.title = `SELFTEST ${totalFound()}/${TOTAL} ${ok ? 'PASS' : 'FAIL'}`;
  $('selftest').textContent =
    `SELFTEST ${log.join(' ')} total ${totalFound()}/${TOTAL} ${ok ? 'PASS' : 'FAIL'}`;
  render();
} else {
  render();
}
