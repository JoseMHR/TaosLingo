/* Frases · Emergencias */
LINGO.tema('emergencias', {
  claves: {
    en: 'En EE. UU. el número de emergencias es 911; en Reino Unido, 999. El 112 europeo puede funcionar en el móvil, pero no dependas de ello.',
    fr: 'En Francia: 15 para urgencias médicas (SAMU), 17 para policía, 18 para bomberos y 112 como número europeo común.',
    ja: 'En Japón la policía es el 110 y bomberos/ambulancia el 119: al revés de lo que muchos esperan.',
    ko: 'En Corea la policía es el 112 y bomberos/ambulancia el 119.',
    zh: 'En China continental: policía 110, ambulancia 120 y bomberos 119.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'ayuda', nivel: 1,
      es: '¡Ayuda!',
      en: 'Help!',
      fr: { t: 'Au secours !', lit: 'al socorro', alt: [{ t: "À l'aide !" }] },
      it: 'Aiuto!',
      de: 'Hilfe!',
      ja: { t: '助けて！', lec: 'たすけて！', rom: 'tasukete!', alt: [{ t: '助けてください！', lec: 'たすけてください！', rom: 'tasukete kudasai!', nota: 'Más explícita: ¡ayúdeme, por favor!' }] },
      ko: { t: '도와주세요!', rom: 'dowajuseyo!', lit: '¡ayúdeme, por favor!', alt: [{ t: '도와줘!', rom: 'dowajwo!', reg: 'informal' }] },
      zh: { t: '救命！', rom: 'jiùmìng!', lit: '¡salva la vida!', nota: 'Es el grito real de emergencia; no se traduce «ayuda» palabra por palabra.', alt: [{ t: '帮帮我！', rom: 'bāngbang wǒ!', lit: '¡ayúdame!' }] }
    },
    {
      id: 'es-una-emergencia', nivel: 1,
      es: 'Es una emergencia',
      en: "It's an emergency",
      fr: "C'est une urgence",
      it: "È un'emergenza",
      de: 'Es ist ein Notfall',
      ja: { t: '緊急です', lec: 'きんきゅうです', rom: 'kinkyū desu', lit: 'es urgente' },
      ko: { t: '응급 상황이에요', rom: 'eunggeup sanghwangieyo', lit: 'es una situación de urgencia' },
      zh: { t: '这是紧急情况', rom: 'zhè shì jǐnjí qíngkuàng' }
    },
    {
      id: 'llame-a-la-policia', nivel: 1,
      es: '¡Llame a la policía!',
      en: 'Call the police!',
      fr: 'Appelez la police !',
      it: 'Chiami la polizia!',
      de: 'Rufen Sie die Polizei!',
      ja: { t: '警察を呼んでください', lec: 'けいさつをよんでください', rom: 'keisatsu o yonde kudasai' },
      ko: { t: '경찰을 불러 주세요', rom: 'gyeongchareul bulleo juseyo', lit: 'llame a la policía, por favor' },
      zh: { t: '请报警', rom: 'qǐng bàojǐng', lit: 'por favor, avise a la policía', nota: '报警 es la palabra exacta para llamar o avisar a la policía.' }
    },
    {
      id: 'llame-a-una-ambulancia', nivel: 1,
      es: '¡Llame a una ambulancia!',
      en: 'Call an ambulance!',
      fr: { t: 'Appelez une ambulance !', nota: 'Correcto, pero en Francia el servicio médico de urgencias es le SAMU; también se oye appelez les secours.' },
      it: "Chiami un'ambulanza!",
      de: 'Rufen Sie einen Krankenwagen!',
      ja: { t: '救急車を呼んでください', lec: 'きゅうきゅうしゃをよんでください', rom: 'kyūkyūsha o yonde kudasai' },
      ko: { t: '구급차를 불러 주세요', rom: 'gugeupchareul bulleo juseyo' },
      zh: { t: '请叫救护车', rom: 'qǐng jiào jiùhùchē' }
    },
    {
      id: 'me-han-robado', nivel: 1,
      nota: 'Robar cubre desde el robo con violencia hasta el hurto descuidado; algunos idiomas distinguen mejor esa diferencia. Si sabes qué falta, nómbralo enseguida.',
      es: 'Me han robado',
      en: { t: "I've been robbed", nota: 'Si fue sin violencia y solo falta una cosa, suele ser más natural My bag has been stolen.' },
      fr: { t: "On m'a volé", alt: [{ t: "On m'a volée", nota: 'si lo dice una mujer (suena igual)' }], nota: "Para decir qué falta: On m'a volé mon sac. Muy hablado también: Je me suis fait voler (mon téléphone)." },
      it: { t: 'Mi hanno derubato', alt: [{ t: 'Mi hanno derubata', nota: 'también se oye si lo dice una mujer' }] },
      de: { t: 'Man hat mich bestohlen', nota: 'Bestehlen es hurto; si hubo agresión, überfallen es la palabra fuerte.' },
      ja: { t: '何か盗まれました', lec: 'なにかぬすまれました', rom: 'nanika nusumaremashita', lit: 'me robaron algo', nota: 'Si sabes qué falta, dilo directamente: 財布を盗まれました (me robaron la cartera).' },
      ko: { t: '도둑을 맞았어요', rom: 'dodugeul majasseoyo', lit: 'me tocó un ladrón / sufrí un robo' },
      zh: { t: '我的东西被偷了', rom: 'wǒ de dōngxi bèi tōu le', lit: 'mis cosas fueron robadas', nota: 'En chino se dice qué te han robado: 东西 (cosas) vale en general; 钱包 (qiánbāo) si es la cartera.' }
    },
    {
      id: 'he-perdido', nivel: 1, tipo: 'patron',
      nota: 'En inglés, francés, italiano y alemán suele aparecer el posesivo (my, mon, il, mein). En japonés, coreano y chino no hace falta.',
      es: 'He perdido ___',
      en: "I've lost ___",
      fr: "J'ai perdu ___",
      it: 'Ho perso ___',
      de: 'Ich habe ___ verloren',
      ja: { t: '___をなくしました', rom: '___ o nakushimashita' },
      ko: { t: '___을/를 잃어버렸어요', rom: '___ eul/reul ireobeoryeosseoyo', nota: '을 tras consonante (여권을) y 를 tras vocal (비자를).' },
      zh: { t: '我丢了___', rom: 'wǒ diū le ___' },
      ejemplos: [
        {
          es: 'He perdido el pasaporte',
          en: "I've lost my passport",
          fr: "J'ai perdu mon passeport",
          it: 'Ho perso il passaporto',
          de: 'Ich habe meinen Reisepass verloren',
          ja: { t: 'パスポートをなくしました', rom: 'pasupōto o nakushimashita' },
          ko: { t: '여권을 잃어버렸어요', rom: 'yeogwoneul ireobeoryeosseoyo' },
          zh: { t: '我丢了护照', rom: 'wǒ diū le hùzhào' }
        },
        {
          es: 'He perdido la cartera',
          en: "I've lost my wallet",
          fr: "J'ai perdu mon portefeuille",
          it: 'Ho perso il portafoglio',
          de: 'Ich habe mein Portemonnaie verloren',
          ja: { t: '財布をなくしました', lec: 'さいふをなくしました', rom: 'saifu o nakushimashita' },
          ko: { t: '지갑을 잃어버렸어요', rom: 'jigabeul ireobeoryeosseoyo' },
          zh: { t: '我丢了钱包', rom: 'wǒ diū le qiánbāo' }
        },
        {
          es: 'He perdido el móvil',
          en: "I've lost my phone",
          fr: "J'ai perdu mon portable",
          it: 'Ho perso il cellulare',
          de: 'Ich habe mein Handy verloren',
          ja: { t: 'スマホをなくしました', rom: 'sumaho o nakushimashita' },
          ko: { t: '휴대폰을 잃어버렸어요', rom: 'hyudaeponeul ireobeoryeosseoyo' },
          zh: { t: '我丢了手机', rom: 'wǒ diū le shǒujī' }
        }
      ]
    },
    {
      id: 'me-he-perdido', nivel: 1,
      ver: ['estoy-perdido'],
      nota: 'Misma emergencia que «estoy perdido» del tema de direcciones: aquí sirve para pedir ayuda a un desconocido. Muestra el mapa o el nombre del hotel.',
      es: 'Me he perdido',
      en: "I'm lost",
      fr: { t: 'Je me suis perdu', alt: [{ t: 'Je me suis perdue', nota: 'si lo dice una mujer (suena igual)' }] },
      it: { t: 'Mi sono perso', alt: [{ t: 'Mi sono persa', nota: 'si lo dice una mujer' }] },
      de: 'Ich habe mich verlaufen',
      ja: { t: '道に迷いました', lec: 'みちにまよいました', rom: 'michi ni mayoimashita' },
      ko: { t: '길을 잃어버렸어요', rom: 'gireul ireobeoryeosseoyo', lit: 'he perdido el camino' },
      zh: { t: '我迷路了', rom: 'wǒ mílù le' }
    },
    {
      id: 'no-encuentro-a', nivel: 1, tipo: 'patron',
      nota: 'Si es una persona, di primero si es un niño y enseña una foto o lo que lleva puesto. En japonés la construcción natural es «no se encuentra» (見つかりません).',
      es: 'No encuentro a ___',
      en: "I can't find ___",
      fr: 'Je ne trouve pas ___',
      it: 'Non trovo ___',
      de: 'Ich kann ___ nicht finden',
      ja: { t: '___が見つかりません', lec: '___がみつかりません', rom: '___ ga mitsukarimasen', lit: '___ no se encuentra' },
      ko: { t: '___을/를 못 찾겠어요', rom: '___ eul/reul mot chatgesseoyo', lit: 'no consigo encontrar a ___' },
      zh: { t: '我找不到___', rom: 'wǒ zhǎo bu dào ___' },
      ejemplos: [
        {
          es: 'No encuentro a mi hijo',
          en: "I can't find my son",
          fr: 'Je ne trouve pas mon fils',
          it: 'Non trovo mio figlio',
          de: 'Ich kann meinen Sohn nicht finden',
          ja: { t: '息子が見つかりません', lec: 'むすこがみつかりません', rom: 'musuko ga mitsukarimasen' },
          ko: { t: '아들을 못 찾겠어요', rom: 'adeureul mot chatgesseoyo' },
          zh: { t: '我找不到我儿子', rom: 'wǒ zhǎo bu dào wǒ érzi' }
        },
        {
          es: 'No encuentro a mis amigos',
          en: "I can't find my friends",
          fr: 'Je ne trouve pas mes amis',
          it: 'Non trovo i miei amici',
          de: 'Ich kann meine Freunde nicht finden',
          ja: { t: '友達が見つかりません', lec: 'ともだちがみつかりません', rom: 'tomodachi ga mitsukarimasen' },
          ko: { t: '친구들을 못 찾겠어요', rom: 'chingudeureul mot chatgesseoyo' },
          zh: { t: '我找不到我的朋友们', rom: 'wǒ zhǎo bu dào wǒ de péngyǒumen' }
        }
      ]
    },
    {
      id: 'donde-esta-la-comisaria', nivel: 1,
      es: '¿Dónde está la comisaría?',
      en: 'Where is the police station?',
      fr: 'Où est le commissariat ?',
      it: { t: "Dov'è la questura?", nota: 'Questura es la comisaría de la policía nacional; en zonas pequeñas puede ser la caserma dei carabinieri.' },
      de: 'Wo ist die Polizeiwache?',
      ja: { t: '警察署はどこですか', lec: 'けいさつしょはどこですか', rom: 'keisatsusho wa doko desu ka', alt: [{ t: '交番はどこですか', lec: 'こうばんはどこですか', rom: 'kōban wa doko desu ka', nota: 'El kōban es el pequeño puesto policial de barrio; para objetos perdidos es la primera parada.' }] },
      ko: { t: '경찰서가 어디 있어요?', rom: 'gyeongchalseoga eodi isseoyo?' },
      zh: { t: '警察局在哪里？', rom: 'jǐngchájú zài nǎlǐ?', alt: [{ t: '派出所在哪里？', rom: 'pàichūsuǒ zài nǎlǐ?', nota: '派出所 es la comisaría de barrio, donde suele hacerse el trámite.' }] }
    },
    {
      id: 'tengo-que-hacer-una-denuncia', nivel: 1,
      es: 'Tengo que hacer una denuncia',
      en: 'I need to file a police report',
      fr: { t: 'Je dois déposer plainte', lit: 'debo depositar una queja', nota: 'Déposer plainte es la fórmula administrativa; para un objeto perdido también hay déclaration de perte.' },
      it: 'Devo fare una denuncia',
      de: 'Ich muss eine Anzeige erstatten',
      ja: { t: '被害届を出さなければなりません', lec: 'ひがいとどけをださなければなりません', rom: 'higaitodoke o dasanakereba narimasen', alt: [{ t: '被害届を出したいです', lec: 'ひがいとどけをだしたいです', rom: 'higaitodoke o dashitai desu', nota: 'Más natural al pedir ayuda: quiero presentar la denuncia.' }] },
      ko: { t: '신고를 해야 해요', rom: 'singoreul haeya haeyo', lit: 'tengo que hacer una notificación/denuncia' },
      zh: { t: '我得报案', rom: 'wǒ děi bào\'àn', nota: '得 se lee aquí děi. 报案 es reportar un caso a la policía.' }
    },
    {
      id: 'alguien-habla-ingles', nivel: 2,
      es: '¿Hay alguien que hable inglés?',
      en: 'Does anyone speak English?',
      fr: "Est-ce que quelqu'un parle anglais ?",
      it: "C'è qualcuno che parla inglese?",
      de: 'Spricht hier jemand Englisch?',
      ja: { t: '英語が話せる人はいますか', lec: 'えいごがはなせるひとはいますか', rom: 'eigo ga hanaseru hito wa imasu ka' },
      ko: { t: '영어를 할 수 있는 분이 계세요?', rom: 'yeongeoreul hal su inneun buni gyeseyo?' },
      zh: { t: '这里有人会说英语吗？', rom: 'zhèlǐ yǒu rén huì shuō Yīngyǔ ma?' }
    },
    {
      id: 'necesito-un-interprete', nivel: 2,
      es: 'Necesito un intérprete',
      en: 'I need an interpreter',
      fr: "J'ai besoin d'un interprète",
      it: 'Ho bisogno di un interprete',
      de: { t: 'Ich brauche einen Dolmetscher', nota: 'Dolmetscher interpreta en directo; Übersetzer traduce textos.' },
      ja: { t: '通訳が必要です', lec: 'つうやくがひつようです', rom: 'tsūyaku ga hitsuyō desu', nota: '通訳 es interpretación oral; 翻訳, traducción escrita.' },
      ko: { t: '통역이 필요해요', rom: 'tongyeogi piryohaeyo' },
      zh: { t: '我需要一位口译员', rom: 'wǒ xūyào yí wèi kǒuyìyuán', nota: '口译员 es el intérprete oral; 翻译 solo es ambiguo (traducción o traductor escrito). El clasificador cortés de persona es 位.' }
    },
    {
      id: 'cuidado', nivel: 1, sentido: 'grito de aviso ante un peligro inmediato',
      es: '¡Cuidado!',
      en: { t: 'Watch out!', alt: [{ t: 'Look out!' }] },
      fr: 'Attention !',
      it: { t: 'Attenzione!', alt: [{ t: 'Attento!' }, { t: 'Attenta!', nota: 'si es una mujer a la que avisas' }] },
      de: { t: 'Vorsicht!', alt: [{ t: 'Achtung!' }] },
      ja: { t: '危ない！', lec: 'あぶない！', rom: 'abunai!', lit: '¡peligroso!', nota: 'Es el grito real ante un peligro; 気をつけて (ki o tsukete) es el aviso tranquilo.' },
      ko: { t: '조심하세요!', rom: 'josimhaseyo!', lit: '¡tenga cuidado!', alt: [{ t: '조심해!', rom: 'josimhae!', reg: 'informal' }] },
      zh: { t: '小心！', rom: 'xiǎoxīn!', lit: '¡pequeño corazón!' }
    },
    {
      id: 'fuego-alarma', nivel: 1, sentido: 'grito de alarma por un incendio',
      nota: 'En inglés jamás grites fire en un espacio público si no es verdad: causar pánico es delito. Y ojo: en inglés y alemán la misma palabra sirve para «¡disparen!».',
      es: '¡Fuego!',
      en: 'Fire!',
      fr: 'Au feu !',
      it: 'Al fuoco!',
      de: 'Feuer!',
      ja: { t: '火事だ！', lec: 'かじだ！', rom: 'kaji da!', lit: '¡es un incendio!', nota: '火事 es la palabra exacta del incendio accidental; 火 (hi, fuego) a secas no se usa para avisar.' },
      ko: { t: '불이야!', rom: 'buriya!', lit: '¡es fuego!' },
      zh: { t: '着火了！', rom: 'zháohuǒ le!', lit: '¡se ha encendido fuego!', nota: '着 se lee zháo aquí.' }
    },
    {
      id: 'al-ladron', nivel: 1, sentido: 'grito para que atrapen al que huye',
      es: '¡Al ladrón!',
      en: 'Stop, thief!',
      fr: 'Au voleur !',
      it: 'Al ladro!',
      de: 'Haltet den Dieb!',
      ja: { t: '泥棒！', lec: 'どろぼう！', rom: 'dorobō!', lit: '¡ladrón!', alt: [{ t: '泥棒を捕まえて！', lec: 'どろぼうをつかまえて！', rom: 'dorobō o tsukamaete!', lit: '¡atrapad al ladrón!' }] },
      ko: { t: '도둑이야!', rom: 'dodugiya!', lit: '¡es un ladrón!' },
      zh: { t: '抓小偷！', rom: 'zhuā xiǎotōu!', lit: '¡atrapad al ladrón!' }
    },
    {
      id: 'he-tenido-un-accidente', nivel: 1,
      nota: 'Si es de tráfico, conviene decirlo: en varios idiomas la palabra del accidente de coche es distinta de la general.',
      es: 'He tenido un accidente',
      en: { t: "I've been in an accident", alt: [{ t: "I've had an accident" }] },
      fr: 'J\'ai eu un accident',
      it: 'Ho avuto un incidente',
      de: 'Ich hatte einen Unfall',
      ja: { t: '事故に遭いました', lec: 'じこにあいました', rom: 'jiko ni aimashita', lit: 'me encontré con un accidente', alt: [{ t: '交通事故に遭いました', lec: 'こうつうじこにあいました', rom: 'kōtsū jiko ni aimashita', nota: 'Si fue de tráfico.' }] },
      ko: { t: '사고를 당했어요', rom: 'sagoreul danghaesseoyo', lit: 'sufrí un accidente', alt: [{ t: '교통사고가 났어요', rom: 'gyotongsagoga nasseoyo', nota: 'Si fue de tráfico.' }] },
      zh: { t: '我出事故了', rom: 'wǒ chū shìgù le', alt: [{ t: '我出车祸了', rom: 'wǒ chū chēhuò le', nota: '车祸 es específicamente el accidente de tráfico.' }] }
    },
    {
      id: 'donde-esta-el-hospital', nivel: 1,
      es: '¿Dónde está el hospital?',
      en: 'Where is the hospital?',
      fr: 'Où est l\'hôpital ?',
      it: 'Dov\'è l\'ospedale?',
      de: 'Wo ist das Krankenhaus?',
      ja: { t: '病院はどこですか', lec: 'びょういんはどこですか', rom: 'byōin wa doko desu ka', nota: 'Ojo: para una dolencia leve los japoneses van a una クリニック (clínica pequeña), no al gran hospital.' },
      ko: { t: '병원이 어디 있어요?', rom: 'byeongwoni eodi isseoyo?' },
      zh: { t: '医院在哪里？', rom: 'yīyuàn zài nǎlǐ?' }
    },
    {
      id: 'donde-esta-la-embajada', nivel: 2,
      nota: 'La embajada es la primera parada si te roban el pasaporte. Pregunta también por el consulado: en muchas ciudades es el consulado, no la embajada, quien atiende.',
      es: '¿Dónde está la embajada?',
      en: 'Where is the embassy?',
      fr: 'Où est l\'ambassade ?',
      it: 'Dov\'è l\'ambasciata?',
      de: 'Wo ist die Botschaft?',
      ja: { t: '大使館はどこですか', lec: 'たいしかんはどこですか', rom: 'taishikan wa doko desu ka' },
      ko: { t: '대사관이 어디 있어요?', rom: 'daesagwani eodi isseoyo?' },
      zh: { t: '大使馆在哪里？', rom: 'dàshǐguǎn zài nǎlǐ?' }
    }
  ]
});
