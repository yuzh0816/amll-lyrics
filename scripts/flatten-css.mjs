// Flattens AMLL's stylesheets for the client's renderer.
//
// The published CSS uses native nesting and Media Queries level 4 range syntax
// (`@media screen and (height <= 1000px)`), both of which the client's CEF 91
// predates: it drops those rules entirely, which collapses the cover to 0x0 and
// breaks the layout. Compiling them down here keeps the library's own styles
// intact instead of overriding them from outside.
//
// It also rewrites the individual transform properties (`scale`, `rotate`,
// `translate`) into `transform`. Those shipped in Chrome 104, so CEF 91 ignores
// them - and the whole page sizes its icons with `scale`, which made every
// control render at its bare 24px instead of AMLL Player's size.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import postcss from 'postcss';
import postcssNesting from 'postcss-nesting';
import mediaMinmax from 'postcss-media-minmax';

const SOURCES = [
  ['node_modules/@applemusic-like-lyrics/core/dist/style.css', 'vendor/amll-core.css'],
  ['node_modules/@applemusic-like-lyrics/react-full/dist/style.css', 'vendor/amll-react-full.css']
];

// `scale` takes one or two unitless numbers, or a percentage.
function toScaleFunction(value) {
  const parts = value.trim().split(/\s+/);
  if (parts.some((part) => !/^-?[\d.]+%?$/.test(part))) return null;
  const numbers = parts.map((part) =>
    part.endsWith('%') ? String(Number(part.slice(0, -1)) / 100) : part
  );
  return numbers.length === 2 ? `scale(${numbers[0]}, ${numbers[1]})` : `scale(${numbers[0]})`;
}

function legacyTransforms() {
  return {
    postcssPlugin: 'legacy-transforms',
    Declaration(decl) {
      if (decl.prop === 'scale') {
        const fn = toScaleFunction(decl.value);
        if (!fn) return;
        decl.prop = 'transform';
        decl.value = fn;
        return;
      }
      if (decl.prop === 'rotate' || decl.prop === 'translate') {
        const name = decl.prop;
        const value = decl.value.trim();
        if (!/^-?[\d.]+(deg|rad|turn|px|%)?$/i.test(value.split(/\s+/)[0])) return;
        decl.prop = 'transform';
        decl.value = `${name}(${value})`;
        return;
      }
      if (decl.prop === 'transition' || decl.prop === 'transition-property') {
        // The animated property name has to follow the rewrite above.
        decl.value = decl.value.replace(/(^|[\s,])scale(?=[\s,]|$)/g, '$1transform');
        decl.value = decl.value.replace(/(^|[\s,])rotate(?=[\s,]|$)/g, '$1transform');
        decl.value = decl.value.replace(/(^|[\s,])translate(?=[\s,]|$)/g, '$1transform');
      }
    }
  };
}
legacyTransforms.postcss = true;

await mkdir('vendor', { recursive: true });

for (const [from, to] of SOURCES) {
  const source = await readFile(from, 'utf8');
  const result = await postcss([postcssNesting(), mediaMinmax(), legacyTransforms()]).process(source, {
    from,
    to
  });
  await writeFile(to, result.css);
  console.log(`${to} (${(result.css.length / 1024).toFixed(0)} KiB)`);
}
