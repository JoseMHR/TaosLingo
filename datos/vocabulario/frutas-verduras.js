/* Vocabulario · Frutas y verduras
   Amplía el tema comida: manzana, plátano, naranja, limón, uvas, fresa, tomate,
   patata, cebolla y zanahoria ya están allí y no se repiten aquí. */
LINGO.tema('frutas-verduras', {
  claves: {
    fr: 'Ojo con los géneros: l\'ananas y le pamplemousse son masculinos; la pastèque y la courgette, femeninos. Les épinards y les haricots verts se usan en plural.',
    de: 'Aprende cada sustantivo con artículo y plural: die Ananas y die Zucchini no cambian en plural; Knoblauch, Mais y Spinat funcionan como incontables.',
    ja: '梅 (ume) no es la ciruela occidental: es la ciruela japonesa o albaricoque japonés; la ciruela de comer fresca es すもも. ピーマン es el pimiento verde y パプリカ el rojo o amarillo.',
    ko: '배 (bae) significa pera, barriga y barco: el contexto manda. 상추 es la lechuga de hoja para envolver; la iceberg occidental es 양상추.',
    zh: 'Muchas frutas llevan 子 (-zi) sin significado propio: 桃子, 李子, 橘子. 西 ("oeste") marca varias llegadas históricas: 西瓜 sandía, 西兰花 brócoli.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'pera', nivel: 2, grupo: 'Frutas',
      es: { t: 'la pera', gen: 'f' },
      en: 'pear',
      fr: { t: 'la poire', gen: 'f' },
      it: { t: 'la pera', gen: 'f' },
      de: { t: 'die Birne', gen: 'f', pl: 'die Birnen' },
      ja: { t: '梨', lec: 'なし', rom: 'nashi', nota: 'En Japón suele ser la pera asiática, crujiente como una manzana. La pera occidental es 洋梨 (yōnashi).' },
      ko: { t: '배', rom: 'bae', nota: 'También significa "barriga" y "barco": el contexto decide.' },
      zh: { t: '梨', rom: 'lí', alt: [{ t: '梨子', rom: 'lízi', nota: 'forma muy habitual en la conversación' }] }
    },
    {
      id: 'melocoton', nivel: 2, grupo: 'Frutas',
      es: { t: 'el melocotón', gen: 'm' },
      en: 'peach',
      fr: { t: 'la pêche', gen: 'f' },
      it: { t: 'la pesca', gen: 'f', nota: 'La misma palabra significa también "pesca" como actividad.' },
      de: { t: 'der Pfirsich', gen: 'm', pl: 'die Pfirsiche' },
      ja: { t: '桃', lec: 'もも', rom: 'momo' },
      ko: { t: '복숭아', rom: 'boksunga' },
      zh: { t: '桃子', rom: 'táozi' }
    },
    {
      id: 'pina', nivel: 2, grupo: 'Frutas',
      es: { t: 'la piña', gen: 'f', alt: [{ t: 'el ananá', gen: 'm', zona: 'Río de la Plata' }] },
      en: 'pineapple',
      fr: { t: 'l\'ananas', gen: 'm', nota: 'Ojo al género: masculino.' },
      it: { t: 'l\'ananas', gen: 'm', nota: 'Invariable en plural: gli ananas.' },
      de: { t: 'die Ananas', gen: 'f', pl: 'die Ananas', nota: 'El plural más habitual es igual que el singular; die Ananasse es raro.' },
      ja: { t: 'パイナップル', rom: 'painappuru', alt: [{ t: 'パイン', rom: 'pain', reg: 'informal' }] },
      ko: { t: '파인애플', rom: 'painaepeul' },
      zh: { t: '菠萝', rom: 'bōluó', alt: [{ t: '凤梨', rom: 'fènglí', zona: 'Taiwán' }] }
    },
    {
      id: 'melon', nivel: 2, grupo: 'Frutas',
      es: { t: 'el melón', gen: 'm' },
      en: 'melon',
      fr: { t: 'le melon', gen: 'm' },
      it: { t: 'il melone', gen: 'm' },
      de: { t: 'die Melone', gen: 'f', pl: 'die Melonen' },
      ja: { t: 'メロン', rom: 'meron', nota: 'Los melones de regalo japoneses pueden ser carísimos: son fruta de lujo, no solo de merienda.' },
      ko: { t: '멜론', rom: 'mellon' },
      zh: { t: '甜瓜', rom: 'tiánguā', lit: 'calabaza dulce', nota: 'Las variedades tienen nombre propio; el tipo cantalupo o Hami es 哈密瓜.', alt: [{ t: '哈密瓜', rom: 'hāmìguā', nota: 'melón tipo cantalupo/Hami' }] }
    },
    {
      id: 'sandia', nivel: 2, grupo: 'Frutas',
      es: { t: 'la sandía', gen: 'f' },
      en: 'watermelon',
      fr: { t: 'la pastèque', gen: 'f' },
      it: { t: 'l\'anguria', gen: 'f', alt: [{ t: 'il cocomero', gen: 'm', nota: 'muy habitual en el centro y el sur' }] },
      de: { t: 'die Wassermelone', gen: 'f', pl: 'die Wassermelonen', lit: 'melón de agua' },
      ja: { t: 'スイカ', rom: 'suika' },
      ko: { t: '수박', rom: 'subak' },
      zh: { t: '西瓜', rom: 'xīguā', lit: 'calabaza del oeste' }
    },
    {
      id: 'cereza', nivel: 2, grupo: 'Frutas',
      es: { t: 'la cereza', gen: 'f' },
      en: 'cherry',
      fr: { t: 'la cerise', gen: 'f' },
      it: { t: 'la ciliegia', gen: 'f' },
      de: { t: 'die Kirsche', gen: 'f', pl: 'die Kirschen' },
      ja: { t: 'さくらんぼ', rom: 'sakuranbo', nota: 'Se escribe casi siempre en hiragana; las escrituras con kanji (桜桃, 桜んぼ) son decorativas o raras.' },
      ko: { t: '체리', rom: 'cheri' },
      zh: { t: '樱桃', rom: 'yīngtáo' }
    },
    {
      id: 'mandarina', nivel: 2, grupo: 'Frutas',
      es: { t: 'la mandarina', gen: 'f' },
      en: { t: 'mandarin', alt: [{ t: 'tangerine', nota: 'Muy habitual en EE. UU.; la distinción exacta depende de la variedad.' }, { t: 'clementine', nota: 'la clementina, más pequeña y sin pepitas' }] },
      fr: { t: 'la mandarine', gen: 'f', alt: [{ t: 'la clémentine', gen: 'f', nota: 'la clementina' }] },
      it: { t: 'il mandarino', gen: 'm', alt: [{ t: 'la clementina', gen: 'f', nota: 'la clementina, más pequeña y sin pepitas' }] },
      de: { t: 'die Mandarine', gen: 'f', pl: 'die Mandarinen', alt: [{ t: 'die Clementine', gen: 'f', pl: 'die Clementinen', nota: 'la clementina' }] },
      ja: { t: 'みかん', rom: 'mikan', nota: 'La mandarina unshū es la fruta del invierno japonés, asociada al kotatsu.' },
      ko: { t: '귤', rom: 'gyul', nota: 'Muy asociada a la isla de Jeju.' },
      zh: { t: '橘子', rom: 'júzi' }
    },
    {
      id: 'mango', nivel: 2, grupo: 'Frutas',
      es: { t: 'el mango', gen: 'm' },
      en: 'mango',
      fr: { t: 'la mangue', gen: 'f', nota: 'Ojo al género: femenina.' },
      it: { t: 'il mango', gen: 'm' },
      de: { t: 'die Mango', gen: 'f', pl: 'die Mangos' },
      ja: { t: 'マンゴー', rom: 'mangō' },
      ko: { t: '망고', rom: 'manggo' },
      zh: { t: '芒果', rom: 'mángguǒ' }
    },
    {
      id: 'kiwi', nivel: 2, grupo: 'Frutas', sentido: 'la fruta',
      es: { t: 'el kiwi', gen: 'm' },
      en: { t: 'kiwi', alt: [{ t: 'kiwifruit', nota: 'Más claro fuera de contexto: kiwi también es el pájaro y el neozelandés.' }] },
      fr: { t: 'le kiwi', gen: 'm' },
      it: { t: 'il kiwi', gen: 'm' },
      de: { t: 'die Kiwi', gen: 'f', pl: 'die Kiwis' },
      ja: { t: 'キウイフルーツ', rom: 'kiuifurūtsu', alt: [{ t: 'キウイ', rom: 'kiui', nota: 'forma corta habitual' }] },
      ko: { t: '키위', rom: 'kiwi' },
      zh: { t: '猕猴桃', rom: 'míhóutáo', lit: 'melocotón del mono', alt: [{ t: '奇异果', rom: 'qíyìguǒ', nota: 'muy usado para el kiwi importado y en Taiwán' }] }
    },
    {
      id: 'pomelo', nivel: 2, grupo: 'Frutas',
      es: { t: 'el pomelo', gen: 'm' },
      en: 'grapefruit',
      fr: { t: 'le pamplemousse', gen: 'm', nota: 'Ojo al género: masculino.' },
      it: { t: 'il pompelmo', gen: 'm' },
      de: { t: 'die Grapefruit', gen: 'f', pl: 'die Grapefruits', alt: [{ t: 'die Pampelmuse', gen: 'f', pl: 'die Pampelmusen', nota: 'técnicamente el pomelo gigante; en algunas zonas se usa también para grapefruit' }] },
      ja: { t: 'グレープフルーツ', rom: 'gurēpufurūtsu' },
      ko: { t: '자몽', rom: 'jamong' },
      zh: { t: '葡萄柚', rom: 'pútaoyòu', lit: 'pomelo de uva', alt: [{ t: '西柚', rom: 'xīyòu', nota: 'forma corta habitual' }] }
    },
    {
      id: 'ciruela', nivel: 2, grupo: 'Frutas',
      nota: 'En japonés, 梅 (ume) no es esta fruta: es la ciruela japonesa o albaricoque japonés que se usa encurtida.',
      es: { t: 'la ciruela', gen: 'f' },
      en: 'plum',
      fr: { t: 'la prune', gen: 'f', nota: 'La ciruela pasa es le pruneau.' },
      it: { t: 'la prugna', gen: 'f', alt: [{ t: 'la susina', gen: 'f', nota: 'muy habitual; suele ser la ciruela fresca' }] },
      de: { t: 'die Pflaume', gen: 'f', pl: 'die Pflaumen' },
      ja: { t: 'すもも', rom: 'sumomo', nota: 'La ciruela fresca (variedad asiática); la ciruela pasa es プルーン. 梅 (ume) es otra fruta, la del famoso umeboshi.' },
      ko: { t: '자두', rom: 'jadu' },
      zh: { t: '李子', rom: 'lǐzi' }
    },
    {
      id: 'frambuesa', nivel: 3, grupo: 'Frutas',
      es: { t: 'la frambuesa', gen: 'f' },
      en: 'raspberry',
      fr: { t: 'la framboise', gen: 'f' },
      it: { t: 'il lampone', gen: 'm' },
      de: { t: 'die Himbeere', gen: 'f', pl: 'die Himbeeren' },
      ja: { t: 'ラズベリー', rom: 'razuberī' },
      ko: { t: '라즈베리', rom: 'rajeuberi' },
      zh: { t: '树莓', rom: 'shùméi', alt: [{ t: '覆盆子', rom: 'fùpénzǐ', nota: 'nombre más botánico o farmacéutico' }] }
    },
    {
      id: 'aguacate', nivel: 2, grupo: 'Frutas',
      nota: 'Botánicamente es una fruta, aunque en la cocina se use como verdura; por eso va con las frutas.',
      es: { t: 'el aguacate', gen: 'm', alt: [{ t: 'la palta', gen: 'f', zona: 'Sudamérica' }] },
      en: 'avocado',
      fr: { t: 'l\'avocat', gen: 'm' },
      it: { t: 'l\'avocado', gen: 'm', nota: 'Invariable en plural: gli avocado.' },
      de: { t: 'die Avocado', gen: 'f', pl: 'die Avocados' },
      ja: { t: 'アボカド', rom: 'abokado' },
      ko: { t: '아보카도', rom: 'abokado' },
      zh: { t: '牛油果', rom: 'niúyóuguǒ', lit: 'fruta de mantequilla', alt: [{ t: '酪梨', rom: 'luòlí', zona: 'Taiwán' }] }
    },
    {
      id: 'lechuga', nivel: 2, grupo: 'Verduras',
      es: { t: 'la lechuga', gen: 'f' },
      en: 'lettuce',
      fr: { t: 'la laitue', gen: 'f', alt: [{ t: 'la salade', gen: 'f', nota: 'también se usa para la lechuga, no solo para la ensalada' }] },
      it: { t: 'la lattuga', gen: 'f' },
      de: { t: 'der Kopfsalat', gen: 'm', pl: 'die Kopfsalate', lit: 'ensalada en cabeza', alt: [{ t: 'der Salat', gen: 'm', pl: 'die Salate', nota: 'también vale para lechuga y para ensalada' }] },
      ja: { t: 'レタス', rom: 'retasu' },
      ko: { t: '상추', rom: 'sangchu', nota: 'La lechuga coreana de hoja para envolver bocados. La iceberg occidental es 양상추 (yangsangchu).', alt: [{ t: '양상추', rom: 'yangsangchu', nota: 'lechuga occidental tipo iceberg' }] },
      zh: { t: '生菜', rom: 'shēngcài', lit: 'verdura cruda' }
    },
    {
      id: 'pepino', nivel: 2, grupo: 'Verduras',
      es: { t: 'el pepino', gen: 'm' },
      en: 'cucumber',
      fr: { t: 'le concombre', gen: 'm' },
      it: { t: 'il cetriolo', gen: 'm' },
      de: { t: 'die Gurke', gen: 'f', pl: 'die Gurken' },
      ja: { t: 'きゅうり', rom: 'kyūri', nota: 'El kanji 胡瓜 existe, pero en la compra se escribe casi siempre en hiragana.' },
      ko: { t: '오이', rom: 'oi' },
      zh: { t: '黄瓜', rom: 'huángguā', lit: 'calabaza amarilla' }
    },
    {
      id: 'pimiento', nivel: 2, grupo: 'Verduras', sentido: 'el pimiento dulce como verdura, no la pimienta molida',
      ver: ['pimienta'],
      es: { t: 'el pimiento', gen: 'm' },
      en: { t: 'bell pepper', alt: [{ t: 'pepper', nota: 'más corto si el contexto es de cocina' }, { t: 'capsicum', zona: 'Australia' }] },
      fr: { t: 'le poivron', gen: 'm', nota: 'No confundir con le poivre, la pimienta (la especia).' },
      it: { t: 'il peperone', gen: 'm', nota: 'No confundir con il pepe, la pimienta (la especia).' },
      de: { t: 'die Paprika', gen: 'f', pl: 'die Paprika', nota: 'El plural suele quedar igual; sin artículo también se oye Paprikas. La especia es der Paprika.' },
      ja: { t: 'ピーマン', rom: 'pīman', nota: 'Propiamente el pimiento verde. Los rojos y amarillos, más dulces, son パプリカ (papurika).', alt: [{ t: 'パプリカ', rom: 'papurika', nota: 'pimiento rojo o amarillo' }] },
      ko: { t: '피망', rom: 'pimang', nota: 'Propiamente el pimiento verde. Los rojos y amarillos son 파프리카 (papeurika).', alt: [{ t: '파프리카', rom: 'papeurika', nota: 'pimiento rojo o amarillo' }] },
      zh: { t: '甜椒', rom: 'tiánjiāo', lit: 'pimiento dulce', alt: [{ t: '青椒', rom: 'qīngjiāo', nota: 'el pimiento verde' }] }
    },
    {
      id: 'ajo', nivel: 2, grupo: 'Verduras',
      es: { t: 'el ajo', gen: 'm' },
      en: 'garlic',
      fr: { t: 'l\'ail', gen: 'm', nota: 'Su plural des ails se ve poco; se suele hablar de una gousse d\'ail para un diente.' },
      it: { t: 'l\'aglio', gen: 'm' },
      de: { t: 'der Knoblauch', gen: 'm', sinpl: true, nota: 'Incontable en uso normal; la unidad es die Knoblauchzehe, el diente.' },
      ja: { t: 'にんにく', rom: 'ninniku', nota: 'Se escribe sobre todo en hiragana; el kanji 大蒜 existe en rótulos formales.' },
      ko: { t: '마늘', rom: 'maneul', nota: 'Pieza básica de la cocina coreana: aparece crudo, asado y en casi todo adobo.' },
      zh: { t: '大蒜', rom: 'dàsuàn', alt: [{ t: '蒜头', rom: 'suàntóu', nota: 'la cabeza o el ajo como pieza' }] }
    },
    {
      id: 'champinon', nivel: 2, grupo: 'Verduras', sentido: 'el champiñón cultivado blanco',
      nota: 'No es cualquier seta: en varias lenguas se solapa la palabra general para seta con el nombre de esta especie cultivada.',
      es: { t: 'el champiñón', gen: 'm' },
      en: { t: 'button mushroom', alt: [{ t: 'mushroom', nota: 'en un supermercado, a menudo se entiende este tipo sin más precisión' }] },
      fr: { t: 'le champignon de Paris', gen: 'm', lit: 'seta de París', alt: [{ t: 'le champignon', gen: 'm', nota: 'también es la palabra general para seta' }] },
      it: { t: 'lo champignon', gen: 'm', nota: 'Como préstamo suele ser invariable: gli champignon. También se dice fungo prataiolo.', alt: [{ t: 'il fungo prataiolo', gen: 'm', nota: 'nombre italiano de la especie' }] },
      de: { t: 'der Champignon', gen: 'm', pl: 'die Champignons' },
      ja: { t: 'マッシュルーム', rom: 'masshurūmu', alt: [{ t: 'きのこ', rom: 'kinoko', nota: 'seta en general' }] },
      ko: { t: '양송이', rom: 'yangsongi', nota: 'El champiñón cultivado. 버섯 (beoseot) es seta en general.', alt: [{ t: '양송이버섯', rom: 'yangsongibeoseot', nota: 'forma explícita muy habitual' }] },
      zh: { t: '口蘑', rom: 'kǒumó', alt: [{ t: '蘑菇', rom: 'mógu', nota: 'seta en general; en la compra puede aludir al champiñón' }] }
    },
    {
      id: 'maiz', nivel: 2, grupo: 'Verduras',
      es: { t: 'el maíz', gen: 'm', alt: [{ t: 'el elote', gen: 'm', zona: 'México', nota: 'sobre todo la mazorca fresca' }, { t: 'el choclo', gen: 'm', zona: 'Sudamérica' }] },
      en: { t: 'corn', alt: [{ t: 'sweetcorn', zona: 'Reino Unido', nota: 'el maíz como verdura o grano comestible' }, { t: 'maize', zona: 'Reino Unido', nota: 'la planta o el cultivo; más técnico o agrícola' }] },
      fr: { t: 'le maïs', gen: 'm' },
      it: { t: 'il mais', gen: 'm', alt: [{ t: 'il granoturco', gen: 'm', nota: 'algo más tradicional' }] },
      de: { t: 'der Mais', gen: 'm', sinpl: true, nota: 'Incontable en uso normal; sin plural cotidiano.' },
      ja: { t: 'トウモロコシ', rom: 'tōmorokoshi', nota: 'Suele referirse al maíz dulce en mazorca; también se escribe とうもろこし.' },
      ko: { t: '옥수수', rom: 'oksusu' },
      zh: { t: '玉米', rom: 'yùmǐ', lit: 'arroz de jade' }
    },
    {
      id: 'calabacin', nivel: 2, grupo: 'Verduras',
      es: { t: 'el calabacín', gen: 'm' },
      en: { t: 'zucchini', alt: [{ t: 'courgette', zona: 'Reino Unido' }] },
      fr: { t: 'la courgette', gen: 'f' },
      it: { t: 'lo zucchino', gen: 'm', alt: [{ t: 'la zucchina', gen: 'f', nota: 'variante femenina igual de corriente' }] },
      de: { t: 'die Zucchini', gen: 'f', pl: 'die Zucchini', nota: 'El plural normalmente no cambia.' },
      ja: { t: 'ズッキーニ', rom: 'zukkīni' },
      ko: { t: '주키니', rom: 'jukini', nota: 'La variedad occidental. En la cocina coreana se usa mucho la parecida 애호박 (aehobak), más clara y tierna.', alt: [{ t: '애호박', rom: 'aehobak', nota: 'calabacín coreano, especie cercana pero no idéntica' }] },
      zh: { t: '西葫芦', rom: 'xīhúlu', nota: 'Cubre el calabacín y variedades chinas muy parecidas.' }
    },
    {
      id: 'berenjena', nivel: 2, grupo: 'Verduras',
      es: { t: 'la berenjena', gen: 'f' },
      en: { t: 'eggplant', alt: [{ t: 'aubergine', zona: 'Reino Unido' }] },
      fr: { t: 'l\'aubergine', gen: 'f' },
      it: { t: 'la melanzana', gen: 'f' },
      de: { t: 'die Aubergine', gen: 'f', pl: 'die Auberginen' },
      ja: { t: 'なす', rom: 'nasu', nota: 'El kanji es 茄子, pero la forma en hiragana es muy normal en tiendas y recetas.' },
      ko: { t: '가지', rom: 'gaji' },
      zh: { t: '茄子', rom: 'qiézi' }
    },
    {
      id: 'guisantes', nivel: 2, grupo: 'Verduras',
      es: { t: 'los guisantes', gen: 'm', nota: 'Se suele comer en plural; uno solo es el guisante.' },
      en: 'peas',
      fr: { t: 'les petits pois', gen: 'm', lit: 'los pequeños guisantes', nota: 'La forma plural es la normal para el plato.' },
      it: { t: 'i piselli', gen: 'm', nota: 'En plural para comer; il pisello existe, pero suena a unidad o a botánica.' },
      de: { t: 'die Erbse', gen: 'f', pl: 'die Erbsen' },
      ja: { t: 'グリーンピース', rom: 'gurīn pīsu', nota: 'Los guisantes verdes de cocina, congelados o de lata. えんどう豆 suele ser la planta o el guisante maduro/seco.', alt: [{ t: 'えんどう豆', lec: 'えんどうまめ', rom: 'endōmame', nota: 'la planta o el guisante maduro/seco' }] },
      ko: { t: '완두콩', rom: 'wandukong' },
      zh: { t: '豌豆', rom: 'wāndòu' }
    },
    {
      id: 'judias-verdes', nivel: 2, grupo: 'Verduras',
      es: { t: 'las judías verdes', gen: 'f', alt: [{ t: 'los ejotes', gen: 'm', zona: 'México' }, { t: 'las chauchas', gen: 'f', zona: 'Argentina, Uruguay y Paraguay' }, { t: 'los porotos verdes', gen: 'm', zona: 'Chile' }] },
      en: 'green beans',
      fr: { t: 'les haricots verts', gen: 'm', nota: 'En plural en uso normal.' },
      it: { t: 'i fagiolini', gen: 'm' },
      de: { t: 'die grüne Bohne', gen: 'f', pl: 'die grünen Bohnen', nota: 'En la cocina se usa casi siempre el plural.' },
      ja: { t: 'さやいんげん', rom: 'sayaingen', nota: 'La vaina verde completa que se come como verdura. いんげん豆 suele referirse a la alubia o semilla.', alt: [{ t: 'いんげん豆', lec: 'いんげんまめ', rom: 'ingenmame', nota: 'la planta o la alubia' }] },
      ko: { t: '그린빈스', rom: 'geurinbinseu', nota: 'Préstamo habitual. El nombre agrícola es 풋강낭콩. Comprobar con un nativo: si en el súper se dice más 그린빈 o 껍질콩.', alt: [{ t: '풋강낭콩', rom: 'putgangnangkong', nota: 'término nativo o agrícola' }] },
      zh: { t: '四季豆', rom: 'sìjìdòu', lit: 'judía de las cuatro estaciones' }
    },
    {
      id: 'brocoli', nivel: 2, grupo: 'Verduras',
      es: { t: 'el brócoli', gen: 'm' },
      en: 'broccoli',
      fr: { t: 'le brocoli', gen: 'm' },
      it: { t: 'il broccolo', gen: 'm', nota: 'Para comer se oye mucho en plural: i broccoli.' },
      de: { t: 'der Brokkoli', gen: 'm', pl: 'die Brokkolis' },
      ja: { t: 'ブロッコリー', rom: 'burokkorī' },
      ko: { t: '브로콜리', rom: 'beurokolli' },
      zh: { t: '西兰花', rom: 'xīlánhuā', lit: 'flor de orquídea del oeste', alt: [{ t: '青花菜', rom: 'qīnghuācài', zona: 'Taiwán' }] }
    },
    {
      id: 'coliflor', nivel: 3, grupo: 'Verduras',
      es: { t: 'la coliflor', gen: 'f' },
      en: 'cauliflower',
      fr: { t: 'le chou-fleur', gen: 'm', lit: 'col-flor' },
      it: { t: 'il cavolfiore', gen: 'm' },
      de: { t: 'der Blumenkohl', gen: 'm', pl: 'die Blumenkohle', lit: 'col de flores' },
      ja: { t: 'カリフラワー', rom: 'karifurawā' },
      ko: { t: '콜리플라워', rom: 'kollipeullawo' },
      zh: { t: '花椰菜', rom: 'huāyēcài', alt: [{ t: '菜花', rom: 'càihuā', nota: 'forma corta muy habitual' }] }
    },
    {
      id: 'espinacas', nivel: 2, grupo: 'Verduras',
      es: { t: 'las espinacas', gen: 'f', nota: 'Se suele usar en plural; la espinaca singular es la planta u hoja.' },
      en: 'spinach',
      fr: { t: 'les épinards', gen: 'm', nota: 'Para comer, casi siempre en plural.' },
      it: { t: 'gli spinaci', gen: 'm', nota: 'Para comer, casi siempre en plural.' },
      de: { t: 'der Spinat', gen: 'm', sinpl: true, nota: 'Incontable en uso normal: no se pluraliza como comida.' },
      ja: { t: 'ほうれん草', lec: 'ほうれんそう', rom: 'hōrensō' },
      ko: { t: '시금치', rom: 'sigeumchi' },
      zh: { t: '菠菜', rom: 'bōcài' }
    }
  ]
});
