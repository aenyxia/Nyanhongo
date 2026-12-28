// Spaced review and saved-data tests. Run with:  node js/review-tests.js
// Expected dates are worked out by hand.
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = require('./review.js'), S = require('./storage.js'), G = require('./gamification.js');
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL: ' + n + (x ? '  ' + x : '')); } };
const same = (n, got, want) => t(n, JSON.stringify(got) === JSON.stringify(want), 'got ' + JSON.stringify(got) + ', expected ' + JSON.stringify(want));
const state = r => [r.box, r.due, r.status];

// ---------- rules ----------
same('intervals', R.INTERVALS, [1, 3, 7, 14, 30]);
same('known from level 4 (14 days)', [R.KNOWN, R.INTERVALS[R.KNOWN - 1]], [4, 14]);
same('blank card', state(R.blank()), [0, null, 'new']);

// Climb the levels, answering each time on the due date
let c = R.review(R.blank(), true, '2026-01-01');
same('1st correct: 1 day', state(c), [1, '2026-01-02', 'learning']);
c = R.review(c, true, '2026-01-02');
same('2nd correct: 3 days', state(c), [2, '2026-01-05', 'learning']);
c = R.review(c, true, '2026-01-05');
same('3rd correct: 7 days, not known yet', state(c), [3, '2026-01-12', 'learning']);
c = R.review(c, true, '2026-01-12');
same('4th correct: 14 days, known', state(c), [4, '2026-01-26', 'known']);
c = R.review(c, true, '2026-01-26');
same('5th correct: 30 days', state(c), [5, '2026-02-25', 'known']);
c = R.review(c, true, '2026-02-25');
same('stays at the top level', state(c), [5, '2026-03-27', 'known']);
same('counts and last date', [c.seen, c.correct, c.last], [6, 6, '2026-02-25']);

let w = R.review(c, false, '2026-03-27');
same('wrong goes back to the first level', state(w), [1, '2026-03-28', 'learning']);
same('wrong counts as seen only', [w.seen, w.correct], [7, 6]);
same('wrong before the due date also resets', state(R.review(c, false, '2026-03-01')), [1, '2026-03-02', 'learning']);
same('wrong on a new card', state(R.review(R.blank(), false, '2026-01-01')), [1, '2026-01-02', 'learning']);

// Cramming
let e = R.review(R.blank(), true, '2026-01-01');
for (let i = 0; i < 10; i++) e = R.review(e, true, '2026-01-01');
same('repeats on the same day do not move the card', state(e), [1, '2026-01-02', 'learning']);
same('but they are counted', [e.seen, e.correct], [11, 11]);
same('a late answer moves up one level from today', state(R.review(e, true, '2026-01-20')), [2, '2026-01-23', 'learning']);
const before = R.blank(); R.review(before, true, '2026-01-01');
same('review does not change its input', before, R.blank());

// Calendar dates
same('month end', R.review(R.blank(), true, '2026-01-31').due, '2026-02-01');
same('year end', R.review(R.blank(), true, '2026-12-31').due, '2027-01-01');
same('leap day', R.review(R.blank(), true, '2028-02-28').due, '2028-02-29');
same('14 days across a clock change', R.review({ box: 3, due: '2026-03-01' }, true, '2026-03-01').due, '2026-03-15');
const d = new Date();
same('today is the local calendar date', R.review(R.blank(), true).last,
  d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'));

// Due and queue
t('new card is not due', !R.isDue(R.blank(), '2026-01-01'));
t('not due the day before', !R.isDue({ box: 2, due: '2026-01-05' }, '2026-01-04'));
t('due on the day', R.isDue({ box: 2, due: '2026-01-05' }, '2026-01-05'));
const recs = { a: { box: 1, due: '2026-01-09' }, b: { box: 2, due: '2026-01-03' }, c: { box: 3, due: '2026-02-01' } };
same('queue: oldest due first, then new in order', R.queue(['a', 'b', 'c', 'd', 'e', 'f'], recs, '2026-01-10', 2), ['b', 'a', 'd', 'e']);
same('queue without new cards', R.queue(['a', 'b', 'c', 'd'], recs, '2026-01-10'), ['b', 'a']);
same('queue ignores inherited names', R.queue(['constructor'], {}, '2026-01-10', 1), ['constructor']);

// Bad saved values
same('junk becomes a blank card', R.normalize('x'), R.blank());
same('values are repaired', R.normalize({ box: 99, due: 'soon', seen: 2, correct: 5, last: 3, status: 'new', bookmarked: 'yes' }),
  { box: 5, due: null, seen: 2, correct: 2, last: null, status: 'known', bookmarked: false });
same('bookmark is kept on a new card', R.normalize({ bookmarked: true }), Object.assign(R.blank(), { bookmarked: true }));

// ---------- saved data ----------
const KEY = 'nyanhongo:data', OLD_KEY = 'nekonihongo:data';
let store = {};
global.localStorage = { getItem: k => k in store ? store[k] : null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
console.warn = () => {};
const v1Text = fs.readFileSync(path.join(__dirname, 'fixtures', 'progress-v1.json'), 'utf8');
const v1 = JSON.parse(v1Text);
const KEPT = ['profile', 'xp', 'xpLog', 'claimed', 'streak', 'activity', 'modules', 'particles', 'verbs', 'lastModule'];
const keeps = (label, got) => KEPT.forEach(k => same(label + ' keeps ' + k, got[k], v1[k]));

same('fixture is version 1', v1.version, 1);
store[KEY] = v1Text;
const loaded = S.loadUserData();
keeps('v1 load', loaded);
same('v1 load upgrades to 2', [loaded.version, loaded.kanji, loaded.vocab, loaded.daily], [2, {}, {}, null]);
same('v1 save is backed up as it was', store[KEY + ':backup-v1'], v1Text);

const imported = S.importProgress(v1Text);
t('v1 file imports', imported.ok);
keeps('v1 import', imported.data);

loaded.kanji['日'] = R.review(R.blank(), true, '2026-01-01');
S.saveUserData(loaded);
same('records survive save and load', S.loadUserData().kanji['日'], loaded.kanji['日']);
same('records survive export and import', S.importProgress(S.exportProgress(loaded)).data.kanji['日'], loaded.kanji['日']);
same('the backup is not overwritten', store[KEY + ':backup-v1'], v1Text);

const messy = S.importProgress(JSON.stringify(Object.assign({}, v1, { version: 2, kanji: { '日': { box: 2 }, '月': 'bad', '火': null }, vocab: [1], daily: 'x' }))).data;
same('bad records are dropped or repaired', [Object.keys(messy.kanji), messy.kanji['日'].status, messy.vocab, messy.daily], [['日'], 'learning', {}, null]);
const newer = S.importProgress(JSON.stringify(Object.assign({}, v1, { version: 3 })));
t('newer file is rejected', !newer.ok && /newer version/.test(newer.error));

store = { [KEY]: '{broken' };
same('unreadable data starts fresh', S.loadUserData().xp, 0);
same('and is backed up', store[KEY + ':backup-unreadable'], '{broken');
S.resetProgress();
same('reset removes the save and backups', Object.keys(store), []);

store = { [KEY]: v1Text };
global.localStorage.setItem = () => { throw new Error('full'); };
same('a failed backup still loads the data', S.loadUserData().xp, v1.xp);

// ---------- saved under the old app name ----------
global.localStorage.setItem = (k, v) => { store[k] = String(v); };
store = { [OLD_KEY]: v1Text };
const renamed = S.loadUserData();
keeps('old-name save', renamed);
same('it takes the new name', renamed.app, 'nyanhongo');
S.saveUserData(renamed);
same('and is saved under the new key, leaving the old one', [KEY in store, store[OLD_KEY] === v1Text], [true, true]);
store[KEY] = JSON.stringify(Object.assign({}, renamed, { xp: 999 }));
same('the new save wins over the old one', S.loadUserData().xp, 999);
S.resetProgress();
same('reset removes old and new saves', Object.keys(store), []);
t('new export files import', S.importProgress(S.exportProgress(renamed)).ok);
t('other files are refused', !S.importProgress(JSON.stringify(Object.assign({}, v1, { app: 'other' }))).ok);

// ---------- browser load order (no require) ----------
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const order = [...html.matchAll(/<script src="js\/(storage|gamification|review)\.js">/g)].map(m => m[1]);
same('index.html loads review.js after gamification.js', order, ['storage', 'gamification', 'review']);
const ctx = { console, localStorage: { getItem: () => v1Text.replace('"kanji": {}', '"kanji": {"日": {"box": 4}}'), setItem() {}, removeItem() {} } };
ctx.window = ctx; vm.createContext(ctx);
order.forEach(f => vm.runInContext(fs.readFileSync(path.join(__dirname, f + '.js'), 'utf8'), ctx));
same('works as plain browser scripts', ctx.NekoStorage.loadUserData().kanji['日'].status, 'known');

console.log((fail ? fail + ' FAILED, ' : 'ALL PASSED: ') + pass + ' checks passed');
if (fail) process.exitCode = 1;
