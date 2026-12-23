/* Vocabulario · Preposiciones y conectores */
LINGO.tema('preposiciones', {
  claves: {
    es: 'Aquí por se estudia sin entrar en el contraste por/para: solo paso a través, causa y algunas relaciones frecuentes.',
    en: 'Las preposiciones inglesas se pegan a menudo al verbo y cambian el sentido: look at, look for, look after. No se traducen una por una.',
    fr: 'À y de se funden con el artículo: à+le = au, de+le = du. La equivalencia con español cambia mucho según el verbo.',
    de: 'Las preposiciones gobiernan casos: zu+dativo; in+dativo si es lugar y +acusativo si es movimiento.',
    ja: 'No hay preposiciones, sino posposiciones: las partículas van después del sustantivo (に, で, へ, の). Su sistema se estudia en estructuras.',
    ko: 'Tampoco hay preposiciones: las partículas se pegan detrás del sustantivo (에, 에서, 의) y dependen del contexto.',
    zh: 'Muchas relaciones se dicen con construcciones propias o con palabras de origen verbal: 在, 从, 通过. No hay equivalencias limpias una a una.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    /* ---------- Preposiciones ---------- */
    {
      id: 'a', nivel: 1, grupo: 'Preposiciones', sentido: 'a: dirección/destino',
      nota: 'Es de las palabras menos traducibles: cada idioma reparte dirección, destino, persona y movimiento de forma distinta.',
      es: { t: 'a', ej: 'Mañana voy a Madrid.' },
      en: { t: 'to', ej: 'I\'m going to London tomorrow.' },
      fr: { t: 'à', ej: 'Demain, je vais à Paris.', nota: 'Con el artículo: à+le = au, à+les = aux.' },
      it: { t: 'a', ej: 'Domani vado a Roma.' },
      de: { t: 'zu', ej: 'Heute gehe ich zu meiner Oma.', nota: 'Siempre con dativo: zum Bahnhof. Con ciudades y países sin artículo suele usarse nach.', alt: [{ t: 'nach', nota: 'Con ciudades, países neutros y puntos cardinales: nach Madrid.' }] },
      ja: { t: 'へ', rom: 'e', ej: '明日、東京へ行きます。', ejrom: 'ashita, Tōkyō e ikimasu', nota: 'Se escribe へ pero se lee e; va detrás del destino: 東京へ, hacia Tokio. に marca más el punto de llegada.', alt: [{ t: 'に', rom: 'ni', nota: 'Destino o punto de llegada.' }] },
      ko: { t: '에', rom: 'e', ej: '내일 서울에 가요.', ejrom: 'naeil Seoure gayo', nota: 'Va pegada al sustantivo: 서울에 가다, ir a Seúl. Con personas se usa mucho 한테.', alt: [{ t: '한테', rom: 'hante', nota: 'A una persona, en la conversación.' }] },
      zh: { t: '往', rom: 'wǎng', aprox: true, ej: '一直往前走。', ejrom: 'yìzhí wǎng qián zǒu', nota: 'Indica dirección, sobre todo al explicar un camino. Para ir a un sitio no hace falta preposición: 我去马德里, voy a Madrid.', alt: [{ t: '向', rom: 'xiàng', nota: 'Hacia, en dirección a.' }] }
    },
    {
      id: 'en', nivel: 1, grupo: 'Preposiciones', sentido: 'en: lugar',
      es: { t: 'en', ej: 'Vivo en Barcelona.' },
      en: { t: 'in', ej: 'I live in Barcelona.', alt: [{ t: 'at', nota: 'Punto o lugar como referencia: at the station.' }, { t: 'on', nota: 'Sobre una superficie: on the table.' }] },
      fr: { t: 'à', aprox: true, ej: 'J\'habite à Lyon.', nota: 'En ciudades y muchos lugares: à Paris, à la gare. Dentro de algo cerrado: dans; en países femeninos/continentales: en.', alt: [{ t: 'dans', nota: 'Dentro de.' }, { t: 'en', nota: 'Con muchos países y regiones: en France.' }] },
      it: { t: 'in', aprox: true, ej: 'Vivo in Spagna.', nota: 'En países y muchos espacios: in Francia. Con ciudades se usa a: a Roma.', alt: [{ t: 'a', nota: 'En ciudades y puntos concretos.' }] },
      de: { t: 'in', ej: 'Ich wohne in Berlin.', nota: 'Lugar sin movimiento: dativo, in Madrid/im Haus. Movimiento hacia dentro: acusativo, ins Haus.' },
      ja: { t: 'に', rom: 'ni', ej: '東京に住んでいます。', ejrom: 'Tōkyō ni sunde imasu', nota: 'Lugar donde algo existe: 家にいる, estar en casa. Para el lugar de una acción se usa で: 家で食べる.', alt: [{ t: 'で', rom: 'de', nota: 'Lugar donde ocurre una acción.' }] },
      ko: { t: '에', rom: 'e', ej: '서울에 살아요.', ejrom: 'Seoure sarayo', nota: 'Lugar donde algo está: 집에 있어요. Para el lugar de una acción: 에서.', alt: [{ t: '에서', rom: 'eseo', nota: 'Lugar donde ocurre una acción.' }] },
      zh: { t: '在', rom: 'zài', ej: '我住在北京。', ejrom: 'wǒ zhù zài Běijīng', nota: '在桌子旁边, junto a la mesa. Con ciudades a menudo basta el verbo: 我住马德里 o 我住在马德里.' }
    },
    {
      id: 'de', nivel: 1, grupo: 'Preposiciones', sentido: 'de: posesión/origen',
      es: { t: 'de', ej: 'Es el coche de mi hermano.' },
      en: { t: 'of', ej: 'The capital of Japan is Tokyo.', alt: [{ t: 'from', nota: 'Para origen o procedencia: from Madrid.' }] },
      fr: { t: 'de', ej: 'C\'est la voiture de mon frère.', nota: 'Con artículo: de+le = du, de+les = des. Para origen también de: venir de Madrid.' },
      it: { t: 'di', ej: 'È la macchina di mio fratello.', alt: [{ t: 'da', nota: 'Movimiento desde un lugar o procedencia: vengo da Madrid.' }] },
      de: { t: 'von', ej: 'Das ist das Auto von meinem Bruder.', nota: 'Von lleva dativo: der Freund von meiner Schwester. Para origen geográfico se usa mucho aus.', alt: [{ t: 'aus', nota: 'Origen: aus Madrid, aus Spanien.' }] },
      ja: { t: 'の', rom: 'no', ej: 'これは兄の車です。', ejrom: 'kore wa ani no kuruma desu', nota: 'Posesión y relación: 私の本, mi libro. Para origen se usa から: マドリードから.', alt: [{ t: 'から', rom: 'kara', nota: 'Desde, de origen.' }] },
      ko: { t: '의', rom: 'ui', ej: '한국의 수도는 서울이에요.', ejrom: 'Hangugui sudoneun Seourieyo', nota: 'Posesión: 제 책, mi libro, suele sonar más natural que 저의 책. Para origen: 에서/부터.', alt: [{ t: '에서', rom: 'eseo', nota: 'Desde un lugar.' }, { t: '부터', rom: 'buteo', nota: 'Desde un punto inicial.' }] },
      zh: { t: '的', rom: 'de', ej: '这是我哥哥的车。', ejrom: 'zhè shì wǒ gēge de chē', nota: 'Posesión o relación: 我的书, mi libro. Para origen se usa 从.', alt: [{ t: '从', rom: 'cóng', nota: 'Desde, de origen.' }] }
    },
    {
      id: 'por', nivel: 1, grupo: 'Preposiciones', sentido: 'por: a través de/causa (sin entrar en por/para)',
      nota: 'Sin entrar en por/para, por ya cubre paso a través, causa, medio y agente. Ningún idioma reparte esos usos igual.',
      es: { t: 'por', ej: 'Paseamos por el parque.' },
      en: { t: 'through', ej: 'We walked through the park.', alt: [{ t: 'because of', nota: 'Por causa de: because of the rain.' }, { t: 'by', nota: 'Medio o agente: by train, written by…' }] },
      fr: { t: 'par', ej: 'Nous passons par le parc.', alt: [{ t: 'à cause de', nota: 'Por causa de: à cause de la pluie.' }] },
      it: { t: 'per', ej: 'Passeggiamo per il centro.', alt: [{ t: 'a causa di', nota: 'Por causa de: a causa della pioggia.' }] },
      de: { t: 'durch', ej: 'Wir gehen durch den Park.', nota: 'Durch lleva acusativo: durch den Park. Para causa externa: wegen.', alt: [{ t: 'wegen', nota: 'Por culpa de/a causa de; normalmente con genitivo, en habla también dativo.' }] },
      ja: { t: 'を', rom: 'o', aprox: true, ej: '公園を散歩します。', ejrom: 'kōen o sanpo shimasu', nota: 'Para atravesar un espacio: 公園を歩く, caminar por el parque. La causa se dice con のせいで o によって según el caso.', alt: [{ t: 'のせいで', rom: 'no sei de', nota: 'Por culpa de.' }, { t: 'によって', rom: 'ni yotte', nota: 'Por/mediante, más formal.' }] },
      ko: { t: '을/를', rom: 'eul/reul', aprox: true, ej: '공원을 걸어요.', ejrom: 'gongwoneul georeoyo', nota: 'Con verbos de movimiento puede expresar atravesar: 공원을 걷다. Para causa se usa 때문에.', alt: [{ t: '때문에', rom: 'ttaemune', nota: 'Por causa de.' }] },
      zh: { t: '通过', rom: 'tōngguò', aprox: true, ej: '我通过朋友找到了工作。', ejrom: 'wǒ tōngguò péngyou zhǎodào le gōngzuò', nota: 'A través de o mediante. Para causa: 因为.', alt: [{ t: '因为', rom: 'yīnwèi', nota: 'Porque/a causa de.' }] }
    },
    {
      id: 'sobre', nivel: 2, grupo: 'Preposiciones', sentido: 'sobre: encima de / acerca de',
      es: 'sobre',
      en: { t: 'on', alt: [{ t: 'about', nota: 'Acerca de: a book about Japan.' }] },
      fr: { t: 'sur', alt: [{ t: 'au sujet de', nota: 'Acerca de, más explícito.' }] },
      it: { t: 'su', nota: 'Vale para encima y acerca de: un libro su Roma.' },
      de: { t: 'auf', nota: 'Encima: auf dem Tisch. Sobre un tema: über.', alt: [{ t: 'über', nota: 'Acerca de; con acusativo en este uso.' }] },
      ja: { t: 'の上に', lec: 'のうえに', rom: 'no ue ni', lit: 'en la parte superior de', nota: 'Encima físicamente. Acerca de un tema: について.', alt: [{ t: 'について', rom: 'ni tsuite', nota: 'Acerca de.' }] },
      ko: { t: '위에', rom: 'wie', lit: 'en la parte superior', nota: 'Encima físicamente. Acerca de un tema: 에 대해.', alt: [{ t: '에 대해', rom: 'e daehae', nota: 'Acerca de.' }] },
      zh: { t: '在……上', rom: 'zài……shàng', aprox: true, nota: 'El sustantivo va dentro: 在桌子上, sobre la mesa. Para acerca de: 关于.', alt: [{ t: '关于', rom: 'guānyú', nota: 'Acerca de.' }] }
    },
    {
      id: 'hacia', nivel: 2, grupo: 'Preposiciones',
      es: 'hacia',
      en: { t: 'toward', alt: [{ t: 'towards', zona: 'Reino Unido' }] },
      fr: 'vers',
      it: 'verso',
      de: { t: 'in Richtung', aprox: true, nota: 'Dirección general: in Richtung Bahnhof. Para acercarse a algo o alguien: auf … zu.', alt: [{ t: 'auf … zu', nota: 'Hacia, acercándose: auf die Tür zugehen.' }] },
      ja: { t: 'に向かって', lec: 'にむかって', rom: 'ni mukatte', nota: 'Va detrás del lugar u objetivo: 駅に向かって, hacia la estación.' },
      ko: { t: '쪽으로', rom: 'jjogeuro', lit: 'en dirección a', nota: '역 쪽으로, hacia la estación.' },
      zh: { t: '向', rom: 'xiàng', alt: [{ t: '往', rom: 'wǎng', nota: 'Más de trayectoria; frecuente en indicaciones.' }] }
    },
    {
      id: 'contra', nivel: 2, grupo: 'Preposiciones',
      es: 'contra',
      en: 'against',
      fr: 'contre',
      it: 'contro',
      de: { t: 'gegen', nota: 'Siempre con acusativo: gegen die Wand, gegen die Mannschaft.' },
      ja: { t: 'に対して', lec: 'にたいして', rom: 'ni taishite', aprox: true, nota: 'Frente a, en oposición o respecto a. No cubre el contacto físico de "apoyado contra la pared".' },
      ko: { t: '에 맞서', rom: 'e matseo', aprox: true, nota: 'Enfrentarse o luchar contra. Para opinión: 에 반대하다; para contacto físico se usa otra construcción.' },
      zh: { t: '反对', rom: 'fǎnduì', aprox: true, nota: 'Oponerse a. Contra un equipo: 对阵; apoyado físicamente contra algo no usa esta palabra.' }
    },
    /* ---------- Conectores ---------- */
    {
      id: 'si-condicional', nivel: 2, grupo: 'Conectores', sentido: 'si condicional: si llueve…',
      nota: 'Japonés y coreano marcan la condición sobre todo en el final del verbo, no con una palabra libre equivalente a si.',
      es: { t: 'si', nota: 'Sin tilde en condicionales: si llueve. Con tilde, sí, es afirmación.' },
      en: { t: 'if', nota: 'If it rains…, si llueve…' },
      fr: { t: 'si', nota: 'S\'il pleut…, si llueve. Delante de il/ils se escribe s\'.' },
      it: { t: 'se', nota: 'Se piove…, si llueve…' },
      de: { t: 'wenn', nota: 'Wenn es regnet…; el verbo va al final de la subordinada.', alt: [{ t: 'falls', nota: 'Más formal: en caso de que.' }] },
      ja: { t: 'もし', rom: 'moshi', aprox: true, nota: 'Solo refuerza la condición; no basta. La condición va en el verbo: 雨が降ったら、行きません, si llueve no voy.' },
      ko: { t: '-(으)면', rom: '-(eu)myeon', aprox: true, nota: 'Es una terminación, no una palabra libre: 비가 오면…, si llueve…' },
      zh: { t: '如果', rom: 'rúguǒ', nota: '如果下雨…, si llueve…', alt: [{ t: '要是', rom: 'yàoshi', nota: 'Más conversacional.' }] }
    },
    {
      id: 'cuando-conjuncion', nivel: 2, grupo: 'Conectores', sentido: 'cuando conjunción: cuando llegues…',
      es: { t: 'cuando', nota: 'Sin tilde dentro de una frase: cuando llegues. Con tilde es la pregunta ¿cuándo?' },
      en: { t: 'when', nota: 'When you arrive…, cuando llegues…' },
      fr: { t: 'quand', nota: 'Quand tu arriveras…; para futuro el francés usa futuro tras quand.' },
      it: { t: 'quando', nota: 'Quando arriverai…' },
      de: { t: 'wenn', nota: 'Wenn du kommst…; wann es solo para preguntas.', alt: [{ t: 'als', nota: 'Para un hecho único en pasado: als ich ankam.' }] },
      ja: { t: '時', lec: 'とき', rom: 'toki', aprox: true, lit: 'momento', nota: 'Funciona como construcción: 着いたとき…, cuando llegaste/llegues. Va tras la forma simple del verbo.' },
      ko: { t: '때', rom: 'ttae', aprox: true, lit: 'momento', nota: 'Construcción nominal: 도착할 때…, cuando llegues.' },
      zh: { t: '的时候', rom: 'de shíhou', aprox: true, lit: 'el momento de', nota: 'Va detrás de la frase: 你到的时候…, cuando llegues…' }
    },
    {
      id: 'que-conjuncion', nivel: 2, grupo: 'Conectores', sentido: 'que conjunción: creo que…',
      nota: 'Inglés puede omitir that; chino directamente no usa conjunción; japonés y coreano marcan la subordinación con partículas o terminaciones.',
      es: { t: 'que', nota: 'Creo que vendrá.' },
      en: { t: 'that', nota: 'I think that he will come. En la conversación that se omite mucho: I think he will come.' },
      fr: { t: 'que', nota: 'Je pense qu\'il viendra. Delante de vocal se escribe qu\'.' },
      it: { t: 'che', nota: 'Penso che verrà. Con creencias y dudas el italiano usa a menudo subjuntivo: penso che venga.' },
      de: { t: 'dass', nota: 'Ich glaube, dass er kommt: el verbo va al final.' },
      ja: { t: 'と', rom: 'to', nota: 'Va tras la cláusula citada: 来ると思う, creo que vendrá.' },
      ko: { t: '-다고', rom: '-dago', aprox: true, nota: 'Terminación de cita o afirmación subordinada: 온다고 생각해요, creo que vendrá. Cambia según verbo/adjetivo.' },
      zh: { t: '（不用连词）', rom: 'bùyòng liáncí', aprox: true, nota: 'No existe una palabra para este que: 我认为他会来, creo que vendrá, une directamente las frases.' }
    },
    {
      id: 'aunque', nivel: 2, grupo: 'Conectores',
      es: 'aunque',
      en: { t: 'although', alt: [{ t: 'though', nota: 'Más conversacional; también al final de frase.' }] },
      fr: { t: 'bien que', nota: 'Lleva subjuntivo: bien qu\'il pleuve…', alt: [{ t: 'quoique', nota: 'También con subjuntivo.' }] },
      it: { t: 'anche se', alt: [{ t: 'sebbene', nota: 'Más formal y normalmente con subjuntivo.' }] },
      de: { t: 'obwohl', nota: 'Obwohl es regnet…; el verbo va al final de la subordinada.' },
      ja: { t: 'けれども', rom: 'keredomo', aprox: true, nota: 'Va tras la primera cláusula: 雨だけれども…, aunque llueve…', alt: [{ t: 'のに', rom: 'noni', nota: 'Aunque/a pesar de; a menudo con matiz de contraste o queja.' }] },
      ko: { t: '-지만', rom: '-jiman', aprox: true, nota: 'Terminación: 비가 오지만…, aunque llueve…' },
      zh: { t: '虽然', rom: 'suīrán', nota: 'A menudo se combina con 但是: 虽然下雨，但是我出去, aunque llueve, salgo.' }
    },
    {
      id: 'ademas', nivel: 2, grupo: 'Conectores',
      es: 'además',
      en: { t: 'besides', alt: [{ t: 'moreover', nota: 'Más formal, sobre todo escrito.' }, { t: 'also', nota: 'Dentro de la frase, no tan conector inicial.' }] },
      fr: { t: 'de plus', alt: [{ t: 'en plus', nota: 'Muy natural: además/también.' }] },
      it: 'inoltre',
      de: 'außerdem',
      ja: { t: 'それに', rom: 'sore ni', lit: 'y con eso' },
      ko: { t: '게다가', rom: 'gedaga' },
      zh: { t: '而且', rom: 'érqiě', alt: [{ t: '另外', rom: 'lìngwài', nota: 'Además/aparte, muy útil al añadir otro punto.' }] }
    },
    {
      id: 'por-ejemplo', nivel: 2, grupo: 'Conectores',
      es: 'por ejemplo',
      en: 'for example',
      fr: 'par exemple',
      it: 'per esempio',
      de: { t: 'zum Beispiel', nota: 'En escritura se abrevia z. B.' },
      ja: { t: '例えば', lec: 'たとえば', rom: 'tatoeba' },
      ko: { t: '예를 들어', rom: 'yereul deureo', lit: 'levantando un ejemplo', alt: [{ t: '예를 들면', rom: 'yereul deulmyeon' }] },
      zh: { t: '比如', rom: 'bǐrú', alt: [{ t: '例如', rom: 'lìrú', nota: 'Más escrito o formal.' }] }
    },
    {
      id: 'o-sea', nivel: 2, grupo: 'Conectores', sentido: 'para reformular o precisar lo dicho',
      es: 'o sea',
      en: { t: 'I mean', alt: [{ t: 'that is', nota: 'Más explicativo y menos conversacional.' }] },
      fr: { t: 'c\'est-à-dire', lit: 'eso es decir' },
      it: 'cioè',
      de: { t: 'das heißt', lit: 'eso significa', nota: 'En escritura se abrevia d. h.' },
      ja: { t: 'つまり', rom: 'tsumari', lit: 'en resumen' },
      ko: { t: '다시 말해', rom: 'dasi malhae', lit: 'dicho otra vez', nota: 'Conversacional al reformular. 즉 es la versión compacta y escrita.', alt: [{ t: '즉', rom: 'jeuk', nota: 'Es decir; formal o escrito.' }] },
      zh: { t: '也就是说', rom: 'yě jiù shì shuō', lit: 'es decir también' }
    },
    {
      id: 'asi-que', nivel: 2, grupo: 'Conectores',
      es: 'así que',
      en: 'so',
      fr: { t: 'donc', alt: [{ t: 'alors', nota: 'Muy habitual en conversación.' }] },
      it: { t: 'quindi', alt: [{ t: 'così', nota: 'Más conversacional o de modo/resultado según el contexto.' }] },
      de: { t: 'also', nota: 'Falso amigo: also significa "así que/por tanto", no "también".', alt: [{ t: 'deshalb', nota: 'Por eso, algo más marcado.' }] },
      ja: { t: 'だから', rom: 'dakara', alt: [{ t: 'それで', rom: 'sore de', nota: 'Por eso, con tono algo más narrativo.' }] },
      ko: { t: '그래서', rom: 'geuraeseo' },
      zh: { t: '所以', rom: 'suǒyǐ' }
    }
  ]
});
