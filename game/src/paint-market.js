// paint-market.js — Scene 2, "Morning Market".
// Same stall, same robot seller; the variant flag flips eight small things:
// awning stripes, apple count, price sign, seller's hat, rooftop bird,
// balloon colour, cart-wheel spokes and a building window's shape.

import { R, C, E, L, P, PG, T, INK, GOLD, jar, loaf, flower, robot, bunting } from './draw.js';

function buildings(v) {
  let s = '';
  // left house; its round window turns square in the right picture
  s += R(18, 150, 104, 190, '#e8b07d', 4);
  s += PG('8,152 70,102 132,152', '#b84a39');
  if (v === 0) s += C(62, 196, 21, '#bfe3ea') + L(41, 196, 83, 196, INK, 3) + L(62, 175, 62, 217, INK, 3);
  else s += R(41, 175, 42, 42, '#bfe3ea', 3) + L(41, 196, 83, 196, INK, 3) + L(62, 175, 62, 217, INK, 3);
  s += R(84, 252, 30, 52, '#8a5a33', 4) + C(108, 278, 3, GOLD, 1);
  s += R(30, 258, 34, 30, '#ffe9b0', 3) + L(47, 258, 47, 288, INK, 2);
  s += R(26, 292, 42, 10, '#c96f3b', 3) + flower(36, 292, '#ef7fa8', 22) + flower(56, 292, '#f2b63c', 26);
  // middle houses behind the stall
  s += R(150, 120, 92, 150, '#f2d5a0', 4) + PG('142,122 196,84 250,122', '#8a5a33');
  s += R(168, 146, 26, 34, '#bfe3ea', 3) + R(204, 146, 26, 34, '#ffe9b0', 3);
  s += R(182, 196, 28, 40, '#bfe3ea', 3);
  s += R(258, 138, 80, 132, '#e8a13c', 4) + PG('250,140 298,104 346,140', '#7c4a2d');
  s += R(276, 162, 24, 30, '#ffe9b0', 3) + R(276, 206, 24, 30, '#bfe3ea', 3);
  // right house with the rooftop bird (gone in the right picture)
  s += R(420, 108, 122, 196, '#d97b4f', 4);
  s += PG('410,110 481,62 552,110', '#8a3b2e');
  s += R(440, 140, 30, 40, '#ffe9b0', 3) + R(492, 140, 30, 40, '#bfe3ea', 3);
  s += R(466, 210, 32, 46, '#bfe3ea', 3) + L(482, 210, 482, 256, INK, 2);
  s += R(512, 76, 18, 34, '#a9713f', 2);
  if (v === 0) {
    s += E(478, 72, 15, 10, '#4db6c9') + C(490, 64, 8, '#4db6c9');
    s += PG('497,64 508,67 497,70', '#f2b63c', 1) + C(492, 62, 2, INK, 0);
    s += P('M464 70 Q450 60 446 48 Q460 52 468 62 Z', '#2e6f8e');
    s += L(476, 82, 476, 90, INK, 2) + L(484, 82, 484, 90, INK, 2);
  }
  return s;
}

function stall(v) {
  let s = '';
  // posts and counter
  s += R(128, 150, 12, 196, '#8a5a33', 3) + R(322, 150, 12, 196, '#8a5a33', 3);
  s += R(112, 292, 238, 16, '#6e4525', 4);
  s += R(122, 308, 218, 58, '#a9713f', 4);
  for (let x = 146; x < 340; x += 28) s += L(x, 308, x, 366, '#8a5a33', 3);
  // awning: red stripes on the left, teal stripes on the right
  const stripe = v === 0 ? '#d64541' : '#1f9aaa';
  for (let i = 0; i < 8; i++) {
    const x = 104 + i * 32;
    s += P(`M${x} 150 L${x + 14} 104 L${x + 46} 104 L${x + 32} 150 Q${x + 16} 162 ${x} 150 Z`, i % 2 ? '#f6ead2' : stripe);
  }
  s += L(104, 104, 360, 104, INK, 4);
  // goods on the counter: bread, jars, cheese, eggs
  s += loaf(132, 292, 58, 3) + loaf(196, 292, 50, 2, '#c97e35');
  s += jar(256, 254, 26, 38, '#d64541') + jar(288, 258, 24, 34, '#e8a13c');
  s += PG('196,292 238,292 238,268', '#f6d67c') + C(224, 282, 5, '#e3b959', 1) + C(210, 288, 4, '#e3b959', 1);
  s += E(160, 268, 30, 9, '#dfe9ec');
  for (const [x, y] of [[142, 262], [160, 258], [178, 262], [151, 252], [169, 252]]) s += E(x, y, 9, 11, '#fffaf0', 2);
  // hanging garlic and herbs under the awning
  for (const x of [150, 196, 300]) {
    s += L(x, 156, x, 172, INK, 2) + E(x, 184, 9, 13, '#f6ead2', 2) + L(x - 5, 176, x - 5, 192, '#d8c9a8', 2) + L(x + 5, 176, x + 5, 192, '#d8c9a8', 2);
  }
  s += L(248, 156, 248, 170, INK, 2) + E(248, 184, 12, 15, '#57a05e', 2) + E(240, 176, 8, 10, '#3f7d4e', 2) + E(256, 176, 8, 10, '#6db56f', 2);
  // price sign: $3 on the left, $5 on the right
  s += L(334, 168, 334, 186, INK, 2);
  s += R(306, 186, 56, 40, '#3a2c22', 5) + R(312, 192, 44, 28, '#f6ead2', 3);
  s += T(334, 214, v === 0 ? '$3' : '$5', 21, '#b84a39');
  return s;
}

function appleCrate(v) {
  // Difference: six apples in the front crate, five on the right.
  let s = R(56, 336, 124, 52, '#a9713f', 4);
  s += L(56, 354, 180, 354, '#8a5a33', 3) + L(56, 372, 180, 372, '#8a5a33', 3);
  const spots = [[78, 330], [104, 324], [130, 330], [156, 324], [91, 312], [143, 312]];
  const n = v === 0 ? 6 : 5;
  for (let i = 0; i < n; i++) {
    const [x, y] = spots[i];
    s += C(x, y, 14, i % 2 ? '#d64541' : '#e4572e', 2);
    s += L(x, y - 13, x + 3, y - 20, '#5a3a22', 3) + E(x + 9, y - 18, 7, 4, '#57a05e', 1);
    s += C(x - 5, y - 5, 3.5, '#ffffff', 0);
  }
  // a second crate of oranges beside it
  s += R(190, 352, 92, 40, '#8a5a33', 4) + L(190, 368, 282, 368, '#6e4525', 3);
  for (const [x, y] of [[212, 346], [238, 342], [264, 346], [226, 332], [252, 332]]) {
    s += C(x, y, 13, '#e8a13c', 2) + E(x + 6, y - 13, 6, 3.5, '#57a05e', 1);
  }
  return s;
}

function cart(v) {
  // Difference: six spokes in the big wheel, four on the right.
  let s = '';
  s += P('M428 318 L548 318 L536 356 L440 356 Z', '#8a5a33');
  s += L(428, 332, 543, 332, '#6e4525', 3);
  // sacks and pumpkins loaded on the cart
  s += P('M442 318 Q438 286 462 282 Q486 286 482 318 Z', '#e8d9b8') + T(462, 306, 'OATS', 10, '#8a5a33');
  s += E(512, 302, 24, 18, '#e4572e') + L(512, 286, 512, 278, '#3f7d4e', 4);
  s += P('M500 286 Q496 302 500 318', 'none', 2) + P('M524 286 Q528 302 524 318', 'none', 2);
  s += E(488, 314, 15, 11, '#f2b63c', 2);
  // handle and legs
  s += L(428, 330, 402, 352, INK, 6) + L(532, 356, 538, 392, INK, 6);
  // the big wheel
  const cx = 470, cy = 368, r = 30;
  s += C(cx, cy, r, '#f6ead2', 5);
  const spokes = v === 0 ? 6 : 4;
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2 + 0.3;
    s += L(cx, cy, cx + Math.cos(a) * (r - 3), cy + Math.sin(a) * (r - 3), '#8a5a33', 4);
  }
  s += C(cx, cy, 8, GOLD, 3);
  return s;
}

export function paintMarket(v) {
  let s = '';
  s += R(-4, -4, 568, 330, '#f7d9a0', 0, 0);
  s += C(516, 44, 26, '#f6d67c', 3);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    s += L(516 + Math.cos(a) * 34, 44 + Math.sin(a) * 34, 516 + Math.cos(a) * 44, 44 + Math.sin(a) * 44, '#e8a13c', 4);
  }
  s += E(120, 52, 44, 15, '#fffaf0', 2) + E(152, 44, 30, 13, '#fffaf0', 2);
  s += E(330, 40, 38, 13, '#fffaf0', 2) + E(358, 34, 24, 11, '#fffaf0', 2);
  s += buildings(v);
  s += R(-4, 326, 568, 98, '#c9a06a', 0, 0);
  for (let x = 10; x < 560; x += 64) s += E(x, 392, 26, 8, '#b8905a', 2);
  s += bunting(122, 128, 420, 118, 34, ['#d64541', '#f2b63c', '#57a05e', '#4db6c9', '#ef7fa8', '#f2b63c', '#d64541']);
  s += stall(v);
  s += appleCrate(v);
  // flower buckets by the stall
  s += P('M292 392 L298 356 L330 356 L336 392 Z', '#4db6c9');
  s += flower(302, 358, '#ef7fa8', 34) + flower(316, 358, '#f2b63c', 42) + flower(328, 358, '#9b6dd6', 32);
  // the robot seller; his hat is a difference
  s += robot(386, 404, 0.9, '#d64541', v === 0 ? 'straw' : 'cap');
  s += cart(v);
  // balloon tied to the cart: pink on the left, blue on the right
  const balloon = v === 0 ? '#ef7fa8' : '#4db6c9';
  s += P('M536 318 Q522 268 532 226', 'none', 2);
  s += E(532, 196, 24, 30, balloon) + PG('526,224 538,224 532,234', balloon, 2);
  s += E(523, 184, 7, 12, '#ffffff', 0);
  return s;
}
