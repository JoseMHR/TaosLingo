/* Vocabulario · El mundo laboral (A2) */
LINGO.tema('mundo-laboral', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'fire es despedir; lay off, despedir por motivos económicos; quit, dejar el trabajo uno mismo. retire es jubilarse, no retirarse sin más.',
    fr: 'le chômage es el paro (être au chômage) y la retraite, la jubilación. Muchas palabras de trabajo son falsos amigos: le stage son las prácticas.',
    it: 'assumere es contratar (no asumir) y andare in pensione, jubilarse. Las prácticas son il tirocinio o lo stage.',
    de: 'kündigen vale para el trabajador que se va y para la empresa que despide: el contexto decide. El tipo de jornada es una palabra: Vollzeit, Teilzeit.',
    ja: 'Los recién graduados buscan empleo todos a la vez con un calendario fijo: es el 就活 (shūkatsu). Las horas extra (残業) son parte de la cultura laboral.',
    ko: 'Las horas extra (야근) y las cenas de empresa (회식) forman parte del trabajo; el currículum suele llevar foto.',
    zh: '上班 es ir a trabajar a diario; 打工, trabajar por horas o en empleos sencillos. Muchos verbos son verbo + objeto: 加班, 辞职, 退休.'
  },
  items: [
    /* ---------- Buscar trabajo ---------- */
    {
      id: 'buscar-trabajo', nivel: 1, grupo: 'Buscar trabajo',
      es: { t: 'buscar trabajo', ej: 'Busco trabajo en un hotel.' },
      en: { t: 'to look for a job', ej: 'I\'m looking for a job in a hotel.' },
      fr: { t: 'chercher du travail', ej: 'Je cherche du travail dans un hôtel.', alt: [{ t: 'chercher un emploi', reg: 'cortes' }] },
      it: { t: 'cercare lavoro', ej: 'Cerco lavoro in un albergo.' },
      de: { t: 'Arbeit suchen', ej: 'Ich suche Arbeit in einem Hotel.', alt: [{ t: 'eine Stelle suchen', nota: 'buscar un puesto concreto' }] },
      ja: { t: '仕事を探す', lec: 'しごとをさがす', rom: 'shigoto o sagasu', ej: 'ホテルの仕事を探しています。', ejrom: 'hoteru no shigoto o sagashite imasu', nota: 'La búsqueda del primer empleo de los estudiantes es 就活 (shūkatsu).' },
      ko: { t: '일자리를 찾다', rom: 'iljarireul chatda', ej: '호텔 일자리를 찾고 있어요.', ejrom: 'hotel iljarireul chatgo isseoyo', nota: 'Los jóvenes que preparan su primer empleo hablan de 취업 준비 (chwieop junbi).' },
      zh: { t: '找工作', rom: 'zhǎo gōngzuò', ej: '我在找酒店的工作。', ejrom: 'wǒ zài zhǎo jiǔdiàn de gōngzuò' }
    },
    {
      id: 'oferta-de-empleo', nivel: 1, grupo: 'Buscar trabajo',
      es: { t: 'la oferta de empleo', gen: 'f', ej: 'Esta oferta de empleo parece interesante.', alt: [{ t: 'la oferta de trabajo', gen: 'f' }] },
      en: { t: 'job opening', ej: 'This job opening looks interesting.', nota: 'Ojo: a job offer es cuando la empresa te ofrece el puesto a ti.', alt: [{ t: 'job ad', nota: 'el anuncio' }] },
      fr: { t: 'l\'offre d\'emploi', gen: 'f', ej: 'Cette offre d\'emploi a l\'air intéressante.' },
      it: { t: 'l\'offerta di lavoro', gen: 'f', ej: 'Questa offerta di lavoro sembra interessante.', alt: [{ t: 'l\'annuncio di lavoro', gen: 'm', nota: 'el anuncio' }] },
      de: { t: 'die Stellenanzeige', gen: 'f', pl: 'die Stellenanzeigen', ej: 'Diese Stellenanzeige klingt interessant.', alt: [{ t: 'das Stellenangebot', gen: 'n', pl: 'die Stellenangebote' }] },
      ja: { t: '求人', lec: 'きゅうじん', rom: 'kyūjin', lit: 'buscar personas', ej: 'この求人は面白そうです。', ejrom: 'kono kyūjin wa omoshirosō desu' },
      ko: { t: '채용 공고', rom: 'chaeyong gonggo', ej: '이 채용 공고가 괜찮아 보여요.', ejrom: 'i chaeyong gonggoga gwaenchana boyeoyo' },
      zh: { t: '招聘信息', rom: 'zhāopìn xìnxī', ej: '这个招聘信息很有意思。', ejrom: 'zhège zhāopìn xìnxī hěn yǒu yìsi', nota: '招聘 (contratar, buscar personal) se ve en carteles y webs de empleo.' }
    },
    {
      id: 'puesto-de-trabajo', nivel: 1, grupo: 'Buscar trabajo',
      es: { t: 'el puesto de trabajo', gen: 'm', ej: 'Me interesa mucho este puesto.', alt: [{ t: 'el puesto', gen: 'm' }] },
      en: { t: 'position', ej: 'I\'m very interested in this position.', alt: [{ t: 'job', nota: 'lo más habitual en la conversación' }] },
      fr: { t: 'le poste', gen: 'm', ej: 'Ce poste m\'intéresse beaucoup.', nota: 'Masculino: le poste. La poste es correos.' },
      it: { t: 'il posto di lavoro', gen: 'm', ej: 'Questo posto mi interessa molto.' },
      de: { t: 'die Stelle', gen: 'f', pl: 'die Stellen', ej: 'Die Stelle interessiert mich sehr.' },
      ja: { t: '職', lec: 'しょく', rom: 'shoku', ej: 'この職にとても興味があります。', ejrom: 'kono shoku ni totemo kyōmi ga arimasu', nota: 'En la conversación se dice más 仕事 (shigoto).', alt: [{ t: 'ポジション', rom: 'pojishon', nota: 'en empresas, sobre todo extranjeras' }] },
      ko: { t: '자리', rom: 'jari', lit: 'sitio', ej: '이 자리에 관심이 많아요.', ejrom: 'i jarie gwansimi manayo', alt: [{ t: '직무', rom: 'jingmu', nota: 'el puesto como función, en las ofertas' }] },
      zh: { t: '职位', rom: 'zhíwèi', ej: '我对这个职位很感兴趣。', ejrom: 'wǒ duì zhège zhíwèi hěn gǎn xìngqù' }
    },
    {
      id: 'experiencia-laboral', nivel: 1, grupo: 'Buscar trabajo',
      sentido: 'laboral, la que se pone en el currículum',
      es: { t: 'la experiencia', gen: 'f', ej: 'Tengo dos años de experiencia.' },
      en: { t: 'experience', ej: 'I have two years of experience.' },
      fr: { t: 'l\'expérience', gen: 'f', ej: 'J\'ai deux ans d\'expérience.' },
      it: { t: 'l\'esperienza', gen: 'f', ej: 'Ho due anni di esperienza.' },
      de: { t: 'die Berufserfahrung', gen: 'f', sinpl: true, ej: 'Ich habe zwei Jahre Berufserfahrung.', alt: [{ t: 'die Erfahrung', gen: 'f', pl: 'die Erfahrungen', nota: 'experiencia en general' }] },
      ja: { t: '経験', lec: 'けいけん', rom: 'keiken', ej: '二年の経験があります。', ejrom: 'ninen no keiken ga arimasu', alt: [{ t: '職歴', lec: 'しょくれき', rom: 'shokureki', nota: 'historial laboral, en el currículum' }] },
      ko: { t: '경력', rom: 'gyeongnyeok', ej: '이 년 경력이 있어요.', ejrom: 'i nyeon gyeongnyeogi isseoyo', nota: 'Experiencia laboral. La experiencia en general es 경험 (gyeongheom).' },
      zh: { t: '工作经验', rom: 'gōngzuò jīngyàn', ej: '我有两年工作经验。', ejrom: 'wǒ yǒu liǎng nián gōngzuò jīngyàn' }
    },
    {
      id: 'contratar', nivel: 1, grupo: 'Buscar trabajo',
      es: { t: 'contratar', ej: 'La empresa contrata a diez personas.' },
      en: { t: 'to hire', ej: 'The company is hiring ten people.' },
      fr: { t: 'embaucher', ej: 'L\'entreprise embauche dix personnes.', alt: [{ t: 'recruter' }] },
      it: { t: 'assumere', ej: 'L\'azienda assume dieci persone.', nota: 'Falso amigo: no es asumir. Ser contratado: essere assunto.' },
      de: { t: 'einstellen', ej: 'Die Firma stellt zehn Leute ein.', nota: 'Separable: die Firma stellt mich ein.' },
      ja: { t: '採用する', lec: 'さいようする', rom: 'saiyō suru', ej: 'その会社は十人を採用します。', ejrom: 'sono kaisha wa jūnin o saiyō shimasu', nota: 'Contratar tras una selección. 雇う (yatou) es emplear a alguien, más general.', alt: [{ t: '雇う', lec: 'やとう', rom: 'yatou' }] },
      ko: { t: '채용하다', rom: 'chaeyonghada', ej: '회사에서 열 명을 채용해요.', ejrom: 'hoesaeseo yeol myeongeul chaeyonghaeyo', alt: [{ t: '고용하다', rom: 'goyonghada', nota: 'emplear, más general' }] },
      zh: { t: '招聘', rom: 'zhāopìn', ej: '公司要招聘十个人。', ejrom: 'gōngsī yào zhāopìn shí ge rén', alt: [{ t: '雇用', rom: 'gùyòng', nota: 'emplear, más formal' }] }
    },
    { ref: 'curriculum', grupo: 'Buscar trabajo' },
    { ref: 'entrevista-de-trabajo', grupo: 'Buscar trabajo' },
    {
      id: 'candidato', nivel: 2, grupo: 'Buscar trabajo',
      es: { t: 'el candidato', gen: 'm', alt: [{ t: 'la candidata', gen: 'f' }] },
      en: { t: 'candidate', alt: [{ t: 'applicant', nota: 'quien ha enviado la solicitud' }] },
      fr: { t: 'le candidat', gen: 'm', alt: [{ t: 'la candidate', gen: 'f' }] },
      it: { t: 'il candidato', gen: 'm', alt: [{ t: 'la candidata', gen: 'f' }] },
      de: { t: 'der Bewerber', gen: 'm', pl: 'die Bewerber', nota: 'Presentarse a un puesto: sich bewerben.', alt: [{ t: 'die Bewerberin', gen: 'f', pl: 'die Bewerberinnen' }] },
      ja: { t: '応募者', lec: 'おうぼしゃ', rom: 'ōbosha' },
      ko: { t: '지원자', rom: 'jiwonja' },
      zh: { t: '应聘者', rom: 'yìngpìnzhě' }
    },
    {
      id: 'practicas', nivel: 2, grupo: 'Buscar trabajo',
      sentido: 'en una empresa, para aprender',
      es: { t: 'las prácticas', gen: 'f', nota: 'Hacer prácticas: trabajar un tiempo para aprender, a veces sin sueldo.' },
      en: 'internship',
      fr: { t: 'le stage', gen: 'm', nota: 'faire un stage: hacer prácticas. El que las hace: le/la stagiaire.' },
      it: { t: 'il tirocinio', gen: 'm', alt: [{ t: 'lo stage', gen: 'm', nota: 'muy usado' }] },
      de: { t: 'das Praktikum', gen: 'n', pl: 'die Praktika' },
      ja: { t: 'インターンシップ', rom: 'intānshippu', alt: [{ t: 'インターン', rom: 'intān' }] },
      ko: { t: '인턴십', rom: 'inteonsip', nota: 'En la conversación: 인턴 (inteon).' },
      zh: { t: '实习', rom: 'shíxí' }
    },

    /* ---------- Las condiciones ---------- */
    { ref: 'contrato', grupo: 'Las condiciones' },
    { ref: 'sueldo', grupo: 'Las condiciones' },
    {
      id: 'cobrar', nivel: 1, grupo: 'Las condiciones',
      sentido: 'recibir el sueldo',
      es: { t: 'cobrar', ej: 'Cobro el día uno.' },
      en: { t: 'to get paid', ej: 'I get paid on the first.' },
      fr: { t: 'être payé', ej: 'Je suis payé le premier du mois.', lit: 'ser pagado', alt: [{ t: 'toucher son salaire' }] },
      it: { t: 'prendere lo stipendio', ej: 'Prendo lo stipendio il primo del mese.', alt: [{ t: 'essere pagato' }] },
      de: { t: 'Gehalt bekommen', ej: 'Ich bekomme mein Gehalt am Ersten.', lit: 'recibir el sueldo' },
      ja: { t: '給料をもらう', lec: 'きゅうりょうをもらう', rom: 'kyūryō o morau', ej: '毎月一日に給料をもらいます。', ejrom: 'maitsuki tsuitachi ni kyūryō o moraimasu', nota: 'En Japón es muy común cobrar el día 25.' },
      ko: { t: '월급을 받다', rom: 'wolgeubeul batda', lit: 'recibir el sueldo mensual', ej: '매달 초에 월급을 받아요.', ejrom: 'maedal choe wolgeubeul badayo' },
      zh: { t: '领工资', rom: 'lǐng gōngzī', ej: '我每个月一号领工资。', ejrom: 'wǒ měi ge yuè yī hào lǐng gōngzī', nota: 'Con 领工资 cobra el empleado. Con 发工资 (fā gōngzī) paga el empleador: 公司发工资.', alt: [{ t: '拿工资', rom: 'ná gōngzī' }] }
    },
    {
      id: 'jornada-completa', nivel: 1, grupo: 'Las condiciones',
      es: { t: 'a jornada completa', ej: 'Trabajo a jornada completa.', alt: [{ t: 'a tiempo completo' }] },
      en: { t: 'full-time', ej: 'I work full-time.' },
      fr: { t: 'à temps plein', ej: 'Je travaille à temps plein.' },
      it: { t: 'a tempo pieno', ej: 'Lavoro a tempo pieno.', alt: [{ t: 'full-time' }] },
      de: { t: 'Vollzeit', ej: 'Ich arbeite Vollzeit.', nota: 'Sin preposición: Vollzeit arbeiten. El puesto: die Vollzeitstelle.' },
      ja: { t: 'フルタイム', rom: 'furutaimu', ej: 'フルタイムで働いています。', ejrom: 'furutaimu de hataraite imasu', nota: 'Empleado fijo a jornada completa: 正社員 (seishain).' },
      ko: { t: '풀타임', rom: 'pultaim', ej: '풀타임으로 일해요.', ejrom: 'pultaimeuro ilhaeyo', nota: 'Empleo fijo: 정규직 (jeonggyujik).' },
      zh: { t: '全职', rom: 'quánzhí', ej: '我做全职工作。', ejrom: 'wǒ zuò quánzhí gōngzuò' }
    },
    {
      id: 'teletrabajo', nivel: 1, grupo: 'Las condiciones',
      es: { t: 'el teletrabajo', gen: 'm', ej: 'Hago teletrabajo dos días por semana.', nota: 'Verbo: teletrabajar.' },
      en: { t: 'remote work', ej: 'I work remotely two days a week.', alt: [{ t: 'working from home', nota: 'en mensajes, WFH' }] },
      fr: { t: 'le télétravail', gen: 'm', ej: 'Je fais du télétravail deux jours par semaine.' },
      it: { t: 'lo smart working', gen: 'm', ej: 'Faccio smart working due giorni a settimana.', nota: 'Anglicismo que solo se usa así en Italia. Término oficial: il lavoro agile.', alt: [{ t: 'il telelavoro', gen: 'm' }] },
      de: { t: 'das Homeoffice', gen: 'n', sinpl: true, ej: 'Ich arbeite zwei Tage pro Woche im Homeoffice.', nota: 'Pseudoanglicismo: en inglés no se dice así.' },
      ja: { t: 'テレワーク', rom: 'terewāku', ej: '週に二日テレワークをしています。', ejrom: 'shū ni futsuka terewāku o shite imasu', alt: [{ t: '在宅勤務', lec: 'ざいたくきんむ', rom: 'zaitaku kinmu', nota: 'trabajo desde casa' }] },
      ko: { t: '재택근무', rom: 'jaetaekgeunmu', lit: 'trabajo en casa', ej: '일주일에 이틀 재택근무해요.', ejrom: 'iljuire iteul jaetaekgeunmuhaeyo' },
      zh: { t: '远程办公', rom: 'yuǎnchéng bàngōng', ej: '我每周远程办公两天。', ejrom: 'wǒ měi zhōu yuǎnchéng bàngōng liǎng tiān', alt: [{ t: '在家办公', rom: 'zài jiā bàngōng', nota: 'trabajar desde casa' }] }
    },
    { ref: 'turno', grupo: 'Las condiciones' },
    {
      id: 'media-jornada', nivel: 2, grupo: 'Las condiciones',
      es: { t: 'a media jornada', alt: [{ t: 'a tiempo parcial' }] },
      en: 'part-time',
      fr: { t: 'à temps partiel', alt: [{ t: 'à mi-temps', nota: 'exactamente la mitad de la jornada' }] },
      it: { t: 'part-time', alt: [{ t: 'a tempo parziale' }] },
      de: { t: 'Teilzeit', nota: 'Teilzeit arbeiten. Un empleo pequeño con sueldo limitado es un Minijob.' },
      ja: { t: 'パートタイム', rom: 'pātotaimu', nota: 'パート (pāto) suele ser el trabajo por horas de adultos; アルバイト, abreviado バイト (baito), el de estudiantes.', alt: [{ t: 'アルバイト', rom: 'arubaito' }] },
      ko: { t: '파트타임', rom: 'pateutaim', alt: [{ t: '아르바이트', rom: 'areubaiteu', nota: 'trabajo por horas; en coloquial, 알바 (alba)' }] },
      zh: { t: '兼职', rom: 'jiānzhí', nota: 'También es el trabajo extra además del principal.' }
    },
    {
      id: 'horas-extra', nivel: 2, grupo: 'Las condiciones',
      es: { t: 'las horas extra', gen: 'f' },
      en: 'overtime',
      fr: { t: 'les heures supplémentaires', gen: 'f', alt: [{ t: 'les heures sup', gen: 'f', reg: 'informal' }] },
      it: { t: 'gli straordinari', gen: 'm', nota: 'Hacer horas extra: fare gli straordinari.' },
      de: { t: 'die Überstunde', gen: 'f', pl: 'die Überstunden', nota: 'Casi siempre en plural: Überstunden machen.' },
      ja: { t: '残業', lec: 'ざんぎょう', rom: 'zangyō', nota: 'Muy habitual; a veces sin pagar (サービス残業).' },
      ko: { t: '야근', rom: 'yageun', lit: 'trabajo de noche', nota: 'Quedarse hasta tarde en el trabajo. Término general: 초과 근무 (chogwa geunmu).' },
      zh: { t: '加班', rom: 'jiābān', nota: 'Es un verbo: 我今天加班, hoy hago horas extra.' }
    },
    {
      id: 'dia-libre', nivel: 2, grupo: 'Las condiciones',
      es: { t: 'el día libre', gen: 'm' },
      en: 'day off',
      fr: { t: 'le jour de congé', gen: 'm' },
      it: { t: 'il giorno libero', gen: 'm' },
      de: { t: 'der freie Tag', gen: 'm', pl: 'die freien Tage', nota: 'Tener el día libre: frei haben.' },
      ja: { t: '休み', lec: 'やすみ', rom: 'yasumi' },
      ko: { t: '쉬는 날', rom: 'swineun nal', lit: 'día en que se descansa' },
      zh: { t: '休息日', rom: 'xiūxirì' }
    },

    /* ---------- En la empresa ---------- */
    {
      id: 'empleado', nivel: 2, grupo: 'En la empresa',
      es: { t: 'el empleado', gen: 'm', alt: [{ t: 'la empleada', gen: 'f' }] },
      en: 'employee',
      fr: { t: 'l\'employé', gen: 'm', alt: [{ t: 'l\'employée', gen: 'f' }] },
      it: { t: 'il dipendente', gen: 'mf', nota: 'Igual en femenino: la dipendente. L\'impiegato es el administrativo.' },
      de: { t: 'der Angestellte', gen: 'm', pl: 'die Angestellten', nota: 'Se declina como un adjetivo: ein Angestellter.', alt: [{ t: 'die Angestellte', gen: 'f', pl: 'die Angestellten' }] },
      ja: { t: '社員', lec: 'しゃいん', rom: 'shain', nota: 'Empleado de una empresa. 従業員 (jūgyōin) es más general.' },
      ko: { t: '직원', rom: 'jigwon' },
      zh: { t: '员工', rom: 'yuángōng' }
    },
    { ref: 'ascenso', grupo: 'En la empresa' },
    {
      id: 'baja-medica', nivel: 2, grupo: 'En la empresa',
      es: { t: 'la baja médica', gen: 'f', nota: 'Estar de baja: no trabajar por enfermedad, con un papel del médico.' },
      en: { t: 'sick leave', nota: 'Estar de baja: be on sick leave.' },
      fr: { t: 'l\'arrêt maladie', gen: 'm', nota: 'Estar de baja: être en arrêt maladie.' },
      it: { t: 'la malattia', gen: 'f', nota: 'Estar de baja: essere in malattia.' },
      de: { t: 'die Krankschreibung', gen: 'f', pl: 'die Krankschreibungen', nota: 'Estar de baja: krankgeschrieben sein.' },
      ja: { t: '病気休暇', lec: 'びょうききゅうか', rom: 'byōki kyūka', nota: 'Muchos usan sus vacaciones pagadas (有給) cuando están enfermos.' },
      ko: { t: '병가', rom: 'byeongga' },
      zh: { t: '病假', rom: 'bìngjià', nota: 'Pedir la baja: 请病假 (qǐng bìngjià).' }
    },
    {
      id: 'huelga', nivel: 3, grupo: 'En la empresa',
      es: { t: 'la huelga', gen: 'f' },
      en: 'strike',
      fr: { t: 'la grève', gen: 'f', nota: 'Muy frecuente en el transporte: être en grève.' },
      it: { t: 'lo sciopero', gen: 'm' },
      de: { t: 'der Streik', gen: 'm', pl: 'die Streiks' },
      ja: { t: 'ストライキ', rom: 'sutoraiki', alt: [{ t: 'スト', rom: 'suto' }] },
      ko: { t: '파업', rom: 'paeop' },
      zh: { t: '罢工', rom: 'bàgōng' }
    },

    /* ---------- Dejar el trabajo ---------- */
    {
      id: 'despedir', nivel: 1, grupo: 'Dejar el trabajo',
      sentido: 'echar a alguien del trabajo',
      es: { t: 'despedir', ej: 'Han despedido a mi compañero.', nota: 'e→i: despido / despides / despide. Ojo: despedirse es decir adiós.', formas: [{ e: 'yo', t: 'despido' }, { e: 'tú', t: 'despides' }, { e: 'él', t: 'despide' }], alt: [{ t: 'echar', reg: 'informal' }] },
      en: { t: 'to fire', ej: 'They fired my coworker.', alt: [{ t: 'to lay off', nota: 'por motivos económicos, no por culpa del trabajador' }] },
      fr: { t: 'licencier', ej: 'Ils ont licencié mon collègue.', alt: [{ t: 'virer', reg: 'informal' }] },
      it: { t: 'licenziare', ej: 'Hanno licenziato il mio collega.', nota: 'Falso amigo: no es licenciar.' },
      de: { t: 'entlassen', ej: 'Die Firma hat meinen Kollegen entlassen.', nota: 'Irregular: du entlässt / er entlässt. En la conversación también kündigen.', formas: [{ e: 'tú', t: 'du entlässt' }, { e: 'él', t: 'er entlässt' }], alt: [{ t: 'kündigen' }] },
      ja: { t: '解雇する', lec: 'かいこする', rom: 'kaiko suru', ej: '会社は同僚を解雇しました。', ejrom: 'kaisha wa dōryō o kaiko shimashita', alt: [{ t: '首にする', lec: 'くびにする', rom: 'kubi ni suru', reg: 'informal', lit: 'hacer cuello' }] },
      ko: { t: '해고하다', rom: 'haegohada', ej: '회사가 동료를 해고했어요.', ejrom: 'hoesaga dongnyoreul haegohaesseoyo', alt: [{ t: '자르다', rom: 'jareuda', reg: 'informal', lit: 'cortar' }] },
      zh: { t: '解雇', rom: 'jiěgù', ej: '公司解雇了我的同事。', ejrom: 'gōngsī jiěgù le wǒ de tóngshì', alt: [{ t: '炒鱿鱼', rom: 'chǎo yóuyú', reg: 'informal', lit: 'freír calamar' }] }
    },
    {
      id: 'jubilarse', nivel: 1, grupo: 'Dejar el trabajo',
      es: { t: 'jubilarse', ej: 'Mi padre se jubila este año.' },
      en: { t: 'to retire', ej: 'My father retires this year.' },
      fr: { t: 'prendre sa retraite', ej: 'Mon père prend sa retraite cette année.', nota: 'prendre: je prends / tu prends / il prend. Estar jubilado: être à la retraite.', formas: [{ e: 'yo', t: 'je prends ma retraite' }, { e: 'tú', t: 'tu prends ta retraite' }, { e: 'él', t: 'il prend sa retraite' }] },
      it: { t: 'andare in pensione', ej: 'Mio padre va in pensione quest\'anno.', nota: 'andare: vado / vai / va.', formas: [{ e: 'yo', t: 'vado in pensione' }, { e: 'tú', t: 'vai in pensione' }, { e: 'él', t: 'va in pensione' }] },
      de: { t: 'in Rente gehen', ej: 'Mein Vater geht dieses Jahr in Rente.', nota: 'Los funcionarios: in Pension gehen.' },
      ja: { t: '退職する', lec: 'たいしょくする', rom: 'taishoku suru', ej: '父は今年退職します。', ejrom: 'chichi wa kotoshi taishoku shimasu', nota: 'Vale para dejar cualquier empleo. Jubilarse por edad: 定年退職 (teinen taishoku).' },
      ko: { t: '은퇴하다', rom: 'euntoehada', ej: '아버지가 올해 은퇴하실 거예요.', ejrom: 'abeojiga olhae euntoehasil geoyeyo', nota: 'Con los padres se usa la forma de respeto -시-. Jubilarse de una empresa por edad: 정년퇴직하다.' },
      zh: { t: '退休', rom: 'tuìxiū', ej: '我爸爸今年退休。', ejrom: 'wǒ bàba jīnnián tuìxiū' }
    },
    {
      id: 'dejar-el-trabajo', nivel: 2, grupo: 'Dejar el trabajo',
      sentido: 'irse uno mismo de la empresa',
      es: { t: 'dejar el trabajo', alt: [{ t: 'dimitir', nota: 'más formal, sobre todo en cargos' }] },
      en: { t: 'to quit', alt: [{ t: 'to resign', reg: 'cortes' }] },
      fr: { t: 'démissionner', alt: [{ t: 'quitter son travail' }] },
      it: { t: 'licenziarsi', nota: 'Reflexivo: «despedirse» uno mismo. Formal: dare le dimissioni.' },
      de: { t: 'kündigen', nota: 'Mismo verbo que para despedir: ich habe gekündigt, lo he dejado yo.' },
      ja: { t: '会社を辞める', lec: 'かいしゃをやめる', rom: 'kaisha o yameru' },
      ko: { t: '회사를 그만두다', rom: 'hoesareul geumanduda' },
      zh: { t: '辞职', rom: 'cízhí' }
    },
    {
      id: 'jubilacion', nivel: 2, grupo: 'Dejar el trabajo',
      es: { t: 'la jubilación', gen: 'f', alt: [{ t: 'la pensión', gen: 'f', nota: 'el dinero que se cobra' }] },
      en: { t: 'retirement', alt: [{ t: 'pension', nota: 'el dinero' }] },
      fr: { t: 'la retraite', gen: 'f', nota: 'También es el dinero que se cobra.' },
      it: { t: 'la pensione', gen: 'f', nota: 'La jubilación y el dinero. También es una pensión de hotel.' },
      de: { t: 'die Rente', gen: 'f', pl: 'die Renten', nota: 'Falso amigo: no es la renta. Es la jubilación y la pensión.' },
      ja: { t: '定年退職', lec: 'ていねんたいしょく', rom: 'teinen taishoku', lit: 'retiro por edad fijada', alt: [{ t: '年金', lec: 'ねんきん', rom: 'nenkin', nota: 'la pensión, el dinero' }] },
      ko: { t: '은퇴', rom: 'euntoe', alt: [{ t: '연금', rom: 'yeongeum', nota: 'la pensión, el dinero' }] },
      zh: { t: '退休', rom: 'tuìxiū', alt: [{ t: '退休金', rom: 'tuìxiūjīn', nota: 'la pensión, el dinero' }] }
    },
    {
      id: 'paro', nivel: 2, grupo: 'Dejar el trabajo',
      sentido: 'el desempleo',
      es: { t: 'el paro', gen: 'm', nota: 'Estar en el paro: no tener trabajo. Cobrar el paro: recibir la ayuda.', alt: [{ t: 'el desempleo', gen: 'm', nota: 'más formal; el habitual en Latinoamérica' }] },
      en: { t: 'unemployment', nota: 'Estar en paro: be unemployed / be out of work.' },
      fr: { t: 'le chômage', gen: 'm', nota: 'Estar en paro: être au chômage.' },
      it: { t: 'la disoccupazione', gen: 'f', nota: 'Estar en paro: essere disoccupato.' },
      de: { t: 'die Arbeitslosigkeit', gen: 'f', sinpl: true, nota: 'Estar en paro: arbeitslos sein. La ayuda: das Arbeitslosengeld.' },
      ja: { t: '失業', lec: 'しつぎょう', rom: 'shitsugyō', nota: 'Estar en paro: 失業中です (shitsugyōchū desu).' },
      ko: { t: '실업', rom: 'sireop', nota: 'Estar sin trabajo, en la conversación: 일을 쉬고 있어요 (ireul swigo isseoyo, «estoy descansando del trabajo»).' },
      zh: { t: '失业', rom: 'shīyè', nota: 'También verbo: 他失业了, se ha quedado en paro.' }
    }
  ]
});
