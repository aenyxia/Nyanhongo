// Spaced review shared by kanji and vocabulary. Pure logic: no DOM, no saving. Works in the browser and in Node.
// Only review() (a graded answer) changes a card's progress. Opening or flipping a card must not call it.
(function () {
  const G = typeof require === 'function' ? require('./gamification.js') : window.NekoGame; // local calendar dates

  const INTERVALS = [1, 3, 7, 14, 30]; // days until the next review, for levels (box) 1..5
  const MAX = INTERVALS.length;
  const KNOWN = INTERVALS.indexOf(14) + 1; // "known" from the 14-day level up

  const statusOf = box => box >= KNOWN ? 'known' : box > 0 ? 'learning' : 'new';
  const blank = () => ({ box: 0, due: null, seen: 0, correct: 0, last: null, status: 'new', bookmarked: false });

  // Turn anything found in saved data into a valid record.
  function normalize(rec) {
    const r = rec && typeof rec === 'object' ? rec : {};
    const count = n => Number.isInteger(n) && n > 0 ? n : 0;
    const day = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null;
    const box = Math.min(count(r.box), MAX);
    return { box, due: box ? day(r.due) : null, seen: count(r.seen), correct: Math.min(count(r.correct), count(r.seen)),
      last: day(r.last), status: statusOf(box), bookmarked: r.bookmarked === true };
  }

  // A started card is due on its date and stays due until answered. New cards are not "due".
  function isDue(rec, today = G.dateKey()) {
    const r = normalize(rec);
    return r.box > 0 && (!r.due || r.due <= today);
  }

  // Grade one answer and return the updated record (the input is not changed).
  // Correct: up one level, but only if the card is new or due, so repeating it the same day can't make it "known".
  // Wrong: back to level 1, whenever it happens.
  function review(rec, correct, today = G.dateKey()) {
    const r = normalize(rec);
    const move = !correct || r.box === 0 || isDue(r, today);
    r.seen++;
    if (correct) r.correct++;
    r.last = today;
    if (move) {
      r.box = correct ? Math.min(r.box + 1, MAX) : 1;
      r.due = G.shiftKey(today, INTERVALS[r.box - 1]);
      r.status = statusOf(r.box);
    }
    return r;
  }

  // What to study now: due cards (longest overdue first), then up to newLimit new ones in the given order.
  function queue(ids, records, today = G.dateKey(), newLimit = 0) {
    const get = id => normalize(Object.prototype.hasOwnProperty.call(records, id) ? records[id] : null);
    const due = ids.filter(id => isDue(get(id), today))
      .sort((a, b) => (get(a).due || '').localeCompare(get(b).due || ''));
    return due.concat(ids.filter(id => get(id).box === 0).slice(0, Math.max(0, newLimit)));
  }

  const api = { INTERVALS, MAX, KNOWN, blank, normalize, isDue, review, queue };
  if (typeof window !== 'undefined') window.NekoReview = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
