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
飲む|のむ|to drink|verb|薬を飲む時間です。|くすりをのむじかんです。|It is time to take the medicine.
米|こめ|uncooked rice|noun|米を洗います。|こめをあらいます。|I wash the rice.
豆|まめ|beans|noun|豆は体にいいです。|まめはからだにいいです。|Beans are good for you.
油|あぶら|cooking oil|noun|油を少し使います。|あぶらをすこしつかいます。|I use a little oil.
酢|す|vinegar|noun|料理に酢を入れます。|りょうりにすをいれます。|I add vinegar to the dish.
醤油|しょうゆ|soy sauce|noun|醤油を取ってください。|しょうゆをとってください。|Please pass the soy sauce.
味噌汁|みそしる|miso soup|noun|味噌汁を作りました。|みそしるをつくりました。|I made miso soup.
朝食|ちょうしょく|breakfast (formal)|noun|朝食は七時からです。|ちょうしょくはしちじからです。|Breakfast starts at seven.
昼食|ちゅうしょく|lunch (formal)|noun|昼食を一緒にどうですか。|ちゅうしょくをいっしょにどうですか。|Shall we have lunch together?
夕食|ゆうしょく|evening meal|noun|夕食の準備をします。|ゆうしょくのじゅんびをします。|I prepare dinner.
牛肉|ぎゅうにく|beef|noun|牛肉を二百グラムください。|ぎゅうにくをにひゃくグラムください。|Two hundred grams of beef, please.
鶏肉|とりにく|chicken meat|noun|鶏肉のほうが安いです。|とりにくのほうがやすいです。|Chicken is cheaper.
豚肉|ぶたにく|pork|noun|豚肉は食べません。|ぶたにくはたべません。|I don't eat pork.
茶碗|ちゃわん|rice bowl|noun|茶碗を割ってしまいました。|ちゃわんをわってしまいました。|I broke a rice bowl.
包丁|ほうちょう|kitchen knife|noun|この包丁はよく切れます。|このほうちょうはよくきれます。|This knife cuts well.
氷|こおり|ice|noun|氷を入れないでください。|こおりをいれないでください。|No ice, please.
お酒|おさけ|alcohol; sake|noun|お酒はあまり飲みません。|おさけはあまりのみません。|I don't drink much alcohol.
食事|しょくじ|a meal|noun|家族と食事をしました。|かぞくとしょくじをしました。|I had a meal with my family.
注文|ちゅうもん|order (at a shop)|noun|注文をお願いします。|ちゅうもんをおねがいします。|I would like to order.
苦い|にがい|bitter|i-adjective|このコーヒーは苦いです。|このコーヒーはにがいです。|This coffee is bitter.
酸っぱい|すっぱい|sour|i-adjective|レモンは酸っぱいです。|レモンはすっぱいです。|Lemons are sour.
薄い|うすい|weak (flavour); thin|i-adjective|この味噌汁は味が薄いです。|このみそしるはあじがうすいです。|This miso soup tastes weak.
焼く|やく|to grill; to bake|verb|魚を焼くにおいがします。|さかなをやくにおいがします。|I can smell fish grilling.
煮る|にる|to simmer; to boil|verb|野菜を煮ると柔らかくなります。|やさいをにるとやわらかくなります。|Vegetables soften when simmered.
切る|きる|to cut|verb|パンを切る前に手を洗います。|パンをきるまえにてをあらいます。|I wash my hands before cutting bread.
混ぜる|まぜる|to mix|verb|卵と砂糖を混ぜる必要があります。|たまごとさとうをまぜるひつようがあります。|You need to mix the eggs and sugar.`;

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
泊まる|とまる|to stay overnight|verb|友達の家に泊まるつもりです。|ともだちのいえにとまるつもりです。|I plan to stay at a friend's house.
船|ふね|ship; boat|noun|島まで船で行きます。|しままでふねでいきます。|We go to the island by boat.
自転車|じてんしゃ|bicycle|noun|駅まで自転車で通っています。|えきまでじてんしゃでかよっています。|I commute to the station by bicycle.
交差点|こうさてん|intersection|noun|次の交差点を右に曲がってください。|つぎのこうさてんをみぎにまがってください。|Turn right at the next intersection.
信号|しんごう|traffic light|noun|信号が青になりました。|しんごうがあおになりました。|The light turned green.
橋|はし|bridge|noun|あの橋を渡ってください。|あのはしをわたってください。|Please cross that bridge.
港|みなと|harbour; port|noun|港に大きい船があります。|みなとにおおきいふねがあります。|There is a big ship in the harbour.
島|しま|island|noun|夏休みに島へ行きました。|なつやすみにしまへいきました。|I went to an island in the summer holidays.
温泉|おんせん|hot spring|noun|日本の温泉が好きです。|にほんのおんせんがすきです。|I like Japanese hot springs.
観光|かんこう|sightseeing|noun|京都を観光しました。|きょうとをかんこうしました。|I went sightseeing in Kyoto.
景色|けしき|scenery|noun|ここは景色がきれいです。|ここはけしきがきれいです。|The view here is beautiful.
両替|りょうがえ|currency exchange|noun|空港で両替をしました。|くうこうでりょうがえをしました。|I exchanged money at the airport.
受付|うけつけ|reception desk|noun|受付で名前を書いてください。|うけつけでなまえをかいてください。|Write your name at the reception desk.
窓口|まどぐち|service counter|noun|切符は窓口で買えます。|きっぷはまどぐちでかえます。|You can buy tickets at the counter.
改札|かいさつ|ticket gate|noun|改札の前で待っています。|かいさつのまえでまっています。|I am waiting in front of the ticket gate.
乗り換え|のりかえ|transfer (between trains)|noun|次の駅で乗り換えです。|つぎのえきでのりかえです。|We change trains at the next station.
往復|おうふく|round trip|noun|往復の切符をください。|おうふくのきっぷをください。|A round-trip ticket, please.
片道|かたみち|one way|noun|片道で三時間かかります。|かたみちでさんじかんかかります。|It takes three hours one way.
到着|とうちゃく|arrival|noun|到着は何時ですか。|とうちゃくはなんじですか。|What time is the arrival?
国内|こくない|domestic|noun|今年は国内を旅します。|ことしはこくないをたびします。|This year I am travelling within the country.
海外|かいがい|overseas|noun|海外に住んでみたいです。|かいがいにすんでみたいです。|I want to try living overseas.
迷う|まよう|to get lost; to hesitate|verb|知らない町で道に迷うことがあります。|しらないまちでみちにまようことがあります。|I sometimes get lost in unfamiliar towns.
曲がる|まがる|to turn (a corner)|verb|そこを左に曲がると駅です。|そこをひだりにまがるとえきです。|Turn left there and you reach the station.
渡る|わたる|to cross|verb|道を渡る時は気をつけてください。|みちをわたるときはきをつけてください。|Be careful when crossing the road.
乗る|のる|to ride; to board|verb|毎朝バスに乗るのは大変です。|まいあさバスにのるのはたいへんです。|Taking the bus every morning is tough.
降りる|おりる|to get off|verb|次の駅で降りる予定です。|つぎのえきでおりるよていです。|I plan to get off at the next station.`;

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
教える|おしえる|to teach; to tell|verb|英語を教える仕事をしています。|えいごをおしえるしごとをしています。|I work teaching English.
小学校|しょうがっこう|elementary school|noun|妹は小学校に通っています。|いもうとはしょうがっこうにかよっています。|My younger sister goes to elementary school.
中学校|ちゅうがっこう|junior high school|noun|中学校で英語を始めました。|ちゅうがっこうでえいごをはじめました。|I started English in junior high.
高校|こうこう|high school|noun|高校の友達に会いました。|こうこうのともだちにあいました。|I met a friend from high school.
大学院|だいがくいん|graduate school|noun|大学院で経済を研究しています。|だいがくいんでけいざいをけんきゅうしています。|I study economics at graduate school.
講義|こうぎ|lecture|noun|午後は講義があります。|ごごはこうぎがあります。|I have a lecture in the afternoon.
研究室|けんきゅうしつ|laboratory; study room|noun|先生の研究室へ行きました。|せんせいのけんきゅうしつへいきました。|I went to the professor's study.
文法|ぶんぽう|grammar|noun|日本語の文法は面白いです。|にほんごのぶんぽうはおもしろいです。|Japanese grammar is interesting.
単語|たんご|vocabulary word|noun|毎日単語を十個覚えます。|まいにちたんごをじゅっこおぼえます。|I memorise ten words every day.
発音|はつおん|pronunciation|noun|発音の練習をします。|はつおんのれんしゅうをします。|I practise pronunciation.
会話|かいわ|conversation|noun|会話の授業が好きです。|かいわのじゅぎょうがすきです。|I like conversation class.
練習|れんしゅう|practice|noun|もっと練習が必要です。|もっとれんしゅうがひつようです。|I need more practice.
復習|ふくしゅう|review of a lesson|noun|寝る前に復習をします。|ねるまえにふくしゅうをします。|I review before bed.
予習|よしゅう|preparing for a lesson|noun|明日の予習をしました。|あしたのよしゅうをしました。|I prepared for tomorrow's lesson.
成績|せいせき|grades; results|noun|今学期は成績が上がりました。|こんがっきはせいせきがあがりました。|My grades went up this term.
黒板|こくばん|blackboard|noun|黒板の字が見えません。|こくばんのじがみえません。|I can't see the writing on the board.
消しゴム|けしゴム|eraser|noun|消しゴムを貸してください。|けしゴムをかしてください。|Please lend me an eraser.
科学|かがく|science|noun|弟は科学に興味があります。|おとうとはかがくにきょうみがあります。|My brother is interested in science.
数学|すうがく|mathematics|noun|数学の試験は難しかったです。|すうがくのしけんはむずかしかったです。|The maths exam was hard.
歴史|れきし|history|noun|日本の歴史を勉強しています。|にほんのれきしをべんきょうしています。|I am studying Japanese history.
地理|ちり|geography|noun|地理は得意な科目です。|ちりはとくいなかもくです。|Geography is my strong subject.
入学|にゅうがく|entering a school|noun|来年の四月に入学します。|らいねんのしがつににゅうがくします。|I enter the school next April.
調べる|しらべる|to look up; to investigate|verb|分からない言葉を調べる習慣があります。|わからないことばをしらべるしゅうかんがあります。|I have a habit of looking up unknown words.
忘れる|わすれる|to forget|verb|漢字はすぐ忘れるものです。|かんじはすぐわすれるものです。|Kanji are easy to forget.
答える|こたえる|to answer|verb|質問に答える時間です。|しつもんにこたえるじかんです。|It is time to answer questions.
通う|かよう|to attend regularly; to commute|verb|週に二回、塾に通うことにしました。|しゅうににかい、じゅくにかようことにしました。|I decided to attend cram school twice a week.`;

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
辞める|やめる|to quit (a job)|verb|来月、会社を辞めるそうです。|らいげつ、かいしゃをやめるそうです。|I hear they are leaving the company next month.
営業|えいぎょう|sales; business operations|noun|兄は営業の仕事をしています。|あにはえいぎょうのしごとをしています。|My older brother works in sales.
経理|けいり|accounting|noun|経理の人に書類を渡しました。|けいりのひとにしょるいをわたしました。|I gave the documents to accounting.
人事|じんじ|human resources|noun|人事から連絡がありました。|じんじかられんらくがありました。|HR contacted me.
課長|かちょう|section manager|noun|課長は今、外出中です。|かちょうはいま、がいしゅつちゅうです。|The section manager is out now.
部下|ぶか|a subordinate|noun|部下に仕事を頼みました。|ぶかにしごとをたのみました。|I asked my subordinate to do a task.
上司|じょうし|boss; superior|noun|上司に相談してみます。|じょうしにそうだんしてみます。|I will try consulting my boss.
同僚|どうりょう|colleague|noun|同僚と昼ご飯を食べました。|どうりょうとひるごはんをたべました。|I had lunch with a colleague.
取引先|とりひきさき|business partner; client company|noun|午後は取引先を訪ねます。|ごごはとりひきさきをたずねます。|In the afternoon I visit a client.
名刺|めいし|business card|noun|名刺を交換しました。|めいしをこうかんしました。|We exchanged business cards.
資料|しりょう|materials; handouts|noun|会議の資料を作ります。|かいぎのしりょうをつくります。|I make the meeting materials.
企画|きかく|a plan; project proposal|noun|新しい企画を考えています。|あたらしいきかくをかんがえています。|I am thinking up a new project.
報告|ほうこく|a report|noun|結果の報告をお願いします。|けっかのほうこくをおねがいします。|Please report the results.
締め切り|しめきり|deadline|noun|締め切りは金曜日です。|しめきりはきんようびです。|The deadline is Friday.
面接|めんせつ|job interview|noun|来週、面接を受けます。|らいしゅう、めんせつをうけます。|I have an interview next week.
就職|しゅうしょく|getting a job|noun|東京の会社に就職しました。|とうきょうのかいしゃにしゅうしょくしました。|I got a job at a Tokyo company.
退職|たいしょく|retirement; resignation|noun|父は来年退職します。|ちちはらいねんたいしょくします。|My father retires next year.
通勤|つうきん|commuting to work|noun|通勤に一時間かかります。|つうきんにいちじかんかかります。|My commute takes an hour.
打ち合わせ|うちあわせ|a briefing; planning meeting|noun|三時から打ち合わせがあります。|さんじからうちあわせがあります。|There is a briefing from three.
契約|けいやく|a contract|noun|新しい契約を結びました。|あたらしいけいやくをむすびました。|We signed a new contract.
商品|しょうひん|merchandise|noun|この商品はよく売れます。|このしょうひんはよくうれます。|This product sells well.
請求書|せいきゅうしょ|invoice|noun|請求書を送ってください。|せいきゅうしょをおくってください。|Please send the invoice.
送る|おくる|to send|verb|メールを送る前に確認します。|メールをおくるまえにかくにんします。|I check before sending an email.
手伝う|てつだう|to help out|verb|同僚を手伝うこともあります。|どうりょうをてつだうこともあります。|Sometimes I help my colleagues.
頼む|たのむ|to ask a favour|verb|忙しい人に頼むのは難しいです。|いそがしいひとにたのむのはむずかしいです。|It is hard to ask a busy person.
決める|きめる|to decide|verb|会議の日を決める必要があります。|かいぎのひをきめるひつようがあります。|We need to decide the meeting date.`;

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
広い|ひろい|spacious|i-adjective|この家は庭が広いです。|このいえはにわがひろいです。|This house has a big garden.
居間|いま|living room|noun|居間でテレビを見ます。|いまでテレビをみます。|I watch TV in the living room.
寝室|しんしつ|bedroom|noun|寝室は二階にあります。|しんしつはにかいにあります。|The bedroom is upstairs.
階段|かいだん|stairs|noun|階段で転びました。|かいだんでころびました。|I fell on the stairs.
廊下|ろうか|corridor; hallway|noun|廊下は走らないでください。|ろうかははしらないでください。|Please don't run in the hallway.
壁|かべ|wall|noun|壁に絵を掛けました。|かべにえをかけました。|I hung a picture on the wall.
床|ゆか|floor|noun|床をきれいにふきます。|ゆかをきれいにふきます。|I wipe the floor clean.
屋根|やね|roof|noun|屋根の上に猫がいます。|やねのうえにねこがいます。|There is a cat on the roof.
家具|かぐ|furniture|noun|新しい家具を買いました。|あたらしいかぐをかいました。|I bought new furniture.
洗面所|せんめんじょ|washroom|noun|洗面所で顔を洗います。|せんめんじょでかおをあらいます。|I wash my face in the washroom.
鏡|かがみ|mirror|noun|鏡を見て髪を直します。|かがみをみてかみをなおします。|I fix my hair in the mirror.
毛布|もうふ|blanket|noun|寒いので毛布を出しました。|さむいのでもうふをだしました。|It is cold, so I got out a blanket.
枕|まくら|pillow|noun|この枕は柔らかいです。|このまくらはやわらかいです。|This pillow is soft.
洗濯機|せんたくき|washing machine|noun|洗濯機が壊れました。|せんたくきがこわれました。|The washing machine broke.
掃除機|そうじき|vacuum cleaner|noun|掃除機をかけます。|そうじきをかけます。|I vacuum.
電子レンジ|でんしレンジ|microwave oven|noun|電子レンジで温めます。|でんしレンジであたためます。|I heat it in the microwave.
家賃|やちん|rent|noun|家賃は毎月払います。|やちんはまいつきはらいます。|I pay rent every month.
近所|きんじょ|neighbourhood|noun|近所に公園があります。|きんじょにこうえんがあります。|There is a park in the neighbourhood.
兄弟|きょうだい|siblings|noun|兄弟は何人いますか。|きょうだいはなんにんいますか。|How many siblings do you have?
祖父|そふ|grandfather|noun|祖父は八十歳です。|そふははちじゅっさいです。|My grandfather is eighty.
祖母|そぼ|grandmother|noun|祖母に手紙を書きました。|そぼにてがみをかきました。|I wrote my grandmother a letter.
狭い|せまい|narrow; cramped|i-adjective|私の部屋は狭いです。|わたしのへやはせまいです。|My room is small.
汚い|きたない|dirty|i-adjective|台所が汚いです。|だいどころがきたないです。|The kitchen is dirty.
洗う|あらう|to wash|verb|食事の後で皿を洗う係です。|しょくじのあとでさらをあらうかかりです。|I am in charge of washing dishes after meals.
捨てる|すてる|to throw away|verb|ごみを捨てる日は火曜日です。|ごみをすてるひはかようびです。|Rubbish day is Tuesday.
借りる|かりる|to borrow; to rent|verb|部屋を借りるのはお金がかかります。|へやをかりるのはおかねがかかります。|Renting a room costs money.`;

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
遅い|おそい|late; slow|i-adjective|帰りが遅いので心配です。|かえりがおそいのでしんぱいです。|I am worried because they are late coming home.
今朝|けさ|this morning|noun|今朝は早く起きました。|けさははやくおきました。|I got up early this morning.
今晩|こんばん|this evening|noun|今晩は何を食べますか。|こんばんはなにをたべますか。|What will you eat this evening?
今夜|こんや|tonight|noun|今夜は月がきれいです。|こんやはつきがきれいです。|The moon is beautiful tonight.
毎朝|まいあさ|every morning|noun|毎朝コーヒーを飲みます。|まいあさコーヒーをのみます。|I drink coffee every morning.
毎週|まいしゅう|every week|noun|毎週、母に電話します。|まいしゅう、ははにでんわします。|I phone my mother every week.
毎月|まいつき|every month|noun|毎月、本を三冊読みます。|まいつき、ほんをさんさつよみます。|I read three books every month.
毎年|まいとし|every year|noun|毎年、花見をします。|まいとし、はなみをします。|We view the blossoms every year.
先月|せんげつ|last month|noun|先月、引っ越しました。|せんげつ、ひっこしました。|I moved last month.
来月|らいげつ|next month|noun|来月から働きます。|らいげつからはたらきます。|I start working next month.
今年|ことし|this year|noun|今年は忙しかったです。|ことしはいそがしかったです。|This year was busy.
一昨日|おととい|the day before yesterday|noun|一昨日は雨でした。|おとといはあめでした。|It rained the day before yesterday.
明後日|あさって|the day after tomorrow|noun|明後日は休みです。|あさってはやすみです。|I am off the day after tomorrow.
平日|へいじつ|weekday|noun|平日は図書館が静かです。|へいじつはとしょかんがしずかです。|The library is quiet on weekdays.
祝日|しゅくじつ|public holiday|noun|月曜日は祝日です。|げつようびはしゅくじつです。|Monday is a holiday.
過去|かこ|the past|noun|過去のことは忘れましょう。|かこのことはわすれましょう。|Let's forget the past.
現在|げんざい|the present; now (formal)|noun|現在、調査しています。|げんざい、ちょうさしています。|We are currently investigating.
未来|みらい|the distant future|noun|未来の町を想像します。|みらいのまちをそうぞうします。|I imagine the town of the future.
期間|きかん|a period of time|noun|工事の期間は一か月です。|こうじのきかんはいっかげつです。|The construction period is one month.
途中|とちゅう|on the way; midway|noun|帰る途中で買い物をしました。|かえるとちゅうでかいものをしました。|I shopped on the way home.
最初|さいしょ|the first; at first|noun|最初は難しかったです。|さいしょはむずかしかったです。|At first it was difficult.
最後|さいご|the last; the end|noun|映画の最後で泣きました。|えいがのさいごでなきました。|I cried at the end of the film.
以前|いぜん|previously; before|noun|以前、大阪に住んでいました。|いぜん、おおさかにすんでいました。|I used to live in Osaka.
急ぐ|いそぐ|to hurry|verb|時間がないので急ぐ必要があります。|じかんがないのでいそぐひつようがあります。|There is no time, so we need to hurry.
待つ|まつ|to wait|verb|三十分も待つのは大変です。|さんじゅっぷんもまつのはたいへんです。|Waiting thirty minutes is hard.
過ぎる|すぎる|to pass (of time)|verb|一年が過ぎるのは早いです。|いちねんがすぎるのははやいです。|A year passes quickly.`;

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
治る|なおる|to recover; to heal|verb|風邪はすぐ治ると思います。|かぜはすぐなおるとおもいます。|I think the cold will clear up soon.
顔|かお|face|noun|顔色が悪いので顔を洗いました。|かおいろがわるいのでかおをあらいました。|I looked pale, so I washed my face.
耳|みみ|ear|noun|耳が少し痛いです。|みみがすこしいたいです。|My ear hurts a little.
鼻|はな|nose|noun|鼻が詰まっています。|はながつまっています。|My nose is blocked.
口|くち|mouth|noun|口を開けてください。|くちをあけてください。|Please open your mouth.
首|くび|neck|noun|首が痛くて回りません。|くびがいたくてまわりません。|My neck hurts and won't turn.
肩|かた|shoulder|noun|肩がこりました。|かたがこりました。|My shoulders are stiff.
背中|せなか|back (of the body)|noun|背中がかゆいです。|せなかがかゆいです。|My back is itchy.
腰|こし|lower back; waist|noun|祖父は腰が悪いです。|そふはこしがわるいです。|My grandfather has a bad back.
指|ゆび|finger|noun|指を切ってしまいました。|ゆびをきってしまいました。|I cut my finger.
血|ち|blood|noun|血が出ています。|ちがでています。|It is bleeding.
心臓|しんぞう|heart (organ)|noun|運動は心臓にいいです。|うんどうはしんぞうにいいです。|Exercise is good for the heart.
胃|い|stomach (organ)|noun|胃の調子が悪いです。|いのちょうしがわるいです。|My stomach is upset.
医院|いいん|clinic|noun|近くの医院へ行きました。|ちかくのいいんへいきました。|I went to a nearby clinic.
歯医者|はいしゃ|dentist|noun|午後は歯医者に行きます。|ごごははいしゃにいきます。|I go to the dentist this afternoon.
入院|にゅういん|hospitalisation|noun|友達が入院しました。|ともだちがにゅういんしました。|My friend was hospitalised.
退院|たいいん|discharge from hospital|noun|来週、退院できます。|らいしゅう、たいいんできます。|I can leave hospital next week.
手術|しゅじゅつ|surgery|noun|手術は成功しました。|しゅじゅつはせいこうしました。|The surgery was a success.
診察|しんさつ|medical examination|noun|診察は九時からです。|しんさつはくじからです。|Consultations start at nine.
保険証|ほけんしょう|health insurance card|noun|保険証を見せてください。|ほけんしょうをみせてください。|Please show your insurance card.
睡眠|すいみん|sleep|noun|睡眠が足りません。|すいみんがたりません。|I am not getting enough sleep.
栄養|えいよう|nutrition|noun|栄養のある物を食べます。|えいようのあるものをたべます。|I eat nutritious things.
眠い|ねむい|sleepy|i-adjective|今日はとても眠いです。|きょうはとてもねむいです。|I am very sleepy today.
太る|ふとる|to gain weight|verb|甘い物を食べると太るそうです。|あまいものをたべるとふとるそうです。|I hear sweets make you gain weight.
痩せる|やせる|to lose weight|verb|痩せるために走っています。|やせるためにはしっています。|I run to lose weight.
倒れる|たおれる|to collapse; to fall over|verb|暑さで倒れる人もいます。|あつさでたおれるひともいます。|Some people collapse from the heat.`;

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
降る|ふる|to fall (rain, snow)|verb|午後は雨が降るかもしれません。|ごごはあめがふるかもしれません。|It might rain this afternoon.
晴天|せいてん|fine weather (formal)|noun|試合の日は晴天でした。|しあいのひはせいてんでした。|The match day had fine weather.
雨天|うてん|rainy weather (formal)|noun|雨天の場合は中止です。|うてんのばあいはちゅうしです。|It is cancelled if it rains.
大雨|おおあめ|heavy rain|noun|夜から大雨になりました。|よるからおおあめになりました。|Heavy rain started at night.
梅雨|つゆ|the rainy season|noun|梅雨は六月ごろです。|つゆはろくがつごろです。|The rainy season is around June.
霧|きり|fog|noun|山は霧でよく見えません。|やまはきりでよくみえません。|The mountain is hard to see in the fog.
虹|にじ|rainbow|noun|雨の後で虹が出ました。|あめのあとでにじがでました。|A rainbow appeared after the rain.
星|ほし|star|noun|今夜は星がたくさん見えます。|こんやはほしがたくさんみえます。|Many stars are visible tonight.
月|つき|the moon|noun|丸い月が出ています。|まるいつきがでています。|A round moon is out.
湿度|しつど|humidity|noun|日本の夏は湿度が高いです。|にほんのなつはしつどがたかいです。|Japanese summers are humid.
温度|おんど|temperature (of things)|noun|部屋の温度を下げます。|へやのおんどをさげます。|I lower the room temperature.
氷点下|ひょうてんか|below freezing|noun|今朝は氷点下でした。|けさはひょうてんかでした。|It was below freezing this morning.
洪水|こうずい|flood|noun|大雨で洪水になりました。|おおあめでこうずいになりました。|The heavy rain caused a flood.
津波|つなみ|tsunami|noun|津波に注意してください。|つなみにちゅういしてください。|Beware of the tsunami.
火山|かざん|volcano|noun|日本には火山が多いです。|にほんにはかざんがおおいです。|Japan has many volcanoes.
自然|しぜん|nature|noun|この町は自然が豊かです。|このまちはしぜんがゆたかです。|This town is rich in nature.
森|もり|forest|noun|森の中を歩きました。|もりのなかをあるきました。|I walked in the forest.
川|かわ|river|noun|川の水は冷たいです。|かわのみずはつめたいです。|The river water is cold.
池|いけ|pond|noun|池に魚がいます。|いけにさかながいます。|There are fish in the pond.
葉|は|leaf|noun|秋は葉の色が変わります。|あきははのいろがかわります。|Leaves change colour in autumn.
蒸し暑い|むしあつい|hot and humid|i-adjective|昨日は蒸し暑い一日でした。|きのうはむしあついいちにちでした。|Yesterday was a muggy day.
冷たい|つめたい|cold (to the touch)|i-adjective|冷たい風が吹いています。|つめたいかぜがふいています。|A cold wind is blowing.
明るい|あかるい|bright|i-adjective|夏は七時でも明るいです。|なつはしちじでもあかるいです。|In summer it is light even at seven.
晴れる|はれる|to clear up|verb|午後から晴れるでしょう。|ごごからはれるでしょう。|It should clear up in the afternoon.
吹く|ふく|to blow (wind)|verb|春は強い風が吹くことが多いです。|はるはつよいかぜがふくことがおおいです。|Strong winds often blow in spring.
咲く|さく|to bloom|verb|四月に桜が咲くのを楽しみにしています。|しがつにさくらがさくのをたのしみにしています。|I look forward to the cherry blossoms in April.`;

  const words = [];
  TOPICS.forEach(([topic]) => RAW[topic].trim().split('\n').forEach(line => {
    const [word, kana, en, pos, jp, jpKana, jpEn] = line.split('|');
    words.push({ id: word + '|' + kana, word, kana, en, pos, topic, example: { jp, kana: jpKana, en: jpEn } });
  }));

  const api = { topics: TOPICS, words };
  if (typeof window !== 'undefined') window.NekoVocabData = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
