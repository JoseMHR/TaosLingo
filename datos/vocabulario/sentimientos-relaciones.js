/* Vocabulario · Relaciones y sentimientos (A2) */
LINGO.tema('sentimientos-relaciones', {
  claves: {
    en: 'Falso amigo: to discuss es hablar de algo, no discutir (argue). Y relationship es la relación de pareja; relatives son los parientes.',
    fr: 'Tu me manques = te echo de menos: el sujeto es la persona que falta. Embrasser es besar, no abrazar; discuter es charlar.',
    it: 'Mi manchi = te echo de menos, al revés como piacere. Romper una pareja es lasciarsi; litigare, discutir.',
    de: 'Casi todo es reflexivo o recíproco: sich verlieben, sich streiten, sich versöhnen, sich trennen. Romper es Schluss machen.',
    ja: 'Los sentimientos se dicen de forma indirecta: «te echo de menos» suele ser 会いたい, «quiero verte».',
    ko: '보고 싶어요 («quiero verte») es el «te echo de menos» de cada día; 사귀다 vale para salir con alguien y para hacer amigos.',
    zh: 'Muchos verbos de relación se separan: 吵了一架, 分了手. Los celos de pareja son 吃醋, «comer vinagre».'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    /* ---------- Amistad y confianza ---------- */
    {
      id: 'amistad', nivel: 1, grupo: 'Amistad y confianza',
      ver: ['amigo'],
      es: { t: 'la amistad', gen: 'f', ej: 'Nuestra amistad es muy importante.' },
      en: { t: 'friendship', ej: 'Our friendship is very important.' },
      fr: { t: 'l\'amitié', gen: 'f', ej: 'Notre amitié est très importante.' },
      it: { t: 'l\'amicizia', gen: 'f', ej: 'La nostra amicizia è molto importante.' },
      de: { t: 'die Freundschaft', gen: 'f', pl: 'die Freundschaften', ej: 'Unsere Freundschaft ist mir sehr wichtig.' },
      ja: { t: '友情', lec: 'ゆうじょう', rom: 'yūjō', ej: '私たちの友情は大切です。', ejrom: 'watashitachi no yūjō wa taisetsu desu', nota: 'Algo solemne; en la conversación se habla más de 友達 (amigos).' },
      ko: { t: '우정', rom: 'ujeong', ej: '우리 우정은 정말 소중해요.', ejrom: 'uri ujeongeun jeongmal sojunghaeyo' },
      zh: { t: '友谊', rom: 'yǒuyì', ej: '我们的友谊很重要。', ejrom: 'wǒmen de yǒuyì hěn zhòngyào' }
    },
    {
      id: 'llevarse-bien', nivel: 1, grupo: 'Amistad y confianza',
      ver: ['me-llevo-bien-con-mi-equipo'],
      es: { t: 'llevarse bien', ej: 'Me llevo bien con mis vecinos.', nota: 'llevarse bien con alguien. Lo contrario: llevarse mal.' },
      en: { t: 'to get along', ej: 'I get along well with my neighbors.', nota: 'get along with. Reino Unido: get on with.', alt: [{ t: 'to get on', zona: 'Reino Unido' }] },
      fr: { t: 's\'entendre bien', ej: 'Je m\'entends bien avec mes voisins.', lit: 'entenderse bien' },
      it: { t: 'andare d\'accordo', ej: 'Vado d\'accordo con i miei vicini.', lit: 'ir de acuerdo', nota: 'andare es irregular: vado / vai / va d\'accordo.', formas: [{ e: 'yo', t: 'vado d\'accordo' }, { e: 'tú', t: 'vai d\'accordo' }, { e: 'él', t: 'va d\'accordo' }] },
      de: { t: 'sich gut verstehen', ej: 'Ich verstehe mich gut mit meinen Nachbarn.', lit: 'entenderse bien', nota: 'sich gut verstehen mit.' },
      ja: { t: '仲がいい', lec: 'なかがいい', rom: 'naka ga ii', lit: 'la relación es buena', aprox: true, ej: '近所の人と仲がいいです。', ejrom: 'kinjo no hito to naka ga ii desu', nota: 'Es un adjetivo: describe la relación, no la acción.' },
      ko: { t: '사이가 좋다', rom: 'saiga jota', lit: 'la relación es buena', aprox: true, ej: '이웃들과 사이가 좋아요.', ejrom: 'iutdeulgwa saiga joayo', nota: 'Lo contrario: 사이가 나쁘다.' },
      zh: { t: '相处得好', rom: 'xiāngchǔ de hǎo', lit: 'convivir bien', ej: '我和邻居相处得很好。', ejrom: 'wǒ hé línjū xiāngchǔ de hěn hǎo', nota: 'Más coloquial: 合得来 (hé de lái).', alt: [{ t: '合得来', rom: 'hé de lái', reg: 'informal' }] }
    },
    {
      id: 'confiar', nivel: 1, grupo: 'Amistad y confianza',
      ver: ['creer'],
      es: { t: 'confiar', ej: 'Confío mucho en mi mejor amiga.', nota: 'confiar en alguien. Lleva tilde: confío / confías / confía.', formas: [{ e: 'yo', t: 'confío' }, { e: 'tú', t: 'confías' }, { e: 'él', t: 'confía' }] },
      en: { t: 'to trust', ej: 'I really trust my best friend.', nota: 'Sin preposición: trust someone.' },
      fr: { t: 'faire confiance', ej: 'Je fais confiance à ma meilleure amie.', lit: 'hacer confianza', nota: 'faire confiance à. faire es irregular: je fais / tu fais / il fait.', formas: [{ e: 'yo', t: 'je fais confiance' }, { e: 'tú', t: 'tu fais confiance' }, { e: 'él', t: 'il fait confiance' }] },
      it: { t: 'fidarsi', ej: 'Mi fido della mia migliore amica.', nota: 'Reflexivo: fidarsi di qualcuno.' },
      de: { t: 'vertrauen', ej: 'Ich vertraue meiner besten Freundin.', nota: 'Con dativo, sin preposición.' },
      ja: { t: '信頼する', lec: 'しんらいする', rom: 'shinrai suru', ej: '親友を信頼しています。', ejrom: 'shin\'yū o shinrai shite imasu', nota: 'En la conversación también 信じる, creer en alguien.' },
      ko: { t: '믿다', rom: 'mitda', ej: '친한 친구를 정말 믿어요.', ejrom: 'chinhan chingureul jeongmal mideoyo', nota: 'El mismo verbo que creer. Más formal: 신뢰하다.' },
      zh: { t: '信任', rom: 'xìnrèn', ej: '我很信任我最好的朋友。', ejrom: 'wǒ hěn xìnrèn wǒ zuì hǎo de péngyou' }
    },
    {
      id: 'echar-de-menos', nivel: 1, grupo: 'Amistad y confianza',
      nota: 'En francés e italiano va al revés: el sujeto es la persona o cosa que falta.',
      es: { t: 'echar de menos', ej: 'Echo de menos a mi familia.', alt: [{ t: 'extrañar', zona: 'Latinoamérica' }] },
      en: { t: 'to miss', ej: 'I miss my family.', nota: 'También perder (un tren): miss the train.' },
      fr: { t: 'manquer à', ej: 'Ma famille me manque.', nota: 'Al revés: tu me manques = te echo de menos (literalmente, «tú me faltas»).' },
      it: { t: 'mancare', ej: 'Mi manca la mia famiglia.', nota: 'Al revés como piacere: mi manchi = te echo de menos.' },
      de: { t: 'vermissen', ej: 'Ich vermisse meine Familie.' },
      ja: { t: '会いたい', lec: 'あいたい', rom: 'aitai', lit: 'quiero ver', aprox: true, ej: '家族に会いたいです。', ejrom: 'kazoku ni aitai desu', nota: 'Lo natural es decir que quieres ver a alguien. 恋しい (koishii) es más emotivo o escrito.', alt: [{ t: '恋しい', lec: 'こいしい', rom: 'koishii', nota: 'añorar' }] },
      ko: { t: '보고 싶다', rom: 'bogo sipda', lit: 'querer ver', ej: '가족이 보고 싶어요.', ejrom: 'gajogi bogo sipeoyo', nota: 'Lo de cada día. 그립다 es añorar, más emotivo (irregular: 그리워요).', alt: [{ t: '그립다', rom: 'geuripda', nota: 'añorar' }] },
      zh: { t: '想', rom: 'xiǎng', ej: '我很想我的家人。', ejrom: 'wǒ hěn xiǎng wǒ de jiārén', nota: 'El mismo verbo que pensar y querer: 我想你, te echo de menos. 想念 (xiǎngniàn) es más escrito.', alt: [{ t: '想念', rom: 'xiǎngniàn', nota: 'añorar, más escrito' }] }
    },
    {
      id: 'apoyar', nivel: 2, grupo: 'Amistad y confianza',
      sentido: 'dar apoyo a alguien',
      es: { t: 'apoyar', nota: 'El sustantivo: el apoyo. Gracias por tu apoyo.' },
      en: { t: 'to support', nota: 'Estar ahí para alguien: be there for someone.' },
      fr: { t: 'soutenir', nota: 'Irregular: je soutiens / tu soutiens / il soutient.', formas: [{ e: 'yo', t: 'je soutiens' }, { e: 'tú', t: 'tu soutiens' }, { e: 'él', t: 'il soutient' }] },
      it: { t: 'sostenere', nota: 'Irregular: sostengo / sostieni / sostiene.', formas: [{ e: 'yo', t: 'sostengo' }, { e: 'tú', t: 'sostieni' }, { e: 'él', t: 'sostiene' }] },
      de: { t: 'unterstützen', nota: 'No es separable: ich unterstütze dich.' },
      ja: { t: '支える', lec: 'ささえる', rom: 'sasaeru', lit: 'sostener', nota: 'Animar a alguien: 応援する (ōen suru).' },
      ko: { t: '응원하다', rom: 'eungwonhada', nota: 'Apoyar y animar. Apoyar una idea: 지지하다.' },
      zh: { t: '支持', rom: 'zhīchí' }
    },
    {
      id: 'hacer-amigos', nivel: 2, grupo: 'Amistad y confianza',
      es: { t: 'hacer amigos', nota: 'hacer es irregular en yo: hago amigos.', formas: [{ e: 'yo', t: 'hago amigos' }] },
      en: { t: 'to make friends', nota: 'Pasado: made friends.' },
      fr: { t: 'se faire des amis', nota: 'je me fais / tu te fais / il se fait des amis.', formas: [{ e: 'yo', t: 'je me fais des amis' }, { e: 'tú', t: 'tu te fais des amis' }, { e: 'él', t: 'il se fait des amis' }] },
      it: { t: 'fare amicizia', nota: 'faccio / fai / fa amicizia.', formas: [{ e: 'yo', t: 'faccio amicizia' }, { e: 'tú', t: 'fai amicizia' }, { e: 'él', t: 'fa amicizia' }] },
      de: { t: 'Freunde finden', lit: 'encontrar amigos' },
      ja: { t: '友達を作る', lec: 'ともだちをつくる', rom: 'tomodachi o tsukuru', lit: 'fabricar amigos' },
      ko: { t: '친구를 사귀다', rom: 'chingureul sagwida' },
      zh: { t: '交朋友', rom: 'jiāo péngyou', nota: 'Separable: 交了很多朋友.' }
    },
    {
      id: 'perdonar', nivel: 2, grupo: 'Amistad y confianza',
      sentido: 'perdonar a alguien',
      es: 'perdonar',
      en: { t: 'to forgive', nota: 'Pasado: forgave.' },
      fr: { t: 'pardonner', nota: 'pardonner à quelqu\'un: je te pardonne.' },
      it: 'perdonare',
      de: { t: 'verzeihen', nota: 'Con dativo: ich verzeihe dir. También vergeben (du vergibst).', alt: [{ t: 'vergeben', reg: 'cortes' }] },
      ja: { t: '許す', lec: 'ゆるす', rom: 'yurusu', nota: 'El mismo verbo que permitir.' },
      ko: { t: '용서하다', rom: 'yongseohada' },
      zh: { t: '原谅', rom: 'yuánliàng' }
    },
    {
      id: 'conocido', nivel: 3, grupo: 'Amistad y confianza',
      sentido: 'persona a la que conoces, sin ser amigo',
      es: { t: 'el conocido', gen: 'm', alt: [{ t: 'la conocida', gen: 'f' }] },
      en: 'acquaintance',
      fr: { t: 'la connaissance', gen: 'f', nota: 'Femenino aunque sea un hombre: c\'est une connaissance.' },
      it: { t: 'il conoscente', gen: 'm', nota: 'Igual en femenino: la conoscente.' },
      de: { t: 'der Bekannte', gen: 'm', pl: 'die Bekannten', nota: 'Se declina como adjetivo: ein Bekannter / eine Bekannte.' },
      ja: { t: '知り合い', lec: 'しりあい', rom: 'shiriai' },
      ko: { t: '아는 사람', rom: 'aneun saram', lit: 'persona que conozco' },
      zh: { t: '熟人', rom: 'shúrén', lit: 'persona conocida' }
    },
    { ref: 'conocer', grupo: 'Amistad y confianza' },

    /* ---------- En pareja ---------- */
    {
      id: 'salir-con-alguien', nivel: 1, grupo: 'En pareja',
      sentido: 'tener una relación de pareja',
      es: { t: 'salir con alguien', ej: 'Salimos juntos desde marzo.', nota: 'Irregular en yo: salgo con…', formas: [{ e: 'yo', t: 'salgo con' }] },
      en: { t: 'to date', ej: 'We\'ve been dating since March.', nota: 'También go out with someone.', alt: [{ t: 'to go out with' }] },
      fr: { t: 'sortir avec', ej: 'On sort ensemble depuis mars.', nota: 'Irregular: je sors / tu sors / il sort avec.', formas: [{ e: 'yo', t: 'je sors avec' }, { e: 'tú', t: 'tu sors avec' }, { e: 'él', t: 'il sort avec' }] },
      it: { t: 'stare insieme', ej: 'Stiamo insieme da marzo.', lit: 'estar juntos', nota: 'stare es irregular: sto / stai / sta con… Las primeras citas: uscire con.', formas: [{ e: 'yo', t: 'sto con' }, { e: 'tú', t: 'stai con' }, { e: 'él', t: 'sta con' }], alt: [{ t: 'uscire con', nota: 'salir con alguien, al principio' }] },
      de: { t: 'zusammen sein', ej: 'Wir sind seit März zusammen.', lit: 'estar juntos', nota: 'sein es irregular: ich bin / du bist / er ist mit… zusammen.', formas: [{ e: 'yo', t: 'ich bin mit … zusammen' }, { e: 'tú', t: 'du bist mit … zusammen' }, { e: 'él', t: 'er ist mit … zusammen' }] },
      ja: { t: '付き合う', lec: 'つきあう', rom: 'tsukiau', ej: '三月から付き合っています。', ejrom: 'sangatsu kara tsukiatte imasu', nota: 'Godan. Se usa en forma continua: 付き合っている.' },
      ko: { t: '사귀다', rom: 'sagwida', ej: '우리는 삼월부터 사귀고 있어요.', ejrom: 'urineun samwolbuteo sagwigo isseoyo', nota: 'También hacer amigos: 친구를 사귀다.' },
      zh: { t: '在一起', rom: 'zài yìqǐ', lit: 'estar juntos', ej: '我们从三月开始在一起。', ejrom: 'wǒmen cóng sānyuè kāishǐ zài yìqǐ', nota: 'También 谈恋爱 (tán liàn\'ài), «hablar de amor».', alt: [{ t: '谈恋爱', rom: 'tán liàn\'ài', nota: 'tener novio o novia' }] }
    },
    {
      id: 'enamorarse', nivel: 1, grupo: 'En pareja',
      ver: ['enamorado'],
      es: { t: 'enamorarse', ej: 'Me enamoro muy fácilmente.', nota: 'enamorarse de alguien.' },
      en: { t: 'to fall in love', ej: 'I fall in love very easily.', nota: 'fall in love with. Pasado: fell.' },
      fr: { t: 'tomber amoureux', ej: 'Je tombe amoureux très facilement.', lit: 'caer enamorado', nota: 'En femenino, amoureuse. tomber amoureux de.' },
      it: { t: 'innamorarsi', ej: 'Mi innamoro molto facilmente.', nota: 'innamorarsi di qualcuno.' },
      de: { t: 'sich verlieben', ej: 'Ich verliebe mich sehr schnell.', nota: 'sich verlieben in + acusativo.' },
      ja: { t: '好きになる', lec: 'すきになる', rom: 'suki ni naru', lit: 'llegar a gustar', ej: 'すぐ人を好きになります。', ejrom: 'sugu hito o suki ni narimasu', nota: 'Lo cotidiano. 恋に落ちる es más literario.', alt: [{ t: '恋に落ちる', lec: 'こいにおちる', rom: 'koi ni ochiru', lit: 'caer en el amor' }] },
      ko: { t: '사랑에 빠지다', rom: 'sarange ppajida', lit: 'caer en el amor', ej: '저는 사랑에 쉽게 빠져요.', ejrom: 'jeoneun sarange swipge ppajyeoyo', nota: 'Flechazo: 반하다 (banhada).' },
      zh: { t: '爱上', rom: 'àishàng', ej: '我很容易爱上别人。', ejrom: 'wǒ hěn róngyì àishàng biérén', nota: 'Con el objeto: 爱上了她, se enamoró de ella.' }
    },
    {
      id: 'discutir', nivel: 1, grupo: 'En pareja',
      sentido: 'pelearse con palabras',
      es: { t: 'discutir', ej: 'Discutimos por cosas tontas.', nota: 'También debatir una idea, pero lo habitual es pelearse.' },
      en: { t: 'to argue', ej: 'We argue about silly things.', nota: 'Falso amigo: to discuss es hablar de un tema.' },
      fr: { t: 'se disputer', ej: 'On se dispute pour des bêtises.', nota: 'Falso amigo: discuter es charlar o hablar de algo.' },
      it: { t: 'litigare', ej: 'Litighiamo per cose stupide.', nota: 'discutere también vale, pero puede ser solo debatir.' },
      de: { t: 'sich streiten', ej: 'Wir streiten uns über Kleinigkeiten.', nota: 'diskutieren es debatir, no pelear.' },
      ja: { t: '喧嘩する', lec: 'けんかする', rom: 'kenka suru', ej: 'つまらないことでよくけんかします。', ejrom: 'tsumaranai koto de yoku kenka shimasu', nota: 'Discutir o pelear a golpes. Solo de palabra: 口げんか (kuchigenka).' },
      ko: { t: '싸우다', rom: 'ssauda', ej: '우리는 사소한 일로 싸워요.', ejrom: 'urineun sasohan illo ssawoyo', nota: 'También pelear a golpes. Solo de palabra: 말다툼하다.' },
      zh: { t: '吵架', rom: 'chǎojià', ej: '我们常为小事吵架。', ejrom: 'wǒmen cháng wèi xiǎoshì chǎojià', nota: 'Separable: 吵了一架, tuvimos una bronca.' }
    },
    {
      id: 'hacer-las-paces', nivel: 1, grupo: 'En pareja',
      es: { t: 'hacer las paces', ej: 'Siempre hacemos las paces enseguida.', nota: 'hacer es irregular en yo: hago las paces.', formas: [{ e: 'yo', t: 'hago las paces' }] },
      en: { t: 'to make up', ej: 'We always make up quickly.', nota: 'make up with someone. Pasado: made up.' },
      fr: { t: 'se réconcilier', ej: 'On se réconcilie toujours très vite.', alt: [{ t: 'faire la paix', nota: 'más general' }] },
      it: { t: 'fare pace', ej: 'Facciamo sempre pace subito.', nota: 'faccio / fai / fa pace.', formas: [{ e: 'yo', t: 'faccio pace' }, { e: 'tú', t: 'fai pace' }, { e: 'él', t: 'fa pace' }] },
      de: { t: 'sich versöhnen', ej: 'Wir versöhnen uns immer schnell.' },
      ja: { t: '仲直りする', lec: 'なかなおりする', rom: 'nakanaori suru', lit: 'arreglar la relación', ej: 'いつもすぐ仲直りします。', ejrom: 'itsumo sugu nakanaori shimasu' },
      ko: { t: '화해하다', rom: 'hwahaehada', ej: '우리는 늘 금방 화해해요.', ejrom: 'urineun neul geumbang hwahaehaeyo' },
      zh: { t: '和好', rom: 'héhǎo', ej: '我们总是很快就和好了。', ejrom: 'wǒmen zǒngshì hěn kuài jiù héhǎo le' }
    },
    {
      id: 'romper-con-alguien', nivel: 1, grupo: 'En pareja',
      sentido: 'terminar una relación de pareja',
      ver: ['romper'],
      es: { t: 'romper con alguien', ej: 'Mi hermana ha roto con su novio.', nota: 'Participio irregular: roto. Coloquial: dejarlo (lo hemos dejado).', alt: [{ t: 'dejarlo', reg: 'informal' }] },
      en: { t: 'to break up', ej: 'My sister broke up with her boyfriend.', nota: 'break up with someone. Pasado: broke up.' },
      fr: { t: 'rompre', ej: 'Ma sœur a rompu avec son copain.', nota: 'rompre avec. La 3.ª persona lleva t: je romps / tu romps / il rompt.', formas: [{ e: 'yo', t: 'je romps' }, { e: 'tú', t: 'tu romps' }, { e: 'él', t: 'il rompt' }] },
      it: { t: 'lasciarsi', ej: 'Mia sorella si è lasciata con il suo ragazzo.', nota: 'Recíproco: ci siamo lasciati. lasciare qualcuno es dejar a alguien.' },
      de: { t: 'Schluss machen', ej: 'Meine Schwester hat mit ihrem Freund Schluss gemacht.', lit: 'hacer final', nota: 'Schluss machen mit. También sich trennen.' },
      ja: { t: '別れる', lec: 'わかれる', rom: 'wakareru', ej: '妹は彼氏と別れました。', ejrom: 'imōto wa kareshi to wakaremashita', nota: 'Ichidan. También despedirse de alguien.' },
      ko: { t: '헤어지다', rom: 'heeojida', ej: '여동생이 남자 친구와 헤어졌어요.', ejrom: 'yeodongsaengi namja chinguwa heeojyeosseoyo', nota: 'También despedirse de alguien.' },
      zh: { t: '分手', rom: 'fēnshǒu', lit: 'separar las manos', ej: '我妹妹和男朋友分手了。', ejrom: 'wǒ mèimei hé nán péngyou fēnshǒu le', nota: 'Separable: 分了手.' }
    },
    { ref: 'pareja', grupo: 'En pareja' },
    {
      id: 'relacion', nivel: 2, grupo: 'En pareja',
      sentido: 'de pareja o entre personas',
      es: { t: 'la relación', gen: 'f' },
      en: { t: 'relationship', nota: 'relations son relaciones entre países o empresas; relatives, parientes.' },
      fr: { t: 'la relation', gen: 'f' },
      it: { t: 'la relazione', gen: 'f', nota: 'Entre personas en general también il rapporto.', alt: [{ t: 'il rapporto', gen: 'm' }] },
      de: { t: 'die Beziehung', gen: 'f', pl: 'die Beziehungen' },
      ja: { t: '関係', lec: 'かんけい', rom: 'kankei', nota: 'Una relación de pareja: 付き合い (tsukiai).' },
      ko: { t: '관계', rom: 'gwangye', nota: 'Más cotidiano: 사이 (la relación entre dos).' },
      zh: { t: '关系', rom: 'guānxi' }
    },
    {
      id: 'celos', nivel: 2, grupo: 'En pareja',
      ver: ['celoso'],
      es: { t: 'los celos', gen: 'm', nota: 'Siempre en plural: tener celos.' },
      en: { t: 'jealousy', nota: 'Tener celos: be jealous.' },
      fr: { t: 'la jalousie', gen: 'f', nota: 'Tener celos: être jaloux.' },
      it: { t: 'la gelosia', gen: 'f', nota: 'Tener celos: essere geloso.' },
      de: { t: 'die Eifersucht', gen: 'f', sinpl: true, nota: 'Tener celos: eifersüchtig sein.' },
      ja: { t: '嫉妬', lec: 'しっと', rom: 'shitto', nota: 'Celos de pareja, coloquial: やきもち (yakimochi).', alt: [{ t: 'やきもち', rom: 'yakimochi', nota: 'celos de pareja' }] },
      ko: { t: '질투', rom: 'jiltu', nota: 'Tener celos: 질투하다.' },
      zh: { t: '嫉妒', rom: 'jídù', nota: 'Celos de pareja: 吃醋, «comer vinagre».', alt: [{ t: '吃醋', rom: 'chīcù', lit: 'comer vinagre', nota: 'tener celos de pareja' }] }
    },
    {
      id: 'cita-romantica', nivel: 2, grupo: 'En pareja',
      sentido: 'cita romántica',
      es: { t: 'la cita', gen: 'f', nota: 'Tener una cita (con alguien).' },
      en: 'date',
      fr: { t: 'le rendez-vous', gen: 'm', nota: 'Vale también para el médico; se distingue por el contexto.' },
      it: { t: 'l\'appuntamento', gen: 'm', nota: 'Vale también para el médico.' },
      de: { t: 'das Date', gen: 'n', pl: 'die Dates', nota: 'Del inglés y muy usado. Más neutro: die Verabredung.', alt: [{ t: 'die Verabredung', gen: 'f', pl: 'die Verabredungen' }] },
      ja: { t: 'デート', rom: 'dēto' },
      ko: { t: '데이트', rom: 'deiteu' },
      zh: { t: '约会', rom: 'yuēhuì', nota: 'También el verbo: 我们去约会吧.' }
    },
    {
      id: 'abrazar', nivel: 2, grupo: 'En pareja',
      es: 'abrazar',
      en: 'to hug',
      fr: { t: 'prendre dans ses bras', lit: 'tomar en sus brazos', nota: 'Ojo: embrasser es besar. prendre es irregular: je prends / tu prends / il prend.', formas: [{ e: 'yo', t: 'je prends dans mes bras' }, { e: 'tú', t: 'tu prends dans tes bras' }, { e: 'él', t: 'il prend dans ses bras' }] },
      it: 'abbracciare',
      de: { t: 'umarmen', nota: 'No es separable: ich umarme dich.' },
      ja: { t: '抱きしめる', lec: 'だきしめる', rom: 'dakishimeru', nota: 'En Japón abrazarse en público es poco habitual. También ハグする.', alt: [{ t: 'ハグする', rom: 'hagu suru' }] },
      ko: { t: '안다', rom: 'anda', nota: 'Más formal: 포옹하다.' },
      zh: { t: '拥抱', rom: 'yōngbào', alt: [{ t: '抱', rom: 'bào', nota: 'coger en brazos, abrazar' }] }
    },
    {
      id: 'separarse', nivel: 2, grupo: 'En pareja',
      sentido: 'un matrimonio, dejar de vivir juntos',
      ver: ['casarse'],
      nota: 'Divorciarse: divorce / divorcer / divorziare / sich scheiden lassen / 離婚する / 이혼하다 / 离婚.',
      es: 'separarse',
      en: { t: 'to separate', alt: [{ t: 'to split up', reg: 'informal' }] },
      fr: 'se séparer',
      it: 'separarsi',
      de: { t: 'sich trennen', nota: 'También romper una pareja.' },
      ja: { t: '別居する', lec: 'べっきょする', rom: 'bekkyo suru', lit: 'vivir aparte' },
      ko: { t: '별거하다', rom: 'byeolgeohada', lit: 'vivir aparte' },
      zh: { t: '分居', rom: 'fēnjū', lit: 'vivir aparte' }
    },
    {
      id: 'besar', nivel: 3, grupo: 'En pareja',
      es: 'besar',
      en: 'to kiss',
      fr: { t: 'embrasser', nota: 'Falso amigo: es besar, no abrazar. Los besos de saludo en la mejilla: faire la bise.' },
      it: 'baciare',
      de: 'küssen',
      ja: { t: 'キスする', rom: 'kisu suru' },
      ko: { t: '키스하다', rom: 'kiseuhada', nota: 'Un besito: 뽀뽀하다.' },
      zh: { t: '亲', rom: 'qīn', alt: [{ t: '吻', rom: 'wěn', nota: 'más escrito' }] }
    },
    { ref: 'casarse', grupo: 'En pareja' }
  ]
});
