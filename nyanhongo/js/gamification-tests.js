// Reward tests. Run with:  node js/gamification-tests.js
const G = require('./gamification.js');
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL: ' + n); } };
const data = { claimed: { 'goal:2026-01-01': true, 'pq:p_01:2026-02-27': true, 'daily:2026-02-28': true, 'gq:omou_1:2026-03-30': true, 'first-time': true } };
G.pruneClaimed(data, '2026-03-30'); // 30 days before is 2026-02-28
t('keys older than 30 days are dropped', !('goal:2026-01-01' in data.claimed) && !('pq:p_01:2026-02-27' in data.claimed));
t('the last 30 days are kept', data.claimed['daily:2026-02-28'] && data.claimed['gq:omou_1:2026-03-30']);
t('keys without a date are kept', data.claimed['first-time']);
console.log((fail ? fail + ' FAILED, ' : 'ALL PASSED: ') + pass + ' checks passed');
if (fail) process.exitCode = 1;
