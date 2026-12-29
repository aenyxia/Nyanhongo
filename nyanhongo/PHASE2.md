# NyanHongo Phase 2 plan

Covers Kanji Cards, Vocabulary and Daily Challenge. Plain HTML/CSS/JS, no build step. Steps 1 (spaced review), 2 (kanji screens) 3 (kanji content), 4 (vocabulary), 5 (Daily Challenge) and 6 (cleanup) are done.

## Starting point (already exists, reuse it)

- `data.kanji` and `data.vocab` are reserved in [storage.js](js/storage.js). `statsPanel` in [app.js](js/app.js) already counts entries with `status === 'known'`.
- [gamification.js](js/gamification.js): `CONFIG.rewards.kanji` (5) and `.daily` (30), `awardOnce`, `recordAnswer(data, mod, correct, false)`, `recordSession`.
- `NekoQuiz.createSession/evaluate/summary/validate` ([quiz-engine.js](js/quiz-engine.js)), `NekoKana.attr/toggle/panel` ([kana-keyboard.js](js/kana-keyboard.js)), `NekoVerbs.mkQ` ([verbs.js](js/verbs.js)), `NekoApp.render/mutate/toast/esc/data`.
- Tab module pattern: `window.NekoX = { view }`, its own `data-*` click attribute, partial `innerHTML` update for search (see [grammar.js](js/grammar.js)). Already taken: `data-g`, `-p`, `-v`, `-kb`, `-k`, `-go`, `-act`, `-sim`, `-setting`. New: `data-kj`, `data-vo`, `data-dc`.

## Data shapes

```js
// kanji-data.js (id = the character)
{ id:'日', level:5, meanings:['day','sun'], on:['ニチ','ジツ'], kun:['ひ','か'],
  word:{ jp:'日曜日', kana:'にちようび', en:'Sunday' },
  sentence:{ jp:'日曜日に休みます。', kana:'にちようびにやすみます。', en:'I rest on Sunday.' } }

// vocab-data.js (id = word|kana, so it stays stable when rows move)
{ id:'水|みず', word:'水', kana:'みず', en:'water', also:[], topic:'food', pos:'noun',
  example:{ jp:'水を飲みます。', en:'I drink water.' } }

// Saved review record: data.kanji[id] and data.vocab[id]
{ box:0, due:null, seen:0, correct:0, last:null, status:'new' /* 'learning' | 'known' */, bookmarked:false }

// Saved daily challenge
data.daily = null | { date:'YYYY-MM-DD', ids:[...], answers:{ id:true|false }, done:false }
```

## Spaced review rules

`js/review.js` is pure logic: no DOM, no saving. Kanji and vocabulary share it.

- Levels (saved as `box`) 1 to 5, reviewed again after 1, 3, 7, 14 and 30 days. Level 0 is a new card.
- Correct on a new or due card: up one level. Correct before it is due: counted in `seen`/`correct`, but the level and due date stay, so repeating a card the same day can't make it "known".
- Wrong: back to level 1, due tomorrow.
- `known` means level 4 (the 14-day level) or higher. Only a graded answer changes a card; opening or flipping it must not call `review()`.
- Dates are local calendar days from `gamification.js`.
- API: `NekoReview.blank()`, `normalize(rec)`, `isDue(rec, today)`, `review(rec, correct, today)` (returns a new record), `queue(ids, records, today, newLimit)` (due cards first, oldest first, then new ones).

## New files

| File | Purpose |
|---|---|
| `js/review.js` | Spaced review (done) |
| `js/kanji-data.js` | 500 kanji: 300 around N5-N4, 200 N3 mostly for business and computing |
| `js/kanji.js` | Kanji tab: home, filters, search, flip cards, review, results (done) |
| `js/vocab-data.js`, `js/vocab.js` | Words and the Vocabulary tab |
| `js/daily-set.js` | Pure date-seeded question picker |
| `js/daily.js` | Daily Challenge screens |
| `js/quiz-view.js` | Shared multiple choice / typed / ordering renderer, moved out of grammar.js |
| `css/cards.css` | Flip cards and lists |
| `js/*-tests.js` | Tests, next to the code |

## Script load order

```
storage, gamification, review, quiz-engine, kana-keyboard,
grammar-data, particle-data, conjugation, verb-data,
kanji-data, vocab-data, daily-set, quiz-view,
app,
grammar, particles, verbs, kanji, vocab, daily
```

Data and pure logic come before `app.js`, which renders immediately. Tab modules come after it. Files are added to `index.html` as each step creates them.

## Saved-data changes (version 1 to 2)

- `migrate()` adds `daily: null` and passes every `kanji`/`vocab` entry through `NekoReview.normalize` (non-objects are dropped). Records for ids no longer in the content are kept.
- Every other field is untouched, so version 1 local data and export files load as before.
- Before the first upgrade, copy the raw version 1 string to `nyanhongo:data:backup-v1`. Back up unreadable data the same way; today it is overwritten on the next save.
- `importProgress` rejects files with `version` greater than 2, with a clear message.
- The storage key is `nyanhongo:data`. Saves under the old name (`nekonihongo:data`) and old export files are still read.
- `storage.js` and `gamification.js` get the `typeof window` / `module.exports` guard that `conjugation.js` uses, so Node can test them.

## Tests

Run with `node js/<name>-tests.js`. Same small `t()` harness as the existing tests, no dependencies, expected values typed by hand.

- `review-tests.js`: intervals, early review, wrong answer, month and year rollover, queue order. Also the saved data: a version 1 fixture (`js/fixtures/progress-v1.json`) goes through load and import and keeps XP, streak, particle and verb stats; bad entries are handled; a newer version is rejected; the backup is written (with a stub `localStorage`).
- `kanji-data-tests.js`: unique ids, 500 kanji, required fields, readings are kana and fit the writing, each word and sentence contains its kanji.
- `vocab-data-tests.js` (step 4): unique ids, required fields, known topics, enough distinct wrong choices.
- `daily-tests.js`: same date gives the same set and option order, different dates differ, the requested mix, no duplicates, bonus once per date.
- `gamification-tests.js`: old reward keys are pruned.
- Manual browser pass after each step: desktop and 360px width, keyboard only, reload mid-quiz, import a version 1 export.

## Checklists

### 1. Spaced review
- [x] Capture the version 1 fixture from the app before changing storage
- [x] `review.js` and `review-tests.js`
- [x] Storage version 2 and backup, tested in `review-tests.js`
- [x] Add `review.js` to `index.html`

### 2. Kanji screens (with 20 sample kanji in `kanji-data.js`)
- [x] `kanji.js`: home (due, new, known counts), level and status filters, search by kanji/reading/meaning, detail view
- [x] Flip card with Again / Got it, due-for-review queue sized by `sessionLength`, results
- [x] Respect the furigana setting; add `cards.css`; route the tab in `app.js`
- [x] `recordAnswer(.., 'kanji', ok, false)`; 5 XP per card once per day and the session reward once per mode per day
- [x] "Kanji known" uses the real total instead of a hard-coded 300
- [x] Sample data checks in `content-tests.js`; browser pass at 1280, 390 and 360px

### 3. Kanji content (300 kanji in `kanji-data.js`, N5 first)
- [x] `kanji-data-tests.js`: duplicates, missing fields, examples contain the kanji, readings fit the writing
- [x] Batch 1: 70 kanji (numbers, time, position, people)
- [x] Batch 2: 120 kanji (everyday actions and nature)
- [x] Batch 3: 170 kanji (thought, work, movement)
- [x] Batch 4: 220 kanji (school, places, body, people)
- [x] Batch 5: 270 kanji (seasons, weather, things)
- [x] Batch 6: 300 kanji (adjectives and more verbs)
- [ ] You check the unsure entries in `KANJI-REVIEW.md` and spot-check the rest

### 4. Vocabulary
- [x] `vocab-data.js` with topics; add `vocab-data-tests.js`
- [x] `vocab.js`: topic list, search, bookmarks
- [x] Four modes: flashcards, Japanese to English choice, English to Japanese choice, type the reading (on-screen keyboard)
- [x] Review records, XP and stats as for kanji

### 5. Daily Challenge
- [x] `daily-set.js` (seeded from `dateKey()`, optional `rng` argument on `NekoQuiz.shuffle`) and `daily-tests.js`
- [x] 10 questions: 3 grammar, 3 particle, 2 verb, 1 kanji, 1 vocabulary
- [x] Move the renderer from `grammar.js` to `quiz-view.js`; the grammar tab behaves the same
- [x] Save ids and answers, so a reload resumes and a content update doesn't change today's set
- [x] Also update particle, verb, kanji and vocab stats; bonus once per date (`daily:DATE`); finishing after midnight counts for the set's date

### 6. Cleanup
- [x] Remove `viewModule`, the XP test buttons, the "Phase 2" tags and the "coming" texts
- [x] Replace the `render()` ternary chain with a view lookup
- [x] Prune dated `claimed` keys older than 30 days
- [x] Stop the Verb Lab timer when leaving the tab
- [x] All tests, full manual pass, version 1 import once more

## Decisions needed (recommended default first)

1. **Kanji grading:** changed from self-graded flip cards to multiple choice on the meaning (four options).
2. **"Known" bar:** decided. Level 4 (14 days), intervals 1, 3, 7, 14 and 30.
3. **XP:** decided. 5 XP for a correct card, once per card per day, plus the 20 XP session reward once per mode per day. Vocabulary does the same.
4. **Kanji source:** written by Claude, N5 then N4 (JLPT lists are unofficial), with your spot check. Or import KANJIDIC2, which requires CC BY-SA attribution.
5. **Vocabulary size:** decided. 200 words, 25 in each of 8 topics.
6. **Vocabulary modes:** decided. The four in step 4.
7. **Daily Challenge:** built as 10 questions, 30 XP for finishing at any score, no per-question XP.
8. **Grammar XP:** done. Once per question per day, and the session reward once per lesson or mixed quiz per day.
