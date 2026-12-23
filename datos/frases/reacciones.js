/* Frases · Reacciones y muletillas */
LINGO.tema('reacciones', {
  claves: {
    en: 'Las reacciones cortas dependen mucho de la entonación: "Really?" puede ser interés genuino o sarcasmo.',
    fr: 'El francés oral vive de ah bon, ben y mais non: no siempre significan lo que dice el diccionario.',
    it: 'Boh!, magari y allora son tres piezas muy italianas; el gesto y la entonación cuentan casi tanto como la palabra.',
    de: 'Ach so, na sowas y Mensch cambian por completo con el tono: admiración, sorpresa o protesta.',
    ja: 'Escuchar es activo: el aizuchi —ええ, そうなんですね, asentir— muestra que sigues al otro mientras habla.',
    ko: '진짜? y 정말요? se oyen constantemente; subir o bajar el tono decide si es interés, sorpresa o duda.',
    zh: '真的吗？ funciona como reacción universal; las partículas 吧, 呢 y 啊 añaden actitud sin cambiar la frase.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'que-pena', nivel: 1,
      nota: 'Sirve para una mala noticia pequeña o una oportunidad perdida; ante una desgracia seria puede sonar demasiado ligero en varios idiomas.',
      es: { t: '¡Qué pena!', alt: [{ t: '¡Qué lástima!' }] },
      en: { t: "That's a shame!", alt: [{ t: "That's too bad!" }] },
      fr: { t: "C'est dommage !", alt: [{ t: 'Quel dommage !', nota: 'Más exclamativo y un punto más formal.' }] },
      it: { t: 'Che peccato!', alt: [{ t: 'Peccato!', nota: 'Muy natural como reacción breve.' }] },
      de: { t: 'Schade!', lit: 'lástima', alt: [{ t: 'Das ist schade!', nota: 'La versión más explícita.' }] },
      ja: { t: '残念ですね', lec: 'ざんねんですね', rom: 'zannen desu ne', reg: 'cortes', nota: 'No uses かわいそう para cualquier contratiempo: puede sonar como si compadecieras a la persona.', alt: [{ t: '残念！', lec: 'ざんねん！', rom: 'zannen!', reg: 'informal' }] },
      ko: { t: '아쉽네요', rom: 'aswimneyo', nota: 'Reacción ante algo que se pierde o sale mal; -네요 comparte la reacción con el oyente.', alt: [{ t: '아쉽다', rom: 'aswipda', reg: 'informal' }] },
      zh: { t: '真可惜！', rom: 'zhēn kěxī', lit: 'realmente digno de lástima', alt: [{ t: '太可惜了！', rom: 'tài kěxī le', nota: 'Un poco más fuerte.' }] }
    },
    {
      id: 'vaya', nivel: 1, sentido: 'sorpresa, admiración o protesta según el tono',
      nota: 'Es de las interjecciones menos traducibles: cada idioma elige una según si el vaya es positivo, negativo o de protesta.',
      es: '¡Vaya!',
      en: { t: 'Wow!', aprox: true, nota: 'Solo vale para sorpresa fuerte; para protesta el inglés usa Hey! o What?! según la situación.', alt: [{ t: 'Oh, wow!' }] },
      fr: { t: 'Oh là là !', nota: 'Vale para sorpresa, admiración o fastidio; la entonación lo decide todo.', alt: [{ t: 'Tiens !', nota: 'Sorpresa al darse cuenta de algo.' }] },
      it: { t: 'Caspita!', nota: 'Sorpresa intensa; un poco añeja, pero reconocible y segura.', alt: [{ t: 'Accidenti!', nota: 'Sorpresa o fastidio.' }] },
      de: { t: 'Na sowas!', lit: 'pues qué cosas', nota: 'Muy oral: sorpresa o protesta según el tono.', alt: [{ t: 'Mensch!', nota: 'Muy versátil: sorpresa, fastidio o empatía.' }] },
      ja: { t: 'ええっ！', lec: 'ええっ！', rom: 'ē!', aprox: true, nota: 'Interjección de sorpresa; no es el ええ de sí. Se alarga y sube el tono.', alt: [{ t: 'へえ！', lec: 'へえ！', rom: 'hē!', nota: 'Sorpresa interesada, menos intensa.' }] },
      ko: { t: '어머!', rom: 'eomeo!', aprox: true, nota: 'Muy oral; según la persona puede sonar femenino o teatral. El coreano elige la reacción según la emoción exacta.', alt: [{ t: '와!', rom: 'wa!', reg: 'informal', nota: 'Cercano a wow.' }] },
      zh: { t: '哇！', rom: 'wā', aprox: true, nota: 'Es el wow de sorpresa; si el vaya es de disgusto se usa 哎呀.', alt: [{ t: '哎呀！', rom: 'āiyā', nota: 'Sorpresa, fastidio o pequeño susto.' }] }
    },
    {
      id: 'no-me-digas', nivel: 1, sentido: 'reacción de incredulidad',
      nota: 'El tono separa la sorpresa sincera del sarcasmo; varias de estas fórmulas pueden valer para las dos cosas.',
      es: '¡No me digas!',
      en: { t: "You don't say!", nota: 'Puede ser sincero o sarcástico según la entonación.', alt: [{ t: 'No way!', reg: 'informal' }] },
      fr: { t: 'Pas possible !', alt: [{ t: "C'est pas possible !", reg: 'informal', nota: 'En el habla se cae el ne de la negación.' }, { t: 'Tu parles !', reg: 'informal', nota: 'Más escéptico: "ya, seguro".' }] },
      it: { t: 'Non ci credo!', lit: 'no lo creo', alt: [{ t: 'Non me lo dire!', lit: 'no me lo digas', nota: 'Más literal y menos frecuente.' }] },
      de: { t: 'Nicht zu glauben!', lit: 'no para creer', alt: [{ t: 'Echt jetzt?', reg: 'informal', nota: 'Muy habitual: "¿de verdad?".' }] },
      ja: { t: 'まさか！', lec: 'まさか！', rom: 'masaka!', lit: '¿cómo va a ser?', nota: 'Puede ser sorpresa genuina o "no puede ser".', alt: [{ t: 'うそ！', lec: 'うそ！', rom: 'uso!', reg: 'informal', lit: '¡mentira!', nota: 'La reacción informal por excelencia.' }] },
      ko: { t: '설마요!', rom: 'seolmayo!', nota: '설마 ya lleva la idea de "no puede ser"; también introduce temores: 설마 비가 오겠어?', alt: [{ t: '에이, 설마!', rom: 'ei, seolma!', reg: 'informal' }] },
      zh: { t: '不会吧！', rom: 'bú huì ba', lit: 'no puede ser, ¿verdad?', nota: '吧 no convierte esto en orden: suaviza y expresa incredulidad.', alt: [{ t: '真的假的？', rom: 'zhēn de jiǎ de', reg: 'informal', lit: '¿verdadero o falso?' }] }
    },
    {
      id: 'que-suerte', nivel: 1,
      es: '¡Qué suerte!',
      en: { t: 'How lucky!', alt: [{ t: 'Lucky you!', nota: 'Si reaccionas a la suerte de la otra persona.' }] },
      fr: { t: 'Quelle chance !', lit: 'qué suerte', alt: [{ t: 'Tu as de la chance !', reg: 'informal', nota: 'Vaya suerte tienes.' }] },
      it: 'Che fortuna!',
      de: { t: 'So ein Glück!', lit: 'qué suerte', alt: [{ t: 'Glück gehabt!', nota: 'Muy natural cuando alguien se ha librado o le ha salido bien.' }] },
      ja: { t: '運がいいですね', lec: 'うんがいいですね', rom: 'un ga ii desu ne', reg: 'cortes', lit: 'tiene buena suerte', alt: [{ t: 'ラッキー！', lec: 'ラッキー！', rom: 'rakkī!', reg: 'informal', nota: 'Préstamo muy vivo en el habla.' }] },
      ko: { t: '운이 좋네요', rom: 'uni jonneyo', lit: 'la suerte es buena', alt: [{ t: '대박!', rom: 'daebak!', reg: 'informal', nota: 'Si además es algo grande o impresionante.' }] },
      zh: { t: '真走运！', rom: 'zhēn zǒuyùn', lit: 'realmente caminar con suerte', alt: [{ t: '运气真好！', rom: 'yùnqi zhēn hǎo', nota: 'La suerte es realmente buena.' }] }
    },
    { ref: 'en-serio' },
    {
      id: 'que-bien', nivel: 1,
      es: { t: '¡Qué bien!', alt: [{ t: '¡Qué guay!', reg: 'informal' }] },
      en: "That's great!",
      fr: { t: "C'est super !", alt: [{ t: 'Super !', reg: 'informal' }] },
      it: 'Che bello!',
      de: { t: 'Toll!', aprox: true, nota: 'Es la reacción natural; wie schön es más literal y menos versátil.' },
      ja: { t: 'いいですね', lec: 'いいですね', rom: 'ii desu ne', reg: 'cortes', lit: 'está bien, ¿no?' },
      ko: { t: '좋네요', rom: 'jonneyo', nota: 'El -네요 marca que acabas de notarlo y compartes la reacción.' },
      zh: { t: '太好了！', rom: 'tài hǎo le', lit: 'demasiado bueno ya' }
    },
    {
      id: 'a-ver', nivel: 2, sentido: 'ganar tiempo mientras piensas',
      nota: 'Aunque el español dice ver, aquí no estás mirando nada: estás buscando la respuesta. Muchos idiomas usan un sonido de relleno.',
      es: { t: 'A ver…', alt: [{ t: 'Veamos…' }] },
      en: { t: "Let's see…", alt: [{ t: 'Let me see…' }] },
      fr: { t: 'Voyons…', alt: [{ t: 'Voyons voir…', reg: 'informal', nota: 'Muy oral.' }] },
      it: 'Vediamo…',
      de: { t: 'Mal sehen…', lit: 'ver una vez' },
      ja: { t: 'えっと…', lec: 'えっと…', rom: 'etto…', aprox: true, lit: 'eh…', nota: 'Es el um japonés: compra tiempo mientras ordenas la frase.', alt: [{ t: 'ええと…', lec: 'ええと…', rom: 'ēto…' }] },
      ko: { t: '음…', rom: 'eum…', aprox: true, lit: 'eh…', nota: 'Un sonido de relleno, no una palabra con traducción.', alt: [{ t: '어디 보자…', rom: 'eodi boja…', lit: 'vamos a ver', nota: 'Cuando examinas algo o recuperas un dato.' }] },
      zh: { t: '我想想……', rom: 'wǒ xiǎngxiang……', aprox: true, lit: 'pienso un poco', nota: 'No se traduce por ver: para ganar tiempo los chinos dicen que están pensando.' }
    },
    {
      id: 'dejame-pensar', nivel: 2,
      es: 'Déjame pensar…',
      en: 'Let me think…',
      fr: { t: 'Laissez-moi réfléchir…', reg: 'cortes', alt: [{ t: 'Laisse-moi réfléchir…', reg: 'informal' }] },
      it: { t: 'Devo pensarci un attimo…', aprox: true, lit: 'debo pensarlo un momento', nota: 'La fórmula segura sin sonar brusco.', alt: [{ t: 'Fammi pensare…', reg: 'informal' }] },
      de: { t: 'Lassen Sie mich kurz nachdenken…', reg: 'cortes', alt: [{ t: 'Lass mich kurz nachdenken…', reg: 'informal' }] },
      ja: { t: 'ちょっと考えさせてください', lec: 'ちょっとかんがえさせてください', rom: 'chotto kangae sasete kudasai', reg: 'cortes', lit: 'permítame pensar un poco', nota: 'Japonés cortés: lo formula como un favor que te hacen.', alt: [{ t: 'ちょっと考えさせて', lec: 'ちょっとかんがえさせて', rom: 'chotto kangae sasete', reg: 'informal' }] },
      ko: { t: '잠깐 생각해 볼게요', rom: 'jamkkan saenggakae bolgeyo', lit: 'voy a probar a pensarlo un momento', nota: 'El coreano no suele pedir permiso: -ㄹ게요 anuncia tu acción y gana tiempo.' },
      zh: { t: '让我想想……', rom: 'ràng wǒ xiǎngxiang……', lit: 'permíteme pensar un poco', alt: [{ t: '我想想……', rom: 'wǒ xiǎngxiang……' }] }
    },
    {
      id: 'bueno-pues', nivel: 2, sentido: 'muletilla para empezar o ganar tiempo',
      nota: 'Es una palabra-puente: casi no aporta significado, pero marca que vas a responder, dudas o no quieres sonar seco.',
      es: { t: 'Bueno…', alt: [{ t: 'Pues…' }] },
      en: 'Well…',
      fr: { t: 'Eh bien…', alt: [{ t: 'Ben…', reg: 'informal', nota: 'La forma hablada de bien: omnipresente.' }] },
      it: { t: 'Allora…', nota: 'No significa siempre entonces: al inicio es la muletilla italiana por excelencia.' },
      de: { t: 'Also…', nota: 'No es el also inglés: al inicio es el bueno/pues alemán.' },
      ja: { t: 'そうですね…', lec: 'そうですね…', rom: 'sō desu ne…', lit: 'es así, ¿no?', aprox: true, nota: 'Parece acuerdo, pero muy a menudo solo compra tiempo antes de responder.', alt: [{ t: 'あのう…', lec: 'あのう…', rom: 'anō…', nota: 'También sirve para llamar la atención de alguien con suavidad.' }] },
      ko: { t: '글쎄요…', rom: 'geulsseyo…', aprox: true, lit: 'no sabría decir', nota: 'Perfecto cuando la respuesta no es un sí o un no claro.' },
      zh: { t: '这个嘛……', rom: 'zhège ma……', lit: 'esto, pues…', aprox: true, nota: '嘛 no se traduce: marca duda, obviedad o una pequeña concesión.' }
    },
    {
      id: 'que-va', nivel: 2, sentido: 'negar o quitar importancia a lo que acaba de decir el otro',
      nota: 'Puede servir para tranquilizar («no pasa nada») o para corregir («no es así»); fuera de contexto no siempre tiene equivalente único.',
      es: '¡Qué va!',
      en: { t: 'Not at all!', alt: [{ t: 'No way!', reg: 'informal', nota: 'Más fuerte: incredulidad o negativa rotunda.' }] },
      fr: { t: 'Mais non !', lit: 'pero no', nota: 'La corrección suave y muy francesa.', alt: [{ t: 'Pas du tout !', lit: 'en absoluto' }] },
      it: { t: 'Ma no!', lit: 'pero no', nota: 'La corrección suave y segura.', alt: [{ t: 'Ma figurati!', reg: 'informal', lit: 'ni imaginarlo', nota: 'Ideal para quitar importancia o tranquilizar.' }, { t: 'Ma va!', reg: 'informal', nota: 'Muy italiano, pero puede sonar brusco según el tono.' }] },
      de: { t: 'Ach was!', nota: 'Oral y espontáneo; puede sonar despectivo si lo dices seco.', alt: [{ t: 'Quatsch!', reg: 'informal', lit: 'tontería' }] },
      ja: { t: 'とんでもない！', lec: 'とんでもない！', rom: 'tondemonai!', aprox: true, lit: 'no puede ser', nota: 'También rechaza cumplidos y disculpas exageradas: muy japonés.', alt: [{ t: 'いえいえ！', lec: 'いえいえ！', rom: 'ieie!', lit: 'no, no', nota: 'Suave y educado: vale con cualquiera.' }] },
      ko: { t: '그런 거 아니에요!', rom: 'geureon geo anieyo!', lit: 'no es eso', alt: [{ t: '말도 안 돼요!', rom: 'maldo an dwaeyo!', nota: 'Más fuerte: no tiene sentido.' }, { t: '에이, 아니야!', rom: 'ei, aniya!', reg: 'informal' }] },
      zh: { t: '哪里的话！', rom: 'nǎlǐ de huà', lit: 'palabras de dónde', aprox: true, nota: 'Fórmula humilde para negar un elogio o quitar importancia.', alt: [{ t: '哪有！', rom: 'nǎ yǒu', reg: 'informal', lit: 'dónde hay eso' }] }
    },
    { ref: 'ni-idea' },
    { ref: 'me-da-igual' },
    {
      id: 'que-curioso', nivel: 2, sentido: 'algo inesperado llama tu atención',
      nota: 'El español mezcla dos reacciones: interés («qué curioso») y extrañeza («qué raro»). Otros idiomas las separan mejor.',
      es: { t: '¡Qué curioso!', alt: [{ t: '¡Qué raro!' }] },
      en: { t: "That's odd!", nota: 'Más natural que How curious! en conversación estadounidense.', alt: [{ t: "That's weird!", reg: 'informal' }, { t: 'Interesting!', nota: 'Si lo notas con interés, no como algo raro.' }] },
      fr: { t: "C'est curieux !", alt: [{ t: "C'est bizarre !", nota: 'Más cercano a qué raro.' }] },
      it: { t: 'Che strano!', nota: 'Cubre tanto qué curioso como qué raro.', alt: [{ t: 'Che curioso!', nota: 'Si el matiz es de interés.' }] },
      de: { t: 'Wie seltsam!', nota: 'Para extrañeza. Si es interés, el alemán dice simplemente Interessant!', alt: [{ t: 'Interessant!' }] },
      ja: { t: '不思議ですね', lec: 'ふしぎですね', rom: 'fushigi desu ne', lit: 'es misterioso/curioso', alt: [{ t: '変ですね', lec: 'へんですね', rom: 'hen desu ne', nota: 'Más cercano a qué raro.' }] },
      ko: { t: '신기하네요', rom: 'singihaneyo', nota: 'Curioso o fascinante: te sorprende en sentido positivo o neutro.', alt: [{ t: '이상하네요', rom: 'isanghaneyo', nota: 'Qué raro, algo no encaja.' }] },
      zh: { t: '真有意思！', rom: 'zhēn yǒu yìsi', lit: 'realmente tiene interés', nota: 'Si el matiz es «qué curioso/interesante».', alt: [{ t: '真奇怪！', rom: 'zhēn qíguài', nota: 'Si el matiz es «qué raro».' }] }
    },
    { ref: 'ojala' },
    {
      id: 'animo', nivel: 2, sentido: 'animar a alguien que lo está pasando mal o lo va a intentar',
      es: '¡Ánimo!',
      en: { t: 'You can do it!', aprox: true, nota: 'El inglés elige según la situación: antes de un reto, para resistir o para levantar el ánimo.', alt: [{ t: 'Hang in there!', nota: 'Cuando está aguantando una época difícil.' }, { t: 'Cheer up!', nota: 'Si está triste; a veces puede sonar simplón.' }] },
      fr: { t: 'Courage !', lit: 'valor', alt: [{ t: 'Allez, courage !', nota: 'Más cálido y personal.' }] },
      it: { t: 'Forza!', lit: 'fuerza', alt: [{ t: 'Coraggio!', lit: 'valor', nota: 'Más de consuelo; forza empuja a seguir.' }] },
      de: { t: 'Viel Erfolg!', aprox: true, lit: 'mucho éxito', nota: 'Antes de un reto. Para una época mala el alemán usa otras fórmulas.', alt: [{ t: 'Kopf hoch!', reg: 'informal', lit: 'cabeza arriba', nota: 'Cuando está decaído.' }, { t: 'Gib nicht auf!', reg: 'informal', lit: 'no te rindas' }] },
      ja: { t: '頑張ってください', lec: 'がんばってください', rom: 'ganbatte kudasai', reg: 'cortes', lit: 'esfuércese, por favor', nota: '頑張る es central en la cultura japonesa, pero ante un sufrimiento serio puede sonar a exigencia.', alt: [{ t: '頑張って！', lec: 'がんばって！', rom: 'ganbatte!', reg: 'informal' }] },
      ko: { t: '힘내세요', rom: 'himnaeseyo', reg: 'cortes', lit: 'saque fuerzas', alt: [{ t: '화이팅!', rom: 'hwaiting!', nota: 'Konglish de fighting: vamos/tú puedes.' }] },
      zh: { t: '加油！', rom: 'jiāyóu', lit: 'echa aceite', nota: 'La palabra universal de ánimo en China: en exámenes, deporte y momentos difíciles.' }
    }
  ]
});
