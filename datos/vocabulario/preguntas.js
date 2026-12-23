/* Vocabulario · Palabras para preguntar */
LINGO.tema('preguntas', {
  claves: {
    en: 'How much va con incontables y precios; how many, con contables: how much water, how many books.',
    fr: '"Quoi" no sirve para todo: delante de verbo lo normal es qu\'est-ce que o que.',
    ja: 'La pregunta cortés no invierte nada: la frase sigue igual y termina en か.',
    ko: 'Tampoco hay inversión: la cortesía la marca el final del verbo, no el orden.',
    zh: 'La palabra pregunta ocupa el lugar exacto de la respuesta: 你住在哪里? es "tú vives en ¿dónde?".'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'que', nivel: 1, sentido: 'qué cosa',
      es: { t: 'qué', ej: '¿Qué es esto?' },
      en: { t: 'what', ej: 'What is this?' },
      fr: { t: 'qu\'est-ce que', ej: 'Qu\'est-ce que c\'est ?', alt: [{ t: 'que', nota: 'en preguntas más directas o formales' }, { t: 'quoi', nota: 'solo o tras preposición' }] },
      it: { t: 'cosa', ej: 'Cosa vuoi?', alt: [{ t: 'che cosa' }, { t: 'che', nota: 'muy frecuente en la conversación' }] },
      de: { t: 'was', ej: 'Was ist das?' },
      ja: { t: '何', lec: 'なに', rom: 'nani', ej: 'これは何ですか。', ejrom: 'kore wa nan desu ka', nota: 'Delante de です y de algunos sonidos se lee nan: 何ですか (nan desu ka).' },
      ko: { t: '뭐', rom: 'mwo', ej: '이게 뭐예요?', ejrom: 'ige mwoyeyo', nota: 'Lo que se dice al hablar, también con terminaciones corteses.', alt: [{ t: '무엇', rom: 'mueot', nota: 'forma completa, escrita o formal: 무엇입니까?' }] },
      zh: { t: '什么', rom: 'shénme', ej: '这是什么？', ejrom: 'zhè shì shénme' }
    },
    {
      id: 'quien', nivel: 1,
      es: { t: 'quién', ej: '¿Quién es él?', alt: [{ t: 'quiénes', nota: 'en plural' }] },
      en: { t: 'who', ej: 'Who is he?', alt: [{ t: 'whom', reg: 'cortes', nota: 'como objeto; hoy suena muy formal' }] },
      fr: { t: 'qui', ej: 'Qui est-ce ?' },
      it: { t: 'chi', ej: 'Chi è?' },
      de: { t: 'wer', ej: 'Wer ist das?', nota: 'Cambia según el caso: wen (acusativo), wem (dativo).' },
      ja: { t: '誰', lec: 'だれ', rom: 'dare', ej: 'あの人は誰ですか。', ejrom: 'ano hito wa dare desu ka', alt: [{ t: 'どなた', rom: 'donata', reg: 'cortes', nota: 'más cortés: あの方はどなたですか' }] },
      ko: { t: '누구', rom: 'nugu', ej: '저분은 누구세요?', ejrom: 'jeobuneun nuguseyo' },
      zh: { t: '谁', rom: 'shéi', ej: '他是谁？', ejrom: 'tā shì shéi', nota: 'También se oye la pronunciación shuí, más formal.' }
    },
    {
      id: 'donde', nivel: 1,
      es: { t: 'dónde', ej: '¿Dónde está el baño?' },
      en: { t: 'where', ej: 'Where is the bathroom?' },
      fr: { t: 'où', ej: 'Où sont les toilettes ?' },
      it: { t: 'dove', ej: 'Dov\'è il bagno?' },
      de: { t: 'wo', ej: 'Wo ist die Toilette?' },
      ja: { t: 'どこ', rom: 'doko', ej: 'トイレはどこですか。', ejrom: 'toire wa doko desu ka' },
      ko: { t: '어디', rom: 'eodi', ej: '화장실이 어디예요?', ejrom: 'hwajangsiri eodiyeyo' },
      zh: { t: '哪里', rom: 'nǎli', ej: '洗手间在哪里？', ejrom: 'xǐshǒujiān zài nǎli', alt: [{ t: '哪儿', rom: 'nǎr', zona: 'Pekín y norte de China', nota: 'muy habitual al hablar' }] }
    },
    {
      id: 'cuando', nivel: 1,
      es: { t: 'cuándo', ej: '¿Cuándo sale el tren?' },
      en: { t: 'when', ej: 'When does the train leave?' },
      fr: { t: 'quand', ej: 'Quand part le train ?' },
      it: { t: 'quando', ej: 'Quando parte il treno?' },
      de: { t: 'wann', ej: 'Wann fährt der Zug?', nota: 'Solo para preguntar. wenn es "cuando/si" dentro de una frase.' },
      ja: { t: 'いつ', rom: 'itsu', ej: '電車はいつ出ますか。', ejrom: 'densha wa itsu demasu ka' },
      ko: { t: '언제', rom: 'eonje', ej: '기차가 언제 출발해요?', ejrom: 'gichaga eonje chulbalhaeyo' },
      zh: { t: '什么时候', rom: 'shénme shíhou', lit: 'qué momento', ej: '火车什么时候开？', ejrom: 'huǒchē shénme shíhou kāi' }
    },
    {
      id: 'como', nivel: 1,
      es: { t: 'cómo', ej: '¿Cómo estás?' },
      en: { t: 'how', ej: 'How are you?' },
      fr: { t: 'comment', ej: 'Comment ça va ?' },
      it: { t: 'come', ej: 'Come stai?' },
      de: { t: 'wie', ej: 'Wie geht es dir?' },
      ja: { t: 'どう', rom: 'dō', ej: 'これはどうやって使いますか。', ejrom: 'kore wa dō yatte tsukaimasu ka', alt: [{ t: 'どのように', rom: 'dono yō ni', nota: 'más formal o explícito' }] },
      ko: { t: '어떻게', rom: 'eotteoke', ej: '이거 어떻게 써요?', ejrom: 'igeo eotteoke sseoyo' },
      zh: { t: '怎么', rom: 'zěnme', ej: '这个怎么用？', ejrom: 'zhège zěnme yòng' }
    },
    {
      id: 'cuanto', nivel: 1, sentido: 'cantidad o número',
      es: { t: 'cuánto', ej: '¿Cuánto cuesta?', nota: 'También cuánta en femenino singular.', alt: [{ t: 'cuántos', nota: 'plural masculino o mixto' }, { t: 'cuántas', nota: 'plural femenino' }] },
      en: { t: 'how much', ej: 'How much is it?', alt: [{ t: 'how many', nota: 'con sustantivos contables' }] },
      fr: { t: 'combien', ej: 'Combien ça coûte ?', nota: 'Vale para precio, cantidad y número: combien de personnes ?' },
      it: { t: 'quanto', ej: 'Quanto costa?', nota: 'Concuerda: quanto, quanta, quanti, quante.' },
      de: { t: 'wie viel', ej: 'Wie viel kostet das?', alt: [{ t: 'wie viele', nota: 'con contables en plural' }] },
      ja: { t: 'いくつ', rom: 'ikutsu', ej: 'いくつですか。', ejrom: 'ikutsu desu ka', nota: 'Para número o edad. Para precio: いくら (ikura).' },
      ko: { t: '얼마', rom: 'eolma', ej: '이거 얼마예요?', ejrom: 'igeo eolmayeyo', nota: 'Para precio o cantidad. Para contar: 몇 (myeot).' },
      zh: { t: '多少', rom: 'duōshao', ej: '这个多少钱？', ejrom: 'zhège duōshao qián', alt: [{ t: '几', rom: 'jǐ', nota: 'para números pequeños y contables' }] }
    },
    {
      id: 'por-que', nivel: 1, sentido: 'por qué motivo',
      es: { t: 'por qué', ej: '¿Por qué no vienes?' },
      en: { t: 'why', ej: 'Why are you late?' },
      fr: { t: 'pourquoi', ej: 'Pourquoi ne viens-tu pas ?' },
      it: { t: 'perché', ej: 'Perché non vieni?' },
      de: { t: 'warum', ej: 'Warum kommst du nicht?', alt: [{ t: 'wieso', nota: 'algo más hablado' }] },
      ja: { t: 'どうして', rom: 'dōshite', ej: 'どうしてですか。', ejrom: 'dōshite desu ka', alt: [{ t: 'なぜ', rom: 'naze', nota: 'más directo; puede sonar formal o brusco' }] },
      ko: { t: '왜', rom: 'wae', ej: '왜 안 와요?', ejrom: 'wae an wayo' },
      zh: { t: '为什么', rom: 'wèishénme', lit: 'por qué cosa', ej: '为什么不来？', ejrom: 'wèishénme bù lái' }
    },
    {
      id: 'para-que', nivel: 1, sentido: 'con qué finalidad',
      es: { t: 'para qué', ej: '¿Para qué sirve esto?' },
      en: { t: 'what for', ej: 'What is this for?' },
      fr: { t: 'pour quoi', ej: 'Pour quoi faire ?', nota: 'Muy natural en la pregunta completa pour quoi faire ?' },
      it: { t: 'a cosa', ej: 'A cosa serve questo?', nota: 'Con servire, lo natural es a cosa.', alt: [{ t: 'a che scopo', nota: 'con qué finalidad, algo formal: a che scopo lo fai?' }, { t: 'perché', nota: 'para qué en el sentido de por qué hacer algo' }] },
      de: { t: 'wofür', ej: 'Wofür ist das?' },
      ja: { t: '何のために', lec: 'なんのために', rom: 'nan no tame ni', lit: 'para beneficio de qué', ej: 'それは何のためですか。', ejrom: 'sore wa nan no tame desu ka', nota: 'Para objetos se pregunta 何に使いますか (nani ni tsukaimasu ka), ¿para qué se usa?' },
      ko: { t: '뭐 하러', rom: 'mwo hareo', ej: '뭐 하러 가요?', ejrom: 'mwo hareo gayo', nota: 'Hablado y muy natural, sobre todo con ir y venir: ¿a qué vas? Para objetos: 이거 어디에 써요?, ¿para qué se usa esto?', alt: [{ t: '무엇을 위해', rom: 'mueoseul wihae', nota: 'formal o escrito' }] },
      zh: { t: '为了什么', rom: 'wèile shénme', lit: 'por qué cosa', ej: '你这么做是为了什么？', ejrom: 'nǐ zhème zuò shì wèile shénme', nota: 'Para objetos: 这个是干什么用的？ (¿para qué sirve esto?).' }
    },
    {
      id: 'cual', nivel: 1,
      es: { t: 'cuál', ej: '¿Cuál quieres?', alt: [{ t: 'cuáles', nota: 'en plural' }] },
      en: { t: 'which', ej: 'Which one do you want?' },
      fr: { t: 'lequel', ej: 'Lequel veux-tu ?', nota: 'Concuerda: lequel, laquelle, lesquels, lesquelles. Delante de sustantivo: quel/quelle.' },
      it: { t: 'quale', ej: 'Quale vuoi?' },
      de: { t: 'welcher', ej: 'Welcher gefällt dir?', nota: 'Cambia por género y caso: welcher, welche, welches…' },
      ja: { t: 'どれ', rom: 'dore', ej: 'どれがいいですか。', ejrom: 'dore ga ii desu ka', alt: [{ t: 'どちら', rom: 'dochira', nota: 'entre dos opciones, o más cortés' }] },
      ko: { t: '어느 것', rom: 'eoneu geot', ej: '어느 것이 좋아요?', ejrom: 'eoneu geosi joayo', nota: 'Al hablar se contrae: 어느 거, 어느 게 좋아요?' },
      zh: { t: '哪个', rom: 'nǎge', ej: '哪个好？', ejrom: 'nǎge hǎo', nota: 'El clasificador cambia según lo elegido: 哪个人, 哪本书…' }
    }
  ]
});
