// Bundles src/ into extension/. The result is the folder you load in the browser.
//   npm run build            release build
//   npm run watch            rebuild on every change
//   node build.mjs --test    separate copy in build/test, with the game reachable for the tests
import { context, build } from 'esbuild';
import { cpSync, rmSync } from 'node:fs';

const test = process.argv.includes('--test'), outdir = test ? 'build/test' : 'extension';
if (test) { rmSync(outdir, { recursive: true, force: true }); cpSync('extension', outdir, { recursive: true }); }
const options = {
  entryPoints: ['src/newtab.js', 'src/dock.js'], bundle: true, minify: true, format: 'esm', target: 'chrome121', outdir, logLevel: 'info',
  define: { __TEST__: String(test) }, legalComments: 'eof',
};
if (process.argv.includes('--watch')) await (await context(options)).watch(); else await build(options);
