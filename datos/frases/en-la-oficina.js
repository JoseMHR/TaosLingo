/* Frases · Día a día en la oficina */
LINGO.tema('en-la-oficina', {
  claves: {
    fr: 'La comida es sagrada: entre las 12 y las 14 no esperes respuesta, y al cruzarte con quien va a comer se dice "bon appétit".',
    de: 'Der Feierabend (la tarde libre tras el trabajo) es casi sagrado: al salir se desea "Schönen Feierabend". Y el paso del "Sie" al "du" lo ofrece quien tiene más rango o edad.',
    ja: 'Al salir no se dice "me voy": se pide permiso con お先に失礼します (osaki ni shitsurei shimasu, "perdón por irme antes") y quien se queda responde お疲れ様でした.',
    ko: 'El día de vacaciones suelto es 연차 (yeoncha): palabra imprescindible de la oficina coreana, se "gasta" como un recurso.',
    zh: '辛苦了 (xīnkǔ le, "te has esforzado") es el reconocimiento diario entre colegas: se dice al agradecer un trabajo, al cerrar la jornada y al irse.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'tienes-un-momento', nivel: 2,
      es: '¿Tienes un momento?',
      en: { t: 'Do you have a minute?', alt: [{ t: 'Got a sec?', reg: 'informal' }] },
      fr: { t: 'Tu as deux minutes ?', lit: '¿tienes dos minutos?', nota: '"Deux minutes" es la forma natural en francés, aunque sea una sola.' },
      it: 'Hai un momento?',
      de: { t: 'Hast du kurz Zeit?', alt: [{ t: 'Haben Sie kurz Zeit?', reg: 'cortes' }] },
      ja: { t: '今ちょっといいですか', lec: 'いまちょっといいですか', rom: 'ima chotto ii desu ka', lit: '¿ahora un poco está bien?' },
      ko: { t: '잠깐 시간 있어요?', rom: 'jamkkan sigan isseoyo?', lit: '¿hay un momento de tiempo?' },
      zh: { t: '你现在有空吗', rom: 'nǐ xiànzài yǒukòng ma', lit: '¿ahora tienes hueco?' }
    },
    {
      id: 'me-ayudas-un-momento', nivel: 2,
      es: '¿Me ayudas un momento?',
      en: { t: 'Can you help me for a minute?', alt: [{ t: 'Can you give me a hand?', reg: 'informal' }] },
      fr: { t: 'Tu peux m\'aider une minute ?', alt: [{ t: 'Vous pouvez m\'aider une minute ?', reg: 'cortes' }] },
      it: 'Mi aiuti un attimo?',
      de: { t: 'Kannst du mir kurz helfen?', alt: [{ t: 'Können Sie mir kurz helfen?', reg: 'cortes' }] },
      ja: { t: 'ちょっと手伝ってもらえますか', lec: 'ちょっとてつだってもらえますか', rom: 'chotto tetsudatte moraemasu ka', lit: '¿puedo recibir un poco de tu ayuda?' },
      ko: { t: '잠깐 도와주세요', rom: 'jamkkan dowajuseyo', reg: 'cortes', lit: 'ayúdame un momento, por favor' },
      zh: { t: '能帮我一下吗', rom: 'néng bāng wǒ yíxià ma' }
    },
    {
      id: 'perdona-las-molestias', nivel: 2, sentido: 'al molestar a alguien que trabaja',
      es: 'Perdona las molestias',
      en: 'Sorry to bother you',
      fr: { t: 'Désolé de te déranger', alt: [{ t: 'Désolé de vous déranger', reg: 'cortes' }] },
      it: 'Scusa il disturbo',
      de: { t: 'Entschuldige die Störung', alt: [{ t: 'Entschuldigen Sie die Störung', reg: 'cortes' }] },
      ja: { t: 'お忙しいところすみません', lec: 'おいそがしいところすみません', rom: 'oisogashii tokoro sumimasen', lit: 'perdón en medio de su ocupación', nota: 'La fórmula exacta para molestar a alguien que está ocupado.' },
      ko: { t: '바쁘신데 죄송합니다', rom: 'bappeusinde joesonghamnida', reg: 'cortes', lit: 'perdón, estando usted ocupado' },
      zh: { t: '不好意思，打扰了', rom: 'bù hǎoyìsi, dǎrǎo le', lit: 'perdón, molesto' }
    },
    {
      id: 'vuelvo-en-cinco-minutos', nivel: 2,
      es: 'Vuelvo en cinco minutos',
      en: { t: 'I\'ll be back in five minutes', alt: [{ t: 'Be right back', reg: 'informal', nota: '"Vuelvo enseguida": la más usada por chat.' }] },
      fr: 'Je reviens dans cinq minutes',
      it: 'Torno in cinque minuti',
      de: 'Ich bin in fünf Minuten zurück',
      ja: { t: '五分で戻ります', lec: 'ごふんでもどります', rom: 'gofun de modorimasu' },
      ko: { t: '5분 뒤에 돌아올게요', rom: 'obun dwie doraolgeyo' },
      zh: { t: '我五分钟后回来', rom: 'wǒ wǔ fēnzhōng hòu huílái' }
    },
    {
      id: 'voy-a-comer', nivel: 2,
      es: 'Voy a comer',
      en: { t: 'I\'m going to lunch', alt: [{ t: 'I\'m off to lunch', reg: 'informal' }] },
      fr: { t: 'Je vais déjeuner', nota: 'En Francia, déjeuner es la comida del mediodía.' },
      it: 'Vado a mangiare',
      de: { t: 'Ich gehe essen', alt: [{ t: 'Ich mache Mittagspause', nota: 'Hago la pausa de comer.' }] },
      ja: { t: '昼ごはんに行ってきます', lec: 'ひるごはんにいってきます', rom: 'hirugohan ni itte kimasu', lit: 'voy a comer y vuelvo', nota: '行ってきます lleva la vuelta dentro: es LA frase al salir un momento.' },
      ko: { t: '점심 먹으러 갈게요', rom: 'jeomsim meogeureo galgeyo' },
      zh: { t: '我去吃午饭了', rom: 'wǒ qù chī wǔfàn le' }
    },
    {
      id: 'voy-a-por-cafe', nivel: 2,
      es: 'Voy a por café, ¿quieres?',
      en: 'I\'m getting coffee, want one?',
      fr: 'Je vais chercher un café, tu en veux un ?',
      it: 'Vado a prendere un caffè, ne vuoi uno?',
      de: 'Ich hole mir einen Kaffee, willst du auch einen?',
      ja: { t: 'コーヒー買ってきます', lec: 'コーヒーかってきます', rom: 'kōhī katte kimasu', nota: 'Para ofrecer, con confianza se añade 何かいる? (nanika iru, ¿quieres algo?).' },
      ko: { t: '커피 사러 갈게요', rom: 'keopi sareo galgeyo', nota: 'Para ofrecer: 뭐 사다 드릴까요? (mwo sada deurilkkayo, ¿te traigo algo?).' },
      zh: { t: '我去买咖啡，你要吗', rom: 'wǒ qù mǎi kāfēi, nǐ yào ma' }
    },
    {
      id: 'estoy-con-ello', nivel: 2,
      es: 'Estoy con ello',
      en: { t: 'I\'m on it', lit: 'estoy encima', nota: 'La frase estándar; también muy común I\'m working on it.' },
      fr: { t: 'Je suis dessus', lit: 'estoy encima' },
      it: 'Ci sto lavorando',
      de: { t: 'Ich bin dran', lit: 'estoy en ello', alt: [{ t: 'Ich arbeite daran', reg: 'neutro' }] },
      ja: { t: '今やっています', lec: 'いまやっています', rom: 'ima yatte imasu' },
      ko: { t: '지금 하고 있어요', rom: 'jigeum hago isseoyo' },
      zh: { t: '我正在做', rom: 'wǒ zhèngzài zuò' }
    },
    {
      id: 'ya-esta-hecho', nivel: 2,
      es: 'Ya está hecho',
      en: 'It\'s done',
      fr: 'C\'est fait',
      it: 'È fatto',
      de: 'Ist erledigt',
      ja: { t: '終わりました', lec: 'おわりました', rom: 'owarimashita', lit: 'terminó' },
      ko: { t: '다 됐습니다', rom: 'da dwaetseumnida', reg: 'cortes' },
      zh: { t: '已经做好了', rom: 'yǐjīng zuò hǎo le' }
    },
    {
      id: 'no-me-funciona-el-ordenador', nivel: 2,
      es: 'No me funciona el ordenador',
      en: 'My computer isn\'t working',
      fr: 'Mon ordinateur ne marche pas',
      it: 'Non mi funziona il computer',
      de: 'Mein Computer geht nicht',
      ja: { t: 'パソコンが動きません', lec: 'パソコンがうごきません', rom: 'pasokon ga ugokimasen', alt: [{ t: 'パソコンの調子が悪いです', lec: 'パソコンのちょうしがわるいです', rom: 'pasokon no chōshi ga warui desu', nota: 'Lit. "el ordenador está en mal estado": muy natural.' }] },
      ko: { t: '컴퓨터가 안 돼요', rom: 'keompyuteoga an dwaeyo' },
      zh: { t: '电脑出问题了', rom: 'diànnǎo chū wèntí le', lit: 'al ordenador le ha surgido un problema' }
    },
    {
      id: 'no-va-la-red', nivel: 2,
      es: 'No va la red',
      en: 'The internet is down',
      fr: 'La connexion ne marche pas',
      it: 'Non funziona la rete',
      de: 'Das Internet geht nicht',
      ja: { t: 'ネットにつながりません', rom: 'netto ni tsunagarimasen', lit: 'no se conecta a la red' },
      ko: { t: '인터넷이 안 돼요', rom: 'inteonesi an dwaeyo' },
      zh: { t: '网络连不上', rom: 'wǎngluò lián bu shàng', lit: 'la red no conecta' }
    },
    {
      id: 'donde-esta-la-sala', nivel: 2, sentido: 'la sala de reuniones',
      es: '¿Dónde está la sala de reuniones?',
      en: 'Where is the meeting room?',
      fr: 'Où est la salle de réunion ?',
      it: 'Dov\'è la sala riunioni?',
      de: 'Wo ist der Besprechungsraum?',
      ja: { t: '会議室はどこですか', lec: 'かいぎしつはどこですか', rom: 'kaigishitsu wa doko desu ka' },
      ko: { t: '회의실이 어디예요?', rom: 'hoeuisiri eodiyeyo?' },
      zh: { t: '会议室在哪里', rom: 'huìyìshì zài nǎlǐ' }
    },
    {
      id: 'me-tomo-el-dia', nivel: 2, sentido: 'día libre suelto',
      es: 'Mañana me tomo el día libre',
      en: 'I\'m taking the day off tomorrow',
      fr: 'Je prends un jour de congé demain',
      it: 'Domani mi prendo un giorno libero',
      de: { t: 'Ich nehme mir morgen frei', lit: 'me tomo libre mañana', nota: '"Sich freinehmen" es el verbo exacto para esto.' },
      ja: { t: '明日は休みを取ります', lec: 'あしたはやすみをとります', rom: 'ashita wa yasumi o torimasu', alt: [{ t: '明日お休みをいただきます', lec: 'あしたおやすみをいただきます', rom: 'ashita oyasumi o itadakimasu', reg: 'cortes', nota: 'Más humilde: lo normal al avisar a jefes o al equipo.' }] },
      ko: { t: '내일 연차 쓸게요', rom: 'naeil yeoncha sseulgeyo', lit: 'mañana gasto un día de vacaciones', nota: '연차 (yeoncha) es el día de vacaciones suelto: palabra clave de la oficina.' },
      zh: { t: '我明天请假', rom: 'wǒ míngtiān qǐngjià', lit: 'mañana pido permiso' }
    },
    {
      id: 'me-voy-a-casa', nivel: 2,
      es: 'Me voy a casa',
      en: { t: 'I\'m heading home', alt: [{ t: 'I\'m off', reg: 'informal' }] },
      fr: 'Je rentre',
      it: 'Vado a casa',
      de: 'Ich gehe nach Hause',
      ja: { t: 'お先に失礼します', lec: 'おさきにしつれいします', rom: 'osaki ni shitsurei shimasu', aprox: true, lit: 'me disculpo por irme antes', nota: 'No se dice "me voy": se pide permiso por salir antes que los demás.' },
      ko: { t: '먼저 가보겠습니다', rom: 'meonjeo gabogesseumnida', reg: 'cortes', aprox: true, lit: 'voy a irme primero', nota: 'La fórmula de salida: también se "pide permiso" por irse antes.' },
      zh: { t: '我先走了', rom: 'wǒ xiān zǒu le', lit: 'yo primero me voy', nota: 'Misma idea que en japonés y coreano: avisas de que te vas antes.' }
    },
    {
      id: 'que-descanses', nivel: 2, sentido: 'al despedirse al final del día',
      es: 'Que descanses',
      en: { t: 'Have a good evening', alt: [{ t: 'Have a good one', reg: 'informal' }] },
      fr: 'Bonne soirée',
      it: 'Buona serata',
      de: { t: 'Schönen Feierabend', lit: 'bonito fin de jornada', nota: 'Feierabend es la tarde libre tras el trabajo: palabra casi sagrada.' },
      ja: { t: 'お疲れ様でした', lec: 'おつかれさまでした', rom: 'otsukaresama deshita', aprox: true, nota: 'No se desea descanso: se reconoce el esfuerzo del día. La respuesta a quien se va.' },
      ko: { t: '수고하셨습니다', rom: 'sugohasyeotseumnida', reg: 'cortes', aprox: true, nota: 'Lit. "ha trabajado con esfuerzo": lo que se dice al que sale.' },
      zh: { t: '辛苦了', rom: 'xīnkǔ le', aprox: true, lit: 'te has esforzado', nota: 'También al irse: el reconocimiento diario entre colegas.' }
    },
    { ref: 'hasta-manana' },
    {
      id: 'comemos-juntos', nivel: 2, sentido: 'invitar a un compañero a comer',
      es: { t: '¿Te vienes a comer?', alt: [{ t: '¿Comemos juntos?' }] },
      en: { t: 'Are you coming to lunch?', alt: [{ t: 'Shall we have lunch together?' }] },
      fr: { t: 'Tu viens manger ?', nota: 'A mediodía, manger se entiende como comer; no hace falta decir déjeuner.', alt: [{ t: 'On mange ensemble ?' }] },
      it: { t: 'Vieni a mangiare con noi?', alt: [{ t: 'Mangiamo insieme?' }] },
      de: { t: 'Kommst du mit essen?', alt: [{ t: 'Wollen wir zusammen essen?' }] },
      ja: { t: '一緒に昼ごはんに行きませんか', lec: 'いっしょにひるごはんにいきませんか', rom: 'issho ni hirugohan ni ikimasen ka', nota: 'La pregunta negativa es la invitación cortés de siempre.', alt: [{ t: '一緒に食べませんか', lec: 'いっしょにたべませんか', rom: 'issho ni tabemasen ka' }] },
      ko: { t: '점심 같이 먹으러 갈래요?', rom: 'jeomsim gachi meogeureo gallaeyo?', lit: '¿quieres ir a comer juntos?', alt: [{ t: '같이 먹을까요?', rom: 'gachi meogeulkkayo?' }] },
      zh: { t: '一起去吃午饭怎么样', rom: 'yìqǐ qù chī wǔfàn zěnmeyàng', lit: 'ir juntos a comer, ¿qué te parece?', alt: [{ t: '我们一起吃午饭吧', rom: 'wǒmen yìqǐ chī wǔfàn ba', nota: '吧 convierte la frase en propuesta: «vamos a comer juntos».' }] }
    },
    {
      id: 'te-echo-una-mano', nivel: 2,
      es: '¿Te echo una mano?',
      en: { t: 'Can I give you a hand?', alt: [{ t: 'Need a hand?', reg: 'informal' }] },
      fr: { t: 'Je peux te donner un coup de main ?', lit: '¿puedo darte un golpe de mano?', nota: 'Un coup de main es la expresión francesa para echar una mano.' },
      it: 'Ti do una mano?',
      de: 'Kann ich dir helfen?',
      ja: { t: '手伝いましょうか', lec: 'てつだいましょうか', rom: 'tetsudaimashō ka', lit: '¿te ayudo?' },
      ko: { t: '도와드릴까요?', rom: 'dowadeurilkkayo?', lit: '¿le ayudo?' },
      zh: { t: '要我帮忙吗', rom: 'yào wǒ bāngmáng ma', lit: '¿quieres que yo ayude?' }
    }
  ]
});
