// Untrusted progress data must come out with safe types. Run with:  node js/security-tests.js
const S = require('./storage.js');
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL: ' + n); } };
const bad = '<img src=x onerror=alert(1)>';
const file = JSON.stringify({ app: 'nyanhongo', version: 2, xp: 5, activity: { '2026-01-01': { questions: bad, xp: bad }, [bad]: {} },
  profile: { name: 'N'.repeat(500), dailyGoal: bad, sessionLength: 1e9, furigana: bad },
  streak: { current: bad, best: bad, lastDate: bad }, modules: { grammar: { answered: bad, sessions: -4 } },
  particles: { stats: { x: { seen: bad } }, mistakes: { q: { count: bad, last: bad } } }, xpLog: [bad, { amount: bad }],
  daily: { date: bad, ids: [bad] }, lastModule: bad, extra: bad }).replace('"extra"', '"__proto__":{"polluted":true},"extra"');

const r = S.importProgress(file);
t('the file still imports', r.ok);
const d = r.data;
const strings = [];
(function walk(v, key) {
  if (typeof v === 'string') strings.push([key, v]);
  else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, k));
})(d, '');
t('HTML survives only in free text that is escaped when drawn', strings.every(([k, v]) => !v.includes('<') || ['name', 'id', 'reason', 'date'].includes(k)));
t('counts are numbers', [d.streak.current, d.streak.best, d.modules.grammar.answered, d.modules.grammar.sessions,
  d.activity['2026-01-01'].questions, d.particles.stats.x.seen].every(n => n === 0));
t('settings are in range', d.profile.dailyGoal === 50 && d.profile.sessionLength === 50 && d.profile.furigana === true && d.profile.name.length === 24);
t('bad dates, sets and modules are dropped', d.streak.lastDate === null && d.daily === null && d.lastModule === null && Object.keys(d.activity).length === 1);
t('unknown fields and prototype keys are dropped', !('extra' in d) && d.polluted === undefined && ({}).polluted === undefined);

const themed = theme => S.importProgress(JSON.stringify({ app: 'nyanhongo', version: 2, xp: 0, activity: {}, profile: { theme } })).data.profile.theme;
t('only a real theme is kept', themed('dark') === 'dark' && themed('light') === 'light' && themed(bad) === undefined);

console.log((fail ? fail + ' FAILED, ' : 'ALL PASSED: ') + pass + ' checks passed');
if (fail) process.exitCode = 1;
