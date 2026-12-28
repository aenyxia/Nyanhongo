// Daily Challenge rules: which 10 questions a date gets, and what answering one saves. No DOM code.
// Everything random is seeded from the date, so the same local date gives the same questions and option order.
(function () {
  const node = typeof require === 'function';
  const G = node ? require('./gamification.js') : window.NekoGame;
  const R = node ? require('./review.js') : window.NekoReview;
  const Q = node ? require('./quiz-engine.js') : window.NekoQuiz;
  const C = node ? require('./conjugation.js') : window.NekoConj;
  const GD = node ? require('./grammar-data.js') : window.NekoGrammarData;
  const PD = node ? require('./particle-data.js') : window.NekoParticleData;
  const VERBS = (node ? require('./verb-data.js') : window.NekoVerbData).verbs;
  const KANJI = (node ? require('./kanji-data.js') : window.NekoKanjiData).kanji;
  const WORDS = (node ? require('./vocab-data.js') : window.NekoVocabData).words;

  const MIX = { grammar: 3, particles: 3, verbs: 2, kanji: 1, vocab: 1 };
  const TOTAL = Object.values(MIX).reduce((a, b) => a + b, 0);

  // Seeded random numbers: a text hash (FNV-1a) feeding mulberry32.
  function seeded(text) {
    let a = 2166136261;
    for (let i = 0; i < text.length; i++) a = Math.imul(a ^ text.charCodeAt(i), 16777619);
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // The ten question ids for a date. Never depends on saved data or settings.
  function pickIds(date) {
    const rng = seeded(date), take = (list, n) => Q.shuffle(list, rng).slice(0, n);
    const verbs = take(VERBS, MIX.verbs).map(v => 'v:' + v.id + '|' + take(C.FORMS.filter(f => C.supports(v, f.id)), 1)[0].id);
    return Q.shuffle([].concat(
      take(GD.questions, MIX.grammar).map(q => 'g:' + q.id), take(PD.questions, MIX.particles).map(q => 'p:' + q.id), verbs,
      take(KANJI, MIX.kanji).map(k => 'k:' + k.id), take(WORDS, MIX.vocab).map(w => 'w:' + w.id)), rng);
  }

  // Build one question from its id, with option and tile order fixed by the date. Returns null if the content is gone.
  function question(date, id) {
    const rng = seeded(date + '|' + id), type = id[0], src = id.slice(2);
    const four = (answer, pool) => Q.shuffle([answer].concat(Q.shuffle([...new Set(pool)].filter(x => x !== answer), rng).slice(0, 3)), rng);
    if (type === 'g' || type === 'p') {
      const q = (type === 'g' ? GD : PD).questions.find(x => x.id === src);
      if (!q) return null;
      const out = Object.assign({}, q, { id, src, type });
      if (q.kind === 'mc') out.options = Q.shuffle(q.options, rng);
      if (q.kind === 'order') { do { out.tiles = Q.shuffle(q.answer, rng); } while (out.tiles.join('|') === q.answer.join('|')); }
      return out;
    }
    if (type === 'v') {
      const [verbId, form] = src.split('|'), v = VERBS.find(x => x.id === verbId), f = C.FORMS.find(x => x.id === form);
      if (!v || !f || !C.supports(v, form)) return null;
      const a = C.answers(v, form), shown = form === 'dictionary' ? C.conjugate(v, 'masu') : v;
      return { id, src, type, form, kind: 'text', accept: a.main.concat(a.variants), q: 'Write the ' + f.label + ' of ' + shown.kanji,
        sub: shown.kana + ' · ' + v.en, explanation: C.explain(v, form) };
    }
    if (type === 'k') {
      const k = KANJI.find(x => x.id === src);
      if (!k) return null;
      const answer = k.meanings[0];
      return { id, src, type, kind: 'mc', q: 'What does ' + k.id + ' mean?', answer, options: four(answer, KANJI.map(x => x.meanings[0]).filter(m => !k.meanings.includes(m))),
        explanation: k.id + ' means ' + k.meanings.join(', ') + '. Readings: ' + k.on.concat(k.kun).join('、') };
    }
    if (type === 'w') {
      const w = WORDS.find(x => x.id === src);
      if (!w) return null;
      return { id, src, type, kind: 'mc', q: 'What does ' + w.word + ' mean?', answer: w.en, options: four(w.en, WORDS.filter(x => x.topic === w.topic).map(x => x.en)),
        explanation: w.word + ' (' + w.kana + ') means ' + w.en + '. ' + w.example.jp };
    }
    return null;
  }

  // Today's set: the saved one if it is for this date and still valid, otherwise a fresh one (not yet saved).
  function setFor(data, date) {
    const s = data.daily;
    if (s && s.date === date && Array.isArray(s.ids) && s.ids.length === TOTAL && s.ids.every(id => typeof id === 'string' && question(date, id)))
      return { date, ids: s.ids, answers: Object.assign({}, s.answers), done: s.done === true };
    return { date, ids: pickIds(date), answers: {}, done: false };
  }

  // Save one answer to data.daily and to the stats of the module it came from.
  // Returns true when this answer finished the set and paid the bonus (at most once per date).
  function record(data, id, correct) {
    const set = data.daily;
    if (!set || !set.ids.includes(id) || Object.prototype.hasOwnProperty.call(set.answers, id)) return false;
    const q = question(set.date, id), today = G.dateKey();
    set.answers[id] = correct;
    G.recordAnswer(data, 'daily', correct, false); // no XP per question, only the completion bonus
    if (q.type === 'p') G.recordParticle(data, PD.questions.find(x => x.id === q.src), correct);
    if (q.type === 'v') G.recordVerb(data, q.src, q.form, correct);
    if (q.type === 'k') data.kanji[q.src] = R.review(data.kanji[q.src], correct, today);
    if (q.type === 'w') data.vocab[q.src] = R.review(data.vocab[q.src], correct, today);
    if (!set.ids.every(x => Object.prototype.hasOwnProperty.call(set.answers, x))) return false;
    set.done = true;
    G.recordSession(data, 'daily', false);
    return G.awardOnce(data, 'daily:' + set.date, G.CONFIG.rewards.daily, 'Daily Challenge');
  }

  const api = { MIX, TOTAL, seeded, pickIds, question, setFor, record };
  if (typeof window !== 'undefined') window.NekoDailySet = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
