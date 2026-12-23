/* Vocabulario · Viajes y alojamiento (A2) */
LINGO.tema('viajes', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'Reserva es reservation en EE. UU. y booking sobre todo en Reino Unido. Ojo: hostel es un albergue, no un hostal.',
    fr: 'Un gîte es una casa rural de alquiler, muy típica para las vacaciones en Francia.',
    it: 'En agosto, y sobre todo en torno a Ferragosto (15 de agosto), media Italia está de vacaciones: es la temporada más alta.',
    de: 'El viaje es die Reise; las vacaciones del trabajo, der Urlaub; las escolares, die Ferien.',
    ja: 'El alojamiento tradicional es el 旅館 (ryokan): habitación de tatami y, a menudo, cena y desayuno incluidos. La entrada suele ser a partir de las 15:00.',
    ko: 'Un 펜션 (pensyeon) no es una pensión: es una casa rural de vacaciones. Los 게스트하우스 y los 모텔 son alojamientos baratos muy comunes.',
    zh: 'La semana del 1 de octubre (国庆节) y el Año Nuevo chino son temporada altísima: todo se reserva con semanas de antelación.'
  },
  items: [
    /* ---------- Preparar el viaje ---------- */
    {
      id: 'reserva', nivel: 1, grupo: 'Preparar el viaje',
      sentido: 'de hotel, vuelo o mesa',
      es: { t: 'la reserva', gen: 'f', ej: 'He hecho la reserva por internet.', alt: [{ t: 'la reservación', gen: 'f', zona: 'México' }] },
      en: { t: 'reservation', ej: 'I made the reservation online.', alt: [{ t: 'booking', nota: 'más frecuente en Reino Unido, y en webs de viajes' }] },
      fr: { t: 'la réservation', gen: 'f', ej: 'J\'ai fait la réservation en ligne.' },
      it: { t: 'la prenotazione', gen: 'f', ej: 'Ho fatto la prenotazione online.' },
      de: { t: 'die Reservierung', gen: 'f', pl: 'die Reservierungen', ej: 'Ich habe die Reservierung online gemacht.', alt: [{ t: 'die Buchung', gen: 'f', pl: 'die Buchungen', nota: 'la de un viaje, un vuelo o un hotel; reservar = buchen' }] },
      ja: { t: '予約', lec: 'よやく', rom: 'yoyaku', ej: 'ネットで予約しました。', ejrom: 'netto de yoyaku shimashita', nota: 'Vale para todo: hotel, restaurante, peluquería o médico.' },
      ko: { t: '예약', rom: 'yeyak', ej: '인터넷으로 예약했어요.', ejrom: 'inteoneseuro yeyakaesseoyo' },
      zh: { t: '预订', rom: 'yùdìng', ej: '我在网上预订了。', ejrom: 'wǒ zài wǎngshàng yùdìng le', nota: 'En la conversación basta con 订 (dìng): 订酒店, reservar hotel.' }
    },
    { ref: 'reservar', grupo: 'Preparar el viaje' },
    {
      id: 'destino', nivel: 1, grupo: 'Preparar el viaje',
      sentido: 'el lugar adonde se viaja',
      es: { t: 'el destino', gen: 'm', ej: 'Grecia es mi destino favorito.' },
      en: { t: 'destination', ej: 'Greece is my favorite destination.' },
      fr: { t: 'la destination', gen: 'f', ej: 'La Grèce est ma destination préférée.' },
      it: { t: 'la destinazione', gen: 'f', ej: 'La Grecia è la mia destinazione preferita.', alt: [{ t: 'la meta', gen: 'f', nota: 'muy usada para viajes: una meta turistica' }] },
      de: { t: 'das Reiseziel', gen: 'n', pl: 'die Reiseziele', lit: 'objetivo del viaje', ej: 'Griechenland ist mein liebstes Reiseziel.' },
      ja: { t: '旅行先', lec: 'りょこうさき', rom: 'ryokōsaki', ej: 'ギリシャは一番好きな旅行先です。', ejrom: 'girisha wa ichiban suki na ryokōsaki desu', alt: [{ t: '行き先', lec: 'いきさき', rom: 'ikisaki', nota: 'adonde vas, en general; también el destino de un tren o autobús' }] },
      ko: { t: '여행지', rom: 'yeohaengji', ej: '그리스는 제일 좋아하는 여행지예요.', ejrom: 'geuriseuneun jeil joahaneun yeohaengjiyeyo', alt: [{ t: '목적지', rom: 'mokjeokji', nota: 'el destino de un trayecto, más formal' }] },
      zh: { t: '目的地', rom: 'mùdìdì', ej: '希腊是我最喜欢的旅游目的地。', ejrom: 'Xīlà shì wǒ zuì xǐhuan de lǚyóu mùdìdì' }
    },
    {
      id: 'cancelar', nivel: 1, grupo: 'Preparar el viaje',
      sentido: 'anular una reserva, un viaje o una cita',
      es: { t: 'cancelar', ej: 'Quiero cancelar la reserva.', alt: [{ t: 'anular' }] },
      en: { t: 'to cancel', ej: 'I\'d like to cancel my reservation.' },
      fr: { t: 'annuler', ej: 'Je voudrais annuler ma réservation.' },
      it: { t: 'cancellare', ej: 'Vorrei cancellare la prenotazione.', alt: [{ t: 'disdire', nota: 'una reserva o una cita; se conjuga como dire: disdico' }] },
      de: { t: 'stornieren', ej: 'Ich möchte meine Reservierung stornieren.', nota: 'Una cita o una fiesta se cancela con absagen (separable): ich sage den Termin ab.', alt: [{ t: 'absagen', nota: 'una cita, una fiesta' }] },
      ja: { t: 'キャンセルする', rom: 'kyanseru suru', ej: '予約をキャンセルしたいです。', ejrom: 'yoyaku o kyanseru shitai desu', alt: [{ t: '取り消す', lec: 'とりけす', rom: 'torikesu', nota: 'más formal' }] },
      ko: { t: '취소하다', rom: 'chwisohada', ej: '예약을 취소하고 싶어요.', ejrom: 'yeyageul chwisohago sipeoyo' },
      zh: { t: '取消', rom: 'qǔxiāo', ej: '我想取消预订。', ejrom: 'wǒ xiǎng qǔxiāo yùdìng' }
    },
    {
      id: 'temporada-alta', nivel: 1, grupo: 'Preparar el viaje',
      es: { t: 'la temporada alta', gen: 'f', ej: 'En temporada alta todo es más caro.' },
      en: { t: 'high season', ej: 'Everything is more expensive in high season.', alt: [{ t: 'peak season' }] },
      fr: { t: 'la haute saison', gen: 'f', ej: 'En haute saison, tout est plus cher.' },
      it: { t: 'l\'alta stagione', gen: 'f', ej: 'In alta stagione tutto costa di più.' },
      de: { t: 'die Hochsaison', gen: 'f', sinpl: true, ej: 'In der Hochsaison ist alles teurer.' },
      ja: { t: 'ハイシーズン', rom: 'hai shīzun', ej: 'ハイシーズンは何でも高いです。', ejrom: 'hai shīzun wa nandemo takai desu', nota: 'Las fechas más caras: la Golden Week (finales de abril y principios de mayo), お盆 (mediados de agosto) y Año Nuevo.', alt: [{ t: '繁忙期', lec: 'はんぼうき', rom: 'hanbōki', nota: 'más formal' }] },
      ko: { t: '성수기', rom: 'seongsugi', ej: '성수기에는 다 비싸요.', ejrom: 'seongsugieneun da bissayo' },
      zh: { t: '旺季', rom: 'wàngjì', lit: 'estación próspera', ej: '旺季的时候什么都贵。', ejrom: 'wàngjì de shíhou shénme dōu guì' }
    },
    {
      id: 'temporada-baja', nivel: 2, grupo: 'Preparar el viaje',
      es: { t: 'la temporada baja', gen: 'f' },
      en: { t: 'low season', alt: [{ t: 'off-season' }] },
      fr: { t: 'la basse saison', gen: 'f' },
      it: { t: 'la bassa stagione', gen: 'f' },
      de: { t: 'die Nebensaison', gen: 'f', sinpl: true },
      ja: { t: 'オフシーズン', rom: 'ofu shīzun', alt: [{ t: '閑散期', lec: 'かんさんき', rom: 'kansanki', nota: 'más formal' }] },
      ko: { t: '비수기', rom: 'bisugi' },
      zh: { t: '淡季', rom: 'dànjì', lit: 'estación floja' }
    },
    {
      id: 'itinerario', nivel: 2, grupo: 'Preparar el viaje',
      sentido: 'el plan de lugares y días de un viaje',
      es: { t: 'el itinerario', gen: 'm' },
      en: 'itinerary',
      fr: { t: 'l\'itinéraire', gen: 'm', nota: 'También la ruta para llegar a un sitio. El plan de un viaje organizado: le programme.' },
      it: { t: 'l\'itinerario', gen: 'm' },
      de: { t: 'die Reiseroute', gen: 'f', pl: 'die Reiserouten', alt: [{ t: 'der Reiseplan', gen: 'm', pl: 'die Reisepläne' }] },
      ja: { t: '旅程', lec: 'りょてい', rom: 'ryotei', nota: 'En la conversación: 旅行のスケジュール o 日程 (nittei).' },
      ko: { t: '여행 일정', rom: 'yeohaeng iljeong', lit: 'calendario del viaje' },
      zh: { t: '行程', rom: 'xíngchéng' }
    },
    {
      id: 'seguro-de-viaje', nivel: 2, grupo: 'Preparar el viaje',
      es: { t: 'el seguro de viaje', gen: 'm' },
      en: 'travel insurance',
      fr: { t: 'l\'assurance voyage', gen: 'f' },
      it: { t: 'l\'assicurazione di viaggio', gen: 'f' },
      de: { t: 'die Reiseversicherung', gen: 'f', pl: 'die Reiseversicherungen' },
      ja: { t: '旅行保険', lec: 'りょこうほけん', rom: 'ryokō hoken', nota: 'Para el extranjero: 海外旅行保険 (kaigai ryokō hoken).' },
      ko: { t: '여행자 보험', rom: 'yeohaengja boheom' },
      zh: { t: '旅游保险', rom: 'lǚyóu bǎoxiǎn', alt: [{ t: '旅行保险', rom: 'lǚxíng bǎoxiǎn' }] }
    },

    /* ---------- El alojamiento ---------- */
    {
      id: 'alojamiento', nivel: 1, grupo: 'El alojamiento',
      sentido: 'el sitio donde se duerme durante un viaje',
      es: { t: 'el alojamiento', gen: 'm', ej: 'El alojamiento en el centro es caro.' },
      en: { t: 'accommodation', ej: 'Accommodation in the city center is expensive.', nota: 'Incontable. En EE. UU. se oye mucho en plural (accommodations); en la conversación, a place to stay.' },
      fr: { t: 'l\'hébergement', gen: 'm', ej: 'L\'hébergement dans le centre est cher.', alt: [{ t: 'le logement', gen: 'm', nota: 'más general: también la vivienda' }] },
      it: { t: 'l\'alloggio', gen: 'm', ej: 'L\'alloggio in centro è caro.' },
      de: { t: 'die Unterkunft', gen: 'f', pl: 'die Unterkünfte', ej: 'Die Unterkünfte im Zentrum sind teuer.' },
      ja: { t: '宿', lec: 'やど', rom: 'yado', ej: '中心部の宿は高いです。', ejrom: 'chūshinbu no yado wa takai desu', alt: [{ t: '宿泊先', lec: 'しゅくはくさき', rom: 'shukuhakusaki', nota: 'más formal, el de los formularios' }] },
      ko: { t: '숙소', rom: 'sukso', ej: '시내 숙소는 비싸요.', ejrom: 'sinae suksoneun bissayo' },
      zh: { t: '住宿', rom: 'zhùsù', ej: '市中心的住宿很贵。', ejrom: 'shì zhōngxīn de zhùsù hěn guì', nota: 'En la conversación: 住的地方 (zhù de dìfang), el sitio donde dormir.' }
    },
    {
      id: 'recepcion-hotel', nivel: 1, grupo: 'El alojamiento',
      sentido: 'el mostrador de un hotel',
      es: { t: 'la recepción', gen: 'f', ej: 'La recepción está abierta 24 horas.' },
      en: { t: 'front desk', ej: 'The front desk is open 24 hours.', alt: [{ t: 'reception', zona: 'Reino Unido' }] },
      fr: { t: 'la réception', gen: 'f', ej: 'La réception est ouverte 24 heures sur 24.' },
      it: { t: 'la reception', gen: 'f', ej: 'La reception è aperta 24 ore su 24.' },
      de: { t: 'die Rezeption', gen: 'f', pl: 'die Rezeptionen', ej: 'Die Rezeption ist rund um die Uhr geöffnet.' },
      ja: { t: 'フロント', rom: 'furonto', ej: 'フロントは24時間開いています。', ejrom: 'furonto wa nijūyojikan aite imasu', nota: 'En un hotel no se dice レセプション: eso suele ser una recepción, una fiesta.' },
      ko: { t: '프런트', rom: 'peureonteu', ej: '프런트는 24시간 열려 있어요.', ejrom: 'peureonteuneun isipsasigan yeollyeo isseoyo' },
      zh: { t: '前台', rom: 'qiántái', ej: '前台二十四小时都有人。', ejrom: 'qiántái èrshísì xiǎoshí dōu yǒu rén' }
    },
    { ref: 'albergue', grupo: 'El alojamiento' },
    {
      id: 'desayuno-incluido', nivel: 2, grupo: 'El alojamiento',
      es: { t: 'desayuno incluido', alt: [{ t: 'con desayuno' }] },
      en: 'breakfast included',
      fr: { t: 'petit-déjeuner compris', alt: [{ t: 'petit-déjeuner inclus' }] },
      it: 'colazione inclusa',
      de: { t: 'Frühstück inklusive', alt: [{ t: 'mit Frühstück' }] },
      ja: { t: '朝食付き', lec: 'ちょうしょくつき', rom: 'chōshoku-tsuki', lit: 'con desayuno', nota: '朝食 es la palabra de hoteles y carteles; en casa se dice 朝ご飯.' },
      ko: { t: '조식 포함', rom: 'josik poham', nota: '조식 es la palabra de hoteles; en casa se dice 아침.' },
      zh: { t: '含早餐', rom: 'hán zǎocān', alt: [{ t: '包早餐', rom: 'bāo zǎocān' }] }
    },
    {
      id: 'hacer-el-check-in', nivel: 2, grupo: 'El alojamiento',
      sentido: 'registrarse al llegar al hotel',
      es: { t: 'hacer el check-in', nota: 'Irregular: hago / haces / hace.', formas: [{ e: 'yo', t: 'hago el check-in' }, { e: 'tú', t: 'haces el check-in' }, { e: 'él', t: 'hace el check-in' }], alt: [{ t: 'registrarse' }] },
      en: 'to check in',
      fr: { t: 'faire le check-in', nota: 'faire es irregular: je fais / tu fais / il fait.', formas: [{ e: 'yo', t: 'je fais le check-in' }, { e: 'tú', t: 'tu fais le check-in' }, { e: 'él', t: 'il fait le check-in' }], alt: [{ t: 's\'enregistrer' }] },
      it: { t: 'fare il check-in', nota: 'fare es irregular: faccio / fai / fa.', formas: [{ e: 'yo', t: 'faccio il check-in' }, { e: 'tú', t: 'fai il check-in' }, { e: 'él', t: 'fa il check-in' }] },
      de: { t: 'einchecken', nota: 'Separable: ich checke ein.' },
      ja: { t: 'チェックインする', rom: 'chekkuin suru' },
      ko: { t: '체크인하다', rom: 'chekeuinhada' },
      zh: { t: '办理入住', rom: 'bànlǐ rùzhù', nota: 'En la conversación basta con 入住 (rùzhù).' }
    },
    {
      id: 'dejar-la-habitacion', nivel: 2, grupo: 'El alojamiento',
      sentido: 'irse del hotel al final de la estancia',
      es: { t: 'dejar la habitación', alt: [{ t: 'hacer el check-out' }] },
      en: 'to check out',
      fr: { t: 'libérer la chambre', alt: [{ t: 'faire le check-out' }] },
      it: { t: 'lasciare la camera', alt: [{ t: 'fare il check-out' }] },
      de: { t: 'auschecken', nota: 'Separable: ich checke aus.' },
      ja: { t: 'チェックアウトする', rom: 'chekkuauto suru' },
      ko: { t: '체크아웃하다', rom: 'chekeuautada' },
      zh: { t: '退房', rom: 'tuìfáng', lit: 'devolver la habitación' }
    },
    {
      id: 'camping', nivel: 2, grupo: 'El alojamiento',
      sentido: 'el lugar para acampar',
      es: { t: 'el camping', gen: 'm' },
      en: { t: 'campground', nota: 'Falso amigo: camping es la actividad de acampar, no el lugar.', alt: [{ t: 'campsite', zona: 'Reino Unido' }] },
      fr: { t: 'le camping', gen: 'm', nota: 'Es el lugar y la actividad: faire du camping.' },
      it: { t: 'il campeggio', gen: 'm' },
      de: { t: 'der Campingplatz', gen: 'm', pl: 'die Campingplätze' },
      ja: { t: 'キャンプ場', lec: 'キャンプじょう', rom: 'kyanpujō' },
      ko: { t: '캠핑장', rom: 'kaempingjang', alt: [{ t: '야영장', rom: 'yayeongjang' }] },
      zh: { t: '露营地', rom: 'lùyíngdì' }
    },
    {
      id: 'huesped', nivel: 3, grupo: 'El alojamiento',
      sentido: 'la persona alojada en un hotel',
      es: { t: 'el huésped', gen: 'm', alt: [{ t: 'la huésped', gen: 'f' }] },
      en: 'guest',
      fr: { t: 'le client', gen: 'm', nota: 'En un hotel, los huéspedes son clients. Hôte vale a la vez para anfitrión e invitado.', alt: [{ t: 'la cliente', gen: 'f' }] },
      it: { t: 'l\'ospite', gen: 'mf', nota: 'Vale para el huésped y para el anfitrión.' },
      de: { t: 'der Gast', gen: 'm', pl: 'die Gäste', nota: 'También para una mujer: sie ist unser Gast.' },
      ja: { t: '宿泊客', lec: 'しゅくはくきゃく', rom: 'shukuhakukyaku', nota: 'El personal se refiere a ti como お客様 (okyaku-sama).' },
      ko: { t: '투숙객', rom: 'tusukgaek' },
      zh: { t: '客人', rom: 'kèrén', alt: [{ t: '住客', rom: 'zhùkè', nota: 'el que se aloja, en hoteles' }] }
    },

    /* ---------- En el aeropuerto ---------- */
    {
      id: 'equipaje-de-mano', nivel: 1, grupo: 'En el aeropuerto',
      es: { t: 'el equipaje de mano', gen: 'm', ej: 'Solo llevo equipaje de mano.' },
      en: { t: 'carry-on', ej: 'I only have a carry-on.', alt: [{ t: 'hand luggage', zona: 'Reino Unido' }] },
      fr: { t: 'le bagage à main', gen: 'm', ej: 'Je n\'ai qu\'un bagage à main.', alt: [{ t: 'le bagage cabine', gen: 'm' }] },
      it: { t: 'il bagaglio a mano', gen: 'm', ej: 'Ho solo il bagaglio a mano.' },
      de: { t: 'das Handgepäck', gen: 'n', sinpl: true, ej: 'Ich habe nur Handgepäck.' },
      ja: { t: '機内持ち込み手荷物', lec: 'きないもちこみてにもつ', rom: 'kinai mochikomi tenimotsu', lit: 'equipaje que se sube a la cabina', ej: '荷物は機内持ち込みだけです。', ejrom: 'nimotsu wa kinai mochikomi dake desu', nota: 'En la conversación basta con 機内持ち込み o 手荷物 (tenimotsu).' },
      ko: { t: '기내 수하물', rom: 'ginae suhamul', ej: '기내 수하물만 있어요.', ejrom: 'ginae suhamulman isseoyo' },
      zh: { t: '随身行李', rom: 'suíshēn xíngli', lit: 'equipaje que va contigo', ej: '我只有随身行李。', ejrom: 'wǒ zhǐ yǒu suíshēn xíngli', alt: [{ t: '手提行李', rom: 'shǒutí xíngli' }] }
    },
    {
      id: 'frontera', nivel: 1, grupo: 'En el aeropuerto',
      es: { t: 'la frontera', gen: 'f', ej: 'Cruzamos la frontera en tren.' },
      en: { t: 'border', ej: 'We crossed the border by train.' },
      fr: { t: 'la frontière', gen: 'f', ej: 'Nous avons passé la frontière en train.' },
      it: { t: 'il confine', gen: 'm', ej: 'Abbiamo passato il confine in treno.', alt: [{ t: 'la frontiera', gen: 'f' }] },
      de: { t: 'die Grenze', gen: 'f', pl: 'die Grenzen', ej: 'Wir fahren mit dem Zug über die Grenze.', nota: 'En el espacio Schengen, en principio, no hay controles fijos en la frontera, aunque a veces se reintroducen.' },
      ja: { t: '国境', lec: 'こっきょう', rom: 'kokkyō', ej: '電車で国境を越えました。', ejrom: 'densha de kokkyō o koemashita', nota: 'Japón no tiene fronteras terrestres: al extranjero se va en avión o en barco.' },
      ko: { t: '국경', rom: 'gukgyeong', ej: '기차로 국경을 넘었어요.', ejrom: 'gicharo gukgyeongeul neomeosseoyo', nota: 'Desde Corea del Sur no se puede salir por tierra: la frontera con el Norte está cerrada.' },
      zh: { t: '边境', rom: 'biānjìng', ej: '我们坐火车过了边境。', ejrom: 'wǒmen zuò huǒchē guò le biānjìng', alt: [{ t: '国界', rom: 'guójiè', nota: 'la línea que separa dos países' }] }
    },
    {
      id: 'facturar', nivel: 1, grupo: 'En el aeropuerto',
      sentido: 'entregar el equipaje en el aeropuerto',
      es: { t: 'facturar', ej: 'Tengo que facturar la maleta.', alt: [{ t: 'documentar', zona: 'México' }] },
      en: { t: 'to check', ej: 'I need to check my suitcase.', nota: 'Las maletas facturadas son checked bags.' },
      fr: { t: 'enregistrer', ej: 'Je dois enregistrer ma valise.' },
      it: { t: 'imbarcare', ej: 'Devo imbarcare la valigia.', nota: 'La maleta facturada es il bagaglio da stiva.' },
      de: { t: 'aufgeben', ej: 'Ich muss meinen Koffer aufgeben.', nota: 'Separable e irregular: ich gebe auf / du gibst auf / er gibt auf.', formas: [{ e: 'tú', t: 'du gibst auf' }, { e: 'él', t: 'er gibt auf' }] },
      ja: { t: '預ける', lec: 'あずける', rom: 'azukeru', lit: 'dejar en custodia', ej: 'スーツケースを預けます。', ejrom: 'sūtsukēsu o azukemasu', nota: 'El mismo verbo sirve para dejar algo en la consigna o en el guardarropa.' },
      ko: { t: '부치다', rom: 'buchida', ej: '캐리어를 부쳐야 해요.', ejrom: 'kaerieoreul buchyeoya haeyo', nota: 'También es enviar un paquete por correo. La maleta de ruedas se llama 캐리어.' },
      zh: { t: '托运', rom: 'tuōyùn', ej: '我要托运这个箱子。', ejrom: 'wǒ yào tuōyùn zhège xiāngzi' }
    },
    {
      id: 'control-de-seguridad', nivel: 2, grupo: 'En el aeropuerto',
      es: { t: 'el control de seguridad', gen: 'm' },
      en: { t: 'security', nota: 'Pasar el control: to go through security.', alt: [{ t: 'security checkpoint' }] },
      fr: { t: 'le contrôle de sécurité', gen: 'm' },
      it: { t: 'il controllo di sicurezza', gen: 'm', nota: 'En la conversación: passare i controlli.' },
      de: { t: 'die Sicherheitskontrolle', gen: 'f', pl: 'die Sicherheitskontrollen' },
      ja: { t: '保安検査', lec: 'ほあんけんさ', rom: 'hoan kensa', alt: [{ t: 'セキュリティーチェック', rom: 'sekyuritī chekku' }] },
      ko: { t: '보안 검색', rom: 'boan geomsaek' },
      zh: { t: '安检', rom: 'ānjiǎn', nota: 'Abreviatura de 安全检查. En China también hay 安检 en la entrada del metro y de las estaciones de tren.' }
    },
    {
      id: 'puerta-de-embarque', nivel: 2, grupo: 'En el aeropuerto',
      es: { t: 'la puerta de embarque', gen: 'f' },
      en: 'gate',
      fr: { t: 'la porte d\'embarquement', gen: 'f' },
      it: { t: 'il gate', gen: 'm', alt: [{ t: 'l\'uscita', gen: 'f', nota: 'en los paneles: uscita 12' }] },
      de: { t: 'das Gate', gen: 'n', pl: 'die Gates', alt: [{ t: 'der Flugsteig', gen: 'm', pl: 'die Flugsteige', nota: 'la palabra oficial' }] },
      ja: { t: '搭乗口', lec: 'とうじょうぐち', rom: 'tōjōguchi', alt: [{ t: 'ゲート', rom: 'gēto' }] },
      ko: { t: '탑승구', rom: 'tapseunggu', alt: [{ t: '게이트', rom: 'geiteu' }] },
      zh: { t: '登机口', rom: 'dēngjīkǒu' }
    },
    { ref: 'retraso', grupo: 'En el aeropuerto' },
    { ref: 'escala', grupo: 'En el aeropuerto' },

    /* ---------- De viaje ---------- */
    {
      id: 'hacer-la-maleta', nivel: 1, grupo: 'De viaje',
      es: { t: 'hacer la maleta', ej: 'Esta noche hago la maleta.', nota: 'Irregular: hago / haces / hace.', formas: [{ e: 'yo', t: 'hago la maleta' }, { e: 'tú', t: 'haces la maleta' }, { e: 'él', t: 'hace la maleta' }] },
      en: { t: 'to pack', ej: 'I\'m packing my suitcase tonight.' },
      fr: { t: 'faire sa valise', ej: 'Ce soir, je fais ma valise.', nota: 'El posesivo cambia: je fais ma valise, tu fais ta valise.', formas: [{ e: 'yo', t: 'je fais ma valise' }, { e: 'tú', t: 'tu fais ta valise' }, { e: 'él', t: 'il fait sa valise' }] },
      it: { t: 'fare la valigia', ej: 'Stasera faccio la valigia.', nota: 'Irregular: faccio / fai / fa.', formas: [{ e: 'yo', t: 'faccio la valigia' }, { e: 'tú', t: 'fai la valigia' }, { e: 'él', t: 'fa la valigia' }] },
      de: { t: 'den Koffer packen', ej: 'Ich packe heute Abend meinen Koffer.' },
      ja: { t: '荷造りをする', lec: 'にづくりをする', rom: 'nizukuri o suru', ej: '今夜、荷造りをします。', ejrom: 'kon\'ya, nizukuri o shimasu' },
      ko: { t: '짐을 싸다', rom: 'jimeul ssada', lit: 'envolver el equipaje', ej: '오늘 밤에 짐을 싸요.', ejrom: 'oneul bame jimeul ssayo' },
      zh: { t: '收拾行李', rom: 'shōushi xíngli', lit: 'ordenar el equipaje', ej: '我今天晚上收拾行李。', ejrom: 'wǒ jīntiān wǎnshang shōushi xíngli' }
    },
    {
      id: 'hacer-turismo', nivel: 1, grupo: 'De viaje',
      es: { t: 'hacer turismo', ej: 'Mañana hacemos turismo por la ciudad.', nota: 'Irregular: hago / haces / hace.', formas: [{ e: 'yo', t: 'hago turismo' }, { e: 'tú', t: 'haces turismo' }, { e: 'él', t: 'hace turismo' }] },
      en: { t: 'to go sightseeing', ej: 'Tomorrow we\'re going sightseeing.' },
      fr: { t: 'faire du tourisme', ej: 'Demain, on fait du tourisme en ville.', nota: 'faire es irregular: je fais / tu fais / il fait.', formas: [{ e: 'yo', t: 'je fais du tourisme' }, { e: 'tú', t: 'tu fais du tourisme' }, { e: 'él', t: 'il fait du tourisme' }], alt: [{ t: 'visiter la ville' }] },
      it: { t: 'fare un giro turistico', ej: 'Domani facciamo un giro turistico della città.', nota: 'Irregular: faccio / fai / fa.', formas: [{ e: 'yo', t: 'faccio un giro' }, { e: 'tú', t: 'fai un giro' }, { e: 'él', t: 'fa un giro' }] },
      de: { t: 'die Stadt besichtigen', ej: 'Morgen besichtigen wir die Stadt.', alt: [{ t: 'Sightseeing machen', reg: 'informal' }] },
      ja: { t: '観光する', lec: 'かんこうする', rom: 'kankō suru', ej: '明日は町を観光します。', ejrom: 'ashita wa machi o kankō shimasu' },
      ko: { t: '관광하다', rom: 'gwangwanghada', ej: '내일은 시내를 관광해요.', ejrom: 'naeireun sinaereul gwangwanghaeyo' },
      zh: { t: '逛', rom: 'guàng', lit: 'pasear mirando', ej: '明天我们去城里逛逛。', ejrom: 'míngtiān wǒmen qù chéng li guàngguang', nota: 'Pasear viendo cosas: 逛街 (calles y tiendas), 逛公园. Más formal: 观光 (guānguāng).' }
    },
    { ref: 'recuerdo', grupo: 'De viaje' },
    {
      id: 'perderse', nivel: 2, grupo: 'De viaje',
      sentido: 'no encontrar el camino',
      es: { t: 'perderse', nota: 'e→ie: me pierdo / te pierdes / se pierde.', formas: [{ e: 'yo', t: 'me pierdo' }, { e: 'tú', t: 'te pierdes' }, { e: 'él', t: 'se pierde' }] },
      en: 'to get lost',
      fr: 'se perdre',
      it: 'perdersi',
      de: { t: 'sich verlaufen', nota: 'A pie; en coche: sich verfahren. Irregular: du verläufst dich / er verläuft sich.', formas: [{ e: 'tú', t: 'du verläufst dich' }, { e: 'él', t: 'er verläuft sich' }] },
      ja: { t: '道に迷う', lec: 'みちにまよう', rom: 'michi ni mayou', lit: 'extraviarse en el camino' },
      ko: { t: '길을 잃다', rom: 'gireul ilta', lit: 'perder el camino' },
      zh: { t: '迷路', rom: 'mílù', lit: 'perder el camino' }
    },
    {
      id: 'desfase-horario', nivel: 3, grupo: 'De viaje',
      es: { t: 'el desfase horario', gen: 'm', alt: [{ t: 'el jet lag', gen: 'm' }] },
      en: 'jet lag',
      fr: { t: 'le décalage horaire', gen: 'm', nota: 'También es la diferencia de hora entre dos países.' },
      it: { t: 'il jet lag', gen: 'm', nota: 'También se dice soffrire il fuso orario.' },
      de: { t: 'der Jetlag', gen: 'm', sinpl: true },
      ja: { t: '時差ぼけ', lec: 'じさぼけ', rom: 'jisaboke', lit: 'atontamiento por la diferencia horaria' },
      ko: { t: '시차 적응', rom: 'sicha jeogeung', lit: 'adaptarse a la diferencia horaria', aprox: true, nota: 'Se dice 시차 적응이 안 돼요: no me adapto al cambio de hora.' },
      zh: { t: '时差', rom: 'shíchā', lit: 'diferencia horaria', aprox: true, nota: 'Recuperarse del jet lag: 倒时差 (dǎo shíchā).' }
    }
  ]
});
