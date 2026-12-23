/* Vocabulario · Más adjetivos para describir (A2) */
LINGO.tema('adjetivos-a2', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'Ser o estar cambia el sentido: es aburrido (aburre) / está aburrido (se aburre); es rico (tiene dinero) / está rico (sabe bien). Aquí van en masculino singular.',
    en: 'Los adjetivos en -ing describen lo que provoca la sensación (boring, interesting) y los en -ed a quien la siente (bored, interested). Confundirlos cambia el sentido: I\'m boring es «soy un pesado».',
    fr: 'Algunos cambian de sentido según vayan delante o detrás del sustantivo: un meuble ancien (un mueble antiguo) / un ancien collègue (un excompañero); un homme pauvre (sin dinero) / un pauvre homme (un desgraciado).',
    it: 'Ojo a los falsos amigos: largo es «ancho» (lo largo es lungo) y raro significa «poco frecuente», no «extraño» (eso es strano).',
    de: 'Tras sein no cambian (das ist interessant); delante del sustantivo llevan terminación (ein interessantes Buch). Muchos contrarios se forman con un-: ordentlich → unordentlich, pünktlich → unpünktlich.',
    ja: 'Muchos de este tema son de tipo な (変, 複雑, 伝統的, 便利) y llevan な delante del sustantivo: 変な音. Otros son estados de un verbo en -ている: 壊れている (está roto), 混んでいる (está lleno de gente).',
    ko: 'Casi todos acaban en -하다 (복잡하다, 이상하다) y conjugan como verbos: en predicado cortés -해요, delante del sustantivo -한: 복잡한 문제, un problema complicado.',
    zh: 'En predicado llevan 很 (这本书很有意思), pero los que son verbo + 了 no: 坏了 (está roto), 订满了 (está completo).'
  },
  items: [
    /* ---------- Opinar sobre algo ---------- */
    {
      id: 'interesante', nivel: 1, grupo: 'Opinar sobre algo',
      es: { t: 'interesante', ej: 'El libro es muy interesante.', nota: 'Una sola forma para masculino y femenino.' },
      en: { t: 'interesting', ej: 'The book is very interesting.', nota: 'La persona a la que algo le interesa está interested: I\'m interested in art.' },
      fr: { t: 'intéressant', ej: 'Le livre est très intéressant.', nota: 'Femenino: intéressante.' },
      it: { t: 'interessante', ej: 'Il libro è molto interessante.', nota: 'Una sola forma en singular: un libro interessante, una storia interessante.' },
      de: { t: 'interessant', ej: 'Das Buch ist sehr interessant.' },
      ja: { t: '面白い', lec: 'おもしろい', rom: 'omoshiroi', ej: 'この本はとても面白いです。', ejrom: 'kono hon wa totemo omoshiroi desu', nota: 'Vale «interesante» y «divertido, gracioso»: el contexto decide.', alt: [{ t: '興味深い', lec: 'きょうみぶかい', rom: 'kyōmibukai', nota: 'interesante en sentido intelectual; más formal' }] },
      ko: { t: '재미있다', rom: 'jaemiitda', ej: '이 책은 아주 재미있어요.', ejrom: 'i chaegeun aju jaemiisseoyo', nota: 'Vale «interesante» y «divertido», como el japonés 面白い.', alt: [{ t: '흥미롭다', rom: 'heungmiropda', nota: 'interesante en sentido intelectual; más escrito' }] },
      zh: { t: '有意思', rom: 'yǒu yìsi', ej: '这本书很有意思。', ejrom: 'zhè běn shū hěn yǒu yìsi', alt: [{ t: '有趣', rom: 'yǒuqù', nota: 'un poco más escrito' }] }
    },
    {
      id: 'aburrido-cosa', nivel: 1, grupo: 'Opinar sobre algo', sentido: 'que aburre: una película aburrida',
      ver: ['aburrido'],
      nota: 'Aquí, lo que aburre. La persona que se aburre está en el tema de las emociones: varios idiomas usan otra palabra.',
      es: { t: 'aburrido', ej: 'La película fue muy aburrida.', nota: 'Con ser, aburre: es aburrido. Con estar, se aburre: está aburrido.' },
      en: { t: 'boring', ej: 'The movie was really boring.', nota: 'No confundir con bored, la persona que se aburre.' },
      fr: { t: 'ennuyeux', ej: 'Le film était très ennuyeux.', nota: 'Femenino: ennuyeuse. Al hablar también c\'est nul, es un rollo.' },
      it: { t: 'noioso', ej: 'Il film era molto noioso.', nota: 'La persona que se aburre está annoiata, otra palabra.' },
      de: { t: 'langweilig', ej: 'Der Film war sehr langweilig.', nota: 'La persona que se aburre: mir ist langweilig, me aburro.' },
      ja: { t: 'つまらない', rom: 'tsumaranai', ej: 'その映画はとてもつまらなかったです。', ejrom: 'sono eiga wa totemo tsumaranakatta desu', nota: 'Lo que aburre. La persona que se aburre: 退屈している (taikutsu shite iru).', alt: [{ t: '退屈', lec: 'たいくつ', rom: 'taikutsu', nota: 'adjetivo de tipo な: aburrido, monótono' }] },
      ko: { t: '재미없다', rom: 'jaemieopda', lit: 'no tener gracia', ej: '그 영화는 정말 재미없었어요.', ejrom: 'geu yeonghwaneun jeongmal jaemieopseosseoyo', nota: 'El contrario de 재미있다 (interesante).', alt: [{ t: '지루하다', rom: 'jiruhada', nota: 'aburrido por largo y monótono' }] },
      zh: { t: '无聊', rom: 'wúliáo', ej: '这部电影很无聊。', ejrom: 'zhè bù diànyǐng hěn wúliáo', nota: 'Vale para lo que aburre y para quien se aburre: 我很无聊, me aburro.', alt: [{ t: '没意思', rom: 'méi yìsi', nota: 'lo contrario de 有意思; muy hablado' }] }
    },
    {
      id: 'raro', nivel: 1, grupo: 'Opinar sobre algo', sentido: 'extraño, que sorprende',
      es: { t: 'raro', ej: 'Este café tiene un sabor raro.', alt: [{ t: 'extraño', nota: 'algo más cuidado' }] },
      en: { t: 'strange', ej: 'This coffee tastes strange.', alt: [{ t: 'weird', reg: 'informal', nota: 'muy hablado' }] },
      fr: { t: 'bizarre', ej: 'Ce café a un goût bizarre.', nota: 'Una sola forma para masculino y femenino.', alt: [{ t: 'étrange', nota: 'más cuidado o escrito' }] },
      it: { t: 'strano', ej: 'Questo caffè ha un sapore strano.', nota: 'Falso amigo: raro en italiano es «poco frecuente, escaso».' },
      de: { t: 'seltsam', ej: 'Der Kaffee schmeckt seltsam.', alt: [{ t: 'komisch', nota: 'lo más hablado; también «gracioso»' }] },
      ja: { t: '変', lec: 'へん', rom: 'hen', ej: 'このコーヒーは変な味がします。', ejrom: 'kono kōhī wa hen na aji ga shimasu', nota: 'Adjetivo de tipo な: 変な音, un ruido raro. Dicho de una persona suena despectivo.' },
      ko: { t: '이상하다', rom: 'isanghada', ej: '이 커피는 맛이 이상해요.', ejrom: 'i keopineun masi isanghaeyo' },
      zh: { t: '奇怪', rom: 'qíguài', ej: '这个咖啡的味道很奇怪。', ejrom: 'zhège kāfēi de wèidao hěn qíguài' }
    },
    {
      id: 'complicado', nivel: 1, grupo: 'Opinar sobre algo',
      es: { t: 'complicado', ej: 'El formulario es un poco complicado.' },
      en: { t: 'complicated', ej: 'The form is a bit complicated.' },
      fr: { t: 'compliqué', ej: 'Le formulaire est un peu compliqué.' },
      it: { t: 'complicato', ej: 'Il modulo è un po\' complicato.' },
      de: { t: 'kompliziert', ej: 'Das Formular ist etwas kompliziert.' },
      ja: { t: '複雑', lec: 'ふくざつ', rom: 'fukuzatsu', ej: 'この書類は少し複雑です。', ejrom: 'kono shorui wa sukoshi fukuzatsu desu', nota: 'Adjetivo de tipo な: 複雑な問題. Para algo lioso de hacer, al hablar: ややこしい (yayakoshii).' },
      ko: { t: '복잡하다', rom: 'bokjapada', ej: '이 서류는 좀 복잡해요.', ejrom: 'i seoryuneun jom bokjapaeyo', nota: 'También de sitios con mucha gente o tráfico: 길이 복잡해요, hay mucho tráfico.' },
      zh: { t: '复杂', rom: 'fùzá', ej: '这张表有点复杂。', ejrom: 'zhè zhāng biǎo yǒudiǎn fùzá', nota: '有点 delante suaviza la queja: «un poco (demasiado)».' }
    },
    { ref: 'necesario', grupo: 'Opinar sobre algo' },
    {
      id: 'sencillo', nivel: 2, grupo: 'Opinar sobre algo', sentido: 'simple, sin complicaciones',
      es: { t: 'sencillo', alt: [{ t: 'simple', nota: 'una sola forma para ambos géneros' }] },
      en: 'simple',
      fr: { t: 'simple', nota: 'Una sola forma para masculino y femenino.' },
      it: { t: 'semplice', nota: 'Una sola forma en singular.' },
      de: { t: 'einfach', nota: 'La misma palabra que «fácil».' },
      ja: { t: 'シンプル', rom: 'shinpuru', nota: 'Para diseño, estilo o ropa: シンプルな部屋. Algo sencillo de hacer: 簡単 (kantan).', alt: [{ t: '簡単', lec: 'かんたん', rom: 'kantan' }] },
      ko: { t: '간단하다', rom: 'gandanhada', alt: [{ t: '단순하다', rom: 'dansunhada', nota: 'simple, poco elaborado; de personas, ingenuo' }] },
      zh: { t: '简单', rom: 'jiǎndān' }
    },
    {
      id: 'agradable', nivel: 2, grupo: 'Opinar sobre algo',
      es: { t: 'agradable', nota: 'Una sola forma para ambos géneros.' },
      en: { t: 'nice', alt: [{ t: 'pleasant', nota: 'más cuidado' }] },
      fr: { t: 'agréable', nota: 'Una sola forma para masculino y femenino.' },
      it: 'piacevole',
      de: 'angenehm',
      ja: { t: '気持ちいい', lec: 'きもちいい', rom: 'kimochi ii', lit: 'buena sensación', nota: 'Para sensaciones: la brisa, un baño, el sol. Una persona agradable: 感じがいい (kanji ga ii).' },
      ko: { t: '기분 좋다', rom: 'gibun jota', lit: 'sentirse bien', nota: 'Para sensaciones y momentos. Un sitio agradable: 쾌적하다 (kwaejeokada).' },
      zh: { t: '愉快', rom: 'yúkuài', nota: 'Para ratos y experiencias: 周末愉快, buen fin de semana. Para una sensación física: 舒服 (shūfu).' }
    },
    {
      id: 'practico', nivel: 2, grupo: 'Opinar sobre algo', sentido: 'cómodo de usar, conveniente',
      es: 'práctico',
      en: { t: 'practical', alt: [{ t: 'handy', nota: 'muy hablado, para objetos' }, { t: 'convenient', nota: 'para sitios y horarios' }] },
      fr: { t: 'pratique', nota: 'Una sola forma para masculino y femenino.' },
      it: 'pratico',
      de: 'praktisch',
      ja: { t: '便利', lec: 'べんり', rom: 'benri', nota: 'Adjetivo de tipo な: 便利なアプリ. Es la palabra para «cómodo de usar, conveniente».' },
      ko: { t: '편리하다', rom: 'pyeollihada', nota: 'Por asimilación se pronuncia pyeolli-.' },
      zh: { t: '方便', rom: 'fāngbiàn', nota: 'Muy usado para sitios: 交通很方便, está bien comunicado. Ojo: no es 便宜 (piányi), barato.' }
    },

    /* ---------- Lugares y cosas ---------- */
    {
      id: 'moderno', nivel: 1, grupo: 'Lugares y cosas',
      es: { t: 'moderno', ej: 'Este hotel es muy moderno.' },
      en: { t: 'modern', ej: 'This hotel is very modern.' },
      fr: { t: 'moderne', ej: 'Cet hôtel est très moderne.', nota: 'Una sola forma para masculino y femenino.' },
      it: { t: 'moderno', ej: 'Questo albergo è molto moderno.' },
      de: { t: 'modern', ej: 'Das Hotel ist sehr modern.', nota: 'El acento va al final: mo-DERN.' },
      ja: { t: 'モダン', rom: 'modan', ej: 'このホテルはとてもモダンです。', ejrom: 'kono hoteru wa totemo modan desu', nota: 'Préstamo del inglés, para diseño y edificios; adjetivo de tipo な. Una ciudad o unas instalaciones modernas: 近代的 (kindaiteki); una idea moderna: 現代的 (gendaiteki).', alt: [{ t: '近代的', lec: 'きんだいてき', rom: 'kindaiteki' }, { t: '現代的', lec: 'げんだいてき', rom: 'gendaiteki' }] },
      ko: { t: '현대적이다', rom: 'hyeondaejeogida', ej: '이 호텔은 아주 현대적이에요.', ejrom: 'i hotereun aju hyeondaejeogieyo', alt: [{ t: '모던하다', rom: 'modeonhada', nota: 'préstamo del inglés, para diseño' }] },
      zh: { t: '现代', rom: 'xiàndài', ej: '这家酒店很现代。', ejrom: 'zhè jiā jiǔdiàn hěn xiàndài', alt: [{ t: '现代化', rom: 'xiàndàihuà', nota: 'modernizado: ciudades, instalaciones' }] }
    },
    {
      id: 'antiguo', nivel: 1, grupo: 'Lugares y cosas', sentido: 'con muchos años de historia: una ciudad antigua',
      ver: ['viejo'],
      es: { t: 'antiguo', ej: 'Esta ciudad es muy antigua.', nota: 'Viejo suena a gastado; antiguo, a historia.' },
      en: { t: 'old', ej: 'This city is very old.', nota: 'Old vale para viejo y antiguo. Ancient es de la Antigüedad; antique, un objeto de anticuario.', alt: [{ t: 'historic', nota: 'con valor histórico: a historic building' }] },
      fr: { t: 'ancien', ej: 'Cette ville est très ancienne.', nota: 'Femenino: ancienne. Delante del sustantivo cambia de sentido: un ancien collègue, un excompañero.' },
      it: { t: 'antico', ej: 'Questa città è molto antica.', nota: 'Plural: antichi, antiche. Lo simplemente viejo es vecchio.' },
      de: { t: 'alt', ej: 'Die Stadt ist sehr alt.', nota: 'La misma palabra que «viejo». Para muebles y objetos de valor: antik. El casco antiguo: die Altstadt.' },
      ja: { t: '古い', lec: 'ふるい', rom: 'furui', ej: 'この町はとても古いです。', ejrom: 'kono machi wa totemo furui desu', nota: 'La misma palabra que «viejo».', alt: [{ t: '歴史のある', lec: 'れきしのある', rom: 'rekishi no aru', lit: 'que tiene historia', nota: 'con valor histórico' }] },
      ko: { t: '오래되다', rom: 'oraedoeda', ej: '이 도시는 아주 오래됐어요.', ejrom: 'i dosineun aju oraedwaesseoyo', nota: 'La misma palabra que «viejo»; delante del sustantivo, 오래된: 오래된 도시.' },
      zh: { t: '古老', rom: 'gǔlǎo', ej: '这座城市很古老。', ejrom: 'zhè zuò chéngshì hěn gǔlǎo', nota: 'Con historia. Lo viejo y gastado es 旧 (jiù); una casa antigua también 老房子 (lǎo fángzi).' }
    },
    {
      id: 'tipico', nivel: 1, grupo: 'Lugares y cosas', sentido: 'propio de un lugar: un plato típico',
      es: { t: 'típico', ej: '¿Cuál es el plato típico de aquí?' },
      en: { t: 'traditional', ej: 'What\'s the traditional dish here?', nota: 'Typical existe, pero para comida y fiestas de un lugar suena más natural traditional o local.', alt: [{ t: 'local' }, { t: 'typical', nota: 'más bien «característico, lo de siempre»' }] },
      fr: { t: 'typique', ej: 'Quel est le plat typique d\'ici ?', nota: 'Una sola forma para masculino y femenino.' },
      it: { t: 'tipico', ej: 'Qual è il piatto tipico della zona?' },
      de: { t: 'typisch', ej: 'Was ist ein typisches Gericht von hier?', nota: 'Muy usado también para costumbres: typisch deutsch, muy alemán.' },
      ja: { t: '名物', lec: 'めいぶつ', rom: 'meibutsu', lit: 'cosa famosa', aprox: true, ej: 'この町の名物は何ですか。', ejrom: 'kono machi no meibutsu wa nan desu ka', nota: 'Es sustantivo: la especialidad famosa de un lugar. Típico en el sentido de «característico»: 典型的 (tenkeiteki).' },
      ko: { t: '대표적인', rom: 'daepyojeogin', lit: 'representativo', aprox: true, ej: '이 지역의 대표적인 음식이 뭐예요?', ejrom: 'i jiyeogui daepyojeogin eumsigi mwoyeyo', nota: 'Solo delante del sustantivo. La especialidad de un sitio también es 명물 (myeongmul).' },
      zh: { t: '特色', rom: 'tèsè', lit: 'color especial', aprox: true, ej: '这里有什么特色菜？', ejrom: 'zhèlǐ yǒu shénme tèsè cài', nota: 'Característico, propio: 特色菜, plato típico. Auténtico, de aquí de verdad: 地道 (dìdao).' }
    },
    {
      id: 'concurrido', nivel: 1, grupo: 'Lugares y cosas', sentido: 'lleno de gente',
      es: { t: 'concurrido', ej: 'Hoy el mercado está muy concurrido.', alt: [{ t: 'lleno de gente', nota: 'lo más hablado' }] },
      en: { t: 'crowded', ej: 'The market is very crowded today.', alt: [{ t: 'busy', nota: 'calles, tiendas y horas punta' }] },
      fr: { t: 'bondé', ej: 'Le marché est bondé aujourd\'hui.', nota: 'Lleno a tope. Más suave: il y a du monde, hay gente.', alt: [{ t: 'animé', nota: 'con gente y ambiente' }] },
      it: { t: 'affollato', ej: 'Oggi il mercato è molto affollato.' },
      de: { t: 'voll', ej: 'Der Markt ist heute sehr voll.', nota: 'La misma palabra que «lleno».', alt: [{ t: 'überfüllt', nota: 'abarrotado' }] },
      ja: { t: '混んでいる', lec: 'こんでいる', rom: 'konde iru', ej: '今日は市場がとても混んでいます。', ejrom: 'kyō wa ichiba ga totemo konde imasu', nota: 'Estado del verbo 混む. Lo contrario, con sitio libre: 空いている (suite iru).' },
      ko: { t: '붐비다', rom: 'bumbida', ej: '오늘은 시장이 많이 붐벼요.', ejrom: 'oneureun sijang-i mani bumbyeoyo', alt: [{ t: '사람이 많다', rom: 'sarami manta', lit: 'haber mucha gente', nota: 'lo más hablado' }] },
      zh: { t: '拥挤', rom: 'yōngjǐ', ej: '今天的市场很拥挤。', ejrom: 'jīntiān de shìchǎng hěn yōngjǐ', nota: 'Al hablar es más natural 人很多, hay mucha gente.', alt: [{ t: '人很多', rom: 'rén hěn duō', lit: 'gente muy mucha' }] }
    },
    { ref: 'comodo', grupo: 'Lugares y cosas' },
    { ref: 'peligroso', grupo: 'Lugares y cosas' },
    { ref: 'seguro', grupo: 'Lugares y cosas' },
    { ref: 'famoso', grupo: 'Lugares y cosas' },
    {
      id: 'tradicional', nivel: 2, grupo: 'Lugares y cosas',
      es: { t: 'tradicional', nota: 'Una sola forma para ambos géneros.' },
      en: 'traditional',
      fr: { t: 'traditionnel', nota: 'Femenino: traditionnelle.' },
      it: 'tradizionale',
      de: 'traditionell',
      ja: { t: '伝統的', lec: 'でんとうてき', rom: 'dentōteki', nota: 'Adjetivo de tipo な: 伝統的な祭り. Lo japonés tradicional suele llevar 和 (wa): 和食, comida japonesa.' },
      ko: { t: '전통적이다', rom: 'jeontongjeogida', nota: 'Delante del sustantivo es muy frecuente 전통 solo: 전통 음식, comida tradicional.' },
      zh: { t: '传统', rom: 'chuántǒng', nota: 'Delante del sustantivo, a menudo sin 的: 传统节日, fiesta tradicional.' }
    },
    {
      id: 'centrico', nivel: 2, grupo: 'Lugares y cosas', sentido: 'en el centro de la ciudad: un piso céntrico',
      es: 'céntrico',
      en: { t: 'central', nota: 'Muy natural también: in the center, o downtown en EE. UU.' },
      fr: { t: 'central', nota: 'De un piso se dice mucho bien situé o en centre-ville.', alt: [{ t: 'bien situé', lit: 'bien situado' }] },
      it: { t: 'centrale', nota: 'Una sola forma en singular: una zona centrale.' },
      de: { t: 'zentral', nota: 'Muy usado: zentral gelegen, en buena ubicación céntrica.' },
      ja: { t: '駅に近い', lec: 'えきにちかい', rom: 'eki ni chikai', lit: 'cerca de la estación', aprox: true, nota: 'Un piso se valora sobre todo por la distancia a la estación. El centro de la ciudad: 都心 (toshin) o 中心部 (chūshinbu).' },
      ko: { t: '시내에 있다', rom: 'sinaee itda', lit: 'estar en el centro', aprox: true, nota: 'También se valora mucho estar junto al metro: 역세권 (yeoksegwon), zona cerca de una estación.' },
      zh: { t: '市中心', rom: 'shì zhōngxīn', lit: 'centro de la ciudad', aprox: true, nota: 'Es sustantivo: 在市中心, en el centro. Bien situado: 位置好 (wèizhì hǎo).' }
    },
    {
      id: 'ancho', nivel: 2, grupo: 'Lugares y cosas',
      es: 'ancho',
      en: 'wide',
      fr: { t: 'large', nota: 'Falso amigo: large es «ancho»; lo largo es long.' },
      it: { t: 'largo', nota: 'Falso amigo: largo es «ancho»; lo largo es lungo.' },
      de: { t: 'breit', alt: [{ t: 'weit', nota: 'ropa holgada: eine weite Hose' }] },
      ja: { t: '広い', lec: 'ひろい', rom: 'hiroi', nota: 'Vale «ancho» y «espacioso»: 広い部屋, una habitación grande.' },
      ko: { t: '넓다', rom: 'neolda', nota: 'Vale «ancho» y «espacioso». Predicado cortés: 넓어요 (neolbeoyo).' },
      zh: { t: '宽', rom: 'kuān', nota: 'Una calle o un río. Una casa espaciosa: 宽敞 (kuānchang).' }
    },
    {
      id: 'estrecho', nivel: 2, grupo: 'Lugares y cosas',
      es: 'estrecho',
      en: { t: 'narrow', alt: [{ t: 'tight', nota: 'ropa que aprieta' }] },
      fr: { t: 'étroit', nota: 'Femenino: étroite.' },
      it: 'stretto',
      de: { t: 'eng', alt: [{ t: 'schmal', nota: 'de poca anchura: eine schmale Straße' }] },
      ja: { t: '狭い', lec: 'せまい', rom: 'semai', nota: 'Vale «estrecho» y «pequeño» de espacio: 狭い部屋, una habitación pequeña.' },
      ko: { t: '좁다', rom: 'jopda', nota: 'Como en japonés, vale también para un espacio pequeño.' },
      zh: { t: '窄', rom: 'zhǎi', nota: 'Una calle estrecha: 路很窄. Un piso pequeño se dice más bien 小.' }
    },

    /* ---------- Cómo está ---------- */
    {
      id: 'roto', nivel: 1, grupo: 'Cómo está', sentido: 'que no funciona o está partido',
      es: { t: 'roto', ej: 'Mi móvil está roto.', alt: [{ t: 'estropeado', nota: 'aparato que no funciona' }] },
      en: { t: 'broken', ej: 'My phone is broken.', alt: [{ t: 'out of order', nota: 'en carteles: máquinas, ascensores' }] },
      fr: { t: 'cassé', ej: 'Mon téléphone est cassé.', nota: 'Un aparato que no funciona: en panne. L\'ascenseur est en panne.', alt: [{ t: 'en panne' }] },
      it: { t: 'rotto', ej: 'Il mio telefono è rotto.', alt: [{ t: 'guasto', nota: 'aparato averiado' }] },
      de: { t: 'kaputt', ej: 'Mein Handy ist kaputt.', nota: 'Coloquial y vale para todo. Más formal: defekt.' },
      ja: { t: '壊れている', lec: 'こわれている', rom: 'kowarete iru', ej: '携帯が壊れています。', ejrom: 'keitai ga kowarete imasu', nota: 'Estado del verbo 壊れる (romperse). Algo partido en trozos (vaso, plato): 割れている (warete iru).' },
      ko: { t: '고장 나다', rom: 'gojang nada', lit: 'producirse una avería', ej: '핸드폰이 고장 났어요.', ejrom: 'haendeuponi gojang nasseoyo', nota: 'Para aparatos. Algo partido (vaso, plato): 깨지다 (kkaejida).' },
      zh: { t: '坏了', rom: 'huài le', ej: '我的手机坏了。', ejrom: 'wǒ de shǒujī huài le', nota: 'Verbo + 了: no lleva 很. Algo partido en trozos: 碎了 (suì le).' }
    },
    { ref: 'lleno', grupo: 'Cómo está' },
    { ref: 'vacio', grupo: 'Cómo está' },
    {
      id: 'completo', nivel: 2, grupo: 'Cómo está', sentido: 'sin plazas libres: el hotel está completo',
      es: 'completo',
      en: { t: 'fully booked', alt: [{ t: 'full' }, { t: 'no vacancy', nota: 'el cartel de los hoteles' }] },
      fr: { t: 'complet', nota: 'Femenino: complète. Es el cartel de hoteles y espectáculos.' },
      it: { t: 'al completo', nota: 'L\'albergo è al completo. Entradas agotadas: esaurito.' },
      de: { t: 'ausgebucht', lit: 'reservado del todo', alt: [{ t: 'voll' }] },
      ja: { t: '満室', lec: 'まんしつ', rom: 'manshitsu', lit: 'habitaciones llenas', nota: 'Para hoteles. Restaurantes, trenes y aviones: 満席 (manseki), asientos llenos.', alt: [{ t: '満席', lec: 'まんせき', rom: 'manseki' }] },
      ko: { t: '만실', rom: 'mansil', nota: 'Para hoteles. Entradas o billetes agotados: 매진 (maejin).', alt: [{ t: '매진', rom: 'maejin', nota: 'agotado: entradas, billetes' }] },
      zh: { t: '订满了', rom: 'dìngmǎn le', lit: 'reservado lleno', nota: 'Verbo + resultado + 了, sin 很. En el cartel de un hotel: 客满 (kèmǎn).' }
    },
    {
      id: 'disponible', nivel: 2, grupo: 'Cómo está',
      es: { t: 'disponible', nota: 'Una sola forma para ambos géneros.' },
      en: 'available',
      fr: 'disponible',
      it: 'disponibile',
      de: { t: 'verfügbar', alt: [{ t: 'frei', nota: 'habitaciones, mesas, citas' }] },
      ja: { t: '利用できる', lec: 'りようできる', rom: 'riyō dekiru', lit: 'poder usarse', aprox: true, nota: 'Para servicios. Una habitación o mesa libre: 空いている (aite iru). Una persona disponible: 都合がいい (tsugō ga ii).' },
      ko: { t: '이용 가능하다', rom: 'iyong ganeunghada', lit: 'posible de usar', aprox: true, nota: 'Para servicios. Una habitación o mesa libre: 비어 있다 (bieo itda); una persona disponible: 시간이 되다 (sigani doeda).' },
      zh: { t: '可用', rom: 'kěyòng', aprox: true, nota: 'Más bien escrito. Al hablar: 还有房间吗？, ¿hay habitaciones disponibles?; una persona: 有空 (yǒu kòng).' }
    },

    /* ---------- Personas ---------- */
    {
      id: 'puntual', nivel: 1, grupo: 'Personas',
      es: { t: 'puntual', ej: 'Mi jefe siempre es muy puntual.', nota: 'Una sola forma para ambos géneros.' },
      en: { t: 'punctual', ej: 'My boss is always very punctual.', nota: 'Al hablar es más frecuente on time: he\'s always on time.', alt: [{ t: 'on time' }] },
      fr: { t: 'ponctuel', ej: 'Mon chef est toujours très ponctuel.', nota: 'Femenino: ponctuelle.' },
      it: { t: 'puntuale', ej: 'Il mio capo è sempre molto puntuale.' },
      de: { t: 'pünktlich', ej: 'Mein Chef ist immer sehr pünktlich.', nota: 'Llegar tarde: unpünktlich sein, o zu spät kommen.' },
      ja: { t: '時間に正確', lec: 'じかんにせいかく', rom: 'jikan ni seikaku', lit: 'exacto con el tiempo', ej: '上司はいつも時間に正確です。', ejrom: 'jōshi wa itsumo jikan ni seikaku desu', alt: [{ t: '時間を守る', lec: 'じかんをまもる', rom: 'jikan o mamoru', lit: 'respetar la hora' }] },
      ko: { t: '시간을 잘 지키다', rom: 'siganeul jal jikida', lit: 'cumplir bien la hora', ej: '저희 팀장님은 항상 시간을 잘 지켜요.', ejrom: 'jeohui timjangnimeun hangsang siganeul jal jikyeoyo', nota: 'No hay un adjetivo de uso diario: se dice con el verbo.' },
      zh: { t: '准时', rom: 'zhǔnshí', ej: '我的老板总是很准时。', ejrom: 'wǒ de lǎobǎn zǒngshì hěn zhǔnshí' }
    },
    {
      id: 'seguro-certeza', nivel: 1, grupo: 'Personas', sentido: 'convencido: ¿estás seguro?',
      ver: ['seguro'],
      es: { t: 'seguro', ej: 'No estoy seguro de la hora.', nota: 'Con estar: estoy seguro. Es seguro (sin peligro) es otro sentido.' },
      en: { t: 'sure', ej: 'I\'m not sure about the time.', nota: 'Safe es el otro «seguro», sin peligro.' },
      fr: { t: 'sûr', ej: 'Je ne suis pas sûr de l\'heure.', nota: 'Femenino: sûre. También certain.' },
      it: { t: 'sicuro', ej: 'Non sono sicuro dell\'orario.' },
      de: { t: 'sicher', ej: 'Ich bin mir bei der Uhrzeit nicht sicher.', nota: 'Lo más habitual con mir: ich bin mir sicher, estoy seguro.' },
      ja: { t: '確か', lec: 'たしか', rom: 'tashika', aprox: true, ej: '本当に確かですか。', ejrom: 'hontō ni tashika desu ka', nota: 'Se dice de la información: 確かです, es seguro. «No estoy seguro» suele ser よく分かりません (no lo sé bien).' },
      ko: { t: '확실하다', rom: 'hwaksilhada', aprox: true, ej: '시간은 확실하지 않아요.', ejrom: 'siganeun hwaksilhaji anayo', nota: 'Se dice de la información, no de la persona. «Estoy seguro»: 확신해요 (hwaksinhaeyo).' },
      zh: { t: '确定', rom: 'quèdìng', ej: '我不太确定时间。', ejrom: 'wǒ bú tài quèdìng shíjiān', nota: 'Funciona como verbo: 你确定吗？, ¿estás seguro?' }
    },
    {
      id: 'ordenado', nivel: 2, grupo: 'Personas', sentido: 'que pone las cosas en su sitio',
      es: 'ordenado',
      en: { t: 'tidy', alt: [{ t: 'organized', nota: 'persona metódica' }] },
      fr: { t: 'ordonné', nota: 'De personas. Una habitación ordenada: une chambre rangée.' },
      it: 'ordinato',
      de: { t: 'ordentlich', alt: [{ t: 'aufgeräumt', nota: 'una habitación ordenada' }] },
      ja: { t: 'きちんとした', rom: 'kichinto shita', nota: 'De personas. Una habitación ordenada: 片付いている.', alt: [{ t: '片付いている', lec: 'かたづいている', rom: 'katazuite iru', nota: 'sitio ordenado' }] },
      ko: { t: '깔끔하다', rom: 'kkalkkeumhada', nota: 'Ordenado y limpio, de personas y de sitios.' },
      zh: { t: '整齐', rom: 'zhěngqí', nota: 'De cosas y lugares. Una persona ordenada: 爱整洁 (ài zhěngjié).' }
    },
    {
      id: 'desordenado', nivel: 2, grupo: 'Personas',
      es: 'desordenado',
      en: 'messy',
      fr: { t: 'désordonné', nota: 'De personas. Una habitación desordenada: en désordre.' },
      it: 'disordinato',
      de: { t: 'unordentlich', alt: [{ t: 'chaotisch', nota: 'muy hablado: caótico' }] },
      ja: { t: '散らかっている', lec: 'ちらかっている', rom: 'chirakatte iru', nota: 'De sitios. Una persona desordenada o descuidada: だらしない (darashinai).' },
      ko: { t: '지저분하다', rom: 'jijeobunhada', nota: 'Desordenado y algo sucio.' },
      zh: { t: '乱', rom: 'luàn', nota: '房间很乱, la habitación está desordenada.' }
    },
    {
      id: 'rico', nivel: 2, grupo: 'Personas', sentido: 'con mucho dinero',
      es: { t: 'rico', nota: 'Con estar cambia: la comida está rica, sabe bien.' },
      en: 'rich',
      fr: 'riche',
      it: 'ricco',
      de: 'reich',
      ja: { t: '金持ち', lec: 'かねもち', rom: 'kanemochi', nota: 'Es sustantivo: お金持ちです, es rico. Con お suena más educado.' },
      ko: { t: '부자', rom: 'buja', nota: 'Es sustantivo: 부자예요, es rico. Más escrito: 부유하다 (buyuhada).' },
      zh: { t: '有钱', rom: 'yǒuqián', lit: 'tener dinero', nota: 'Lo más hablado: 他很有钱. Un país rico: 富裕 (fùyù).' }
    },
    {
      id: 'pobre', nivel: 2, grupo: 'Personas', sentido: 'con poco dinero',
      es: { t: 'pobre', nota: 'Delante del sustantivo es «desgraciado»: el pobre hombre.' },
      en: 'poor',
      fr: { t: 'pauvre', nota: 'Como en español, delante del sustantivo es «desgraciado»: un pauvre homme.' },
      it: { t: 'povero', nota: 'Igual que en español: povero ragazzo, pobre chico.' },
      de: 'arm',
      ja: { t: '貧しい', lec: 'まずしい', rom: 'mazushii', nota: 'Algo escrito; al hablar se dice お金がない (no tener dinero).' },
      ko: { t: '가난하다', rom: 'gananhada' },
      zh: { t: '穷', rom: 'qióng' }
    }
  ]
});
