// Vocabulary CONTENT only. One word per line:  word|reading|English|part of speech|example|example reading|example English
// The id is word|reading, so saved progress survives if lines move. Check with: node js/vocab-data-tests.js
(function () {
  const TOPICS = [['food', 'Food'], ['travel', 'Travel'], ['school', 'School'], ['work', 'Work'], ['home', 'Home'], ['time', 'Time'], ['health', 'Health'], ['weather', 'Weather']];
  const RAW = {};

RAW.food = `
ご飯|ごはん|cooked rice; a meal|noun|朝ご飯を食べます。|あさごはんをたべます。|I eat breakfast.
水|みず|water|noun|水を一杯ください。|みずをいっぱいください。|A glass of water, please.
お茶|おちゃ|tea|noun|食後にお茶を飲みます。|しょくごにおちゃをのみます。|I drink tea after meals.
牛乳|ぎゅうにゅう|milk|noun|牛乳を買いに行きます。|ぎゅうにゅうをかいにいきます。|I am going to buy milk.
卵|たまご|egg|noun|卵を二つ焼きました。|たまごをふたつやきました。|I fried two eggs.
肉|にく|meat|noun|弟は肉が大好きです。|おとうとはにくがだいすきです。|My younger brother loves meat.
魚|さかな|fish|noun|晩ご飯は魚です。|ばんごはんはさかなです。|Dinner is fish.
野菜|やさい|vegetables|noun|野菜は体にいいです。|やさいはからだにいいです。|Vegetables are good for you.
果物|くだもの|fruit|noun|果物をよく食べます。|くだものをよくたべます。|I often eat fruit.
パン|パン|bread|noun|朝はパンを食べます。|あさはパンをたべます。|I eat bread in the morning.
料理|りょうり|cooking; a dish|noun|母の料理はおいしいです。|ははのりょうりはおいしいです。|My mother's cooking is delicious.
味|あじ|taste|noun|このスープは味がいいです。|このスープはあじがいいです。|This soup tastes good.
塩|しお|salt|noun|塩を少し入れてください。|しおをすこしいれてください。|Please add a little salt.
砂糖|さとう|sugar|noun|コーヒーに砂糖は入れません。|コーヒーにさとうはいれません。|I don't put sugar in coffee.
お菓子|おかし|sweets; snacks|noun|友達にお菓子をもらいました。|ともだちにおかしをもらいました。|I got sweets from a friend.
お弁当|おべんとう|boxed lunch|noun|毎日お弁当を作ります。|まいにちおべんとうをつくります。|I make a boxed lunch every day.
食堂|しょくどう|cafeteria|noun|食堂で昼ご飯を食べました。|しょくどうでひるごはんをたべました。|I had lunch in the cafeteria.
箸|はし|chopsticks|noun|箸を上手に使いますね。|はしをじょうずにつかいますね。|You use chopsticks well.
皿|さら|plate|noun|皿を洗ってください。|さらをあらってください。|Please wash the plates.
飲み物|のみもの|a drink; beverage|noun|飲み物は何がいいですか。|のみものはなにがいいですか。|What would you like to drink?
甘い|あまい|sweet|i-adjective|このケーキはとても甘いです。|このケーキはとてもあまいです。|This cake is very sweet.
辛い|からい|spicy|i-adjective|辛い食べ物が苦手です。|からいたべものがにがてです。|I can't handle spicy food.
美味しい|おいしい|delicious|i-adjective|この店のラーメンは美味しいです。|このみせのラーメンはおいしいです。|The ramen here is delicious.
食べる|たべる|to eat|verb|寿司を食べることが好きです。|すしをたべることがすきです。|I like eating sushi.
飲む|のむ|to drink|verb|薬を飲む時間です。|くすりをのむじかんです。|It is time to take the medicine.`;

RAW.travel = `
旅行|りょこう|travel; a trip|noun|来月、旅行に行きます。|らいげつ、りょこうにいきます。|I am going on a trip next month.
駅|えき|station|noun|駅まで歩きます。|えきまであるきます。|I walk to the station.
電車|でんしゃ|train|noun|電車で会社へ行きます。|でんしゃでかいしゃへいきます。|I go to work by train.
地下鉄|ちかてつ|subway|noun|地下鉄は便利です。|ちかてつはべんりです。|The subway is convenient.
新幹線|しんかんせん|bullet train|noun|新幹線で大阪へ行きます。|しんかんせんでおおさかへいきます。|I go to Osaka by bullet train.
飛行機|ひこうき|airplane|noun|飛行機は三時に出ます。|ひこうきはさんじにでます。|The plane leaves at three.
空港|くうこう|airport|noun|空港でお土産を買いました。|くうこうでおみやげをかいました。|I bought souvenirs at the airport.
バス|バス|bus|noun|次のバスは何時ですか。|つぎのバスはなんじですか。|What time is the next bus?
タクシー|タクシー|taxi|noun|タクシーを呼んでください。|タクシーをよんでください。|Please call a taxi.
切符|きっぷ|ticket|noun|切符を二枚ください。|きっぷをにまいください。|Two tickets, please.
地図|ちず|map|noun|地図を見ながら歩きます。|ちずをみながらあるきます。|I walk while looking at a map.
道|みち|road; way|noun|道に迷いました。|みちにまよいました。|I got lost.
ホテル|ホテル|hotel|noun|ホテルを予約しました。|ホテルをよやくしました。|I booked a hotel.
旅館|りょかん|Japanese inn|noun|京都の旅館に泊まります。|きょうとのりょかんにとまります。|I will stay at an inn in Kyoto.
予約|よやく|reservation|noun|予約は必要ですか。|よやくはひつようですか。|Do I need a reservation?
荷物|にもつ|luggage|noun|荷物を預けてもいいですか。|にもつをあずけてもいいですか。|May I leave my luggage?
お土産|おみやげ|souvenir|noun|家族にお土産を買います。|かぞくにおみやげをかいます。|I buy souvenirs for my family.
外国|がいこく|foreign country|noun|いつか外国に住みたいです。|いつかがいこくにすみたいです。|I want to live abroad someday.
海|うみ|sea|noun|夏は海で泳ぎます。|なつはうみでおよぎます。|I swim in the sea in summer.
山|やま|mountain|noun|週末は山に登ります。|しゅうまつはやまにのぼります。|I climb mountains on weekends.
お寺|おてら|temple|noun|古いお寺を見ました。|ふるいおてらをみました。|We saw an old temple.
神社|じんじゃ|shrine|noun|正月に神社へ行きます。|しょうがつにじんじゃへいきます。|I visit a shrine at New Year.
案内|あんない|guidance; showing around|noun|町を案内してあげます。|まちをあんないしてあげます。|I will show you around town.
出発|しゅっぱつ|departure|noun|出発は九時です。|しゅっぱつはくじです。|We depart at nine.
泊まる|とまる|to stay overnight|verb|友達の家に泊まるつもりです。|ともだちのいえにとまるつもりです。|I plan to stay at a friend's house.`;

RAW.school = `
学校|がっこう|school|noun|学校は楽しいです。|がっこうはたのしいです。|School is fun.
先生|せんせい|teacher|noun|先生に質問しました。|せんせいにしつもんしました。|I asked the teacher a question.
学生|がくせい|student|noun|兄は大学の学生です。|あにはだいがくのがくせいです。|My older brother is a university student.
大学|だいがく|university|noun|大学で経済を勉強します。|だいがくでけいざいをべんきょうします。|I study economics at university.
教室|きょうしつ|classroom|noun|教室は三階です。|きょうしつはさんがいです。|The classroom is on the third floor.
授業|じゅぎょう|class; lesson|noun|授業は九時に始まります。|じゅぎょうはくじにはじまります。|Class starts at nine.
宿題|しゅくだい|homework|noun|宿題はもう終わりました。|しゅくだいはもうおわりました。|I have finished my homework.
試験|しけん|exam|noun|来週は試験があります。|らいしゅうはしけんがあります。|There is an exam next week.
勉強|べんきょう|study|noun|毎晩勉強しています。|まいばんべんきょうしています。|I study every evening.
質問|しつもん|question|noun|質問してもいいですか。|しつもんしてもいいですか。|May I ask a question?
答え|こたえ|answer|noun|答えが分かりません。|こたえがわかりません。|I don't know the answer.
本|ほん|book|noun|図書館で本を借りました。|としょかんでほんをかりました。|I borrowed a book from the library.
辞書|じしょ|dictionary|noun|辞書を引いてください。|じしょをひいてください。|Please look it up in a dictionary.
鉛筆|えんぴつ|pencil|noun|鉛筆で書いてください。|えんぴつでかいてください。|Please write in pencil.
紙|かみ|paper|noun|紙を一枚ください。|かみをいちまいください。|A sheet of paper, please.
図書館|としょかん|library|noun|図書館は静かです。|としょかんはしずかです。|The library is quiet.
漢字|かんじ|kanji|noun|漢字を覚えるのは大変です。|かんじをおぼえるのはたいへんです。|Memorising kanji is hard work.
言葉|ことば|word; language|noun|新しい言葉をノートに書きます。|あたらしいことばをノートにかきます。|I write new words in my notebook.
作文|さくぶん|composition; essay|noun|作文を先生に出しました。|さくぶんをせんせいにだしました。|I handed my essay to the teacher.
意味|いみ|meaning|noun|この言葉の意味を教えてください。|このことばのいみをおしえてください。|Please tell me what this word means.
留学|りゅうがく|studying abroad|noun|日本に留学したいです。|にほんにりゅうがくしたいです。|I want to study in Japan.
卒業|そつぎょう|graduation|noun|来年の三月に卒業します。|らいねんのさんがつにそつぎょうします。|I graduate next March.
覚える|おぼえる|to memorise|verb|単語を覚えるのが得意です。|たんごをおぼえるのがとくいです。|I am good at memorising words.
習う|ならう|to learn (from someone)|verb|ピアノを習うことにしました。|ピアノをならうことにしました。|I decided to take piano lessons.
教える|おしえる|to teach; to tell|verb|英語を教える仕事をしています。|えいごをおしえるしごとをしています。|I work teaching English.`;

RAW.work = `
仕事|しごと|work; job|noun|仕事は忙しいです。|しごとはいそがしいです。|Work is busy.
会社|かいしゃ|company|noun|父は会社に勤めています。|ちちはかいしゃにつとめています。|My father works for a company.
会社員|かいしゃいん|office worker|noun|姉は会社員です。|あねはかいしゃいんです。|My older sister is an office worker.
社長|しゃちょう|company president|noun|社長は出張中です。|しゃちょうはしゅっちょうちゅうです。|The president is away on business.
部長|ぶちょう|department manager|noun|部長に相談しました。|ぶちょうにそうだんしました。|I consulted the department manager.
会議|かいぎ|meeting|noun|午後は会議があります。|ごごはかいぎがあります。|I have a meeting this afternoon.
事務所|じむしょ|office|noun|事務所は二階にあります。|じむしょはにかいにあります。|The office is on the second floor.
工場|こうじょう|factory|noun|この工場で車を作っています。|このこうじょうでくるまをつくっています。|Cars are made at this factory.
店員|てんいん|shop clerk|noun|店員に値段を聞きました。|てんいんにねだんをききました。|I asked the clerk the price.
医者|いしゃ|doctor|noun|将来は医者になりたいです。|しょうらいはいしゃになりたいです。|I want to be a doctor in the future.
給料|きゅうりょう|salary|noun|給料をもらったら旅行します。|きゅうりょうをもらったらりょこうします。|I will travel once I get paid.
残業|ざんぎょう|overtime work|noun|今日は残業があります。|きょうはざんぎょうがあります。|I have overtime today.
出張|しゅっちょう|business trip|noun|来週、大阪へ出張します。|らいしゅう、おおさかへしゅっちょうします。|I am going to Osaka on business next week.
電話|でんわ|telephone|noun|会社に電話をかけます。|かいしゃにでんわをかけます。|I will call the company.
書類|しょるい|documents|noun|この書類を読んでください。|このしょるいをよんでください。|Please read these documents.
予定|よてい|plan; schedule|noun|明日の予定はありますか。|あしたのよていはありますか。|Do you have plans tomorrow?
約束|やくそく|promise; appointment|noun|三時に約束があります。|さんじにやくそくがあります。|I have an appointment at three.
準備|じゅんび|preparation|noun|会議の準備をします。|かいぎのじゅんびをします。|I will prepare for the meeting.
説明|せつめい|explanation|noun|もう一度説明してください。|もういちどせつめいしてください。|Please explain once more.
相談|そうだん|consultation|noun|先輩に相談してみます。|せんぱいにそうだんしてみます。|I will ask a senior colleague for advice.
経験|けいけん|experience|noun|この仕事は経験が必要です。|このしごとはけいけんがひつようです。|This job requires experience.
働く|はたらく|to work|verb|銀行で働くことになりました。|ぎんこうではたらくことになりました。|I have got a job at a bank.
忙しい|いそがしい|busy|i-adjective|月末はいつも忙しいです。|げつまつはいつもいそがしいです。|The end of the month is always busy.
休み|やすみ|day off; break|noun|今週は休みがありません。|こんしゅうはやすみがありません。|I have no day off this week.
辞める|やめる|to quit (a job)|verb|来月、会社を辞めるそうです。|らいげつ、かいしゃをやめるそうです。|I hear they are leaving the company next month.`;

RAW.home = `
家|いえ|house|noun|私の家は駅の近くです。|わたしのいえはえきのちかくです。|My house is near the station.
部屋|へや|room|noun|部屋を掃除します。|へやをそうじします。|I clean the room.
台所|だいどころ|kitchen|noun|台所で料理します。|だいどころでりょうりします。|I cook in the kitchen.
お風呂|おふろ|bath|noun|寝る前にお風呂に入ります。|ねるまえにおふろにはいります。|I take a bath before bed.
玄関|げんかん|entrance hall|noun|玄関で靴を脱ぎます。|げんかんでくつをぬぎます。|We take off our shoes in the entrance.
庭|にわ|garden; yard|noun|庭に花を植えました。|にわにはなをうえました。|I planted flowers in the garden.
窓|まど|window|noun|窓を開けてもいいですか。|まどをあけてもいいですか。|May I open the window?
戸|と|sliding door|noun|戸を閉めてください。|とをしめてください。|Please close the door.
机|つくえ|desk|noun|机の上に鍵があります。|つくえのうえにかぎがあります。|The key is on the desk.
椅子|いす|chair|noun|椅子に座ってください。|いすにすわってください。|Please sit on the chair.
本棚|ほんだな|bookshelf|noun|本棚を買いたいです。|ほんだなをかいたいです。|I want to buy a bookshelf.
布団|ふとん|futon|noun|布団を干しました。|ふとんをほしました。|I aired the futon.
鍵|かぎ|key|noun|鍵をかけて出かけます。|かぎをかけてでかけます。|I lock up and go out.
時計|とけい|clock; watch|noun|壁に時計があります。|かべにとけいがあります。|There is a clock on the wall.
冷蔵庫|れいぞうこ|refrigerator|noun|牛乳は冷蔵庫にあります。|ぎゅうにゅうはれいぞうこにあります。|The milk is in the fridge.
洗濯|せんたく|laundry|noun|天気がいいので洗濯します。|てんきがいいのでせんたくします。|The weather is nice, so I will do laundry.
掃除|そうじ|cleaning|noun|週末に掃除をします。|しゅうまつにそうじをします。|I clean on weekends.
家族|かぞく|family|noun|家族と晩ご飯を食べます。|かぞくとばんごはんをたべます。|I have dinner with my family.
両親|りょうしん|parents|noun|両親に手紙を書きます。|りょうしんにてがみをかきます。|I write to my parents.
電気|でんき|electricity; light|noun|電気を消してください。|でんきをけしてください。|Please turn off the light.
引っ越し|ひっこし|moving house|noun|引っ越しの準備は大変です。|ひっこしのじゅんびはたいへんです。|Preparing to move is hard work.
寝る|ねる|to go to bed; to sleep|verb|早く寝るようにしています。|はやくねるようにしています。|I try to go to bed early.
起きる|おきる|to get up|verb|六時に起きるのは辛いです。|ろくじにおきるのはつらいです。|Getting up at six is tough.
片付ける|かたづける|to tidy up|verb|使った物を片付けるように言われました。|つかったものをかたづけるようにいわれました。|I was told to put away the things I used.
広い|ひろい|spacious|i-adjective|この家は庭が広いです。|このいえはにわがひろいです。|This house has a big garden.`;

RAW.time = `
時間|じかん|time|noun|時間がありません。|じかんがありません。|There is no time.
今|いま|now|noun|今、何時ですか。|いま、なんじですか。|What time is it now?
今日|きょう|today|noun|今日は忙しいです。|きょうはいそがしいです。|I am busy today.
明日|あした|tomorrow|noun|明日また来ます。|あしたまたきます。|I will come again tomorrow.
昨日|きのう|yesterday|noun|昨日は雨でした。|きのうはあめでした。|It rained yesterday.
毎日|まいにち|every day|noun|毎日走っています。|まいにちはしっています。|I run every day.
朝|あさ|morning|noun|朝は忙しいです。|あさはいそがしいです。|Mornings are busy.
昼|ひる|noon; daytime|noun|昼は外で食べます。|ひるはそとでたべます。|I eat out at lunchtime.
夜|よる|night|noun|夜は静かです。|よるはしずかです。|It is quiet at night.
夕方|ゆうがた|early evening|noun|夕方に散歩します。|ゆうがたにさんぽします。|I take a walk in the early evening.
午前|ごぜん|morning; a.m.|noun|午前中は授業があります。|ごぜんちゅうはじゅぎょうがあります。|I have classes in the morning.
午後|ごご|afternoon; p.m.|noun|午後三時に会いましょう。|ごごさんじにあいましょう。|Let's meet at three p.m.
週末|しゅうまつ|weekend|noun|週末は何をしますか。|しゅうまつはなにをしますか。|What do you do on weekends?
先週|せんしゅう|last week|noun|先週、映画を見ました。|せんしゅう、えいがをみました。|I saw a movie last week.
今週|こんしゅう|this week|noun|今週は暇です。|こんしゅうはひまです。|I am free this week.
来週|らいしゅう|next week|noun|来週また会いましょう。|らいしゅうまたあいましょう。|Let's meet again next week.
今月|こんげつ|this month|noun|今月は三十日まであります。|こんげつはさんじゅうにちまであります。|This month has thirty days.
来年|らいねん|next year|noun|来年、日本へ行きます。|らいねん、にほんへいきます。|I am going to Japan next year.
去年|きょねん|last year|noun|去年は雪が多かったです。|きょねんはゆきがおおかったです。|There was a lot of snow last year.
誕生日|たんじょうび|birthday|noun|誕生日はいつですか。|たんじょうびはいつですか。|When is your birthday?
最近|さいきん|recently|adverb|最近、料理を始めました。|さいきん、りょうりをはじめました。|I started cooking recently.
将来|しょうらい|the future|noun|将来の夢は何ですか。|しょうらいのゆめはなんですか。|What is your dream for the future?
初め|はじめ|the beginning|noun|月の初めは忙しいです。|つきのはじめはいそがしいです。|The start of the month is busy.
早い|はやい|early|i-adjective|起きるのが早いですね。|おきるのがはやいですね。|You get up early.
遅い|おそい|late; slow|i-adjective|帰りが遅いので心配です。|かえりがおそいのでしんぱいです。|I am worried because they are late coming home.`;

RAW.health = `
体|からだ|body|noun|体に気をつけてください。|からだにきをつけてください。|Please take care of yourself.
頭|あたま|head|noun|頭が痛いです。|あたまがいたいです。|I have a headache.
お腹|おなか|stomach; belly|noun|お腹がすきました。|おなかがすきました。|I am hungry.
喉|のど|throat|noun|喉が渇きました。|のどがかわきました。|I am thirsty.
歯|は|tooth|noun|寝る前に歯を磨きます。|ねるまえにはをみがきます。|I brush my teeth before bed.
目|め|eye|noun|目が疲れました。|めがつかれました。|My eyes are tired.
足|あし|foot; leg|noun|足を怪我しました。|あしをけがしました。|I hurt my leg.
病気|びょうき|illness|noun|病気が早く治るといいですね。|びょうきがはやくなおるといいですね。|I hope you get well soon.
病院|びょういん|hospital|noun|病院へ行ったほうがいいです。|びょういんへいったほうがいいです。|You should go to the hospital.
薬|くすり|medicine|noun|この薬は苦いです。|このくすりはにがいです。|This medicine is bitter.
風邪|かぜ|a cold|noun|風邪をひきました。|かぜをひきました。|I caught a cold.
熱|ねつ|fever|noun|昨日から熱があります。|きのうからねつがあります。|I have had a fever since yesterday.
咳|せき|cough|noun|咳が止まりません。|せきがとまりません。|I can't stop coughing.
怪我|けが|injury|noun|怪我はありませんか。|けがはありませんか。|Are you hurt?
注射|ちゅうしゃ|injection|noun|子供は注射が嫌いです。|こどもはちゅうしゃがきらいです。|Children hate injections.
看護師|かんごし|nurse|noun|看護師に名前を呼ばれました。|かんごしになまえをよばれました。|The nurse called my name.
健康|けんこう|health|noun|健康のために歩いています。|けんこうのためにあるいています。|I walk for my health.
運動|うんどう|exercise|noun|もっと運動したほうがいいですよ。|もっとうんどうしたほうがいいですよ。|You should get more exercise.
心配|しんぱい|worry|noun|心配しないでください。|しんぱいしないでください。|Please don't worry.
元気|げんき|healthy; energetic|na-adjective|お元気ですか。|おげんきですか。|How are you?
大丈夫|だいじょうぶ|all right; OK|na-adjective|もう大丈夫です。|もうだいじょうぶです。|I am all right now.
痛い|いたい|painful; sore|i-adjective|歯が痛いので何も食べられません。|はがいたいのでなにもたべられません。|My tooth hurts, so I can't eat.
疲れる|つかれる|to get tired|verb|長く歩くと疲れるでしょう。|ながくあるくとつかれるでしょう。|You must get tired walking so long.
休む|やすむ|to rest; to take time off|verb|今日は会社を休むことにします。|きょうはかいしゃをやすむことにします。|I will take today off work.
治る|なおる|to recover; to heal|verb|風邪はすぐ治ると思います。|かぜはすぐなおるとおもいます。|I think the cold will clear up soon.`;

RAW.weather = `
天気|てんき|weather|noun|今日はいい天気です。|きょうはいいてんきです。|The weather is nice today.
天気予報|てんきよほう|weather forecast|noun|天気予報を見ましたか。|てんきよほうをみましたか。|Did you see the weather forecast?
晴れ|はれ|sunny weather|noun|明日は晴れだそうです。|あしたははれだそうです。|I hear it will be sunny tomorrow.
曇り|くもり|cloudy weather|noun|午後から曇りになります。|ごごからくもりになります。|It will turn cloudy in the afternoon.
雨|あめ|rain|noun|雨が降っています。|あめがふっています。|It is raining.
雪|ゆき|snow|noun|北海道は雪が多いです。|ほっかいどうはゆきがおおいです。|Hokkaido gets a lot of snow.
風|かぜ|wind|noun|今日は風が強いです。|きょうはかぜがつよいです。|The wind is strong today.
雷|かみなり|thunder; lightning|noun|遠くで雷が鳴りました。|とおくでかみなりがなりました。|Thunder rumbled in the distance.
台風|たいふう|typhoon|noun|台風が近づいています。|たいふうがちかづいています。|A typhoon is approaching.
地震|じしん|earthquake|noun|昨夜、地震がありました。|さくや、じしんがありました。|There was an earthquake last night.
空|そら|sky|noun|空がきれいですね。|そらがきれいですね。|The sky is beautiful.
雲|くも|cloud|noun|空に雲が一つもありません。|そらにくもがひとつもありません。|There isn't a single cloud in the sky.
太陽|たいよう|the sun|noun|太陽がまぶしいです。|たいようがまぶしいです。|The sun is dazzling.
季節|きせつ|season|noun|一番好きな季節はいつですか。|いちばんすきなきせつはいつですか。|What is your favourite season?
春|はる|spring|noun|春は桜が咲きます。|はるはさくらがさきます。|Cherry blossoms bloom in spring.
夏|なつ|summer|noun|夏は蒸し暑いです。|なつはむしあついです。|Summer is humid.
秋|あき|autumn|noun|秋は涼しくなります。|あきはすずしくなります。|It gets cool in autumn.
冬|ふゆ|winter|noun|冬はスキーができます。|ふゆはスキーができます。|You can ski in winter.
気温|きおん|air temperature|noun|今日は気温が高いです。|きょうはきおんがたかいです。|The temperature is high today.
傘|かさ|umbrella|noun|傘を持って行ったほうがいいです。|かさをもっていったほうがいいです。|You should take an umbrella.
暑い|あつい|hot (weather)|i-adjective|今年の夏は暑いですね。|ことしのなつはあついですね。|This summer is hot.
寒い|さむい|cold (weather)|i-adjective|寒いのでコートを着ます。|さむいのでコートをきます。|It is cold, so I will wear a coat.
暖かい|あたたかい|warm|i-adjective|暖かい日が続いています。|あたたかいひがつづいています。|The warm days are continuing.
涼しい|すずしい|cool; refreshing|i-adjective|朝は涼しいです。|あさはすずしいです。|Mornings are cool.
降る|ふる|to fall (rain, snow)|verb|午後は雨が降るかもしれません。|ごごはあめがふるかもしれません。|It might rain this afternoon.`;

  const words = [];
  TOPICS.forEach(([topic]) => RAW[topic].trim().split('\n').forEach(line => {
    const [word, kana, en, pos, jp, jpKana, jpEn] = line.split('|');
    words.push({ id: word + '|' + kana, word, kana, en, pos, topic, example: { jp, kana: jpKana, en: jpEn } });
  }));

  const api = { topics: TOPICS, words };
  if (typeof window !== 'undefined') window.NekoVocabData = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
