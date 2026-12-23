/* Frases · Datos de contacto */
LINGO.tema('contacto', {
  claves: {
    fr: 'La arroba es arobase en francés, y los números de teléfono se dictan de dos en dos cifras, como se escriben: 06 12 34 56 78.',
    it: 'La arroba es chiocciola, «caracol»: es de las palabras favoritas de todo estudiante de italiano.',
    ja: 'En japonés no se deletrea: se enseña el nombre escrito o se escribe en katakana. Y pedir datos personales suena brusco si es directo; se suaviza con 教えてもらえますか («¿puedes decírmelo?»).',
    ko: 'En coreano se pregunta por «el spelling»: 스펠링이 어떻게 돼요? Las letras latinas tienen nombre coreano: 에이 (A), 비 (B), 씨 (C), 디 (D), 이 (E).',
    zh: 'En chino no existe deletrear: se escribe el carácter o se da el pinyin. En un correo, @ se dice 艾特 (àitè, préstamo de "at") y el punto es 点 (diǎn).'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'cual-es-tu-numero-de-telefono', nivel: 1,
      es: '¿Cuál es tu número de teléfono?',
      en: "What's your phone number?",
      fr: 'Quel est ton numéro de téléphone ?',
      it: 'Qual è il tuo numero di telefono?',
      de: { t: 'Wie ist deine Telefonnummer?', alt: [{ t: 'Wie lautet deine Telefonnummer?', nota: 'Wie lautet es la fórmula típica para pedir números y códigos.' }] },
      ja: { t: '電話番号を教えてもらえますか', lec: 'でんわばんごうをおしえてもらえますか', rom: 'denwa bangō o oshiete moraemasu ka', lit: '¿puedes decirme tu número de teléfono?', reg: 'cortes', nota: 'Preguntar 番号は何ですか a secas suena a interrogatorio; con 教えてもらえますか pides el favor, no el dato.' },
      ko: { t: '전화번호가 어떻게 되세요?', rom: 'jeonhwabeonhoga eotteoke doeseyo?', lit: '¿cómo es su número de teléfono?', reg: 'cortes', nota: '어떻게 되세요 es la fórmula cortés coreana para pedir datos: más suave que un «¿qué es?» directo.' },
      zh: { t: '你的电话号码是多少？', rom: 'nǐ de diànhuà hàomǎ shì duōshao?', alt: [{ t: '你手机号多少？', rom: 'nǐ shǒujīhào duōshao?', reg: 'informal', nota: 'Lo habitual en China: casi todo el mundo usa solo el móvil (手机).' }] }
    },
    {
      id: 'mi-numero-es', nivel: 1, tipo: 'patron',
      nota: 'Cada idioma agrupa las cifras a su manera: en España de dos en dos o en centenas, en EE. UU. dígito a dígito, en Japón y China siempre dígito a dígito.',
      es: 'Mi número es el ___',
      en: 'My number is ___',
      fr: { t: 'Mon numéro est le ___', nota: 'Los franceses dictan el teléfono por parejas: zéro six, douze, trente-quatre…' },
      it: 'Il mio numero è ___',
      de: 'Meine Nummer ist die ___',
      ja: { t: '電話番号は___です', lec: 'でんわばんごうは___です', rom: 'denwa bangō wa ___ desu', nota: 'Se lee dígito a dígito y el guion se dice の: 090-1234 suena «zero kyū zero no ichi ni san yon».' },
      ko: { t: '전화번호는 ___입니다', rom: 'jeonhwabeonhoneun ___ imnida', reg: 'cortes', nota: 'El cero se lee 공 y el guion se dice 에: 010-1234 suena «gong il gong-e il i sam sa».' },
      zh: { t: '我的电话号码是___', rom: 'wǒ de diànhuà hàomǎ shì ___', nota: 'Dígito a dígito, y el 1 suele decirse yāo (no yī) para no confundirlo con el 7 (qī).' },
      ejemplos: [
        {
          es: 'Mi número es el seiscientos, setecientos, ochocientos',
          en: 'My number is six-oh-oh, seven-oh-oh, eight-oh-oh',
          fr: 'Mon numéro est le six cents, sept cents, huit cents',
          it: 'Il mio numero è seicento, settecento, ottocento',
          de: { t: 'Meine Nummer ist die sechs null null, sieben null null, acht null null', nota: 'En alemán el teléfono se dicta cifra a cifra o por parejas, no por centenas.' },
          ja: { t: '電話番号はロクゼロゼロ、ナナゼロゼロ、ハチゼロゼロです', lec: 'でんわばんごうはロクゼロゼロ、ナナゼロゼロ、ハチゼロゼロです', rom: 'denwa bangō wa roku zero zero, nana zero zero, hachi zero zero desu' },
          ko: { t: '전화번호는 육공공, 칠공공, 팔공공입니다', rom: 'jeonhwabeonhoneun yukgonggong, chilgonggong, palgonggongimnida' },
          zh: { t: '我的电话号码是六零零、七零零、八零零', rom: 'wǒ de diànhuà hàomǎ shì liù líng líng, qī líng líng, bā líng líng' }
        }
      ]
    },
    {
      id: 'tienes-whatsapp', nivel: 1,
      nota: 'Cuidado: la app de mensajería dominante cambia por país. En España, Latinoamérica y casi toda Europa es WhatsApp; en Japón, LINE; en Corea, KakaoTalk; en China, WeChat (WhatsApp está bloqueado).',
      es: '¿Tienes WhatsApp?',
      en: { t: 'Are you on WhatsApp?', alt: [{ t: 'Do you have WhatsApp?' }] },
      fr: 'Tu as WhatsApp ?',
      it: { t: 'Hai WhatsApp?', alt: [{ t: 'Usi WhatsApp?', lit: '¿usas WhatsApp?' }] },
      de: 'Hast du WhatsApp?',
      ja: { t: 'LINEをやっていますか', rom: 'LINE o yatte imasu ka', lit: '¿usas LINE?', nota: 'En Japón la mensajería es LINE; WhatsApp es minoritario. やっています es «llevar/hacer» una actividad.', alt: [{ t: 'WhatsAppを使っていますか', lec: 'WhatsAppをつかっていますか', rom: 'WhatsApp o tsukatte imasu ka', lit: '¿usas WhatsApp?' }] },
      ko: { t: '카톡 있어요?', rom: 'katok isseoyo?', lit: '¿tienes Katok?', nota: 'En Corea la app es KakaoTalk, abreviada 카톡 en el habla; WhatsApp es minoritario.', alt: [{ t: '카카오톡 하세요?', rom: 'kakaotok haseyo?', lit: '¿usa KakaoTalk?' }] },
      zh: { t: '你有微信吗？', rom: 'nǐ yǒu wēixìn ma?', lit: '¿tienes WeChat?', nota: 'En China todo el mundo usa 微信 (WeChat); WhatsApp está bloqueado. Quedar en contacto es casi siempre 加个微信 («agregarnos en WeChat»).', alt: [{ t: '你用WhatsApp吗？', rom: 'nǐ yòng WhatsApp ma?', lit: '¿usas WhatsApp?' }] }
    },
    {
      id: 'te-mando-un-mensaje', nivel: 1,
      es: 'Te mando un mensaje',
      en: { t: "I'll text you", alt: [{ t: "I'll send you a message" }] },
      fr: { t: "Je t'envoie un message", alt: [{ t: "Je t'envoie un texto", nota: 'Un texto es un SMS en francés: muy común en el habla.' }] },
      it: 'Ti mando un messaggio',
      de: { t: 'Ich schicke dir eine Nachricht', alt: [{ t: 'Ich schreibe dir', lit: 'te escribo', nota: 'Muy natural: «escribir» ya implica mandar un mensaje.' }] },
      ja: { t: 'メッセージを送りますね', lec: 'メッセージをおくりますね', rom: 'messēji o okurimasu ne', nota: 'El ね final suaviza y da por hecho que la otra persona está de acuerdo.', alt: [{ t: 'LINEするね', rom: 'LINE suru ne', reg: 'informal', nota: 'LINE se usa como verbo: «te lineo».' }] },
      ko: { t: '메시지 보낼게요', rom: 'mesiji bonaelgeyo', lit: 'enviaré un mensaje', nota: 'El futuro en ~(으)ㄹ게요 promete algo al oyente: perfecto aquí.' },
      zh: { t: '我给你发消息', rom: 'wǒ gěi nǐ fā xiāoxi', lit: 'te envío un mensaje', alt: [{ t: '我给你发微信', rom: 'wǒ gěi nǐ fā wēixìn', nota: 'En China se concreta la app: «te mando un WeChat».' }] }
    },
    {
      id: 'cual-es-tu-correo', nivel: 1,
      es: '¿Cuál es tu correo?',
      en: "What's your email?",
      fr: 'Quelle est ton adresse e-mail ?',
      it: 'Qual è il tuo indirizzo email?',
      de: 'Wie lautet deine E-Mail-Adresse?',
      ja: { t: 'メールアドレスを教えてもらえますか', lec: 'メールアドレスをおしえてもらえますか', rom: 'mēru adoresu o oshiete moraemasu ka', lit: '¿puedes decirme tu correo?', reg: 'cortes', nota: 'Misma fórmula suave que con el teléfono: pides el favor, no el dato.' },
      ko: { t: '이메일이 어떻게 되세요?', rom: 'imeiri eotteoke doeseyo?', lit: '¿cómo es su email?', reg: 'cortes' },
      zh: { t: '你的邮箱是什么？', rom: 'nǐ de yóuxiāng shì shénme?', nota: '邮箱, literalmente «buzón», es la palabra corriente para el correo electrónico; 电子邮件 es el término formal.' }
    },
    {
      id: 'mi-correo-es', nivel: 1, tipo: 'patron',
      nota: 'Escrito es igual en todas partes; la dificultad es decirlo en voz alta. Cada idioma bautiza la arroba a su manera (ver «dictar-correo»).',
      es: 'Mi correo es ___',
      en: 'My email is ___',
      fr: 'Mon adresse e-mail est ___',
      it: 'La mia email è ___',
      de: 'Meine E-Mail-Adresse ist ___',
      ja: { t: 'メールアドレスは___です', rom: 'mēru adoresu wa ___ desu' },
      ko: { t: '이메일은 ___입니다', rom: 'imeireun ___ imnida', reg: 'cortes' },
      zh: { t: '我的邮箱是___', rom: 'wǒ de yóuxiāng shì ___' },
      ejemplos: [
        {
          es: 'Mi correo es ana arroba ejemplo punto com',
          en: 'My email is ana at ejemplo dot com',
          fr: 'Mon adresse e-mail est ana arobase ejemplo point com',
          it: 'La mia email è ana chiocciola ejemplo punto com',
          de: 'Meine E-Mail-Adresse ist ana ät ejemplo punkt com',
          ja: { t: 'メールアドレスはアナ アットマーク エヘンプロ ドット コムです', rom: 'mēru adoresu wa ana attomāku ehenpuro dotto komu desu', nota: 'Las palabras extranjeras se adaptan al oído japonés: así suena al dictarlas.' },
          ko: { t: '이메일은 아나 앳 에헴플로 닷 컴입니다', rom: 'imeireun ana aet ehempeullo dat keomimnida' },
          zh: { t: '我的邮箱是ana艾特ejemplo点com', rom: 'wǒ de yóuxiāng shì ana àitè ejemplo diǎn com', nota: 'Los chinos escriben la dirección en letras latinas, pero al dictarla dicen 艾特 y 点.' }
        }
      ]
    },
    {
      id: 'como-se-escribe-tu-nombre', nivel: 1,
      es: '¿Cómo se escribe tu nombre?',
      en: 'How do you spell your name?',
      fr: { t: 'Comment s\'écrit ton nom ?', alt: [{ t: 'Ça s\'écrit comment ?', reg: 'informal' }] },
      it: 'Come si scrive il tuo nome?',
      de: 'Wie schreibt man deinen Namen?',
      ja: { t: 'お名前はどう書きますか', lec: 'おなまえはどうかきますか', rom: 'onamae wa dō kakimasu ka', lit: '¿cómo se escribe su nombre?', reg: 'cortes', nota: 'No se deletrea: si el nombre es japonés se pregunta どんな漢字ですか (¿qué kanji son?) y si es extranjero se escribe en katakana o se enseña escrito.' },
      ko: { t: '스펠링이 어떻게 돼요?', rom: 'seupellingi eotteoke dwaeyo?', lit: '¿cómo es el spelling?', reg: 'cortes', nota: 'El hangul es fonético y no se deletrea; esta pregunta asume que tu nombre se escribe en alfabeto latino.' },
      zh: { t: '你的名字怎么写？', rom: 'nǐ de míngzi zěnme xiě?', nota: 'No existe deletrear: si el nombre es chino se pregunta 哪个字 (¿qué caracteres?) o se muestra escrito; un nombre extranjero se transcribe en caracteres por su sonido.' }
    },
    {
      id: 'se-deletrea', nivel: 1, tipo: 'patron',
      nota: 'En los idiomas de alfabeto se recitan las letras con su nombre propio de cada idioma. En japonés y chino no hay deletreo: se enseña escrito.',
      es: { t: 'Se deletrea ___', nota: 'Para aclarar una sola letra conflictiva se dice «se escribe con hache», «con eñe»…' },
      en: "It's spelled ___",
      fr: { t: 'Ça s\'écrit ___', nota: 'Las letras se nombran a, bé, cé, dé, e, effe…' },
      it: 'Si scrive ___',
      de: { t: 'Das schreibt man ___', nota: 'Para deletrear por teléfono los alemanes usan palabras clave: «A wie Anton, B wie Berta, C wie Cäsar».' },
      ja: { t: 'こう書きます', lec: 'こうかきます', rom: 'kō kakimasu', lit: 'se escribe así', aprox: true, nota: 'Se dice mientras se enseña escrito, normalmente en katakana. Si hace falta deletrear en alfabeto, se usan los nombres ingleses adaptados: エー (A), ビー (B), シー (C).' },
      ko: { t: '알파벳으로 ___라고 써요', rom: 'alpabeseuro ___ rago sseoyo', lit: 'en alfabeto se escribe ___', nota: 'Las letras tienen nombre coreano: 에이 (A), 비 (B), 씨 (C), 디 (D), 이 (E), 엔 (N)…' },
      zh: { t: '我写给你看', rom: 'wǒ xiě gěi nǐ kàn', lit: 'te lo escribo para que lo veas', aprox: true, nota: 'Es lo que se hace de verdad: escribirlo o enseñarlo en el móvil. Si el otro sabe pinyin, se puede añadir 拼音是___ («el pinyin es…»).' },
      ejemplos: [
        {
          es: 'Se deletrea a, ene, a',
          en: "It's spelled A-N-A",
          fr: "Ça s'écrit A, N, A",
          it: 'Si scrive A, N, A',
          de: 'Das schreibt man A, N, A',
          ja: { t: 'アナと書きます', lec: 'アナとかきます', rom: 'Ana to kakimasu', lit: 'se escribe アナ', nota: 'El nombre extranjero se fija en katakana: esa es la «grafía» japonesa.' },
          ko: { t: '알파벳으로 에이, 엔, 에이라고 써요', rom: 'alpabeseuro ei, en, eirago sseoyo' },
          zh: { t: '我写给你看', rom: 'wǒ xiě gěi nǐ kàn', nota: 'Ana se transcribe a menudo 安娜 (Ānnà): caracteres elegidos por el sonido.' }
        }
      ]
    },
    {
      id: 'dictar-correo', nivel: 2, sentido: 'decir una dirección de correo en voz alta',
      nota: 'La arroba tiene nombre propio en cada idioma y el punto también. Fíjate en las lenguas que usan préstamos del inglés y en las que tienen palabra propia.',
      es: 'pepe arroba ejemplo punto com',
      en: 'pepe at ejemplo dot com',
      fr: { t: 'pepe arobase ejemplo point com', nota: 'Arobase no es un préstamo del inglés; su origen es discutido (probablemente emparentado con la arroba española).' },
      it: { t: 'pepe chiocciola ejemplo punto com', nota: 'Chiocciola es «caracol», por la forma de la @.' },
      de: 'pepe ät ejemplo punkt com',
      ja: { t: 'ペペ アットマーク エヘンプロ ドット コム', rom: 'pepe attomāku ehenpuro dotto komu', nota: '@ se dice アットマーク o simplemente アット; las palabras extranjeras se adaptan al katakana.', alt: [{ t: 'ペペ アット エヘンプロ ドット コム', rom: 'pepe atto ehenpuro dotto komu' }] },
      ko: { t: '페페 앳 에헴플로 닷 컴', rom: 'pepe aet ehempeullo dat keom', nota: 'Muchos dictan en inglés directamente. La @ tiene nombre propio: 골뱅이 (caracol de mar), pero al dictar casi siempre se dice 앳.', alt: [{ t: '페페 골뱅이 에헴플로 점 컴', rom: 'pepe golbaengi ehempeullo jeom keom', nota: 'Versión con las palabras coreanas: menos frecuente al dictar.' }] },
      zh: { t: 'pepe艾特ejemplo点com', rom: 'pepe àitè ejemplo diǎn com', nota: '艾特 (àitè) es préstamo de "at" y 点 (diǎn) es el punto. Las letras sueltas se leen más o menos como en inglés.' }
    },
    {
      id: 'me-apuntas-tu-correo', nivel: 2,
      es: '¿Me apuntas tu correo?',
      en: 'Could you write down your email for me?',
      fr: 'Tu peux me noter ton adresse e-mail ?',
      it: 'Mi scrivi la tua email?',
      de: 'Kannst du mir deine E-Mail-Adresse aufschreiben?',
      ja: { t: 'メールアドレスを書いてもらえますか', lec: 'メールアドレスをかいてもらえますか', rom: 'mēru adoresu o kaite moraemasu ka', lit: '¿puedes escribirme tu correo?', reg: 'cortes' },
      ko: { t: '이메일 주소 좀 적어 주세요', rom: 'imeil juso jom jeogeo juseyo', lit: 'escríbame la dirección de correo, por favor', reg: 'cortes', nota: '좀 («un poco») no cambia el sentido: solo suaviza la petición.' },
      zh: { t: '你能把邮箱写给我吗？', rom: 'nǐ néng bǎ yóuxiāng xiě gěi wǒ ma?', lit: '¿puedes tomar el correo y escribírmelo?', nota: 'La partícula 把 adelanta el objeto antes del verbo: construcción típicamente china.' }
    },
    {
      id: 'cargar-movil', nivel: 1,
      es: '¿Dónde puedo cargar el móvil?',
      en: 'Where can I charge my phone?',
      fr: { t: 'Où est-ce que je peux charger mon portable ?', nota: 'En Francia el móvil es le portable en la conversación.', alt: [{ t: 'Où puis-je charger mon portable ?', reg: 'cortes', nota: 'Más formal y escrito.' }] },
      it: { t: 'Dove posso caricare il cellulare?', nota: 'En Italia el móvil es il cellulare; telefono se entiende, pero es menos preciso.' },
      de: { t: 'Wo kann ich mein Handy aufladen?', nota: 'En alemán el móvil es das Handy y cargarlo es aufladen.' },
      ja: { t: 'どこでスマホを充電できますか', lec: 'どこでスマホをじゅうでんできますか', rom: 'doko de sumaho o jūden dekimasu ka', reg: 'cortes', nota: 'Directa pero correcta; para suavizarla puedes empezar con すみません (sumimasen).' },
      ko: { t: '어디서 휴대폰을 충전할 수 있어요?', rom: 'eodiseo hyudaeponeul chungjeonhal su isseoyo', reg: 'cortes', alt: [{ t: '어디서 핸드폰을 충전할 수 있어요?', rom: 'eodiseo haendeuponeul chungjeonhal su isseoyo', nota: '핸드폰, préstamo de hand phone, es lo más hablado.' }] },
      zh: { t: '请问，哪里可以给手机充电？', rom: 'qǐngwèn, nǎlǐ kěyǐ gěi shǒujī chōngdiàn', reg: 'cortes', nota: '请问 al inicio presenta la pregunta y la hace más cortés.' }
    },
    {
      id: 'sin-bateria', nivel: 1,
      nota: 'Muchos idiomas no dicen «yo me he quedado sin»: es el teléfono el que está muerto, vacío o sin carga.',
      es: 'Me he quedado sin batería',
      en: { t: 'My phone is dead', nota: 'Es lo que más se dice; no suena dramático, es técnico-cotidiano.', alt: [{ t: 'My phone died' }] },
      fr: { t: "Je n'ai plus de batterie", lit: 'ya no tengo batería', alt: [{ t: 'Mon portable est déchargé', nota: 'El teléfono está descargado.' }] },
      it: { t: 'Ho il cellulare scarico', lit: 'tengo el móvil descargado' },
      de: { t: 'Mein Handy-Akku ist leer', lit: 'el acumulador de mi móvil está vacío', alt: [{ t: 'Mein Handy ist leer', reg: 'informal', nota: 'Muy dicho, aunque el teléfono no esté «vacío».' }] },
      ja: { t: 'スマホの充電が切れました', lec: 'スマホのじゅうでんがきれました', rom: 'sumaho no jūden ga kiremashita', lit: 'la carga del móvil se ha acabado', nota: 'En japonés se acaba la carga (充電), no te quedas tú sin batería.' },
      ko: { t: '핸드폰 배터리가 다 떨어졌어요', rom: 'haendeupon baeteoriga da tteoreojyeosseoyo', lit: 'la batería del móvil se ha agotado del todo', alt: [{ t: '핸드폰 배터리가 다 됐어요', rom: 'haendeupon baeteoriga da dwaesseoyo', reg: 'informal', nota: 'Muy hablado: «la batería ya está».' }] },
      zh: { t: '我手机没电了', rom: 'wǒ shǒujī méi diàn le', lit: 'mi móvil ya no tiene electricidad', nota: '没电 es la fórmula universal; 了 marca el nuevo estado.' }
    },
    {
      id: 'comprar-sim', nivel: 2,
      es: 'Quiero comprar una tarjeta SIM',
      en: { t: "I'd like to buy a SIM card", alt: [{ t: 'Do you sell SIM cards?', nota: 'La pregunta práctica en una tienda.' }] },
      fr: { t: 'Je voudrais acheter une carte SIM', reg: 'cortes' },
      it: { t: 'Vorrei comprare una scheda SIM', reg: 'cortes' },
      de: { t: 'Ich möchte eine SIM-Karte kaufen', nota: 'Möchte es el querer cortés alemán: directo pero correcto en tiendas.' },
      ja: { t: 'SIMカードを買いたいです', lec: 'SIMカードをかいたいです', rom: 'shimu kādo o kaitai desu', nota: 'SIM se lee シム (shimu) en japonés. Puedes suavizarla empezando con すみません.' },
      ko: { t: '유심 카드를 사고 싶어요', rom: 'usim kadeureul sago sipeoyo', nota: '유심 es la palabra coreana normal; viene de USIM.' },
      zh: { t: '我想买一张SIM卡', rom: 'wǒ xiǎng mǎi yì zhāng SIM kǎ', nota: 'Las tarjetas cuentan con el clasificador 张: 一张SIM卡.' }
    },
    {
      id: 'pasar-ubicacion', nivel: 2, sentido: 'pedir el pin o la localización por mensaje',
      es: { t: '¿Me puede pasar la ubicación?', reg: 'cortes', alt: [{ t: '¿Me pasas la ubicación?', reg: 'informal' }] },
      en: { t: 'Could you send me the location?', alt: [{ t: 'Can you share your location with me?', nota: 'Si quieres la ubicación en tiempo real de la persona, no solo el pin del lugar.' }] },
      fr: { t: "Pouvez-vous m'envoyer la position ?", reg: 'cortes', alt: [{ t: "Tu peux m'envoyer la position ?", reg: 'informal' }] },
      it: { t: 'Può mandarmi la posizione?', reg: 'cortes', alt: [{ t: 'Puoi mandarmi la posizione?', reg: 'informal' }] },
      de: { t: 'Können Sie mir den Standort schicken?', reg: 'cortes', alt: [{ t: 'Kannst du mir den Standort schicken?', reg: 'informal' }] },
      ja: { t: '位置情報を送ってもらえますか', lec: 'いちじょうほうをおくってもらえますか', rom: 'ichi jōhō o okutte moraemasu ka', reg: 'cortes', lit: '¿puedes enviarme la información de posición?', alt: [{ t: '場所を送ってくれる？', lec: 'ばしょをおくってくれる？', rom: 'basho o okutte kureru?', reg: 'informal' }] },
      ko: { t: '위치를 보내 주시겠어요?', rom: 'wichireul bonae jusigesseoyo', reg: 'cortes', lit: '¿me enviaría la posición?', alt: [{ t: '위치 좀 보내 줄래?', rom: 'wichi jom bonae jullae?', reg: 'informal' }] },
      zh: { t: '您可以把位置发给我吗？', rom: 'nín kěyǐ bǎ wèizhì fā gěi wǒ ma', reg: 'cortes', nota: 'En las apps de mensajería se «manda la posición»: 发位置. 把 adelanta el objeto.', alt: [{ t: '你可以把位置发给我吗？', rom: 'nǐ kěyǐ bǎ wèizhì fā gěi wǒ ma', reg: 'neutro' }] }
    },
    {
      id: 'compartir-internet', nivel: 2, sentido: 'pedir que active el punto de acceso o tethering del móvil',
      es: { t: '¿Me puede compartir internet?', reg: 'cortes', alt: [{ t: '¿Me compartes internet?', reg: 'informal' }, { t: '¿Tienes datos?', reg: 'informal', nota: 'Pregunta previa: si le quedan datos móviles.' }] },
      en: { t: 'Could you share your hotspot with me?', alt: [{ t: 'Do you have mobile data?', nota: 'Pregunta previa sobre su tarifa, no la petición en sí.' }] },
      fr: { t: 'Pouvez-vous partager votre connexion ?', reg: 'cortes', nota: 'Partage de connexion es el nombre francés del tethering.', alt: [{ t: 'Tu peux partager ta connexion ?', reg: 'informal' }] },
      it: { t: 'Può condividere la connessione?', reg: 'cortes', alt: [{ t: "Puoi attivare l'hotspot?", reg: 'informal', nota: 'En italiano se usa mucho la palabra inglesa hotspot.' }] },
      de: { t: 'Können Sie Ihr Internet mit mir teilen?', reg: 'cortes', alt: [{ t: 'Kannst du mir einen Hotspot machen?', reg: 'informal', nota: 'Muy natural en conversación: «hacerme un hotspot».' }] },
      ja: { t: 'テザリングしてもらえますか', lec: 'テザリングしてもらえますか', rom: 'tezaringu shite moraemasu ka', reg: 'cortes', lit: '¿puedes hacerme tethering?', nota: 'テザリング es la palabra normal en japonés para compartir datos.', alt: [{ t: 'テザリングしてくれる？', lec: 'テザリングしてくれる？', rom: 'tezaringu shite kureru?', reg: 'informal' }] },
      ko: { t: '테더링해 주시겠어요?', rom: 'tedeoringhae jusigesseoyo', reg: 'cortes', lit: '¿haría tethering por mí?', alt: [{ t: '핫스팟 좀 켜 주시겠어요?', rom: 'hatseupat jom kyeo jusigesseoyo', nota: 'Encender el hotspot: también muy natural.' }] },
      zh: { t: '您可以开热点给我用吗？', rom: 'nín kěyǐ kāi rèdiǎn gěi wǒ yòng ma', reg: 'cortes', lit: '¿puede abrir hotspot para que yo use?', nota: '热点 es el punto de acceso del móvil.', alt: [{ t: '你可以开热点给我用吗？', rom: 'nǐ kěyǐ kāi rèdiǎn gěi wǒ yòng ma', reg: 'neutro' }] }
    },
    {
      id: 'hay-wifi-aqui', nivel: 1, ver: ['hay-wifi', 'cual-es-la-contrasena-del-wifi'],
      es: '¿Hay wifi aquí?',
      en: 'Is there Wi-Fi here?',
      fr: "Est-ce qu'il y a le wifi ici ?",
      it: "C'è il wifi qui?",
      de: { t: 'Gibt es hier WLAN?', nota: 'En alemán se dice casi siempre WLAN, no wifi.' },
      ja: { t: 'ここでWi-Fiは使えますか', lec: 'ここでWi-Fiはつかえますか', rom: 'koko de Wi-Fi wa tsukaemasu ka', reg: 'cortes', lit: '¿se puede usar wifi aquí?', aprox: true, nota: 'El japonés pregunta si se puede usar el servicio, no si el wifi «existe».' },
      ko: { t: '여기 와이파이가 있어요?', rom: 'yeogi waipaiga isseoyo?', lit: '¿hay wifi aquí?' },
      zh: { t: '这里有无线网吗？', rom: 'zhèlǐ yǒu wúxiànwǎng ma', nota: 'En el habla se oye mucho «wifi» tal cual; 无线网 es la palabra china.' }
    }
  ]
});
