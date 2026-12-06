// Flattens AMLL's stylesheets for the client's renderer.
//
// The published CSS uses native nesting and Media Queries level 4 range syntax
// (`@media screen and (height <= 1000px)`), both of which the client's CEF 91
// predates: it drops those rules entirely, which collapses the cover to 0x0 and
// breaks the layout. Compiling them down here keeps the library's own styles
// intact instead of overriding them from outside.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import postcss from 'postcss';
import postcssNesting from 'postcss-nesting';
import mediaMinmax from 'postcss-media-minmax';

const SOURCES = [
  ['node_modules/@applemusic-like-lyrics/core/dist/style.css', 'vendor/amll-core.css'],
  ['node_modules/@applemusic-like-lyrics/react-full/dist/style.css', 'vendor/amll-react-full.css']
];

await mkdir('vendor', { recursive: true });

for (const [from, to] of SOURCES) {
  const source = await readFile(from, 'utf8');
  const result = await postcss([postcssNesting(), mediaMinmax()]).process(source, {
    from,
    to
  });
  await writeFile(to, result.css);
  console.log(`${to} (${(result.css.length / 1024).toFixed(0)} KiB)`);
}
