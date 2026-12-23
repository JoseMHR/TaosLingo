/* Estructuras · Preguntar */
LINGO.tema('preguntar', {
  claves: {
    de: 'Tras la palabra interrogativa el verbo va en segunda posición: Wo ist…?, Was kostet…?',
    ja: 'か al final convierte la frase en pregunta; no cambia el orden de las palabras.',
    ko: 'La cortesía está en la terminación: -예요/이에요 y -어요 bastan para preguntar con respeto.',
    zh: 'La palabra interrogativa no se mueve al principio: ocupa el lugar de la respuesta. 吗 solo hace preguntas de sí/no.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'preguntar-donde-esta', tipo: 'patron', nivel: 1, sentido: 'preguntar dónde está un lugar o una cosa',
      es: '¿Dónde está ___?',
      en: 'Where is ___?',
      fr: 'Où est ___ ?',
      it: "Dov'è ___?",
      de: 'Wo ist ___?',
      ja: { t: '___はどこですか', rom: '___ wa doko desu ka', nota: 'Vale para cosas y lugares; también para personas si preguntas dónde están.' },
      ko: { t: '___은/는 어디예요?', rom: '___ eun/neun eodiyeyo?', nota: '은 tras consonante y 는 tras vocal.' },
      zh: { t: '___在哪里？', rom: '___ zài nǎlǐ?' },
      ejemplos: [
        {
          es: '¿Dónde está el baño?', en: 'Where is the bathroom?', fr: 'Où sont les toilettes ?', it: "Dov'è il bagno?", de: 'Wo ist die Toilette?',
          ja: { t: 'トイレはどこですか', rom: 'toire wa doko desu ka' }, ko: { t: '화장실은 어디예요?', rom: 'hwajangsireun eodiyeyo?' }, zh: { t: '洗手间在哪里？', rom: 'xǐshǒujiān zài nǎlǐ?' }
        },
        {
          es: '¿Dónde está la estación de tren?', en: 'Where is the train station?', fr: 'Où est la gare ?', it: "Dov'è la stazione?", de: 'Wo ist der Bahnhof?',
          ja: { t: '駅はどこですか', lec: 'えきはどこですか', rom: 'eki wa doko desu ka' }, ko: { t: '기차역은 어디예요?', rom: 'gichayeogeun eodiyeyo?' }, zh: { t: '火车站在哪里？', rom: 'huǒchēzhàn zài nǎlǐ?' }
        }
      ]
    },
    {
      id: 'hay', tipo: 'patron', nivel: 1, sentido: 'preguntar si hay algo por la zona',
      es: '¿Hay ___ por aquí?',
      en: 'Is there ___ around here?',
      fr: "Est-ce qu'il y a ___ par ici ?",
      it: "C'è ___ qui vicino?",
      de: 'Gibt es hier in der Nähe ___?',
      ja: { t: 'この辺に___がありますか', lec: 'このへんに___がありますか', rom: 'kono hen ni ___ ga arimasu ka', nota: 'Si el servicio ya es el tema de conversación, se usa mucho は en lugar de が.' },
      ko: { t: '이 근처에 ___이/가 있어요?', rom: 'i geuncheoe ___ i/ga isseoyo?', nota: '이 tras consonante y 가 tras vocal.' },
      zh: { t: '这附近有___吗？', rom: 'zhè fùjìn yǒu ___ ma?' },
      ejemplos: [
        {
          es: '¿Hay wifi por aquí?', en: 'Is there Wi-Fi around here?', fr: "Est-ce qu'il y a le wifi par ici ?", it: "C'è il wifi qui vicino?", de: 'Gibt es hier in der Nähe WLAN?',
          ja: { t: 'この辺にWi-Fiはありますか', lec: 'このへんにWi-Fiはありますか', rom: 'kono hen ni Wi-Fi wa arimasu ka' }, ko: { t: '이 근처에 와이파이가 있어요?', rom: 'i geuncheoe waipaiga isseoyo?' }, zh: { t: '这附近有无线网吗？', rom: 'zhè fùjìn yǒu wúxiànwǎng ma?' }
        },
        {
          es: '¿Hay un banco por aquí?', en: 'Is there a bank around here?', fr: "Est-ce qu'il y a une banque par ici ?", it: "C'è una banca qui vicino?", de: 'Gibt es hier in der Nähe eine Bank?',
          ja: { t: 'この辺に銀行がありますか', lec: 'このへんにぎんこうがありますか', rom: 'kono hen ni ginkō ga arimasu ka' }, ko: { t: '이 근처에 은행이 있어요?', rom: 'i geuncheoe eunhaengi isseoyo?' }, zh: { t: '这附近有银行吗？', rom: 'zhè fùjìn yǒu yínháng ma?' }
        }
      ]
    },
    {
      id: 'preguntar-precio', tipo: 'patron', nivel: 1, sentido: 'preguntar cuánto cuesta algo',
      es: '¿Cuánto cuesta ___?',
      en: 'How much is ___?',
      fr: 'Combien coûte ___ ?',
      it: 'Quanto costa ___?',
      de: 'Was kostet ___?',
      ja: { t: '___はいくらですか', rom: '___ wa ikura desu ka' },
      ko: { t: '___은/는 얼마예요?', rom: '___ eun/neun eolmayeyo?', nota: 'También se oye mucho sin partícula: ___ 얼마예요?' },
      zh: { t: '___多少钱？', rom: '___ duōshao qián?', lit: '¿cuánto dinero?' },
      ejemplos: [
        {
          es: '¿Cuánto cuesta esto?', en: 'How much is this?', fr: 'Combien ça coûte ?', it: 'Quanto costa questo?', de: 'Was kostet das?',
          ja: { t: 'これはいくらですか', rom: 'kore wa ikura desu ka' }, ko: { t: '이건 얼마예요?', rom: 'igeon eolmayeyo?' }, zh: { t: '这个多少钱？', rom: 'zhège duōshao qián?' }
        }
      ]
    },
    {
      id: 'preguntar-como-se-dice', tipo: 'patron', nivel: 1, sentido: 'preguntar cómo se dice una palabra en otro idioma',
      nota: 'Hay dos huecos: primero la palabra que no sabes decir y después el idioma de destino.',
      es: '¿Cómo se dice ___ en ___?',
      en: 'How do you say ___ in ___?',
      fr: 'Comment dit-on ___ en ___ ?',
      it: 'Come si dice ___ in ___?',
      de: 'Wie sagt man ___ auf ___?',
      ja: { t: '___は___で何と言いますか', lec: '___は___でなんといいますか', rom: '___ wa ___ de nan to iimasu ka', nota: 'El segundo hueco es el idioma; で marca el medio o la lengua usada.' },
      ko: { t: '___은/는 ___으로/로 어떻게 말해요?', rom: '___ eun/neun ___ euro/ro eotteoke malhaeyo?', nota: '으로 tras consonante distinta de ㄹ; 로 tras vocal o tras ㄹ.' },
      zh: { t: '___用___怎么说？', rom: '___ yòng ___ zěnme shuō?', lit: '___ usando ___ ¿cómo decir?' },
      ejemplos: [
        {
          es: '¿Cómo se dice «perro» en inglés?', en: 'How do you say "perro" in English?', fr: 'Comment dit-on « perro » en anglais ?', it: 'Come si dice «perro» in inglese?', de: 'Wie sagt man „perro“ auf Englisch?',
          ja: { t: '「perro」は英語で何と言いますか', lec: '「perro」はえいごでなんといいますか', rom: 'perro wa eigo de nan to iimasu ka' }, ko: { t: '‘perro’는 영어로 어떻게 말해요?', rom: 'perro-neun yeong-eoro eotteoke malhaeyo?' }, zh: { t: '“perro”用英语怎么说？', rom: '"perro" yòng Yīngyǔ zěnme shuō?' }
        }
      ]
    },
    {
      id: 'que-es', tipo: 'patron', nivel: 1, sentido: 'preguntar qué es algo',
      es: '¿Qué es ___?',
      en: 'What is ___?',
      fr: "Qu'est-ce que ___ ?",
      it: "Cos'è ___?",
      de: 'Was ist ___?',
      ja: { t: '___は何ですか', lec: '___はなんですか', rom: '___ wa nan desu ka' },
      ko: { t: '___은/는 뭐예요?', rom: '___ eun/neun mwoyeyo?', alt: [{ t: '___은/는 무엇입니까?', rom: '___ eun/neun mueosimnikka?', reg: 'cortes', nota: 'Más formal y algo rígido.' }] },
      zh: { t: '___是什么？', rom: '___ shì shénme?' },
      ejemplos: [
        {
          es: '¿Qué es esto?', en: 'What is this?', fr: "Qu'est-ce que c'est ?", it: "Cos'è questo?", de: 'Was ist das?',
          ja: { t: 'これは何ですか', lec: 'これはなんですか', rom: 'kore wa nan desu ka' }, ko: { t: '이건 뭐예요?', rom: 'igeon mwoyeyo?' }, zh: { t: '这是什么？', rom: 'zhè shì shénme?' }
        }
      ]
    },
    {
      id: 'puedo-tener', tipo: 'patron', nivel: 1, sentido: 'preguntar si tienen algo o pedir que te lo traigan',
      es: { t: '¿Tiene ___?', alt: [{ t: '¿Me puede traer ___?', nota: 'En un bar o restaurante; trato de usted.' }] },
      en: { t: 'Do you have ___?', alt: [{ t: 'Could you bring me ___?' }] },
      fr: { t: 'Avez-vous ___ ?', alt: [{ t: "Pourriez-vous m'apporter ___ ?", nota: 'Más cortés y más explícito que una simple pregunta.' }] },
      it: { t: 'Avete ___?', nota: 'Avete, porque hablas con el local o el equipo.', alt: [{ t: 'Può portarmi ___?', nota: 'A una persona, en trato formal.' }] },
      de: { t: 'Haben Sie ___?', alt: [{ t: 'Könnten Sie mir ___ bringen?' }] },
      ja: { t: '___はありますか', rom: '___ wa arimasu ka', alt: [{ t: '___を持ってきてもらえますか', lec: '___をもってきてもらえますか', rom: '___ o motte kite moraemasu ka', nota: '¿Podrías traérmelo? En restaurantes suele bastar ___をお願いできますか.' }] },
      ko: { t: '___ 있어요?', rom: '___ isseoyo?', nota: 'La partícula 을/를 o 이/가 se omite mucho al hablar.', alt: [{ t: '___ 좀 가져다주시겠어요?', rom: '___ jom gajyeodajusigesseoyo?', nota: 'Petición cortés de que te lo traigan.' }] },
      zh: { t: '你们有___吗？', rom: 'nǐmen yǒu ___ ma?', nota: '你们 apunta al local o al equipo.', alt: [{ t: '可以给我拿___吗？', rom: 'kěyǐ gěi wǒ ná ___ ma?', nota: 'Literalmente: ¿puedes traerme ___?' }] },
      ejemplos: [
        {
          es: '¿Tiene agua?', en: 'Do you have water?', fr: "Avez-vous de l'eau ?", it: "Avete dell'acqua?", de: 'Haben Sie Wasser?',
          ja: { t: 'お水はありますか', lec: 'おみずはありますか', rom: 'omizu wa arimasu ka' }, ko: { t: '물 있어요?', rom: 'mul isseoyo?' }, zh: { t: '你们有水吗？', rom: 'nǐmen yǒu shuǐ ma?' }
        },
        {
          es: '¿Me puede traer la cuenta?', en: 'Could you bring me the check?', fr: "Pourriez-vous m'apporter l'addition ?", it: 'Può portarmi il conto?', de: 'Könnten Sie mir die Rechnung bringen?',
          ja: { t: 'お会計をお願いできますか', lec: 'おかいけいをおねがいできますか', rom: 'okaikei o onegai dekimasu ka' }, ko: { t: '계산서 좀 가져다주시겠어요?', rom: 'gyesanseo jom gajyeodajusigesseoyo?' }, zh: { t: '可以把账单拿给我吗？', rom: 'kěyǐ bǎ zhàngdān ná gěi wǒ ma?' }
        }
      ]
    }
  ]
});
