// paint-bakery.js — Scene 1, "Midnight Bakery".
// paintBakery(0) and paintBakery(1) draw the same cosy bakery; the variant
// flag flips exactly the eight difference spots listed in scenes.js.

import { R, C, E, L, P, PG, T, INK, GOLD, jar, loaf, flower, robot, cat } from './draw.js';

function clock(v) {
  // Difference: the hands. Left picture nearly midnight, right picture 12:20.
  const hour = v === 0 ? [92, 86, 76, 68] : [92, 86, 92, 64];
  const minute = v === 0 ? [92, 86, 74, 78] : [92, 86, 108, 96];
  let s = C(92, 86, 38, '#f6ead2') + C(92, 86, 31, '#fffaf0', 2);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    s += C(92 + Math.sin(a) * 25, 86 - Math.cos(a) * 25, i % 3 === 0 ? 3 : 1.8, INK, 0);
  }
  s += L(hour[0], hour[1], hour[2], hour[3], INK, 5);
  s += L(minute[0], minute[1], minute[2], minute[3], '#d64541', 4);
  return s + C(92, 86, 4, GOLD, 2);
}

function window_(v) {
  // Difference: crescent moon on the left, full moon on the right.
  let s = P('M424 150 L424 78 Q468 30 512 78 L512 150 Z', '#173a4d');
  s += L(468, 44, 468, 150, '#8a5a33', 5) + L(424, 104, 512, 104, '#8a5a33', 5);
  s += P('M424 150 L424 78 Q468 30 512 78 L512 150 Z', 'none', 5);
  const stars = [[440, 66], [496, 60], [446, 126], [500, 128], [486, 88]];
  for (const [x, y] of stars) s += PG(`${x},${y - 6} ${x + 2},${y - 2} ${x + 6},${y} ${x + 2},${y + 2} ${x},${y + 6} ${x - 2},${y + 2} ${x - 6},${y} ${x - 2},${y - 2}`, '#ffe9b0', 1);
  if (v === 0) {
    s += P('M482 58 Q458 76 482 98 Q462 96 456 78 Q462 60 482 58 Z', '#f6d67c', 2);
  } else {
    s += C(468, 78, 17, '#f6d67c', 2) + C(462, 72, 4, '#e3b959', 0) + C(474, 84, 3, '#e3b959', 0);
  }
  // curtains and a plant on the sill
  s += P('M424 62 Q440 104 430 150 L424 150 Z', '#b84a39');
  s += P('M512 62 Q496 104 506 150 L512 150 Z', '#b84a39');
  s += R(452, 140, 32, 14, '#c96f3b', 3);
  s += E(458, 132, 10, 6, '#57a05e', 2) + E(478, 132, 10, 6, '#3f7d4e', 2) + E(468, 124, 9, 7, '#6db56f', 2);
  return s;
}

function stringLights(v) {
  // Difference: the fourth bulb is lit on the left, dark on the right.
  let s = P('M8 26 Q280 78 552 26', 'none', 2);
  const colours = ['#e4572e', '#f2b63c', '#57a05e', '#f6d67c', '#d64541', '#4db6c9', '#f2b63c', '#e4572e', '#57a05e'];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = (1 - t) * (1 - t) * 8 + 2 * (1 - t) * t * 280 + t * t * 552;
    const y = (1 - t) * (1 - t) * 26 + 2 * (1 - t) * t * 78 + t * t * 26;
    const off = v === 1 && i === 3;
    if (!off) s += `<circle cx="${x}" cy="${y + 12}" r="15" fill="#ffd98a" opacity="0.4"/>`;
    s += L(x, y, x, y + 6, INK, 2) + C(x, y + 13, 8, off ? '#6e6259' : colours[i], 2);
  }
  return s;
}

function shelves() {
  let s = '';
  // left shelf: jars and tins
  s += R(28, 196, 168, 10, '#8a5a33', 3);
  s += jar(38, 162, 26, 34, '#e8a13c') + jar(72, 156, 30, 40, '#d64541') + jar(110, 164, 24, 32, '#57a05e') + jar(142, 158, 28, 38, '#f6d67c');
  s += R(28, 262, 140, 10, '#8a5a33', 3);
  s += loaf(36, 262, 52, 2) + loaf(96, 262, 46, 3, '#c97e35');
  // right shelf: mugs, teapot, jam
  s += R(372, 238, 160, 10, '#8a5a33', 3);
  s += jar(382, 204, 24, 34, '#b84a39') + jar(414, 208, 22, 30, '#e4572e');
  s += E(472, 224, 24, 16, '#4db6c9') + P('M494 218 Q510 212 508 226 Q500 230 494 228 Z', '#4db6c9') + L(458, 210, 446, 200, INK, 4);
  s += R(504, 214, 22, 24, '#f6ead2', 3) + P('M526 220 Q536 226 526 232', 'none', 3);
  // menu board
  s += R(196, 96, 104, 76, '#3a2c22', 6) + R(204, 104, 88, 60, '#f6ead2', 4);
  s += T(248, 124, 'MENU', 15, '#b84a39');
  s += T(248, 142, 'sourdough 4', 11) + T(248, 156, 'moon bun 3', 11);
  // hanging pans
  s += L(330, 92, 330, 116) + C(330, 134, 19, '#9fb3ba') + C(330, 134, 12, '#c9d4d8', 2);
  s += L(366, 92, 366, 110) + C(366, 126, 15, '#c96f3b') + C(366, 126, 9, '#e09a5f', 2);
  return s;
}

function cookieTray(v) {
  // Difference: five cookies on the left tray, four on the right.
  let s = R(352, 196, 96, 8, '#8a5a33', 3) + E(400, 194, 52, 9, '#dfe9ec');
  const spots = [[362, 184], [382, 178], [402, 184], [422, 178], [440, 186]];
  const n = v === 0 ? 5 : 4;
  for (let i = 0; i < n; i++) {
    const [x, y] = spots[i];
    s += C(x, y, 11, '#d99a4e', 2);
    s += C(x - 4, y - 3, 2.2, '#5a3a22', 0) + C(x + 4, y + 2, 2.2, '#5a3a22', 0) + C(x + 1, y - 5, 2, '#5a3a22', 0);
  }
  return s;
}

export function paintBakery(v) {
  let s = '';
  s += R(-4, -4, 568, 348, '#274e4a', 0, 0);
  // wall tiles
  for (let x = 0; x < 560; x += 56) s += L(x, 300, x, 344, '#1f403c', 2);
  s += R(-4, 344, 568, 80, '#8a5a33', 0, 0);
  for (let x = 20; x < 560; x += 72) s += L(x, 344, x - 18, 420, '#754a29', 3);
  s += E(280, 402, 170, 17, '#b84a39') + E(280, 402, 128, 11, '#d97b4f', 2);
  s += stringLights(v);
  s += clock(v);
  s += window_(v);
  s += shelves();
  s += cookieTray(v);
  // oven with a glowing mouth, far right
  s += R(486, 272, 66, 96, '#5a4a42', 8) + P('M498 340 L498 306 Q519 288 540 306 L540 340 Z', '#2b1d16');
  s += P('M508 340 Q514 318 519 330 Q524 316 530 340 Z', '#e4572e', 2) + C(519, 336, 5, '#f6d67c', 0);
  s += L(498, 290, 540, 290, '#c9d4d8', 5);
  // flour sacks and a crate, far left
  s += P('M22 400 Q16 356 44 350 Q72 356 66 400 Z', '#e8d9b8') + T(44, 382, 'FLOUR', 11, '#8a5a33');
  s += P('M58 404 Q54 372 76 368 Q98 372 94 404 Z', '#dcc69c');
  s += R(104, 374, 62, 34, '#a9713f', 3) + L(104, 386, 166, 386, '#8a5a33', 3) + L(104, 398, 166, 398, '#8a5a33', 3);
  s += C(120, 372, 11, '#d99a4e', 2) + C(140, 368, 11, '#e0aa5e', 2) + C(156, 374, 10, '#d99a4e', 2);
  // left counter with the big loaf and the flower vase
  s += R(28, 330, 196, 14, '#6e4525', 4) + R(40, 344, 14, 58, '#5a3a22', 3) + R(196, 344, 14, 58, '#5a3a22', 3);
  s += E(152, 332, 58, 8, '#dfe9ec');
  // Difference: three slashes on the big loaf, two on the right.
  s += loaf(104, 332, 96, v === 0 ? 3 : 2);
  s += P('M52 330 L58 296 L78 296 L84 330 Z', '#4db6c9');
  // Difference: pink flowers on the left, purple on the right.
  const petal = v === 0 ? '#ef7fa8' : '#9b6dd6';
  s += flower(52, 300, petal, 40) + flower(70, 302, petal, 48) + flower(86, 300, petal, 38);
  // right counter with cake stand
  s += R(352, 330, 128, 14, '#6e4525', 4) + R(362, 344, 14, 58, '#5a3a22', 3) + R(452, 344, 14, 58, '#5a3a22', 3);
  s += L(416, 330, 416, 312, INK, 5) + E(416, 310, 46, 8, '#dfe9ec');
  s += R(384, 282, 64, 28, '#f2a49a', 6) + R(392, 260, 48, 24, '#f6ead2', 6);
  s += C(404, 254, 7, '#d64541', 2) + C(420, 250, 7, '#d64541', 2) + C(434, 256, 6, '#d64541', 2);
  s += L(416, 250, 416, 238, INK, 2) + E(416, 234, 5, 8, '#f6d67c', 2);
  // the robot baker, centre stage; his bowtie is a difference
  s += robot(280, 404, 0.92, v === 0 ? '#d64541' : '#1f9aaa', 'chef');
  // the cat by the oven; her eyes are a difference
  s += cat(468, 404, '#e08a3c', v === 0 ? 'open' : 'shut');
  return s;
}
