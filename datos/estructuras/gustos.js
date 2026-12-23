/* Estructuras · Gustos y opiniones */
LINGO.tema('gustos', {
  claves: {
    es: 'En "me gusta el café", el café es el sujeto: si es plural, cambia a "me gustan".',
    it: 'Mi piace funciona como "me gusta": lo que gusta es el sujeto. Plural: mi piacciono.',
    ja: '好き es un adjetivo nominal, no un verbo como "gustar": la cosa querida lleva が.',
    ko: '좋아요 es literalmente "es bueno/agradable"; por eso la cosa suele llevar 이/가.',
    zh: '喜欢 sí funciona como un verbo transitivo normal: 我喜欢咖啡, literalmente "yo gustar café".'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'me-gusta', tipo: 'patron', nivel: 1, sentido: 'decir que algo te gusta',
      es: { t: 'Me gusta ___', nota: 'Si lo que gusta va en plural: me gustan ___.' },
      en: 'I like ___',
      fr: "J'aime ___",
      it: { t: 'Mi piace ___', nota: 'Si lo que gusta va en plural: mi piacciono ___.' },
      de: { t: 'Ich mag ___', nota: 'Con actividades suele ser más natural verbo + gern: Ich reise gern.', alt: [{ t: '___ gefällt mir', nota: 'También con sujeto invertido, como en español; muy usado para impresiones.' }] },
      ja: { t: '___が好きです', lec: '___がすきです', rom: '___ ga suki desu', nota: '好き es un adjetivo nominal: la estructura es más parecida a "___ es agradable para mí".' },
      ko: { t: '___이/가 좋아요', rom: '___ i/ga joayo', nota: '이 tras consonante y 가 tras vocal. Literalmente: "___ es agradable".' },
      zh: { t: '我喜欢___', rom: 'wǒ xǐhuan ___' },
      ejemplos: [
        {
          es: 'Me gusta el café', en: 'I like coffee', fr: "J'aime le café", it: 'Mi piace il caffè', de: 'Ich mag Kaffee',
          ja: { t: 'コーヒーが好きです', lec: 'コーヒーがすきです', rom: 'kōhī ga suki desu' }, ko: { t: '커피가 좋아요', rom: 'keopiga joayo' }, zh: { t: '我喜欢咖啡', rom: 'wǒ xǐhuan kāfēi' }
        },
        {
          es: 'Me gusta viajar', en: 'I like traveling', fr: "J'aime voyager", it: 'Mi piace viaggiare', de: 'Ich reise gern',
          ja: { t: '旅行するのが好きです', lec: 'りょこうするのがすきです', rom: 'ryokō suru no ga suki desu' }, ko: { t: '여행하는 게 좋아요', rom: 'yeohaenghaneun ge joayo' }, zh: { t: '我喜欢旅行', rom: 'wǒ xǐhuan lǚxíng' }
        }
      ]
    },
    {
      id: 'no-me-gusta', tipo: 'patron', nivel: 1, sentido: 'decir que algo no te gusta',
      nota: 'La negación cambia de sitio y a veces obliga a cambiar el artículo o la forma del verbo.',
      es: { t: 'No me gusta ___', nota: 'Plural: no me gustan ___.' },
      en: "I don't like ___",
      fr: "Je n'aime pas ___",
      it: { t: 'Non mi piace ___', nota: 'Plural: non mi piacciono ___.' },
      de: { t: 'Ich mag ___ nicht', alt: [{ t: 'Ich mag kein ___', nota: 'Con sustantivos indefinidos o plurales: keine Oliven.' }] },
      ja: { t: '___が好きではありません', lec: '___がすきではありません', rom: '___ ga suki de wa arimasen', nota: 'Hablando: 好きじゃないです. 嫌いです (kirai desu) es el «no me gusta» directo y suena fuerte; para suavizar: あまり好きではありません.' },
      ko: { t: '___을/를 안 좋아해요', rom: '___ eul/reul an joahaeyo', nota: 'Aquí se usa el verbo 좋아하다 con 을/를; es la forma más clara de negar un gusto.' },
      zh: { t: '我不喜欢___', rom: 'wǒ bù xǐhuan ___' },
      ejemplos: [
        {
          es: 'No me gustan las aceitunas', en: "I don't like olives", fr: "Je n'aime pas les olives", it: 'Non mi piacciono le olive', de: 'Ich mag keine Oliven',
          ja: { t: 'オリーブが好きではありません', lec: 'オリーブがすきではありません', rom: 'orību ga suki de wa arimasen' }, ko: { t: '저는 올리브를 안 좋아해요', rom: 'jeoneun ollibeureul an joahaeyo' }, zh: { t: '我不喜欢橄榄', rom: 'wǒ bù xǐhuan gǎnlǎn' }
        }
      ]
    },
    {
      id: 'prefiero', tipo: 'patron', nivel: 2, sentido: 'preferir una cosa frente a otra',
      nota: 'Aunque la otra opción no se mencione, la comparación está en el aire; japonés y coreano la marcan con "más" o "el lado de".',
      es: 'Prefiero ___',
      en: 'I prefer ___',
      fr: 'Je préfère ___',
      it: 'Preferisco ___',
      de: { t: 'Ich mag ___ lieber', nota: 'Lo cotidiano; lieber es el comparativo de gern. Con acciones va con el verbo: Ich trinke lieber Tee.', alt: [{ t: 'Ich bevorzuge ___', nota: 'Más formal o escrito.' }] },
      ja: { t: '___の方が好きです', lec: '___のほうがすきです', rom: '___ no hō ga suki desu', lit: 'el lado de ___ me gusta más' },
      ko: { t: '___이/가 더 좋아요', rom: '___ i/ga deo joayo', lit: '___ es más agradable', nota: 'Si se nombra la otra opción, se añade 보다: 커피보다 차가 더 좋아요.' },
      zh: { t: '我更喜欢___', rom: 'wǒ gèng xǐhuan ___', lit: 'yo más gustar ___' },
      ejemplos: [
        {
          es: 'Prefiero el té', en: 'I prefer tea', fr: 'Je préfère le thé', it: 'Preferisco il tè', de: 'Ich trinke lieber Tee',
          ja: { t: 'お茶の方が好きです', lec: 'おちゃのほうがすきです', rom: 'ocha no hō ga suki desu' }, ko: { t: '저는 차가 더 좋아요', rom: 'jeoneun chaga deo joayo' }, zh: { t: '我更喜欢茶', rom: 'wǒ gèng xǐhuan chá' }
        }
      ]
    },
    {
      id: 'creo-que', tipo: 'patron', nivel: 2, sentido: 'dar una opinión o una suposición',
      es: { t: 'Creo que ___', alt: [{ t: 'En mi opinión, ___' }] },
      en: { t: 'I think ___', nota: 'Se puede añadir that, pero hablando se omite casi siempre.' },
      fr: { t: 'Je pense que ___', alt: [{ t: 'Je crois que ___', nota: 'Prácticamente igual de habitual.' }] },
      it: { t: 'Penso che ___', nota: 'Después de che suele ir subjuntivo: penso che sia importante.', alt: [{ t: 'Secondo me, ___', lit: 'según yo' }] },
      de: { t: 'Ich glaube, ___', nota: 'Tras la coma, la frase sigue con el verbo en segunda posición: Ich glaube, das ist wichtig.', alt: [{ t: 'Meiner Meinung nach ___', lit: 'según mi opinión' }] },
      ja: { t: '___と思います', lec: '___とおもいます', rom: '___ to omoimasu', nota: 'El hueco es la frase en forma simple antes de と.' },
      ko: { t: '___다고 생각해요', rom: '___ dago saenggakhaeyo', nota: 'Con frases declarativas se usa -다고; con sustantivos cambia a -(이)라고.', alt: [{ t: '제 생각에는 ___', rom: 'je saenggageneun ___', lit: 'en mi pensamiento' }] },
      zh: { t: '我觉得___', rom: 'wǒ juéde ___', alt: [{ t: '我认为___', rom: 'wǒ rènwéi ___', nota: 'Más formal.' }] },
      ejemplos: [
        {
          es: 'Creo que sí', en: 'I think so', fr: 'Je pense que oui', it: 'Penso di sì', de: 'Ich glaube schon',
          ja: { t: 'そう思います', lec: 'そうおもいます', rom: 'sō omoimasu' }, ko: { t: '그런 것 같아요', rom: 'geureon geot gatayo' }, zh: { t: '我想是的', rom: 'wǒ xiǎng shì de' }
        },
        {
          es: 'Creo que es importante', en: "I think it's important", fr: "Je pense que c'est important", it: 'Penso che sia importante', de: 'Ich glaube, das ist wichtig',
          ja: { t: 'それは大切だと思います', lec: 'それはたいせつだとおもいます', rom: 'sore wa taisetsu da to omoimasu' }, ko: { t: '그게 중요하다고 생각해요', rom: 'geuge jungyohadago saenggakhaeyo' }, zh: { t: '我觉得这很重要', rom: 'wǒ juéde zhè hěn zhòngyào' }
        }
      ]
    }
  ]
});
