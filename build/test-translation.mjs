// Unit check for the translation merge: the endpoint is stubbed with a crafted
// payload, so this does not depend on whether a given song ships a translation.
//
//   node build/test-translation.mjs
const payload = {
  code: 200,
  yrc: { lyric: '[0,400](0,200,0)Hel(200,200,0)lo\n[1000,300](0,150,0)World\n' },
  lrc: { lyric: '[00:00.00]Hello\n[00:01.00]World\n' },
  tlyric: { lyric: '[00:00.00]你好\n[00:01.00]世界\n' }
};

globalThis.window = { betterncm: {} };
globalThis.fetch = async () => ({
  status: 200,
  text: async () => JSON.stringify(payload)
});

const { fetchLyrics } = await import('../src/lyrics.js');

const result = await fetchLyrics('1', () => {});
console.log('source=' + result.source + ' lines=' + result.lines.length +
  ' translated=' + result.hasTranslation);
for (const line of result.lines) {
  const words = line.words.map((word) => word.word).join('');
  console.log('  ' + line.startTime + 'ms words=' + line.words.length +
    ' "' + words + '" translation="' + line.translatedLyric + '"');
}

const ok = result.lines.length === 2 &&
  result.hasTranslation &&
  result.lines[0].translatedLyric === '你好' &&
  result.lines[1].translatedLyric === '世界';
console.log(ok ? 'PASS' : 'FAIL');
process.exit(ok ? 0 : 1);
