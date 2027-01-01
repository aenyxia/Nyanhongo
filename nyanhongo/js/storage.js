// Storage layer: the ONLY file that touches localStorage.
(function () {
  const KEY = 'nyanhongo:data';
  const OLD_KEY = 'nekonihongo:data';            // the app's previous name; saves made then are still read
  const APPS = ['nyanhongo', 'nekonihongo'];      // export files accepted by import
  const VERSION = 2;
  const BACKUP_V1 = KEY + ':backup-v1';           // the save as it was before the version 2 upgrade
  const BACKUP_BAD = KEY + ':backup-unreadable';  // a save that could not be read
  const review = () => typeof require === 'function' ? require('./review.js') : window.NekoReview;

  function defaults() {
    return {
      app: 'nyanhongo',
      version: VERSION,
      profile: { name: 'Learner', dailyGoal: 50, sessionLength: 10, sound: true, animations: true, furigana: true },
      xp: 0,
      xpLog: [],            // [{id, amount, reason, date}] recent transactions
      claimed: {},          // one-time rewards already given, e.g. "goal:2026-10-31"
      streak: { current: 0, best: 0, lastDate: null },
      activity: {},         // "YYYY-MM-DD": {questions, correct, sessions, xp, mods:{}}
      modules: {},          // per-module totals: {answered, correct, sessions}
      kanji: {},            // kanji[char] = review record, see review.js
      vocab: {},            // vocab[id] = review record
      daily: null,          // today's Daily Challenge, see daily-set.js
      particles: { stats: {}, mistakes: {} }, // stats[p]={seen,correct}; mistakes[questionId]={count,last}
      verbs: { stats: {}, mistakes: {} },     // stats[formId]={seen,correct}; mistakes['verb|form']={count,last}
      lastModule: null
    };
  }

  const isObject = x => !!x && typeof x === 'object' && !Array.isArray(x);
  // Keep every record (even for content that no longer exists), but make each one well formed.
  const records = map => Object.fromEntries(Object.entries(isObject(map) ? map : {})
    .filter(([, r]) => isObject(r)).map(([id, r]) => [id, review().normalize(r)]));

  // Saved and imported data is untrusted: much of it is drawn into the page, so every value is rebuilt
  // with the expected type. A number can never arrive as text that contains HTML.
  const num = (v, fallback = 0) => Number.isFinite(v) && v >= 0 ? v : fallback;
  const between = (v, min, max, fallback) => Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
  const text = (v, max = 200) => typeof v === 'string' ? v.slice(0, max) : '';
  const day = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
  const bool = (v, fallback) => typeof v === 'boolean' ? v : fallback;
  const obj = v => isObject(v) ? v : {};
  // Rebuild a lookup table, leaving out keys that would reach Object's internals.
  const table = (map, fn, keep = () => true) => Object.fromEntries(Object.entries(obj(map))
    .filter(([k, v]) => !(k in Object.prototype) && keep(k, v)).map(([k, v]) => [k, fn(v)]));
  const MODULES = ['grammar', 'particles', 'verbs', 'kanji', 'vocab', 'daily'];

  // Fills in anything an older save is missing. Version 1 to 2 only adds fields.
  function migrate(d) {
    const out = defaults(), p = obj(d.profile), st = obj(d.streak);
    out.profile = {
      name: text(p.name, 24) || out.profile.name,
      dailyGoal: between(p.dailyGoal, 10, 1000, out.profile.dailyGoal),
      sessionLength: between(p.sessionLength, 5, 50, out.profile.sessionLength),
      sound: bool(p.sound, true), animations: bool(p.animations, true), furigana: bool(p.furigana, true)
    };
    if (p.theme === 'light' || p.theme === 'dark') out.profile.theme = p.theme; // unset: follow the device
    if (p.kanjiChoices === 'kana') out.profile.kanjiChoices = 'kana';
    out.xp = num(d.xp);
    out.xpLog = (Array.isArray(d.xpLog) ? d.xpLog : []).filter(isObject).slice(-500)
      .map(x => ({ id: text(x.id), amount: num(x.amount), reason: text(x.reason), date: text(x.date, 40) }));
    out.claimed = table(d.claimed, () => true, (k, v) => !!v);
    out.streak = { current: num(st.current), best: num(st.best), lastDate: day(st.lastDate) };
    out.activity = table(d.activity, r => {
      const x = obj(r);
      return { questions: num(x.questions), correct: num(x.correct), sessions: num(x.sessions), xp: num(x.xp), mods: table(x.mods, () => true) };
    }, k => !!day(k));
    out.modules = table(d.modules, m => ({ answered: num(obj(m).answered), correct: num(obj(m).correct), sessions: num(obj(m).sessions) }));
    const tracked = group => ({
      stats: table(obj(group).stats, x => ({ seen: num(obj(x).seen), correct: num(obj(x).correct) })),
      mistakes: table(obj(group).mistakes, x => ({ count: num(obj(x).count), last: day(obj(x).last) }))
    });
    out.particles = tracked(d.particles);
    out.verbs = tracked(d.verbs);
    out.kanji = records(d.kanji);
    out.vocab = records(d.vocab);
    const set = obj(d.daily);
    out.daily = day(set.date) && Array.isArray(set.ids) && set.ids.every(x => typeof x === 'string')
      ? { date: set.date, ids: set.ids.slice(0, 50), answers: table(set.answers, v => v === true), done: set.done === true } : null;
    out.lastModule = MODULES.includes(d.lastModule) ? d.lastModule : null;
    return out;
  }

  // Copy the raw save aside once. A failed backup (storage full) must not stop the app.
  function backup(key, raw) {
    try { if (localStorage.getItem(key) === null) localStorage.setItem(key, raw); }
    catch (e) { console.warn('Could not back up.', e); }
  }

  function loadUserData() {
    let raw = null;
    try {
      raw = localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY);
      if (!raw) return defaults();
      const d = JSON.parse(raw);
      if (!isObject(d)) throw new Error('Not a saved progress object');
      if (!(d.version >= VERSION)) backup(BACKUP_V1, raw);
      return migrate(d);
    } catch (e) {
      console.warn('Saved data unreadable, starting fresh.', e);
      if (raw) backup(BACKUP_BAD, raw);
      return defaults();
    }
  }

  function saveUserData(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch (e) { console.warn('Could not save.', e); return false; }
  }

  function exportProgress(data) {
    return JSON.stringify(data, null, 2);
  }

  // Returns {ok:true, data} or {ok:false, error}. Never throws.
  function importProgress(text) {
    let d;
    try { d = JSON.parse(text); } catch (e) { return { ok: false, error: 'That file is not valid JSON.' }; }
    if (!d || !APPS.includes(d.app)) return { ok: false, error: 'This is not a NyanHongo progress file.' };
    if (typeof d.xp !== 'number' || d.xp < 0 || !d.activity || typeof d.activity !== 'object' || !d.profile)
      return { ok: false, error: 'The progress file is missing required data.' };
    if (d.version > VERSION) return { ok: false, error: 'This file is from a newer version of the app.' };
    return { ok: true, data: migrate(d) };
  }

  function resetProgress() {
    try { [KEY, BACKUP_V1, BACKUP_BAD].forEach(k => [k, k.replace(KEY, OLD_KEY)].forEach(x => localStorage.removeItem(x))); } catch (e) {}
    return defaults();
  }

  const api = { loadUserData, saveUserData, exportProgress, importProgress, resetProgress };
  if (typeof window !== 'undefined') window.NekoStorage = api;
  if (typeof module !== 'undefined') module.exports = api;
})();