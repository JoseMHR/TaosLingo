/* Frases · Conversación ligera */
LINGO.tema('conversacion', {
  claves: {
    en: 'El tiempo es la conversación segura por excelencia; el inglés usa un "it" vacío: "it is raining", aunque nada concreto llueva.',
    de: 'Con desconocidos se usa normalmente "Sie"; el "du" espontáneo puede sonar demasiado cercano en una primera conversación.',
    ja: 'Escuchar es activo: los 相槌 (aizuchi) como へえ, そうなんですね o asentimientos breves muestran que sigues la conversación.',
    ko: 'Las terminaciones -네요 y -군요 convierten frases en reacciones compartidas: son oro para el small talk coreano.',
    zh: 'Una pregunta de sí o no suele terminar en 吗 (ma); no hace falta cambiar el orden de la frase.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'que-tal-fin-de-semana', nivel: 1,
      es: '¿Qué tal el fin de semana?',
      en: 'How was your weekend?',
      fr: { t: "Comment s'est passé votre week-end ?", reg: 'cortes', alt: [{ t: "Ton week-end s'est bien passé ?", reg: 'informal' }] },
      it: { t: "Com'è andato il weekend?", nota: 'Sin pronombre, vale en un trato cercano y no suena brusco.' },
      de: { t: 'Wie war Ihr Wochenende?', reg: 'cortes', alt: [{ t: 'Wie war dein Wochenende?', reg: 'informal' }] },
      ja: { t: '週末はどうでしたか', lec: 'しゅうまつはどうでしたか', rom: 'shūmatsu wa dō deshita ka', reg: 'cortes', nota: 'Pregunta de lunes muy habitual entre compañeros.' },
      ko: { t: '주말 잘 보내셨어요?', rom: 'jumal jal bonaesyeosseoyo', reg: 'cortes', lit: '¿pasó bien el fin de semana?', nota: 'La forma más natural no pregunta "cómo fue", sino si lo pasaste bien.' },
      zh: { t: '周末过得怎么样？', rom: 'zhōumò guòde zěnmeyàng', lit: 'el fin de semana se pasó cómo' }
    },
    {
      id: 'hace-buen-tiempo', nivel: 1,
      es: 'Hace buen tiempo',
      en: 'The weather is nice',
      fr: 'Il fait beau',
      it: 'Fa bel tempo',
      de: 'Das Wetter ist schön',
      ja: { t: 'いい天気ですね', lec: 'いいてんきですね', rom: 'ii tenki desu ne', reg: 'cortes', nota: 'El ね final invita al otro a estar de acuerdo: es small talk puro.' },
      ko: { t: '날씨가 좋아요', rom: 'nalssiga joayo', alt: [{ t: '날씨가 좋네요', rom: 'nalssiga jonneyo', nota: 'Con -네요 suena a observación compartida.' }] },
      zh: { t: '天气很好', rom: 'tiānqì hěn hǎo' }
    },
    {
      id: 'hace-calor-tiempo', nivel: 1, sentido: 'hablando del tiempo',
      es: 'Hace calor',
      en: "It's hot",
      fr: 'Il fait chaud',
      it: 'Fa caldo',
      de: { t: 'Es ist heiß', nota: 'Con "es" hablas del tiempo; para tu sensación se dice "mir ist heiß".' },
      ja: { t: '暑いですね', lec: 'あついですね', rom: 'atsui desu ne', reg: 'cortes', nota: 'La misma frase vale para el ambiente y para el calor que sientes.' },
      ko: { t: '날씨가 더워요', rom: 'nalssiga deowoyo', alt: [{ t: '덥네요', rom: 'deomneyo', nota: 'Reacción espontánea: "vaya calor".' }] },
      zh: { t: '天气很热', rom: 'tiānqì hěn rè' }
    },
    {
      id: 'hace-frio-tiempo', nivel: 1, sentido: 'hablando del tiempo',
      es: 'Hace frío',
      en: "It's cold",
      fr: 'Il fait froid',
      it: 'Fa freddo',
      de: 'Es ist kalt',
      ja: { t: '寒いですね', lec: 'さむいですね', rom: 'samui desu ne', reg: 'cortes' },
      ko: { t: '날씨가 추워요', rom: 'nalssiga chuwoyo', alt: [{ t: '춥네요', rom: 'chumneyo', nota: 'Reacción espontánea: "vaya frío".' }] },
      zh: { t: '天气很冷', rom: 'tiānqì hěn lěng' }
    },
    {
      id: 'esta-lloviendo', nivel: 1,
      es: 'Está lloviendo',
      en: "It's raining",
      fr: 'Il pleut',
      it: 'Sta piovendo',
      de: 'Es regnet',
      ja: { t: '雨が降っています', lec: 'あめがふっています', rom: 'ame ga futte imasu', reg: 'cortes', lit: 'la lluvia está cayendo' },
      ko: { t: '비가 와요', rom: 'biga wayo', lit: 'la lluvia viene', alt: [{ t: '비가 오고 있어요', rom: 'biga ogo isseoyo', nota: 'Progresivo más explícito, menos necesario.' }] },
      zh: { t: '下雨了', rom: 'xiàyǔ le', lit: 'cae lluvia ya', nota: 'El 了 indica que ha empezado o que ahora estás en esa situación.' }
    },
    {
      id: 'le-gusta-la-musica', nivel: 1, sentido: 'pregunta cortés a una persona',
      es: { t: '¿Le gusta la música?', reg: 'cortes', alt: [{ t: '¿Te gusta la música?', reg: 'informal' }] },
      en: 'Do you like music?',
      fr: { t: 'Vous aimez la musique ?', reg: 'cortes', alt: [{ t: 'Tu aimes la musique ?', reg: 'informal' }] },
      it: { t: 'Le piace la musica?', reg: 'cortes', nota: 'Con Lei de cortesía.', alt: [{ t: 'Ti piace la musica?', reg: 'informal' }] },
      de: { t: 'Mögen Sie Musik?', reg: 'cortes', alt: [{ t: 'Magst du Musik?', reg: 'informal' }] },
      ja: { t: '音楽が好きですか', lec: 'おんがくがすきですか', rom: 'ongaku ga suki desu ka', reg: 'cortes', nota: 'El sujeto "usted" se omite; 好き (suki) no es un verbo como "gustar".' },
      ko: { t: '음악을 좋아하세요?', rom: 'eumageul joahaseyo', reg: 'cortes', nota: 'Con -시- dentro del verbo muestras respeto hacia quien responde.' },
      zh: { t: '您喜欢音乐吗？', rom: 'nín xǐhuan yīnyuè ma', reg: 'cortes', alt: [{ t: '你喜欢音乐吗？', rom: 'nǐ xǐhuan yīnyuè ma', reg: 'neutro' }] }
    },
    {
      id: 'me-gusta-mucho-la-musica', nivel: 1,
      es: 'Me gusta mucho la música',
      en: 'I really like music',
      fr: { t: "J'aime beaucoup la musique", alt: [{ t: "J'adore la musique", nota: 'Más fuerte: me encanta.' }] },
      it: 'Mi piace molto la musica',
      de: 'Ich mag Musik sehr',
      ja: { t: '音楽がとても好きです', lec: 'おんがくがとてもすきです', rom: 'ongaku ga totemo suki desu', reg: 'cortes' },
      ko: { t: '음악을 정말 좋아해요', rom: 'eumageul jeongmal joahaeyo' },
      zh: { t: '我很喜欢音乐', rom: 'wǒ hěn xǐhuan yīnyuè' }
    },
    {
      id: 'que-hace-este-fin-de-semana', nivel: 1, sentido: 'preguntar por planes',
      es: { t: '¿Qué va a hacer este fin de semana?', reg: 'cortes', alt: [{ t: '¿Qué vas a hacer este fin de semana?', reg: 'informal' }] },
      en: 'What are you doing this weekend?',
      fr: { t: "Qu'est-ce que vous allez faire ce week-end ?", reg: 'cortes', alt: [{ t: 'Tu fais quoi ce week-end ?', reg: 'informal' }] },
      it: { t: 'Cosa farà questo fine settimana?', reg: 'cortes', alt: [{ t: 'Cosa farai questo fine settimana?', reg: 'informal' }] },
      de: { t: 'Was machen Sie dieses Wochenende?', reg: 'cortes', alt: [{ t: 'Was machst du dieses Wochenende?', reg: 'informal' }] },
      ja: { t: '今週末は何をしますか', lec: 'こんしゅうまつはなにをしますか', rom: 'konshūmatsu wa nani o shimasu ka', reg: 'cortes', alt: [{ t: '週末の予定はありますか', lec: 'しゅうまつのよていはありますか', rom: 'shūmatsu no yotei wa arimasu ka', nota: 'Más indirecto: ¿tiene planes para el fin de semana?' }] },
      ko: { t: '이번 주말에 뭐 하세요?', rom: 'ibeon jumare mwo haseyo', reg: 'cortes', lit: 'este fin de semana qué hace' },
      zh: { t: '这个周末您打算做什么？', rom: 'zhège zhōumò nín dǎsuàn zuò shénme', reg: 'cortes', alt: [{ t: '这个周末你打算做什么？', rom: 'zhège zhōumò nǐ dǎsuàn zuò shénme', reg: 'neutro' }] }
    },
    { ref: 'que-bien' },
    {
      id: 'ya-veo-reaccion', nivel: 1, sentido: 'acabas de entender algo',
      es: 'Ya veo',
      en: 'I see',
      fr: 'Je vois',
      it: { t: 'Capisco', alt: [{ t: 'Ah, capisco', nota: 'Más natural como reacción inmediata.' }] },
      de: { t: 'Ach so', lit: 'ah, así', nota: 'Es la reacción auténtica al entender algo nuevo.' },
      ja: { t: 'そうなんですね', rom: 'sō nan desu ne', reg: 'cortes', nota: 'Reacción segura de escucha activa.', alt: [{ t: 'なるほど', rom: 'naruhodo', nota: 'Muy común, pero ante un superior puede sonar como si evaluaras lo que dice.' }] },
      ko: { t: '그렇군요', rom: 'geureokunyo', nota: 'El -군요 marca que acabas de darte cuenta.' },
      zh: { t: '原来是这样', rom: 'yuánlái shì zhèyàng', lit: 'resulta que es así', alt: [{ t: '我明白了', rom: 'wǒ míngbai le', nota: 'Ahora lo entiendo.' }] }
    },
    {
      id: 'ah-si-de-verdad', nivel: 1, sentido: 'reacción de sorpresa e interés',
      es: { t: 'Ah, ¿sí?', alt: [{ t: '¿De verdad?' }] },
      en: 'Oh, really?',
      fr: { t: 'Ah bon ?', lit: 'ah, bueno', nota: 'No significa conformidad: es la reacción de sorpresa.' },
      it: { t: 'Ah sì?', alt: [{ t: 'Davvero?' }] },
      de: 'Ach, wirklich?',
      ja: { t: 'へえ、そうなんですか', rom: 'hē, sō nan desu ka', reg: 'cortes', nota: 'Combinación clásica de sorpresa + interés; alarga un poco へえ.' },
      ko: { t: '아, 정말요?', rom: 'a, jeongmaryo', alt: [{ t: '아, 진짜요?', rom: 'a, jinjjayo', reg: 'informal' }] },
      zh: { t: '真的吗？', rom: 'zhēn de ma', lit: '¿verdadero?' }
    },
    {
      id: 'es-interesante', nivel: 1,
      es: 'Es interesante',
      en: "It's interesting",
      fr: "C'est intéressant",
      it: 'È interessante',
      de: 'Das ist interessant',
      ja: { t: '面白いですね', lec: 'おもしろいですね', rom: 'omoshiroi desu ne', reg: 'cortes', nota: 'La reacción cotidiana; también puede significar divertido.', alt: [{ t: '興味深いですね', lec: 'きょうみぶかいですね', rom: 'kyōmibukai desu ne', nota: 'Interesante intelectualmente; más formal.' }] },
      ko: { t: '재미있어요', rom: 'jaemiisseoyo', nota: '재미있다 mezcla "interesante" y "divertido".', alt: [{ t: '흥미로워요', rom: 'heungmirowoyo', nota: 'Más cerca de interesante intelectualmente.' }] },
      zh: { t: '很有意思', rom: 'hěn yǒu yìsi', lit: 'tiene mucho sentido/interés' }
    },
    {
      id: 'de-donde-es-originalmente', nivel: 1,
      es: { t: '¿De dónde es usted originalmente?', reg: 'cortes', alt: [{ t: '¿De dónde eres originalmente?', reg: 'informal' }] },
      en: 'Where are you from originally?',
      fr: { t: "Vous êtes originaire d'où ?", reg: 'cortes', nota: 'Orden oral habitual con vous.', alt: [{ t: "Tu es d'où, à la base ?", reg: 'informal' }] },
      it: { t: 'Di dove è originario?', reg: 'cortes', alt: [{ t: 'Di dove è originaria?', nota: 'si preguntas a una mujer' }, { t: 'Di dove sei originario?', reg: 'informal' }] },
      de: { t: 'Woher kommen Sie ursprünglich?', reg: 'cortes', alt: [{ t: 'Woher kommst du ursprünglich?', reg: 'informal' }] },
      ja: { t: 'ご出身はどちらですか', lec: 'ごしゅっしんはどちらですか', rom: 'goshusshin wa dochira desu ka', reg: 'cortes', lit: '¿cuál es su lugar de origen?', nota: 'Fórmula cortés y natural.' },
      ko: { t: '어디 출신이세요?', rom: 'eodi chulsiniseyo', reg: 'cortes', lit: '¿de dónde es su origen?', nota: 'Pregunta estándar por la ciudad o el país de origen.' },
      zh: { t: '您老家在哪里？', rom: 'nín lǎojiā zài nǎlǐ', reg: 'cortes', lit: '¿dónde está su casa familiar?', alt: [{ t: '你老家在哪里？', rom: 'nǐ lǎojiā zài nǎlǐ', reg: 'neutro' }] }
    },
    {
      id: 'cuanto-tiempo-vive-aqui', nivel: 1,
      es: { t: '¿Cuánto tiempo lleva viviendo aquí?', reg: 'cortes', alt: [{ t: '¿Cuánto tiempo llevas viviendo aquí?', reg: 'informal' }] },
      en: 'How long have you lived here?',
      fr: { t: 'Depuis combien de temps vivez-vous ici ?', reg: 'cortes', alt: [{ t: 'Vous vivez ici depuis combien de temps ?', nota: 'Orden muy habitual en conversación.' }] },
      it: { t: 'Da quanto tempo vive qui?', reg: 'cortes', alt: [{ t: 'Da quanto tempo vivi qui?', reg: 'informal' }] },
      de: { t: 'Wie lange wohnen Sie schon hier?', reg: 'cortes', alt: [{ t: 'Wie lange wohnst du schon hier?', reg: 'informal' }] },
      ja: { t: 'ここにどのくらい住んでいますか', lec: 'ここにどのくらいすんでいますか', rom: 'koko ni dono kurai sunde imasu ka', reg: 'cortes', nota: 'En una primera conversación puede resultar personal; depende del contexto.' },
      ko: { t: '여기 사신 지 얼마나 됐어요?', rom: 'yeogi sasin ji eolmana dwaesseoyo', reg: 'cortes', lit: '¿cuánto ha pasado desde que vive aquí?' },
      zh: { t: '您在这里住多久了？', rom: 'nín zài zhèlǐ zhù duōjiǔ le', reg: 'cortes', alt: [{ t: '你在这里住多久了？', rom: 'nǐ zài zhèlǐ zhù duōjiǔ le', reg: 'neutro' }] }
    },
    {
      id: 'que-le-parece-opinion', nivel: 2, sentido: 'pedir una opinión sobre algo ya mencionado',
      es: { t: '¿Qué le parece?', reg: 'cortes', alt: [{ t: '¿Qué te parece?', reg: 'informal' }] },
      en: 'What do you think?',
      fr: { t: "Qu'en pensez-vous ?", reg: 'cortes', alt: [{ t: "T'en penses quoi ?", reg: 'informal' }] },
      it: { t: 'Che ne pensa?', reg: 'cortes', alt: [{ t: 'Che ne pensi?', reg: 'informal' }] },
      de: { t: 'Was halten Sie davon?', reg: 'cortes', lit: 'qué sostiene usted de eso', alt: [{ t: 'Was hältst du davon?', reg: 'informal' }] },
      ja: { t: 'どう思いますか', lec: 'どうおもいますか', rom: 'dō omoimasu ka', reg: 'cortes', lit: '¿cómo piensa?' },
      ko: { t: '어떻게 생각하세요?', rom: 'eotteoke saenggakhaseyo', reg: 'cortes', lit: '¿cómo piensa?' },
      zh: { t: '您觉得怎么样？', rom: 'nín juéde zěnmeyàng', reg: 'cortes', alt: [{ t: '你觉得怎么样？', rom: 'nǐ juéde zěnmeyàng', reg: 'neutro' }] }
    },
    {
      id: 'ha-estado-en-japon', nivel: 2,
      es: { t: '¿Ha estado en Japón?', reg: 'cortes', alt: [{ t: '¿Has estado en Japón?', reg: 'informal' }] },
      en: 'Have you been to Japan?',
      fr: { t: 'Vous êtes déjà allé au Japon ?', reg: 'cortes', nota: 'El participio cambia según quien haya ido.', alt: [{ t: 'Vous êtes déjà allée au Japon ?', nota: 'si preguntas a una mujer' }] },
      it: { t: 'È mai stato in Giappone?', reg: 'cortes', alt: [{ t: 'È mai stata in Giappone?', nota: 'si preguntas a una mujer' }] },
      de: { t: 'Waren Sie schon einmal in Japan?', reg: 'cortes', alt: [{ t: 'Warst du schon einmal in Japan?', reg: 'informal' }] },
      ja: { t: '日本に行ったことがありますか', lec: 'にほんにいったことがありますか', rom: 'nihon ni itta koto ga arimasu ka', reg: 'cortes', lit: '¿tiene la experiencia de haber ido a Japón?' },
      ko: { t: '일본에 가 본 적 있어요?', rom: 'ilbone ga bon jeok isseoyo', lit: '¿tiene la experiencia de haber ido a Japón?', nota: '가 본 적 있어요 es la estructura coreana de "haber estado/ido alguna vez".' },
      zh: { t: '您去过日本吗？', rom: 'nín qùguo rìběn ma', reg: 'cortes', nota: '过 (guo) marca experiencia de haberlo hecho alguna vez.', alt: [{ t: '你去过日本吗？', rom: 'nǐ qùguo rìběn ma', reg: 'neutro' }] }
    },
    {
      id: 'que-bonito-este-lugar', nivel: 2,
      es: '¡Qué bonito es este lugar!',
      en: 'What a beautiful place!',
      fr: 'Quel bel endroit !',
      it: 'Che bel posto!',
      de: { t: 'Was für ein schöner Ort!', lit: 'qué tipo de lugar tan bello' },
      ja: { t: '素敵な場所ですね', lec: 'すてきなばしょですね', rom: 'suteki na basho desu ne', reg: 'cortes', lit: 'es un lugar encantador, ¿no?' },
      ko: { t: '정말 예쁜 곳이네요', rom: 'jeongmal yeppeun gosineyo', lit: 'de verdad es un lugar bonito', nota: 'El -네요 lo convierte en reacción compartida.' },
      zh: { t: '这个地方真漂亮！', rom: 'zhège dìfang zhēn piàoliang', lit: 'este lugar realmente bonito' }
    },
    {
      id: 'que-haces-en-tu-tiempo-libre', nivel: 2, sentido: 'conocer aficiones',
      es: { t: '¿Qué hace en su tiempo libre?', reg: 'cortes', alt: [{ t: '¿Qué haces en tu tiempo libre?', reg: 'informal' }] },
      en: 'What do you do in your free time?',
      fr: { t: 'Qu\'est-ce que vous faites pendant votre temps libre ?', reg: 'cortes', alt: [{ t: 'Qu\'est-ce que tu fais pendant ton temps libre ?', reg: 'informal' }] },
      it: { t: 'Cosa fa nel tempo libero?', reg: 'cortes', alt: [{ t: 'Cosa fai nel tempo libero?', reg: 'informal' }] },
      de: { t: 'Was machen Sie in Ihrer Freizeit?', reg: 'cortes', alt: [{ t: 'Was machst du in deiner Freizeit?', reg: 'informal' }] },
      ja: { t: '暇なときは何をしていますか', lec: 'ひまなときはなにをしていますか', rom: 'hima na toki wa nani o shite imasu ka', reg: 'cortes', alt: [{ t: '趣味は何ですか', lec: 'しゅみはなんですか', rom: 'shumi wa nan desu ka', nota: 'La pregunta más habitual: ¿qué aficiones tienes?' }] },
      ko: { t: '시간 날 때 뭐 하세요?', rom: 'sigan nal ttae mwo haseyo', reg: 'cortes', lit: 'cuando tiene tiempo, ¿qué hace?', alt: [{ t: '시간 날 때 뭐 해요?', rom: 'sigan nal ttae mwo haeyo', reg: 'neutro' }] },
      zh: { t: '您有空的时候喜欢做什么？', rom: 'nín yǒukòng de shíhou xǐhuan zuò shénme', reg: 'cortes', alt: [{ t: '你有空的时候喜欢做什么？', rom: 'nǐ yǒukòng de shíhou xǐhuan zuò shénme', reg: 'neutro' }] }
    },
    {
      id: 'nos-tomamos-un-cafe', nivel: 2, sentido: 'invitar a alguien',
      es: '¿Nos tomamos un café?',
      en: 'Shall we get a coffee?',
      fr: { t: 'On prend un café ?', nota: 'En francés hablado, on es el nosotros de verdad.' },
      it: 'Ci prendiamo un caffè?',
      de: 'Wollen wir einen Kaffee trinken?',
      ja: { t: 'コーヒーでも飲みませんか', lec: 'コーヒーでものみませんか', rom: 'kōhī demo nomimasen ka', lit: '¿no tomamos café o algo?', nota: 'La pregunta negativa es una invitación cortés; でも la suaviza.' },
      ko: { t: '커피 한 잔 할까요?', rom: 'keopi han jan halkkayo', lit: '¿hacemos una taza de café?' },
      zh: { t: '我们去喝杯咖啡怎么样？', rom: 'wǒmen qù hē bēi kāfēi zěnmeyàng', lit: 'vamos a tomar un café, ¿qué te parece?' }
    }
  ]
});
