/* Frases · Por favor, gracias, perdón */
LINGO.tema('cortesia', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'Los angloparlantes piden perdón constantemente ("sorry") incluso por rozarse: es cortesía, no culpa.',
    fr: '"Je vous en prie" es a la vez el "no hay de qué" formal y el "adelante" al ceder el paso.',
    it: '"Prego" vale para de nada y para adelante: el gesto decide.',
    de: '"Bitte" es por favor, de nada y adelante: el contexto decide.',
    ja: 'すみません (sumimasen) lo es casi todo: perdón, disculpe y hasta gracias por una molestia.',
    ko: '감사합니다 es la fórmula más formal; 고맙습니다 suena más cercana. Las dos valen con desconocidos.',
    zh: 'Para errores leves se usa 不好意思 (bù hǎoyìsi); 对不起 (duìbuqǐ) es para disculpas de verdad.'
  },
  items: [
    {
      id: 'gracias', nivel: 1,
      es: 'Gracias',
      en: { t: 'Thank you', alt: [{ t: 'Thanks', reg: 'informal' }] },
      fr: 'Merci',
      it: 'Grazie',
      de: { t: 'Danke', alt: [{ t: 'Danke schön' }] },
      ja: { t: 'ありがとうございます', rom: 'arigatō gozaimasu', reg: 'cortes', alt: [{ t: 'ありがとう', rom: 'arigatō', reg: 'informal' }] },
      ko: {
        t: '감사합니다', rom: 'gamsahamnida', reg: 'cortes',
        alt: [
          { t: '고맙습니다', rom: 'gomapseumnida', reg: 'cortes', nota: 'Un punto más cercana y menos formal.' },
          { t: '고마워', rom: 'gomawo', reg: 'informal' }
        ]
      },
      zh: { t: '谢谢', rom: 'xièxie', alt: [{ t: '谢谢你', rom: 'xièxie nǐ', nota: 'Agradeciendo a alguien concreto.' }] }
    },
    {
      id: 'por-favor', nivel: 1,
      es: 'Por favor',
      en: 'Please',
      fr: { t: 'S\'il vous plaît', pron: 'sil vu plé', alt: [{ t: 'S\'il te plaît', reg: 'informal' }] },
      it: { t: 'Per favore', alt: [{ t: 'Per piacere' }] },
      de: 'Bitte',
      ja: { t: 'お願いします', lec: 'おねがいします', rom: 'onegaishimasu', aprox: true, nota: 'No se añade a cada frase: va al final de la petición (コーヒーをお願いします). Sola sirve al entregar algo o al confirmar un pedido.' },
      ko: { t: '부탁합니다', rom: 'butakamnida', aprox: true, nota: 'No se añade a cada frase: la cortesía va en la terminación del verbo (주세요). Esto es "se lo ruego", para favores serios.' },
      zh: { t: '请', rom: 'qǐng', aprox: true, nota: 'Va delante del verbo: 请进 (pase), 请坐 (siéntese). No se dice solo como en español.' }
    },
    {
      id: 'muchas-gracias', nivel: 1,
      es: 'Muchas gracias',
      en: { t: 'Thank you very much', alt: [{ t: 'Thanks a lot', reg: 'informal' }] },
      fr: 'Merci beaucoup',
      it: { t: 'Grazie mille', lit: 'mil gracias', alt: [{ t: 'Molte grazie' }] },
      de: { t: 'Vielen Dank', alt: [{ t: 'Danke sehr' }] },
      ja: { t: 'どうもありがとうございます', rom: 'dōmo arigatō gozaimasu', reg: 'cortes', alt: [{ t: 'どうも', rom: 'dōmo', reg: 'informal', nota: 'El gracias rápido de cada día, con una leve inclinación.' }] },
      ko: { t: '정말 감사합니다', rom: 'jeongmal gamsahamnida', reg: 'cortes', alt: [{ t: '정말 고맙습니다', rom: 'jeongmal gomapseumnida' }] },
      zh: { t: '非常感谢', rom: 'fēicháng gǎnxiè', alt: [{ t: '多谢', rom: 'duōxiè' }] }
    },
    {
      id: 'de-nada', nivel: 1,
      es: 'De nada',
      en: { t: 'You\'re welcome', alt: [{ t: 'No problem', reg: 'informal' }] },
      fr: { t: 'De rien', alt: [{ t: 'Je t\'en prie', reg: 'informal', nota: 'Con el plural o el desconocido: je vous en prie.' }] },
      it: { t: 'Prego', alt: [{ t: 'Di niente' }] },
      de: { t: 'Bitte', alt: [{ t: 'Bitte schön' }] },
      ja: { t: 'どういたしまして', rom: 'dō itashimashite', nota: 'Es la fórmula de libro; hablando se oye más いいえ entre conocidos.', alt: [{ t: 'いいえ', rom: 'iie', reg: 'informal', lit: 'no' }] },
      ko: { t: '천만에요', rom: 'cheonmaneyo', nota: 'La de los libros; hoy suena algo anticuada y se oye más 아니에요.', alt: [{ t: '아니에요', rom: 'anieyo', lit: 'no es nada' }] },
      zh: {
        t: '不客气', rom: 'bú kèqi', lit: 'no cortesía', nota: 'Se pronuncia "bú kèqi": 不 delante de cuarto tono sube.',
        alt: [{ t: '不用谢', rom: 'bú yòng xiè', lit: 'no hace falta agradecer' }]
      }
    },
    {
      id: 'perdon', nivel: 1, sentido: 'disculparse por un error leve',
      es: { t: 'Perdón', alt: [{ t: 'Perdona', reg: 'informal' }] },
      en: { t: 'Sorry', alt: [{ t: 'Excuse me', nota: 'Al pasar entre la gente o molestar levemente.' }] },
      fr: { t: 'Pardon', pron: 'pardón', alt: [{ t: 'Désolé', nota: 'Désolée si lo dice una mujer (suena igual).' }] },
      it: { t: 'Scusi', reg: 'cortes', nota: 'La misma palabra vale para llamar la atención.', alt: [{ t: 'Scusa', reg: 'informal' }] },
      de: { t: 'Entschuldigung', pron: 'entshúldigung', nota: 'Vale también para llamar la atención.', alt: [{ t: 'Sorry', reg: 'informal', nota: 'Los alemanes lo dicen mucho.' }] },
      ja: {
        t: 'すみません', rom: 'sumimasen', nota: 'La palabra comodín: perdón, disculpe y hasta gracias por una molestia.',
        alt: [
          { t: 'ごめんなさい', rom: 'gomen nasai', reg: 'neutro', nota: 'Con familia y amigos.' },
          { t: '申し訳ありません', lec: 'もうしわけありません', rom: 'mōshiwake arimasen', reg: 'cortes', nota: 'La disculpa seria del trabajo.' }
        ]
      },
      ko: { t: '죄송합니다', rom: 'joesonghamnida', reg: 'cortes', alt: [{ t: '미안해요', rom: 'mianhaeyo', reg: 'neutro', nota: 'Más ligera; con desconocidos mejor 죄송합니다.' }] },
      zh: { t: '不好意思', rom: 'bù hǎoyìsi', nota: 'Para lo leve: llegar tarde un minuto, molestar, pisar un pie. Para errores de verdad, 对不起.' }
    },
    {
      id: 'disculpe', nivel: 1, sentido: 'llamar la atención de un desconocido',
      es: { t: 'Perdone', alt: [{ t: 'Disculpe' }, { t: 'Perdona', reg: 'informal' }] },
      en: 'Excuse me',
      fr: { t: 'Excusez-moi', alt: [{ t: 'Excuse-moi', reg: 'informal' }] },
      it: { t: 'Scusi', reg: 'cortes', alt: [{ t: 'Scusa', reg: 'informal' }] },
      de: 'Entschuldigung',
      ja: { t: 'すみません', rom: 'sumimasen', nota: 'También para llamar al camarero: se levanta la mano y se dice sumimasen.' },
      ko: {
        t: '저기요', rom: 'jeogiyo', lit: '¡allí!', nota: 'Así se llama al camarero o a quien pasa por la calle.',
        alt: [{ t: '실례합니다', rom: 'sillyehamnida', reg: 'cortes', lit: 'hago una descortesía' }]
      },
      zh: {
        t: '不好意思', rom: 'bù hǎoyìsi', nota: 'La misma palabra que para disculparse por algo leve.',
        alt: [{ t: '请问', rom: 'qǐngwèn', lit: 'por favor, pregunto', nota: 'Justo antes de hacer una pregunta a un desconocido.' }]
      }
    },
    {
      id: 'lo-siento', nivel: 1, sentido: 'disculparse por algo serio o dar el pésame leve',
      es: { t: 'Lo siento', alt: [{ t: 'Lo siento mucho' }] },
      en: { t: 'I\'m sorry', alt: [{ t: 'I\'m so sorry' }, { t: 'I apologize', reg: 'cortes' }] },
      fr: { t: 'Je suis désolé', alt: [{ t: 'Désolé', nota: 'Désolée si lo dice una mujer (suena igual).' }] },
      it: { t: 'Mi dispiace', nota: 'Más empático; para errores leves basta scusi.' },
      de: { t: 'Es tut mir leid', lit: 'me causa pena', alt: [{ t: 'Entschuldigung', nota: 'Para errores leves.' }] },
      ja: {
        t: '申し訳ありません', lec: 'もうしわけありません', rom: 'mōshiwake arimasen', reg: 'cortes', nota: 'Para errores serios o en el trabajo, con inclinación.',
        alt: [{ t: 'ごめんなさい', rom: 'gomen nasai', reg: 'neutro' }]
      },
      ko: { t: '정말 죄송합니다', rom: 'jeongmal joesonghamnida', reg: 'cortes', nota: 'El coreano no gradúa como el español: la intensidad se marca añadiendo 정말 (de verdad) o con el gesto.' },
      zh: { t: '对不起', rom: 'duìbuqǐ', lit: 'no estoy a tu altura', nota: 'La disculpa de verdad; para cosas leves queda demasiado fuerte.' }
    },
    {
      id: 'no-pasa-nada', nivel: 2, sentido: 'responder a una disculpa',
      es: { t: 'No pasa nada', alt: [{ t: 'No se preocupe' }] },
      en: { t: 'It\'s OK', alt: [{ t: 'No worries', reg: 'informal' }] },
      fr: { t: 'Ce n\'est pas grave', alt: [{ t: 'Pas de problème' }] },
      it: { t: 'Non fa niente', alt: [{ t: 'Non si preoccupi', reg: 'cortes' }] },
      de: { t: 'Kein Problem', alt: [{ t: 'Macht nichts' }] },
      ja: { t: '大丈夫です', lec: 'だいじょうぶです', rom: 'daijōbu desu', nota: 'La misma palabra vale para "estoy bien" y para "está bien así".', alt: [{ t: '気にしないで', lec: 'きにしないで', rom: 'ki ni shinaide', reg: 'informal', lit: 'no le des vueltas' }] },
      ko: { t: '괜찮아요', rom: 'gwaenchanayo', nota: 'Otro comodín: no pasa nada, estoy bien, está bien.', alt: [{ t: '괜찮습니다', rom: 'gwaenchanseumnida', reg: 'cortes' }] },
      zh: { t: '没关系', rom: 'méi guānxi', lit: 'no importa', alt: [{ t: '没事', rom: 'méishì' }] }
    },
    {
      id: 'con-permiso', nivel: 2, sentido: 'al pasar entre la gente o retirarse',
      es: 'Con permiso',
      en: { t: 'Excuse me', nota: 'La misma palabra que para llamar la atención.' },
      fr: { t: 'Excusez-moi', alt: [{ t: 'Pardon', nota: 'Lo más habitual para abrirse paso entre la gente.' }] },
      it: { t: 'Permesso', nota: 'Al entrar en una casa o pasar: permesso a secas.' },
      de: { t: 'Entschuldigung', nota: 'O simplemente un amable "darf ich?" al pasar.' },
      ja: { t: '失礼します', lec: 'しつれいします', rom: 'shitsurei shimasu', lit: 'hago una descortesía', nota: 'Al entrar en un despacho, retirarse de una reunión o colgar el teléfono.' },
      ko: { t: '실례합니다', rom: 'sillyehamnida', lit: 'hago una descortesía', nota: 'Misma construcción que el japonés 失礼します.' },
      zh: {
        t: '借过', rom: 'jièguò', aprox: true, lit: 'presta paso', nota: 'Para abrirse paso entre la gente. Para interrumpir una conversación: 打扰一下.',
        alt: [{ t: '打扰一下', rom: 'dǎrǎo yíxià', lit: 'molesto un momento', nota: '一 delante de cuarto tono sube: yíxià.' }]
      }
    },
    {
      id: 'adelante', nivel: 2, sentido: 'invitar a entrar o a pasar primero',
      es: { t: 'Adelante', alt: [{ t: 'Pase', reg: 'cortes' }] },
      en: { t: 'Go ahead', alt: [{ t: 'After you', nota: 'Cediendo el paso en una puerta.' }, { t: 'Come in', nota: 'Respondiendo a un golpe en la puerta.' }] },
      fr: { t: 'Je vous en prie', nota: 'El mismo "no hay de qué" formal: el gesto decide el significado.', alt: [{ t: 'Entrez', nota: 'Respondiendo a un golpe en la puerta.' }] },
      it: { t: 'Prego', nota: 'El mismo "de nada": el contexto manda.', alt: [{ t: 'Avanti', nota: 'Respondiendo a un golpe en la puerta.' }] },
      de: { t: 'Bitte', alt: [{ t: 'Nach Ihnen', nota: 'Cediendo el paso.' }] },
      ja: { t: 'どうぞ', rom: 'dōzo', nota: 'Comodín de la cortesía: adelante, aquí tiene, sírvase.' },
      ko: { t: '들어오세요', rom: 'deureooseyo', lit: 'entre', alt: [{ t: '먼저 가세요', rom: 'meonjeo gaseyo', nota: 'Para que pase primero.' }] },
      zh: { t: '请进', rom: 'qǐng jìn', lit: 'por favor, entra', alt: [{ t: '您先请', rom: 'nín xiān qǐng', reg: 'cortes', lit: 'usted primero, por favor' }] }
    },
    {
      id: 'no-hay-de-que', nivel: 2, sentido: 'respuesta formal a un agradecimiento',
      es: { t: 'No hay de qué', nota: 'Más formal o enfático que "de nada".' },
      en: { t: 'Don\'t mention it', alt: [{ t: 'My pleasure', reg: 'cortes' }] },
      fr: { t: 'Je vous en prie', reg: 'cortes', nota: 'También es el "adelante" al ceder el paso.' },
      it: { t: 'Non c\'è di che', alt: [{ t: 'Figurati', reg: 'informal' }] },
      de: { t: 'Gern geschehen', lit: 'encantado de haberlo hecho' },
      ja: { t: 'とんでもないです', rom: 'tondemonai desu', reg: 'cortes', lit: 'no es para tanto', nota: 'Más humilde que どういたしまして; típico de negocios.' },
      ko: { t: '별말씀을요', rom: 'byeolmalsseumeullyo', reg: 'cortes', lit: 'qué va a decir', nota: 'Algo ceremoniosa; entre iguales basta 아니에요.' },
      zh: { t: '别客气', rom: 'bié kèqi', aprox: true, nota: 'Literal "no seas cortés": vale para de nada y para invitar a alguien a servirse.' }
    },
    {
      id: 'salud-al-estornudar', nivel: 2,
      nota: 'En China, Japón y Corea no hay costumbre de decir nada al estornudar: no extrañe el silencio.',
      es: { t: '¡Salud!', alt: [{ t: '¡Jesús!', nota: 'Tradicional en España.' }] },
      en: 'Bless you',
      fr: { t: 'À vos souhaits', lit: 'a sus deseos', alt: [{ t: 'À tes souhaits', reg: 'informal' }] },
      it: 'Salute',
      de: { t: 'Gesundheit', lit: 'salud' },
      ja: { t: 'すみません', rom: 'sumimasen', aprox: true, nota: 'No se dice nada a quien estornuda; si acaso, es él quien se disculpa por la molestia.' },
      ko: { t: '죄송합니다', rom: 'joesonghamnida', aprox: true, nota: 'Nadie dice nada al que estornuda; si acaso, es él quien pide disculpas por la molestia.' },
      zh: { t: '不好意思', rom: 'bù hǎoyìsi', lit: 'sin buen sentido', aprox: true, nota: 'Nadie dice nada al que estornuda; si acaso, es él quien se disculpa. Lo que sí se oye a veces, entre familia, es 百岁 (bǎisuì, «cien años») a los niños.' }
    }
  ]
});
