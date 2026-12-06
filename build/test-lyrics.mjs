// Node-side check of the lyric pipeline against the real endpoint: parsing, word
// timing and translation merging, without the client in the loop.
//
//   node build/test-lyrics.mjs
globalThis.window = { betterncm: {} };

const { fetchLyrics } = await import('../src/lyrics.js');

const ids = process.argv.slice(2);
const targets = ids.length ? ids : ['347230', '1974443814'];

for (const id of targets) {
  const trace = [];
  try {
    const result = await fetchLyrics(id, (label, outcome) => trace.push(`${label}: ${outcome}`));
    console.log(`\n# ${id}  source=${result.source} lines=${result.lines.length} translated=${result.hasTranslation}`);
    console.log('  routes:', trace.join(' | '));
    const timed = result.lines.filter((l) => l.words.length > 1).length;
    console.log(`  lines with word timing: ${timed}`);
    for (const line of result.lines.slice(5, 9)) {
      const words = line.words.map((w) => w.word).join('');
      const timing = line.words.length > 1
        ? `wordTiming=${line.words[0].startTime}-${line.words[0].endTime}`
        : 'no word timing';
      console.log(`  ${String(line.startTime).padStart(7)}ms  ${words}  [${timing}]` +
        (line.translatedLyric ? `  ~ ${line.translatedLyric}` : ''));
    }
    const translated = result.lines.filter((l) => l.translatedLyric).length;
    console.log(`  lines with translation: ${translated}`);
  } catch (error) {
    console.log(`\n# ${id} FAILED: ${error && error.message || error}`);
    console.log('  routes:', trace.join(' | '));
  }
}
