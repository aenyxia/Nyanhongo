// Login and register through Supabase Auth. No DOM code. Check with: node js/auth-tests.js
(function () {
  const SESSION_KEY = 'nyanhongo:session';

  // A secret or service_role key gives full database access and must never be in a web page.
  function isSecretKey(key) {
    if (key.startsWith('sb_secret_')) return true;
    try { return JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role === 'service_role'; }
    catch (e) { return false; }
  }

  function createAuth(opts) {
    const url = String(opts.url || '').trim().replace(/\/+$/, '');
    const key = String(opts.key || '').trim();
    const fetchFn = opts.fetch, store = opts.storage;
    const now = opts.now || (() => Math.floor(Date.now() / 1000));

    const problem = !url || !key ? 'missing' : isSecretKey(key) ? 'secret' : !/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)(:|$))/.test(url) ? 'url' : null;

    function session() {
      try { const s = JSON.parse(store.getItem(SESSION_KEY)); return s && s.access_token && s.user ? s : null; }
      catch (e) { return null; }
    }
    function keep(body) {
      const s = { access_token: body.access_token, refresh_token: body.refresh_token,
        expires_at: body.expires_at || now() + (body.expires_in || 3600), user: { id: body.user.id, email: body.user.email } };
      try { store.setItem(SESSION_KEY, JSON.stringify(s)); }
      catch (e) { /* storage blocked: the login lasts until the request is over */ }
      return s;
    }
    const clear = () => { try { store.removeItem(SESSION_KEY); } catch (e) { /* nothing to remove */ } };

    async function post(path, body, token) {
      if (problem) return { ok: false, error: 'Login is not set up yet.' };
      const headers = { apikey: key, 'Content-Type': 'application/json' };
      if (token) headers.Authorization = 'Bearer ' + token;
      let res, json = {};
      try { res = await fetchFn(url + '/auth/v1/' + path, { method: 'POST', headers, body: JSON.stringify(body || {}) }); }
      catch (e) { return { ok: false, status: 0, error: 'Could not reach the server. Check your internet connection.' }; }
      try { json = await res.json(); } catch (e) { /* logout answers with no body */ }
      if (res.ok) return { ok: true, body: json };
      return { ok: false, status: res.status, error: json.msg || json.error_description || json.message || 'Request failed (' + res.status + ').' };
    }

    async function signUp(email, password) {
      const r = await post('signup', { email, password });
      if (!r.ok) return r;
      if (r.body.access_token) { keep(r.body); return { ok: true, loggedIn: true }; }
      return { ok: true, loggedIn: false }; // "Confirm email" is on
    }
    async function signIn(email, password) {
      const r = await post('token?grant_type=password', { email, password });
      if (!r.ok) return r;
      keep(r.body);
      return { ok: true };
    }
    // On page load: renew an expired login. Offline keeps the old session for next time.
    async function restore() {
      const s = session();
      if (!s || problem || s.expires_at - 60 > now()) return s;
      const r = await post('token?grant_type=refresh_token', { refresh_token: s.refresh_token });
      if (r.ok) return keep(r.body);
      if (r.status >= 400 && r.status < 500 && r.status !== 429) { clear(); return null; }
      return s;
    }
    // Logs out on this device even if the server cannot be reached.
    async function signOut() {
      const s = session();
      clear();
      if (s) await post('logout?scope=local', {}, s.access_token);
    }

    return { problem, user: () => { const s = session(); return s && !problem ? s.user : null; }, signUp, signIn, signOut, restore };
  }

  const api = { createAuth, SESSION_KEY };
  if (typeof window !== 'undefined') window.NekoAuth = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
