/* Frases · Restaurante y bar */
LINGO.tema('restaurante', {
  claves: {
    fr: 'El servicio está incluido por ley en el precio: la propina es opcional y pequeña. El agua del grifo ("une carafe d\'eau") es gratis si la pides así.',
    de: 'No esperes a que te traigan la cuenta: hay que pedirla. La propina se da al pagar diciendo el total redondeado, no dejando monedas en la mesa.',
    ja: 'Decir en voz alta すみません (sumimasen) para llamar al camarero es lo normal, no es de maleducado. No existe la propina y a menudo se paga en la caja al salir, no en la mesa.',
    ko: 'No hay propina. En muchos restaurantes el agua y los cubiertos son de autoservicio, y se llama al camarero con un timbre en la mesa o diciendo 저기요 (jeogiyo).',
    zh: 'Llamar 服务员! (fúwùyuán, "¡camarero!") a voz en cuello es lo normal. No hay propina y lo habitual es pagar escaneando el código QR de la mesa con el móvil.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'llamar-al-camarero', nivel: 1, sentido: 'para que el camarero venga a la mesa',
      nota: 'En España vale "¡Perdone!"; en Japón y Corea se llama al camarero en voz alta sin problema. En Alemania y Francia se busca el contacto visual.',
      es: { t: '¡Perdone!', alt: [{ t: '¡Disculpe!' }, { t: '¡Oiga!', zona: 'Latinoamérica' }] },
      en: { t: 'Excuse me!', nota: 'Levantando ligeramente la mano. Chasquear los dedos es muy maleducado.' },
      fr: { t: 'S\'il vous plaît !', nota: 'Se dice al pasar el camarero. "¡Garçon!" hoy suena muy mal.' },
      it: { t: 'Scusi!', alt: [{ t: 'Senta!', nota: 'Muy habitual para llamar al camarero.' }] },
      de: { t: 'Entschuldigung!', pron: 'entshúldigung', nota: 'Con contacto visual. "Herr Ober" está anticuado.' },
      ja: { t: 'すみません', rom: 'sumimasen', lit: 'perdone', nota: 'Se dice en voz alta desde la mesa; es lo normal y esperado.' },
      ko: { t: '저기요', rom: 'jeogiyo', lit: '¡allí!', nota: 'En muchos sitios hay un timbre en la mesa: se pulsa y ya viene.', alt: [{ t: '여기요', rom: 'yeogiyo', lit: '¡aquí!' }] },
      zh: { t: '服务员！', rom: 'fúwùyuán!', lit: '¡camarero!', nota: 'Llamar así en voz alta es lo habitual y no es brusco.' }
    },
    {
      id: 'una-mesa-para-dos', nivel: 1,
      es: 'Una mesa para dos, por favor',
      en: 'A table for two, please',
      fr: 'Une table pour deux, s\'il vous plaît',
      it: 'Un tavolo per due, per favore',
      de: { t: 'Einen Tisch für zwei, bitte', nota: '"Einen" es acusativo: el caso cambia aunque la frase sea corta.' },
      ja: { t: '二人です', lec: 'ふたりです', rom: 'futari desu', aprox: true, lit: 'somos dos', nota: 'Al entrar no se pide la mesa: se dice cuántos sois y te sientan.', alt: [{ t: '二人お願いします', lec: 'ふたりおねがいします', rom: 'futari onegaishimasu' }] },
      ko: { t: '두 명이요', rom: 'du myeongiyo', aprox: true, lit: 'somos dos', nota: 'Igual que en Japón: se contesta con el número de personas.', alt: [{ t: '두 명이에요', rom: 'du myeongieyo' }] },
      zh: { t: '两位', rom: 'liǎng wèi', aprox: true, lit: 'dos personas', nota: 'Te preguntarán 几位? (jǐ wèi, ¿cuántos?) al entrar y se contesta así.' }
    },
    {
      id: 'tienen-mesa', nivel: 1, sentido: 'sin reserva, al entrar',
      es: '¿Tienen mesa?',
      en: { t: 'Do you have a table?', alt: [{ t: 'Do you have any tables free?' }] },
      fr: { t: 'Vous avez une table ?', alt: [{ t: 'Avez-vous une table ?', reg: 'cortes' }] },
      it: 'Avete un tavolo libero?',
      de: 'Haben Sie einen Tisch frei?',
      ja: { t: '席は空いていますか', lec: 'せきはあいていますか', rom: 'seki wa aite imasu ka', lit: '¿hay asientos libres?' },
      ko: { t: '자리 있어요?', rom: 'jari isseoyo?', lit: '¿hay sitio?' },
      zh: { t: '有位子吗？', rom: 'yǒu wèizi ma?', lit: '¿hay sitio?' }
    },
    {
      id: 'la-carta-por-favor', nivel: 1,
      es: 'La carta, por favor',
      en: { t: 'The menu, please', alt: [{ t: 'Can we see the menu?' }] },
      fr: { t: 'La carte, s\'il vous plaît', nota: 'Ojo: en Francia "le menu" es el menú cerrado del día, no la carta.' },
      it: { t: 'Il menù, per favore', nota: 'A veces preguntan primero si quieres la carta de comida o de vinos.' },
      de: 'Die Speisekarte, bitte',
      ja: { t: 'メニューをください', rom: 'menyū o kudasai' },
      ko: { t: '메뉴판 좀 주세요', rom: 'menyupan jom juseyo', lit: 'deme la carta, por favor', nota: 'El 좀 (jom) suaviza: es como el "por favor" coreano.' },
      zh: { t: '请给我菜单', rom: 'qǐng gěi wǒ càidān', lit: 'por favor dame la carta', nota: 'Muchas cartas chinas llevan fotos de todos los platos: señalar funciona siempre.' }
    },
    {
      id: 'la-carta-de-vinos', nivel: 2,
      es: 'La carta de vinos, por favor',
      en: 'The wine list, please',
      fr: 'La carte des vins, s\'il vous plaît',
      it: { t: 'La carta dei vini, per favore', alt: [{ t: 'La lista dei vini, per favore' }] },
      de: 'Die Weinkarte, bitte',
      ja: { t: 'ワインリストをください', rom: 'wain risuto o kudasai' },
      ko: { t: '와인 메뉴 좀 주세요', rom: 'wain menyu jom juseyo' },
      zh: { t: '请给我酒单', rom: 'qǐng gěi wǒ jiǔdān' }
    },
    {
      id: 'que-recomienda', nivel: 1,
      es: '¿Qué recomienda?',
      en: 'What do you recommend?',
      fr: 'Qu\'est-ce que vous recommandez ?',
      it: 'Cosa consiglia?',
      de: 'Was empfehlen Sie?',
      ja: { t: 'おすすめは何ですか', lec: 'おすすめはなんですか', rom: 'osusume wa nan desu ka', nota: 'Muchos restaurantes tienen fuera maquetas de plástico de los platos: señalar también vale.' },
      ko: { t: '뭐가 제일 맛있어요?', rom: 'mwoga jeil masisseoyo?', lit: '¿qué es lo más rico?', nota: 'Es la forma natural de pedir recomendación en Corea.' },
      zh: { t: '有什么推荐的吗？', rom: 'yǒu shénme tuījiàn de ma?', lit: '¿hay algo recomendado?' }
    },
    {
      id: 'esto-por-favor', nivel: 1, sentido: 'señalando la carta',
      nota: 'Señalar la carta (o la foto, o el plato del vecino) es la técnica universal de supervivencia.',
      es: 'Esto, por favor',
      en: 'This one, please',
      fr: 'Ceci, s\'il vous plaît',
      it: 'Questo, per favore',
      de: 'Das hier, bitte',
      ja: { t: 'これをください', rom: 'kore o kudasai', nota: 'これ (kore, esto) + ください (kudasai, deme) te saca de casi cualquier apuro.' },
      ko: { t: '이걸로 주세요', rom: 'igeollo juseyo', lit: 'deme con este', alt: [{ t: '이거 주세요', rom: 'igeo juseyo', reg: 'neutro' }] },
      zh: { t: '我要这个', rom: 'wǒ yào zhège', lit: 'quiero este' }
    },
    {
      id: 'para-mi', nivel: 1, tipo: 'patron', sentido: 'al pedir cada uno lo suyo',
      nota: 'Fíjate en cómo cambia la construcción en cada idioma: el alemán usa acusativo y el japonés pone la partícula を (o).',
      es: 'Para mí, ___',
      en: 'I\'ll have the ___',
      fr: 'Pour moi, ___',
      it: 'Per me, ___',
      de: { t: 'Ich nehme ___', lit: 'yo tomo' },
      ja: { t: '___をください', rom: '___ o kudasai' },
      ko: { t: '___ 주세요', rom: '___ juseyo', lit: 'deme ___' },
      zh: { t: '我要___', rom: 'wǒ yào ___', lit: 'quiero' },
      ejemplos: [
        {
          es: 'Para mí, el pollo',
          en: 'I\'ll have the chicken',
          fr: 'Pour moi, le poulet',
          it: 'Per me, il pollo',
          de: { t: 'Ich nehme das Hähnchen' },
          ja: { t: '鶏肉をください', lec: 'とりにくをください', rom: 'toriniku o kudasai' },
          ko: { t: '치킨 주세요', rom: 'chikin juseyo' },
          zh: { t: '我要鸡肉', rom: 'wǒ yào jīròu' }
        }
      ]
    },
    {
      id: 'agua-del-grifo', nivel: 1,
      nota: 'En España y Francia es gratis y normal pedirla; en Italia y Alemania casi siempre te pondrán agua embotellada de pago.',
      es: 'Agua del grifo, por favor',
      en: { t: 'Tap water, please', nota: 'En EE. UU. te sirven agua del grifo con hielo gratis sin pedirla.' },
      fr: { t: 'Une carafe d\'eau, s\'il vous plaît', lit: 'una jarra de agua', nota: 'Es la forma correcta y es gratis por ley. Si pides solo "de l\'eau", es fácil que te ofrezcan una botella de pago.' },
      it: { t: 'Acqua del rubinetto, per favore', nota: 'No es costumbre: lo normal es pagar una bottiglia d\'acqua.' },
      de: { t: 'Leitungswasser, bitte', pron: 'láitungsvasser', nota: 'Se entiende, pero muchos restaurantes no lo sirven o lo cobran: lo habitual es pedir agua embotellada.' },
      ja: { t: 'お水をください', lec: 'おみずをください', rom: 'omizu o kudasai', aprox: true, lit: 'agua, por favor', nota: 'El agua (o el té) es gratis y la sirven sin que la pidas: no hay que distinguir "del grifo".' },
      ko: { t: '물 좀 주세요', rom: 'mul jom juseyo', aprox: true, lit: 'agua, por favor', nota: 'El agua es gratis; en muchos sitios hay un dispensador de autoservicio junto a la pared.' },
      zh: { t: '请给我一杯水', rom: 'qǐng gěi wǒ yì bēi shuǐ', aprox: true, lit: 'deme un vaso de agua', nota: 'Suelen servir agua caliente o tibia gratis (白开水, báikāishuǐ); el agua fría no es la costumbre.' }
    },
    {
      id: 'agua-sin-gas', nivel: 1,
      es: 'Agua sin gas, por favor',
      en: 'Still water, please',
      fr: { t: 'De l\'eau plate, s\'il vous plaît', lit: 'agua plana' },
      it: { t: 'Acqua naturale, per favore', nota: '"Naturale" = sin gas; "frizzante" = con gas. Te lo preguntarán siempre.' },
      de: { t: 'Ein stilles Wasser, bitte', nota: 'En Alemania lo normal es con gas ("Sprudel"): hay que pedirlo explícitamente "still" o "ohne Kohlensäure".', alt: [{ t: 'Wasser ohne Kohlensäure, bitte' }] },
      ja: { t: 'お水をください', lec: 'おみずをください', rom: 'omizu o kudasai', aprox: true, nota: 'El agua que sirven en los restaurantes es siempre sin gas; la con gas (炭酸水, tansansui) hay que pedirla aparte.' },
      ko: { t: '물 좀 주세요', rom: 'mul jom juseyo', aprox: true, nota: 'El agua con gas no es habitual en los restaurantes coreanos.' },
      zh: { t: '我要一瓶矿泉水', rom: 'wǒ yào yì píng kuàngquánshuǐ', aprox: true, lit: 'quiero una botella de agua mineral', nota: 'El agua mineral (矿泉水) es sin gas; la con gas se llama 气泡水 (qìpàoshuǐ) o 苏打水 (sūdáshuǐ) y es poco común.' }
    },
    {
      id: 'otro-cafe-por-favor', nivel: 1,
      es: 'Otro café, por favor',
      en: 'Another coffee, please',
      fr: { t: 'Encore un café, s\'il vous plaît', lit: 'todavía un café', alt: [{ t: 'Un autre café, s\'il vous plaît' }] },
      it: 'Un altro caffè, per favore',
      de: { t: 'Noch einen Kaffee, bitte', lit: 'aún un café (acusativo)' },
      ja: { t: 'コーヒーをもう一杯ください', lec: 'コーヒーをもういっぱいください', rom: 'kōhī o mō ippai kudasai', lit: 'café una taza más, por favor', alt: [{ t: 'おかわりください', rom: 'okawari kudasai', nota: '"Okawari" = repetir lo que estabas tomando, sin decir qué.' }] },
      ko: { t: '커피 한 잔 더 주세요', rom: 'keopi han jan deo juseyo', lit: 'café una taza más, deme' },
      zh: { t: '再来一杯咖啡', rom: 'zài lái yì bēi kāfēi', lit: 'otra vez traer una taza de café', nota: '再来 (zài lái, "que venga otra vez") sirve para pedir otra ronda de cualquier cosa.' }
    },
    {
      id: 'la-cuenta-por-favor', nivel: 1,
      nota: 'En España se puede pedir haciendo el gesto de firmar en el aire. En Japón y Corea a menudo la cuenta ya está en la mesa y se paga en la caja al salir.',
      es: 'La cuenta, por favor',
      en: { t: 'The check, please', alt: [{ t: 'The bill, please', zona: 'Reino Unido' }] },
      fr: 'L\'addition, s\'il vous plaît',
      it: 'Il conto, per favore',
      de: { t: 'Die Rechnung, bitte', pron: 'di réjnung', alt: [{ t: 'Zahlen, bitte!', lit: '¡pagar, por favor!', nota: 'Muy habitual y nada brusco.' }] },
      ja: { t: 'お会計お願いします', lec: 'おかいけいおねがいします', rom: 'okaikei onegaishimasu', nota: 'Si te trajeron un papelito con la comanda, se lleva a la caja (レジ, reji) y se paga allí, no al camarero.', alt: [{ t: 'お勘定お願いします', lec: 'おかんじょうおねがいします', rom: 'okanjō onegaishimasu' }] },
      ko: { t: '계산해 주세요', rom: 'gyesanhae juseyo', lit: 'haga la cuenta, por favor', nota: 'También es muy común pagar directamente en la caja al salir.', alt: [{ t: '계산서 주세요', rom: 'gyesanseo juseyo', lit: 'deme la cuenta' }] },
      zh: { t: '买单！', rom: 'mǎidān!', lit: 'comprar la cuenta', nota: 'Se dice así, a secas, a veces levantando la mano: 服务员,买单! En muchos sitios se paga escaneando el QR de la mesa.', alt: [{ t: '结账', rom: 'jiézhàng', reg: 'cortes', nota: 'Más formal, en la caja.' }] }
    },
    {
      id: 'puedo-pagar-con-tarjeta', nivel: 1,
      es: '¿Puedo pagar con tarjeta?',
      en: 'Can I pay by card?',
      fr: 'Est-ce que je peux payer par carte ?',
      it: 'Posso pagare con la carta?',
      de: 'Kann ich mit Karte zahlen?',
      ja: { t: 'カードで払えますか', lec: 'カードではらえますか', rom: 'kādo de haraemasu ka', nota: 'Pregunta antes de pedir: muchos restaurantes pequeños aún solo aceptan efectivo.' },
      ko: { t: '카드로 계산할 수 있어요?', rom: 'kadeuro gyesanhal su isseoyo?', nota: 'En Corea la tarjeta se acepta en casi todas partes, incluso para importes pequeños.', alt: [{ t: '카드 돼요?', rom: 'kadeu dwaeyo?', lit: '¿vale tarjeta?', nota: 'Lo más habitual en la práctica.' }] },
      zh: { t: '可以刷卡吗？', rom: 'kěyǐ shuākǎ ma?', lit: '¿se puede pasar tarjeta?', nota: 'En China se paga casi todo con el móvil; la tarjeta física a veces ni la aceptan.' }
    },
    {
      id: 'propina-incluida', nivel: 1,
      nota: 'Oro cultural: en Japón, Corea y China NO existe la propina (puede hasta molestar). En Francia el servicio está incluido por ley. En Alemania se redondea la cuenta. En EE. UU. es obligatoria en la práctica (15-20 %).',
      es: '¿La propina está incluida?',
      en: { t: 'Is the tip included?', nota: 'En EE. UU. la propina NO está incluida y dejar el 15-20 % es lo esperado.', alt: [{ t: 'Is service included?', zona: 'Reino Unido' }] },
      fr: { t: 'Le service est compris ?', nota: 'En Francia el servicio siempre está incluido en el precio; la propina extra es opcional y pequeña.' },
      it: { t: 'Il servizio è incluso?', nota: 'Ojo al "coperto": es un cargo por persona por el pan y la mesa, y no es propina.' },
      de: { t: 'Ist das Trinkgeld inbegriffen?', nota: 'El servicio va siempre incluido en el precio, pero la propina no: se redondea o se deja un 5-10 % diciendo el total en voz alta al pagar.' },
      ja: { t: 'チップは含まれていますか', lec: 'チップはふくまれていますか', rom: 'chippu wa fukumarete imasu ka', aprox: true, nota: 'No la preguntes jamás: no hay propina en Japón. Si dejas dinero, lo más probable es que salgan corriendo a devolvértelo.' },
      ko: { t: '팁이 포함되어 있나요?', rom: 'tibi pohamdoeeo innayo?', aprox: true, nota: 'En Corea no existe la propina: preguntarlo solo causará confusión.' },
      zh: { t: '包括小费吗？', rom: 'bāokuò xiǎofèi ma?', aprox: true, nota: 'En China no se deja propina; el precio es el precio y ya.' }
    },
    {
      id: 'soy-alergico-a', nivel: 1, tipo: 'patron',
      nota: 'Frase que puede salvarte la vida. En Japón existen tarjetas de alergias ya impresas para enseñar al camarero.',
      es: { t: 'Soy alérgico a ___', alt: [{ t: 'Soy alérgica a ___', nota: 'si lo dice una mujer' }] },
      en: 'I\'m allergic to ___',
      fr: 'Je suis allergique à ___',
      it: { t: 'Sono allergico a ___', alt: [{ t: 'Sono allergica a ___', nota: 'si lo dice una mujer' }] },
      de: 'Ich bin allergisch gegen ___',
      ja: { t: '___アレルギーです', rom: '___ arerugī desu', lit: 'soy-alergia de ___' },
      ko: { t: '___ 알레르기가 있어요', rom: '___ allereugiga isseoyo', lit: 'tengo alergia a ___' },
      zh: { t: '我对___过敏', rom: 'wǒ duì ___ guòmǐn', lit: 'yo hacia ___ soy alérgico' },
      ejemplos: [
        {
          es: 'Soy alérgico a los cacahuetes',
          en: 'I\'m allergic to peanuts',
          fr: { t: 'Je suis allergique aux cacahuètes', nota: '"À + les" se funde en "aux".' },
          it: 'Sono allergico alle arachidi',
          de: 'Ich bin allergisch gegen Erdnüsse',
          ja: { t: 'ピーナッツアレルギーです', rom: 'pīnattsu arerugī desu' },
          ko: { t: '땅콩 알레르기가 있어요', rom: 'ttangkong allereugiga isseoyo' },
          zh: { t: '我对花生过敏', rom: 'wǒ duì huāshēng guòmǐn' }
        }
      ]
    },
    {
      id: 'lleva-esto', nivel: 2, tipo: 'patron', sentido: 'preguntar por un ingrediente',
      es: '¿Lleva esto ___?',
      en: 'Does this contain ___?',
      fr: 'Est-ce qu\'il y a ___ dedans ?',
      it: 'Contiene ___?',
      de: 'Enthält das ___?',
      ja: { t: 'これに___は入っていますか', lec: 'これに___はいっていますか', rom: 'kore ni ___ wa haitte imasu ka', lit: '¿en esto está metido?' },
      ko: { t: '___ 들어 있어요?', rom: '___ deureo isseoyo?', lit: '¿hay ___ dentro?', nota: 'Señalando el plato en la carta se entiende perfectamente.' },
      zh: { t: '这里面有___吗？', rom: 'zhèlǐmiàn yǒu ___ ma?', lit: '¿aquí dentro hay?' },
      ejemplos: [
        {
          es: '¿Lleva esto frutos secos?',
          en: 'Does this contain nuts?',
          fr: 'Est-ce qu\'il y a des fruits à coque dedans ?',
          it: 'Contiene frutta secca?',
          de: 'Enthält das Nüsse?',
          ja: { t: 'これにナッツは入っていますか', lec: 'これにナッツはいっていますか', rom: 'kore ni nattsu wa haitte imasu ka' },
          ko: { t: '견과류가 들어 있어요?', rom: 'gyeongwaryuga deureo isseoyo?' },
          zh: { t: '这里面有坚果吗？', rom: 'zhèlǐmiàn yǒu jiānguǒ ma?' }
        }
      ]
    },
    {
      id: 'esto-no-es-lo-que-he-pedido', nivel: 2,
      es: 'Esto no es lo que he pedido',
      en: 'This isn\'t what I ordered',
      fr: 'Ce n\'est pas ce que j\'ai commandé',
      it: 'Non è quello che ho ordinato',
      de: { t: 'Das habe ich nicht bestellt', lit: 'esto no lo he pedido', alt: [{ t: 'Das ist nicht das, was ich bestellt habe' }] },
      ja: { t: '注文したものと違います', lec: 'ちゅうもんしたものとちがいます', rom: 'chūmon shita mono to chigaimasu', lit: 'es distinto de lo que pedí', nota: 'Se dice con suavidad y una pequeña inclinación: el error lo asumirán con mil disculpas.' },
      ko: { t: '제가 주문한 게 아니에요', rom: 'jega jumunhan ge anieyo', lit: 'no es lo que yo pedí' },
      zh: { t: '这不是我点的', rom: 'zhè bú shì wǒ diǎn de', lit: 'esto no es lo que yo pedí', nota: '不 se lee "bú" (tono ascendente) antes de un cuarto tono como 是 (shì).' }
    },
    {
      id: 'para-llevar', nivel: 1,
      es: 'Para llevar, por favor',
      en: { t: 'To go, please', alt: [{ t: 'To take away, please', zona: 'Reino Unido' }] },
      fr: 'À emporter, s\'il vous plaît',
      it: 'Da portare via, per favore',
      de: 'Zum Mitnehmen, bitte',
      ja: { t: '持ち帰りでお願いします', lec: 'もちかえりでおねがいします', rom: 'mochikaeri de onegaishimasu', nota: 'En comida rápida preguntarán お持ち帰りですか (¿para llevar?).', alt: [{ t: 'テイクアウトで', rom: 'teikuauto de' }] },
      ko: { t: '포장해 주세요', rom: 'pojanghae juseyo', lit: 'empaquételo, por favor', nota: '포장 (pojang, "empaquetado") es la palabra clave para llevarse la comida.' },
      zh: { t: '打包', rom: 'dǎbāo', lit: 'envolver', nota: 'También se usa para pedir que te empaqueten lo que ha sobrado.' }
    },
    {
      id: 'otra-copa-de-vino', nivel: 2,
      es: { t: '¿Me pone otra copa de vino?', nota: 'En los bares de España lo natural es "poner": ¿me pone…?', alt: [{ t: 'Otra copa de vino, por favor' }] },
      en: 'Another glass of wine, please',
      fr: 'Encore un verre de vin, s\'il vous plaît',
      it: 'Un altro bicchiere di vino, per favore',
      de: 'Noch ein Glas Wein, bitte',
      ja: { t: 'ワインをもう一杯お願いします', lec: 'ワインをもういっぱいおねがいします', rom: 'wain o mō ippai onegaishimasu', lit: 'vino una copa más, por favor' },
      ko: { t: '와인 한 잔 더 주세요', rom: 'wain han jan deo juseyo', lit: 'vino una copa más, deme' },
      zh: { t: '再来一杯葡萄酒', rom: 'zài lái yì bēi pútaojiǔ', lit: 'que venga otra copa de vino' }
    },
    {
      id: 'esta-delicioso', nivel: 1,
      es: { t: '¡Está muy bueno!', alt: [{ t: '¡Está buenísimo!' }] },
      en: 'It\'s delicious!',
      fr: 'C\'est délicieux !',
      it: { t: 'È buonissimo!', lit: 'es buenísimo en grado absoluto', nota: 'El -issimo italiano es el superlativo absoluto: "muy muy bueno".' },
      de: { t: 'Sehr lecker!', lit: 'muy sabroso', nota: '"Lecker" es la palabra para todo lo que está rico.', alt: [{ t: 'Das schmeckt sehr gut!', reg: 'neutro' }] },
      ja: { t: 'とてもおいしいです', rom: 'totemo oishii desu', nota: 'Al terminar y al pagar se dice ごちそうさまでした (gochisōsama deshita): gracias por la comida.' },
      ko: { t: '정말 맛있어요', rom: 'jeongmal masisseoyo', lit: 'de verdad está rico', nota: 'Al terminar: 잘 먹었습니다 (jal meogeotseumnida), "he comido bien".' },
      zh: { t: '太好吃了', rom: 'tài hǎochī le', lit: 'demasiado bueno-de-comer', nota: '好吃 (hǎochī) es "rico" para comida; 好喝 (hǎohē) para bebida.' }
    },
    {
      id: 'tienen-opciones-vegetarianas', nivel: 2, sentido: 'preguntar o avisar de una dieta vegetariana',
      nota: 'Vegetariano no siempre significa lo mismo en todas partes: conviene aclarar si tampoco comes pescado, caldo de carne o salsas de origen animal.',
      es: { t: '¿Tienen opciones vegetarianas?', alt: [{ t: 'Soy vegetariano' }, { t: 'Soy vegetariana', nota: 'si lo dice una mujer' }] },
      en: { t: 'Do you have any vegetarian options?', alt: [{ t: 'I\'m vegetarian' }] },
      fr: { t: 'Vous avez des options végétariennes ?', alt: [{ t: 'Je suis végétarien' }, { t: 'Je suis végétarienne', nota: 'si lo dice una mujer' }] },
      it: { t: 'Avete piatti vegetariani?', alt: [{ t: 'Sono vegetariano' }, { t: 'Sono vegetariana', nota: 'si lo dice una mujer' }] },
      de: { t: 'Haben Sie vegetarische Gerichte?', alt: [{ t: 'Ich bin Vegetarier' }, { t: 'Ich bin Vegetarierin', nota: 'si lo dice una mujer' }] },
      ja: { t: 'ベジタリアンの料理はありますか', lec: 'ベジタリアンのりょうりはありますか', rom: 'bejitarian no ryōri wa arimasu ka', nota: 'Ojo: un plato sin carne puede llevar dashi de pescado. Si eres estricto, aclara también que no comes pescado.', alt: [{ t: 'ベジタリアンです', rom: 'bejitarian desu' }] },
      ko: { t: '채식 메뉴 있어요?', rom: 'chaesik menyu isseoyo?', nota: 'Muchas sopas y salsas coreanas llevan carne, marisco o pescado aunque no se vea.', alt: [{ t: '저는 채식주의자예요', rom: 'jeoneun chaesikjuuijayeyo' }] },
      zh: { t: '有素食吗？', rom: 'yǒu sùshí ma?', nota: 'En un plato «de verduras» puede haber caldo o grasa animal. Para declararlo, lo natural es decir 吃素.', alt: [{ t: '我吃素', rom: 'wǒ chīsù' }] }
    },
    {
      id: 'tienen-menu-del-dia', nivel: 2,
      es: '¿Tienen menú del día?',
      en: { t: 'Do you have a set menu?', alt: [{ t: 'Do you have any lunch specials?', nota: 'Más natural en EE. UU. si buscas la oferta de mediodía.' }] },
      fr: 'Vous avez un menu du jour ?',
      it: 'Avete un menù del giorno?',
      de: { t: 'Haben Sie ein Tagesmenü?', alt: [{ t: 'Gibt es ein Mittagsmenü?', nota: 'Más habitual si preguntas a mediodía.' }] },
      ja: { t: '日替わりランチはありますか', lec: 'ひがわりランチはありますか', rom: 'higawari ranchi wa arimasu ka', nota: 'En carteles y menús busca también 日替わり定食 (higawari teishoku), el equivalente japonés del menú del día.' },
      ko: { t: '오늘의 메뉴 있어요?', rom: 'oneurui menyu isseoyo?', aprox: true, nota: 'No hay una tradición de menú cerrado de mediodía: suele ser un plato especial del día.' },
      zh: { t: '有套餐吗？', rom: 'yǒu tàocān ma?', aprox: true, nota: 'Lo habitual es preguntar por un 套餐 (menú cerrado o combo), no por un menú del día como en España.' }
    },
    {
      id: 'que-no-sea-muy-picante', nivel: 2,
      nota: 'Se dice al pedir, antes de que cocinen el plato.',
      es: 'Que no sea muy picante, por favor',
      en: 'Not too spicy, please',
      fr: { t: 'Pas trop piquant, s\'il vous plaît', nota: 'Piquant es lo que pica; épicé suele significar especiado. El adjetivo cambia si el plato es femenino.' },
      it: 'Non troppo piccante, per favore',
      de: 'Nicht zu scharf, bitte',
      ja: { t: 'あまり辛くしないでください', lec: 'あまりからくしないでください', rom: 'amari karaku shinaide kudasai', alt: [{ t: '辛さ控えめでお願いします', lec: 'からさひかえめでおねがいします', rom: 'karasa hikaeme de onegaishimasu', lit: 'con el picante moderado, por favor', nota: 'La fórmula típica de restaurante.' }] },
      ko: { t: '덜 맵게 해 주세요', rom: 'deol maepge hae juseyo', lit: 'hazlo menos picante', nota: 'Es la petición habitual cuando el picante se puede ajustar; la versión más literal es 너무 맵지 않게 해 주세요.' },
      zh: { t: '不要太辣', rom: 'bú yào tài là', alt: [{ t: '微辣', rom: 'wēi là', nota: '«Poco picante»: en muchos sitios se pide directamente este nivel.' }] }
    },
    {
      id: 'donde-estan-los-servicios', nivel: 1,
      nota: 'En EE. UU. se dice restroom (o bathroom): toilet suena a la taza del váter. En Japón (y a veces en Corea) el váter suele tener un panel de botones.',
      es: { t: '¿Dónde están los servicios?', alt: [{ t: '¿Dónde está el baño?' }] },
      en: { t: 'Where are the restrooms?', alt: [{ t: 'Where is the bathroom?' }, { t: 'Where are the toilets?', zona: 'Reino Unido' }] },
      fr: 'Où sont les toilettes ?',
      it: { t: 'Dov\'è il bagno?', nota: 'Lo natural en italiano es preguntar en singular por el bagno.' },
      de: 'Wo ist die Toilette?',
      ja: { t: 'お手洗いはどこですか', lec: 'おてあらいはどこですか', rom: 'otearai wa doko desu ka', lit: '¿dónde está el lavamanos?', alt: [{ t: 'トイレはどこですか', rom: 'toile wa doko desu ka', reg: 'neutro' }] },
      ko: { t: '화장실이 어디 있어요?', rom: 'hwajangsiri eodi isseoyo?', lit: '¿dónde está el cuarto de aseo?' },
      zh: { t: '洗手间在哪里？', rom: 'xǐshǒujiān zài nǎlǐ?', lit: '¿dónde está el lavamanos?', alt: [{ t: '厕所在哪里？', rom: 'cèsuǒ zài nǎlǐ?', nota: 'Más directa y algo menos elegante.' }] }
    },
    {
      id: 'lo-mismo-para-mi', nivel: 1, sentido: 'pidiendo lo mismo que tu acompañante',
      es: 'Lo mismo para mí',
      en: { t: 'The same for me, please', alt: [{ t: "I'll have the same" }] },
      fr: { t: 'La même chose pour moi', alt: [{ t: 'Pareil pour moi', reg: 'informal' }] },
      it: { t: 'Per me lo stesso', alt: [{ t: 'Anch\'io uguale', reg: 'informal' }] },
      de: { t: 'Für mich das Gleiche', alt: [{ t: 'Ich nehme das Gleiche' }] },
      ja: { t: '同じものをください', lec: 'おなじものをください', rom: 'onaji mono o kudasai', lit: 'deme la misma cosa' },
      ko: { t: '저도 같은 걸로 주세요', rom: 'jeodo gateun geollo juseyo', lit: 'yo también, deme lo mismo' },
      zh: { t: '我要一样的', rom: 'wǒ yào yíyàng de', lit: 'quiero lo mismo' }
    },
    {
      id: 'sin-hielo', nivel: 2,
      nota: 'En EE. UU. el agua y los refrescos llegan llenos de hielo si no dices nada. En China el agua se sirve caliente o tibia: el hielo no es la costumbre.',
      es: 'Sin hielo, por favor',
      en: 'No ice, please',
      fr: 'Sans glaçons, s\'il vous plaît',
      it: 'Senza ghiaccio, per favore',
      de: 'Ohne Eis, bitte',
      ja: { t: '氷なしでお願いします', lec: 'こおりなしでおねがいします', rom: 'kōri nashi de onegaishimasu', lit: 'sin hielo, por favor' },
      ko: { t: '얼음 빼 주세요', rom: 'eoreum ppae juseyo', lit: 'quíteme el hielo, por favor' },
      zh: { t: '不要冰', rom: 'bú yào bīng', lit: 'no quiero hielo', alt: [{ t: '去冰', rom: 'qù bīng', lit: 'hielo quitado', nota: 'La palabra de las tiendas de bebidas y té.' }] }
    },
    {
      id: 'sin-ingrediente', nivel: 2, tipo: 'patron', sentido: 'pedir algo sin un ingrediente',
      nota: 'El comodín de las dietas y las manías: sirve para el plato y para la bebida.',
      es: 'Sin ___, por favor',
      en: { t: 'No ___, please', nota: 'Mucho más natural que without al pedir.' },
      fr: 'Sans ___, s\'il vous plaît',
      it: 'Senza ___, per favore',
      de: 'Ohne ___, bitte',
      ja: { t: '___抜きでお願いします', lec: '___ぬきでおねがいします', rom: '___ nuki de onegaishimasu', lit: 'dejándolo fuera, por favor', nota: '抜き (nuki) es la palabra de restaurante para quitar un ingrediente; なし (nashi) suena mejor con bebidas y extras.' },
      ko: { t: '___ 빼고 주세요', rom: '___ ppaego juseyo', lit: 'quitándolo, deme' },
      zh: { t: '不要___', rom: 'bú yào ___', lit: 'no quiero ___' },
      ejemplos: [
        {
          es: 'Sin cebolla, por favor', en: 'No onions, please', fr: 'Sans oignons, s\'il vous plaît', it: 'Senza cipolla, per favore', de: 'Ohne Zwiebeln, bitte',
          ja: { t: '玉ねぎ抜きでお願いします', lec: 'たまねぎぬきでおねがいします', rom: 'tamanegi nuki de onegaishimasu' },
          ko: { t: '양파 빼고 주세요', rom: 'yangpa ppaego juseyo' },
          zh: { t: '不要洋葱', rom: 'bú yào yángcōng' }
        },
        {
          es: 'Sin azúcar, por favor', en: 'No sugar, please', fr: 'Sans sucre, s\'il vous plaît', it: 'Senza zucchero, per favore', de: 'Ohne Zucker, bitte',
          ja: { t: '砂糖なしでお願いします', lec: 'さとうなしでおねがいします', rom: 'satō nashi de onegaishimasu' },
          ko: { t: '설탕 빼고 주세요', rom: 'seoltang ppaego juseyo' },
          zh: { t: '不要糖', rom: 'bú yào táng' }
        }
      ]
    },
    {
      id: 'para-compartir', nivel: 2, sentido: 'avisando de que los platos son para compartir',
      nota: 'En Japón, Corea y China compartir platos es lo normal: casi no hace falta avisar. En España también es muy habitual pedir raciones «al centro» para compartir.',
      es: 'Para compartir, por favor',
      en: { t: 'We\'re going to share', alt: [{ t: 'To share, please', nota: 'Si pides un solo plato para dos.' }] },
      fr: { t: 'C\'est pour partager', alt: [{ t: 'On va partager', reg: 'informal' }] },
      it: 'Da condividere, per favore',
      de: 'Zum Teilen, bitte',
      ja: { t: 'みんなで取り分けます', lec: 'みんなでとりわけます', rom: 'minna de toriwakemasu', lit: 'lo repartiremos entre todos', aprox: true, nota: 'Compartir es la costumbre; si necesitas platos pequeños para servirte, pide 取り皿 (torizara).' },
      ko: { t: '같이 나눠 먹을게요', rom: 'gachi nanwo meogeulgeyo', lit: 'lo comeremos repartiendo juntos', aprox: true, nota: 'En Corea los platos se ponen al centro por defecto.' },
      zh: { t: '大家一起吃', rom: 'dàjiā yìqǐ chī', lit: 'comemos todos juntos', aprox: true, nota: 'En China todo se pide al centro y se comparte: avisar es casi innecesario.' }
    },
    {
      id: 'que-es-esto', nivel: 1, sentido: 'señalando la carta para preguntar qué lleva el plato',
      nota: 'El mejor amigo del comensal con carta en idioma desconocido: señala y pregunta.',
      es: '¿Qué es esto?',
      en: 'What\'s this?',
      fr: 'Qu\'est-ce que c\'est ?',
      it: 'Cos\'è questo?',
      de: 'Was ist das?',
      ja: { t: 'これは何ですか', lec: 'これはなんですか', rom: 'kore wa nan desu ka' },
      ko: { t: '이게 뭐예요?', rom: 'ige mwoyeyo?', lit: '¿esto qué es?' },
      zh: { t: '这是什么？', rom: 'zhè shì shénme?' }
    },
    {
      id: 'esta-frio', nivel: 2, sentido: 'queja: la comida llegó fría',
      nota: 'Dilo enseguida y con educación: en casi todas partes lo vuelven a calentar o lo cambian sin problema.',
      es: 'Está frío',
      en: 'It\'s cold',
      fr: 'C\'est froid',
      it: 'È freddo',
      de: 'Das ist kalt',
      ja: { t: '冷めています', lec: 'さめています', rom: 'samete imasu', lit: 'se ha enfriado', nota: '冷める es exactamente la comida caliente que se ha enfriado: más preciso que 冷たい (frío de por sí).' },
      ko: { t: '식었어요', rom: 'sigeosseoyo', lit: 'se ha enfriado' },
      zh: { t: '菜凉了', rom: 'cài liáng le', lit: 'el plato se ha enfriado', nota: '凉了 (liáng le) indica que el plato se ha enfriado: en un plato que debía llegar caliente es una queja clara.' }
    },
    {
      id: 'quiero-reservar-una-mesa', nivel: 2,
      es: { t: 'Querría reservar una mesa', alt: [{ t: 'Quiero reservar una mesa' }] },
      en: 'I\'d like to book a table',
      fr: 'Je voudrais réserver une table',
      it: 'Vorrei prenotare un tavolo',
      de: 'Ich möchte einen Tisch reservieren',
      ja: { t: '席を予約したいです', lec: 'せきをよやくしたいです', rom: 'seki o yoyaku shitai desu', lit: 'quiero reservar un sitio', nota: 'Al teléfono suele encadenarse: 予約したいのですが (yoyaku shitai no desu ga), con el final abierto que suaviza.' },
      ko: { t: '테이블을 예약하고 싶어요', rom: 'teibeureul yeyakago sipeoyo', alt: [{ t: '예약할 수 있을까요', rom: 'yeyakal su isseulkkayo', lit: '¿sería posible reservar?', nota: 'Más suave.' }] },
      zh: { t: '我想订位子', rom: 'wǒ xiǎng dìng wèizi', lit: 'quiero reservar sitio', nota: 'En China se reserva mucho por teléfono o por las apps de mensajería y de reservas.' }
    }
  ]
});
