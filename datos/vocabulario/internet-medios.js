/* Vocabulario · Internet y medios (A2): subir, compartir, seguidor, noticia, anuncio */
LINGO.tema('internet-medios', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'News es incontable y va en singular: the news is good. Una noticia: a piece of news.',
    fr: 'Télécharger es descargar; subir es mettre en ligne o publier. Y la vidéo es femenino.',
    de: 'Das Fernsehen es el medio y der Fernseher el aparato. Die Nachrichten son a la vez las noticias y el informativo.',
    ja: 'Los vídeos de internet son 動画 (dōga); ビデオ suena a grabación antigua.',
    ko: 'El botón de «me gusta» es 좋아요, el mismo «me gusta» de la conversación; los comentarios son 댓글.',
    zh: 'El chino traduce la idea: 上传 (subir) y 下载 (bajar) son «transmitir arriba» y «cargar abajo»; 粉丝 (seguidores) imita el sonido de fans.'
  },
  items: [
    /* ---------- En internet ---------- */
    {
      id: 'pagina-web', nivel: 1, grupo: 'En internet',
      es: { t: 'la página web', gen: 'f', ej: 'Esta página web es muy útil.', alt: [{ t: 'la web', gen: 'f', nota: 'Lo más dicho: «míralo en la web».' }] },
      en: { t: 'website', ej: 'This website is very useful.', nota: 'Website es el sitio entero; a web page es una sola página.' },
      fr: { t: 'le site internet', gen: 'm', ej: 'Ce site est très utile.', nota: 'Hablando, le site a secas. La page web es una sola página.', alt: [{ t: 'le site web', gen: 'm' }] },
      it: { t: 'il sito web', gen: 'm', ej: 'Questo sito è molto utile.', nota: 'Hablando, il sito a secas.', alt: [{ t: 'il sito internet', gen: 'm' }] },
      de: { t: 'die Website', gen: 'f', pl: 'die Websites', ej: 'Diese Website ist sehr nützlich.', alt: [{ t: 'die Webseite', gen: 'f', pl: 'die Webseiten', nota: 'Muy usada como sinónimo, aunque en rigor es una sola página.' }] },
      ja: { t: 'ウェブサイト', rom: 'webusaito', ej: 'このウェブサイトはとても便利です。', ejrom: 'kono webusaito wa totemo benri desu', alt: [{ t: 'ホームページ', rom: 'hōmupēji', nota: 'Muy usado en Japón para cualquier web, no solo la portada.' }] },
      ko: { t: '웹사이트', rom: 'wepsaiteu', ej: '이 웹사이트는 정말 유용해요.', ejrom: 'i wepsaiteuneun jeongmal yuyonghaeyo', alt: [{ t: '홈페이지', rom: 'hompeiji', nota: 'Como en Japón, muy usado para la web de una empresa o institución.' }] },
      zh: { t: '网站', rom: 'wǎngzhàn', lit: 'estación de la red', ej: '这个网站很有用。', ejrom: 'zhège wǎngzhàn hěn yǒuyòng' }
    },
    {
      id: 'subir-a-internet', nivel: 1, grupo: 'En internet', sentido: 'subir una foto o un archivo a internet',
      es: { t: 'subir', ej: 'Subo un vídeo nuevo cada semana.', nota: 'Lo contrario de descargar o bajar.', alt: [{ t: 'colgar', nota: 'Muy de España: colgar un vídeo.' }] },
      en: { t: 'upload', ej: 'I upload a new video every week.', alt: [{ t: 'post', nota: 'En redes sociales: I posted a photo.' }] },
      fr: { t: 'mettre en ligne', ej: 'Je mets en ligne une nouvelle vidéo chaque semaine.', nota: 'Télécharger es descargar.', alt: [{ t: 'publier', nota: 'Una foto o un mensaje en redes.' }] },
      it: { t: 'caricare', ej: 'Carico un nuovo video ogni settimana.', nota: 'Caricare una foto, un file; en redes también pubblicare o postare.' },
      de: { t: 'hochladen', ej: 'Ich lade jede Woche ein neues Video hoch.', nota: 'Separable: ich lade das Foto hoch. En redes, posten.' },
      ja: { t: 'アップロードする', rom: 'appurōdo suru', ej: '毎週新しい動画をアップロードします。', ejrom: 'maishū atarashii dōga o appurōdo shimasu', alt: [{ t: 'アップする', rom: 'appu suru', reg: 'informal', nota: 'El recorte de cada día.' }] },
      ko: { t: '올리다', rom: 'ollida', lit: 'subir, poner arriba', ej: '매주 새 영상을 올려요.', ejrom: 'maeju sae yeongsangeul ollyeoyo', nota: 'La misma palabra que subir algo físicamente; el préstamo técnico es 업로드.' },
      zh: { t: '上传', rom: 'shàngchuán', lit: 'transmitir hacia arriba', ej: '我每个星期上传一个新视频。', ejrom: 'wǒ měi ge xīngqī shàngchuán yí ge xīn shìpín', nota: 'Pareja de 下载 (descargar). En redes se dice más 发 (fā): 发照片, publicar fotos.' }
    },
    {
      id: 'buscar-en-internet', nivel: 1, grupo: 'En internet',
      es: { t: 'buscar en internet', ej: 'Busco la dirección en internet.' },
      en: { t: 'look up', ej: 'I look up the address online.', nota: 'Para un dato concreto: look it up. Para buscar en general: search online.', alt: [{ t: 'search online' }] },
      fr: { t: 'chercher sur internet', ej: 'Je cherche l\'adresse sur internet.' },
      it: { t: 'cercare su internet', ej: 'Cerco l\'indirizzo su internet.' },
      de: { t: 'im Internet suchen', ej: 'Ich suche die Adresse im Internet.', nota: 'Para comprobar un dato: nachschauen (ich schaue im Internet nach).' },
      ja: { t: 'ネットで調べる', lec: 'ネットでしらべる', rom: 'netto de shiraberu', ej: 'ネットで住所を調べます。', ejrom: 'netto de jūsho o shirabemasu', nota: '調べる es averiguar; la búsqueda con palabras clave es 検索する.', alt: [{ t: '検索する', lec: 'けんさくする', rom: 'kensaku suru' }] },
      ko: { t: '검색하다', rom: 'geomsaekada', ej: '인터넷으로 주소를 검색해요.', ejrom: 'inteoneseuro jusoreul geomsaekaeyo', nota: 'Los mismos caracteres que el japonés 検索 (buscar en una base de datos).', alt: [{ t: '인터넷에서 찾아보다', rom: 'inteoneseseo chajaboda' }] },
      zh: { t: '上网查', rom: 'shàngwǎng chá', lit: 'subir a la red y consultar', ej: '我上网查一下地址。', ejrom: 'wǒ shàngwǎng chá yíxià dìzhǐ', alt: [{ t: '搜索', rom: 'sōusuǒ', nota: 'Buscar con palabras clave en un buscador.' }] }
    },
    {
      id: 'video', nivel: 1, grupo: 'En internet',
      es: { t: 'el vídeo', gen: 'm', ej: 'Mira este vídeo, es muy gracioso.', alt: [{ t: 'el video', gen: 'm', zona: 'Latinoamérica', nota: 'Sin tilde y con el acento en la e.' }] },
      en: { t: 'video', ej: 'Watch this video, it\'s really funny.' },
      fr: { t: 'la vidéo', gen: 'f', ej: 'Regarde cette vidéo, elle est trop drôle.', nota: '¡Femenino! une vidéo.' },
      it: { t: 'il video', gen: 'm', ej: 'Guarda questo video, è troppo divertente.', nota: 'Invariable: i video.' },
      de: { t: 'das Video', gen: 'n', pl: 'die Videos', ej: 'Guck mal, das Video ist total lustig.' },
      ja: { t: '動画', lec: 'どうが', rom: 'dōga', lit: 'imagen en movimiento', ej: 'この動画はとても面白いです。', ejrom: 'kono dōga wa totemo omoshiroi desu', nota: 'Los vídeos de internet son 動画; ビデオ suena a cinta o grabación antigua.' },
      ko: { t: '영상', rom: 'yeongsang', ej: '이 영상 진짜 웃겨요.', ejrom: 'i yeongsang jinjja utgyeoyo', alt: [{ t: '동영상', rom: 'dongyeongsang', nota: 'La palabra completa, más formal.' }] },
      zh: { t: '视频', rom: 'shìpín', ej: '你看这个视频，特别好笑。', ejrom: 'nǐ kàn zhège shìpín, tèbié hǎoxiào', alt: [{ t: '影片', rom: 'yǐngpiàn', zona: 'Taiwán' }] }
    },
    { ref: 'descargar', grupo: 'En internet' },
    { ref: 'contrasena', grupo: 'En internet' },
    { ref: 'enlace', grupo: 'En internet' },
    {
      id: 'conexion-internet', nivel: 2, grupo: 'En internet', sentido: 'a internet',
      es: { t: 'la conexión', gen: 'f', nota: 'La conexión va lenta; se ha caído la conexión.' },
      en: 'connection',
      fr: { t: 'la connexion', gen: 'f', nota: 'Con x, no con ct.' },
      it: { t: 'la connessione', gen: 'f' },
      de: { t: 'die Verbindung', gen: 'f', pl: 'die Verbindungen', nota: 'Si hay que precisar: die Internetverbindung.' },
      ja: { t: '接続', lec: 'せつぞく', rom: 'setsuzoku', nota: 'Hablando se dice más ネットがつながらない (internet no conecta).' },
      ko: { t: '연결', rom: 'yeongyeol', nota: 'Para quejarse se dice más 인터넷이 안 돼요 (internet no va).' },
      zh: { t: '网络连接', rom: 'wǎngluò liánjiē', nota: 'Hablando: 网不好 (la red va mal) o 网速很慢 (va muy lenta).' }
    },
    {
      id: 'iniciar-sesion', nivel: 2, grupo: 'En internet',
      es: { t: 'iniciar sesión', alt: [{ t: 'entrar', nota: 'Lo más hablado: entra con tu usuario.' }] },
      en: { t: 'log in', nota: 'Junto es el sustantivo: the login. También sign in.', alt: [{ t: 'sign in' }] },
      fr: { t: 'se connecter', nota: 'También es conectarse a una red.' },
      it: { t: 'accedere', alt: [{ t: 'fare il login', reg: 'informal' }] },
      de: { t: 'sich anmelden', nota: 'Ich melde mich an. También sich einloggen.', alt: [{ t: 'sich einloggen' }] },
      ja: { t: 'ログインする', rom: 'roguin suru' },
      ko: { t: '로그인하다', rom: 'rogeuinhada' },
      zh: { t: '登录', rom: 'dēnglù' }
    },
    {
      id: 'registrarse', nivel: 2, grupo: 'En internet', sentido: 'crear una cuenta',
      es: { t: 'registrarse', alt: [{ t: 'crear una cuenta' }, { t: 'darse de alta' }] },
      en: { t: 'sign up', nota: 'Sign up es registrarse; sign in, entrar. Se confunden mucho.' },
      fr: { t: 'créer un compte', alt: [{ t: 's\'inscrire' }] },
      it: 'registrarsi',
      de: 'sich registrieren',
      ja: { t: '登録する', lec: 'とうろくする', rom: 'tōroku suru', nota: 'Darse de alta como usuario: 会員登録 (kaiin tōroku).' },
      ko: { t: '가입하다', rom: 'gaipada', nota: 'Darse de alta como usuario: 회원가입 (hoewon gaip).' },
      zh: { t: '注册', rom: 'zhùcè' }
    },

    /* ---------- Redes sociales ---------- */
    {
      id: 'compartir-en-redes', nivel: 1, grupo: 'Redes sociales', sentido: 'un enlace, una foto o una publicación en internet',
      es: { t: 'compartir', ej: 'Comparto la foto con mis amigos.' },
      en: { t: 'share', ej: 'I share the photo with my friends.' },
      fr: { t: 'partager', ej: 'Je partage la photo avec mes amis.' },
      it: { t: 'condividere', ej: 'Condivido la foto con i miei amici.' },
      de: { t: 'teilen', ej: 'Ich teile das Foto mit meinen Freunden.', nota: 'La misma palabra que dividir: einen Beitrag teilen.' },
      ja: { t: 'シェアする', rom: 'shea suru', ej: '写真を友達とシェアします。', ejrom: 'shashin o tomodachi to shea shimasu', alt: [{ t: '共有する', lec: 'きょうゆうする', rom: 'kyōyū suru', nota: 'Más formal: compartir archivos o información.' }] },
      ko: { t: '공유하다', rom: 'gongyuhada', ej: '친구들과 사진을 공유해요.', ejrom: 'chingudeulgwa sajineul gongyuhaeyo', nota: 'Los mismos caracteres que el japonés 共有.' },
      zh: { t: '分享', rom: 'fēnxiǎng', ej: '我把照片分享给朋友。', ejrom: 'wǒ bǎ zhàopiàn fēnxiǎng gěi péngyou', nota: 'Compartir contenido o experiencias; compartir piso o un plato se dice de otra manera.' }
    },
    { ref: 'red-social', grupo: 'Redes sociales' },
    {
      id: 'seguidor', nivel: 2, grupo: 'Redes sociales', sentido: 'en redes sociales',
      es: { t: 'el seguidor', gen: 'm', nota: 'Femenino: la seguidora.' },
      en: 'follower',
      fr: { t: 'l\'abonné', gen: 'm', lit: 'el abonado', nota: 'Femenino: l\'abonnée. También se oye le follower.' },
      it: { t: 'il follower', gen: 'mf', nota: 'Invariable: i follower. Seguace es un discípulo o partidario.' },
      de: { t: 'der Follower', gen: 'm', pl: 'die Follower', nota: 'Femenino: die Followerin.' },
      ja: { t: 'フォロワー', rom: 'forowā' },
      ko: { t: '팔로워', rom: 'pallowo' },
      zh: { t: '粉丝', rom: 'fěnsī', nota: 'Imita el sonido de fans; también es el nombre de unos fideos finos.' }
    },
    {
      id: 'publicacion', nivel: 2, grupo: 'Redes sociales', sentido: 'en redes sociales',
      es: { t: 'la publicación', gen: 'f', alt: [{ t: 'el post', gen: 'm', reg: 'informal' }] },
      en: 'post',
      fr: { t: 'la publication', gen: 'f', alt: [{ t: 'le post', gen: 'm', reg: 'informal' }] },
      it: { t: 'il post', gen: 'm', nota: 'Invariable: i post.' },
      de: { t: 'der Beitrag', gen: 'm', pl: 'die Beiträge', alt: [{ t: 'der Post', gen: 'm', pl: 'die Posts', reg: 'informal' }] },
      ja: { t: '投稿', lec: 'とうこう', rom: 'tōkō', nota: 'También el verbo: 投稿する, publicar.' },
      ko: { t: '게시물', rom: 'gesimul', alt: [{ t: '게시글', rom: 'gesigeul', nota: 'Si es de texto.' }] },
      zh: { t: '帖子', rom: 'tiězi', nota: 'En foros y redes; lo que publicas en tu perfil del móvil se llama 动态 (dòngtài).' }
    },
    {
      id: 'comentario', nivel: 2, grupo: 'Redes sociales',
      es: { t: 'el comentario', gen: 'm' },
      en: 'comment',
      fr: { t: 'le commentaire', gen: 'm' },
      it: { t: 'il commento', gen: 'm' },
      de: { t: 'der Kommentar', gen: 'm', pl: 'die Kommentare' },
      ja: { t: 'コメント', rom: 'komento' },
      ko: { t: '댓글', rom: 'daetgeul', lit: 'escrito de respuesta', nota: 'La palabra de internet; 코멘트 suena a comentario de un experto.' },
      zh: { t: '评论', rom: 'pínglùn', nota: 'También es una crítica o reseña.', alt: [{ t: '留言', rom: 'liúyán', nota: 'Mensaje que se deja.' }] }
    },
    {
      id: 'me-gusta-redes', nivel: 2, grupo: 'Redes sociales', sentido: 'el botón de las redes sociales',
      es: { t: 'el me gusta', gen: 'm', nota: 'Dar a me gusta, dar like.', alt: [{ t: 'el like', gen: 'm', reg: 'informal' }] },
      en: { t: 'like', nota: 'Como verbo: to like a post.' },
      fr: { t: 'le like', gen: 'm', nota: 'Liker une photo: verbo afrancesado.', alt: [{ t: 'le j\'aime', gen: 'm', nota: 'El nombre del botón en francés.' }] },
      it: { t: 'il like', gen: 'm', nota: 'Mettere like: dar me gusta.', alt: [{ t: 'il mi piace', gen: 'm' }] },
      de: { t: 'das Like', gen: 'n', pl: 'die Likes', nota: 'Como verbo: liken (ich like das).' },
      ja: { t: 'いいね', rom: 'iine', lit: '¡qué bien!', nota: 'Dar me gusta: いいねする o いいねを押す (pulsar).' },
      ko: { t: '좋아요', rom: 'joayo', lit: 'me gusta, está bien', nota: 'El mismo 좋아요 de la conversación; dar me gusta: 좋아요를 누르다 (pulsar).' },
      zh: { t: '赞', rom: 'zàn', lit: 'elogio', nota: 'Dar me gusta: 点赞 (diǎn zàn), «pulsar el elogio».' }
    },

    /* ---------- Los medios ---------- */
    {
      id: 'noticia', nivel: 1, grupo: 'Los medios',
      es: { t: 'la noticia', gen: 'f', ej: 'Leo las noticias en el móvil.', nota: 'En plural, las noticias es también el informativo de la tele.' },
      en: { t: 'news', ej: 'I read the news on my phone.', nota: 'Incontable y con verbo en singular: the news is… Una noticia: a piece of news o a news story.' },
      fr: { t: 'la nouvelle', gen: 'f', ej: 'Je lis les infos sur mon téléphone.', nota: 'Una noticia concreta; el conjunto son les informations (les infos). Une nouvelle es también un relato corto.', alt: [{ t: 'les infos', gen: 'f', reg: 'informal', nota: 'Las noticias en general, como en el ejemplo.' }] },
      it: { t: 'la notizia', gen: 'f', ej: 'Leggo le notizie sul telefono.' },
      de: { t: 'die Nachricht', gen: 'f', pl: 'die Nachrichten', ej: 'Ich lese die Nachrichten auf dem Handy.', nota: 'Die Nachrichten es también el informativo. Y eine Nachricht es además un mensaje del móvil.' },
      ja: { t: 'ニュース', rom: 'nyūsu', ej: 'スマホでニュースを読みます。', ejrom: 'sumaho de nyūsu o yomimasu', nota: 'Vale para una noticia y para el informativo; una noticia personal es 知らせ (shirase).' },
      ko: { t: '뉴스', rom: 'nyuseu', ej: '핸드폰으로 뉴스를 봐요.', ejrom: 'haendeuponeuro nyuseureul bwayo', nota: 'Las noticias se «ven» (보다), aunque se lean.', alt: [{ t: '소식', rom: 'sosik', nota: 'Noticia personal o novedad: 좋은 소식, una buena noticia.' }] },
      zh: { t: '新闻', rom: 'xīnwén', lit: 'lo nuevo oído', ej: '我用手机看新闻。', ejrom: 'wǒ yòng shǒujī kàn xīnwén', alt: [{ t: '消息', rom: 'xiāoxi', nota: 'Noticia personal o aviso: 好消息, buena noticia.' }] }
    },
    {
      id: 'television', nivel: 1, grupo: 'Los medios',
      es: { t: 'la televisión', gen: 'f', ej: 'No veo mucho la televisión.', alt: [{ t: 'la tele', gen: 'f', reg: 'informal' }] },
      en: { t: 'TV', ej: 'I don\'t watch much TV.', alt: [{ t: 'television' }] },
      fr: { t: 'la télévision', gen: 'f', ej: 'Je ne regarde pas beaucoup la télé.', alt: [{ t: 'la télé', gen: 'f', reg: 'informal' }] },
      it: { t: 'la televisione', gen: 'f', ej: 'Non guardo molto la televisione.', alt: [{ t: 'la tv', gen: 'f', reg: 'informal', nota: 'Se lee «tivù».' }] },
      de: { t: 'das Fernsehen', gen: 'n', sinpl: true, ej: 'Ich sehe nicht viel fern.', nota: 'El medio; ver la tele es fernsehen (separable).', alt: [{ t: 'der Fernseher', gen: 'm', pl: 'die Fernseher', nota: 'El aparato.' }] },
      ja: { t: 'テレビ', rom: 'terebi', ej: 'テレビはあまり見ません。', ejrom: 'terebi wa amari mimasen' },
      ko: { t: '텔레비전', rom: 'tellebijeon', ej: '텔레비전은 별로 안 봐요.', ejrom: 'tellebijeoneun byeollo an bwayo', alt: [{ t: '티비', rom: 'tibi', reg: 'informal' }] },
      zh: { t: '电视', rom: 'diànshì', lit: 'visión eléctrica', ej: '我不太看电视。', ejrom: 'wǒ bú tài kàn diànshì' }
    },
    {
      id: 'anuncio', nivel: 1, grupo: 'Los medios', sentido: 'publicitario',
      nota: 'Japonés, coreano y chino comparten la palabra: 広告, 광고 y 广告 son los mismos caracteres.',
      es: { t: 'el anuncio', gen: 'm', ej: 'Este vídeo tiene demasiados anuncios.', alt: [{ t: 'la publicidad', gen: 'f', nota: 'En conjunto.' }] },
      en: { t: 'ad', ej: 'This video has too many ads.', alt: [{ t: 'commercial', nota: 'El de la tele o la radio.' }, { t: 'advertisement', nota: 'La palabra completa, más formal.' }] },
      fr: { t: 'la publicité', gen: 'f', ej: 'Il y a trop de pubs dans cette vidéo.', nota: 'Hablando, la pub. Une annonce es un anuncio por palabras o por megafonía.' },
      it: { t: 'la pubblicità', gen: 'f', ej: 'Ci sono troppe pubblicità in questo video.', nota: 'Invariable. El anuncio de la tele: lo spot.' },
      de: { t: 'die Werbung', gen: 'f', sinpl: true, ej: 'In diesem Video gibt es zu viel Werbung.', nota: 'Incontable: la publicidad en general. Un anuncio concreto: die Anzeige o, en la tele, der Werbespot.' },
      ja: { t: '広告', lec: 'こうこく', rom: 'kōkoku', ej: 'この動画は広告が多すぎます。', ejrom: 'kono dōga wa kōkoku ga ōsugimasu', alt: [{ t: 'CM', rom: 'shīemu', nota: 'El anuncio de la tele.' }] },
      ko: { t: '광고', rom: 'gwanggo', ej: '이 영상은 광고가 너무 많아요.', ejrom: 'i yeongsangeun gwanggoga neomu manayo' },
      zh: { t: '广告', rom: 'guǎnggào', ej: '这个视频的广告太多了。', ejrom: 'zhège shìpín de guǎnggào tài duō le' }
    },
    { ref: 'periodico', grupo: 'Los medios' },
    {
      id: 'radio', nivel: 2, grupo: 'Los medios',
      es: { t: 'la radio', gen: 'f', nota: 'En partes de Latinoamérica, el radio es el aparato.' },
      en: 'radio',
      fr: { t: 'la radio', gen: 'f' },
      it: { t: 'la radio', gen: 'f', nota: 'Invariable: le radio.' },
      de: { t: 'das Radio', gen: 'n', pl: 'die Radios' },
      ja: { t: 'ラジオ', rom: 'rajio' },
      ko: { t: '라디오', rom: 'radio' },
      zh: { t: '广播', rom: 'guǎngbō', nota: 'El medio, la emisión.', alt: [{ t: '收音机', rom: 'shōuyīnjī', nota: 'El aparato.' }] }
    },
    {
      id: 'canal', nivel: 2, grupo: 'Los medios', sentido: 'de televisión o de vídeos',
      es: { t: 'el canal', gen: 'm', alt: [{ t: 'la cadena', gen: 'f', nota: 'La empresa de televisión.' }] },
      en: 'channel',
      fr: { t: 'la chaîne', gen: 'f', nota: 'Femenino: une chaîne de télé. Un canal es sobre todo el de agua.' },
      it: { t: 'il canale', gen: 'm' },
      de: { t: 'der Kanal', gen: 'm', pl: 'die Kanäle', alt: [{ t: 'der Sender', gen: 'm', pl: 'die Sender', nota: 'La emisora o cadena de tele o radio.' }] },
      ja: { t: 'チャンネル', rom: 'channeru' },
      ko: { t: '채널', rom: 'chaeneol' },
      zh: { t: '频道', rom: 'píndào' }
    },
    {
      id: 'en-directo', nivel: 2, grupo: 'Los medios', sentido: 'retransmitido en el momento',
      es: { t: 'en directo', alt: [{ t: 'en vivo', nota: 'Lo habitual en Latinoamérica; en España, sobre todo para la música.' }] },
      en: { t: 'live', nota: 'Se pronuncia «laiv», no como el verbo live.' },
      fr: 'en direct',
      it: 'in diretta',
      de: { t: 'live', nota: 'Préstamo, pronunciado «laif». Más formal: die Direktübertragung.' },
      ja: { t: '生放送', lec: 'なまほうそう', rom: 'namahōsō', lit: 'emisión viva', alt: [{ t: 'ライブ配信', lec: 'ライブはいしん', rom: 'raibu haishin', nota: 'En internet.' }] },
      ko: { t: '생방송', rom: 'saengbangsong', lit: 'emisión viva', alt: [{ t: '라이브', rom: 'raibeu', nota: 'En internet.' }] },
      zh: { t: '直播', rom: 'zhíbō', lit: 'emisión directa' }
    },
    {
      id: 'titular', nivel: 3, grupo: 'Los medios', sentido: 'de una noticia',
      es: { t: 'el titular', gen: 'm' },
      en: 'headline',
      fr: { t: 'le titre', gen: 'm', alt: [{ t: 'la une', gen: 'f', nota: 'La portada: être à la une, salir en portada.' }] },
      it: { t: 'il titolo', gen: 'm' },
      de: { t: 'die Schlagzeile', gen: 'f', pl: 'die Schlagzeilen' },
      ja: { t: '見出し', lec: 'みだし', rom: 'midashi' },
      ko: { t: '헤드라인', rom: 'hedeurain', alt: [{ t: '제목', rom: 'jemok', nota: 'Título en general.' }] },
      zh: { t: '标题', rom: 'biāotí' }
    }
  ]
});
