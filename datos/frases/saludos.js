/* Frases · Saludos y despedidas */
LINGO.tema('saludos', {
  claves: {
    en: '"How are you?" no es una pregunta de verdad: se responde en dos palabras y se devuelve.',
    fr: 'Al entrar en una tienda, un ascensor o una consulta se saluda siempre con "Bonjour": no hacerlo es de mala educación.',
    it: '"Ciao" es de confianza: con desconocidos, salve o buongiorno.',
    de: 'En el trabajo "Hallo" es lo normal; con clientes o desconocidos, "Guten Tag". "Tschüss" es informal, aunque en el norte se oye hasta en las tiendas.',
    ja: 'El saludo va con una leve inclinación. Entre compañeros de trabajo, お疲れ様です (otsukaresama desu) sirve de saludo a casi cualquier hora.',
    ko: '안녕 ("paz") está en casi todos los saludos y despedidas: lo que cambia es la terminación según la cortesía.',
    zh: 'Un saludo tradicional entre conocidos es preguntar 吃了吗? (chī le ma, ¿has comido?): no es una invitación.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'hola', nivel: 1,
      es: 'Hola',
      en: { t: 'Hello', alt: [{ t: 'Hi', reg: 'informal' }] },
      fr: { t: 'Bonjour', alt: [{ t: 'Salut', reg: 'informal' }] },
      it: { t: 'Salve', reg: 'cortes', nota: 'Vale a cualquier hora con desconocidos.', alt: [{ t: 'Ciao', reg: 'informal', nota: 'Solo con confianza; también sirve para despedirse.' }] },
      de: { t: 'Guten Tag', reg: 'cortes', pron: 'gúten tak', alt: [{ t: 'Hallo', reg: 'neutro', nota: 'Lo más habitual, también en el trabajo.' }] },
      ja: { t: 'こんにちは', rom: 'konnichiwa', nota: 'Se escribe は pero se lee "wa". Entre compañeros de trabajo apenas se usa: se dice おはようございます u お疲れ様です.' },
      ko: { t: '안녕하세요', rom: 'annyeonghaseyo', reg: 'cortes', lit: '¿está usted en paz?', alt: [{ t: '안녕', rom: 'annyeong', reg: 'informal' }] },
      zh: { t: '你好', rom: 'nǐ hǎo', lit: 'tú bien', nota: 'Se pronuncia "ní hǎo": con dos terceros tonos seguidos, el primero sube.', alt: [{ t: '您好', rom: 'nín hǎo', reg: 'cortes', nota: 'Con clientes y personas mayores.' }] }
    },
    {
      id: 'buenos-dias', nivel: 1, sentido: 'saludo de la mañana',
      es: { t: 'Buenos días', nota: 'Hasta la hora de comer; después, "buenas tardes".' },
      en: 'Good morning',
      fr: { t: 'Bonjour', aprox: true, nota: 'No hay saludo solo de mañana: "Bonjour" vale todo el día; por la tarde-noche, "Bonsoir".' },
      it: { t: 'Buongiorno', nota: 'Hasta primera hora de la tarde; después, "Buonasera".' },
      de: { t: 'Guten Morgen', pron: 'gúten mórguen', alt: [{ t: 'Morgen!', reg: 'informal' }] },
      ja: { t: 'おはようございます', rom: 'ohayō gozaimasu', reg: 'cortes', alt: [{ t: 'おはよう', rom: 'ohayō', reg: 'informal' }] },
      ko: { t: '안녕하세요', rom: 'annyeonghaseyo', reg: 'cortes', aprox: true, nota: 'No se distingue la hora: el saludo normal vale para todo el día.' },
      zh: { t: '早上好', rom: 'zǎoshang hǎo', alt: [{ t: '早', rom: 'zǎo', reg: 'informal' }] }
    },
    {
      id: 'adios', nivel: 1,
      es: 'Adiós',
      en: { t: 'Goodbye', pron: 'gudbái', alt: [{ t: 'Bye', reg: 'informal' }] },
      fr: { t: 'Au revoir', pron: 'o rrevuár', nota: 'En Francia, "Adieu" suena a adiós para siempre.', alt: [{ t: 'Salut', reg: 'informal' }] },
      it: { t: 'Arrivederci', pron: 'arrivedérchi', alt: [{ t: 'Ciao', reg: 'informal' }] },
      de: { t: 'Auf Wiedersehen', reg: 'cortes', lit: 'hasta volver a vernos', alt: [{ t: 'Tschüss', reg: 'informal' }] },
      ja: {
        t: 'さようなら', rom: 'sayōnara', aprox: true, nota: 'Suena a despedida larga o definitiva; en el día a día casi no se usa.',
        alt: [
          { t: '失礼します', lec: 'しつれいします', rom: 'shitsurei shimasu', reg: 'cortes', nota: 'Al irte de una reunión o de un despacho.' },
          { t: 'またね', rom: 'mata ne', reg: 'informal' }
        ]
      },
      ko: {
        t: '안녕히 가세요', rom: 'annyeonghi gaseyo', reg: 'cortes', lit: 'vaya en paz', nota: 'Se lo dices al que se va.',
        alt: [
          { t: '안녕히 계세요', rom: 'annyeonghi gyeseyo', reg: 'cortes', nota: 'Si te vas tú ("quédese en paz").' },
          { t: '안녕', rom: 'annyeong', reg: 'informal' }
        ]
      },
      zh: { t: '再见', rom: 'zàijiàn', lit: 'otra vez ver' }
    },
    {
      id: 'hasta-manana', nivel: 1,
      es: 'Hasta mañana',
      en: 'See you tomorrow',
      fr: 'À demain',
      it: 'A domani',
      de: 'Bis morgen',
      ja: { t: 'また明日', lec: 'またあした', rom: 'mata ashita', nota: 'Tono cercano. Al salir del trabajo se dice antes お先に失礼します (osaki ni shitsurei shimasu).' },
      ko: { t: '내일 봬요', rom: 'naeil bwaeyo', reg: 'cortes', alt: [{ t: '내일 봐', rom: 'naeil bwa', reg: 'informal' }] },
      zh: { t: '明天见', rom: 'míngtiān jiàn', lit: 'mañana ver' }
    },
    {
      id: 'encantado', nivel: 1, sentido: 'al conocer a alguien',
      es: { t: 'Encantado', nota: 'Concuerda con quien habla.', alt: [{ t: 'Encantada', nota: 'si lo dice una mujer' }] },
      en: 'Nice to meet you',
      fr: { t: 'Enchanté', alt: [{ t: 'Enchantée', nota: 'si lo dice una mujer (suena igual)' }] },
      it: { t: 'Piacere', nota: 'No cambia: lo dicen igual hombres y mujeres.' },
      de: { t: 'Freut mich', alt: [{ t: 'Freut mich, Sie kennenzulernen', reg: 'cortes' }] },
      ja: { t: 'はじめまして', rom: 'hajimemashite', lit: 'es la primera vez', nota: 'Se encadena: はじめまして + tu nombre + です + よろしくお願いします (yoroshiku onegaishimasu).' },
      ko: { t: '만나서 반갑습니다', rom: 'mannaseo bangapseumnida', reg: 'cortes', lit: 'me alegra conocerle', alt: [{ t: '반가워요', rom: 'bangawoyo', reg: 'neutro' }] },
      zh: { t: '很高兴认识你', rom: 'hěn gāoxìng rènshi nǐ', lit: 'muy contento conocerte' }
    },
    {
      id: 'como-estas', nivel: 1,
      es: { t: '¿Cómo estás?', alt: [{ t: '¿Cómo está?', reg: 'cortes' }] },
      en: { t: 'How are you?', nota: 'Es casi un saludo: se responde "good, and you?" y listo.', alt: [{ t: 'How are you doing?' }] },
      fr: {
        t: 'Comment allez-vous ?', reg: 'cortes',
        alt: [{ t: 'Ça va ?', nota: 'Lo de cada día; se responde con otro "ça va".' }]
      },
      it: { t: 'Come sta?', reg: 'cortes', alt: [{ t: 'Come stai?', reg: 'informal' }] },
      de: { t: 'Wie geht es Ihnen?', reg: 'cortes', alt: [{ t: 'Wie geht\'s?', reg: 'informal' }] },
      ja: {
        t: 'お元気ですか', lec: 'おげんきですか', rom: 'ogenki desu ka', nota: 'No es un saludo automático: se pregunta de verdad, sobre todo si hace tiempo que no os veis.',
        alt: [{ t: '元気？', lec: 'げんき？', rom: 'genki?', reg: 'informal' }]
      },
      ko: { t: '잘 지내세요?', rom: 'jal jinaeseyo?', lit: '¿lleva bien la vida?' },
      zh: {
        t: '你好吗？', rom: 'nǐ hǎo ma?', nota: 'Está en todos los libros, pero entre chinos se usa poco: suena a manual.',
        alt: [{ t: '最近怎么样？', rom: 'zuìjìn zěnmeyàng?', lit: 'últimamente cómo', nota: 'Lo que se pregunta de verdad.' }]
      }
    },
    {
      id: 'que-tal', nivel: 1,
      es: '¿Qué tal?',
      en: { t: 'How\'s it going?', alt: [{ t: 'What\'s up?', reg: 'informal', nota: 'Se responde "not much".' }] },
      fr: { t: 'Ça va ?', alt: [{ t: 'Ça roule ?', reg: 'informal', lit: '¿rueda?' }] },
      it: 'Come va?',
      de: { t: 'Alles gut?', lit: '¿todo bien?', alt: [{ t: 'Na?', reg: 'informal', nota: 'El saludo más corto de Alemania.' }] },
      ja: {
        t: '最近どうですか', lec: 'さいきんどうですか', rom: 'saikin dō desu ka', lit: '¿cómo últimamente?',
        alt: [{ t: '元気？', lec: 'げんき？', rom: 'genki?', reg: 'informal' }]
      },
      ko: { t: '요즘 어때요?', rom: 'yojeum eottaeyo?', lit: 'últimamente ¿cómo?' },
      zh: { t: '怎么样？', rom: 'zěnmeyàng?' }
    },
    {
      id: 'muy-bien-gracias', nivel: 1,
      es: { t: 'Muy bien, gracias. ¿Y tú?', alt: [{ t: 'Muy bien, gracias. ¿Y usted?', reg: 'cortes' }] },
      en: { t: 'I\'m fine, thanks. And you?', alt: [{ t: 'Good, thanks. You?', reg: 'informal' }] },
      fr: 'Très bien, merci. Et vous ?',
      it: 'Molto bene, grazie. E lei?',
      de: 'Sehr gut, danke. Und Ihnen?',
      ja: {
        t: 'おかげさまで元気です', lec: 'おかげさまでげんきです', rom: 'okagesama de genki desu', lit: 'gracias a usted, bien',
        nota: 'La respuesta modesta estándar. No se devuelve con "¿y tú?": se usa el nombre de la persona (田中さんは？).'
      },
      ko: {
        t: '덕분에 잘 지내요', rom: 'deokbune jal jinaeyo', lit: 'gracias a usted, bien',
        alt: [{ t: '네, 잘 지내요', rom: 'ne, jal jinaeyo' }]
      },
      zh: { t: '很好，谢谢。你呢？', rom: 'hěn hǎo, xièxie. nǐ ne?' }
    },
    {
      id: 'buenas-tardes', nivel: 1,
      es: 'Buenas tardes',
      en: 'Good afternoon',
      fr: { t: 'Bonjour', aprox: true, nota: 'No hay saludo de tarde: bonjour sirve hasta la noche; entonces empieza bonsoir.' },
      it: { t: 'Buonasera', nota: 'Ya desde primera hora de la tarde.' },
      de: { t: 'Guten Tag', aprox: true, nota: 'No se distingue la tarde: guten Tag cubre el día.' },
      ja: { t: 'こんにちは', rom: 'konnichiwa', aprox: true, nota: 'Vale de mediodía a la tarde; no hay saludo de tarde aparte.' },
      ko: { t: '안녕하세요', rom: 'annyeonghaseyo', reg: 'cortes', aprox: true, nota: 'No se distingue la hora del día.' },
      zh: { t: '下午好', rom: 'xiàwǔ hǎo', nota: 'Existe, pero suena a protocolo; lo normal es 你好 a cualquier hora.' }
    },
    {
      id: 'buenas-noches', nivel: 1,
      es: { t: 'Buenas noches', nota: 'En español vale al llegar y al despedirse; en otros idiomas hay una forma para cada momento.' },
      en: { t: 'Good evening', nota: 'Al llegar. Al despedirse: good night.', alt: [{ t: 'Good night', nota: 'Solo al despedirse.' }] },
      fr: { t: 'Bonsoir', alt: [{ t: 'Bonne nuit', nota: 'Al irse a dormir.' }] },
      it: { t: 'Buonasera', alt: [{ t: 'Buonanotte', nota: 'Al despedirse de noche o irse a dormir.' }] },
      de: { t: 'Guten Abend', alt: [{ t: 'Gute Nacht', nota: 'Al despedirse.' }] },
      ja: { t: 'こんばんは', rom: 'konbanwa', nota: 'Al llegar. Se escribe は pero se lee "wa".', alt: [{ t: 'おやすみなさい', rom: 'oyasuminasai', nota: 'Al despedirse de noche: "que descanse".' }] },
      ko: {
        t: '안녕하세요', rom: 'annyeonghaseyo', reg: 'cortes', aprox: true, nota: 'No hay saludo de noche: vale el de siempre.',
        alt: [{ t: '안녕히 주무세요', rom: 'annyeonghi jumuseyo', reg: 'cortes', nota: 'Al despedirse de noche: "duerma en paz".' }]
      },
      zh: { t: '晚上好', rom: 'wǎnshang hǎo', alt: [{ t: '晚安', rom: 'wǎn\'ān', nota: 'Al despedirse o irse a dormir.' }] }
    },
    {
      id: 'hasta-luego', nivel: 1,
      es: 'Hasta luego',
      en: { t: 'See you later', alt: [{ t: 'See you' }] },
      fr: { t: 'À plus tard', nota: 'À tout à l\'heure si es hoy mismo; à plus tard puede ser otro día.', alt: [{ t: 'À tout à l\'heure' }] },
      it: { t: 'A dopo', alt: [{ t: 'A più tardi' }] },
      de: { t: 'Bis später', alt: [{ t: 'Bis gleich', nota: 'Si es en un rato.' }] },
      ja: {
        t: 'また後で', lec: 'またあとで', rom: 'mata ato de',
        alt: [{ t: 'じゃあね', rom: 'jaa ne', reg: 'informal' }]
      },
      ko: {
        t: '나중에 봬요', rom: 'najunge bwaeyo',
        alt: [{ t: '이따 봐', rom: 'itta bwa', reg: 'informal' }]
      },
      zh: {
        t: '一会儿见', rom: 'yíhuìr jiàn', lit: 'en un rato ver', nota: '一 pasa a segundo tono (yí) delante de un cuarto tono.',
        alt: [{ t: '回头见', rom: 'huítóu jiàn' }]
      }
    },
    {
      id: 'nos-vemos', nivel: 1,
      es: 'Nos vemos',
      en: { t: 'See you', alt: [{ t: 'See ya', reg: 'informal' }] },
      fr: { t: 'À bientôt', lit: 'hasta pronto', alt: [{ t: 'On se voit', reg: 'informal', lit: 'nos vemos' }] },
      it: 'Ci vediamo',
      de: { t: 'Man sieht sich', alt: [{ t: 'Wir sehen uns' }] },
      ja: {
        t: 'また会いましょう', lec: 'またあいましょう', rom: 'mata aimashō', lit: 'véamonos otra vez',
        alt: [{ t: 'またね', rom: 'mata ne', reg: 'informal' }]
      },
      ko: {
        t: '또 봬요', rom: 'tto bwaeyo', lit: 'otra vez veámonos',
        alt: [{ t: '다음에 봬요', rom: 'daeume bwaeyo', nota: 'Hasta la próxima.' }]
      },
      zh: { t: '下次见', rom: 'xiàcì jiàn', lit: 'la próxima vez ver' }
    },
    {
      id: 'que-tenga-buen-dia', nivel: 2,
      es: { t: 'Que tenga un buen día', alt: [{ t: 'Que tengas un buen día', reg: 'informal' }] },
      en: { t: 'Have a nice day', alt: [{ t: 'Have a good one', reg: 'informal', nota: 'Muy común en EE. UU.' }] },
      fr: { t: 'Bonne journée', nota: 'Se dice constantemente al despedirse.', alt: [{ t: 'Bonne soirée', nota: 'Por la tarde-noche.' }] },
      it: { t: 'Buona giornata', alt: [{ t: 'Buona serata', nota: 'Por la tarde-noche.' }] },
      de: { t: 'Schönen Tag noch', nota: 'El noch desea el resto del día que queda.' },
      ja: { t: '気をつけて', lec: 'きをつけて', rom: 'ki o tsukete', aprox: true, lit: 'ten cuidado', nota: 'No hay costumbre de desear buen día; esto ("cuídate") es lo más cercano al irse.' },
      ko: { t: '좋은 하루 보내세요', rom: 'joeun haru bonaeseyo', lit: 'pase un buen día' },
      zh: { t: '慢走', rom: 'mànzǒu', aprox: true, lit: 'vete despacio', nota: 'No se desea buen día; al invitado que se va el anfitrión le dice esto.' }
    },
    {
      id: 'bienvenido', nivel: 2,
      es: { t: 'Bienvenido', nota: 'Concuerda con quien llega.', alt: [{ t: 'Bienvenida', nota: 'a una mujer' }] },
      en: 'Welcome',
      fr: { t: 'Bienvenue', nota: 'No cambia: igual para hombres y mujeres.' },
      it: { t: 'Benvenuto', alt: [{ t: 'Benvenuta', nota: 'a una mujer' }] },
      de: { t: 'Willkommen', alt: [{ t: 'Herzlich willkommen', nota: 'Más cálido.' }] },
      ja: {
        t: 'ようこそ', rom: 'yōkoso', nota: 'Es la de carteles y anuncios; en persona se recibe más con いらっしゃい.',
        alt: [{ t: 'いらっしゃいませ', rom: 'irasshaimase', nota: 'El grito con que te reciben las tiendas.' }]
      },
      ko: {
        t: '환영합니다', rom: 'hwanyeonghamnida', reg: 'cortes', lit: 'le damos la bienvenida',
        alt: [{ t: '어서 오세요', rom: 'eoseo oseyo', nota: 'Al recibir a alguien en tienda o casa.' }]
      },
      zh: {
        t: '欢迎', rom: 'huānyíng',
        alt: [{ t: '欢迎光临', rom: 'huānyíng guānglín', nota: 'La fórmula de las tiendas.' }]
      }
    },
    {
      id: 'buenas', nivel: 2, sentido: 'saludo informal a cualquier hora',
      es: { t: 'Buenas', reg: 'informal', nota: 'El comodín informal español: vale mañana, tarde y noche.' },
      en: { t: 'Hey', reg: 'informal' },
      fr: { t: 'Salut', reg: 'informal' },
      it: { t: 'Ciao', reg: 'informal' },
      de: {
        t: 'Hi', reg: 'informal',
        alt: [{ t: 'Moin', reg: 'informal', zona: 'norte de Alemania', nota: 'A cualquier hora del día.' }]
      },
      ja: { t: 'どうも', rom: 'dōmo', reg: 'informal', nota: 'Comodín japonés: hola rápido, gracias ligeras, perdón leve.' },
      ko: { t: '안녕', rom: 'annyeong', reg: 'informal' },
      zh: { t: '嗨', rom: 'hāi', reg: 'informal', nota: 'Préstamo del inglés hi, entre jóvenes.' }
    },
    {
      id: 'me-tengo-que-ir', nivel: 1,
      nota: 'La frase que abre toda despedida: primero se anuncia la marcha y luego vienen las fórmulas de rigor.',
      es: { t: 'Me tengo que ir', alt: [{ t: 'Tengo que irme' }] },
      en: { t: 'I have to go', alt: [{ t: "I've got to run", reg: 'informal' }] },
      fr: { t: 'Je dois y aller', lit: 'debo irme allí' },
      it: 'Devo andare',
      de: { t: 'Ich muss los', lit: 'debo arrancar', alt: [{ t: 'Ich muss gehen' }] },
      ja: { t: 'そろそろ失礼します', lec: 'そろそろしつれいします', rom: 'sorosoro shitsurei shimasu', reg: 'cortes', lit: 'ya va siendo hora de ser descortés', aprox: true, nota: 'El japonés no dice «tengo que irme»: anuncia que va a retirarse. El そろそろ (ya va siendo hora) es inseparable de la frase.', alt: [{ t: 'もう行かなきゃ', lec: 'もういかなきゃ', rom: 'mō ikanakya', reg: 'informal' }] },
      ko: { t: '이제 가야 해요', rom: 'ije gaya haeyo', lit: 'ahora tengo que irme', alt: [{ t: '저 이만 가 볼게요', rom: 'jeo iman ga bolgeyo', nota: 'Suave y muy usada: «me voy yendo ya».' }] },
      zh: { t: '我得走了', rom: 'wǒ děi zǒu le', lit: 'debo marcharme ya', nota: '得 se lee děi cuando es «tener que».' }
    },
    {
      id: 'ha-sido-un-placer', nivel: 1, sentido: 'al terminar un encuentro agradable',
      es: 'Ha sido un placer',
      en: "It's been a pleasure",
      fr: 'C\'était un plaisir',
      it: 'È stato un piacere',
      de: { t: 'Es hat mich gefreut', lit: 'me ha alegrado', alt: [{ t: 'Es war mir ein Vergnügen', reg: 'cortes', nota: 'Más formal y elaborado.' }] },
      ja: { t: '楽しかったです', lec: 'たのしかったです', rom: 'tanoshikatta desu', aprox: true, lit: 'ha sido divertido', nota: 'El japonés celebra el rato pasado en pasado («ha estado bien») en vez de declarar el placer abstracto.' },
      ko: { t: '정말 즐거웠습니다', rom: 'jeongmal jeulgeowotseumnida', reg: 'cortes', lit: 'ha sido realmente agradable', alt: [{ t: '오늘 즐거웠어요', rom: 'oneul jeulgeowosseoyo', reg: 'neutro' }] },
      zh: { t: '今天很开心', rom: 'jīntiān hěn kāixīn', aprox: true, lit: 'hoy muy contento', nota: 'El chino tampoco declara «el placer»: comenta lo bien que lo has pasado hoy.' }
    },
    {
      id: 'cuidate', nivel: 2, sentido: 'despedida cariñosa',
      es: 'Cuídate',
      en: 'Take care',
      fr: { t: 'Prends soin de toi', alt: [{ t: 'Prenez soin de vous', reg: 'cortes' }] },
      it: { t: 'Stammi bene', lit: 'quédate bien para mí', nota: 'La despedida cariñosa italiana por excelencia.' },
      de: { t: 'Pass auf dich auf', lit: 'vigílate a ti mismo', alt: [{ t: 'Mach\'s gut', lit: 'hazlo bien', nota: 'La más usada entre conocidos.' }] },
      ja: { t: '元気でね', lec: 'げんきでね', rom: 'genki de ne', reg: 'informal', lit: 'con salud, ¿eh?', alt: [{ t: 'お元気で', lec: 'おげんきで', rom: 'ogenki de', reg: 'cortes' }] },
      ko: { t: '몸 조심하세요', rom: 'mom josimhaseyo', reg: 'cortes', lit: 'cuide su cuerpo', alt: [{ t: '몸조심해', rom: 'momjosimhae', reg: 'informal' }] },
      zh: { t: '保重', rom: 'bǎozhòng', lit: 'conserva tu peso', nota: 'Para despedidas largas o cuando alguien está enfermo o se va lejos.' }
    },
    {
      id: 'seguimos-en-contacto', nivel: 2,
      es: { t: 'Seguimos en contacto', alt: [{ t: 'Estamos en contacto' }] },
      en: { t: "Let's keep in touch", alt: [{ t: 'Stay in touch' }] },
      fr: 'Restons en contact',
      it: 'Restiamo in contatto',
      de: { t: 'Wir bleiben in Kontakt', alt: [{ t: 'Melde dich', reg: 'informal', lit: 'avísame', nota: 'Lo que se dice de verdad entre conocidos.' }] },
      ja: { t: '連絡を取り合いましょう', lec: 'れんらくをとりあいましょう', rom: 'renraku o toriaimashō', lit: 'mantengamos el contacto mutuamente', alt: [{ t: '連絡してね', lec: 'れんらくしてね', rom: 'renraku shite ne', reg: 'informal' }] },
      ko: { t: '연락 자주 해요', rom: 'yeollak jaju haeyo', lit: 'contactemos a menudo', alt: [{ t: '연락할게요', rom: 'yeollakalgeyo', nota: 'Te escribiré / te llamaré.' }] },
      zh: { t: '保持联系', rom: 'bǎochí liánxì', lit: 'mantén el contacto' }
    },
    {
      id: 'dale-recuerdos-a', nivel: 2, tipo: 'patron',
      es: 'Dale recuerdos a ___',
      en: { t: 'Give my regards to ___', alt: [{ t: 'Say hi to ___ for me', reg: 'informal' }] },
      fr: 'Dis bonjour à ___ de ma part',
      it: { t: 'Salutami ___', lit: 'salúdame a ___' },
      de: { t: 'Grüß ___ von mir', alt: [{ t: 'Liebe Grüße an ___', nota: 'La fórmula escrita de los mensajes.' }] },
      ja: { t: '___によろしくお伝えください', lec: '___によろしくおつたえください', rom: '___ ni yoroshiku otsutae kudasai', reg: 'cortes', lit: 'transmita mis saludos a ___', alt: [{ t: '___によろしくね', rom: '___ ni yoroshiku ne', reg: 'informal' }] },
      ko: { t: '___에게 안부 전해 주세요', rom: '___ ege anbu jeonhae juseyo', lit: 'transmita mi saludo a ___' },
      zh: { t: '替我向___问好', rom: 'tì wǒ xiàng ___ wènhǎo', lit: 'en mi lugar, saluda a ___' },
      ejemplos: [
        {
          es: 'Dale recuerdos a tu familia', en: 'Give my regards to your family', fr: 'Dis bonjour à ta famille de ma part', it: 'Salutami la tua famiglia', de: 'Grüß deine Familie von mir',
          ja: { t: 'ご家族によろしくお伝えください', lec: 'ごかぞくによろしくおつたえください', rom: 'gokazoku ni yoroshiku otsutae kudasai' },
          ko: { t: '가족에게 안부 전해 주세요', rom: 'gajogege anbu jeonhae juseyo' },
          zh: { t: '替我向你的家人问好', rom: 'tì wǒ xiàng nǐ de jiārén wènhǎo' }
        }
      ]
    },
    {
      id: 'que-te-vaya-bien', nivel: 2, sentido: 'despedida deseando suerte en lo que viene',
      es: { t: 'Que te vaya bien', alt: [{ t: 'Que le vaya bien', reg: 'cortes' }] },
      en: { t: 'All the best', nota: 'La fórmula estándar al despedirse.', alt: [{ t: 'I hope everything goes well' }] },
      fr: { t: 'Bonne continuation', lit: 'buena continuación', nota: 'Se desea que el camino que sigue la persona le vaya bien.', alt: [{ t: 'Bonne chance', nota: 'Si tiene un reto concreto por delante.' }] },
      it: 'Che ti vada tutto bene',
      de: { t: 'Alles Gute', lit: 'todo lo bueno' },
      ja: { t: 'お元気で', lec: 'おげんきで', rom: 'ogenki de', lit: 'con salud', aprox: true, nota: 'El japonés despide deseando salud, no éxito: es la fórmula para cuando no os veréis en una temporada.', alt: [{ t: 'うまくいきますように', rom: 'umaku ikimasu yō ni', lit: 'que salga bien', nota: 'Si tiene algo concreto por delante.' }] },
      ko: { t: '잘되길 바라요', rom: 'jaldoegil barayo', lit: 'deseo que salga bien', alt: [{ t: '모든 일이 잘되길 바랄게요', rom: 'modeun iri jaldoegil baralgeyo', nota: 'Más elaborada: que todo te salga bien.' }] },
      zh: { t: '祝你一切顺利', rom: 'zhù nǐ yíqiè shùnlì', lit: 'te deseo que todo vaya bien' }
    }
  ]
});
