/* Vocabulario · Carácter y aspecto */
LINGO.tema('caracter-aspecto', {
  claves: {
    es: 'Los adjetivos van aquí en masculino singular; cuando cambian, la femenina aparece en la nota o en formas.',
    en: 'Los adjetivos no cambian nunca: nice, tall o blond sirven para todos los géneros y números.',
    fr: 'El femenino suele añadir -e y a veces cambia el sonido: gentil/gentille, travailleur/travailleuse.',
    it: 'Los adjetivos concuerdan en género y número; aquí van en masculino singular.',
    de: 'Tras sein no cambian: er ist nett. Delante del sustantivo sí se flexionan: ein netter Mann.',
    ja: 'Hay adjetivos en -い, que conjugan, y adjetivos de tipo な, que llevan な delante del sustantivo. La nota lo indica cuando importa.',
    ko: 'Los adjetivos son raíces verbales en forma de diccionario; en predicado cortés cambian: 친절해요, 예뻐요.',
    zh: 'Para describir se usa 很 (hěn) delante del adjetivo, sin 是: 他很高, es alto. 是 solo aparece en estructuras enfáticas.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    /* ---------- El carácter ---------- */
    {
      id: 'simpatico', nivel: 1, grupo: 'El carácter',
      es: { t: 'simpático', ej: 'Tu hermano es muy simpático.', nota: 'Femenino: simpática.', formas: [{ e: 'm', t: 'simpático' }, { e: 'f', t: 'simpática' }] },
      en: { t: 'nice', ej: 'Your brother is really nice.', alt: [{ t: 'friendly', nota: 'Más cercano a "amigable" o sociable.' }] },
      fr: { t: 'sympathique', ej: 'Ton frère est très sympathique.', nota: 'Una sola forma en masculino y femenino.', alt: [{ t: 'sympa', reg: 'informal', nota: 'Invariable; lo más hablado.' }] },
      it: { t: 'simpatico', ej: 'Tuo fratello è molto simpatico.', nota: 'Femenino: simpatica.', formas: [{ e: 'm', t: 'simpatico' }, { e: 'f', t: 'simpatica' }] },
      de: { t: 'nett', ej: 'Dein Bruder ist sehr nett.' },
      ja: { t: '感じがいい', lec: 'かんじがいい', rom: 'kanji ga ii', lit: 'da buena sensación', ej: '田中さんはとても感じがいいです。', ejrom: 'tanaka-san wa totemo kanji ga ii desu', nota: 'De trato agradable, que cae bien.', alt: [{ t: '優しい', lec: 'やさしい', rom: 'yasashii', nota: 'Adjetivo en -い: buena persona, amable, cariñoso.' }] },
      ko: { t: '친근하다', rom: 'chingeunhada', ej: '그 사람은 아주 친근해요.', ejrom: 'geu sarameun aju chingeunhaeyo', nota: 'Cercano, accesible. Para "amable" se usa más 친절하다.', alt: [{ t: '성격이 좋다', rom: 'seonggyeogi jota', lit: 'tener buen carácter', nota: 'Muy natural para decir que alguien cae bien.' }] },
      zh: { t: '友善', rom: 'yǒushàn', ej: '他对人很友善。', ejrom: 'tā duì rén hěn yǒushàn', alt: [{ t: '随和', rom: 'suíhé', nota: 'De trato fácil, sin conflictos.' }] }
    },
    {
      id: 'antipatico', nivel: 2, grupo: 'El carácter',
      es: { t: 'antipático', nota: 'Femenino: antipática.' },
      en: { t: 'unfriendly', alt: [{ t: 'unpleasant', nota: 'Desagradable en general.' }] },
      fr: 'antipathique',
      it: { t: 'antipatico', nota: 'Femenino: antipatica.' },
      de: 'unsympathisch',
      ja: { t: '感じが悪い', lec: 'かんじがわるい', rom: 'kanji ga warui', lit: 'da mala sensación', nota: 'Que cae mal por su trato.', alt: [{ t: '不愛想', lec: 'ぶあいそう', rom: 'buaisō', nota: 'Adjetivo de tipo な: seco, poco sociable. 不愛想な人.' }] },
      ko: { t: '불친절하다', rom: 'bulchinjeolhada', lit: 'no ser amable', nota: 'Se usa mucho de trato o servicio. Para "caer mal", coloquial: 비호감이다 (bihogamida).' },
      zh: { t: '不友好', rom: 'bù yǒuhǎo', lit: 'no amistoso' }
    },
    {
      id: 'amable', nivel: 1, grupo: 'El carácter',
      es: { t: 'amable', ej: 'Eres muy amable, gracias.', nota: 'Una sola forma: un hombre amable, una mujer amable.' },
      en: { t: 'kind', ej: 'That\'s very kind of you.', alt: [{ t: 'friendly', nota: 'Más sociable que servicial.' }] },
      fr: { t: 'gentil', ej: 'C\'est très gentil, merci.', nota: 'Femenino: gentille.', formas: [{ e: 'm', t: 'gentil' }, { e: 'f', t: 'gentille' }] },
      it: { t: 'gentile', ej: 'Sei molto gentile, grazie.', nota: 'Una sola forma en singular para ambos géneros.' },
      de: { t: 'freundlich', ej: 'Die Verkäuferin war sehr freundlich.' },
      ja: { t: '親切', lec: 'しんせつ', rom: 'shinsetsu', ej: 'ご親切にありがとうございます。', ejrom: 'goshinsetsu ni arigatō gozaimasu', nota: 'Adjetivo de tipo な: 親切な人. Muy usado para agradecer ayuda.' },
      ko: { t: '친절하다', rom: 'chinjeolhada', ej: '직원이 정말 친절해요.', ejrom: 'jigwoni jeongmal chinjeolhaeyo' },
      zh: { t: '亲切', rom: 'qīnqiè', ej: '她对我们很亲切。', ejrom: 'tā duì wǒmen hěn qīnqiè', nota: 'También transmite cercanía y cordialidad.' }
    },
    {
      id: 'divertido', nivel: 2, grupo: 'El carácter',
      es: { t: 'divertido', nota: 'Femenino: divertida.' },
      en: { t: 'fun', nota: 'Una persona o plan agradable. No es lo mismo que funny, que hace reír.', alt: [{ t: 'entertaining', nota: 'Más propio de una película, clase o espectáculo.' }] },
      fr: { t: 'amusant', nota: 'Femenino: amusante.' },
      it: { t: 'divertente', nota: 'Una sola forma en singular para ambos géneros.' },
      de: { t: 'lustig', alt: [{ t: 'unterhaltsam', nota: 'Entretenido, sobre todo actividades.' }] },
      ja: { t: '楽しい', lec: 'たのしい', rom: 'tanoshii', nota: 'Adjetivo en -い: divertido, agradable.' },
      ko: { t: '재미있다', rom: 'jaemiitda', lit: 'tener interés/gracia', nota: 'Vale para personas, planes y cosas entretenidas.' },
      zh: { t: '有趣', rom: 'yǒuqù', lit: 'tener interés' }
    },
    {
      id: 'serio', nivel: 2, grupo: 'El carácter',
      es: { t: 'serio', nota: 'Femenino: seria.' },
      en: 'serious',
      fr: { t: 'sérieux', nota: 'Femenino: sérieuse.', formas: [{ e: 'm', t: 'sérieux' }, { e: 'f', t: 'sérieuse' }] },
      it: { t: 'serio', nota: 'Femenino: seria.' },
      de: 'ernst',
      ja: { t: '真面目', lec: 'まじめ', rom: 'majime', nota: 'Adjetivo de tipo な. Serio en el buen sentido: formal, aplicado, responsable.' },
      ko: { t: '진지하다', rom: 'jinjihada' },
      zh: { t: '严肃', rom: 'yánsù', alt: [{ t: '认真', rom: 'rènzhēn', nota: 'Serio y aplicado al hacer algo.' }] }
    },
    {
      id: 'timido', nivel: 2, grupo: 'El carácter',
      es: { t: 'tímido', nota: 'Femenino: tímida.' },
      en: 'shy',
      fr: { t: 'timide', nota: 'Una sola forma para masculino y femenino.' },
      it: { t: 'timido', nota: 'Femenino: timida.' },
      de: 'schüchtern',
      ja: { t: '内気', lec: 'うちき', rom: 'uchiki', nota: 'Adjetivo de tipo な: introvertido o tímido.' },
      ko: { t: '수줍다', rom: 'sujupda' },
      zh: { t: '害羞', rom: 'hàixiū', nota: 'También significa "sentir vergüenza".' }
    },
    {
      id: 'inteligente', nivel: 2, grupo: 'El carácter',
      es: { t: 'inteligente', nota: 'Una sola forma para masculino y femenino.' },
      en: 'intelligent',
      fr: { t: 'intelligent', nota: 'Femenino: intelligente.' },
      it: { t: 'intelligente', nota: 'Una sola forma en singular para ambos géneros.' },
      de: 'intelligent',
      ja: { t: '頭がいい', lec: 'あたまがいい', rom: 'atama ga ii', lit: 'de cabeza buena', alt: [{ t: '賢い', lec: 'かしこい', rom: 'kashikoi', nota: 'Inteligente o sensato; adjetivo en -い.' }] },
      ko: { t: '똑똑하다', rom: 'ttokttokada' },
      zh: { t: '聪明', rom: 'cōngming', nota: 'En predicado no lleva 是: 他很聪明, él es inteligente.' }
    },
    {
      id: 'trabajador', nivel: 2, grupo: 'El carácter',
      es: { t: 'trabajador', nota: 'Femenino: trabajadora.', formas: [{ e: 'm', t: 'trabajador' }, { e: 'f', t: 'trabajadora' }] },
      en: 'hard-working',
      fr: { t: 'travailleur', nota: 'Femenino: travailleuse.', formas: [{ e: 'm', t: 'travailleur' }, { e: 'f', t: 'travailleuse' }] },
      it: { t: 'lavoratore', nota: 'Femenino: lavoratrice. También es el sustantivo "trabajador".', formas: [{ e: 'm', t: 'lavoratore' }, { e: 'f', t: 'lavoratrice' }] },
      de: 'fleißig',
      ja: { t: '勤勉', lec: 'きんべん', rom: 'kinben', nota: 'Adjetivo de tipo な; algo formal. Muy natural también よく働く, trabajar mucho.' },
      ko: { t: '성실하다', rom: 'seongsilhada', nota: 'Trabajador y responsable. 부지런하다 (bujireonhada) subraya más la actividad constante.' },
      zh: { t: '勤劳', rom: 'qínláo' }
    },
    {
      id: 'vago', nivel: 2, grupo: 'El carácter',
      es: { t: 'vago', nota: 'Femenino: vaga.', alt: [{ t: 'perezoso', nota: 'Un poco más neutro o descriptivo.' }] },
      en: 'lazy',
      fr: { t: 'paresseux', nota: 'Femenino: paresseuse.', formas: [{ e: 'm', t: 'paresseux' }, { e: 'f', t: 'paresseuse' }] },
      it: { t: 'pigro', nota: 'Femenino: pigra.' },
      de: 'faul',
      ja: { t: '怠惰', lec: 'たいだ', rom: 'taida', nota: 'Adjetivo de tipo な, literario. En la conversación se dice mucho 怠け者, un vago (persona).', alt: [{ t: '怠け者', lec: 'なまけもの', rom: 'namakemono', nota: 'Sustantivo: persona vaga.' }] },
      ko: { t: '게으르다', rom: 'geeureuda' },
      zh: { t: '懒', rom: 'lǎn' }
    },
    {
      id: 'educado', nivel: 2, grupo: 'El carácter',
      es: { t: 'educado', nota: 'Femenino: educada. Aquí significa "cortés", no "que estudió".' },
      en: 'polite',
      fr: { t: 'poli', nota: 'Femenino: polie.' },
      it: { t: 'educato', nota: 'Femenino: educata. Muy natural también gentile según la situación.' },
      de: 'höflich',
      ja: { t: '礼儀正しい', lec: 'れいぎただしい', rom: 'reigi tadashii', lit: 'correcto en modales', nota: 'Adjetivo en -い.' },
      ko: { t: '예의 바르다', rom: 'yeui bareuda', lit: 'correcto en modales' },
      zh: { t: '有礼貌', rom: 'yǒu lǐmào', lit: 'tener modales' }
    },
    {
      id: 'maleducado', nivel: 2, grupo: 'El carácter',
      es: { t: 'maleducado', nota: 'Femenino: maleducada.' },
      en: 'rude',
      fr: { t: 'impoli', nota: 'Femenino: impolie.' },
      it: { t: 'maleducato', nota: 'Femenino: maleducata.' },
      de: 'unhöflich',
      ja: { t: '失礼', lec: 'しつれい', rom: 'shitsurei', nota: 'Adjetivo de tipo な: 失礼な人. También 失礼 significa "perdone" al entrar o interrumpir.' },
      ko: { t: '무례하다', rom: 'muryehada' },
      zh: { t: '没礼貌', rom: 'méi lǐmào', lit: 'no tener modales' }
    },
    {
      id: 'gracioso', nivel: 2, grupo: 'El carácter',
      es: { t: 'gracioso', nota: 'Femenino: graciosa.' },
      en: { t: 'funny', nota: 'Hace reír; no es lo mismo que fun, con quien lo pasas bien.' },
      fr: { t: 'drôle', nota: 'Una sola forma para masculino y femenino. También puede ser "raro" según el tono.' },
      it: { t: 'spiritoso', nota: 'Femenino: spiritosa.', alt: [{ t: 'divertente', nota: 'Más amplio: divertido.' }] },
      de: { t: 'witzig', alt: [{ t: 'komisch', nota: 'Gracioso o extraño según el contexto.' }] },
      ja: { t: '面白い', lec: 'おもしろい', rom: 'omoshiroi', nota: 'Adjetivo en -い. También significa "interesante".' },
      ko: { t: '웃기다', rom: 'utgida', lit: 'hacer reír', nota: 'Muy hablado. Más neutro como raíz descriptiva: 재미있다.' },
      zh: { t: '幽默', rom: 'yōumò', alt: [{ t: '好笑', rom: 'hǎoxiào', nota: 'Que hace reír; más espontáneo.' }] }
    },
    /* ---------- El aspecto ---------- */
    {
      id: 'alto-bajo', nivel: 1, grupo: 'El aspecto', sentido: 'alto y bajo de estatura',
      nota: 'Francés, alemán y coreano lo expresan como "grande/pequeño" de estatura; el japonés, como "espalda alta/baja".',
      es: { t: 'alto / bajo', ej: 'Mi hermano es alto, pero yo soy bajo.', nota: 'Femeninos: alta / baja.', formas: [{ e: 'm', t: 'alto / bajo' }, { e: 'f', t: 'alta / baja' }] },
      en: { t: 'tall / short', ej: 'My brother is tall, but I\'m short.' },
      fr: { t: 'grand / petit', ej: 'Mon frère est grand, ma sœur est petite.', nota: 'Femeninos: grande / petite.' },
      it: { t: 'alto / basso', ej: 'Mio fratello è alto, io sono basso.', nota: 'Femeninos: alta / bassa.' },
      de: { t: 'groß / klein', ej: 'Mein Bruder ist groß, ich bin klein.' },
      ja: { t: '背が高い / 背が低い', lec: 'せがたかい / せがひくい', rom: 'se ga takai / se ga hikui', lit: 'alto/bajo de espalda', ej: '兄は背が高くて、私は背が低いです。', ejrom: 'ani wa se ga takakute, watashi wa se ga hikui desu', nota: '高い y 低い son adjetivos en -い.' },
      ko: { t: '키가 크다 / 키가 작다', rom: 'kiga keuda / kiga jakda', lit: 'grande/pequeño de estatura', ej: '동생은 키가 크고 저는 키가 작아요.', ejrom: 'dongsaengeun kiga keugo jeoneun kiga jagayo' },
      zh: { t: '高 / 矮', rom: 'gāo / ǎi', ej: '我哥哥很高，我很矮。', ejrom: 'wǒ gēge hěn gāo, wǒ hěn ǎi', nota: '他很高, es alto; 她很矮, ella es baja. No llevan 是.' }
    },
    {
      id: 'guapo', nivel: 1, grupo: 'El aspecto',
      nota: 'En varios idiomas cambia la palabra según se hable de un hombre o de una mujer; la nota indica el uso más natural.',
      es: { t: 'guapo', ej: 'Ese actor es muy guapo.', nota: 'Femenino: guapa.', formas: [{ e: 'm', t: 'guapo' }, { e: 'f', t: 'guapa' }] },
      en: { t: 'good-looking', ej: 'That actor is really good-looking.', alt: [{ t: 'handsome', nota: 'Lo normal para un hombre.' }, { t: 'pretty', nota: 'Lo normal para una mujer; beautiful es más fuerte.' }] },
      fr: { t: 'beau', ej: 'Cet acteur est très beau.', nota: 'Irregular: femenino belle; delante de vocal masculina, bel. En la conversación se usa mucho joli/jolie.', formas: [{ e: 'm', t: 'beau' }, { e: 'f', t: 'belle' }] },
      it: { t: 'bello', ej: 'Quell\'attore è molto bello.', nota: 'Femenino: bella; delante del sustantivo cambia como el artículo: un bel ragazzo.', formas: [{ e: 'm', t: 'bello' }, { e: 'f', t: 'bella' }] },
      de: { t: 'gutaussehend', ej: 'Er ist ein gutaussehender Schauspieler.' },
      ja: { t: 'かっこいい', rom: 'kakkoii', ej: 'あの俳優はかっこいいです。', ejrom: 'ano haiyū wa kakkoii desu', nota: 'Guapo o "con estilo", sobre todo de hombres. Para una mujer guapa se usa きれい o 美しい.', alt: [{ t: 'ハンサム', rom: 'hansamu', nota: 'De hombre; adjetivo de tipo な.' }] },
      ko: { t: '잘생기다', rom: 'jalsaenggida', lit: 'estar bien formado', ej: '그 배우는 정말 잘생겼어요.', ejrom: 'geu baeuneun jeongmal jalsaenggyeosseoyo', nota: 'Principalmente de hombres. Para una mujer guapa, 예쁘다.' },
      zh: { t: '帅', rom: 'shuài', ej: '那个演员很帅。', ejrom: 'nàge yǎnyuán hěn shuài', nota: 'Lo habitual para un hombre. Para una mujer: 漂亮 (piàoliang).', alt: [{ t: '漂亮', rom: 'piàoliang', nota: 'Guapa, bonita; sobre todo de mujeres.' }] }
    },
    {
      id: 'delgado', nivel: 2, grupo: 'El aspecto',
      es: { t: 'delgado', nota: 'Femenino: delgada.' },
      en: { t: 'thin', alt: [{ t: 'slim', nota: 'Positivo: esbelto.' }] },
      fr: { t: 'mince', nota: 'Una sola forma para masculino y femenino.' },
      it: { t: 'magro', nota: 'Femenino: magra.', alt: [{ t: 'snello', nota: 'Esbelto, más positivo.' }] },
      de: { t: 'dünn', alt: [{ t: 'schlank', nota: 'Esbelto, positivo.' }] },
      ja: { t: '痩せている', lec: 'やせている', rom: 'yasete iru', lit: 'estar delgado', aprox: true, nota: 'No es un adjetivo, sino una expresión verbal. スリム es positivo y de tipo な.', alt: [{ t: 'スリム', rom: 'surimu', nota: 'Esbelto; adjetivo de tipo な.' }] },
      ko: { t: '마르다', rom: 'mareuda', nota: 'En predicado: 말랐어요, está delgado. Puede sonar a "demasiado flaco"; en positivo se dice 날씬하다.', alt: [{ t: '날씬하다', rom: 'nalssinhada', nota: 'Esbelto, positivo.' }] },
      zh: { t: '瘦', rom: 'shòu' }
    },
    {
      id: 'gordo', nivel: 2, grupo: 'El aspecto',
      es: { t: 'gordo', nota: 'Femenino: gorda. Dicho directamente a una persona puede sonar ofensivo.' },
      en: { t: 'fat', nota: 'Directo y a menudo ofensivo. Más suave: overweight.' },
      fr: { t: 'gros', nota: 'Femenino: grosse. Directo; puede ofender.', formas: [{ e: 'm', t: 'gros' }, { e: 'f', t: 'grosse' }] },
      it: { t: 'grasso', nota: 'Femenino: grassa. Directo; puede ofender.' },
      de: 'dick',
      ja: { t: '太っている', lec: 'ふとっている', rom: 'futotte iru', lit: 'estar engordado', aprox: true, nota: 'No es adjetivo, sino una expresión verbal; decírselo a alguien es muy directo.', alt: [{ t: '太った', lec: 'ふとった', rom: 'futotta', nota: 'Delante del sustantivo: 太った人.' }] },
      ko: { t: '뚱뚱하다', rom: 'ttungttunghada', nota: 'Coloquial y directo; cuidado al usarlo con personas.' },
      zh: { t: '胖', rom: 'pàng', nota: 'Directo; 胖乎乎 puede sonar afectivo con niños.' }
    },
    {
      id: 'rubio', nivel: 2, grupo: 'El aspecto',
      es: { t: 'rubio', nota: 'Femenino: rubia.' },
      en: { t: 'blond', nota: 'La grafía tradicional distingue blond/blonde, pero hoy blond sirve como adjetivo general.', alt: [{ t: 'blonde', nota: 'Especialmente como sustantivo para una mujer.' }] },
      fr: { t: 'blond', nota: 'Femenino: blonde.', formas: [{ e: 'm', t: 'blond' }, { e: 'f', t: 'blonde' }] },
      it: { t: 'biondo', nota: 'Femenino: bionda.' },
      de: 'blond',
      ja: { t: '金髪の', lec: 'きんぱつの', rom: 'kinpatsu no', lit: 'de pelo dorado', nota: 'Funciona como modificador: 金髪の人, una persona rubia.' },
      ko: { t: '금발의', rom: 'geumbarui', lit: 'de pelo dorado', nota: '금발 es el sustantivo; con 의 modifica: 금발의 사람.' },
      zh: { t: '金发', rom: 'jīnfà', lit: 'pelo dorado', nota: 'Para describir a alguien: 金发的人, una persona rubia.' }
    },
    {
      id: 'moreno', nivel: 2, grupo: 'El aspecto', sentido: 'de pelo o tez oscura',
      nota: 'El español mezcla pelo oscuro, rasgos oscuros y piel bronceada; otros idiomas separan esas ideas.',
      es: { t: 'moreno', nota: 'Femenino: morena. Puede referirse al pelo, a la tez o al conjunto.' },
      en: { t: 'dark-haired', aprox: true, alt: [{ t: 'brunette', nota: 'Como sustantivo, sobre todo de mujeres.' }, { t: 'tanned', nota: 'Si hablas de piel bronceada.' }] },
      fr: { t: 'brun', aprox: true, nota: 'Femenino: brune. Sobre todo de pelo oscuro; para piel bronceada, bronzé/bronzée.', formas: [{ e: 'm', t: 'brun' }, { e: 'f', t: 'brune' }] },
      it: { t: 'moro', nota: 'Femenino: mora. Vale para pelo oscuro y rasgos oscuros.' },
      de: { t: 'dunkelhaarig', aprox: true, nota: 'Solo de pelo oscuro. Para piel bronceada: gebräunt.' },
      ja: { t: '浅黒い', lec: 'あさぐろい', rom: 'asaguroi', aprox: true, nota: 'De tez oscura o bronceada, no de pelo. El pelo oscuro se describe como 黒い髪.', alt: [{ t: '黒い髪の', lec: 'くろいかみの', rom: 'kuroi kami no', nota: 'De pelo negro/oscuro.' }] },
      ko: { t: '피부가 검다', rom: 'pibuga geomda', aprox: true, lit: 'tener la piel oscura', nota: 'Se refiere a la tez. Para pelo oscuro se dice 머리가 검다.' },
      zh: { t: '皮肤黝黑', rom: 'pífū yǒuhēi', aprox: true, lit: 'piel oscura', nota: 'Solo de la tez. El pelo oscuro no tiene una palabra equivalente útil porque es lo habitual.' }
    },
    {
      id: 'pelirrojo', nivel: 2, grupo: 'El aspecto',
      es: { t: 'pelirrojo', nota: 'Femenino: pelirroja.' },
      en: 'red-haired',
      fr: { t: 'roux', nota: 'Femenino: rousse.', formas: [{ e: 'm', t: 'roux' }, { e: 'f', t: 'rousse' }] },
      it: { t: 'rosso', nota: 'Femenino: rossa. Se entiende de pelo; también rosso/rossa di capelli.', formas: [{ e: 'm', t: 'rosso' }, { e: 'f', t: 'rossa' }] },
      de: 'rothaarig',
      ja: { t: '赤毛の', lec: 'あかげの', rom: 'akage no', lit: 'de pelo rojo' },
      ko: { t: '붉은 머리의', rom: 'bulgeun meoriui', lit: 'de pelo rojizo' },
      zh: { t: '红头发', rom: 'hóng tóufa', lit: 'pelo rojo' }
    },
    {
      id: 'calvo', nivel: 2, grupo: 'El aspecto',
      es: { t: 'calvo', nota: 'Femenino: calva.' },
      en: 'bald',
      fr: { t: 'chauve', nota: 'Una sola forma para masculino y femenino.' },
      it: { t: 'calvo', nota: 'Femenino: calva.' },
      de: { t: 'kahl', alt: [{ t: 'mit einer Glatze', lit: 'con una coronilla/cabeza calva', nota: 'Más natural en predicado: er hat eine Glatze.' }] },
      ja: { t: 'ハゲ', rom: 'hage', aprox: true, nota: 'Palabra directa y potencialmente ofensiva. Más suave: 髪が薄い (kami ga usui), tiene el pelo fino o claro.' },
      ko: { t: '대머리', rom: 'daemeori', aprox: true, nota: 'Sustantivo muy directo, "cabeza calva". Más suave: 머리가 벗겨지다, estar quedándose calvo.' },
      zh: { t: '秃头', rom: 'tūtóu', nota: 'Directo y puede sonar grosero si se dice de alguien presente.' }
    },
    {
      id: 'barba', nivel: 2, grupo: 'El aspecto',
      nota: 'Japonés, coreano y chino usan una palabra general para el vello facial; el bigote no siempre se distingue sin añadir nada.',
      es: { t: 'la barba', gen: 'f' },
      en: 'beard',
      fr: { t: 'la barbe', gen: 'f' },
      it: { t: 'la barba', gen: 'f' },
      de: { t: 'der Bart', gen: 'm', pl: 'die Bärte' },
      ja: { t: '髭', lec: 'ひげ', rom: 'hige', nota: 'Cubre barba, bigote y vello facial en general.' },
      ko: { t: '수염', rom: 'suyeom', nota: 'Cubre barba y bigote.' },
      zh: { t: '胡子', rom: 'húzi', nota: 'Cubre barba y bigote; el segundo carácter suele ir en tono neutro.' }
    },
    {
      id: 'bigote', nivel: 2, grupo: 'El aspecto',
      es: { t: 'el bigote', gen: 'm' },
      en: { t: 'mustache', alt: [{ t: 'moustache', zona: 'Reino Unido' }] },
      fr: { t: 'la moustache', gen: 'f', nota: 'También muy habitual en plural: les moustaches.' },
      it: { t: 'il baffo', gen: 'm', nota: 'En uso real es muy habitual el plural: i baffi.' },
      de: { t: 'der Schnurrbart', gen: 'm', pl: 'die Schnurrbärte' },
      ja: { t: '口髭', lec: 'くちひげ', rom: 'kuchihige', lit: 'bigote de la boca' },
      ko: { t: '콧수염', rom: 'kotsuyeom', lit: 'barba de la nariz' },
      zh: { t: '小胡子', rom: 'xiǎo húzi', lit: 'pequeño vello facial' }
    },
    {
      id: 'llevar-gafas', nivel: 2, grupo: 'El aspecto', sentido: 'llevar gafas / las gafas',
      es: { t: 'las gafas', gen: 'f', nota: 'Plural para un solo par; para describir a alguien: lleva gafas.' },
      en: { t: 'glasses', nota: 'Plural para un solo par; glass solo es vaso o vidrio.' },
      fr: { t: 'les lunettes', gen: 'f', nota: 'Plural para un solo par; para precisar: lunettes de vue.' },
      it: { t: 'gli occhiali', gen: 'm', nota: 'Plural para un solo par.' },
      de: { t: 'die Brille', gen: 'f', pl: 'die Brillen', nota: 'En singular para un solo par, a diferencia del español.' },
      ja: { t: '眼鏡', lec: 'めがね', rom: 'megane', nota: '眼鏡をかけている = llevar gafas.' },
      ko: { t: '안경', rom: 'angyeong', nota: '안경을 쓰다 = llevar gafas, lit. usar gafas.' },
      zh: { t: '眼镜', rom: 'yǎnjìng', nota: '戴眼镜 = llevar gafas.' }
    },
    {
      id: 'ojos-azules', nivel: 2, grupo: 'El aspecto', sentido: 'ojos azules / verdes / marrones',
      es: { t: 'ojos azules / verdes / marrones', nota: 'Los tres concuerdan en plural: ojos azules, verdes, marrones.' },
      en: 'blue / green / brown eyes',
      fr: { t: 'yeux bleus / verts / marron', nota: 'Marron es invariable: des yeux marron.' },
      it: { t: 'occhi azzurri / verdi / castani', nota: 'Azzurri es lo habitual para ojos azules; para ojos y pelo marrones se dice castani (marroni también se oye).' },
      de: { t: 'blaue / grüne / braune Augen', nota: 'El adjetivo va flexionado delante del sustantivo.' },
      ja: { t: '青い目 / 緑の目 / 茶色の目', lec: 'あおいめ / みどりのめ / ちゃいろのめ', rom: 'aoi me / midori no me / chairo no me', nota: '青い es adjetivo en -い; 茶色 es un sustantivo-color y se une con の.' },
      ko: { t: '파란 눈 / 초록 눈 / 갈색 눈', rom: 'paran nun / chorok nun / galsaek nun' },
      zh: { t: '蓝眼睛 / 绿眼睛 / 棕色眼睛', rom: 'lán yǎnjing / lǜ yǎnjing / zōngsè yǎnjing' }
    },
    {
      id: 'canoso', nivel: 2, grupo: 'El aspecto', sentido: 'con el pelo gris o blanco',
      es: { t: 'canoso', nota: 'Femenino: canosa.' },
      en: { t: 'gray-haired', alt: [{ t: 'grey-haired', zona: 'Reino Unido' }] },
      fr: { t: 'grisonnant', nota: 'Femenino: grisonnante. Muy natural también aux cheveux gris.' },
      it: { t: 'canuto', nota: 'Femenino: canuta. Muy natural también dai capelli grigi.' },
      de: 'grauhaarig',
      ja: { t: '白髪の', lec: 'しらがの', rom: 'shiraga no', lit: 'de pelo blanco', nota: '白髪 es el pelo canoso; 白髪の人, una persona canosa.' },
      ko: { t: '흰 머리가 많다', rom: 'huin meoriga manta', lit: 'tener mucho pelo blanco', aprox: true, nota: 'No hay un adjetivo corto de uso tan directo como "canoso".' },
      zh: { t: '头发花白', rom: 'tóufa huābái', lit: 'pelo blanco y negro mezclado' }
    }
  ]
});
