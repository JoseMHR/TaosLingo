/* Vocabulario · Verbos esenciales */
LINGO.tema('verbos', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'Ser y estar son dos verbos distintos solo en español (y a medias en italiano): casi todas las demás lenguas usan uno solo.',
    en: 'Un solo "to be" para ser y estar. Ojo con los phrasal verbs (wake up, go out, come back): la partícula es parte del verbo.',
    de: 'Los verbos separables se parten en la frase: aufstehen → ich stehe um 7 Uhr auf (el prefijo salta al final).',
    ja: 'El verbo va al final de la frase y no cambia por persona: la cortesía está en la terminación (食べる → 食べます). La forma que ves aquí es la de diccionario.',
    ko: 'Verbo al final y una sola forma de diccionario terminada en -다; la cortesía va en la terminación (하다 → 해요 / 합니다).',
    zh: 'Los verbos no cambian nunca: ni por persona ni por tiempo. 吃 es "comer", "como" y "comió"; el tiempo lo marcan otras palabras.'
  },
  items: [
    /* ---------- Ser, estar y tener ---------- */
    {
      id: 'ser', nivel: 1, grupo: 'Ser, estar y tener',
      nota: 'Inglés, francés y alemán funden ser y estar en un solo verbo: la trampa inversa más famosa. En japonés, coreano y chino no hay infinitivo como tal: se usa la forma de diccionario (la que ves aquí).',
      es: { t: 'ser', ej: 'Soy estudiante.', nota: 'soy / eres / es' },
      en: { t: 'to be', ej: 'She is my sister.', nota: 'am / are / is. Un solo verbo para ser y estar.' },
      fr: { t: 'être', ej: 'Je suis étudiant.', nota: 'je suis / tu es / il est. También para estar.' },
      it: { t: 'essere', ej: 'Sono di Madrid.', nota: 'sono / sei / è' },
      de: { t: 'sein', ej: 'Ich bin Student.', nota: 'ich bin / du bist. También para estar.' },
      ja: { t: 'だ', rom: 'da', ej: '私は学生だ。', ejrom: 'watashi wa gakusei da', nota: 'Cópula: se pega al nombre (学生だ, "soy estudiante"). Cortés: です (desu). Para existir/estar, ある e いる: ver "estar".' },
      ko: { t: '이다', rom: 'ida', ej: '저는 학생이에요.', ejrom: 'jeoneun haksaeng-ieyo', nota: 'Cópula: se pega al nombre. Cortés: 이에요/예요 (ieyo/yeyo) o 입니다 (imnida).' },
      zh: { t: '是', rom: 'shì', ej: '我是学生。', ejrom: 'wǒ shì xuéshēng', nota: 'No se usa con adjetivos: "soy alto" es 我很高 (wǒ hěn gāo), sin 是.' }
    },
    {
      id: 'estar', nivel: 1, grupo: 'Ser, estar y tener',
      es: { t: 'estar', ej: 'Estoy en casa ahora.', nota: 'estoy / estás / está' },
      en: { t: 'to be', ej: 'She is at home now.', nota: 'El mismo verbo que "ser": el contexto manda.' },
      fr: { t: 'être', ej: 'Il est à la maison.', nota: 'También "estar" es être; para salud se usa aller: ça va ?' },
      it: { t: 'stare', ej: 'Oggi sto bene.', nota: 'sto / stai / sta. Menos amplio que "estar": para lugares se usa essere (sono a casa); stare va con salud, estados y el gerundio.', alt: [{ t: 'essere', nota: 'para ubicación: sono a casa' }] },
      de: { t: 'sein', ej: 'Wir sind jetzt zu Hause.', nota: 'También "estar" es sein.' },
      ja: { t: 'いる', rom: 'iru', ej: '猫が部屋にいる。', ejrom: 'neko ga heya ni iru', nota: 'Para seres animados (personas, animales). Para cosas inanimadas: ある (aru).', alt: [{ t: 'ある', rom: 'aru', nota: 'cosas, plantas, hechos' }] },
      ko: { t: '있다', rom: 'itda', ej: '지금 집에 있어요.', ejrom: 'jigeum jibe isseoyo', nota: 'Vale para estar, tener y haber: un solo verbo para las tres ideas.' },
      zh: { t: '在', rom: 'zài', ej: '我现在在家。', ejrom: 'wǒ xiànzài zài jiā', nota: 'Solo para ubicación (estar en un lugar). Con adjetivos no hace falta verbo: 我很好 (wǒ hěn hǎo), "estoy bien".' }
    },
    {
      id: 'tener', nivel: 1, grupo: 'Ser, estar y tener',
      es: { t: 'tener', ej: 'Tengo dos hermanos.', nota: 'tengo / tienes / tiene' },
      en: { t: 'to have', ej: 'I have two brothers.', nota: 'have / has' },
      fr: { t: 'avoir', ej: 'J\'ai deux frères.', nota: 'j\'ai / tu as / il a' },
      it: { t: 'avere', ej: 'Ho due fratelli.', nota: 'ho / hai / ha' },
      de: { t: 'haben', ej: 'Ich habe zwei Brüder.', nota: 'ich habe / du hast' },
      ja: { t: '持つ', lec: 'もつ', rom: 'motsu', ej: 'カギを持っています。', ejrom: 'kagi o motte imasu', nota: 'Muy a menudo la posesión se expresa con ある: 車がある (kuruma ga aru), "tengo coche" (lit. "me existe coche").' },
      ko: { t: '있다', rom: 'itda', ej: '차가 있어요.', ejrom: 'chaga isseoyo', nota: 'El mismo verbo que estar/haber: la posesión se dice con 있다 (차가 있어요, "tengo coche").', alt: [{ t: '가지다', rom: 'gajida', nota: 'poseer, más literal' }] },
      zh: { t: '有', rom: 'yǒu', ej: '我有一辆车。', ejrom: 'wǒ yǒu yí liàng chē', nota: 'También significa "hay": mismo carácter para tener y para la existencia.' }
    },
    {
      id: 'haber-hay', nivel: 1, grupo: 'Ser, estar y tener',
      sentido: 'existencia: hay pan',
      es: { t: 'hay', ej: 'Hay pan en la mesa.', nota: 'Una sola forma para singular y plural: "hay un pan", "hay dos panes".' },
      en: { t: 'there is / there are', ej: 'There is bread on the table.', nota: 'Sí cambia con el número: there is one, there are two.' },
      fr: { t: 'il y a', ej: 'Il y a du pain.', lit: 'él allí tiene' },
      it: { t: 'c\'è / ci sono', ej: 'C\'è pane sul tavolo.', nota: 'c\'è para singular, ci sono para plural.' },
      de: { t: 'es gibt', ej: 'Hier gibt es Brot.', lit: 'eso da' },
      ja: { t: 'ある', rom: 'aru', ej: '机の上にパンがある。', ejrom: 'tsukue no ue ni pan ga aru', nota: 'Para cosas inanimadas; para personas y animales, いる (iru).' },
      ko: { t: '있다', rom: 'itda', ej: '빵이 있어요.', ejrom: 'ppang-i isseoyo' },
      zh: { t: '有', rom: 'yǒu', ej: '桌子上有面包。', ejrom: 'zhuōzi shàng yǒu miànbāo', nota: 'El mismo verbo que "tener".' }
    },

    /* ---------- Acciones del día ---------- */
    {
      id: 'hacer', nivel: 1, grupo: 'Acciones del día',
      es: { t: 'hacer', ej: 'Hago la cena cada día.', nota: 'hago / haces / hace' },
      en: { t: 'to do', ej: 'I do my homework every day.', nota: 'Inglés reparte "hacer" en dos: do (actividades) y make (crear, producir).', alt: [{ t: 'to make', nota: 'crear, fabricar: make dinner' }] },
      fr: { t: 'faire', ej: 'Je fais mes devoirs.', nota: 'je fais. Sirve para todo: no hay división do/make.' },
      it: { t: 'fare', ej: 'Oggi faccio la spesa.', nota: 'faccio / fai / fa' },
      de: { t: 'machen', ej: 'Ich mache heute die Hausaufgaben.', nota: 'Solapa con tun casi como do/make, pero sin regla clara: machen es lo habitual.', alt: [{ t: 'tun' }] },
      ja: { t: 'する', rom: 'suru', ej: '宿題をします。', ejrom: 'shukudai o shimasu', nota: 'Irregular: します (shimasu). Se pega a mil sustantivos para formar verbos: 勉強する (estudiar), 料理する (cocinar).' },
      ko: { t: '하다', rom: 'hada', ej: '숙제를 해요.', ejrom: 'sukjereul haeyo', nota: 'Igual que en japonés: se pega a sustantivos (공부하다, estudiar). Cortés: 해요 (haeyo) / 합니다 (hamnida).' },
      zh: { t: '做', rom: 'zuò', ej: '我做作业。', ejrom: 'wǒ zuò zuòyè' }
    },
    {
      id: 'ir', nivel: 1, grupo: 'Acciones del día',
      es: { t: 'ir', ej: 'Voy al trabajo en metro.', nota: 'voy / vas / va' },
      en: { t: 'to go', ej: 'I go to work by subway.', nota: 'Pasado irregular: went.' },
      fr: { t: 'aller', ej: 'Je vais au travail en métro.', nota: 'je vais / tu vas / il va' },
      it: { t: 'andare', ej: 'Vado al lavoro in metro.', nota: 'vado / vai / va' },
      de: { t: 'gehen', ej: 'Ich gehe jetzt nach Hause.', nota: 'ich gehe / du gehst' },
      ja: { t: '行く', lec: 'いく', rom: 'iku', ej: '会社へ行きます。', ejrom: 'kaisha e ikimasu', nota: 'Irregular solo en las formas en -te/-ta: 行って (itte), 行った (itta).' },
      ko: { t: '가다', rom: 'gada', ej: '학교에 가요.', ejrom: 'hakgyoe gayo' },
      zh: { t: '去', rom: 'qù', ej: '我去上班。', ejrom: 'wǒ qù shàngbān' }
    },
    {
      id: 'venir', nivel: 1, grupo: 'Acciones del día',
      es: { t: 'venir', ej: 'Vengo a casa a las seis.', nota: 'vengo / vienes / viene' },
      en: { t: 'to come', ej: 'I come home at six.' },
      fr: { t: 'venir', ej: 'Il vient à six heures.', nota: 'je viens / tu viens' },
      it: { t: 'venire', ej: 'Vengo a casa alle sei.', nota: 'vengo / vieni / viene' },
      de: { t: 'kommen', ej: 'Ich komme um sechs nach Hause.', nota: 'ich komme / du kommst' },
      ja: { t: '来る', lec: 'くる', rom: 'kuru', ej: '六時に来ます。', ejrom: 'rokuji ni kimasu', nota: 'Irregular: 来ます (kimasu), 来た (kita).' },
      ko: { t: '오다', rom: 'oda', ej: '여섯 시에 와요.', ejrom: 'yeoseot sie wayo' },
      zh: { t: '来', rom: 'lái', ej: '我六点来。', ejrom: 'wǒ liù diǎn lái' }
    },
    {
      id: 'comer', nivel: 1, grupo: 'Acciones del día',
      es: { t: 'comer', ej: 'Como arroz todos los días.' },
      en: { t: 'to eat', ej: 'I eat rice every day.' },
      fr: { t: 'manger', ej: 'Je mange du riz tous les jours.' },
      it: { t: 'mangiare', ej: 'Mangio spesso la pasta.' },
      de: { t: 'essen', ej: 'Ich esse jeden Tag Reis.', nota: 'Irregular: ich esse / du isst.' },
      ja: { t: '食べる', lec: 'たべる', rom: 'taberu', ej: 'ご飯を食べます。', ejrom: 'gohan o tabemasu' },
      ko: { t: '먹다', rom: 'meokda', ej: '밥을 먹어요.', ejrom: 'babeul meogeoyo' },
      zh: { t: '吃', rom: 'chī', ej: '我吃米饭。', ejrom: 'wǒ chī mǐfàn' }
    },
    {
      id: 'beber', nivel: 1, grupo: 'Acciones del día',
      es: { t: 'beber', ej: 'Bebo agua con la comida.' },
      en: { t: 'to drink', ej: 'I drink water with meals.' },
      fr: { t: 'boire', ej: 'Je bois de l\'eau.' },
      it: { t: 'bere', ej: 'Bevo molta acqua.', nota: 'Irregular en presente: bevo / bevi / beve.' },
      de: { t: 'trinken', ej: 'Ich trinke viel Wasser.' },
      ja: { t: '飲む', lec: 'のむ', rom: 'nomu', ej: '水を飲みます。', ejrom: 'mizu o nomimasu' },
      ko: { t: '마시다', rom: 'masida', ej: '물을 마셔요.', ejrom: 'mureul masyeoyo' },
      zh: { t: '喝', rom: 'hē', ej: '我喝水。', ejrom: 'wǒ hē shuǐ' }
    },
    {
      id: 'dormir', nivel: 2, grupo: 'Acciones del día',
      es: { t: 'dormir', nota: 'duermo / duermes / duerme' },
      en: 'to sleep',
      fr: 'dormir',
      it: 'dormire',
      de: { t: 'schlafen', nota: 'Irregular: du schläfst.' },
      ja: { t: '寝る', lec: 'ねる', rom: 'neru', nota: 'Acostarse es 寝る también; el contexto decide.' },
      ko: { t: '자다', rom: 'jada' },
      zh: { t: '睡觉', rom: 'shuìjiào', lit: 'dormir-sueño' }
    },
    {
      id: 'despertarse', nivel: 2, grupo: 'Acciones del día',
      sentido: 'despertarse y levantarse',
      es: { t: 'despertarse', alt: [{ t: 'levantarse', nota: 'salir de la cama' }] },
      en: { t: 'to wake up', alt: [{ t: 'to get up', nota: 'levantarse' }] },
      fr: { t: 'se réveiller', alt: [{ t: 'se lever', nota: 'levantarse' }] },
      it: { t: 'svegliarsi', alt: [{ t: 'alzarsi', nota: 'levantarse' }] },
      de: { t: 'aufwachen', nota: 'Verbo separable: ich wache um 7 Uhr auf — el prefijo auf salta al final de la frase.', alt: [{ t: 'aufstehen', nota: 'levantarse; también separable: ich stehe um 7 Uhr auf' }] },
      ja: { t: '起きる', lec: 'おきる', rom: 'okiru', nota: 'Vale para despertarse y levantarse.' },
      ko: { t: '일어나다', rom: 'ireonada', nota: 'Vale para despertarse y levantarse.' },
      zh: { t: '起床', rom: 'qǐchuáng', lit: 'levantarse-cama', nota: 'Es "levantarse"; despertarse (abrir los ojos) es 醒 (xǐng).' }
    },
    {
      id: 'trabajar', nivel: 1, grupo: 'Acciones del día',
      es: { t: 'trabajar', ej: 'Trabajo en una oficina.' },
      en: { t: 'to work', ej: 'I work in an office.' },
      fr: { t: 'travailler', ej: 'Je travaille dans un bureau.' },
      it: { t: 'lavorare', ej: 'Lavoro in un ufficio.' },
      de: { t: 'arbeiten', ej: 'Ich arbeite in einem Büro.' },
      ja: { t: '働く', lec: 'はたらく', rom: 'hataraku', ej: '会社で働いています。', ejrom: 'kaisha de hataraite imasu' },
      ko: { t: '일하다', rom: 'ilhada', lit: 'trabajo-hacer', ej: '회사에서 일해요.', ejrom: 'hoesaeseo ilhaeyo' },
      zh: { t: '工作', rom: 'gōngzuò', ej: '我在公司工作。', ejrom: 'wǒ zài gōngsī gōngzuò', nota: 'Es a la vez el nombre "trabajo" y el verbo "trabajar".' }
    },
    {
      id: 'descansar', nivel: 2, grupo: 'Acciones del día',
      es: 'descansar',
      en: 'to rest',
      fr: 'se reposer',
      it: 'riposarsi',
      de: { t: 'sich ausruhen', nota: 'Reflexivo y separable: ich ruhe mich aus.' },
      ja: { t: '休む', lec: 'やすむ', rom: 'yasumu', nota: 'También "faltar" (a clase, al trabajo) y "tomarse vacaciones".' },
      ko: { t: '쉬다', rom: 'swida' },
      zh: { t: '休息', rom: 'xiūxi' }
    },
    {
      id: 'salir', nivel: 2, grupo: 'Acciones del día',
      es: { t: 'salir', nota: 'salgo / sales / sale' },
      en: { t: 'to go out', alt: [{ t: 'to leave', nota: 'marchar(se) de un lugar' }] },
      fr: { t: 'sortir', nota: 'je sors / tu sors' },
      it: { t: 'uscire', nota: 'esco / esci / esce' },
      de: { t: 'ausgehen', nota: 'Separable: ich gehe aus. Para "salir de" un lugar: verlassen.' },
      ja: { t: '出かける', lec: 'でかける', rom: 'dekakeru', nota: 'Salir de casa, ir a algún sitio. Salir de un lugar cerrado: 出る (deru).', alt: [{ t: '出る', lec: 'でる', rom: 'deru' }] },
      ko: { t: '나가다', rom: 'nagada' },
      zh: { t: '出去', rom: 'chūqù', lit: 'salir-ir' }
    },
    {
      id: 'llegar', nivel: 2, grupo: 'Acciones del día',
      es: { t: 'llegar', nota: 'Cuidado con la grafía: llego, pero llegué.' },
      en: 'to arrive',
      fr: 'arriver',
      it: 'arrivare',
      de: { t: 'ankommen', nota: 'Separable: der Zug kommt um 9 an.' },
      ja: { t: '着く', lec: 'つく', rom: 'tsuku' },
      ko: { t: '도착하다', rom: 'dochakada' },
      zh: { t: '到', rom: 'dào' }
    },
    {
      id: 'volver', nivel: 2, grupo: 'Acciones del día',
      es: { t: 'volver', nota: 'vuelvo / vuelves / vuelve', alt: [{ t: 'regresar', zona: 'Latinoamérica', nota: 'en España suena más formal' }] },
      en: { t: 'to come back', alt: [{ t: 'to go back', nota: 'si vuelves a donde no estás' }, { t: 'to return', nota: 'más formal' }] },
      fr: { t: 'revenir', alt: [{ t: 'rentrer', nota: 'volver a casa' }, { t: 'retourner', nota: 'volver a un lugar lejano' }] },
      it: 'tornare',
      de: { t: 'zurückkommen', nota: 'Separable: ich komme morgen zurück.' },
      ja: { t: '帰る', lec: 'かえる', rom: 'kaeru', nota: 'Volver a casa o a tu lugar; volver a otro sitio: 戻る (modoru).' },
      ko: { t: '돌아오다', rom: 'doraoda', alt: [{ t: '돌아가다', rom: 'doragada', nota: 'volver (yéndose) a otro sitio' }] },
      zh: { t: '回来', rom: 'huílái', lit: 'volver-venir', alt: [{ t: '回去', rom: 'huíqu', nota: 'volver allá' }] }
    },

    /* ---------- Mente y palabra ---------- */
    {
      id: 'hablar', nivel: 1, grupo: 'Mente y palabra',
      es: { t: 'hablar', ej: 'Hablo tres idiomas.' },
      en: { t: 'to speak', ej: 'I speak three languages.', alt: [{ t: 'to talk', nota: 'conversar, más informal' }] },
      fr: { t: 'parler', ej: 'Je parle trois langues.' },
      it: { t: 'parlare', ej: 'Parlo tre lingue.' },
      de: { t: 'sprechen', ej: 'Ich spreche drei Sprachen.', nota: 'Irregular: du sprichst.', alt: [{ t: 'reden', nota: 'charlar' }] },
      ja: { t: '話す', lec: 'はなす', rom: 'hanasu', ej: '日本語を話します。', ejrom: 'nihongo o hanashimasu' },
      ko: { t: '말하다', rom: 'malhada', ej: '한국어로 말해요.', ejrom: 'hangugeoro malhaeyo', nota: 'El mismo verbo vale para "decir". Para "hablar un idioma" lo natural es 하다: 한국어를 해요.', alt: [{ t: '이야기하다', rom: 'iyagihada', nota: 'conversar' }] },
      zh: { t: '说', rom: 'shuō', ej: '我说中文。', ejrom: 'wǒ shuō zhōngwén', nota: 'El mismo verbo vale para "decir".' }
    },
    {
      id: 'decir', nivel: 2, grupo: 'Mente y palabra',
      es: { t: 'decir', nota: 'digo / dices / dice' },
      en: { t: 'to say', nota: 'Inglés divide: say algo / tell a alguien (tell me).', alt: [{ t: 'to tell', nota: 'decir a alguien, contar' }] },
      fr: { t: 'dire', nota: 'je dis / tu dis' },
      it: { t: 'dire', nota: 'dico / dici / dice' },
      de: 'sagen',
      ja: { t: '言う', lec: 'いう', rom: 'iu', nota: 'En conversación se pronuncia casi siempre "yū".' },
      ko: { t: '말하다', rom: 'malhada', nota: 'El mismo verbo que "hablar".' },
      zh: { t: '说', rom: 'shuō', nota: 'El mismo verbo que "hablar".', alt: [{ t: '告诉', rom: 'gàosu', nota: 'decir a alguien, contar' }] }
    },
    {
      id: 'preguntar', nivel: 2, grupo: 'Mente y palabra',
      es: 'preguntar',
      en: 'to ask',
      fr: 'demander',
      it: { t: 'chiedere', nota: 'También "pedir": mismo verbo para ambas ideas.', alt: [{ t: 'domandare' }] },
      de: 'fragen',
      ja: { t: '聞く', lec: 'きく', rom: 'kiku', nota: 'El mismo verbo significa "escuchar/oír": el contexto decide. Más explícito: 尋ねる (tazuneru).' },
      ko: { t: '묻다', rom: 'mutda', nota: 'Irregular: 물어요 (mureoyo).' },
      zh: { t: '问', rom: 'wèn' }
    },
    {
      id: 'responder', nivel: 2, grupo: 'Mente y palabra',
      es: { t: 'responder', alt: [{ t: 'contestar' }] },
      en: { t: 'to answer', alt: [{ t: 'to reply', nota: 'más formal o escrito' }] },
      fr: 'répondre',
      it: 'rispondere',
      de: 'antworten',
      ja: { t: '答える', lec: 'こたえる', rom: 'kotaeru' },
      ko: { t: '대답하다', rom: 'daedapada' },
      zh: { t: '回答', rom: 'huídá' }
    },
    {
      id: 'entender', nivel: 2, grupo: 'Mente y palabra',
      es: { t: 'entender', nota: 'entiendo / entiendes', alt: [{ t: 'comprender', nota: 'más formal' }] },
      en: 'to understand',
      fr: 'comprendre',
      it: { t: 'capire', nota: 'capisco. Es el de la calle; comprendere suena más formal.', alt: [{ t: 'comprendere', nota: 'más formal' }] },
      de: 'verstehen',
      ja: { t: '分かる', lec: 'わかる', rom: 'wakaru', nota: 'Lit. "ser comprensible": 分かりました (wakarimashita) es el "entendido" de cada día.' },
      ko: { t: '이해하다', rom: 'ihaehada', alt: [{ t: '알아듣다', rom: 'aradeutda', nota: 'entender lo que se oye' }] },
      zh: { t: '明白', rom: 'míngbai', alt: [{ t: '懂', rom: 'dǒng', nota: 'entender un idioma, una materia' }] }
    },
    {
      id: 'saber', nivel: 2, grupo: 'Mente y palabra',
      sentido: 'saber un hecho, saber hacer algo',
      nota: 'El español no es el raro: la distinción saber/conocer también existe en francés, italiano y alemán. Solo inglés, japonés y coreano la funden en un verbo.',
      es: { t: 'saber', nota: 'sé / sabes / sabe' },
      en: { t: 'to know', nota: 'Un solo verbo para saber y conocer: alivio.' },
      fr: { t: 'savoir', nota: 'je sais. Para hechos y habilidades; personas y lugares: connaître.' },
      it: { t: 'sapere', nota: 'so / sai / sa' },
      de: { t: 'wissen', nota: 'ich weiß. Para hechos; personas y cosas: kennen.' },
      ja: { t: '知る', lec: 'しる', rom: 'shiru', nota: 'No distingue saber de conocer. El estado es 知っている: "no lo sé" es 知らない (shiranai).' },
      ko: { t: '알다', rom: 'alda', nota: 'Tampoco distingue saber/conocer. Ojo: "no saber" es otro verbo distinto, 모르다 (moreuda).' },
      zh: { t: '知道', rom: 'zhīdào', nota: 'Para saber hacer algo (saber nadar) se usa 会 (huì).' }
    },
    {
      id: 'conocer', nivel: 2, grupo: 'Mente y palabra',
      sentido: 'conocer a alguien o un lugar',
      es: { t: 'conocer', nota: 'conozco / conoces' },
      en: { t: 'to know', nota: 'El mismo verbo que "saber".' },
      fr: { t: 'connaître', nota: 'je connais' },
      it: { t: 'conoscere', nota: 'conosco / conosci' },
      de: { t: 'kennen', nota: 'ich kenne' },
      ja: { t: '知る', lec: 'しる', rom: 'shiru', nota: 'El mismo verbo que "saber": el japonés no hace la distinción.' },
      ko: { t: '알다', rom: 'alda', nota: 'El mismo verbo que "saber".' },
      zh: { t: '认识', rom: 'rènshi', nota: 'Sí distingue: 知道 para hechos, 认识 para personas.' }
    },
    {
      id: 'pensar', nivel: 2, grupo: 'Mente y palabra',
      sentido: 'pensar y creer (opinar)',
      es: { t: 'pensar', nota: 'pienso / piensas', alt: [{ t: 'creer' }] },
      en: { t: 'to think', alt: [{ t: 'to believe', nota: 'creer, tener fe en' }] },
      fr: { t: 'penser', alt: [{ t: 'croire', nota: 'creer' }] },
      it: { t: 'pensare', alt: [{ t: 'credere', nota: 'creer' }] },
      de: { t: 'denken', alt: [{ t: 'glauben', nota: 'creer' }] },
      ja: { t: '思う', lec: 'おもう', rom: 'omou', nota: 'Vale para pensar y creer: 思う expresa opinión.' },
      ko: { t: '생각하다', rom: 'saenggakada', nota: 'Vale para pensar y creer.' },
      zh: { t: '想', rom: 'xiǎng', alt: [{ t: '觉得', rom: 'juéde', nota: 'opinar, "me parece"' }] }
    },
    {
      id: 'aprender', nivel: 2, grupo: 'Mente y palabra',
      es: 'aprender',
      en: 'to learn',
      fr: 'apprendre',
      it: 'imparare',
      de: { t: 'lernen', nota: 'El alemán usa el mismo verbo para aprender y estudiar.' },
      ja: { t: '習う', lec: 'ならう', rom: 'narau', nota: 'Aprender con maestro. Memorizar: 覚える (oboeru).', alt: [{ t: '学ぶ', lec: 'まなぶ', rom: 'manabu', nota: 'más formal o escrito' }] },
      ko: { t: '배우다', rom: 'baeuda' },
      zh: { t: '学', rom: 'xué', nota: 'Muy parecido a 学习 (estudiar): a menudo se funden.' }
    },
    {
      id: 'estudiar', nivel: 2, grupo: 'Mente y palabra',
      es: 'estudiar',
      en: 'to study',
      fr: 'étudier',
      it: 'studiare',
      de: { t: 'lernen', nota: 'Mismo verbo que "aprender". studieren es estudiar en la universidad.', alt: [{ t: 'studieren', nota: 'estudiar una carrera' }] },
      ja: { t: '勉強する', lec: 'べんきょうする', rom: 'benkyō suru' },
      ko: { t: '공부하다', rom: 'gongbuhada' },
      zh: { t: '学习', rom: 'xuéxí' }
    },
    {
      id: 'ensenar', nivel: 2, grupo: 'Mente y palabra',
      es: 'enseñar',
      en: 'to teach',
      fr: 'enseigner',
      it: 'insegnare',
      de: { t: 'lehren', alt: [{ t: 'unterrichten', nota: 'dar clase de una asignatura' }] },
      ja: { t: '教える', lec: 'おしえる', rom: 'oshieru', nota: 'También "decir/indicar" un dato: 教えてください, "dímelo, por favor".' },
      ko: { t: '가르치다', rom: 'gareuchida' },
      zh: { t: '教', rom: 'jiāo' }
    },
    {
      id: 'escribir', nivel: 2, grupo: 'Mente y palabra',
      es: 'escribir',
      en: 'to write',
      fr: 'écrire',
      it: 'scrivere',
      de: 'schreiben',
      ja: { t: '書く', lec: 'かく', rom: 'kaku' },
      ko: { t: '쓰다', rom: 'sseuda', nota: 'También significa "usar": el contexto decide.' },
      zh: { t: '写', rom: 'xiě' }
    },
    {
      id: 'leer', nivel: 2, grupo: 'Mente y palabra',
      es: 'leer',
      en: 'to read',
      fr: 'lire',
      it: 'leggere',
      de: { t: 'lesen', nota: 'Irregular: du liest.' },
      ja: { t: '読む', lec: 'よむ', rom: 'yomu' },
      ko: { t: '읽다', rom: 'ikda' },
      zh: { t: '读', rom: 'dú' }
    },
    {
      id: 'escuchar', nivel: 2, grupo: 'Mente y palabra',
      sentido: 'escuchar (prestar oído)',
      es: 'escuchar',
      en: { t: 'to listen', nota: 'listen es intencionado (escuchar); oír sin querer es hear. Siempre con "to": listen to me.' },
      fr: 'écouter',
      it: 'ascoltare',
      de: { t: 'zuhören', nota: 'Separable: hör mir zu. Oír (sin intención) es hören.' },
      ja: { t: '聞く', lec: 'きく', rom: 'kiku', nota: 'El mismo verbo vale para escuchar, oír y preguntar.' },
      ko: { t: '듣다', rom: 'deutda', nota: 'Irregular: 들어요 (deureoyo). Vale para escuchar y oír.' },
      zh: { t: '听', rom: 'tīng', nota: 'Vale para escuchar y oír.' }
    },
    {
      id: 'mirar', nivel: 2, grupo: 'Mente y palabra',
      sentido: 'mirar (intencionado)',
      es: 'mirar',
      en: { t: 'to look', nota: 'look (at) es mirar intencionado; watch es seguir algo en movimiento (la tele, un partido); see es ver, percibir. Tres verbos donde el español usa dos.', alt: [{ t: 'to watch', nota: 'ver la tele, un partido' }] },
      fr: 'regarder',
      it: 'guardare',
      de: { t: 'schauen', alt: [{ t: 'gucken', reg: 'informal' }] },
      ja: { t: '見る', lec: 'みる', rom: 'miru', nota: 'Cubre casi todo: mirar, ver y ver la tele.' },
      ko: { t: '보다', rom: 'boda', nota: 'Un solo verbo para mirar y ver.' },
      zh: { t: '看', rom: 'kàn', nota: 'Cubre mirar, ver la tele e incluso leer (看书, kànshū, "leer un libro").' }
    },
    {
      id: 'ver', nivel: 2, grupo: 'Mente y palabra',
      sentido: 'ver (percibir con los ojos)',
      es: { t: 'ver', nota: 'veo / ves / ve' },
      en: { t: 'to see', nota: 'see es percibir; look/watch en "mirar".' },
      fr: 'voir',
      it: 'vedere',
      de: { t: 'sehen', nota: 'Irregular: du siehst.' },
      ja: { t: '見える', lec: 'みえる', rom: 'mieru', nota: 'Ser visible, poder verse: 富士山が見える, "se ve el monte Fuji". El acto voluntario es 見る (mirar).' },
      ko: { t: '보다', rom: 'boda', nota: 'El mismo verbo que "mirar". Para "se ve / es visible": 보이다 (boida).' },
      zh: { t: '看见', rom: 'kànjiàn', lit: 'mirar-percibir', nota: '看 más la marca de resultado 见: mirar con éxito = ver.' }
    },

    /* ---------- Querer y poder ---------- */
    {
      id: 'querer', nivel: 1, grupo: 'Querer y poder',
      es: { t: 'querer', ej: 'Quiero un café, por favor.', nota: 'quiero / quieres / quiere' },
      en: { t: 'to want', ej: 'I want a coffee, please.' },
      fr: { t: 'vouloir', ej: 'Je veux un café.', nota: 'je veux. Cortés: je voudrais (querría).' },
      it: { t: 'volere', ej: 'Voglio un caffè.', nota: 'voglio / vuoi / vuole' },
      de: { t: 'wollen', ej: 'Ich will einen Kaffee.', nota: 'ich will. Para pedir con educación se usa möchten: ich möchte einen Kaffee.' },
      ja: { t: '欲しい', lec: 'ほしい', rom: 'hoshii', ej: '水が欲しいです。', ejrom: 'mizu ga hoshii desu', nota: 'Es un adjetivo, no un verbo: 水が欲しい, "quiero agua". Para querer hacer algo, la terminación 〜たい: 行きたい, "quiero ir".' },
      ko: { t: '원하다', rom: 'wonhada', ej: '저는 커피를 원해요.', ejrom: 'jeoneun keopireul wonhaeyo', nota: 'Suena algo formal o de libro: para pedir algo se dice 커피 주세요, y para querer hacer algo se usa 〜고 싶다 (〜go sipda): 가고 싶어요, "quiero ir".' },
      zh: { t: '要', rom: 'yào', ej: '我要一杯咖啡。', ejrom: 'wǒ yào yì bēi kāfēi', nota: 'Querer algo. Para querer hacer algo: 想 (xiǎng) o 想要 (xiǎngyào).', alt: [{ t: '想', rom: 'xiǎng', nota: 'querer/tener ganas de hacer' }] }
    },
    {
      id: 'poder', nivel: 1, grupo: 'Querer y poder',
      es: { t: 'poder', ej: 'Puedo venir mañana.', nota: 'puedo / puedes / puede' },
      en: { t: 'can', ej: 'I can come tomorrow.', nota: 'Sin infinitivo real ni futuro: para eso, to be able to.' },
      fr: { t: 'pouvoir', ej: 'Je peux venir demain.', nota: 'je peux / tu peux' },
      it: { t: 'potere', ej: 'Posso venire domani.', nota: 'posso / puoi / può' },
      de: { t: 'können', ej: 'Ich kann morgen kommen.', nota: 'ich kann / du kannst' },
      ja: { t: 'できる', rom: 'dekiru', ej: '日本語が少しできます。', ejrom: 'nihongo ga sukoshi dekimasu', nota: 'También se usa la forma potencial del verbo: 食べられる (taberareru), "poder comer".' },
      ko: { t: '할 수 있다', rom: 'hal su itda', lit: 'hacer-posibilidad-haber', ej: '내일 할 수 있어요.', ejrom: 'naeil hal su isseoyo', nota: 'Es una construcción, no un verbo único: raíz del verbo + (으)ㄹ 수 있다 (갈 수 있어요, "puedo ir").' },
      zh: { t: '能', rom: 'néng', ej: '我明天能来。', ejrom: 'wǒ míngtiān néng lái', nota: 'Capacidad. Para permiso (¿puedo?): 可以 (kěyǐ).', alt: [{ t: '可以', rom: 'kěyǐ', nota: 'permiso' }, { t: '会', rom: 'huì', nota: 'habilidad aprendida: saber hacer' }] }
    },
    {
      id: 'necesitar', nivel: 2, grupo: 'Querer y poder',
      es: 'necesitar',
      en: 'to need',
      fr: { t: 'avoir besoin de', lit: 'tener necesidad de', nota: 'No hay un verbo único corriente: se dice "tener necesidad de".' },
      it: { t: 'avere bisogno di', lit: 'tener necesidad de', nota: 'Igual que en francés: locución con "avere".' },
      de: 'brauchen',
      ja: { t: '要る', lec: 'いる', rom: 'iru', nota: 'Mismo sonido que いる (estar) pero otro kanji. En conversación se suele decir 必要です (hitsuyō desu), "es necesario".' },
      ko: { t: '필요하다', rom: 'piryohada', nota: 'Lit. "ser necesario": 저는 물이 필요해요, "necesito agua".' },
      zh: { t: '需要', rom: 'xūyào' }
    },
    {
      id: 'gustar', nivel: 1, grupo: 'Querer y poder',
      nota: 'En español e italiano funciona al revés: me gusta / mi piace (lo gustado es el sujeto). Inglés, francés y alemán van directos. En japonés es un adjetivo y en coreano un verbo activo: dos soluciones distintas al mismo problema.',
      es: { t: 'gustar', ej: 'Me gusta el café.', nota: 'me gusta / te gusta' },
      en: { t: 'to like', ej: 'I like coffee.', nota: 'Directo: I like it.' },
      fr: { t: 'aimer', ej: 'J\'aime le café.', nota: 'Directo: j\'aime ça. Ojo: con personas, aimer es "amar".' },
      it: { t: 'piacere', ej: 'Mi piace il caffè.', nota: 'Al revés como en español: mi piace / mi piacciono.' },
      de: { t: 'mögen', ej: 'Ich mag Kaffee.', nota: 'Directo: ich mag das. Existe también gefallen, al revés como gustar: das gefällt mir.' },
      ja: { t: '好き', lec: 'すき', rom: 'suki', ej: '猫が好きです。', ejrom: 'neko ga suki desu', nota: 'Es un adjetivo ("agradable"), no un verbo: 猫が好き, "me gustan los gatos" (lit. "los gatos me son agradables").' },
      ko: { t: '좋아하다', rom: 'joahada', ej: '커피를 좋아해요.', ejrom: 'keopireul joahaeyo', nota: 'Activo y directo: 저는 커피를 좋아해요. Al estilo "gustar" está 좋다 (jotda), "ser bueno/agradable".' },
      zh: { t: '喜欢', rom: 'xǐhuan', ej: '我喜欢咖啡。', ejrom: 'wǒ xǐhuan kāfēi', nota: 'Directo: 我喜欢咖啡 (wǒ xǐhuan kāfēi).' }
    },
    {
      id: 'preferir', nivel: 3, grupo: 'Querer y poder',
      es: { t: 'preferir', nota: 'prefiero / prefieres' },
      en: 'to prefer',
      fr: 'préférer',
      it: 'preferire',
      de: { t: 'vorziehen', nota: 'Separable. Más común en la calle: lieber + verbo (ich mag Tee lieber, "prefiero el té").' },
      ja: { t: '好む', lec: 'このむ', rom: 'konomu', nota: 'Correcto pero formal; lo habitual es comparar con 〜のほうが好き: お茶のほうが好き, "prefiero el té".' },
      ko: { t: '더 좋아하다', rom: 'deo joahada', lit: 'más gustar', nota: 'No hay verbo único corriente: se dice "gustar más".' },
      zh: { t: '更喜欢', rom: 'gèng xǐhuan', lit: 'más gustar', nota: 'Como en coreano: "gustar más".' }
    },
    {
      id: 'ayudar', nivel: 2, grupo: 'Querer y poder',
      es: 'ayudar',
      en: 'to help',
      fr: 'aider',
      it: 'aiutare',
      de: { t: 'helfen', nota: 'Irregular: du hilfst. Y va con dativo: ich helfe dir.' },
      ja: { t: '手伝う', lec: 'てつだう', rom: 'tetsudau' },
      ko: { t: '돕다', rom: 'dopda', nota: 'Irregular: 도와요 (dowayo). Famosa en 도와주세요, "ayúdeme, por favor".' },
      zh: { t: '帮', rom: 'bāng', alt: [{ t: '帮助', rom: 'bāngzhù' }] }
    },
    {
      id: 'empezar', nivel: 2, grupo: 'Querer y poder',
      es: { t: 'empezar', nota: 'empiezo / empiezas', alt: [{ t: 'comenzar', nota: 'algo más formal' }] },
      en: { t: 'to start', alt: [{ t: 'to begin', nota: 'algo más formal' }] },
      fr: 'commencer',
      it: { t: 'cominciare', alt: [{ t: 'iniziare' }] },
      de: { t: 'anfangen', nota: 'Separable e irregular: ich fange…an / du fängst…an.', alt: [{ t: 'beginnen' }] },
      ja: { t: '始める', lec: 'はじめる', rom: 'hajimeru', nota: 'Empezar algo (transitivo). Que algo empiece: 始まる (hajimaru).', alt: [{ t: '始まる', lec: 'はじまる', rom: 'hajimaru', nota: 'empezar por sí solo' }] },
      ko: { t: '시작하다', rom: 'sijakada' },
      zh: { t: '开始', rom: 'kāishǐ' }
    },
    {
      id: 'terminar', nivel: 2, grupo: 'Querer y poder',
      es: { t: 'terminar', alt: [{ t: 'acabar' }] },
      en: { t: 'to finish', alt: [{ t: 'to end' }] },
      fr: { t: 'finir', alt: [{ t: 'terminer' }] },
      it: { t: 'finire', alt: [{ t: 'terminare' }] },
      de: 'beenden',
      ja: { t: '終わる', lec: 'おわる', rom: 'owaru', nota: 'Que algo termine (intransitivo). Terminar algo tú: 終える (oeru).', alt: [{ t: '終える', lec: 'おえる', rom: 'oeru', nota: 'terminar algo (transitivo)' }] },
      ko: { t: '끝내다', rom: 'kkeunnaeda', nota: 'Terminar algo tú. Que algo termine: 끝나다 (kkeunnada).', alt: [{ t: '끝나다', rom: 'kkeunnada', nota: 'terminar por sí solo' }] },
      zh: { t: '完成', rom: 'wánchéng', alt: [{ t: '结束', rom: 'jiéshù', nota: 'concluir, que algo acabe' }] }
    }
  ]
});
