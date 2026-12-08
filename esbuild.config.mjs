/* Build ICOR Connect into one CommonJS main.js for Obsidian.
 *
 *   node esbuild.config.mjs production   write main.js (npm run build)
 *   node esbuild.config.mjs --check      fail when main.js is not what src/ builds (part of npm run gate)
 *   node esbuild.config.mjs dev          rebuild on every change in src/ (npm run dev); the kit is read again each time
 *
 * main.js is src/main.js and the modules it imports, bundled, with two pieces put in front of it as they are:
 *
 *   1. src/main.js's opening comment (the plugin's overview), then 'use strict';
 *   2. THE ICOR KIT, between "ICOR kit: BEGIN" and "ICOR kit: END", exactly as ICOR Objects'
 *      `node kit/sync.mjs <this repo>` writes it, taken from src/icor-kit.js, so every module can use `IcorKit`. The
 *      build never makes or edits the kit, and needs no main.js: a clean checkout (npm ci, then npm run build, which is
 *      what the community directory's build verification runs) makes the same main.js from the repository's own
 *      files. To take a new kit: sync, then build; a kit the sync wrote into main.js is taken over into
 *      src/icor-kit.js by the build.
 *
 * Everything Obsidian, Electron or Node gives the plugin at runtime stays outside: `obsidian`, `electron`,
 * `@codemirror/*`, `@lezer/*` and Node's own modules (the sign-in requires http, child_process and electron inside
 * functions, on the desktop only). Not minified: main.js stays readable, and the same src/ always builds
 * the same main.js byte for byte. */
/* esbuild is the one build tool, from the lockfile (npm ci). Without it, say so plainly instead of a module stack. */
let esbuild;
try {
  esbuild = (await import('esbuild')).default;
} catch {
  console.error('FAIL esbuild is not installed here: run npm ci first (it installs exactly what package-lock.json says)');
  process.exit(1);
}
import { builtinModules } from 'node:module';
import { existsSync, readFileSync, realpathSync, watch, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const repo = dirname(fileURLToPath(import.meta.url));
const MAIN = resolve(repo, 'main.js');
const KIT_BLOCK = /\/\* ICOR kit: BEGIN[^\n]*\*\/\n[\s\S]*?\/\* ICOR kit: END \*\//;

const KIT = resolve(repo, 'src', 'icor-kit.js');
const kitVersionOf = (block) => (/ICOR kit (\d+)\.(\d+)\.(\d+),/.exec(block) || []).slice(1).map(Number);
const newer = (a, b) => { for (let i = 0; i < 3; i += 1) { if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0); } return false; };

/** The ICOR kit as src/icor-kit.js holds it (the block kit/sync.mjs writes). Throws when there is none. */
export function kitBlock(text = existsSync(KIT) ? readFileSync(KIT, 'utf8') : '') {
  const m = KIT_BLOCK.exec(text);
  if (!m) throw new Error('src/icor-kit.js has no ICOR kit: run node <ICOR Objects>/kit/sync.mjs <this repo>, then build again');
  return m[0];
}

/** The kit block of a main.js that kit/sync.mjs wrote a newer kit into than src/icor-kit.js holds, or null. A main.js
 *  with the same kit, an older one or none (a clean checkout without main.js) never counts. */
export function syncedKit(main = existsSync(MAIN) ? readFileSync(MAIN, 'utf8') : '') {
  const m = KIT_BLOCK.exec(main);
  return m && newer(kitVersionOf(m[0]), kitVersionOf(kitBlock())) ? m[0] : null;
}

/** Takes a kit synced into main.js over into src/icor-kit.js, as it is; the version taken, or null. */
function takeSyncedKit() {
  const block = syncedKit();
  if (!block) return null;
  writeFileSync(KIT, readFileSync(KIT, 'utf8').replace(KIT_BLOCK, () => block));
  return kitVersionOf(block).join('.');
}

/** What goes in front of the bundle: the overview, 'use strict', the kit. */
export function banner() {
  const overview = /^\/\*[\s\S]*?\*\//.exec(readFileSync(resolve(repo, 'src', 'main.js'), 'utf8'));
  if (!overview) throw new Error('src/main.js has no opening comment (the overview main.js starts with)');
  return `${overview[0]}\n\n'use strict';\n\n${kitBlock()}\n`;
}

export const options = () => ({
  absWorkingDir: repo,
  entryPoints: ['src/main.js'],
  bundle: true,
  outfile: 'main.js',
  format: 'cjs',
  platform: 'browser',
  target: 'es2022',
  charset: 'utf8',
  legalComments: 'none',
  logLevel: 'warning',
  treeShaking: true,
  minify: false,
  sourcemap: false,
  banner: { js: banner() },
  external: ['obsidian', 'electron', '@codemirror/*', '@lezer/*', ...builtinModules, ...builtinModules.map((m) => `node:${m}`)],
});

/** main.js as src/ builds it (a string; nothing written). `plugins` lets a test swap a module's text in memory. */
export async function bundle({ plugins = [] } = {}) {
  const r = await esbuild.build({ ...options(), write: false, plugins });
  return r.outputFiles[0].text;
}

/* realpath on both sides: run through a symlinked path, the script must still know it is the one being run. */
const isMain = process.argv[1] && realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  const mode = process.argv[2];
  try {
    if (mode === '--check') {
      const synced = syncedKit();
      if (synced) { console.error(`FAIL main.js carries ICOR kit ${kitVersionOf(synced).join('.')}, newer than src/icor-kit.js: run npm run build (it takes the kit over)`); process.exit(1); }
      const now = existsSync(MAIN) ? readFileSync(MAIN, 'utf8') : '';
      if ((await bundle()) !== now) { console.error('FAIL main.js is not what src/ builds: run npm run build'); process.exit(1); }
      console.log('OK main.js is what src/ builds');
    } else if (mode === 'production') {
      const took = takeSyncedKit();
      if (took) console.log(`OK took ICOR kit ${took} from main.js into src/icor-kit.js`);
      const out = await bundle();
      writeFileSync(MAIN, out);
      console.log(`OK main.js (${out.length} bytes) from src/`);
    } else if (mode === 'dev') {
      /* A full build on each change; a kit synced into main.js meanwhile is taken over into src/icor-kit.js first. */
      let timer = null;
      const again = () => Promise.resolve().then(takeSyncedKit).then(() => bundle()).then((out) => { writeFileSync(MAIN, out); console.log(`OK main.js (${out.length} bytes)`); }, (e) => console.error(`FAIL ${e.message}`));
      watch(resolve(repo, 'src'), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(again, 100); });
      await again();
      console.log('watching src/');
    } else {
      throw new Error(`unknown mode ${mode === undefined ? '(none)' : mode}: production, --check or dev`);
    }
  } catch (e) {
    console.error(`FAIL ${e.message}`);
    process.exit(1);
  }
}
