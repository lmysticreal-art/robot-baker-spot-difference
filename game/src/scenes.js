// scenes.js — the three scenes and their eight differences each.
// Coordinates live in the painters' 560x420 picture space; `r` is how
// generous the click target is. Difficulty rises scene by scene:
// big colour flips first, small quiet details last.

export const W = 560;
export const H = 420;

export const SCENES = [
  {
    id: 'bakery',
    name: 'Midnight Bakery',
    tag: 'Scene 1 · warm-up',
    par: 90,
    diffs: [
      { x: 92, y: 86, r: 46, label: 'the clock hands' },
      { x: 468, y: 78, r: 42, label: 'the moon in the window' },
      { x: 280, y: 294, r: 36, label: "the robot's bowtie" },
      { x: 152, y: 312, r: 50, label: 'slashes on the big loaf' },
      { x: 468, y: 334, r: 38, label: "the cat's eyes" },
      { x: 400, y: 184, r: 54, label: 'cookies on the tray' },
      { x: 68, y: 262, r: 46, label: 'the vase of flowers' },
      { x: 220, y: 64, r: 32, label: 'a string light gone dark' },
    ],
  },
  {
    id: 'market',
    name: 'Morning Market',
    tag: 'Scene 2 · sharper eyes',
    par: 120,
    diffs: [
      { x: 168, y: 128, r: 62, label: 'the awning stripes' },
      { x: 118, y: 324, r: 58, label: 'apples in the front crate' },
      { x: 334, y: 206, r: 40, label: 'the price sign' },
      { x: 386, y: 222, r: 50, label: "the seller's hat" },
      { x: 478, y: 66, r: 38, label: 'the bird on the roof' },
      { x: 532, y: 196, r: 42, label: 'the balloon colour' },
      { x: 470, y: 368, r: 42, label: 'spokes in the cart wheel' },
      { x: 62, y: 196, r: 38, label: 'the house window shape' },
    ],
  },
  {
    id: 'garden',
    name: 'Lantern Garden',
    tag: 'Scene 3 · dusk, hardest',
    par: 150,
    diffs: [
      { x: 118, y: 100, r: 58, label: 'the kite colour' },
      { x: 440, y: 150, r: 42, label: 'the butterfly' },
      { x: 96, y: 366, r: 36, label: 'one flower in the bed' },
      { x: 304, y: 290, r: 44, label: 'the thing left on the bench' },
      { x: 486, y: 382, r: 36, label: "the ball's band" },
      { x: 398, y: 268, r: 42, label: "the little robot's hat" },
      { x: 316, y: 72, r: 54, label: 'the cloud over the moon' },
      { x: 516, y: 262, r: 38, label: 'a fence lantern gone dark' },
    ],
  },
];

export const TOTAL = SCENES.reduce((n, s) => n + s.diffs.length, 0);
