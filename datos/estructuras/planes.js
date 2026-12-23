/* Estructuras · Planes */
LINGO.tema('planes', {
  claves: {
    en: 'Para planes ya cerrados el inglés prefiere el presente continuo: "I\'m working tomorrow", no necesariamente "will".',
    de: 'El presente con una hora o un día suele bastar: Morgen arbeite ich. Werden marca futuro, pero no es obligatorio.',
    ja: 'No existe un futuro morfológico como el español: vale la forma no pasada + contexto, o 予定 para planes previstos.',
    ko: 'No hay un futuro paralelo al nuestro: se usa la forma no pasada con contexto o la construcción -(으)ㄹ 거예요.',
    zh: 'Basta una palabra temporal como 明天; 会 añade futuro, previsión o probabilidad, pero no siempre hace falta.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'voy-a', tipo: 'patron', nivel: 1, sentido: 'futuro próximo o intención inmediata',
      es: 'Voy a ___',
      en: "I'm going to ___",
      fr: 'Je vais ___',
      it: { t: 'Sto per ___', nota: 'Sirve para algo inmediato. Si es movimiento real: vado a mangiare.', alt: [{ t: 'Vado a ___', nota: 'Cuando además implica ir físicamente a hacerlo.' }] },
      de: { t: 'Ich werde ___', nota: 'Correcto, pero el presente con contexto suele sonar más natural: Ich esse gleich.' },
      ja: { t: '___ところです', rom: '___ tokoro desu', aprox: true, nota: 'El hueco va en forma de diccionario y significa "estar a punto de".', alt: [{ t: 'これから___', rom: 'kore kara ___', nota: 'Con la acción en forma no pasada: これから食べます.' }] },
      ko: { t: '___ 거예요', rom: '___ geoyeyo', nota: 'El hueco lleva la forma -(으)ㄹ: 먹을 거예요, 갈 거예요.' },
      zh: { t: '我要___', rom: 'wǒ yào ___', nota: 'Puede ser "voy a" o "quiero"; el contexto y partículas como 了 deciden.', alt: [{ t: '我打算___', rom: 'wǒ dǎsuàn ___', nota: 'Tengo pensado/planeo; menos inmediato.' }] },
      ejemplos: [
        {
          es: 'Voy a comer', en: "I'm going to eat", fr: 'Je vais manger', it: 'Sto per mangiare', de: 'Ich esse gleich',
          ja: { t: '食べるところです', lec: 'たべるところです', rom: 'taberu tokoro desu' }, ko: { t: '이제 밥을 먹을 거예요', rom: 'ije babeul meogeul geoyeyo' }, zh: { t: '我要吃饭了', rom: 'wǒ yào chīfàn le' }
        }
      ]
    },
    {
      id: 'quiero-hacer', tipo: 'patron', nivel: 1, sentido: 'querer hacer algo',
      nota: 'No es lo mismo decir lo que deseas que pedirlo a alguien: para pedir, muchos idiomas exigen una fórmula más cortés.',
      es: 'Quiero ___',
      en: 'I want to ___',
      fr: { t: 'Je veux ___', alt: [{ t: 'Je voudrais ___', reg: 'cortes', nota: 'Más suave, incluso para hablar de tus propios planes.' }] },
      it: { t: 'Voglio ___', alt: [{ t: 'Vorrei ___', reg: 'cortes', nota: 'Más suave y muy frecuente.' }] },
      de: { t: 'Ich möchte ___', nota: 'Ich will ___ es más directo y puede sonar infantil o exigente.' },
      ja: { t: '___たいです', rom: '___ tai desu', nota: 'El hueco es la base de ます: 行きます → 行きたいです; 食べます → 食べたいです.' },
      ko: { t: '___고 싶어요', rom: '___ go sipeoyo', nota: 'El hueco es la base verbal: 가고 싶어요, 먹고 싶어요.' },
      zh: { t: '我想___', rom: 'wǒ xiǎng ___', alt: [{ t: '我要___', rom: 'wǒ yào ___', nota: 'Más decidido o exigente según el tono.' }] },
      ejemplos: [
        {
          es: 'Quiero visitar el museo', en: 'I want to visit the museum', fr: 'Je veux visiter le musée', it: 'Voglio visitare il museo', de: 'Ich möchte das Museum besuchen',
          ja: { t: '博物館を見学したいです', lec: 'はくぶつかんをけんがくしたいです', rom: 'hakubutsukan o kengaku shitai desu' }, ko: { t: '박물관을 구경하고 싶어요', rom: 'bangmulgwaneul gugyeonghago sipeoyo' }, zh: { t: '我想参观博物馆', rom: 'wǒ xiǎng cānguān bówùguǎn' }
        }
      ]
    },
    {
      id: 'manana-hare', tipo: 'patron', nivel: 2, sentido: 'decir qué harás mañana',
      nota: 'Aquí se ve la gran diferencia: unos idiomas marcan futuro, otros usan presente + mañana y otros una construcción de plan o previsión.',
      es: { t: 'Mañana ___', nota: 'Español de España: el presente es muy natural para planes cerrados (mañana trabajo). El futuro simple añade distancia o predicción.' },
      en: { t: 'Tomorrow I will ___', alt: [{ t: "I'm ___ tomorrow", nota: 'La forma más natural para planes cerrados: I\'m working tomorrow.' }] },
      fr: { t: 'Demain, je vais ___', alt: [{ t: 'Demain, je ___', nota: 'El presente es muy habitual con planes ya fijados.' }] },
      it: { t: 'Domani ___', nota: 'El presente suele bastar: domani lavoro. El futuro simple existe, pero no siempre es necesario.' },
      de: { t: 'Morgen werde ich ___', nota: 'Correcto, pero lo más cotidiano es presente + tiempo: Morgen arbeite ich.' },
      ja: { t: '明日は___予定です', lec: 'あしたは___よていです', rom: 'ashita wa ___ yotei desu', nota: 'El hueco va en forma de diccionario: 働く予定です. Sin 予定, la forma no pasada + 明日 también vale.', alt: [{ t: '明日は___', lec: 'あしたは___', rom: 'ashita wa ___', nota: 'Con la acción en forma no pasada: 明日は働きます.' }] },
      ko: { t: '내일 ___ 거예요', rom: 'naeil ___ geoyeyo', nota: 'El hueco lleva la forma -(으)ㄹ. Para hechos programados también vale la forma no pasada: 내일 일해요.' },
      zh: { t: '明天我会___', rom: 'míngtiān wǒ huì ___', nota: '会 marca previsión o futuro. Si el horario está fijado, basta 明天我___ sin 会.', alt: [{ t: '明天我___', rom: 'míngtiān wǒ ___', nota: 'Presente + contexto temporal.' }] },
      ejemplos: [
        {
          es: 'Mañana trabajo', en: "I'm working tomorrow", fr: 'Demain, je travaille', it: 'Domani lavoro', de: 'Morgen arbeite ich',
          ja: { t: '明日は働きます', lec: 'あしたははたらきます', rom: 'ashita wa hatarakimasu' }, ko: { t: '내일 일해요', rom: 'naeil ilhaeyo' }, zh: { t: '明天我上班', rom: 'míngtiān wǒ shàngbān' }
        }
      ]
    }
  ]
});
