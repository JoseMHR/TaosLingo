/* Estructuras · Soy, estoy, tengo */
LINGO.tema('ser-tener', {
  claves: {
    it: 'Essere y stare no se reparten como ser y estar: estar bien es "sto bene", pero estar en un lugar suele ser "sono a/in".',
    ja: 'No hay un solo verbo para ser/estar: です identifica, います sitúa personas y animales, y あります sitúa cosas.',
    ko: '이다 es la cópula de identidad y 있다 la de existencia, lugar o posesión; los adjetivos coreanos ya funcionan como verbos.',
    zh: 'Se usa 是 para identidad, 在 para lugar y 有 para posesión o existencia; con adjetivos normalmente no se usa 是.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'me-llamo-soy', tipo: 'patron', nivel: 1, sentido: 'decir cómo te llamas o quién eres',
      nota: 'En muchos idiomas se dice literalmente "yo me llamo"; en japonés y coreano suele bastar el nombre con la cópula.',
      es: { t: 'Me llamo ___', alt: [{ t: 'Soy ___', nota: 'Más directo; sirve para nombre e identidad.' }] },
      en: { t: 'My name is ___', alt: [{ t: "I'm ___", nota: 'La forma más habitual al presentarse.' }] },
      fr: { t: "Je m'appelle ___", alt: [{ t: 'Je suis ___', nota: 'Para identidad; menos habitual solo para dar el nombre.' }] },
      it: { t: 'Mi chiamo ___', alt: [{ t: 'Sono ___', nota: 'Muy habitual al presentarse con el nombre.' }] },
      de: { t: 'Ich heiße ___', alt: [{ t: 'Ich bin ___', nota: 'Vale para nombre e identidad.' }] },
      ja: { t: '私は___です', lec: 'わたしは___です', rom: 'watashi wa ___ desu', reg: 'cortes', nota: 'En una presentación 私は se omite muy a menudo.', alt: [{ t: '___と申します', lec: '___ともうします', rom: '___ to mōshimasu', reg: 'cortes', nota: 'Más humilde y formal.' }] },
      ko: { t: '제 이름은 ___입니다', rom: 'je ireumeun ___ imnida', reg: 'cortes', nota: 'Formal y seguro. En la conversación se oye mucho la alternativa.', alt: [{ t: '저는 ___이에요/예요', rom: 'jeoneun ___ ieyo/yeyo', reg: 'cortes', nota: '이에요 tras consonante; 예요 tras vocal.' }] },
      zh: { t: '我叫___', rom: 'wǒ jiào ___', alt: [{ t: '我是___', rom: 'wǒ shì ___', nota: 'Vale para nombre o identidad.' }] },
      ejemplos: [
        {
          es: 'Me llamo Alex', en: 'My name is Alex', fr: "Je m'appelle Alex", it: 'Mi chiamo Alex', de: 'Ich heiße Alex',
          ja: { t: 'アレックスです', rom: 'Arekkusu desu' }, ko: { t: '제 이름은 알렉스입니다', rom: 'je ireumeun allekseuimnida' }, zh: { t: '我叫亚历克斯', rom: 'wǒ jiào Yàlìkèsī' }
        },
        {
          es: { t: 'Soy español', alt: [{ t: 'Soy española', nota: 'si lo dice una mujer' }] }, en: "I'm Spanish", fr: { t: 'Je suis espagnol', alt: [{ t: 'Je suis espagnole', nota: 'si lo dice una mujer' }] }, it: { t: 'Sono spagnolo', alt: [{ t: 'Sono spagnola', nota: 'si lo dice una mujer' }] }, de: { t: 'Ich bin Spanier', alt: [{ t: 'Ich bin Spanierin', nota: 'si lo dice una mujer' }] },
          ja: { t: 'スペイン人です', lec: 'スペインじんです', rom: 'Supein-jin desu' }, ko: { t: '저는 스페인 사람이에요', rom: 'jeoneun Seupein saramieyo' }, zh: { t: '我是西班牙人', rom: 'wǒ shì Xībānyá rén' }
        }
      ]
    },
    {
      id: 'estoy-estado-lugar', tipo: 'patron', nivel: 1, sentido: 'estar en un estado o en un lugar',
      nota: 'El español usa el mismo verbo para estado y lugar; varios idiomas los separan o cambian de construcción.',
      es: 'Estoy ___',
      en: "I'm ___",
      fr: 'Je suis ___',
      it: { t: 'Sto ___', nota: 'Para cómo te encuentras (sto bene). Con muchos adjetivos y lugares se usa sono: sono stanco, sono in albergo.', alt: [{ t: 'Sono ___', nota: 'Con muchos lugares, cualidades e identidades.' }] },
      de: 'Ich bin ___',
      ja: { t: '___です', rom: '___ desu', nota: 'Con sustantivos y adjetivos nominales. Los adjetivos japoneses también se conjugan.', alt: [{ t: '___にいます', rom: '___ ni imasu', nota: 'Personas o animales en un lugar. Para cosas: ___にあります.' }] },
      ko: { t: '___이에요/예요', rom: '___ ieyo/yeyo', nota: 'Solo con sustantivos; los adjetivos coreanos se conjugan solos.', alt: [{ t: '___에 있어요', rom: '___ e isseoyo', nota: 'Para estar en un lugar.' }] },
      zh: { t: '我很___', rom: 'wǒ hěn ___', nota: 'Con adjetivos, 很 hace sonar natural la frase; no siempre significa "muy".', alt: [{ t: '我在___', rom: 'wǒ zài ___', nota: 'Para estar en un lugar.' }] },
      ejemplos: [
        {
          es: 'Estoy cansado', en: "I'm tired", fr: 'Je suis fatigué', it: 'Sono stanco', de: 'Ich bin müde',
          ja: { t: '疲れています', lec: 'つかれています', rom: 'tsukarete imasu' }, ko: { t: '피곤해요', rom: 'pigonhaeyo' }, zh: { t: '我累了', rom: 'wǒ lèi le' }
        },
        {
          es: 'Estoy en el hotel', en: "I'm at the hotel", fr: "Je suis à l'hôtel", it: 'Sono in albergo', de: 'Ich bin im Hotel',
          ja: { t: 'ホテルにいます', rom: 'hoteru ni imasu' }, ko: { t: '호텔에 있어요', rom: 'hotere isseoyo' }, zh: { t: '我在酒店', rom: 'wǒ zài jiǔdiàn' }
        }
      ]
    },
    {
      id: 'tengo-algo', tipo: 'patron', nivel: 1, sentido: 'tener o poseer algo',
      nota: 'En coreano la posesión se construye con "existe" (있다); en japonés, los objetos con 持っています y las personas con います ("existe"); en chino 有 funciona de forma muy parecida a "tener".',
      es: 'Tengo ___',
      en: 'I have ___',
      fr: "J'ai ___",
      it: 'Ho ___',
      de: 'Ich habe ___',
      ja: { t: '___を持っています', lec: '___をもっています', rom: '___ o motte imasu', nota: 'Para objetos poseídos. Con personas y animales se usa います.', alt: [{ t: '___がいます', rom: '___ ga imasu', nota: 'Para personas y animales: hermanos, hijos, mascotas.' }] },
      ko: { t: '___이/가 있어요', rom: '___ i/ga isseoyo', nota: '이 tras consonante y 가 tras vocal. Literalmente es algo como "existe para mí".' },
      zh: { t: '我有___', rom: 'wǒ yǒu ___' },
      ejemplos: [
        {
          es: 'Tengo dos hermanos', en: 'I have two brothers', fr: "J'ai deux frères", it: 'Ho due fratelli', de: 'Ich habe zwei Brüder',
          ja: { t: '兄弟が二人います', lec: 'きょうだいがふたりいます', rom: 'kyōdai ga futari imasu' }, ko: { t: '형제가 두 명 있어요', rom: 'hyeongjega du myeong isseoyo' }, zh: { t: '我有两个兄弟', rom: 'wǒ yǒu liǎng ge xiōngdì' }
        },
        {
          es: 'Tengo un coche', en: 'I have a car', fr: "J'ai une voiture", it: 'Ho una macchina', de: 'Ich habe ein Auto',
          ja: { t: '車を持っています', lec: 'くるまをもっています', rom: 'kuruma o motte imasu' }, ko: { t: '차가 있어요', rom: 'chaga isseoyo' }, zh: { t: '我有一辆车', rom: 'wǒ yǒu yí liàng chē' }
        }
      ]
    },
    {
      id: 'hay-no-hay', tipo: 'patron', nivel: 1, sentido: 'decir que algo existe o no existe',
      nota: 'Fíjate en la negación: en francés aparece de, en alemán kein se flexiona y en chino se cambia a 没有.',
      es: 'Hay ___ / no hay ___',
      en: { t: "There is ___ / there isn't ___", alt: [{ t: "There are ___ / there aren't ___", nota: 'Con sustantivos en plural.' }] },
      fr: { t: "Il y a ___ / il n'y a pas de ___", nota: 'En negativo, un/une/des suele convertirse en de.' },
      it: { t: "C'è ___ / non c'è ___", alt: [{ t: 'Ci sono ___ / non ci sono ___', nota: 'Con sustantivos en plural.' }] },
      de: { t: 'Es gibt ___ / es gibt kein ___', nota: 'kein cambia según género, número y caso: keine Bank, keine Banken.' },
      ja: { t: '___があります / ___がありません', rom: '___ ga arimasu / ___ ga arimasen', nota: 'Para cosas. En la negación también es muy natural topicalizar con は. Con personas y animales: います / いません.' },
      ko: { t: '___이/가 있어요 / ___이/가 없어요', rom: '___ i/ga isseoyo / ___ i/ga eopseoyo', nota: 'La misma partícula rodea a los dos verbos de existencia.' },
      zh: { t: '有___ / 没有___', rom: 'yǒu ___ / méiyǒu ___', nota: '没 es la negación especial de 有; no se usa 不.' },
      ejemplos: [
        {
          es: { t: 'Hay un banco cerca', nota: 'banco = entidad financiera' }, en: 'There is a bank nearby', fr: "Il y a une banque près d'ici", it: "C'è una banca qui vicino", de: 'Es gibt eine Bank hier in der Nähe',
          ja: { t: '近くに銀行があります', lec: 'ちかくにぎんこうがあります', rom: 'chikaku ni ginkō ga arimasu' }, ko: { t: '근처에 은행이 있어요', rom: 'geuncheoe eunhaengi isseoyo' }, zh: { t: '附近有一家银行', rom: 'fùjìn yǒu yì jiā yínháng' }
        },
        {
          es: 'No hay wifi', en: "There's no Wi-Fi", fr: "Il n'y a pas de wifi", it: "Non c'è il wifi", de: 'Es gibt kein WLAN',
          ja: { t: 'Wi-Fiはありません', rom: 'waifai wa arimasen' }, ko: { t: '와이파이가 없어요', rom: 'waipaiga eopseoyo' }, zh: { t: '没有无线网', rom: 'méiyǒu wúxiànwǎng' }
        }
      ]
    },
    {
      id: 'ser-vs-estar', tipo: 'regla', nivel: 2, sentido: 'cómo se reparte ser/estar en cada idioma',
      nota: 'La guía rápida española es ser = identidad, origen, profesión y rasgos; estar = estado, localización y resultado. Es una orientación, no una ley perfecta.',
      es: { t: 'ser = identidad · estar = estado/lugar', nota: 'Soy español, estoy cansado, estoy en el hotel.' },
      en: { t: 'be cubre casi todo', nota: 'Un solo verbo para identidad, estado y lugar: I am Spanish, tired, at the hotel.' },
      fr: { t: 'être cubre casi todo', nota: 'Como en inglés, pero ojo: varios estados físicos van con avoir (j\'ai faim, j\'ai froid).' },
      it: { t: 'essere/stare con otro reparto', nota: 'Sto bene (estoy bien), sono stanco (estoy cansado), sono in albergo (estoy en el hotel): no copia al español.' },
      de: { t: 'sein cubre casi todo', nota: 'Un solo verbo central, aunque muchos estados van con haben o con mir ist: mir ist kalt.' },
      ja: { t: 'です ・ います ・ あります', rom: 'desu · imasu · arimasu', nota: 'です identifica; います sitúa o indica existencia de personas/animales; あります, de cosas. Los adjetivos se conjugan aparte.' },
      ko: { t: '이다 ・ 있다', rom: 'ida · itda', nota: '이다 identifica y 있다 sitúa, posee o indica existencia. Los adjetivos son verbos descriptivos y no necesitan cópula.' },
      zh: { t: '是 ・ 在 ・ 有', rom: 'shì · zài · yǒu', nota: '是 identifica, 在 localiza y 有 posee o afirma existencia. Con adjetivos suele bastar 很: 我很累.' },
      ejemplos: [
        {
          es: { t: 'Soy español', alt: [{ t: 'Soy española', nota: 'si lo dice una mujer' }] }, en: "I'm Spanish", fr: { t: 'Je suis espagnol', alt: [{ t: 'Je suis espagnole', nota: 'si lo dice una mujer' }] }, it: { t: 'Sono spagnolo', alt: [{ t: 'Sono spagnola', nota: 'si lo dice una mujer' }] }, de: { t: 'Ich bin Spanier', alt: [{ t: 'Ich bin Spanierin', nota: 'si lo dice una mujer' }] },
          ja: { t: 'スペイン人です', lec: 'スペインじんです', rom: 'Supein-jin desu' }, ko: { t: '저는 스페인 사람이에요', rom: 'jeoneun Seupein saramieyo' }, zh: { t: '我是西班牙人', rom: 'wǒ shì Xībānyá rén' }
        },
        {
          es: 'Estoy cansado', en: "I'm tired", fr: 'Je suis fatigué', it: 'Sono stanco', de: 'Ich bin müde',
          ja: { t: '疲れています', lec: 'つかれています', rom: 'tsukarete imasu' }, ko: { t: '피곤해요', rom: 'pigonhaeyo' }, zh: { t: '我累了', rom: 'wǒ lèi le' }
        },
        {
          es: 'Estoy en el hotel', en: "I'm at the hotel", fr: "Je suis à l'hôtel", it: 'Sono in albergo', de: 'Ich bin im Hotel',
          ja: { t: 'ホテルにいます', rom: 'hoteru ni imasu' }, ko: { t: '호텔에 있어요', rom: 'hotere isseoyo' }, zh: { t: '我在酒店', rom: 'wǒ zài jiǔdiàn' }
        }
      ]
    }
  ]
});
