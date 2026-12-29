// Login logic checks with a fake server. Run with:  node js/auth-tests.js
const A = require('./auth.js');
let pass = 0, fail = 0;
const t = (n, ok) => { if (ok) pass++; else { fail++; console.log('FAIL: ' + n); } };

const memory = () => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: k => { delete m[k]; } }; };
const reply = (status, body) => ({ ok: status < 300, status, json: async () => body });
const tokens = n => ({ access_token: 'a' + n, refresh_token: 'r' + n, expires_in: 3600, user: { id: 'u1', email: 'neko@example.com' } });

function setup(answers, extra) {
  const calls = [], storage = memory();
  let clock = 1000;
  const auth = A.createAuth(Object.assign({ url: 'https://x.supabase.co/', key: 'sb_publishable_test', storage, now: () => clock,
    fetch: async (u, o) => { calls.push({ u, o }); const next = answers.shift(); if (next instanceof Error) throw next; return next; } }, extra));
  return { auth, calls, storage, wait: s => { clock += s; } };
}
const jwt = role => 'x.' + Buffer.from(JSON.stringify({ role })).toString('base64url') + '.y';

(async () => {
  t('no settings', setup([], { url: '', key: '' }).auth.problem === 'missing');
  t('secret key refused', setup([], { key: 'sb_secret_abc' }).auth.problem === 'secret');
  t('service_role key refused', setup([], { key: jwt('service_role') }).auth.problem === 'secret');
  t('anon key accepted', setup([], { key: jwt('anon') }).auth.problem === null);
  t('bad URL', setup([], { url: 'x.supabase.co' }).auth.problem === 'url');
  t('plain http refused', setup([], { url: 'http://x.supabase.co' }).auth.problem === 'url');
  t('look-alike localhost refused', setup([], { url: 'http://localhost.evil.example' }).auth.problem === 'url');
  t('local development allowed', setup([], { url: 'http://localhost:54321' }).auth.problem === null);
  const off = setup([], { key: 'sb_secret_abc' });
  t('refused key is never sent', !(await off.auth.signIn('a@b.co', 'pw')).ok && off.calls.length === 0);

  let s = setup([reply(200, tokens(1))]);
  t('login works', (await s.auth.signIn('neko@example.com', 'secret1')).ok && s.auth.user().email === 'neko@example.com');
  t('login address', s.calls[0].u === 'https://x.supabase.co/auth/v1/token?grant_type=password');
  t('key header, no bearer', s.calls[0].o.headers.apikey === 'sb_publishable_test' && !s.calls[0].o.headers.Authorization);
  t('password is not stored', !s.storage.getItem(A.SESSION_KEY).includes('secret1'));

  s = setup([reply(400, { msg: 'Invalid login credentials' })]);
  const bad = await s.auth.signIn('a@b.co', 'nope');
  t('wrong password', !bad.ok && bad.error === 'Invalid login credentials' && s.auth.user() === null);

  s = setup([reply(200, { id: 'u1', email: 'a@b.co' })]);
  const conf = await s.auth.signUp('a@b.co', 'secret1');
  t('register needing confirmation', conf.ok && !conf.loggedIn && s.auth.user() === null);
  s = setup([reply(200, tokens(1))]);
  t('register with instant login', (await s.auth.signUp('a@b.co', 'secret1')).loggedIn && s.auth.user() !== null);

  s = setup([new Error('offline')]);
  t('offline login', /reach the server/.test((await s.auth.signIn('a@b.co', 'pw')).error));

  s = setup([reply(200, tokens(1)), reply(200, tokens(2))]);
  await s.auth.signIn('a@b.co', 'pw');
  await s.auth.restore();
  t('fresh login is not renewed', s.calls.length === 1);
  s.wait(4000);
  t('expired login is renewed', (await s.auth.restore()).access_token === 'a2');

  s = setup([reply(200, tokens(1)), new Error('offline'), reply(400, { msg: 'Refresh token revoked' })]);
  await s.auth.signIn('a@b.co', 'pw'); s.wait(4000);
  t('offline renewal keeps the login', (await s.auth.restore()) !== null && s.auth.user() !== null);
  t('rejected renewal logs out', (await s.auth.restore()) === null && s.auth.user() === null);

  s = setup([reply(200, tokens(1)), new Error('offline')]);
  await s.auth.signIn('a@b.co', 'pw');
  await s.auth.signOut();
  t('logout works offline', s.auth.user() === null && s.calls[1].o.headers.Authorization === 'Bearer a1');

  console.log((fail ? fail + ' FAILED, ' : 'ALL PASSED: ') + pass + ' checks passed');
  if (fail) process.exitCode = 1;
})();
