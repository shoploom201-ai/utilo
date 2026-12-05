// 라디오 페이지: 배우는 언어(target)별 듣기 요령과 방송 추천. 화면 언어별로 따로 씀.
// 추천 방송 이름은 src/data/radio.json 에 실제로 있는 것만 쓸 것.
import type { Locale } from '../i18n';

export type RadioTips = { title: string; points: string[] };
type Target = 'en' | 'ko' | 'ja' | 'es';

export const RADIO_TIPS: Record<Target, Partial<Record<Locale, RadioTips>>> = {
  en: {
    ko: {
      title: '영어 라디오, 이렇게 들어 보세요',
      points: [
        '억양부터 하나 고르세요. 이 페이지에는 미국, 영국, 호주, 캐나다 방송이 섞여 있습니다. 영국식은 BBC World Service나 LBC News, 호주식은 ABC NewsRadio, 캐나다식은 CBC Radio One으로 몇 주 들은 뒤 다른 억양을 섞는 편이 덜 헷갈립니다.',
        '영어는 작은 단어를 약하게 줄여 말합니다. "want to"는 "wanna", "and"는 "n"처럼 들립니다. 문장이 너무 빠르면 강하게 들리는 명사와 동사부터 잡고, 나머지는 나중에 채우세요.',
        '수준별 추천: 뉴스(BBC World Service, ABC NewsRadio)는 발음이 또렷하고 표준적입니다. KEXP는 노래 사이 진행자 말이 자연스러운 속도라 한 단계 어렵습니다. SomaFM 채널은 말 없이 음악만 나옵니다.',
      ],
    },
    ja: {
      title: '英語のラジオを聞くときのコツ',
      points: [
        'まずアクセントを一つに絞りましょう。このページにはアメリカ、イギリス、オーストラリア、カナダの局があります。イギリス英語ならBBC World ServiceやLBC News、オーストラリア英語ならABC NewsRadio、カナダ英語ならCBC Radio Oneを数週間聞いてから、ほかのアクセントに広げると混乱しにくくなります。',
        '英語は機能語を弱く短く発音します。「want to」は「wanna」、「and」は「n」のように聞こえます。速すぎると感じたら、強く聞こえる名詞や動詞を先に拾い、細かい語はあとから埋めましょう。',
        'レベル別のおすすめ：ニュース（BBC World Service、ABC NewsRadio）は発音がはっきりした標準的な英語です。KEXPは曲の合間のDJトークが自然な速さで、一段上の練習になります。SomaFMのチャンネルは音楽のみです。',
      ],
    },
    es: {
      title: 'Cómo escuchar radio en inglés',
      points: [
        'Elige primero un acento. Aquí hay emisoras de Estados Unidos, Reino Unido, Australia y Canadá. Para inglés británico, BBC World Service o LBC News; para australiano, ABC NewsRadio; para canadiense, CBC Radio One. Quédate unas semanas con uno antes de mezclarlos.',
        'El inglés reduce las palabras pequeñas: «want to» suena como «wanna» y «and» como «n». Si una frase va demasiado rápido, capta primero los sustantivos y verbos acentuados; el resto llegará con la práctica.',
        'Según tu nivel: las noticias (BBC World Service, ABC NewsRadio) usan una pronunciación clara y estándar. En KEXP, lo que dicen los locutores entre canciones va a velocidad natural y es un paso más difícil. Los canales de SomaFM son solo música.',
      ],
    },
    de: {
      title: 'So hörst du englisches Radio',
      points: [
        'Such dir zuerst einen Akzent aus. Hier gibt es Sender aus den USA, Großbritannien, Australien und Kanada. Für britisches Englisch BBC World Service oder LBC News, für australisches ABC NewsRadio, für kanadisches CBC Radio One. Bleib ein paar Wochen bei einem, bevor du mischst.',
        'Englisch verschluckt kleine Wörter: „want to“ klingt wie „wanna“, „and“ wie „n“. Wenn ein Satz zu schnell ist, hör zuerst auf die betonten Nomen und Verben; der Rest kommt mit der Zeit.',
        'Nach Niveau: Nachrichten (BBC World Service, ABC NewsRadio) sprechen klar und standardnah. Bei KEXP reden die Moderatoren zwischen den Songs in natürlichem Tempo – eine Stufe schwerer. Die SomaFM-Kanäle sind reine Musik.',
      ],
    },
    fr: {
      title: 'Bien écouter la radio en anglais',
      points: [
        'Choisissez d’abord un accent. Cette page réunit des stations des États-Unis, du Royaume-Uni, d’Australie et du Canada. Pour l’anglais britannique, BBC World Service ou LBC News ; pour l’australien, ABC NewsRadio ; pour le canadien, CBC Radio One. Restez quelques semaines sur un accent avant de varier.',
        'L’anglais avale les petits mots : « want to » devient « wanna », « and » se réduit à « n ». Si une phrase va trop vite, repérez d’abord les noms et les verbes accentués ; le reste viendra avec l’habitude.',
        'Selon votre niveau : les informations (BBC World Service, ABC NewsRadio) ont une prononciation claire et standard. Sur KEXP, les animateurs parlent à vitesse naturelle entre les morceaux, un cran plus difficile. Les chaînes SomaFM ne diffusent que de la musique.',
      ],
    },
    'zh-hant': {
      title: '聽英語廣播的小技巧',
      points: [
        '先選定一種口音。這裡有美國、英國、澳洲和加拿大的電台。想聽英式英語可以選 BBC World Service 或 LBC News，澳洲腔選 ABC NewsRadio，加拿大腔選 CBC Radio One。固定聽幾週再換別的口音，比較不容易混淆。',
        '英語會把小字唸得又輕又短，「want to」聽起來像「wanna」，「and」像「n」。覺得太快時，先抓重讀的名詞和動詞，其餘的慢慢補上。',
        '依程度推薦：新聞台（BBC World Service、ABC NewsRadio）發音清楚標準；KEXP 主持人在歌曲之間的談話是自然語速，難度高一級；SomaFM 的頻道只有音樂。',
      ],
    },
    hi: {
      title: 'अंग्रेज़ी रेडियो कैसे सुनें',
      points: [
        'पहले एक लहजा चुनें। यहाँ अमेरिका, ब्रिटेन, ऑस्ट्रेलिया और कनाडा के स्टेशन हैं। ब्रिटिश अंग्रेज़ी के लिए BBC World Service या LBC News, ऑस्ट्रेलियाई के लिए ABC NewsRadio, कनाडाई के लिए CBC Radio One। कुछ हफ़्ते एक ही लहजा सुनें, फिर दूसरे जोड़ें।',
        'अंग्रेज़ी में छोटे शब्द दबकर बोले जाते हैं: "want to" "wanna" जैसा और "and" सिर्फ़ "n" जैसा सुनाई देता है। वाक्य तेज़ लगे तो पहले ज़ोर देकर बोले गए संज्ञा और क्रिया पकड़ें, बाक़ी धीरे-धीरे समझ आएगा।',
        'स्तर के हिसाब से: समाचार (BBC World Service, ABC NewsRadio) साफ़ और मानक उच्चारण में होते हैं। KEXP पर गानों के बीच होस्ट सामान्य रफ़्तार से बोलते हैं, जो थोड़ा कठिन है। SomaFM के चैनलों पर सिर्फ़ संगीत है।',
      ],
    },
  },
  ko: {
    en: {
      title: 'Tips for listening to Korean radio',
      points: [
        'Korean spelling and sound often differ. 국물 is said “gung-mul” and 같이 is said “ga-chi”. If a word you know sounds strange, a sound change between syllables is usually the reason.',
        'Listen to the sentence endings. Newsreaders use the formal -습니다 style, while talk shows mix polite -요 and casual speech. The ending also tells you whether a sentence is a statement or a question, so it is worth catching even when the middle is unclear.',
        'Station picks: YTN 라디오 and REPLAY NEWS (short news bulletins on a loop, good for hearing the same stories again) for news; CBS 표준FM and KBS for talk; Gugak FM for traditional Korean music.',
      ],
    },
    ja: {
      title: '韓国語のラジオを聞くときのコツ',
      points: [
        '韓国語は表記と発音がずれることがよくあります。국물は「クンムル」、같이は「カチ」と聞こえます。知っている単語が違って聞こえたら、音の変化（連音化・鼻音化など）を疑ってみましょう。',
        '文末に注目しましょう。ニュースはかしこまった「-습니다」体、トーク番組は「-요」体とため口が混ざります。文末で平叙文か疑問文かもわかるので、途中が聞き取れなくても文末だけは拾う練習が効果的です。',
        'おすすめの局：ニュースならYTN 라디오やREPLAY NEWS（短いニュースを繰り返し流すので、同じ話題を何度も聞けます）、トークならCBS 표준FMやKBS、伝統音楽ならGugak FM。',
      ],
    },
    es: {
      title: 'Consejos para escuchar radio en coreano',
      points: [
        'En coreano, la escritura y el sonido no siempre coinciden: 국물 se pronuncia «gung-mul» y 같이, «ga-chi». Si una palabra que conoces suena rara, casi siempre es un cambio de sonido entre sílabas.',
        'Fíjate en el final de cada frase. Las noticias usan la forma formal -습니다; los programas de charla mezclan el cortés -요 y el habla informal. El final también indica si es pregunta o afirmación, así que conviene captarlo aunque no entiendas el resto.',
        'Emisoras recomendadas: YTN 라디오 y REPLAY NEWS (boletines cortos que se repiten, ideales para volver a oír las mismas noticias); CBS 표준FM y KBS para charla; Gugak FM para música tradicional coreana.',
      ],
    },
    de: {
      title: 'Tipps zum Hören von koreanischem Radio',
      points: [
        'Im Koreanischen weichen Schrift und Aussprache oft voneinander ab: 국물 klingt wie „gung-mul“, 같이 wie „ga-chi“. Klingt ein bekanntes Wort fremd, steckt meist eine Lautveränderung zwischen den Silben dahinter.',
        'Achte auf die Satzenden. Nachrichten nutzen die formelle -습니다-Form, Talkshows mischen höfliches -요 und lockere Sprache. Das Ende zeigt auch, ob es eine Frage oder Aussage ist – es lohnt sich, es mitzunehmen, selbst wenn der Rest unklar bleibt.',
        'Sendertipps: YTN 라디오 und REPLAY NEWS (kurze Nachrichten in Dauerschleife, gut zum Wiederhören) für Nachrichten, CBS 표준FM und KBS für Gesprächssendungen, Gugak FM für traditionelle koreanische Musik.',
      ],
    },
    fr: {
      title: 'Conseils pour écouter la radio en coréen',
      points: [
        'En coréen, l’écrit et l’oral diffèrent souvent : 국물 se prononce « goung-moul » et 같이 « ga-tchi ». Si un mot connu sonne étrangement, c’est en général un changement de son entre les syllabes.',
        'Écoutez la fin des phrases. Les informations utilisent la forme formelle -습니다 ; les émissions de discussion mélangent le poli -요 et le familier. La terminaison indique aussi s’il s’agit d’une question, elle vaut donc la peine d’être saisie même si le reste vous échappe.',
        'Stations conseillées : YTN 라디오 et REPLAY NEWS (courts bulletins diffusés en boucle, parfaits pour réentendre les mêmes sujets) pour l’actualité ; CBS 표준FM et KBS pour les émissions parlées ; Gugak FM pour la musique traditionnelle coréenne.',
      ],
    },
    'zh-hant': {
      title: '聽韓語廣播的小技巧',
      points: [
        '韓語的拼寫和發音常常不一樣，국물 聽起來像「gung-mul」，같이 聽起來像「ga-chi」。認得的單字聽起來很陌生時，多半是音節之間的音變造成的。',
        '注意句尾。新聞用正式的「-습니다」體，談話節目則混用客氣的「-요」體和半語。句尾也能告訴你是陳述句還是問句，就算中間聽不懂，也值得練習抓住句尾。',
        '推薦電台：新聞可聽 YTN 라디오 和 REPLAY NEWS（短新聞反覆播放，適合重複聽同樣的內容），談話節目可聽 CBS 표준FM 和 KBS，傳統音樂可聽 Gugak FM。',
      ],
    },
    hi: {
      title: 'कोरियाई रेडियो सुनने के सुझाव',
      points: [
        'कोरियाई में लिखावट और उच्चारण अक्सर अलग होते हैं: 국물 "गुंग-मुल" और 같이 "गा-ची" सुनाई देता है। कोई जाना-पहचाना शब्द अजीब लगे तो आम तौर पर अक्षरों के बीच ध्वनि बदलने की वजह से होता है।',
        'वाक्य के अंत पर ध्यान दें। समाचार औपचारिक -습니다 रूप में होते हैं, जबकि टॉक शो में विनम्र -요 और अनौपचारिक बोली मिली रहती है। अंत से यह भी पता चलता है कि वाक्य सवाल है या बयान, इसलिए बीच का हिस्सा न समझ आए तब भी अंत पकड़ने का अभ्यास करें।',
        'स्टेशन सुझाव: समाचार के लिए YTN 라디오 और REPLAY NEWS (छोटे समाचार बार-बार चलते हैं, दोहराकर सुनने के लिए अच्छे), बातचीत के लिए CBS 표준FM और KBS, पारंपरिक संगीत के लिए Gugak FM।',
      ],
    },
  },
  ja: {
    en: {
      title: 'Tips for listening to Japanese radio',
      points: [
        'Japanese has no strong word stress; pitch tells words apart (箸 “chopsticks” and 橋 “bridge” are both hashi). In fast speech vowels drop out, so です often sounds like “dess” and ました like “mash-ta”.',
        'Subjects are often left out and the verb comes last. Follow the end of each sentence: it tells you the action, whether it is negative, and how polite the speaker is. News uses です/ます and many kanji compound words, which are easier to recognise if you read the same story in text afterwards.',
        'Station picks: NHK WORLD RADIO for clear standard news (NHK World broadcasts in several languages, so check that the programme is in Japanese); REPLAY NEWS 日本語 for short bulletins on a loop; community stations such as FMSETAGAYA for relaxed local talk; the City Pop and J-Pop channels for beginners.',
      ],
    },
    ko: {
      title: '일본어 라디오, 이렇게 들어 보세요',
      points: [
        '일본어는 강세 대신 높낮이로 단어를 구별합니다(箸 젓가락과 橋 다리는 모두 hashi). 빠른 말에서는 모음이 빠져서 です는 "뎃스", ました는 "마슈타"처럼 짧게 들립니다.',
        '주어는 자주 생략되고 동사는 맨 끝에 옵니다. 문장 끝을 따라가면 무엇을 했는지, 부정인지, 얼마나 정중한지 알 수 있습니다. 뉴스는 です・ます체와 한자어가 많아서, 한국어 한자어와 비슷한 단어를 찾으며 들으면 도움이 됩니다.',
        '방송 추천: 또렷한 표준어 뉴스는 NHK WORLD RADIO(여러 언어로 방송하므로 일본어 프로그램인지 확인하세요), 짧은 뉴스를 반복해 듣기엔 REPLAY NEWS 日本語, 편한 지역 이야기는 FMSETAGAYA 같은 지역 방송, 입문자는 시티팝·J-Pop 채널부터.',
      ],
    },
    es: {
      title: 'Consejos para escuchar radio en japonés',
      points: [
        'El japonés no tiene un acento de intensidad fuerte; las palabras se distinguen por el tono (箸 «palillos» y 橋 «puente» son ambas hashi). En el habla rápida se pierden vocales: です suena como «des» y ました como «mash-ta».',
        'El sujeto se omite a menudo y el verbo va al final. Sigue el final de cada frase: indica la acción, si es negativa y el nivel de cortesía. Las noticias usan です/ます y muchas palabras de kanji compuestos; leer después la misma noticia en texto ayuda a reconocerlas.',
        'Emisoras recomendadas: NHK WORLD RADIO para noticias claras en japonés estándar (NHK World emite en varios idiomas, comprueba que el programa sea en japonés); REPLAY NEWS 日本語 para boletines cortos en bucle; emisoras comunitarias como FMSETAGAYA para charla local relajada; los canales de City Pop y J-Pop para principiantes.',
      ],
    },
    de: {
      title: 'Tipps zum Hören von japanischem Radio',
      points: [
        'Japanisch kennt keine starke Wortbetonung; Wörter unterscheiden sich durch die Tonhöhe (箸 „Stäbchen“ und 橋 „Brücke“ heißen beide hashi). Im schnellen Sprechen fallen Vokale weg: です klingt wie „dess“, ました wie „mash-ta“.',
        'Das Subjekt fehlt oft, das Verb steht am Ende. Folge dem Satzende: Es verrät die Handlung, eine Verneinung und den Höflichkeitsgrad. Nachrichten nutzen です/ます und viele Kanji-Komposita – lies dieselbe Meldung danach als Text, dann erkennst du sie leichter.',
        'Sendertipps: NHK WORLD RADIO für klare Nachrichten in Standardjapanisch (NHK World sendet in mehreren Sprachen, prüf also, ob die Sendung auf Japanisch ist); REPLAY NEWS 日本語 für kurze Nachrichten in Dauerschleife; Lokalsender wie FMSETAGAYA für entspannte Gespräche; City-Pop- und J-Pop-Kanäle für Einsteiger.',
      ],
    },
    fr: {
      title: 'Conseils pour écouter la radio en japonais',
      points: [
        'Le japonais n’a pas d’accent tonique fort : c’est la hauteur qui distingue les mots (箸 « baguettes » et 橋 « pont » se disent tous deux hashi). À débit rapide, des voyelles disparaissent : です sonne « dess » et ました « mash-ta ».',
        'Le sujet est souvent omis et le verbe arrive à la fin. Suivez la fin des phrases : elle donne l’action, la négation et le niveau de politesse. Les informations emploient です/ます et beaucoup de mots composés en kanji ; relire ensuite la même nouvelle aide à les reconnaître.',
        'Stations conseillées : NHK WORLD RADIO pour des informations claires en japonais standard (NHK World diffuse en plusieurs langues, vérifiez que l’émission est en japonais) ; REPLAY NEWS 日本語 pour de courts bulletins en boucle ; des radios locales comme FMSETAGAYA pour une discussion détendue ; les chaînes City Pop et J-Pop pour débuter.',
      ],
    },
    'zh-hant': {
      title: '聽日語廣播的小技巧',
      points: [
        '日語沒有明顯的重音，而是靠音高區分單字（箸「筷子」和橋「橋」都唸 hashi）。說得快時母音會脫落，です 聽起來像「dess」，ました 像「mash-ta」。',
        '日語常省略主詞，動詞放在句尾。跟著句尾聽，就能知道做了什麼、是否為否定、說話有多客氣。新聞多用です・ます體和漢字詞，懂中文的人可以從漢字詞猜出不少意思。',
        '推薦電台：想聽清楚的標準日語新聞可選 NHK WORLD RADIO（NHK World 有多種語言節目，請確認是日語節目）；REPLAY NEWS 日本語 會循環播放短新聞；FMSETAGAYA 等社區電台適合聽輕鬆的在地談話；初學者可以先從 City Pop、J-Pop 頻道開始。',
      ],
    },
    hi: {
      title: 'जापानी रेडियो सुनने के सुझाव',
      points: [
        'जापानी में शब्दों पर ज़ोर कम होता है; शब्द सुर की ऊँचाई से अलग पहचाने जाते हैं (箸 "चॉपस्टिक" और 橋 "पुल" दोनों hashi)। तेज़ बोलने में स्वर गिर जाते हैं: です "डेस" और ました "माश्-ता" जैसा सुनाई देता है।',
        'कर्ता अक्सर छोड़ दिया जाता है और क्रिया आख़िर में आती है, जैसे हिंदी में। वाक्य का अंत सुनें: उससे पता चलता है कि क्या हुआ, वाक्य नकारात्मक है या नहीं, और बोलने वाला कितना औपचारिक है।',
        'स्टेशन सुझाव: साफ़ मानक जापानी समाचार के लिए NHK WORLD RADIO (NHK World कई भाषाओं में प्रसारण करता है, देखें कि कार्यक्रम जापानी में हो); छोटे समाचार बार-बार सुनने के लिए REPLAY NEWS 日本語; आरामदायक स्थानीय बातचीत के लिए FMSETAGAYA जैसे सामुदायिक स्टेशन; शुरुआत करने वालों के लिए City Pop और J-Pop चैनल।',
      ],
    },
  },
  es: {
    en: {
      title: 'Tips for listening to Spanish radio',
      points: [
        'The stations come from Spain, Mexico, Argentina and Colombia, and the accents differ. In Spain (RNE, Cadena SER) z and soft c sound like “th” and people say vosotros. Latin American stations use an “s” sound; in Argentina (Radio Con Vos, Metro 95.1) people say vos and ll/y often sounds like “sh”.',
        'Spanish sounds fast because words run together: la amiga is said almost as one word. Listen for verb endings – they tell you who is acting and when, even when the subject is never said.',
        'Station picks: Radio Nacional de España – Radio 5 Todo noticias for clear news from Spain; Caracol Radio (Bogotá) for Colombian Spanish, often described as easy to follow; Radio Con Vos for Argentine talk; LOS40 for music.',
      ],
    },
    ko: {
      title: '스페인어 라디오, 이렇게 들어 보세요',
      points: [
        '이 페이지에는 스페인, 멕시코, 아르헨티나, 콜롬비아 방송이 있고 억양이 꽤 다릅니다. 스페인(RNE, Cadena SER)은 z와 ce·ci를 영어 "th"처럼 발음하고 vosotros를 씁니다. 중남미는 "s" 소리로 발음하며, 아르헨티나(Radio Con Vos, Metro 95.1)는 tú 대신 vos를 쓰고 ll·y를 "쉬"처럼 발음하는 경우가 많습니다.',
        '스페인어는 단어를 이어 붙여 말해서 빠르게 들립니다. la amiga는 거의 한 단어처럼 들립니다. 주어를 생략해도 동사 어미가 누가, 언제 했는지 알려 주니 어미를 먼저 잡아 보세요.',
        '방송 추천: 또렷한 스페인 뉴스는 Radio Nacional de España – Radio 5 Todo noticias, 알아듣기 쉽다는 평이 많은 콜롬비아 스페인어는 Caracol Radio(보고타), 아르헨티나 토크는 Radio Con Vos, 음악은 LOS40.',
      ],
    },
    ja: {
      title: 'スペイン語のラジオを聞くときのコツ',
      points: [
        'このページにはスペイン、メキシコ、アルゼンチン、コロンビアの局があり、なまりがかなり違います。スペイン（RNE、Cadena SER）ではzやce・ciを英語の「th」のように発音し、vosotrosを使います。中南米は「s」の音で、アルゼンチン（Radio Con Vos、Metro 95.1）ではtúの代わりにvosを使い、ll・yを「シュ」のように発音することが多いです。',
        'スペイン語は単語をつなげて話すので速く聞こえます。la amigaはほぼ一語のように聞こえます。主語が省かれても、動詞の語尾で誰がいつしたかがわかるので、まず語尾を拾いましょう。',
        'おすすめの局：はっきりしたスペインのニュースならRadio Nacional de España – Radio 5 Todo noticias、聞き取りやすいと言われるコロンビアのスペイン語ならCaracol Radio（ボゴタ）、アルゼンチンのトークならRadio Con Vos、音楽ならLOS40。',
      ],
    },
    de: {
      title: 'Tipps zum Hören von spanischem Radio',
      points: [
        'Die Sender kommen aus Spanien, Mexiko, Argentinien und Kolumbien, und die Akzente unterscheiden sich. In Spanien (RNE, Cadena SER) klingen z und weiches c wie englisches „th“, und man sagt vosotros. Lateinamerika spricht ein „s“; in Argentinien (Radio Con Vos, Metro 95.1) sagt man vos, und ll/y klingt oft wie „sch“.',
        'Spanisch wirkt schnell, weil Wörter ineinanderfließen: la amiga klingt fast wie ein Wort. Achte auf die Verbendungen – sie verraten, wer handelt und wann, auch wenn das Subjekt fehlt.',
        'Sendertipps: Radio Nacional de España – Radio 5 Todo noticias für klare Nachrichten aus Spanien, Caracol Radio (Bogotá) für kolumbianisches Spanisch, das oft als gut verständlich gilt, Radio Con Vos für argentinische Gesprächssendungen, LOS40 für Musik.',
      ],
    },
    fr: {
      title: 'Conseils pour écouter la radio en espagnol',
      points: [
        'Les stations viennent d’Espagne, du Mexique, d’Argentine et de Colombie, avec des accents bien différents. En Espagne (RNE, Cadena SER), z et c doux se prononcent comme le « th » anglais et l’on dit vosotros. L’Amérique latine prononce un « s » ; en Argentine (Radio Con Vos, Metro 95.1), on dit vos et ll/y sonne souvent « ch ».',
        'L’espagnol paraît rapide car les mots s’enchaînent : la amiga se dit presque d’un seul bloc. Écoutez les terminaisons verbales : elles indiquent qui agit et quand, même sans sujet exprimé.',
        'Stations conseillées : Radio Nacional de España – Radio 5 Todo noticias pour une actualité claire depuis l’Espagne ; Caracol Radio (Bogotá) pour l’espagnol colombien, souvent jugé facile à suivre ; Radio Con Vos pour les débats argentins ; LOS40 pour la musique.',
      ],
    },
    'zh-hant': {
      title: '聽西班牙語廣播的小技巧',
      points: [
        '這裡有西班牙、墨西哥、阿根廷和哥倫比亞的電台，口音差很多。西班牙（RNE、Cadena SER）把 z 和 ce、ci 唸成像英語的「th」，並使用 vosotros；拉丁美洲唸成「s」，阿根廷（Radio Con Vos、Metro 95.1）用 vos 代替 tú，ll 和 y 常唸得像「ㄕ」。',
        '西班牙語會把單字連在一起唸，所以聽起來很快，la amiga 幾乎像一個字。就算省略主詞，動詞字尾也會告訴你是誰、什麼時候做的，先抓字尾。',
        '推薦電台：清楚的西班牙新聞可聽 Radio Nacional de España – Radio 5 Todo noticias；常被認為好懂的哥倫比亞西語可聽 Caracol Radio（波哥大）；阿根廷談話節目可聽 Radio Con Vos；音樂可聽 LOS40。',
      ],
    },
  },
};
