// Kanji CONTENT only: a 20-kanji sample (step 3 replaces it with the full set). JLPT levels are unofficial.
// k(kanji, level, meanings, on readings, kun readings, [word, reading, English], [sentence, reading, English])
(function () {
  const k = (id, level, meanings, on, kun, w, s) => ({ id, level, meanings, on, kun,
    word: { jp: w[0], kana: w[1], en: w[2] }, sentence: { jp: s[0], kana: s[1], en: s[2] } });

  const kanji = [
    k('日', 5, ['day', 'sun'], ['ニチ', 'ジツ'], ['ひ', 'か'], ['日曜日', 'にちようび', 'Sunday'], ['日曜日に休みます。', 'にちようびにやすみます。', 'I rest on Sunday.']),
    k('月', 5, ['moon', 'month'], ['ゲツ', 'ガツ'], ['つき'], ['今月', 'こんげつ', 'this month'], ['今月は忙しいです。', 'こんげつはいそがしいです。', 'I am busy this month.']),
    k('火', 5, ['fire'], ['カ'], ['ひ'], ['火曜日', 'かようび', 'Tuesday'], ['火曜日にテストがあります。', 'かようびにテストがあります。', 'There is a test on Tuesday.']),
    k('水', 5, ['water'], ['スイ'], ['みず'], ['水', 'みず', 'water'], ['水を飲みます。', 'みずをのみます。', 'I drink water.']),
    k('木', 5, ['tree', 'wood'], ['モク', 'ボク'], ['き'], ['木', 'き', 'tree'], ['大きい木があります。', 'おおきいきがあります。', 'There is a big tree.']),
    k('金', 5, ['gold', 'money'], ['キン', 'コン'], ['かね'], ['お金', 'おかね', 'money'], ['お金がありません。', 'おかねがありません。', 'I have no money.']),
    k('土', 5, ['soil', 'earth'], ['ド', 'ト'], ['つち'], ['土曜日', 'どようび', 'Saturday'], ['土曜日に友達と遊びます。', 'どようびにともだちとあそびます。', 'I spend time with friends on Saturday.']),
    k('人', 5, ['person'], ['ジン', 'ニン'], ['ひと'], ['日本人', 'にほんじん', 'Japanese person'], ['あの人は日本人です。', 'あのひとはにほんじんです。', 'That person is Japanese.']),
    k('大', 5, ['big', 'large'], ['ダイ', 'タイ'], ['おおきい'], ['大学', 'だいがく', 'university'], ['兄は大学で勉強しています。', 'あにはだいがくでべんきょうしています。', 'My older brother studies at a university.']),
    k('小', 5, ['small', 'little'], ['ショウ'], ['ちいさい', 'こ'], ['小さい', 'ちいさい', 'small'], ['小さい犬がいます。', 'ちいさいいぬがいます。', 'There is a small dog.']),
    k('山', 5, ['mountain'], ['サン'], ['やま'], ['富士山', 'ふじさん', 'Mt. Fuji'], ['富士山に登りたいです。', 'ふじさんにのぼりたいです。', 'I want to climb Mt. Fuji.']),
    k('川', 5, ['river'], ['セン'], ['かわ'], ['川', 'かわ', 'river'], ['川で泳ぎました。', 'かわでおよぎました。', 'I swam in the river.']),
    k('会', 4, ['meet', 'meeting'], ['カイ', 'エ'], ['あう'], ['会議', 'かいぎ', 'meeting'], ['会議は三時からです。', 'かいぎはさんじからです。', 'The meeting is from three o\'clock.']),
    k('社', 4, ['company', 'shrine'], ['シャ'], ['やしろ'], ['会社', 'かいしゃ', 'company'], ['父は会社で働いています。', 'ちちはかいしゃではたらいています。', 'My father works at a company.']),
    k('店', 4, ['shop', 'store'], ['テン'], ['みせ'], ['喫茶店', 'きっさてん', 'coffee shop'], ['喫茶店でコーヒーを飲みました。', 'きっさてんでコーヒーをのみました。', 'I drank coffee at a coffee shop.']),
    k('朝', 4, ['morning'], ['チョウ'], ['あさ'], ['毎朝', 'まいあさ', 'every morning'], ['毎朝走ります。', 'まいあさはしります。', 'I run every morning.']),
    k('夜', 4, ['night', 'evening'], ['ヤ'], ['よる', 'よ'], ['今夜', 'こんや', 'tonight'], ['今夜は寒いです。', 'こんやはさむいです。', 'It is cold tonight.']),
    k('春', 4, ['spring'], ['シュン'], ['はる'], ['春休み', 'はるやすみ', 'spring break'], ['春休みに旅行します。', 'はるやすみにりょこうします。', 'I will travel during spring break.']),
    k('料', 4, ['fee', 'materials'], ['リョウ'], [], ['料理', 'りょうり', 'cooking'], ['母は料理が上手です。', 'はははりょうりがじょうずです。', 'My mother is good at cooking.']),
    k('旅', 4, ['trip', 'travel'], ['リョ'], ['たび'], ['旅行', 'りょこう', 'travel'], ['来月、京都へ旅行します。', 'らいげつ、きょうとへりょこうします。', 'Next month I will travel to Kyoto.'])
  ];

  const api = { kanji };
  if (typeof window !== 'undefined') window.NekoKanjiData = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
