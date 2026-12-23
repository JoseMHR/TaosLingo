/* Vocabulario · Ocio y cultura (A2) */
LINGO.tema('ocio-cultura', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'Tocar es para instrumentos y jugar, para deportes y juegos: toco la guitarra, juego al fútbol.',
    en: 'play vale para deportes, juegos e instrumentos (play the guitar), y a play es también una obra de teatro.',
    fr: 'jouer À + deporte o juego (jouer au foot), pero jouer DE + instrumento (jouer de la guitare).',
    it: 'suonare es tocar un instrumento y giocare, jugar. Hincha de un equipo: il tifoso.',
    de: 'spielen sirve para deportes, juegos e instrumentos, sin artículo: Fußball spielen, Gitarre spielen.',
    ja: 'Cada instrumento tiene su verbo: ピアノを弾く (hiku, pulsar), フルートを吹く (fuku, soplar), 太鼓を叩く (tataku, golpear).',
    ko: 'También aquí el verbo depende del instrumento: 피아노를 치다 (golpear), 바이올린을 켜다, 플루트를 불다 (soplar).',
    zh: 'El verbo depende de cómo se toca: 弹钢琴 (pulsar), 拉小提琴 (estirar), 吹笛子 (soplar).'
  },
  items: [
    /* ---------- Espectáculos ---------- */
    {
      id: 'obra-de-teatro', nivel: 1, grupo: 'Espectáculos',
      es: { t: 'la obra de teatro', gen: 'f', ej: 'Vamos a ver una obra de teatro.' },
      en: { t: 'play', ej: 'We\'re going to see a play.' },
      fr: { t: 'la pièce de théâtre', gen: 'f', ej: 'Nous allons voir une pièce de théâtre.' },
      it: { t: 'lo spettacolo teatrale', gen: 'm', ej: 'Andiamo a vedere uno spettacolo teatrale.', alt: [{ t: 'l\'opera teatrale', gen: 'f', nota: 'la obra como texto' }] },
      de: { t: 'das Theaterstück', gen: 'n', pl: 'die Theaterstücke', ej: 'Wir sehen uns ein Theaterstück an.', nota: 'sich etwas ansehen: ver algo; separable.' },
      ja: { t: '演劇', lec: 'えんげき', rom: 'engeki', ej: '演劇を見に行きます。', ejrom: 'engeki o mi ni ikimasu', alt: [{ t: '芝居', lec: 'しばい', rom: 'shibai', nota: 'más coloquial' }] },
      ko: { t: '연극', rom: 'yeongeuk', ej: '연극을 보러 가요.', ejrom: 'yeongeugeul boreo gayo' },
      zh: { t: '话剧', rom: 'huàjù', lit: 'teatro hablado', ej: '我们去看话剧。', ejrom: 'wǒmen qù kàn huàjù', nota: 'El teatro hablado, frente a la ópera tradicional (京剧).' }
    },
    {
      id: 'actor', nivel: 1, grupo: 'Espectáculos',
      es: { t: 'el actor', gen: 'm', ej: 'Ese actor es muy famoso.', alt: [{ t: 'la actriz', gen: 'f' }] },
      en: { t: 'actor', ej: 'That actor is very famous.', nota: 'Se usa cada vez más también para mujeres.', alt: [{ t: 'actress', nota: 'actriz' }] },
      fr: { t: 'l\'acteur', gen: 'm', ej: 'Cet acteur est très célèbre.', alt: [{ t: 'l\'actrice', gen: 'f' }] },
      it: { t: 'l\'attore', gen: 'm', ej: 'Quell\'attore è molto famoso.', alt: [{ t: 'l\'attrice', gen: 'f' }] },
      de: { t: 'der Schauspieler', gen: 'm', pl: 'die Schauspieler', ej: 'Der Schauspieler ist sehr berühmt.', alt: [{ t: 'die Schauspielerin', gen: 'f', pl: 'die Schauspielerinnen' }] },
      ja: { t: '俳優', lec: 'はいゆう', rom: 'haiyū', ej: 'あの俳優はとても有名です。', ejrom: 'ano haiyū wa totemo yūmei desu', alt: [{ t: '女優', lec: 'じょゆう', rom: 'joyū', nota: 'actriz' }] },
      ko: { t: '배우', rom: 'baeu', ej: '그 배우는 아주 유명해요.', ejrom: 'geu baeuneun aju yumyeonghaeyo' },
      zh: { t: '演员', rom: 'yǎnyuán', ej: '那个演员很有名。', ejrom: 'nàge yǎnyuán hěn yǒumíng' }
    },
    { ref: 'concierto', grupo: 'Espectáculos' },
    { ref: 'entrada-visita', grupo: 'Espectáculos' },
    {
      id: 'cantante', nivel: 2, grupo: 'Espectáculos',
      es: { t: 'el cantante', gen: 'mf', nota: 'Igual en femenino: la cantante.' },
      en: 'singer',
      fr: { t: 'le chanteur', gen: 'm', alt: [{ t: 'la chanteuse', gen: 'f' }] },
      it: { t: 'il cantante', gen: 'mf', nota: 'Igual en femenino: la cantante.' },
      de: { t: 'der Sänger', gen: 'm', pl: 'die Sänger', alt: [{ t: 'die Sängerin', gen: 'f', pl: 'die Sängerinnen' }] },
      ja: { t: '歌手', lec: 'かしゅ', rom: 'kashu' },
      ko: { t: '가수', rom: 'gasu' },
      zh: { t: '歌手', rom: 'gēshǒu' }
    },
    {
      id: 'grupo-musica', nivel: 2, grupo: 'Espectáculos',
      sentido: 'de música',
      es: { t: 'el grupo', gen: 'm', alt: [{ t: 'la banda', gen: 'f' }] },
      en: 'band',
      fr: { t: 'le groupe', gen: 'm' },
      it: { t: 'il gruppo', gen: 'm', alt: [{ t: 'la band', gen: 'f' }] },
      de: { t: 'die Band', gen: 'f', pl: 'die Bands', nota: 'Se pronuncia como en inglés: «bend».' },
      ja: { t: 'バンド', rom: 'bando', nota: 'Con instrumentos. Un grupo vocal de pop es グループ (gurūpu).', alt: [{ t: 'グループ', rom: 'gurūpu' }] },
      ko: { t: '밴드', rom: 'baendeu', nota: 'Con instrumentos. Los grupos de pop son 그룹 (geurup).', alt: [{ t: '그룹', rom: 'geurup' }] },
      zh: { t: '乐队', rom: 'yuèduì' }
    },
    {
      id: 'festival', nivel: 2, grupo: 'Espectáculos',
      es: { t: 'el festival', gen: 'm' },
      en: 'festival',
      fr: { t: 'le festival', gen: 'm', nota: 'Plural: les festivals.' },
      it: { t: 'il festival', gen: 'm' },
      de: { t: 'das Festival', gen: 'n', pl: 'die Festivals' },
      ja: { t: 'フェス', rom: 'fesu', nota: 'Festival de música. Las fiestas tradicionales son 祭り (matsuri).', alt: [{ t: 'フェスティバル', rom: 'fesutibaru' }] },
      ko: { t: '페스티벌', rom: 'peseutibeol', alt: [{ t: '축제', rom: 'chukje', nota: 'fiesta popular o de la universidad' }] },
      zh: { t: '音乐节', rom: 'yīnyuèjié', lit: 'fiesta de música', nota: 'Festival de música. Fiesta o festival en general: 节 (jié).' }
    },
    {
      id: 'estreno', nivel: 2, grupo: 'Espectáculos',
      es: { t: 'el estreno', gen: 'm' },
      en: { t: 'premiere', alt: [{ t: 'release', nota: 'la salida de una película en cines' }] },
      fr: { t: 'la première', gen: 'f', nota: 'La salida de una película en cines es la sortie.', alt: [{ t: 'la sortie', gen: 'f' }] },
      it: { t: 'la prima', gen: 'f', alt: [{ t: 'l\'uscita', gen: 'f', nota: 'de una película en cines' }] },
      de: { t: 'die Premiere', gen: 'f', pl: 'die Premieren' },
      ja: { t: '公開', lec: 'こうかい', rom: 'kōkai', nota: 'Estreno de una película. En teatro: 初演 (shoen).' },
      ko: { t: '개봉', rom: 'gaebong', nota: 'Estreno de una película. En teatro: 초연 (choyeon).' },
      zh: { t: '首映', rom: 'shǒuyìng', nota: 'Estreno de cine. En teatro: 首演 (shǒuyǎn).' }
    },
    {
      id: 'publico', nivel: 3, grupo: 'Espectáculos',
      sentido: 'los que ven un espectáculo',
      es: { t: 'el público', gen: 'm' },
      en: 'audience',
      fr: { t: 'le public', gen: 'm' },
      it: { t: 'il pubblico', gen: 'm' },
      de: { t: 'das Publikum', gen: 'n', sinpl: true },
      ja: { t: '観客', lec: 'かんきゃく', rom: 'kankyaku' },
      ko: { t: '관객', rom: 'gwangaek' },
      zh: { t: '观众', rom: 'guānzhòng' }
    },

    /* ---------- Arte y lectura ---------- */
    {
      id: 'novela', nivel: 1, grupo: 'Arte y lectura',
      es: { t: 'la novela', gen: 'f', ej: 'Estoy leyendo una novela muy buena.' },
      en: { t: 'novel', ej: 'I\'m reading a very good novel.' },
      fr: { t: 'le roman', gen: 'm', ej: 'Je lis un très bon roman.', nota: 'Falso amigo: la nouvelle es un relato corto.' },
      it: { t: 'il romanzo', gen: 'm', ej: 'Sto leggendo un romanzo molto bello.', nota: 'Falso amigo: la novella es un relato corto.' },
      de: { t: 'der Roman', gen: 'm', pl: 'die Romane', ej: 'Ich lese gerade einen sehr guten Roman.', nota: 'Falso amigo: die Novelle es un relato corto.' },
      ja: { t: '小説', lec: 'しょうせつ', rom: 'shōsetsu', ej: '今、面白い小説を読んでいます。', ejrom: 'ima, omoshiroi shōsetsu o yonde imasu' },
      ko: { t: '소설', rom: 'soseol', ej: '요즘 재미있는 소설을 읽고 있어요.', ejrom: 'yojeum jaemiinneun soseoreul ilgo isseoyo' },
      zh: { t: '小说', rom: 'xiǎoshuō', ej: '我在看一本很好看的小说。', ejrom: 'wǒ zài kàn yì běn hěn hǎokàn de xiǎoshuō' }
    },
    {
      id: 'cuadro', nivel: 1, grupo: 'Arte y lectura',
      sentido: 'una pintura',
      es: { t: 'el cuadro', gen: 'm', ej: 'Me encanta este cuadro.' },
      en: { t: 'painting', ej: 'I love this painting.' },
      fr: { t: 'le tableau', gen: 'm', ej: 'J\'adore ce tableau.', nota: 'Plural: les tableaux. También es la pizarra.' },
      it: { t: 'il quadro', gen: 'm', ej: 'Adoro questo quadro.' },
      de: { t: 'das Gemälde', gen: 'n', pl: 'die Gemälde', ej: 'Dieses Gemälde gefällt mir sehr.', alt: [{ t: 'das Bild', gen: 'n', pl: 'die Bilder', nota: 'más común; también foto o imagen' }] },
      ja: { t: '絵', lec: 'え', rom: 'e', ej: 'この絵が大好きです。', ejrom: 'kono e ga daisuki desu', alt: [{ t: '絵画', lec: 'かいが', rom: 'kaiga', nota: 'más formal, de museo' }] },
      ko: { t: '그림', rom: 'geurim', ej: '이 그림이 정말 좋아요.', ejrom: 'i geurimi jeongmal joayo' },
      zh: { t: '画', rom: 'huà', ej: '我很喜欢这幅画。', ejrom: 'wǒ hěn xǐhuan zhè fú huà', nota: 'Clasificador: 幅 (fú).' }
    },
    { ref: 'exposicion', grupo: 'Arte y lectura' },
    {
      id: 'escritor', nivel: 2, grupo: 'Arte y lectura',
      es: { t: 'el escritor', gen: 'm', alt: [{ t: 'la escritora', gen: 'f' }] },
      en: { t: 'writer', alt: [{ t: 'author' }] },
      fr: { t: 'l\'écrivain', gen: 'm', alt: [{ t: 'l\'écrivaine', gen: 'f' }] },
      it: { t: 'lo scrittore', gen: 'm', alt: [{ t: 'la scrittrice', gen: 'f' }] },
      de: { t: 'der Schriftsteller', gen: 'm', pl: 'die Schriftsteller', alt: [{ t: 'die Schriftstellerin', gen: 'f', pl: 'die Schriftstellerinnen' }] },
      ja: { t: '作家', lec: 'さっか', rom: 'sakka' },
      ko: { t: '작가', rom: 'jakga' },
      zh: { t: '作家', rom: 'zuòjiā' }
    },
    {
      id: 'pintar', nivel: 2, grupo: 'Arte y lectura',
      sentido: 'cuadros, como arte o afición',
      es: 'pintar',
      en: 'to paint',
      fr: { t: 'peindre', nota: 'Irregular: je peins / tu peins / il peint.', formas: [{ e: 'yo', t: 'je peins' }, { e: 'tú', t: 'tu peins' }, { e: 'él', t: 'il peint' }] },
      it: 'dipingere',
      de: { t: 'malen', nota: 'Pintar cuadros. Pintar una pared es streichen.' },
      ja: { t: '絵を描く', lec: 'えをかく', rom: 'e o kaku', lit: 'trazar un cuadro', nota: 'Vale para pintar y para dibujar.' },
      ko: { t: '그림을 그리다', rom: 'geurimeul geurida', nota: 'Vale para pintar y para dibujar.' },
      zh: { t: '画画', rom: 'huà huà', nota: 'Vale para pintar y para dibujar.' }
    },

    /* ---------- Deporte ---------- */
    {
      id: 'equipo-deportivo', nivel: 1, grupo: 'Deporte',
      sentido: 'en deporte',
      es: { t: 'el equipo', gen: 'm', ej: '¿De qué equipo eres?', nota: 'Ser de un equipo: ser seguidor suyo.' },
      en: { t: 'team', ej: 'What\'s your favorite team?' },
      fr: { t: 'l\'équipe', gen: 'f', ej: 'Quelle est ton équipe préférée ?' },
      it: { t: 'la squadra', gen: 'f', ej: 'Per quale squadra tifi?', nota: 'En deporte. Tifare per: ser hincha de.' },
      de: { t: 'die Mannschaft', gen: 'f', pl: 'die Mannschaften', ej: 'Welche Mannschaft magst du am liebsten?', nota: 'En deporte. El equipo de trabajo es das Team.' },
      ja: { t: 'チーム', rom: 'chīmu', ej: 'どのチームのファンですか。', ejrom: 'dono chīmu no fan desu ka' },
      ko: { t: '팀', rom: 'tim', ej: '어느 팀을 응원해요?', ejrom: 'eoneu timeul eungwonhaeyo' },
      zh: { t: '球队', rom: 'qiúduì', lit: 'equipo de pelota', ej: '你支持哪个球队？', ejrom: 'nǐ zhīchí nǎge qiúduì', nota: 'De deportes de pelota. Equipo en general: 队 (duì).' }
    },
    { ref: 'partido', grupo: 'Deporte' },
    {
      id: 'aficionado', nivel: 2, grupo: 'Deporte',
      sentido: 'seguidor de un equipo o de un artista',
      es: { t: 'el aficionado', gen: 'm', alt: [{ t: 'la aficionada', gen: 'f' }, { t: 'el fan', gen: 'mf', reg: 'informal' }] },
      en: 'fan',
      fr: { t: 'le supporter', gen: 'm', nota: 'De un equipo. De un artista: le/la fan.' },
      it: { t: 'il tifoso', gen: 'm', nota: 'De un equipo. De un artista: il/la fan.', alt: [{ t: 'la tifosa', gen: 'f' }] },
      de: { t: 'der Fan', gen: 'm', pl: 'die Fans' },
      ja: { t: 'ファン', rom: 'fan' },
      ko: { t: '팬', rom: 'paen' },
      zh: { t: '球迷', rom: 'qiúmí', nota: 'De un deporte. De un artista: 粉丝 (fěnsī), del inglés fans.', alt: [{ t: '粉丝', rom: 'fěnsī' }] }
    },
    {
      id: 'entrenar', nivel: 2, grupo: 'Deporte',
      es: 'entrenar',
      en: { t: 'to train', alt: [{ t: 'to practice', nota: 'practicar un deporte o una habilidad' }] },
      fr: 's\'entraîner',
      it: 'allenarsi',
      de: 'trainieren',
      ja: { t: '練習する', lec: 'れんしゅうする', rom: 'renshū suru' },
      ko: { t: '연습하다', rom: 'yeonseupada' },
      zh: { t: '训练', rom: 'xùnliàn', alt: [{ t: '练习', rom: 'liànxí', nota: 'practicar' }] }
    },
    {
      id: 'hacer-senderismo', nivel: 2, grupo: 'Deporte',
      es: { t: 'hacer senderismo', nota: 'Irregular: hago / haces / hace.', formas: [{ e: 'yo', t: 'hago senderismo' }, { e: 'tú', t: 'haces senderismo' }, { e: 'él', t: 'hace senderismo' }] },
      en: 'to go hiking',
      fr: 'faire de la randonnée',
      it: { t: 'fare trekking', alt: [{ t: 'fare escursioni' }] },
      de: { t: 'wandern', nota: 'Una afición muy popular en Alemania.' },
      ja: { t: 'ハイキングをする', rom: 'haikingu o suru', alt: [{ t: '山登りをする', lec: 'やまのぼりをする', rom: 'yamanobori o suru', nota: 'subir montañas' }] },
      ko: { t: '등산하다', rom: 'deungsanhada', lit: 'subir montañas', nota: 'Casi una afición nacional, con su ropa técnica de colores.' },
      zh: { t: '徒步', rom: 'túbù', alt: [{ t: '爬山', rom: 'pá shān', nota: 'subir montañas' }] }
    },

    /* ---------- Aficiones y planes ---------- */
    {
      id: 'apuntarse', nivel: 1, grupo: 'Aficiones y planes',
      sentido: 'inscribirse en una clase o una actividad',
      es: { t: 'apuntarse', ej: 'Me apunto a un curso de cocina.', alt: [{ t: 'inscribirse', reg: 'cortes' }] },
      en: { t: 'to sign up', ej: 'I\'m signing up for a cooking class.' },
      fr: { t: 's\'inscrire', ej: 'Je m\'inscris à un cours de cuisine.', nota: 'Irregular: je m\'inscris / tu t\'inscris / il s\'inscrit.', formas: [{ e: 'yo', t: 'je m\'inscris' }, { e: 'tú', t: 'tu t\'inscris' }, { e: 'él', t: 'il s\'inscrit' }] },
      it: { t: 'iscriversi', ej: 'Mi iscrivo a un corso di cucina.' },
      de: { t: 'sich anmelden', ej: 'Ich melde mich für einen Kochkurs an.', nota: 'Reflexivo y separable.' },
      ja: { t: '申し込む', lec: 'もうしこむ', rom: 'mōshikomu', ej: '料理教室に申し込みます。', ejrom: 'ryōri kyōshitsu ni mōshikomimasu' },
      ko: { t: '신청하다', rom: 'sincheonghada', ej: '요리 수업을 신청해요.', ejrom: 'yori sueobeul sincheonghaeyo' },
      zh: { t: '报名', rom: 'bàomíng', ej: '我报名参加烹饪课。', ejrom: 'wǒ bàomíng cānjiā pēngrèn kè', nota: 'Verbo + objeto: 报个名, apuntarse.' }
    },
    {
      id: 'curso', nivel: 1, grupo: 'Aficiones y planes',
      sentido: 'clases de una actividad, fuera del colegio',
      es: { t: 'el curso', gen: 'm', ej: 'Hago un curso de fotografía.' },
      en: { t: 'class', ej: 'I\'m taking a photography class.', alt: [{ t: 'course', nota: 'más largo o académico' }] },
      fr: { t: 'le cours', gen: 'm', ej: 'Je suis un cours de photo.', nota: 'Hacer un curso: suivre un cours. Plural igual: les cours.' },
      it: { t: 'il corso', gen: 'm', ej: 'Faccio un corso di fotografia.' },
      de: { t: 'der Kurs', gen: 'm', pl: 'die Kurse', ej: 'Ich mache einen Fotokurs.' },
      ja: { t: '教室', lec: 'きょうしつ', rom: 'kyōshitsu', ej: '写真教室に通っています。', ejrom: 'shashin kyōshitsu ni kayotte imasu', nota: 'Para aficiones: 料理教室, 写真教室. Un curso más formal: 講座 (kōza).', alt: [{ t: '講座', lec: 'こうざ', rom: 'kōza' }] },
      ko: { t: '강좌', rom: 'gangjwa', ej: '사진 강좌를 듣고 있어요.', ejrom: 'sajin gangjwareul deutgo isseoyo', nota: 'Las clases se «escuchan»: 강좌를 듣다.', alt: [{ t: '수업', rom: 'sueop', nota: 'clase' }] },
      zh: { t: '课', rom: 'kè', ej: '我在上摄影课。', ejrom: 'wǒ zài shàng shèyǐng kè', nota: 'Ir a clase: 上课. Un curso completo: 课程 (kèchéng).', alt: [{ t: '课程', rom: 'kèchéng' }] }
    },
    {
      id: 'tocar-instrumento', nivel: 1, grupo: 'Aficiones y planes',
      sentido: 'un instrumento',
      es: { t: 'tocar', ej: 'Toco la guitarra los fines de semana.' },
      en: { t: 'to play', ej: 'I play the guitar on weekends.', nota: 'Con el instrumento va the: play the piano.' },
      fr: { t: 'jouer de', ej: 'Je joue de la guitare le week-end.', nota: 'jouer DE + instrumento; jouer À + deporte o juego.' },
      it: { t: 'suonare', ej: 'Suono la chitarra nel fine settimana.', nota: 'Con un instrumento es tocar (también significa sonar: il telefono suona). Jugar es giocare.' },
      de: { t: 'spielen', ej: 'Am Wochenende spiele ich Gitarre.', nota: 'Sin artículo: Gitarre spielen, Klavier spielen.' },
      ja: { t: '弾く', lec: 'ひく', rom: 'hiku', ej: '週末にギターを弾きます。', ejrom: 'shūmatsu ni gitā o hikimasu', nota: 'Cuerda y teclado. Viento: 吹く (fuku); percusión: 叩く (tataku).' },
      ko: { t: '치다', rom: 'chida', ej: '주말에 기타를 쳐요.', ejrom: 'jumare gitareul chyeoyo', nota: 'Piano y guitarra. Violín: 켜다 (kyeoda); viento: 불다 (bulda).' },
      zh: { t: '弹', rom: 'tán', ej: '我周末弹吉他。', ejrom: 'wǒ zhōumò tán jítā', nota: 'Cuerda pulsada y teclado. Violín: 拉 (lā); viento: 吹 (chuī).' }
    },
    { ref: 'aficion', grupo: 'Aficiones y planes' },
    {
      id: 'plan-ocio', nivel: 2, grupo: 'Aficiones y planes',
      sentido: 'lo que vas a hacer en tu tiempo libre',
      es: { t: 'el plan', gen: 'm', nota: '¿Tienes planes para el fin de semana?' },
      en: { t: 'plan', nota: 'Do you have any plans this weekend?' },
      fr: { t: 'le projet', gen: 'm', nota: 'Tu as des projets ce week-end ? En coloquial también le plan.', alt: [{ t: 'le plan', gen: 'm', reg: 'informal' }] },
      it: { t: 'il programma', gen: 'm', nota: 'Che programmi hai per il weekend?: ¿qué planes tienes?' },
      de: { t: 'der Plan', gen: 'm', pl: 'die Pläne', nota: 'Para el tiempo libre se pregunta más: Was hast du vor? (separable: vorhaben).' },
      ja: { t: '予定', lec: 'よてい', rom: 'yotei', nota: '週末の予定は？: ¿qué planes tienes para el fin de semana?' },
      ko: { t: '계획', rom: 'gyehoek', alt: [{ t: '약속', rom: 'yaksok', nota: 'plan con alguien, una quedada' }] },
      zh: { t: '安排', rom: 'ānpái', nota: '你周末有什么安排？: ¿qué planes tienes? 计划 (jìhuà) es un plan más a largo plazo.' }
    },
    {
      id: 'juego-de-mesa', nivel: 3, grupo: 'Aficiones y planes',
      es: { t: 'el juego de mesa', gen: 'm' },
      en: 'board game',
      fr: { t: 'le jeu de société', gen: 'm', nota: 'Plural: les jeux de société.' },
      it: { t: 'il gioco da tavolo', gen: 'm' },
      de: { t: 'das Brettspiel', gen: 'n', pl: 'die Brettspiele', alt: [{ t: 'das Gesellschaftsspiel', gen: 'n', pl: 'die Gesellschaftsspiele' }] },
      ja: { t: 'ボードゲーム', rom: 'bōdogēmu' },
      ko: { t: '보드게임', rom: 'bodeugeim' },
      zh: { t: '桌游', rom: 'zhuōyóu', lit: 'juego de mesa' }
    }
  ]
});
