// Content checks. Run with:  node js/content-tests.js
const K = require('./kanji-data.js').kanji;
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL: ' + n); } };
const kana = s => /^[ぁ-ゖァ-ヺー、。]+$/.test(s);

t('20 sample kanji', K.length === 20);
t('unique ids', new Set(K.map(k => k.id)).size === K.length);
t('both levels are present', [4, 5].every(l => K.some(k => k.level === l)));
K.forEach(k => {
  t(k.id + ': one kanji, level 4 or 5', /^\p{Script=Han}$/u.test(k.id) && [4, 5].includes(k.level));
  t(k.id + ': meanings', k.meanings.length > 0 && k.meanings.every(Boolean));
  t(k.id + ': has a reading, all kana', k.on.length + k.kun.length > 0 && k.on.concat(k.kun).every(kana));
  t(k.id + ': word contains the kanji', k.word.jp.includes(k.id) && kana(k.word.kana) && !!k.word.en);
  t(k.id + ': sentence contains the kanji and word', k.sentence.jp.includes(k.id) && k.sentence.jp.includes(k.word.jp) && kana(k.sentence.kana) && !!k.sentence.en);
});

console.log((fail ? fail + ' FAILED, ' : 'ALL PASSED: ') + pass + ' checks passed');
if (fail) process.exitCode = 1;
