// Bundles the plugin into the two files the BetterNCM loader and the plugin need.
//
// Three constraints shape this config:
//   * the client is CEF 91, so everything is transpiled to that target;
//   * startup_script.js is injected at document start, and evaluating AMLL's
//     module graph there takes the renderer down - so it only contains the plugin
//     itself and loads the library at runtime;
//   * the plugin format is a zip of script files, so CSS is imported as text and
//     injected by the plugin (esbuild's default CSS output would be a file the
//     loader never requests).

import { build } from 'esbuild';
import { statSync } from 'node:fs';

const common = {
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['chrome91'],
  loader: { '.css': 'text' },
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'none',
  logLevel: 'warning'
};

await build({ ...common, entryPoints: ['src/main.js'], outfile: 'dist/startup_script.js' });
await build({ ...common, entryPoints: ['src/amll-lib.js'], outfile: 'dist/amll-core.bundle.js' });

for (const file of ['dist/startup_script.js', 'dist/amll-core.bundle.js']) {
  console.log(`${file} (${(statSync(file).size / 1024).toFixed(0)} KiB)`);
}
