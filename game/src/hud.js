// hud.js — everything around the two pictures: the big counter, the
// clock with its par time, score, streak, misses and the scene tabs.
// It only renders state; main.js owns the state.

export const fmtTime = (sec) =>
  `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

// The headline counter, e.g. "3 of 8 found · 5 to go", with gold pips.
export function counterHTML(found, total) {
  const pips = Array.from({ length: total }, (_, i) =>
    `<span class="pip${i < found ? ' on' : ''}"></span>`).join('');
  return `<div class="counter-line">${found} of ${total} found <span class="dot">·</span> ` +
    `<span class="togo">${total - found} to go</span></div><div class="pips">${pips}</div>`;
}

// One stat chip: label over value.
export const chip = (label, value, cls = '') =>
  `<div class="chip ${cls}"><span class="chip-label">${label}</span>` +
  `<span class="chip-value">${value}</span></div>`;

// The clock chip turns amber, then red, as par time approaches and passes.
export function clockChip(elapsed, par) {
  const cls = elapsed > par ? 'over' : elapsed > par * 0.75 ? 'near' : '';
  return chip('Time · par ' + fmtTime(par), fmtTime(elapsed), 'clock ' + cls);
}

// Scene tabs: name, found count, lock for scenes not reached yet.
export function tabsHTML(scenes, current, foundCounts, unlocked) {
  return scenes.map((s, i) => {
    const locked = i > unlocked;
    const done = foundCounts[i] === s.diffs.length;
    const cls = ['tab', i === current ? 'active' : '', locked ? 'locked' : '', done ? 'done' : ''].join(' ');
    const badge = locked ? 'locked' : done ? '★' : `${foundCounts[i]}/${s.diffs.length}`;
    return `<button type="button" class="${cls}" data-scene="${i}" ${locked ? 'disabled' : ''}` +
      ` aria-label="${s.name}${locked ? ' (locked)' : ''}">` +
      `<span class="tab-name">${i + 1}. ${s.name}</span><span class="tab-badge">${badge}</span></button>`;
  }).join('');
}

// A one-line message under the panels: praise, a miss, a hint note.
export function messageHTML(text, kind = '') {
  return `<span class="msg ${kind}">${text}</span>`;
}

export const PRAISE = [
  'Got it!', 'Sharp eyes!', 'Yes — that one!', 'Beautifully spotted!',
  'The robot approves.', 'One more down!', 'Keen as a cat at midnight.',
  'That was hiding well!',
];

export const MISS_NOTES = [
  'Not there — the pictures match at that spot. +5s',
  'Nope, identical twins there. +5s',
  'Miss! Look for colour, count and shape changes. +5s',
];
