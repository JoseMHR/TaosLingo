/* Frases · Turismo: visitas, museos y fotos */
LINGO.tema('turismo-frases', {
  claves: {
    ja: 'En muchos templos y museos el interior es 撮影禁止 (satsuei kinshi: prohibido fotografiar). Mira los carteles antes de sacar el móvil; en el exterior casi siempre se puede.',
    ko: 'Muchos museos nacionales coreanos son gratuitos o casi; y si vistes hanbok (traje tradicional) los palacios de Seúl te dejan entrar gratis.',
    zh: 'En China muchas atracciones piden reserva online previa y se entra enseñando el pasaporte. El carné de estudiante internacional no siempre vale para el descuento.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'dos-entradas', nivel: 1,
      es: 'Dos entradas, por favor',
      en: 'Two tickets, please',
      fr: 'Deux billets, s\'il vous plaît',
      it: 'Due biglietti, per favore',
      de: { t: 'Zwei Eintrittskarten, bitte', alt: [{ t: 'Zweimal, bitte', nota: 'Lo que se oye en las taquillas, a secas con dos dedos en alto.' }] },
      ja: { t: '二枚ください', lec: 'にまいください', rom: 'nimai kudasai', lit: 'dos (entradas), por favor', nota: '枚 (mai) es el contador de cosas planas: entradas, billetes, hojas.' },
      ko: { t: '두 장 주세요', rom: 'du jang juseyo', lit: 'dos (entradas), deme', nota: '장 (jang) es el contador coreano de entradas y papeles.' },
      zh: { t: '两张票', rom: 'liǎng zhāng piào', lit: 'dos (medida) billetes', nota: 'Delante de un clasificador (aquí 张, el de entradas y papeles) «dos» es 两, no 二.' }
    },
    {
      id: 'cuanto-cuesta-entrada', nivel: 1,
      es: '¿Cuánto cuesta la entrada?',
      en: { t: 'How much is admission?', alt: [{ t: 'How much is the ticket?' }] },
      fr: 'Combien coûte l\'entrée ?',
      it: 'Quanto costa l\'ingresso?',
      de: 'Wie viel kostet der Eintritt?',
      ja: { t: '入場料はいくらですか', lec: 'にゅうじょうりょうはいくらですか', rom: 'nyūjōryō wa ikura desu ka', nota: '入場料 (nyūjōryō) es «precio de entrada»: palabra de taquillas y carteles.' },
      ko: { t: '입장료가 얼마예요?', rom: 'ipjangnyoga eolmayeyo?' },
      zh: { t: '门票多少钱？', rom: 'ménpiào duōshao qián?' }
    },
    {
      id: 'descuento-estudiantes', nivel: 1,
      es: { t: '¿Hay descuento para estudiantes?', alt: [{ t: '¿Hay descuento para jubilados?' }] },
      en: { t: 'Is there a student discount?', alt: [{ t: 'Is there a senior discount?' }] },
      fr: { t: 'Il y a une réduction pour les étudiants ?', alt: [{ t: 'Il y a un tarif réduit ?', nota: 'La fórmula general, que cubre estudiantes, jubilados y demás.' }] },
      it: { t: 'C\'è uno sconto per studenti?', alt: [{ t: 'Ci sono riduzioni?' }] },
      de: { t: 'Gibt es Ermäßigung für Studenten?', alt: [{ t: 'Gibt es Ermäßigung für Rentner?' }] },
      ja: { t: '学生割引はありますか', lec: 'がくせいわりびきはありますか', rom: 'gakusei waribiki wa arimasu ka', nota: '割引 (waribiki) es «descuento»: verás la palabra en carteles por todas partes.' },
      ko: { t: '학생 할인 있어요?', rom: 'haksaeng harin isseoyo?' },
      zh: { t: '有学生票吗？', rom: 'yǒu xuéshēngpiào ma?', lit: '¿hay billete de estudiante?' }
    },
    {
      id: 'a-que-hora-abre', nivel: 1,
      es: { t: '¿A qué hora abre?', alt: [{ t: '¿A qué hora cierra?' }] },
      en: { t: 'What time does it open?', alt: [{ t: 'What time does it close?' }] },
      fr: { t: 'Vous ouvrez à quelle heure ?', alt: [{ t: 'Vous fermez à quelle heure ?' }] },
      it: { t: 'A che ora apre?', alt: [{ t: 'A che ora chiude?' }] },
      de: { t: 'Um wie viel Uhr öffnen Sie?', alt: [{ t: 'Um wie viel Uhr schließen Sie?' }] },
      ja: { t: '何時に開きますか', lec: 'なんじにあきますか', rom: 'nanji ni akimasu ka', alt: [{ t: '何時に閉まりますか', lec: 'なんじにしまりますか', rom: 'nanji ni shimarimasu ka', nota: '¿A qué hora cierra? Útil: los templos y museos de Japón cierran pronto, a menudo a las 16:30 o 17:00.' }] },
      ko: { t: '몇 시에 열어요?', rom: 'myeot sie yeoreoyo?', alt: [{ t: '몇 시에 닫아요?', rom: 'myeot sie dadayo?', nota: '¿A qué hora cierra?' }] },
      zh: { t: '几点开门？', rom: 'jǐ diǎn kāimén?', alt: [{ t: '几点关门？', rom: 'jǐ diǎn guānmén?', nota: '¿A qué hora cierra?' }] }
    },
    {
      id: 'nos-hace-una-foto', nivel: 1,
      es: '¿Nos hace una foto, por favor?',
      en: { t: 'Could you take a photo of us, please?', alt: [{ t: 'Can you take our picture?', reg: 'informal' }] },
      fr: 'Vous pouvez nous prendre en photo, s\'il vous plaît ?',
      it: 'Ci può fare una foto, per favore?',
      de: 'Können Sie bitte ein Foto von uns machen?',
      ja: { t: '写真を撮っていただけますか', lec: 'しゃしんをとっていただけますか', rom: 'shashin o totte itadakemasu ka', nota: 'いただけますか es la forma más fina de pedir algo a un desconocido: aquí brilla. Los japoneses están acostumbradísimos a que se lo pidan.', alt: [{ t: '写真を撮ってもらえますか', lec: 'しゃしんをとってもらえますか', rom: 'shashin o totte moraemasu ka', nota: 'Un punto menos formal, igualmente segura.' }] },
      ko: { t: '사진 한 장 찍어 주시겠어요?', rom: 'sajin han jang jjigeo jusigesseoyo?', lit: '¿podría sacarnos una foto?', nota: 'En Corea es de lo más normal: nadie se extraña, y probablemente te harán varias con distintos ángulos.' },
      zh: { t: '您能帮我们照张相吗？', rom: 'nín néng bāng wǒmen zhào zhāng xiàng ma?', alt: [{ t: '可以帮我们拍个照吗？', rom: 'kěyǐ bāng wǒmen pāi ge zhào ma?', reg: 'informal' }] }
    },
    {
      id: 'se-pueden-hacer-fotos', nivel: 1,
      es: '¿Se pueden hacer fotos?',
      en: 'Can I take photos?',
      fr: 'On peut prendre des photos ?',
      it: 'Si possono fare foto?',
      de: 'Darf man hier fotografieren?',
      ja: { t: '写真を撮ってもいいですか', lec: 'しゃしんをとってもいいですか', rom: 'shashin o totte mo ii desu ka', nota: 'Busca el cartel 撮影禁止 (prohibido fotografiar): en templos a veces vale solo para el interior, y el jardín sí se puede.' },
      ko: { t: '사진 찍어도 돼요?', rom: 'sajin jjigeodo dwaeyo?', lit: '¿puedo sacar fotos?' },
      zh: { t: '可以拍照吗？', rom: 'kěyǐ pāizhào ma?' }
    },
    {
      id: 'visita-guiada-espanol', nivel: 2,
      es: '¿Hay visita guiada en español?',
      en: 'Is there a guided tour in Spanish?',
      fr: 'Il y a une visite guidée en espagnol ?',
      it: 'C\'è una visita guidata in spagnolo?',
      de: 'Gibt es eine Führung auf Spanisch?',
      ja: { t: 'スペイン語のガイドツアーはありますか', lec: 'スペインごのガイドツアーはありますか', rom: 'supeingo no gaido tsuā wa arimasu ka', nota: 'Si no la hay, en los grandes museos de Japón suele haber audioguía en español o al menos inglés.' },
      ko: { t: '스페인어 가이드 투어가 있어요?', rom: 'seupeineo gaideu tueoga isseoyo?' },
      zh: { t: '有西班牙语的讲解吗？', rom: 'yǒu xībānyáyǔ de jiǎngjiě ma?', nota: 'En museos la visita guiada es 讲解 (jiǎngjiě); 导游 (dǎoyóu) es el guía turístico.' }
    },
    {
      id: 'tiene-audioguia', nivel: 2,
      es: '¿Tiene audioguía?',
      en: 'Do you have an audio guide?',
      fr: 'Vous avez un audioguide ?',
      it: 'C\'è l\'audioguida?',
      de: 'Gibt es einen Audioguide?',
      ja: { t: '音声ガイドはありますか', lec: 'おんせいガイドはありますか', rom: 'onsei gaido wa arimasu ka' },
      ko: { t: '오디오 가이드가 있어요?', rom: 'odio gaideuga isseoyo?' },
      zh: { t: '有语音导览吗？', rom: 'yǒu yǔyīn dǎolǎn ma?', nota: 'Cada vez más museos chinos funcionan con miniprogramas de WeChat en vez de audioguías físicas.' }
    },
    {
      id: 'cuanto-tiempo-se-tarda-en-verlo', nivel: 2,
      es: '¿Cuánto tiempo se tarda en verlo?',
      en: 'How long does it take to see it all?',
      fr: 'Il faut combien de temps pour tout voir ?',
      it: 'Quanto tempo ci vuole per vederlo?',
      de: 'Wie lange braucht man dafür?',
      ja: { t: '全部見るのにどのくらいかかりますか', lec: 'ぜんぶみるのにどのくらいかかりますか', rom: 'zenbu miru no ni dono kurai kakarimasu ka', lit: 'para verlo todo, ¿cuánto tarda?' },
      ko: { t: '다 보는 데 얼마나 걸려요?', rom: 'da boneun de eolmana geollyeoyo?', lit: 'para verlo todo, ¿cuánto tarda?' },
      zh: { t: '看完要多长时间？', rom: 'kànwán yào duō cháng shíjiān?' }
    },
    {
      id: 'donde-esta-la-salida', nivel: 2,
      es: '¿Dónde está la salida?',
      en: 'Where is the exit?',
      fr: 'Où est la sortie ?',
      it: 'Dov\'è l\'uscita?',
      de: 'Wo ist der Ausgang?',
      ja: { t: '出口はどこですか', lec: 'でぐちはどこですか', rom: 'deguchi wa doko desu ka', nota: '出口 (salida) y 入口 (entrada) son dos kanji de carteles que conviene reconocer de un vistazo.' },
      ko: { t: '출구가 어디예요?', rom: 'chulguga eodiyeyo?', nota: '출구 (salida) y 입구 (entrada): las dos palabras de los carteles.' },
      zh: { t: '出口在哪里？', rom: 'chūkǒu zài nǎlǐ?', nota: '出口 (salida) y 入口 (entrada): mismos caracteres que en japonés.' }
    },
    {
      id: 'se-puede-entrar-con-mochila', nivel: 2,
      es: '¿Se puede entrar con mochila?',
      en: 'Can I go in with a backpack?',
      fr: 'On peut entrer avec un sac à dos ?',
      it: 'Si può entrare con lo zaino?',
      de: 'Kann man mit einem Rucksack hineingehen?',
      ja: { t: 'リュックを持ったまま入れますか', lec: 'リュックをもったままはいれますか', rom: 'ryukku o motta mama hairemasu ka', nota: 'Muchos museos japoneses tienen taquillas de 100 yenes (la moneda se recupera). A veces te piden llevar la mochila colgada por delante.' },
      ko: { t: '배낭을 메고 들어가도 돼요?', rom: 'baenangeul mego deureogado dwaeyo?' },
      zh: { t: '可以背背包进去吗？', rom: 'kěyǐ bēi bēibāo jìnqù ma?' }
    },
    {
      id: 'es-impresionante', nivel: 2,
      es: { t: 'Es impresionante', alt: [{ t: 'Es precioso' }] },
      en: { t: 'It\'s breathtaking', alt: [{ t: 'It\'s impressive' }] },
      fr: { t: 'C\'est impressionnant !', alt: [{ t: 'C\'est magnifique !', nota: 'Es precioso, es magnífico.' }] },
      it: { t: 'È impressionante', alt: [{ t: 'È stupendo' }] },
      de: { t: 'Es ist beeindruckend', alt: [{ t: 'Es ist wunderschön', nota: 'Es precioso.' }] },
      ja: { t: 'すばらしいですね', rom: 'subarashii desu ne', lit: 'es maravilloso, ¿no?', alt: [{ t: 'すごいですね', rom: 'sugoi desu ne', reg: 'neutro', nota: 'すごい es la exclamación universal japonesa: vale para lo grandioso, lo raro y lo extremo.' }] },
      ko: { t: '정말 멋져요', rom: 'jeongmal meotjyeoyo', alt: [{ t: '장관이네요', rom: 'janggwanineyo', nota: 'Para vistas grandiosas: montañas, templos enormes, panorámicas.' }] },
      zh: { t: '太壮观了', rom: 'tài zhuàngguān le', lit: 'demasiado imponente', alt: [{ t: '真漂亮', rom: 'zhēn piàoliang', nota: 'Es precioso.' }] }
    },
    {
      id: 'merece-la-pena', nivel: 2,
      es: '¿Merece la pena?',
      en: 'Is it worth it?',
      fr: { t: 'Ça vaut le coup ?', lit: '¿vale el golpe?', alt: [{ t: 'Ça vaut la peine ?' }] },
      it: 'Ne vale la pena?',
      de: 'Lohnt es sich?',
      ja: { t: '見る価値はありますか', lec: 'みるかちはありますか', rom: 'miru kachi wa arimasu ka', lit: '¿tiene valor de ver?' },
      ko: { t: '가 볼 만해요?', rom: 'ga bol manhaeyo?', lit: '¿vale la pena ir a ver?', nota: '볼 만하다 es la expresión coreana para «merece la pena ver».' },
      zh: { t: '值得去吗？', rom: 'zhíde qù ma?', lit: '¿merece ir?' }
    },
    {
      id: 'que-me-recomienda-ver', nivel: 2,
      es: '¿Qué me recomienda ver?',
      en: 'What do you recommend seeing?',
      fr: 'Qu\'est-ce que vous me conseillez de voir ?',
      it: 'Cosa mi consiglia di vedere?',
      de: 'Was sollte ich mir unbedingt ansehen?',
      ja: { t: '何がおすすめですか', lec: 'なにがおすすめですか', rom: 'nani ga osusume desu ka', lit: '¿qué es lo recomendable?', nota: 'おすすめ (osusume) es la palabra de oro de las recomendaciones: sirve en museos, restaurantes y tiendas.' },
      ko: { t: '뭘 보는 게 좋을까요?', rom: 'mwol boneun ge joeulkkayo?', lit: '¿qué sería bueno ver?' },
      zh: { t: '您推荐看什么？', rom: 'nín tuījiàn kàn shénme?' }
    },
    {
      id: 'hay-cola-para-entrar', nivel: 2,
      es: '¿Hay cola para entrar?',
      en: { t: 'Is there a line to get in?', alt: [{ t: 'Is there a queue to get in?', zona: 'Reino Unido' }] },
      fr: 'Il y a la queue pour entrer ?',
      it: 'C\'è la fila per entrare?',
      de: { t: 'Muss man anstehen?', aprox: true, lit: '¿hay que hacer cola?', nota: 'Lo habitual es preguntar si hay que esperar en fila.', alt: [{ t: 'Gibt es eine Schlange?', lit: '¿hay una serpiente (cola)?' }] },
      ja: { t: '並ぶ必要がありますか', lec: 'ならぶひつようがありますか', rom: 'narabu hitsuyō ga arimasu ka', aprox: true, lit: '¿hace falta hacer cola?', nota: 'En Japón las colas son muy ordenadas: ponte siempre al final, aunque parezca larga.' },
      ko: { t: '줄 서야 돼요?', rom: 'jul seoya dwaeyo?', aprox: true, lit: '¿hay que hacer cola?' },
      zh: { t: '要排队吗？', rom: 'yào páiduì ma?', aprox: true, lit: '¿hay que hacer cola?' }
    }
  ]
});
