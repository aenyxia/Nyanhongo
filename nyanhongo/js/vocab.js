// Vocabulary tab UI. Content: vocab-data.js. Scheduling: review.js. Sessions: quiz-engine.js. Saved records: data.vocab.
// Only a graded answer changes review progress. Looking at, flipping or bookmarking a word does not.
(function () {
  const V = NekoVocabData, W = V.words, R = NekoReview, G = NekoGame, Q = NekoQuiz;
  const E = s => NekoApp.esc(s), D = () => NekoApp.data();
  const byId = id => W.find(w => w.id === id);
  const MODES = [
    ['flash', 'Flashcards', 'See the word, flip, and say whether you knew it.'],
    ['jpen', 'Japanese to English', 'Read the word and pick its meaning.'],
    ['enjp', 'English to Japanese', 'Read the meaning and pick the word.'],
    ['type', 'Type the reading', 'Type the kana reading of a word written in kanji.']
  ];
  const ALSO = { '明日|あした': ['あす'], '家|いえ': ['うち'] }; // other correct readings
  const hasKanji = w => /\p{Script=Han}/u.test(w.word);
  let st = { screen: 'home', scope: 'all', query: '', quiz: null };

  const rec = id => R.normalize(D().vocab[id]);
  const inScope = () => W.filter(w => st.scope === 'all' || (st.scope === 'saved' ? rec(w.id).bookmarked : w.topic === st.scope));
  const fold = s => String(s).normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)).trim();

  // Front of a card / a new question: focus the thing you act on. After answering: the next step.
  const focus = () => { const el = ['#voAns:not([disabled])', '#voNext', '#voShow', '#voCard', '.opt'].map(s => document.querySelector(s)).find(Boolean); if (el) el.focus({ preventScroll: true }); };
  const show = () => { NekoApp.render(); window.scrollTo(0, 0); focus(); };

  // ---------- pieces ----------
  const ruby = w => D().profile.furigana && w.kana !== w.word ? `<ruby>${E(w.word)}<rt>${E(w.kana)}</rt></ruby>` : E(w.word);
  const star = w => { const on = rec(w.id).bookmarked; return `<button type="button" class="vo-star ${on ? 'on' : ''}" data-vo="star" data-id="${E(w.id)}" aria-pressed="${on}" aria-label="Bookmark ${E(w.word)}">${on ? '★' : '☆'}</button>`; };
  const facts = w => `<div class="jp vo-reading">${E(w.kana)}</div><div class="kj-meaning">${E(w.en)}</div><div class="note">${E(w.pos)}</div>
    <div class="kj-ex"><div class="jp g-jp">${E(w.example.jp)}</div>${D().profile.furigana ? `<div class="jp note">${E(w.example.kana)}</div>` : ''}<div>${E(w.example.en)}</div></div>`;

  // ---------- screens ----------
  function listHTML() {
    const q = fold(st.query);
    const items = inScope().filter(w => !q || [w.word, w.kana, w.en].some(x => fold(x).includes(q)));
    if (!items.length) return `<p class="note">${st.scope === 'saved' && !q ? 'No bookmarks yet. Tap ☆ next to a word to save it.' : 'No words match. Try another word or topic.'}</p>`;
    return items.map(w => { const r = rec(w.id), state = R.isDue(r) ? 'due' : r.status;
      return `<div class="vo-row"><div class="jp vo-word">${ruby(w)}</div><div class="vo-en">${E(w.en)}</div><span class="vo-state ${state}">${state}</span>${star(w)}</div>`; }).join('');
  }
  function homeHTML() {
    const all = inScope(), count = s => all.filter(w => rec(w.id).status === s).length, due = all.filter(w => R.isDue(rec(w.id))).length;
    const chip = (v, label) => `<button class="chip-btn ${st.scope === v ? 'on' : ''}" data-vo="scope" data-v="${v}" aria-pressed="${st.scope === v}">${label}</button>`;
    const saved = W.filter(w => rec(w.id).bookmarked).length;
    return `<div class="panel"><h2>Vocabulary</h2><p class="note">Pick a topic, then a way to practice. Words that are due come first. A word is "known" once it reaches the 14-day review level.</p>
        <div class="row kj-levels">${chip('all', 'All topics')}${V.topics.map(([v, l]) => chip(v, l)).join('')}${chip('saved', '★ Bookmarked (' + saved + ')')}</div>
        <div class="chips"><span class="chip"><small>Known</small>${count('known')} / ${all.length}</span><span class="chip"><small>Learning</small>${count('learning')}</span><span class="chip"><small>New</small>${count('new')}</span><span class="chip"><small>Due</small>${due}</span></div></div>
      <div class="grid vo-modes">${MODES.map(([id, name, desc]) => `<article class="card g-card"><h3>${name}</h3><p>${desc}</p><button class="btn primary" data-vo="start" data-m="${id}" ${all.length ? '' : 'disabled'}>Start</button></article>`).join('')}</div>
      <div class="sec-title"><h2>Words</h2><span>${all.length}</span></div>
      <div class="panel"><input id="voSearch" class="g-input" type="search" placeholder="Search word, reading or meaning" aria-label="Search vocabulary" value="${E(st.query)}"><div id="voList">${listHTML()}</div></div>`;
  }
  function quizHTML() {
    const z = st.quiz, s = z.s, q = s.questions[s.index], w = byId(q.id), n = s.questions.length, a = z.answered;
    const last = s.index + 1 >= n, pct = Math.round((s.index + (a ? 1 : 0)) / n * 100);
    const next = `<button class="btn primary" id="voNext" data-vo="next">${last ? 'See results' : 'Next word'}</button>`;
    const fb = a ? `<div class="fb ${a.correct ? 'ok' : 'no'}" role="status"><b>${a.correct ? 'Correct!' : 'Not quite.'}</b> <span class="jp p-big">${E(w.word)}</span>${facts(w)}</div>` : '';
    let body;
    if (z.mode === 'flash') {
      const face = z.flipped ? `<div class="kj-face back"><div class="jp kj-mid">${E(w.word)}</div>${facts(w)}</div>` : `<div class="kj-face"><div class="jp vo-big">${E(w.word)}</div><div class="note">Do you know how to read it and what it means?</div></div>`;
      body = `<div id="voCard" class="kj-card" data-vo="flip" tabindex="-1">${face}</div>
        <div class="row kj-actions">${z.flipped ? '<button class="btn danger" data-vo="again">Again</button><button class="btn primary" data-vo="good">Got it</button>' : '<button class="btn primary" id="voShow" data-vo="flip">Show answer</button>'}</div>
        <p class="note kj-keys">${z.flipped ? 'Keys: 1 = Again, 2 = Got it' : 'Press Enter or tap the card to flip it'}</p>`;
    } else if (z.mode === 'type') {
      body = `<h2 class="g-q jp vo-prompt">${E(w.word)}</h2><p class="note p-en">${E(w.en)}</p>
        <div class="row"><input id="voAns" class="g-input jp" lang="ja"${NekoKana.attr()} autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Reading in kana" placeholder="Type the reading in kana" value="${E(a ? a.response : z.draft)}" ${a ? 'disabled' : ''}>
        ${a ? '' : '<button class="btn primary" data-vo="check">Check</button>'}</div><div class="row" style="margin-top:10px">${NekoKana.toggle(!!a)}</div>${NekoKana.panel('voAns', !!a)}${fb}${a ? next : ''}`;
    } else {
      const jpen = z.mode === 'jpen';
      const label = o => jpen ? E(o) : `<span class="jp p-big">${ruby(W.find(x => x.word === o))}</span>`;
      body = `<h2 class="g-q ${jpen ? 'jp vo-prompt' : ''}">${jpen ? ruby(w) : E(w.en)}</h2><p class="note p-en">${jpen ? 'What does it mean?' : 'Which word is it?'}</p>
        <div class="opts">${q.options.map((o, i) => `<button class="opt ${a ? (o === q.answer ? 'right' : o === a.response ? 'wrong' : '') : ''}" data-vo="pick" data-i="${i}" ${a ? 'disabled' : ''}><b>${'ABCD'[i]}</b><span>${label(o)}</span></button>`).join('')}</div>${fb}${a ? next : ''}`;
    }
    return `<div class="panel g-quiz" id="voQuiz"><div class="row" style="justify-content:space-between;align-items:center"><b>Word ${s.index + 1} of ${n}</b><span>${star(w)} <span class="tag">${E(V.topics.find(x => x[0] === w.topic)[1])}</span></span></div>
      <div class="mini-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>${body}
      <div class="row" style="margin-top:12px"><button class="btn ghost" data-vo="back">Quit</button></div></div>`;
  }
  function resultHTML() {
    const z = st.quiz, r = Q.summary(z.s);
    const miss = r.mistakes.map(m => { const w = byId(m.q.id); return `<div class="fb no"><b class="jp p-big">${E(w.word)}</b> <span class="jp">${E(w.kana)}</span><div>${E(w.en)}</div></div>`; }).join('');
    return `<div class="panel g-result"><h2>${r.pct >= 80 ? 'Great work!' : r.pct >= 50 ? 'Nice try!' : 'Keep practicing!'}</h2><div class="g-score">${r.correct} / ${r.total}</div>
      <div class="row"><span class="chip"><small>Accuracy</small>${r.pct}%</span><span class="chip"><small>XP earned</small>+${z.xp}</span></div>
      ${z.xp === 0 ? '<p class="note">No new XP: each word and each session type pays XP once per day.</p>' : ''}
      ${miss ? `<h3 style="margin-top:20px">Review these words</h3>${miss}` : '<p>No mistakes. Perfect!</p>'}
      <div class="row" style="margin-top:18px"><button class="btn primary" data-vo="retry">Practice these again</button><button class="btn ghost" data-vo="back">Back to vocabulary</button></div></div>`;
  }
  const view = () => st.screen === 'quiz' ? quizHTML() : st.screen === 'result' ? resultHTML() : homeHTML();

  // ---------- quiz flow ----------
  // Due words first, then new ones; if that is not enough, fill up with others from the same scope.
  function pickIds(mode) {
    const n = D().profile.sessionLength;
    const ids = inScope().filter(w => mode !== 'type' || hasKanji(w)).map(w => w.id);
    const first = R.queue(ids, D().vocab, G.dateKey(), n).slice(0, n);
    return first.concat(Q.shuffle(ids.filter(id => !first.includes(id))).slice(0, n - first.length));
  }
  function question(mode, id) {
    const w = byId(id), base = { id, category: w.topic, difficulty: 'medium', explanation: w.example.jp };
    if (mode === 'flash') return Object.assign(base, { kind: 'flip' });
    if (mode === 'type') return Object.assign(base, { kind: 'text', accept: [w.kana].concat(ALSO[id] || []) });
    const field = mode === 'jpen' ? 'en' : 'word';
    const others = Q.shuffle(W.filter(x => x.topic === w.topic && x.id !== id)).slice(0, 3);
    return Object.assign(base, { kind: 'mc', answer: w[field], options: [w].concat(others).map(x => x[field]) });
  }
  function start(mode, ids) {
    if (!ids.length) return NekoApp.toast(mode === 'type' ? 'No words written in kanji here.' : 'No words here yet.', 'err');
    st.quiz = { mode, ids, s: Q.createSession(ids.map(id => question(mode, id)), { keepOrder: true }), answered: null, flipped: false, draft: '', xpStart: D().xp, xp: 0, done: false };
    st.screen = 'quiz'; show();
  }
  // Save one graded answer: review record, XP once per word per day, and activity stats.
  function save(id, ok) {
    const d = D(), today = G.dateKey();
    d.vocab[id] = R.review(d.vocab[id], ok, today);
    if (ok) G.awardOnce(d, 'wq:' + id + ':' + today, G.CONFIG.rewards.vocab, 'Vocabulary word');
    G.recordAnswer(d, 'vocab', ok, false);
  }
  function answer(resp) {
    const z = st.quiz;
    if (!z || z.answered || z.done) return;
    if (!String(resp).trim()) return NekoApp.toast('Type your answer first.', 'err');
    const q = z.s.questions[z.s.index], ok = Q.evaluate(q, resp);
    Q.record(z.s, q, resp, ok);
    z.answered = { response: resp, correct: ok };
    NekoApp.mutate(() => save(q.id, ok));
    focus();
  }
  function grade(ok) {
    const z = st.quiz;
    if (!z || !z.flipped || z.done) return;
    const q = z.s.questions[z.s.index];
    Q.record(z.s, q, ok, ok);
    NekoApp.mutate(() => save(q.id, ok));
    next();
  }
  function next() {
    const z = st.quiz;
    if (z.s.index + 1 < z.s.questions.length) { z.s.index++; z.answered = null; z.flipped = false; z.draft = ''; NekoApp.render(); return focus(); }
    if (z.done) return;
    z.done = true; st.screen = 'result';
    NekoApp.mutate(() => {
      const d = D();
      G.awardOnce(d, 'wsess:' + z.mode + ':' + G.dateKey(), G.CONFIG.rewards.session, 'Vocabulary session: ' + z.mode); // once per mode per day
      G.recordSession(d, 'vocab', false);
      z.xp = d.xp - z.xpStart;
    });
    window.scrollTo(0, 0);
  }
  const keepDraft = () => { const i = document.getElementById('voAns'); if (i && st.quiz && !st.quiz.answered) st.quiz.draft = i.value; };
  const flip = () => { st.quiz.flipped = !st.quiz.flipped; NekoApp.render(); focus(); };

  // ---------- events ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-vo]');
    if (!b || b.disabled) return;
    const z = st.quiz;
    switch (b.dataset.vo) {
      case 'scope': st.scope = b.dataset.v; return NekoApp.render();
      case 'star': keepDraft(); return NekoApp.mutate(() => { const d = D(), r = rec(b.dataset.id); d.vocab[b.dataset.id] = Object.assign(r, { bookmarked: !r.bookmarked }); });
      case 'start': return start(b.dataset.m, pickIds(b.dataset.m));
      case 'retry': return start(z.mode, z.ids);
      case 'back': st.screen = 'home'; return show();
      case 'flip': return flip();
      case 'again': return grade(false);
      case 'good': return grade(true);
      case 'pick': return answer(z.s.questions[z.s.index].options[Number(b.dataset.i)]);
      case 'check': return answer(document.getElementById('voAns').value);
      case 'next': return next();
    }
  });
  document.addEventListener('input', e => {
    if (e.target.id === 'voSearch') { st.query = e.target.value; document.getElementById('voList').innerHTML = listHTML(); }
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('voQuiz') || e.repeat || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    if (e.target.id === 'voAns' && e.key === 'Enter') { e.preventDefault(); return answer(e.target.value); }
    if (st.quiz.mode !== 'flash') return;
    if (e.target.id === 'voCard' && !st.quiz.flipped && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return flip(); }
    if (st.quiz.flipped && (e.key === '1' || e.key === '2')) grade(e.key === '2');
  });

  window.NekoVocab = { view };
})();
