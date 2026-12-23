/* Vocabulario · Cuándo */
LINGO.tema('cuando', {
  claves: {
    de: 'morgen (minúscula) es "mañana" el día; der Morgen (mayúscula) es "la mañana".',
    ja: '"Nunca" exige un verbo en negativo al final de la frase; "todavía no" también, salvo en la respuesta corta まだです.',
    zh: '前天 (qiántiān) no es "el día anterior": es anteayer. 后天 (hòutiān) es pasado mañana.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'ahora', nivel: 1,
      es: { t: 'ahora', ej: 'Ahora estoy en casa.' },
      en: { t: 'now', ej: 'I\'m at home now.' },
      fr: { t: 'maintenant', ej: 'Je suis chez moi maintenant.' },
      it: { t: 'ora', ej: 'Ora sono a casa.', alt: [{ t: 'adesso' }] },
      de: { t: 'jetzt', ej: 'Ich bin jetzt zu Hause.' },
      ja: { t: '今', lec: 'いま', rom: 'ima', ej: '今、家にいます。', ejrom: 'ima, ie ni imasu' },
      ko: { t: '지금', rom: 'jigeum', ej: '지금 집에 있어요.', ejrom: 'jigeum jibe isseoyo' },
      zh: { t: '现在', rom: 'xiànzài', ej: '我现在在家。', ejrom: 'wǒ xiànzài zài jiā' }
    },
    {
      id: 'hoy', nivel: 1,
      es: { t: 'hoy', ej: 'Hoy trabajo en casa.' },
      en: { t: 'today', ej: 'I\'m working from home today.' },
      fr: { t: 'aujourd\'hui', ej: 'Aujourd\'hui, il fait beau.' },
      it: { t: 'oggi', ej: 'Oggi fa molto caldo.' },
      de: { t: 'heute', ej: 'Heute ist es sehr warm.' },
      ja: { t: '今日', lec: 'きょう', rom: 'kyō', ej: '今日は暑いです。', ejrom: 'kyō wa atsui desu' },
      ko: { t: '오늘', rom: 'oneul', ej: '오늘은 더워요.', ejrom: 'oneureun deowoyo' },
      zh: { t: '今天', rom: 'jīntiān', ej: '今天很热。', ejrom: 'jīntiān hěn rè' }
    },
    {
      id: 'manana', nivel: 1, sentido: 'el día después de hoy',
      es: { t: 'mañana', ej: 'Mañana voy al médico.' },
      en: { t: 'tomorrow', ej: 'See you tomorrow.' },
      fr: { t: 'demain', ej: 'On se voit demain.' },
      it: { t: 'domani', ej: 'Ci vediamo domani.' },
      de: { t: 'morgen', ej: 'Wir sehen uns morgen.', nota: 'Adverbio, en minúscula. der Morgen (mayúscula) es la mañana del día.' },
      ja: { t: '明日', lec: 'あした', rom: 'ashita', ej: '明日は休みです。', ejrom: 'ashita wa yasumi desu', nota: 'La mañana (parte del día) es 朝 (asa); 明日 es solo el día siguiente. En registro formal se lee あす (asu).' },
      ko: { t: '내일', rom: 'naeil', ej: '내일 만나요.', ejrom: 'naeil mannayo', nota: 'La mañana es 아침 (achim): no se parece a "mañana" el día.' },
      zh: { t: '明天', rom: 'míngtiān', lit: 'el próximo día', ej: '明天见。', ejrom: 'míngtiān jiàn', nota: 'La mañana es 早上 (zǎoshang): no uses 早上 para decir "mañana".' }
    },
    {
      id: 'ayer', nivel: 1,
      es: { t: 'ayer', ej: 'Ayer llovió mucho.' },
      en: { t: 'yesterday', ej: 'It rained a lot yesterday.' },
      fr: { t: 'hier', ej: 'Hier, il a beaucoup plu.' },
      it: { t: 'ieri', ej: 'Ieri ha piovuto molto.' },
      de: { t: 'gestern', ej: 'Gestern hat es viel geregnet.' },
      ja: { t: '昨日', lec: 'きのう', rom: 'kinō', ej: '昨日は雨でした。', ejrom: 'kinō wa ame deshita' },
      ko: { t: '어제', rom: 'eoje', ej: '어제 비가 많이 왔어요.', ejrom: 'eoje biga mani wasseoyo' },
      zh: { t: '昨天', rom: 'zuótiān', ej: '昨天下大雨了。', ejrom: 'zuótiān xià dàyǔ le' }
    },
    {
      id: 'luego', nivel: 1, sentido: 'más tarde o después',
      es: { t: 'luego', ej: 'Te llamo luego.', alt: [{ t: 'después' }] },
      en: { t: 'later', ej: 'I\'ll call you later.', alt: [{ t: 'afterwards', nota: 'si es "después de eso"' }] },
      fr: { t: 'plus tard', ej: 'Je t\'appelle plus tard.', alt: [{ t: 'ensuite', nota: 'si es "después de eso"' }] },
      it: { t: 'più tardi', ej: 'Ti chiamo più tardi.', alt: [{ t: 'dopo' }] },
      de: { t: 'später', ej: 'Ich rufe dich später an.', alt: [{ t: 'danach', nota: 'si es "después de eso"' }] },
      ja: { t: '後で', lec: 'あとで', rom: 'ato de', ej: '後で電話します。', ejrom: 'ato de denwa shimasu', nota: 'Vale para "más tarde" y para "después".' },
      ko: { t: '나중에', rom: 'najunge', ej: '나중에 전화할게요.', ejrom: 'najunge jeonhwahalgeyo', alt: [{ t: '이따가', rom: 'ittaga', nota: 'más tarde, ese mismo día' }] },
      zh: { t: '一会儿', rom: 'yíhuìr', ej: '我一会儿给你打电话。', ejrom: 'wǒ yíhuìr gěi nǐ dǎ diànhuà', alt: [{ t: '以后', rom: 'yǐhòu', nota: 'más adelante, en general' }] }
    },
    {
      id: 'siempre', nivel: 1,
      es: { t: 'siempre', ej: 'Siempre tomo café por la mañana.' },
      en: { t: 'always', ej: 'I always drink coffee in the morning.' },
      fr: { t: 'toujours', ej: 'Je bois toujours du café le matin.' },
      it: { t: 'sempre', ej: 'Bevo sempre il caffè la mattina.' },
      de: { t: 'immer', ej: 'Ich trinke morgens immer Kaffee.' },
      ja: { t: 'いつも', rom: 'itsumo', ej: '朝はいつもコーヒーを飲みます。', ejrom: 'asa wa itsumo kōhī o nomimasu' },
      ko: { t: '항상', rom: 'hangsang', ej: '아침에 항상 커피를 마셔요.', ejrom: 'achime hangsang keopireul masyeoyo' },
      zh: { t: '总是', rom: 'zǒngshì', ej: '我早上总是喝咖啡。', ejrom: 'wǒ zǎoshang zǒngshì hē kāfēi' }
    },
    {
      id: 'nunca', nivel: 1,
      es: { t: 'nunca', ej: 'Nunca bebo alcohol.' },
      en: { t: 'never', ej: 'I never drink alcohol.' },
      fr: { t: 'jamais', ej: 'Je ne bois jamais d\'alcool.', nota: 'En frase completa lleva ne: je ne viens jamais.' },
      it: { t: 'mai', ej: 'Non bevo mai alcolici.' },
      de: { t: 'nie', ej: 'Ich trinke nie Alkohol.', alt: [{ t: 'niemals', nota: 'más enfático' }] },
      ja: { t: '決して～ない', lec: 'けっして～ない', rom: 'kesshite ~nai', ej: '決してあきらめません。', ejrom: 'kesshite akiramemasen', nota: 'No funciona sin la terminación negativa del verbo. 決して es enfático y algo formal.', alt: [{ t: '一度も～ない', lec: 'いちども～ない', rom: 'ichido mo ~nai', nota: 'nunca, ni una sola vez (experiencias)' }, { t: '全然～ない', lec: 'ぜんぜん～ない', rom: 'zenzen ~nai', nota: 'nada en absoluto; lo más hablado' }] },
      ko: { t: '절대로', rom: 'jeoldaero', ej: '술은 절대로 안 마셔요.', ejrom: 'sureun jeoldaero an masyeoyo', nota: 'Con verbos necesita una forma negativa: 절대로 가지 않아요. Es enfático: «jamás».', alt: [{ t: '한 번도', rom: 'han beondo', nota: 'nunca, ni una sola vez (con negativo)' }] },
      zh: { t: '从来不', rom: 'cónglái bù', lit: 'desde siempre no', ej: '我从来不喝酒。', ejrom: 'wǒ cónglái bù hē jiǔ' }
    },
    {
      id: 'a-veces', nivel: 1,
      es: { t: 'a veces', ej: 'A veces voy al gimnasio.' },
      en: { t: 'sometimes', ej: 'Sometimes I go to the gym.' },
      fr: { t: 'parfois', ej: 'Parfois, je vais à la salle de sport.' },
      it: { t: 'a volte', ej: 'A volte vado in palestra.' },
      de: { t: 'manchmal', ej: 'Manchmal gehe ich ins Fitnessstudio.' },
      ja: { t: '時々', lec: 'ときどき', rom: 'tokidoki', ej: '時々ジムに行きます。', ejrom: 'tokidoki jimu ni ikimasu' },
      ko: { t: '가끔', rom: 'gakkeum', ej: '가끔 헬스장에 가요.', ejrom: 'gakkeum helseujange gayo' },
      zh: { t: '有时候', rom: 'yǒu shíhou', ej: '我有时候去健身房。', ejrom: 'wǒ yǒu shíhou qù jiànshēnfáng' }
    },
    {
      id: 'ya', nivel: 1,
      es: { t: 'ya', ej: 'Ya he comido.' },
      en: { t: 'already', ej: 'I\'ve already eaten.' },
      fr: { t: 'déjà', ej: 'J\'ai déjà mangé.' },
      it: { t: 'già', ej: 'Ho già mangiato.' },
      de: { t: 'schon', ej: 'Ich habe schon gegessen.' },
      ja: { t: 'もう', rom: 'mō', ej: 'もう食べました。', ejrom: 'mō tabemashita', nota: 'Con afirmativo es "ya"; con verbo negativo, "ya no": もうない (ya no queda).' },
      ko: { t: '벌써', rom: 'beolsseo', ej: '벌써 다 먹었어요.', ejrom: 'beolsseo da meogeosseoyo', nota: 'Suele sonar a "tan pronto ya".', alt: [{ t: '이미', rom: 'imi', nota: 'más neutro o escrito' }] },
      zh: { t: '已经', rom: 'yǐjīng', ej: '我已经吃过了。', ejrom: 'wǒ yǐjīng chīguo le', nota: 'No se usa solo: lleva el verbo detrás, 已经 + verbo + 了 (ya lo hice).' }
    },
    {
      id: 'todavia', nivel: 1,
      es: { t: 'todavía', ej: 'Todavía estoy en la oficina.' },
      en: { t: 'still', ej: 'I\'m still at the office.' },
      fr: { t: 'encore', ej: 'Je suis encore au bureau.' },
      it: { t: 'ancora', ej: 'Sono ancora in ufficio.' },
      de: { t: 'noch', ej: 'Ich bin noch im Büro.' },
      ja: { t: 'まだ', rom: 'mada', ej: 'まだ会社にいます。', ejrom: 'mada kaisha ni imasu' },
      ko: { t: '아직', rom: 'ajik', ej: '아직 회사에 있어요.', ejrom: 'ajik hoesae isseoyo' },
      zh: { t: '还', rom: 'hái', ej: '我还在公司。', ejrom: 'wǒ hái zài gōngsī' }
    },
    {
      id: 'todavia-no', nivel: 1,
      es: { t: 'todavía no', ej: 'Todavía no he comido.' },
      en: { t: 'not yet', ej: 'Not yet, I\'m still working.' },
      fr: { t: 'pas encore', ej: 'Je n\'ai pas encore mangé.' },
      it: { t: 'non ancora', ej: 'Non ho ancora mangiato.' },
      de: { t: 'noch nicht', ej: 'Ich habe noch nicht gegessen.' },
      ja: { t: 'まだです', rom: 'mada desu', ej: '宿題はまだです。', ejrom: 'shukudai wa mada desu', nota: 'Respuesta cortés. Con un verbo: まだ + forma negativa.' },
      ko: { t: '아직이에요', rom: 'ajigieyo', reg: 'cortes', ej: '숙제는 아직이에요.', ejrom: 'sukjeneun ajigieyo', nota: 'Respuesta cortés. Con un verbo: 아직 + forma negativa.' },
      zh: { t: '还没有', rom: 'hái méiyǒu', ej: '我还没有吃饭。', ejrom: 'wǒ hái méiyǒu chīfàn' }
    },
    {
      id: 'antes', nivel: 1, sentido: 'antes de otra cosa',
      es: { t: 'antes', ej: 'Llámame antes, por favor.' },
      en: { t: 'before', ej: 'Please call me before you come.', alt: [{ t: 'beforehand', nota: 'de antemano' }] },
      fr: { t: 'avant', ej: 'Appelle-moi avant, s\'il te plaît.' },
      it: { t: 'prima', ej: 'Chiamami prima, per favore.' },
      de: { t: 'vorher', ej: 'Ruf mich bitte vorher an.' },
      ja: { t: '先に', lec: 'さきに', rom: 'saki ni', ej: '先に食べてください。', ejrom: 'saki ni tabete kudasai', nota: 'También es "primero" al ordenar acciones.' },
      ko: { t: '먼저', rom: 'meonjeo', ej: '먼저 드세요.', ejrom: 'meonjeo deuseyo', nota: 'También es "primero" al ordenar acciones.' },
      zh: { t: '先', rom: 'xiān', ej: '你先吃吧。', ejrom: 'nǐ xiān chī ba' }
    },
    {
      id: 'pronto', nivel: 1,
      es: { t: 'pronto', ej: 'Nos vemos pronto.' },
      en: { t: 'soon', ej: 'See you soon.' },
      fr: { t: 'bientôt', ej: 'On se revoit bientôt.' },
      it: { t: 'presto', ej: 'Ci vediamo presto.' },
      de: { t: 'bald', ej: 'Wir sehen uns bald.' },
      ja: { t: 'もうすぐ', rom: 'mōsugu', ej: 'もうすぐ電車が来ます。', ejrom: 'mōsugu densha ga kimasu' },
      ko: { t: '곧', rom: 'got', ej: '곧 도착해요.', ejrom: 'got dochakaeyo' },
      zh: { t: '很快', rom: 'hěn kuài', ej: '我很快就到。', ejrom: 'wǒ hěn kuài jiù dào' }
    },
    {
      id: 'tarde', nivel: 1,
      es: { t: 'tarde', ej: 'Anoche me acosté tarde.' },
      en: { t: 'late', ej: 'I went to bed late last night.' },
      fr: { t: 'tard', ej: 'Je me suis couché tard hier soir.' },
      it: { t: 'tardi', ej: 'Ieri sera sono andato a letto tardi.' },
      de: { t: 'spät', ej: 'Ich bin gestern spät ins Bett gegangen.' },
      ja: { t: '遅く', lec: 'おそく', rom: 'osoku', ej: '昨日は遅く寝ました。', ejrom: 'kinō wa osoku nemashita' },
      ko: { t: '늦게', rom: 'neutge', ej: '어제 늦게 잤어요.', ejrom: 'eoje neutge jasseoyo' },
      zh: { t: '晚', rom: 'wǎn', ej: '我昨天睡得很晚。', ejrom: 'wǒ zuótiān shuì de hěn wǎn', nota: 'En una frase terminada suele verse 了: 我来晚了 (llegué tarde).' }
    },
    {
      id: 'temprano', nivel: 1,
      es: { t: 'temprano', ej: 'Mañana me levanto temprano.' },
      en: { t: 'early', ej: 'I have to get up early tomorrow.' },
      fr: { t: 'tôt', ej: 'Demain, je me lève tôt.' },
      it: { t: 'presto', ej: 'Domani mi alzo presto.', nota: 'La misma palabra que "pronto"; el contexto decide.' },
      de: { t: 'früh', ej: 'Morgen stehe ich früh auf.' },
      ja: { t: '早く', lec: 'はやく', rom: 'hayaku', ej: '明日は早く起きます。', ejrom: 'ashita wa hayaku okimasu', nota: 'Con el kanji 早 es "temprano"; 速く (hayaku) es "rápido".' },
      ko: { t: '일찍', rom: 'iljjik', ej: '내일 일찍 일어나요.', ejrom: 'naeil iljjik ireonayo' },
      zh: { t: '早', rom: 'zǎo', ej: '明天我要早起。', ejrom: 'míngtiān wǒ yào zǎo qǐ' }
    },
    {
      id: 'ahora-mismo', nivel: 1,
      es: { t: 'ahora mismo', ej: 'Lo hago ahora mismo.' },
      en: { t: 'right now', ej: 'I\'ll do it right now.' },
      fr: { t: 'tout de suite', ej: 'Je le fais tout de suite.' },
      it: { t: 'subito', ej: 'Lo faccio subito.' },
      de: { t: 'sofort', ej: 'Ich mache es sofort.' },
      ja: { t: '今すぐ', lec: 'いますぐ', rom: 'ima sugu', ej: '今すぐ行きます。', ejrom: 'ima sugu ikimasu' },
      ko: { t: '지금 당장', rom: 'jigeum dangjang', ej: '지금 당장 갈게요.', ejrom: 'jigeum dangjang galgeyo' },
      zh: { t: '马上', rom: 'mǎshàng', lit: 'sobre el caballo', ej: '我马上来。', ejrom: 'wǒ mǎshàng lái', nota: 'Vale para "inmediatamente", no solo para este instante.' }
    },
    {
      id: 'casi-siempre', nivel: 2,
      es: 'casi siempre',
      en: 'almost always',
      fr: 'presque toujours',
      it: 'quasi sempre',
      de: 'fast immer',
      ja: { t: 'ほとんどいつも', rom: 'hotondo itsumo' },
      ko: { t: '거의 항상', rom: 'geoui hangsang' },
      zh: { t: '几乎总是', rom: 'jīhū zǒngshì' }
    },
    {
      id: 'esta-manana', nivel: 2,
      es: 'esta mañana',
      en: 'this morning',
      fr: 'ce matin',
      it: 'stamattina',
      de: { t: 'heute Morgen', nota: 'Morgen va en mayúscula porque aquí es un sustantivo.' },
      ja: { t: '今朝', lec: 'けさ', rom: 'kesa' },
      ko: { t: '오늘 아침', rom: 'oneul achim' },
      zh: { t: '今天早上', rom: 'jīntiān zǎoshang' }
    },
    {
      id: 'esta-noche', nivel: 2, sentido: 'la noche de hoy',
      es: 'esta noche',
      en: 'tonight',
      fr: { t: 'ce soir', nota: 'Es "esta tarde-noche". Si hablas de durante la noche: cette nuit.' },
      it: 'stasera',
      de: { t: 'heute Abend', alt: [{ t: 'heute Nacht', nota: 'durante la noche, no la tarde' }] },
      ja: { t: '今夜', lec: 'こんや', rom: 'kon\'ya' },
      ko: { t: '오늘 밤', rom: 'oneul bam' },
      zh: { t: '今晚', rom: 'jīnwǎn' }
    },
    {
      id: 'pasado-manana', nivel: 2,
      es: 'pasado mañana',
      en: 'the day after tomorrow',
      fr: 'après-demain',
      it: 'dopodomani',
      de: 'übermorgen',
      ja: { t: '明後日', lec: 'あさって', rom: 'asatte' },
      ko: { t: '모레', rom: 'more' },
      zh: { t: '后天', rom: 'hòutiān' }
    },
    {
      id: 'semana-pasada', nivel: 2,
      es: 'la semana pasada',
      en: 'last week',
      fr: 'la semaine dernière',
      it: 'la settimana scorsa',
      de: 'letzte Woche',
      ja: { t: '先週', lec: 'せんしゅう', rom: 'senshū' },
      ko: { t: '지난주', rom: 'jinanju' },
      zh: { t: '上星期', rom: 'shàng xīngqī' }
    },
    {
      id: 'semana-que-viene', nivel: 2,
      es: 'la semana que viene',
      en: 'next week',
      fr: 'la semaine prochaine',
      it: 'la settimana prossima',
      de: 'nächste Woche',
      ja: { t: '来週', lec: 'らいしゅう', rom: 'raishū' },
      ko: { t: '다음 주', rom: 'daeum ju' },
      zh: { t: '下星期', rom: 'xià xīngqī' }
    },
    {
      id: 'anteayer', nivel: 3,
      es: 'anteayer',
      en: 'the day before yesterday',
      fr: 'avant-hier',
      it: { t: 'altroieri', alt: [{ t: 'ieri l\'altro' }] },
      de: 'vorgestern',
      ja: { t: '一昨日', lec: 'おととい', rom: 'ototoi', nota: 'Lectura irregular: no se lee como sus kanji sugieren.' },
      ko: { t: '그저께', rom: 'geujeokke' },
      zh: { t: '前天', rom: 'qiántiān', nota: 'Aunque 前 es "delante/antes", aquí significa anteayer, no ayer.' }
    },
    {
      id: 'durante', nivel: 2, sentido: 'en el curso de algo o por un período',
      es: 'durante',
      en: { t: 'during', nota: 'Con un acontecimiento: during the meeting. Con una cantidad de tiempo se usa for: for two hours.', alt: [{ t: 'for', nota: 'durante + duración' }] },
      fr: { t: 'pendant', nota: 'Vale tanto para un acontecimiento como para una duración.' },
      it: { t: 'durante', alt: [{ t: 'per', nota: 'durante + duración' }] },
      de: { t: 'während', nota: 'Como preposición pide genitivo: während des Tages; en la conversación se oye dativo. Para «durante dos horas»: zwei Stunden lang.' },
      ja: { t: '間', lec: 'あいだ', rom: 'aida', nota: 'Va después del sustantivo con の o del verbo: 会議の間. 間 = todo ese tiempo; 間に = en algún momento dentro.' },
      ko: { t: '동안', rom: 'dongan', nota: 'Va después del sustantivo: 두 시간 동안. Con un verbo: -는 동안.' },
      zh: { t: '期间', rom: 'qījiān', nota: 'Va después del sustantivo: 会议期间. Para una duración concreta no hace falta preposición: 我睡了两个小时.' }
    },
    {
      id: 'mientras', nivel: 2, sentido: 'al mismo tiempo que',
      es: 'mientras',
      en: 'while',
      fr: { t: 'pendant que', nota: 'Para simultaneidad; tandis que suele marcar contraste.' },
      it: 'mentre',
      de: { t: 'während', nota: 'Como conjunción no lleva caso, pero manda el verbo al final: ..., während ich arbeite.' },
      ja: { t: '間', lec: 'あいだ', rom: 'aida', nota: 'Tras un verbo: 食べている間, mientras comes (todo ese tiempo). Con 間に ocurre en algún momento dentro: 食べている間に.', alt: [{ t: '間に', lec: 'あいだに', rom: 'aida ni', nota: 'en algún momento mientras dura la otra acción' }] },
      ko: { t: '-는 동안', rom: '-neun dongan', nota: 'Se une al verbo: 먹는 동안, mientras comes. Tras sustantivo es solo 동안.' },
      zh: { t: '的时候', rom: 'de shíhou', nota: 'Se pone tras la primera acción: 做饭的时候, mientras cocinas. Para dos acciones simultáneas también se usa 一边……一边…….' }
    },
    {
      id: 'desde', nivel: 2, sentido: 'desde un punto en el tiempo',
      es: 'desde',
      en: { t: 'since', alt: [{ t: 'from', nota: 'como inicio de un rango: from Monday' }] },
      fr: 'depuis',
      it: { t: 'da', nota: 'Con presente indica algo que continúa: abito qui da un anno.' },
      de: { t: 'seit', nota: 'Pide dativo: seit dem Jahr 2020. Con acciones que continúan se usa presente.' },
      ja: { t: 'から', rom: 'kara', nota: 'Partícula pospuesta: 月曜日から, desde el lunes.' },
      ko: { t: '부터', rom: 'buteo', nota: 'Partícula pospuesta: 월요일부터, desde el lunes.' },
      zh: { t: '从', rom: 'cóng', nota: 'Marca el inicio; muchas veces forma pareja con 到: 从周一到周五.' }
    },
    {
      id: 'hasta', nivel: 2, sentido: 'hasta un punto en el tiempo',
      es: 'hasta',
      en: { t: 'until', alt: [{ t: 'to', nota: 'como fin de un rango: from Monday to Friday' }] },
      fr: { t: 'jusqu\'à', nota: 'Se contrae antes de artículo: jusqu\'au soir.' },
      it: 'fino a',
      de: { t: 'bis', nota: 'Sin artículo rige acusativo: bis nächsten Montag. Si el sustantivo lleva artículo suele añadirse otra preposición: bis zum Montag.' },
      ja: { t: 'まで', rom: 'made', nota: 'Partícula pospuesta: 五時まで, hasta las cinco.' },
      ko: { t: '까지', rom: 'kkaji', nota: 'Partícula pospuesta: 다섯 시까지, hasta las cinco.' },
      zh: { t: '到', rom: 'dào', nota: 'Marca el fin del rango: 从周一到周五. Para "hasta que" o un límite enfático: 直到.', alt: [{ t: '直到', rom: 'zhídào', nota: 'hasta, con énfasis en que algo continúa' }] }
    }
  ]
});
