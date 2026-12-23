/* Vocabulario · Bebidas */
LINGO.tema('bebida', {
  claves: {
    it: 'En un bar, "un caffè" es por defecto un espresso pequeño: si quieres otra cosa, tienes que nombrarla.',
    de: 'Si pides agua sin más, en muchos sitios entienden agua mineral con gas; el agua del grifo no se suele servir gratis.',
    ja: 'お茶 (ocha) suele ser té verde, no una infusión cualquiera; 紅茶 (kōcha) es literalmente "té rojo" y significa té negro.',
    zh: 'El té caliente es la bebida de referencia; pedir agua fría con hielo no es tan automático como en Occidente.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'agua', nivel: 1,
      es: { t: 'el agua', gen: 'f', ej: 'Bebo mucha agua.', nota: 'Es femenina aunque diga "el" por la primera a tónica: el agua fría.' },
      en: { t: 'water', ej: 'I drink a lot of water.' },
      fr: { t: "l'eau", gen: 'f', ej: 'Je bois beaucoup d\'eau.' },
      it: { t: "l'acqua", gen: 'f', ej: 'Bevo molta acqua.' },
      de: { t: 'das Wasser', gen: 'n', pl: 'die Wässer', ej: 'Ich trinke viel Wasser.', nota: 'El plural die Wässer se usa sobre todo para tipos de agua.' },
      ja: { t: '水', lec: 'みず', rom: 'mizu', ej: '水をたくさん飲みます。', ejrom: 'mizu o takusan nomimasu' },
      ko: { t: '물', rom: 'mul', ej: '물을 많이 마셔요.', ejrom: 'mureul mani masyeoyo' },
      zh: { t: '水', rom: 'shuǐ', ej: '我喝很多水。', ejrom: 'wǒ hē hěn duō shuǐ' }
    },
    {
      id: 'cafe', nivel: 1,
      es: { t: 'el café', gen: 'm', ej: 'Tomo un café por la mañana.', nota: 'En España un café no es una taza grande de filtro: se concreta solo, cortado, con leche o largo.' },
      en: { t: 'coffee', ej: 'I have a coffee in the morning.', nota: 'En EE. UU. el café por defecto suele ser de filtro y en taza grande.' },
      fr: { t: 'le café', gen: 'm', ej: 'Je prends un café le matin.', nota: 'En Francia, "un café" en un bar es normalmente un espresso.' },
      it: { t: 'il caffè', gen: 'm', ej: 'Prendo un caffè la mattina.', nota: 'En Italia "un caffè" es un espresso; si quieres uno largo, pide un caffè lungo o un americano.' },
      de: { t: 'der Kaffee', gen: 'm', pl: 'die Kaffees', ej: 'Ich trinke morgens einen Kaffee.', nota: 'Tradicionalmente se entiende café de filtro en taza; el espresso se pide como Espresso.' },
      ja: { t: 'コーヒー', rom: 'kōhī', ej: '朝コーヒーを飲みます。', ejrom: 'asa kōhī o nomimasu' },
      ko: { t: '커피', rom: 'keopi', ej: '아침에 커피를 마셔요.', ejrom: 'achime keopireul masyeoyo' },
      zh: { t: '咖啡', rom: 'kāfēi', ej: '我早上喝咖啡。', ejrom: 'wǒ zǎoshang hē kāfēi' }
    },
    {
      id: 'te', nivel: 1,
      es: { t: 'el té', gen: 'm', ej: 'Bebo té por la tarde.' },
      en: { t: 'tea', ej: 'I drink tea in the afternoon.' },
      fr: { t: 'le thé', gen: 'm', ej: 'Je bois du thé vert.' },
      it: { t: 'il tè', gen: 'm', ej: 'Bevo spesso il tè.' },
      de: { t: 'der Tee', gen: 'm', pl: 'die Tees', ej: 'Ich trinke oft Tee.' },
      ja: { t: 'お茶', lec: 'おちゃ', rom: 'ocha', ej: 'お茶をよく飲みます。', ejrom: 'ocha o yoku nomimasu', nota: 'En contexto japonés suele referirse al té verde; el té negro es 紅茶 (kōcha).' },
      ko: { t: '차', rom: 'cha', ej: '차를 자주 마셔요.', ejrom: 'chareul jaju masyeoyo', nota: 'Palabra general para té/infusión; el té verde es 녹차 (nokcha).' },
      zh: { t: '茶', rom: 'chá', ej: '我喜欢喝茶。', ejrom: 'wǒ xǐhuan hē chá', nota: 'En China es la bebida de referencia; el té verde es 绿茶 (lǜchá).' }
    },
    {
      id: 'cerveza', nivel: 1,
      es: { t: 'la cerveza', gen: 'f', ej: 'Pido una cerveza fría.' },
      en: { t: 'beer', ej: 'I order a cold beer.' },
      fr: { t: 'la bière', gen: 'f', ej: 'Je prends une bière fraîche.' },
      it: { t: 'la birra', gen: 'f', ej: 'Prendo una birra fredda.' },
      de: { t: 'das Bier', gen: 'n', pl: 'die Biere', ej: 'Ich bestelle ein kaltes Bier.' },
      ja: { t: 'ビール', rom: 'bīru', ej: '金曜日にビールを飲みます。', ejrom: 'kinyōbi ni bīru o nomimasu' },
      ko: { t: '맥주', rom: 'maekju', ej: '금요일에 맥주를 마셔요.', ejrom: 'geumyoire maekjureul masyeoyo' },
      zh: { t: '啤酒', rom: 'píjiǔ', ej: '我点一杯啤酒。', ejrom: 'wǒ diǎn yì bēi píjiǔ' }
    },
    {
      id: 'vino', nivel: 1,
      es: { t: 'el vino', gen: 'm', ej: 'El vino tinto es muy bueno.' },
      en: { t: 'wine', ej: 'The red wine is very good.' },
      fr: { t: 'le vin', gen: 'm', ej: 'Le vin rouge est très bon.' },
      it: { t: 'il vino', gen: 'm', ej: 'Il vino rosso è molto buono.' },
      de: { t: 'der Wein', gen: 'm', pl: 'die Weine', ej: 'Ich trinke gern Wein.' },
      ja: { t: 'ワイン', rom: 'wain', ej: 'ワインを少し飲みます。', ejrom: 'wain o sukoshi nomimasu', nota: 'Vino de uva de estilo occidental; 酒 (sake) es la palabra amplia para bebida alcohólica.' },
      ko: { t: '와인', rom: 'wain', ej: '와인을 조금 마셔요.', ejrom: 'waineul jogeum masyeoyo' },
      zh: { t: '葡萄酒', rom: 'pútaojiǔ', lit: 'alcohol de uva', ej: '这葡萄酒不错。', ejrom: 'zhè pútaojiǔ búcuò', nota: '萄 va en tono neutro dentro de 葡萄. En la conversación, 红酒 (hóngjiǔ) suele usarse para el vino tinto.' }
    },
    {
      id: 'zumo', nivel: 1,
      es: { t: 'el zumo', gen: 'm', ej: 'Bebo un zumo de naranja.', alt: [{ t: 'el jugo', gen: 'm', zona: 'Latinoamérica' }] },
      en: { t: 'juice', ej: 'I drink orange juice.' },
      fr: { t: 'le jus', gen: 'm', ej: 'Je bois un jus d\'orange.', nota: 'Zumo de fruta: jus de fruit; de naranja: jus d\'orange.' },
      it: { t: 'il succo', gen: 'm', ej: 'Bevo un succo di frutta.', nota: 'A menudo se concreta: succo d\'arancia, succo di frutta.' },
      de: { t: 'der Saft', gen: 'm', pl: 'die Säfte', ej: 'Ich trinke jeden Morgen Saft.' },
      ja: { t: 'ジュース', rom: 'jūsu', ej: '朝ジュースを飲みます。', ejrom: 'asa jūsu o nomimasu', nota: 'En japonés puede abarcar también bebidas azucaradas envasadas, no solo zumo exprimido.' },
      ko: { t: '주스', rom: 'juseu', ej: '아침에 주스를 마셔요.', ejrom: 'achime juseureul masyeoyo' },
      zh: { t: '果汁', rom: 'guǒzhī', lit: 'jugo de fruta', ej: '我早上喝果汁。', ejrom: 'wǒ zǎoshang hē guǒzhī' }
    },
    {
      id: 'leche', nivel: 1,
      es: { t: 'la leche', gen: 'f', ej: 'La leche está en la nevera.' },
      en: { t: 'milk', ej: 'The milk is in the fridge.' },
      fr: { t: 'le lait', gen: 'm', ej: 'Le lait est dans le frigo.' },
      it: { t: 'il latte', gen: 'm', ej: 'Il latte è in frigo.' },
      de: { t: 'die Milch', gen: 'f', pl: 'die Milche', ej: 'Die Milch ist im Kühlschrank.', nota: 'El plural die Milche es técnico y solo distingue tipos; en la vida diaria no se pluraliza.' },
      ja: { t: '牛乳', lec: 'ぎゅうにゅう', rom: 'gyūnyū', lit: 'leche de vaca', ej: '牛乳は冷蔵庫にあります。', ejrom: 'gyūnyū wa reizōko ni arimasu', nota: 'ミルク (miruku) aparece sobre todo en bebidas y productos con nombre comercial.' },
      ko: { t: '우유', rom: 'uyu', ej: '우유는 냉장고에 있어요.', ejrom: 'uyuneun naengjanggoe isseoyo' },
      zh: { t: '牛奶', rom: 'niúnǎi', lit: 'leche de vaca', ej: '牛奶在冰箱里。', ejrom: 'niúnǎi zài bīngxiāng lǐ' }
    },
    {
      id: 'refresco', nivel: 1,
      es: { t: 'el refresco', gen: 'm', ej: 'Pido un refresco con hielo.' },
      en: { t: 'soft drink', ej: 'I order a soft drink.', nota: 'En EE. UU., en el habla cotidiana se oye mucho "soda" para bebidas gaseosas azucaradas.', alt: [{ t: 'soda', zona: 'EE. UU.' }] },
      fr: { t: 'le soda', gen: 'm', ej: 'Je commande un soda.', nota: 'Bebida dulce con gas; no es el "refresco" amplio en abstracto.' },
      it: { t: 'la bibita', gen: 'f', ej: 'Prendo una bibita fresca.' },
      de: { t: 'der Softdrink', gen: 'm', pl: 'die Softdrinks', ej: 'Ich bestelle einen Softdrink.', alt: [{ t: 'das Erfrischungsgetränk', gen: 'n', pl: 'die Erfrischungsgetränke', nota: 'más formal: cartas y etiquetas' }, { t: 'die Limo', gen: 'f', pl: 'die Limos', reg: 'informal', nota: 'cualquier refresco dulce con gas' }] },
      ja: { t: 'ソフトドリンク', rom: 'sofuto dorinku', ej: 'ソフトドリンクを頼みます。', ejrom: 'sofuto dorinku o tanomimasu', nota: 'Lo que pone en las cartas. Al hablar, una bebida dulce con gas también es ジュース.', alt: [{ t: '炭酸飲料', lec: 'たんさんいんりょう', rom: 'tansan inryō', lit: 'bebida carbonatada', nota: 'más técnico: bebida con gas' }] },
      ko: { t: '탄산음료', rom: 'tansaneumnyo', lit: 'bebida carbonatada', ej: '탄산음료를 시켜요.', ejrom: 'tansaneumnyoreul sikyeoyo' },
      zh: { t: '汽水', rom: 'qìshuǐ', ej: '我点一瓶汽水。', ejrom: 'wǒ diǎn yì píng qìshuǐ', nota: 'Se refiere a bebidas con gas; para el grupo amplio de bebidas no alcohólicas se usa 饮料 (yǐnliào).' }
    },
    {
      id: 'bebida', nivel: 1,
      es: { t: 'la bebida', gen: 'f', ej: 'La bebida está muy fría.' },
      en: { t: 'drink', ej: 'The drink is very cold.', nota: 'Sin contexto, "a drink" puede sugerir una bebida alcohólica; "beverage" es la palabra más formal.', alt: [{ t: 'beverage', reg: 'neutro' }] },
      fr: { t: 'la boisson', gen: 'f', ej: 'La boisson est très froide.' },
      it: { t: 'la bevanda', gen: 'f', ej: 'La bevanda è molto fredda.' },
      de: { t: 'das Getränk', gen: 'n', pl: 'die Getränke', ej: 'Das Getränk ist sehr kalt.' },
      ja: { t: '飲み物', lec: 'のみもの', rom: 'nomimono', lit: 'cosa de beber', ej: '飲み物がとても冷たいです。', ejrom: 'nomimono ga totemo tsumetai desu' },
      ko: { t: '음료', rom: 'eumnyo', ej: '음료가 아주 차가워요.', ejrom: 'eumnyoga aju chagawoyo', nota: 'Término algo formal; para "algo de beber" también se dice 마실 것 (masil geot).' },
      zh: { t: '饮料', rom: 'yǐnliào', ej: '这饮料很冰。', ejrom: 'zhè yǐnliào hěn bīng', nota: 'Suele designar bebidas no alcohólicas envasadas; no es una palabra totalmente equivalente a "bebida".' }
    },
    {
      id: 'agua-grifo', nivel: 2, sentido: 'agua potable del grifo',
      nota: 'En algunos países no es habitual pedirla en restaurantes, o no se sirve gratis.',
      es: { t: 'el agua del grifo', gen: 'f' },
      en: { t: 'tap water', nota: 'En EE. UU. pedir tap water es normal y suele ser gratis.' },
      fr: { t: "l'eau du robinet", gen: 'f', nota: 'En Francia se puede pedir une carafe d\'eau en un restaurante.' },
      it: { t: "l'acqua del rubinetto", gen: 'f', nota: 'En restaurantes italianos no siempre se sirve; lo habitual es pedir agua embotellada.' },
      de: { t: 'das Leitungswasser', gen: 'n', nota: 'No tiene plural de uso normal. En Alemania no es tan automático servirla gratis en restaurantes.' },
      ja: { t: '水道水', lec: 'すいどうすい', rom: 'suidōsui', nota: 'El agua del grifo es potable en casi todo Japón.' },
      ko: { t: '수돗물', rom: 'sudonmul' },
      zh: { t: '自来水', rom: 'zìláishuǐ', nota: 'En China no se suele beber directamente del grifo: lo habitual es hervirla o beber agua embotellada.' }
    },
    {
      id: 'agua-con-gas', nivel: 2, sentido: 'agua carbonatada; sin gas como variante',
      es: { t: 'el agua con gas', gen: 'f', alt: [{ t: 'el agua sin gas', gen: 'f' }] },
      en: { t: 'sparkling water', alt: [{ t: 'still water', nota: 'sin gas' }, { t: 'seltzer', nota: 'muy usado en EE. UU.' }] },
      fr: { t: "l'eau gazeuse", gen: 'f', alt: [{ t: "l'eau plate", gen: 'f', nota: 'sin gas' }] },
      it: { t: "l'acqua frizzante", gen: 'f', alt: [{ t: "l'acqua naturale", gen: 'f', nota: 'sin gas; también se oye liscia' }] },
      de: { t: 'das Mineralwasser', gen: 'n', pl: 'die Mineralwässer', nota: 'En Alemania, Mineralwasser suele ser con gas. Sin gas: stilles Wasser.', alt: [{ t: 'das stille Wasser', gen: 'n', sinpl: true, nota: 'sin gas; al pedir: ein stilles Wasser' }] },
      ja: { t: '炭酸水', lec: 'たんさんすい', rom: 'tansansui', nota: 'El agua normal japonesa es sin gas; para "sin gas" no hace falta una palabra especial.' },
      ko: { t: '탄산수', rom: 'tansansu', nota: 'El agua normal coreana es sin gas; no hay una forma cotidiana paralela para "sin gas".' },
      zh: { t: '气泡水', rom: 'qìpàoshuǐ', lit: 'agua de burbujas', nota: 'También se oye 苏打水 (sūdǎshuǐ), aunque puede ser soda en sentido estricto.' }
    },
    {
      id: 'te-verde', nivel: 2,
      es: { t: 'el té verde', gen: 'm' },
      en: 'green tea',
      fr: { t: 'le thé vert', gen: 'm' },
      it: { t: 'il tè verde', gen: 'm' },
      de: { t: 'der grüne Tee', gen: 'm', pl: 'die grünen Tees' },
      ja: { t: '緑茶', lec: 'りょくちゃ', rom: 'ryokucha', nota: 'Es el té de referencia en Japón; el té negro es 紅茶 (kōcha).' },
      ko: { t: '녹차', rom: 'nokcha' },
      zh: { t: '绿茶', rom: 'lǜchá' }
    },
    {
      id: 'alcohol', nivel: 2,
      es: { t: 'el alcohol', gen: 'm' },
      en: 'alcohol',
      fr: { t: "l'alcool", gen: 'm' },
      it: { t: "l'alcol", gen: 'm' },
      de: { t: 'der Alkohol', gen: 'm', pl: 'die Alkohole', nota: 'El plural die Alkohole pertenece sobre todo al lenguaje técnico.' },
      ja: { t: 'アルコール', rom: 'arukōru', alt: [{ t: '酒', lec: 'さけ', rom: 'sake', nota: 'bebida alcohólica en general; también el sake japonés' }] },
      ko: { t: '알코올', rom: 'alkool', alt: [{ t: '술', rom: 'sul', nota: 'bebida alcohólica en general' }] },
      zh: { t: '酒精', rom: 'jiǔjīng', nota: 'Es la sustancia. Para bebidas alcohólicas en general se usa 酒 (jiǔ).' }
    },
    {
      id: 'hielo', nivel: 2, sentido: 'para enfriar bebidas',
      es: { t: 'el hielo', gen: 'm' },
      en: 'ice',
      fr: { t: 'la glace', gen: 'f', nota: 'En una bebida se piden des glaçons (cubitos); glace también significa helado.' },
      it: { t: 'il ghiaccio', gen: 'm' },
      de: { t: 'das Eis', gen: 'n', nota: 'Sin plural en este sentido. Para pedir cubitos se dice Eiswürfel.' },
      ja: { t: '氷', lec: 'こおり', rom: 'kōri' },
      ko: { t: '얼음', rom: 'eoreum' },
      zh: { t: '冰', rom: 'bīng', alt: [{ t: '冰块', rom: 'bīngkuài', nota: 'cubitos de hielo' }] }
    },
    {
      id: 'limonada', nivel: 2, sentido: 'bebida de limón, no cualquier refresco',
      nota: 'En varios países la palabra parecida puede ser una bebida con gas; conviene mirar la carta o preguntar.',
      es: { t: 'la limonada', gen: 'f' },
      en: 'lemonade',
      fr: { t: 'la limonade', gen: 'f', nota: 'A menudo es una bebida de limón con gas. Para limón fresco exprimido se pide un citron pressé.', alt: [{ t: 'le citron pressé', gen: 'm', nota: 'limón exprimido con agua; el azúcar suele venir aparte' }] },
      it: { t: 'la limonata', gen: 'f', nota: 'Suele ser un refresco de limón con gas, embotellado.' },
      de: { t: 'die Zitronenlimonade', gen: 'f', pl: 'die Zitronenlimonaden', nota: 'Limonade a secas en Alemania puede ser cualquier refresco azucarado.', alt: [{ t: 'die Limonade', gen: 'f', pl: 'die Limonaden' }] },
      ja: { t: 'レモネード', rom: 'remonēdo' },
      ko: { t: '레모네이드', rom: 'remoneideu' },
      zh: { t: '柠檬水', rom: 'níngméngshuǐ', lit: 'agua de limón', nota: 'Puede ser simplemente agua con limón; no garantiza que lleve azúcar.' }
    },
    {
      id: 'te-helado', nivel: 2,
      es: { t: 'el té helado', gen: 'm' },
      en: 'iced tea',
      fr: { t: 'le thé glacé', gen: 'm' },
      it: { t: 'il tè freddo', gen: 'm' },
      de: { t: 'der Eistee', gen: 'm', pl: 'die Eistees', nota: 'En Alemania suele ser una bebida embotellada dulce, no té recién hecho con hielo.' },
      ja: { t: 'アイスティー', rom: 'aisutī' },
      ko: { t: '아이스티', rom: 'aiseuti' },
      zh: { t: '冰茶', rom: 'bīngchá', lit: 'té helado' }
    },
    {
      id: 'batido', nivel: 2, sentido: 'de leche, tipo milkshake',
      nota: 'Si en español piensas en un batido solo de fruta, el equivalente puede ser smoothie o licuado, no milkshake.',
      es: { t: 'el batido', gen: 'm' },
      en: 'milkshake',
      fr: { t: 'le milk-shake', gen: 'm', alt: [{ t: 'le shake', gen: 'm', nota: 'más corto y comercial' }] },
      it: { t: 'il milkshake', gen: 'm', alt: [{ t: 'il frullato', gen: 'm', nota: 'batido de fruta o leche, más amplio' }] },
      de: { t: 'der Milchshake', gen: 'm', pl: 'die Milchshakes', alt: [{ t: 'der Shake', gen: 'm', pl: 'die Shakes' }] },
      ja: { t: 'ミルクシェイク', rom: 'miruku sheiku', alt: [{ t: 'シェイク', rom: 'sheiku' }] },
      ko: { t: '밀크셰이크', rom: 'milkeusyeikeu' },
      zh: { t: '奶昔', rom: 'nǎixī', lit: 'leche + «shake» fonético' }
    },
    {
      id: 'descafeinado', nivel: 2, sentido: 'el café descafeinado',
      es: { t: 'el descafeinado', gen: 'm' },
      en: { t: 'decaf', nota: 'Lo que se pide de verdad: a decaf coffee. La palabra completa decaffeinated se entiende pero no se oye.' },
      fr: { t: 'le déca', gen: 'm', nota: 'Así se pide: un déca. La forma completa es le décaféiné.' },
      it: { t: 'il decaffeinato', gen: 'm', nota: 'En el bar basta con pedir un deca.' },
      de: { t: 'der koffeinfreie Kaffee', gen: 'm', sinpl: true, nota: 'Al pedir basta: einen Kaffee, koffeinfrei. En cartas y cafeterías aparece entkoffeiniert.' },
      ja: { t: 'カフェインレス', rom: 'kafeinresu', lit: 'sin cafeína', nota: 'Es el término de las cafeterías japonesas.', alt: [{ t: 'デカフェ', rom: 'dekafe', nota: 'préstamo del inglés decaf, cada vez más visto' }] },
      ko: { t: '디카페인', rom: 'dikapein', nota: 'Préstamo del inglés decaf: 디카페인 커피 es lo que se pide.' },
      zh: { t: '低因咖啡', rom: 'dīyīn kāfēi', lit: 'café bajo en cafeína', nota: 'El término de las cafeterías en China; la forma literal 无咖啡因 se entiende pero no es lo que ponen los menús.' }
    },
    {
      id: 'bebida-de-arroz', nivel: 2, grupo: 'Más bebidas', sentido: 'bebidas locales de arroz: sake / soju / baijiu',
      nota: 'Concepto comparativo: cada cultura de Asia oriental tiene su alcohol de cereal local y no se llaman igual. En Europa no existe tradición de alcohol de arroz, así que solo hay préstamos del japonés.',
      es: { t: 'el sake', gen: 'm', aprox: true, nota: 'En español solo existe el préstamo japonés; no hay alcohol de arroz europeo.' },
      en: { t: 'sake', aprox: true, pron: 'sáki', nota: 'Préstamo japonés; en EE. UU. se asocia a los restaurantes japoneses.' },
      fr: { t: 'le saké', gen: 'm', aprox: true, nota: 'Préstamo del japonés; en Francia se conoce sobre todo por los restaurantes japoneses.' },
      it: { t: 'il sake', gen: 'm', aprox: true, nota: 'Préstamo del japonés, invariable en plural: i sake.' },
      de: { t: 'der Sake', gen: 'm', aprox: true, sinpl: true, nota: 'Préstamo del japonés; se usa sobre todo en restaurantes japoneses. Sin plural real.' },
      ja: { t: '日本酒', lec: 'にほんしゅ', rom: 'nihonshu', lit: 'alcohol de Japón', nota: 'Esto es lo que fuera de Japón llaman "sake". Ojo: en Japón, 酒 (sake) a secas es cualquier bebida alcohólica.', alt: [{ t: '酒', lec: 'さけ', rom: 'sake', nota: 'en Japón: alcohol en general' }] },
      ko: { t: '소주', rom: 'soju', aprox: true, nota: 'El alcohol nacional de Corea: destilado, no fermentado como el sake. El fermentado de arroz, el más parecido por método, es el makgeolli.', alt: [{ t: '막걸리', rom: 'makgeolli', nota: 'vino de arroz turbio, fermentado' }] },
      zh: { t: '白酒', rom: 'báijiǔ', lit: 'alcohol blanco', aprox: true, nota: 'El alcohol nacional de China: destilado de sorgo o cereales, mucho más fuerte que el sake. El vino de arroz fermentado es 米酒.', alt: [{ t: '米酒', rom: 'mǐjiǔ', nota: 'vino de arroz fermentado, el más parecido al sake por método' }] }
    },
    {
      id: 'cocktail', nivel: 2, grupo: 'Más bebidas',
      es: { t: 'el cóctel', gen: 'm' },
      en: 'cocktail',
      fr: { t: 'le cocktail', gen: 'm' },
      it: { t: 'il cocktail', gen: 'm', nota: 'Invariable en plural: i cocktail.' },
      de: { t: 'der Cocktail', gen: 'm', pl: 'die Cocktails' },
      ja: { t: 'カクテル', rom: 'kakuteru' },
      ko: { t: '칵테일', rom: 'kakteil' },
      zh: { t: '鸡尾酒', rom: 'jīwěijiǔ', lit: 'alcohol cola de gallo' }
    },
    {
      id: 'chupito', nivel: 2, grupo: 'Más bebidas',
      nota: 'En Asia oriental los vasitos pequeños se beben sobre todo en grupo y con brindis: en China 干杯 (gānbēi) y en Corea 원샷 (wonsyat) es vaciar el vaso de un trago.',
      es: { t: 'el chupito', gen: 'm' },
      en: 'shot',
      fr: { t: 'le shot', gen: 'm', nota: 'Préstamo inglés asentado.', alt: [{ t: 'le shooter', gen: 'm', nota: 'en bares y discotecas' }] },
      it: { t: 'lo shot', gen: 'm', alt: [{ t: 'il cicchetto', gen: 'm', nota: 'la palabra italiana, sobre todo en el norte' }] },
      de: { t: 'der Kurze', gen: 'm', pl: 'die Kurzen', nota: 'Así se pide: einen Kurzen. Es un adjetivo sustantivado y se flexiona como tal.', alt: [{ t: 'der Shot', gen: 'm', pl: 'die Shots', nota: 'el préstamo, en discotecas' }] },
      ja: { t: 'ショット', rom: 'shotto', nota: 'En los bares: テキーラショット (shot de tequila). La cultura del trago rápido es menos central que en España.' },
      ko: { t: '샷', rom: 'syat', nota: 'En bares y clubs. El vaso de soju (소주잔) ya tiene tamaño de chupito; ante una persona mayor se bebe girando la cara.' },
      zh: { t: '子弹杯', rom: 'zǐdànbēi', lit: 'vaso bala', aprox: true, nota: 'Es el nombre del vaso de chupito; en los bares se suele decir "shot" en inglés. El baijiu se bebe en vasitos durante la comida, a menudo de un trago al brindar (干杯).' }
    },
    {
      id: 'zumo-de-naranja', nivel: 2, grupo: 'Más bebidas',
      es: { t: 'el zumo de naranja', gen: 'm' },
      en: 'orange juice',
      fr: { t: "le jus d'orange", gen: 'm' },
      it: { t: "il succo d'arancia", gen: 'm', nota: 'En el bar, el recién exprimido es la spremuta.', alt: [{ t: "la spremuta d'arancia", gen: 'f', nota: 'el zumo recién exprimido' }] },
      de: { t: 'der Orangensaft', gen: 'm', pl: 'die Orangensäfte', alt: [{ t: 'der O-Saft', gen: 'm', reg: 'informal', nota: 'el recorte muy dicho' }] },
      ja: { t: 'オレンジジュース', rom: 'orenji jūsu' },
      ko: { t: '오렌지 주스', rom: 'orenji juseu' },
      zh: { t: '橙汁', rom: 'chéngzhī' }
    },
    {
      id: 'cafe-con-leche', nivel: 2, grupo: 'Más bebidas',
      nota: 'El café con leche de cada país no es el mismo: cambia el café base (espresso o filtro), la proporción de leche y hasta la hora a la que se toma.',
      es: { t: 'el café con leche', gen: 'm' },
      en: { t: 'latte', nota: 'En las cafeterías de EE. UU. el café con leche es el latte italiano. En casa: coffee with milk.', alt: [{ t: 'coffee with milk', nota: 'el casero, con café de filtro' }] },
      fr: { t: 'le café au lait', gen: 'm', nota: 'El de casa y del desayuno, en tazón. En cafetería, el equivalente moderno es el latte.', alt: [{ t: 'le café crème', gen: 'm', nota: 'espresso con leche espumada: lo que se pide en el bar' }] },
      it: { t: 'il caffè latte', gen: 'm', nota: 'Es bebida de casa y de la colazione. En el bar se pide cappuccino o latte macchiato; y si pides "un latte" a secas, te traen leche sola.', alt: [{ t: 'il cappuccino', gen: 'm', nota: 'lo que se pide en el bar; tradicionalmente solo por la mañana' }] },
      de: { t: 'der Milchkaffee', gen: 'm', pl: 'die Milchkaffees', nota: 'El tradicional, con café de filtro.', alt: [{ t: 'der Latte Macchiato', gen: 'm', pl: 'die Latte Macchiatos', nota: 'el de cafetería, en vaso alto' }] },
      ja: { t: 'カフェラテ', rom: 'kafe rate', alt: [{ t: 'カフェオレ', rom: 'kafe ore', nota: 'con café de filtro, más casero' }] },
      ko: { t: '카페라떼', rom: 'kaperatte', alt: [{ t: '라떼', rom: 'ratte', nota: 'el recorte habitual al pedir' }] },
      zh: { t: '拿铁', rom: 'nátiě', nota: 'Transliteración pura de "latte": los caracteres (coger + hierro) solo aportan el sonido. Es el nombre del menú en China.' }
    },
    {
      id: 'cafe-solo', nivel: 2, grupo: 'Más bebidas', sentido: 'café solo/expreso',
      es: { t: 'el café solo', gen: 'm' },
      en: { t: 'espresso', alt: [{ t: 'black coffee', nota: 'café negro de filtro, sin leche' }] },
      fr: { t: "l'expresso", gen: 'm', nota: 'También escrito espresso. En el bar ni hace falta: un café es por defecto un espresso.', alt: [{ t: 'le café noir', gen: 'm', nota: 'sin leche, cualquier método' }] },
      it: { t: 'il caffè', gen: 'm', nota: 'En Italia no se pide "café solo": el caffè ya es el espresso. Largo: caffè lungo o americano.' },
      de: { t: 'der Espresso', gen: 'm', pl: 'die Espressos', nota: 'En Alemania el café por defecto es de filtro; el espresso se pide por su nombre.', alt: [{ t: 'der schwarze Kaffee', gen: 'm', sinpl: true, nota: 'café negro de filtro' }] },
      ja: { t: 'エスプレッソ', rom: 'esupuresso', alt: [{ t: 'ブラックコーヒー', rom: 'burakku kōhī', nota: 'café negro sin leche, de cualquier método' }] },
      ko: { t: '에스프레소', rom: 'eseupeureso', nota: 'En Corea el rey es el americano: el espresso diluido en agua, no el solo.', alt: [{ t: '아메리카노', rom: 'amerikano', nota: 'espresso diluido: lo que se pide de verdad' }] },
      zh: { t: '浓缩咖啡', rom: 'nóngsuō kāfēi', lit: 'café concentrado', nota: 'El nombre del espresso en las cartas chinas.' }
    }
  ]
});
