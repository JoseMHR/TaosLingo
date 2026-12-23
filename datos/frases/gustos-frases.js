/* Frases · Gustos y opiniones */
LINGO.tema('gustos-frases', {
  claves: {
    de: 'Gefallen funciona como gustar: das gefällt mir = me gusta eso (lit. "eso me place"). Y para acciones no hay verbo gustar: el alemán pone gern detrás del verbo (ich schwimme gern).',
    ja: '好き (suki) es un adjetivo, no un verbo: lo que te gusta lleva が y la frase dice lit. "X me es agradable". Negar un gusto en directo suena brusco: se suaviza con あまり o ちょっと.',
    ko: '좋아하다 sí es un verbo normal de "gustar". "También" es la partícula 도 pegada al pronombre (저도); para "tampoco" lo más claro es repetir el verbo en negativo.',
    zh: '我也是 (lit. "yo también soy") se usa mucho como "yo también" en la conversación, pero con gustos lo más completo es repetir el verbo: 我也喜欢.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'me-encanta', nivel: 1,
      es: 'Me encanta',
      en: 'I love it',
      fr: 'J\'adore',
      it: 'Mi piace tantissimo',
      de: { t: 'Das finde ich toll', alt: [{ t: 'Ich liebe es', nota: 'Más fuerte y muy usado.' }] },
      ja: { t: '大好きです', lec: 'だいすきです', rom: 'daisuki desu', lit: 'me es muy agradable', nota: 'Lo que te encanta lleva が: 寿司が大好きです (me encanta el sushi).' },
      ko: { t: '너무 좋아해요', rom: 'neomu joahaeyo', lit: 'me gusta demasiado', nota: '너무 es "demasiado", pero aquí no suena exagerado: es el "me encanta" de cada día.' },
      zh: { t: '我特别喜欢', rom: 'wǒ tèbié xǐhuan', lit: 'especialmente me gusta', alt: [{ t: '我太喜欢了', rom: 'wǒ tài xǐhuan le', nota: 'Más exclamativo: "¡me encanta!"' }] }
    },
    {
      id: 'me-gusta-mucho', nivel: 1,
      es: 'Me gusta mucho',
      en: 'I really like it',
      fr: { t: 'Ça me plaît beaucoup', lit: 'eso me place mucho', nota: 'Plaire funciona como gustar; j\'aime beaucoup suele llevar objeto: j\'aime beaucoup ça.' },
      it: 'Mi piace molto',
      de: { t: 'Das gefällt mir sehr', lit: 'eso me place mucho', nota: 'Gefallen funciona exactamente como gustar: mir es "a mí".' },
      ja: { t: 'とても好きです', lec: 'とてもすきです', rom: 'totemo suki desu' },
      ko: { t: '아주 좋아해요', rom: 'aju joahaeyo' },
      zh: { t: '我很喜欢', rom: 'wǒ hěn xǐhuan', nota: 'Con un verbo como 喜欢 el 很 sí aporta "mucho": 我喜欢 a secas ya es "me gusta".' }
    },
    {
      id: 'no-me-gusta-frase', nivel: 1,
      es: 'No me gusta',
      en: 'I don\'t like it',
      fr: { t: 'Ça ne me plaît pas', alt: [{ t: 'Je n\'aime pas ça' }] },
      it: 'Non mi piace',
      de: 'Das gefällt mir nicht',
      ja: { t: 'あまり好きじゃないです', lec: 'あまりすきじゃないです', rom: 'amari suki ja nai desu', lit: 'no mucho me es agradable', nota: 'El no directo (好きではありません) suena duro: あまり ("no mucho") es el suavizante estándar.' },
      ko: { t: '별로 안 좋아해요', rom: 'byeollo an joahaeyo', lit: 'no especialmente me gusta', nota: 'Mismo truco que en japonés: 별로 ("no mucho") suaviza el rechazo.' },
      zh: { t: '我不喜欢', rom: 'wǒ bù xǐhuan' }
    },
    {
      id: 'yo-tambien', nivel: 1,
      nota: 'Trampa en todos los idiomas: unos usan el pronombre tónico (moi, io), otros el caso de la frase original (mir auch) y en japonés, coreano y chino «también» es una partícula pegada al pronombre (も, 도, 也).',
      es: { t: 'Yo también', alt: [{ t: 'A mí también', nota: 'La respuesta natural cuando hablan de gustos.' }] },
      en: { t: 'Me too', alt: [{ t: 'So do I', nota: 'Más completo: repite el verbo auxiliar.' }] },
      fr: 'Moi aussi',
      it: { t: 'Anch\'io', alt: [{ t: 'Anche a me', nota: 'Respondiendo a "mi piace": el a me se conserva, como en español.' }] },
      de: { t: 'Ich auch', alt: [{ t: 'Mir auch', nota: 'Respondiendo a "das gefällt mir": se copia el caso mir. Trampa clásica.' }] },
      ja: { t: '私もです', lec: 'わたしもです', rom: 'watashi mo desu', alt: [{ t: '私も', lec: 'わたしも', rom: 'watashi mo', reg: 'informal' }] },
      ko: { t: '저도요', rom: 'jeodoyo', lit: 'yo también', alt: [{ t: '저도', rom: 'jeodo', reg: 'informal' }] },
      zh: { t: '我也是', rom: 'wǒ yě shì', lit: 'yo también soy', nota: 'En la conversación sirve casi para todo; con gustos es más completo repetir el verbo: 我也喜欢 (a mí también me gusta).' }
    },
    {
      id: 'yo-tampoco', nivel: 1,
      nota: 'Misma trampa que "yo también": en japonés, coreano y chino lo más claro es repetir el verbo en negativo con la partícula de «también» (も, 도, 也).',
      es: { t: 'Yo tampoco', alt: [{ t: 'A mí tampoco' }] },
      en: { t: 'Me neither', alt: [{ t: 'Neither do I', nota: 'Más completo: repite el auxiliar. «Me either» se oye en EE. UU., pero se considera incorrecto.' }] },
      fr: { t: 'Moi non plus', lit: 'yo no más' },
      it: { t: 'Neanche io', alt: [{ t: 'Nemmeno io' }] },
      de: { t: 'Ich auch nicht', alt: [{ t: 'Mir auch nicht', nota: 'Copiando el caso de "das gefällt mir nicht".' }] },
      ja: { t: '私も好きじゃないです', lec: 'わたしもすきじゃないです', rom: 'watashi mo suki ja nai desu', lit: 'yo tampoco no me es agradable', nota: 'も con el verbo en negativo hace de "tampoco" (aquí, en contexto de gustos). En la conversación también vale 私もです a secas.' },
      ko: { t: '저도 안 좋아해요', rom: 'jeodo an joahaeyo', lit: 'yo también no me gusta', nota: 'Igual que en japonés: 도 con el verbo en negativo. En la conversación 저도요 a secas también sirve como «yo tampoco».' },
      zh: { t: '我也不喜欢', rom: 'wǒ yě bù xǐhuan', lit: 'yo también no gusto', nota: 'El patrón es 也不 + verbo: lo normal es repetir el verbo.' }
    },
    {
      id: 'a-mi-si', nivel: 1, sentido: 'contraste: a ti no, pero a mí sí (o al revés)',
      es: { t: 'A mí sí', alt: [{ t: 'A mí no' }] },
      en: { t: 'I do', alt: [{ t: 'I don\'t' }] },
      fr: { t: 'Moi si', nota: 'Si es el sí que contradice una negación, distinto de oui.', alt: [{ t: 'Moi non' }] },
      it: { t: 'A me sì', nota: 'Misma construcción que en español.', alt: [{ t: 'A me no' }] },
      de: { t: 'Ich schon', lit: 'yo sí que', alt: [{ t: 'Ich nicht' }] },
      ja: { t: '私は好きです', lec: 'わたしはすきです', rom: 'watashi wa suki desu', nota: 'El contraste lo marca は pronunciado con fuerza.', alt: [{ t: '私は好きじゃないです', lec: 'わたしはすきじゃないです', rom: 'watashi wa suki ja nai desu' }] },
      ko: { t: '저는 좋아해요', rom: 'jeoneun joahaeyo', nota: 'Mismo truco que el japonés は: la partícula 는 marcada hace el contraste.', alt: [{ t: '저는 안 좋아해요', rom: 'jeoneun an joahaeyo' }] },
      zh: { t: '我喜欢', rom: 'wǒ xǐhuan', nota: 'Sin más marca: el contraste va en la entonación sobre 我.', alt: [{ t: '我不喜欢', rom: 'wǒ bù xǐhuan' }] }
    },
    {
      id: 'que-te-gusta-hacer', nivel: 2,
      es: { t: '¿Qué te gusta hacer?', alt: [{ t: '¿Qué le gusta hacer?', reg: 'cortes' }] },
      en: { t: 'What do you like to do?', alt: [{ t: 'What do you like doing?' }] },
      fr: { t: 'Qu\'est-ce que vous aimez faire ?', alt: [{ t: 'Qu\'est-ce que tu aimes faire ?', reg: 'informal' }] },
      it: { t: 'Cosa le piace fare?', reg: 'cortes', alt: [{ t: 'Cosa ti piace fare?', reg: 'informal' }] },
      de: { t: 'Was machen Sie gern?', nota: 'No hay verbo gustar para acciones: gern ("con gusto") va con el verbo. Lit. "¿qué hace usted con gusto?".', alt: [{ t: 'Was machst du gern?', reg: 'informal' }] },
      ja: { t: '何をするのが好きですか', lec: 'なにをするのがすきですか', rom: 'nani o suru no ga suki desu ka', lit: '¿el hacer qué te es agradable?' },
      ko: { t: '뭐 하는 거 좋아해요?', rom: 'mwo haneun geo joahaeyo?', lit: '¿el hacer qué te gusta?' },
      zh: { t: '你喜欢做什么？', rom: 'nǐ xǐhuan zuò shénme?' }
    },
    {
      id: 'prefiero-frase', nivel: 2,
      nota: 'En japonés, coreano y alemán el hueco cambia de sitio o lleva partículas: compara dónde cae en cada idioma.',
      es: 'Prefiero ___',
      en: 'I prefer ___',
      fr: 'Je préfère ___',
      it: 'Preferisco ___',
      de: { t: 'Ich mag ___ lieber', lit: 'me gusta ___ más', nota: 'Más natural que bevorzugen. Con acciones, lieber acompaña al verbo: ich trinke lieber Tee.' },
      ja: { t: '___のほうが好きです', lec: '___のほうがすきです', rom: '___ no hō ga suki desu', lit: 'el lado de ___ me es agradable', nota: 'El japonés compara "lados": el té es el lado que me agrada.' },
      ko: { t: '___이 더 좋아요', rom: '___i deo joayo', nota: 'Si la palabra acaba en vocal, la partícula es 가 en vez de 이.' },
      zh: { t: '我更喜欢___', rom: 'wǒ gèng xǐhuan ___', lit: 'yo más gustar' }
    },
    {
      id: 'es-mi-favorito', nivel: 2,
      es: { t: 'Es mi favorito', nota: 'Cambia a "mi favorita" si es femenino.' },
      en: 'It\'s my favorite',
      fr: { t: 'C\'est mon préféré', nota: 'C\'est ma préférée si es femenino.' },
      it: { t: 'È il mio preferito', nota: 'È la mia preferita si es femenino.' },
      de: { t: 'Das ist mein Favorit', nota: 'Lo más natural es componer con Lieblings-: mein Lieblingsfilm, mein Lieblingsessen, meine Lieblingsfarbe.' },
      ja: { t: '一番好きです', lec: 'いちばんすきです', rom: 'ichiban suki desu', lit: 'me es agradable el número uno', alt: [{ t: 'お気に入りです', lec: 'おきにいりです', rom: 'okiniiri desu', nota: 'Para cosas concretas: la tienda, la canción favorita.' }] },
      ko: { t: '제일 좋아해요', rom: 'jeil joahaeyo', lit: 'me gusta lo máximo' },
      zh: { t: '这是我最喜欢的', rom: 'zhè shì wǒ zuì xǐhuan de', alt: [{ t: '这是我的最爱', rom: 'zhè shì wǒ de zuì\'ài', lit: 'esto es mi más amado' }] }
    },
    {
      id: 'estoy-de-acuerdo-gustos', nivel: 2,
      sentido: 'opinando en una conversación',
      ver: ['estoy-de-acuerdo'],
      es: 'Estoy de acuerdo',
      en: { t: 'I agree', alt: [{ t: 'I think so too', nota: 'Más de conversación: "yo también lo creo".' }] },
      fr: 'Je suis d\'accord',
      it: 'Sono d\'accordo',
      de: { t: 'Da stimme ich zu', alt: [{ t: 'Stimmt', reg: 'informal', nota: 'El "es verdad" de asentimiento rápido.' }] },
      ja: { t: '私もそう思います', lec: 'わたしもそうおもいます', rom: 'watashi mo sō omoimasu', lit: 'yo también lo pienso así', alt: [{ t: 'そうですね', rom: 'sō desu ne', nota: 'El asentimiento amable de cada día: "pues sí".' }] },
      ko: { t: '저도 그렇게 생각해요', rom: 'jeodo geureoke saenggakhaeyo', lit: 'yo también así lo pienso', alt: [{ t: '맞아요', rom: 'majayo', reg: 'neutro', nota: '"Es cierto": la reacción rápida.' }] },
      zh: { t: '我同意', rom: 'wǒ tóngyì', alt: [{ t: '我也这么觉得', rom: 'wǒ yě zhème juéde', lit: 'yo también así lo siento', nota: 'Más de conversación.' }] }
    },
    {
      id: 'no-estoy-de-acuerdo-gustos', nivel: 2,
      sentido: 'opinando en una conversación',
      ver: ['no-estoy-de-acuerdo'],
      nota: 'En Japón y Corea discrepar en directo suena brusco: primero se duda en voz alta y luego, si acaso, se matiza.',
      es: 'No estoy de acuerdo',
      en: { t: 'I don\'t agree', alt: [{ t: 'I\'m not so sure', nota: 'Suaviza el desacuerdo: "no lo tengo tan claro".' }] },
      fr: 'Je ne suis pas d\'accord',
      it: 'Non sono d\'accordo',
      de: { t: 'Ich bin anderer Meinung', lit: 'soy de otra opinión', alt: [{ t: 'Das sehe ich anders', nota: '"Eso lo veo de otra manera": suaviza sin rendirse.' }] },
      ja: { t: '私はそう思いません', lec: 'わたしはそうおもいません', rom: 'watashi wa sō omoimasen', lit: 'no lo pienso así', nota: 'Correcto pero directo; en la práctica se suaviza mucho antes.', alt: [{ t: 'うーん、どうかな', rom: 'ūn, dō ka na', reg: 'informal', nota: '"Hmm, no sé yo": la evasiva amable de cada día.' }] },
      ko: { t: '저는 그렇게 생각하지 않아요', rom: 'jeoneun geureoke saenggakhaji anayo', lit: 'yo no lo pienso así', alt: [{ t: '음, 글쎄요', rom: 'eum, geulsseyo', nota: '"Pues no sé": discrepar sin decir que no.' }] },
      zh: { t: '我不同意', rom: 'wǒ bù tóngyì', nota: 'Directo pero normal; para suavizar: 我不太同意.', alt: [{ t: '我不太同意', rom: 'wǒ bú tài tóngyì', lit: 'no muy de acuerdo' }] }
    },
    { ref: 'depende' }
  ]
});
