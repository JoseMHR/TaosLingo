/* Vocabulario · Envases, cantidades y porciones */
LINGO.tema('envases', {
  claves: {
    zh: 'Las cantidades llevan clasificador: 一杯水 (un vaso de agua), 一块蛋糕 (un trozo de tarta), 一片面包 (una rebanada de pan). El envase o la forma manda.',
    ja: 'Japón cuenta con contadores que cambian de sonido: 一杯 es いっぱい (ippai), pero 三杯 es さんばい (sanbai).',
    ko: 'En coreano el orden es sustantivo + número nativo + contador: 물 한 잔, literalmente «agua un vaso».',
    de: 'En alemán el «de» desaparece muchas veces: ein Glas Wasser, eine Dose Thunfisch, ein Stück Kuchen.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'vaso-de', nivel: 1, grupo: 'Envases y porciones', sentido: 'un vaso de agua o vino',
      ver: ['que-es-un-clasificador'],
      es: { t: 'un vaso de', gen: 'm', ej: 'Un vaso de agua, por favor.' },
      en: { t: 'a glass of', ej: 'A glass of water, please.' },
      fr: { t: 'un verre de', gen: 'm', ej: 'Un verre de vin, s\'il vous plaît.' },
      it: { t: 'un bicchiere di', gen: 'm', ej: 'Un bicchiere di vino rosso, per favore.' },
      de: { t: 'ein Glas', gen: 'n', pl: 'die Gläser', ej: 'Ein Glas Wasser, bitte.', nota: 'Sin von: ein Glas Wasser, ein Glas Wein. La sustancia va sin artículo.' },
      ja: { t: '一杯', lec: 'いっぱい', rom: 'ippai', lit: 'un vaso/copa', ej: '水を一杯ください。', ejrom: 'mizu o ippai kudasai', nota: 'El contador de bebidas es 杯: 一杯 (ippai), 二杯 (nihai), 三杯 (sanbai). Para pedir: 水を一杯.' },
      ko: { t: '한 잔', rom: 'han jan', lit: 'un vaso/copa', ej: '물 한 잔 주세요.', ejrom: 'mul han jan juseyo', nota: 'El sustantivo va delante: 물 한 잔, un vaso de agua.' },
      zh: { t: '一杯', rom: 'yìbēi', lit: 'un vaso/taza', ej: '请给我一杯水。', ejrom: 'qǐng gěi wǒ yì bēi shuǐ', nota: '杯 es a la vez vaso/taza y clasificador: 一杯水, un vaso de agua.' }
    },
    {
      id: 'medio', nivel: 1, grupo: 'Envases y porciones', sentido: 'medio kilo o media docena',
      es: { t: 'medio', ej: 'Medio kilo de tomates, por favor.', nota: 'Concuerda con el sustantivo: medio kilo, media docena. No lleva «de» delante de la unidad.', alt: [{ t: 'media', nota: 'femenino: media docena' }] },
      en: { t: 'half a', ej: 'Half a kilo of tomatoes, please.', nota: 'half a kilo, half a dozen. En EE. UU. también se oye a half dozen.' },
      fr: { t: 'demi', ej: 'Un demi-kilo de tomates, s\'il vous plaît.', nota: 'Delante del nombre suele ir con guion y sin concordar: un demi-kilo, une demi-douzaine.', alt: [{ t: 'la moitié de', gen: 'f', nota: 'la mitad de una cantidad concreta' }] },
      it: { t: 'mezzo', ej: 'Mezzo chilo di pomodori, per favore.', nota: 'Concuerda: mezzo chilo, mezza dozzina.', alt: [{ t: 'mezza', nota: 'femenino' }] },
      de: { t: 'halb', ej: 'Ein halbes Kilo Tomaten, bitte.', nota: 'Se flexiona: ein halbes Kilo, eine halbe Dose, ein halbes Dutzend.' },
      ja: { t: '半', lec: 'はん', rom: 'han', ej: 'トマトを半キロください。', ejrom: 'tomato o hankiro kudasai', nota: 'Prefijo de «medio»: 半キロ (hankiro), medio kilo. En la compra real suele ser más natural decir 500グラム.' },
      ko: { t: '반', rom: 'ban', ej: '토마토 반 킬로 주세요.', ejrom: 'tomato ban killo juseyo', nota: 'Delante de la unidad: 반 킬로, medio kilo. En la compra también se dice 500그램.' },
      zh: { t: '半', rom: 'bàn', ej: '我要半公斤西红柿。', ejrom: 'wǒ yào bàn gōngjīn xīhóngshì', nota: 'Delante de la unidad o clasificador: 半公斤, medio kilo; 半打, media docena.' }
    },
    {
      id: 'lata', nivel: 1, grupo: 'Envases y porciones',
      es: { t: 'la lata', gen: 'f', ej: 'Necesito una lata de tomate.' },
      en: { t: 'can', zona: 'EE. UU.', ej: 'I need a can of tomatoes.', alt: [{ t: 'tin', zona: 'Reino Unido', nota: 'sobre todo para comida enlatada' }] },
      fr: { t: 'la boîte', gen: 'f', ej: 'Il me faut une boîte de tomates.', nota: 'En contexto de comida, une boîte de thon es una lata de atún. La lata de bebida es la canette.', alt: [{ t: 'la canette', gen: 'f', nota: 'lata de bebida' }] },
      it: { t: 'la lattina', gen: 'f', ej: 'Prendo una lattina di birra.', nota: 'La lata de bebida; la de conserva es la scatoletta o la scatola.', alt: [{ t: 'la scatoletta', gen: 'f', nota: 'lata de conserva: una scatoletta di tonno' }] },
      de: { t: 'die Dose', gen: 'f', pl: 'die Dosen', ej: 'Ich brauche eine Dose Tomaten.', alt: [{ t: 'die Getränkedose', gen: 'f', pl: 'die Getränkedosen', nota: 'lata de bebida' }] },
      ja: { t: '一缶', lec: 'いっかん', rom: 'ikkan', lit: 'una lata', ej: 'ビールを一缶ください。', ejrom: 'bīru o ikkan kudasai', nota: '缶 es la lata y también el contador: 缶ビール, cerveza de lata; 一缶, una lata.' },
      ko: { t: '한 캔', rom: 'han kaen', lit: 'una lata', ej: '참치 한 캔 주세요.', ejrom: 'chamchi han kaen juseyo', nota: 'El sustantivo va delante: 참치 한 캔, una lata de atún.' },
      zh: { t: '一罐', rom: 'yíguàn', lit: 'una lata/tarro', ej: '我要一罐可乐。', ejrom: 'wǒ yào yí guàn kělè', nota: 'Para refrescos y cerveza es muy habitual el clasificador 听: 一听可乐, una lata de cola.', alt: [{ t: '一听', rom: 'yìtīng', nota: 'una lata de bebida' }] }
    },
    {
      id: 'paquete', nivel: 1, grupo: 'Envases y porciones',
      es: { t: 'el paquete', gen: 'm', ej: 'Compré un paquete de galletas.' },
      en: { t: 'package', zona: 'EE. UU.', ej: 'I bought a package of cookies.', alt: [{ t: 'packet', zona: 'Reino Unido' }, { t: 'pack', nota: 'paquete pequeño o unidad comercial' }] },
      fr: { t: 'le paquet', gen: 'm', ej: 'J\'ai acheté un paquet de biscuits.' },
      it: { t: 'il pacchetto', gen: 'm', ej: 'Ho comprato un pacchetto di caramelle.', alt: [{ t: 'la confezione', gen: 'f', nota: 'el envase comercial: una confezione di biscotti' }] },
      de: { t: 'die Packung', gen: 'f', pl: 'die Packungen', ej: 'Ich habe eine Packung Kekse gekauft.', nota: 'Das Paket es sobre todo el paquete postal; die Packung es el envase de compra.', alt: [{ t: 'das Päckchen', gen: 'n', pl: 'die Päckchen', nota: 'paquetito o sobre pequeño' }] },
      ja: { t: '1パック', rom: 'ippakku', lit: 'un pack', aprox: true, ej: '卵を1パック買いました。', ejrom: 'tamago o ippakku kaimashita', nota: 'No hay una palabra única para todo paquete: 袋 (fukuro) es bolsa, 箱 (hako) caja y パック el envase plástico o unidad comercial.', alt: [{ t: '一袋', lec: 'ひとふくろ', rom: 'hitofukuro', nota: 'una bolsa/paquete flexible' }] },
      ko: { t: '한 팩', rom: 'han paek', lit: 'un pack', aprox: true, ej: '우유 한 팩 샀어요.', ejrom: 'uyu han paek sasseoyo', nota: 'Se usa para muchos envases rígidos o unidades comerciales; para bolsas de aperitivos o ramén es 한 봉지.', alt: [{ t: '한 봉지', rom: 'han bongji', nota: 'una bolsa/paquete flexible' }] },
      zh: { t: '一包', rom: 'yìbāo', lit: 'un paquete', ej: '我买了一包饼干。', ejrom: 'wǒ mǎi le yì bāo bǐnggān', nota: '包 es el clasificador de paquetes: 一包饼干, un paquete de galletas.' }
    },
    {
      id: 'docena', nivel: 2, grupo: 'Envases y porciones',
      es: { t: 'la docena', gen: 'f' },
      en: 'dozen',
      fr: { t: 'la douzaine', gen: 'f' },
      it: { t: 'la dozzina', gen: 'f' },
      de: { t: 'das Dutzend', gen: 'n', pl: 'die Dutzende' },
      ja: { t: 'ダース', rom: 'dāsu', nota: 'Existe como unidad importada, pero en la compra cotidiana se suele decir directamente 12個 (jūniko), doce unidades.' },
      ko: { t: '다스', rom: 'daseu', nota: 'Préstamo vía japonés; se oye para lápices o huevos (연필 한 다스), pero lo habitual es contar las unidades: 12개.' },
      zh: { t: '一打', rom: 'yìdá', nota: '打 se lee aquí dá, no dǎ. Una docena de huevos es 一打鸡蛋.' }
    },
    {
      id: 'cuarto-cantidad', nivel: 2, grupo: 'Envases y porciones', sentido: 'un cuarto de kilo',
      es: { t: 'un cuarto de', gen: 'm', nota: 'En la compra española un cuarto a secas puede significar un cuarto de kilo: un cuarto de jamón.' },
      en: { t: 'a quarter of', nota: 'Gramaticalmente correcto, aunque en EE. UU. se suele decir el peso exacto o half a pound según el producto.' },
      fr: { t: 'un quart de', gen: 'm' },
      it: { t: 'un quarto di', gen: 'm' },
      de: { t: 'ein Viertel', gen: 'n', pl: 'die Viertel', nota: 'Ein Viertel Kilo es posible; en la compra también se dice 250 Gramm.' },
      ja: { t: '四分の一', lec: 'よんぶんのいち', rom: 'yonbun no ichi', aprox: true, nota: 'Es la fracción matemática. En una tienda japonesa lo natural es pedir 250グラム, no «un cuarto de kilo».' },
      ko: { t: '4분의 1', rom: 'sabunui il', aprox: true, nota: 'Es la fracción matemática. Para comprar lo natural es 250그램.' },
      zh: { t: '四分之一', rom: 'sì fēn zhī yī', aprox: true, nota: 'Es la fracción matemática. Un cuarto de kilo son 250克; curiosamente también es 半斤, medio jin de 500 g.' }
    },
    {
      id: 'trozo', nivel: 2, grupo: 'Envases y porciones',
      ver: ['que-es-un-clasificador'],
      es: { t: 'el trozo', gen: 'm', alt: [{ t: 'el pedazo', gen: 'm' }] },
      en: { t: 'piece', alt: [{ t: 'chunk', nota: 'trozo grueso o irregular' }] },
      fr: { t: 'le morceau', gen: 'm' },
      it: { t: 'il pezzo', gen: 'm' },
      de: { t: 'das Stück', gen: 'n', pl: 'die Stücke' },
      ja: { t: '一切れ', lec: 'ひときれ', rom: 'hitokire', lit: 'un corte/pedazo', nota: '切れ cuenta pedazos cortados de carne, pescado, pan o tarta. Si es una loncha fina y uniforme, mira 一枚 en rebanada.', alt: [{ t: 'ひとかけら', rom: 'hitokakera', nota: 'un trocito o fragmento' }] },
      ko: { t: '한 조각', rom: 'han jogak', lit: 'un pedazo', nota: 'El sustantivo va delante: 고기 한 조각, un trozo de carne. Para carne o pescado en piezas de cocina también se usa 한 점.', alt: [{ t: '한 점', rom: 'han jeom', nota: 'una pieza de carne, pescado o similar' }] },
      zh: { t: '一块', rom: 'yíkuài', lit: 'un pedazo', nota: '块 es el clasificador de trozos o piezas irregulares: 一块蛋糕, un trozo de tarta; 一块牛肉, un trozo de ternera.' }
    },
    {
      id: 'rebanada', nivel: 2, grupo: 'Envases y porciones',
      ver: ['que-es-un-clasificador'],
      es: { t: 'la rebanada', gen: 'f', nota: 'Sobre todo de pan. Para jamón o embutido en España se dice muchas veces loncha.', alt: [{ t: 'la loncha', gen: 'f', nota: 'loncha fina de embutido o queso' }] },
      en: 'slice',
      fr: { t: 'la tranche', gen: 'f' },
      it: { t: 'la fetta', gen: 'f' },
      de: { t: 'die Scheibe', gen: 'f', pl: 'die Scheiben' },
      ja: { t: '一枚', lec: 'いちまい', rom: 'ichimai', lit: 'una pieza plana', nota: '枚 cuenta cosas finas y planas: pan de molde, jamón, queso. Un pedazo más grueso o cortado a cuchillo puede ser 一切れ.', alt: [{ t: '一切れ', lec: 'ひときれ', rom: 'hitokire', nota: 'pedazo cortado, a menudo más grueso' }] },
      ko: { t: '한 장', rom: 'han jang', lit: 'una pieza plana', nota: '장 cuenta cosas finas y planas; para pan de molde puede decirse 식빵 한 장. Para pizza, tarta o trozo partido se usa 한 조각.', alt: [{ t: '한 조각', rom: 'han jogak', nota: 'un trozo o porción cortada' }] },
      zh: { t: '一片', rom: 'yípiàn', lit: 'una pieza fina/plana', nota: '片 es el clasificador de rebanadas y cosas finas: 一片面包, una rebanada de pan.' }
    },
    {
      id: 'cucharada', nivel: 2, grupo: 'Envases y porciones',
      es: { t: 'la cucharada', gen: 'f' },
      en: { t: 'spoonful', alt: [{ t: 'tablespoon', nota: 'medida de receta, unos 15 ml' }, { t: 'teaspoon', nota: 'cucharadita, unos 5 ml' }] },
      fr: { t: 'la cuillerée', gen: 'f', alt: [{ t: 'la cuillère à soupe', gen: 'f', nota: 'la medida de receta' }, { t: 'la cuillère à café', gen: 'f', nota: 'la cucharadita' }] },
      it: { t: 'il cucchiaio', gen: 'm', nota: 'En recetas un cucchiaio suele ser la cucharada grande; un cucchiaino es la cucharadita.', alt: [{ t: 'la cucchiaiata', gen: 'f', nota: 'la cantidad que cabe en la cuchara' }] },
      de: { t: 'der Esslöffel', gen: 'm', pl: 'die Esslöffel', nota: 'Medida de receta; se abrevia EL. La cucharadita es der Teelöffel (TL).', alt: [{ t: 'der Teelöffel', gen: 'm', pl: 'die Teelöffel', nota: 'cucharadita' }] },
      ja: { t: '大さじ', lec: 'おおさじ', rom: 'ōsaji', nota: 'En recetas japonesas 大さじ1 es una cucharada grande de unos 15 ml; 小さじ es la cucharadita de unos 5 ml.', alt: [{ t: '小さじ', lec: 'こさじ', rom: 'kosaji', nota: 'cucharadita' }] },
      ko: { t: '큰술', rom: 'keunsul', lit: 'cuchara grande', nota: 'Medida de receta equivalente a la cucharada grande. La cucharadita es 작은술.', alt: [{ t: '작은술', rom: 'jageunsul', nota: 'cucharadita' }] },
      zh: { t: '一汤匙', rom: 'yì tāngchí', lit: 'una cuchara sopera', nota: 'En recetas también verás 一大勺. La cucharadita es 一茶匙.', alt: [{ t: '一茶匙', rom: 'yì cháchí', nota: 'una cucharadita' }] }
    },
    {
      id: 'racion-porcion', nivel: 2, grupo: 'Envases y porciones', sentido: 'una ración de jamón',
      nota: 'La ración española suele ponerse al centro para compartir y no equivale exactamente a una porción individual.',
      es: { t: 'la ración', gen: 'f' },
      en: { t: 'portion', aprox: true, nota: 'Traducción funcional, pero no transmite el uso español de pedirla para compartir.', alt: [{ t: 'sharing plate', nota: 'si está pensada para compartir' }] },
      fr: { t: 'la portion', gen: 'f', aprox: true, nota: 'Traducción funcional; no transmite la cultura de compartir de la ración española.' },
      it: { t: 'la porzione', gen: 'f', aprox: true, nota: 'Traducción funcional; no implica el formato de bar español.' },
      de: { t: 'die Portion', gen: 'f', pl: 'die Portionen', aprox: true, nota: 'Traducción funcional; no implica que se comparta.' },
      ja: { t: '一人前', lec: 'ひとりまえ', rom: 'hitorimae', lit: 'para una persona', aprox: true, nota: 'Mide una porción individual; una ración española de jamón puede ser para varios. Para pedir un plato concreto también basta 一皿 (hitosara).' },
      ko: { t: '1인분', rom: 'irinbun', lit: 'para una persona', aprox: true, nota: 'Mide una porción individual; en Corea muchos platos se piden por número de comensales.' },
      zh: { t: '一份菜', rom: 'yí fèn cài', lit: 'una porción de plato', aprox: true, nota: '份 es el clasificador de porciones. Para jamón concreto sería 一份火腿, pero sin la connotación española de ración para picar.' }
    }
  ]
});
