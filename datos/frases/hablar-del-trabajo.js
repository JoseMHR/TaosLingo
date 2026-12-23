/* Frases · Hablar de mi trabajo (A2) */
LINGO.tema('hablar-del-trabajo', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'En EE. UU. «What do you do?» es casi la segunda pregunta al conocer a alguien. Del trabajo se habla mucho; del sueldo, no.',
    fr: 'Es famosa la semana de 35 horas; en muchas empresas las horas de más se compensan con días libres (les RTT).',
    de: 'Feierabend (el fin de la jornada) es sagrado: al salir se dice «Schönen Feierabend!».',
    ja: 'Tu empresa es うち (弊社 en registro formal); la del otro, 御社 al hablar (貴社 por escrito). Al presentarse se dice antes la empresa que el puesto.',
    ko: 'Los cargos importan tanto que a los compañeros se les llama por su puesto: 팀장님, 과장님.',
    zh: '上班 (entrar a trabajar) y 下班 (salir) son palabras del día a día; 加班 son las horas extra, muy frecuentes.'
  },
  items: [
    { ref: 'llevo-anos-aqui', grupo: 'Mi trabajo' },
    { ref: 'me-encargo-de', grupo: 'Mi trabajo' },
    {
      id: 'me-gusta-aunque-estresante', nivel: 1, grupo: 'Mi trabajo', ver: ['me-gusta-mi-trabajo'],
      nota: '«Aunque» con un hecho real: although, même si, anche se, auch wenn. En ja, ko y zh basta con un «pero».',
      es: 'Me gusta mi trabajo, aunque a veces es estresante',
      en: 'I like my job, although it can be stressful sometimes',
      fr: { t: 'J\'aime bien mon travail, même si c\'est parfois stressant', nota: 'aimer bien suena más natural que aimer a secas para el trabajo.' },
      it: 'Il mio lavoro mi piace, anche se a volte è stressante',
      de: { t: 'Meine Arbeit gefällt mir, auch wenn sie manchmal stressig ist', nota: 'Tras auch wenn, el verbo va al final.' },
      ja: { t: '仕事は好きですが、時々ストレスがたまります', lec: 'しごとはすきですが、ときどきストレスがたまります', rom: 'shigoto wa suki desu ga, tokidoki sutoresu ga tamarimasu', lit: 'me gusta el trabajo, pero a veces se acumula el estrés' },
      ko: { t: '일은 좋은데 가끔 스트레스를 받아요', rom: 'ireun joeunde gakkeum seuteureseureul badayo', lit: 'el trabajo me gusta, pero a veces recibo estrés' },
      zh: { t: '我喜欢我的工作，不过有时候压力很大', rom: 'wǒ xǐhuan wǒ de gōngzuò, búguò yǒu shíhou yālì hěn dà', lit: '…pero a veces la presión es grande' }
    },
    {
      id: 'ultimamente-tengo-mucho-trabajo', nivel: 2, grupo: 'Mi trabajo',
      es: 'Últimamente tengo mucho trabajo',
      en: 'I\'ve been really busy at work lately',
      fr: 'En ce moment, j\'ai beaucoup de travail',
      it: 'Ultimamente ho molto lavoro',
      de: { t: 'Zurzeit habe ich viel zu tun', lit: 'ahora tengo mucho que hacer' },
      ja: { t: '最近、仕事が忙しいです', lec: 'さいきん、しごとがいそがしいです', rom: 'saikin, shigoto ga isogashii desu', lit: 'últimamente el trabajo está ocupado' },
      ko: { t: '요즘 일이 많아요', rom: 'yojeum iri manayo' },
      zh: { t: '最近工作很忙', rom: 'zuìjìn gōngzuò hěn máng', lit: 'últimamente el trabajo está muy ocupado' }
    },
    {
      id: 'he-cambiado-de-trabajo', nivel: 2, grupo: 'Mi trabajo', ver: ['antes-trabajaba-en'],
      es: 'Hace poco he cambiado de trabajo',
      en: 'I recently changed jobs',
      fr: { t: 'J\'ai changé de travail récemment', alt: [{ t: 'J\'ai changé de boulot récemment', reg: 'informal' }] },
      it: 'Ho cambiato lavoro da poco',
      de: 'Ich habe vor Kurzem den Job gewechselt',
      ja: { t: '最近、転職しました', lec: 'さいきん、てんしょくしました', rom: 'saikin, tenshoku shimashita', nota: '転職 = cambiar de empresa, en una sola palabra.' },
      ko: { t: '얼마 전에 이직했어요', rom: 'eolma jeone ijikaesseoyo', nota: '이직 = cambiar de empresa.' },
      zh: { t: '我最近换了工作', rom: 'wǒ zuìjìn huànle gōngzuò' }
    },
    {
      id: 'trabajo-por-turnos', nivel: 1, grupo: 'Horarios', ver: ['turno'],
      es: 'Trabajo por turnos',
      en: 'I work shifts',
      fr: { t: 'Je travaille en horaires décalés', aprox: true, nota: 'Horarios fuera de lo normal (noches, fines de semana). Si son turnos rotativos de mañana, tarde y noche: je fais les trois-huit.' },
      it: 'Lavoro a turni',
      de: { t: 'Ich arbeite im Schichtdienst', alt: [{ t: 'Ich arbeite Schicht', reg: 'informal' }] },
      ja: { t: 'シフト制で働いています', lec: 'シフトせいではたらいています', rom: 'shifuto-sei de hataraite imasu' },
      ko: { t: '교대 근무를 해요', rom: 'gyodae geunmureul haeyo' },
      zh: { t: '我的工作要倒班', rom: 'wǒ de gōngzuò yào dǎobān', lit: 'mi trabajo exige rotar turnos' }
    },
    {
      id: 'trabajo-media-jornada', nivel: 2, grupo: 'Horarios', ver: ['media-jornada'],
      es: 'Trabajo media jornada',
      en: 'I work part-time',
      fr: { t: 'Je travaille à temps partiel', nota: 'à mi-temps si es exactamente la mitad de la jornada.' },
      it: { t: 'Lavoro part-time', alt: [{ t: 'Lavoro a tempo parziale' }] },
      de: 'Ich arbeite Teilzeit',
      ja: { t: 'パートで働いています', lec: 'パートではたらいています', rom: 'pāto de hataraite imasu', nota: 'パート se dice sobre todo de adultos; los estudiantes hacen アルバイト.' },
      ko: { t: '파트타임으로 일해요', rom: 'pateutaimeuro ilhaeyo', alt: [{ t: '아르바이트해요', rom: 'areubaiteuhaeyo', nota: 'Trabajo por horas, sobre todo de estudiantes.' }] },
      zh: { t: '我做兼职', rom: 'wǒ zuò jiānzhí' }
    },
    { ref: 'trabajo-desde-casa', grupo: 'Horarios' },
    {
      id: 'tardo-en-llegar-al-trabajo', nivel: 2, grupo: 'Horarios',
      es: 'Tardo media hora en llegar al trabajo',
      en: 'It takes me half an hour to get to work',
      fr: 'Je mets une demi-heure pour aller au travail',
      it: 'Ci metto mezz\'ora per arrivare al lavoro',
      de: 'Ich brauche eine halbe Stunde zur Arbeit',
      ja: { t: '会社まで三十分かかります', lec: 'かいしゃまでさんじゅっぷんかかります', rom: 'kaisha made sanjuppun kakarimasu', lit: 'hasta la empresa se tarda treinta minutos' },
      ko: { t: '회사까지 삼십 분 걸려요', rom: 'hoesakkaji samsip bun geollyeoyo', lit: 'hasta la empresa se tarda treinta minutos' },
      zh: { t: '去公司要半个小时', rom: 'qù gōngsī yào bàn ge xiǎoshí' }
    },
    {
      id: 'estoy-buscando-trabajo', nivel: 1, grupo: 'Buscar trabajo', ver: ['buscar-trabajo'],
      es: 'Estoy buscando trabajo',
      en: 'I\'m looking for a job',
      fr: { t: 'Je cherche du travail', alt: [{ t: 'Je cherche un emploi', nota: 'Más formal.' }] },
      it: 'Sto cercando lavoro',
      de: { t: 'Ich suche gerade Arbeit', alt: [{ t: 'Ich bin auf Jobsuche', reg: 'informal' }] },
      ja: { t: '今、仕事を探しています', lec: 'いま、しごとをさがしています', rom: 'ima, shigoto o sagashite imasu' },
      ko: { t: '지금 일자리를 찾고 있어요', rom: 'jigeum iljarireul chatgo isseoyo' },
      zh: { t: '我在找工作', rom: 'wǒ zài zhǎo gōngzuò' }
    },
    {
      id: 'ahora-estoy-en-paro', nivel: 2, grupo: 'Buscar trabajo', ver: ['paro'],
      nota: 'Casi todos los idiomas tienen una forma suave: «entre trabajos», «descansando».',
      es: { t: 'Ahora mismo estoy en paro', alt: [{ t: 'Ahora mismo estoy sin trabajo', zona: 'Latinoamérica' }] },
      en: { t: 'I\'m between jobs at the moment', nota: 'Más suave que I\'m unemployed.', alt: [{ t: 'I\'m unemployed right now' }] },
      fr: 'Je suis au chômage en ce moment',
      it: { t: 'Al momento sono disoccupato', alt: [{ t: 'Al momento sono disoccupata', nota: 'si lo dice una mujer' }] },
      de: 'Ich bin zurzeit arbeitslos',
      ja: { t: '今は仕事をしていません', lec: 'いまはしごとをしていません', rom: 'ima wa shigoto o shite imasen', lit: 'ahora no trabajo', nota: 'Más suave que 無職です (estoy sin empleo).' },
      ko: { t: '지금은 일을 쉬고 있어요', rom: 'jigeumeun ireul swigo isseoyo', lit: 'ahora estoy descansando del trabajo', nota: 'La forma amable de decir que no trabajas.' },
      zh: { t: '我现在没有工作', rom: 'wǒ xiànzài méiyǒu gōngzuò' }
    },
    {
      id: 'que-tal-el-trabajo', nivel: 1, grupo: 'Preguntar',
      es: '¿Qué tal el trabajo?',
      en: { t: 'How\'s work?', alt: [{ t: 'How\'s work going?' }] },
      fr: { t: 'Et le travail, ça va ?', alt: [{ t: 'Et le boulot, ça va ?', reg: 'informal' }] },
      it: 'Come va il lavoro?',
      de: { t: 'Wie läuft die Arbeit?', alt: [{ t: 'Wie läuft\'s bei der Arbeit?', reg: 'informal' }] },
      ja: { t: 'お仕事はどうですか', lec: 'おしごとはどうですか', rom: 'oshigoto wa dō desu ka', reg: 'cortes', alt: [{ t: '仕事、どう？', lec: 'しごと、どう？', rom: 'shigoto, dō?', reg: 'informal' }] },
      ko: { t: '요즘 일은 어떠세요?', rom: 'yojeum ireun eotteoseyo?', reg: 'cortes', alt: [{ t: '요즘 일은 어때?', rom: 'yojeum ireun eottae?', reg: 'informal' }] },
      zh: { t: '工作怎么样？', rom: 'gōngzuò zěnmeyàng?', alt: [{ t: '最近工作忙吗？', rom: 'zuìjìn gōngzuò máng ma?', lit: '¿mucho trabajo últimamente?', nota: 'Pregunta típica entre conocidos.' }] }
    },
    {
      id: 'cuanto-lleva-en-la-empresa', nivel: 2, grupo: 'Preguntar',
      es: { t: '¿Cuánto tiempo lleva en la empresa?', reg: 'cortes', alt: [{ t: '¿Cuánto tiempo llevas en la empresa?', reg: 'informal' }] },
      en: 'How long have you been with the company?',
      fr: { t: 'Vous êtes dans l\'entreprise depuis combien de temps ?', reg: 'cortes', alt: [{ t: 'Tu es dans la boîte depuis combien de temps ?', reg: 'informal', nota: 'la boîte = la empresa, coloquial.' }] },
      it: { t: 'Da quanto tempo lavora in quest\'azienda?', reg: 'cortes', alt: [{ t: 'Da quanto tempo lavori qui?', reg: 'informal' }] },
      de: { t: 'Wie lange sind Sie schon in der Firma?', reg: 'cortes', alt: [{ t: 'Wie lange bist du schon in der Firma?', reg: 'informal' }] },
      ja: { t: '入社して何年ですか', lec: 'にゅうしゃしてなんねんですか', rom: 'nyūsha shite nan-nen desu ka', reg: 'cortes', lit: '¿cuántos años hace que entró en la empresa?' },
      ko: { t: '회사에 다니신 지 얼마나 되셨어요?', rom: 'hoesae danisin ji eolmana doesyeosseoyo?', reg: 'cortes', lit: '¿cuánto hace que va a la empresa?' },
      zh: { t: '您在这家公司工作多久了？', rom: 'nín zài zhè jiā gōngsī gōngzuò duōjiǔ le?', reg: 'cortes', alt: [{ t: '你在这儿干了多久了？', rom: 'nǐ zài zhèr gànle duōjiǔ le?', reg: 'informal' }] }
    },
    { ref: 'a-que-te-dedicas', grupo: 'Preguntar' }
  ]
});
