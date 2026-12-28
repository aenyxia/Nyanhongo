// Kanji tab UI. Content: kanji-data.js. Scheduling: review.js. Sessions: quiz-engine.js. Saved records: data.kanji.
// Only grading a card ("Again" / "Got it") changes saved progress. Opening or flipping a card does not.
(function () {
  const K = NekoKanjiData.kanji, R = NekoReview, G = NekoGame;
  const E = s => NekoApp.esc(s), D = () => NekoApp.data();
  const byId = id => K.find(k => k.id === id);
  const LEVELS = [['all', 'All levels'], [5, 'N5'], [4, 'N4']];
  const STATUSES = [['all', 'All'], ['due', 'Due'], ['new', 'New'], ['learning', 'Learning'], ['known', 'Known']];
  let st = { screen: 'home', level: 'all', status: 'all', query: '', id: null, quiz: null };

  const rec = id => R.normalize(D().kanji[id]);
  const inLevel = () => K.filter(k => st.level === 'all' || k.level === st.level);
  const dueIds = () => R.queue(inLevel().map(k => k.id), D().kanji, G.dateKey());
  const newIds = () => inLevel().filter(k => rec(k.id).box === 0).map(k => k.id);

  // Search by kanji, word, reading or meaning. Katakana and hiragana match each other.
  const fold = s => String(s).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).trim();
  const matches = (k, q) => [k.id, k.word.jp, k.word.kana].concat(k.on, k.kun, k.meanings).some(x => fold(x).includes(q));

  const show = () => { NekoApp.render(); window.scrollTo(0, 0); focus(); };
  // Front: focus "Show answer". Back: focus the card itself, so a second Enter can't grade by accident.
  const focus = () => { const el = document.querySelector('#kjShow') || document.querySelector('#kjCard'); if (el) el.focus({ preventScroll: true }); };

  // ---------- pieces ----------
  const ruby = w => D().profile.furigana ? `<ruby>${E(w.jp)}<rt>${E(w.kana)}</rt></ruby>` : E(w.jp);
  function facts(k) {
    const list = a => a.length ? E(a.join('、')) : '–';
    return `<div class="kj-meaning">${E(k.meanings.join(', '))}</div>
      <dl class="kj-readings"><dt>On</dt><dd class="jp">${list(k.on)}</dd><dt>Kun</dt><dd class="jp">${list(k.kun)}</dd></dl>
      <div class="kj-ex"><div class="jp kj-word">${ruby(k.word)}</div><div>${E(k.word.en)}</div></div>
      <div class="kj-ex"><div class="jp g-jp">${E(k.sentence.jp)}</div>${D().profile.furigana ? `<div class="jp note">${E(k.sentence.kana)}</div>` : ''}<div>${E(k.sentence.en)}</div></div>`;
  }
  const when = r => r.box === 0 ? 'Not started' : R.isDue(r) ? 'Due now' : 'Next review ' + r.due;

  // ---------- screens ----------
  function listHTML() {
    const q = fold(st.query);
    const items = inLevel().filter(k => {
      const r = rec(k.id);
      return (st.status === 'all' || (st.status === 'due' ? R.isDue(r) : r.status === st.status)) && (!q || matches(k, q));
    });
    if (!items.length) return '<p class="note">No kanji match. Try another word or filter.</p>';
    return '<div class="kj-grid">' + items.map(k => {
      const r = rec(k.id), state = R.isDue(r) ? 'due' : r.status;
      return `<button class="kj-tile ${state}" data-kj="open" data-id="${k.id}" aria-label="${E(k.id + ', ' + k.meanings[0] + ', ' + state)}">
        <span class="jp kj-char">${k.id}</span><span class="kj-gloss">${E(k.meanings[0])}</span><span class="kj-state">${state}</span></button>`;
    }).join('') + '</div>';
  }
  function homeHTML() {
    const all = inLevel(), due = dueIds(), fresh = newIds(), n = D().profile.sessionLength;
    const count = s => all.filter(k => rec(k.id).status === s).length;
    const chip = (group, v, label) => `<button class="chip-btn ${st[group] === v ? 'on' : ''}" data-kj="${group}" data-v="${v}" aria-pressed="${st[group] === v}">${label}</button>`;
    return `<div class="panel"><h2>Kanji cards</h2><p class="note">Flip a card, then say whether you knew it. A card is "known" once it reaches the 14-day review level. Just looking at cards changes nothing.</p>
        <div class="row kj-levels">${LEVELS.map(([v, l]) => chip('level', v, l)).join('')}</div>
        <div class="chips"><span class="chip"><small>Known</small>${count('known')} / ${all.length}</span><span class="chip"><small>Learning</small>${count('learning')}</span><span class="chip"><small>New</small>${fresh.length}</span><span class="chip"><small>Due</small>${due.length}</span></div></div>
      <div class="sec-title"><h2>Due for review</h2><span>${due.length} card${due.length === 1 ? '' : 's'}</span></div>
      <div class="panel">${due.length ? `<p class="jp kj-queue">${due.map(id => `<span>${id}</span>`).join('')}</p>` : '<p class="note">Nothing is due. Learn some new cards, or come back tomorrow.</p>'}
        <div class="row"><button class="btn primary" data-kj="due" ${due.length ? '' : 'disabled'}>Review due (${Math.min(due.length, n)})</button>
        <button class="btn ghost" data-kj="new" ${fresh.length ? '' : 'disabled'}>Learn new (${Math.min(fresh.length, n)})</button></div></div>
      <div class="sec-title"><h2>All cards</h2></div>
      <div class="panel"><input id="kjSearch" class="g-input" type="search" placeholder="Search kanji, reading or meaning" aria-label="Search kanji" value="${E(st.query)}">
        <div class="row kj-filters">${STATUSES.map(([v, l]) => chip('status', v, l)).join('')}</div><div id="kjList">${listHTML()}</div></div>`;
  }
  function detailHTML() {
    const k = byId(st.id), r = rec(k.id);
    return `<button class="btn ghost" data-kj="back">← Kanji cards</button>
      <div class="panel kj-detail"><span class="tag">N${k.level}</span><div class="jp kj-big">${k.id}</div>${facts(k)}
        <p class="note">${when(r)} · level ${r.box} of ${R.MAX} · answered ${r.seen} time${r.seen === 1 ? '' : 's'}</p>
        <button class="btn primary" data-kj="one">Review this card</button></div>`;
  }
  function quizHTML() {
    const z = st.quiz, s = z.s, k = byId(s.questions[s.index].id), n = s.questions.length;
    const face = z.flipped ? `<div class="kj-face back"><div class="jp kj-mid">${k.id}</div>${facts(k)}</div>`
      : `<div class="kj-face"><div class="jp kj-big">${k.id}</div><div class="note">Do you know its meaning and readings?</div></div>`;
    return `<div class="panel g-quiz"><div class="row" style="justify-content:space-between"><b>Card ${s.index + 1} of ${n}</b><span class="tag">N${k.level}</span></div>
      <div class="mini-bar" role="progressbar" aria-valuenow="${Math.round(s.index / n * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${s.index / n * 100}%"></i></div>
      <div id="kjCard" class="kj-card" data-kj="flip" tabindex="-1">${face}</div>
      <div class="row kj-actions">${z.flipped ? '<button class="btn danger" data-kj="again">Again</button><button class="btn primary" data-kj="good">Got it</button>'
        : '<button class="btn primary" id="kjShow" data-kj="flip">Show answer</button>'}<button class="btn ghost" data-kj="back">Quit</button></div>
      <p class="note kj-keys">${z.flipped ? 'Keys: 1 = Again, 2 = Got it' : 'Press Enter or tap the card to flip it'}</p></div>`;
  }
  function resultHTML() {
    const z = st.quiz, r = NekoQuiz.summary(z.s);
    const miss = r.mistakes.map(m => { const k = byId(m.q.id); return `<div class="fb no"><b class="jp p-big">${k.id}</b> ${E(k.meanings.join(', '))}<div class="jp">${E(k.on.concat(k.kun).join('、'))}</div></div>`; }).join('');
    return `<div class="panel g-result"><h2>${r.pct >= 80 ? 'Great work!' : r.pct >= 50 ? 'Nice try!' : 'Keep practicing!'}</h2><div class="g-score">${r.correct} / ${r.total}</div>
      <div class="row"><span class="chip"><small>Got it</small>${r.correct}</span><span class="chip"><small>Again</small>${r.wrong}</span><span class="chip"><small>XP earned</small>+${z.xp}</span></div>
      ${z.xp === 0 ? '<p class="note">No new XP: each card and each session type pays XP once per day.</p>' : ''}
      ${miss ? `<h3 style="margin-top:20px">See these again tomorrow</h3>${miss}` : '<p>You knew every card.</p>'}
      <div class="row" style="margin-top:18px"><button class="btn primary" data-kj="retry">Practice these again</button><button class="btn ghost" data-kj="back">Back to kanji</button></div></div>`;
  }
  const view = () => st.screen === 'quiz' ? quizHTML() : st.screen === 'result' ? resultHTML() : st.screen === 'detail' ? detailHTML() : homeHTML();

  // ---------- review flow ----------
  function start(mode, ids) {
    if (!ids.length) return NekoApp.toast('Nothing to review here yet.', 'err');
    const cards = ids.map(id => ({ id, kind: 'flip' }));
    st.quiz = { mode, ids, s: NekoQuiz.createSession(cards, { keepOrder: true }), flipped: false, xpStart: D().xp, xp: 0, done: false };
    st.screen = 'quiz'; show();
  }
  function grade(ok) {
    const z = st.quiz;
    if (!z || !z.flipped || z.done) return;
    const q = z.s.questions[z.s.index], last = z.s.index + 1 >= z.s.questions.length;
    NekoQuiz.record(z.s, q, ok, ok);
    z.flipped = false;
    if (last) { z.done = true; st.screen = 'result'; } else z.s.index++;
    NekoApp.mutate(() => {
      const d = D(), today = G.dateKey();
      d.kanji[q.id] = R.review(d.kanji[q.id], ok, today);
      if (ok) G.awardOnce(d, 'kq:' + q.id + ':' + today, G.CONFIG.rewards.kanji, 'Kanji card'); // once per card per day
      G.recordAnswer(d, 'kanji', ok, false);
      if (!last) return;
      if (z.mode === 'due' || z.mode === 'new') { // a single card or a repeat is not a session
        G.awardOnce(d, 'ksess:' + z.mode + ':' + today, G.CONFIG.rewards.session, 'Kanji session: ' + z.mode); // once per mode per day
        G.recordSession(d, 'kanji', false);
      }
      z.xp = d.xp - z.xpStart;
    });
    if (last) window.scrollTo(0, 0);
    focus();
  }
  const flip = () => { st.quiz.flipped = !st.quiz.flipped; NekoApp.render(); focus(); };

  // ---------- events ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-kj]');
    if (!b || b.disabled) return;
    const n = D().profile.sessionLength;
    switch (b.dataset.kj) {
      case 'level': st.level = b.dataset.v === 'all' ? 'all' : Number(b.dataset.v); return NekoApp.render();
      case 'status': st.status = b.dataset.v; return NekoApp.render();
      case 'open': st.id = b.dataset.id; st.screen = 'detail'; return show();
      case 'back': st.screen = 'home'; return show();
      case 'due': return start('due', dueIds().slice(0, n));
      case 'new': return start('new', newIds().slice(0, n));
      case 'one': return start('one', [st.id]);
      case 'retry': return start('retry', st.quiz.ids);
      case 'flip': return flip();
      case 'again': return grade(false);
      case 'good': return grade(true);
    }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'kjSearch') { st.query = e.target.value; document.getElementById('kjList').innerHTML = listHTML(); }
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('kjCard') || e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (e.target.id === 'kjCard' && !st.quiz.flipped && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return flip(); }
    if (st.quiz.flipped && (e.key === '1' || e.key === '2')) grade(e.key === '2');
  });

  window.NekoKanji = { view };
})();
