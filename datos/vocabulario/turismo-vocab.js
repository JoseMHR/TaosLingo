/* Vocabulario · Turismo y visitas */
LINGO.tema('turismo-vocab', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    ja: '寺 (tera) es el templo budista y 神社 (jinja) el santuario sintoísta: no son sinónimos ni edificios intercambiables.',
    ko: 'En Seúl muchas «visitas de castillo» son en realidad palacios reales como 경복궁 (Gyeongbokgung); la palabra 성 (seong) se reserva para fortalezas.',
    de: 'Die Burg es el castillo-fortaleza y das Schloss el palacio o castillo señorial: la diferencia cambia el tipo de visita.',
    zh: '门票 (ménpiào) es la entrada de un lugar turístico; 票 (piào) es el billete en general.'
  },
  items: [
    {
      id: 'entrada-visita', nivel: 1, grupo: 'Las visitas', sentido: 'la entrada de un museo o de una visita',
      es: { t: 'la entrada', gen: 'f', ej: '¿Cuánto cuesta la entrada?', nota: 'En España vale para el billete de museo, cine o espectáculo; entrada también es el acceso.' },
      en: { t: 'ticket', ej: 'How much is a ticket?', alt: [{ t: 'admission ticket', nota: 'explícito para entrar a un museo o atracción' }] },
      fr: { t: 'le billet', gen: 'm', ej: 'Combien coûte le billet ?', nota: 'Para museos y monumentos se dice billet; ticket es más de transporte o parking.' },
      it: { t: 'il biglietto', gen: 'm', ej: 'Quanto costa il biglietto?' },
      de: { t: 'die Eintrittskarte', gen: 'f', pl: 'die Eintrittskarten', ej: 'Was kostet die Eintrittskarte?', alt: [{ t: 'das Ticket', gen: 'n', pl: 'die Tickets', nota: 'préstamo muy habitual' }] },
      ja: { t: '入場券', lec: 'にゅうじょうけん', rom: 'nyūjōken', lit: 'billete de entrada', ej: '入場券はいくらですか。', ejrom: 'nyūjōken wa ikura desu ka', alt: [{ t: 'チケット', rom: 'chiketto', nota: 'préstamo habitual en museos y espectáculos' }] },
      ko: { t: '입장권', rom: 'ipjanggwon', lit: 'billete de entrada', ej: '입장권이 얼마예요?', ejrom: 'ipjanggwoni eolmayeyo' },
      zh: { t: '门票', rom: 'ménpiào', lit: 'billete de puerta', ej: '门票多少钱？', ejrom: 'ménpiào duōshao qián', nota: 'La palabra natural para atracciones, museos y parques.', alt: [{ t: '入场券', rom: 'rùchǎngquàn', nota: 'más formal o escrita' }] }
    },
    {
      id: 'taquilla', nivel: 2, grupo: 'Las visitas',
      es: { t: 'la taquilla', gen: 'f' },
      en: { t: 'ticket office', alt: [{ t: 'box office', nota: 'sobre todo para teatro, cine y espectáculos' }] },
      fr: { t: 'la billetterie', gen: 'f' },
      it: { t: 'la biglietteria', gen: 'f' },
      de: { t: 'die Kasse', gen: 'f', pl: 'die Kassen', nota: 'En museos la Kasse vende también las entradas.', alt: [{ t: 'der Ticketschalter', gen: 'm', pl: 'die Ticketschalter', nota: 'ventanilla de venta de billetes' }] },
      ja: { t: 'チケット売り場', lec: 'チケットうりば', rom: 'chiketto uriba', lit: 'lugar de venta de tickets' },
      ko: { t: '매표소', rom: 'maepyoso' },
      zh: { t: '售票处', rom: 'shòupiàochù', lit: 'lugar de vender billetes' }
    },
    {
      id: 'visita-guiada', nivel: 2, grupo: 'Las visitas',
      es: { t: 'la visita guiada', gen: 'f' },
      en: 'guided tour',
      fr: { t: 'la visite guidée', gen: 'f' },
      it: { t: 'la visita guidata', gen: 'f' },
      de: { t: 'die Führung', gen: 'f', pl: 'die Führungen', nota: 'La palabra habitual en museos y ciudades; eine Führung buchen es reservar una visita guiada.' },
      ja: { t: 'ガイドツアー', rom: 'gaido tsuā', alt: [{ t: 'ガイド付きツアー', lec: 'ガイドつきツアー', rom: 'gaido-tsuki tsuā', nota: 'tour con guía incluido' }] },
      ko: { t: '가이드 투어', rom: 'gaideu tueo', alt: [{ t: '해설 투어', rom: 'haeseol tueo', nota: 'visita con explicaciones de un guía (museos, palacios). Comprobar con un nativo: si es la forma más habitual.' }] },
      zh: { t: '导览', rom: 'dǎolǎn', nota: 'En museos puede ser la visita o el servicio de explicación.', alt: [{ t: '导游讲解', rom: 'dǎoyóu jiǎngjiě', nota: 'explicación hecha por un guía' }] }
    },
    {
      id: 'guia-persona', nivel: 2, grupo: 'Las visitas', sentido: 'el guía persona',
      es: { t: 'el guía turístico', gen: 'm', alt: [{ t: 'la guía turística', gen: 'f', nota: 'si es mujer' }] },
      en: 'tour guide',
      fr: { t: 'le guide touristique', gen: 'm', alt: [{ t: 'la guide touristique', gen: 'f', nota: 'si es mujer' }] },
      it: { t: 'la guida turistica', gen: 'f', nota: 'Palabra gramaticalmente femenina; puede referirse también a un hombre.' },
      de: { t: 'der Stadtführer', gen: 'm', pl: 'die Stadtführer', nota: 'El guía de una ciudad o un monumento; der Fremdenführer suena anticuado.', alt: [{ t: 'die Stadtführerin', gen: 'f', pl: 'die Stadtführerinnen', nota: 'si es mujer' }, { t: 'der Reiseleiter', gen: 'm', pl: 'die Reiseleiter', nota: 'el que acompaña un viaje organizado' }] },
      ja: { t: 'ガイド', rom: 'gaido', alt: [{ t: '観光ガイド', lec: 'かんこうガイド', rom: 'kankō gaido', nota: 'guía turístico, explícito' }] },
      ko: { t: '가이드', rom: 'gaideu', alt: [{ t: '관광 안내원', rom: 'gwangwang annaewon', nota: 'trabajador de información turística o guía, más formal' }] },
      zh: { t: '导游', rom: 'dǎoyóu' }
    },
    {
      id: 'audioguia', nivel: 2, grupo: 'Las visitas',
      es: { t: 'la audioguía', gen: 'f' },
      en: { t: 'audio guide', alt: [{ t: 'audioguide', nota: 'también escrito en una palabra' }] },
      fr: { t: 'l\'audioguide', gen: 'm' },
      it: { t: 'l\'audioguida', gen: 'f' },
      de: { t: 'der Audioguide', gen: 'm', pl: 'die Audioguides' },
      ja: { t: '音声ガイド', lec: 'おんせいガイド', rom: 'onsei gaido', lit: 'guía de voz', nota: 'Muy habitual en museos japoneses; a veces es una app o un dispositivo de alquiler.', alt: [{ t: 'オーディオガイド', rom: 'ōdio gaido' }] },
      ko: { t: '오디오 가이드', rom: 'odio gaideu' },
      zh: { t: '语音导览', rom: 'yǔyīn dǎolǎn', lit: 'guía de voz', alt: [{ t: '语音导览器', rom: 'yǔyīn dǎolǎnqì', nota: 'el aparato concreto' }] }
    },
    {
      id: 'folleto', nivel: 2, grupo: 'Las visitas',
      es: { t: 'el folleto', gen: 'm' },
      en: { t: 'brochure', alt: [{ t: 'leaflet', nota: 'más pequeño, a menudo una hoja plegada' }] },
      fr: { t: 'la brochure', gen: 'f', alt: [{ t: 'le dépliant', gen: 'm', nota: 'folleto plegado' }] },
      it: { t: 'il dépliant', gen: 'm', alt: [{ t: 'l\'opuscolo', gen: 'm', nota: 'folleto de varias páginas' }] },
      de: { t: 'die Broschüre', gen: 'f', pl: 'die Broschüren', alt: [{ t: 'der Prospekt', gen: 'm', pl: 'die Prospekte', nota: 'folleto informativo o publicitario' }] },
      ja: { t: 'パンフレット', rom: 'panfuretto', alt: [{ t: 'リーフレット', rom: 'rīfuretto', nota: 'hoja plegada más pequeña' }] },
      ko: { t: '팸플릿', rom: 'paempeullit', alt: [{ t: '안내 책자', rom: 'annae chaekja', nota: 'librito de información' }] },
      zh: { t: '宣传册', rom: 'xuānchuáncè', alt: [{ t: '小册子', rom: 'xiǎocèzi', nota: 'librito o folleto pequeño' }] }
    },
    {
      id: 'horario-de-apertura', nivel: 2, grupo: 'Las visitas',
      es: { t: 'el horario de apertura', gen: 'm' },
      en: 'opening hours',
      fr: { t: 'les horaires d\'ouverture', gen: 'm' },
      it: { t: 'gli orari di apertura', gen: 'm' },
      de: { t: 'die Öffnungszeiten', gen: 'f', pl: 'die Öffnungszeiten', nota: 'Se usa casi siempre en plural, igual que opening hours.' },
      ja: { t: '開館時間', lec: 'かいかんじかん', rom: 'kaikan jikan', nota: 'Para museos y edificios de visita. Para tiendas y restaurantes es 営業時間 (eigyō jikan).', alt: [{ t: '営業時間', lec: 'えいぎょうじかん', rom: 'eigyō jikan', nota: 'horario comercial' }] },
      ko: { t: '개관 시간', rom: 'gaegwan sigan', nota: 'Para museos y edificios. En tiendas y restaurantes se usa 영업 시간.', alt: [{ t: '영업 시간', rom: 'yeongeop sigan', nota: 'horario comercial' }] },
      zh: { t: '开放时间', rom: 'kāifàng shíjiān' }
    },
    {
      id: 'recuerdo', nivel: 2, grupo: 'Las visitas', sentido: 'un recuerdo o souvenir de viaje',
      es: { t: 'el recuerdo', gen: 'm', alt: [{ t: 'el souvenir', gen: 'm', nota: 'préstamo también usado en tiendas turísticas' }] },
      en: 'souvenir',
      fr: { t: 'le souvenir', gen: 'm' },
      it: { t: 'il souvenir', gen: 'm', alt: [{ t: 'il ricordo', gen: 'm', nota: 'recuerdo en sentido general' }] },
      de: { t: 'das Souvenir', gen: 'n', pl: 'die Souvenirs' },
      ja: { t: 'お土産', lec: 'おみやげ', rom: 'omiyage', nota: 'Suele ser comida o un producto local que llevas de regalo a otros (familia, compañeros de trabajo), no un objeto que te compras a ti mismo.' },
      ko: { t: '기념품', rom: 'ginyeompum', lit: 'artículo conmemorativo' },
      zh: { t: '纪念品', rom: 'jìniànpǐn', lit: 'artículo de recuerdo' }
    },
    {
      id: 'cola', nivel: 2, grupo: 'Las visitas', sentido: 'la cola de espera',
      es: { t: 'la cola', gen: 'f', alt: [{ t: 'la fila', gen: 'f', zona: 'Latinoamérica' }] },
      en: { t: 'line', zona: 'EE. UU.', alt: [{ t: 'queue', zona: 'Reino Unido' }] },
      fr: { t: 'la file d\'attente', gen: 'f', alt: [{ t: 'la queue', gen: 'f', nota: 'más cotidiano' }] },
      it: { t: 'la fila', gen: 'f', alt: [{ t: 'la coda', gen: 'f', nota: 'también muy habitual' }] },
      de: { t: 'die Schlange', gen: 'f', pl: 'die Schlangen', nota: 'Literalmente serpiente. Schlange stehen es hacer cola.' },
      ja: { t: '行列', lec: 'ぎょうれつ', rom: 'gyōretsu', nota: 'Una fila ordenada de personas. 列 (retsu) es la línea en sentido más general.' },
      ko: { t: '줄', rom: 'jul', nota: 'La cola se «hace» con 서다: 줄을 서다, ponerse en cola.' },
      zh: { t: '队伍', rom: 'duìwu', nota: 'El acto de hacer cola es 排队 (páiduì).' }
    },
    {
      id: 'excursion-dia', nivel: 2, grupo: 'Las visitas',
      es: { t: 'la excursión de un día', gen: 'f' },
      en: 'day trip',
      fr: { t: 'l\'excursion d\'une journée', gen: 'f', alt: [{ t: 'l\'excursion', gen: 'f', nota: 'suficiente si el contexto ya lo dice' }] },
      it: { t: 'la gita di un giorno', gen: 'f', alt: [{ t: 'la gita fuori porta', gen: 'f', nota: 'salida de un día fuera de la ciudad' }] },
      de: { t: 'der Tagesausflug', gen: 'm', pl: 'die Tagesausflüge' },
      ja: { t: '日帰り旅行', lec: 'ひがえりりょこう', rom: 'higaeri ryokō', lit: 'viaje de volver el mismo día', alt: [{ t: '日帰りツアー', lec: 'ひがえりツアー', rom: 'higaeri tsuā', nota: 'excursión organizada de un día' }] },
      ko: { t: '당일치기', rom: 'dangilchigi', lit: 'hacerlo en el mismo día', nota: 'Palabra muy natural para una escapada de ida y vuelta en el día.', alt: [{ t: '당일 여행', rom: 'dangil yeohaeng', nota: 'viaje de un día, más descriptivo' }] },
      zh: { t: '一日游', rom: 'yí rì yóu', lit: 'excursión de un día' }
    },
    {
      id: 'albergue', nivel: 2, grupo: 'Las visitas',
      es: { t: 'el albergue', gen: 'm', alt: [{ t: 'el albergue juvenil', gen: 'm', nota: 'si es específicamente de juventud' }] },
      en: 'hostel',
      fr: { t: 'l\'auberge de jeunesse', gen: 'f', nota: 'Aunque ya no siempre haya límite de edad, sigue siendo la palabra de referencia.' },
      it: { t: 'l\'ostello', gen: 'm' },
      de: { t: 'die Jugendherberge', gen: 'f', pl: 'die Jugendherbergen', alt: [{ t: 'das Hostel', gen: 'n', pl: 'die Hostels', nota: 'formato moderno e internacional' }] },
      ja: { t: 'ホステル', rom: 'hosuteru', alt: [{ t: 'ユースホステル', rom: 'yūsu hosuteru', nota: 'albergue juvenil clásico' }] },
      ko: { t: '호스텔', rom: 'hoseutel', alt: [{ t: '유스호스텔', rom: 'yuseuhoseutel', nota: 'albergue juvenil' }] },
      zh: { t: '青年旅舍', rom: 'qīngnián lǚshè', alt: [{ t: '青旅', rom: 'qīnglǚ', reg: 'informal', nota: 'abreviatura muy usada' }] }
    },
    {
      id: 'protector-solar', nivel: 2, grupo: 'Las visitas',
      es: { t: 'el protector solar', gen: 'm', alt: [{ t: 'la crema solar', gen: 'f', nota: 'si es una crema' }] },
      en: { t: 'sunscreen', alt: [{ t: 'sun cream', zona: 'Reino Unido' }] },
      fr: { t: 'la crème solaire', gen: 'f', alt: [{ t: 'la protection solaire', gen: 'f', nota: 'el producto o la protección en general' }] },
      it: { t: 'la crema solare', gen: 'f', alt: [{ t: 'la protezione solare', gen: 'f', nota: 'el producto en general; habitual en los envases' }] },
      de: { t: 'die Sonnencreme', gen: 'f', pl: 'die Sonnencremes', alt: [{ t: 'der Sonnenschutz', gen: 'm', sinpl: true, nota: 'la protección o el producto en general; sin plural real' }] },
      ja: { t: '日焼け止め', lec: 'ひやけどめ', rom: 'hiyakedome', lit: 'cosa que detiene la quemadura de sol' },
      ko: { t: '자외선 차단제', rom: 'jaoeseon chadanje', lit: 'producto que bloquea los ultravioleta', alt: [{ t: '선크림', rom: 'seonkeurim', nota: 'préstamo de sun cream, muy habitual' }] },
      zh: { t: '防晒霜', rom: 'fángshài shuāng' }
    },
    {
      id: 'monumento', nivel: 2, grupo: 'Los monumentos',
      es: { t: 'el monumento', gen: 'm' },
      en: 'monument',
      fr: { t: 'le monument', gen: 'm' },
      it: { t: 'il monumento', gen: 'm' },
      de: { t: 'das Denkmal', gen: 'n', pl: 'die Denkmäler', nota: 'Un Denkmal suele conmemorar algo o a alguien; un edificio histórico protegido es ein Baudenkmal, y «lo que hay que ver» es die Sehenswürdigkeit.', alt: [{ t: 'das Monument', gen: 'n', pl: 'die Monumente', nota: 'monumento grandioso o emblemático' }] },
      ja: { t: '記念碑', lec: 'きねんひ', rom: 'kinenhi', nota: 'Estrictamente es un monumento conmemorativo. Para «monumentos» como lugares de interés también se usan 史跡 (shiseki) y 名所 (meisho).', alt: [{ t: '史跡', lec: 'しせき', rom: 'shiseki', nota: 'lugar histórico' }, { t: '名所', lec: 'めいしょ', rom: 'meisho', nota: 'lugar famoso de interés turístico' }] },
      ko: { t: '기념비', rom: 'ginyeombi', nota: 'Monumento conmemorativo. Para un lugar famoso de visita se usa 명소 (myeongso).', alt: [{ t: '명소', rom: 'myeongso', nota: 'lugar destacado para visitar' }] },
      zh: { t: '纪念碑', rom: 'jìniànbēi', lit: 'estela de recuerdo', nota: 'Más concreto que el español monumento: suele ser la obra conmemorativa, no cualquier edificio histórico.' }
    },
    {
      id: 'vistas', nivel: 2, grupo: 'Los monumentos',
      es: { t: 'las vistas', gen: 'f' },
      en: { t: 'views', alt: [{ t: 'view', nota: 'en singular cuando hablas del panorama general' }] },
      fr: { t: 'la vue', gen: 'f' },
      it: { t: 'la vista', gen: 'f', alt: [{ t: 'il panorama', gen: 'm', nota: 'el panorama amplio' }] },
      de: { t: 'die Aussicht', gen: 'f', pl: 'die Aussichten' },
      ja: { t: '眺め', lec: 'ながめ', rom: 'nagame', nota: 'La vista o panorama que se disfruta desde un lugar. 景色 (keshiki) es el paisaje en general.', alt: [{ t: '景色', lec: 'けしき', rom: 'keshiki', nota: 'paisaje o escenario' }] },
      ko: { t: '전망', rom: 'jeonmang', nota: 'Vista amplia desde un punto alto.', alt: [{ t: '경치', rom: 'gyeongchi', nota: 'paisaje' }] },
      zh: { t: '景色', rom: 'jǐngsè', alt: [{ t: '风景', rom: 'fēngjǐng', nota: 'paisaje o escenario natural' }] }
    },
    {
      id: 'mirador', nivel: 2, grupo: 'Los monumentos',
      es: { t: 'el mirador', gen: 'm' },
      en: { t: 'viewpoint', alt: [{ t: 'lookout', nota: 'punto elevado o estructura para mirar' }] },
      fr: { t: 'le belvédère', gen: 'm', alt: [{ t: 'le point de vue', gen: 'm', nota: 'más general y muy usado en mapas' }] },
      it: { t: 'il belvedere', gen: 'm', alt: [{ t: 'il punto panoramico', gen: 'm', nota: 'descriptivo y habitual en señalización' }] },
      de: { t: 'der Aussichtspunkt', gen: 'm', pl: 'die Aussichtspunkte' },
      ja: { t: '展望台', lec: 'てんぼうだい', rom: 'tenbōdai', lit: 'plataforma de observación', nota: 'Puede ser un mirador natural o una plataforma de torre/rascacielos.' },
      ko: { t: '전망대', rom: 'jeonmangdae', lit: 'plataforma de vista' },
      zh: { t: '观景台', rom: 'guānjǐngtái', lit: 'plataforma para ver el paisaje' }
    },
    {
      id: 'castillo', nivel: 2, grupo: 'Los monumentos',
      es: { t: 'el castillo', gen: 'm' },
      en: 'castle',
      fr: { t: 'le château', gen: 'm', nota: 'Muy amplio: castillo fortificado, palacio señorial y algunas residencias históricas.' },
      it: { t: 'il castello', gen: 'm' },
      de: { t: 'die Burg', gen: 'f', pl: 'die Burgen', nota: 'Castillo-fortaleza. Un palacio señorial tipo Neuschwanstein es das Schloss.', alt: [{ t: 'das Schloss', gen: 'n', pl: 'die Schlösser', nota: 'palacio o castillo señorial' }] },
      ja: { t: '城', lec: 'しろ', rom: 'shiro', nota: 'Un castillo japonés no se parece a uno europeo: torre de madera, fosos y murallas de piedra. お城 (oshiro) es la forma cortés o conversacional.' },
      ko: { t: '성', rom: 'seong', nota: 'Fortaleza o castillo. Ojo: 경복궁 (Gyeongbokgung) y los grandes recintos de Seúl son 궁 (gung), palacios, no castillos.', alt: [{ t: '궁', rom: 'gung', nota: 'palacio real' }] },
      zh: { t: '城堡', rom: 'chéngbǎo', nota: 'Evoca el castillo europeo. La arquitectura defensiva china histórica suele describirse con murallas, fortalezas o palacios según el caso.' }
    },
    {
      id: 'templo', nivel: 2, grupo: 'Los monumentos',
      es: { t: 'el templo', gen: 'm' },
      en: 'temple',
      fr: { t: 'le temple', gen: 'm', nota: 'En Francia temple también puede ser una iglesia protestante; el contexto religioso importa.' },
      it: { t: 'il tempio', gen: 'm' },
      de: { t: 'der Tempel', gen: 'm', pl: 'die Tempel' },
      ja: { t: '寺', lec: 'てら', rom: 'tera', nota: 'El templo budista. No lo confundas con 神社 (jinja), el santuario sintoísta, que se reconoce por el torii de la entrada.', alt: [{ t: 'お寺', lec: 'おてら', rom: 'otera', reg: 'cortes', nota: 'forma natural en conversación' }] },
      ko: { t: '절', rom: 'jeol', nota: 'El templo budista coreano; muchos están en montañas. 사찰 (sachal) es la palabra más escrita o formal.', alt: [{ t: '사찰', rom: 'sachal', nota: 'templo budista, formal' }] },
      zh: { t: '寺庙', rom: 'sìmiào', nota: 'Término amplio para templo budista o templo tradicional. 寺 solo suele ser budista.', alt: [{ t: '寺', rom: 'sì', nota: 'templo budista' }] }
    },
    {
      id: 'santuario', nivel: 2, grupo: 'Los monumentos',
      es: { t: 'el santuario', gen: 'm' },
      en: { t: 'shrine', nota: 'Para santuarios sintoístas y pequeños lugares sagrados. Sanctuary es más amplio o de refugio.', alt: [{ t: 'sanctuary', nota: 'lugar sagrado o refugio en sentido amplio' }] },
      fr: { t: 'le sanctuaire', gen: 'm' },
      it: { t: 'il santuario', gen: 'm' },
      de: { t: 'der Schrein', gen: 'm', pl: 'die Schreine', alt: [{ t: 'das Heiligtum', gen: 'n', pl: 'die Heiligtümer', nota: 'lugar sagrado en sentido amplio' }] },
      ja: { t: '神社', lec: 'じんじゃ', rom: 'jinja', nota: 'Santuario sintoísta. La puerta torii es la señal clásica; el templo budista es 寺 (tera).' },
      ko: { t: '사당', rom: 'sadang', nota: 'Santuario o altar, a menudo confuciano o ancestral. Para un santuario sintoísta japonés se usa 신사.', alt: [{ t: '신사', rom: 'sinsa', nota: 'santuario sintoísta japonés; también significa caballero en otro contexto' }] },
      zh: { t: '神社', rom: 'shénshè', nota: 'Palabra usada sobre todo para el santuario sintoísta japonés. Un lugar sagrado en general puede ser 圣地 (shèngdì).', alt: [{ t: '圣地', rom: 'shèngdì', nota: 'lugar sagrado' }] }
    },
    {
      id: 'catedral', nivel: 2, grupo: 'Los monumentos',
      es: { t: 'la catedral', gen: 'f' },
      en: 'cathedral',
      fr: { t: 'la cathédrale', gen: 'f' },
      it: { t: 'la cattedrale', gen: 'f', alt: [{ t: 'il duomo', gen: 'm', nota: 'la catedral o iglesia principal de muchas ciudades italianas' }] },
      de: { t: 'der Dom', gen: 'm', pl: 'die Dome', alt: [{ t: 'die Kathedrale', gen: 'f', pl: 'die Kathedralen', nota: 'más técnico o descriptivo' }] },
      ja: { t: '大聖堂', lec: 'だいせいどう', rom: 'daiseidō', lit: 'gran sala sagrada', nota: 'Catedral o gran iglesia cristiana; no se usa para templos budistas.' },
      ko: { t: '대성당', rom: 'daeseongdang', lit: 'gran sala sagrada' },
      zh: { t: '大教堂', rom: 'dàjiàotáng', lit: 'gran iglesia', alt: [{ t: '主教座堂', rom: 'zhǔjiào zuòtáng', nota: 'catedral como sede del obispo, más preciso' }] }
    },
    {
      id: 'oficina-de-turismo', nivel: 2, grupo: 'Los monumentos',
      es: { t: 'la oficina de turismo', gen: 'f' },
      en: { t: 'tourist information office', alt: [{ t: 'tourist office', nota: 'más corto' }, { t: 'visitor center', zona: 'EE. UU.', nota: 'en parques y atracciones' }] },
      fr: { t: 'l\'office de tourisme', gen: 'm', nota: 'En Francia aparece a menudo con esta grafía como nombre propio de la institución.' },
      it: { t: 'l\'ufficio turistico', gen: 'm' },
      de: { t: 'die Touristeninformation', gen: 'f', pl: 'die Touristeninformationen', nota: 'Así aparece en muchas señales alemanas.', alt: [{ t: 'das Tourismusbüro', gen: 'n', pl: 'die Tourismusbüros' }] },
      ja: { t: '観光案内所', lec: 'かんこうあんないじょ', rom: 'kankō annaijo', lit: 'oficina de información turística' },
      ko: { t: '관광안내소', rom: 'gwangwang annaeso', lit: 'oficina de información turística' },
      zh: { t: '旅游咨询中心', rom: 'lǚyóu zīxún zhōngxīn', lit: 'centro de consulta turística', alt: [{ t: '游客中心', rom: 'yóukè zhōngxīn', nota: 'centro de visitantes, habitual en atracciones' }] }
    }
  ]
});
