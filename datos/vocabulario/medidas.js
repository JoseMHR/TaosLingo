/* Vocabulario · Medidas y cantidades */
LINGO.tema('medidas', {
  claves: {
    en: 'En EE. UU. lo cotidiano no es métrico: millas, libras, pies y Fahrenheit conviven con las unidades métricas de la ciencia y las etiquetas.',
    de: 'Tras un número, muchas unidades no hacen plural: 20 Grad, 5 Kilometer, 100 Gramm. El plural escrito existe, pero no es lo que oirás en la medida.',
    ja: 'キロ es la abreviatura todoterreno: en la conversación vale para kilogramo y kilómetro. Las formas completas son キログラム y キロメートル.',
    ko: 'Las unidades métricas se leen normalmente con números sinocoreanos: 삼 킬로그램, 이 리터, 오 미터.',
    zh: 'En el mercado chino la unidad instintiva es 斤 (jīn) = 500 g, medio kilo. Y los porcentajes se leen al revés: 50 % = 百分之五十.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'kilo', nivel: 1, grupo: 'Peso, volumen y longitud',
      es: { t: 'el kilo', gen: 'm', ej: 'Un kilo de tomates, por favor.', alt: [{ t: 'el kilogramo', gen: 'm', nota: 'forma completa' }] },
      en: { t: 'kilo', ej: 'A kilo of tomatoes, please.', alt: [{ t: 'kilogram', nota: 'forma completa' }] },
      fr: { t: 'le kilo', gen: 'm', ej: 'Un kilo de tomates, s\'il vous plaît.', alt: [{ t: 'le kilogramme', gen: 'm', nota: 'forma completa' }] },
      it: { t: 'il chilo', gen: 'm', ej: 'Un chilo di pomodori, per favore.', alt: [{ t: 'il chilogrammo', gen: 'm', nota: 'forma completa' }] },
      de: { t: 'das Kilo', gen: 'n', pl: 'die Kilos', ej: 'Ein Kilo Tomaten, bitte.', alt: [{ t: 'das Kilogramm', gen: 'n', pl: 'die Kilogramme', nota: 'forma completa' }] },
      ja: { t: 'キロ', rom: 'kiro', ej: 'トマトを1キロください。', ejrom: 'tomato o ikkiro kudasai', nota: 'La abreviatura universal de la conversación; también puede significar kilómetro según el contexto.', alt: [{ t: 'キログラム', rom: 'kiroguramu', nota: 'forma completa de peso' }] },
      ko: { t: '킬로', rom: 'killo', ej: '토마토 1킬로 주세요.', ejrom: 'tomato il killo juseyo', nota: 'Abreviatura habitual; según el contexto también puede ser kilómetro.', alt: [{ t: '킬로그램', rom: 'killogeuraem', nota: 'forma completa de peso' }] },
      zh: { t: '公斤', rom: 'gōngjīn', lit: 'jin público', ej: '我要一公斤西红柿。', ejrom: 'wǒ yào yì gōngjīn xīhóngshì', nota: 'En China el 斤 (jīn) del mercado son 500 g: medio kilo. Por eso un kilo son dos jin.', alt: [{ t: '千克', rom: 'qiānkè', nota: 'forma técnica y escolar' }] }
    },
    {
      id: 'litro', nivel: 1, grupo: 'Peso, volumen y longitud',
      es: { t: 'el litro', gen: 'm', ej: 'Bebo dos litros de agua al día.' },
      en: { t: 'liter', ej: 'I drink two liters of water a day.', alt: [{ t: 'litre', zona: 'Reino Unido' }] },
      fr: { t: 'le litre', gen: 'm', ej: 'Je bois deux litres d\'eau par jour.' },
      it: { t: 'il litro', gen: 'm', ej: 'Bevo due litri d\'acqua al giorno.' },
      de: { t: 'der Liter', gen: 'm', pl: 'die Liter', ej: 'Ich trinke zwei Liter Wasser am Tag.', nota: 'El Duden admite también das Liter, sobre todo en el habla coloquial; der Liter es lo estándar.' },
      ja: { t: 'リットル', rom: 'rittoru', ej: '毎日水を2リットル飲みます。', ejrom: 'mainichi mizu o ni rittoru nomimasu' },
      ko: { t: '리터', rom: 'riteo', ej: '매일 물을 2리터 마셔요.', ejrom: 'maeil mureul i riteo masyeoyo' },
      zh: { t: '升', rom: 'shēng', ej: '我每天喝两升水。', ejrom: 'wǒ měitiān hē liǎng shēng shuǐ', alt: [{ t: '公升', rom: 'gōngshēng', zona: 'Taiwán' }] }
    },
    {
      id: 'metro-longitud', nivel: 1, grupo: 'Peso, volumen y longitud', sentido: 'unidad de longitud',
      es: { t: 'el metro', gen: 'm', ej: 'La tienda está a cien metros.' },
      en: { t: 'meter', ej: 'The shop is a hundred meters away.', alt: [{ t: 'metre', zona: 'Reino Unido' }] },
      fr: { t: 'le mètre', gen: 'm', ej: 'Le magasin est à cent mètres.' },
      it: { t: 'il metro', gen: 'm', ej: 'Il negozio è a cento metri.' },
      de: { t: 'der Meter', gen: 'm', pl: 'die Meter', ej: 'Der Laden ist hundert Meter entfernt.' },
      ja: { t: 'メートル', rom: 'mētoru', ej: '店は100メートル先です。', ejrom: 'mise wa hyaku mētoru saki desu' },
      ko: { t: '미터', rom: 'miteo', ej: '가게는 100미터 앞에 있어요.', ejrom: 'gageneun baek miteo ape isseoyo' },
      zh: { t: '米', rom: 'mǐ', ej: '商店离这里一百米。', ejrom: 'shāngdiàn lí zhèlǐ yìbǎi mǐ', nota: 'El mismo carácter significa también «arroz»; el contexto y el número lo separan.' }
    },
    {
      id: 'kilometro', nivel: 1, grupo: 'Peso, volumen y longitud',
      es: { t: 'el kilómetro', gen: 'm', ej: 'El aeropuerto está a cinco kilómetros.' },
      en: { t: 'kilometer', ej: 'The airport is five kilometers away.', alt: [{ t: 'kilometre', zona: 'Reino Unido' }] },
      fr: { t: 'le kilomètre', gen: 'm', ej: 'L\'aéroport est à cinq kilomètres.' },
      it: { t: 'il chilometro', gen: 'm', ej: 'L\'aeroporto è a cinque chilometri.' },
      de: { t: 'der Kilometer', gen: 'm', pl: 'die Kilometer', ej: 'Der Flughafen ist fünf Kilometer entfernt.' },
      ja: { t: 'キロメートル', rom: 'kiromētoru', ej: '空港まで5キロメートルです。', ejrom: 'kūkō made go kiromētoru desu', alt: [{ t: 'キロ', rom: 'kiro', nota: 'lo normal en conversación' }] },
      ko: { t: '킬로미터', rom: 'killomiteo', ej: '공항까지 5킬로미터예요.', ejrom: 'gonghangkkaji o killomiteoyeyo', alt: [{ t: '킬로', rom: 'killo', nota: 'lo normal en conversación' }] },
      zh: { t: '公里', rom: 'gōnglǐ', ej: '机场离这里五公里。', ejrom: 'jīchǎng lí zhèlǐ wǔ gōnglǐ', nota: 'La unidad cotidiana para distancias de carretera.', alt: [{ t: '千米', rom: 'qiānmǐ', lit: 'mil metros', nota: 'más literal o técnico' }] }
    },
    {
      id: 'gramo', nivel: 2, grupo: 'Peso, volumen y longitud',
      es: { t: 'el gramo', gen: 'm' },
      en: 'gram',
      fr: { t: 'le gramme', gen: 'm' },
      it: { t: 'il grammo', gen: 'm' },
      de: { t: 'das Gramm', gen: 'n', pl: 'die Gramme', nota: 'Tras número queda invariable: 100 Gramm.' },
      ja: { t: 'グラム', rom: 'guramu' },
      ko: { t: '그램', rom: 'geuraem' },
      zh: { t: '克', rom: 'kè' }
    },
    {
      id: 'centimetro', nivel: 2, grupo: 'Peso, volumen y longitud',
      es: { t: 'el centímetro', gen: 'm' },
      en: { t: 'centimeter', alt: [{ t: 'centimetre', zona: 'Reino Unido' }] },
      fr: { t: 'le centimètre', gen: 'm' },
      it: { t: 'il centimetro', gen: 'm' },
      de: { t: 'der Zentimeter', gen: 'm', pl: 'die Zentimeter' },
      ja: { t: 'センチメートル', rom: 'senchimētoru', alt: [{ t: 'センチ', rom: 'senchi', nota: 'lo normal en conversación' }] },
      ko: { t: '센티미터', rom: 'sentimiteo', alt: [{ t: '센티', rom: 'senti', nota: 'abreviatura estándar en conversación' }, { t: '센치', rom: 'senchi', reg: 'informal', nota: 'muy oído, pero no estándar' }] },
      zh: { t: '厘米', rom: 'límǐ', lit: 'centésima de metro' }
    },
    {
      id: 'tamano', nivel: 2, grupo: 'Cantidad y tamaño',
      es: { t: 'el tamaño', gen: 'm' },
      en: 'size',
      fr: { t: 'la taille', gen: 'f', nota: 'También es la talla de ropa y la estatura de una persona. Para medidas exactas se usa el plural: les dimensions.', alt: [{ t: 'les dimensions', gen: 'f', nota: 'las medidas de un objeto o espacio' }] },
      it: { t: 'la dimensione', gen: 'f', nota: 'Para objetos y espacios suele verse en plural: le dimensioni della stanza. Para ropa, la taglia.', alt: [{ t: 'la grandezza', gen: 'f', nota: 'tamaño o magnitud en general' }] },
      de: { t: 'die Größe', gen: 'f', pl: 'die Größen', nota: 'Vale para tamaño, estatura y talla; el contexto decide.' },
      ja: { t: '大きさ', lec: 'おおきさ', rom: 'ōkisa', nota: 'Tamaño real de una cosa. サイズ (saizu) es la talla o medida comercial.' },
      ko: { t: '크기', rom: 'keugi', nota: 'Tamaño real de una cosa. 사이즈 (saijeu) es la talla o medida comercial.' },
      zh: { t: '大小', rom: 'dàxiǎo', lit: 'grande-pequeño' }
    },
    {
      id: 'mitad-de', nivel: 2, grupo: 'Cantidad y tamaño', sentido: 'la mitad de una cantidad', ver: ['mitad'],
      es: { t: 'la mitad de', gen: 'f' },
      en: 'half of',
      fr: { t: 'la moitié de', gen: 'f' },
      it: { t: 'la metà di', gen: 'f' },
      de: { t: 'die Hälfte von', gen: 'f', pl: 'die Hälften', nota: 'Con sustantivo definido también se usa genitivo: die Hälfte des Brotes. Von + dativo es más fácil y muy hablado.' },
      ja: { t: '半分', lec: 'はんぶん', rom: 'hanbun', nota: 'El «de» se marca con の: パンの半分 (la mitad del pan).' },
      ko: { t: '절반', rom: 'jeolban', nota: 'El «de» se marca con 의: 빵의 절반. En la conversación 반 también vale «mitad».' },
      zh: { t: '一半', rom: 'yíbàn', nota: 'La referencia va delante con 的: 面包的一半 (la mitad del pan).' }
    },
    {
      id: 'talla', nivel: 2, grupo: 'Cantidad y tamaño', sentido: 'talla de ropa',
      nota: 'Las tallas no son universales: una M japonesa, china o coreana no tiene por qué coincidir con una M europea, y cada país mezcla letras, números y centímetros. Lo seguro es mirar la tabla o probarse la prenda.',
      es: { t: 'la talla', gen: 'f', alt: [{ t: 'el talle', gen: 'm', zona: 'Río de la Plata' }] },
      en: 'size',
      fr: { t: 'la taille', gen: 'f', nota: 'Para zapatos no es taille sino pointure.' },
      it: { t: 'la taglia', gen: 'f', nota: 'Para zapatos no se usa taglia: la pregunta natural es «che numero porti?».' },
      de: { t: 'die Größe', gen: 'f', pl: 'die Größen', nota: 'En tiendas basta Größe. Para zapatos se precisa Schuhgröße.', alt: [{ t: 'die Konfektionsgröße', gen: 'f', pl: 'die Konfektionsgrößen', nota: 'término técnico de ropa de confección' }] },
      ja: { t: 'サイズ', rom: 'saizu', nota: 'Las letras S/M/L existen, pero la equivalencia con Europa cambia; muchas etiquetas dan centímetros.' },
      ko: { t: '사이즈', rom: 'saijeu', nota: 'Hay tallas numéricas como 44, 55, 66 o 90, 95, 100 según la prenda.' },
      zh: { t: '尺码', rom: 'chǐmǎ', nota: 'Muchas etiquetas combinan altura y contorno, como 170/88A; no equivalen directamente a S/M/L.' }
    },
    {
      id: 'temperatura', nivel: 2, grupo: 'Temperatura y porcentaje',
      es: { t: 'la temperatura', gen: 'f' },
      en: 'temperature',
      fr: { t: 'la température', gen: 'f' },
      it: { t: 'la temperatura', gen: 'f' },
      de: { t: 'die Temperatur', gen: 'f', pl: 'die Temperaturen' },
      ja: { t: '温度', lec: 'おんど', rom: 'ondo', nota: 'Es la temperatura de cosas, agua o ambiente en general. La temperatura del aire en el parte meteorológico es 気温 (kion).' },
      ko: { t: '온도', rom: 'ondo' },
      zh: { t: '温度', rom: 'wēndù' }
    },
    {
      id: 'grado', nivel: 2, grupo: 'Temperatura y porcentaje', sentido: 'grado de temperatura',
      nota: 'En España, Francia, Italia, Alemania, Japón, Corea y China la temperatura cotidiana se da en grados Celsius. En EE. UU. se usa Fahrenheit, así que degree no implica Celsius.',
      es: { t: 'el grado', gen: 'm' },
      en: { t: 'degree', nota: 'Tras número, plural: 20 degrees. En EE. UU. normalmente son Fahrenheit si no se dice lo contrario.' },
      fr: { t: 'le degré', gen: 'm' },
      it: { t: 'il grado', gen: 'm' },
      de: { t: 'der Grad', gen: 'm', pl: 'die Grade', nota: 'Tras número queda invariable: 20 Grad.' },
      ja: { t: '度', lec: 'ど', rom: 'do', nota: 'Funciona como contador tras el número: 20度 (20 grados).' },
      ko: { t: '도', rom: 'do', nota: 'Funciona como contador tras el número: 20도 (20 grados).' },
      zh: { t: '度', rom: 'dù', nota: 'Funciona como unidad tras el número: 二十度 (20 grados).' }
    },
    {
      id: 'por-ciento', nivel: 2, grupo: 'Temperatura y porcentaje',
      es: 'por ciento',
      en: { t: 'percent', alt: [{ t: 'per cent', zona: 'Reino Unido', nota: 'escrito en dos palabras' }] },
      fr: 'pour cent',
      it: 'per cento',
      de: { t: 'das Prozent', gen: 'n', pl: 'die Prozente', nota: 'Tras número queda invariable: 50 Prozent. El plural die Prozente aparece en usos abstractos.' },
      ja: { t: 'パーセント', rom: 'pāsento', nota: 'Va después del número: 50パーセント.' },
      ko: { t: '퍼센트', rom: 'peosenteu', nota: 'Va después del número: 50퍼센트.' },
      zh: { t: '百分之', rom: 'bǎi fēn zhī', lit: 'de cien partes', nota: 'El orden es inverso: 50 % = 百分之五十, literalmente «de cien partes, cincuenta».' }
    }
  ]
});
