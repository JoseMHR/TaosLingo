/* Vocabulario · Hora y tiempo: unidades y partes del día */
LINGO.tema('hora-tiempo', {
  claves: {
    ja: 'Para duraciones se cuentan 時間 (horas), 分 (minutos) y 秒 (segundos): 一時間, 三分, 十秒. Para la hora del reloj se usa 時: 三時.',
    ko: 'La hora del reloj usa 시 (세 시, las tres); los minutos y segundos usan 분 y 초. Una hora de duración es 한 시간.',
    zh: 'Para la hora del reloj se usa 点 (三点, las tres) y para minutos 分; una hora de duración es 小时.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    /* ---------- Las unidades ---------- */
    {
      id: 'hora', nivel: 1, grupo: 'Las unidades', sentido: 'la unidad de 60 minutos',
      es: { t: 'la hora', gen: 'f', ej: 'Trabajo ocho horas al día.' },
      en: { t: 'hour', ej: 'I work eight hours a day.' },
      fr: { t: 'l\'heure', gen: 'f', ej: 'Je travaille huit heures par jour.' },
      it: { t: 'l\'ora', gen: 'f', ej: 'Lavoro otto ore al giorno.' },
      de: { t: 'die Stunde', gen: 'f', pl: 'die Stunden', ej: 'Ich arbeite acht Stunden am Tag.' },
      ja: { t: '時間', lec: 'じかん', rom: 'jikan', ej: '一日八時間働きます。', ejrom: 'ichinichi hachi-jikan hatarakimasu', nota: 'Una hora de duración: 一時間 (いちじかん). Ojo: 時間 también significa "tiempo".' },
      ko: { t: '시간', rom: 'sigan', ej: '하루에 여덟 시간 일해요.', ejrom: 'harue yeodeol sigan ilhaeyo', nota: 'Una hora de duración: 한 시간. Para decir "son las tres": 세 시.' },
      zh: { t: '小时', rom: 'xiǎoshí', ej: '我每天工作八个小时。', ejrom: 'wǒ měitiān gōngzuò bā ge xiǎoshí', nota: 'Una hora de duración: 一个小时. Para la hora del reloj: 点.' }
    },
    {
      id: 'minuto', nivel: 1, grupo: 'Las unidades',
      es: { t: 'el minuto', gen: 'm', ej: 'Espera un minuto, por favor.' },
      en: { t: 'minute', ej: 'Wait a minute, please.' },
      fr: { t: 'la minute', gen: 'f', ej: 'Attends une minute, s\'il te plaît.' },
      it: { t: 'il minuto', gen: 'm', ej: 'Aspetta un minuto, per favore.' },
      de: { t: 'die Minute', gen: 'f', pl: 'die Minuten', ej: 'Warte bitte eine Minute.' },
      ja: { t: '分', lec: 'ふん', rom: 'fun', ej: '駅まで五分です。', ejrom: 'eki made go-fun desu', nota: 'La lectura cambia al contar: 一分 いっぷん, 三分 さんぷん, 五分 ごふん.' },
      ko: { t: '분', rom: 'bun', ej: '역까지 오 분 걸려요.', ejrom: 'yeokkkaji o bun geollyeoyo' },
      zh: { t: '分钟', rom: 'fēnzhōng', ej: '请等一分钟。', ejrom: 'qǐng děng yì fēnzhōng', nota: 'Al decir la hora basta muchas veces 分: 三点十分, las tres y diez.' }
    },
    {
      id: 'semana', nivel: 1, grupo: 'Las unidades',
      es: { t: 'la semana', gen: 'f', ej: 'Nos vemos la semana que viene.' },
      en: { t: 'week', ej: 'See you next week.' },
      fr: { t: 'la semaine', gen: 'f', ej: 'À la semaine prochaine !' },
      it: { t: 'la settimana', gen: 'f', ej: 'Ci vediamo la settimana prossima.' },
      de: { t: 'die Woche', gen: 'f', pl: 'die Wochen', ej: 'Bis nächste Woche!' },
      ja: { t: '週', lec: 'しゅう', rom: 'shū', ej: '一週間休みます。', ejrom: 'isshūkan yasumimasu', nota: 'Como duración se cuenta con 週間: 一週間 (isshūkan), una semana. Esta semana es 今週 (konshū).' },
      ko: { t: '주', rom: 'ju', ej: '다음 주에 만나요.', ejrom: 'daeum jue mannayo', nota: 'Una semana: 한 주 o 일주일 (iljuil).' },
      zh: { t: '星期', rom: 'xīngqī', ej: '下个星期见。', ejrom: 'xià ge xīngqī jiàn', alt: [{ t: '周', rom: 'zhōu', nota: 'Más compacto, muy común en horarios.' }] }
    },
    {
      id: 'mes', nivel: 1, grupo: 'Las unidades',
      es: { t: 'el mes', gen: 'm', ej: 'Me voy de viaje el mes que viene.' },
      en: { t: 'month', ej: 'I\'m going on a trip next month.' },
      fr: { t: 'le mois', gen: 'm', ej: 'Je pars en voyage le mois prochain.', nota: 'Plural igual en la escritura: les mois.' },
      it: { t: 'il mese', gen: 'm', ej: 'Il mese prossimo vado in vacanza.' },
      de: { t: 'der Monat', gen: 'm', pl: 'die Monate', ej: 'Nächsten Monat fahre ich in Urlaub.' },
      ja: { t: '月', lec: 'つき', rom: 'tsuki', ej: '月に一回会います。', ejrom: 'tsuki ni ikkai aimasu', nota: 'Como unidad de duración se cuenta con か月: 一か月 (ikkagetsu), un mes. Los meses del año se leen がつ: 一月.' },
      ko: { t: '달', rom: 'dal', ej: '한 달에 한 번 만나요.', ejrom: 'han dare han beon mannayo', nota: 'También significa "luna". Un mes de duración: 한 달.' },
      zh: { t: '月', rom: 'yuè', ej: '我下个月去旅行。', ejrom: 'wǒ xià ge yuè qù lǚxíng', nota: 'También significa "luna". Un mes de duración: 一个月.' }
    },
    {
      id: 'segundo-tiempo', nivel: 2, grupo: 'Las unidades', sentido: 'la unidad de tiempo',
      es: { t: 'el segundo', gen: 'm' },
      en: 'second',
      fr: { t: 'la seconde', gen: 'f', nota: 'Femenino como unidad de tiempo; le second es el ordinal.' },
      it: { t: 'il secondo', gen: 'm' },
      de: { t: 'die Sekunde', gen: 'f', pl: 'die Sekunden' },
      ja: { t: '秒', lec: 'びょう', rom: 'byō' },
      ko: { t: '초', rom: 'cho' },
      zh: { t: '秒', rom: 'miǎo' }
    },
    {
      id: 'fecha', nivel: 2, grupo: 'Las unidades',
      es: { t: 'la fecha', gen: 'f' },
      en: 'date',
      fr: { t: 'la date', gen: 'f' },
      it: { t: 'la data', gen: 'f', nota: 'Una data es una fecha; i dati son los datos.' },
      de: { t: 'das Datum', gen: 'n', pl: 'die Daten', nota: 'En cartas y formularios; der Termin es una cita o fecha señalada.' },
      ja: { t: '日付', lec: 'ひづけ', rom: 'hizuke' },
      ko: { t: '날짜', rom: 'naljja' },
      zh: { t: '日期', rom: 'rìqī' }
    },
    {
      id: 'reloj', nivel: 2, grupo: 'Las unidades', sentido: 'el objeto, de pulsera o de pared',
      nota: 'Inglés, francés y chino distinguen normalmente reloj de pulsera y reloj de pared; italiano, alemán, japonés y coreano tienen una palabra más amplia.',
      es: { t: 'el reloj', gen: 'm' },
      en: { t: 'watch', nota: 'El de pulsera o bolsillo. El de pared o mesa es clock.', alt: [{ t: 'clock', nota: 'Reloj de pared, mesa o torre.' }] },
      fr: { t: 'la montre', gen: 'f', aprox: true, nota: 'Reloj de pulsera. Un reloj de pared o de pie es une horloge.', alt: [{ t: 'l\'horloge', gen: 'f', nota: 'Reloj de pared, torre o mueble.' }] },
      it: { t: 'l\'orologio', gen: 'm', nota: 'Vale para el reloj de pulsera y el de pared.' },
      de: { t: 'die Uhr', gen: 'f', pl: 'die Uhren', nota: 'Vale para ambos; de pulsera también die Armbanduhr.' },
      ja: { t: '時計', lec: 'とけい', rom: 'tokei', nota: 'Vale para todos; el de pulsera es 腕時計 (udedokei).' },
      ko: { t: '시계', rom: 'sigye', nota: 'Vale para todos; el de pulsera es 손목시계 (sonmoksigye).' },
      zh: { t: '表', rom: 'biǎo', aprox: true, nota: 'Solo suele ser el reloj de pulsera. El de pared es 钟 (zhōng).', alt: [{ t: '手表', rom: 'shǒubiǎo', nota: 'reloj de pulsera' }, { t: '钟', rom: 'zhōng', nota: 'reloj de pared o mesa' }] }
    },
    {
      id: 'cuarto-de-hora', nivel: 2, grupo: 'Las unidades', sentido: 'un cuarto de hora / y cuarto',
      nota: 'En japonés, coreano y chino se piensa sobre todo como "quince minutos"; no es la pieza central para decir la hora como en español.',
      es: { t: 'el cuarto de hora', gen: 'm', nota: 'En uso real casi siempre con indefinido: un cuarto de hora; y al decir la hora: las tres y cuarto.' },
      en: { t: 'quarter of an hour', nota: 'En la hora: a quarter past three, las tres y cuarto; a quarter to four, las cuatro menos cuarto.' },
      fr: { t: 'le quart d\'heure', gen: 'm', nota: 'En la hora: trois heures et quart.' },
      it: { t: 'il quarto d\'ora', gen: 'm', nota: 'En la hora: le tre e un quarto.' },
      de: { t: 'die Viertelstunde', gen: 'f', pl: 'die Viertelstunden', nota: 'En la hora se dice viertel nach drei en gran parte de Alemania.' },
      ja: { t: '十五分', lec: 'じゅうごふん', rom: 'jūgofun', lit: 'quince minutos', nota: 'Para la hora: 三時十五分, las tres y cuarto.' },
      ko: { t: '15분', rom: 'sibo bun', lit: 'quince minutos', nota: 'Para la hora: 세 시 십오 분, las tres y cuarto.' },
      zh: { t: '一刻钟', rom: 'yí kè zhōng', lit: 'un cuarto de reloj', nota: 'En la hora: 三点一刻, las tres y cuarto.' }
    },
    {
      id: 'media-hora', nivel: 2, grupo: 'Las unidades', sentido: 'media hora / y media',
      es: { t: 'media hora', gen: 'f', nota: 'Normalmente sin artículo: llego en media hora; en la hora: las tres y media.' },
      en: { t: 'half an hour', nota: 'En la hora: half past three, las tres y media.' },
      fr: { t: 'la demi-heure', gen: 'f', nota: 'La unidad es une demi-heure; en la hora: trois heures et demie.' },
      it: { t: 'la mezz\'ora', gen: 'f', nota: 'Más natural sin artículo: mezz\'ora; en la hora: le tre e mezza.' },
      de: { t: 'die halbe Stunde', gen: 'f', pl: 'die halben Stunden', nota: 'En la hora alemana halb vier significa las tres y media, no las cuatro y media.' },
      ja: { t: '三十分', lec: 'さんじゅっぷん', rom: 'sanjuppun', lit: 'treinta minutos', nota: 'En la hora: 三時半, las tres y media.' },
      ko: { t: '30분', rom: 'samsip bun', lit: 'treinta minutos', nota: 'En la hora también se dice 세 시 반, las tres y media.' },
      zh: { t: '半小时', rom: 'bàn xiǎoshí', lit: 'media hora', nota: 'En la hora: 三点半, las tres y media.' }
    },
    /* ---------- Las partes del día ---------- */
    {
      id: 'la-manana', nivel: 1, grupo: 'Las partes del día', sentido: 'la mañana como parte del día',
      es: { t: 'la mañana', gen: 'f', ej: 'Por la mañana tomo café.' },
      en: { t: 'morning', ej: 'I drink coffee in the morning.' },
      fr: { t: 'le matin', gen: 'm', ej: 'Le matin, je bois un café.' },
      it: { t: 'la mattina', gen: 'f', ej: 'La mattina bevo un caffè.', alt: [{ t: 'il mattino', gen: 'm' }] },
      de: { t: 'der Morgen', gen: 'm', pl: 'die Morgen', ej: 'Am Morgen trinke ich Kaffee.', nota: 'El plural existe, pero se usa poco fuera de expresiones concretas.' },
      ja: { t: '朝', lec: 'あさ', rom: 'asa', ej: '朝はコーヒーを飲みます。', ejrom: 'asa wa kōhī o nomimasu', nota: '午前 (gozen) es el "a. m." del reloj, no la mañana como ambiente.' },
      ko: { t: '아침', rom: 'achim', ej: '아침에 커피를 마셔요.', ejrom: 'achime keopireul masyeoyo', nota: 'También significa desayuno. 오전 (ojeon) es el "a. m." del reloj.' },
      zh: { t: '早上', rom: 'zǎoshang', ej: '我早上喝咖啡。', ejrom: 'wǒ zǎoshang hē kāfēi', alt: [{ t: '上午', rom: 'shàngwǔ', nota: 'Toda la mañana hasta las doce (citas, horarios); 早上 es más bien temprano.' }] }
    },
    {
      id: 'la-tarde', nivel: 1, grupo: 'Las partes del día', sentido: 'la tarde como parte del día',
      es: { t: 'la tarde', gen: 'f', ej: 'Por la tarde estudio en casa.', nota: 'En español llega hasta que anochece; en inglés evening suele empezar antes de la noche.' },
      en: { t: 'afternoon', ej: 'I study at home in the afternoon.', nota: 'Hasta sobre las 17-18; después suele ser evening.' },
      fr: { t: 'l\'après-midi', gen: 'mf', ej: 'L\'après-midi, j\'étudie à la maison.', nota: 'Admite masculino y femenino; suele usarse como masculino.' },
      it: { t: 'il pomeriggio', gen: 'm', ej: 'Il pomeriggio studio a casa.' },
      de: { t: 'der Nachmittag', gen: 'm', pl: 'die Nachmittage', ej: 'Am Nachmittag lerne ich zu Hause.' },
      ja: { t: '午後', lec: 'ごご', rom: 'gogo', ej: '午後は家で勉強します。', ejrom: 'gogo wa ie de benkyō shimasu', nota: 'También es el "p. m." del reloj. La tarde como ambiente puede ser 夕方 (yūgata) ya al caer el sol.' },
      ko: { t: '오후', rom: 'ohu', ej: '오후에 집에서 공부해요.', ejrom: 'ohue jibeseo gongbuhaeyo', nota: 'También es el "p. m." del reloj; la tarde-atardecer como ambiente es 저녁 무렵.' },
      zh: { t: '下午', rom: 'xiàwǔ', ej: '我下午在家学习。', ejrom: 'wǒ xiàwǔ zài jiā xuéxí' }
    },
    {
      id: 'mediodia', nivel: 2, grupo: 'Las partes del día',
      es: { t: 'el mediodía', gen: 'm' },
      en: { t: 'noon', alt: [{ t: 'midday', nota: 'Más amplio: alrededor de las doce.' }] },
      fr: { t: 'le midi', gen: 'm', nota: 'Normalmente sin artículo en la hora: à midi.' },
      it: { t: 'il mezzogiorno', gen: 'm' },
      de: { t: 'der Mittag', gen: 'm', pl: 'die Mittage' },
      ja: { t: '正午', lec: 'しょうご', rom: 'shōgo', nota: 'Las doce exactas. 昼 (hiru) es el mediodía en sentido amplio (y también "el día").' },
      ko: { t: '정오', rom: 'jeong-o' },
      zh: { t: '中午', rom: 'zhōngwǔ', nota: 'Cubre las horas centrales del día, no solo las doce exactas.' }
    },
    {
      id: 'medianoche', nivel: 2, grupo: 'Las partes del día',
      es: { t: 'la medianoche', gen: 'f' },
      en: 'midnight',
      fr: { t: 'le minuit', gen: 'm', nota: 'Normalmente sin artículo: à minuit.' },
      it: { t: 'la mezzanotte', gen: 'f' },
      de: { t: 'die Mitternacht', gen: 'f', sinpl: true, nota: 'Como momento del día no se pluraliza en uso normal.' },
      ja: { t: '真夜中', lec: 'まよなか', rom: 'mayonaka', nota: 'La mitad de la noche; para las 00:00 exactas también 午前零時.' },
      ko: { t: '자정', rom: 'jajeong' },
      zh: { t: '午夜', rom: 'wǔyè' }
    },
    {
      id: 'madrugada', nivel: 3, grupo: 'Las partes del día', sentido: 'las horas después de medianoche y antes del amanecer',
      nota: 'No todos los idiomas tienen una palabra cotidiana única; algunos usan una expresión con "horas" o la aproximan con "amanecer".',
      es: { t: 'la madrugada', gen: 'f' },
      en: { t: 'early hours', aprox: true, nota: 'Expresión plural habitual: in the early hours. No hay un sustantivo cotidiano único.' },
      fr: { t: 'le petit matin', gen: 'm', aprox: true, nota: 'Expresión idiomática para muy temprano; avant l\'aube es antes del alba.' },
      it: { t: 'le prime ore del mattino', gen: 'f', aprox: true, nota: 'Expresión descriptiva; l\'alba es solo el amanecer.' },
      de: { t: 'die frühen Morgenstunden', gen: 'pl', aprox: true, nota: 'Expresión plural descriptiva; no hay una palabra cotidiana única.' },
      ja: { t: '未明', lec: 'みめい', rom: 'mimei', nota: 'Exacto, pero propio de las noticias: 13日未明 (la madrugada del 13). Al hablar se dice 夜中 (yonaka) o, ya cerca del alba, 明け方 (akegata).' },
      ko: { t: '새벽', rom: 'saebyeok', aprox: true, nota: 'Cubre la madrugada y el amanecer; es la palabra cotidiana.' },
      zh: { t: '凌晨', rom: 'língchén', nota: 'Las primeras horas, antes de que salga el sol.' }
    }
  ]
});
