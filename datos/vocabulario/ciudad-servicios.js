/* Vocabulario · Servicios de la ciudad (A2) */
LINGO.tema('ciudad-servicios', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'Para casi cualquier trámite hace falta cita previa, y quien llega a vivir a un municipio debe empadronarse en el ayuntamiento.',
    en: 'En EE. UU. y Reino Unido no hay registro de vecinos: para demostrar tu dirección sirve una factura o el contrato de alquiler.',
    fr: 'Muchos trámites piden un justificatif de domicile (una factura reciente, por ejemplo) y los papeles tienen fama de interminables: la paperasse.',
    it: 'Para casi todo piden el codice fiscale (número fiscal); la residencia se tramita en el Comune, en la oficina del anagrafe.',
    de: 'Al mudarte tienes dos semanas para registrarte (sich anmelden) en el Bürgeramt; sin ese papel, la Meldebescheinigung, no puedes hacer casi nada.',
    ja: 'Al llegar a vivir hay 14 días para registrarse en el ayuntamiento (市役所 o 区役所): allí anotan tu dirección y te dan de alta en el seguro de salud.',
    ko: 'Los trámites del barrio se hacen en el 주민센터 (centro vecinal), y muchos certificados se sacan en máquinas sin hacer cola.',
    zh: 'Los extranjeros deben registrarse en la comisaría del barrio en las 24 horas siguientes a llegar; si duermes en un hotel, el hotel lo hace por ti.'
  },
  items: [
    /* ---------- Edificios públicos ---------- */
    { ref: 'ayuntamiento', grupo: 'Edificios públicos' },
    {
      id: 'centro-de-salud', nivel: 1, grupo: 'Edificios públicos',
      sentido: 'el lugar del barrio donde te atiende tu médico',
      es: { t: 'el centro de salud', gen: 'm', ej: 'El centro de salud abre a las ocho.', nota: 'Es público y de barrio: ahí está tu médico de cabecera.' },
      en: { t: 'health center', ej: 'The health center opens at eight.', nota: 'Lo más habitual es ir al doctor\'s office; en Reino Unido, la GP surgery.' },
      fr: { t: 'le cabinet médical', gen: 'm', aprox: true, ej: 'Le cabinet médical ouvre à huit heures.', nota: 'La consulta de uno o varios médicos; casi siempre privada pero cubierta por la Seguridad Social.', alt: [{ t: 'la maison de santé', gen: 'f', nota: 'centro con varios profesionales' }] },
      it: { t: 'l\'ambulatorio', gen: 'm', ej: 'L\'ambulatorio apre alle otto.', nota: 'Donde atiende el medico di base; la sanidad pública del territorio es la ASL.' },
      de: { t: 'die Arztpraxis', gen: 'f', pl: 'die Arztpraxen', aprox: true, ej: 'Die Praxis öffnet um acht Uhr.', nota: 'No hay centros de salud públicos: se va a la consulta de un médico (die Praxis) con la tarjeta del seguro.' },
      ja: { t: 'クリニック', rom: 'kurinikku', aprox: true, ej: 'クリニックは八時からです。', ejrom: 'kurinikku wa hachiji kara desu', nota: 'Las clínicas de barrio suelen ser privadas pero entran en el seguro público.', alt: [{ t: '診療所', lec: 'しんりょうじょ', rom: 'shinryōjo' }] },
      ko: { t: '보건소', rom: 'bogeonso', ej: '보건소는 아홉 시에 문을 열어요.', ejrom: 'bogeonsoneun ahop sie muneul yeoreoyo', nota: 'El centro público del distrito: vacunas y chequeos baratos. Para el médico de siempre se va a una clínica privada (의원).' },
      zh: { t: '社区医院', rom: 'shèqū yīyuàn', lit: 'hospital del barrio', ej: '社区医院八点开门。', ejrom: 'shèqū yīyuàn bā diǎn kāimén', alt: [{ t: '社区卫生服务中心', rom: 'shèqū wèishēng fúwù zhōngxīn', nota: 'el nombre oficial' }] }
    },
    { ref: 'correos', grupo: 'Edificios públicos' },
    { ref: 'comisaria', grupo: 'Edificios públicos' },
    { ref: 'biblioteca', grupo: 'Edificios públicos' },
    {
      id: 'polideportivo', nivel: 2, grupo: 'Edificios públicos',
      sentido: 'instalación deportiva municipal',
      es: { t: 'el polideportivo', gen: 'm' },
      en: { t: 'sports center', alt: [{ t: 'rec center', zona: 'EE. UU.' }, { t: 'leisure centre', zona: 'Reino Unido' }] },
      fr: { t: 'le gymnase', gen: 'm', nota: 'El pabellón cubierto; el gimnasio de pesas es la salle de sport.', alt: [{ t: 'le complexe sportif', gen: 'm' }] },
      it: { t: 'il centro sportivo', gen: 'm', alt: [{ t: 'il palazzetto dello sport', gen: 'm', nota: 'el pabellón cubierto' }] },
      de: { t: 'die Sporthalle', gen: 'f', pl: 'die Sporthallen', alt: [{ t: 'das Sportzentrum', gen: 'n', pl: 'die Sportzentren' }] },
      ja: { t: '体育館', lec: 'たいいくかん', rom: 'taiikukan', alt: [{ t: 'スポーツセンター', rom: 'supōtsu sentā' }] },
      ko: { t: '체육관', rom: 'cheyukgwan', alt: [{ t: '체육 센터', rom: 'cheyuk senteo' }] },
      zh: { t: '体育馆', rom: 'tǐyùguǎn', alt: [{ t: '体育中心', rom: 'tǐyù zhōngxīn' }] }
    },
    {
      id: 'objetos-perdidos', nivel: 3, grupo: 'Edificios públicos',
      es: { t: 'la oficina de objetos perdidos', gen: 'f' },
      en: { t: 'lost and found', alt: [{ t: 'lost property office', zona: 'Reino Unido' }] },
      fr: { t: 'le bureau des objets trouvés', gen: 'm', lit: 'oficina de objetos encontrados' },
      it: { t: 'l\'ufficio oggetti smarriti', gen: 'm' },
      de: { t: 'das Fundbüro', gen: 'n', pl: 'die Fundbüros', lit: 'oficina de hallazgos' },
      ja: { t: '遺失物センター', lec: 'いしつぶつセンター', rom: 'ishitsubutsu sentā', nota: 'Es muy normal recuperar lo perdido; lo primero es preguntar en el puesto de policía del barrio (交番).', alt: [{ t: '忘れ物センター', lec: 'わすれものセンター', rom: 'wasuremono sentā', nota: 'el de las estaciones' }] },
      ko: { t: '분실물 센터', rom: 'bunsilmul senteo' },
      zh: { t: '失物招领处', rom: 'shīwù zhāolǐngchù' }
    },
    {
      id: 'multa', nivel: 2, grupo: 'Edificios públicos',
      es: { t: 'la multa', gen: 'f' },
      en: { t: 'fine', alt: [{ t: 'ticket', nota: 'la de tráfico o aparcamiento' }] },
      fr: { t: 'l\'amende', gen: 'f', alt: [{ t: 'la contravention', gen: 'f', nota: 'la de tráfico o aparcamiento' }] },
      it: { t: 'la multa', gen: 'f' },
      de: { t: 'das Bußgeld', gen: 'n', pl: 'die Bußgelder', alt: [{ t: 'der Strafzettel', gen: 'm', pl: 'die Strafzettel', nota: 'el papel de la multa de aparcamiento' }] },
      ja: { t: '罰金', lec: 'ばっきん', rom: 'bakkin', nota: 'La de tráfico leve es 反則金 (hansokukin).' },
      ko: { t: '벌금', rom: 'beolgeum', nota: 'Las de tráfico o aparcamiento suelen ser 과태료 (gwataeryo).' },
      zh: { t: '罚款', rom: 'fákuǎn' }
    },
    {
      id: 'denuncia', nivel: 2, grupo: 'Edificios públicos',
      sentido: 'la que se pone en la policía',
      es: { t: 'la denuncia', gen: 'f', nota: 'Se pone en la comisaría, por ejemplo por un robo: poner una denuncia.' },
      en: { t: 'police report', nota: 'Ponerla: to file a police report.' },
      fr: { t: 'la plainte', gen: 'f', nota: 'Ponerla: porter plainte.' },
      it: { t: 'la denuncia', gen: 'f', nota: 'Ponerla: fare denuncia o, más formal, sporgere denuncia.' },
      de: { t: 'die Anzeige', gen: 'f', pl: 'die Anzeigen', nota: 'Ponerla: Anzeige erstatten. Ojo: Anzeige es también un anuncio.' },
      ja: { t: '被害届', lec: 'ひがいとどけ', rom: 'higai todoke', lit: 'declaración de daños', nota: 'Por un objeto perdido basta el 遺失届 en el 交番.' },
      ko: { t: '신고', rom: 'singo', nota: 'Denunciar a la policía: 경찰에 신고하다.' },
      zh: { t: '报警', rom: 'bàojǐng', lit: 'avisar a la policía', aprox: true, nota: 'Es avisar a la policía; para denunciar formalmente un delito se usa 报案.' }
    },

    /* ---------- Trámites ---------- */
    {
      id: 'tramite', nivel: 1, grupo: 'Trámites',
      es: { t: 'el trámite', gen: 'm', ej: 'El trámite es muy complicado.', alt: [{ t: 'el papeleo', gen: 'm', reg: 'informal', nota: 'todos los papeles, con queja' }] },
      en: { t: 'paperwork', aprox: true, ej: 'The paperwork is really complicated.', nota: 'No hay palabra exacta: se dice paperwork o se nombra lo que haces (renew my passport).' },
      fr: { t: 'la démarche', gen: 'f', ej: 'Les démarches sont très compliquées.', nota: 'Casi siempre en plural: les démarches administratives.' },
      it: { t: 'la pratica', gen: 'f', ej: 'La pratica è molto complicata.', nota: 'Hacer un trámite: sbrigare una pratica.' },
      de: { t: 'die Formalität', gen: 'f', pl: 'die Formalitäten', ej: 'Die Formalitäten sind sehr kompliziert.', nota: 'Casi siempre en plural. Coloquial: der Papierkram, el papeleo.' },
      ja: { t: '手続き', lec: 'てつづき', rom: 'tetsuzuki', ej: '手続きがとても複雑です。', ejrom: 'tetsuzuki ga totemo fukuzatsu desu' },
      ko: { t: '절차', rom: 'jeolcha', ej: '절차가 아주 복잡해요.', ejrom: 'jeolchaga aju bokjapaeyo' },
      zh: { t: '手续', rom: 'shǒuxù', ej: '手续很复杂。', ejrom: 'shǒuxù hěn fùzá', nota: 'Hacer un trámite: 办手续 (bàn shǒuxù).' }
    },
    {
      id: 'cita-previa', nivel: 1, grupo: 'Trámites',
      sentido: 'la que se pide antes de ir a una oficina',
      es: { t: 'la cita previa', gen: 'f', ej: 'Sin cita previa no te atienden.', nota: 'Se pide por internet o por teléfono para casi todo.' },
      en: { t: 'appointment', ej: 'They won\'t see you without an appointment.' },
      fr: { t: 'le rendez-vous', gen: 'm', ej: 'Il faut prendre rendez-vous.', nota: 'Pedir cita: prendre rendez-vous. Plural invariable.' },
      it: { t: 'l\'appuntamento', gen: 'm', ej: 'Bisogna prendere appuntamento.' },
      de: { t: 'der Termin', gen: 'm', pl: 'die Termine', ej: 'Ohne Termin geht hier gar nichts.', nota: 'En las grandes ciudades, conseguir uno en el Bürgeramt puede tardar semanas.' },
      ja: { t: '予約', lec: 'よやく', rom: 'yoyaku', ej: '予約がないと受け付けてもらえません。', ejrom: 'yoyaku ga nai to uketsukete moraemasen', nota: 'Muchas oficinas públicas atienden sin cita, por número (整理券).' },
      ko: { t: '예약', rom: 'yeyak', ej: '예약 없이는 안 돼요.', ejrom: 'yeyak eopsineun an dwaeyo' },
      zh: { t: '预约', rom: 'yùyuē', ej: '没有预约不能办理。', ejrom: 'méiyǒu yùyuē bù néng bànlǐ', nota: 'Muchas citas se piden desde el móvil, en apps oficiales.' }
    },
    {
      id: 'formulario', nivel: 1, grupo: 'Trámites',
      es: { t: 'el formulario', gen: 'm', ej: 'Rellene este formulario, por favor.' },
      en: { t: 'form', ej: 'Please fill out this form.' },
      fr: { t: 'le formulaire', gen: 'm', ej: 'Remplissez ce formulaire, s\'il vous plaît.' },
      it: { t: 'il modulo', gen: 'm', ej: 'Compili questo modulo, per favore.' },
      de: { t: 'das Formular', gen: 'n', pl: 'die Formulare', ej: 'Füllen Sie bitte dieses Formular aus.' },
      ja: { t: '用紙', lec: 'ようし', rom: 'yōshi', ej: 'この用紙に記入してください。', ejrom: 'kono yōshi ni kinyū shite kudasai', nota: 'Según el trámite: 申請書 (solicitud), 申込書 (inscripción).' },
      ko: { t: '신청서', rom: 'sincheongseo', lit: 'escrito de solicitud', ej: '이 신청서를 작성해 주세요.', ejrom: 'i sincheongseoreul jakseonghae juseyo', nota: 'Formulario en general: 양식 (yangsik).' },
      zh: { t: '表格', rom: 'biǎogé', ej: '请填一下这张表。', ejrom: 'qǐng tián yíxià zhè zhāng biǎo', nota: 'En la conversación basta con 表.' }
    },
    {
      id: 'rellenar', nivel: 1, grupo: 'Trámites',
      sentido: 'escribir los datos en un formulario',
      es: { t: 'rellenar', ej: 'Tengo que rellenar muchos papeles.', alt: [{ t: 'llenar', zona: 'Latinoamérica' }] },
      en: { t: 'to fill out', ej: 'I have to fill out lots of forms.', alt: [{ t: 'to fill in', zona: 'Reino Unido' }] },
      fr: { t: 'remplir', ej: 'Je dois remplir beaucoup de papiers.' },
      it: { t: 'compilare', ej: 'Devo compilare tanti moduli.' },
      de: { t: 'ausfüllen', ej: 'Ich muss viele Formulare ausfüllen.', nota: 'Separable: ich fülle das Formular aus.' },
      ja: { t: '記入する', lec: 'きにゅうする', rom: 'kinyū suru', ej: 'たくさんの書類に記入しなければなりません。', ejrom: 'takusan no shorui ni kinyū shinakereba narimasen' },
      ko: { t: '작성하다', rom: 'jakseonghada', ej: '서류를 많이 작성해야 해요.', ejrom: 'seoryureul mani jakseonghaeya haeyo' },
      zh: { t: '填', rom: 'tián', ej: '我要填很多表。', ejrom: 'wǒ yào tián hěn duō biǎo', alt: [{ t: '填写', rom: 'tiánxiě', nota: 'más formal, el de las instrucciones' }] }
    },
    {
      id: 'empadronarse', nivel: 2, grupo: 'Trámites',
      sentido: 'registrar en el ayuntamiento dónde vives',
      es: { t: 'empadronarse', nota: 'Inscribirse en el padrón municipal; hace falta, por ejemplo, para la tarjeta sanitaria o el colegio.' },
      en: { t: 'to register your address', aprox: true, nota: 'En EE. UU. y Reino Unido no existe este registro.' },
      fr: { t: 's\'inscrire à la mairie', aprox: true, nota: 'No hay un registro obligatorio de vecinos como el padrón.' },
      it: { t: 'prendere la residenza', alt: [{ t: 'iscriversi all\'anagrafe', nota: 'el registro de vecinos del Comune' }] },
      de: { t: 'sich anmelden', nota: 'Separable: ich melde mich an. Darse de baja al irte: sich abmelden.' },
      ja: { t: '住民登録をする', lec: 'じゅうみんとうろくをする', rom: 'jūmin tōroku o suru', alt: [{ t: '転入届を出す', lec: 'てんにゅうとどけをだす', rom: 'tennyū todoke o dasu', nota: 'presentar el aviso de llegada' }] },
      ko: { t: '전입신고를 하다', rom: 'jeonipsingoreul hada', lit: 'declarar la llegada' },
      zh: { t: '办理住宿登记', rom: 'bànlǐ zhùsù dēngjì', lit: 'hacer el registro de alojamiento', aprox: true, nota: 'Lo que hacen los extranjeros en la comisaría. Los chinos tienen su propio registro, el 户口 (hùkǒu).' }
    },
    {
      id: 'permiso-de-residencia', nivel: 2, grupo: 'Trámites',
      es: { t: 'el permiso de residencia', gen: 'm', alt: [{ t: 'la tarjeta de residencia', gen: 'f', nota: 'el documento' }] },
      en: 'residence permit',
      fr: { t: 'le titre de séjour', gen: 'm', alt: [{ t: 'la carte de séjour', gen: 'f', nota: 'el documento' }] },
      it: { t: 'il permesso di soggiorno', gen: 'm' },
      de: { t: 'die Aufenthaltserlaubnis', gen: 'f', pl: 'die Aufenthaltserlaubnisse' },
      ja: { t: '在留カード', lec: 'ざいりゅうカード', rom: 'zairyū kādo', lit: 'tarjeta de residencia', nota: 'La tarjeta que llevan los residentes extranjeros; el permiso en sí es el 在留資格.' },
      ko: { t: '외국인 등록증', rom: 'oegugin deungnokjeung', lit: 'tarjeta de registro de extranjero' },
      zh: { t: '居留许可', rom: 'jūliú xǔkě', alt: [{ t: '居留证', rom: 'jūliúzhèng', nota: 'el documento' }] }
    },
    {
      id: 'ventanilla', nivel: 2, grupo: 'Trámites',
      sentido: 'donde te atienden en una oficina',
      es: { t: 'la ventanilla', gen: 'f' },
      en: { t: 'window', alt: [{ t: 'counter' }] },
      fr: { t: 'le guichet', gen: 'm' },
      it: { t: 'lo sportello', gen: 'm' },
      de: { t: 'der Schalter', gen: 'm', pl: 'die Schalter' },
      ja: { t: '窓口', lec: 'まどぐち', rom: 'madoguchi', lit: 'boca de ventana' },
      ko: { t: '창구', rom: 'changgu' },
      zh: { t: '窗口', rom: 'chuāngkǒu' }
    },

    /* ---------- En correos ---------- */
    {
      id: 'sello', nivel: 1, grupo: 'En correos',
      sentido: 'el de las cartas',
      es: { t: 'el sello', gen: 'm', ej: 'Tres sellos, por favor.', alt: [{ t: 'la estampilla', gen: 'f', zona: 'Latinoamérica' }] },
      en: { t: 'stamp', ej: 'Three stamps, please.' },
      fr: { t: 'le timbre', gen: 'm', ej: 'Trois timbres, s\'il vous plaît.' },
      it: { t: 'il francobollo', gen: 'm', ej: 'Tre francobolli, per favore.' },
      de: { t: 'die Briefmarke', gen: 'f', pl: 'die Briefmarken', ej: 'Drei Briefmarken, bitte.' },
      ja: { t: '切手', lec: 'きって', rom: 'kitte', ej: '切手を三枚ください。', ejrom: 'kitte o sanmai kudasai', nota: 'También se venden en las tiendas de conveniencia.' },
      ko: { t: '우표', rom: 'upyo', ej: '우표 세 장 주세요.', ejrom: 'upyo se jang juseyo' },
      zh: { t: '邮票', rom: 'yóupiào', ej: '我要买三张邮票。', ejrom: 'wǒ yào mǎi sān zhāng yóupiào' }
    },
    {
      id: 'carta-correo', nivel: 1, grupo: 'En correos',
      sentido: 'la que se envía por correo',
      es: { t: 'la carta', gen: 'f', ej: 'Quiero enviar esta carta a Japón.' },
      en: { t: 'letter', ej: 'I\'d like to send this letter to Japan.' },
      fr: { t: 'la lettre', gen: 'f', ej: 'Je voudrais envoyer cette lettre au Japon.' },
      it: { t: 'la lettera', gen: 'f', ej: 'Vorrei spedire questa lettera in Giappone.' },
      de: { t: 'der Brief', gen: 'm', pl: 'die Briefe', ej: 'Ich möchte diesen Brief nach Japan schicken.' },
      ja: { t: '手紙', lec: 'てがみ', rom: 'tegami', ej: 'この手紙をスペインに送りたいです。', ejrom: 'kono tegami o supein ni okuritai desu', nota: 'Ojo si sabes chino: allí 手纸 es papel higiénico.' },
      ko: { t: '편지', rom: 'pyeonji', ej: '이 편지를 스페인에 보내고 싶어요.', ejrom: 'i pyeonjireul seupeine bonaego sipeoyo' },
      zh: { t: '信', rom: 'xìn', ej: '我想把这封信寄到西班牙。', ejrom: 'wǒ xiǎng bǎ zhè fēng xìn jì dào Xībānyá', nota: 'Se cuenta con 封: 一封信, una carta.' }
    },
    { ref: 'paquete-postal', grupo: 'En correos' },
    {
      id: 'buzon', nivel: 2, grupo: 'En correos',
      sentido: 'donde se echan o se reciben las cartas',
      es: { t: 'el buzón', gen: 'm' },
      en: { t: 'mailbox', alt: [{ t: 'postbox', zona: 'Reino Unido', nota: 'el de la calle' }] },
      fr: { t: 'la boîte aux lettres', gen: 'f' },
      it: { t: 'la cassetta delle lettere', gen: 'f', alt: [{ t: 'la buca delle lettere', gen: 'f', nota: 'la ranura o el buzón de la calle' }] },
      de: { t: 'der Briefkasten', gen: 'm', pl: 'die Briefkästen' },
      ja: { t: 'ポスト', rom: 'posuto', nota: 'El de la calle, rojo; el de casa también se llama ポスト o 郵便受け.' },
      ko: { t: '우체통', rom: 'ucheotong', nota: 'El de la calle, rojo; el de casa es 우편함 (upyeonham).' },
      zh: { t: '邮筒', rom: 'yóutǒng', nota: 'El de la calle.', alt: [{ t: '信箱', rom: 'xìnxiāng', nota: 'el de casa' }] }
    },
    {
      id: 'carta-certificada', nivel: 3, grupo: 'En correos',
      es: { t: 'la carta certificada', gen: 'f' },
      en: { t: 'certified mail', alt: [{ t: 'registered post', zona: 'Reino Unido' }] },
      fr: { t: 'la lettre recommandée', gen: 'f', nota: 'Con acuse de recibo: avec accusé de réception.' },
      it: { t: 'la raccomandata', gen: 'f' },
      de: { t: 'das Einschreiben', gen: 'n', pl: 'die Einschreiben' },
      ja: { t: '書留', lec: 'かきとめ', rom: 'kakitome' },
      ko: { t: '등기 우편', rom: 'deunggi upyeon', nota: 'En la conversación basta con 등기.' },
      zh: { t: '挂号信', rom: 'guàhàoxìn' }
    }
  ]
});
