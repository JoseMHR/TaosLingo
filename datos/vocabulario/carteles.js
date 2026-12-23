/* Vocabulario · Carteles y señales */
LINGO.tema('carteles', {
  claves: {
    ja: 'Los carteles de puerta recortan el verbo a un solo kanji: 押 (empuja) y 引 (tira); y 中 al final de una palabra significa «en curso»: 営業中, 使用中, 故障中.',
    ko: 'Las instrucciones amables acaban en -세요 (미세요, 당기세요), mientras que las prohibiciones usan el sustantivo + 금지 (출입 금지).',
    zh: 'En la vida real estos carteles no se romanizan: reconocer 入口, 出口, 男, 女, 推 y 拉 ahorra errores inmediatos.',
    de: 'Los carteles alemanes suelen ser infinitivos o frases nominales: Drücken, Ziehen, Zutritt verboten; no esperes siempre una palabra única.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'empuje', nivel: 1, grupo: 'Puertas y accesos',
      es: { t: 'Empuje', ej: 'En esta puerta pone «Empuje».' },
      en: { t: 'Push', ej: 'This door says "Push".' },
      fr: { t: 'Poussez', ej: 'Il est écrit « Poussez » sur la porte.' },
      it: { t: 'Spingere', ej: 'Sulla porta c\'è scritto «Spingere».' },
      de: { t: 'Drücken', ej: 'An der Tür steht „Drücken“.' },
      ja: { t: '押', lec: 'おす', rom: 'osu', ej: 'ドアに「押」と書いてあります。', ejrom: 'doa ni "osu" to kaite arimasu', nota: 'El cartel usa solo el kanji; el verbo completo es 押す (osu).', alt: [{ t: '押す', lec: 'おす', rom: 'osu', nota: 'también frecuente en pegatinas de puerta' }] },
      ko: { t: '미세요', rom: 'miseyo', lit: 'empuje, por favor', ej: '문에 "미세요"라고 쓰여 있어요.', ejrom: 'mune "miseyo"rago sseuyeo isseoyo', nota: 'Viene de 밀다 (empujar); la ㄹ se pierde en esta forma cortés.', alt: [{ t: '밈', rom: 'mim', nota: 'forma nominal corta en placas pequeñas' }] },
      zh: { t: '推', rom: 'tuī', ej: '门上写着“推”。', ejrom: 'mén shàng xiězhe "tuī"' }
    },
    {
      id: 'tire', nivel: 1, grupo: 'Puertas y accesos',
      es: { t: 'Tire', ej: 'Aquí pone «Tire», no «Empuje».' },
      en: { t: 'Pull', ej: 'It says "Pull", not "Push".' },
      fr: { t: 'Tirez', ej: 'C\'est écrit « Tirez », pas « Poussez ».' },
      it: { t: 'Tirare', ej: 'C\'è scritto «Tirare», non «Spingere».' },
      de: { t: 'Ziehen', ej: 'Hier steht „Ziehen“, nicht „Drücken“.' },
      ja: { t: '引', lec: 'ひく', rom: 'hiku', ej: 'このドアは「引」です。', ejrom: 'kono doa wa "hiku" desu', nota: 'El cartel usa solo el kanji; el verbo completo es 引く (hiku).', alt: [{ t: '引く', lec: 'ひく', rom: 'hiku', nota: 'también frecuente en pegatinas de puerta' }] },
      ko: { t: '당기세요', rom: 'danggiseyo', lit: 'tire, por favor', ej: '"당기세요"라고 쓰여 있어요.', ejrom: '"danggiseyo"rago sseuyeo isseoyo', alt: [{ t: '당김', rom: 'danggim', nota: 'forma nominal corta en placas pequeñas' }] },
      zh: { t: '拉', rom: 'lā', ej: '门上写的是“拉”。', ejrom: 'mén shàng xiě de shì "lā"' }
    },
    {
      id: 'entrada-cartel', nivel: 1, grupo: 'Puertas y accesos', sentido: 'el cartel de Entrada',
      es: { t: 'Entrada', ej: 'La entrada está a la izquierda.' },
      en: { t: 'Entrance', ej: 'The entrance is on the left.' },
      fr: { t: 'Entrée', ej: 'L\'entrée est à gauche.' },
      it: { t: 'Ingresso', ej: 'L\'ingresso è a sinistra.', alt: [{ t: 'Entrata', nota: 'también se ve, menos en carteles' }] },
      de: { t: 'Eingang', ej: 'Der Eingang ist links.' },
      ja: { t: '入口', lec: 'いりぐち', rom: 'iriguchi', ej: '入口は左です。', ejrom: 'iriguchi wa hidari desu', alt: [{ t: '入り口', lec: 'いりぐち', rom: 'iriguchi', nota: 'misma palabra, con り visible en hiragana' }] },
      ko: { t: '입구', rom: 'ipgu', ej: '입구는 왼쪽에 있어요.', ejrom: 'ipguneun oenjjoge isseoyo' },
      zh: { t: '入口', rom: 'rùkǒu', lit: 'boca de entrar', ej: '入口在左边。', ejrom: 'rùkǒu zài zuǒbian' }
    },
    {
      id: 'salida-cartel', nivel: 1, grupo: 'Puertas y accesos', sentido: 'el cartel de Salida',
      es: { t: 'Salida', ej: 'La salida está a la derecha.' },
      en: { t: 'Exit', ej: 'The exit is on the right.' },
      fr: { t: 'Sortie', ej: 'La sortie est à droite.' },
      it: { t: 'Uscita', ej: 'L\'uscita è a destra.' },
      de: { t: 'Ausgang', ej: 'Der Ausgang ist rechts.' },
      ja: { t: '出口', lec: 'でぐち', rom: 'deguchi', ej: '出口は右です。', ejrom: 'deguchi wa migi desu' },
      ko: { t: '출구', rom: 'chulgu', ej: '출구는 오른쪽에 있어요.', ejrom: 'chulguneun oreunjjoge isseoyo' },
      zh: { t: '出口', rom: 'chūkǒu', lit: 'boca de salir', ej: '出口在右边。', ejrom: 'chūkǒu zài yòubian' }
    },
    {
      id: 'salida-de-emergencia', nivel: 1, grupo: 'Puertas y accesos',
      es: { t: 'Salida de emergencia', ej: 'La salida de emergencia está al fondo.' },
      en: { t: 'Emergency exit', ej: 'The emergency exit is at the back.' },
      fr: { t: 'Sortie de secours', ej: 'La sortie de secours est au fond.' },
      it: { t: 'Uscita di emergenza', ej: 'L\'uscita di emergenza è in fondo.' },
      de: { t: 'Notausgang', ej: 'Der Notausgang ist hinten.' },
      ja: { t: '非常口', lec: 'ひじょうぐち', rom: 'hijōguchi', lit: 'boca de emergencia', ej: '非常口はあちらです。', ejrom: 'hijōguchi wa achira desu' },
      ko: { t: '비상구', rom: 'bisanggu', lit: 'boca de emergencia', ej: '비상구는 저쪽에 있어요.', ejrom: 'bisangguneun jeojjoge isseoyo' },
      zh: { t: '紧急出口', rom: 'jǐnjí chūkǒu', lit: 'salida urgente', ej: '紧急出口在那边。', ejrom: 'jǐnjí chūkǒu zài nàbian', alt: [{ t: '安全出口', rom: 'ānquán chūkǒu', nota: 'muy habitual en la señalización verde de evacuación' }] }
    },
    {
      id: 'prohibido-el-paso', nivel: 1, grupo: 'Puertas y accesos',
      es: { t: 'Prohibido el paso', ej: 'Ahí pone «Prohibido el paso».' },
      en: { t: 'No entry', ej: 'That door says "No entry".', alt: [{ t: 'Authorized personnel only', nota: 'cuando solo puede pasar el personal' }] },
      fr: { t: 'Accès interdit', ej: 'La porte indique « Accès interdit ».', alt: [{ t: 'Entrée interdite', nota: 'también muy visible' }] },
      it: { t: 'Vietato l\'accesso', ej: 'Lì c\'è scritto «Vietato l\'accesso».', alt: [{ t: 'Vietato l\'ingresso', nota: 'prohibida la entrada' }] },
      de: { t: 'Zutritt verboten', ej: 'Da steht „Zutritt verboten“.', alt: [{ t: 'Kein Zutritt', nota: 'más corto' }] },
      ja: { t: '立入禁止', lec: 'たちいりきんし', rom: 'tachiiri kinshi', lit: 'prohibido entrar', ej: 'ここは立入禁止です。', ejrom: 'koko wa tachiiri kinshi desu', nota: 'También se escribe 立ち入り禁止. Si es para vehículos suele ser 進入禁止 (shinnyū kinshi).' },
      ko: { t: '출입 금지', rom: 'churip geumji', lit: 'entrada y salida prohibidas', ej: '여기는 출입 금지예요.', ejrom: 'yeogineun churip geumjiyeyo' },
      zh: { t: '禁止入内', rom: 'jìnzhǐ rùnèi', lit: 'prohibido entrar', ej: '这里禁止入内。', ejrom: 'zhèlǐ jìnzhǐ rùnèi', alt: [{ t: '闲人免进', rom: 'xiánrén miǎn jìn', nota: 'solo personal autorizado, literalmente «los ajenos se abstengan de entrar»' }] }
    },
    {
      id: 'aseos', nivel: 1, grupo: 'Servicios',
      es: { t: 'Aseos', ej: '¿Dónde están los aseos?', alt: [{ t: 'Servicios', nota: 'cartel habitual en bares y restaurantes' }, { t: 'Baños', zona: 'Latinoamérica' }] },
      en: { t: 'Restrooms', zona: 'EE. UU.', ej: 'Where are the restrooms?', alt: [{ t: 'Toilets', zona: 'Reino Unido' }] },
      fr: { t: 'Toilettes', ej: 'Où sont les toilettes ?' },
      it: { t: 'Servizi igienici', ej: 'Dove sono i servizi igienici?', alt: [{ t: 'Toilette', nota: 'cartel frecuente y más corto' }, { t: 'WC', nota: 'también usado' }] },
      de: { t: 'Toiletten', ej: 'Wo sind die Toiletten?', alt: [{ t: 'WC', nota: 'muy habitual' }] },
      ja: { t: 'お手洗い', lec: 'おてあらい', rom: 'otearai', lit: 'lugar de lavarse las manos', ej: 'お手洗いはどこですか。', ejrom: 'otearai wa doko desu ka', nota: 'Es el cartel cortés clásico; トイレ es lo que más se dice y también se ve mucho.', alt: [{ t: 'トイレ', rom: 'toire' }, { t: '化粧室', lec: 'けしょうしつ', rom: 'keshōshitsu', nota: 'elegante, sobre todo en grandes almacenes' }] },
      ko: { t: '화장실', rom: 'hwajangsil', lit: 'cuarto de arreglarse', ej: '화장실이 어디예요?', ejrom: 'hwajangsiri eodiyeyo' },
      zh: { t: '洗手间', rom: 'xǐshǒujiān', lit: 'cuarto de lavarse las manos', ej: '洗手间在哪里？', ejrom: 'xǐshǒujiān zài nǎlǐ', alt: [{ t: '卫生间', rom: 'wèishēngjiān', nota: 'también muy habitual' }, { t: '厕所', rom: 'cèsuǒ', nota: 'directo, más parecido a váter/servicio' }] }
    },
    {
      id: 'caballeros', nivel: 1, grupo: 'Servicios',
      es: { t: 'Caballeros', ej: 'El aseo de caballeros está arriba.', alt: [{ t: 'Hombres', nota: 'también habitual' }] },
      en: { t: 'Men', ej: 'The men\'s room is upstairs.' },
      fr: { t: 'Hommes', ej: 'Les toilettes pour hommes sont en haut.' },
      it: { t: 'Signori', ej: 'Il bagno dei signori è di sopra.', alt: [{ t: 'Uomini', nota: 'más directo y habitual en señalética moderna' }] },
      de: { t: 'Herren', ej: 'Die Herrentoilette ist oben.' },
      ja: { t: '男', lec: 'おとこ', rom: 'otoko', ej: '「男」と書いてある方です。', ejrom: '"otoko" to kaite aru hō desu', nota: 'Clave visual: un solo carácter. En aguas termales suele ir sobre cortina azul, pero comprueba siempre el kanji porque los lados pueden cambiar.' },
      ko: { t: '남', rom: 'nam', ej: '"남"이라고 쓰인 쪽이에요.', ejrom: '"nam"irago sseuin jjogieyo', nota: 'Carácter suelto de origen hanja; también verás 남자.', alt: [{ t: '남자', rom: 'namja', nota: 'hombres, forma completa' }] },
      zh: { t: '男', rom: 'nán', ej: '男厕所在楼上。', ejrom: 'náncèsuǒ zài lóushàng', nota: 'Un solo carácter; el cartel completo puede ser 男厕所 o 男洗手间.', alt: [{ t: '男厕所', rom: 'náncèsuǒ', nota: 'aseo de hombres' }] }
    },
    {
      id: 'senoras', nivel: 1, grupo: 'Servicios',
      es: { t: 'Señoras', ej: 'El aseo de señoras está al fondo.', alt: [{ t: 'Mujeres', nota: 'también habitual' }] },
      en: { t: 'Women', ej: 'The women\'s room is at the back.' },
      fr: { t: 'Femmes', ej: 'Les toilettes pour femmes sont au fond.' },
      it: { t: 'Signore', ej: 'Il bagno delle signore è in fondo.', alt: [{ t: 'Donne', nota: 'más directo y habitual en señalética moderna' }] },
      de: { t: 'Damen', ej: 'Die Damentoilette ist hinten.' },
      ja: { t: '女', lec: 'おんな', rom: 'onna', ej: '「女」と書いてある方です。', ejrom: '"onna" to kaite aru hō desu', nota: 'Clave visual: un solo carácter. En aguas termales suele ir sobre cortina roja, pero comprueba el kanji.' },
      ko: { t: '여', rom: 'yeo', ej: '"여"라고 쓰인 쪽이에요.', ejrom: '"yeo"rago sseuin jjogieyo', nota: 'Carácter suelto de origen hanja; también verás 여자.', alt: [{ t: '여자', rom: 'yeoja', nota: 'mujeres, forma completa' }] },
      zh: { t: '女', rom: 'nǚ', ej: '女厕所在里面。', ejrom: 'nǚcèsuǒ zài lǐmiàn', nota: 'Un solo carácter; el cartel completo puede ser 女厕所 o 女洗手间.', alt: [{ t: '女厕所', rom: 'nǚcèsuǒ', nota: 'aseo de mujeres' }] }
    },
    {
      id: 'libre-cartel', nivel: 1, grupo: 'Servicios', sentido: 'cartel de libre en baños o cabinas',
      es: { t: 'Libre', ej: 'El cartel pone «Libre»: puedes pasar.' },
      en: { t: 'Vacant', ej: 'The sign says "Vacant", go ahead.' },
      fr: { t: 'Libre', ej: 'C\'est marqué « Libre », tu peux entrer.' },
      it: { t: 'Libero', ej: 'C\'è scritto «Libero», puoi entrare.' },
      de: { t: 'Frei', ej: 'Da steht „Frei“, du kannst reingehen.' },
      ja: { t: '空き', lec: 'あき', rom: 'aki', lit: 'vacío', ej: '「空き」なので、入れます。', ejrom: '"aki" na node, hairemasu', nota: 'En cerraduras y paneles pequeños. Muchas veces el verde no lleva texto y solo el rojo dice 使用中.' },
      ko: { t: '비어 있음', rom: 'bieo isseum', lit: 'está vacío', ej: '"비어 있음"이라서 들어가도 돼요.', ejrom: '"bieo isseum"iraseo deureogado dwaeyo', alt: [{ t: '비었음', rom: 'bieosseum', nota: 'versión más corta en indicadores pequeños' }] },
      zh: { t: '无人', rom: 'wúrén', lit: 'sin persona', ej: '上面显示“无人”，可以进去。', ejrom: 'shàngmiàn xiǎnshì "wúrén", kěyǐ jìnqù', nota: 'En cerraduras de baño; el rojo suele decir 有人.', alt: [{ t: '未使用', rom: 'wèishǐyòng', nota: 'no usado, más formal' }] }
    },
    {
      id: 'ocupado-cartel', nivel: 1, grupo: 'Servicios', sentido: 'cartel de ocupado en baños o cabinas',
      es: { t: 'Ocupado', ej: 'El baño está ocupado.' },
      en: { t: 'Occupied', ej: 'The toilet is occupied right now.' },
      fr: { t: 'Occupé', ej: 'C\'est occupé, il faut attendre.' },
      it: { t: 'Occupato', ej: 'Il bagno è occupato.' },
      de: { t: 'Besetzt', ej: 'Die Toilette ist besetzt.' },
      ja: { t: '使用中', lec: 'しようちゅう', rom: 'shiyōchū', lit: 'en uso', ej: 'トイレは今使用中です。', ejrom: 'toire wa ima shiyōchū desu', nota: 'El 中 final es la pista: algo está en curso ahora mismo.' },
      ko: { t: '사용 중', rom: 'sayong jung', lit: 'en uso', ej: '화장실이 지금 사용 중이에요.', ejrom: 'hwajangsiri jigeum sayong jungieyo' },
      zh: { t: '有人', rom: 'yǒurén', lit: 'hay persona', ej: '厕所里有人。', ejrom: 'cèsuǒ lǐ yǒurén', alt: [{ t: '使用中', rom: 'shǐyòng zhōng', nota: 'en uso, más formal o mecánico' }] }
    },
    {
      id: 'prohibido-fumar', nivel: 1, grupo: 'Servicios',
      es: { t: 'Prohibido fumar', ej: 'Aquí está prohibido fumar.' },
      en: { t: 'No smoking', ej: 'This is a no smoking area.' },
      fr: { t: 'Défense de fumer', ej: 'Regarde le panneau : « Défense de fumer ».', alt: [{ t: 'Interdit de fumer', nota: 'formulación más directa, también frecuente' }] },
      it: { t: 'Vietato fumare', ej: 'Qui è vietato fumare.' },
      de: { t: 'Rauchen verboten', ej: 'Hier ist Rauchen verboten.', alt: [{ t: 'Nichtraucher', nota: 'zona o local de no fumadores, no la prohibición en sí' }] },
      ja: { t: '禁煙', lec: 'きんえん', rom: 'kin\'en', lit: 'prohibido fumar', ej: 'この店は禁煙です。', ejrom: 'kono mise wa kin\'en desu', nota: 'No confundir con 分煙 (bun\'en), separación de zonas para fumadores.' },
      ko: { t: '금연', rom: 'geumyeon', lit: 'prohibido fumar', ej: '이 건물은 금연이에요.', ejrom: 'i geonmureun geumyeonieyo' },
      zh: { t: '禁止吸烟', rom: 'jìnzhǐ xīyān', lit: 'prohibido aspirar tabaco', ej: '车站里禁止吸烟。', ejrom: 'chēzhàn lǐ jìnzhǐ xīyān' }
    },
    {
      id: 'abierto-cartel', nivel: 1, grupo: 'Tiendas y máquinas', sentido: 'cartel de abierto',
      es: { t: 'Abierto', ej: 'El bar está abierto hasta medianoche.' },
      en: { t: 'Open', ej: 'The café is open until midnight.' },
      fr: { t: 'Ouvert', ej: 'Le café est ouvert jusqu\'à minuit.' },
      it: { t: 'Aperto', ej: 'Il bar è aperto fino a mezzanotte.' },
      de: { t: 'Geöffnet', ej: 'Das Café ist bis Mitternacht geöffnet.' },
      ja: { t: '営業中', lec: 'えいぎょうちゅう', rom: 'eigyōchū', lit: 'en actividad comercial', ej: 'あの店は今、営業中です。', ejrom: 'ano mise wa ima, eigyōchū desu', nota: 'Es el cartel real de la puerta; OPEN, en inglés, también se ve mucho.' },
      ko: { t: '영업 중', rom: 'yeongeop jung', lit: 'en actividad comercial', ej: '저 가게는 지금 영업 중이에요.', ejrom: 'jeo gageneun jigeum yeongeop jungieyo' },
      zh: { t: '营业中', rom: 'yíngyè zhōng', lit: 'en actividad comercial', ej: '门口写着“营业中”。', ejrom: 'ménkǒu xiězhe "yíngyè zhōng"' }
    },
    {
      id: 'cerrado-cartel', nivel: 1, grupo: 'Tiendas y máquinas', sentido: 'cartel de cerrado',
      es: { t: 'Cerrado', ej: 'El museo está cerrado los lunes.' },
      en: { t: 'Closed', ej: 'The museum is closed on Mondays.' },
      fr: { t: 'Fermé', ej: 'Le musée est fermé le lundi.' },
      it: { t: 'Chiuso', ej: 'Il museo è chiuso il lunedì.' },
      de: { t: 'Geschlossen', ej: 'Das Museum ist montags geschlossen.' },
      ja: { t: '準備中', lec: 'じゅんびちゅう', rom: 'junbichū', lit: 'en preparación', ej: '準備中なので、まだ入れません。', ejrom: 'junbichū na node, mada hairemasen', nota: 'En muchas puertas el reverso de 営業中 no dice «cerrado» sino 準備中, aunque para el visitante equivale a que no puede entrar.', alt: [{ t: '閉店', lec: 'へいてん', rom: 'heiten', nota: 'cerrado, más literal' }] },
      ko: { t: '준비 중', rom: 'junbi jung', lit: 'en preparación', ej: '지금은 준비 중이라서 못 들어가요.', ejrom: 'jigeumeun junbi jungiraseo mot deureogayo', nota: 'Como en Japón, muchos carteles reversibles no dicen «cerrado» sino «en preparación».', alt: [{ t: '영업 종료', rom: 'yeongeop jongnyo', nota: 'fin del horario comercial' }] },
      zh: { t: '休息中', rom: 'xiūxi zhōng', lit: 'descansando ahora', ej: '门上挂着“休息中”。', ejrom: 'mén shàng guàzhe "xiūxi zhōng"', nota: 'Cartel real de muchas tiendas: puede indicar pausa temporal, no necesariamente cierre definitivo.', alt: [{ t: '暂停营业', rom: 'zàntíng yíngyè', nota: 'actividad suspendida temporalmente' }, { t: '已打烊', rom: 'yǐ dǎyàng', nota: 'ya cerrado por hoy' }] }
    },
    { ref: 'caja-tienda', grupo: 'Tiendas y máquinas' },
    {
      id: 'informacion', nivel: 1, grupo: 'Tiendas y máquinas',
      es: { t: 'Información', ej: 'Pregunte en el punto de información.' },
      en: { t: 'Information', ej: 'Ask at the information desk.' },
      fr: { t: 'Informations', ej: 'Le point informations est à l\'entrée.', alt: [{ t: 'Renseignements', nota: 'también habitual en servicios públicos' }, { t: 'Accueil', nota: 'si el mostrador hace de recepción e información' }] },
      it: { t: 'Informazioni', ej: 'Chieda all\'ufficio informazioni.' },
      de: { t: 'Information', ej: 'Fragen Sie an der Information.' },
      ja: { t: '案内', lec: 'あんない', rom: 'annai', lit: 'guía/información', ej: '案内所で聞いてください。', ejrom: 'annaijo de kiite kudasai', alt: [{ t: 'インフォメーション', rom: 'infomēshon', nota: 'en centros comerciales y lugares muy turísticos' }] },
      ko: { t: '안내', rom: 'annae', lit: 'guía/información', ej: '안내 데스크에 물어보세요.', ejrom: 'annae deseukeue mureoboseyo', alt: [{ t: '안내소', rom: 'annaeso', nota: 'punto u oficina de información' }] },
      zh: { t: '咨询台', rom: 'zīxúntái', lit: 'mostrador de consulta', ej: '请到咨询台问一下。', ejrom: 'qǐng dào zīxúntái wèn yíxià', alt: [{ t: '服务台', rom: 'fúwùtái', nota: 'mostrador de atención/información' }] }
    },
    {
      id: 'rebajas', nivel: 2, grupo: 'Tiendas y máquinas', sentido: 'cartel de rebajas u oferta',
      es: { t: 'Rebajas', alt: [{ t: 'Oferta', nota: 'una promoción concreta' }] },
      en: { t: 'Sale', alt: [{ t: 'Special offer', nota: 'oferta concreta' }] },
      fr: { t: 'Soldes', nota: 'En Francia los soldes (masculino plural) son las rebajas oficiales, con fechas fijadas por ley.', alt: [{ t: 'Promotions', nota: 'promociones fuera de las soldes' }] },
      it: { t: 'Saldi', nota: 'Los saldi italianos son las rebajas de temporada; offerte es más general.', alt: [{ t: 'Offerte', nota: 'ofertas o promociones' }] },
      de: { t: 'Sale', nota: 'Préstamo inglés omnipresente en escaparates alemanes.', alt: [{ t: 'Sonderangebot', nota: 'oferta especial' }, { t: 'Ausverkauf', nota: 'liquidación o venta de fin de existencias' }] },
      ja: { t: 'セール', rom: 'sēru', nota: 'Préstamo de sale. Un cartel de descuento en un producto concreto puede ser 割引 (waribiki).', alt: [{ t: '割引', lec: 'わりびき', rom: 'waribiki', nota: 'descuento aplicado a un producto' }] },
      ko: { t: '세일', rom: 'seil', nota: 'Préstamo de sale; en carteles de precio también verás 할인 (harin), descuento.', alt: [{ t: '할인', rom: 'harin', nota: 'descuento' }] },
      zh: { t: '促销', rom: 'cùxiāo', lit: 'promover ventas', alt: [{ t: '特价', rom: 'tèjià', nota: 'precio especial/oferta' }, { t: '打折', rom: 'dǎzhé', nota: 'con descuento' }] }
    },
    {
      id: 'agotado', nivel: 2, grupo: 'Tiendas y máquinas',
      es: 'Agotado',
      en: 'Sold out',
      fr: 'Épuisé',
      it: 'Esaurito',
      de: 'Ausverkauft',
      ja: { t: '売り切れ', lec: 'うりきれ', rom: 'urikire', lit: 'terminado de vender', nota: 'Muy habitual tachando o pegado sobre platos y productos concretos.', alt: [{ t: '品切れ', lec: 'しなぎれ', rom: 'shinagire', nota: 'sin existencias, algo más formal' }] },
      ko: { t: '품절', rom: 'pumjeol', lit: 'artículo agotado' },
      zh: { t: '售罄', rom: 'shòuqìng', lit: 'vendido hasta agotarse', nota: 'Muy visible pero de registro escrito; en conversación se oye 卖完了.', alt: [{ t: '售完', rom: 'shòuwán', nota: 'más sencillo' }] }
    },
    {
      id: 'fuera-de-servicio', nivel: 2, grupo: 'Tiendas y máquinas',
      es: 'Fuera de servicio',
      en: { t: 'Out of order', alt: [{ t: 'Out of service', nota: 'más formal o americano' }] },
      fr: 'Hors service',
      it: 'Fuori servizio',
      de: 'Außer Betrieb',
      ja: { t: '故障中', lec: 'こしょうちゅう', rom: 'koshōchū', lit: 'averiado ahora', alt: [{ t: '点検中', lec: 'てんけんちゅう', rom: 'tenkenchū', nota: 'en revisión/mantenimiento' }, { t: '使用禁止', lec: 'しようきんし', rom: 'shiyō kinshi', nota: 'prohibido usarlo' }] },
      ko: { t: '고장', rom: 'gojang', lit: 'avería', alt: [{ t: '점검 중', rom: 'jeomgeom jung', nota: 'en revisión/mantenimiento' }, { t: '사용 불가', rom: 'sayong bulga', nota: 'no se puede usar' }] },
      zh: { t: '暂停使用', rom: 'zàntíng shǐyòng', lit: 'uso suspendido temporalmente', alt: [{ t: '维修中', rom: 'wéixiū zhōng', nota: 'en reparación' }, { t: '故障', rom: 'gùzhàng', nota: 'averiado' }] }
    },
    {
      id: 'peligro', nivel: 2, grupo: 'Tiendas y máquinas', sentido: 'cartel de peligro',
      es: 'Peligro',
      en: 'Danger',
      fr: 'Danger',
      it: 'Pericolo',
      de: 'Gefahr',
      ja: { t: '危険', lec: 'きけん', rom: 'kiken', nota: 'Palabra de advertencia fuerte. 注意 (chūi) es precaución/atención, un grado menor.', alt: [{ t: '注意', lec: 'ちゅうい', rom: 'chūi', nota: 'precaución' }] },
      ko: { t: '위험', rom: 'wiheom', alt: [{ t: '주의', rom: 'juui', nota: 'precaución/atención' }] },
      zh: { t: '危险', rom: 'wēixiǎn', alt: [{ t: '注意安全', rom: 'zhùyì ānquán', nota: 'precaución/seguridad, fórmula frecuente en carteles' }] }
    },
    {
      id: 'reservado', nivel: 2, grupo: 'Tiendas y máquinas',
      es: 'Reservado',
      en: 'Reserved',
      fr: 'Réservé',
      it: 'Riservato',
      de: 'Reserviert',
      ja: { t: '予約席', lec: 'よやくせき', rom: 'yoyakuseki', lit: 'asiento reservado', nota: 'En mesas y asientos el cartel suele nombrar la cosa: 予約席. 貸切 (kashikiri) es reservado/alquilado al completo.', alt: [{ t: '貸切', lec: 'かしきり', rom: 'kashikiri', nota: 'reservado para uso privado del local o espacio' }] },
      ko: { t: '예약석', rom: 'yeyakseok', lit: 'asiento reservado', nota: 'Cartel típico de mesa o asiento; 예약됨 es la forma descriptiva «está reservado».', alt: [{ t: '예약됨', rom: 'yeyakdoem', nota: 'reservado' }] },
      zh: { t: '已预订', rom: 'yǐ yùdìng', lit: 'ya reservado', alt: [{ t: '预留', rom: 'yùliú', nota: 'reservado/apartado' }] }
    }
  ]
});
