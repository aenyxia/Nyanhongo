// Account tab: register, log in, log out. The server calls live in auth.js.
(function () {
  const E = s => NekoApp.esc(s);
  let storage;
  try { storage = window.localStorage; } catch (e) { storage = { getItem: () => null, setItem() {}, removeItem() {} }; }
  const auth = NekoAuth.createAuth({ url: NekoConfig.supabaseUrl, key: NekoConfig.supabaseKey, storage, fetch: (u, o) => fetch(u, o) });

  let st = { mode: 'login', email: '', busy: false, error: '', info: '' };
  // Only redraw while the form is on screen, so a slow reply never interrupts a quiz.
  const redraw = () => { if (document.getElementById('account')) NekoApp.render(); };

  const SETUP = {
    missing: 'Login is not set up yet. Add your Supabase project URL and publishable key to js/config.js (see SUPABASE.md).',
    url: 'The Supabase URL in js/config.js must start with https://',
    secret: 'js/config.js contains a SECRET key, so login is switched off. Replace it with the publishable key, and revoke that secret key in Supabase.'
  };

  function view() {
    const user = auth.user();
    let inner;
    if (auth.problem) inner = `<p class="note">${E(SETUP[auth.problem])}</p>`;
    else if (user) {
      inner = `<p>Logged in as <b>${E(user.email)}</b></p>
        <p class="note">Your study progress is still saved only in this browser. It is not yet synced to your account.</p>
        <button class="btn ghost" data-au="logout">Log out</button>`;
    } else {
      const reg = st.mode === 'register';
      const tab = (m, label) => `<button type="button" class="chip-btn ${st.mode === m ? 'on' : ''}" data-au="mode" data-v="${m}">${label}</button>`;
      inner = `<div class="row" style="margin-bottom:16px">${tab('login', 'Log in')}${tab('register', 'Register')}</div>
        <form id="auForm">
          <label class="field">Email<input type="email" id="auEmail" required autocomplete="email" value="${E(st.email)}"></label>
          <label class="field">Password<input type="password" id="auPass" required ${reg ? 'minlength="8"' : ''} autocomplete="${reg ? 'new-password' : 'current-password'}"></label>
          ${reg ? '<label class="field">Repeat password<input type="password" id="auPass2" required minlength="8" autocomplete="new-password"></label>' : ''}
          <button class="btn primary" type="submit" ${st.busy ? 'disabled' : ''}>${st.busy ? 'Please wait…' : reg ? 'Create account' : 'Log in'}</button>
        </form>`;
    }
    const msg = (st.error ? `<div class="fb no" role="alert">${E(st.error)}</div>` : '') + (st.info ? `<div class="fb ok" role="status">${E(st.info)}</div>` : '');
    const title = user ? 'Account' : st.mode === 'register' ? 'Create your account' : 'Welcome back';
    return `<div class="panel" id="account" style="max-width:460px"><h2 style="margin-bottom:12px">${title}</h2>${inner}${msg}</div>`;
  }

  // The first screen for anyone who is not logged in: what the app offers, and the form.
  function landing(themeSwitch) {
    const count = list => list.length;
    const features = [
      ['文', 'Grammar', count(NekoGrammarData.lessons) + ' patterns with examples and quizzes'],
      ['は', 'Particles', count(NekoParticleData.questions) + ' questions, each one explained'],
      ['動', 'Verb Lab', 'Practise conjugating verbs'],
      ['漢', 'Kanji', count(NekoKanjiData.kanji) + ' cards with spaced review'],
      ['語', 'Vocabulary', count(NekoVocabData.words) + ' everyday words by topic'],
      ['毎', 'Daily Challenge', 'Ten mixed questions every day']
    ].map(([jp, name, desc]) => `<li><span class="ic jp" aria-hidden="true">${jp}</span><div><b>${name}</b><span>${desc}</span></div></li>`).join('');
    return `<div class="land">
      <section class="land-hero"><img src="images/logo.png" alt="NyanHongo">
        <h1>Learn Japanese, a little every day</h1>
        <p>Friendly practice for grammar, particles, verbs, kanji and words. Create a free account to start.</p>
        <ul>${features}</ul></section>
      <section class="land-side">${themeSwitch}${view()}</section></div>`;
  }

  async function submit() {
    if (st.busy) return;
    const reg = st.mode === 'register';
    const email = document.getElementById('auEmail').value.trim();
    const pass = document.getElementById('auPass').value;
    st.email = email; st.error = ''; st.info = '';
    if (reg && pass !== document.getElementById('auPass2').value) { st.error = 'The two passwords are different.'; return redraw(); }
    st.busy = true; redraw();
    const r = reg ? await auth.signUp(email, pass) : await auth.signIn(email, pass);
    st.busy = false;
    if (!r.ok) st.error = r.error;
    else if (reg && !r.loggedIn) { st.mode = 'login'; st.info = 'Check your email and open the confirmation link, then log in here.'; }
    else NekoApp.toast(reg ? 'Account created' : 'Logged in', 'win');
    redraw();
  }

  document.addEventListener('submit', e => {
    if (e.target.id !== 'auForm') return;
    e.preventDefault();
    submit();
  });
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-au]');
    if (!b) return;
    st.error = ''; st.info = '';
    if (b.dataset.au === 'mode') {
      const typed = document.getElementById('auEmail');
      if (typed) st.email = typed.value;
      st.mode = b.dataset.v; return redraw();
    }
    await auth.signOut();
    location.reload(); // back to the landing page, with nothing left over from the last visit
  });

  // The email confirmation link comes back with tokens in the address. Remove them and ask for a login.
  if (/(^#|&)(access_token|error_description)=/.test(location.hash)) {
    const failed = location.hash.includes('error_description=');
    history.replaceState(null, '', location.pathname + location.search);
    // Fixed wording: text taken from the address could be anything a link's author chose.
    NekoApp.toast(failed ? 'That link did not work. Try logging in, or register again.' : 'Email confirmed. You can log in now.', failed ? 'err' : 'win');
  }
  window.NekoAccount = { view, landing, user: auth.user };
  NekoApp.render();
  // An expired login that the server rejects goes back to the landing page.
  const wasLoggedIn = !!auth.user();
  auth.restore().then(() => { if (wasLoggedIn && !auth.user()) location.reload(); });
})();
