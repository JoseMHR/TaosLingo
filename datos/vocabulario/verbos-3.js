/* Vocabulario · Verbos de la vida diaria */
LINGO.tema('verbos-3', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'Muchos verbos cambian la raíz solo en algunas personas: siento, pero sentimos; pido, pero pedimos. Los reflexivos llevan además me/te/se.',
    en: 'Aprende el verbo con su partícula: get up, sit down, pick up, meet up. Y memoriza los pasados irregulares más comunes: sat, chose, left, felt.',
    de: 'Aquí hay muchos reflexivos y separables: sich setzen, sich anziehen, aufstehen, einsteigen. En la frase el prefijo salta al final.',
    ja: 'Una idea española puede repartirse: tomar no es un solo verbo; subir y montar también se separan. Los compuestos con する son nombre + hacer.',
    ko: 'Muchos verbos cotidianos son nombre + 하다. Ojo con las irregularidades reales: 줍다 → 주워요 y 고르다 → 골라요.',
    zh: 'Los verbos no cambian, pero muchos son verbo + objeto separable: 洗澡, 结婚, 下雨, 下雪; entre las dos partes pueden entrar partículas.'
  },
  items: [
    /* ---------- La rutina del día ---------- */
    {
      id: 'vivir', nivel: 1, grupo: 'La rutina del día',
      sentido: 'vivir o residir',
      es: { t: 'vivir', ej: 'Vivo en una casa pequeña.' },
      en: { t: 'to live', ej: 'I live in a small house.' },
      fr: { t: 'vivre', ej: 'Je vis près du centre.', nota: 'Irregular: je vis / tu vis / il vit.', formas: [{ e: 'yo', t: 'je vis' }, { e: 'tú', t: 'tu vis' }, { e: 'él', t: 'il vit' }] },
      it: { t: 'vivere', ej: 'Vivo vicino al centro.' },
      de: { t: 'wohnen', ej: 'Ich wohne in der Stadt.', nota: 'Residir en un lugar: ich wohne in Madrid. leben es vivir/estar vivo en sentido amplio.', alt: [{ t: 'leben', nota: 'vivir, llevar una vida' }] },
      ja: { t: '住む', lec: 'すむ', rom: 'sumu', ej: '東京に住んでいます。', ejrom: 'Tōkyō ni sunde imasu', nota: 'Residir en un lugar. Vivir o estar vivo en sentido amplio: 生きる (ikiru).', alt: [{ t: '生きる', lec: 'いきる', rom: 'ikiru', nota: 'vivir, estar vivo' }] },
      ko: { t: '살다', rom: 'salda', ej: '서울에 살아요.', ejrom: 'Seoure sarayo', nota: 'Cubre residir y vivir.' },
      zh: { t: '住', rom: 'zhù', ej: '我住在市中心。', ejrom: 'wǒ zhù zài shì zhōngxīn', nota: 'Residir en un lugar. Para vivir una vida se usa 生活 (shēnghuó).', alt: [{ t: '生活', rom: 'shēnghuó', nota: 'vivir, llevar una vida' }] }
    },
    {
      id: 'tomar', nivel: 1, grupo: 'La rutina del día',
      sentido: 'tomar o coger: transporte, comida, algo con la mano',
      nota: 'Pocos idiomas tienen un verbo tan amplio. En japonés, coreano y chino cambia según tomes transporte, comida o un objeto.',
      es: { t: 'tomar', ej: 'Tomo el metro cada mañana.', alt: [{ t: 'coger', zona: 'España', nota: 'Muy normal para transporte y objetos; en gran parte de Latinoamérica es vulgar.' }] },
      en: { t: 'to take', ej: 'I take the bus every morning.', nota: 'take the bus / take my hand. Pasado: took. Con comida y bebida también es natural have.', alt: [{ t: 'to have', nota: 'tomar comida o bebida: have a coffee' }] },
      fr: { t: 'prendre', ej: 'Je prends le métro chaque matin.', nota: 'Muy amplio: prendre le bus, prendre un café, prendre quelque chose. Irregular: je prends / tu prends / il prend.', formas: [{ e: 'yo', t: 'je prends' }, { e: 'tú', t: 'tu prends' }, { e: 'él', t: 'il prend' }] },
      it: { t: 'prendere', ej: 'Prendo la metro ogni mattina.', nota: 'También amplio: prendere l\'autobus, un caffè o qualcosa con la mano.' },
      de: { t: 'nehmen', ej: 'Ich nehme jeden Morgen den Bus.', nota: 'Bus nehmen, Kaffee nehmen, etwas nehmen. Irregular: du nimmst / er nimmt.', formas: [{ e: 'tú', t: 'du nimmst' }, { e: 'él', t: 'er nimmt' }] },
      ja: { t: '取る', lec: 'とる', rom: 'toru', ej: '傘を取ります。', ejrom: 'kasa o torimasu', nota: 'Tomar algo con la mano. Transporte: 乗る; comida/bebida: 食べる / 飲む.', alt: [{ t: '乗る', lec: 'のる', rom: 'noru', nota: 'tomar un transporte' }, { t: '飲む', lec: 'のむ', rom: 'nomu', nota: 'tomar una bebida' }] },
      ko: { t: '잡다', rom: 'japda', ej: '손을 잡아요.', ejrom: 'soneul jabayo', nota: 'Agarrar algo con la mano. Transporte: 타다; comida: 먹다; bebida: 마시다.', alt: [{ t: '타다', rom: 'tada', nota: 'tomar un transporte' }, { t: '마시다', rom: 'masida', nota: 'tomar una bebida' }] },
      zh: { t: '拿', rom: 'ná', ej: '我拿一把伞。', ejrom: 'wǒ ná yì bǎ sǎn', nota: 'Tomar algo con la mano. Transporte: 坐 (zuò); comida: 吃 (chī); bebida: 喝 (hē).', alt: [{ t: '坐', rom: 'zuò', nota: 'tomar un transporte' }] }
    },
    {
      id: 'desayunar', nivel: 1, grupo: 'La rutina del día',
      es: { t: 'desayunar', ej: 'Desayuno a las ocho.' },
      en: { t: 'to have breakfast', ej: 'I have breakfast at eight.', alt: [{ t: 'to eat breakfast' }] },
      fr: { t: 'petit-déjeuner', ej: 'Je petit-déjeune à huit heures.', alt: [{ t: 'prendre le petit déjeuner', nota: 'más explícito' }] },
      it: { t: 'fare colazione', ej: 'Faccio colazione alle otto.', lit: 'hacer desayuno' },
      de: { t: 'frühstücken', ej: 'Ich frühstücke um acht Uhr.' },
      ja: { t: '朝ご飯を食べる', lec: 'あさごはんをたべる', rom: 'asagohan o taberu', lit: 'comer comida de la mañana', ej: '八時に朝ご飯を食べます。', ejrom: 'hachiji ni asagohan o tabemasu' },
      ko: { t: '아침을 먹다', rom: 'achimeul meokda', lit: 'comer mañana', ej: '여덟 시에 아침을 먹어요.', ejrom: 'yeodeol sie achimeul meogeoyo' },
      zh: { t: '吃早饭', rom: 'chī zǎofàn', lit: 'comer-comida de mañana', ej: '我八点吃早饭。', ejrom: 'wǒ bā diǎn chī zǎofàn', nota: 'Combinación verbo + objeto; no es una palabra única como “desayunar”.' }
    },
    {
      id: 'cenar', nivel: 1, grupo: 'La rutina del día',
      es: { t: 'cenar', ej: 'Cenamos a las nueve.' },
      en: { t: 'to have dinner', ej: 'We have dinner at nine.', alt: [{ t: 'to eat dinner' }] },
      fr: { t: 'dîner', ej: 'Nous dînons à neuf heures.' },
      it: { t: 'cenare', ej: 'Ceniamo alle nove.' },
      de: { t: 'zu Abend essen', ej: 'Wir essen um neun zu Abend.', lit: 'a la tarde comer', nota: 'La forma natural. essen es irregular: du isst zu Abend / er isst zu Abend.', formas: [{ e: 'tú', t: 'du isst zu Abend' }, { e: 'él', t: 'er isst zu Abend' }] },
      ja: { t: '晩ご飯を食べる', lec: 'ばんごはんをたべる', rom: 'bangohan o taberu', lit: 'comer comida de la noche', ej: '九時に晩ご飯を食べます。', ejrom: 'kuji ni bangohan o tabemasu' },
      ko: { t: '저녁을 먹다', rom: 'jeonyeogeul meokda', lit: 'comer tarde', ej: '아홉 시에 저녁을 먹어요.', ejrom: 'ahop sie jeonyeogeul meogeoyo' },
      zh: { t: '吃晚饭', rom: 'chī wǎnfàn', lit: 'comer-comida de tarde', ej: '我们九点吃晚饭。', ejrom: 'wǒmen jiǔ diǎn chī wǎnfàn', nota: 'Construcción verbo + objeto.' }
    },
    {
      id: 'entrar', nivel: 1, grupo: 'La rutina del día',
      es: { t: 'entrar', ej: 'Entro en la tienda.' },
      en: { t: 'to go in', ej: 'I go into the store.', nota: 'Si hablas desde dentro, to come in. to enter es correcto pero más formal.', alt: [{ t: 'to come in', nota: 'entrar hacia donde estás' }, { t: 'to enter', reg: 'cortes' }] },
      fr: { t: 'entrer', ej: 'J\'entre dans le magasin.', nota: 'A menudo con dans: entrer dans une pièce.' },
      it: { t: 'entrare', ej: 'Entro nel negozio.' },
      de: { t: 'hineingehen', ej: 'Ich gehe in den Laden hinein.', nota: 'Separable: ich gehe hinein. Si el hablante está dentro, hereinkommen; eintreten es más formal.', alt: [{ t: 'hereinkommen', nota: 'entrar hacia aquí; separable' }, { t: 'eintreten', reg: 'cortes', nota: 'también separable' }] },
      ja: { t: '入る', lec: 'はいる', rom: 'hairu', ej: '店に入ります。', ejrom: 'mise ni hairimasu' },
      ko: { t: '들어가다', rom: 'deureogada', ej: '가게에 들어가요.', ejrom: 'gagee deureogayo', nota: 'Entrar yéndose hacia dentro. Si es hacia donde estás: 들어오다.', alt: [{ t: '들어오다', rom: 'deureooda', nota: 'entrar hacia aquí' }] },
      zh: { t: '进', rom: 'jìn', ej: '我走进商店。', ejrom: 'wǒ zǒujìn shāngdiàn', nota: 'Solo la acción básica. 进来 es entrar hacia aquí y 进去, hacia allá.', alt: [{ t: '进来', rom: 'jìnlái', nota: 'entrar hacia aquí' }, { t: '进去', rom: 'jìnqù', nota: 'entrar hacia allá' }] }
    },
    {
      id: 'sentarse', nivel: 2, grupo: 'La rutina del día',
      es: { t: 'sentarse', nota: 'e→ie y reflexivo: me siento / te sientas / se sienta.', formas: [{ e: 'yo', t: 'me siento' }, { e: 'tú', t: 'te sientas' }, { e: 'él', t: 'se sienta' }] },
      en: { t: 'to sit down', nota: 'Pasado: sat down.' },
      fr: { t: 's\'asseoir', nota: 'Reflexivo e irregular: je m\'assieds / tu t\'assieds / il s\'assied. También es correcta la variante assois/assoit.', formas: [{ e: 'yo', t: 'je m\'assieds' }, { e: 'tú', t: 'tu t\'assieds' }, { e: 'él', t: 'il s\'assied' }] },
      it: { t: 'sedersi', nota: 'Reflexivo e irregular: mi siedo / ti siedi / si siede.', formas: [{ e: 'yo', t: 'mi siedo' }, { e: 'tú', t: 'ti siedi' }, { e: 'él', t: 'si siede' }] },
      de: { t: 'sich setzen', nota: 'Reflexivo: ich setze mich. Estar sentado es simplemente sitzen.' },
      ja: { t: '座る', lec: 'すわる', rom: 'suwaru' },
      ko: { t: '앉다', rom: 'anda' },
      zh: { t: '坐', rom: 'zuò', nota: 'Para el movimiento de sentarse suele añadirse 下: 坐下 (zuòxia), siéntate/sentarse.', alt: [{ t: '坐下', rom: 'zuòxia', nota: 'sentarse, como movimiento' }] }
    },
    {
      id: 'levantarse', nivel: 2, grupo: 'La rutina del día',
      es: { t: 'levantarse', nota: 'Reflexivo, regular: me levanto.' },
      en: { t: 'to get up', nota: 'Pasado: got up.' },
      fr: { t: 'se lever', nota: 'La e cambia a è: je me lève / tu te lèves / il se lève.', formas: [{ e: 'yo', t: 'je me lève' }, { e: 'tú', t: 'tu te lèves' }, { e: 'él', t: 'il se lève' }] },
      it: { t: 'alzarsi', nota: 'Reflexivo: mi alzo.' },
      de: { t: 'aufstehen', nota: 'Separable: ich stehe um 7 Uhr auf.' },
      ja: { t: '起きる', lec: 'おきる', rom: 'okiru', nota: 'Vale para despertarse y levantarse de la cama.' },
      ko: { t: '일어나다', rom: 'ireonada', nota: 'Vale para despertarse y levantarse.' },
      zh: { t: '起床', rom: 'qǐchuáng', lit: 'levantarse-cama', nota: 'Para levantarse de pie desde un asiento se usa 站起来 (zhàn qǐlái).', alt: [{ t: '站起来', rom: 'zhàn qǐlái', nota: 'ponerse de pie' }] }
    },
    {
      id: 'ducharse', nivel: 2, grupo: 'La rutina del día',
      es: { t: 'ducharse', nota: 'Reflexivo, regular: me ducho.' },
      en: { t: 'to shower', alt: [{ t: 'to take a shower', nota: 'también muy común' }] },
      fr: { t: 'se doucher', alt: [{ t: 'prendre une douche', lit: 'tomar una ducha' }] },
      it: { t: 'farsi una doccia', lit: 'hacerse una ducha', nota: 'fare es irregular: mi faccio / ti fai / si fa una doccia.', formas: [{ e: 'yo', t: 'mi faccio una doccia' }, { e: 'tú', t: 'ti fai una doccia' }, { e: 'él', t: 'si fa una doccia' }] },
      de: { t: 'sich duschen', nota: 'Reflexivo, aunque en la conversación también se dice simplemente duschen.' },
      ja: { t: 'シャワーを浴びる', lec: 'シャワーをあびる', rom: 'shawā o abiru', lit: 'bañarse en la ducha' },
      ko: { t: '샤워하다', rom: 'syawohada', lit: 'ducha-hacer' },
      zh: { t: '洗澡', rom: 'xǐzǎo', nota: 'Verbo + objeto separable: 洗了个澡, “me di una ducha/un baño”. Puede ser ducharse o bañarse.' }
    },
    {
      id: 'vestirse', nivel: 2, grupo: 'La rutina del día',
      es: { t: 'vestirse', nota: 'e→i y reflexivo: me visto / te vistes / se viste.', formas: [{ e: 'yo', t: 'me visto' }, { e: 'tú', t: 'te vistes' }, { e: 'él', t: 'se viste' }] },
      en: { t: 'to get dressed', lit: 'quedar vestido', nota: 'Pasado: got dressed. to dress también existe (I dressed quickly), pero suena más formal o escrito.' },
      fr: { t: 's\'habiller', nota: 'Reflexivo: je m\'habille.' },
      it: { t: 'vestirsi', nota: 'Reflexivo: mi vesto.' },
      de: { t: 'sich anziehen', nota: 'Reflexivo y separable: ich ziehe mich an.' },
      ja: { t: '服を着る', lec: 'ふくをきる', rom: 'fuku o kiru', lit: 'ponerse ropa' },
      ko: { t: '옷을 입다', rom: 'oseul ipda', lit: 'ponerse ropa' },
      zh: { t: '穿衣服', rom: 'chuān yīfu', lit: 'vestir-ropa', nota: 'Construcción verbo + objeto.' }
    },
    {
      id: 'acostarse', nivel: 2, grupo: 'La rutina del día',
      es: { t: 'acostarse', nota: 'o→ue y reflexivo: me acuesto / te acuestas / se acuesta.', formas: [{ e: 'yo', t: 'me acuesto' }, { e: 'tú', t: 'te acuestas' }, { e: 'él', t: 'se acuesta' }] },
      en: { t: 'to go to bed', nota: 'Pasado: went to bed.' },
      fr: { t: 'se coucher', nota: 'Reflexivo: je me couche.' },
      it: { t: 'andare a letto', lit: 'ir a la cama', nota: 'andare es irregular: vado / vai / va a letto.', formas: [{ e: 'yo', t: 'vado a letto' }, { e: 'tú', t: 'vai a letto' }, { e: 'él', t: 'va a letto' }] },
      de: { t: 'ins Bett gehen', lit: 'a la cama ir', nota: 'La forma natural de irse a dormir. sich hinlegen es tumbarse.', alt: [{ t: 'sich hinlegen', nota: 'tumbarse; separable' }] },
      ja: { t: '寝る', lec: 'ねる', rom: 'neru', nota: 'El mismo verbo vale para dormir y acostarse.' },
      ko: { t: '자러 가다', rom: 'jareo gada', lit: 'ir a dormir' },
      zh: { t: '上床', rom: 'shàngchuáng', lit: 'subir-cama', nota: 'También es verbo + objeto. Para “irse a dormir” se oye 去睡觉 (qù shuìjiào).', alt: [{ t: '去睡觉', rom: 'qù shuìjiào', nota: 'irse a dormir' }] }
    },
    {
      id: 'lavarse', nivel: 2, grupo: 'La rutina del día',
      es: { t: 'lavarse', nota: 'Reflexivo: me lavo las manos.' },
      en: { t: 'to wash', nota: 'En inglés se suele nombrar la parte: wash your hands/face. No hace falta un pronombre reflexivo.' },
      fr: { t: 'se laver', nota: 'Reflexivo: je me lave les mains.' },
      it: { t: 'lavarsi', nota: 'Reflexivo: mi lavo le mani.' },
      de: { t: 'sich waschen', nota: 'Reflexivo e irregular: du wäschst dich / er wäscht sich.', formas: [{ e: 'tú', t: 'du wäschst dich' }, { e: 'él', t: 'er wäscht sich' }] },
      ja: { t: '洗う', lec: 'あらう', rom: 'arau', nota: 'Con la parte del cuerpo como objeto: 手を洗う, lavarse las manos.' },
      ko: { t: '씻다', rom: 'ssitda', nota: 'Sin reflexivo; la parte del cuerpo va como objeto: 손을 씻다.' },
      zh: { t: '洗', rom: 'xǐ', nota: 'Con la parte del cuerpo: 洗手, lavarse las manos; 洗脸, lavarse la cara.' }
    },

    /* ---------- Moverse ---------- */
    {
      id: 'viajar', nivel: 1, grupo: 'Moverse',
      es: { t: 'viajar', ej: 'Viajo mucho por trabajo.' },
      en: { t: 'to travel', ej: 'I travel a lot for work.' },
      fr: { t: 'voyager', ej: 'Je voyage beaucoup en train.' },
      it: { t: 'viaggiare', ej: 'Viaggio molto per lavoro.' },
      de: { t: 'reisen', ej: 'Ich reise viel für die Arbeit.' },
      ja: { t: '旅行する', lec: 'りょこうする', rom: 'ryokō suru', lit: 'viaje-hacer', ej: 'よく旅行します。', ejrom: 'yoku ryokō shimasu' },
      ko: { t: '여행하다', rom: 'yeohaenghada', lit: 'viaje-hacer', ej: '자주 여행해요.', ejrom: 'jaju yeohaenghaeyo' },
      zh: { t: '旅行', rom: 'lǚxíng', ej: '我经常旅行。', ejrom: 'wǒ jīngcháng lǚxíng' }
    },
    {
      id: 'visitar', nivel: 2, grupo: 'Moverse',
      sentido: 'visitar un lugar o a una persona',
      es: 'visitar',
      en: 'to visit',
      fr: { t: 'visiter', nota: 'Para lugares. Con personas se dice rendre visite à quelqu\'un.', alt: [{ t: 'rendre visite à', nota: 'visitar a una persona' }] },
      it: { t: 'visitare', nota: 'Para lugares. Visitar a una persona suele ser andare a trovare qualcuno.', alt: [{ t: 'andare a trovare', nota: 'visitar a una persona' }] },
      de: { t: 'besuchen', nota: 'Sirve para lugares y personas.' },
      ja: { t: '訪れる', lec: 'おとずれる', rom: 'otozureru', nota: 'Correcto pero algo formal, sobre todo lugares. En conversación se dice mucho 行く; para personas, 会いに行く.', alt: [{ t: '会いに行く', lec: 'あいにいく', rom: 'ai ni iku', nota: 'ir a ver a alguien' }] },
      ko: { t: '방문하다', rom: 'bangmunhada', nota: 'Correcto pero algo formal. Visitar a un amigo suele ser 놀러 가다, ir a pasar el rato.', alt: [{ t: '놀러 가다', rom: 'nolleo gada', nota: 'ir a visitar/pasar el rato' }] },
      zh: { t: '参观', rom: 'cānguān', nota: 'Visitar un museo, una ciudad o una institución. Visitar a una persona es 看望 o 拜访.', alt: [{ t: '看望', rom: 'kànwàng', nota: 'visitar a una persona' }, { t: '拜访', rom: 'bàifǎng', reg: 'cortes', nota: 'hacer una visita' }] }
    },
    {
      id: 'subir', nivel: 1, grupo: 'Moverse',
      sentido: 'ir hacia arriba o subirse a un transporte',
      es: { t: 'subir', ej: 'Subo las escaleras andando.' },
      en: { t: 'to go up', ej: 'I go up the stairs.', alt: [{ t: 'to get on', nota: 'subirse a un transporte; pasado got on' }, { t: 'to climb', nota: 'trepar o escalar' }] },
      fr: { t: 'monter', ej: 'Je monte dans le bus.', nota: 'Sirve para ir hacia arriba (monter l\'escalier) y para subir al transporte: monter dans le bus. Escalar es más bien grimper.' },
      it: { t: 'salire', ej: 'Salgo le scale a piedi.', nota: 'Irregular: salgo / sali / sale. Vale para escaleras (salire le scale) y para transporte (salire sul treno).', formas: [{ e: 'yo', t: 'salgo' }, { e: 'tú', t: 'sali' }, { e: 'él', t: 'sale' }] },
      de: { t: 'steigen', ej: 'Ich steige die Treppe hinauf.', nota: 'Ir hacia arriba. Para transporte, einsteigen: ich steige in den Bus ein.', alt: [{ t: 'einsteigen', nota: 'subirse a un transporte; separable' }] },
      ja: { t: '上がる', lec: 'あがる', rom: 'agaru', ej: '階段を上がります。', ejrom: 'kaidan o agarimasu', nota: 'Ir hacia arriba. Subir a un transporte es 乗る.', alt: [{ t: '乗る', lec: 'のる', rom: 'noru', nota: 'subir a un transporte' }] },
      ko: { t: '올라가다', rom: 'ollagada', ej: '계단을 올라가요.', ejrom: 'gyedaneul ollagayo', nota: 'Ir hacia arriba. Subir a un transporte es 타다.', alt: [{ t: '타다', rom: 'tada', nota: 'subir a un transporte' }] },
      zh: { t: '上', rom: 'shàng', ej: '我上楼梯。', ejrom: 'wǒ shàng lóutī', nota: 'Muy amplio: subir una escalera, subir al autobús o subir a un piso superior.' }
    },
    {
      id: 'bajar', nivel: 1, grupo: 'Moverse',
      sentido: 'ir hacia abajo o bajarse de un transporte',
      es: { t: 'bajar', ej: 'Bajo en la próxima parada.' },
      en: { t: 'to go down', ej: 'I go down the stairs.', alt: [{ t: 'to get off', nota: 'bajarse de un transporte; pasado got off' }] },
      fr: { t: 'descendre', ej: 'Je descends au prochain arrêt.', nota: 'Sirve para ir abajo y bajarse del transporte: descendre du bus.' },
      it: { t: 'scendere', ej: 'Scendo alla prossima fermata.', nota: 'Sirve para ir abajo y bajarse del transporte.' },
      de: { t: 'hinuntergehen', ej: 'Ich gehe die Treppe hinunter.', nota: 'Ir hacia abajo; separable: ich gehe die Treppe hinunter. Bajarse de un transporte es aussteigen.', alt: [{ t: 'aussteigen', nota: 'bajarse de un transporte; separable' }] },
      ja: { t: '降りる', lec: 'おりる', rom: 'oriru', ej: '次の駅で降ります。', ejrom: 'tsugi no eki de orimasu', nota: 'Vale para ir hacia abajo y bajarse de un transporte.' },
      ko: { t: '내려가다', rom: 'naeryeogada', ej: '계단을 내려가요.', ejrom: 'gyedaneul naeryeogayo', nota: 'Ir hacia abajo. Bajarse de un transporte: 내리다.', alt: [{ t: '내리다', rom: 'naerida', nota: 'bajarse de un transporte' }] },
      zh: { t: '下', rom: 'xià', ej: '我下楼梯。', ejrom: 'wǒ xià lóutī', nota: 'Muy amplio: bajar una escalera o bajarse del autobús.' }
    },
    {
      id: 'girar', nivel: 2, grupo: 'Moverse',
      sentido: 'cambiar de dirección al moverse',
      es: 'girar',
      en: 'to turn',
      fr: 'tourner',
      it: 'girare',
      de: { t: 'abbiegen', nota: 'Separable y para calles/vehículos: ich biege links ab, giro a la izquierda. drehen es girar algo sobre su eje.', alt: [{ t: 'drehen', nota: 'girar algo, rotar' }] },
      ja: { t: '曲がる', lec: 'まがる', rom: 'magaru', nota: 'Girar en una esquina o curva: 右に曲がる, girar a la derecha.' },
      ko: { t: '돌다', rom: 'dolda', nota: 'Girar o doblar. Para indicaciones formales se usa 좌회전하다/우회전하다, girar a izquierda/derecha.' },
      zh: { t: '转弯', rom: 'zhuǎn wān', lit: 'girar-curva', nota: 'Verbo + objeto flexible: 转个弯, dar una vuelta/girar.' }
    },
    {
      id: 'parar', nivel: 2, grupo: 'Moverse',
      sentido: 'detenerse o detener algo',
      es: { t: 'parar', nota: 'parar algo; pararse es detenerse uno.' },
      en: { t: 'to stop', nota: 'El mismo verbo vale para detenerse y detener algo.' },
      fr: { t: 's\'arrêter', nota: 'Detenerse uno. arrêter es detener algo o a alguien.', alt: [{ t: 'arrêter', nota: 'detener algo/a alguien' }] },
      it: { t: 'fermarsi', nota: 'Detenerse uno. fermare es detener algo o a alguien.', alt: [{ t: 'fermare', nota: 'detener algo/a alguien' }] },
      de: { t: 'anhalten', nota: 'Separable e irregular: du hältst an / er hält an.', formas: [{ e: 'tú', t: 'du hältst an' }, { e: 'él', t: 'er hält an' }] },
      ja: { t: '止まる', lec: 'とまる', rom: 'tomaru', nota: 'Detenerse por sí solo. Detener algo es 止める.', alt: [{ t: '止める', lec: 'とめる', rom: 'tomeru', nota: 'detener algo' }] },
      ko: { t: '멈추다', rom: 'meomchuda', nota: 'Puede valer para detenerse o detener algo.' },
      zh: { t: '停', rom: 'tíng', nota: 'Muy común el resultado 停下来 (tíng xiàlái), pararse/detenerse.', alt: [{ t: '停下来', rom: 'tíng xiàlái', nota: 'detenerse completamente' }] }
    },
    {
      id: 'cruzar', nivel: 2, grupo: 'Moverse',
      sentido: 'cruzar una calle, un puente o una frontera',
      es: 'cruzar',
      en: 'to cross',
      fr: 'traverser',
      it: 'attraversare',
      de: { t: 'überqueren', nota: 'Die Straße überqueren, cruzar la calle.' },
      ja: { t: '渡る', lec: 'わたる', rom: 'wataru' },
      ko: { t: '건너다', rom: 'geonneoda' },
      zh: { t: '过', rom: 'guò', nota: 'Cruzar en general: 过马路, cruzar la calle; 过桥, cruzar un puente; 过境, cruzar la frontera. 穿过 es atravesar un espacio (un parque, un túnel).', alt: [{ t: '过马路', rom: 'guò mǎlù', lit: 'cruzar-carretera', nota: 'cruzar la calle' }, { t: '穿过', rom: 'chuānguò', nota: 'atravesar' }] }
    },
    {
      id: 'seguir', nivel: 2, grupo: 'Moverse',
      sentido: 'seguir a alguien o continuar',
      es: { t: 'seguir', nota: 'e→i y gu→g: sigo / sigues / sigue.', formas: [{ e: 'yo', t: 'sigo' }, { e: 'tú', t: 'sigues' }, { e: 'él', t: 'sigue' }] },
      en: { t: 'to follow', alt: [{ t: 'to continue', nota: 'continuar' }, { t: 'to keep going', nota: 'seguir adelante' }] },
      fr: { t: 'suivre', nota: 'Irregular: je suis / tu suis / il suit. Ojo: je suis también es “yo soy” de être.', formas: [{ e: 'yo', t: 'je suis' }, { e: 'tú', t: 'tu suis' }, { e: 'él', t: 'il suit' }] },
      it: { t: 'seguire', nota: 'Sirve para seguir a alguien y para continuar una acción o dirección.' },
      de: { t: 'folgen', nota: 'Seguir a alguien; lleva dativo: ich folge dir. Continuar es weitermachen o weitergehen.', alt: [{ t: 'weitermachen', nota: 'continuar; separable' }, { t: 'weitergehen', nota: 'seguir adelante; separable' }] },
      ja: { t: 'ついて行く', lec: 'ついていく', rom: 'tsuite iku', lit: 'ir detrás', nota: 'Seguir a alguien. Continuar algo es 続ける (tsuzukeru).', alt: [{ t: '続ける', lec: 'つづける', rom: 'tsuzukeru', nota: 'continuar' }] },
      ko: { t: '따라가다', rom: 'ttaragada', nota: 'Seguir a alguien. Continuar es 계속하다.', alt: [{ t: '계속하다', rom: 'gyesokhada', nota: 'continuar' }] },
      zh: { t: '跟', rom: 'gēn', nota: 'Seguir a alguien. Continuar es 继续 (jìxù).', alt: [{ t: '继续', rom: 'jìxù', nota: 'continuar' }] }
    },
    {
      id: 'montar', nivel: 2, grupo: 'Moverse',
      sentido: 'montar en bici, moto o a caballo',
      es: 'montar',
      en: { t: 'to ride', nota: 'Pasado: rode; participio: ridden. ride a bike/horse/motorbike.' },
      fr: { t: 'monter à', nota: 'monter à cheval; con bici o moto se dice más faire du vélo / faire de la moto.', alt: [{ t: 'faire du vélo', nota: 'montar en bici' }, { t: 'faire de la moto', nota: 'montar en moto' }] },
      it: { t: 'andare in', aprox: true, nota: 'No hay un verbo general: andare in bicicletta/moto; a caballo, montare a cavallo. andare es irregular: vado / vai / va.', formas: [{ e: 'yo', t: 'vado in bicicletta' }, { e: 'tú', t: 'vai in bicicletta' }, { e: 'él', t: 'va in bicicletta' }], alt: [{ t: 'montare a cavallo', nota: 'montar a caballo' }, { t: 'andare in moto', nota: 'montar en moto' }] },
      de: { t: 'Rad fahren', lit: 'bici conducir', aprox: true, nota: 'No hay un verbo general. Para bici: Rad fahren; en la práctica se separa: ich fahre Rad. fahren es irregular: du fährst / er fährt. A caballo se usa reiten; en moto, Motorrad fahren.', formas: [{ e: 'tú', t: 'du fährst Rad' }, { e: 'él', t: 'er fährt Rad' }], alt: [{ t: 'reiten', nota: 'montar a caballo' }, { t: 'Motorrad fahren', nota: 'montar en moto' }] },
      ja: { t: '乗る', lec: 'のる', rom: 'noru', nota: 'Sirve para bici, moto, caballo y transporte: 自転車に乗る.' },
      ko: { t: '타다', rom: 'tada', nota: 'Sirve para bici, moto, caballo y transporte.' },
      zh: { t: '骑', rom: 'qí', nota: 'Muy natural para bici, moto y caballo: 骑自行车, montar en bici.' }
    },

    /* ---------- Pedir y conseguir ---------- */
    {
      id: 'pedir', nivel: 1, grupo: 'Pedir y conseguir',
      sentido: 'pedir algo o pedir comida',
      es: { t: 'pedir', ej: 'Pido un café con leche.', nota: 'e→i: pido / pides / pide.', formas: [{ e: 'yo', t: 'pido' }, { e: 'tú', t: 'pides' }, { e: 'él', t: 'pide' }] },
      en: { t: 'to ask for', ej: 'I ask for the check.', nota: 'Pedir algo. En restaurantes o comida: to order.', alt: [{ t: 'to order', nota: 'pedir comida, bebida o un producto' }] },
      fr: { t: 'demander', ej: 'Je demande la carte.', nota: 'Pedir o solicitar. Pedir comida es commander.', alt: [{ t: 'commander', nota: 'pedir en un restaurante' }] },
      it: { t: 'chiedere', ej: 'Chiedo il conto.', nota: 'Presente regular: chiedo / chiedi / chiede; el participio es irregular: chiesto. Pedir comida es ordinare.', formas: [{ e: 'yo', t: 'chiedo' }, { e: 'tú', t: 'chiedi' }, { e: 'él', t: 'chiede' }], alt: [{ t: 'ordinare', nota: 'pedir en un restaurante' }] },
      de: { t: 'bitten um', ej: 'Ich bitte um Hilfe.', nota: 'Pedir o solicitar: ich bitte um Hilfe. Pedir comida/productos es bestellen.', alt: [{ t: 'bestellen', nota: 'pedir comida, bebida o algo por internet' }] },
      ja: { t: '頼む', lec: 'たのむ', rom: 'tanomu', ej: '水を頼みます。', ejrom: 'mizu o tanomimasu', nota: 'Sirve para pedir ayuda y para pedir comida: 水を頼む.' },
      ko: { t: '부탁하다', rom: 'butakhada', ej: '친구에게 부탁해요.', ejrom: 'chinguege butakhaeyo', nota: 'Pedir un favor o ayuda. Pedir comida es 주문하다, y en la calle 시키다.', alt: [{ t: '주문하다', rom: 'jumunhada', nota: 'hacer un pedido' }, { t: '시키다', rom: 'sikida', nota: 'pedir comida, muy común' }] },
      zh: { t: '要', rom: 'yào', ej: '我要一杯咖啡。', ejrom: 'wǒ yào yì bēi kāfēi', nota: 'Pedir o querer algo en una tienda/restaurante. Para pedir platos también se usa 点 (diǎn).', alt: [{ t: '点', rom: 'diǎn', nota: 'pedir platos o bebidas' }] }
    },
    {
      id: 'reservar', nivel: 2, grupo: 'Pedir y conseguir',
      es: 'reservar',
      en: { t: 'to book', alt: [{ t: 'to reserve' }] },
      fr: 'réserver',
      it: 'prenotare',
      de: { t: 'reservieren', alt: [{ t: 'buchen', nota: 'muy común para hoteles, vuelos y trenes' }] },
      ja: { t: '予約する', lec: 'よやくする', rom: 'yoyaku suru', lit: 'reserva-hacer' },
      ko: { t: '예약하다', rom: 'yeyakhada', lit: 'reserva-hacer' },
      zh: { t: '预订', rom: 'yùdìng' }
    },
    {
      id: 'alquilar', nivel: 2, grupo: 'Pedir y conseguir',
      es: { t: 'alquilar', nota: 'Vale en ambas direcciones: alquilo un piso al dueño o se lo alquilo a alguien.' },
      en: { t: 'to rent', nota: 'También puede valer en ambas direcciones en EE. UU.: rent an apartment / rent it to someone.' },
      fr: { t: 'louer', nota: 'Vale para alquilar como inquilino y alquilar a otro según la construcción.' },
      it: { t: 'affittare', nota: 'Vale en ambas direcciones según la construcción. Para coches también noleggiare.', alt: [{ t: 'noleggiare', nota: 'alquilar coches u objetos' }] },
      de: { t: 'mieten', nota: 'Alquilar como inquilino: ich miete eine Wohnung. Como propietario: vermieten.', alt: [{ t: 'vermieten', nota: 'alquilar a alguien, dar en alquiler' }] },
      ja: { t: '借りる', lec: 'かりる', rom: 'kariru', nota: 'Alquilar o tomar prestado. Alquilar a otro es 貸す.', alt: [{ t: '貸す', lec: 'かす', rom: 'kasu', nota: 'alquilar o prestar a alguien' }] },
      ko: { t: '빌리다', rom: 'billida', nota: 'Alquilar o tomar prestado. Alquilar a otro: 빌려주다; viviendas, 임대하다.', alt: [{ t: '빌려주다', rom: 'billyeojuda', nota: 'prestar/alquilar a alguien' }, { t: '임대하다', rom: 'imdaehada', nota: 'arrendar vivienda, formal' }] },
      zh: { t: '租', rom: 'zū', nota: 'Puede valer en ambas direcciones: 租房子, alquilar una vivienda; 出租 es alquilarla a otros.', alt: [{ t: '出租', rom: 'chūzū', nota: 'dar en alquiler' }] }
    },
    {
      id: 'prestar', nivel: 2, grupo: 'Pedir y conseguir',
      sentido: 'prestar y pedir prestado',
      nota: 'La dirección del objeto cambia el verbo en muchos idiomas: prestar es darlo temporalmente; pedir prestado es recibirlo.',
      es: { t: 'prestar', nota: 'Prestar es darlo temporalmente. Para recibirlo: pedir prestado.' },
      en: { t: 'to lend', nota: 'Prestar: lend/lent. Pedir prestado: to borrow.', alt: [{ t: 'to borrow', nota: 'pedir prestado' }] },
      fr: { t: 'prêter', nota: 'Prestar. Pedir prestado es emprunter.', alt: [{ t: 'emprunter', nota: 'pedir prestado' }] },
      it: { t: 'prestare', nota: 'Prestar. Pedir prestado es prendere in prestito o chiedere in prestito.', alt: [{ t: 'prendere in prestito', lit: 'tomar en préstamo', nota: 'pedir prestado' }] },
      de: { t: 'leihen', nota: 'Puede aparecer en ambas direcciones según la construcción. Más claro: verleihen es prestar y ausleihen, pedir prestado.', alt: [{ t: 'verleihen', nota: 'prestar a alguien' }, { t: 'ausleihen', nota: 'pedir prestado; separable' }] },
      ja: { t: '貸す', lec: 'かす', rom: 'kasu', nota: 'Prestar a alguien. Pedir prestado es 借りる.', alt: [{ t: '借りる', lec: 'かりる', rom: 'kariru', nota: 'pedir prestado' }] },
      ko: { t: '빌려주다', rom: 'billyeojuda', lit: 'prestar-dar', nota: 'Prestar a alguien. Pedir prestado es 빌리다.', alt: [{ t: '빌리다', rom: 'billida', nota: 'pedir prestado' }] },
      zh: { t: '借', rom: 'jiè', nota: 'El mismo carácter cubre prestar y pedir prestado: la dirección la dan 借给 (prestar a) y 向/跟…借 (pedir prestado a).', alt: [{ t: '借给', rom: 'jiè gěi', nota: 'prestar a alguien' }] }
    },
    {
      id: 'regalar', nivel: 2, grupo: 'Pedir y conseguir',
      es: 'regalar',
      en: { t: 'to give as a gift', nota: 'give es irregular: gave/given. to gift se oye, pero no es la forma más natural.', alt: [{ t: 'to give away', nota: 'regalar algo porque ya no lo quieres' }] },
      fr: { t: 'offrir', nota: 'Aunque acaba en -ir, se conjuga como -er: j\'offre / tu offres / il offre.', formas: [{ e: 'yo', t: 'j\'offre' }, { e: 'tú', t: 'tu offres' }, { e: 'él', t: 'il offre' }] },
      it: 'regalare',
      de: 'schenken',
      ja: { t: 'プレゼントする', rom: 'purezento suru', nota: 'La forma cotidiana. 贈る (okuru) es más literario o formal.', alt: [{ t: '贈る', lec: 'おくる', rom: 'okuru', reg: 'cortes' }] },
      ko: { t: '선물하다', rom: 'seonmulhada', lit: 'regalo-hacer' },
      zh: { t: '送', rom: 'sòng', nota: 'Regalar o entregar como regalo: 我送你一本书, te regalo un libro. También significa enviar o acompañar.' }
    },
    {
      id: 'recoger', nivel: 2, grupo: 'Pedir y conseguir',
      sentido: 'recoger algo del suelo o pasar a buscar algo/a alguien',
      es: { t: 'recoger', nota: 'yo recojo; la g cambia a j delante de o.', formas: [{ e: 'yo', t: 'recojo' }] },
      en: { t: 'to pick up', nota: 'Muy amplio: pick up a pen, pick up a package, pick up a friend.' },
      fr: { t: 'ramasser', nota: 'Recoger del suelo. Para pasar a buscar algo/a alguien: passer chercher.', alt: [{ t: 'passer chercher', nota: 'pasar a recoger a alguien o algo' }, { t: 'récupérer', nota: 'recoger/recuperar algo' }] },
      it: { t: 'raccogliere', nota: 'Irregular: raccolgo / raccogli / raccoglie. Pasar a buscar a alguien es andare a prendere.', formas: [{ e: 'yo', t: 'raccolgo' }, { e: 'tú', t: 'raccogli' }, { e: 'él', t: 'raccoglie' }], alt: [{ t: 'andare a prendere', nota: 'ir a recoger a alguien/algo' }] },
      de: { t: 'aufheben', nota: 'Recoger del suelo; separable: ich hebe den Stift auf. Ir a buscar a alguien/algo es abholen.', alt: [{ t: 'abholen', nota: 'recoger a alguien o un paquete; separable' }] },
      ja: { t: '拾う', lec: 'ひろう', rom: 'hirou', nota: 'Recoger algo del suelo. Ir a buscar a una persona es 迎えに行く.', alt: [{ t: '迎えに行く', lec: 'むかえにいく', rom: 'mukae ni iku', nota: 'ir a recoger a alguien' }] },
      ko: { t: '줍다', rom: 'jupda', nota: 'Recoger del suelo. Irregular: 주워요 (juwoyo). Ir a buscar a alguien es 데리러 가다.', alt: [{ t: '데리러 가다', rom: 'derireo gada', nota: 'ir a recoger a alguien' }] },
      zh: { t: '捡', rom: 'jiǎn', nota: 'Recoger del suelo. Recoger un paquete es 取 (qǔ); a una persona, 接 (jiē).', alt: [{ t: '取', rom: 'qǔ', nota: 'recoger algo reservado o depositado' }, { t: '接', rom: 'jiē', nota: 'recoger a una persona' }] }
    },
    {
      id: 'dejar', nivel: 2, grupo: 'Pedir y conseguir',
      sentido: 'dejar algo en algún sitio; dejar de fumar',
      es: 'dejar',
      en: { t: 'to leave', nota: 'Pasado: left. Dejar de hacer algo es to quit o to stop.', alt: [{ t: 'to quit', nota: 'dejar un hábito; pasado quit' }, { t: 'to stop', nota: 'dejar de hacer algo' }] },
      fr: { t: 'laisser', nota: 'Dejar algo en un sitio. Dejar de fumar: arrêter de fumer.', alt: [{ t: 'arrêter de', nota: 'dejar de hacer algo' }] },
      it: { t: 'lasciare', nota: 'Dejar algo en un sitio. Dejar de fumar: smettere di fumare.', alt: [{ t: 'smettere di', nota: 'dejar de hacer algo' }] },
      de: { t: 'lassen', nota: 'Dejar algo en un sitio; irregular: du lässt / er lässt. Dejar de fumar: mit dem Rauchen aufhören.', formas: [{ e: 'tú', t: 'du lässt' }, { e: 'él', t: 'er lässt' }], alt: [{ t: 'aufhören', nota: 'dejar de hacer algo; separable: ich höre auf' }] },
      ja: { t: '置いて行く', lec: 'おいていく', rom: 'oite iku', lit: 'poner-ir', nota: 'Dejar algo en un sitio. Dejar de hacer algo es やめる.', alt: [{ t: 'やめる', rom: 'yameru', nota: 'dejar de hacer algo' }] },
      ko: { t: '두고 가다', rom: 'dugo gada', lit: 'dejar puesto-ir', nota: 'Dejar algo en un sitio. Dejar de hacer algo es 그만두다.', alt: [{ t: '그만두다', rom: 'geumanduda', nota: 'dejar un hábito o actividad' }] },
      zh: { t: '留', rom: 'liú', nota: 'Dejar algo/alguien en un lugar. Dejar un hábito puede ser 戒 (jiè): 戒烟, dejar de fumar.', alt: [{ t: '戒烟', rom: 'jiè yān', nota: 'dejar de fumar' }] }
    },
    {
      id: 'quedarse', nivel: 2, grupo: 'Pedir y conseguir',
      sentido: 'permanecer en un lugar o quedarse con algo',
      es: { t: 'quedarse', nota: 'me quedo en casa; me quedo con este, me lo quedo.' },
      en: { t: 'to stay', nota: 'Quedarse en un lugar. Quedarse con algo es to keep.', alt: [{ t: 'to keep', nota: 'quedarse con algo; pasado kept' }] },
      fr: { t: 'rester', nota: 'Quedarse en un lugar. Quedarse con algo es garder.', alt: [{ t: 'garder', nota: 'quedarse con algo' }] },
      it: { t: 'rimanere', nota: 'Irregular: rimango / rimani / rimane. Quedarse con algo es tenere.', formas: [{ e: 'yo', t: 'rimango' }, { e: 'tú', t: 'rimani' }, { e: 'él', t: 'rimane' }], alt: [{ t: 'tenere', nota: 'quedarse con algo' }] },
      de: { t: 'bleiben', nota: 'Quedarse/permanecer. Quedarse con algo es behalten.', alt: [{ t: 'behalten', nota: 'quedarse con algo; du behältst' }] },
      ja: { t: '残る', lec: 'のこる', rom: 'nokoru', nota: 'Quedarse o quedar restante. Quedarse en un hotel es 泊まる; quedarse con algo, もらう o 持っておく según el caso.', alt: [{ t: '泊まる', lec: 'とまる', rom: 'tomaru', nota: 'quedarse a dormir' }] },
      ko: { t: '머무르다', rom: 'meomureuda', nota: 'Quedarse/permanecer. Irregular 르: 머물러요 (meomulleoyo). Quedarse con algo puede ser 가지다.', alt: [{ t: '가지다', rom: 'gajida', nota: 'quedarse con algo, poseer' }] },
      zh: { t: '待', rom: 'dāi', nota: 'Quedarse en un lugar: 我在家待着. Para quedarse con algo se usa 留 (liú) o 留下 (liúxià).', alt: [{ t: '留下', rom: 'liúxià', nota: 'quedarse con algo o dejarlo atrás' }] }
    },
    {
      id: 'elegir', nivel: 2, grupo: 'Pedir y conseguir',
      es: { t: 'elegir', nota: 'e→i y g→j: elijo / eliges / elige.', formas: [{ e: 'yo', t: 'elijo' }, { e: 'tú', t: 'eliges' }, { e: 'él', t: 'elige' }] },
      en: { t: 'to choose', nota: 'Pasado: chose; participio: chosen.' },
      fr: 'choisir',
      it: { t: 'scegliere', nota: 'Irregular: scelgo / scegli / sceglie.', formas: [{ e: 'yo', t: 'scelgo' }, { e: 'tú', t: 'scegli' }, { e: 'él', t: 'sceglie' }] },
      de: { t: 'wählen', alt: [{ t: 'auswählen', nota: 'seleccionar; separable' }] },
      ja: { t: '選ぶ', lec: 'えらぶ', rom: 'erabu' },
      ko: { t: '고르다', rom: 'goreuda', nota: 'Irregular 르: 골라요 (gollayo).' },
      zh: { t: '选', rom: 'xuǎn', alt: [{ t: '选择', rom: 'xuǎnzé', reg: 'cortes' }] }
    },
    {
      id: 'decidir', nivel: 2, grupo: 'Pedir y conseguir',
      es: 'decidir',
      en: 'to decide',
      fr: 'décider',
      it: 'decidere',
      de: { t: 'sich entscheiden', nota: 'Reflexivo cuando es “decidirse”: ich entscheide mich. Decidir algo formalmente es beschließen.', alt: [{ t: 'beschließen', reg: 'cortes', nota: 'resolver, acordar' }] },
      ja: { t: '決める', lec: 'きめる', rom: 'kimeru', nota: 'Decidir algo tú. Que algo quede decidido es 決まる.', alt: [{ t: '決まる', lec: 'きまる', rom: 'kimaru', nota: 'quedar decidido' }] },
      ko: { t: '결정하다', rom: 'gyeoljeonghada', lit: 'decisión-hacer' },
      zh: { t: '决定', rom: 'juédìng' }
    },
    {
      id: 'intentar', nivel: 2, grupo: 'Pedir y conseguir',
      es: 'intentar',
      en: { t: 'to try', nota: 'try to do es intentar conseguirlo; try doing es probar a hacerlo.' },
      fr: { t: 'essayer', nota: 'La y cambia a i: j\'essaie / tu essaies / il essaie. Con de: essayer de faire.', formas: [{ e: 'yo', t: 'j\'essaie' }, { e: 'tú', t: 'tu essaies' }, { e: 'él', t: 'il essaie' }] },
      it: { t: 'provare', nota: 'Muy común: provare a fare qualcosa. tentare es más formal o fuerte.', alt: [{ t: 'tentare', reg: 'cortes' }] },
      de: 'versuchen',
      ja: { t: 'やってみる', rom: 'yatte miru', lit: 'hacer-ver', aprox: true, nota: 'La forma cotidiana de “intentarlo/probarlo”. Como patrón se usa 〜てみる; para esforzarse en hacer algo, 〜ようとする.' },
      ko: { t: '해보다', rom: 'haeboda', lit: 'hacer-ver', aprox: true, nota: 'La forma cotidiana de intentarlo. Como patrón se usa -아/어 보다 (가 보다, 먹어 보다); 시도하다 es más formal.', alt: [{ t: '시도하다', rom: 'sidohada', reg: 'cortes', nota: 'intentar, hacer un intento' }] },
      zh: { t: '试试', rom: 'shìshi', lit: 'probar-probar', nota: 'Muy natural para “inténtalo”. 尝试 (chángshì) es más formal.', alt: [{ t: '尝试', rom: 'chángshì', reg: 'cortes' }] }
    },
    {
      id: 'conseguir', nivel: 2, grupo: 'Pedir y conseguir',
      sentido: 'obtener algo o lograr hacerlo',
      es: { t: 'conseguir', nota: 'e→i y gu→g: consigo / consigues / consigue.', formas: [{ e: 'yo', t: 'consigo' }, { e: 'tú', t: 'consigues' }, { e: 'él', t: 'consigue' }] },
      en: { t: 'to get', nota: 'Pasado: got; participio en EE. UU.: gotten. Conseguir hacer algo: manage to.', alt: [{ t: 'to achieve', nota: 'lograr algo importante' }, { t: 'to manage to', nota: 'conseguir hacer algo' }] },
      fr: { t: 'obtenir', nota: 'Irregular: j\'obtiens / tu obtiens / il obtient. Conseguir hacer algo: réussir à.', formas: [{ e: 'yo', t: 'j\'obtiens' }, { e: 'tú', t: 'tu obtiens' }, { e: 'él', t: 'il obtient' }], alt: [{ t: 'réussir à', nota: 'conseguir hacer algo' }] },
      it: { t: 'ottenere', nota: 'Irregular: ottengo / ottieni / ottiene. Conseguir hacer algo: riuscire a.', formas: [{ e: 'yo', t: 'ottengo' }, { e: 'tú', t: 'ottieni' }, { e: 'él', t: 'ottiene' }], alt: [{ t: 'riuscire a', nota: 'conseguir hacer algo' }] },
      de: { t: 'bekommen', nota: 'Conseguir o recibir algo. Conseguir hacer algo es schaffen.', alt: [{ t: 'erhalten', reg: 'cortes' }, { t: 'schaffen', nota: 'lograr hacer algo' }] },
      ja: { t: '手に入れる', lec: 'てにいれる', rom: 'te ni ireru', lit: 'meter en la mano', nota: 'Conseguir algo. Conseguir hacer algo suele decirse con できる o 〜ことができる.' },
      ko: { t: '얻다', rom: 'eotda', nota: 'Conseguir u obtener algo. Conseguir hacerlo suele expresarse con 〜할 수 있게 되다 o 해내다.', alt: [{ t: '해내다', rom: 'haenaeda', nota: 'lograrlo, conseguir hacerlo' }] },
      zh: { t: '得到', rom: 'dédào', nota: 'Obtener algo. Conseguir hacer algo puede ser 做到 (zuòdào) o 成功 (chénggōng).', alt: [{ t: '做到', rom: 'zuòdào', nota: 'conseguir hacer algo' }] }
    },

    /* ---------- La vida ---------- */
    {
      id: 'nacer', nivel: 2, grupo: 'La vida',
      es: { t: 'nacer', nota: 'yo nazco; la c cambia a zc delante de o.', formas: [{ e: 'yo', t: 'nazco' }] },
      en: { t: 'to be born', nota: 'Es pasiva: I was born, no “I born”.' },
      fr: { t: 'naître', nota: 'Irregular: je nais / tu nais / il naît. Participio: né/née.', formas: [{ e: 'yo', t: 'je nais' }, { e: 'tú', t: 'tu nais' }, { e: 'él', t: 'il naît' }] },
      it: { t: 'nascere', nota: 'Irregular: nasco / nasci / nasce.', formas: [{ e: 'yo', t: 'nasco' }, { e: 'tú', t: 'nasci' }, { e: 'él', t: 'nasce' }] },
      de: { t: 'geboren werden', lit: 'nacido llegar a ser', nota: 'También es pasiva. Lo habitual es ich bin 1990 geboren, nací en 1990; ich wurde geboren también es correcto. werden es irregular: du wirst / er wird.' },
      ja: { t: '生まれる', lec: 'うまれる', rom: 'umareru' },
      ko: { t: '태어나다', rom: 'taeeonada' },
      zh: { t: '出生', rom: 'chūshēng' }
    },
    {
      id: 'casarse', nivel: 2, grupo: 'La vida',
      es: { t: 'casarse', nota: 'casarse con alguien.' },
      en: { t: 'to get married', nota: 'Pasado: got married. marry someone también es correcto, sin with.', alt: [{ t: 'to marry', nota: 'casarse con alguien; transitivo' }] },
      fr: { t: 'se marier', nota: 'se marier avec quelqu\'un.' },
      it: { t: 'sposarsi', nota: 'sposarsi con qualcuno.' },
      de: { t: 'heiraten', nota: 'No es reflexivo: ich heirate sie, me caso con ella.' },
      ja: { t: '結婚する', lec: 'けっこんする', rom: 'kekkon suru', lit: 'matrimonio-hacer' },
      ko: { t: '결혼하다', rom: 'gyeolhonhada', lit: 'matrimonio-hacer' },
      zh: { t: '结婚', rom: 'jiéhūn', nota: 'Verbo + objeto separable: 结了婚, se casó/se ha casado; no se conjuga.' }
    },
    {
      id: 'morir', nivel: 2, grupo: 'La vida',
      es: { t: 'morir', nota: 'o→ue: muero / mueres / muere.', formas: [{ e: 'yo', t: 'muero' }, { e: 'tú', t: 'mueres' }, { e: 'él', t: 'muere' }] },
      en: 'to die',
      fr: { t: 'mourir', nota: 'Irregular: je meurs / tu meurs / il meurt.', formas: [{ e: 'yo', t: 'je meurs' }, { e: 'tú', t: 'tu meurs' }, { e: 'él', t: 'il meurt' }] },
      it: { t: 'morire', nota: 'Irregular: muoio / muori / muore.', formas: [{ e: 'yo', t: 'muoio' }, { e: 'tú', t: 'muori' }, { e: 'él', t: 'muore' }] },
      de: { t: 'sterben', nota: 'Irregular: du stirbst / er stirbt.', formas: [{ e: 'tú', t: 'du stirbst' }, { e: 'él', t: 'er stirbt' }] },
      ja: { t: '死ぬ', lec: 'しぬ', rom: 'shinu', nota: 'El único verbo japonés común que termina en -nu.' },
      ko: { t: '죽다', rom: 'jukda' },
      zh: { t: '死', rom: 'sǐ' }
    },
    {
      id: 'mudarse', nivel: 2, grupo: 'La vida',
      es: { t: 'mudarse', alt: [{ t: 'mudarse de casa', nota: 'más explícito' }] },
      en: { t: 'to move', nota: 'En contexto de vivienda. move house es la versión explícita, sobre todo británica.', alt: [{ t: 'to move house', zona: 'Reino Unido', nota: 'mudarse de casa' }] },
      fr: { t: 'déménager', nota: 'Mudarse de un lugar. Entrar en la nueva casa es emménager.', alt: [{ t: 'emménager', nota: 'mudarse a la nueva casa' }] },
      it: { t: 'traslocare', nota: 'Mudarse de casa. trasferirsi es trasladarse a otra ciudad o lugar.', alt: [{ t: 'trasferirsi', nota: 'trasladarse de ciudad/lugar' }] },
      de: { t: 'umziehen', nota: 'Separable: ich ziehe nächste Woche um.' },
      ja: { t: '引っ越す', lec: 'ひっこす', rom: 'hikkosu' },
      ko: { t: '이사하다', rom: 'isahada', lit: 'mudanza-hacer' },
      zh: { t: '搬家', rom: 'bānjiā', lit: 'mover-casa', nota: 'Verbo + objeto: puede intercalarse una partícula.' }
    },
    {
      id: 'enfermar', nivel: 2, grupo: 'La vida',
      es: { t: 'enfermar', nota: 'En España también se dice mucho ponerse enfermo o caer enfermo.', alt: [{ t: 'ponerse enfermo', nota: 'muy habitual en España' }, { t: 'enfermarse', zona: 'Latinoamérica', nota: 'forma reflexiva común' }] },
      en: { t: 'to get sick', nota: 'Pasado: got sick. fall ill es más formal o británico.', alt: [{ t: 'to fall ill', reg: 'cortes' }] },
      fr: { t: 'tomber malade', lit: 'caer enfermo' },
      it: { t: 'ammalarsi', nota: 'Reflexivo: mi ammalo.' },
      de: { t: 'krank werden', lit: 'enfermo llegar a ser', nota: 'werden es irregular: du wirst krank / er wird krank.', formas: [{ e: 'tú', t: 'du wirst krank' }, { e: 'él', t: 'er wird krank' }] },
      ja: { t: '病気になる', lec: 'びょうきになる', rom: 'byōki ni naru', lit: 'llegar a estar enfermo' },
      ko: { t: '아프다', rom: 'apeuda', nota: 'Ser/doler/estar enfermo. Para “caer enfermo” también 병에 걸리다.', alt: [{ t: '병에 걸리다', rom: 'byeonge geollida', nota: 'caer enfermo, contraer una enfermedad' }] },
      zh: { t: '生病', rom: 'shēngbìng', lit: 'generar-enfermedad', nota: 'Verbo + objeto separable: 生了病, cayó enfermo.' }
    },

    /* ---------- Sentir y reaccionar ---------- */
    {
      id: 'sentir', nivel: 2, grupo: 'Sentir y reaccionar',
      es: { t: 'sentir', nota: 'e→ie: siento / sientes / siente.', formas: [{ e: 'yo', t: 'siento' }, { e: 'tú', t: 'sientes' }, { e: 'él', t: 'siente' }] },
      en: { t: 'to feel', nota: 'Pasado: felt.' },
      fr: { t: 'sentir', nota: 'je sens / tu sens / il sent. También oler y sentir físicamente.', formas: [{ e: 'yo', t: 'je sens' }, { e: 'tú', t: 'tu sens' }, { e: 'él', t: 'il sent' }] },
      it: { t: 'sentire', nota: 'Sentir y oír comparten verbo: sento un rumore puede ser “oigo un ruido”.' },
      de: { t: 'sich fühlen', nota: 'Reflexivo para sentirse de un modo: ich fühle mich gut. fühlen a secas es sentir o percibir.', alt: [{ t: 'fühlen', nota: 'sentir, percibir' }] },
      ja: { t: '感じる', lec: 'かんじる', rom: 'kanjiru' },
      ko: { t: '느끼다', rom: 'neukkida' },
      zh: { t: '感觉', rom: 'gǎnjué' }
    },
    {
      id: 'doler', nivel: 1, grupo: 'Sentir y reaccionar',
      es: { t: 'doler', ej: 'Me duele la cabeza.', nota: 'o→ue y al revés: me duele la cabeza / me duelen los pies.', formas: [{ e: 'una cosa', t: 'duele' }, { e: 'varias cosas', t: 'duelen' }] },
      en: { t: 'to hurt', ej: 'My head hurts.', nota: 'Pasado también hurt: my head hurt. Directo: my head hurts.' },
      fr: { t: 'avoir mal à', ej: 'J\'ai mal à la tête.', lit: 'tener mal en', nota: 'j\'ai mal à la tête. faire mal es hacer daño a alguien.', alt: [{ t: 'faire mal', nota: 'doler o hacer daño según la construcción' }] },
      it: { t: 'fare male', ej: 'Mi fa male la testa.', nota: 'Lo natural es mi fa male la testa. dolere existe, pero es menos cotidiano.', alt: [{ t: 'dolere', reg: 'cortes' }] },
      de: { t: 'wehtun', ej: 'Der Kopf tut mir weh.', nota: 'Separable: der Kopf tut mir weh, me duele la cabeza.' },
      ja: { t: '痛い', lec: 'いたい', rom: 'itai', ej: '頭が痛いです。', ejrom: 'atama ga itai desu', nota: 'Es un adjetivo (“doloroso”): 頭が痛い, me duele la cabeza. El verbo 痛む existe, pero es menos cotidiano.', alt: [{ t: '痛む', lec: 'いたむ', rom: 'itamu', nota: 'doler, estar dolorido' }] },
      ko: { t: '아프다', rom: 'apeuda', ej: '머리가 아파요.', ejrom: 'meoriga apayo', nota: 'Vale “doler” y “estar enfermo”: 머리가 아파요, me duele la cabeza.' },
      zh: { t: '疼', rom: 'téng', ej: '我头疼。', ejrom: 'wǒ tóuténg', nota: 'Doler físicamente: 我头疼, me duele la cabeza. 痛 (tòng) es algo más formal o escrito.', alt: [{ t: '痛', rom: 'tòng', reg: 'cortes' }] }
    },
    {
      id: 'encantar', nivel: 1, grupo: 'Sentir y reaccionar',
      es: { t: 'encantar', ej: 'Me encanta el chocolate.', nota: 'Al revés como gustar: me encanta el café / me encantan los gatos.' },
      en: { t: 'to love', ej: 'I love chocolate.', nota: 'Directo: I love coffee.' },
      fr: { t: 'adorer', ej: 'J\'adore le chocolat.', nota: 'Directo: j\'adore le café.' },
      it: { t: 'piacere tantissimo', ej: 'Mi piace tantissimo il cioccolato.', nota: 'Sigue yendo al revés: mi piace tantissimo / mi piacciono tantissimo. amare es “amar”, más fuerte o directo.' },
      de: { t: 'lieben', ej: 'Ich liebe Schokolade.', nota: 'Directo y muy común con cosas y actividades: ich liebe Kaffee. Para “me entusiasma” existe begeistern.', alt: [{ t: 'begeistern', nota: 'entusiasmar' }] },
      ja: { t: '大好き', lec: 'だいすき', rom: 'daisuki', ej: '猫が大好きです。', ejrom: 'neko ga daisuki desu', nota: 'Adjetivo, no verbo: 猫が大好き, me encantan los gatos.' },
      ko: { t: '정말 좋아하다', rom: 'jeongmal joahada', lit: 'realmente gustar', ej: '초콜릿을 정말 좋아해요.', ejrom: 'chokolliseul jeongmal joahaeyo', nota: 'Activo y directo. También 아주 좋아하다.' },
      zh: { t: '特别喜欢', rom: 'tèbié xǐhuan', lit: 'especialmente gustar', ej: '我特别喜欢巧克力。', ejrom: 'wǒ tèbié xǐhuan qiǎokèlì' }
    },
    {
      id: 'odiar', nivel: 2, grupo: 'Sentir y reaccionar',
      es: 'odiar',
      en: 'to hate',
      fr: { t: 'détester', alt: [{ t: 'haïr', reg: 'cortes', nota: 'más literario' }] },
      it: 'odiare',
      de: 'hassen',
      ja: { t: '大嫌い', lec: 'だいきらい', rom: 'daikirai', nota: 'Es un adjetivo (“muy desagradable”), no un verbo: 猫が大嫌い, odio los gatos. 嫌い es más suave, “no gustar”.', alt: [{ t: '嫌い', lec: 'きらい', rom: 'kirai', nota: 'no gustar, desagradar' }] },
      ko: { t: '미워하다', rom: 'miwohada', nota: 'Activo: yo lo odio. 싫어하다 es más suave, “no gustar”.', alt: [{ t: '싫어하다', rom: 'sireohada', nota: 'no gustar, desagradar' }] },
      zh: { t: '讨厌', rom: 'tǎoyàn', nota: 'Desde no gustar hasta odiar según el tono. 恨 (hèn) es odio fuerte.', alt: [{ t: '恨', rom: 'hèn', nota: 'odiar profundamente' }] }
    },
    {
      id: 'importar', nivel: 2, grupo: 'Sentir y reaccionar',
      sentido: 'importar o importunar: no me importa / ¿te importa?',
      es: { t: 'importar', nota: 'Al revés como gustar: no me importa; ¿te importa si abro?' },
      en: { t: 'to matter', nota: 'It doesn\'t matter, no importa. Para “¿te importa?” se usa do you mind?', alt: [{ t: 'to mind', nota: 'molestar o importar en preguntas/negativas' }] },
      fr: { t: 'compter', nota: 'Para “eso me importa”: ça compte pour moi. importer existe pero es más formal: peu importe. Para “¿te importa/molesta?” se usa déranger.', alt: [{ t: 'importer', reg: 'cortes', nota: 'importar, sobre todo en peu importe' }, { t: 'déranger', nota: 'molestar; si te importa algo' }] },
      it: { t: 'importare', nota: 'mi importa / non mi importa. Para “¿te importa?” también ti dispiace?', alt: [{ t: 'dispiacere', nota: 'molestar o importar en preguntas' }] },
      de: { t: 'wichtig sein', lit: 'importante ser', aprox: true, nota: 'Das ist mir wichtig, eso me importa. ¿Te importa? suele ser Macht es dir etwas aus?', alt: [{ t: 'ausmachen', nota: 'importar/molestar en macht es dir etwas aus?; separable' }] },
      ja: { t: '気にする', lec: 'きにする', rom: 'ki ni suru', lit: 'hacer del ánimo', nota: 'Prestar importancia o molestarse por algo: 気にしないで, no te preocupes/no importa.' },
      ko: { t: '신경 쓰다', rom: 'singyeong sseuda', lit: 'usar los nervios', nota: 'Importarte o molestarte por algo: 신경 쓰지 마세요, no se preocupe.' },
      zh: { t: '在乎', rom: 'zàihu', nota: 'Importarte o preocuparte por algo. 没关系 (méi guānxi) es “no importa”.' }
    },
    {
      id: 'molestar', nivel: 2, grupo: 'Sentir y reaccionar',
      es: 'molestar',
      en: { t: 'to bother', alt: [{ t: 'to annoy', nota: 'irritar' }, { t: 'to disturb', reg: 'cortes', nota: 'interrumpir' }] },
      fr: { t: 'déranger', nota: 'Interrumpir o molestar a alguien. embêter es fastidiar.', alt: [{ t: 'embêter', nota: 'fastidiar' }] },
      it: { t: 'disturbare', nota: 'Interrumpir o molestar. infastidire es irritar/fastidiar.', alt: [{ t: 'infastidire', nota: 'fastidiar' }] },
      de: { t: 'stören', nota: 'Interrumpir o molestar. ärgern es irritar.', alt: [{ t: 'ärgern', nota: 'irritar' }] },
      ja: { t: '邪魔する', lec: 'じゃまする', rom: 'jama suru', nota: 'Interrumpir o estorbar. 迷惑をかける es causar molestias a alguien.', alt: [{ t: '迷惑をかける', lec: 'めいわくをかける', rom: 'meiwaku o kakeru', nota: 'causar molestias' }] },
      ko: { t: '방해하다', rom: 'banghaehada', nota: 'Interrumpir o estorbar. 귀찮게 하다 es fastidiar.', alt: [{ t: '귀찮게 하다', rom: 'gwichanke hada', nota: 'fastidiar, dar la lata' }] },
      zh: { t: '打扰', rom: 'dǎrǎo', nota: 'Molestar o interrumpir. 烦 (fán) es fastidiar.', alt: [{ t: '烦', rom: 'fán', nota: 'fastidiar' }] }
    },
    {
      id: 'pasarlo-bien', nivel: 2, grupo: 'Sentir y reaccionar',
      sentido: 'pasarlo bien / divertirse',
      es: { t: 'pasarlo bien', nota: 'España. En Latinoamérica se dice pasarla bien.', alt: [{ t: 'pasarla bien', zona: 'Latinoamérica' }, { t: 'divertirse', nota: 'más literal: divertirse' }] },
      en: { t: 'to have fun', alt: [{ t: 'to have a good time', nota: 'pasar un buen rato' }] },
      fr: { t: 's\'amuser', nota: 'Reflexivo: je m\'amuse.' },
      it: { t: 'divertirsi', nota: 'Reflexivo: mi diverto.' },
      de: { t: 'Spaß haben', lit: 'diversión tener', nota: 'Lo más cotidiano. sich amüsieren es correcto, pero puede sonar más literal o irónico.', alt: [{ t: 'sich amüsieren', nota: 'divertirse' }] },
      ja: { t: '楽しむ', lec: 'たのしむ', rom: 'tanoshimu', nota: 'Disfrutar o divertirse. “Lo pasé bien” suele ser 楽しかった (tanoshikatta).' },
      ko: { t: '즐기다', rom: 'jeulgida', nota: 'Disfrutar. “Me lo pasé bien” se dice mucho 재미있었어요 (jaemiisseosseoyo), fue divertido.' },
      zh: { t: '玩得开心', rom: 'wán de kāixīn', lit: 'jugar-hasta contento', aprox: true, nota: 'Es una construcción muy natural. 开心 solo es “estar contento”.' }
    },
    {
      id: 'preocuparse', nivel: 2, grupo: 'Sentir y reaccionar',
      es: { t: 'preocuparse', nota: 'preocuparse por algo/alguien.' },
      en: { t: 'to worry', nota: 'worry about something/somebody.' },
      fr: { t: 's\'inquiéter', nota: 'Reflexivo y con cambio de acento: je m\'inquiète / tu t\'inquiètes / il s\'inquiète.', formas: [{ e: 'yo', t: 'je m\'inquiète' }, { e: 'tú', t: 'tu t\'inquiètes' }, { e: 'él', t: 'il s\'inquiète' }] },
      it: { t: 'preoccuparsi', nota: 'Reflexivo: mi preoccupo.' },
      de: { t: 'sich Sorgen machen', lit: 'hacerse preocupaciones', nota: 'La expresión más común. sich sorgen existe, pero suena menos cotidiano.', alt: [{ t: 'sich sorgen', nota: 'preocuparse' }] },
      ja: { t: '心配する', lec: 'しんぱいする', rom: 'shinpai suru', lit: 'preocupación-hacer' },
      ko: { t: '걱정하다', rom: 'geokjeonghada', lit: 'preocupación-hacer' },
      zh: { t: '担心', rom: 'dānxīn' }
    },

    /* ---------- Con la gente ---------- */
    {
      id: 'quedar', nivel: 2, grupo: 'Con la gente',
      sentido: 'quedar con alguien, citarse',
      es: { t: 'quedar', nota: 'quedar con alguien; no reflexivo en este sentido en España.' },
      en: { t: 'to meet up', nota: 'meet up with a friend. Pasado: met. to meet también vale para verse, pero solo meet puede significar conocer a alguien por primera vez.', alt: [{ t: 'to meet', nota: 'verse con alguien o conocerlo por primera vez' }] },
      fr: { t: 'se retrouver', nota: 'Verse con alguien. Concertar la cita: se donner rendez-vous.', alt: [{ t: 'se donner rendez-vous', nota: 'quedar, citarse' }] },
      it: { t: 'vedersi', nota: 'Muy natural: ci vediamo alle otto. incontrarsi también vale.', alt: [{ t: 'incontrarsi', nota: 'encontrarse/verse' }] },
      de: { t: 'sich treffen', nota: 'Reflexivo o recíproco: ich treffe mich mit dir / wir treffen uns. treffen es irregular: du triffst dich / er trifft sich. Concertar es sich verabreden.', formas: [{ e: 'tú', t: 'du triffst dich' }, { e: 'él', t: 'er trifft sich' }], alt: [{ t: 'sich verabreden', nota: 'quedar, citarse' }] },
      ja: { t: '会う', lec: 'あう', rom: 'au', nota: 'Verse o encontrarse con alguien. 約束する es concertar la cita.', alt: [{ t: '約束する', lec: 'やくそくする', rom: 'yakusoku suru', nota: 'quedar, hacer una cita' }] },
      ko: { t: '만나다', rom: 'mannada', nota: 'Verse con alguien. 약속하다 es concertar la cita.', alt: [{ t: '약속하다', rom: 'yaksokhada', nota: 'quedar, hacer una cita' }] },
      zh: { t: '见面', rom: 'jiànmiàn', lit: 'ver-cara', nota: 'Verbo + objeto: 见个面, verse un rato. Concertar una cita es 约 (yuē).', alt: [{ t: '约', rom: 'yuē', nota: 'quedar, concertar una cita' }] }
    },
    {
      id: 'presentar', nivel: 2, grupo: 'Con la gente',
      sentido: 'presentar a una persona a otra',
      es: 'presentar',
      en: 'to introduce',
      fr: 'présenter',
      it: 'presentare',
      de: { t: 'vorstellen', nota: 'Separable: ich stelle dich vor. También presentarse a sí mismo: ich stelle mich vor.' },
      ja: { t: '紹介する', lec: 'しょうかいする', rom: 'shōkai suru', lit: 'presentación-hacer' },
      ko: { t: '소개하다', rom: 'sogaehada', lit: 'presentación-hacer' },
      zh: { t: '介绍', rom: 'jièshào' }
    },
    {
      id: 'saludar', nivel: 2, grupo: 'Con la gente',
      es: 'saludar',
      en: { t: 'to greet', alt: [{ t: 'to say hello', nota: 'decir hola' }] },
      fr: { t: 'saluer', alt: [{ t: 'dire bonjour', nota: 'decir hola' }] },
      it: 'salutare',
      de: 'grüßen',
      ja: { t: '挨拶する', lec: 'あいさつする', rom: 'aisatsu suru', lit: 'saludo-hacer' },
      ko: { t: '인사하다', rom: 'insahada', lit: 'saludo-hacer' },
      zh: { t: '打招呼', rom: 'dǎ zhāohu', lit: 'dar-saludo', nota: 'Verbo + objeto flexible: 打个招呼, saludar brevemente.' }
    },
    {
      id: 'despedirse', nivel: 2, grupo: 'Con la gente',
      es: { t: 'despedirse', nota: 'e→i y reflexivo: me despido / te despides / se despide.', formas: [{ e: 'yo', t: 'me despido' }, { e: 'tú', t: 'te despides' }, { e: 'él', t: 'se despide' }] },
      en: { t: 'to say goodbye', nota: 'say es irregular: said.' },
      fr: { t: 'dire au revoir', lit: 'decir adiós', nota: 'dire es irregular: je dis au revoir. prendre congé es formal.', alt: [{ t: 'prendre congé', reg: 'cortes', nota: 'despedirse formalmente' }] },
      it: { t: 'salutarsi', nota: 'Muy natural entre dos personas, aunque también puede ser saludarse. dire arrivederci es explícito.', alt: [{ t: 'dire arrivederci', nota: 'decir adiós' }] },
      de: { t: 'sich verabschieden', nota: 'Reflexivo: ich verabschiede mich.' },
      ja: { t: '別れる', lec: 'わかれる', rom: 'wakareru', nota: 'Separarse o despedirse. No hay un verbo cotidiano único para “decir adiós”; se usan las fórmulas de despedida.' },
      ko: { t: '헤어지다', rom: 'heeojida', nota: 'Separarse o despedirse. 작별 인사를 하다 es “hacer una despedida”, más pesado.', alt: [{ t: '작별하다', rom: 'jakbyeolhada', reg: 'cortes', nota: 'despedirse formalmente' }] },
      zh: { t: '道别', rom: 'dàobié', alt: [{ t: '说再见', rom: 'shuō zàijiàn', nota: 'decir adiós' }] }
    },
    {
      id: 'invitar', nivel: 2, grupo: 'Con la gente',
      es: 'invitar',
      en: { t: 'to invite', nota: 'También to treat puede ser invitar pagando, pero no para eventos.' },
      fr: { t: 'inviter', nota: 'Como en español: inviter a alguien o invitar a cenar pagando tú.' },
      it: 'invitare',
      de: { t: 'einladen', nota: 'Separable e irregular: du lädst ein / er lädt ein. También “invitar pagando” en un restaurante.', formas: [{ e: 'tú', t: 'du lädst ein' }, { e: 'él', t: 'er lädt ein' }] },
      ja: { t: '誘う', lec: 'さそう', rom: 'sasou', nota: 'Invitar a salir o a hacer algo. Invitar a un evento formalmente: 招待する.', alt: [{ t: '招待する', lec: 'しょうたいする', rom: 'shōtai suru', nota: 'invitar formalmente' }] },
      ko: { t: '초대하다', rom: 'chodaehada', nota: 'Invitar a un evento o a casa. Invitar a salir puede ser 같이 가자고 하다 según el contexto.', alt: [{ t: '초청하다', rom: 'chocheonghada', reg: 'cortes', nota: 'invitar formalmente' }] },
      zh: { t: '邀请', rom: 'yāoqǐng' }
    },

    /* ---------- El tiempo ---------- */
    {
      id: 'llover', nivel: 2, grupo: 'El tiempo',
      es: { t: 'llover', nota: 'Impersonal y o→ue: llueve.', formas: [{ e: 'impersonal', t: 'llueve' }] },
      en: { t: 'to rain', nota: 'It rains / it is raining.' },
      fr: { t: 'pleuvoir', nota: 'Irregular e impersonal: il pleut.', formas: [{ e: 'impersonal', t: 'il pleut' }] },
      it: { t: 'piovere', nota: 'Impersonal: piove.', formas: [{ e: 'impersonal', t: 'piove' }] },
      de: { t: 'regnen', nota: 'Impersonal: es regnet.' },
      ja: { t: '雨が降る', lec: 'あめがふる', rom: 'ame ga furu', lit: 'cae lluvia' },
      ko: { t: '비가 오다', rom: 'biga oda', lit: 'viene lluvia' },
      zh: { t: '下雨', rom: 'xiàyǔ', lit: 'bajar-lluvia', nota: 'Verbo + objeto separable: 下雨了, está lloviendo/ha empezado a llover.' }
    },
    {
      id: 'nevar', nivel: 2, grupo: 'El tiempo',
      es: { t: 'nevar', nota: 'Impersonal y e→ie: nieva.', formas: [{ e: 'impersonal', t: 'nieva' }] },
      en: { t: 'to snow', nota: 'It snows / it is snowing.' },
      fr: { t: 'neiger', nota: 'Impersonal: il neige.' },
      it: { t: 'nevicare', nota: 'Impersonal: nevica.' },
      de: { t: 'schneien', nota: 'Impersonal: es schneit.' },
      ja: { t: '雪が降る', lec: 'ゆきがふる', rom: 'yuki ga furu', lit: 'cae nieve' },
      ko: { t: '눈이 오다', rom: 'nuni oda', lit: 'viene nieve' },
      zh: { t: '下雪', rom: 'xiàxuě', lit: 'bajar-nieve', nota: 'Verbo + objeto separable: 下雪了, está nevando/ha empezado a nevar.' }
    }
  ]
});
