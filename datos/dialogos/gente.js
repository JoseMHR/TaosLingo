/* Diálogos · Con la gente */
/* Diez conversaciones sociales y de trabajo, turno a turno.
   A eres tú (el aprendiz); B es el nativo, con su rol en español en su primer turno. */

LINGO.dialogo('presentarse-en-una-fiesta', {
  grupo: 'Con la gente',
  nivel: 1,
  titulo: 'Presentarse en una fiesta',
  resumen: 'Conocer a alguien: nombre, de dónde eres, a qué te dedicas, cuánto tiempo llevas aquí.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Hola, soy Carlos. ¿Cómo te llamas?',
      en: 'Hi, I\'m Carlos. What\'s your name?',
      fr: 'Salut, je m\'appelle Carlos. Comment tu t\'appelles ?',
      it: 'Ciao, sono Carlos. Come ti chiami?',
      de: 'Hallo, ich bin Carlos. Wie heißt du?',
      ja: { t: 'はじめまして、カルロスです。お名前は', lec: 'はじめまして、カルロスです。おなまえは', rom: 'hajimemashite, Karurosu desu. Onamae wa', nota: 'Con alguien de tu edad en una fiesta basta el です/ます ligero; el nombre se pregunta solo con お名前は y tono de pregunta.' },
      ko: { t: '안녕하세요, 카를로스예요. 이름이 뭐예요', rom: 'annyeonghaseyo, Kareulloseuyeyo. Ireumi mwoyeyo' },
      zh: { t: '你好，我叫卡洛斯。你叫什么名字', rom: 'nǐhǎo, wǒ jiào Kǎluòsī. Nǐ jiào shénme míngzi' }
    },
    {
      quien: 'B', rol: 'Lucía',
      es: 'Hola, Carlos. Yo soy Lucía. Encantada.',
      en: 'Hi Carlos, I\'m Lucía. Nice to meet you.',
      fr: 'Salut Carlos, moi c\'est Lucía. Enchantée.',
      it: 'Ciao Carlos, io sono Lucía. Piacere.',
      de: 'Hallo Carlos, ich bin Lucía. Freut mich.',
      ja: { t: 'カルロスさん、ルシアです。よろしくお願いします', lec: 'カルロスさん、ルシアです。よろしくおねがいします', rom: 'Karurosu-san, Rushia desu. Yoroshiku onegaishimasu', nota: 'En japonés no hay "encantada": toda presentación se cierra con yoroshiku onegaishimasu.' },
      ko: { t: '안녕하세요 카를로스 씨, 루시아예요. 반가워요', rom: 'annyeonghaseyo Kareulloseu ssi, Rusiayeyo. Bangawoyo' },
      zh: { t: '你好卡洛斯，我叫露西亚。很高兴认识你', rom: 'nǐhǎo Kǎluòsī, wǒ jiào Lùxīyà. Hěn gāoxìng rènshi nǐ' }
    },
    {
      quien: 'A',
      es: 'Encantado, Lucía. ¿De dónde eres?',
      en: 'Nice to meet you too, Lucía. Where are you from?',
      fr: 'Enchanté, Lucía. Tu viens d\'où ?',
      it: 'Piacere, Lucía. Di dove sei?',
      de: 'Freut mich, Lucía. Woher kommst du?',
      ja: { t: 'こちらこそ。ルシアさんはどこ出身ですか', lec: 'こちらこそ。ルシアさんはどこしゅっしんですか', rom: 'kochira koso. Rushia-san wa doko shusshin desu ka' },
      ko: { t: '저도 반가워요. 루시아 씨는 어디 사람이에요', rom: 'jeodo bangawoyo. Rusia ssineun eodi saramieyo' },
      zh: { t: '我也很高兴认识你。露西亚，你是哪里人', rom: 'wǒ yě hěn gāoxìng rènshi nǐ. Lùxīyà, nǐ shì nǎlǐ rén' }
    },
    {
      quien: 'B',
      es: 'Soy de aquí, de Madrid. ¿Y tú?',
      en: 'I\'m from here, from Madrid. And you?',
      fr: 'Je suis d\'ici, de Madrid. Et toi ?',
      it: 'Sono di qui, di Madrid. E tu?',
      de: 'Ich bin von hier, aus Madrid. Und du?',
      ja: { t: '私は地元で、マドリード生まれです。カルロスさんは', lec: 'わたしはじもとで、マドリードうまれです。カルロスさんは', rom: 'watashi wa jimoto de, Madorīdo umare desu. Karurosu-san wa', nota: 'El "¿y tú?" japonés se hace con el nombre + さん + は; あなた suena distante y se evita.' },
      ko: { t: '여기 마드리드 사람이에요. 카를로스 씨는요', rom: 'yeogi Madeurideu saramieyo. Kareulloseu ssineunyo' },
      zh: { t: '我是这里人，马德里的。你呢', rom: 'wǒ shì zhèlǐ rén, Mǎdélǐ de. Nǐ ne' }
    },
    {
      quien: 'A',
      es: 'Soy de Valencia. Llevo dos meses aquí por trabajo.',
      en: 'I\'m from Valencia. I\'ve been here for two months, for work.',
      fr: 'Je suis de Valence. Je suis ici depuis deux mois pour le travail.',
      it: 'Sono di Valencia. Sono qui da due mesi per lavoro.',
      de: 'Ich komme aus Valencia. Ich bin seit zwei Monaten hier, wegen der Arbeit.',
      ja: { t: 'バレンシア出身で、仕事で二か月前に来ました', lec: 'バレンシアしゅっしんで、しごとでにかげつまえにきました', rom: 'Barenshia shusshin de, shigoto de nikagetsu mae ni kimashita' },
      ko: { t: '발렌시아에서 왔어요. 일 때문에 온 지 두 달 됐어요', rom: 'Ballensiaeseo wasseoyo. Il ttaemune on ji du dal dwaesseoyo' },
      zh: { t: '我是巴伦西亚人，因为工作来这儿两个月了', rom: 'wǒ shì Bālúnxīyà rén, yīnwèi gōngzuò lái zhèr liǎng ge yuè le' }
    },
    {
      quien: 'B',
      es: 'Ah, qué interesante. ¿Y a qué te dedicas?',
      en: 'Oh, interesting. And what do you do?',
      fr: 'Ah, intéressant. Et tu fais quoi dans la vie ?',
      it: 'Ah, interessante. E che lavoro fai?',
      de: 'Ah, interessant. Und was machst du beruflich?',
      ja: { t: 'へえ、そうなんですね。お仕事は何をしているんですか', lec: 'へえ、そうなんですね。おしごとはなにをしているんですか', rom: 'hē, sō nan desu ne. Oshigoto wa nani o shite iru n desu ka' },
      ko: { t: '아, 그렇군요. 무슨 일 하세요', rom: 'a, geureokunyo. Museun il haseyo' },
      zh: { t: '哦，是吗。你是做什么工作的', rom: 'ò, shì ma. Nǐ shì zuò shénme gōngzuò de' }
    },
    {
      quien: 'A',
      es: 'Soy programador. Trabajo en una empresa pequeña.',
      en: 'I\'m a programmer. I work at a small company.',
      fr: 'Je suis développeur. Je travaille dans une petite entreprise.',
      it: 'Sono programmatore. Lavoro in una piccola azienda.',
      de: 'Ich bin Programmierer. Ich arbeite in einer kleinen Firma.',
      ja: { t: 'プログラマーです。小さい会社で働いています', lec: 'プログラマーです。ちいさいかいしゃではたらいています', rom: 'puroguramā desu. Chiisai kaisha de hataraite imasu' },
      ko: { t: '개발자예요. 작은 회사에서 일해요', rom: 'gaebaljayeyo. Jageun hoesaeseo ilhaeyo' },
      zh: { t: '我是程序员，在一家小公司工作', rom: 'wǒ shì chéngxùyuán, zài yì jiā xiǎo gōngsī gōngzuò' }
    },
    {
      quien: 'B',
      es: '¡Pues bienvenido a Madrid! ¿Te traigo algo de beber?',
      en: 'Well, welcome to Madrid! Can I get you something to drink?',
      fr: 'Alors bienvenue à Madrid ! Je t\'apporte quelque chose à boire ?',
      it: 'Benvenuto a Madrid, allora! Ti porto qualcosa da bere?',
      de: 'Dann willkommen in Madrid! Soll ich dir was zu trinken holen?',
      ja: { t: 'じゃあ、マドリードへようこそ。何か飲み物を取ってきましょうか', lec: 'じゃあ、マドリードへようこそ。なにかのみものをとってきましょうか', rom: 'jā, Madorīdo e yōkoso. Nanika nomimono o totte kimashō ka' },
      ko: { t: '그럼 마드리드에 온 걸 환영해요! 뭐 마실 거 가져다 드릴까요', rom: 'geureom Madeurideue on geol hwanyeonghaeyo! Mwo masil geo gajyeoda deurilkkayo' },
      zh: { t: '那欢迎来到马德里！要我给你拿点喝的吗', rom: 'nà huānyíng láidào Mǎdélǐ! Yào wǒ gěi nǐ ná diǎn hē de ma' }
    }
  ]
});

LINGO.dialogo('quedar-con-alguien', {
  grupo: 'Con la gente',
  nivel: 1,
  titulo: 'Quedar con alguien',
  resumen: 'Proponer un plan, día, hora, lugar y confirmar.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Oye, ¿te apetece tomar algo esta semana?',
      en: 'Hey, want to grab a drink this week?',
      fr: 'Dis, ça te dit de prendre un verre cette semaine ?',
      it: 'Ehi, ti va di prendere qualcosa da bere questa settimana?',
      de: 'Hey, hast du Lust, diese Woche was trinken zu gehen?',
      ja: { t: 'ねえ、今週飲みに行かない', lec: 'ねえ、こんしゅうのみにいかない', rom: 'nē, konshū nomi ni ikanai', nota: 'Entre amigos el japonés usa la forma llana (行かない); la cortés (行きませんか) sonaría distante. El no final es invitación, no negación.' },
      ko: { t: '저기, 이번 주에 한잔할래요', rom: 'jeogi, ibeon jue hanjanhallaeyo', nota: 'Entre amigos íntimos de la misma edad lo normal es el 반말 (한잔할래?); el 해요체 encaja con amigos más recientes.' },
      zh: { t: '哎，这周想不想出去喝一杯', rom: 'āi, zhè zhōu xiǎng bu xiǎng chūqù hē yì bēi' }
    },
    {
      quien: 'B', rol: 'Un amigo',
      es: '¡Sí, claro! ¿Qué día te viene bien?',
      en: 'Sure! What day works for you?',
      fr: 'Oui, carrément ! Quel jour t\'arrange ?',
      it: 'Sì, certo! Che giorno ti va bene?',
      de: 'Ja, klar! Welcher Tag passt dir?',
      ja: { t: 'いいね！何曜日がいい', lec: 'いいね！なんようびがいい', rom: 'ii ne! Nan\'yōbi ga ii' },
      ko: { t: '그래요! 무슨 요일이 괜찮아요', rom: 'geuraeyo! Museun yoiri gwaenchanayo' },
      zh: { t: '好啊！你哪天方便', rom: 'hǎo a! Nǐ nǎ tiān fāngbiàn' }
    },
    {
      quien: 'A',
      es: '¿El jueves por la tarde?',
      en: 'Thursday afternoon?',
      fr: 'Jeudi après-midi ?',
      it: 'Giovedì pomeriggio?',
      de: 'Donnerstagnachmittag?',
      ja: { t: '木曜日の午後は', lec: 'もくようびのごごは', rom: 'mokuyōbi no gogo wa' },
      ko: { t: '목요일 오후는 어때요', rom: 'mogyoil ohuneun eottaeyo' },
      zh: { t: '星期四下午怎么样', rom: 'xīngqīsì xiàwǔ zěnmeyàng' }
    },
    {
      quien: 'B',
      es: 'El jueves no puedo. ¿Qué tal el viernes?',
      en: 'I can\'t on Thursday. How about Friday?',
      fr: 'Jeudi je ne peux pas. Vendredi, ça irait ?',
      it: 'Giovedì non posso. Che ne dici di venerdì?',
      de: 'Donnerstag kann ich nicht. Wie wäre es mit Freitag?',
      ja: { t: '木曜はちょっと…。金曜なら大丈夫', lec: 'もくようはちょっと…。きんようならだいじょうぶ', rom: 'mokuyō wa chotto… Kinyō nara daijōbu', nota: 'El ちょっと… con pausa es el "no puedo" japonés: decir だめです directo suena brusco.' },
      ko: { t: '목요일은 안 돼요. 금요일은 어때요', rom: 'mogyoireun an dwaeyo. Geumyoireun eottaeyo' },
      zh: { t: '星期四我不行。星期五怎么样', rom: 'xīngqīsì wǒ bù xíng. Xīngqīwǔ zěnmeyàng' }
    },
    {
      quien: 'A',
      es: 'Perfecto. ¿A qué hora?',
      en: 'Perfect. What time?',
      fr: 'Parfait. À quelle heure ?',
      it: 'Perfetto. A che ora?',
      de: 'Perfekt. Um wie viel Uhr?',
      ja: { t: 'いいよ。何時にする', lec: 'いいよ。なんじにする', rom: 'ii yo. Nanji ni suru' },
      ko: { t: '좋아요. 몇 시가 좋아요', rom: 'joayo. Myeot siga joayo' },
      zh: { t: '好啊。几点', rom: 'hǎo a. Jǐ diǎn' }
    },
    {
      quien: 'B',
      es: '¿A las siete en el café de la plaza?',
      en: 'Seven at the café on the square?',
      fr: 'À sept heures au café de la place ?',
      it: 'Alle sette al bar della piazza?',
      de: 'Um sieben im Café am Platz?',
      ja: { t: '七時に広場のカフェでどう', lec: 'しちじにひろばのカフェでどう', rom: 'shichiji ni hiroba no kafe de dō' },
      ko: { t: '일곱 시에 광장 카페에서 만날까요', rom: 'ilgop sie gwangjang kapeeseo mannalkkayo' },
      zh: { t: '七点，在广场的咖啡馆见，怎么样', rom: 'qī diǎn, zài guǎngchǎng de kāfēiguǎn jiàn, zěnmeyàng' }
    },
    {
      quien: 'A',
      es: 'Vale. El viernes a las siete en el café de la plaza.',
      en: 'OK. Friday at seven at the café on the square.',
      fr: 'Ça marche. Vendredi, sept heures, au café de la place.',
      it: 'Va bene. Venerdì alle sette al bar della piazza.',
      de: 'Alles klar. Freitag um sieben im Café am Platz.',
      ja: { t: 'オッケー。金曜七時、広場のカフェね', lec: 'オッケー。きんようしちじ、ひろばのカフェね', rom: 'okkē. Kinyō shichiji, hiroba no kafe ne' },
      ko: { t: '알겠어요. 금요일 일곱 시, 광장 카페에서요', rom: 'algesseoyo. Geumyoil ilgop si, gwangjang kapeeseoyo' },
      zh: { t: '好，那就星期五七点，广场的咖啡馆', rom: 'hǎo, nà jiù xīngqīwǔ qī diǎn, guǎngchǎng de kāfēiguǎn' }
    },
    {
      quien: 'B',
      es: '¡Ahí nos vemos!',
      en: 'See you there!',
      fr: 'On se retrouve là-bas !',
      it: 'Ci vediamo lì!',
      de: 'Bis dahin!',
      ja: { t: 'じゃあ、金曜にね', lec: 'じゃあ、きんようにね', rom: 'jā, kinyō ni ne' },
      ko: { t: '그때 거기서 봐요', rom: 'geuttae geogiseo bwayo' },
      zh: { t: '到时候见', rom: 'dào shíhou jiàn', lit: 'al llegar el momento, ver' }
    }
  ]
});

LINGO.dialogo('primera-reunion', {
  grupo: 'Con la gente',
  nivel: 1,
  titulo: 'Empezar una reunión de trabajo',
  resumen: 'Presentarte, tu equipo, a qué te dedicas y una agenda breve.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Buenos días. Soy Carlos García, del equipo de desarrollo.',
      en: 'Good morning. I\'m Carlos García, from the development team.',
      fr: 'Bonjour. Je suis Carlos García, de l\'équipe de développement.',
      it: 'Buongiorno. Sono Carlos García, del team di sviluppo.',
      de: 'Guten Morgen. Ich bin Carlos García, vom Entwicklerteam.',
      ja: { t: 'おはようございます。開発チームのカルロス・ガルシアです', lec: 'おはようございます。かいはつチームのカルロス・ガルシアです', rom: 'ohayō gozaimasu. Kaihatsu chīmu no Karurosu Garushia desu', nota: 'En la primera reunión de trabajo en Japón se entrega la tarjeta de visita (名刺, meishi) con las dos manos al presentarse.' },
      ko: { t: '안녕하세요. 개발팀 카를로스 가르시아입니다', rom: 'annyeonghaseyo. Gaebaltim Kareulloseu Gareusiaimnida' },
      zh: { t: '大家好，我是开发团队的卡洛斯·加西亚', rom: 'dàjiā hǎo, wǒ shì kāifā tuánduì de Kǎluòsī Jiāxīyà' }
    },
    {
      quien: 'B', rol: 'La jefa de equipo',
      es: 'Bienvenido, Carlos. Soy Ana, la jefa de equipo.',
      en: 'Welcome, Carlos. I\'m Ana, the team lead.',
      fr: 'Bienvenue, Carlos. Je suis Ana, la cheffe d\'équipe.',
      it: 'Benvenuto, Carlos. Sono Ana, la responsabile del team.',
      de: 'Willkommen, Carlos. Ich bin Ana, die Teamleiterin.',
      ja: { t: 'ようこそ、カルロスさん。チームリーダーのアナです', rom: 'yōkoso, Karurosu-san. Chīmu rīdā no Ana desu' },
      ko: { t: '환영합니다, 카를로스 씨. 팀장 아나입니다', rom: 'hwanyeonghamnida, Kareulloseu ssi. Timjang Anaimnida' },
      zh: { t: '欢迎你，卡洛斯。我是安娜，团队负责人', rom: 'huānyíng nǐ, Kǎluòsī. Wǒ shì Ānnà, tuánduì fùzérén' }
    },
    {
      quien: 'A',
      es: 'Encantado. Es mi primera reunión con este equipo.',
      en: 'Nice to meet you. This is my first meeting with this team.',
      fr: 'Enchanté. C\'est ma première réunion avec cette équipe.',
      it: 'Piacere. È la mia prima riunione con questo team.',
      de: 'Freut mich. Das ist mein erstes Meeting mit diesem Team.',
      ja: { t: 'よろしくお願いします。このチームの会議は初めてです', lec: 'よろしくおねがいします。このチームのかいぎははじめてです', rom: 'yoroshiku onegaishimasu. Kono chīmu no kaigi wa hajimete desu', nota: 'En japonés la presentación se cierra con yoroshiku onegaishimasu, no con un "encantado".' },
      ko: { t: '만나서 반갑습니다. 이 팀 회의는 처음이에요', rom: 'mannaseo bangapseumnida. I tim hoeuineun cheoeumieyo' },
      zh: { t: '很高兴认识大家。这是我第一次参加这个团队的会', rom: 'hěn gāoxìng rènshi dàjiā. Zhè shì wǒ dì-yī cì cānjiā zhège tuánduì de huì' }
    },
    {
      quien: 'B',
      es: 'Cuéntanos un poco a qué te dedicas.',
      en: 'Tell us a bit about what you do.',
      fr: 'Parlez-nous un peu de votre travail.',
      it: 'Ci racconti un po\' di cosa si occupa.',
      de: 'Erzähl uns ein bisschen, was du machst.',
      ja: { t: 'では、少し自己紹介をお願いします', lec: 'では、すこしじこしょうかいをおねがいします', rom: 'dewa, sukoshi jikoshōkai o onegaishimasu', aprox: true, nota: 'En Japón se pide directamente el jikoshōkai, la autopresentación: es un formato esperado que conviene llevar preparado.' },
      ko: { t: '간단하게 자기소개 좀 해 주세요', rom: 'gandanhage jagisogae jom hae juseyo', aprox: true, lit: 'haga una breve autopresentación', nota: 'También en Corea la autopresentación (자기소개) es el formato estándar de arranque.' },
      zh: { t: '你先简单介绍一下自己吧', rom: 'nǐ xiān jiǎndān jièshào yíxià zìjǐ ba' }
    },
    {
      quien: 'A',
      es: 'Soy desarrollador. Llevo cinco años haciendo aplicaciones web.',
      en: 'I\'m a developer. I\'ve been building web applications for five years.',
      fr: 'Je suis développeur. Je fais des applications web depuis cinq ans.',
      it: 'Sono sviluppatore. Faccio applicazioni web da cinque anni.',
      de: 'Ich bin Entwickler. Ich mache seit fünf Jahren Webanwendungen.',
      ja: { t: 'エンジニアです。五年間、ウェブアプリを作ってきました', lec: 'エンジニアです。ごねんかん、ウェブアプリをつくってきました', rom: 'enjinia desu. Gonenkan, webu apuri o tsukutte kimashita', nota: 'El desarrollador de software se presenta como enjinia, "ingeniero".' },
      ko: { t: '개발자입니다. 5년 동안 웹 애플리케이션을 만들어 왔습니다', rom: 'gaebaljaimnida. Onyeon dongan web aepeullikeisyeoneul mandeureo watseumnida' },
      zh: { t: '我是程序员，做网页应用五年了', rom: 'wǒ shì chéngxùyuán, zuò wǎngyè yìngyòng wǔ nián le' }
    },
    {
      quien: 'B',
      es: 'Perfecto. Bueno, empecemos: hoy veremos el plan del proyecto.',
      en: 'Great. Well, let\'s start: today we\'ll go over the project plan.',
      fr: 'Parfait. Bon, commençons : aujourd\'hui on va voir le plan du projet.',
      it: 'Perfetto. Bene, iniziamo: oggi vediamo il piano del progetto.',
      de: 'Sehr gut. Fangen wir an: heute besprechen wir den Projektplan.',
      ja: { t: 'では、始めましょう。今日はプロジェクトの計画を見ます', lec: 'では、はじめましょう。きょうはプロジェクトのけいかくをみます', rom: 'dewa, hajimemashō. Kyō wa purojekuto no keikaku o mimasu' },
      ko: { t: '좋아요. 그럼 시작합시다. 오늘은 프로젝트 계획을 볼게요', rom: 'joayo. Geureom sijakhapsida. Oneureun peurojekteu gyehoegeul bolgeyo' },
      zh: { t: '好，那我们就开始吧。今天看一下项目计划', rom: 'hǎo, nà wǒmen jiù kāishǐ ba. Jīntiān kàn yíxià xiàngmù jìhuà' }
    },
    {
      quien: 'A',
      es: 'De acuerdo. Si tengo alguna duda, ¿puedo interrumpir?',
      en: 'OK. If I have a question, can I interrupt?',
      fr: 'D\'accord. Si j\'ai une question, je peux interrompre ?',
      it: 'D\'accordo. Se ho una domanda, posso interrompere?',
      de: 'Alles klar. Wenn ich eine Frage habe, darf ich unterbrechen?',
      ja: { t: 'わかりました。質問があったら、途中で聞いてもいいですか', lec: 'わかりました。しつもんがあったら、とちゅうできいてもいいですか', rom: 'wakarimashita. Shitsumon ga attara, tochū de kiite mo ii desu ka' },
      ko: { t: '알겠어요. 궁금한 게 있으면 중간에 질문해도 될까요', rom: 'algesseoyo. Gunggeumhan ge isseumyeon junggane jilmunhaedo doelkkayo' },
      zh: { t: '好的。如果有问题，我可以中途提问吗', rom: 'hǎo de. Rúguǒ yǒu wèntí, wǒ kěyǐ zhōngtú tíwèn ma' }
    },
    {
      quien: 'B',
      es: 'Claro, cuando quieras. Venga, vamos allá.',
      en: 'Of course, anytime. Alright, let\'s get to it.',
      fr: 'Bien sûr, quand vous voulez. Allez, on commence.',
      it: 'Certo, quando vuole. Bene, cominciamo.',
      de: 'Natürlich, jederzeit. Gut, dann legen wir los.',
      ja: { t: 'もちろん、いつでもどうぞ。では、始めましょう', lec: 'もちろん、いつでもどうぞ。では、はじめましょう', rom: 'mochiron, itsudemo dōzo. Dewa, hajimemashō' },
      ko: { t: '물론이죠, 언제든지요. 자, 시작하겠습니다', rom: 'mullonijyo, eonjedeunjiyo. Ja, sijakhagesseumnida' },
      zh: { t: '当然可以，随时都行。那我们就开始吧', rom: 'dāngrán kěyǐ, suíshí dōu xíng. Nà wǒmen jiù kāishǐ ba' }
    }
  ]
});

LINGO.dialogo('videollamada', {
  grupo: 'Con la gente',
  nivel: 1,
  titulo: 'Una videollamada con problemas',
  resumen: 'No se oye, compartir pantalla y pedir que repitan.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Hola, ¿me oís?',
      en: 'Hi, can you hear me?',
      fr: 'Salut, vous m\'entendez ?',
      it: 'Ciao, mi sentite?',
      de: 'Hallo, könnt ihr mich hören?',
      ja: { t: 'こんにちは、聞こえますか', lec: 'こんにちは、きこえますか', rom: 'konnichiwa, kikoemasu ka' },
      ko: { t: '안녕하세요, 들리세요', rom: 'annyeonghaseyo, deulliseyo' },
      zh: { t: '大家好，听得到吗', rom: 'dàjiā hǎo, tīng de dào ma' }
    },
    {
      quien: 'B', rol: 'Una compañera',
      es: 'Te oigo, pero muy bajo.',
      en: 'I can hear you, but it\'s very quiet.',
      fr: 'Je t\'entends, mais c\'est très bas.',
      it: 'Ti sento, ma molto piano.',
      de: 'Ich höre dich, aber ganz leise.',
      ja: { t: '聞こえますが、声が小さいです', lec: 'きこえますが、こえがちいさいです', rom: 'kikoemasu ga, koe ga chiisai desu' },
      ko: { t: '들려요, 근데 소리가 너무 작아요', rom: 'deullyeoyo, geunde soriga neomu jagayo' },
      zh: { t: '听得到，但是声音有点小', rom: 'tīng de dào, dànshì shēngyīn yǒudiǎn xiǎo' }
    },
    {
      quien: 'A',
      es: '¿Y ahora? He subido el volumen.',
      en: 'And now? I\'ve turned up the volume.',
      fr: 'Et là ? J\'ai monté le volume.',
      it: 'E adesso? Ho alzato il volume.',
      de: 'Und jetzt? Ich habe die Lautstärke hochgedreht.',
      ja: { t: '今はどうですか。音量を上げました', lec: 'いまはどうですか。おんりょうをあげました', rom: 'ima wa dō desu ka. Onryō o agemashita' },
      ko: { t: '지금은요? 볼륨을 올렸어요', rom: 'jigeumeunyo? Bollyumeul ollyeosseoyo' },
      zh: { t: '现在呢？我把音量调大了', rom: 'xiànzài ne? Wǒ bǎ yīnliàng tiáo dà le' }
    },
    {
      quien: 'B',
      es: 'Ahora sí, perfecto.',
      en: 'Yes, now it\'s perfect.',
      fr: 'Là, c\'est parfait.',
      it: 'Ora sì, perfetto.',
      de: 'Jetzt passt es, perfekt.',
      ja: { t: 'はい、今はばっちりです', lec: 'はい、いまはばっちりです', rom: 'hai, ima wa bacchiri desu' },
      ko: { t: '네, 지금은 잘 들려요', rom: 'ne, jigeumeun jal deullyeoyo' },
      zh: { t: '现在可以了，很清楚', rom: 'xiànzài kěyǐ le, hěn qīngchu' }
    },
    {
      quien: 'A',
      es: 'Voy a compartir pantalla. ¿Se ve?',
      en: 'I\'m going to share my screen. Can you see it?',
      fr: 'Je vais partager mon écran. Vous le voyez ?',
      it: 'Ora condivido lo schermo. Si vede?',
      de: 'Ich teile jetzt meinen Bildschirm. Seht ihr ihn?',
      ja: { t: '画面を共有します。見えますか', lec: 'がめんをきょうゆうします。みえますか', rom: 'gamen o kyōyū shimasu. Miemasu ka' },
      ko: { t: '화면 공유할게요. 보이세요', rom: 'hwamyeon gongyuhalgeyo. Boiseyo' },
      zh: { t: '我来共享屏幕。看得到吗', rom: 'wǒ lái gòngxiǎng píngmù. Kàn dé dào ma' }
    },
    {
      quien: 'B',
      es: 'No se ve nada… Espera, ahora sí.',
      en: 'I can\'t see anything… Wait, now it\'s there.',
      fr: 'On ne voit rien… Attends, là c\'est bon.',
      it: 'Non si vede niente… Aspetta, ora sì.',
      de: 'Ich sehe nichts… Warte, jetzt geht\'s.',
      ja: { t: 'まだ見えません…あ、見えました', lec: 'まだみえません…あ、みえました', rom: 'mada miemasen… a, miemashita' },
      ko: { t: '아직 안 보여요… 어, 이제 보여요', rom: 'ajik an boyeoyo… eo, ije boyeoyo' },
      zh: { t: '还看不到……哎，现在看到了', rom: 'hái kàn bu dào… āi, xiànzài kàndào le' }
    },
    {
      quien: 'A',
      es: 'Perdona, se me ha cortado un momento. ¿Puedes repetir lo último?',
      en: 'Sorry, I got cut off for a moment. Can you repeat the last part?',
      fr: 'Pardon, ça a coupé un instant. Tu peux répéter la fin ?',
      it: 'Scusa, è caduta la linea un attimo. Puoi ripetere l\'ultima parte?',
      de: 'Entschuldige, die Verbindung war kurz weg. Kannst du das Letzte wiederholen?',
      ja: { t: 'すみません、一瞬切れてしまいました。最後のところをもう一度お願いできますか', lec: 'すみません、いっしゅんきれてしまいました。さいごのところをもういちどおねがいできますか', rom: 'sumimasen, isshun kirete shimaimashita. Saigo no tokoro o mō ichido onegai dekimasu ka' },
      ko: { t: '죄송해요, 잠깐 연결이 끊겼어요. 마지막 부분 다시 말해 주세요', rom: 'joesonghaeyo, jamkkan yeongyeori kkeunkyeosseoyo. Majimak bubun dasi malhae juseyo' },
      zh: { t: '不好意思，刚才断了一下。最后那段能再说一遍吗', rom: 'bù hǎoyìsi, gāngcái duàn le yíxià. Zuìhòu nà duàn néng zài shuō yíbiàn ma' }
    }
  ]
});

LINGO.dialogo('en-casa-de-un-amigo', {
  grupo: 'Con la gente',
  nivel: 2,
  titulo: 'Te invitan a casa',
  resumen: 'Llegada, zapatos, la comida, los cumplidos y la despedida.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: '¡Hola! Gracias por invitarme.',
      en: 'Hi! Thanks for inviting me.',
      fr: 'Salut ! Merci de m\'avoir invité.',
      it: 'Ciao! Grazie per avermi invitato.',
      de: 'Hallo! Danke für die Einladung.',
      ja: { t: 'こんにちは。今日は呼んでくれてありがとうございます', lec: 'こんにちは。きょうはよんでくれてありがとうございます', rom: 'konnichiwa. Kyō wa yonde kurete arigatō gozaimasu' },
      ko: { t: '안녕하세요! 초대해 줘서 고마워요', rom: 'annyeonghaseyo! Chodaehae jwoseo gomawoyo' },
      zh: { t: '你好！谢谢你邀请我', rom: 'nǐ hǎo! Xièxie nǐ yāoqǐng wǒ' }
    },
    {
      quien: 'B', rol: 'La anfitriona',
      es: '¡Bienvenido! Pasa, pasa.',
      en: 'Welcome! Come on in.',
      fr: 'Bienvenue ! Entre, entre.',
      it: 'Benvenuto! Entra, entra.',
      de: 'Willkommen! Komm rein.',
      ja: { t: 'ようこそ。さあ、上がって上がって', lec: 'ようこそ。さあ、あがってあがって', rom: 'yōkoso. Sā, agatte agatte', nota: 'En Japón se invita a entrar con 上がって ("sube"), porque la entrada (genkan) está un escalón por debajo de la casa.' },
      ko: { t: '어서 와요. 들어오세요', rom: 'eoseo wayo. Deureooseyo' },
      zh: { t: '欢迎欢迎！快进来', rom: 'huānyíng huānyíng! Kuài jìnlai' }
    },
    {
      quien: 'A',
      es: '¿Me quito los zapatos?',
      en: 'Should I take my shoes off?',
      fr: 'J\'enlève mes chaussures ?',
      it: 'Mi tolgo le scarpe?',
      de: 'Soll ich die Schuhe ausziehen?',
      ja: { t: 'お邪魔します', lec: 'おじゃまします', rom: 'ojama shimasu', aprox: true, lit: 'voy a molestar', nota: 'En Japón no se pregunta: se entra diciendo ojama shimasu y los zapatos se quitan siempre en el genkan, sin preguntar.' },
      ko: { t: '신발 벗을게요', rom: 'sinbal beoseulgeyo', aprox: true, lit: 'me quito los zapatos', nota: 'En Corea tampoco se pregunta: te los quitas en la entrada y se avisa así, en afirmación.' },
      zh: { t: '我要换鞋吗', rom: 'wǒ yào huàn xié ma', nota: 'En China es normal que te ofrezcan zapatillas de casa (拖鞋) al entrar; preguntar así suena natural.' }
    },
    {
      quien: 'B',
      es: 'No hace falta. Estás en tu casa.',
      en: 'No need. Make yourself at home.',
      fr: 'Non, pas la peine. Tu es chez toi.',
      it: 'Non serve. Fai come a casa tua.',
      de: 'Nicht nötig. Fühl dich wie zu Hause.',
      ja: { t: 'スリッパをどうぞ', lec: 'スリッパをどうぞ', rom: 'surippa o dōzo', aprox: true, lit: 'aquí tiene zapatillas', nota: 'La respuesta japonesa real: el anfitrión te ofrece zapatillas de casa, porque los zapatos se quitan siempre.' },
      ko: { t: '네, 거기에 두시면 돼요', rom: 'ne, geogie dusimyeon dwaeyo', aprox: true, lit: 'sí, déjelos ahí', nota: 'En Corea los zapatos se quitan siempre en casa, así que lo natural es indicarte dónde dejarlos.' },
      zh: { t: '不用换，把这儿当自己家', rom: 'búyòng huàn, bǎ zhèr dāng zìjǐ jiā' }
    },
    {
      quien: 'A',
      es: 'Qué bonita es tu casa.',
      en: 'Your home is lovely.',
      fr: 'C\'est très joli chez toi.',
      it: 'Che bella casa che hai!',
      de: 'Du hast es echt schön hier!',
      ja: { t: '素敵なお家ですね', lec: 'すてきなおうちですね', rom: 'suteki na ouchi desu ne' },
      ko: { t: '집이 정말 예뻐요', rom: 'jibi jeongmal yeppeoyo' },
      zh: { t: '你家真漂亮', rom: 'nǐ jiā zhēn piàoliang' }
    },
    {
      quien: 'B',
      es: 'Gracias. Ponte cómodo. ¿Qué quieres beber?',
      en: 'Thanks. Make yourself comfortable. What would you like to drink?',
      fr: 'Merci. Mets-toi à l\'aise. Tu veux boire quoi ?',
      it: 'Grazie. Mettiti comodo. Cosa vuoi da bere?',
      de: 'Danke. Mach es dir bequem. Was möchtest du trinken?',
      ja: { t: 'いえいえ。楽にしてください。飲み物は何がいいですか', lec: 'いえいえ。らくにしてください。のみものはなにがいいですか', rom: 'ieie. Raku ni shite kudasai. Nomimono wa nani ga ii desu ka', nota: 'En Japón el cumplido primero se rechaza con modestia (いえいえ, "qué va") antes de aceptarse.' },
      ko: { t: '고마워요. 편하게 계세요. 뭐 마실래요', rom: 'gomawoyo. Pyeonhage gyeseyo. Mwo masillaeyo' },
      zh: { t: '谢谢。别客气，随便坐。你想喝点什么', rom: 'xièxie. Bié kèqi, suíbiàn zuò. Nǐ xiǎng hē diǎn shénme', nota: '别客气 (bié kèqi, "no te cortes") es la frase del anfitrión chino por excelencia.' }
    },
    {
      quien: 'A',
      es: 'Un agua, por favor. Qué bien huele la comida.',
      en: 'Water, please. The food smells amazing.',
      fr: 'De l\'eau, s\'il te plaît. Ça sent super bon.',
      it: 'Un\'acqua, per favore. Che buon profumo.',
      de: 'Ein Wasser, bitte. Das Essen riecht toll.',
      ja: { t: 'お水をください。すごくいい匂いですね', lec: 'おみずをください。すごくいいにおいですね', rom: 'omizu o kudasai. Sugoku ii nioi desu ne' },
      ko: { t: '물 주세요. 음식 냄새가 정말 좋아요', rom: 'mul juseyo. Eumsik naemsaega jeongmal joayo' },
      zh: { t: '一杯水，谢谢。菜闻着真香', rom: 'yì bēi shuǐ, xièxie. Cài wénzhe zhēn xiāng' }
    },
    {
      quien: 'B',
      es: 'Prueba esto. Es un plato típico de aquí.',
      en: 'Try this. It\'s a typical dish from here.',
      fr: 'Goûte ça. C\'est un plat typique d\'ici.',
      it: 'Assaggia questo. È un piatto tipico di qui.',
      de: 'Probier das mal. Das ist ein typisches Gericht von hier.',
      ja: { t: 'これ、食べてみてください。ここの郷土料理です', lec: 'これ、たべてみてください。ここのきょうどりょうりです', rom: 'kore, tabete mite kudasai. Koko no kyōdo ryōri desu' },
      ko: { t: '이거 한번 드셔 보세요. 여기 대표 음식이에요', rom: 'igeo hanbeon deusyeo boseyo. Yeogi daepyo eumsigieyo' },
      zh: { t: '尝尝这个，是这儿的特色菜', rom: 'chángchang zhège, shì zhèr de tèsè cài' }
    },
    {
      quien: 'A',
      es: 'Está delicioso. Se me hace tarde, tengo que irme. Gracias por todo.',
      en: 'It\'s delicious. Well, it\'s getting late, I have to go. Thanks for everything.',
      fr: 'C\'est délicieux. Bon, il se fait tard, je dois y aller. Merci pour tout.',
      it: 'È delizioso. Be\', si è fatto tardi, devo andare. Grazie di tutto.',
      de: 'Es ist köstlich. Also, es wird spät, ich muss los. Danke für alles.',
      ja: { t: 'とてもおいしかったです。そろそろ失礼します。今日はありがとうございました', lec: 'とてもおいしかったです。そろそろしつれいします。きょうはありがとうございました', rom: 'totemo oishikatta desu. Sorosoro shitsurei shimasu. Kyō wa arigatō gozaimashita', nota: 'そろそろ失礼します ("ya voy a retirarme") es la fórmula japonesa para anunciar la marcha; no se dice simplemente "me voy".' },
      ko: { t: '정말 맛있어요. 벌써 늦었네요, 이제 가 봐야겠어요. 오늘 정말 고마웠어요', rom: 'jeongmal masisseoyo. Beolsseo neujeonneyo, ije ga bwayagesseoyo. Oneul jeongmal gomawosseoyo' },
      zh: { t: '太好吃了。不早了，我得走了。今天谢谢你', rom: 'tài hǎochī le. Bù zǎo le, wǒ děi zǒu le. Jīntiān xièxie nǐ' }
    }
  ]
});

LINGO.dialogo('charla-de-ascensor', {
  grupo: 'Con la gente',
  nivel: 2,
  titulo: 'Charla de ascensor',
  resumen: 'Small talk con un vecino: el tiempo, el fin de semana, los planes.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Buenos días. Qué frío hace hoy, ¿no?',
      en: 'Morning. Cold today, isn\'t it?',
      fr: 'Bonjour. Il fait froid aujourd\'hui, non ?',
      it: 'Buongiorno. Freddo oggi, eh?',
      de: 'Guten Morgen. Kalt heute, nicht?',
      ja: { t: 'おはようございます。今日は寒いですね', lec: 'おはようございます。きょうはさむいですね', rom: 'ohayō gozaimasu. Kyō wa samui desu ne', nota: 'El tiempo es el small talk por excelencia en Japón: el ね final busca la complicidad del otro.' },
      ko: { t: '안녕하세요. 오늘 많이 춥죠', rom: 'annyeonghaseyo. Oneul mani chupjyo', nota: 'El 죠 final busca el acuerdo del otro, como el "¿no?" español.' },
      zh: { t: '早上好。今天真冷啊', rom: 'zǎoshang hǎo. Jīntiān zhēn lěng a', nota: 'Entre vecinos mayores aún se oye 吃了吗 ("¿has comido?") como saludo-fórmula, sin esperar respuesta real; hoy basta con comentar el tiempo.' }
    },
    {
      quien: 'B', rol: 'Un vecino',
      es: 'La verdad que sí. Y parece que va a llover.',
      en: 'It really is. And it looks like rain.',
      fr: 'C\'est vrai. Et on dirait qu\'il va pleuvoir.',
      it: 'Davvero. E sembra che stia per piovere.',
      de: 'Stimmt. Und es sieht nach Regen aus.',
      ja: { t: '本当ですね。雨が降りそうです', lec: 'ほんとうですね。あめがふりそうです', rom: 'hontō desu ne. Ame ga furisō desu' },
      ko: { t: '그러게요. 비가 올 것 같아요', rom: 'geureogeyo. Biga ol geot gatayo' },
      zh: { t: '可不是嘛。看样子要下雨了', rom: 'kě búshì ma. Kàn yàngzi yào xiàyǔ le' }
    },
    {
      quien: 'A',
      es: 'Por fin es viernes. Qué semana más larga.',
      en: 'Finally it\'s Friday. What a long week.',
      fr: 'Enfin vendredi. Quelle longue semaine !',
      it: 'Finalmente venerdì. Che settimana lunga!',
      de: 'Endlich Freitag. Was für eine lange Woche.',
      ja: { t: 'やっと金曜日ですね。長い一週間でした', lec: 'やっときんようびですね。ながいいっしゅうかんでした', rom: 'yatto kinyōbi desu ne. Nagai isshūkan deshita' },
      ko: { t: '드디어 금요일이네요. 긴 한 주였어요', rom: 'deudieo geumyoirineyo. Gin han juyeosseoyo' },
      zh: { t: '终于到星期五了。这个星期真长', rom: 'zhōngyú dào xīngqīwǔ le. Zhège xīngqī zhēn cháng' }
    },
    {
      quien: 'B',
      es: 'Sí. ¿Tienes planes para el fin de semana?',
      en: 'Yeah. Got any plans for the weekend?',
      fr: 'Ouais. Tu as des projets pour le week-end ?',
      it: 'Già. Hai programmi per il fine settimana?',
      de: 'Ja. Hast du Pläne fürs Wochenende?',
      ja: { t: 'そうですね。週末は何か予定がありますか', lec: 'そうですね。しゅうまつはなにかよていがありますか', rom: 'sō desu ne. Shūmatsu wa nanika yotei ga arimasu ka' },
      ko: { t: '네. 주말에 뭐 계획 있으세요', rom: 'ne. Jumare mwo gyehoek isseuseyo' },
      zh: { t: '是啊。你周末有什么安排吗', rom: 'shì a. Nǐ zhōumò yǒu shénme ānpái ma' }
    },
    {
      quien: 'A',
      es: 'No mucho. Quizá vaya a la montaña si no llueve.',
      en: 'Not much. Maybe I\'ll go to the mountains if it doesn\'t rain.',
      fr: 'Pas grand-chose. J\'irai peut-être à la montagne s\'il ne pleut pas.',
      it: 'Niente di che. Forse vado in montagna se non piove.',
      de: 'Nicht viel. Vielleicht gehe ich in die Berge, wenn es nicht regnet.',
      ja: { t: '特には。雨が降らなければ山に行きたいです', lec: 'とくには。あめがふらなければやまにいきたいです', rom: 'toku ni wa. Ame ga furanakereba yama ni ikitai desu' },
      ko: { t: '별로 없어요. 비가 안 오면 산에 갈까 해요', rom: 'byeollo eopseoyo. Biga an omyeon sane galkka haeyo' },
      zh: { t: '没什么安排。不下雨的话，可能去爬山', rom: 'méi shénme ānpái. Bú xiàyǔ dehuà, kěnéng qù páshān', nota: '爬山 (páshān, subir al monte) es un plan de fin de semana muy popular en China.' }
    },
    {
      quien: 'B',
      es: 'Qué bien. Yo me quedo en casa, que estoy cansado.',
      en: 'Nice. I\'m staying home — I\'m tired.',
      fr: 'Sympa. Moi je reste à la maison, je suis crevé.',
      it: 'Bello. Io resto a casa, sono stanco.',
      de: 'Schön. Ich bleibe zu Hause, ich bin müde.',
      ja: { t: 'いいですね。私は疲れているので、家でのんびりします', lec: 'いいですね。わたしはつかれているので、いえでのんびりします', rom: 'ii desu ne. Watashi wa tsukarete iru node, ie de nonbiri shimasu' },
      ko: { t: '좋겠어요. 저는 피곤해서 집에 있으려고요', rom: 'jokesseoyo. Jeoneun pigonhaeseo jibe isseuryeogoyo', nota: '좋겠어요 ("qué bien para ti", casi "qué envidia") es la reacción típica al buen plan del otro.' },
      zh: { t: '不错。我在家休息，太累了', rom: 'búcuò. Wǒ zài jiā xiūxi, tài lèi le' }
    },
    {
      quien: 'A',
      es: 'Pues que descanses. ¡Hasta luego!',
      en: 'Well, get some rest. See you!',
      fr: 'Eh bien, repose-toi. À plus !',
      it: 'Allora riposati. A presto!',
      de: 'Dann ruh dich gut aus. Bis dann!',
      ja: { t: 'ゆっくり休んでくださいね。では、また', lec: 'ゆっくりやすんでくださいね。では、また', rom: 'yukkuri yasunde kudasai ne. Dewa, mata' },
      ko: { t: '푹 쉬세요. 나중에 봬요', rom: 'puk swiseyo. Najunge bwaeyo' },
      zh: { t: '那你好好休息。回头见', rom: 'nà nǐ hǎohǎo xiūxi. Huítóu jiàn' }
    }
  ]
});

LINGO.dialogo('pedir-un-favor', {
  grupo: 'Con la gente',
  nivel: 2,
  titulo: 'Pedir un favor a un compañero',
  resumen: 'Pedir con tacto, agradecer y ofrecer devolverlo.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Oye, ¿tienes un momento?',
      en: 'Hey, do you have a minute?',
      fr: 'Dis, tu as une minute ?',
      it: 'Ehi, hai un minuto?',
      de: 'Hey, hast du kurz einen Moment?',
      ja: { t: 'すみません、今ちょっといいですか', lec: 'すみません、いまちょっといいですか', rom: 'sumimasen, ima chotto ii desu ka', nota: 'En la oficina japonesa se abre pidiendo permiso con sumimasen, no con un "oye".' },
      ko: { t: '저기, 잠깐 시간 돼요', rom: 'jeogi, jamkkan sigan dwaeyo' },
      zh: { t: '哎，你现在有空吗', rom: 'āi, nǐ xiànzài yǒu kòng ma' }
    },
    {
      quien: 'B', rol: 'Un compañero',
      es: 'Sí, dime.',
      en: 'Sure, what is it?',
      fr: 'Oui, je t\'écoute.',
      it: 'Sì, dimmi.',
      de: 'Ja, was gibt\'s?',
      ja: { t: 'はい、何でしょう', lec: 'はい、なんでしょう', rom: 'hai, nan deshō' },
      ko: { t: '네, 말씀하세요', rom: 'ne, malsseumhaseyo' },
      zh: { t: '嗯，你说吧', rom: 'èn, nǐ shuō ba' }
    },
    {
      quien: 'A',
      es: 'Necesito un favor. ¿Me puedes revisar este documento?',
      en: 'I need a favor. Could you look over this document for me?',
      fr: 'J\'ai besoin d\'un service. Tu peux relire ce document ?',
      it: 'Mi serve un favore. Puoi dare un\'occhiata a questo documento?',
      de: 'Ich brauche einen Gefallen. Kannst du dir dieses Dokument mal ansehen?',
      ja: { t: 'ちょっとお願いがあるんですが、この書類を見てもらえますか', lec: 'ちょっとおねがいがあるんですが、このしょるいをみてもらえますか', rom: 'chotto onegai ga aru n desu ga, kono shorui o mite moraemasu ka', nota: 'El favor japonés se envuelve: んですが lo anuncia con suavidad y se pide con もらえますか ("¿puedo recibir?").' },
      ko: { t: '부탁이 있는데요, 이 문서 좀 봐 주실 수 있어요', rom: 'butagi inneundeyo, i munseo jom bwa jusil su isseoyo', nota: 'El coreano también rodea: 있는데요 anuncia el favor sin pedirlo aún.' },
      zh: { t: '想请你帮个忙。能帮我看一下这份文件吗', rom: 'xiǎng qǐng nǐ bāng ge máng. Néng bāng wǒ kàn yíxià zhè fèn wénjiàn ma' }
    },
    {
      quien: 'B',
      es: 'Claro. ¿Para cuándo lo necesitas?',
      en: 'Sure. When do you need it by?',
      fr: 'Bien sûr. Tu en as besoin pour quand ?',
      it: 'Certo. Per quando ti serve?',
      de: 'Klar. Bis wann brauchst du es?',
      ja: { t: 'いいですよ。いつまでに必要ですか', lec: 'いいですよ。いつまでにひつようですか', rom: 'ii desu yo. Itsumade ni hitsuyō desu ka' },
      ko: { t: '그럼요. 언제까지 필요하세요', rom: 'geureomnyo. Eonjekkaji piryohaseyo' },
      zh: { t: '没问题。你什么时候要', rom: 'méi wèntí. Nǐ shénme shíhou yào' }
    },
    {
      quien: 'A',
      es: 'Para mañana, si puedes. Si estás ocupado no pasa nada.',
      en: 'By tomorrow, if you can. No worries if you\'re busy.',
      fr: 'Pour demain, si tu peux. Si tu es occupé, ce n\'est pas grave.',
      it: 'Per domani, se puoi. Se sei occupato non fa niente.',
      de: 'Bis morgen, wenn es geht. Wenn du beschäftigt bist, auch kein Problem.',
      ja: { t: 'できれば明日までにお願いします。忙しかったら無理しなくて大丈夫です', lec: 'できればあしたまでにおねがいします。いそがしかったらむりしなくてだいじょうぶです', rom: 'dekireba ashita made ni onegaishimasu. Isogashikattara muri shinakute daijōbu desu', nota: 'El "si puedes" se suaviza aún más: できれば (si fuera posible) abre la petición.' },
      ko: { t: '가능하면 내일까지요. 바쁘시면 괜찮아요', rom: 'ganeunghamyeon naeilkkajiyo. Bappeusimyeon gwaenchanayo' },
      zh: { t: '如果可以的话，明天之前。你要是忙也没关系', rom: 'rúguǒ kěyǐ dehuà, míngtiān zhīqián. Nǐ yàoshi máng yě méi guānxi' }
    },
    {
      quien: 'B',
      es: 'Tranquilo, esta tarde lo miro.',
      en: 'No problem, I\'ll look at it this afternoon.',
      fr: 'T\'inquiète, je le regarde cet après-midi.',
      it: 'Tranquillo, lo guardo oggi pomeriggio.',
      de: 'Kein Stress, ich schaue es mir heute Nachmittag an.',
      ja: { t: '大丈夫ですよ。今日の午後に見ておきます', lec: 'だいじょうぶですよ。きょうのごごにみておきます', rom: 'daijōbu desu yo. Kyō no gogo ni mite okimasu' },
      ko: { t: '걱정 마세요. 오늘 오후에 볼게요', rom: 'geokjeong maseyo. Oneul ohue bolgeyo' },
      zh: { t: '放心，我今天下午就看', rom: 'fàngxīn, wǒ jīntiān xiàwǔ jiù kàn' }
    },
    {
      quien: 'A',
      es: 'Mil gracias. Te debo una: la próxima caña la pago yo.',
      en: 'Thanks a million. I owe you one — the next beer is on me.',
      fr: 'Merci mille fois. Je t\'en dois une : la prochaine bière, c\'est pour moi.',
      it: 'Grazie mille. Ti devo un favore: la prossima birra la offro io.',
      de: 'Tausend Dank. Ich schulde dir was: das nächste Bier geht auf mich.',
      ja: { t: '本当にありがとう。今度ビールをおごります', lec: 'ほんとうにありがとう。こんどビールをおごります', rom: 'hontō ni arigatō. Kondo bīru o ogorimasu' },
      ko: { t: '정말 고마워요. 다음에 제가 맥주 한잔 살게요', rom: 'jeongmal gomawoyo. Daeume jega maekju hanjan salgeyo' },
      zh: { t: '太谢谢了。下次我请你喝酒', rom: 'tài xièxie le. Xiàcì wǒ qǐng nǐ hējiǔ' }
    }
  ]
});

LINGO.dialogo('en-el-medico', {
  grupo: 'Con la gente',
  nivel: 2,
  titulo: 'En la consulta del médico',
  resumen: 'Qué te pasa, desde cuándo y la medicación.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'B', rol: 'El médico',
      es: 'Buenos días. ¿Qué le trae por aquí?',
      en: 'Good morning. What brings you in today?',
      fr: 'Bonjour. Qu\'est-ce qui vous amène ?',
      it: 'Buongiorno. Mi dica, cosa non va?',
      de: 'Guten Tag. Was kann ich für Sie tun?',
      ja: { t: 'おはようございます。今日はどうなさいましたか', lec: 'おはようございます。きょうはどうなさいましたか', rom: 'ohayō gozaimasu. Kyō wa dō nasaimashita ka' },
      ko: { t: '안녕하세요. 어디가 불편하세요', rom: 'annyeonghaseyo. Eodiga bulpyeonhaseyo' },
      zh: { t: '你好。哪里不舒服', rom: 'nǐ hǎo. Nǎlǐ bù shūfu' }
    },
    {
      quien: 'A',
      es: 'Me duele la garganta y tengo fiebre.',
      en: 'I have a sore throat and a fever.',
      fr: 'J\'ai mal à la gorge et de la fièvre.',
      it: 'Ho mal di gola e la febbre.',
      de: 'Ich habe Halsschmerzen und Fieber.',
      ja: { t: '喉が痛くて、熱があります', lec: 'のどがいたくて、ねつがあります', rom: 'nodo ga itakute, netsu ga arimasu' },
      ko: { t: '목이 아프고 열이 나요', rom: 'mogi apeugo yeori nayo' },
      zh: { t: '我嗓子疼，还发烧', rom: 'wǒ sǎngzi téng, hái fāshāo' }
    },
    {
      quien: 'B',
      es: '¿Desde cuándo?',
      en: 'Since when?',
      fr: 'Depuis quand ?',
      it: 'Da quando?',
      de: 'Seit wann?',
      ja: { t: 'いつからですか', rom: 'itsu kara desu ka' },
      ko: { t: '언제부터요', rom: 'eonjebuteoyo' },
      zh: { t: '从什么时候开始的', rom: 'cóng shénme shíhou kāishǐ de' }
    },
    {
      quien: 'A',
      es: 'Desde anteayer. También me duele la cabeza.',
      en: 'Since the day before yesterday. I also have a headache.',
      fr: 'Depuis avant-hier. J\'ai aussi mal à la tête.',
      it: 'Dall\'altro ieri. Ho anche mal di testa.',
      de: 'Seit vorgestern. Ich habe auch Kopfschmerzen.',
      ja: { t: 'おとといからです。頭も痛いです', lec: 'おとといからです。あたまもいたいです', rom: 'ototoi kara desu. Atama mo itai desu' },
      ko: { t: '그저께부터요. 머리도 아파요', rom: 'geujeokkebuteoyo. Meorido apayo' },
      zh: { t: '从前天开始。头也疼', rom: 'cóng qiántiān kāishǐ. Tóu yě téng' }
    },
    {
      quien: 'B',
      es: '¿Toma alguna medicación?',
      en: 'Are you taking any medication?',
      fr: 'Vous prenez des médicaments ?',
      it: 'Prende qualche medicina?',
      de: 'Nehmen Sie Medikamente?',
      ja: { t: 'お薬は何か飲んでいますか', lec: 'おくすりはなにかのんでいますか', rom: 'okusuri wa nanika nonde imasu ka' },
      ko: { t: '드시는 약 있으세요', rom: 'deusineun yak isseuseyo' },
      zh: { t: '最近有没有吃什么药', rom: 'zuìjìn yǒu méiyǒu chī shénme yào' }
    },
    {
      quien: 'A',
      es: 'No, solo un ibuprofeno ayer.',
      en: 'No, just an ibuprofen yesterday.',
      fr: 'Non, juste un ibuprofène hier.',
      it: 'No, solo un ibuprofene ieri.',
      de: 'Nein, nur eine Ibuprofen gestern.',
      ja: { t: 'いいえ、昨日イブプロフェンを飲んだだけです', lec: 'いいえ、きのうイブプロフェンをのんだだけです', rom: 'iie, kinō ibupurofen o nonda dake desu' },
      ko: { t: '아니요, 어제 이부프로펜만 먹었어요', rom: 'aniyo, eoje ibupeuropenman meogeosseoyo' },
      zh: { t: '没有，就昨天吃了一片布洛芬', rom: 'méiyǒu, jiù zuótiān chī le yí piàn bùluòfēn' }
    },
    {
      quien: 'B',
      es: 'Vale. Le receto esto: una pastilla cada ocho horas.',
      en: 'OK. I\'ll prescribe you this: one pill every eight hours.',
      fr: 'Très bien. Je vous prescris ceci : un comprimé toutes les huit heures.',
      it: 'Va bene. Le prescrivo questo: una pastiglia ogni otto ore.',
      de: 'Gut. Ich verschreibe Ihnen das hier: eine Tablette alle acht Stunden.',
      ja: { t: 'では、これを処方します。八時間ごとに一錠飲んでください', lec: 'では、これをしょほうします。はちじかんごとにいちじょうのんでください', rom: 'dewa, kore o shohō shimasu. Hachijikan goto ni ichijō nonde kudasai' },
      ko: { t: '네. 이걸 처방해 드릴게요. 여덟 시간마다 한 알씩 드세요', rom: 'ne. Igeol cheobanghae deurilgeyo. Yeodeol siganmada han alssik deuseyo' },
      zh: { t: '好。我给你开这个药，每八小时吃一片', rom: 'hǎo. Wǒ gěi nǐ kāi zhège yào, měi bā xiǎoshí chī yí piàn' }
    },
    {
      quien: 'A',
      es: 'Muchas gracias, doctor. ¿Puedo trabajar o es mejor que me quede en casa?',
      en: 'Thank you very much, doctor. Can I go to work or should I stay home?',
      fr: 'Merci beaucoup, docteur. Je peux travailler ou il vaut mieux rester à la maison ?',
      it: 'Grazie mille, dottore. Posso lavorare o è meglio restare a casa?',
      de: 'Vielen Dank, Herr Doktor. Kann ich arbeiten oder sollte ich besser zu Hause bleiben?',
      ja: { t: 'ありがとうございます、先生。仕事に行ってもいいですか、それとも家で休んだ方がいいですか', lec: 'ありがとうございます、せんせい。しごとにいってもいいですか、それともいえでやすんだほうがいいですか', rom: 'arigatō gozaimasu, sensei. Shigoto ni itte mo ii desu ka, soretomo ie de yasunda hō ga ii desu ka', nota: 'Al médico se le llama 先生 (sensei) en Japón, como a los profesores.' },
      ko: { t: '감사합니다, 선생님. 출근해도 될까요, 아니면 집에서 쉬는 게 나을까요', rom: 'gamsahamnida, seonsaengnim. Chulgeunhaedo doelkkayo, animyeon jibeseo swineun ge naeulkkayo', nota: 'En Corea el médico también es 선생님 (seonsaengnim), igual que los profesores.' },
      zh: { t: '谢谢医生。我可以去上班吗，还是最好在家休息', rom: 'xièxie yīshēng. Wǒ kěyǐ qù shàngbān ma, háishi zuìhǎo zài jiā xiūxi' }
    }
  ]
});

LINGO.dialogo('entrevista-basica', {
  grupo: 'Con la gente',
  nivel: 2,
  titulo: 'Mini entrevista',
  resumen: 'Conversación formal: experiencia, idiomas y disponibilidad.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'B', rol: 'Entrevistadora',
      es: 'Buenos días, gracias por venir. Cuénteme un poco de usted.',
      en: 'Good morning, thanks for coming in. Tell me a little about yourself.',
      fr: 'Bonjour, merci d\'être venu. Parlez-moi un peu de vous.',
      it: 'Buongiorno, grazie per essere venuto. Mi parli un po\' di sé.',
      de: 'Guten Tag, danke, dass Sie gekommen sind. Erzählen Sie mir ein wenig von sich.',
      ja: { t: '本日はお越しいただきありがとうございます。簡単に自己紹介をお願いします', lec: 'ほんじつはおこしいただきありがとうございます。かんたんにじこしょうかいをおねがいします', rom: 'honjitsu wa okoshi itadaki arigatō gozaimasu. Kantan ni jikoshōkai o onegaishimasu', nota: 'La entrevista japonesa se abre casi siempre con el jikoshōkai: conviene llevar preparada una autopresentación de un minuto.' },
      ko: { t: '안녕하세요, 와 주셔서 감사합니다. 간단히 자기소개 부탁드립니다', rom: 'annyeonghaseyo, wa jusyeoseo gamsahamnida. Gandanhi jagisogae butakdeurimnida' },
      zh: { t: '你好，谢谢你今天过来。先简单介绍一下自己吧', rom: 'nǐ hǎo, xièxie nǐ jīntiān guòlái. Xiān jiǎndān jièshào yíxià zìjǐ ba' }
    },
    {
      quien: 'A',
      es: 'Soy desarrollador y tengo seis años de experiencia.',
      en: 'I\'m a developer with six years of experience.',
      fr: 'Je suis développeur et j\'ai six ans d\'expérience.',
      it: 'Sono uno sviluppatore e ho sei anni di esperienza.',
      de: 'Ich bin Entwickler und habe sechs Jahre Erfahrung.',
      ja: { t: 'エンジニアです。経験は六年です', lec: 'エンジニアです。けいけんはろくねんです', rom: 'enjinia desu. Keiken wa rokunen desu' },
      ko: { t: '개발자입니다. 경력은 6년입니다', rom: 'gaebaljaimnida. Gyeongnyeogeun yungnyeonimnida' },
      zh: { t: '我是做软件开发的，有六年工作经验', rom: 'wǒ shì zuò ruǎnjiàn kāifā de, yǒu liù nián gōngzuò jīngyàn' }
    },
    {
      quien: 'B',
      es: '¿Qué idiomas habla?',
      en: 'What languages do you speak?',
      fr: 'Quelles langues parlez-vous ?',
      it: 'Che lingue parla?',
      de: 'Welche Sprachen sprechen Sie?',
      ja: { t: '何語が話せますか', lec: 'なにごがはなせますか', rom: 'nanigo ga hanasemasu ka' },
      ko: { t: '어떤 언어를 하실 수 있으세요', rom: 'eotteon eoneoreul hasil su isseuseyo' },
      zh: { t: '你会说哪些语言', rom: 'nǐ huì shuō nǎxiē yǔyán' }
    },
    {
      quien: 'A',
      es: 'Hablo español e inglés, los dos con fluidez.',
      en: 'Spanish and English, both fluently.',
      fr: 'L\'espagnol et l\'anglais, couramment tous les deux.',
      it: 'Spagnolo e inglese, entrambi fluentemente.',
      de: 'Spanisch und Englisch, beides fließend.',
      ja: { t: 'スペイン語と英語です。どちらも問題なく話せます', lec: 'スペインごとえいごです。どちらももんだいなくはなせます', rom: 'supeingo to eigo desu. Dochira mo mondai naku hanasemasu', nota: 'En una entrevista japonesa sumar "y sigo aprendiendo japonés" (日本語も勉強中です) queda muy bien: muestra esfuerzo sin presumir.' },
      ko: { t: '스페인어와 영어, 둘 다 유창합니다', rom: 'seupeineowa yeongeo, dul da yuchanghamnida' },
      zh: { t: '西班牙语和英语，都很流利', rom: 'Xībānyáyǔ hé Yīngyǔ, dōu hěn liúlì' }
    },
    {
      quien: 'B',
      es: '¿Ha trabajado en equipos internacionales?',
      en: 'Have you worked in international teams?',
      fr: 'Avez-vous travaillé dans des équipes internationales ?',
      it: 'Ha lavorato in team internazionali?',
      de: 'Haben Sie in internationalen Teams gearbeitet?',
      ja: { t: '国際的なチームで働いたことはありますか', lec: 'こくさいてきなチームではたらいたことはありますか', rom: 'kokusaiteki na chīmu de hataraita koto wa arimasu ka' },
      ko: { t: '국제적인 팀에서 일해 보신 적 있으세요', rom: 'gukjejeogin timeseo ilhae bosin jeok isseuseyo' },
      zh: { t: '你在国际化的团队工作过吗', rom: 'nǐ zài guójìhuà de tuánduì gōngzuòguo ma' }
    },
    {
      quien: 'A',
      es: 'Sí, tres años con un equipo de varios países.',
      en: 'Yes, three years with a team from several countries.',
      fr: 'Oui, trois ans avec une équipe de plusieurs pays.',
      it: 'Sì, tre anni con un team di vari paesi.',
      de: 'Ja, drei Jahre mit einem Team aus mehreren Ländern.',
      ja: { t: 'はい、三年間、いろいろな国のチームで働きました', lec: 'はい、さんねんかん、いろいろなくにのチームではたらきました', rom: 'hai, sannenkan, iroiro na kuni no chīmu de hatarakimashita' },
      ko: { t: '네, 3년 동안 다국적 팀에서 일했습니다', rom: 'ne, samnyeon dongan dagukjeok timeseo ilhaetseumnida' },
      zh: { t: '有，我在多国团队工作过三年', rom: 'yǒu, wǒ zài duōguó tuánduì gōngzuòguo sān nián' }
    },
    {
      quien: 'B',
      es: 'Perfecto. ¿Cuándo podría empezar?',
      en: 'Great. When could you start?',
      fr: 'Parfait. Quand pourriez-vous commencer ?',
      it: 'Perfetto. Quando potrebbe iniziare?',
      de: 'Sehr gut. Wann könnten Sie anfangen?',
      ja: { t: 'いいですね。いつから始められますか', lec: 'いいですね。いつからはじめられますか', rom: 'ii desu ne. Itsu kara hajimeraremasu ka' },
      ko: { t: '알겠습니다. 언제부터 출근하실 수 있으세요', rom: 'algesseumnida. Eonjebuteo chulgeunhasil su isseuseyo' },
      zh: { t: '很好。你什么时候可以入职', rom: 'hěn hǎo. Nǐ shénme shíhou kěyǐ rùzhí', nota: '入职 (rùzhí) es incorporarse a la empresa: la palabra oficial para "empezar" en un trabajo nuevo.' }
    },
    {
      quien: 'A',
      es: 'En dos semanas. Muchas gracias por la oportunidad.',
      en: 'In two weeks. Thank you very much for the opportunity.',
      fr: 'Dans deux semaines. Merci beaucoup pour cette opportunité.',
      it: 'In due settimane. Grazie mille per l\'opportunità.',
      de: 'In zwei Wochen. Vielen Dank für diese Gelegenheit.',
      ja: { t: '二週間後から可能です。機会をいただき、ありがとうございます', lec: 'にしゅうかんごからかのうです。きかいをいただき、ありがとうございます', rom: 'nishūkan-go kara kanō desu. Kikai o itadaki, arigatō gozaimasu' },
      ko: { t: '2주 후부터 가능합니다. 기회를 주셔서 감사합니다', rom: 'iju hubuteo ganeunghamnida. Gihoereul jusyeoseo gamsahamnida' },
      zh: { t: '两周以后可以。非常感谢您给我这个机会', rom: 'liǎng zhōu yǐhòu kěyǐ. Fēicháng gǎnxiè nín gěi wǒ zhège jīhuì' }
    }
  ]
});

LINGO.dialogo('despedida-de-viaje', {
  grupo: 'Con la gente',
  nivel: 2,
  titulo: 'Despedirse de alguien que has conocido viajando',
  resumen: 'Ha sido un placer, seguir en contacto y prometer volver.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Bueno, ya me voy. Ha sido un placer conocerte.',
      en: 'Well, I\'m off. It\'s been a pleasure meeting you.',
      fr: 'Bon, j\'y vais. C\'était un plaisir de te connaître.',
      it: 'Beh, ora vado. È stato un piacere conoscerti.',
      de: 'Also, ich muss los. Es war schön, dich kennenzulernen.',
      ja: { t: 'じゃあ、そろそろ行きます。会えて本当によかったです', lec: 'じゃあ、そろそろいきます。あえてほんとうによかったです', rom: 'jā, sorosoro ikimasu. Aete hontō ni yokatta desu' },
      ko: { t: '저 이제 가야 해요. 만나서 정말 반가웠어요', rom: 'jeo ije gaya haeyo. Mannaseo jeongmal bangawosseoyo' },
      zh: { t: '那，我该走了。认识你真的很高兴', rom: 'nà, wǒ gāi zǒu le. Rènshi nǐ zhēn de hěn gāoxìng' }
    },
    {
      quien: 'B', rol: 'Una amiga',
      es: 'El placer es mío. Ojalá vuelvas pronto.',
      en: 'The pleasure is mine. I hope you come back soon.',
      fr: 'Le plaisir est pour moi. J\'espère que tu reviendras vite.',
      it: 'Il piacere è mio. Spero che tu torni presto.',
      de: 'Ganz meinerseits. Ich hoffe, du kommst bald wieder.',
      ja: { t: 'こちらこそ。ぜひまた来てください', lec: 'こちらこそ。ぜひまたきてください', rom: 'kochira koso. Zehi mata kite kudasai' },
      ko: { t: '저야말로요. 꼭 다시 오세요', rom: 'jeoyamalloyo. Kkok dasi oseyo' },
      zh: { t: '我也是！希望你早点再来', rom: 'wǒ yě shì! Xīwàng nǐ zǎo diǎn zài lái' }
    },
    {
      quien: 'A',
      es: 'Seguro que vuelvo. Este país me encanta.',
      en: 'I\'ll definitely be back. I love this country.',
      fr: 'Je reviendrai, c\'est sûr. J\'adore ce pays.',
      it: 'Tornerò di sicuro. Adoro questo paese.',
      de: 'Ich komme bestimmt wieder. Ich liebe dieses Land.',
      ja: { t: 'また必ず来ます。この国が大好きです', lec: 'またかならずきます。このくにがだいすきです', rom: 'mata kanarazu kimasu. Kono kuni ga daisuki desu' },
      ko: { t: '꼭 다시 올게요. 이 나라가 정말 좋아요', rom: 'kkok dasi olgeyo. I naraga jeongmal joayo' },
      zh: { t: '我一定还会再来。我很喜欢这个国家', rom: 'wǒ yídìng hái huì zài lái. Wǒ hěn xǐhuan zhège guójiā' }
    },
    {
      quien: 'B',
      es: 'Escríbeme cuando llegues a casa.',
      en: 'Write to me when you get home.',
      fr: 'Écris-moi quand tu arrives chez toi.',
      it: 'Scrivimi quando arrivi a casa.',
      de: 'Schreib mir, wenn du zu Hause ankommst.',
      ja: { t: '家に着いたら連絡してください', lec: 'いえについたられんらくしてください', rom: 'ie ni tsuitara renraku shite kudasai' },
      ko: { t: '집에 도착하면 연락해 줘요', rom: 'jibe dochakhamyeon yeollakhae jwoyo' },
      zh: { t: '到家了给我发个消息', rom: 'dào jiā le gěi wǒ fā ge xiāoxi', nota: 'En China este "escríbeme" se hace casi siempre por WeChat, más que por SMS o correo.' }
    },
    {
      quien: 'A',
      es: 'Claro. Te paso mi correo, así seguimos en contacto.',
      en: 'Of course. I\'ll give you my email, so we can stay in touch.',
      fr: 'Bien sûr. Je te donne mon e-mail, comme ça on reste en contact.',
      it: 'Certo. Ti do la mia email, così restiamo in contatto.',
      de: 'Klar. Ich gebe dir meine E-Mail, dann bleiben wir in Kontakt.',
      ja: { t: 'もちろん。メールアドレスを教えますね。連絡を取り合いましょう', lec: 'もちろん。メールアドレスをおしえますね。れんらくをとりあいましょう', rom: 'mochiron. Mēru adoresu o oshiemasu ne. Renraku o toriaimashō', nota: 'En Japón se intercambia LINE más que el correo, que queda para el trabajo.' },
      ko: { t: '물론이죠. 제 이메일 알려 드릴게요. 계속 연락해요', rom: 'mullonijyo. Je imeil allyeo deurilgeyo. Gyesok yeollakhaeyo', nota: 'En Corea lo normal es intercambiar KakaoTalk.' },
      zh: { t: '当然。我把邮箱给你，咱们保持联系', rom: 'dāngrán. Wǒ bǎ yóuxiāng gěi nǐ, zánmen bǎochí liánxì', nota: 'En la vida real en China: 加个微信吧 ("añadámonos en WeChat"); el correo es solo para el trabajo.' }
    },
    {
      quien: 'B',
      es: 'Perfecto. Y si vuelves a la ciudad, tienes casa.',
      en: 'Perfect. And if you come back to town, you have a place to stay.',
      fr: 'Parfait. Et si tu reviens par ici, tu as un toit.',
      it: 'Perfetto. E se torni in città, hai casa.',
      de: 'Perfekt. Und wenn du wieder in der Stadt bist, kannst du bei mir wohnen.',
      ja: { t: 'ぜひ。またこの町に来たら、うちに泊まってください', lec: 'ぜひ。またこのまちにきたら、うちにとまってください', rom: 'zehi. Mata kono machi ni kitara, uchi ni tomatte kudasai' },
      ko: { t: '좋아요. 다시 오면 우리 집에서 묵으세요', rom: 'joayo. Dasi omyeon uri jibeseo mugeuseyo' },
      zh: { t: '太好了。以后再来这儿，就住我家', rom: 'tài hǎo le. Yǐhòu zài lái zhèr, jiù zhù wǒ jiā' }
    },
    {
      quien: 'A',
      es: 'Gracias por todo. ¡Hasta la próxima!',
      en: 'Thanks for everything. Until next time!',
      fr: 'Merci pour tout. À la prochaine !',
      it: 'Grazie di tutto. Alla prossima!',
      de: 'Danke für alles. Bis zum nächsten Mal!',
      ja: { t: '本当にありがとうございました。また会いましょう', lec: 'ほんとうにありがとうございました。またあいましょう', rom: 'hontō ni arigatō gozaimashita. Mata aimashō' },
      ko: { t: '정말 고마웠어요. 다음에 또 봬요', rom: 'jeongmal gomawosseoyo. Daeume tto bwaeyo' },
      zh: { t: '谢谢你的照顾。下次见', rom: 'xièxie nǐ de zhàogù. Xiàcì jiàn' }
    }
  ]
});
