/* Frases · Aeropuerto */
LINGO.tema('aeropuerto', {
  claves: {
    en: 'Una "checked bag" es la maleta facturada y un "carry-on" el equipaje de mano; en los carteles verás "baggage claim" para la recogida de maletas.',
    de: 'Den Koffer aufgeben es facturar la maleta; einchecken se reserva para la persona que hace el check-in.',
    ja: '預け荷物 (azuke-nimotsu, «equipaje confiado») es la maleta facturada y 機内持ち込み la de cabina; la puerta de embarque es 搭乗口, aunque también se oye el préstamo ゲート.',
    ko: 'Los carteles usan palabras de origen chino: 수하물 (equipaje), 탑승구 (puerta de embarque) y 보안 검색 (control de seguridad).',
    zh: 'Vocabulario real de aeropuerto chino: 值机 (zhíjī) es hacer el check-in, 托运 (tuōyùn) facturar la maleta y 登机口 (dēngjīkǒu) la puerta de embarque.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'quiero-facturar-esta-maleta', nivel: 1,
      es: 'Quiero facturar esta maleta',
      en: { t: "I'd like to check this bag", nota: 'Check a bag es facturarla; check in sin más es facturar tú.' },
      fr: "Je voudrais enregistrer cette valise",
      it: { t: 'Vorrei imbarcare questa valigia', lit: 'quisiera embarcar esta maleta' },
      de: { t: 'Ich möchte diesen Koffer aufgeben', nota: 'Aufgeben es el verbo para entregar la maleta en el mostrador.' },
      ja: { t: 'このスーツケースを預けたいです', lec: 'このスーツケースをあずけたいです', rom: 'kono sūtsukēsu o azuketai desu', lit: 'quiero confiar esta maleta', nota: '預ける es dejar algo a cargo de alguien: la maleta facturada es 預け荷物.' },
      ko: { t: '이 가방을 부치고 싶은데요', rom: 'i gabangeul buchigo sipeundeyo', lit: 'quiero despachar este bulto', nota: '부치다 es enviar o despachar bultos; en los carteles el equipaje facturado es 위탁 수하물.' },
      zh: { t: '我想托运这个箱子', rom: 'wǒ xiǎng tuōyùn zhège xiāngzi', lit: 'quiero consignar esta maleta', nota: '托运 es el verbo exacto para facturar equipaje en China.' }
    },
    {
      id: 'donde-esta-la-puerta-de-embarque', nivel: 1,
      es: '¿Dónde está la puerta de embarque?',
      en: "Where's the boarding gate?",
      fr: "Où est la porte d'embarquement ?",
      it: { t: "Dov'è il gate di imbarco?", nota: 'En Italia se usa el préstamo gate en carteles y conversación.' },
      de: { t: 'Wo ist das Gate?', alt: [{ t: 'Wo ist der Flugsteig?', nota: 'Flugsteig es la palabra alemana oficial; en los carteles aparece junto a Gate.' }] },
      ja: { t: '搭乗口はどこですか', lec: 'とうじょうぐちはどこですか', rom: 'tōjōguchi wa doko desu ka', nota: 'También se oye ゲート (gēto), préstamo del inglés.' },
      ko: { t: '탑승구가 어디예요?', rom: 'tapseungguga eodiyeyo?', lit: '¿dónde es la puerta de embarque?' },
      zh: { t: '登机口在哪里？', rom: 'dēngjīkǒu zài nǎlǐ?' }
    },
    {
      id: 'donde-se-recogen-las-maletas', nivel: 1,
      es: '¿Dónde se recogen las maletas?',
      en: { t: 'Where is baggage claim?', nota: 'Baggage claim es la zona de recogida; en Reino Unido, baggage reclaim.' },
      fr: "Où est-ce qu'on récupère les bagages ?",
      it: 'Dove si ritirano i bagagli?',
      de: 'Wo ist die Gepäckausgabe?',
      ja: { t: '手荷物受取所はどこですか', lec: 'てにもつうけとりしょはどこですか', rom: 'tenimotsu uketorisho wa doko desu ka', nota: 'Es la palabra de los carteles; a veces abreviada como 手荷物受取.' },
      ko: { t: '수하물은 어디에서 찾아요?', rom: 'suhamureun eodieseo chajayo?', lit: '¿dónde se recoge el equipaje?', nota: '찾다 aquí es «recoger» algo propio, no buscar.' },
      zh: { t: '在哪里取行李？', rom: 'zài nǎlǐ qǔ xíngli?', nota: 'Los carteles dicen 行李提取 (xíngli tíqǔ, «extracción de equipaje»).' }
    },
    {
      id: 'mi-vuelo-lleva-retraso', nivel: 1,
      es: 'Mi vuelo lleva retraso',
      en: 'My flight is delayed',
      fr: 'Mon vol a du retard',
      it: 'Il mio volo è in ritardo',
      de: { t: 'Mein Flug hat Verspätung', alt: [{ t: 'Mein Flug ist verspätet' }] },
      ja: { t: '飛行機が遅れています', lec: 'ひこうきがおくれています', rom: 'hikōki ga okurete imasu', nota: 'En los paneles y anuncios verás la palabra formal 遅延 (chien, «demora»).', alt: [{ t: '便が遅延しています', lec: 'びんがちえんしています', rom: 'bin ga chien shite imasu', reg: 'cortes', lit: 'el vuelo está demorado' }] },
      ko: { t: '비행기가 지연됐어요', rom: 'bihaenggiga jiyeondwaesseoyo', nota: '지연 es la palabra de los paneles, de origen chino.' },
      zh: { t: '我的航班延误了', rom: 'wǒ de hángbān yánwù le', nota: '延误 (yánwù) es la palabra oficial de los paneles y anuncios.' }
    },
    {
      id: 'he-perdido-el-vuelo', nivel: 1,
      es: 'He perdido el vuelo',
      en: 'I missed my flight',
      fr: { t: "J'ai raté mon vol", alt: [{ t: "J'ai manqué mon vol" }] },
      it: 'Ho perso il volo',
      de: 'Ich habe meinen Flug verpasst',
      ja: { t: '飛行機に乗り遅れました', lec: 'ひこうきにのりおくれました', rom: 'hikōki ni noriokuremashita', lit: 'me retrasé para subir al avión', nota: '乗り遅れる es el verbo para perder un transporte por no llegar a tiempo.' },
      ko: { t: '비행기를 놓쳤어요', rom: 'bihaenggireul nochyeosseoyo', nota: '놓치다 es perder un transporte o una ocasión.' },
      zh: { t: '我没赶上飞机', rom: 'wǒ méi gǎnshàng fēijī', lit: 'no alcancé el avión', alt: [{ t: '我误机了', rom: 'wǒ wùjī le', nota: 'Más compacto y algo formal: 误机 es «fallar al avión».' }] }
    },
    {
      id: 'donde-se-factura', nivel: 1, sentido: 'dónde se hace el check-in',
      es: '¿Dónde se factura?',
      en: 'Where do I check in?',
      fr: "Où est l'enregistrement ?",
      it: 'Dove si fa il check-in?',
      de: 'Wo kann man einchecken?',
      ja: { t: 'チェックインカウンターはどこですか', rom: 'chekkuin kauntā wa doko desu ka', nota: 'El trámite en sí se llama 搭乗手続き (tōjō tetsuzuki), pero para preguntar por el lugar vale el préstamo チェックインカウンター.' },
      ko: { t: '체크인은 어디에서 해요?', rom: 'chekeuineun eodieseo haeyo?', alt: [{ t: '탑승 수속은 어디에서 해요?', rom: 'tapseung susogeun eodieseo haeyo?', lit: '¿dónde se hace el trámite de embarque?' }] },
      zh: { t: '在哪里值机？', rom: 'zài nǎlǐ zhíjī?', lit: '¿dónde se hace el check-in?', nota: '值机 es la palabra china moderna para hacer el check-in; también se oye 办登机手续 (hacer el trámite de embarque).' }
    },
    {
      id: 'puedo-llevar-esto-en-cabina', nivel: 2, sentido: 'como equipaje de mano',
      es: '¿Puedo llevar esto en la cabina?',
      en: { t: 'Can I bring this on board?', alt: [{ t: 'Can I take this in my carry-on?' }] },
      fr: 'Est-ce que je peux emporter ça en cabine ?',
      it: 'Posso portare questo in cabina?',
      de: { t: 'Darf ich das im Handgepäck mitnehmen?', lit: '¿puedo llevarlo en el equipaje de mano?', nota: 'Es la pregunta real en el control: lo que cuenta es si cabe en el Handgepäck.' },
      ja: { t: 'これは機内に持ち込めますか', lec: 'これはきないにもちこめますか', rom: 'kore wa kinai ni mochikomemasu ka', lit: '¿se puede introducir esto en la cabina?' },
      ko: { t: '이거 기내에 들고 갈 수 있어요?', rom: 'igeo ginaee deulgo gal su isseoyo?', lit: '¿puedo llevar esto a la cabina?' },
      zh: { t: '这个可以带上飞机吗？', rom: 'zhège kěyǐ dài shàng fēijī ma?', lit: '¿esto se puede llevar al avión?' }
    },
    {
      id: 'a-que-hora-embarca', nivel: 2,
      es: '¿A qué hora embarca el vuelo?',
      en: 'What time is boarding?',
      fr: "À quelle heure commence l'embarquement ?",
      it: "A che ora inizia l'imbarco?",
      de: 'Wann beginnt das Boarding?',
      ja: { t: '搭乗は何時からですか', lec: 'とうじょうはなんじからですか', rom: 'tōjō wa nanji kara desu ka', lit: '¿desde qué hora es el embarque?' },
      ko: { t: '탑승은 몇 시부터예요?', rom: 'tapseungeun myeot sibuteoyeyo?', lit: '¿desde qué hora es el embarque?' },
      zh: { t: '几点开始登机？', rom: 'jǐ diǎn kāishǐ dēngjī?', lit: '¿a qué hora empieza el embarque?' }
    },
    {
      id: 'donde-esta-el-control-de-seguridad', nivel: 2,
      es: '¿Dónde está el control de seguridad?',
      en: "Where's the security checkpoint?",
      fr: 'Où est le contrôle de sécurité ?',
      it: "Dov'è il controllo di sicurezza?",
      de: 'Wo ist die Sicherheitskontrolle?',
      ja: { t: '保安検査場はどこですか', lec: 'ほあんけんさじょうはどこですか', rom: "hoan kensajō wa doko desu ka", nota: 'La palabra de los carteles es 保安検査 (hoan kensa); 場 añade «el lugar de».' },
      ko: { t: '보안 검색대가 어디예요?', rom: 'boan geomsaekdaega eodiyeyo?', nota: '검색대 es el puesto de inspección; 검색 solo es la inspección.' },
      zh: { t: '安检在哪里？', rom: 'ānjiǎn zài nǎlǐ?', nota: '安检 es la abreviatura de 安全检查 (inspección de seguridad), como se oye y se lee en todas partes.' }
    },
    {
      id: 'nada-que-declarar', nivel: 2, sentido: 'en la aduana',
      es: 'No tengo nada que declarar',
      en: 'I have nothing to declare',
      fr: "Je n'ai rien à déclarer",
      it: 'Non ho niente da dichiarare',
      de: { t: 'Ich habe nichts zu verzollen', nota: 'Verzollen es el verbo aduanero por excelencia: declarar mercancía sujeta a impuestos.' },
      ja: { t: '申告するものはありません', lec: 'しんこくするものはありません', rom: 'shinkoku suru mono wa arimasen', nota: 'Es la casilla que marcas en el formulario de aduana: 申告 es «declaración».' },
      ko: { t: '신고할 것이 없어요', rom: 'singohal geosi eopseoyo', lit: 'no hay cosa que declarar' },
      zh: { t: '我没有要申报的东西', rom: 'wǒ méiyǒu yào shēnbào de dōngxi', alt: [{ t: '没什么要申报的', rom: 'méi shénme yào shēnbào de', reg: 'informal', lit: 'nada que declarar' }] }
    },
    {
      id: 'ventanilla-o-pasillo', nivel: 2, sentido: 'la preferencia de asiento al facturar',
      nota: 'Es la pregunta que te hace el empleado al facturar; se responde con una sola palabra: ventanilla / window / hublot / finestrino / Fenster / 窓側 / 창가 / 靠窗的.',
      es: '¿Ventanilla o pasillo?',
      en: 'Window or aisle?',
      fr: { t: 'Hublot ou couloir ?', nota: 'En el avión la ventanilla es hublot, no fenêtre; y el pasillo, couloir.' },
      it: 'Finestrino o corridoio?',
      de: 'Fenster oder Gang?',
      ja: { t: '窓側と通路側、どちらにしますか', lec: 'まどがわとつうろがわ、どちらにしますか', rom: 'madogawa to tsūrogawa, dochira ni shimasu ka', lit: 'lado ventana y lado pasillo, ¿cuál prefiere?', nota: 'Tú respondes solo 窓側で (ventanilla) o 通路側で (pasillo).' },
      ko: { t: '창가 쪽, 통로 쪽, 어느 쪽이 좋으세요?', rom: 'changga jjok, tongno jjok, eoneu jjogi joeuseyo?', lit: 'lado ventana, lado pasillo, ¿qué lado prefiere?', nota: 'Tú respondes 창가 쪽으로 주세요 (ventanilla, por favor).' },
      zh: { t: '要靠窗的还是靠过道的？', rom: 'yào kàochuāng de háishì kào guòdào de?', lit: '¿quiere el de junto a la ventana o el de junto al pasillo?', nota: 'Tú respondes 靠窗的 (ventanilla) o 靠过道的 (pasillo).' }
    },
    {
      id: 'tengo-un-vuelo-a', nivel: 2, tipo: 'patron',
      es: 'Tengo un vuelo a ___',
      en: 'I have a flight to ___',
      fr: "J'ai un vol pour ___",
      it: 'Ho un volo per ___',
      de: 'Ich habe einen Flug nach ___',
      ja: { t: '___行きの便です', lec: '___ゆきのびんです', rom: '___ yuki no bin desu', lit: 'es el vuelo con destino a ___', nota: '行き (yuki) tras un lugar significa «con destino a»: lo verás en los paneles.' },
      ko: { t: '___행 비행기를 타요', rom: '___haeng bihaenggireul tayo', lit: 'cojo el avión con destino ___', nota: '행 tras el destino significa «con rumbo a»: 마드리드행, 파리행.' },
      zh: { t: '我要坐飞机去___', rom: 'wǒ yào zuò fēijī qù ___', lit: 'voy a tomar el avión a ___' },
      ejemplos: [
        {
          es: 'Tengo un vuelo a Madrid',
          en: 'I have a flight to Madrid',
          fr: "J'ai un vol pour Madrid",
          it: 'Ho un volo per Madrid',
          de: 'Ich habe einen Flug nach Madrid',
          ja: { t: 'マドリード行きの便です', lec: 'マドリードゆきのびんです', rom: 'Madorīdo yuki no bin desu' },
          ko: { t: '마드리드행 비행기를 타요', rom: 'madeurideuhaeng bihaenggireul tayo' },
          zh: { t: '我要坐飞机去马德里', rom: 'wǒ yào zuò fēijī qù Mǎdélǐ' }
        }
      ]
    },
    {
      id: 'escala-en', nivel: 2, tipo: 'patron',
      nota: 'Lo contrario de un vuelo directo: en una escala paras en otro aeropuerto y normalmente cambias de avión (a veces es el mismo avión que hace una parada).',
      es: 'Tengo una escala en ___',
      en: { t: 'I have a layover in ___', alt: [{ t: 'I have a stopover in ___' }] },
      fr: 'Je fais escale à ___',
      it: 'Faccio scalo a ___',
      de: { t: 'Ich habe einen Zwischenstopp in ___', alt: [{ t: 'Ich steige in ___ um', lit: 'cambio en ___', nota: 'Si lo que haces es cambiar de avión.' }] },
      ja: { t: '___で乗り継ぎます', lec: '___でのりつぎます', rom: '___ de noritsugimasu', lit: 'hago transbordo en ___' },
      ko: { t: '___에서 환승해요', rom: '___eseo hwanseunghaeyo', lit: 'hago transbordo en ___', nota: '환승 es cambiar de avión; 경유 es una parada del mismo vuelo. Si el avión solo para y sigues, di ___을 경유해요.' },
      zh: { t: '我在___转机', rom: 'wǒ zài ___ zhuǎnjī', lit: 'en ___ cambio de avión', nota: '转机 es cambiar de avión; 经停 es una parada técnica del mismo vuelo.' },
      ejemplos: [
        {
          es: 'Tengo una escala en Dubái',
          en: 'I have a layover in Dubai',
          fr: 'Je fais escale à Dubaï',
          it: 'Faccio scalo a Dubai',
          de: 'Ich habe einen Zwischenstopp in Dubai',
          ja: { t: 'ドバイで乗り継ぎます', lec: 'ドバイでのりつぎます', rom: 'Dobai de noritsugimasu' },
          ko: { t: '두바이에서 환승해요', rom: 'dubaieseo hwanseunghaeyo' },
          zh: { t: '我在迪拜转机', rom: 'wǒ zài Díbài zhuǎnjī' }
        }
      ]
    }
  ]
});
