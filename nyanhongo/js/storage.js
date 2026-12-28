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

  // Fills in anything an older save is missing. Version 1 to 2 only adds fields.
  function migrate(d) {
    const base = defaults();
    const out = Object.assign(base, d);
    out.profile = Object.assign(base.profile, d.profile || {});
    out.streak = Object.assign(base.streak, d.streak || {});
    out.particles = { stats: (d.particles && d.particles.stats) || {}, mistakes: (d.particles && d.particles.mistakes) || {} };
    out.verbs = { stats: (d.verbs && d.verbs.stats) || {}, mistakes: (d.verbs && d.verbs.mistakes) || {} };
    out.kanji = records(d.kanji);
    out.vocab = records(d.vocab);
    out.daily = isObject(d.daily) ? d.daily : null;
    out.app = 'nyanhongo';
    out.version = VERSION;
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