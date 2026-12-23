/* Vocabulario · Frecuencia y tiempo (A2) */
LINGO.tema('frecuencia', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'Hace + tiempo mira al pasado (hace dos años) y dentro de + tiempo, al futuro (dentro de dos días). Desde hace va con presente: vivo aquí desde hace dos años.',
    en: 'Los adverbios de frecuencia van delante del verbo principal (I often go) pero detrás de be (I\'m often late). Ago va detrás: two years ago. Y lo que dura hasta hoy pide present perfect: I\'ve lived here for two years.',
    fr: 'Il y a + tiempo es «hace» (il y a deux ans); depuis + presente, «desde hace» (j\'habite ici depuis deux ans); dans + tiempo, «dentro de» (dans deux jours).',
    it: 'Fa va detrás (due anni fa); da + presente es «desde hace» (abito qui da due anni); tra o fra es «dentro de» (tra due giorni).',
    de: 'vor + dativo es «hace» (vor zwei Jahren), seit + dativo con presente es «desde hace» (seit zwei Jahren) e in + dativo, «dentro de» (in zwei Tagen). Si la frase empieza por la expresión de tiempo, el verbo va justo detrás.',
    ja: 'Las expresiones relativas al hoy (去年, 来月, 毎日) van sin partícula; las fechas y horas concretas, con に (三月に). 前 (antes) y 後 (después) van detrás del número: 二年前, 二日後.',
    ko: 'Como en japonés: 전 (antes) y 후 (después) van detrás del número: 2년 전, 이틀 후. Las veces van tras el período: 일주일에 한 번, una vez a la semana.',
    zh: 'El momento va delante del verbo, nunca al final como en español: 我去年去了中国 (el año pasado fui a China). La duración, en cambio, va detrás: 我学了两年.'
  },
  items: [
    /* ---------- ¿Con qué frecuencia? ---------- */
    { ref: 'siempre', grupo: '¿Con qué frecuencia?' },
    {
      id: 'normalmente', nivel: 1, grupo: '¿Con qué frecuencia?',
      es: { t: 'normalmente', ej: 'Normalmente como en casa.', alt: [{ t: 'por lo general' }, { t: 'soler + infinitivo', nota: 'muy natural: suelo comer en casa' }] },
      en: { t: 'usually', ej: 'I usually eat at home.', nota: 'Normally existe, pero usually es lo más dicho. Delante del verbo principal.' },
      fr: { t: 'd\'habitude', ej: 'D\'habitude, je mange à la maison.', alt: [{ t: 'normalement', nota: 'ojo: también es «en principio, si todo va bien»' }] },
      it: { t: 'di solito', ej: 'Di solito mangio a casa.', alt: [{ t: 'normalmente' }] },
      de: { t: 'normalerweise', ej: 'Normalerweise esse ich zu Hause.', nota: 'Al principio, el verbo va justo detrás: Normalerweise esse ich…', alt: [{ t: 'meistens', nota: 'la mayoría de las veces' }] },
      ja: { t: '普段', lec: 'ふだん', rom: 'fudan', ej: '普段は家で食べます。', ejrom: 'fudan wa ie de tabemasu', alt: [{ t: 'たいてい', rom: 'taitei', nota: 'la mayoría de las veces' }] },
      ko: { t: '보통', rom: 'botong', ej: '보통 집에서 먹어요.', ejrom: 'botong jibeseo meogeoyo', alt: [{ t: '평소에', rom: 'pyeongsoe', nota: 'en el día a día' }] },
      zh: { t: '一般', rom: 'yìbān', ej: '我一般在家吃饭。', ejrom: 'wǒ yìbān zài jiā chīfàn', nota: 'Detrás del sujeto y delante del verbo. También 平时 (píngshí), en el día a día.', alt: [{ t: '平时', rom: 'píngshí' }] }
    },
    {
      id: 'a-menudo', nivel: 1, grupo: '¿Con qué frecuencia?',
      es: { t: 'a menudo', ej: 'Voy a menudo al cine.', alt: [{ t: 'con frecuencia' }, { t: 'muchas veces', nota: 'muy hablado' }] },
      en: { t: 'often', ej: 'I often go to the movies.', nota: 'Delante del verbo principal, pero detrás de be: I\'m often tired.' },
      fr: { t: 'souvent', ej: 'Je vais souvent au cinéma.', nota: 'Detrás del verbo conjugado; en pasado, entre auxiliar y participio: j\'ai souvent vu.' },
      it: { t: 'spesso', ej: 'Vado spesso al cinema.' },
      de: { t: 'oft', ej: 'Ich gehe oft ins Kino.' },
      ja: { t: 'よく', rom: 'yoku', ej: 'よく映画を見に行きます。', ejrom: 'yoku eiga o mi ni ikimasu', nota: 'También es «bien»: el contexto lo aclara. Más formal: しばしば (shibashiba).' },
      ko: { t: '자주', rom: 'jaju', ej: '영화관에 자주 가요.', ejrom: 'yeonghwagwane jaju gayo' },
      zh: { t: '经常', rom: 'jīngcháng', ej: '我经常去看电影。', ejrom: 'wǒ jīngcháng qù kàn diànyǐng', nota: 'Delante del verbo.', alt: [{ t: '常常', rom: 'chángcháng' }] }
    },
    { ref: 'a-veces', grupo: '¿Con qué frecuencia?' },
    {
      id: 'casi-nunca', nivel: 1, grupo: '¿Con qué frecuencia?',
      es: { t: 'casi nunca', ej: 'Casi nunca veo la tele.' },
      en: { t: 'hardly ever', ej: 'I hardly ever watch TV.', alt: [{ t: 'rarely' }] },
      fr: { t: 'presque jamais', ej: 'Je ne regarde presque jamais la télé.', nota: 'Con ne delante del verbo, como jamais.' },
      it: { t: 'quasi mai', ej: 'Non guardo quasi mai la televisione.', nota: 'Detrás del verbo necesita non.' },
      de: { t: 'fast nie', ej: 'Ich sehe fast nie fern.', nota: 'Fernsehen es separable: fern va al final.' },
      ja: { t: 'めったに～ない', rom: 'metta ni ~nai', ej: 'テレビはめったに見ません。', ejrom: 'terebi wa metta ni mimasen', nota: 'Exige el verbo en negativo, como «nunca». También ほとんど～ない.' },
      ko: { t: '거의 안', rom: 'geoui an', ej: '텔레비전은 거의 안 봐요.', ejrom: 'tellebijeoneun geoui an bwayo', nota: '거의 (casi) + negación delante del verbo.' },
      zh: { t: '很少', rom: 'hěn shǎo', lit: 'muy poco', ej: '我很少看电视。', ejrom: 'wǒ hěn shǎo kàn diànshì', nota: 'Delante del verbo, que va en afirmativo: 很少 ya es negativo de sentido.' }
    },
    { ref: 'nunca', grupo: '¿Con qué frecuencia?' },
    {
      id: 'cada-dia', nivel: 1, grupo: '¿Con qué frecuencia?',
      es: { t: 'todos los días', ej: 'Salgo a caminar todos los días.', alt: [{ t: 'cada día' }] },
      en: { t: 'every day', ej: 'I go for a walk every day.', nota: 'En dos palabras; everyday junto es adjetivo: everyday life.' },
      fr: { t: 'tous les jours', ej: 'Je me promène tous les jours.' },
      it: { t: 'ogni giorno', ej: 'Faccio una passeggiata ogni giorno.', alt: [{ t: 'tutti i giorni' }] },
      de: { t: 'jeden Tag', ej: 'Ich gehe jeden Tag spazieren.', nota: 'En acusativo y sin preposición: jeden Tag, jede Woche, jedes Jahr.', alt: [{ t: 'täglich' }] },
      ja: { t: '毎日', lec: 'まいにち', rom: 'mainichi', ej: '毎日散歩します。', ejrom: 'mainichi sanpo shimasu', nota: 'Sin partícula. Igual: 毎週 (cada semana), 毎月, 毎年.' },
      ko: { t: '매일', rom: 'maeil', ej: '매일 산책해요.', ejrom: 'maeil sanchaekaeyo', nota: 'Igual: 매주 (cada semana), 매달, 매년.' },
      zh: { t: '每天', rom: 'měitiān', ej: '我每天散步。', ejrom: 'wǒ měitiān sànbù', nota: 'Delante del verbo, a menudo con 都: 我每天都散步.' }
    },
    {
      id: 'una-vez-a-la-semana', nivel: 2, grupo: '¿Con qué frecuencia?',
      es: { t: 'una vez a la semana', alt: [{ t: 'una vez por semana' }] },
      en: 'once a week',
      fr: 'une fois par semaine',
      it: 'una volta alla settimana',
      de: { t: 'einmal pro Woche', alt: [{ t: 'einmal die Woche', nota: 'muy hablado' }] },
      ja: { t: '週に一回', lec: 'しゅうにいっかい', rom: 'shū ni ikkai', nota: 'Primero el período y luego las veces, al revés que en español.' },
      ko: { t: '일주일에 한 번', rom: 'iljuire han beon', nota: 'Como en japonés: primero el período y luego las veces.' },
      zh: { t: '一个星期一次', rom: 'yí ge xīngqī yí cì', nota: 'El período va delante del verbo y las veces detrás: 我一个星期去一次.' }
    },
    {
      id: 'de-vez-en-cuando', nivel: 2, grupo: '¿Con qué frecuencia?',
      es: 'de vez en cuando',
      en: { t: 'from time to time', alt: [{ t: 'every now and then' }] },
      fr: 'de temps en temps',
      it: { t: 'ogni tanto', alt: [{ t: 'di tanto in tanto' }] },
      de: { t: 'ab und zu', alt: [{ t: 'hin und wieder' }] },
      ja: { t: 'たまに', rom: 'tama ni', nota: 'Menos que 時々 (a veces).' },
      ko: { t: '이따금', rom: 'ittageum', nota: 'Parecido a 가끔 (a veces), algo más escrito. Al hablar es muy normal 가끔씩.', alt: [{ t: '가끔씩', rom: 'gakkeumssik' }] },
      zh: { t: '偶尔', rom: 'ǒu\'ěr', nota: 'Delante del verbo: 我偶尔喝酒.' }
    },

    /* ---------- Hace, dentro de, desde hace ---------- */
    {
      id: 'hace-tiempo', nivel: 1, grupo: 'Hace, dentro de, desde hace', sentido: 'tiempo pasado hasta hoy: hace dos años',
      es: { t: 'hace dos años', ej: 'Me mudé aquí hace dos años.', nota: 'Hace + tiempo, con el verbo en pasado.' },
      en: { t: 'two years ago', ej: 'I moved here two years ago.', nota: 'Ago va detrás de la cantidad de tiempo.' },
      fr: { t: 'il y a deux ans', ej: 'J\'ai déménagé ici il y a deux ans.', nota: 'Il y a + tiempo, delante. Es la misma forma que «hay».' },
      it: { t: 'due anni fa', ej: 'Mi sono trasferito qui due anni fa.', nota: 'Fa va detrás, como el ago inglés.' },
      de: { t: 'vor zwei Jahren', ej: 'Ich bin vor zwei Jahren hierhergezogen.', nota: 'Vor + dativo: el plural toma -n: vor zwei Jahren, vor drei Tagen.' },
      ja: { t: '二年前', lec: 'にねんまえ', rom: 'ninen mae', ej: '二年前にここに引っ越しました。', ejrom: 'ninen mae ni koko ni hikkoshimashita', nota: '前 (antes) va detrás; con に delante del verbo: 二年前に.' },
      ko: { t: '2년 전', rom: 'inyeon jeon', ej: '2년 전에 여기로 이사 왔어요.', ejrom: 'inyeon jeone yeogiro isa wasseoyo', nota: '전 (antes) va detrás; con 에 delante del verbo: 2년 전에.' },
      zh: { t: '两年前', rom: 'liǎng nián qián', ej: '我是两年前搬来的。', ejrom: 'wǒ shì liǎng nián qián bān lái de', nota: '前 va detrás y todo delante del verbo. Con 是…的 se destaca cuándo pasó. Con años se dice 两, no 二.' }
    },
    {
      id: 'dentro-de', nivel: 1, grupo: 'Hace, dentro de, desde hace', sentido: 'tiempo que falta para algo futuro: dentro de dos días',
      ver: ['dentro-de-una-hora'],
      es: { t: 'dentro de dos días', ej: 'Me voy de vacaciones dentro de dos días.' },
      en: { t: 'in two days', ej: 'I\'m going on vacation in two days.', nota: 'In + tiempo. Within es otra cosa: «en un plazo de».' },
      fr: { t: 'dans deux jours', ej: 'Je pars en vacances dans deux jours.', nota: 'Dans mira al futuro; en deux jours es «en (un plazo de) dos días».' },
      it: { t: 'tra due giorni', ej: 'Parto per le vacanze tra due giorni.', alt: [{ t: 'fra due giorni', nota: 'igual; se elige por sonido' }] },
      de: { t: 'in zwei Tagen', ej: 'In zwei Tagen fahre ich in den Urlaub.', nota: 'In + dativo. Al principio, el verbo va justo detrás: In zwei Tagen fahre ich…' },
      ja: { t: '二日後', lec: 'ふつかご', rom: 'futsuka go', ej: '二日後に旅行に行きます。', ejrom: 'futsuka go ni ryokō ni ikimasu', nota: 'Número + 後 (después). Ojo a la lectura: 二日 es ふつか.' },
      ko: { t: '이틀 후', rom: 'iteul hu', ej: '이틀 후에 휴가를 가요.', ejrom: 'iteul hue hyugareul gayo', nota: 'Los días se cuentan con palabras propias: 하루 (1), 이틀 (2), 사흘 (3). También 뒤: 이틀 뒤에.' },
      zh: { t: '两天后', rom: 'liǎng tiān hòu', ej: '我两天后去度假。', ejrom: 'wǒ liǎng tiān hòu qù dùjià', nota: '后 (después) va detrás y todo delante del verbo. También 以后: 两天以后.' }
    },
    {
      id: 'desde-hace', nivel: 1, grupo: 'Hace, dentro de, desde hace', sentido: 'algo que empezó y sigue: vivo aquí desde hace dos años',
      ver: ['desde'],
      nota: 'Español, francés, italiano y alemán lo dicen en presente (vivo aquí desde hace…); el inglés, en present perfect; el chino, con 了 dos veces.',
      es: { t: 'desde hace dos años', ej: 'Vivo aquí desde hace dos años.', nota: 'Con presente. También: llevo dos años aquí.' },
      en: { t: 'for two years', ej: 'I\'ve lived here for two years.', nota: 'Con present perfect, nunca con presente: I\'ve lived, no I live. Desde un momento: since 2020.' },
      fr: { t: 'depuis deux ans', ej: 'J\'habite ici depuis deux ans.', nota: 'Con presente, como en español.' },
      it: { t: 'da due anni', ej: 'Abito qui da due anni.', nota: 'Con presente; basta da, sin «hace».' },
      de: { t: 'seit zwei Jahren', ej: 'Ich wohne seit zwei Jahren hier.', nota: 'Seit + dativo y presente: ich wohne seit…, no ich habe gewohnt.' },
      ja: { t: '二年前から', lec: 'にねんまえから', rom: 'ninen mae kara', lit: 'desde dos años antes', ej: '二年前からここに住んでいます。', ejrom: 'ninen mae kara koko ni sunde imasu', nota: 'Con la forma -ている del verbo, que marca que sigue.' },
      ko: { t: '2년 전부터', rom: 'inyeon jeonbuteo', lit: 'desde dos años antes', ej: '2년 전부터 여기 살고 있어요.', ejrom: 'inyeon jeonbuteo yeogi salgo isseoyo', nota: 'Muy natural también: 여기 산 지 2년 됐어요, hace dos años que vivo aquí.' },
      zh: { t: '两年了', rom: 'liǎng nián le', aprox: true, ej: '我在这里住了两年了。', ejrom: 'wǒ zài zhèlǐ zhù le liǎng nián le', nota: 'La duración va detrás del verbo, con dos 了: 住了两年了, llevo dos años (y sigo). Con un solo 了 sería algo ya terminado.' }
    },
    {
      id: 'todo-el-dia', nivel: 2, grupo: 'Hace, dentro de, desde hace',
      es: 'todo el día',
      en: 'all day',
      fr: 'toute la journée',
      it: 'tutto il giorno',
      de: { t: 'den ganzen Tag', nota: 'En acusativo y sin preposición.' },
      ja: { t: '一日中', lec: 'いちにちじゅう', rom: 'ichinichijū', nota: '中 (じゅう) detrás = «durante todo»: 一年中, todo el año.' },
      ko: { t: '하루 종일', rom: 'haru jongil' },
      zh: { t: '一整天', rom: 'yì zhěng tiān', nota: 'Detrás del verbo, como toda duración: 我睡了一整天, dormí todo el día.' }
    },
    { ref: 'durante', grupo: 'Hace, dentro de, desde hace' },

    /* ---------- Antes y después de hoy ---------- */
    {
      id: 'el-ano-pasado', nivel: 2, grupo: 'Antes y después de hoy',
      es: 'el año pasado',
      en: { t: 'last year', nota: 'Sin artículo ni preposición: last year, last month. The last year es «el último año».' },
      fr: { t: 'l\'année dernière', alt: [{ t: 'l\'an dernier' }] },
      it: 'l\'anno scorso',
      de: { t: 'letztes Jahr', nota: 'Sin preposición y en acusativo: letztes Jahr, letzten Monat, letzte Woche.' },
      ja: { t: '去年', lec: 'きょねん', rom: 'kyonen', nota: 'Sin partícula: 去年行きました. Más formal: 昨年 (sakunen).' },
      ko: { t: '작년', rom: 'jangnyeon', nota: 'Se pronuncia jangnyeon por asimilación.' },
      zh: { t: '去年', rom: 'qùnián', lit: 'año ido', nota: 'Los mismos caracteres que el japonés 去年.' }
    },
    {
      id: 'el-ano-que-viene', nivel: 2, grupo: 'Antes y después de hoy',
      es: { t: 'el año que viene', alt: [{ t: 'el próximo año' }] },
      en: 'next year',
      fr: { t: 'l\'année prochaine', alt: [{ t: 'l\'an prochain' }] },
      it: 'l\'anno prossimo',
      de: 'nächstes Jahr',
      ja: { t: '来年', lec: 'らいねん', rom: 'rainen', lit: 'año que viene' },
      ko: { t: '내년', rom: 'naenyeon' },
      zh: { t: '明年', rom: 'míngnián' }
    },
    {
      id: 'el-mes-pasado', nivel: 2, grupo: 'Antes y después de hoy',
      es: 'el mes pasado',
      en: 'last month',
      fr: 'le mois dernier',
      it: 'il mese scorso',
      de: 'letzten Monat',
      ja: { t: '先月', lec: 'せんげつ', rom: 'sengetsu', nota: '先 es «anterior»: 先週, 先月. Pero el año pasado es 去年.' },
      ko: { t: '지난달', rom: 'jinandal' },
      zh: { t: '上个月', rom: 'shàng ge yuè', lit: 'el mes de arriba', nota: '上 (arriba) es el anterior y 下 (abajo), el siguiente: 上个月, 下个月.' }
    },
    {
      id: 'el-mes-que-viene', nivel: 2, grupo: 'Antes y después de hoy',
      es: { t: 'el mes que viene', alt: [{ t: 'el próximo mes' }] },
      en: 'next month',
      fr: 'le mois prochain',
      it: 'il mese prossimo',
      de: 'nächsten Monat',
      ja: { t: '来月', lec: 'らいげつ', rom: 'raigetsu' },
      ko: { t: '다음 달', rom: 'daeum dal' },
      zh: { t: '下个月', rom: 'xià ge yuè', lit: 'el mes de abajo' }
    },
    {
      id: 'este-ano', nivel: 2, grupo: 'Antes y después de hoy',
      es: 'este año',
      en: 'this year',
      fr: 'cette année',
      it: 'quest\'anno',
      de: 'dieses Jahr',
      ja: { t: '今年', lec: 'ことし', rom: 'kotoshi', nota: 'Lectura irregular: no se lee como sus kanji sugieren.' },
      ko: { t: '올해', rom: 'olhae' },
      zh: { t: '今年', rom: 'jīnnián' }
    },
    {
      id: 'ultimamente', nivel: 2, grupo: 'Antes y después de hoy',
      es: 'últimamente',
      en: { t: 'lately', nota: 'Con present perfect: I\'ve been busy lately.', alt: [{ t: 'recently' }] },
      fr: { t: 'ces derniers temps', alt: [{ t: 'dernièrement' }] },
      it: 'ultimamente',
      de: 'in letzter Zeit',
      ja: { t: '最近', lec: 'さいきん', rom: 'saikin' },
      ko: { t: '요즘', rom: 'yojeum', alt: [{ t: '최근에', rom: 'choegeune', nota: 'más escrito' }] },
      zh: { t: '最近', rom: 'zuìjìn', nota: 'Los mismos caracteres que el japonés 最近.' }
    }
  ]
});
