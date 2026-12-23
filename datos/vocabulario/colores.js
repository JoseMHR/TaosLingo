/* Vocabulario · Colores: los 11 colores básicos */
LINGO.tema('colores', {
  claves: {
    ja: 'Sustantivo y adjetivo son palabras distintas: 赤 «rojo» (nombre) frente a 赤い «rojo» (adjetivo).',
    ko: 'El adjetivo cambia de forma delante del sustantivo: 빨간 «rojo/a». Como nombre del color lo más habitual es añadir 색: 빨간색 (también 빨강).',
    zh: 'El sustantivo lleva 色 «color» detrás (红色); como adjetivo se usa la raíz con 的: 红的.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'blanco', nivel: 1,
      es: { t: 'el blanco', gen: 'm', ej: 'El blanco combina con todo.' },
      en: { t: 'white', ej: 'White goes with everything.' },
      fr: { t: 'le blanc', gen: 'm', ej: 'Le blanc va avec tout.' },
      it: { t: 'il bianco', gen: 'm', ej: 'Il bianco sta bene con tutto.' },
      de: { t: 'das Weiß', gen: 'n', sinpl: true, ej: 'Weiß passt zu allem.', nota: 'Los nombres de colores en alemán apenas se usan en plural.' },
      ja: { t: '白', lec: 'しろ', rom: 'shiro', ej: '白は何にでも合います。', ejrom: 'shiro wa nan ni demo aimasu', nota: 'Como adjetivo: 白い (shiroi).' },
      ko: { t: '흰색', rom: 'huinsaek', ej: '흰색은 뭐든 잘 어울려요.', ejrom: 'huinsaegeun mwodeun jal eoullyeoyo', nota: 'Como adjetivo: 하얀 (hayan) o 흰 (huin).', alt: [{ t: '하얀색', rom: 'hayansaek' }, { t: '하양', rom: 'hayang', nota: 'nombre del color sin 색; menos habitual al hablar' }] },
      zh: { t: '白色', rom: 'báisè', lit: 'blanco color', ej: '白色跟什么都很配。', ejrom: 'báisè gēn shénme dōu hěn pèi' }
    },
    {
      id: 'negro', nivel: 1,
      es: { t: 'el negro', gen: 'm', ej: 'El negro es mi color favorito.' },
      en: { t: 'black', ej: 'Black is my favorite color.' },
      fr: { t: 'le noir', gen: 'm', ej: 'Le noir est ma couleur préférée.' },
      it: { t: 'il nero', gen: 'm', ej: 'Il nero è il mio colore preferito.' },
      de: { t: 'das Schwarz', gen: 'n', sinpl: true, ej: 'Schwarz ist meine Lieblingsfarbe.' },
      ja: { t: '黒', lec: 'くろ', rom: 'kuro', ej: '黒は私の好きな色です。', ejrom: 'kuro wa watashi no suki na iro desu', nota: 'Como adjetivo: 黒い (kuroi).' },
      ko: { t: '검은색', rom: 'geomeunsaek', ej: '검은색은 제가 제일 좋아하는 색이에요.', ejrom: 'geomeunsaegeun jega jeil joahaneun saegieyo', nota: 'Como adjetivo: 검은 (geomeun).', alt: [{ t: '검정색', rom: 'geomjeongsaek' }, { t: '까만색', rom: 'kkamansaek' }] },
      zh: { t: '黑色', rom: 'hēisè', ej: '黑色是我最喜欢的颜色。', ejrom: 'hēisè shì wǒ zuì xǐhuan de yánsè' }
    },
    {
      id: 'rojo', nivel: 1,
      es: { t: 'el rojo', gen: 'm', ej: 'El rojo significa peligro.' },
      en: { t: 'red', ej: 'Red means danger.' },
      fr: { t: 'le rouge', gen: 'm', ej: 'Le rouge signifie le danger.' },
      it: { t: 'il rosso', gen: 'm', ej: 'Il rosso significa pericolo.' },
      de: { t: 'das Rot', gen: 'n', sinpl: true, ej: 'Rot bedeutet Gefahr.' },
      ja: { t: '赤', lec: 'あか', rom: 'aka', ej: '赤は目立つ色です。', ejrom: 'aka wa medatsu iro desu', nota: 'Como adjetivo: 赤い (akai).' },
      ko: { t: '빨간색', rom: 'ppalgansaek', ej: '빨간색은 눈에 잘 띄는 색이에요.', ejrom: 'ppalgansaegeun nune jal ttuineun saegieyo', nota: 'Como adjetivo: 빨간 (ppalgan).', alt: [{ t: '빨강', rom: 'ppalgang' }] },
      zh: { t: '红色', rom: 'hóngsè', ej: '红色在中国代表好运。', ejrom: 'hóngsè zài Zhōngguó dàibiǎo hǎoyùn' }
    },
    {
      id: 'azul', nivel: 1, nota: 'En japonés, 青 cubre el azul y parte del verde: el semáforo «en verde» es 青信号, lit. «señal azul».',
      es: { t: 'el azul', gen: 'm', ej: 'Me encanta el azul del mar.' },
      en: { t: 'blue', ej: 'I love the blue of the sea.' },
      fr: { t: 'le bleu', gen: 'm', ej: 'J\'adore le bleu de la mer.' },
      it: { t: 'il blu', gen: 'm', ej: 'Adoro il blu del mare.', nota: 'Invariable como adjetivo: un vestito blu, una gonna blu.' },
      de: { t: 'das Blau', gen: 'n', sinpl: true, ej: 'Ich liebe das Blau des Meeres.' },
      ja: { t: '青', lec: 'あお', rom: 'ao', ej: '海の青がきれいです。', ejrom: 'umi no ao ga kirei desu', nota: 'Como adjetivo: 青い (aoi).' },
      ko: { t: '파란색', rom: 'paransaek', ej: '파란색은 시원한 색이에요.', ejrom: 'paransaegeun siwonhan saegieyo', nota: 'Como adjetivo: 파란 (paran).', alt: [{ t: '파랑', rom: 'parang' }] },
      zh: { t: '蓝色', rom: 'lánsè', ej: '我喜欢蓝色。', ejrom: 'wǒ xǐhuan lánsè' }
    },
    {
      id: 'verde', nivel: 1,
      es: { t: 'el verde', gen: 'm', ej: 'El verde es el color de la esperanza.' },
      en: { t: 'green', ej: 'Green is the color of hope.' },
      fr: { t: 'le vert', gen: 'm', ej: 'Le vert est la couleur de l\'espoir.' },
      it: { t: 'il verde', gen: 'm', ej: 'Il verde è il colore della speranza.' },
      de: { t: 'das Grün', gen: 'n', sinpl: true, ej: 'Grün ist die Farbe der Hoffnung.' },
      ja: { t: '緑', lec: 'みどり', rom: 'midori', ej: '緑が多い町です。', ejrom: 'midori ga ōi machi desu', nota: 'El verde estricto; muchas cosas «verdes» se dicen con 青 (azul).' },
      ko: { t: '초록색', rom: 'choroksaek', ej: '초록색은 눈에 편한 색이에요.', ejrom: 'choroksaegeun nune pyeonhan saegieyo', alt: [{ t: '녹색', rom: 'noksaek' }, { t: '초록', rom: 'chorok' }] },
      zh: { t: '绿色', rom: 'lǜsè', ej: '绿色是春天的颜色。', ejrom: 'lǜsè shì chūntiān de yánsè' }
    },
    {
      id: 'amarillo', nivel: 1,
      es: { t: 'el amarillo', gen: 'm', ej: 'El amarillo es un color alegre.' },
      en: { t: 'yellow', ej: 'Yellow is a happy color.' },
      fr: { t: 'le jaune', gen: 'm', ej: 'Le jaune est une couleur joyeuse.' },
      it: { t: 'il giallo', gen: 'm', ej: 'Il giallo è un colore allegro.' },
      de: { t: 'das Gelb', gen: 'n', sinpl: true, ej: 'Gelb ist eine fröhliche Farbe.' },
      ja: { t: '黄色', lec: 'きいろ', rom: 'kiiro', ej: '黄色は明るい色です。', ejrom: 'kiiro wa akarui iro desu', nota: 'Como adjetivo: 黄色い (kiiroi).' },
      ko: { t: '노란색', rom: 'noransaek', ej: '노란색은 밝은 색이에요.', ejrom: 'noransaegeun balgeun saegieyo', nota: 'Como adjetivo: 노란 (noran).', alt: [{ t: '노랑', rom: 'norang' }] },
      zh: { t: '黄色', rom: 'huángsè', ej: '黄色是很明亮的颜色。', ejrom: 'huángsè shì hěn míngliàng de yánsè' }
    },
    {
      id: 'naranja', nivel: 2, sentido: 'el color, no la fruta',
      es: { t: 'el naranja', gen: 'm' },
      en: 'orange',
      fr: { t: 'l\'orange', gen: 'm' },
      it: { t: 'l\'arancione', gen: 'm' },
      de: { t: 'das Orange', gen: 'n', sinpl: true },
      ja: { t: 'オレンジ', rom: 'orenji', alt: [{ t: '橙色', lec: 'だいだいいろ', rom: 'daidaiiro', nota: 'color tradicional' }] },
      ko: { t: '주황색', rom: 'juhwangsaek', alt: [{ t: '주황', rom: 'juhwang' }, { t: '오렌지색', rom: 'orenjisaek' }] },
      zh: { t: '橙色', rom: 'chéngsè' }
    },
    {
      id: 'rosa', nivel: 2, sentido: 'el color, no la flor',
      es: { t: 'el rosa', gen: 'm' },
      en: 'pink',
      fr: { t: 'le rose', gen: 'm' },
      it: { t: 'il rosa', gen: 'm' },
      de: { t: 'das Rosa', gen: 'n', sinpl: true },
      ja: { t: 'ピンク', rom: 'pinku', alt: [{ t: '桃色', lec: 'ももいろ', rom: 'momoiro', lit: 'color melocotón' }] },
      ko: { t: '분홍색', rom: 'bunhongsaek', alt: [{ t: '핑크', rom: 'pingkeu', nota: 'préstamo del inglés, muy habitual' }] },
      zh: { t: '粉色', rom: 'fěnsè', alt: [{ t: '粉红色', rom: 'fěnhóngsè', lit: 'color rojo claro' }] }
    },
    {
      id: 'morado', nivel: 2,
      es: { t: 'el morado', gen: 'm', alt: [{ t: 'el violeta', gen: 'm' }, { t: 'el púrpura', gen: 'm' }] },
      en: 'purple',
      fr: { t: 'le violet', gen: 'm', alt: [{ t: 'le pourpre', gen: 'm', nota: 'más rojizo' }] },
      it: { t: 'il viola', gen: 'm' },
      de: { t: 'das Lila', gen: 'n', sinpl: true, alt: [{ t: 'das Violett', gen: 'n', sinpl: true }] },
      ja: { t: '紫', lec: 'むらさき', rom: 'murasaki' },
      ko: { t: '보라색', rom: 'borasaek', alt: [{ t: '보라', rom: 'bora', nota: 'forma corta, muy usada' }] },
      zh: { t: '紫色', rom: 'zǐsè' }
    },
    {
      id: 'marron', nivel: 2,
      es: { t: 'el marrón', gen: 'm', alt: [{ t: 'el café', gen: 'm', zona: 'Latinoamérica' }] },
      en: 'brown',
      fr: { t: 'le marron', gen: 'm', nota: 'Para el pelo se usa châtain o brun.' },
      it: { t: 'il marrone', gen: 'm' },
      de: { t: 'das Braun', gen: 'n', sinpl: true },
      ja: { t: '茶色', lec: 'ちゃいろ', rom: 'chairo', lit: 'color té' },
      ko: { t: '갈색', rom: 'galsaek' },
      zh: { t: '棕色', rom: 'zōngsè', alt: [{ t: '咖啡色', rom: 'kāfēisè', lit: 'color café', nota: 'coloquial' }] }
    },
    {
      id: 'gris', nivel: 2,
      es: { t: 'el gris', gen: 'm' },
      en: { t: 'gray', alt: [{ t: 'grey', zona: 'Reino Unido' }] },
      fr: { t: 'le gris', gen: 'm' },
      it: { t: 'il grigio', gen: 'm' },
      de: { t: 'das Grau', gen: 'n', sinpl: true },
      ja: { t: '灰色', lec: 'はいいろ', rom: 'haiiro', alt: [{ t: 'グレー', rom: 'gurē' }] },
      ko: { t: '회색', rom: 'hoesaek' },
      zh: { t: '灰色', rom: 'huīsè' }
    }
  ]
});
