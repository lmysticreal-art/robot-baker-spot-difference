// paint-garden.js — Scene 3, "Lantern Garden" at dusk.
// The hardest scene: smaller, subtler flips — kite colour, a butterfly,
// one flower, the thing left on the bench, ball stripes, the little
// robot's hat, a cloud over the moon and one fence lantern gone dark.

import { R, C, E, L, P, PG, T, INK, GOLD, flower, lantern, robot } from './draw.js';

function sky(v) {
  let s = R(-4, -4, 568, 300, '#3b3358', 0, 0);
  const stars = [[40, 40], [96, 24], [180, 52], [240, 28], [420, 36], [500, 24], [540, 66], [380, 70], [60, 110], [520, 120]];
  for (const [x, y] of stars) s += PG(`${x},${y - 6} ${x + 2},${y - 2} ${x + 6},${y} ${x + 2},${y + 2} ${x},${y + 6} ${x - 2},${y + 2} ${x - 6},${y} ${x - 2},${y - 2}`, '#ffe9b0', 1);
  // moon; Difference: a cloud drifts across it in the right picture
  s += `<circle cx="322" cy="70" r="34" fill="#f6d67c" opacity="0.25"/>`;
  s += C(322, 70, 24, '#f6d67c', 2) + C(314, 62, 5, '#e3b959', 0) + C(330, 80, 4, '#e3b959', 0);
  const cx = v === 0 ? 252 : 316;
  s += E(cx, 78, 42, 15, '#554a78', 2) + E(cx + 30, 68, 28, 13, '#554a78', 2) + E(cx - 30, 70, 24, 11, '#554a78', 2);
  s += E(96, 150, 40, 13, '#463d68', 2) + E(470, 96, 44, 14, '#463d68', 2);
  // distant hills and rooftops
  s += P('M-4 300 L-4 252 Q120 214 250 246 Q400 214 564 250 L564 300 Z', '#2e4a3e', 0);
  s += R(30, 216, 54, 40, '#2b2547', 2) + PG('24,218 57,192 90,218', '#1f1a38', 2) + R(48, 230, 12, 14, '#ffe9b0', 1);
  s += R(468, 222, 60, 36, '#2b2547', 2) + PG('462,224 498,198 534,224', '#1f1a38', 2) + R(490, 234, 12, 14, '#ffe9b0', 1);
  return s;
}

function fenceAndTrees(v) {
  let s = '';
  // trees
  for (const [x, r] of [[64, 52], [512, 46]]) {
    s += R(x - 8, 210, 16, 96, '#5a3a22', 4);
    s += C(x, 176, r, '#2e5d43') + C(x - r * 0.7, 202, r * 0.62, '#35704f') + C(x + r * 0.7, 202, r * 0.62, '#2e5d43');
    s += C(x - 18, 162, 5, '#e4572e', 1) + C(x + 22, 188, 5, '#e4572e', 1) + C(x + 4, 140, 5, '#f2b63c', 1);
  }
  // picket fence
  for (let x = 6; x < 560; x += 34) {
    s += P(`M${x} 316 L${x} 272 L${x + 9} 262 L${x + 18} 272 L${x + 18} 316 Z`, '#e8dcc0', 2);
  }
  s += R(-4, 282, 568, 8, '#d8c9a8', 0, 2) + R(-4, 302, 568, 8, '#d8c9a8', 0, 2);
  // string of lanterns over the garden; the fence lantern at the far
  // right is lit on the left and dark on the right (a difference)
  s += P('M20 150 Q280 210 540 150', 'none', 2);
  const cols = ['#e4572e', '#f2b63c', '#ef7fa8', '#4db6c9', '#f2b63c', '#e4572e'];
  for (let i = 0; i < 6; i++) {
    const t = (i + 0.5) / 6;
    const x = (1 - t) * (1 - t) * 20 + 2 * (1 - t) * t * 280 + t * t * 540;
    const y = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 210 + t * t * 150;
    s += lantern(x, y + 34, true, cols[i]);
  }
  s += lantern(516, 262, v === 0, '#e4572e');
  s += lantern(40, 262, true, '#f2b63c');
  return s;
}

function kite(v) {
  // Difference: red kite on the left, purple on the right.
  const body = v === 0 ? '#d64541' : '#7c4dbd';
  let s = P('M118 158 Q96 210 128 258 Q150 292 138 330', 'none', 2);
  for (const [x, y] of [[112, 196], [124, 238], [140, 282]]) {
    s += PG(`${x},${y} ${x - 12},${y - 7} ${x - 12},${y + 7}`, '#f2b63c', 1);
    s += PG(`${x},${y} ${x + 12},${y - 7} ${x + 12},${y + 7}`, '#4db6c9', 1);
  }
  s += PG('118,52 152,96 118,150 84,96', body);
  s += PG('118,52 152,96 118,96', '#f6d67c', 2);
  s += PG('84,96 118,96 118,150', '#f6ead2', 2);
  s += L(84, 96, 152, 96, INK, 2) + L(118, 52, 118, 150, INK, 2);
  return s;
}

function bench(v) {
  let s = '';
  s += R(238, 300, 128, 12, '#8a5a33', 4) + R(238, 272, 128, 10, '#a9713f', 4);
  s += R(248, 282, 10, 20, '#6e4525', 2) + R(346, 282, 10, 20, '#6e4525', 2);
  s += R(248, 312, 12, 44, '#5a3a22', 3) + R(344, 312, 12, 44, '#5a3a22', 3);
  // Difference: a book left on the bench, a mug in the right picture.
  if (v === 0) {
    s += P('M272 300 Q288 290 304 300 L304 284 Q288 276 272 284 Z', '#2e6f8e');
    s += P('M304 300 Q320 290 336 300 L336 284 Q320 276 304 284 Z', '#4db6c9');
    s += L(304, 282, 304, 300, INK, 2);
    s += L(280, 290, 296, 286, '#f6ead2', 2) + L(312, 286, 328, 290, '#f6ead2', 2);
  } else {
    s += R(290, 272, 30, 28, '#d64541', 4);
    s += P('M320 278 Q338 284 320 294', 'none', 4);
    s += P('M298 264 Q294 256 298 248', 'none', 2) + P('M310 264 Q306 256 310 248', 'none', 2);
    s += C(305, 286, 6, '#f6d67c', 1);
  }
  return s;
}

export function paintGarden(v) {
  let s = sky(v);
  s += fenceAndTrees(v);
  // lawn, path, picnic blanket
  s += R(-4, 316, 568, 108, '#35704f', 0, 0);
  for (let x = 14; x < 560; x += 46) s += P(`M${x} 420 Q${x + 6} 396 ${x + 12} 420`, 'none', 2);
  s += P('M250 420 L286 356 L330 356 L380 420 Z', '#d8c9a8', 2);
  s += E(300, 402, 22, 8, '#c9b48c', 2) + E(322, 380, 18, 7, '#c9b48c', 2);
  s += P('M36 420 L52 378 L150 378 L168 420 Z', '#b84a39', 2);
  for (let i = 0; i < 4; i++) s += L(52 + i * 28, 378, 44 + i * 32, 420, '#f6ead2', 3);
  s += E(96, 398, 30, 10, '#dfe9ec', 2) + C(84, 392, 9, '#d99a4e', 2) + C(104, 390, 9, '#e4572e', 2) + C(96, 384, 8, '#d64541', 2);
  s += kite(v);
  // Difference: a butterfly by the right tree, absent on the right.
  if (v === 0) {
    s += E(426, 142, 15, 10, '#e8a13c', 2) + E(454, 142, 15, 10, '#e8a13c', 2);
    s += E(430, 158, 11, 8, '#d64541', 2) + E(450, 158, 11, 8, '#d64541', 2);
    s += E(440, 150, 5, 15, INK, 1) + L(440, 136, 430, 124, INK, 2) + L(440, 136, 450, 124, INK, 2);
    s += C(424, 140, 3, '#f6ead2', 0) + C(456, 140, 3, '#f6ead2', 0);
  }
  // flower beds; one flower changes colour (a difference)
  const bed = [[52, '#ef7fa8'], [84, '#f2b63c'], [116, '#9b6dd6'], [430, '#ef7fa8'], [462, '#f6ead2'], [494, '#f2b63c'], [526, '#ef7fa8']];
  for (const [x, c] of bed) s += flower(x, 372, c, 30);
  s += flower(96, 398, v === 0 ? '#ef7fa8' : '#f6ead2', 36);
  s += flower(64, 402, '#f2b63c', 28) + flower(132, 402, '#ef7fa8', 28);
  s += flower(448, 404, '#9b6dd6', 30) + flower(520, 404, '#f2b63c', 30);
  // watering can and plant pots
  s += R(176, 372, 44, 34, '#4db6c9', 6) + P('M220 380 L248 362 L254 372 L224 392 Z', '#4db6c9');
  s += P('M176 378 Q158 388 176 400', 'none', 5) + L(188, 372, 208, 372, INK, 5);
  s += P('M452 406 L458 380 L486 380 L492 406 Z', '#c96f3b') + flower(472, 382, '#ef7fa8', 30);
  // the robot gardener and the little robot; the little one's hat differs
  s += robot(196, 404, 0.88, '#57a05e', 'straw', '#cfe3c0');
  s += bench(v);
  s += robot(398, 404, 0.62, '#f2b63c', v === 0 ? 'party' : 'cap');
  // Difference: the ball's band is red on the left, teal on the right.
  s += C(486, 382, 24, '#f6ead2');
  s += P('M464 370 Q486 384 508 370 L508 386 Q486 400 464 386 Z', v === 0 ? '#d64541' : '#1f9aaa', 2);
  s += C(486, 382, 6, GOLD, 2);
  // fireflies
  for (const [x, y] of [[150, 300], [238, 330], [420, 316], [500, 330], [90, 336], [350, 240]]) {
    s += `<circle cx="${x}" cy="${y}" r="7" fill="#ffe9b0" opacity="0.35"/>` + C(x, y, 2.6, '#ffe9b0', 0);
  }
  return s;
}
