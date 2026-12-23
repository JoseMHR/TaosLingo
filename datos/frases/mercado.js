/* Frases · Mercado, supermercado y tienda de barrio */
LINGO.tema('mercado', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    de: 'En Alemania no se regatea: ni en mercados semanales ni en tiendas. Solo en mercadillos (Flohmarkt) tiene sentido negociar.',
    ja: 'En Japón casi no se regatea: los precios son fijos y pedir rebaja incomoda (salvo excepciones como mercadillos o algunas tiendas de electrónica). En cambio probar (試食, shishoku) suele ser bienvenido y hasta ofrecido.',
    ko: 'En los mercados tradicionales (시장, sijang) se espera algo de regateo, y muchas veces el vendedor añade 덤 (deom): un poco más de regalo.',
    zh: 'En los mercados chinos el regateo es lo esperado —la primera cifra puede ser el doble—; en tiendas y centros comerciales, jamás. Las bolsas de plástico se pagan.'
  },
  items: [
    {
      id: 'medio-kilo', nivel: 1,
      nota: 'Ojo con las medidas: en Corea la carne se vende tradicionalmente por 근 (geun, 600 g) y en China por 斤 (jīn, 500 g exactos, o sea medio kilo).',
      es: '¿Me pone medio kilo de ___?',
      en: 'Can I have half a kilo of ___?',
      fr: { t: 'Un demi-kilo de ___, s\'il vous plaît', nota: 'En el mercado se pide directamente, sin frase de cortesía delante.', alt: [{ t: 'Vous me mettez un demi-kilo de ___ ?' }] },
      it: 'Mi dà mezzo chilo di ___?',
      de: { t: 'Ein halbes Kilo ___, bitte', nota: 'Sin "de": ein halbes Kilo Äpfel. Así se pide en el mercado alemán.' },
      ja: { t: '___を半キロください', lec: '___をはんキロください', rom: '___ o han-kiro kudasai', nota: '半キロ (han-kiro) es medio kilo; en la práctica mucha fruta se vende por pieza.' },
      ko: { t: '___ 반 킬로 주세요', rom: '___ ban killo juseyo', lit: '___ medio kilo, por favor', nota: 'En la carnicería se usa 근 (geun, 600 g): 한 근 주세요.' },
      zh: { t: '我要一斤___', rom: 'wǒ yào yìjīn ___', lit: 'quiero un jin de ___', nota: 'El 斤 (jīn) son 500 g exactos: medio kilo. 一 aquí suena yì delante de primer tono.' }
    },
    {
      id: 'me-da-una-bolsa', nivel: 1,
      nota: 'Las bolsas de plástico se pagan en muchos países (Japón desde 2020, Corea, China, Alemania): no extrañe que le cobren unos céntimos.',
      es: '¿Me da una bolsa, por favor?',
      en: 'Can I have a bag, please?',
      fr: { t: 'Un sac, s\'il vous plaît', alt: [{ t: 'Vous avez un sac ?' }] },
      it: { t: 'Mi dà una busta, per favore?', nota: 'La bolsa de la compra es una busta; il sacchetto es la bolsita pequeña.' },
      de: { t: 'Kann ich eine Tüte haben?', nota: 'Die Tüte es la bolsa de plástico o papel; der Beutel, la de tela o reutilizable.' },
      ja: { t: '袋をもらえますか', lec: 'ふくろをもらえますか', rom: 'fukuro o moraemasu ka', lit: '¿puedo recibir una bolsa?', nota: 'En el konbini te preguntarán 袋はいりますか (¿necesita bolsa?): cuesta unos yenes.' },
      ko: { t: '봉투 주세요', rom: 'bongtu juseyo', nota: 'Las bolsas de supermercado son de pago; muchos coreanos llevan la suya.', alt: [{ t: '봉지 주세요', rom: 'bongji juseyo', nota: 'la bolsita de plástico, típica del mercado' }] },
      zh: { t: '请给我一个袋子', rom: 'qǐng gěi wǒ yíge dàizi', lit: 'por favor, deme una bolsa', nota: 'De pago por ley en supermercados; en mercados pequeños a veces las regalan.' }
    },
    {
      id: 'no-necesito-bolsa', nivel: 1,
      es: 'No necesito bolsa, gracias',
      en: 'I don\'t need a bag, thanks',
      fr: { t: 'Je n\'ai pas besoin de sac, merci', alt: [{ t: 'Pas besoin de sac, merci', reg: 'informal' }] },
      it: { t: 'Niente busta, grazie', nota: 'La versión rápida y natural de caja.', alt: [{ t: 'Non ho bisogno della busta, grazie' }] },
      de: 'Ich brauche keine Tüte, danke',
      ja: { t: '袋はいりません', lec: 'ふくろはいりません', rom: 'fukuro wa irimasen', lit: 'bolsa no necesito', alt: [{ t: '結構です', lec: 'けっこうです', rom: 'kekkō desu', nota: 'Trampa famosa: aquí es "no, gracias", pero también puede significar "está bien".' }] },
      ko: { t: '봉투 필요 없어요', rom: 'bongtu piryo eopseoyo', lit: 'bolsa necesidad no hay' },
      zh: { t: '我不要袋子', rom: 'wǒ bú yào dàizi', lit: 'no quiero bolsa', alt: [{ t: '不用袋子', rom: 'bú yòng dàizi', lit: 'no hace falta bolsa' }] }
    },
    {
      id: 'esta-fresco', nivel: 1,
      es: '¿Está fresco?',
      en: 'Is it fresh?',
      fr: { t: 'C\'est frais ?', nota: 'Fraîche si es femenino (le poisson es masculino; la viande, femenino).' },
      it: 'È fresco?',
      de: 'Ist das frisch?',
      ja: { t: '新鮮ですか', lec: 'しんせんですか', rom: 'shinsen desu ka' },
      ko: { t: '신선해요?', rom: 'sinseonhaeyo?', alt: [{ t: '싱싱해요?', rom: 'singsinghaeyo?', nota: 'Para pescado y verdura: "recién cogido".' }] },
      zh: { t: '新鲜吗？', rom: 'xīnxiān ma?' }
    },
    {
      id: 'me-hace-un-descuento', nivel: 1, sentido: 'regatear',
      nota: 'En China regatear es lo esperado en mercados (no en tiendas); en Japón casi no se hace; en Corea solo en mercados tradicionales (시장); en Alemania no se regatea.',
      es: { t: '¿Me hace un descuento?', alt: [{ t: '¿Es lo menos?' }] },
      en: { t: 'Can you give me a discount?', alt: [{ t: 'Is that your best price?', nota: 'La forma anglosajona de regatear.' }] },
      fr: { t: 'Vous me faites un prix ?', lit: '¿me hace un precio?', nota: 'La forma francesa del regateo, solo en mercados y brocantes.' },
      it: { t: 'Mi fa uno sconto?', alt: [{ t: 'Mi fa un prezzo?', nota: 'En mercados y mercadillos.' }] },
      de: { t: 'Können Sie mir einen Rabatt geben?', nota: 'En Alemania no se regatea; solo tiene sentido en el Flohmarkt (mercadillo).', alt: [{ t: 'Geht da noch was am Preis?', reg: 'informal', nota: 'Lo que se oye en el Flohmarkt.' }] },
      ja: { t: 'まけてもらえますか', rom: 'makete moraemasu ka', lit: '¿puede rebajármelo?', nota: 'Existe la palabra (まける), pero usarla suele incomodar: en Japón los precios son fijos casi siempre, también en los mercados.' },
      ko: { t: '깎아 주세요', rom: 'kkakka juseyo', lit: 'rebájemelo, por favor', nota: 'Solo en mercados tradicionales; en tiendas de precio fijo no se usa.' },
      zh: { t: '能便宜一点吗？', rom: 'néng piányi yìdiǎn ma?', lit: '¿puede ser un poco más barato?', nota: 'La frase clave del regateo en mercados; en tiendas, nunca.' }
    },
    { ref: 'que-es-esto' },
    {
      id: 'me-lo-puede-envolver', nivel: 2,
      es: '¿Me lo puede envolver?',
      en: 'Can you wrap it for me?',
      fr: 'Vous pouvez me l\'emballer ?',
      it: { t: 'Me lo può incartare?', nota: 'Incartare es envolver con papel; para regalo: fare un pacchetto.' },
      de: 'Können Sie es mir einpacken?',
      ja: { t: '包んでもらえますか', lec: 'つつんでもらえますか', rom: 'tsutsunde moraemasu ka', nota: 'El envoltorio en Japón es casi un arte; en grandes almacenes lo envuelven ellos sin preguntar.' },
      ko: { t: '포장해 주세요', rom: 'pojanghae juseyo', nota: 'Trampa útil: 포장 también es "para llevar" al pedir comida.' },
      zh: { t: '可以帮我包一下吗？', rom: 'kěyǐ bāng wǒ bāo yíxià ma?' }
    },
    {
      id: 'se-puede-probar', nivel: 2, sentido: 'comida, en el puesto',
      ver: ['puedo-probarlo'],
      es: { t: '¿Se puede probar?', alt: [{ t: 'Quiero probarlo' }] },
      en: { t: 'Can I try it?', alt: [{ t: 'Can I have a taste?' }] },
      fr: 'On peut goûter ?',
      it: 'Si può assaggiare?',
      de: { t: 'Kann ich mal probieren?', nota: 'En mercados alemanes es normal probar el queso o la salchicha antes de comprar.' },
      ja: { t: '試食してもいいですか', lec: 'ししょくしてもいいですか', rom: 'shishoku shite mo ii desu ka', nota: 'La degustación (試食) es institución en Japón: aceptarla no obliga a comprar.' },
      ko: { t: '먹어 봐도 돼요?', rom: 'meogeo bwado dwaeyo?', lit: '¿si como probando, se puede?' },
      zh: { t: '可以尝尝吗？', rom: 'kěyǐ chángchang ma?' }
    },
    {
      id: 'cuanto-vale-el-kilo', nivel: 2,
      es: '¿Cuánto vale el kilo?',
      en: 'How much is it per kilo?',
      fr: 'C\'est combien le kilo ?',
      it: { t: 'Quanto viene al chilo?', lit: '¿cuánto sale al kilo?' },
      de: 'Was kostet das Kilo?',
      ja: { t: '一キロいくらですか', lec: 'いちキロいくらですか', rom: 'ichi-kiro ikura desu ka', nota: 'Mucha fruta se vende por pieza o por cesta, no por peso.' },
      ko: { t: '한 킬로에 얼마예요?', rom: 'han killoe eolmayeyo?', nota: 'Para la carne pregunta por 근 (geun): 한 근에 얼마예요?' },
      zh: { t: '多少钱一斤？', rom: 'duōshao qián yìjīn?', lit: '¿cuánto dinero el jin?', nota: 'En China se pregunta casi siempre por el 斤 (500 g), no por el kilo (公斤).' }
    },
    {
      id: 'demasiado-caro', nivel: 2,
      ver: ['es-muy-caro'],
      es: 'Demasiado caro',
      en: 'Too expensive',
      fr: 'C\'est trop cher',
      it: 'È troppo caro',
      de: 'Das ist zu teuer',
      ja: { t: '高すぎます', lec: 'たかすぎます', rom: 'takasugimasu', nota: 'Correcto pero directo; en Japón mejor el suavizado ちょっと高いですね para no ofender.' },
      ko: { t: '너무 비싸요', rom: 'neomu bissayo', lit: 'es demasiado caro', nota: 'En el mercado es el preludio natural del regateo.' },
      zh: { t: '太贵了', rom: 'tài guì le', lit: 'demasiado caro', nota: 'El primer movimiento del regateo chino: decirlo y empezar a alejarse.' }
    },
    { ref: 'me-lo-llevo' },
    { ref: 'solo-estoy-mirando' }
  ]
});
