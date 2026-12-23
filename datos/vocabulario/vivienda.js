/* Vocabulario · La vivienda (A2) */
LINGO.tema('vivienda', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'rent es a la vez el alquiler y alquilar. Compañero de piso: roommate en EE. UU., flatmate en Reino Unido.',
    fr: 'Además de la caution, al alquilar suelen pedir un garant: una persona que responde si no pagas el loyer.',
    it: 'Las facturas de luz, agua y gas son bollette, no fatture (la fattura es la de una compra o un servicio).',
    de: 'Kaltmiete es el alquiler sin gastos; Warmmiete, con calefacción y Nebenkosten. Compartir piso es tan normal que tiene sigla: die WG.',
    ja: 'Al alquilar, además de la fianza (敷金) a menudo se paga 礼金 (reikin): un «regalo» al casero que no se devuelve.',
    ko: 'Existe un sistema propio, el 전세 (jeonse): se deja un depósito enorme al casero y a cambio no se paga alquiler mensual.',
    zh: 'Lo habitual es 押一付三 (yā yī fù sān): un mes de fianza y tres meses de alquiler por adelantado.'
  },
  items: [
    /* ---------- Alquilar un piso ---------- */
    {
      id: 'alquiler', nivel: 1, grupo: 'Alquilar un piso',
      sentido: 'el dinero que se paga cada mes por la vivienda',
      es: { t: 'el alquiler', gen: 'm', ej: 'El alquiler es muy caro aquí.', alt: [{ t: 'la renta', gen: 'f', zona: 'Latinoamérica' }] },
      en: { t: 'rent', ej: 'Rent is really expensive here.' },
      fr: { t: 'le loyer', gen: 'm', ej: 'Le loyer est très cher ici.', nota: 'El dinero que se paga. La acción de alquilar es la location.' },
      it: { t: 'l\'affitto', gen: 'm', ej: 'L\'affitto è molto caro qui.' },
      de: { t: 'die Miete', gen: 'f', pl: 'die Mieten', ej: 'Die Miete ist hier sehr teuer.', nota: 'Kaltmiete: sin gastos. Warmmiete: con calefacción y gastos incluidos.' },
      ja: { t: '家賃', lec: 'やちん', rom: 'yachin', lit: 'precio de casa', ej: 'ここは家賃がとても高いです。', ejrom: 'koko wa yachin ga totemo takai desu' },
      ko: { t: '월세', rom: 'wolse', lit: 'pago mensual', ej: '여기는 월세가 아주 비싸요.', ejrom: 'yeogineun wolsega aju bissayo', nota: 'El alquiler que se paga cada mes. Alquiler en general: 집세 (jipse).', alt: [{ t: '집세', rom: 'jipse' }] },
      zh: { t: '房租', rom: 'fángzū', ej: '这里的房租很贵。', ejrom: 'zhèlǐ de fángzū hěn guì' }
    },
    { ref: 'alquilar', grupo: 'Alquilar un piso' },
    {
      id: 'casero', nivel: 1, grupo: 'Alquilar un piso',
      sentido: 'el dueño que te alquila la vivienda',
      es: { t: 'el casero', gen: 'm', ej: 'El casero vive en el mismo edificio.', alt: [{ t: 'la casera', gen: 'f' }, { t: 'el propietario', gen: 'm', nota: 'más formal, el de los contratos' }] },
      en: { t: 'landlord', ej: 'The landlord lives in the same building.', alt: [{ t: 'landlady', nota: 'si es una mujer' }] },
      fr: { t: 'le propriétaire', gen: 'm', ej: 'Le propriétaire habite dans le même immeuble.', alt: [{ t: 'la propriétaire', gen: 'f' }] },
      it: { t: 'il padrone di casa', gen: 'm', ej: 'Il padrone di casa abita nello stesso palazzo.', alt: [{ t: 'la padrona di casa', gen: 'f' }, { t: 'il proprietario', gen: 'm', nota: 'más formal' }] },
      de: { t: 'der Vermieter', gen: 'm', pl: 'die Vermieter', ej: 'Der Vermieter wohnt im selben Haus.', alt: [{ t: 'die Vermieterin', gen: 'f', pl: 'die Vermieterinnen' }] },
      ja: { t: '大家さん', lec: 'おおやさん', rom: 'ōya-san', ej: '大家さんは同じ建物に住んでいます。', ejrom: 'ōya-san wa onaji tatemono ni sunde imasu', nota: 'Casi siempre con さん. Muchas gestiones se hacen con la inmobiliaria (不動産屋), no con el dueño.' },
      ko: { t: '집주인', rom: 'jipjuin', lit: 'dueño de la casa', ej: '집주인은 같은 건물에 살아요.', ejrom: 'jipjuineun gateun geonmure sarayo' },
      zh: { t: '房东', rom: 'fángdōng', ej: '房东住在同一栋楼里。', ejrom: 'fángdōng zhù zài tóng yí dòng lóu li' }
    },
    {
      id: 'fianza', nivel: 1, grupo: 'Alquilar un piso',
      sentido: 'el dinero que se deja al alquilar y se devuelve al irse',
      nota: 'Se devuelve al dejar la vivienda si no hay daños. Cuántos meses se pagan cambia mucho de un país a otro.',
      es: { t: 'la fianza', gen: 'f', ej: 'La fianza es de dos meses.', alt: [{ t: 'el depósito', gen: 'm', zona: 'Latinoamérica' }] },
      en: { t: 'deposit', ej: 'The deposit is two months\' rent.', alt: [{ t: 'security deposit', nota: 'más explícito' }] },
      fr: { t: 'la caution', gen: 'f', ej: 'La caution est d\'un mois de loyer.', alt: [{ t: 'le dépôt de garantie', gen: 'm', nota: 'el término del contrato' }] },
      it: { t: 'la cauzione', gen: 'f', ej: 'La cauzione è di due mesi.', alt: [{ t: 'il deposito cauzionale', gen: 'm' }] },
      de: { t: 'die Kaution', gen: 'f', pl: 'die Kautionen', ej: 'Die Kaution beträgt zwei Monatsmieten.', nota: 'Se calcula en meses de Kaltmiete y hay un tope legal.' },
      ja: { t: '敷金', lec: 'しききん', rom: 'shikikin', ej: '敷金は家賃の二か月分です。', ejrom: 'shikikin wa yachin no nikagetsubun desu', nota: 'Aparte suele pagarse 礼金 (reikin), un «regalo» al casero que no se devuelve.' },
      ko: { t: '보증금', rom: 'bojeunggeum', ej: '보증금이 천만 원이에요.', ejrom: 'bojeunggeumi cheonman wonieyo', nota: 'Suele ser muy alto. Con el 전세 (jeonse), el depósito sustituye al alquiler mensual.' },
      zh: { t: '押金', rom: 'yājīn', ej: '押金是一个月的房租。', ejrom: 'yājīn shì yí ge yuè de fángzū' }
    },
    {
      id: 'piso-compartido', nivel: 1, grupo: 'Alquilar un piso',
      es: { t: 'el piso compartido', gen: 'm', ej: 'Vivo en un piso compartido.', alt: [{ t: 'el departamento compartido', gen: 'm', zona: 'Latinoamérica' }] },
      en: { t: 'shared apartment', ej: 'I live in a shared apartment.', nota: 'Lo más natural suele ser decir I live with roommates.', alt: [{ t: 'flatshare', zona: 'Reino Unido' }] },
      fr: { t: 'la colocation', gen: 'f', ej: 'J\'habite en colocation.', nota: 'Muy común entre estudiantes; en coloquial, la coloc.' },
      it: { t: 'l\'appartamento condiviso', gen: 'm', ej: 'Vivo in un appartamento condiviso.' },
      de: { t: 'die Wohngemeinschaft', gen: 'f', pl: 'die Wohngemeinschaften', ej: 'Ich wohne in einer WG.', nota: 'Casi siempre abreviada: die WG (ve-gué). Muy normal, no solo entre estudiantes.' },
      ja: { t: 'シェアハウス', rom: 'sheahausu', ej: 'シェアハウスに住んでいます。', ejrom: 'sheahausu ni sunde imasu', nota: 'Suele ser una casa con muchos inquilinos gestionada por una empresa. Compartir piso con amigos: ルームシェア.', alt: [{ t: 'ルームシェア', rom: 'rūmushea' }] },
      ko: { t: '셰어하우스', rom: 'syeeohauseu', ej: '셰어하우스에 살아요.', ejrom: 'syeeohauseue sarayo', nota: 'Los estudiantes también viven mucho en 원룸 (wollum), un estudio individual.' },
      zh: { t: '合租', rom: 'hézū', lit: 'alquilar juntos', ej: '我和朋友合租。', ejrom: 'wǒ hé péngyou hézū', nota: 'Es un verbo: alquilar entre varios. El piso en sí es 合租房.', alt: [{ t: '合租房', rom: 'hézūfáng', nota: 'el piso compartido' }] }
    },
    {
      id: 'companero-de-piso', nivel: 1, grupo: 'Alquilar un piso',
      es: { t: 'el compañero de piso', gen: 'm', ej: 'Mi compañero de piso cocina muy bien.', alt: [{ t: 'la compañera de piso', gen: 'f' }] },
      en: { t: 'roommate', ej: 'My roommate cooks very well.', alt: [{ t: 'flatmate', zona: 'Reino Unido' }] },
      fr: { t: 'le colocataire', gen: 'mf', ej: 'Mon colocataire cuisine très bien.', nota: 'Igual en femenino: la colocataire. En coloquial, le/la coloc.' },
      it: { t: 'il coinquilino', gen: 'm', ej: 'Il mio coinquilino cucina molto bene.', alt: [{ t: 'la coinquilina', gen: 'f' }] },
      de: { t: 'der Mitbewohner', gen: 'm', pl: 'die Mitbewohner', ej: 'Mein Mitbewohner kocht sehr gut.', alt: [{ t: 'die Mitbewohnerin', gen: 'f', pl: 'die Mitbewohnerinnen' }] },
      ja: { t: 'ルームメイト', rom: 'rūmumeito', ej: 'ルームメイトは料理が上手です。', ejrom: 'rūmumeito wa ryōri ga jōzu desu' },
      ko: { t: '룸메이트', rom: 'rummeiteu', ej: '룸메이트가 요리를 잘해요.', ejrom: 'rummeiteuga yorireul jalhaeyo', nota: 'En coloquial se abrevia 룸메 (rumme).' },
      zh: { t: '室友', rom: 'shìyǒu', ej: '我的室友很会做饭。', ejrom: 'wǒ de shìyǒu hěn huì zuò fàn' }
    },
    {
      id: 'inquilino', nivel: 2, grupo: 'Alquilar un piso',
      es: { t: 'el inquilino', gen: 'm', alt: [{ t: 'la inquilina', gen: 'f' }] },
      en: 'tenant',
      fr: { t: 'le locataire', gen: 'mf', nota: 'Igual en femenino: la locataire.' },
      it: { t: 'l\'inquilino', gen: 'm', alt: [{ t: 'l\'inquilina', gen: 'f' }] },
      de: { t: 'der Mieter', gen: 'm', pl: 'die Mieter', alt: [{ t: 'die Mieterin', gen: 'f', pl: 'die Mieterinnen' }] },
      ja: { t: '入居者', lec: 'にゅうきょしゃ', rom: 'nyūkyosha', nota: 'Palabra de contratos y avisos del edificio.' },
      ko: { t: '세입자', rom: 'seipja' },
      zh: { t: '房客', rom: 'fángkè', alt: [{ t: '租客', rom: 'zūkè' }] }
    },
    {
      id: 'contrato-de-alquiler', nivel: 2, grupo: 'Alquilar un piso',
      es: { t: 'el contrato de alquiler', gen: 'm' },
      en: { t: 'lease', alt: [{ t: 'rental agreement' }] },
      fr: { t: 'le bail', gen: 'm', nota: 'Plural irregular: les baux.' },
      it: { t: 'il contratto d\'affitto', gen: 'm' },
      de: { t: 'der Mietvertrag', gen: 'm', pl: 'die Mietverträge' },
      ja: { t: '賃貸契約', lec: 'ちんたいけいやく', rom: 'chintai keiyaku' },
      ko: { t: '임대차 계약', rom: 'imdaecha gyeyak', nota: 'En la conversación basta con 계약 (gyeyak) o 월세 계약.' },
      zh: { t: '租房合同', rom: 'zūfáng hétong' }
    },
    {
      id: 'amueblado', nivel: 2, grupo: 'Alquilar un piso',
      es: { t: 'amueblado', alt: [{ t: 'amueblada', nota: 'femenino' }] },
      en: 'furnished',
      fr: { t: 'meublé', alt: [{ t: 'meublée', nota: 'femenino' }] },
      it: { t: 'arredato', alt: [{ t: 'arredata', nota: 'femenino' }] },
      de: 'möbliert',
      ja: { t: '家具付き', lec: 'かぐつき', rom: 'kagu-tsuki', lit: 'con muebles' },
      ko: { t: '풀옵션', rom: 'puropsyeon', lit: 'opción completa', nota: 'Así se anuncian los pisos con muebles y electrodomésticos.' },
      zh: { t: '带家具', rom: 'dài jiājù', lit: 'con muebles' }
    },

    /* ---------- Mudarse ---------- */
    {
      id: 'mudanza', nivel: 1, grupo: 'Mudarse',
      es: { t: 'la mudanza', gen: 'f', ej: 'La mudanza es el sábado.' },
      en: { t: 'move', ej: 'The move is on Saturday.' },
      fr: { t: 'le déménagement', gen: 'm', ej: 'Le déménagement est samedi.', nota: 'Mudarse: déménager.' },
      it: { t: 'il trasloco', gen: 'm', ej: 'Il trasloco è sabato.', nota: 'Mudarse se dice más cambiare casa o traslocare.' },
      de: { t: 'der Umzug', gen: 'm', pl: 'die Umzüge', ej: 'Der Umzug ist am Samstag.', nota: 'Mudarse: umziehen (separable).' },
      ja: { t: '引っ越し', lec: 'ひっこし', rom: 'hikkoshi', ej: '引っ越しは土曜日です。', ejrom: 'hikkoshi wa doyōbi desu', nota: 'Tradicionalmente se saluda a los vecinos con un pequeño regalo al llegar.' },
      ko: { t: '이사', rom: 'isa', ej: '이사는 토요일이에요.', ejrom: 'isaneun toyoirieyo', nota: 'Mudarse: 이사하다 (isahada).' },
      zh: { t: '搬家', rom: 'bānjiā', ej: '我们星期六搬家。', ejrom: 'wǒmen xīngqīliù bānjiā', nota: 'Vale como verbo y como sustantivo: mudarse y mudanza.' }
    },
    { ref: 'mudarse', grupo: 'Mudarse' },
    { ref: 'vecino', grupo: 'Mudarse' },
    {
      id: 'edificio', nivel: 2, grupo: 'Mudarse',
      es: { t: 'el edificio', gen: 'm' },
      en: 'building',
      fr: { t: 'l\'immeuble', gen: 'm', nota: 'El edificio de viviendas. Cualquier edificio: le bâtiment.', alt: [{ t: 'le bâtiment', gen: 'm' }] },
      it: { t: 'il palazzo', gen: 'm', nota: 'Falso amigo: no es un palacio, es cualquier bloque de pisos. Edificio en general: l\'edificio.', alt: [{ t: 'l\'edificio', gen: 'm' }] },
      de: { t: 'das Gebäude', gen: 'n', pl: 'die Gebäude', nota: 'Para un bloque de pisos se dice simplemente das Haus.' },
      ja: { t: '建物', lec: 'たてもの', rom: 'tatemono', alt: [{ t: 'ビル', rom: 'biru', nota: 'edificio alto, sobre todo de oficinas' }] },
      ko: { t: '건물', rom: 'geonmul' },
      zh: { t: '楼', rom: 'lóu', nota: 'Edificio de varias plantas; si es grande, 大楼. 建筑 es edificio como construcción.', alt: [{ t: '大楼', rom: 'dàlóu' }] }
    },

    /* ---------- Gastos y averías ---------- */
    {
      id: 'factura-de-la-luz', nivel: 1, grupo: 'Gastos y averías',
      es: { t: 'la factura de la luz', gen: 'f', ej: 'Este mes la factura de la luz es alta.' },
      en: { t: 'electricity bill', ej: 'The electricity bill is high this month.', alt: [{ t: 'power bill', reg: 'informal' }] },
      fr: { t: 'la facture d\'électricité', gen: 'f', ej: 'La facture d\'électricité est élevée ce mois-ci.' },
      it: { t: 'la bolletta della luce', gen: 'f', ej: 'Questo mese la bolletta della luce è alta.', nota: 'Las facturas de suministros son bollette, no fatture.' },
      de: { t: 'die Stromrechnung', gen: 'f', pl: 'die Stromrechnungen', ej: 'Die Stromrechnung ist diesen Monat hoch.' },
      ja: { t: '電気代', lec: 'でんきだい', rom: 'denkidai', lit: 'gasto de electricidad', ej: '今月は電気代が高いです。', ejrom: 'kongetsu wa denkidai ga takai desu', nota: 'Se habla del importe, no del papel. Muchas facturas se pagan en la tienda de conveniencia.' },
      ko: { t: '전기 요금', rom: 'jeongi yogeum', ej: '이번 달 전기 요금이 많이 나왔어요.', ejrom: 'ibeon dal jeongi yogeumi mani nawasseoyo', nota: 'Se dice que la factura «sale» (나오다) alta o baja.' },
      zh: { t: '电费', rom: 'diànfèi', lit: 'gasto de electricidad', ej: '这个月的电费很高。', ejrom: 'zhège yuè de diànfèi hěn gāo' }
    },
    {
      id: 'gastos-vivienda', nivel: 2, grupo: 'Gastos y averías',
      sentido: 'lo que se paga además del alquiler: agua, luz, comunidad…',
      es: { t: 'los gastos', gen: 'm', nota: 'En los anuncios: «gastos incluidos» o «gastos aparte».' },
      en: { t: 'utilities', nota: 'Agua, luz y gas. En los anuncios también se lee bills included.' },
      fr: { t: 'les charges', gen: 'f', nota: 'En los anuncios: charges comprises, gastos incluidos.' },
      it: { t: 'le spese', gen: 'f', nota: 'En los anuncios: spese incluse. Las de la comunidad son le spese condominiali.' },
      de: { t: 'die Nebenkosten', gen: 'pl', nota: 'Solo se usa en plural. Kaltmiete + Nebenkosten = Warmmiete.' },
      ja: { t: '光熱費', lec: 'こうねつひ', rom: 'kōnetsuhi', lit: 'gasto de luz y calor', nota: 'Luz, gas y agua. Los gastos de comunidad son 管理費 (kanrihi).' },
      ko: { t: '관리비', rom: 'gwallibi', lit: 'gasto de mantenimiento', nota: 'Cuota mensual del edificio; suele incluir limpieza, calefacción y parte del agua.' },
      zh: { t: '水电费', rom: 'shuǐdiànfèi', lit: 'gasto de agua y luz', nota: 'Los gastos de comunidad son 物业费 (wùyèfèi).' }
    },
    {
      id: 'averia', nivel: 3, grupo: 'Gastos y averías',
      es: { t: 'la avería', gen: 'f', nota: 'En la conversación se dice más que algo está roto o no funciona.' },
      en: { t: 'breakdown', nota: 'En casa se dice más: the heating is broken / isn\'t working.' },
      fr: { t: 'la panne', gen: 'f', nota: 'Estar averiado: être en panne.' },
      it: { t: 'il guasto', gen: 'm', nota: 'Estar averiado: essere guasto.' },
      de: { t: 'der Defekt', gen: 'm', pl: 'die Defekte', nota: 'En la conversación: die Heizung ist kaputt.' },
      ja: { t: '故障', lec: 'こしょう', rom: 'koshō', nota: 'Estar averiado: 故障している / 壊れている.' },
      ko: { t: '고장', rom: 'gojang', nota: 'Averiarse: 고장 나다 (gojang nada).' },
      zh: { t: '故障', rom: 'gùzhàng', nota: 'En la conversación: 坏了 (huài le), se ha estropeado.' }
    },

    /* ---------- Las tareas de casa ---------- */
    {
      id: 'tareas-de-casa', nivel: 1, grupo: 'Las tareas de casa',
      es: { t: 'las tareas de casa', gen: 'f', ej: 'Compartimos las tareas de casa.', alt: [{ t: 'las tareas domésticas', gen: 'f' }] },
      en: { t: 'housework', ej: 'We share the housework.', alt: [{ t: 'chores', nota: 'las tareas concretas: do the chores' }] },
      fr: { t: 'les tâches ménagères', gen: 'f', ej: 'Nous partageons les tâches ménagères.', alt: [{ t: 'le ménage', gen: 'm', nota: 'faire le ménage: limpiar la casa' }] },
      it: { t: 'le faccende di casa', gen: 'f', ej: 'Dividiamo le faccende di casa.', alt: [{ t: 'i lavori di casa', gen: 'm' }] },
      de: { t: 'die Hausarbeit', gen: 'f', sinpl: true, ej: 'Wir teilen uns die Hausarbeit.' },
      ja: { t: '家事', lec: 'かじ', rom: 'kaji', ej: '二人で家事をします。', ejrom: 'futari de kaji o shimasu' },
      ko: { t: '집안일', rom: 'jibannil', ej: '집안일을 같이 해요.', ejrom: 'jibannireul gachi haeyo' },
      zh: { t: '家务', rom: 'jiāwù', ej: '我们一起做家务。', ejrom: 'wǒmen yìqǐ zuò jiāwù' }
    },
    {
      id: 'fregar-los-platos', nivel: 1, grupo: 'Las tareas de casa',
      es: { t: 'fregar los platos', ej: 'Hoy friego yo los platos.', nota: 'e→ie: friego / friegas / friega.', formas: [{ e: 'yo', t: 'friego' }, { e: 'tú', t: 'friegas' }, { e: 'él', t: 'friega' }], alt: [{ t: 'lavar los platos', zona: 'Latinoamérica' }] },
      en: { t: 'to do the dishes', ej: 'I\'ll do the dishes today.', alt: [{ t: 'to wash up', zona: 'Reino Unido' }] },
      fr: { t: 'faire la vaisselle', ej: 'Aujourd\'hui, c\'est moi qui fais la vaisselle.', nota: 'faire es irregular: je fais / tu fais / il fait.', formas: [{ e: 'yo', t: 'je fais' }, { e: 'tú', t: 'tu fais' }, { e: 'él', t: 'il fait' }] },
      it: { t: 'lavare i piatti', ej: 'Oggi lavo io i piatti.', alt: [{ t: 'fare i piatti', reg: 'informal' }] },
      de: { t: 'abwaschen', ej: 'Heute wasche ich ab.', nota: 'Separable e irregular: du wäschst ab / er wäscht ab.', formas: [{ e: 'tú', t: 'du wäschst ab' }, { e: 'él', t: 'er wäscht ab' }], alt: [{ t: 'spülen' }] },
      ja: { t: '皿を洗う', lec: 'さらをあらう', rom: 'sara o arau', ej: '今日は私が皿を洗います。', ejrom: 'kyō wa watashi ga sara o araimasu', alt: [{ t: '洗い物をする', lec: 'あらいものをする', rom: 'araimono o suru' }] },
      ko: { t: '설거지하다', rom: 'seolgeojihada', ej: '오늘은 제가 설거지해요.', ejrom: 'oneureun jega seolgeojihaeyo' },
      zh: { t: '洗碗', rom: 'xǐ wǎn', lit: 'lavar cuencos', ej: '今天我洗碗。', ejrom: 'jīntiān wǒ xǐ wǎn' }
    },
    {
      id: 'tender-la-ropa', nivel: 1, grupo: 'Las tareas de casa',
      es: { t: 'tender la ropa', ej: 'Tiendo la ropa en el balcón.', nota: 'e→ie: tiendo / tiendes / tiende.', formas: [{ e: 'yo', t: 'tiendo' }, { e: 'tú', t: 'tiendes' }, { e: 'él', t: 'tiende' }] },
      en: { t: 'to hang out the laundry', ej: 'I hang out the laundry on the balcony.', nota: 'En EE. UU. mucha gente usa secadora y no tiende.', alt: [{ t: 'to hang out the washing', zona: 'Reino Unido' }] },
      fr: { t: 'étendre le linge', ej: 'J\'étends le linge sur le balcon.', nota: 'j\'étends / tu étends / il étend.', formas: [{ e: 'yo', t: 'j\'étends' }, { e: 'tú', t: 'tu étends' }, { e: 'él', t: 'il étend' }] },
      it: { t: 'stendere i panni', ej: 'Stendo i panni sul balcone.' },
      de: { t: 'die Wäsche aufhängen', ej: 'Ich hänge die Wäsche auf dem Balkon auf.', nota: 'Separable: ich hänge die Wäsche auf.' },
      ja: { t: '洗濯物を干す', lec: 'せんたくものをほす', rom: 'sentakumono o hosu', ej: 'ベランダに洗濯物を干します。', ejrom: 'beranda ni sentakumono o hoshimasu', nota: 'Lo habitual es tender fuera, en la ベランダ.' },
      ko: { t: '빨래를 널다', rom: 'ppallaereul neolda', ej: '베란다에 빨래를 널어요.', ejrom: 'berandae ppallaereul neoreoyo' },
      zh: { t: '晾衣服', rom: 'liàng yīfu', ej: '我在阳台上晾衣服。', ejrom: 'wǒ zài yángtái shang liàng yīfu' }
    },
    { ref: 'limpiar', grupo: 'Las tareas de casa' },
    {
      id: 'poner-la-lavadora', nivel: 2, grupo: 'Las tareas de casa',
      es: { t: 'poner la lavadora', nota: 'Irregular: pongo / pones / pone.', formas: [{ e: 'yo', t: 'pongo' }, { e: 'tú', t: 'pones' }, { e: 'él', t: 'pone' }] },
      en: { t: 'to do the laundry', alt: [{ t: 'to put a wash on', zona: 'Reino Unido' }] },
      fr: { t: 'faire une lessive', alt: [{ t: 'lancer une machine', reg: 'informal' }] },
      it: { t: 'fare la lavatrice', nota: 'fare: faccio / fai / fa.' },
      de: { t: 'Wäsche waschen', nota: 'Irregular: du wäschst / er wäscht.', formas: [{ e: 'tú', t: 'du wäschst' }, { e: 'él', t: 'er wäscht' }] },
      ja: { t: '洗濯する', lec: 'せんたくする', rom: 'sentaku suru', nota: 'Lavar la ropa; no hace falta nombrar la máquina.' },
      ko: { t: '빨래하다', rom: 'ppallaehada', alt: [{ t: '세탁기를 돌리다', rom: 'setakgireul dollida', lit: 'hacer girar la lavadora' }] },
      zh: { t: '洗衣服', rom: 'xǐ yīfu', nota: 'Lavar la ropa, a mano o a máquina.' }
    },
    {
      id: 'planchar', nivel: 2, grupo: 'Las tareas de casa',
      es: 'planchar',
      en: 'to iron',
      fr: { t: 'repasser', nota: 'Falso amigo: no es repasar.' },
      it: { t: 'stirare', nota: 'Falso amigo: no es estirar.' },
      de: 'bügeln',
      ja: { t: 'アイロンをかける', rom: 'airon o kakeru', lit: 'pasar la plancha' },
      ko: { t: '다림질하다', rom: 'darimjilhada' },
      zh: { t: '熨衣服', rom: 'yùn yīfu' }
    },
    {
      id: 'pasar-la-aspiradora', nivel: 2, grupo: 'Las tareas de casa',
      es: 'pasar la aspiradora',
      en: 'to vacuum',
      fr: 'passer l\'aspirateur',
      it: 'passare l\'aspirapolvere',
      de: { t: 'staubsaugen', nota: 'Se oyen las dos: ich staubsauge / ich sauge Staub.' },
      ja: { t: '掃除機をかける', lec: 'そうじきをかける', rom: 'sōjiki o kakeru' },
      ko: { t: '청소기를 돌리다', rom: 'cheongsogireul dollida', lit: 'hacer girar la aspiradora' },
      zh: { t: '吸尘', rom: 'xīchén', nota: 'La aspiradora es 吸尘器 (xīchénqì).' }
    },
    {
      id: 'barrer', nivel: 2, grupo: 'Las tareas de casa',
      es: 'barrer',
      en: 'to sweep',
      fr: 'balayer',
      it: 'spazzare',
      de: { t: 'fegen', alt: [{ t: 'kehren', zona: 'sur de Alemania' }] },
      ja: { t: '掃く', lec: 'はく', rom: 'haku' },
      ko: { t: '쓸다', rom: 'sseulda' },
      zh: { t: '扫地', rom: 'sǎodì', lit: 'barrer el suelo' }
    },
    {
      id: 'hacer-la-cama', nivel: 2, grupo: 'Las tareas de casa',
      es: { t: 'hacer la cama', nota: 'Irregular: hago / haces / hace.', formas: [{ e: 'yo', t: 'hago' }, { e: 'tú', t: 'haces' }, { e: 'él', t: 'hace' }] },
      en: 'to make the bed',
      fr: 'faire le lit',
      it: { t: 'rifare il letto', nota: 'Lo más natural es con ri-; fare il letto también se entiende.' },
      de: 'das Bett machen',
      ja: { t: 'ベッドを整える', lec: 'ベッドをととのえる', rom: 'beddo o totonoeru', lit: 'arreglar la cama', nota: 'Con futón, lo que se hace es doblarlo y guardarlo: 布団を畳む (futon o tatamu).' },
      ko: { t: '침대를 정리하다', rom: 'chimdaereul jeongnihada', lit: 'ordenar la cama' },
      zh: { t: '叠被子', rom: 'dié bèizi', lit: 'doblar el edredón', nota: 'Así se «hace la cama» en China: se dobla el edredón.' }
    },
    {
      id: 'sacar-la-basura', nivel: 2, grupo: 'Las tareas de casa',
      es: 'sacar la basura',
      en: { t: 'to take out the trash', alt: [{ t: 'to take out the rubbish', zona: 'Reino Unido' }] },
      fr: { t: 'sortir la poubelle', nota: 'Se saca el cubo (la poubelle), no la basura (les ordures).' },
      it: { t: 'portare fuori la spazzatura', alt: [{ t: 'buttare la spazzatura', nota: 'tirarla al contenedor' }] },
      de: { t: 'den Müll rausbringen', nota: 'Separable: ich bringe den Müll raus. Se separa en varios cubos.' },
      ja: { t: 'ゴミを出す', lec: 'ゴミをだす', rom: 'gomi o dasu', nota: 'Cada tipo de basura sale un día fijo de la semana: hay que seguir el calendario del barrio.' },
      ko: { t: '쓰레기를 버리다', rom: 'sseuregireul beorida', nota: 'La basura general va en bolsas oficiales de pago (종량제 봉투).' },
      zh: { t: '倒垃圾', rom: 'dào lājī' }
    },
    {
      id: 'ordenar-casa', nivel: 2, grupo: 'Las tareas de casa',
      sentido: 'poner las cosas en su sitio',
      es: { t: 'ordenar', alt: [{ t: 'recoger', zona: 'España', nota: 'recoger la habitación' }] },
      en: { t: 'to tidy up', alt: [{ t: 'to clean up', zona: 'EE. UU.' }] },
      fr: 'ranger',
      it: { t: 'mettere in ordine', alt: [{ t: 'riordinare' }] },
      de: { t: 'aufräumen', nota: 'Separable: ich räume mein Zimmer auf.' },
      ja: { t: '片付ける', lec: 'かたづける', rom: 'katazukeru' },
      ko: { t: '정리하다', rom: 'jeongnihada' },
      zh: { t: '收拾', rom: 'shōushi' }
    }
  ]
});
