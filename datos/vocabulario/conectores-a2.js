/* Vocabulario · Conectores para contar (A2) */
LINGO.tema('conectores-a2', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'Muchos conectores van al principio y con coma: Sin embargo, … / Por eso, … Ojo con «como» causal: solo puede ir al principio (Como llovía, no salimos).',
    en: 'Los conectores de frase van al principio y con coma (However, … / In the end, …), pero still, already y finally van pegados al verbo: I still live here.',
    fr: 'Pourtant, cependant y en revanche son de registro cuidado; al hablar se oye más mais, par contre y du coup (así que).',
    it: 'Poi, però, invece pueden ir detrás del verbo o del sujeto, algo raro en español: io invece resto a casa.',
    de: 'Verbo en segunda posición: si la frase empieza por un conector (dann, deshalb, trotzdem, plötzlich), el verbo va justo detrás y el sujeto después: Dann gehen wir. Und, aber, oder y denn no cuentan.',
    ja: 'Los conectores entre frases (それから, でも, だから) abren la segunda frase; los que unen dentro de una frase se pegan al verbo: 食べた後で, 食べる前に.',
    ko: 'Como en japonés: entre frases, una palabra al principio (그리고, 그래서, 그런데); dentro de la frase, una terminación pegada al verbo (-고, -아서, -지만, -기 전에).',
    zh: 'Muchos van en pareja: 因为…所以, 虽然…但是, 先…然后. Los adverbios como 还, 也, 就 van siempre delante del verbo, nunca al principio de la frase.'
  },
  items: [
    /* ---------- Ordenar lo que pasó ---------- */
    {
      id: 'primero-conector', nivel: 1, grupo: 'Ordenar lo que pasó', sentido: 'para ordenar acciones: primero…, después…',
      ver: ['primero'],
      es: { t: 'primero', ej: 'Primero compramos las entradas.' },
      en: { t: 'first', ej: 'First, we bought the tickets.', alt: [{ t: 'first of all', nota: 'al enumerar argumentos' }] },
      fr: { t: 'd\'abord', ej: 'D\'abord, on a acheté les billets.', nota: 'No es premier, que es adjetivo (le premier jour). Puede ir tras el verbo: on a d\'abord acheté…' },
      it: { t: 'prima', ej: 'Prima abbiamo comprato i biglietti.', nota: 'La pareja más habitual: prima…, poi….' },
      de: { t: 'zuerst', ej: 'Zuerst haben wir die Karten gekauft.', nota: 'El verbo va justo detrás: Zuerst haben wir… Para enumerar argumentos: erstens, zweitens.' },
      ja: { t: 'まず', rom: 'mazu', ej: 'まずチケットを買いました。', ejrom: 'mazu chiketto o kaimashita', nota: 'Al principio de la frase. La serie típica: まず…、それから…、最後に….' },
      ko: { t: '먼저', rom: 'meonjeo', ej: '먼저 표를 샀어요.', ejrom: 'meonjeo pyoreul sasseoyo', nota: 'Al principio de la frase. Para enumerar argumentos: 우선 (useon).', alt: [{ t: '우선', rom: 'useon' }] },
      zh: { t: '首先', rom: 'shǒuxiān', ej: '首先，我们买了票。', ejrom: 'shǒuxiān, wǒmen mǎi le piào', nota: 'Al principio de la frase. Al hablar es muy común 先 delante del verbo, en pareja con 然后: 先吃饭，然后看电影.', alt: [{ t: '先', rom: 'xiān', nota: 'delante del verbo' }] }
    },
    {
      id: 'despues-secuencia', nivel: 1, grupo: 'Ordenar lo que pasó', sentido: 'a continuación, en una serie de acciones',
      ver: ['luego'],
      nota: 'La acción siguiente de una serie. «Luego» como «más tarde» está en el tema Cuándo.',
      es: { t: 'después', ej: 'Después fuimos a cenar.', alt: [{ t: 'luego' }, { t: 'a continuación', nota: 'más formal' }] },
      en: { t: 'then', ej: 'Then we went out for dinner.', alt: [{ t: 'after that' }, { t: 'afterwards' }] },
      fr: { t: 'ensuite', ej: 'Ensuite, on est allés dîner.', alt: [{ t: 'après', nota: 'muy hablado' }, { t: 'puis', nota: 'en enumeraciones y por escrito' }] },
      it: { t: 'poi', ej: 'Poi siamo andati a cena.', alt: [{ t: 'dopo' }] },
      de: { t: 'dann', ej: 'Dann sind wir essen gegangen.', nota: 'El verbo va justo detrás: Dann sind wir… (nunca «Dann wir sind»). Danach es «después de eso».', alt: [{ t: 'danach' }] },
      ja: { t: 'それから', rom: 'sorekara', ej: 'それから晩ご飯を食べに行きました。', ejrom: 'sorekara bangohan o tabe ni ikimashita', nota: 'Abre la segunda frase. Dentro de una misma frase basta la forma -て del verbo: 買って、食べました.', alt: [{ t: 'その後', lec: 'そのあと', rom: 'sono ato' }] },
      ko: { t: '그다음에', rom: 'geudaeume', ej: '그다음에 저녁을 먹으러 갔어요.', ejrom: 'geudaeume jeonyeogeul meogeureo gasseoyo', nota: 'Dentro de una misma frase basta la terminación -고: 표를 사고 밥을 먹었어요.', alt: [{ t: '그 후에', rom: 'geu hue' }] },
      zh: { t: '然后', rom: 'ránhòu', ej: '然后我们去吃晚饭了。', ejrom: 'ránhòu wǒmen qù chī wǎnfàn le', nota: 'Al principio de la frase o tras una coma; muy frecuente en la pareja 先…然后….' }
    },
    {
      id: 'despues-de', nivel: 1, grupo: 'Ordenar lo que pasó', sentido: 'después de algo o de hacer algo',
      es: { t: 'después de', ej: 'Después de comer, dimos un paseo.', nota: 'Con sustantivo o infinitivo: después de la clase, después de comer.' },
      en: { t: 'after', ej: 'After lunch, we went for a walk.', nota: 'Con verbo, en -ing: after eating.' },
      fr: { t: 'après', ej: 'Après le déjeuner, on s\'est promenés.', nota: 'Con verbo, infinitivo pasado: après avoir mangé, después de comer.' },
      it: { t: 'dopo', ej: 'Dopo pranzo abbiamo fatto una passeggiata.', nota: 'Con verbo, infinitivo pasado: dopo aver mangiato.' },
      de: { t: 'nach', ej: 'Nach dem Essen sind wir spazieren gegangen.', nota: 'Lleva dativo: nach dem Essen. Con una frase entera, nachdem y el verbo al final.', alt: [{ t: 'nachdem', nota: 'conjunción: nachdem wir gegessen hatten' }] },
      ja: { t: '～の後で', lec: '～のあとで', rom: '~no ato de', ej: '昼ご飯の後で散歩しました。', ejrom: 'hirugohan no ato de sanpo shimashita', nota: 'Va detrás, al revés que en español: sustantivo + の後で; verbo en pasado + 後で: 食べた後で.' },
      ko: { t: '-(으)ㄴ 후에', rom: '-(eu)n hue', ej: '점심을 먹은 후에 산책했어요.', ejrom: 'jeomsimeul meogeun hue sanchaekaesseoyo', nota: 'Se pega al verbo. Tras sustantivo: 점심 후에, después de comer.' },
      zh: { t: '以后', rom: 'yǐhòu', ej: '吃完午饭以后，我们去散步了。', ejrom: 'chī wán wǔfàn yǐhòu, wǒmen qù sànbù le', nota: 'Va detrás de lo que pasó antes: 吃饭以后. También 之后 (zhīhòu), algo más formal.' }
    },
    {
      id: 'de-repente', nivel: 1, grupo: 'Ordenar lo que pasó',
      es: { t: 'de repente', ej: 'De repente, se fue la luz.' },
      en: { t: 'suddenly', ej: 'Suddenly, the lights went out.', alt: [{ t: 'all of a sudden' }] },
      fr: { t: 'tout à coup', ej: 'Tout à coup, la lumière s\'est éteinte.', alt: [{ t: 'soudain', nota: 'más escrito' }] },
      it: { t: 'all\'improvviso', ej: 'All\'improvviso è andata via la luce.', alt: [{ t: 'improvvisamente' }] },
      de: { t: 'plötzlich', ej: 'Plötzlich ging das Licht aus.', nota: 'El verbo va justo detrás: Plötzlich ging… (ausgehen es separable: aus va al final).' },
      ja: { t: '突然', lec: 'とつぜん', rom: 'totsuzen', ej: '突然、電気が消えました。', ejrom: 'totsuzen, denki ga kiemashita', alt: [{ t: '急に', lec: 'きゅうに', rom: 'kyū ni', nota: 'muy hablado; también para cambios bruscos: 急に寒くなった' }] },
      ko: { t: '갑자기', rom: 'gapjagi', ej: '갑자기 불이 꺼졌어요.', ejrom: 'gapjagi buri kkeojyeosseoyo' },
      zh: { t: '突然', rom: 'tūrán', ej: '突然停电了。', ejrom: 'tūrán tíngdiàn le', nota: 'Los mismos caracteres que el japonés 突然. Al principio o justo delante del verbo.' }
    },
    {
      id: 'al-final', nivel: 1, grupo: 'Ordenar lo que pasó', sentido: 'como resultado: al final no fuimos',
      ver: ['por-ultimo'],
      es: { t: 'al final', ej: 'Al final, nos quedamos en casa.' },
      en: { t: 'in the end', ej: 'In the end, we stayed home.', nota: 'No confundir con at the end of, el final de algo: at the end of the street.' },
      fr: { t: 'finalement', ej: 'Finalement, on est restés à la maison.', nota: 'Sobre todo «al final, total que». Para la última cosa de una lista: enfin o pour finir.' },
      it: { t: 'alla fine', ej: 'Alla fine siamo rimasti a casa.' },
      de: { t: 'am Ende', ej: 'Am Ende sind wir zu Hause geblieben.', nota: 'El verbo va justo detrás: Am Ende sind wir… Más formal: letztendlich.', alt: [{ t: 'letztendlich' }] },
      ja: { t: '結局', lec: 'けっきょく', rom: 'kekkyoku', ej: '結局、家にいました。', ejrom: 'kekkyoku, ie ni imashita', nota: 'Al principio de la frase; suele anunciar un resultado distinto de lo previsto.' },
      ko: { t: '결국', rom: 'gyeolguk', ej: '결국 집에 있었어요.', ejrom: 'gyeolguk jibe isseosseoyo', nota: 'Como el japonés 結局: un resultado tras dudas o problemas.' },
      zh: { t: '最后', rom: 'zuìhòu', ej: '最后我们待在家里了。', ejrom: 'zuìhòu wǒmen dāi zài jiā lǐ le', nota: 'Es también «por último». Si el resultado contradice lo previsto: 结果 (jiéguǒ).' }
    },
    {
      id: 'por-fin', nivel: 1, grupo: 'Ordenar lo que pasó', sentido: 'con alivio, tras esperar',
      es: { t: 'por fin', ej: '¡Por fin es viernes!' },
      en: { t: 'finally', ej: 'It\'s finally Friday!', nota: 'Con este sentido va pegado al verbo; al principio de la frase suena a «por último». Más enfático: at last.', alt: [{ t: 'at last' }] },
      fr: { t: 'enfin', ej: 'C\'est enfin vendredi !', nota: 'Detrás del verbo conjugado. Ojo: enfin también es «bueno, en fin» al corregirse.' },
      it: { t: 'finalmente', ej: 'Finalmente è venerdì!', nota: 'En italiano finalmente es sobre todo «por fin», con alivio.' },
      de: { t: 'endlich', ej: 'Endlich ist es Freitag!', nota: 'Solo «por fin», con alivio o impaciencia; para la última cosa de una lista se usa schließlich.' },
      ja: { t: 'やっと', rom: 'yatto', ej: 'やっと金曜日です。', ejrom: 'yatto kin\'yōbi desu', nota: 'Tras esfuerzo o espera. ついに suena más solemne: «finalmente llegó el día».', alt: [{ t: 'ついに', rom: 'tsui ni' }] },
      ko: { t: '드디어', rom: 'deudieo', ej: '드디어 금요일이에요!', ejrom: 'deudieo geumyoirieyo', alt: [{ t: '마침내', rom: 'machimnae', nota: 'más escrito' }] },
      zh: { t: '终于', rom: 'zhōngyú', ej: '终于到周五了！', ejrom: 'zhōngyú dào zhōuwǔ le', nota: 'Delante del verbo y casi siempre con 了 al final: 他终于来了.' }
    },
    { ref: 'mientras', grupo: 'Ordenar lo que pasó' },
    {
      id: 'al-principio', nivel: 2, grupo: 'Ordenar lo que pasó', sentido: 'en la primera parte de una historia',
      es: 'al principio',
      en: { t: 'at first', nota: 'Para contrastar con lo que vino después: at first I didn\'t like it. At the beginning of es «al principio de algo».' },
      fr: 'au début',
      it: 'all\'inizio',
      de: { t: 'am Anfang', alt: [{ t: 'anfangs' }] },
      ja: { t: '最初は', lec: 'さいしょは', rom: 'saisho wa', nota: 'Con は de contraste: 最初は難しかったです, al principio fue difícil (después ya no).' },
      ko: { t: '처음에는', rom: 'cheoeumeneun', nota: 'Con 는 de contraste, como el japonés: 처음에는 어려웠어요.' },
      zh: { t: '一开始', rom: 'yì kāishǐ', nota: 'También 刚开始 (gāng kāishǐ).' }
    },
    {
      id: 'por-ultimo', nivel: 2, grupo: 'Ordenar lo que pasó', sentido: 'para la última acción o el último punto',
      es: { t: 'por último', alt: [{ t: 'finalmente' }] },
      en: { t: 'finally', alt: [{ t: 'lastly' }] },
      fr: { t: 'pour finir', alt: [{ t: 'enfin' }] },
      it: 'infine',
      de: { t: 'zum Schluss', alt: [{ t: 'schließlich' }] },
      ja: { t: '最後に', lec: 'さいごに', rom: 'saigo ni' },
      ko: { t: '마지막으로', rom: 'majimageuro' },
      zh: { t: '最后', rom: 'zuìhòu' }
    },
    {
      id: 'antes-de', nivel: 2, grupo: 'Ordenar lo que pasó', sentido: 'antes de algo o de hacer algo',
      ver: ['antes'],
      es: { t: 'antes de', nota: 'Con sustantivo o infinitivo: antes de la cena, antes de salir.' },
      en: { t: 'before', nota: 'Con verbo, en -ing: before leaving.' },
      fr: { t: 'avant', nota: 'Con verbo: avant de + infinitivo: avant de partir.' },
      it: { t: 'prima di', nota: 'Con sustantivo o infinitivo: prima di cena, prima di partire.' },
      de: { t: 'vor', nota: 'Lleva dativo: vor dem Essen. Con una frase entera, bevor y el verbo al final.', alt: [{ t: 'bevor', nota: 'conjunción: bevor wir gehen' }] },
      ja: { t: '～の前に', lec: '～のまえに', rom: '~no mae ni', nota: 'Va detrás: 食事の前に. Con verbo, forma de diccionario aunque se hable del pasado: 寝る前に, antes de dormir.' },
      ko: { t: '-기 전에', rom: '-gi jeone', nota: 'Se pega al verbo: 자기 전에, antes de dormir. Tras sustantivo: 식사 전에.' },
      zh: { t: '以前', rom: 'yǐqián', nota: 'Va detrás: 吃饭以前, antes de comer. También 之前 (zhīqián).' }
    },
    {
      id: 'mientras-tanto', nivel: 3, grupo: 'Ordenar lo que pasó',
      es: 'mientras tanto',
      en: { t: 'meanwhile', alt: [{ t: 'in the meantime' }] },
      fr: { t: 'pendant ce temps', alt: [{ t: 'en attendant', nota: 'mientras se espera algo' }] },
      it: { t: 'nel frattempo', alt: [{ t: 'intanto' }] },
      de: { t: 'inzwischen', alt: [{ t: 'in der Zwischenzeit' }, { t: 'währenddessen', nota: 'al mismo tiempo que otra acción' }] },
      ja: { t: 'その間', lec: 'そのあいだ', rom: 'sono aida' },
      ko: { t: '그동안', rom: 'geudongan' },
      zh: { t: '与此同时', rom: 'yǔ cǐ tóngshí', nota: 'Más escrito. Al hablar: 这时候 (zhè shíhou).' }
    },

    /* ---------- Contrastar ---------- */
    {
      id: 'sin-embargo', nivel: 1, grupo: 'Contrastar',
      es: { t: 'sin embargo', ej: 'Es caro. Sin embargo, vale la pena.', nota: 'Más formal que pero. Al hablar: pero o aun así.' },
      en: { t: 'however', ej: 'It\'s expensive. However, it\'s worth it.', nota: 'Al principio y con coma; registro cuidado. Al hablar: but.' },
      fr: { t: 'pourtant', ej: 'C\'est cher. Pourtant, ça vaut le coup.', nota: 'Puede ir dentro de la frase: c\'est pourtant simple.', alt: [{ t: 'cependant', nota: 'más formal' }] },
      it: { t: 'però', ej: 'È caro. Però ne vale la pena.', nota: 'Puede ir al final: è caro, ne vale la pena però.', alt: [{ t: 'tuttavia', nota: 'más formal o escrito' }] },
      de: { t: 'trotzdem', ej: 'Es ist teuer. Trotzdem lohnt es sich.', nota: 'El verbo va justo detrás: Trotzdem lohnt es sich.', alt: [{ t: 'jedoch', nota: 'más formal; puede ir dentro: es lohnt sich jedoch' }] },
      ja: { t: 'しかし', rom: 'shikashi', ej: '高いです。しかし、その価値はあります。', ejrom: 'takai desu. shikashi, sono kachi wa arimasu', nota: 'Formal o escrito; al hablar, でも. Con el matiz de «aun así»: それでも.', alt: [{ t: 'それでも', rom: 'soredemo', nota: 'aun así' }] },
      ko: { t: '그렇지만', rom: 'geureochiman', ej: '비싸요. 그렇지만 그만한 가치가 있어요.', ejrom: 'bissayo. geureochiman geumanhan gachiga isseoyo', alt: [{ t: '그러나', rom: 'geureona', nota: 'escrito' }] },
      zh: { t: '不过', rom: 'búguò', ej: '有点贵，不过很值得。', ejrom: 'yǒudiǎn guì, búguò hěn zhíde', nota: 'Más suave que 但是. Escrito: 然而 (rán\'ér).', alt: [{ t: '然而', rom: 'rán\'ér', nota: 'escrito' }] }
    },
    { ref: 'aunque', grupo: 'Contrastar' },
    {
      id: 'en-cambio', nivel: 2, grupo: 'Contrastar', sentido: 'para contraponer dos personas o cosas',
      es: 'en cambio',
      en: { t: 'on the other hand', alt: [{ t: 'whereas', nota: 'une las dos frases: I like tea, whereas she likes coffee' }] },
      fr: { t: 'en revanche', alt: [{ t: 'par contre', nota: 'lo más hablado' }] },
      it: { t: 'invece', nota: 'Suele ir detrás del sujeto: io invece preferisco il tè.' },
      de: { t: 'dagegen', nota: 'Suele ir detrás del sujeto o del verbo: sie dagegen trinkt Tee. Más escrito: hingegen.' },
      ja: { t: '一方', lec: 'いっぽう', rom: 'ippō', nota: 'Abre la segunda frase: 一方、妹は…. Al hablar basta con は de contraste: 私はコーヒー、妹は紅茶.' },
      ko: { t: '반면에', rom: 'banmyeone', nota: 'Pegado al verbo: 형은 키가 큰 반면에 저는 작아요. Al hablar basta con 는 de contraste.' },
      zh: { t: '而', rom: 'ér', nota: 'Delante de la segunda frase: 我喜欢茶，而她喜欢咖啡. Más bien escrito; al hablar basta con contraponerlas.' }
    },
    {
      id: 'a-pesar-de', nivel: 3, grupo: 'Contrastar',
      ver: ['aunque'],
      es: { t: 'a pesar de', nota: 'Con sustantivo o infinitivo: a pesar de la lluvia.' },
      en: { t: 'despite', alt: [{ t: 'in spite of' }] },
      fr: 'malgré',
      it: { t: 'nonostante', alt: [{ t: 'malgrado' }] },
      de: { t: 'trotz', nota: 'Por escrito lleva genitivo (trotz des Regens); al hablar, a menudo dativo.' },
      ja: { t: '～にもかかわらず', rom: '~ni mo kakawarazu', nota: 'Formal. Al hablar: のに o けど.' },
      ko: { t: '-에도 불구하고', rom: '-edo bulguhago', nota: 'Formal. Tras sustantivo: 비에도 불구하고, a pesar de la lluvia.' },
      zh: { t: '尽管', rom: 'jǐnguǎn', nota: 'Suele formar pareja con 还是 o 但是: 尽管下雨，他还是来了.' }
    },

    /* ---------- Causa y consecuencia ---------- */
    {
      id: 'por-eso', nivel: 1, grupo: 'Causa y consecuencia',
      ver: ['asi-que', 'porque'],
      es: { t: 'por eso', ej: 'Llovía. Por eso no salimos.', nota: 'Retoma una causa ya dicha y puede abrir frase tras un punto, como en el ejemplo.' },
      en: { t: 'that\'s why', ej: 'It was raining. That\'s why we stayed in.', nota: 'Abre la frase. So, en cambio, une las dos: it was raining, so we stayed in.' },
      fr: { t: 'c\'est pour ça que', ej: 'Il pleuvait. C\'est pour ça qu\'on est restés à la maison.', alt: [{ t: 'c\'est pourquoi', nota: 'más cuidado' }] },
      it: { t: 'per questo', ej: 'Pioveva. Per questo non siamo usciti.', alt: [{ t: 'perciò' }] },
      de: { t: 'deshalb', ej: 'Es regnete. Deshalb blieben wir zu Hause.', nota: 'El verbo va justo detrás: Deshalb blieben wir… Con weil (porque), en cambio, el verbo va al final.', alt: [{ t: 'deswegen', nota: 'igual, más hablado' }] },
      ja: { t: 'だから', rom: 'dakara', ej: '雨でした。だから、出かけませんでした。', ejrom: 'ame deshita. dakara, dekakemasen deshita', nota: 'Abre la segunda frase. Más cortés: ですから; para narrar: それで.', alt: [{ t: 'それで', rom: 'sorede' }] },
      ko: { t: '그래서', rom: 'geuraeseo', ej: '비가 왔어요. 그래서 안 나갔어요.', ejrom: 'biga wasseoyo. geuraeseo an nagasseoyo', nota: 'La misma palabra que «así que». Dentro de una frase: la terminación -아서/어서: 비가 와서 안 나갔어요.' },
      zh: { t: '所以', rom: 'suǒyǐ', ej: '下雨了，所以我们没出去。', ejrom: 'xià yǔ le, suǒyǐ wǒmen méi chūqù', nota: 'La misma palabra que «así que»; a menudo en pareja con 因为. Escrito: 因此 (yīncǐ).', alt: [{ t: '因此', rom: 'yīncǐ', nota: 'escrito' }] }
    },
    { ref: 'asi-que', grupo: 'Causa y consecuencia' },
    {
      id: 'como-causa', nivel: 2, grupo: 'Causa y consecuencia', sentido: 'causal, al principio de la frase: como llovía…',
      es: { t: 'como', nota: 'Solo al principio: Como llovía, no salimos. En mitad de la frase se usa porque.' },
      en: { t: 'since', alt: [{ t: 'as', nota: 'más escrito' }] },
      fr: { t: 'comme', nota: 'Igual que en español, al principio: Comme il pleuvait, on est restés.' },
      it: { t: 'siccome', nota: 'Al principio: siccome pioveva, siamo rimasti a casa.', alt: [{ t: 'dato che' }] },
      de: { t: 'da', nota: 'Verbo al final de la subordinada: Da es regnete, blieben wir zu Hause.' },
      ja: { t: '～ので', rom: '~node', nota: 'Se pega al final de la causa: 雨だったので、出かけませんでした. Más suave y explicativo que から.' },
      ko: { t: '-아서/어서', rom: '-aseo/eoseo', aprox: true, nota: 'Terminación del verbo de la causa: 비가 와서… No lleva marca de pasado (와서, no 왔어서) ni va con órdenes o propuestas; para estas, -(으)니까.' },
      zh: { t: '因为', rom: 'yīnwèi', aprox: true, nota: 'El chino no distingue «como» de «porque»: 因为 al principio y 所以 en la segunda parte.' }
    },

    /* ---------- Añadir y matizar ---------- */
    {
      id: 'sobre-todo', nivel: 1, grupo: 'Añadir y matizar',
      es: { t: 'sobre todo', ej: 'Me gusta la fruta, sobre todo las fresas.' },
      en: { t: 'especially', ej: 'I like fruit, especially strawberries.', alt: [{ t: 'above all', nota: 'más enfático o escrito' }] },
      fr: { t: 'surtout', ej: 'J\'aime les fruits, surtout les fraises.' },
      it: { t: 'soprattutto', ej: 'Mi piace la frutta, soprattutto le fragole.' },
      de: { t: 'vor allem', ej: 'Ich mag Obst, vor allem Erdbeeren.', alt: [{ t: 'besonders' }] },
      ja: { t: '特に', lec: 'とくに', rom: 'toku ni', ej: '果物、特にいちごが好きです。', ejrom: 'kudamono, toku ni ichigo ga suki desu', nota: 'Delante de lo que se destaca.' },
      ko: { t: '특히', rom: 'teuki', ej: '과일, 특히 딸기를 좋아해요.', ejrom: 'gwail, teuki ttalgireul joahaeyo', nota: 'Delante de lo que se destaca.' },
      zh: { t: '特别是', rom: 'tèbié shì', ej: '我喜欢水果，特别是草莓。', ejrom: 'wǒ xǐhuan shuǐguǒ, tèbié shì cǎoméi', alt: [{ t: '尤其是', rom: 'yóuqí shì' }] }
    },
    { ref: 'ademas', grupo: 'Añadir y matizar' },
    {
      id: 'en-realidad', nivel: 2, grupo: 'Añadir y matizar',
      es: { t: 'en realidad', alt: [{ t: 'de hecho' }] },
      en: { t: 'actually', nota: 'Falso amigo: actually es «en realidad», no «actualmente» (currently).' },
      fr: { t: 'en fait', nota: 'Falso amigo: actuellement es «actualmente».' },
      it: { t: 'in realtà', nota: 'Falso amigo: attualmente es «actualmente».' },
      de: { t: 'eigentlich', nota: 'Muy frecuente para suavizar: eigentlich habe ich keine Zeit, la verdad es que no tengo tiempo.' },
      ja: { t: '実は', lec: 'じつは', rom: 'jitsu wa', nota: 'Al principio, para contar algo que el otro no sabe: 実は、明日休みなんです.' },
      ko: { t: '사실은', rom: 'sasireun', nota: 'Al principio, como el japonés 実は.' },
      zh: { t: '其实', rom: 'qíshí', nota: 'Al principio o delante del verbo: 我其实不太喜欢.' }
    },
    {
      id: 'por-cierto', nivel: 2, grupo: 'Añadir y matizar', sentido: 'para cambiar de tema',
      es: 'por cierto',
      en: 'by the way',
      fr: 'au fait',
      it: { t: 'a proposito', alt: [{ t: 'tra l\'altro' }] },
      de: { t: 'übrigens', nota: 'Puede ir dentro de la frase: Ich habe übrigens…' },
      ja: { t: 'ところで', rom: 'tokorode' },
      ko: { t: '그런데', rom: 'geureonde', nota: 'La misma palabra que «pero» en la conversación. Al recordar algo de golpe: 참 (cham), «¡ah, por cierto!».', alt: [{ t: '참', rom: 'cham' }] },
      zh: { t: '对了', rom: 'duì le', nota: 'Al principio, cuando de repente recuerdas algo. Más explícito: 顺便说一下 (shùnbiàn shuō yíxià).' }
    },
    {
      id: 'de-todas-formas', nivel: 3, grupo: 'Añadir y matizar',
      es: { t: 'de todas formas', alt: [{ t: 'de todos modos' }] },
      en: 'anyway',
      fr: 'de toute façon',
      it: 'comunque',
      de: { t: 'sowieso', alt: [{ t: 'jedenfalls', nota: 'en cualquier caso' }] },
      ja: { t: 'とにかく', rom: 'tonikaku' },
      ko: { t: '어쨌든', rom: 'eojjaetdeun' },
      zh: { t: '反正', rom: 'fǎnzhèng' }
    },

    /* ---------- Ya, todavía, ya no ---------- */
    { ref: 'ya', grupo: 'Ya, todavía, ya no' },
    { ref: 'todavia', grupo: 'Ya, todavía, ya no' },
    {
      id: 'ya-no', nivel: 2, grupo: 'Ya, todavía, ya no', sentido: 'algo que ha dejado de pasar',
      ver: ['ya', 'todavia'],
      es: { t: 'ya no', nota: 'Delante del verbo: ya no fumo.' },
      en: { t: 'not anymore', nota: 'Al final: I don\'t smoke anymore. Más formal, delante del verbo: no longer.', alt: [{ t: 'no longer' }] },
      fr: { t: 'ne … plus', nota: 'Rodea al verbo: je ne fume plus.' },
      it: { t: 'non … più', nota: 'Rodea al verbo: non fumo più.' },
      de: { t: 'nicht mehr', nota: 'Detrás del verbo: ich rauche nicht mehr. Con sustantivo: kein … mehr.' },
      ja: { t: 'もう～ない', rom: 'mō ~nai', nota: 'La misma もう de «ya», con el verbo en negativo: もうたばこは吸いません.' },
      ko: { t: '더 이상 ~지 않다', rom: 'deo isang ~ji anta', nota: 'Al hablar es más frecuente 이제 안 + verbo: 이제 담배 안 피워요.', alt: [{ t: '이제 안', rom: 'ije an' }] },
      zh: { t: '不……了', rom: 'bù……le', nota: 'El 了 final marca el cambio: 我不抽烟了, ya no fumo. Más escrito: 不再 (bú zài).' }
    }
  ]
});
