/* Frases · Sí, no y respuestas cortas */
LINGO.tema('respuestas', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    fr: 'Para contradecir una negación existe una palabra especial: "¿No vienes?" — "¡Si!" (sí que vengo).',
    de: '"Doch" contradice una negación, igual que el "si" francés: no existe en español.',
    ja: 'Ante una pregunta negativa ("¿no vienes?"), はい confirma la negación: "es cierto, no voy".',
    ko: 'Como en japonés, 네 ante una pregunta negativa confirma la negación: cuidado con los malentendidos.',
    zh: 'No hay una palabra para "sí": se responde repitiendo el verbo de la pregunta o con 是 / 对.'
  },
  items: [
    {
      id: 'si', nivel: 1,
      nota: 'Con preguntas negativas ("¿no vienes?"), el japonés y el coreano dicen "sí" para confirmar la negación. El francés y el alemán tienen una palabra especial para contradecirla.',
      es: 'Sí',
      en: { t: 'Yes', alt: [{ t: 'Yeah', reg: 'informal' }] },
      fr: { t: 'Oui', alt: [{ t: 'Si', nota: 'Para contradecir una negación: "Tu ne viens pas ?" — "Si !" (sí que vengo).' }] },
      it: 'Sì',
      de: { t: 'Ja', pron: 'ya', alt: [{ t: 'Doch', nota: 'Para contradecir una negación: "Kommst du nicht?" — "Doch!"' }] },
      ja: {
        t: 'はい', rom: 'hai', nota: 'También significa "te escucho": que alguien diga はい no implica que esté de acuerdo.',
        alt: [{ t: 'うん', rom: 'un', reg: 'informal' }]
      },
      ko: { t: '네', rom: 'ne', alt: [{ t: '응', rom: 'eung', reg: 'informal' }] },
      zh: {
        t: '是', rom: 'shì', aprox: true, lit: 'ser', nota: 'Solo vale cuando la pregunta va con 是; lo normal es responder repitiendo el verbo: "¿Quieres?" — 想 (quiero).',
        alt: [{ t: '对', rom: 'duì', lit: 'correcto', nota: 'Para confirmar una información.' }]
      }
    },
    {
      id: 'no', nivel: 1,
      es: 'No',
      en: { t: 'No', alt: [{ t: 'Nope', reg: 'informal' }] },
      fr: { t: 'Non', alt: [{ t: 'Nan', reg: 'informal' }] },
      it: 'No',
      de: { t: 'Nein', alt: [{ t: 'Nee', reg: 'informal' }] },
      ja: {
        t: 'いいえ', rom: 'iie', nota: 'El no directo suena seco; a menudo se rehúsa con un ちょっと… (es que…) y una sonrisa incómoda.',
        alt: [{ t: 'ううん', rom: 'uun', reg: 'informal' }]
      },
      ko: { t: '아니요', rom: 'aniyo', alt: [{ t: '아니', rom: 'ani', reg: 'informal' }] },
      zh: {
        t: '不是', rom: 'bú shì', aprox: true, nota: '不 sube a bú delante de cuarto tono. Solo vale contra preguntas con 是; lo normal es negar con el verbo de la pregunta.',
        alt: [{ t: '不对', rom: 'bú duì', lit: 'no correcto' }]
      }
    },
    {
      id: 'vale', nivel: 1, sentido: 'aceptar lo que te dicen',
      es: { t: 'Vale', nota: 'El comodín de España; en Latinoamérica suena españolísimo.' },
      en: { t: 'OK', alt: [{ t: 'Alright' }, { t: 'Sure' }] },
      fr: { t: 'OK', nota: 'Los franceses dicen OK constantemente; también vale d\'accord.', alt: [{ t: 'D\'accord' }] },
      it: { t: 'Va bene', alt: [{ t: 'OK' }] },
      de: { t: 'Okay', alt: [{ t: 'Alles klar', nota: 'Muy habitual al cerrar un trato o una explicación.' }] },
      ja: {
        t: 'わかりました', rom: 'wakarimashita', lit: 'he entendido',
        alt: [
          { t: 'オッケー', rom: 'okkē', reg: 'informal' },
          { t: 'わかった', rom: 'wakatta', reg: 'informal' }
        ]
      },
      ko: { t: '알겠어요', rom: 'algesseoyo', lit: 'he entendido', alt: [{ t: '알겠어', rom: 'algesseo', reg: 'informal' }] },
      zh: {
        t: '好', rom: 'hǎo',
        alt: [
          { t: '行', rom: 'xíng', nota: 'Tan habitual como 好.' },
          { t: '好的', rom: 'hǎo de' }
        ]
      }
    },
    {
      id: 'claro', nivel: 1, sentido: 'por supuesto',
      es: { t: 'Claro', alt: [{ t: 'Por supuesto' }] },
      en: { t: 'Of course', alt: [{ t: 'Sure', nota: 'Lo más habitual en EE. UU.' }] },
      fr: { t: 'Bien sûr', alt: [{ t: 'Bien entendu', reg: 'cortes' }] },
      it: { t: 'Certo', alt: [{ t: 'Certamente', reg: 'cortes' }] },
      de: { t: 'Natürlich', alt: [{ t: 'Klar', nota: 'Los alemanes lo dicen constantemente.' }] },
      ja: { t: 'もちろんです', rom: 'mochiron desu', alt: [{ t: 'もちろん', rom: 'mochiron', reg: 'neutro' }] },
      ko: { t: '물론이에요', rom: 'mullonieyo', alt: [{ t: '그럼요', rom: 'geureomyo', nota: 'Muy natural en conversación.' }] },
      zh: { t: '当然', rom: 'dāngrán' }
    },
    {
      id: 'de-acuerdo', nivel: 1, sentido: 'aceptando un plan o trato',
      es: { t: 'De acuerdo', alt: [{ t: 'Estoy de acuerdo', nota: 'Con opiniones.' }] },
      en: { t: 'Agreed', alt: [{ t: 'Sounds good', nota: 'Lo más habitual al cerrar planes.' }] },
      fr: { t: 'D\'accord', alt: [{ t: 'Ça marche', nota: 'Muy usado al cerrar planes: "trato hecho".' }] },
      it: { t: 'D\'accordo' },
      de: { t: 'Einverstanden', alt: [{ t: 'Abgemacht', lit: 'tratado', nota: 'Trato hecho.' }] },
      ja: {
        t: '承知しました', lec: 'しょうちしました', rom: 'shōchi shimashita', reg: 'cortes', nota: 'La fórmula del trabajo al aceptar algo.',
        alt: [{ t: 'いいですよ', rom: 'ii desu yo', reg: 'neutro', lit: 'está bien' }]
      },
      ko: {
        t: '알겠습니다', rom: 'algesseumnida', reg: 'cortes', nota: 'En el trabajo, al aceptar.',
        alt: [{ t: '좋아요', rom: 'joayo', reg: 'neutro', lit: 'me gusta / bien' }]
      },
      zh: {
        t: '好的', rom: 'hǎo de',
        alt: [
          { t: '没问题', rom: 'méi wèntí', lit: 'no hay problema' },
          { t: '同意', rom: 'tóngyì', reg: 'cortes', nota: 'Formal, en reuniones.' }
        ]
      }
    },
    {
      id: 'no-se', nivel: 1,
      es: 'No sé',
      en: 'I don\'t know',
      fr: { t: 'Je ne sais pas', alt: [{ t: 'Je sais pas', reg: 'informal', nota: 'Hablando, el "ne" se pierde.' }] },
      it: 'Non lo so',
      de: 'Ich weiß nicht',
      ja: {
        t: 'わかりません', rom: 'wakarimasen', nota: 'Vale tanto para "no sé" como para "no entiendo".',
        alt: [{ t: '知りません', lec: 'しりません', rom: 'shirimasen', nota: 'Literal "no lo sé"; puede sonar seco, como "no es asunto mío".' }]
      },
      ko: { t: '모르겠어요', rom: 'moreugesseoyo', nota: 'La forma suave y cortés; 몰라요 es correcto pero más seco.', alt: [{ t: '몰라요', rom: 'mollayo', reg: 'neutro' }, { t: '몰라', rom: 'molla', reg: 'informal' }] },
      zh: { t: '我不知道', rom: 'wǒ bù zhīdào', alt: [{ t: '不知道', rom: 'bù zhīdào', nota: 'Sin el "yo": lo más habitual hablando.' }] }
    },
    {
      id: 'genial', nivel: 1,
      es: { t: '¡Genial!', alt: [{ t: '¡Estupendo!' }] },
      en: { t: 'Great!', alt: [{ t: 'Awesome!', reg: 'informal', nota: 'Muy frecuente en EE. UU.' }] },
      fr: { t: 'Génial !', alt: [{ t: 'Super !' }] },
      it: { t: 'Fantastico!', alt: [{ t: 'Grande!', reg: 'informal', nota: 'Muy italiano, con entusiasmo.' }] },
      de: { t: 'Toll!', alt: [{ t: 'Super!' }, { t: 'Klasse!' }] },
      ja: { t: 'いいですね', rom: 'ii desu ne', lit: 'qué bien', alt: [{ t: 'すごい', rom: 'sugoi', reg: 'informal', nota: '¡Alucinante!: se dice muchísimo, a cualquier edad.' }] },
      ko: { t: '좋아요', rom: 'joayo', alt: [{ t: '대박', rom: 'daebak', reg: 'informal', nota: 'Jerga muy extendida: "increíble".' }] },
      zh: { t: '太好了', rom: 'tài hǎo le', lit: 'demasiado bien', nota: 'El molde 太…了 marca la exclamación.', alt: [{ t: '棒极了', rom: 'bàng jí le', reg: 'informal' }] }
    },
    {
      id: 'quiza', nivel: 2,
      es: { t: 'Quizá', alt: [{ t: 'Quizás' }, { t: 'Tal vez' }] },
      en: { t: 'Maybe', alt: [{ t: 'Perhaps', reg: 'cortes' }] },
      fr: 'Peut-être',
      it: { t: 'Forse', alt: [{ t: 'Magari', nota: 'Con matiz de ilusión: "ojalá que sí".' }] },
      de: 'Vielleicht',
      ja: { t: 'たぶん', rom: 'tabun', alt: [{ t: 'もしかしたら', rom: 'moshikashitara', nota: 'Menos probable: "quizá, quién sabe".' }] },
      ko: { t: '아마도요', rom: 'amadoyo', nota: 'Como respuesta suelta se añade 요 por cortesía; dentro de la frase va 아마 (ama): 아마 올 거예요.', alt: [{ t: '아마', rom: 'ama', reg: 'informal' }] },
      zh: { t: '可能', rom: 'kěnéng', nota: 'Como respuesta sola suele añadirse 吧: 可能吧.', alt: [{ t: '也许', rom: 'yěxǔ' }] }
    },
    {
      id: 'exacto', nivel: 2,
      es: 'Exacto',
      en: { t: 'Exactly', alt: [{ t: 'That\'s right' }] },
      fr: { t: 'Exactement', alt: [{ t: 'Tout à fait', nota: 'Muy francés, algo más cuidado.' }] },
      it: 'Esatto',
      de: { t: 'Genau', nota: 'Los alemanes lo dicen constantemente en conversación.', alt: [{ t: 'Stimmt' }] },
      ja: { t: 'その通りです', lec: 'そのとおりです', rom: 'sono tōri desu', lit: 'es tal cual', alt: [{ t: 'そうです', rom: 'sō desu', reg: 'neutro', nota: 'El "eso es" de cada día.' }] },
      ko: { t: '맞아요', rom: 'majayo', alt: [{ t: '맞아', rom: 'maja', reg: 'informal' }] },
      zh: { t: '没错', rom: 'méi cuò', lit: 'no hay error', alt: [{ t: '对', rom: 'duì' }] }
    },
    {
      id: 'ni-idea', nivel: 2,
      nota: 'Con un desconocido, la versión corta puede sonar seca en varios idiomas; muchas veces se suaviza con la entonación o con una disculpa breve.',
      es: 'Ni idea',
      en: { t: 'I have no idea', alt: [{ t: 'No idea', reg: 'informal' }] },
      fr: { t: 'Aucune idée', lit: 'ninguna idea', alt: [{ t: "Je n'en ai aucune idée", nota: 'La frase completa, un poco más cuidada.' }] },
      it: { t: 'Non ne ho idea', alt: [{ t: 'Boh!', reg: 'informal', nota: 'Muy italiano, con gesto de hombros.' }] },
      de: { t: 'Keine Ahnung', lit: 'ninguna idea', nota: 'Muy común, pero puede sonar brusco. Más suave: Das weiß ich leider nicht.' },
      ja: { t: '全然わかりません', lec: 'ぜんぜんわかりません', rom: 'zenzen wakarimasen', lit: 'no entiendo en absoluto', alt: [{ t: 'さあ', lec: 'さあ', rom: 'saa', reg: 'informal', nota: 'Con los hombros caídos: el boh japonés.' }] },
      ko: { t: '잘 모르겠어요', rom: 'jal moreugesseoyo', nota: 'Lo que más se oye: suave, «no sabría decirle».', alt: [{ t: '전혀 몰라요', rom: 'jeonhyeo mollayo', nota: 'Más fuerte: ni idea en absoluto.' }] },
      zh: { t: '完全不知道', rom: 'wánquán bù zhīdào', lit: 'completamente no sé', alt: [{ t: '不知道', rom: 'bù zhīdào', nota: 'La respuesta corta normal.' }] }
    },
    {
      id: 'depende', nivel: 2,
      es: 'Depende',
      en: 'It depends',
      fr: 'Ça dépend',
      it: 'Dipende',
      de: { t: 'Kommt darauf an', lit: 'llega encima de eso', alt: [{ t: 'Kommt drauf an', reg: 'informal' }] },
      ja: {
        t: '場合によります', lec: 'ばあいによります', rom: 'baai ni yorimasu', lit: 'según el caso',
        alt: [
          { t: 'ケースバイケースです', rom: 'kēsu bai kēsu desu', nota: 'Muy habitual hablando.' },
          { t: 'それ次第です', lec: 'それしだいです', rom: 'sore shidai desu', lit: 'según eso', nota: 'Solo si ya se ha dicho de qué depende.' }
        ]
      },
      ko: {
        t: '경우에 따라 달라요', rom: 'gyeongue ttara dallayo', lit: 'cambia según el caso',
        alt: [{ t: '사람 나름이에요', rom: 'saram nareumieyo', lit: 'según la persona', nota: 'Muy habitual; 나름 siempre va tras aquello de lo que depende.' }]
      },
      zh: {
        t: '看情况', rom: 'kàn qíngkuàng', lit: 'mira la situación',
        alt: [{ t: '不一定', rom: 'bù yídìng', lit: 'no seguro', nota: 'Se pronuncia "bù yídìng": 一 delante de cuarto tono sube.' }]
      }
    },
    {
      id: 'ojala', nivel: 2,
      es: { t: 'Ojalá', nota: 'Del árabe hispánico: «si Alá quiere».' },
      en: { t: 'I hope so', alt: [{ t: 'Hopefully', nota: 'Adverbio; no siempre funciona como respuesta sola.' }] },
      fr: { t: "J'espère", lit: 'espero', alt: [{ t: 'Si seulement', nota: 'Para lo difícil o imposible: «ojalá pudiera».' }] },
      it: { t: 'Magari', nota: 'Como respuesta sola es ojalá; dentro de frase también puede ser quizá.', alt: [{ t: 'Speriamo' }] },
      de: 'Hoffentlich',
      ja: { t: 'そうだといいですね', lec: 'そうだといいですね', rom: 'sō da to ii desu ne', nota: 'No hay una palabra única: se construye con ～といい (sería bueno que…).', alt: [{ t: 'だといいね', rom: 'da to ii ne', reg: 'informal' }] },
      ko: { t: '그랬으면 좋겠어요', rom: 'geuraesseumyeon jokesseoyo', nota: 'El deseo se construye así: -으면 좋겠어요 (sería bueno que…).', alt: [{ t: '그러길 바라요', rom: 'geureogil barayo' }] },
      zh: { t: '希望如此', rom: 'xīwàng rúcǐ', lit: 'espero que así sea', alt: [{ t: '但愿如此', rom: 'dànyuàn rúcǐ', nota: 'Un punto más literario.' }] }
    },
    {
      id: 'en-serio', nivel: 1, ver: ['ah-si-de-verdad'],
      es: { t: '¿En serio?', alt: [{ t: '¿De verdad?' }] },
      en: { t: 'Really?', alt: [{ t: 'Are you serious?', nota: 'Más fuerte: puede sonar a reproche.' }] },
      fr: { t: 'Vraiment ?', alt: [{ t: 'Sérieux ?', reg: 'informal', nota: 'Muy habitual.' }] },
      it: { t: 'Davvero?', alt: [{ t: 'Sul serio?', lit: 'sobre serio' }] },
      de: { t: 'Wirklich?', alt: [{ t: 'Echt?', nota: 'Lo que más se oye.' }] },
      ja: { t: '本当ですか', lec: 'ほんとうですか', rom: 'hontō desu ka', reg: 'cortes', alt: [{ t: 'ほんと？', lec: 'ほんと？', rom: 'honto?', reg: 'informal', nota: 'La forma corta que más suena en conversación.' }] },
      ko: { t: '정말이에요?', rom: 'jeongmarieyo?', reg: 'cortes', alt: [{ t: '진짜?', rom: 'jinjja?', reg: 'informal', nota: 'Omnipresente entre amigos.' }] },
      zh: { t: '真的吗？', rom: 'zhēn de ma', lit: '¿verdadero?', nota: '吗 hace la pregunta; si la quitas, la subida de tono basta: 真的？', alt: [{ t: '真的？', rom: 'zhēn de', reg: 'informal' }] }
    },
    {
      id: 'me-da-igual', nivel: 2,
      nota: 'Cuidado con el tono: indiferencia amable («me vale cualquiera») y desinterés («me importa poco») no son la misma cosa.',
      es: { t: 'Me da igual', alt: [{ t: 'Me da lo mismo' }] },
      en: { t: "I don't mind", nota: "I don't care suena a desinterés o borde: cuidado." },
      fr: { t: "Ça m'est égal", lit: 'eso me es igual' },
      it: { t: 'Per me è lo stesso', alt: [{ t: 'Non mi importa', nota: 'Más directo.' }] },
      de: { t: 'Das ist mir egal', lit: 'eso me es igual', alt: [{ t: 'Mir egal', reg: 'informal' }] },
      ja: { t: 'どちらでもいいです', lec: 'どちらでもいいです', rom: 'dochira demo ii desu', lit: 'cualquiera de las dos está bien', nota: 'Eligiendo entre dos cosas; para cualquier cosa sirve 何でもいいです.', alt: [{ t: '何でもいいです', lec: 'なんでもいいです', rom: 'nan demo ii desu' }] },
      ko: { t: '상관없어요', rom: 'sanggwaneopseoyo', lit: 'no importa' },
      zh: { t: '我都可以', rom: 'wǒ dōu kěyǐ', lit: 'todo me vale', alt: [{ t: '随便', rom: 'suíbiàn', reg: 'informal', nota: '«Como sea»: puede sonar despreocupado.' }] }
    },
    {
      id: 'ni-de-broma', nivel: 2, sentido: 'negativa rotunda, "de eso nada"', ver: ['todavia-no'],
      es: { t: 'Ni de broma', alt: [{ t: 'De eso nada' }] },
      en: { t: 'No way', alt: [{ t: 'No chance', reg: 'informal' }] },
      fr: { t: 'Pas question', lit: 'no cuestión', alt: [{ t: 'Hors de question', reg: 'cortes' }] },
      it: { t: 'Neanche per sogno', lit: 'ni por sueño', alt: [{ t: 'Assolutamente no', reg: 'neutro' }] },
      de: { t: 'Auf keinen Fall', lit: 'en ningún caso', alt: [{ t: 'Niemals', nota: 'Más seco.' }] },
      ja: { t: '絶対に無理です', lec: 'ぜったいにむりです', rom: 'zettai ni muri desu', lit: 'imposible del todo', nota: 'Negativa firme pero correcta.', alt: [{ t: '絶対にだめです', lec: 'ぜったいにだめです', rom: 'zettai ni dame desu', nota: 'Para negar un permiso.' }, { t: 'ありえない', rom: 'arienai', reg: 'informal', lit: 'no puede ser', nota: 'Más bien incredulidad: «¡imposible!».' }] },
      ko: { t: '절대 안 돼요', rom: 'jeoldae an dwaeyo', lit: 'de ningún modo se puede', nota: 'Negativa firme.', alt: [{ t: '말도 안 돼요', rom: 'maldo an dwaeyo', lit: 'no tiene sentido', nota: 'Más bien «¡qué disparate!»: rechaza una idea absurda.' }] },
      zh: { t: '绝对不行', rom: 'juéduì bù xíng', lit: 'de ningún modo vale', nota: 'Negativa rotunda.', alt: [{ t: '没门儿', rom: 'méi ménr', reg: 'informal', lit: 'no hay puerta' }, { t: '怎么可能', rom: 'zěnme kěnéng', lit: 'cómo posible', nota: 'Más bien incredulidad: «¡cómo va a ser!».' }] }
    }
  ]
});
