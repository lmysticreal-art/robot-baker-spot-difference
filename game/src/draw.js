// draw.js — tiny SVG string helpers shared by every scene painter.
// Flat colours, one dark outline, round joins: the ligne-claire look.
// Every painter builds a 560x420 picture out of these primitives.

export const INK = '#2b1d16';
export const GOLD = '#f2b63c';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export const R = (x, y, w, h, fill, rx = 4, sw = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
export const C = (cx, cy, r, fill, sw = 3) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
export const E = (cx, cy, rx, ry, fill, sw = 3) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
export const L = (x1, y1, x2, y2, stroke = INK, sw = 3) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`;
export const P = (d, fill, sw = 3) =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const PG = (pts, fill, sw = 3) =>
  `<polygon points="${pts}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
export const T = (x, y, s, size = 16, fill = INK, anchor = 'middle', weight = 'bold') =>
  `<text x="${x}" y="${y}" font-family="Georgia,serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;

// A jar with a lid and something colourful inside, for shelves and stalls.
export function jar(x, y, w, h, fill, lid = '#8a5a33') {
  return R(x, y, w, h, fill, 5) + R(x - 2, y - 8, w + 4, 10, lid, 3) +
    C(x + w / 2 - 4, y + h / 2, 4, '#ffffff', 0) + C(x + w / 2 + 5, y + h / 2 + 6, 3, '#ffffff', 0);
}

// A round loaf with slash marks on top.
export function loaf(x, y, w, slashes, crust = '#d99a4e') {
  let s = P(`M${x} ${y} Q${x + w / 2} ${y - w * 0.52} ${x + w} ${y} Z`, crust);
  for (let i = 0; i < slashes; i++) {
    const sx = x + w * (0.28 + i * 0.22);
    s += L(sx, y - w * 0.30, sx + 9, y - w * 0.16, '#8a5a33', 3);
  }
  return s;
}

// A little flower: stem, leaves, five petals, gold centre.
export function flower(x, y, petal, h = 34) {
  let s = L(x, y, x, y - h, '#3f7d4e', 3) + E(x - 8, y - h * 0.4, 8, 4, '#57a05e', 2);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    s += C(x + Math.cos(a) * 8, y - h + Math.sin(a) * 8, 7, petal, 2);
  }
  return s + C(x, y - h, 5, GOLD, 2);
}

// A hanging lantern with a warm glow.
export function lantern(x, y, lit = true, body = '#e4572e') {
  const glow = lit ? `<circle cx="${x}" cy="${y}" r="26" fill="#ffd98a" opacity="0.45"/>` : '';
  return glow + L(x, y - 34, x, y - 16) + R(x - 11, y - 16, 22, 30, lit ? body : '#7a6a5e', 8) +
    L(x - 11, y - 6, x + 11, y - 6, INK, 2) + L(x - 11, y + 4, x + 11, y + 4, INK, 2) +
    C(x, y - 1, 5, lit ? '#ffe9b0' : '#a08b78', 2);
}

// Bunting: a sagging string with triangle flags.
export function bunting(x1, y1, x2, y2, sag, colours) {
  let s = P(`M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.max(y1, y2) + sag} ${x2} ${y2}`, 'none', 2);
  const n = colours.length;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    s += PG(`${bx - 11},${by} ${bx + 11},${by} ${bx},${by + 24}`, colours[i], 2);
  }
  return s;
}

// The hero: a square-headed robot baker. (cx, baseY) is the centre of his feet;
// `scale` sizes him, `bow` is his bowtie colour, `hat` picks his headwear.
export function robot(cx, baseY, scale = 1, bow = '#d64541', hat = 'chef', apron = '#f6ead2') {
  const u = (v) => v * scale;
  let s = '';
  // legs and shoes
  s += R(cx - u(26), baseY - u(34), u(18), u(30), '#4a6b8a', 4);
  s += R(cx + u(8), baseY - u(34), u(18), u(30), '#4a6b8a', 4);
  s += E(cx - u(18), baseY - u(2), u(16), u(7), '#33302e');
  s += E(cx + u(18), baseY - u(2), u(16), u(7), '#33302e');
  // arms: one waving, one holding a tray
  s += L(cx - u(38), baseY - u(96), cx - u(66), baseY - u(128), INK, u(11));
  s += C(cx - u(68), baseY - u(132), u(10), '#c9d4d8');
  s += L(cx + u(38), baseY - u(96), cx + u(64), baseY - u(84), INK, u(11));
  s += C(cx + u(66), baseY - u(83), u(10), '#c9d4d8');
  s += E(cx + u(70), baseY - u(96), u(30), u(7), '#9fb3ba');
  s += loaf(cx + u(52), baseY - u(100), u(36), 2);
  // body with apron
  s += R(cx - u(40), baseY - u(118), u(80), u(88), '#5b84a8', 10);
  s += P(`M${cx - u(30)} ${baseY - u(112)} L${cx + u(30)} ${baseY - u(112)} L${cx + u(34)} ${baseY - u(34)} L${cx - u(34)} ${baseY - u(34)} Z`, apron);
  s += R(cx - u(16), baseY - u(66), u(32), u(24), '#e8d9b8', 4);
  s += C(cx, baseY - u(100), u(5), GOLD, 2);
  // bowtie (a difference in the bakery scene)
  s += PG(`${cx},${baseY - u(120)} ${cx - u(20)},${baseY - u(130)} ${cx - u(20)},${baseY - u(110)}`, bow, 2);
  s += PG(`${cx},${baseY - u(120)} ${cx + u(20)},${baseY - u(130)} ${cx + u(20)},${baseY - u(110)}`, bow, 2);
  s += C(cx, baseY - u(120), u(6), bow, 2);
  // square head with antenna, ears, eyes, cheeks, smile
  s += L(cx, baseY - u(196), cx, baseY - u(214), INK, u(4));
  s += C(cx, baseY - u(220), u(8), GOLD);
  s += R(cx - u(52), baseY - u(168), u(12), u(26), '#9fb3ba', 4);
  s += R(cx + u(40), baseY - u(168), u(12), u(26), '#9fb3ba', 4);
  s += R(cx - u(42), baseY - u(196), u(84), u(72), '#dfe9ec', 12);
  s += C(cx - u(18), baseY - u(162), u(9), '#ffffff');
  s += C(cx + u(18), baseY - u(162), u(9), '#ffffff');
  s += C(cx - u(18), baseY - u(161), u(4.5), INK, 0);
  s += C(cx + u(18), baseY - u(161), u(4.5), INK, 0);
  s += E(cx - u(30), baseY - u(146), u(8), u(5), '#f2a49a', 0);
  s += E(cx + u(30), baseY - u(146), u(8), u(5), '#f2a49a', 0);
  s += P(`M${cx - u(13)} ${baseY - u(144)} Q${cx} ${baseY - u(132)} ${cx + u(13)} ${baseY - u(144)}`, 'none', u(4));
  // headwear
  if (hat === 'chef') {
    s += R(cx - u(34), baseY - u(214), u(68), u(20), '#ffffff', 6);
    s += C(cx - u(24), baseY - u(218), u(17), '#ffffff');
    s += C(cx, baseY - u(228), u(20), '#ffffff');
    s += C(cx + u(24), baseY - u(218), u(17), '#ffffff');
  } else if (hat === 'straw') {
    s += E(cx, baseY - u(198), u(58), u(11), '#e8c46a');
    s += P(`M${cx - u(32)} ${baseY - u(198)} Q${cx} ${baseY - u(240)} ${cx + u(32)} ${baseY - u(198)} Z`, '#e8c46a');
    s += R(cx - u(32), baseY - u(208), u(64), u(9), '#d64541', 3);
  } else if (hat === 'cap') {
    s += P(`M${cx - u(42)} ${baseY - u(196)} Q${cx} ${baseY - u(238)} ${cx + u(42)} ${baseY - u(196)} Z`, '#2e6f8e');
    s += E(cx + u(48), baseY - u(194), u(22), u(7), '#2e6f8e');
    s += C(cx, baseY - u(222), u(6), GOLD, 2);
  } else if (hat === 'party') {
    s += PG(`${cx - u(20)},${baseY - u(198)} ${cx + u(20)},${baseY - u(198)} ${cx + u(4)},${baseY - u(252)}`, '#7c4dbd');
    s += C(cx + u(4), baseY - u(254), u(8), GOLD);
  }
  return s;
}

// A cat sitting upright; `eyes` is 'open' or 'shut'.
export function cat(cx, baseY, fur = '#e08a3c', eyes = 'open') {
  let s = P(`M${cx + 26} ${baseY - 6} Q${cx + 58} ${baseY - 22} ${cx + 44} ${baseY - 52}`, 'none', 9);
  s += E(cx, baseY - 26, 30, 30, fur);
  s += E(cx, baseY - 16, 17, 18, '#f6ead2', 2);
  s += C(cx, baseY - 68, 24, fur);
  s += PG(`${cx - 22},${baseY - 82} ${cx - 14},${baseY - 106} ${cx - 2},${baseY - 86}`, fur);
  s += PG(`${cx + 22},${baseY - 82} ${cx + 14},${baseY - 106} ${cx + 2},${baseY - 86}`, fur);
  s += PG(`${cx - 17},${baseY - 86} ${cx - 13},${baseY - 98} ${cx - 6},${baseY - 87}`, '#f2a49a', 1);
  s += PG(`${cx + 17},${baseY - 86} ${cx + 13},${baseY - 98} ${cx + 6},${baseY - 87}`, '#f2a49a', 1);
  if (eyes === 'open') {
    s += E(cx - 9, baseY - 70, 5, 7, '#3f7d4e', 2) + E(cx + 9, baseY - 70, 5, 7, '#3f7d4e', 2);
    s += C(cx - 9, baseY - 70, 2, INK, 0) + C(cx + 9, baseY - 70, 2, INK, 0);
  } else {
    s += P(`M${cx - 15} ${baseY - 70} Q${cx - 9} ${baseY - 64} ${cx - 3} ${baseY - 70}`, 'none', 3);
    s += P(`M${cx + 3} ${baseY - 70} Q${cx + 9} ${baseY - 64} ${cx + 15} ${baseY - 70}`, 'none', 3);
  }
  s += PG(`${cx - 4},${baseY - 60} ${cx + 4},${baseY - 60} ${cx},${baseY - 54}`, '#d64541', 1);
  s += L(cx - 26, baseY - 58, cx - 12, baseY - 56, INK, 2) + L(cx + 26, baseY - 58, cx + 12, baseY - 56, INK, 2);
  s += E(cx - 16, baseY - 3, 13, 6, fur) + E(cx + 16, baseY - 3, 13, 6, fur);
  return s;
}
