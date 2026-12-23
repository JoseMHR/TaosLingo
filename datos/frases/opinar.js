/* Frases · Dar mi opinión (A2) */
LINGO.tema('opinar', {
  claves: {
    en: 'I think… es la entrada universal. Para discrepar con educación se suaviza: I\'m not so sure, That\'s true, but…',
    fr: 'trouver es el verbo de la opinión: je trouve ça cher = me parece caro. Y je pense que lleva indicativo, pero je ne pense pas que pide subjuntivo.',
    it: 'Secondo me (lit. «según yo») es la forma más natural de opinar. Penso che y credo che piden congiuntivo: penso che sia vero.',
    de: 'finden es «opinar»: Ich finde es gut. Tras weil y dass el verbo se va al final: …, weil es bequemer ist.',
    ja: 'Una opinión directa suena fuerte: se suaviza con と思います, 気がします o ちょっと, y el desacuerdo se insinúa más que se dice.',
    ko: '것 같아요 («parece que») suaviza casi cualquier opinión; se usa tanto que a veces suena a no querer comprometerse.',
    zh: '觉得 es el «creo» de la opinión personal; 认为 suena más formal y razonado. Para no sonar tajante: 不太 + adjetivo.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    { ref: 'yo-creo-que', grupo: 'Dar mi opinión' },
    {
      id: 'a-mi-me-parece', tipo: 'patron', nivel: 1, grupo: 'Dar mi opinión', sentido: 'valorar algo concreto',
      nota: '«Me parece» no se traduce palabra por palabra: el francés y el alemán usan «encontrar» (trouver, finden) y el italiano «según yo».',
      es: 'A mí me parece ___',
      en: { t: 'I think it\'s ___', alt: [{ t: 'It seems ___ to me', nota: 'Más literal y menos frecuente.' }] },
      fr: { t: 'Je trouve ça ___', nota: 'trouver = encontrar y también opinar.' },
      it: { t: 'Secondo me è ___', lit: 'según yo es ___', alt: [{ t: 'Mi sembra ___' }] },
      de: { t: 'Ich finde es ___', nota: 'finden = encontrar y opinar, como trouver.' },
      ja: { t: '___気がします', lec: '___きがします', rom: '___ ki ga shimasu', lit: 'tengo la sensación de que ___', nota: 'Más suave que と思います. El adjetivo va en forma simple: 高い気がします.' },
      ko: { t: '제가 보기에는 ___ 것 같아요', rom: 'jega bogieneun ___ geot gatayo', lit: 'a mi ver, parece ___', nota: 'El adjetivo va en -(으)ㄴ: 비싼 것 같아요.' },
      zh: { t: '在我看来，___', rom: 'zài wǒ kànlái, ___', lit: 'a mi ver', nota: 'Algo formal; en la charla diaria basta 我觉得___.', alt: [{ t: '我看___', rom: 'wǒ kàn ___', reg: 'informal' }] },
      ejemplos: [
        {
          es: 'A mí me parece un poco caro', en: 'I think it\'s a bit expensive', fr: 'Je trouve ça un peu cher', it: 'Secondo me è un po\' caro', de: 'Ich finde es ein bisschen teuer',
          ja: { t: 'ちょっと高い気がします', lec: 'ちょっとたかいきがします', rom: 'chotto takai ki ga shimasu' }, ko: { t: '제가 보기에는 좀 비싼 것 같아요', rom: 'jega bogieneun jom bissan geot gatayo' }, zh: { t: '在我看来，有点儿贵', rom: 'zài wǒ kànlái, yǒudiǎnr guì' }
        }
      ]
    },
    {
      id: 'prefiero-porque-es', nivel: 1, grupo: 'Dar mi opinión', ver: ['prefiero-frase'],
      nota: 'Dar la razón: porque, because, parce que, perché, weil (verbo al final). En ja y ko la razón suele ir delante.',
      es: 'Prefiero el tren porque es más cómodo',
      en: 'I prefer the train because it\'s more comfortable',
      fr: 'Je préfère le train parce que c\'est plus confortable',
      it: { t: 'Preferisco il treno perché è più comodo', nota: 'perché es «porque» y también «por qué».' },
      de: { t: 'Ich fahre lieber mit dem Zug, weil es bequemer ist', lit: 'voy más a gusto en tren, porque es más cómodo', nota: 'Tras weil, el verbo conjugado va al final: weil es bequemer ist.' },
      ja: { t: '楽なので、電車のほうが好きです', lec: 'らくなので、でんしゃのほうがすきです', rom: 'raku na node, densha no hō ga suki desu', lit: 'como es cómodo, me gusta más el tren', nota: 'La razón va delante con ので; también puede ir detrás con から: …楽ですから.' },
      ko: { t: '편해서 기차가 더 좋아요', rom: 'pyeonhaeseo gichaga deo joayo', lit: 'como es cómodo, el tren me gusta más' },
      zh: { t: '我更喜欢坐火车，因为比较舒服', rom: 'wǒ gèng xǐhuan zuò huǒchē, yīnwèi bǐjiào shūfu', nota: '因为 puede ir detrás, como aquí, o delante: 因为…，所以….' }
    },
    {
      id: 'creo-que-si', nivel: 1, grupo: 'Dar mi opinión',
      nota: 'En inglés, francés y alemán la negación va en el «creer»: I don\'t think so, je ne crois pas, ich glaube nicht.',
      es: { t: 'Creo que sí', alt: [{ t: 'Creo que no' }] },
      en: { t: 'I think so', alt: [{ t: 'I don\'t think so' }] },
      fr: { t: 'Je crois que oui', alt: [{ t: 'Je ne crois pas' }] },
      it: { t: 'Credo di sì', nota: 'Con di: credo di sì, credo di no.', alt: [{ t: 'Credo di no' }] },
      de: { t: 'Ich glaube schon', alt: [{ t: 'Ich glaube nicht' }] },
      ja: { t: 'そうだと思います', lec: 'そうだとおもいます', rom: 'sō da to omoimasu', alt: [{ t: '違うと思います', lec: 'ちがうとおもいます', rom: 'chigau to omoimasu', lit: 'creo que es distinto' }] },
      ko: { t: '그런 것 같아요', rom: 'geureon geot gatayo', alt: [{ t: '아닌 것 같아요', rom: 'anin geot gatayo' }] },
      zh: { t: '应该是吧', rom: 'yīnggāi shì ba', lit: 'debería ser, ¿no?', nota: 'La forma natural: 应该 (debería) y 吧 suavizan.', alt: [{ t: '应该不是吧', rom: 'yīnggāi bú shì ba' }] }
    },
    {
      id: 'no-me-parece-bien', nivel: 2, grupo: 'Dar mi opinión', sentido: 'desaprobar algo con educación',
      es: 'No me parece bien',
      en: { t: 'I don\'t think that\'s right', nota: 'Ante un plan o una propuesta, mejor I don\'t think that\'s a good idea.' },
      fr: 'Je ne trouve pas ça bien',
      it: { t: 'Non mi sembra giusto', alt: [{ t: 'Non mi sembra una buona idea', nota: 'Ante un plan o una propuesta.' }] },
      de: 'Das finde ich nicht gut',
      ja: { t: 'それはあまり良くないと思います', lec: 'それはあまりよくないとおもいます', rom: 'sore wa amari yoku nai to omoimasu', nota: 'あまり («no mucho») suaviza la crítica.' },
      ko: { t: '그건 좀 아닌 것 같아요', rom: 'geugeon jom anin geot gatayo', lit: 'eso me parece que no', nota: 'Muy natural para desaprobar sin herir: 좀 y 것 같아요 suavizan.' },
      zh: { t: '我觉得这样不太好', rom: 'wǒ juéde zhèyàng bú tài hǎo', nota: '不太 suaviza («no muy bien»); se lee bú tài.' }
    },
    {
      id: 'ventajas-inconvenientes', nivel: 2, grupo: 'Dar mi opinión',
      es: 'Tiene sus ventajas y sus inconvenientes',
      en: 'It has its pros and cons',
      fr: { t: 'Il y a du pour et du contre', lit: 'hay del pro y del contra' },
      it: 'Ha i suoi pro e i suoi contro',
      de: 'Das hat Vor- und Nachteile',
      ja: { t: 'いい点も悪い点もあります', lec: 'いいてんもわるいてんもあります', rom: 'ii ten mo warui ten mo arimasu', lit: 'hay puntos buenos y también malos' },
      ko: { t: '장단점이 있어요', rom: 'jangdanjeomi isseoyo', nota: '장단점 junta 장점 (ventaja) y 단점 (inconveniente).' },
      zh: { t: '有好处也有坏处', rom: 'yǒu hǎochù yě yǒu huàichù', nota: '有…也有… = tiene… y también…' }
    },
    {
      id: 'para-mi-lo-mas-importante', tipo: 'patron', nivel: 3, grupo: 'Dar mi opinión',
      es: 'Para mí, lo más importante es ___',
      en: 'For me, the most important thing is ___',
      fr: 'Pour moi, le plus important, c\'est ___',
      it: 'Per me la cosa più importante è ___',
      de: { t: 'Für mich ist ___ das Wichtigste', nota: 'Lo importante va delante: Für mich ist die Familie das Wichtigste.' },
      ja: { t: '私にとって一番大切なのは___です', lec: 'わたしにとっていちばんたいせつなのは___です', rom: 'watashi ni totte ichiban taisetsu na no wa ___ desu' },
      ko: { t: '저한테 제일 중요한 건 ___이에요', rom: 'jeohante jeil jungyohan geon ___ieyo', nota: 'Tras vocal se dice 예요: 친구예요.' },
      zh: { t: '对我来说，最重要的是___', rom: 'duì wǒ lái shuō, zuì zhòngyào de shì ___' },
      ejemplos: [
        {
          es: 'Para mí, lo más importante es la familia', en: 'For me, the most important thing is family', fr: 'Pour moi, le plus important, c\'est la famille', it: 'Per me la cosa più importante è la famiglia', de: 'Für mich ist die Familie das Wichtigste',
          ja: { t: '私にとって一番大切なのは家族です', lec: 'わたしにとっていちばんたいせつなのはかぞくです', rom: 'watashi ni totte ichiban taisetsu na no wa kazoku desu' }, ko: { t: '저한테 제일 중요한 건 가족이에요', rom: 'jeohante jeil jungyohan geon gajogieyo' }, zh: { t: '对我来说，最重要的是家庭', rom: 'duì wǒ lái shuō, zuì zhòngyào de shì jiātíng' }
        }
      ]
    },
    {
      id: 'tiene-razon', nivel: 1, grupo: 'Estar de acuerdo o no',
      nota: 'es, fr, it y de «tienen» la razón; el inglés «está» en lo cierto (be right); el japonés dice «es como usted dice» y el coreano y el chino, «lo que dice es correcto».',
      es: { t: 'Tiene razón', reg: 'cortes', alt: [{ t: 'Tienes razón', reg: 'informal' }] },
      en: 'You\'re right',
      fr: { t: 'Vous avez raison', reg: 'cortes', alt: [{ t: 'Tu as raison', reg: 'informal' }] },
      it: { t: 'Ha ragione', reg: 'cortes', alt: [{ t: 'Hai ragione', reg: 'informal' }] },
      de: { t: 'Sie haben recht', reg: 'cortes', alt: [{ t: 'Du hast recht', reg: 'informal' }] },
      ja: { t: 'おっしゃる通りです', lec: 'おっしゃるとおりです', rom: 'ossharu tōri desu', reg: 'cortes', lit: 'es como usted dice', alt: [{ t: 'その通りですね', lec: 'そのとおりですね', rom: 'sono tōri desu ne', reg: 'neutro' }] },
      ko: { t: '맞는 말씀이에요', rom: 'manneun malsseumieyo', reg: 'cortes', lit: 'son palabras acertadas', alt: [{ t: '네 말이 맞아', rom: 'ne mari maja', reg: 'informal' }] },
      zh: { t: '您说得对', rom: 'nín shuō de duì', reg: 'cortes', lit: 'usted lo dice correcto', alt: [{ t: '你说得对', rom: 'nǐ shuō de duì', reg: 'neutro' }] }
    },
    { ref: 'estoy-de-acuerdo-gustos', grupo: 'Estar de acuerdo o no' },
    { ref: 'no-estoy-de-acuerdo-gustos', grupo: 'Estar de acuerdo o no' },
    {
      id: 'es-verdad-pero', nivel: 2, grupo: 'Estar de acuerdo o no',
      nota: 'La forma segura de discrepar en cualquier idioma: primero das la razón y después matizas.',
      es: 'Es verdad, pero…',
      en: 'That\'s true, but…',
      fr: 'C\'est vrai, mais…',
      it: 'È vero, però…',
      de: 'Das stimmt, aber…',
      ja: { t: 'それはそうですけど…', rom: 'sore wa sō desu kedo…', lit: 'eso es así, pero…', nota: 'Dejar la frase en suspenso con けど ya marca la objeción.', alt: [{ t: '確かにそうですね。でも…', lec: 'たしかにそうですね。でも…', rom: 'tashika ni sō desu ne. demo…' }] },
      ko: { t: '그건 그렇지만…', rom: 'geugeon geureochiman…', lit: 'eso es así, pero…' },
      zh: { t: '确实是这样，不过……', rom: 'quèshí shì zhèyàng, búguò……', nota: '不过 es un «pero» suave; se lee búguò.' }
    },
    {
      id: 'no-estoy-seguro', nivel: 1, grupo: 'Si no lo tengo claro',
      es: { t: 'No estoy seguro', alt: [{ t: 'No estoy segura', nota: 'si lo dice una mujer' }] },
      en: 'I\'m not sure',
      fr: { t: 'Je ne suis pas sûr', alt: [{ t: 'Je ne suis pas sûre', nota: 'si lo dice una mujer (suena igual)' }] },
      it: { t: 'Non sono sicuro', alt: [{ t: 'Non sono sicura', nota: 'si lo dice una mujer' }] },
      de: { t: 'Ich bin mir nicht sicher', nota: 'Lo más natural es con el dativo mir; Ich bin nicht sicher también se oye.' },
      ja: { t: 'はっきりとはわかりません', rom: 'hakkiri to wa wakarimasen', lit: 'no lo sé con claridad' },
      ko: { t: '확실히는 모르겠어요', rom: 'hwaksilhineun moreugesseoyo', lit: 'con seguridad no lo sé' },
      zh: { t: '我不太确定', rom: 'wǒ bú tài quèdìng', nota: '不太 = no muy: suaviza. Se lee bú tài.' }
    },
    { ref: 'depende', grupo: 'Si no lo tengo claro' },
    { ref: 'que-le-parece-opinion', grupo: 'Pedir opinión' },
    {
      id: 'no-cree', nivel: 2, grupo: 'Pedir opinión', sentido: 'al final de una opinión, buscando que el otro esté de acuerdo',
      es: { t: '¿No cree?', reg: 'cortes', alt: [{ t: '¿No crees?', reg: 'informal' }] },
      en: 'Don\'t you think?',
      fr: { t: 'Vous ne trouvez pas ?', reg: 'cortes', alt: [{ t: 'Tu ne trouves pas ?', reg: 'informal' }] },
      it: { t: 'Non trova?', reg: 'cortes', alt: [{ t: 'Non trovi?', reg: 'informal' }] },
      de: { t: 'Finden Sie nicht?', reg: 'cortes', alt: [{ t: 'Findest du nicht?', reg: 'informal' }] },
      ja: { t: 'そう思いませんか', lec: 'そうおもいませんか', rom: 'sō omoimasen ka', reg: 'cortes', alt: [{ t: '〜ですよね', rom: '-desu yo ne', nota: 'Al final de la frase: busca el acuerdo sin preguntar (高いですよね).' }] },
      ko: { t: '그렇지 않아요?', rom: 'geureochi anayo?', lit: '¿no es así?' },
      zh: { t: '您不觉得吗？', rom: 'nín bù juéde ma?', reg: 'cortes', alt: [{ t: '你不觉得吗？', rom: 'nǐ bù juéde ma?', reg: 'neutro' }] }
    }
  ]
});
