// Kanji content checks. Run with:  node js/kanji-data-tests.js
const K = require('./kanji-data.js').kanji;
const EXPECTED = 300; // raised with each batch, up to 300
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL: ' + n); } };
const text = s => typeof s === 'string' && s.trim().length > 0;
const hira = s => /^[ぁ-ゖー]+$/.test(s), kata = s => /^[ァ-ヺー]+$/.test(s);
const kana = s => /^[ぁ-ゖァ-ヺー、。？！]+$/.test(s);
// Does the reading fit the writing? Kana must appear unchanged; each run of kanji may be read as anything.
const readingFits = (jp, reading) => new RegExp('^' + jp.split(/([\p{Script=Han}々]+)/u)
  .map((part, i) => i % 2 ? '.+' : part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$', 'u').test(reading);

t('there are ' + EXPECTED + ' kanji (found ' + K.length + ')', K.length === EXPECTED);
const seen = new Set();
K.forEach(k => { t(k.id + ': duplicate kanji', !seen.has(k.id)); seen.add(k.id); });
const sentences = new Set();
K.forEach(k => { t(k.id + ': duplicate sentence', !sentences.has(k.sentence.jp)); sentences.add(k.sentence.jp); });
t('both levels are present', [4, 5].every(l => K.some(k => k.level === l)));
t('N5 cards come first', K.every((k, i) => !i || K[i - 1].level >= k.level));

K.forEach(k => {
  t(k.id + ': one kanji, level 4 or 5', /^\p{Script=Han}$/u.test(k.id) && [4, 5].includes(k.level));
  t(k.id + ': missing meaning', k.meanings.length > 0 && k.meanings.every(text));
  t(k.id + ': missing reading', k.on.length + k.kun.length > 0);
  t(k.id + ': on readings are katakana, kun are hiragana', k.on.every(kata) && k.kun.every(hira));
  t(k.id + ': missing word field', [k.word.jp, k.word.kana, k.word.en].every(text));
  t(k.id + ': missing sentence field', [k.sentence.jp, k.sentence.kana, k.sentence.en].every(text));
  t(k.id + ': word does not contain the kanji', k.word.jp.includes(k.id));
  t(k.id + ': sentence does not contain the kanji', k.sentence.jp.includes(k.id));
  t(k.id + ': sentence does not contain the word', k.sentence.jp.includes(k.word.jp));
  t(k.id + ': readings must be kana only', kana(k.word.kana) && kana(k.sentence.kana));
  t(k.id + ': word reading does not fit ' + k.word.jp, readingFits(k.word.jp, k.word.kana));
  t(k.id + ': sentence reading does not fit ' + k.sentence.jp, readingFits(k.sentence.jp, k.sentence.kana));
});

console.log((fail ? fail + ' FAILED, ' : 'ALL PASSED: ') + pass + ' checks passed, ' + K.length + ' kanji');
if (fail) process.exitCode = 1;
