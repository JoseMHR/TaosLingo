/* Frases · Quedar y hacer planes */
LINGO.tema('quedar', {
  claves: {
    de: '"Ich bin da" parece decir "estoy ahí", pero es el aviso natural de "ya estoy aquí / he llegado".',
    ja: 'Un rechazo directo suena duro: se suele decir que el día es "difícil" (難しいです) o dejar la frase en suspenso.',
    ko: '약속 (yaksok) no es solo "promesa": en la vida diaria significa muy a menudo un plan o una cita.',
    zh: '改天 (gǎitiān, "otro día") puede ser una invitación real a posponer o una forma vaga de cerrar sin compromiso.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'quedamos-manana', nivel: 1,
      es: '¿Quedamos mañana?',
      en: 'Shall we meet tomorrow?',
      fr: { t: 'On se retrouve demain ?', lit: 'nos reencontramos mañana' },
      it: 'Ci vediamo domani?',
      de: 'Wollen wir uns morgen treffen?',
      ja: { t: '明日会いましょうか', lec: 'あしたあいましょうか', rom: 'ashita aimashō ka', reg: 'cortes', lit: '¿nos vemos mañana?', alt: [{ t: '明日会いませんか', lec: 'あしたあいませんか', rom: 'ashita aimasen ka', nota: 'Invitación en negativo: literalmente, ¿no nos vemos?' }] },
      ko: { t: '내일 만날까요?', rom: 'naeil mannalkkayo', lit: '¿nos vemos mañana?' },
      zh: { t: '我们明天见面怎么样？', rom: 'wǒmen míngtiān jiànmiàn zěnmeyàng', lit: 'que nos veamos mañana, ¿qué tal?' }
    },
    {
      id: 'tiene-planes-esta-noche', nivel: 1,
      es: { t: '¿Tiene planes esta noche?', reg: 'cortes', alt: [{ t: '¿Tienes planes esta noche?', reg: 'informal' }] },
      en: 'Do you have plans tonight?',
      fr: { t: 'Vous avez prévu quelque chose ce soir ?', reg: 'cortes', alt: [{ t: 'Tu as prévu quelque chose ce soir ?', reg: 'informal' }] },
      it: { t: 'Ha programmi per stasera?', reg: 'cortes', alt: [{ t: 'Hai programmi per stasera?', reg: 'informal' }] },
      de: { t: 'Haben Sie heute Abend schon etwas vor?', reg: 'cortes', lit: '¿tiene usted ya algo previsto esta noche?', alt: [{ t: 'Hast du heute Abend schon etwas vor?', reg: 'informal' }] },
      ja: { t: '今夜は何か予定がありますか', lec: 'こんやはなにかよていがありますか', rom: "kon'ya wa nanika yotei ga arimasu ka", reg: 'cortes', lit: '¿hay algún plan esta noche?' },
      ko: { t: '오늘 저녁에 약속 있어요?', rom: 'oneul jeonyeoge yaksok isseoyo', lit: '¿hay alguna cita/plan esta noche?', nota: 'Aquí 약속 es un plan social, no una promesa solemne.' },
      zh: { t: '今天晚上您有安排吗？', rom: 'jīntiān wǎnshang nín yǒu ānpái ma', reg: 'cortes', alt: [{ t: '今天晚上你有安排吗？', rom: 'jīntiān wǎnshang nǐ yǒu ānpái ma', reg: 'neutro' }] }
    },
    {
      id: 'a-que-hora-quedamos', nivel: 1,
      es: '¿A qué hora quedamos?',
      en: 'What time shall we meet?',
      fr: 'On se retrouve à quelle heure ?',
      it: 'A che ora ci vediamo?',
      de: 'Um wie viel Uhr treffen wir uns?',
      ja: { t: '何時にしましょうか', lec: 'なんじにしましょうか', rom: 'nanji ni shimashō ka', reg: 'cortes', lit: '¿a qué hora lo fijamos?' },
      ko: { t: '몇 시에 만날까요?', rom: 'myeot sie mannalkkayo', lit: '¿a qué hora nos vemos?' },
      zh: { t: '我们几点见面？', rom: 'wǒmen jǐdiǎn jiànmiàn', lit: 'nosotros a qué hora nos vemos' }
    },
    {
      id: 'donde-quedamos', nivel: 1,
      es: '¿Dónde quedamos?',
      en: 'Where shall we meet?',
      fr: 'On se retrouve où ?',
      it: 'Dove ci vediamo?',
      de: 'Wo treffen wir uns?',
      ja: { t: 'どこで会いましょうか', lec: 'どこであいましょうか', rom: 'doko de aimashō ka', reg: 'cortes' },
      ko: { t: '어디에서 만날까요?', rom: 'eodieseo mannalkkayo' },
      zh: { t: '我们在哪里见面？', rom: 'wǒmen zài nǎlǐ jiànmiàn' }
    },
    {
      id: 'nos-vemos-en-la-entrada', nivel: 1,
      es: 'Nos vemos en la entrada',
      en: 'See you at the entrance',
      fr: "On se retrouve à l'entrée",
      it: "Ci vediamo all'ingresso",
      de: 'Wir sehen uns am Eingang',
      ja: { t: '入り口で会いましょう', lec: 'いりぐちであいましょう', rom: 'iriguchi de aimashō', reg: 'cortes', lit: 'veámonos en la entrada', nota: 'El japonés usa una invitación ("veámonos") donde el español confirma el plan.' },
      ko: { t: '입구에서 만나요', rom: 'ipgueseo mannayo', lit: 'veámonos en la entrada' },
      zh: { t: '我们在入口处见面', rom: 'wǒmen zài rùkǒuchù jiànmiàn' }
    },
    {
      id: 'le-va-bien-el-martes', nivel: 1,
      es: { t: '¿Le va bien el martes?', reg: 'cortes', alt: [{ t: '¿Te va bien el martes?', reg: 'informal' }] },
      en: 'Does Tuesday work for you?',
      fr: { t: 'Mardi, ça vous va ?', reg: 'cortes', alt: [{ t: 'Mardi, ça te va ?', reg: 'informal' }] },
      it: { t: 'Le va bene martedì?', reg: 'cortes', alt: [{ t: 'Ti va bene martedì?', reg: 'informal' }] },
      de: { t: 'Passt es Ihnen am Dienstag?', reg: 'cortes', alt: [{ t: 'Passt es dir am Dienstag?', reg: 'informal' }] },
      ja: { t: '火曜日はいかがですか', lec: 'かようびはいかがですか', rom: 'kayōbi wa ikaga desu ka', reg: 'cortes', lit: '¿cómo es el martes para usted?', alt: [{ t: '火曜日はどうですか', lec: 'かようびはどうですか', rom: 'kayōbi wa dō desu ka', nota: 'Cortés, pero un poco menos formal.' }] },
      ko: { t: '화요일은 어때요?', rom: 'hwayoireun eottaeyo', lit: 'el martes, ¿qué tal?' },
      zh: { t: '星期二您方便吗？', rom: "xīngqī'èr nín fāngbiàn ma", reg: 'cortes', alt: [{ t: '星期二你方便吗？', rom: "xīngqī'èr nǐ fāngbiàn ma", reg: 'neutro' }] }
    },
    {
      id: 'me-va-bien-plan', nivel: 1, sentido: 'confirmar que una fecha u hora te conviene',
      es: { t: 'Me va bien', alt: [{ t: 'Perfecto', reg: 'neutro' }] },
      en: { t: 'That works for me', alt: [{ t: 'Perfect' }] },
      fr: { t: 'Ça me va', alt: [{ t: 'Parfait' }] },
      it: { t: 'Per me va bene', alt: [{ t: 'Perfetto' }] },
      de: { t: 'Das passt mir', alt: [{ t: 'Perfekt' }] },
      ja: { t: 'それで大丈夫です', lec: 'それでだいじょうぶです', rom: 'sore de daijōbu desu', reg: 'cortes', lit: 'con eso está bien', alt: [{ t: 'いいですよ', rom: 'ii desu yo', nota: 'Más ligero: me parece bien.' }] },
      ko: { t: '저는 괜찮아요', rom: 'jeoneun gwaenchanayo', lit: 'para mí está bien', alt: [{ t: '네, 좋아요', rom: 'ne, joayo', nota: 'Vale, me parece bien.' }] },
      zh: { t: '我没问题', rom: 'wǒ méi wèntí', lit: 'yo no tengo problema', alt: [{ t: '可以', rom: 'kěyǐ', nota: 'Respuesta corta: vale/me va.' }] }
    },
    {
      id: 'lo-siento-no-puedo-plan', nivel: 1, sentido: 'rechazar un plan',
      es: 'Lo siento, no puedo',
      en: "I'm sorry, I can't",
      fr: { t: 'Je suis désolé, je ne peux pas', alt: [{ t: 'Je suis désolée, je ne peux pas', nota: 'si lo dice una mujer (suena igual)' }] },
      it: 'Mi dispiace, non posso',
      de: 'Tut mir leid, ich kann nicht',
      ja: { t: 'すみません、その日は難しいです', lec: 'すみません、そのひはむずかしいです', rom: 'sumimasen, sono hi wa muzukashii desu', reg: 'cortes', aprox: true, lit: 'ese día es difícil', nota: 'Es la negativa suave habitual; un "no puedo" directo puede sonar seco.', alt: [{ t: 'すみません、行けません', lec: 'すみません、いけません', rom: 'sumimasen, ikemasen', nota: 'Más directo: no puedo ir.' }] },
      ko: { t: '죄송해요, 그날은 안 될 것 같아요', rom: 'joesonghaeyo, geunareun an doel geot gatayo', aprox: true, lit: 'creo que ese día no funcionará', nota: 'Se suaviza con 것 같아요 en vez de cortar con un no rotundo.', alt: [{ t: '죄송해요, 못 가요', rom: 'joesonghaeyo, mot gayo', nota: 'Más directo: no puedo ir.' }] },
      zh: { t: '对不起，我去不了', rom: 'duìbuqǐ, wǒ qù bu liǎo', lit: 'lo siento, no puedo llegar a ir', nota: 'El 了 de 不了 se lee liǎo, no le: indica capacidad de completar la acción.' }
    },
    {
      id: 'aviso-llego-tarde', nivel: 1, sentido: 'avisar de que llegarás tarde',
      es: 'Voy a llegar tarde',
      en: { t: "I'm running late", nota: 'Es lo más natural en un mensaje de aviso.', alt: [{ t: "I'm going to be late", lit: 'voy a llegar tarde' }] },
      fr: 'Je vais être en retard',
      it: 'Arriverò in ritardo',
      de: { t: 'Ich verspäte mich', lit: 'me retraso' },
      ja: { t: '少し遅れます', lec: 'すこしおくれます', rom: 'sukoshi okuremasu', reg: 'cortes', lit: 'me retrasaré un poco', nota: 'El 少し (un poco) suaviza el aviso aunque no sepas cuánto tardarás.' },
      ko: { t: '조금 늦을 것 같아요', rom: 'jogeum neujeul geot gatayo', lit: 'creo que llegaré un poco tarde', nota: 'También aquí 것 같아요 suaviza.' },
      zh: { t: '我会晚一点到', rom: 'wǒ huì wǎn yìdiǎn dào', lit: 'llegaré un poco más tarde', nota: '一 cambia de tono ante otro tono: 一点 se pronuncia yìdiǎn.' }
    },
    {
      id: 'voy-para-alla', nivel: 1,
      es: { t: 'Voy para allá', alt: [{ t: 'Estoy en camino' }] },
      en: "I'm on my way",
      fr: { t: 'Je suis en route', alt: [{ t: "J'arrive", nota: 'Muy habitual al salir o cuando ya te acercas.' }] },
      it: 'Sto arrivando',
      de: 'Ich bin unterwegs',
      ja: { t: '今向かっています', lec: 'いまむかっています', rom: 'ima mukatte imasu', reg: 'cortes', lit: 'me dirijo hacia allí ahora' },
      ko: { t: '지금 가고 있어요', rom: 'jigeum gago isseoyo', lit: 'estoy yendo ahora' },
      zh: { t: '我在路上了', rom: 'wǒ zài lùshang le', lit: 'ya estoy en el camino' }
    },
    {
      id: 'ya-estoy-aqui', nivel: 1,
      es: 'Ya estoy aquí',
      en: "I'm here",
      fr: { t: 'Je suis là', lit: 'estoy ahí', nota: 'En francés "là" es el aviso natural de que ya has llegado.', alt: [{ t: 'Je suis arrivé', nota: 'si lo dice un hombre' }, { t: 'Je suis arrivée', nota: 'si lo dice una mujer (suena igual)' }] },
      it: { t: 'Sono qui', alt: [{ t: 'Sono arrivato', nota: 'si lo dice un hombre' }, { t: 'Sono arrivata', nota: 'si lo dice una mujer' }] },
      de: { t: 'Ich bin da', lit: 'estoy ahí', nota: 'Aunque diga "da" (ahí), significa que ya estás en el punto de encuentro.' },
      ja: { t: 'もう着きました', lec: 'もうつきました', rom: 'mō tsukimashita', reg: 'cortes', lit: 'ya he llegado' },
      ko: { t: '도착했어요', rom: 'dochakaesseoyo', lit: 'he llegado' },
      zh: { t: '我到了', rom: 'wǒ dào le', lit: 'ya he llegado' }
    },
    {
      id: 'otro-dia-sera', nivel: 2,
      es: 'Otro día será',
      en: 'Maybe another time',
      fr: 'Ce sera pour une autre fois',
      it: "Sarà per un'altra volta",
      de: 'Ein anderes Mal',
      ja: { t: 'また今度にしましょう', lec: 'またこんどにしましょう', rom: 'mata kondo ni shimashō', reg: 'cortes', lit: 'dejémoslo para otra ocasión', nota: 'Si no se propone fecha nueva, 今度 puede quedar en vago de forma deliberada.' },
      ko: { t: '다음에 만나요', rom: 'daeume mannayo', lit: 'veámonos la próxima vez', alt: [{ t: '다음에 봐요', rom: 'daeume bwayo', nota: 'También sirve de despedida: hasta la próxima.' }] },
      zh: { t: '改天再约吧', rom: 'gǎitiān zài yuē ba', lit: 'otro día volvamos a quedar', nota: 'Suena amable, pero puede ser un posponer sin fecha concreta.' }
    },
    {
      id: 'le-escribo-mensaje', nivel: 2, sentido: 'avisar de que escribirás o contactarás',
      es: { t: 'Le escribo', reg: 'cortes', alt: [{ t: 'Te escribo', reg: 'informal' }, { t: 'Te llamo', reg: 'informal' }] },
      en: { t: "I'll text you", alt: [{ t: "I'll call you" }] },
      fr: { t: 'Je vous envoie un message', reg: 'cortes', alt: [{ t: "Je t'écris", reg: 'informal' }] },
      it: { t: 'Le mando un messaggio', reg: 'cortes', nota: 'Le es "a usted" con cortesía.', alt: [{ t: 'Ti scrivo', reg: 'informal' }] },
      de: { t: 'Ich schreibe Ihnen', reg: 'cortes', alt: [{ t: 'Ich schreibe dir', reg: 'informal' }, { t: 'Ich melde mich', nota: 'Me pongo en contacto; muy habitual.' }] },
      ja: { t: '連絡します', lec: 'れんらくします', rom: 'renraku shimasu', reg: 'cortes', lit: 'contactaré', nota: 'No especifica si será mensaje o llamada.' },
      ko: { t: '연락할게요', rom: 'yeollakalgeyo', lit: 'contactaré', nota: 'El -ㄹ게요 presenta una promesa o intención hacia quien escucha.', alt: [{ t: '전화할게요', rom: 'jeonhwahalgeyo', nota: 'Te llamo.' }] },
      zh: { t: '我给您发消息', rom: 'wǒ gěi nín fā xiāoxi', reg: 'cortes', lit: 'le envío un mensaje', alt: [{ t: '我给你发消息', rom: 'wǒ gěi nǐ fā xiāoxi', reg: 'neutro' }] }
    }
  ]
});
