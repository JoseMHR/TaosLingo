/* Frases · Entender y hacerte entender */
LINGO.tema('entender', {
  claves: {
    en: '"Sorry?" con el tono hacia arriba es el "¿cómo?" universal del inglés.',
    fr: 'Hablando, el "ne" de la negación desaparece: je comprends pas. Escrito, siempre ne… pas.',
    ja: 'わかりません sirve para "no entiendo" y muchas veces para "no sé"; 知りません (shirimasen), "no lo conozco", suena más seco.',
    zh: '听不懂 (tīng bu dǒng) es literalmente "escucho sin entender": el resultado va pegado al verbo.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'no-entiendo', nivel: 1,
      es: 'No entiendo',
      en: 'I don\'t understand',
      fr: 'Je ne comprends pas',
      it: 'Non capisco',
      de: { t: 'Ich verstehe das nicht', alt: [{ t: 'Ich verstehe Sie nicht', reg: 'cortes', nota: 'Si no entiendes a la persona: lo que dice o cómo lo dice.' }] },
      ja: { t: 'わかりません', rom: 'wakarimasen', nota: 'Vale también para "no sé".' },
      ko: { t: '이해가 안 돼요', rom: 'ihaega an dwaeyo', lit: 'no se entiende' },
      zh: {
        t: '我听不懂', rom: 'wǒ tīng bu dǒng', lit: 'escucho sin entender', nota: 'La de verdad en conversación: lo que oyes no te entra.',
        alt: [{ t: '我不明白', rom: 'wǒ bù míngbai', nota: 'Más general: no entiendo el tema.' }]
      }
    },
    {
      id: 'entiendo', nivel: 1, sentido: 'ya lo entiendo',
      es: { t: 'Entiendo', alt: [{ t: 'Entendido' }] },
      en: { t: 'I understand', alt: [{ t: 'I see', nota: 'El "ya veo" de cada día.' }] },
      fr: 'Je comprends',
      it: { t: 'Capisco', alt: [{ t: 'Ho capito', nota: 'Más natural en conversación.' }] },
      de: { t: 'Ich verstehe', alt: [{ t: 'Ach so', nota: '"Ah, claro": lo dicen constantemente al entender algo.' }] },
      ja: {
        t: 'わかりました', rom: 'wakarimashita',
        alt: [{ t: 'なるほど', rom: 'naruhodo', nota: '"Ah, ya entiendo": de las expresiones más japonesas que hay.' }]
      },
      ko: {
        t: '알겠어요', rom: 'algesseoyo', nota: 'Lo natural al entender o aceptar algo; 알겠습니다 (algetseumnida) es más formal.',
        alt: [{ t: '그렇군요', rom: 'geureokunyo', nota: '"Ah, ya veo": la reacción natural al entender.' }, { t: '이해했어요', rom: 'ihaehaesseoyo', nota: 'Más literal: «lo he comprendido».' }]
      },
      zh: {
        t: '我明白了', rom: 'wǒ míngbai le', nota: 'El 了 marca el cambio: ahora ya lo entiendo.',
        alt: [{ t: '懂了', rom: 'dǒng le', reg: 'neutro' }]
      }
    },
    {
      id: 'habla-ingles', nivel: 1, sentido: 'preguntando a un desconocido',
      es: { t: '¿Habla inglés?', alt: [{ t: '¿Hablas inglés?', reg: 'informal' }] },
      en: 'Do you speak English?',
      fr: { t: 'Parlez-vous anglais ?', reg: 'cortes', alt: [{ t: 'Tu parles anglais ?', reg: 'informal' }] },
      it: { t: 'Parla inglese?', reg: 'cortes', alt: [{ t: 'Parli inglese?', reg: 'informal' }] },
      de: { t: 'Sprechen Sie Englisch?', reg: 'cortes', alt: [{ t: 'Sprichst du Englisch?', reg: 'informal' }] },
      ja: { t: '英語が話せますか', lec: 'えいごがはなせますか', rom: 'eigo ga hanasemasu ka', lit: '¿puede hablar inglés?' },
      ko: {
        t: '영어를 하세요', rom: 'yeongeoreul haseyo', lit: '¿hace inglés?',
        alt: [{ t: '영어 할 수 있어요', rom: 'yeongeo hal su isseoyo', nota: 'Más "¿sabe/puede?".' }]
      },
      zh: { t: '你会说英语吗', rom: 'nǐ huì shuō yīngyǔ ma', alt: [{ t: '您会说英语吗', rom: 'nín huì shuō yīngyǔ ma', reg: 'cortes' }] },
      ejemplos: [
        {
          es: '¿Habla español?', en: 'Do you speak Spanish?', fr: 'Parlez-vous espagnol ?', it: 'Parla spagnolo?', de: 'Sprechen Sie Spanisch?',
          ja: { t: 'スペイン語が話せますか', lec: 'スペインごがはなせますか', rom: 'supeingo ga hanasemasu ka' },
          ko: { t: '스페인어를 하세요', rom: 'seupeineoreul haseyo' },
          zh: { t: '你会说西班牙语吗', rom: 'nǐ huì shuō xībānyáyǔ ma' }
        }
      ]
    },
    {
      id: 'hablo-un-poco', tipo: 'patron', nivel: 1,
      es: 'Hablo un poco de ___',
      en: 'I speak a little ___',
      fr: 'Je parle un peu ___',
      it: 'Parlo un po\' di ___',
      de: 'Ich spreche ein bisschen ___',
      ja: { t: '___が少し話せます', lec: '___がすこしはなせます', rom: '___ ga sukoshi hanasemasu', lit: '___ puedo hablar un poco' },
      ko: { t: '___를 조금 해요', rom: '___ reul jogeum haeyo', nota: 'La partícula es 을 tras consonante y 를 tras vocal.' },
      zh: { t: '我会说一点儿___', rom: 'wǒ huì shuō yìdiǎnr ___', nota: '一 cambia de tono: yì delante de tercer tono.' },
      ejemplos: [
        {
          es: 'Hablo un poco de inglés', en: 'I speak a little English', fr: 'Je parle un peu anglais', it: 'Parlo un po\' di inglese', de: 'Ich spreche ein bisschen Englisch',
          ja: { t: '英語が少し話せます', lec: 'えいごがすこしはなせます', rom: 'eigo ga sukoshi hanasemasu' },
          ko: { t: '영어를 조금 해요', rom: 'yeongeoreul jogeum haeyo' },
          zh: { t: '我会说一点儿英语', rom: 'wǒ huì shuō yìdiǎnr yīngyǔ' }
        }
      ]
    },
    {
      id: 'no-hablo', tipo: 'patron', nivel: 1,
      es: 'No hablo ___',
      en: 'I don\'t speak ___',
      fr: 'Je ne parle pas ___',
      it: 'Non parlo ___',
      de: { t: 'Ich spreche kein ___', nota: 'Los sustantivos se niegan con kein.' },
      ja: { t: '___が話せません', lec: '___がはなせません', rom: '___ ga hanasemasen', lit: 'no puedo hablar ___', nota: 'Más suave que un no directo: "es que no puedo".' },
      ko: { t: '___를 못 해요', rom: '___ reul mot haeyo', nota: '못 es el "no poder" del coreano.' },
      zh: { t: '我不会说___', rom: 'wǒ bú huì shuō ___', nota: '不 delante de cuarto tono pasa a segundo: bú huì.' },
      ejemplos: [
        {
          es: 'No hablo inglés', en: 'I don\'t speak English', fr: 'Je ne parle pas anglais', it: 'Non parlo inglese', de: 'Ich spreche kein Englisch',
          ja: { t: '英語が話せません', lec: 'えいごがはなせません', rom: 'eigo ga hanasemasen' },
          ko: { t: '영어를 못 해요', rom: 'yeongeoreul mot haeyo' },
          zh: { t: '我不会说英语', rom: 'wǒ bú huì shuō yīngyǔ' }
        }
      ]
    },
    {
      id: 'mas-despacio', nivel: 1,
      es: 'Más despacio, por favor',
      en: 'More slowly, please',
      fr: 'Plus lentement, s\'il vous plaît',
      it: 'Più lentamente, per favore',
      de: { t: 'Langsamer, bitte', alt: [{ t: 'Etwas langsamer, bitte', nota: 'El "etwas" lo suaviza.' }] },
      ja: { t: 'ゆっくりお願いします', lec: 'ゆっくりおねがいします', rom: 'yukkuri onegaishimasu', lit: 'despacio, por favor' },
      ko: { t: '천천히 말해 주세요', rom: 'cheoncheonhi malhae juseyo', lit: 'despacio hable, por favor' },
      zh: { t: '请说慢一点', rom: 'qǐng shuō màn yìdiǎn', lit: 'por favor hable lento un poco', nota: '一 cambia de tono: yì delante de tercer tono.' }
    },
    {
      id: 'repita-por-favor', nivel: 1,
      es: { t: 'Repita, por favor', alt: [{ t: '¿Puede repetir?' }] },
      en: { t: 'Can you repeat that, please?', alt: [{ t: 'Sorry?', nota: 'Con el tono hacia arriba: lo más común de verdad.' }] },
      fr: { t: 'Répétez, s\'il vous plaît', alt: [{ t: 'Vous pouvez répéter ?', reg: 'neutro' }] },
      it: { t: 'Può ripetere, per favore?', reg: 'cortes' },
      de: { t: 'Können Sie das bitte wiederholen?', reg: 'cortes', alt: [{ t: 'Noch einmal, bitte', lit: 'otra vez, por favor' }] },
      ja: { t: 'もう一度お願いします', lec: 'もういちどおねがいします', rom: 'mō ichido onegaishimasu', lit: 'una vez más, por favor' },
      ko: { t: '다시 한번 말해 주세요', rom: 'dasi hanbeon malhae juseyo', lit: 'otra vez hable, por favor' },
      zh: { t: '请再说一遍', rom: 'qǐng zài shuō yíbiàn', lit: 'por favor otra vez diga una vez', nota: '一 delante de cuarto tono pasa a segundo: yíbiàn.' }
    },
    {
      id: 'que-significa', tipo: 'patron', nivel: 2,
      es: '¿Qué significa ___?',
      en: { t: 'What does ___ mean?', nota: 'El verbo salta delante: does ___ mean.' },
      fr: { t: 'Que signifie ___ ?', alt: [{ t: 'Ça veut dire quoi, ___ ?', reg: 'informal', lit: 'eso quiere decir qué' }] },
      it: 'Cosa significa ___?',
      de: 'Was bedeutet ___?',
      ja: { t: '___はどういう意味ですか', lec: '___はどういういみですか', rom: '___ wa dō iu imi desu ka', lit: '¿qué significado es ___?' },
      ko: { t: '___는 무슨 뜻이에요', rom: '___ neun museun tteusieyo' },
      zh: { t: '___是什么意思', rom: '___ shì shénme yìsi', lit: '___ es qué significado' },
      ejemplos: [
        {
          es: '¿Qué significa "gracias"?', en: 'What does "gracias" mean?', fr: 'Que signifie « gracias » ?', it: 'Cosa significa "gracias"?', de: 'Was bedeutet "gracias"?',
          ja: { t: '「gracias」はどういう意味ですか', lec: '「gracias」はどういういみですか', rom: '"gracias" wa dō iu imi desu ka' },
          ko: { t: '"gracias"는 무슨 뜻이에요', rom: '"gracias"neun museun tteusieyo' },
          zh: { t: '"gracias"是什么意思', rom: '"gracias" shì shénme yìsi' }
        }
      ]
    },
    {
      id: 'como-se-dice', tipo: 'patron', nivel: 2,
      es: '¿Cómo se dice ___ en ___?',
      en: 'How do you say ___ in ___?',
      fr: 'Comment dit-on ___ en ___ ?',
      it: 'Come si dice ___ in ___?',
      de: { t: 'Wie sagt man ___ auf ___?', nota: 'El idioma va con auf: auf Englisch, auf Deutsch.' },
      ja: { t: '___は___で何と言いますか', lec: '___は___でなんといいますか', rom: '___ wa ___ de nan to iimasu ka' },
      ko: { t: '___는 ___로 뭐라고 해요', rom: '___ neun ___ ro mworago haeyo', nota: 'La partícula es 로 tras vocal o tras ㄹ, y 으로 tras las demás consonantes.' },
      zh: { t: '___用___怎么说', rom: '___ yòng ___ zěnme shuō', lit: '___ usando ___ cómo se dice' },
      ejemplos: [
        {
          es: '¿Cómo se dice "gracias" en inglés?', en: 'How do you say "gracias" in English?', fr: 'Comment dit-on « gracias » en anglais ?', it: 'Come si dice "gracias" in inglese?', de: 'Wie sagt man "gracias" auf Englisch?',
          ja: { t: '「gracias」は英語で何と言いますか', lec: '「gracias」はえいごでなんといいますか', rom: '"gracias" wa eigo de nan to iimasu ka' },
          ko: { t: '"gracias"는 영어로 뭐라고 해요', rom: '"gracias"neun yeongeoro mworago haeyo' },
          zh: { t: '"gracias"用英语怎么说', rom: '"gracias" yòng yīngyǔ zěnme shuō' }
        }
      ]
    },
    {
      id: 'como-se-escribe', nivel: 2,
      es: '¿Cómo se escribe?',
      en: { t: 'How do you write it?', alt: [{ t: 'How do you spell it?', nota: 'Preguntando por las letras, una a una.' }] },
      fr: 'Comment ça s\'écrit ?',
      it: 'Come si scrive?',
      de: 'Wie schreibt man das?',
      ja: {
        t: 'どう書きますか', lec: 'どうかきますか', rom: 'dō kakimasu ka',
        alt: [{ t: '漢字でどう書きますか', lec: 'かんじでどうかきますか', rom: 'kanji de dō kakimasu ka', nota: 'Preguntando por el kanji concreto.' }]
      },
      ko: { t: '어떻게 써요', rom: 'eotteoke sseoyo' },
      zh: {
        t: '这个字怎么写', rom: 'zhège zì zěnme xiě', lit: 'este carácter cómo se escribe',
        alt: [{ t: '怎么写', rom: 'zěnme xiě' }]
      }
    },
    {
      id: 'puede-escribirlo', nivel: 2,
      es: '¿Puede escribirlo, por favor?',
      en: 'Could you write it down, please?',
      fr: 'Pouvez-vous l\'écrire, s\'il vous plaît ?',
      it: 'Può scriverlo, per favore?',
      de: 'Können Sie es bitte aufschreiben?',
      ja: {
        t: '書いてもらえますか', lec: 'かいてもらえますか', rom: 'kaite moraemasu ka', lit: '¿puedo recibir que lo escriba?',
        alt: [{ t: '書いてください', lec: 'かいてください', rom: 'kaite kudasai', nota: 'Más directo: escríbalo, por favor.' }]
      },
      ko: {
        t: '써 주실 수 있어요', rom: 'sseo jusil su isseoyo',
        alt: [{ t: '적어 주세요', rom: 'jeogeo juseyo', nota: 'Más directo, igual de cortés.' }]
      },
      zh: {
        t: '你能写下来吗', rom: 'nǐ néng xiě xiàlai ma',
        alt: [{ t: '请写下来', rom: 'qǐng xiě xiàlai', nota: 'Más directo.' }]
      }
    },
    {
      id: 'me-entiende', nivel: 2,
      es: { t: '¿Me entiende?', alt: [{ t: '¿Me sigue?' }] },
      en: { t: 'Do you know what I mean?', alt: [{ t: 'Do you understand me?', nota: 'Puede sonar brusco o condescendiente.' }] },
      fr: 'Vous me comprenez ?',
      it: { t: 'Mi capisce?', reg: 'cortes', alt: [{ t: 'Mi capisci?', reg: 'informal' }] },
      de: { t: 'Verstehen Sie mich?', reg: 'cortes' },
      ja: {
        t: 'わかりますか', rom: 'wakarimasu ka',
        alt: [{ t: '伝わっていますか', lec: 'つたわっていますか', rom: 'tsutawatte imasu ka', nota: '¿Le llega lo que digo? Más cuidado.' }]
      },
      ko: { t: '무슨 말인지 아시겠어요?', rom: 'museun marinji asigesseoyo?', lit: '¿sabe qué quiero decir?', alt: [{ t: '이해하세요?', rom: 'ihaehaseyo?', nota: 'Sin contexto puede sonar a orden («¡entiéndalo!»).' }] },
      zh: { t: '你明白我的意思吗', rom: 'nǐ míngbai wǒ de yìsi ma', lit: '¿entiendes mi sentido?', alt: [{ t: '你明白吗', rom: 'nǐ míngbai ma', nota: 'A secas puede sonar condescendiente.' }] }
    },
    {
      id: 'que-ha-dicho', nivel: 2,
      es: {
        t: '¿Qué ha dicho?',
        alt: [
          { t: '¿Cómo?', reg: 'informal', nota: 'Lo normal en España; en parte de Latinoamérica suena brusco.' },
          { t: '¿Mande?', zona: 'México' }
        ]
      },
      en: { t: 'What did you say?', alt: [{ t: 'Sorry?', nota: 'Con el tono hacia arriba.' }] },
      fr: {
        t: 'Qu\'est-ce que vous avez dit ?', reg: 'cortes',
        alt: [
          { t: 'Comment ?', nota: 'Lo más habitual, con tono de pregunta.' },
          { t: 'Vous avez dit quoi ?', reg: 'informal' }
        ]
      },
      it: { t: 'Cosa ha detto?', alt: [{ t: 'Come?', nota: 'Con tono de pregunta.' }] },
      de: { t: 'Wie bitte?', nota: 'Lo que se dice de verdad.', alt: [{ t: 'Was haben Sie gesagt?', reg: 'cortes' }] },
      ja: {
        t: '何と言いましたか', lec: 'なんといいましたか', rom: 'nan to iimashita ka',
        nota: 'Más suave y habitual: すみません、もう一度お願いします (perdón, otra vez por favor).',
        alt: [{ t: '何とおっしゃいましたか', lec: 'なんとおっしゃいましたか', rom: 'nan to osshaimashita ka', reg: 'cortes', nota: 'Con honorífico: a un cliente o a un superior.' }]
      },
      ko: {
        t: '뭐라고 하셨어요', rom: 'mworago hasyeosseoyo',
        alt: [{ t: '뭐라고요', rom: 'mworagoyo', reg: 'neutro' }]
      },
      zh: { t: '你刚才说什么', rom: 'nǐ gāngcái shuō shénme', lit: 'tú hace un momento dijiste qué' }
    },
    {
      id: 'no-se-como-decirlo', nivel: 2,
      es: 'No sé cómo decirlo',
      en: 'I don\'t know how to say it',
      fr: 'Je ne sais pas comment le dire',
      it: 'Non so come dirlo',
      de: 'Ich weiß nicht, wie ich es sagen soll',
      ja: { t: 'どう言えばいいかわかりません', lec: 'どういえばいいかわかりません', rom: 'dō ieba ii ka wakarimasen' },
      ko: { t: '어떻게 말해야 할지 모르겠어요', rom: 'eotteoke malhaeya halji moreugesseoyo' },
      zh: { t: '我不知道怎么说', rom: 'wǒ bù zhīdào zěnme shuō' }
    },
    {
      id: 'un-momento', nivel: 2,
      es: { t: 'Un momento, por favor', alt: [{ t: 'Espere, por favor', reg: 'cortes' }] },
      en: { t: 'One moment, please', alt: [{ t: 'Hold on', reg: 'informal' }] },
      fr: { t: 'Un moment, s\'il vous plaît', alt: [{ t: 'Un instant, s\'il vous plaît', reg: 'cortes' }] },
      it: { t: 'Un momento, per favore', alt: [{ t: 'Un attimo', nota: 'Muy habitual: "un instante".' }] },
      de: { t: 'Einen Moment, bitte', alt: [{ t: 'Einen Augenblick, bitte', reg: 'cortes' }] },
      ja: {
        t: 'ちょっと待ってください', lec: 'ちょっとまってください', rom: 'chotto matte kudasai',
        alt: [{ t: '少々お待ちください', lec: 'しょうしょうおまちください', rom: 'shōshō omachi kudasai', reg: 'cortes', nota: 'La fórmula de tiendas y recepciones.' }]
      },
      ko: {
        t: '잠시만요', rom: 'jamsimanyo',
        alt: [{ t: '잠깐만요', rom: 'jamkkanmanyo', reg: 'neutro' }]
      },
      zh: {
        t: '请等一下', rom: 'qǐng děng yíxià', nota: '一 delante de cuarto tono pasa a segundo: yíxià.',
        alt: [{ t: '请稍等', rom: 'qǐng shāoděng', reg: 'cortes', nota: 'En tiendas y recepciones.' }]
      }
    },
    {
      id: 'me-lo-puedes-traducir', nivel: 2,
      es: { t: '¿Me lo puede traducir?', reg: 'cortes', alt: [{ t: '¿Me lo puedes traducir?', reg: 'informal' }] },
      en: 'Could you translate it for me?',
      fr: { t: 'Vous pouvez me le traduire ?', reg: 'cortes', alt: [{ t: 'Tu peux me le traduire ?', reg: 'informal' }] },
      it: { t: 'Me lo può tradurre?', reg: 'cortes', alt: [{ t: 'Me lo puoi tradurre?', reg: 'informal' }] },
      de: { t: 'Können Sie es mir übersetzen?', reg: 'cortes', alt: [{ t: 'Kannst du es mir übersetzen?', reg: 'informal' }] },
      ja: { t: 'これを訳してもらえますか', lec: 'これをやくしてもらえますか', rom: 'kore o yakushite moraemasu ka' },
      ko: { t: '번역해 주실 수 있어요?', rom: 'beonyeokhae jusil su isseoyo?' },
      zh: { t: '你能帮我翻译一下吗', rom: 'nǐ néng bāng wǒ fānyì yíxià ma', lit: '¿puedes ayudarme a traducirlo un momento?' }
    },
    {
      id: 'como-se-pronuncia', nivel: 2,
      es: '¿Cómo se pronuncia?',
      en: 'How do you pronounce it?',
      fr: 'Comment ça se prononce ?',
      it: 'Come si pronuncia?',
      de: 'Wie spricht man das aus?',
      ja: { t: 'これはどう発音しますか', lec: 'これはどうはつおんしますか', rom: 'kore wa dō hatsuon shimasu ka', alt: [{ t: 'この漢字はどう読みますか', lec: 'このかんじはどうよみますか', rom: 'kono kanji wa dō yomimasu ka', nota: 'Cuando preguntas por un kanji escrito.' }] },
      ko: { t: '어떻게 발음해요?', rom: 'eotteoke bareumhaeyo?' },
      zh: { t: '这个怎么读？', rom: 'zhège zěnme dú?', nota: 'Es la pregunta natural al señalar una palabra escrita.', alt: [{ t: '这个怎么发音？', rom: 'zhège zěnme fāyīn?', nota: 'Más explícita si hablas de la pronunciación en sí.' }] }
    }
  ]
});
