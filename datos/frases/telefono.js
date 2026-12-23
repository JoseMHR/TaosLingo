/* Frases · Por teléfono */
LINGO.tema('telefono', {
  claves: {
    es: 'En España se descuelga con «¿diga?» o «¿dígame?»; en Latinoamérica lo habitual es «¿aló?» y en México también «¿bueno?».',
    fr: 'Allô solo existe para el teléfono: no es un saludo que puedas usar cara a cara.',
    de: 'La costumbre tradicional alemana es contestar con el apellido, no con un simple «hallo».',
    ja: 'もしもし sirve entre particulares, pero en una llamada de trabajo lo correcto es decir primero la empresa o el apellido.',
    ko: '여보세요 es solo para descolgar; 여보, sin 세요, es además una forma de llamar a la pareja.',
    zh: '喂 se pronuncia wéi al descolgar el teléfono; como «¡oye!» para llamar la atención suele sonar wèi.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'diga', nivel: 1, sentido: 'al descolgar',
      es: { t: '¿Diga?', alt: [{ t: '¿Dígame?', reg: 'cortes' }, { t: '¿Aló?', zona: 'Latinoamérica' }, { t: '¿Sí?', reg: 'informal' }] },
      en: 'Hello?',
      fr: { t: 'Allô ?', nota: 'Solo al teléfono. En persona sería bonjour o salut.' },
      it: { t: 'Pronto?', lit: '¿listo?' },
      de: { t: 'Hallo?', nota: 'Muy extendido, aunque la costumbre tradicional es decir directamente el apellido.' },
      ja: { t: 'もしもし', rom: 'moshimoshi', nota: 'Si llamas por trabajo, preséntate enseguida con tu empresa o apellido.' },
      ko: { t: '여보세요', rom: 'yeoboseyo', nota: 'Solo para descolgar o comprobar que te oyen al teléfono.' },
      zh: { t: '喂', rom: 'wéi', nota: 'En el teléfono lleva segundo tono; no es un saludo para la calle.' }
    },
    {
      id: 'puedo-hablar-con', nivel: 1, tipo: 'patron',
      es: '¿Puedo hablar con ___?',
      en: 'Can I speak to ___?',
      fr: 'Est-ce que je peux parler à ___ ?',
      it: 'Posso parlare con ___?',
      de: 'Kann ich bitte ___ sprechen?',
      ja: { t: '___さんをお願いします', lec: '___さんをおねがいします', rom: '___ san o onegaishimasu', lit: '___ , por favor' },
      ko: { t: '___씨 좀 바꿔 주시겠어요?', rom: '___ ssi jom bakkwo jusigesseoyo?', lit: '¿me puede pasar con ___?' },
      zh: { t: '可以请___接电话吗？', rom: 'kěyǐ qǐng ___ jiē diànhuà ma?', lit: '¿puede hacer que ___ coja el teléfono?', alt: [{ t: '请问___在吗？', rom: 'qǐngwèn ___ zài ma?', nota: 'lo más dicho: ¿está ___?' }] },
      ejemplos: [
        {
          es: '¿Puedo hablar con Alex?',
          en: 'Can I speak to Alex?',
          fr: 'Est-ce que je peux parler à Alex ?',
          it: 'Posso parlare con Alex?',
          de: 'Kann ich bitte Alex sprechen?',
          ja: { t: 'アレックスさんをお願いします', lec: 'アレックスさんをおねがいします', rom: 'Arekkusu san o onegaishimasu' },
          ko: { t: '알렉스 씨 좀 바꿔 주시겠어요?', rom: 'allekseu ssi jom bakkwo jusigesseoyo?' },
          zh: { t: '可以请亚历克斯接电话吗？', rom: 'kěyǐ qǐng Yàlìkèsī jiē diànhuà ma?' }
        }
      ]
    },
    {
      id: 'no-te-oigo-bien', nivel: 1,
      es: 'No te oigo bien',
      en: "I can't hear you well",
      fr: { t: "Je ne t'entends pas bien", alt: [{ t: 'Je ne vous entends pas bien', reg: 'cortes' }] },
      it: 'Non ti sento bene',
      de: { t: 'Ich höre dich nicht gut', alt: [{ t: 'Ich höre Sie nicht gut', reg: 'cortes' }] },
      ja: { t: '声がよく聞こえません', lec: 'こえがよくきこえません', rom: 'koe ga yoku kikoemasen', lit: 'la voz no llega bien' },
      ko: { t: '잘 안 들려요', rom: 'jal an deullyeoyo', lit: 'no se oye bien' },
      zh: { t: '我听不清', rom: 'wǒ tīng bu qīng', lit: 'no oigo con claridad' }
    },
    {
      id: 'me-he-equivocado-de-numero', nivel: 1,
      es: 'Me he equivocado de número',
      en: { t: "I've got the wrong number", alt: [{ t: 'Sorry, wrong number' }] },
      fr: { t: 'Je me suis trompé de numéro', alt: [{ t: 'Je me suis trompée de numéro', nota: 'si lo dice una mujer (suena igual)' }] },
      it: 'Ho sbagliato numero',
      de: { t: 'Ich habe mich verwählt', lit: 'me he equivocado al marcar', nota: 'Un solo verbo compacto para toda la idea.' },
      ja: { t: '番号を間違えました', lec: 'ばんごうをまちがえました', rom: 'bangō o machigaemashita' },
      ko: { t: '전화를 잘못 걸었어요', rom: 'jeonhwareul jalmot georeosseoyo', lit: 'llamé mal' },
      zh: { t: '我打错了', rom: 'wǒ dǎ cuò le', lit: 'marqué mal' }
    },
    {
      id: 'me-presento-al-telefono', nivel: 2, tipo: 'patron',
      nota: 'Al teléfono no siempre se dice «me llamo»: varios idiomas tienen una fórmula especial de «habla X».',
      es: { t: 'Soy ___', alt: [{ t: 'Habla ___', reg: 'cortes', nota: 'Más formal; muy usado en Latinoamérica («Habla Ana»).' }] },
      en: { t: 'This is ___', alt: [{ t: 'This is ___ speaking', reg: 'cortes' }] },
      fr: { t: "C'est ___", alt: [{ t: 'Ici ___', nota: 'Fórmula telefónica algo más formal.' }] },
      it: { t: 'Sono ___', alt: [{ t: 'Parla ___', lit: 'habla ___' }] },
      de: { t: 'Hier ist ___', alt: [{ t: 'Hier spricht ___' }, { t: '___ am Apparat', reg: 'cortes', lit: '___ al aparato' }] },
      ja: { t: '___です', rom: '___ desu', nota: 'Sin さん con tu propio nombre. En empresa: nombre de la empresa + apellido + です.' },
      ko: { t: '___입니다', rom: '___ imnida', reg: 'cortes' },
      zh: { t: '我是___', rom: 'wǒ shì ___', lit: 'yo soy ___' },
      ejemplos: [
        {
          es: 'Soy Alex',
          en: 'This is Alex',
          fr: "C'est Alex",
          it: 'Sono Alex',
          de: 'Hier ist Alex',
          ja: { t: 'アレックスです', rom: 'Arekkusu desu' },
          ko: { t: '알렉스입니다', rom: 'allekseuimnida' },
          zh: { t: '我是亚历克斯', rom: 'wǒ shì Yàlìkèsī' }
        }
      ]
    },
    {
      id: 'de-parte-de-quien', nivel: 2,
      es: '¿De parte de quién?',
      en: "May I ask who's calling?",
      fr: 'De la part de qui ?',
      it: 'Da parte di chi?',
      de: 'Darf ich fragen, wer anruft?',
      ja: { t: '失礼ですが、どちら様でしょうか', lec: 'しつれいですが、どちらさまでしょうか', rom: 'shitsurei desu ga, dochirasama deshō ka', reg: 'cortes', lit: 'perdone, ¿quién es usted?', nota: 'La fórmula estándar al teléfono; どなたですか es más directa.' },
      ko: { t: '실례지만 누구세요?', rom: 'sillyejiman nuguseyo?', reg: 'cortes', lit: 'perdone, ¿quién es?', alt: [{ t: '누구시라고 전해 드릴까요?', rom: 'nugusirago jeonhae deurilkkayo?', nota: 'en oficina: ¿de parte de quién le digo?' }] },
      zh: { t: '您是哪位？', rom: 'nín shì nǎ wèi?', lit: 'usted es qué persona' }
    },
    {
      id: 'ahora-no-esta', nivel: 2, tipo: 'patron',
      nota: 'Con nombre propio se evita el problema de los idiomas que exigen elegir él/ella. El japonés usa lenguaje humilde cuando hablas a un externo de alguien de tu empresa o casa.',
      es: '___ no está ahora',
      en: { t: "___ isn't in right now", alt: [{ t: "___ isn't available at the moment", reg: 'cortes' }] },
      fr: "___ n'est pas là en ce moment",
      it: '___ non c\'è in questo momento',
      de: '___ ist gerade nicht da',
      ja: { t: '___は今おりません', lec: '___はいまおりません', rom: '___ wa ima orimasen', nota: 'おりません es humilde: lo usas al hablar fuera de tu grupo, no para menospreciar a la persona.' },
      ko: { t: '___씨는 지금 안 계세요', rom: '___ ssineun jigeum an gyeseyo', lit: '___ no está presente ahora' },
      zh: { t: '___现在不在', rom: '___ xiànzài bù zài' },
      ejemplos: [
        {
          es: 'Alex no está ahora',
          en: "Alex isn't in right now",
          fr: "Alex n'est pas là en ce moment",
          it: "Alex non c'è in questo momento",
          de: 'Alex ist gerade nicht da',
          ja: { t: 'アレックスは今おりません', lec: 'アレックスはいまおりません', rom: 'Arekkusu wa ima orimasen' },
          ko: { t: '알렉스 씨는 지금 안 계세요', rom: 'allekseu ssineun jigeum an gyeseyo' },
          zh: { t: '亚历克斯现在不在', rom: 'Yàlìkèsī xiànzài bù zài' }
        }
      ]
    },
    {
      id: 'quiere-dejarle-un-recado', nivel: 2,
      es: { t: '¿Quiere dejarle un recado?', alt: [{ t: '¿Quiere dejarle un mensaje?' }] },
      en: 'Would you like to leave a message?',
      fr: 'Voulez-vous laisser un message ?',
      it: 'Vuole lasciare un messaggio?',
      de: 'Möchten Sie eine Nachricht hinterlassen?',
      ja: { t: '伝言をお預かりしましょうか', lec: 'でんごんをおあずかりしましょうか', rom: 'dengon o oazukari shimashō ka', lit: '¿le guardo un mensaje?', nota: 'El recepcionista ofrece el servicio desde su lado: «¿se lo guardo?».' },
      ko: { t: '메시지를 남기시겠어요?', rom: 'mesijireul namgisigesseoyo?', lit: '¿dejará un mensaje?', alt: [{ t: '전하실 말씀 있으세요?', rom: 'jeonhasil malsseum isseuseyo?', nota: 'Más natural en oficina: ¿hay algo que transmitirle?' }] },
      zh: { t: '您要留言吗？', rom: 'nín yào liúyán ma?' }
    },
    {
      id: 'te-llamo-luego', nivel: 2,
      es: 'Te llamo luego',
      en: "I'll call you later",
      fr: { t: 'Je te rappelle plus tard', lit: 'te vuelvo a llamar más tarde', nota: 'Rappeler es volver a llamar, muy natural al teléfono.', alt: [{ t: "Je t'appelle plus tard" }] },
      it: 'Ti chiamo più tardi',
      de: 'Ich rufe dich später an',
      ja: { t: '後でお電話します', lec: 'あとでおでんわします', rom: 'ato de odenwa shimasu', reg: 'cortes', alt: [{ t: '後で電話するね', lec: 'あとででんわするね', rom: 'ato de denwa suru ne', reg: 'informal' }] },
      ko: { t: '이따가 전화할게요', rom: 'ittaga jeonhwahalgeyo', lit: 'más tarde llamaré' },
      zh: { t: '我晚点给你打电话', rom: 'wǒ wǎndiǎn gěi nǐ dǎ diànhuà', lit: 'más tarde te haré una llamada' }
    },
    {
      id: 'se-corta-la-llamada', nivel: 2, sentido: 'la conexión va y viene',
      ver: ['se-oye-mal', 'se-me-ha-cortado'],
      es: 'Se corta',
      en: { t: "You're breaking up", nota: 'Lo que le dices a la otra persona cuando su voz llega a trozos.', alt: [{ t: 'The line keeps cutting out' }] },
      fr: 'Ça coupe',
      it: { t: 'Si sente a scatti', lit: 'se oye a tirones', nota: 'La frase real para el audio que va y viene.', alt: [{ t: 'La linea si interrompe', lit: 'la línea se interrumpe' }] },
      de: { t: 'Die Verbindung bricht ab', alt: [{ t: 'Du bist ganz abgehackt', reg: 'informal', nota: 'cuando la voz del otro llega a trozos' }] },
      ja: { t: '声が途切れています', lec: 'こえがとぎれています', rom: 'koe ga togirete imasu', lit: 'la voz se está cortando', alt: [{ t: '電波が悪いみたいです', lec: 'でんぱがわるいみたいです', rom: 'denpa ga warui mitai desu', nota: 'parece que hay mala cobertura' }] },
      ko: { t: '통화가 자꾸 끊겨요', rom: 'tonghwaga jakku kkeunkyeoyo', lit: 'la llamada se corta repetidamente' },
      zh: { t: '通话断断续续的', rom: 'tōnghuà duànduànxùxù de', lit: 'la llamada va a trozos' }
    }
  ]
});
