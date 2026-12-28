// Daily Challenge tests. Run with:  node js/daily-tests.js
const D = require('./daily-set.js'), G = require('./gamification.js'), S = require('./storage.js');
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL: ' + n + (x !== undefined ? '  ' + JSON.stringify(x) : '')); } };
const build = date => D.pickIds(date).map(id => D.question(date, id));
const shape = qs => JSON.stringify(qs.map(q => [q.id, q.q, q.options || null, q.tiles || null]));

// ---------- same date, same questions and option order ----------
const real = Math.random;
Math.random = () => { throw new Error('unseeded random used'); };
const first = shape(build('2026-03-10'));
t('same date twice', shape(build('2026-03-10')) === first);
Object.keys(require.cache).forEach(k => delete require.cache[k]); // as after a reload
const D2 = require('./daily-set.js');
t('same date after a reload', shape(D2.pickIds('2026-03-10').map(id => D2.question('2026-03-10', id))) === first);
t('no unseeded random', true);
Math.random = real;
t('the next date differs', shape(build('2026-03-11')) !== first);

const dates = Array.from({ length: 365 }, (_, i) => G.shiftKey('2026-01-01', i));
const problems = [], sets = new Set();
dates.forEach(date => {
  const qs = build(date);
  sets.add(qs.map(q => q.id).join());
  const count = ty => qs.filter(q => q.type === ty).length;
  if (qs.length !== 10 || new Set(qs.map(q => q.id)).size !== 10) problems.push(date + ': not 10 different questions');
  if (count('g') !== 3 || count('p') !== 3 || count('v') !== 2 || count('k') !== 1 || count('w') !== 1) problems.push(date + ': wrong mix');
  qs.forEach(q => {
    if (q.kind === 'mc' && (q.options.length !== 4 || new Set(q.options).size !== 4 || !q.options.includes(q.answer))) problems.push(date + ' ' + q.id + ': bad options');
    if (q.kind === 'text' && !q.accept.length) problems.push(date + ' ' + q.id + ': no answer');
    if (q.kind === 'order' && q.tiles.slice().sort().join() !== q.answer.slice().sort().join()) problems.push(date + ' ' + q.id + ': bad tiles');
  });
});
t('a year of sets is well formed', !problems.length, problems.slice(0, 5));
t('a year of sets are all different', sets.size === 365, sets.size);

// ---------- the bonus pays once per day ----------
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const bonus = G.CONFIG.rewards.daily, today = G.dateKey();
const data = S.loadUserData();
data.profile.dailyGoal = 1000; // keep the goal reward out of the sums
const finish = (date, right = true) => { data.daily = D.setFor(data, date); return data.daily.ids.map(id => D.record(data, id, right)); };

t('bonus is 30 XP', bonus === 30);
data.daily = D.setFor(data, today);
data.daily.ids.slice(0, 9).forEach(id => D.record(data, id, true));
t('nine answers: no XP, not done', data.xp === 0 && !data.daily.done);
t('answering the same question again is ignored', D.record(data, data.daily.ids[0], false) === false && data.daily.answers[data.daily.ids[0]] === true);
t('the tenth answer pays the bonus', D.record(data, data.daily.ids[9], true) === true && data.xp === bonus && data.daily.done);
t('a finished set is kept', D.setFor(data, today).done);
data.daily = null; // for example an older progress file without the set
t('redoing the same date pays nothing', !finish(today).includes(true) && data.xp === bonus);
t('another date pays again', finish(G.shiftKey(today, 1)).includes(true) && data.xp === bonus * 2);
t('any score pays', finish(G.shiftKey(today, 2), false).includes(true) && data.xp === bonus * 3);

// ---------- what an answer saves ----------
t('answers count as daily activity', data.modules.daily.answered === 40 && data.modules.daily.sessions === 4, data.modules.daily);
t('kanji and vocabulary get review records', Object.keys(data.kanji).length > 0 && Object.keys(data.vocab).length > 0);
t('particle and verb stats are updated', Object.keys(data.particles.stats).length > 0 && Object.keys(data.verbs.stats).length > 0);
data.daily = D.setFor(data, today);
const back = S.importProgress(S.exportProgress(data)).data;
t('the set survives export and import', JSON.stringify(back.daily) === JSON.stringify(data.daily));
t('a damaged saved set is rebuilt', D.setFor({ daily: { date: today, ids: ['x'], answers: {} } }, today).ids.length === 10);

console.log((fail ? fail + ' FAILED, ' : 'ALL PASSED: ') + pass + ' checks passed');
if (fail) process.exitCode = 1;
