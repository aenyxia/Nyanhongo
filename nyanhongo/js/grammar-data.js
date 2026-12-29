// Grammar CONTENT only. To add a pattern, add one lesson object to LESSONS below.
// Question helpers: mc = multiple choice, tx = typed answer, od = sentence ordering.
(function () {
  const mc = (mode, q, options, answer, explanation, difficulty = 'easy') => ({ kind: 'mc', mode, q, options, answer, explanation, difficulty });
  const tx = (mode, q, accept, explanation, difficulty = 'easy') => ({ kind: 'text', mode, q, accept, explanation, difficulty });
  const od = (q, answer, explanation, difficulty = 'medium', alts = []) => ({ kind: 'order', mode: 'Sentence ordering', q, answer, alts, explanation, difficulty });

  const LESSONS = [
    { id: 'omou', pattern: '～と思います', category: 'Opinions & Intentions', meaning: 'I think that…',
      formation: 'Plain form + と思います. After a noun or な-adjective use だ: 先生だと思います.',
      usage: 'Gives a soft opinion or guess. The part before と is in plain form even in a polite sentence.',
      example: { jp: '明日は雨が降ると思います。', kana: 'あしたはあめがふるとおもいます。', en: 'I think it will rain tomorrow.' },
      mistakes: 'Do not put the polite ます-form before と (降りますと思います is wrong). Do not use it for facts you are certain of.',
      related: ['tsumori'],
      questions: [
        mc('Choose the correct sentence', 'Which sentence means "I think he is a teacher"?', ['先生だと思います。', '先生ですと思います。', '先生だが思います。', '先生をと思います。'], '先生だと思います。', 'Use the plain form (だ after a noun) before と. ですと is not used before 思います.'),
        tx('Fill in the blank', '明日は晴れる___思います。 (I think it will be sunny tomorrow.)', ['と'], 'と marks what you think, and 晴れる stays in plain form before it.'),
        tx('Translation', 'Translate: I think this book is interesting.', ['この本はおもしろいと思います', 'この本は面白いと思います', 'この本がおもしろいと思います', 'この本が面白いと思います', 'このほんはおもしろいとおもいます', 'このほんがおもしろいとおもいます'], 'Plain form おもしろい + と思います. は or が both work after この本.', 'medium')
      ] },
    { id: 'tsumori', pattern: '～つもりです', category: 'Opinions & Intentions', meaning: 'I intend to… / I plan to…',
      formation: 'Dictionary form + つもりです. Negative: ない-form + つもりです (行かないつもりです).',
      usage: 'Says what you have decided to do. It is about your own intention.',
      example: { jp: '来年、日本へ行くつもりです。', kana: 'らいねん、にほんへいくつもりです。', en: 'I intend to go to Japan next year.' },
      mistakes: 'Do not use the ます-form or the volitional form before つもり (行きますつもり, 行こうつもり are wrong).',
      related: ['omou'],
      questions: [
        mc('Sentence completion', '夏休みに北海道へ___つもりです。 (I intend to go to Hokkaido during summer vacation.)', ['行く', '行きます', '行って', '行こう'], '行く', 'Dictionary form comes right before つもり.'),
        mc('Identify the incorrect sentence', 'Which sentence is incorrect?', ['今晩は早く寝るつもりです。', '今日は何も食べないつもりです。', '来月、結婚するつもりです。', '明日、友達に会いますつもりです。'], '明日、友達に会いますつもりです。', 'つもり cannot follow the ます-form. The correct sentence is 友達に会うつもりです。', 'medium'),
        od('Arrange the pieces: I intend to enter university next year.', ['私は', '来年', '大学に', '入る', 'つもりです'], 'The verb (入る) goes just before つもりです. 来年 can also come before 私は.', 'medium', [['来年', '私は', '大学に', '入る', 'つもりです'], ['私は', '大学に', '来年', '入る', 'つもりです']])
      ] },
    { id: 'kotoga', pattern: '～ことがある', category: 'Experience', meaning: 'I have done… before / It sometimes happens that…',
      formation: 'た-form + ことがある for experience. Dictionary form or ない-form + ことがある for "sometimes".',
      usage: 'Talks about past experiences in general, not one specific time.',
      example: { jp: '富士山に登ったことがあります。', kana: 'ふじさんにのぼったことがあります。', en: 'I have climbed Mt. Fuji.' },
      mistakes: 'Dictionary form changes the meaning to "sometimes". Do not use it with a specific time such as 昨日.',
      related: [],
      questions: [
        mc('Multiple choice', 'Which sentence means "I have eaten sushi before"?', ['すしを食べたことがあります。', 'すしを食べることがあります。', 'すしを食べるがあります。', 'すしを食べたがあります。'], 'すしを食べたことがあります。', 'た-form + ことがある is experience. The dictionary form (食べることがある) means "sometimes eat".'),
        tx('Fill in the blank', '私は京都へ行った___があります。 (I have been to Kyoto.)', ['こと'], 'た-form + ことがあります expresses experience.'),
        tx('Translation', 'Translate: I have never seen a koala.', ['コアラを見たことがありません', 'コアラをみたことがありません', 'コアラは見たことがありません', 'コアラを見たことがない'], 'た-form + ことがありません means "have never".', 'medium')
      ] },
    { id: 'shimau', pattern: '～てしまう', category: 'て-form Patterns', meaning: 'to finish completely / to do by mistake (with regret)',
      formation: 'て-form + しまう (casual: ちゃう, じゃう). 食べる → 食べてしまう.',
      usage: 'Either "finish something completely" (宿題をやってしまった) or "did something unfortunate" (財布を忘れてしまった). Context tells you which.',
      example: { jp: '財布を忘れてしまいました。', kana: 'さいふをわすれてしまいました。', en: 'I forgot my wallet (and I regret it).' },
      mistakes: 'Do not attach しまう to the ます-form. It does not always show regret.',
      related: ['oku', 'miru'],
      questions: [
        mc('Sentence completion', '電車に傘を忘れ___。 (Oh no, I left my umbrella on the train.)', ['てしまいました', 'ておきました', 'てみました', 'てあげました'], 'てしまいました', 'Doing something unfortunate by accident uses てしまう.'),
        mc('Identify the incorrect sentence', 'Which sentence is incorrect?', ['宿題を全部やってしまいました。', '財布を落としてしまいました。', '本を読みますしまいました。', 'ケーキを食べてしまいました。'], '本を読みますしまいました。', 'しまう follows the て-form: 読んでしまいました.', 'medium'),
        tx('Fill in the blank', 'ケーキを全部食べ___ました。 (I ate all of the cake.)', ['てしまい'], 'て-form + しまう (here in the polite past stem しまい) shows the cake was finished completely.')
      ] },
    { id: 'oku', pattern: '～ておく', category: 'て-form Patterns', meaning: 'to do something in advance / to leave something as it is',
      formation: 'て-form + おく. 買う → 買っておく.',
      usage: 'Preparing ahead for something, or leaving a thing in a certain state.',
      example: { jp: '明日のために、食べ物を買っておきます。', kana: 'あしたのために、たべものをかっておきます。', en: 'I will buy food in advance for tomorrow.' },
      mistakes: 'Do not use it for accidents (that is てしまう). It needs a purpose or a later moment in mind.',
      related: ['shimau', 'miru'],
      questions: [
        mc('Sentence completion', '来週のテストのために、単語を勉強___。 (I will study the words in advance for next week\'s test.)', ['ておきます', 'てしまいます', 'てみます', 'てくれます'], 'ておきます', 'Preparing ahead for something is ておく.'),
        od('Arrange the pieces: I will buy drinks before the party.', ['パーティーの前に', '飲み物を', '買って', 'おきます'], '買って (て-form) + おきます. The time phrase and 飲み物を can swap places.', 'medium', [['飲み物を', 'パーティーの前に', '買って', 'おきます']]),
        tx('Translation', 'Translate: I will book the hotel in advance. (予約する = to book)', ['ホテルを予約しておきます', 'ホテルを前もって予約しておきます', 'ホテルを先に予約しておきます', 'ホテルをよやくしておきます', 'ほてるをよやくしておきます', 'ホテルをまえもってよやくしておきます'], 'て-form 予約して + おきます expresses doing it ahead of time.', 'medium')
      ] },
    { id: 'miru', pattern: '～てみる', category: 'て-form Patterns', meaning: 'to try doing something (to see how it is)',
      formation: 'て-form + みる. 食べる → 食べてみる. Written in hiragana.',
      usage: 'Trying something once to find out what it is like.',
      example: { jp: '新しいラーメン屋に行ってみました。', kana: 'あたらしいラーメンやにいってみました。', en: 'I tried going to the new ramen shop.' },
      mistakes: 'Do not use the ます-form (聞きてみる). It is not for things you do repeatedly or by obligation.',
      related: ['oku', 'shimau'],
      questions: [
        mc('Multiple choice', 'この靴を___もいいですか。 (May I try on these shoes?)', ['履いてみて', '履いておいて', '履いてしまって', '履いてあげて'], '履いてみて', 'Trying something to see how it is uses てみる.'),
        tx('Fill in the blank', 'この料理を食べ___ください。 (Please try eating this dish.)', ['てみて'], 'て-form + みて + ください asks someone to try it.'),
        mc('Choose the correct sentence', 'Which sentence correctly says "I tried listening to Japanese songs"?', ['日本の歌を聞いてみました。', '日本の歌を聞くみました。', '日本の歌を聞きてみました。', '日本の歌を聞いてみるました。'], '日本の歌を聞いてみました。', 'Use the て-form 聞いて + みました.')
      ] },
    { id: 'node', pattern: '～ので', category: 'Reasons & Contrast', meaning: 'because / since',
      formation: 'Plain form + ので. Nouns and な-adjectives take な: 暇なので.',
      usage: 'Gives a reason in a soft, fairly objective way. Polite speech often uses it for explanations.',
      example: { jp: '雨が降っているので、家にいます。', kana: 'あめがふっているので、いえにいます。', en: 'Because it is raining, I will stay home.' },
      mistakes: 'Use なので, not だので, after nouns and な-adjectives.',
      related: ['noni'],
      questions: [
        mc('Sentence completion', '今日は暇___、映画を見に行きます。 (Because I am free today, I will go to a movie.)', ['なので', 'だので', 'ので', 'のだので'], 'なので', '暇 is a な-adjective, so it takes なので.'),
        tx('Fill in the blank', '頭が痛い___、早く寝ます。 (My head hurts, so I will go to bed early. Use ので.)', ['ので'], 'Plain form 痛い + ので gives the reason.'),
        od('Arrange the pieces: I closed the window because it was cold.', ['寒い', 'ので', '窓を', '閉めました'], 'The reason (寒いので) comes first, then the result.', 'medium')
      ] },
    { id: 'noni', pattern: '～のに', category: 'Reasons & Contrast', meaning: 'even though / although (with surprise or disappointment)',
      formation: 'Plain form + のに. Nouns and な-adjectives take な: 春なのに.',
      usage: 'The result is the opposite of what you expected, and you feel surprised or disappointed.',
      example: { jp: '勉強したのに、テストが難しかったです。', kana: 'べんきょうしたのに、テストがむずかしかったです。', en: 'Even though I studied, the test was hard.' },
      mistakes: 'Do not follow のに with a request or command. Do not confuse it with ので (reason).',
      related: ['node'],
      questions: [
        mc('Multiple choice', 'Which sentence means "Even though it is spring, it is cold"?', ['春なのに、寒いです。', '春なので、寒いです。', '春だのに、寒いです。', '春のに、寒いです。'], '春なのに、寒いです。', 'のに shows a contrast. 春なので means "because it is spring". After a noun use なのに.'),
        mc('Sentence completion', '薬を飲んだ___、熱が下がりません。 (Even though I took medicine, my fever has not gone down.)', ['のに', 'ので', 'から', 'ために'], 'のに', 'The result is not what you expected, so のに fits.', 'medium'),
        tx('Translation', 'Translate: I invited him, but he did not come. (誘う = to invite)', ['彼を誘ったのに来ませんでした', '誘ったのに来ませんでした', '彼を誘ったのに彼は来ませんでした', 'かれをさそったのにきませんでした', 'さそったのにきませんでした', 'かれをさそったのにかれはきませんでした'], 'Plain past 誘った + のに, then the unexpected result.', 'hard')
      ] },
    { id: 'morau', pattern: '～てもらう', category: 'Giving & Receiving', meaning: 'to have someone do something for me',
      formation: 'て-form + もらう. The person who does the action is marked with に.',
      usage: 'You receive a favor. The focus is on the person who receives it.',
      example: { jp: '友達に宿題を手伝ってもらいました。', kana: 'ともだちにしゅくだいをてつだってもらいました。', en: 'I had my friend help me with my homework.' },
      mistakes: 'The doer takes に, not が (友達が手伝ってもらった is wrong).',
      related: [],
      questions: [
        mc('Multiple choice', '先生___日本語を直してもらいました。 (I had my teacher correct my Japanese.)', ['に', 'が', 'を', 'で'], 'に', 'With てもらう the person who does the favor is marked with に.'),
        mc('Identify the incorrect sentence', 'Which sentence is incorrect?', ['母に料理を教えてもらいました。', '友達に傘を貸してもらいました。', '先生が作文を直してもらいました。', '田中さんに写真を撮ってもらいました。'], '先生が作文を直してもらいました。', 'The doer should be 先生に. Correct: 先生に作文を直してもらいました。', 'medium'),
        tx('Fill in the blank', '兄に車で送っ___ました。 (My older brother gave me a ride.)', ['てもらい'], '兄に + て-form + もらいました: I received the ride from my brother.', 'medium')
      ] },
    { id: 'nakereba', pattern: '～なければならない', category: 'Obligation', meaning: 'must / have to',
      formation: 'ない-form, drop い, add ければならない: 行かない → 行かなければならない. Polite: ～なければなりません.',
      usage: 'Says something is necessary or required. Also common: ～なくてはならない.',
      example: { jp: '明日は早く起きなければなりません。', kana: 'あしたははやくおきなければなりません。', en: 'I have to get up early tomorrow.' },
      mistakes: 'Start from the ない-form, not the ます-stem (行きなければ is wrong). Do not confuse it with なくてもいい (not necessary).',
      related: [],
      questions: [
        mc('Sentence completion', '毎日薬を飲___ならません。 (I have to take medicine every day.)', ['まなければ', 'みなければ', 'まないければ', 'んでなければ'], 'まなければ', '飲む → 飲まない → 飲まなければならない.'),
        od('Arrange the pieces: I have to take my passport.', ['パスポートを', '持って', '行かなければ', 'なりません'], '持って行く (take along) + なければなりません.', 'medium'),
        tx('Translation', 'Translate: I have to study tonight.', ['今晩勉強しなければなりません', '今夜勉強しなければなりません', '今晩は勉強しなければなりません', '今夜は勉強しなければなりません', '今晩勉強しなくてはなりません', '今夜勉強しなくてはなりません', 'こんばんべんきょうしなければなりません', 'こんやべんきょうしなければなりません', 'こんばんはべんきょうしなければなりません', 'こんやはべんきょうしなければなりません'], 'する → しない → しなければなりません.', 'medium')
      ] },
    { id: 'tai', pattern: '～たいです', category: 'Opinions & Intentions', meaning: 'I want to…',
      formation: 'ます-stem + たいです. 食べます → 食べたいです.',
      usage: 'Says what you yourself want to do.',
      example: { jp: '日本の映画を見たいです。', kana: 'にほんのえいがをみたいです。', en: 'I want to watch a Japanese film.' },
      mistakes: 'Do not use it for another person\'s wish (use たがる or と言っています).',
      related: [],
      questions: [
        mc('Sentence completion', '冷たい水が___です。 (I want to drink cold water.)', ['飲みたい', '飲むたい', '飲んたい', '飲めたい'], '飲みたい', 'たい follows the ます-stem 飲み.'),
        tx('Fill in the blank', 'いつか京都へ行き___です。 (I want to go to Kyoto someday.)', ['たい'], 'ます-stem 行き + たい.'),
        od('Arrange the pieces: I want to buy a new car.', ['新しい', '車を', '買いたい', 'です'], 'The adjective comes before 車, and the verb comes last.')
      ] },
    { id: 'youto', pattern: '～ようと思う', category: 'Opinions & Intentions', meaning: 'I am thinking of…',
      formation: 'Volitional form + と思う. 行く → 行こうと思う, 食べる → 食べようと思う.',
      usage: 'A plan you are leaning towards, softer than つもり.',
      example: { jp: '週末は掃除しようと思います。', kana: 'しゅうまつはそうじしようとおもいます。', en: 'I think I will clean at the weekend.' },
      mistakes: 'Use the volitional form, not the dictionary form, for an intention.',
      related: [],
      questions: [
        mc('Sentence completion', '夏に旅行___と思っています。 (I am thinking of travelling in summer.)', ['しよう', 'するよう', 'しろ', 'しますよう'], 'しよう', 'The volitional of する is しよう.'),
        mc('Multiple choice', 'What is the volitional form of 読む?', ['読もう', '読みよう', '読むよう', '読めよう'], '読もう', 'Godan verbs change to the お row and add う.'),
        tx('Fill in the blank', '今夜は早く寝___と思います。 (I think I will go to bed early tonight.)', ['よう'], '寝る → 寝よう.')
      ] },
    { id: 'potential', pattern: '～ことができる', category: 'Ability', meaning: 'can / be able to',
      formation: 'Dictionary form + ことができる.',
      usage: 'States ability or possibility, slightly formally.',
      example: { jp: '私は漢字を百字読むことができます。', kana: 'わたしはかんじをひゃくじよむことができます。', en: 'I can read a hundred kanji.' },
      mistakes: 'Do not use the ます-form before こと.',
      related: [],
      questions: [
        mc('Sentence completion', 'ここで写真を___ことができます。 (You can take photos here.)', ['撮る', '撮り', '撮って', '撮った'], '撮る', 'Dictionary form comes before ことができる.'),
        tx('Fill in the blank', '弟は泳ぐ___ができます。 (My younger brother can swim.)', ['こと'], 'こと turns the verb into a noun.'),
        od('Arrange the pieces: I can speak Japanese.', ['日本語を', '話す', 'ことが', 'できます'], 'Verb, then ことが, then できます.')
      ] },
    { id: 'youninaru', pattern: '～ようになる', category: 'Change', meaning: 'come to be able to / start to',
      formation: 'Dictionary form or potential form + ようになる.',
      usage: 'Describes a gradual change in ability or habit.',
      example: { jp: '日本語の新聞が読めるようになりました。', kana: 'にほんごのしんぶんがよめるようになりました。', en: 'I have become able to read Japanese newspapers.' },
      mistakes: 'Do not use it for a sudden single action.',
      related: [],
      questions: [
        mc('Sentence completion', '練習して、泳げる___なりました。 (After practising, I can now swim.)', ['ように', 'ために', 'ままに', 'そうに'], 'ように', 'Potential form + ようになる shows a new ability.'),
        tx('Fill in the blank', '最近、朝早く起きるように___ました。 (Lately I have started getting up early.)', ['なり'], 'ようになりました marks the change.'),
        od('Arrange the pieces: My child can now eat vegetables.', ['子供は', '野菜が', '食べられる', 'ようになりました'], 'Potential verb before ようになりました.')
      ] },
    { id: 'temoii', pattern: '～てもいい', category: 'Permission & Prohibition', meaning: 'may / it is all right to',
      formation: 'て-form + もいい(です).',
      usage: 'Asks for or gives permission.',
      example: { jp: 'ここに座ってもいいですか。', kana: 'ここにすわってもいいですか。', en: 'May I sit here?' },
      mistakes: 'Do not drop も in careful speech, and use the て-form.',
      related: [],
      questions: [
        mc('Sentence completion', '窓を___もいいですか。 (May I open the window?)', ['開けて', '開ける', '開けた', '開け'], '開けて', 'てもいい follows the て-form.'),
        tx('Fill in the blank', 'もう帰っても___ですか。 (May I go home now?)', ['いい'], '～てもいいですか asks permission.'),
        od('Arrange the pieces: May I use this pen?', ['このペンを', '使っても', 'いい', 'ですか'], '使って + も + いい + ですか.')
      ] },
    { id: 'tewaikenai', pattern: '～てはいけない', category: 'Permission & Prohibition', meaning: 'must not',
      formation: 'て-form + はいけない (polite: はいけません).',
      usage: 'States a rule or a strong prohibition.',
      example: { jp: 'ここでタバコを吸ってはいけません。', kana: 'ここでタバコをすってはいけません。', en: 'You must not smoke here.' },
      mistakes: 'It sounds strict, so avoid it with a superior.',
      related: [],
      questions: [
        mc('Sentence completion', '試験中に話して___いけません。 (You must not talk during the exam.)', ['は', 'も', 'を', 'が'], 'は', 'The pattern is てはいけない.'),
        mc('Multiple choice', 'Which means "You must not park here"?', ['ここに車を止めてはいけません。', 'ここに車を止めてもいいです。', 'ここに車を止めなくてもいいです。', 'ここに車を止めておきます。'], 'ここに車を止めてはいけません。', 'てはいけません forbids the action.'),
        tx('Fill in the blank', '授業中に寝ては___ません。 (You must not sleep in class.)', ['いけ'], 'てはいけません.')
      ] },
    { id: 'nakutemoii', pattern: '～なくてもいい', category: 'Obligation', meaning: 'do not have to',
      formation: 'ない-form minus い + くてもいい.',
      usage: 'Says something is not necessary.',
      example: { jp: '明日は来なくてもいいです。', kana: 'あしたはこなくてもいいです。', en: 'You do not have to come tomorrow.' },
      mistakes: 'Do not confuse it with てはいけない (must not).',
      related: [],
      questions: [
        mc('Sentence completion', '日曜日は早く起き___もいいです。 (I do not have to get up early on Sunday.)', ['なくて', 'ないで', 'なく', 'ないくて'], 'なくて', '起きない → 起きなくてもいい.'),
        tx('Fill in the blank', 'お金は払わなくても___です。 (You do not have to pay.)', ['いい'], 'なくてもいい removes the obligation.'),
        od('Arrange the pieces: You do not need to take off your shoes.', ['靴を', '脱がなくても', 'いい', 'ですよ'], '脱がない → 脱がなくてもいい.')
      ] },
    { id: 'tahougaii', pattern: '～ほうがいい', category: 'Advice', meaning: 'had better',
      formation: 'た-form + ほうがいい; negative: ない-form + ほうがいい.',
      usage: 'Gives advice.',
      example: { jp: '薬を飲んだほうがいいですよ。', kana: 'くすりをのんだほうがいいですよ。', en: 'You had better take some medicine.' },
      mistakes: 'For negative advice use ない, not なかった.',
      related: [],
      questions: [
        mc('Sentence completion', '早く___ほうがいいです。 (You had better go to bed early.)', ['寝た', '寝て', '寝ます', '寝よう'], '寝た', 'Positive advice usually takes the た-form.'),
        mc('Sentence completion', 'お酒は___ほうがいいです。 (You had better not drink.)', ['飲まない', '飲まなかった', '飲みない', '飲んでない'], '飲まない', 'Negative advice uses the ない-form.'),
        tx('Fill in the blank', '傘を持って行った___がいいですよ。 (You had better take an umbrella.)', ['ほう'], 'た-form + ほうがいい.')
      ] },
    { id: 'tara', pattern: '～たら', category: 'Conditionals', meaning: 'if / when',
      formation: 'Past form + ら. 雨だ → 雨だったら.',
      usage: 'A condition or a moment after which something happens.',
      example: { jp: '家に着いたら、電話します。', kana: 'いえについたら、でんわします。', en: 'I will phone when I get home.' },
      mistakes: 'The result comes after the condition is complete.',
      related: [],
      questions: [
        mc('Sentence completion', '雨が___、行きません。 (If it rains, I will not go.)', ['降ったら', '降るら', '降りたら', '降ってら'], '降ったら', '降る → 降った + ら.'),
        tx('Fill in the blank', '安かった___、買います。 (If it is cheap, I will buy it.)', ['ら'], '安かった + ら.'),
        od('Arrange the pieces: When spring comes, let us view the blossoms.', ['春に', 'なったら', '花見を', 'しましょう'], 'The たら clause comes first.')
      ] },
    { id: 'nagara', pattern: '～ながら', category: 'Time', meaning: 'while doing',
      formation: 'ます-stem + ながら.',
      usage: 'Two actions by the same person at once.',
      example: { jp: '音楽を聞きながら勉強します。', kana: 'おんがくをききながらべんきょうします。', en: 'I study while listening to music.' },
      mistakes: 'Both actions must have the same subject.',
      related: [],
      questions: [
        mc('Sentence completion', 'テレビを___ながらご飯を食べます。 (I eat while watching TV.)', ['見', '見る', '見て', '見た'], '見', 'ながら follows the ます-stem.'),
        tx('Fill in the blank', '歩き___電話しないでください。 (Please do not phone while walking.)', ['ながら'], '歩き + ながら.'),
        od('Arrange the pieces: I talk while drinking coffee.', ['コーヒーを', '飲みながら', '話し', 'ます'], '飲み + ながら, then the main verb.')
      ] },
    { id: 'maeni', pattern: '～前に', category: 'Time', meaning: 'before doing',
      formation: 'Dictionary form + 前に; noun + の前に.',
      usage: 'Orders two events.',
      example: { jp: '寝る前に歯を磨きます。', kana: 'ねるまえにはをみがきます。', en: 'I brush my teeth before going to bed.' },
      mistakes: 'Use the dictionary form even when the sentence is past.',
      related: [],
      questions: [
        mc('Sentence completion', '日本へ___前に、日本語を勉強しました。 (Before going to Japan, I studied Japanese.)', ['行く', '行った', '行き', '行って'], '行く', '前に always takes the dictionary form.'),
        tx('Fill in the blank', '食事___前に手を洗います。 (I wash my hands before the meal.)', ['の'], 'A noun takes の before 前に.'),
        od('Arrange the pieces: Before leaving, I check the windows.', ['出かける', '前に', '窓を', '確認します'], 'The 前に phrase comes first.')
      ] },
    { id: 'atode', pattern: '～た後で', category: 'Time', meaning: 'after doing',
      formation: 'た-form + 後で; noun + の後で.',
      usage: 'Says one thing happens after another.',
      example: { jp: '仕事が終わった後で、飲みに行きます。', kana: 'しごとがおわったあとで、のみにいきます。', en: 'After work finishes, I go for a drink.' },
      mistakes: 'Use the た-form, not the dictionary form.',
      related: [],
      questions: [
        mc('Sentence completion', 'ご飯を___後で、薬を飲みます。 (I take medicine after eating.)', ['食べた', '食べる', '食べて', '食べ'], '食べた', '後で follows the た-form.'),
        tx('Fill in the blank', '授業___後で質問しました。 (I asked a question after class.)', ['の'], 'A noun takes の before 後で.'),
        od('Arrange the pieces: After bathing, I read a book.', ['お風呂に', '入った', '後で', '本を読みます'], 'た-form + 後で.')
      ] },
    { id: 'sugiru', pattern: '～すぎる', category: 'Degree', meaning: 'too much',
      formation: 'ます-stem, or an adjective without い/な, + すぎる.',
      usage: 'Says something goes beyond what is good.',
      example: { jp: '昨日は食べすぎました。', kana: 'きのうはたべすぎました。', en: 'I ate too much yesterday.' },
      mistakes: 'Drop い from an い-adjective: 高すぎる.',
      related: [],
      questions: [
        mc('Sentence completion', 'この靴は___すぎます。 (These shoes are too big.)', ['大き', '大きい', '大きく', '大きくて'], '大き', 'Remove い before すぎる.'),
        tx('Fill in the blank', 'お酒を飲み___ました。 (I drank too much.)', ['すぎ'], '飲み + すぎる.'),
        od('Arrange the pieces: This problem is too difficult.', ['この', '問題は', '難し', 'すぎます'], '難しい → 難し + すぎます.')
      ] },
    { id: 'yasui', pattern: '～やすい / ～にくい', category: 'Degree', meaning: 'easy to / hard to',
      formation: 'ます-stem + やすい or にくい.',
      usage: 'Describes how easy an action is.',
      example: { jp: 'このペンは書きやすいです。', kana: 'このペンはかきやすいです。', en: 'This pen is easy to write with.' },
      mistakes: 'Do not use the dictionary form before やすい.',
      related: [],
      questions: [
        mc('Sentence completion', 'この本は字が大きくて、___やすいです。 (The print is large, so it is easy to read.)', ['読み', '読む', '読んで', '読め'], '読み', 'ます-stem 読み + やすい.'),
        mc('Multiple choice', 'Which means "hard to eat"?', ['食べにくい', '食べやすい', '食べすぎる', '食べたい'], '食べにくい', 'にくい means difficult to do.'),
        tx('Fill in the blank', 'この靴は歩き___です。 (These shoes are hard to walk in.)', ['にくい'], 'ます-stem + にくい.')
      ] },
    { id: 'souda', pattern: '～そうです (looks)', category: 'Conjecture', meaning: 'looks like',
      formation: 'ます-stem or adjective stem + そうです. いい → よさそう.',
      usage: 'A guess from what you can see.',
      example: { jp: 'このケーキはおいしそうです。', kana: 'このケーキはおいしそうです。', en: 'This cake looks delicious.' },
      mistakes: 'Plain form + そうです means "I heard", which is different.',
      related: [],
      questions: [
        mc('Sentence completion', '雨が___そうです。 (It looks like it is going to rain.)', ['降り', '降る', '降って', '降った'], '降り', 'The "looks like" そう follows the ます-stem.'),
        mc('Multiple choice', 'Which means "I heard it will rain"?', ['雨が降るそうです。', '雨が降りそうです。', '雨が降ってそうです。', '雨が降ろうそうです。'], '雨が降るそうです。', 'Plain form + そうです reports what you heard.'),
        tx('Fill in the blank', 'あの料理は辛___です。 (That dish looks spicy.)', ['そう'], '辛い → 辛 + そう.')
      ] },
    { id: 'rashii', pattern: '～かもしれない', category: 'Conjecture', meaning: 'might',
      formation: 'Plain form + かもしれない; drop だ after nouns and な-adjectives.',
      usage: 'A possibility you are not sure of.',
      example: { jp: '彼は今日休むかもしれません。', kana: 'かれはきょうやすむかもしれません。', en: 'He might take today off.' },
      mistakes: 'Do not say だかもしれない.',
      related: [],
      questions: [
        mc('Sentence completion', '午後は雪になる___しれません。 (It might snow this afternoon.)', ['かも', 'でも', 'とも', 'にも'], 'かも', 'かもしれない expresses possibility.'),
        mc('Multiple choice', 'Which sentence is correct?', ['あの人は学生かもしれません。', 'あの人は学生だかもしれません。', 'あの人は学生なかもしれません。', 'あの人は学生のかもしれません。'], 'あの人は学生かもしれません。', 'A noun joins かもしれない directly.'),
        tx('Fill in the blank', '道が込んでいるから、遅れるかも___ません。 (The road is busy, so I might be late.)', ['しれ'], 'かもしれません.')
      ] }
  ];

  const QUESTIONS = [];
  LESSONS.forEach(l => l.questions.forEach((q, i) => {
    q.id = l.id + '_' + (i + 1); q.category = l.category; q.lessonId = l.id; q.xp = 10;
    QUESTIONS.push(q);
  }));

  if (typeof window !== 'undefined') window.NekoGrammarData = { lessons: LESSONS, questions: QUESTIONS };
  if (typeof module !== 'undefined') module.exports = { lessons: LESSONS, questions: QUESTIONS };
})();