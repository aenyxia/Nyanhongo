// Daily Challenge tab UI. Rules and saving: daily-set.js. Question areas: quiz-view.js. Saved set: data.daily.
(function () {
  const DS = NekoDailySet, G = NekoGame;
  const E = s => NekoApp.esc(s), D = () => NekoApp.data();
  const LABEL = { g: 'Grammar', p: 'Particles', v: 'Verbs', k: 'Kanji', w: 'Vocabulary' };
  // date = the set being played; shown = the question whose feedback is on screen
  let st = { screen: 'home', date: null, shown: null, answered: null, picked: [] };

  const show = () => { NekoApp.render(); window.scrollTo(0, 0); };
  const done = (set) => set.ids.filter(id => id in set.answers);
  const score = set => set.ids.filter(id => set.answers[id] === true).length;
  const answerText = q => q.kind === 'mc' ? q.answer : NekoQuiz.displayAnswer(q);
  const prompt = q => E(q.q).replace('___', '<span class="blank">＿＿</span>');

  function homeHTML() {
    const set = DS.setFor(D(), G.dateKey()), n = done(set).length;
    const paid = D().claimed['daily:' + set.date];
    return `<div class="panel g-result"><h2>Daily Challenge</h2><p class="note">${E(set.date)} · ${DS.TOTAL} questions: ${DS.MIX.grammar} grammar, ${DS.MIX.particles} particle, ${DS.MIX.verbs} verb, ${DS.MIX.kanji} kanji and ${DS.MIX.vocab} vocabulary. Everyone gets the same set on the same date.</p>
      <p>${set.done ? `Finished: <b>${score(set)} / ${DS.TOTAL}</b>. A new set arrives tomorrow.` : n ? `${n} of ${DS.TOTAL} answered.` : 'Not started yet.'}</p>
      <p class="note">${paid ? 'Today\'s bonus has been paid.' : `Finish for a +${G.CONFIG.rewards.daily} XP bonus, at any score.`}</p>
      <button class="btn primary" data-dc="${set.done ? 'results' : 'start'}">${set.done ? 'See results' : n ? 'Resume' : 'Start'}</button></div>`;
  }
  function quizHTML(set) {
    const id = st.shown || set.ids.find(x => !(x in set.answers)), q = DS.question(set.date, id), a = st.answered;
    const at = set.ids.indexOf(id), pct = Math.round(done(set).length / DS.TOTAL * 100), last = done(set).length === DS.TOTAL;
    const fb = a ? `<div class="fb ${a.correct ? 'ok' : 'no'}" role="status"><b>${a.correct ? 'Correct!' : 'Not quite.'}</b>
      ${a.correct ? '' : `<div>Answer: <span class="jp">${E(answerText(q))}</span></div>`}<p>${E(q.explanation)}</p></div>
      <button class="btn primary" id="dcNext" data-dc="next">${last ? 'See results' : 'Next question'}</button>` : '';
    return `<div class="panel g-quiz" id="dcQuiz"><div class="row" style="justify-content:space-between"><b>Question ${at + 1} of ${DS.TOTAL}</b><span class="tag">${LABEL[q.type]}</span></div>
      <div class="mini-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <h2 class="g-q jp">${prompt(q)}</h2>${q.sub ? `<p class="note p-en jp">${E(q.sub)}</p>` : q.type === 'p' ? `<p class="note p-en">${E(q.en)}</p>` : ''}
      ${NekoQuizView.body(q, a, st.picked, 'dc', 'dcText')}${fb}<div class="row" style="margin-top:12px"><button class="btn ghost" data-dc="home">Back</button></div></div>`;
  }
  function resultHTML(set) {
    const miss = set.ids.filter(id => set.answers[id] === false).map(id => { const q = DS.question(set.date, id);
      return `<div class="fb no"><div class="jp"><b>${prompt(q)}</b></div><div>Answer: <span class="jp">${E(answerText(q))}</span></div><p>${E(q.explanation)}</p></div>`; }).join('');
    return `<div class="panel g-result"><h2>Challenge complete!</h2><div class="g-score">${score(set)} / ${DS.TOTAL}</div>
      <p class="note">${E(set.date)} · bonus +${G.CONFIG.rewards.daily} XP, paid once per day.</p>
      ${miss ? `<h3 style="margin-top:20px">Review your mistakes</h3>${miss}` : '<p>No mistakes. Perfect!</p>'}
      <div class="row" style="margin-top:18px"><button class="btn ghost" data-dc="home">Back</button></div></div>`;
  }
  function view() {
    const set = D().daily;
    // A reset or import can remove the set being played.
    if (st.screen !== 'home' && !(set && set.date === st.date)) Object.assign(st, { screen: 'home', shown: null, answered: null, picked: [] });
    return st.screen === 'quiz' ? quizHTML(set) : st.screen === 'result' ? resultHTML(set) : homeHTML();
  }

  function start() {
    const date = G.dateKey();
    Object.assign(st, { screen: 'quiz', date, shown: null, answered: null, picked: [] });
    NekoApp.mutate(() => { D().daily = DS.setFor(D(), date); }); // saved now, so a content update can't change it
    window.scrollTo(0, 0);
  }
  function submit(resp) {
    const set = D().daily;
    if (st.answered || st.screen !== 'quiz') return;
    if (typeof resp === 'string' && !resp.trim()) return NekoApp.toast('Type your answer first.', 'err');
    const id = set.ids.find(x => !(x in set.answers)), ok = NekoQuiz.evaluate(DS.question(set.date, id), resp);
    st.shown = id; st.answered = { response: resp, correct: ok };
    NekoApp.mutate(() => { if (DS.record(D(), id, ok)) NekoApp.toast('Daily Challenge bonus: +' + G.CONFIG.rewards.daily + ' XP', 'win'); });
    const next = document.getElementById('dcNext');
    if (next) next.focus({ preventScroll: true });
  }
  function next() {
    if (!st.answered) return;
    Object.assign(st, { screen: D().daily.done ? 'result' : 'quiz', shown: null, answered: null, picked: [] });
    show();
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-dc]');
    if (!b || b.disabled) return;
    const set = D().daily, i = Number(b.dataset.i);
    const q = () => DS.question(set.date, set.ids.find(x => !(x in set.answers)));
    switch (b.dataset.dc) {
      case 'start': return start();
      case 'results': Object.assign(st, { screen: 'result', date: set.date }); return show();
      case 'home': Object.assign(st, { screen: 'home', shown: null, answered: null, picked: [] }); return show();
      case 'pick': return submit(q().options[i]);
      case 'tile': st.picked.push(i); return NekoApp.render();
      case 'untile': st.picked = st.picked.filter(x => x !== i); return NekoApp.render();
      case 'check': return submit(q().kind === 'text' ? document.getElementById('dcText').value : st.picked.map(x => q().tiles[x]));
      case 'next': return next();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.isComposing && !e.repeat && e.target.id === 'dcText' && !e.target.disabled) { e.preventDefault(); submit(e.target.value); }
  });

  window.NekoDaily = { view };
})();
