// The Robot Baker — a spot-the-difference game entry (Node 22, standard library only).
// The game itself is the static game/ folder beside this file: plain HTML, CSS and ES
// modules, no build step, no network requests, playable offline in a desktop browser.
// This program hands the entry in: it copies game/ and screenshots/ to /output (or to
// MAKEFUN_OUTPUT_DIR outside the grader) and writes /output/dossier.json, the summary
// the judge reads, using the vendored make.fun library in vendor/makefun-game.ts.
//
// Run it locally:  node serve.ts   then open http://localhost:8080
// Hand it in:      mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

process.umask(0o022);

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: refuse locally what the scorer would refuse, so a local run
// tells us before submission instead of the grader silently keeping the output.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) throw new Error(`main.ts: ${name}/ is missing beside main.ts`);
  cpSync(from, join(out, name), { recursive: true });
}

// Copied files should land world-readable (0644) whatever the source modes were,
// so the grader and the judge can always read the game and its screenshots.
function makeReadable(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      makeReadable(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}

// Preflight the screenshots before copying anything: the judge reads the
// first by name as the cover, and the scorer refuses more than four images
// or any single image over 256 KiB, so fail here with a plain message.
function checkScreenshots(): string[] {
  const dir = join(here, 'screenshots');
  if (!existsSync(dir)) throw new Error('main.ts: screenshots/ is missing beside main.ts');
  const names = readdirSync(dir).filter((n) => !n.startsWith('.')).sort();
  if (names.length < 3 || names.length > 4) {
    throw new Error(`main.ts: screenshots/ holds ${names.length} files, expected 3 or 4`);
  }
  for (const name of names) {
    const bytes = statSync(join(dir, name)).size;
    if (bytes > 262144) throw new Error(`main.ts: screenshots/${name} is ${bytes} bytes, over the 256 KiB cap`);
    if (!/\.(jpe?g|png)$/i.test(name)) throw new Error(`main.ts: screenshots/${name} is not a JPEG or PNG`);
  }
  return names;
}

const shotNames = checkScreenshots();
mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');
makeReadable(join(out, 'game'));
makeReadable(join(out, 'screenshots'));

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier, { mode: 0o644 });
  const bytes = statSync(join(out, 'dossier.json')).size;
  console.log(`main.ts: wrote ${join(out, 'dossier.json')} (${bytes} bytes), cover ${shotNames[0]}, ${shotNames.length} screenshots: ${shotNames.join(', ')}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  console.error('main.ts: check screenshots/ holds 3-4 PNG/JPEG files each <= 256 KiB and game/index.html exists.');
  process.exitCode = 1;
}
