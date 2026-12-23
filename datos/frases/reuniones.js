/* Frases · Reuniones y videollamadas */
LINGO.tema('reuniones', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    de: 'En muchas empresas alemanas (sobre todo jóvenes o internacionales) el "du" entre colegas es lo normal, también en reuniones; el "Sie" se guarda para clientes y dirección. Quien tiene más rango o edad es quien ofrece pasar al "du".',
    ja: 'Entre compañeros, la videollamada se abre con お疲れ様です (otsukaresama desu) y se cierra con お疲れ様でした, a menudo junto con ありがとうございました; con clientes externos se usa más よろしくお願いします.',
    ko: 'El desacuerdo no se dice en directo: se duda en voz alta (글쎄요, geulsseyo) o se pide tiempo para pensarlo. Un "no" claro suena brusco hasta entre colegas.',
    zh: 'Para cerrar un acuerdo se dice 那就这么定了 (nà jiù zhème dìng le, "así queda, entonces"): no es una pregunta, es una declaración.'
  },
  items: [
    {
      id: 'me-ois', nivel: 1,
      es: { t: '¿Me oís?', alt: [{ t: '¿Me escuchan?', zona: 'Latinoamérica' }] },
      en: 'Can you hear me?',
      fr: { t: 'Vous m\'entendez ?', nota: '"Vous" es aquí el plural: vale para todo el grupo y además es la forma cortés.' },
      it: 'Mi sentite?',
      de: { t: 'Können Sie mich hören?', reg: 'cortes', alt: [{ t: 'Könnt ihr mich hören?', reg: 'informal', nota: 'Entre compañeros de trabajo se tutea cada vez más (du/ihr).' }] },
      ja: { t: '聞こえますか', lec: 'きこえますか', rom: 'kikoemasu ka' },
      ko: { t: '들리세요', rom: 'deulliseyo', lit: '¿se oye?', nota: 'El verbo ya lleva la cortesía dentro: no hace falta sujeto.' },
      zh: { t: '听得到吗', rom: 'tīng de dào ma', alt: [{ t: '能听到我说话吗', rom: 'néng tīngdào wǒ shuōhuà ma' }] }
    },
    {
      id: 'estas-silenciado', nivel: 1, sentido: 'tienes el micro apagado',
      es: 'Estás silenciado',
      en: { t: 'You\'re muted', alt: [{ t: 'You\'re on mute' }] },
      fr: { t: 'Ton micro est coupé', lit: 'tu micro está apagado', alt: [{ t: 'Tu es en sourdine', nota: 'La palabra exacta para "silenciado"; en la práctica se oye mucho el anglicismo "t\'es en mute".' }] },
      it: 'Hai il microfono spento',
      de: { t: 'Sie sind stummgeschaltet', reg: 'cortes', alt: [{ t: 'Du bist stummgeschaltet', reg: 'informal', nota: 'Entre compañeros de trabajo se tutea cada vez más (du/ihr).' }, { t: 'Dein Mikro ist aus', reg: 'informal' }] },
      ja: { t: 'ミュートになっています', rom: 'myūto ni natte imasu', alt: [{ t: 'ミュートです', rom: 'myūto desu', reg: 'informal' }] },
      ko: { t: '음소거 상태예요', rom: 'eumsogeo sangtaeyeyo', lit: 'está en estado de silencio', alt: [{ t: '마이크가 꺼져 있어요', rom: 'maikeuga kkeojyeo isseoyo', nota: 'El micro está apagado.' }] },
      zh: { t: '你静音了', rom: 'nǐ jìngyīn le', alt: [{ t: '你的麦克风关了', rom: 'nǐ de màikèfēng guān le', nota: 'Tu micro está apagado.' }] }
    },
    {
      id: 'comparto-pantalla', nivel: 1,
      es: 'Comparto pantalla',
      en: { t: 'I\'ll share my screen', alt: [{ t: 'Let me share my screen' }] },
      fr: 'Je partage mon écran',
      it: 'Condivido lo schermo',
      de: 'Ich teile meinen Bildschirm',
      ja: { t: '画面を共有します', lec: 'がめんをきょうゆうします', rom: 'gamen o kyōyū shimasu' },
      ko: { t: '화면을 공유할게요', rom: 'hwamyeoneul gongyuhalgeyo' },
      zh: { t: '我来共享屏幕', rom: 'wǒ lái gòngxiǎng píngmù' }
    },
    {
      id: 'no-se-te-oye', nivel: 2,
      es: 'No se te oye',
      en: { t: 'I can\'t hear you', alt: [{ t: 'We can\'t hear you', nota: 'Si hablas por todo el grupo.' }] },
      fr: { t: 'On ne t\'entend pas', alt: [{ t: 'On ne vous entend pas', reg: 'cortes' }] },
      it: 'Non ti sento',
      de: { t: 'Wir hören Sie nicht', reg: 'cortes', alt: [{ t: 'Wir hören dich nicht', reg: 'informal', nota: 'Entre compañeros de trabajo se tutea cada vez más (du/ihr).' }] },
      ja: { t: '聞こえません', lec: 'きこえません', rom: 'kikoemasen', nota: 'Sin sujeto: el verbo ya lo dice todo.' },
      ko: { t: '안 들려요', rom: 'an deullyeoyo' },
      zh: { t: '听不见', rom: 'tīng bu jiàn', alt: [{ t: '听不到', rom: 'tīng bu dào' }] }
    },
    {
      id: 'veis-mi-pantalla', nivel: 2,
      es: { t: '¿Veis mi pantalla?', alt: [{ t: '¿Ven mi pantalla?', zona: 'Latinoamérica' }] },
      en: 'Can you see my screen?',
      fr: { t: 'Vous voyez mon écran ?', nota: 'Con entonación ascendente vale; la forma más cuidada es "Est-ce que vous voyez mon écran ?".' },
      it: { t: 'Vedete il mio schermo?', alt: [{ t: 'Si vede il mio schermo?', nota: 'También muy usada: "¿se ve?".' }] },
      de: { t: 'Sehen Sie meinen Bildschirm?', reg: 'cortes', alt: [{ t: 'Seht ihr meinen Bildschirm?', reg: 'informal', nota: 'Entre compañeros de trabajo se tutea cada vez más (du/ihr).' }] },
      ja: { t: '画面は見えますか', lec: 'がめんはみえますか', rom: 'gamen wa miemasu ka' },
      ko: { t: '화면 보이세요', rom: 'hwamyeon boiseyo' },
      zh: { t: '能看到我的屏幕吗', rom: 'néng kàndào wǒ de píngmù ma' }
    },
    {
      id: 'se-oye-mal', nivel: 2, sentido: 'el audio se corta o suena mal',
      es: 'Un momento, que se oye mal',
      en: { t: 'Hang on, the audio is breaking up', nota: '"Breaking up" = se corta por la conexión.' },
      fr: 'Un instant, le son coupe',
      it: 'Un momento, non si sente bene',
      de: 'Moment, der Ton ist schlecht',
      ja: { t: 'ちょっと音声が途切れています', lec: 'ちょっとおんせいがとぎれています', rom: 'chotto onsei ga togirete imasu', lit: 'el audio se está cortando un poco', alt: [{ t: '音が悪いですね', lec: 'おとがわるいですね', rom: 'oto ga warui desu ne', nota: 'se oye mal' }] },
      ko: { t: '잠깐만요, 소리가 끊겨요', rom: 'jamkkanmanyo, soriga kkeunkyeoyo', nota: 'Lit. "el sonido se corta".' },
      zh: { t: '等一下，声音不太好', rom: 'děng yíxià, shēngyīn bù tài hǎo' }
    },
    {
      id: 'se-me-ha-cortado', nivel: 2, sentido: 'se me ha caído la llamada',
      es: 'Se me ha cortado',
      en: { t: 'I got cut off', alt: [{ t: 'The call dropped', reg: 'informal' }] },
      fr: 'Ça a coupé',
      it: { t: 'È caduta la linea', lit: 'se ha caído la línea' },
      de: 'Die Verbindung ist abgebrochen',
      ja: { t: '接続が切れました', lec: 'せつぞくがきれました', rom: 'setsuzoku ga kiremashita', lit: 'la conexión se cortó' },
      ko: { t: '연결이 끊겼어요', rom: 'yeongyeori kkeunkyeosseoyo' },
      zh: { t: '断线了', rom: 'duànxiàn le', lit: 'se cortó la línea' }
    },
    {
      id: 'empecemos', nivel: 2,
      es: 'Empecemos',
      en: { t: 'Let\'s start', alt: [{ t: 'Let\'s get started' }] },
      fr: { t: 'Commençons', alt: [{ t: 'On commence', reg: 'informal' }] },
      it: 'Iniziamo',
      de: { t: 'Fangen wir an', alt: [{ t: 'Lass uns anfangen', reg: 'informal' }] },
      ja: { t: '始めましょう', lec: 'はじめましょう', rom: 'hajimemashō' },
      ko: { t: '시작하겠습니다', rom: 'sijakagetseumnida', reg: 'cortes', nota: 'Lit. "voy a empezar": el arranque más habitual. 시작합시다 puede sonar mandón si hay superiores.', alt: [{ t: '시작합시다', rom: 'sijakapsida', nota: 'entre iguales o de superior a subordinado' }] },
      zh: { t: '我们开始吧', rom: 'wǒmen kāishǐ ba' }
    },
    {
      id: 'podemos-empezar', nivel: 2,
      es: '¿Podemos empezar?',
      en: { t: 'Can we start?', alt: [{ t: 'Shall we start?' }] },
      fr: 'On peut commencer ?',
      it: 'Possiamo iniziare?',
      de: 'Können wir anfangen?',
      ja: { t: '始めてもいいですか', lec: 'はじめてもいいですか', rom: 'hajimete mo ii desu ka', alt: [{ t: 'そろそろ始めましょうか', lec: 'そろそろはじめましょうか', rom: 'sorosoro hajimemashō ka', nota: 'Muy habitual: "¿vamos empezando ya?".' }] },
      ko: { t: '시작할까요', rom: 'sijakalkkayo' },
      zh: { t: '我们可以开始吗', rom: 'wǒmen kěyǐ kāishǐ ma' }
    },
    {
      id: 'primero-vamos-a-ver', tipo: 'patron', nivel: 2, sentido: 'abrir el orden del día',
      es: 'Primero vamos a ver ___',
      en: 'First we\'re going to look at ___',
      fr: 'D\'abord, on va voir ___',
      it: 'Per prima cosa vediamo ___',
      de: { t: 'Zuerst besprechen wir ___', nota: 'Lit. "primero discutimos": la estructura más cómoda en alemán.' },
      ja: { t: 'まず___を見ましょう', lec: 'まず___をみましょう', rom: 'mazu ___ o mimashō', lit: 'primero veamos ___' },
      ko: { t: '먼저 ___를 볼게요', rom: 'meonjeo ___reul bolgeyo', nota: 'Tras vocal el objeto lleva 를; tras consonante, 을.' },
      zh: { t: '我们先看___', rom: 'wǒmen xiān kàn ___' },
      ejemplos: [
        {
          es: 'Primero vamos a ver el plan', en: 'First we\'re going to look at the plan', fr: 'D\'abord, on va voir le plan', it: 'Per prima cosa vediamo il piano', de: 'Zuerst besprechen wir den Plan',
          ja: { t: 'まず計画を見ましょう', lec: 'まずけいかくをみましょう', rom: 'mazu keikaku o mimashō' }, ko: { t: '먼저 계획을 볼게요', rom: 'meonjeo gyehogeul bolgeyo' }, zh: { t: '我们先看计划', rom: 'wǒmen xiān kàn jìhuà' }
        }
      ]
    },
    {
      id: 'pasemos-al-siguiente-punto', nivel: 2,
      es: 'Pasemos al siguiente punto',
      en: 'Let\'s move on to the next point',
      fr: 'Passons au point suivant',
      it: 'Passiamo al punto successivo',
      de: 'Kommen wir zum nächsten Punkt',
      ja: { t: '次に進みましょう', lec: 'つぎにすすみましょう', rom: 'tsugi ni susumimashō', lit: 'avancemos a lo siguiente' },
      ko: { t: '다음으로 넘어가겠습니다', rom: 'daeumeuro neomeogagetseumnida', reg: 'cortes', lit: 'pasaremos a lo siguiente', alt: [{ t: '다음으로 넘어갈까요', rom: 'daeumeuro neomeogalkkayo', nota: '"¿pasamos a lo siguiente?": más suave' }] },
      zh: { t: '我们进入下一项吧', rom: 'wǒmen jìnrù xià yí xiàng ba' }
    },
    {
      id: 'estoy-de-acuerdo', nivel: 2,
      es: 'Estoy de acuerdo',
      en: 'I agree',
      fr: 'Je suis d\'accord',
      it: 'Sono d\'accordo',
      de: { t: 'Ich bin einverstanden', nota: 'Sobre todo con una propuesta; con una opinión: Da stimme ich zu.', alt: [{ t: 'Da stimme ich zu', nota: 'con lo que alguien acaba de decir' }] },
      ja: { t: '賛成です', lec: 'さんせいです', rom: 'sansei desu', lit: 'es a favor' },
      ko: { t: '동의합니다', rom: 'donguihamnida', reg: 'cortes', alt: [{ t: '동의해요', rom: 'donguihaeyo', reg: 'neutro' }] },
      zh: { t: '我同意', rom: 'wǒ tóngyì' }
    },
    {
      id: 'no-estoy-de-acuerdo', nivel: 2,
      es: { t: 'No estoy de acuerdo', alt: [{ t: 'No lo veo', reg: 'informal' }] },
      en: { t: 'I don\'t agree', alt: [{ t: 'I\'m not sure about that', nota: 'Más suave y muy habitual en reuniones: el desacuerdo directo suena duro.' }] },
      fr: 'Je ne suis pas d\'accord',
      it: 'Non sono d\'accordo',
      de: { t: 'Ich bin nicht einverstanden', alt: [{ t: 'Ich sehe das anders', nota: '"Lo veo de otra manera": suaviza sin rendirse.' }] },
      ja: {
        t: 'うーん、どうでしょうか', rom: 'ūn, dō deshō ka', aprox: true, nota: 'Decir "no" en directo suena brusco: se duda en voz alta y se deja caer.',
        alt: [{ t: '賛成しかねます', lec: 'さんせいしかねます', rom: 'sansei shikanemasu', reg: 'cortes', nota: '"Me cuesta estar de acuerdo": la fórmula cortés de desacuerdo en la empresa.' }]
      },
      ko: {
        t: '음, 글쎄요', rom: 'eum, geulsseyo', aprox: true, nota: 'Lit. "pues no sé": la forma coreana de discrepar es no decir que no.',
        alt: [{ t: '동의하지 않습니다', rom: 'donguihaji anseumnida', reg: 'cortes', nota: 'El desacuerdo directo: solo si hace falta.' }]
      },
      zh: { t: '我不同意', rom: 'wǒ bù tóngyì', nota: 'Directo pero normal; para suavizar se empieza con 我觉得 (wǒ juéde, "me parece que…").' }
    },
    {
      id: 'buena-idea', nivel: 2,
      es: 'Buena idea',
      en: 'Good idea',
      fr: 'Bonne idée',
      it: 'Buona idea',
      de: 'Gute Idee',
      ja: { t: 'いいですね', rom: 'ii desu ne', aprox: true, nota: 'Lit. "qué bien": la reacción general de aprobación. いいアイデアですね suena a traducción.', alt: [{ t: 'いいアイデアですね', rom: 'ii aidea desu ne' }] },
      ko: { t: '좋은 생각이에요', rom: 'joeun saenggagieyo', lit: 'es un buen pensamiento' },
      zh: { t: '好主意', rom: 'hǎo zhǔyi' }
    },
    {
      id: 'que-opinas-tu', nivel: 2,
      es: '¿Qué opinas tú?',
      en: 'What do you think?',
      fr: { t: 'Qu\'est-ce que vous en pensez ?', reg: 'cortes', alt: [{ t: 'Qu\'est-ce que tu en penses ?', reg: 'neutro' }] },
      it: 'Cosa ne pensi?',
      de: { t: 'Was meinen Sie?', reg: 'cortes', alt: [{ t: 'Was meinst du?', reg: 'informal', nota: 'Entre compañeros de trabajo se tutea cada vez más (du/ihr).' }] },
      ja: { t: 'どう思いますか', lec: 'どうおもいますか', rom: 'dō omoimasu ka' },
      ko: { t: '어떻게 생각하세요', rom: 'eotteoke saenggakaseyo', reg: 'cortes' },
      zh: { t: '你觉得怎么样', rom: 'nǐ juéde zěnmeyàng', lit: 'tú piensas cómo', alt: [{ t: '你怎么看', rom: 'nǐ zěnme kàn' }] }
    },
    {
      id: 'yo-creo-que', tipo: 'patron', nivel: 2,
      es: 'Yo creo que ___',
      en: 'I think ___',
      fr: 'Je pense que ___',
      it: { t: 'Penso che ___', nota: 'En italiano lo correcto lleva congiuntivo (penso che sia); para empezar, quédate con la idea.' },
      de: { t: 'Ich denke, ___', nota: 'Ojo: si usas "dass" (Ich denke, dass…) el verbo se va al final de la frase.' },
      ja: { t: '___だと思います', lec: '___だとおもいます', rom: '___ da to omoimasu', nota: 'La opinión va delante y el "creo" al final. だ solo tras nombres y adjetivos en -na; con verbos y adjetivos en -i va sin だ: 行くと思います.' },
      ko: { t: '___고 생각해요', rom: '___go saenggakaeyo', nota: 'Delante va la frase en forma simple: 가능하다고, 좋다고; con nombres, (이)라고: 학생이라고.' },
      zh: { t: '我觉得___', rom: 'wǒ juéde ___' },
      ejemplos: [
        {
          es: 'Yo creo que es posible', en: 'I think it is possible', fr: 'Je pense que c\'est possible', it: 'Penso che sia possibile', de: 'Ich denke, es ist möglich',
          ja: { t: '可能だと思います', lec: 'かのうだとおもいます', rom: 'kanō da to omoimasu' }, ko: { t: '가능하다고 생각해요', rom: 'ganeunghadago saenggakaeyo' }, zh: { t: '我觉得可以', rom: 'wǒ juéde kěyǐ', nota: 'Lit. "me parece que se puede".' }
        }
      ]
    },
    {
      id: 'puedes-repetir', nivel: 2,
      es: '¿Puedes repetir?',
      en: 'Can you repeat that?',
      fr: { t: 'Vous pouvez répéter ?', reg: 'cortes', alt: [{ t: 'Tu peux répéter ?', reg: 'neutro' }] },
      it: { t: 'Puoi ripetere?', alt: [{ t: 'Può ripetere?', reg: 'cortes' }] },
      de: { t: 'Können Sie das wiederholen?', reg: 'cortes', alt: [{ t: 'Kannst du das wiederholen?', reg: 'informal', nota: 'Entre compañeros de trabajo se tutea cada vez más (du/ihr).' }] },
      ja: { t: 'もう一度お願いします', lec: 'もういちどおねがいします', rom: 'mō ichido onegaishimasu', lit: 'una vez más, por favor', nota: 'No hace falta el verbo "repetir".' },
      ko: { t: '다시 말씀해 주세요', rom: 'dasi malsseumhae juseyo', reg: 'cortes' },
      zh: { t: '可以再说一遍吗', rom: 'kěyǐ zài shuō yíbiàn ma', lit: '¿puedes decir otra vez?' }
    },
    {
      id: 'perdona-que-te-interrumpa', nivel: 2,
      es: { t: 'Perdona que te interrumpa', alt: [{ t: 'Perdone que le interrumpa', reg: 'cortes' }] },
      en: 'Sorry to interrupt',
      fr: { t: 'Désolé de t\'interrompre', alt: [{ t: 'Désolé de vous interrompre', reg: 'cortes' }] },
      it: { t: 'Scusa se ti interrompo', alt: [{ t: 'Scusi se la interrompo', reg: 'cortes' }] },
      de: { t: 'Entschuldigen Sie, dass ich Sie unterbreche', reg: 'cortes', alt: [{ t: 'Entschuldige, dass ich dich unterbreche', reg: 'informal', nota: 'Entre compañeros de trabajo se tutea cada vez más (du/ihr).' }] },
      ja: { t: 'すみません、ちょっといいですか', rom: 'sumimasen, chotto ii desu ka', aprox: true, nota: 'No hay fórmula directa para "interrumpir": se pide permiso para hablar un momento.' },
      ko: { t: '말씀 중에 죄송합니다', rom: 'malsseum junge joesonghamnida', reg: 'cortes', aprox: true, nota: 'Lit. "perdón, estando usted hablando": la fórmula coreana para cortar a alguien.' },
      zh: { t: '不好意思，打断一下', rom: 'bù hǎoyìsi, dǎduàn yíxià', lit: 'perdón, interrumpo un momento' }
    },
    {
      id: 'tengo-otra-reunion', nivel: 2,
      es: 'Tengo otra reunión',
      en: { t: 'I have another meeting', alt: [{ t: 'I have to jump to another call', reg: 'informal' }] },
      fr: 'J\'ai une autre réunion',
      it: 'Ho un\'altra riunione',
      de: { t: 'Ich habe noch ein Meeting', nota: '"Meeting" es palabra normal en la oficina alemana.', alt: [{ t: 'Ich habe noch eine Besprechung' }] },
      ja: { t: '次の会議があります', lec: 'つぎのかいぎがあります', rom: 'tsugi no kaigi ga arimasu', lit: 'hay la siguiente reunión' },
      ko: { t: '다음 회의가 있어요', rom: 'daeum hoeuiga isseoyo' },
      zh: { t: '我还有个会', rom: 'wǒ hái yǒu ge huì', lit: 'aún tengo otra reunión' }
    },
    {
      id: 'quedamos-en-esto', nivel: 2, sentido: 'confirmar el acuerdo al cerrar',
      es: '¿Quedamos en esto?',
      en: 'So, are we all agreed?',
      fr: { t: 'On est d\'accord ?', alt: [{ t: 'On part là-dessus ?', nota: 'Lit. "¿partimos de ahí?": muy típica para cerrar un acuerdo.' }] },
      it: 'Siamo d\'accordo su questo?',
      de: 'Sind wir uns einig?',
      ja: { t: 'これで進めましょうか', lec: 'これですすめましょうか', rom: 'kore de susumemashō ka', aprox: true, nota: '"¿Avanzamos con esto?": así se cierra un acuerdo en una reunión japonesa.' },
      ko: { t: '이렇게 하기로 할까요', rom: 'ireoke hagiro halkkayo', lit: '¿decidimos hacerlo así?' },
      zh: { t: '那就这么定了', rom: 'nà jiù zhème dìng le', aprox: true, lit: 'entonces así queda fijado', nota: 'No es pregunta: es la declaración que cierra el acuerdo.' }
    },
    {
      id: 'gracias-a-todos', nivel: 2, sentido: 'al cerrar la reunión',
      es: 'Gracias a todos',
      en: 'Thanks, everyone',
      fr: 'Merci à tous',
      it: 'Grazie a tutti',
      de: { t: 'Vielen Dank an alle', reg: 'cortes', alt: [{ t: 'Danke euch allen', reg: 'informal' }] },
      ja: {
        t: 'お疲れ様でした', lec: 'おつかれさまでした', rom: 'otsukaresama deshita', aprox: true, nota: 'El cierre estándar entre compañeros: reconoce el esfuerzo de todos. Suele ir junto a ありがとうございました.',
        alt: [{ t: 'ありがとうございました', rom: 'arigatō gozaimashita', nota: 'Con clientes externos o para agradecer algo concreto.' }]
      },
      ko: {
        t: '수고하셨습니다', rom: 'sugohasyeotseumnida', reg: 'cortes', aprox: true, nota: 'Lit. "han trabajado ustedes con esfuerzo": el cierre estándar coreano. Dicho a un superior puede sonar impropio: con él, mejor 감사합니다.',
        alt: [{ t: '감사합니다', rom: 'gamsahamnida', reg: 'cortes' }]
      },
      zh: { t: '谢谢大家', rom: 'xièxie dàjiā' }
    },
    {
      id: 'hasta-la-proxima', nivel: 2,
      es: 'Hasta la próxima',
      en: 'See you next time',
      fr: 'À la prochaine',
      it: 'Alla prossima',
      de: 'Bis zum nächsten Mal',
      ja: { t: 'また次回', lec: 'またじかい', rom: 'mata jikai', lit: 'otra vez, la próxima' },
      ko: { t: '다음에 봬요', rom: 'daeume bwaeyo' },
      zh: { t: '下次见', rom: 'xiàcì jiàn', lit: 'próxima vez ver' }
    }
  ]
});
