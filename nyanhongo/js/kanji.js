// Kanji tab UI. Content: kanji-data.js. Scheduling: review.js. Sessions: quiz-engine.js. Saved records: data.kanji.
// Each card asks for the kanji's meaning, or for a reading in kana (four choices). Only an answer changes saved progress; looking at a card does not.
(function () {
  const K = NekoKanjiData.kanji, R = NekoReview, G = NekoGame;
  const E = s => NekoApp.esc(s), D = () => NekoApp.data();
  const byId = id => K.find(k => k.id === id);
  const LEVELS = [['all', 'All levels'], [5, 'N5'], [4, 'N4'], [3, 'N3 business & IT']];
  const STATUSES = [['all', 'All'], ['due', 'Due'], ['new', 'New'], ['learning', 'Learning'], ['known', 'Known']];
  let st = { screen: 'home', level: 'all', status: 'all', query: '', id: null, quiz: null };

  const rec = id => R.normalize(D().kanji[id]);
  const kanaChoices = () => D().profile.kanjiChoices === 'kana';
  const inLevel = () => K.filter(k => st.level === 'all' || k.level === st.level);
  const dueIds = () => R.queue(inLevel().map(k => k.id), D().kanji, G.dateKey());
  const newIds = () => inLevel().filter(k => rec(k.id).box === 0).map(k => k.id);

  // Search by kanji, word, reading or meaning. Katakana and hiragana match each other.
  const fold = s => String(s).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).trim();
  const matches = (k, q) => [k.id, k.word.jp, k.word.kana].concat(k.on, k.kun, k.meanings).some(x => fold(x).includes(q));

  const show = () => { NekoApp.render(); window.scrollTo(0, 0); focus(); };
  // Focus the first choice, or "Next" once answered.
  const focus = () => { const el = document.querySelector('#kjNext') || document.querySelector('#kjQuiz .opt'); if (el) el.focus({ preventScroll: true }); };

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
    return `<div class="panel"><h2>Kanji cards</h2><p class="note">Pick the ${kanaChoices() ? 'reading' : 'meaning'} of each kanji from four choices. A card is "known" once it reaches the 14-day review level. Just looking at cards changes nothing.</p>
        <div class="row kj-levels" role="group" aria-label="Answer choices"><b>Answer choices:</b>${[['en', 'English meaning'], ['kana', 'Hiragana / katakana']].map(([v, l]) => {
          const on = (v === 'kana') === kanaChoices();
          return `<button class="chip-btn ${on ? 'on' : ''}" data-kj="choices" data-v="${v}" aria-pressed="${on}">${l}</button>`; }).join('')}</div>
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
    const z = st.quiz, s = z.s, q = s.questions[s.index], k = byId(q.id), n = s.questions.length, a = z.answered;
    const pct = Math.round((s.index + (a ? 1 : 0)) / n * 100);
    const opts = q.options.map((o, i) => `<button class="opt ${a ? (o === q.answer ? 'right' : o === a.response ? 'wrong' : '') : ''}" data-kj="pick" data-i="${i}" ${a ? 'disabled' : ''}><b>${i + 1}</b><span class="${z.kana ? 'jp' : ''}">${E(o)}</span></button>`).join('');
    const fb = a ? `<div class="fb kj-fb ${a.correct ? 'ok' : 'no'}" role="status"><b>${a.correct ? 'Correct!' : 'Not quite.'}</b>${facts(k)}</div>
      <button class="btn primary" id="kjNext" data-kj="next">${s.index + 1 < n ? 'Next card' : 'See results'}</button>` : '';
    return `<div class="panel g-quiz" id="kjQuiz"><div class="row" style="justify-content:space-between"><b>Card ${s.index + 1} of ${n}</b><span class="tag">N${k.level}</span></div>
      <div class="mini-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <div class="kj-ask"><div class="jp kj-big">${k.id}</div><div class="note">${z.kana ? 'How can this kanji be read?' : 'What does this kanji mean?'}</div></div>
      <div class="opts">${opts}</div>${fb}<div class="row" style="margin-top:12px"><button class="btn ghost" data-kj="back">Quit</button></div></div>`;
  }
  function resultHTML() {
    const z = st.quiz, r = NekoQuiz.summary(z.s);
    const miss = r.mistakes.map(m => { const k = byId(m.q.id); return `<div class="fb no"><b class="jp p-big">${k.id}</b> ${E(k.meanings.join(', '))}<div class="jp">${E(k.on.concat(k.kun).join('、'))}</div></div>`; }).join('');
    return `<div class="panel g-result"><h2>${r.pct >= 80 ? 'Great work!' : r.pct >= 50 ? 'Nice try!' : 'Keep practicing!'}</h2><div class="g-score">${r.correct} / ${r.total}</div>
      <div class="row"><span class="chip"><small>Correct</small>${r.correct}</span><span class="chip"><small>Incorrect</small>${r.wrong}</span><span class="chip"><small>XP earned</small>+${z.xp}</span></div>
      ${z.xp === 0 ? '<p class="note">No new XP: each card and each session type pays XP once per day.</p>' : ''}
      ${miss ? `<h3 style="margin-top:20px">See these again tomorrow</h3>${miss}` : '<p>No mistakes. Perfect!</p>'}
      <div class="row" style="margin-top:18px"><button class="btn primary" data-kj="retry">Practice these again</button><button class="btn ghost" data-kj="back">Back to kanji</button></div></div>`;
  }
  const view = () => st.screen === 'quiz' ? quizHTML() : st.screen === 'result' ? resultHTML() : st.screen === 'detail' ? detailHTML() : homeHTML();

  // ---------- review flow ----------
  // The right meaning plus three from other kanji of the same level that share no meaning with this one.
  function question(id) {
    const k = byId(id), answer = k.meanings[0];
    const others = K.filter(x => x.level === k.level && !x.meanings.some(m => k.meanings.includes(m))).map(x => x.meanings[0]);
    return { id, kind: 'mc', answer, options: [answer].concat(NekoQuiz.shuffle([...new Set(others)]).slice(0, 3)) };
  }
  // One of the kanji's readings plus three from other kanji of the same level. On readings are written in
  // katakana and kun in hiragana, so all four use the same script and the script can't give the answer away.
  function readingQuestion(id) {
    const k = byId(id), answer = NekoQuiz.shuffle(k.on.concat(k.kun))[0], type = k.on.includes(answer) ? 'on' : 'kun';
    const taken = new Set(k.on.concat(k.kun).map(fold));
    const others = K.filter(x => x.level === k.level).flatMap(x => x[type]).filter(r => !taken.has(fold(r)));
    return { id, kind: 'mc', answer, options: [answer].concat(NekoQuiz.shuffle([...new Set(others)]).slice(0, 3)) };
  }
  function start(mode, ids) {
    if (!ids.length) return NekoApp.toast('Nothing to review here yet.', 'err');
    const kana = kanaChoices();
    st.quiz = { mode, ids, kana, s: NekoQuiz.createSession(ids.map(kana ? readingQuestion : question), { keepOrder: true }), answered: null, xpStart: D().xp, xp: 0, done: false };
    st.screen = 'quiz'; show();
  }
  function answer(resp) {
    const z = st.quiz;
    if (!z || z.answered || z.done) return;
    const q = z.s.questions[z.s.index], ok = NekoQuiz.evaluate(q, resp);
    NekoQuiz.record(z.s, q, resp, ok);
    z.answered = { response: resp, correct: ok };
    NekoApp.mutate(() => {
      const d = D(), today = G.dateKey();
      d.kanji[q.id] = R.review(d.kanji[q.id], ok, today);
      if (ok) G.awardOnce(d, 'kq:' + q.id + ':' + today, G.CONFIG.rewards.kanji, 'Kanji card'); // once per card per day
      G.recordAnswer(d, 'kanji', ok, false);
    });
    focus();
  }
  function next() {
    const z = st.quiz;
    if (!z || !z.answered) return;
    if (z.s.index + 1 < z.s.questions.length) { z.s.index++; z.answered = null; return show(); }
    if (z.done) return;
    z.done = true; st.screen = 'result';
    NekoApp.mutate(() => {
      const d = D();
      if (z.mode === 'due' || z.mode === 'new') { // a single card or a repeat is not a session
        G.awardOnce(d, 'ksess:' + z.mode + ':' + G.dateKey(), G.CONFIG.rewards.session, 'Kanji session: ' + z.mode); // once per mode per day
        G.recordSession(d, 'kanji', false);
      }
      z.xp = d.xp - z.xpStart;
    });
    window.scrollTo(0, 0);
  }

  // ---------- events ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-kj]');
    if (!b || b.disabled) return;
    const n = D().profile.sessionLength;
    switch (b.dataset.kj) {
      case 'level': st.level = b.dataset.v === 'all' ? 'all' : Number(b.dataset.v); return NekoApp.render();
      case 'status': st.status = b.dataset.v; return NekoApp.render();
      case 'choices': return NekoApp.mutate(() => { D().profile.kanjiChoices = b.dataset.v === 'kana' ? 'kana' : 'en'; });
      case 'open': st.id = b.dataset.id; st.screen = 'detail'; return show();
      case 'back': st.screen = 'home'; return show();
      case 'due': return start('due', dueIds().slice(0, n));
      case 'new': return start('new', newIds().slice(0, n));
      case 'one': return start('one', [st.id]);
      case 'retry': return start('retry', st.quiz.ids);
      case 'pick': return answer(st.quiz.s.questions[st.quiz.s.index].options[Number(b.dataset.i)]);
      case 'next': return next();
    }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'kjSearch') { st.query = e.target.value; document.getElementById('kjList').innerHTML = listHTML(); }
  });
  document.addEventListener('keydown', e => { // keys 1-4 pick a choice
    if (!document.getElementById('kjQuiz') || e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    const z = st.quiz, i = '1234'.indexOf(e.key);
    if (e.key.length === 1 && i >= 0 && !z.answered) answer(z.s.questions[z.s.index].options[i]);
  });

  window.NekoKanji = { view };
})();
