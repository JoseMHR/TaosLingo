/* Frases · Felicitar y desear */
LINGO.tema('felicitar', {
  claves: {
    en: 'Antes de comer no hay una fórmula ritual tan obligada como "buen provecho"; muchas veces no se dice nada o solo "enjoy".',
    de: 'Al brindar con "Prost" se espera mirar a los ojos de la persona con la que chocas el vaso.',
    ja: 'いただきます lo dice quien va a comer, no quien desea buen provecho a los demás; antes de brindar se espera a que todos tengan bebida.',
    ko: '잘 먹겠습니다 también lo dice quien va a comer: agradeces la comida antes de empezar, no deseas apetito al resto.',
    zh: '干杯 significa literalmente "secar la copa", pero en muchas situaciones basta un sorbo; el tono del brindis marca la obligación.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'feliz-cumpleanos', nivel: 1,
      es: 'Feliz cumpleaños',
      en: 'Happy birthday',
      fr: { t: 'Joyeux anniversaire', alt: [{ t: 'Bon anniversaire' }] },
      it: 'Buon compleanno',
      de: { t: 'Alles Gute zum Geburtstag', lit: 'todo lo bueno para el cumpleaños', alt: [{ t: 'Herzlichen Glückwunsch zum Geburtstag', reg: 'cortes', nota: 'Más formal o escrito.' }] },
      ja: { t: 'お誕生日おめでとうございます', lec: 'おたんじょうびおめでとうございます', rom: 'otanjōbi omedetō gozaimasu', reg: 'cortes', alt: [{ t: '誕生日おめでとう', lec: 'たんじょうびおめでとう', rom: 'tanjōbi omedetō', reg: 'informal' }] },
      ko: { t: '생일 축하해요', rom: 'saengil chukahaeyo', lit: 'celebro/felicito tu cumpleaños', alt: [{ t: '생신 축하드립니다', rom: 'saengsin chukadeurimnida', reg: 'cortes', nota: 'Con personas mayores o mucha formalidad; 생신 es el cumpleaños honorífico.' }] },
      zh: { t: '生日快乐', rom: 'shēngrì kuàilè', lit: 'cumpleaños feliz' }
    },
    {
      id: 'buen-provecho', nivel: 1, sentido: 'antes de comer o al ver a alguien comer',
      es: 'Buen provecho',
      en: { t: 'Enjoy your meal', aprox: true, nota: 'Correcto, pero menos ritual que "buen provecho"; a menudo lo dice quien sirve o simplemente no se dice nada.' },
      fr: { t: 'Bon appétit', nota: 'Se dice justo antes de empezar a comer.' },
      it: 'Buon appetito',
      de: { t: 'Guten Appetit', aprox: true, nota: 'Es la fórmula estándar antes de comer, pero no cubre todos los usos sociales de "buen provecho".' },
      ja: { t: 'いただきます', rom: 'itadakimasu', aprox: true, lit: 'recibo humildemente', nota: 'Lo dice quien va a comer como agradecimiento; no se lo deseas a otra persona.', alt: [{ t: 'ごちそうさまでした', lec: 'ごちそうさまでした', rom: 'gochisōsama deshita', nota: 'Después de comer: gracias por la comida.' }] },
      ko: { t: '잘 먹겠습니다', rom: 'jal meokgetseumnida', aprox: true, lit: 'comeré bien', nota: 'También lo dice quien va a comer, especialmente si alguien invita o ha cocinado.', alt: [{ t: '잘 먹었습니다', rom: 'jal meogeotseumnida', nota: 'Después de comer.' }] },
      zh: { t: '请慢用', rom: 'qǐng màn yòng', aprox: true, lit: 'por favor, coma despacio', nota: 'Lo dice sobre todo quien sirve o el anfitrión; entre iguales no hay una fórmula obligada.', alt: [{ t: '开动吧', rom: 'kāidòng ba', reg: 'informal', nota: 'Vamos a empezar/adelante, en una comida informal.' }] }
    },
    {
      id: 'salud-brindis', nivel: 1, sentido: 'al brindar',
      es: '¡Salud!',
      en: 'Cheers!',
      fr: { t: 'Santé !', lit: '¡salud!', alt: [{ t: 'À la vôtre !', reg: 'cortes', nota: 'A la vuestra/salud de ustedes.' }] },
      it: { t: 'Salute!', lit: '¡salud!', alt: [{ t: 'Cin cin!', reg: 'informal' }] },
      de: { t: 'Prost!', alt: [{ t: 'Zum Wohl!', reg: 'cortes', lit: 'a su bienestar' }] },
      ja: { t: '乾杯', lec: 'かんぱい', rom: 'kanpai', lit: 'copa seca', nota: 'Normalmente alguien lo dice para todos cuando cada uno ya tiene su bebida.' },
      ko: { t: '건배', rom: 'geonbae', lit: 'copa seca', alt: [{ t: '짠', rom: 'jjan', reg: 'informal', nota: 'Onomatopeya del choque de copas; muy cotidiano.' }] },
      zh: { t: '干杯', rom: 'gānbēi', lit: 'seca la copa', nota: 'En brindis formales puede invitar a beberla entera; en contexto informal no siempre es literal.' }
    },
    {
      id: 'buen-viaje', nivel: 1,
      es: 'Buen viaje',
      en: { t: 'Have a good trip', alt: [{ t: 'Safe travels', nota: 'Deseando seguridad en el trayecto.' }] },
      fr: 'Bon voyage',
      it: 'Buon viaggio',
      de: 'Gute Reise',
      ja: { t: 'お気をつけて', lec: 'おきをつけて', rom: 'oki o tsukete', reg: 'cortes', aprox: true, lit: 'tenga cuidado', nota: 'Es lo más natural al despedir a alguien que viaja.', alt: [{ t: '良い旅を', lec: 'よいたびを', rom: 'yoi tabi o', nota: 'Más literal, pero menos conversacional.' }] },
      ko: { t: '잘 다녀오세요', rom: 'jal danyeooseyo', reg: 'cortes', lit: 'vaya y vuelva bien', nota: 'Se usa cuando esperas que la persona regrese.', alt: [{ t: '조심히 가세요', rom: 'josimhi gaseyo', nota: 'Vaya con cuidado; vale también para un trayecto sin retorno.' }] },
      zh: { t: '一路顺风', rom: 'yílù shùnfēng', lit: 'viento favorable durante todo el camino', nota: 'Para un viaje en avión hay quien prefiere 一路平安 (yílù píng\'ān): el viento no es buen augurio al volar.', alt: [{ t: '旅途愉快', rom: 'lǚtú yúkuài', nota: 'Que el viaje sea agradable; más formal o escrito.' }] }
    },
    {
      id: 'buena-suerte', nivel: 1,
      es: 'Buena suerte',
      en: 'Good luck',
      fr: 'Bonne chance',
      it: 'Buona fortuna',
      de: { t: 'Viel Glück', lit: 'mucha suerte', alt: [{ t: 'Viel Erfolg', lit: 'mucho éxito', nota: 'Mejor para exámenes, trabajo o una actuación.' }] },
      ja: { t: '頑張ってください', lec: 'がんばってください', rom: 'ganbatte kudasai', reg: 'cortes', aprox: true, lit: 'esfuércese, por favor', nota: 'Es lo que se dice de verdad antes de un examen, una entrevista o un reto.', alt: [{ t: '幸運を祈ります', lec: 'こううんをいのります', rom: 'kōun o inorimasu', nota: 'Literal y correcto, pero más formal o escrito.' }] },
      ko: { t: '행운을 빌어요', rom: 'haenguneul bireoyo', lit: 'le deseo suerte', alt: [{ t: '파이팅', rom: 'paiting', reg: 'informal', nota: 'Ánimo coreano de origen inglés (fighting): ¡tú puedes!' }] },
      zh: { t: '祝你好运', rom: 'zhù nǐ hǎoyùn', lit: 'te deseo buena suerte', alt: [{ t: '加油', rom: 'jiāyóu', aprox: true, lit: 'echa gasolina', nota: 'Es la forma cotidiana de animar: ¡vamos, tú puedes!' }] }
    },
    {
      id: 'enhorabuena-logro', nivel: 1, sentido: 'al saber una buena noticia o un logro',
      es: { t: 'Enhorabuena', nota: 'Muy característica de España; en Latinoamérica se oye más "felicidades".' },
      en: 'Congratulations',
      fr: 'Félicitations',
      it: 'Congratulazioni',
      de: 'Herzlichen Glückwunsch',
      ja: { t: 'おめでとうございます', rom: 'omedetō gozaimasu', reg: 'cortes', alt: [{ t: 'おめでとう', rom: 'omedetō', reg: 'informal' }] },
      ko: { t: '축하해요', rom: 'chukahaeyo', alt: [{ t: '축하합니다', rom: 'chukahamnida', reg: 'cortes' }] },
      zh: { t: '恭喜你', rom: 'gōngxǐ nǐ', alt: [{ t: '祝贺你', rom: 'zhùhè nǐ', nota: 'Más formal o escrito.' }] }
    },
    {
      id: 'felicidades-celebracion', nivel: 1, sentido: 'felicitación cálida por una celebración',
      es: { t: 'Felicidades', nota: 'Muy usada en cumpleaños, aniversarios y noticias familiares; también suena más latinoamericana que "enhorabuena".', alt: [{ t: 'Muchas felicidades', nota: 'Más intensa.' }] },
      en: { t: 'Congratulations', alt: [{ t: 'Congrats', reg: 'informal' }] },
      fr: { t: 'Félicitations', alt: [{ t: 'Toutes mes félicitations', reg: 'cortes', nota: 'Más cálida o formal.' }] },
      it: { t: 'Tanti auguri', nota: 'La felicitación cálida para cumpleaños, bodas o fiestas.', alt: [{ t: 'Congratulazioni', nota: 'Más bien por un logro.' }] },
      de: { t: 'Herzlichen Glückwunsch', nota: 'La misma fórmula cubre logros, bodas, nacimientos y celebraciones.' },
      ja: { t: 'おめでとうございます', rom: 'omedetō gozaimasu', reg: 'cortes', nota: 'La misma base おめでとう cubre casi todas las felicitaciones; cambia la cortesía, no la palabra.' },
      ko: { t: '축하해요', rom: 'chukahaeyo', nota: 'Como en japonés, una misma palabra cubre casi todo el abanico.' },
      zh: { t: '恭喜你', rom: 'gōngxǐ nǐ', nota: 'Se usa mucho en logros y buenas noticias; en cumpleaños basta 生日快乐.' }
    },
    {
      id: 'que-te-mejores', nivel: 1,
      es: 'Que te mejores',
      en: 'Get well soon',
      fr: { t: 'Prompt rétablissement', reg: 'cortes', lit: 'pronto restablecimiento', alt: [{ t: 'Rétablis-toi vite', reg: 'informal' }] },
      it: { t: 'Si rimetta presto', reg: 'cortes', alt: [{ t: 'Rimettiti presto', reg: 'informal', nota: 'La forma natural entre conocidos.' }] },
      de: 'Gute Besserung',
      ja: { t: 'お大事に', lec: 'おだいじに', rom: 'odaiji ni', reg: 'cortes', lit: 'trátelo como algo importante', nota: 'Fórmula fija al saber que alguien está enfermo.' },
      ko: { t: '빨리 나으세요', rom: 'ppalli naeuseyo', reg: 'cortes', lit: 'recupérese pronto' },
      zh: { t: '祝你早日康复', rom: 'zhù nǐ zǎorì kāngfù', lit: 'te deseo una pronta recuperación', alt: [{ t: '早日康复', rom: 'zǎorì kāngfù', nota: 'Versión corta, frecuente en mensajes.' }] }
    },
    {
      id: 'que-descanses-deseo', nivel: 1,
      es: 'Que descanses',
      en: 'Get some rest',
      fr: { t: 'Reposez-vous bien', reg: 'cortes', alt: [{ t: 'Repose-toi bien', reg: 'informal' }] },
      it: { t: 'Si riposi bene', reg: 'cortes', alt: [{ t: 'Riposati', reg: 'informal' }, { t: 'Riposa bene', reg: 'informal' }] },
      de: { t: 'Erholen Sie sich gut', reg: 'cortes', alt: [{ t: 'Erhol dich gut', reg: 'informal' }] },
      ja: { t: 'ゆっくり休んでください', lec: 'ゆっくりやすんでください', rom: 'yukkuri yasunde kudasai', reg: 'cortes', lit: 'descanse despacio', alt: [{ t: 'ゆっくり休んでね', lec: 'ゆっくりやすんでね', rom: 'yukkuri yasunde ne', reg: 'informal' }] },
      ko: { t: '푹 쉬세요', rom: 'puk swiseyo', reg: 'cortes', lit: 'descanse a fondo' },
      zh: { t: '好好休息', rom: 'hǎohǎo xiūxi', lit: 'descansa bien' }
    },
    {
      id: 'buen-fin-de-semana-deseo', nivel: 1,
      es: 'Buen fin de semana',
      en: 'Have a good weekend',
      fr: 'Bon week-end',
      it: { t: 'Buon weekend', alt: [{ t: 'Buon fine settimana' }] },
      de: 'Schönes Wochenende',
      ja: { t: '良い週末を', lec: 'よいしゅうまつを', rom: 'yoi shūmatsu o', aprox: true, nota: 'Se entiende, pero no es una despedida tan ritual como en español o inglés.', alt: [{ t: '週末楽しんでください', lec: 'しゅうまつたのしんでください', rom: 'shūmatsu tanoshinde kudasai', nota: 'Disfrute del fin de semana; cortés y natural.' }] },
      ko: { t: '주말 잘 보내세요', rom: 'jumal jal bonaeseyo', reg: 'cortes', lit: 'pase bien el fin de semana' },
      zh: { t: '周末愉快', rom: 'zhōumò yúkuài', lit: 'fin de semana agradable' }
    },
    {
      id: 'feliz-ano-nuevo', nivel: 2,
      es: 'Feliz año nuevo',
      en: 'Happy New Year',
      fr: 'Bonne année',
      it: { t: 'Buon anno', alt: [{ t: 'Felice anno nuovo', nota: 'Más literal, menos cotidiano.' }] },
      de: { t: 'Frohes neues Jahr', alt: [{ t: 'Guten Rutsch', nota: 'Se dice antes de que empiece el año, no después: buena entrada en el año nuevo.' }] },
      ja: { t: '明けましておめでとうございます', lec: 'あけましておめでとうございます', rom: 'akemashite omedetō gozaimasu', reg: 'cortes', nota: 'Solo cuando el año ya ha empezado.', alt: [{ t: '良いお年を', lec: 'よいおとしを', rom: 'yoi otoshi o', nota: 'Antes de fin de año: que tenga un buen año nuevo.' }] },
      ko: { t: '새해 복 많이 받으세요', rom: 'saehae bok mani badeuseyo', reg: 'cortes', lit: 'reciba mucha suerte en el año nuevo', nota: 'Vale en enero y también en el año nuevo lunar.' },
      zh: { t: '新年快乐', rom: 'xīnnián kuàilè', alt: [{ t: '春节快乐', rom: 'chūnjié kuàilè', nota: 'Para el año nuevo lunar o Fiesta de la Primavera.' }] }
    },
    {
      id: 'feliz-navidad', nivel: 2,
      es: { t: 'Feliz Navidad', alt: [{ t: 'Felices fiestas', nota: 'Más inclusivo para toda la temporada.' }] },
      en: { t: 'Merry Christmas', alt: [{ t: 'Happy holidays', nota: 'Incluye toda la temporada y no presupone religión.' }] },
      fr: 'Joyeux Noël',
      it: 'Buon Natale',
      de: 'Frohe Weihnachten',
      ja: { t: 'メリークリスマス', rom: 'merī kurisumasu', nota: 'En Japón es una fiesta sobre todo comercial y de parejas, no el gran ritual familiar del año.' },
      ko: { t: '메리 크리스마스', rom: 'meri keuriseumaseu', nota: 'Préstamo del inglés; para una tarjeta más cálida se puede decir 즐거운 크리스마스 보내세요 (jeulgeoun keuriseumaseu bonaeseyo).' },
      zh: { t: '圣诞快乐', rom: 'shèngdàn kuàilè', lit: 'Navidad feliz' }
    },
    {
      id: 'felices-fiestas-temporada', nivel: 2, sentido: 'deseo general para la temporada de fin de año',
      es: 'Felices fiestas',
      en: 'Happy holidays',
      fr: { t: 'Bonnes fêtes', alt: [{ t: 'Bonnes fêtes de fin d’année', nota: 'La forma explícita de temporada.' }] },
      it: 'Buone feste',
      de: 'Frohe Feiertage',
      ja: { t: '良い年末年始を', lec: 'よいねんまつねんしを', rom: 'yoi nenmatsu nenshi o', aprox: true, lit: 'que tenga un buen fin y comienzo de año', nota: 'No hay una fórmula general como "happy holidays"; se nombra el periodo concreto.' },
      ko: { t: '연말연시 잘 보내세요', rom: 'yeonmaryeonsi jal bonaeseyo', reg: 'cortes', aprox: true, lit: 'pase bien el fin y el comienzo de año', alt: [{ t: '즐거운 연말 보내세요', rom: 'jeulgeoun yeonmal bonaeseyo', nota: 'Que tenga un feliz fin de año.' }] },
      zh: { t: '节日快乐', rom: 'jiérì kuàilè', aprox: true, lit: 'fiesta feliz', nota: 'Es genérico y suele referirse a una fiesta concreta; no cubre automáticamente toda la temporada.' }
    }
  ]
});
