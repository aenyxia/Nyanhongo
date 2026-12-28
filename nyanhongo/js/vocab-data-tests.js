// Vocabulary content checks. Run with:  node js/vocab-data-tests.js
const V = require('./vocab-data.js');
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL: ' + n); } };
const text = s => typeof s === 'string' && s.trim().length > 0;
const kana = s => /^[ぁ-ゖァ-ヺー、。？！]+$/.test(s);
const readingFits = (jp, reading) => new RegExp('^' + jp.split(/([\p{Script=Han}々]+)/u)
  .map((part, i) => i % 2 ? '.+' : part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$', 'u').test(reading);
const topics = V.topics.map(x => x[0]), W = V.words;

t('the eight topics', topics.join() === 'food,travel,school,work,home,time,health,weather');
topics.forEach(id => t(id + ': 25 words (found ' + W.filter(w => w.topic === id).length + ')', W.filter(w => w.topic === id).length === 25));
['id', 'word', 'en'].forEach(f => { const seen = new Set(); W.forEach(w => { t('duplicate ' + f + ': ' + w[f], !seen.has(w[f])); seen.add(w[f]); }); });
const examples = new Set();
W.forEach(w => { t(w.id + ': duplicate example', !examples.has(w.example.jp)); examples.add(w.example.jp); });
W.forEach(w => {
  t(w.id + ': missing field', [w.word, w.kana, w.en, w.pos, w.example.jp, w.example.kana, w.example.en].every(text));
  t(w.id + ': unknown topic', topics.includes(w.topic));
  t(w.id + ': readings must be kana only', kana(w.kana) && kana(w.example.kana));
  t(w.id + ': word reading does not fit', readingFits(w.word, w.kana));
  t(w.id + ': example does not contain the word', w.example.jp.includes(w.word));
  t(w.id + ': example reading does not fit', readingFits(w.example.jp, w.example.kana));
});
// Multiple choice needs three wrong answers from the same topic
topics.forEach(id => t(id + ': enough distinct choices', new Set(W.filter(w => w.topic === id).map(w => w.en)).size >= 4));

console.log((fail ? fail + ' FAILED, ' : 'ALL PASSED: ') + pass + ' checks passed, ' + W.length + ' words');
if (fail) process.exitCode = 1;
