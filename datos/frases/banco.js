/* Frases · Banco y cambio de moneda */
LINGO.tema('banco', {
  claves: {
    ja: 'Japón todavía usa mucho efectivo: muchos templos, mercados y restaurantes pequeños no aceptan tarjeta. Los cajeros de los konbini (tiendas abiertas 24 h) suelen aceptar tarjetas extranjeras.',
    ko: 'En Corea casi todo se paga con tarjeta, incluso en muchos mercados. Para sacar dinero busca cajeros con la etiqueta Global ATM.',
    zh: 'En China casi todo se paga con el móvil escaneando un código QR: configura una app de pago antes de viajar. El efectivo se acepta, pero cada vez se usa menos.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'quiero-cambiar-dinero', nivel: 1,
      es: 'Quiero cambiar dinero',
      en: 'I\'d like to exchange some money',
      fr: 'Je voudrais changer de l\'argent',
      it: 'Vorrei cambiare dei soldi',
      de: { t: 'Ich möchte Geld wechseln', nota: 'Wechseln es cambiar moneda; umtauschen es cambiar una cosa por otra.' },
      ja: { t: '両替したいのですが', lec: 'りょうがえしたいのですが', rom: 'ryōgae shitai no desu ga', lit: 'quiero cambiar, pero…', nota: 'Terminar en が suaviza la petición: la dejas en el aire a propósito.' },
      ko: { t: '환전하고 싶어요', rom: 'hwanjeonhago sipeoyo', lit: 'quiero hacer cambio', nota: '환전 es el cambio de moneda; en las estaciones y aeropuertos hay casas de cambio (환전소).' },
      zh: { t: '我想换钱', rom: 'wǒ xiǎng huàn qián', nota: 'Cada vez menos necesario: con el pago móvil se usa poco el efectivo.' }
    },
    {
      id: 'a-cuanto-esta-el-cambio', nivel: 1,
      es: '¿A cuánto está el cambio?',
      en: 'What\'s the exchange rate?',
      fr: 'Quel est le taux de change ?',
      it: 'A quanto è il cambio?',
      de: 'Wie ist der Wechselkurs?',
      ja: { t: 'レートはいくらですか', rom: 'rēto wa ikura desu ka', lit: '¿el tipo es cuánto?' },
      ko: { t: '환율이 어떻게 돼요?', rom: 'hwanyuri eotteoke dwaeyo?', lit: '¿el tipo de cambio cómo está?' },
      zh: { t: '汇率是多少？', rom: 'huìlǜ shì duōshao?' }
    },
    {
      id: 'que-comision-tiene', nivel: 1,
      es: '¿Qué comisión tiene?',
      en: 'How much is the commission?',
      fr: { t: 'Quelle est la commission ?', alt: [{ t: 'Vous prenez combien de commission ?' }] },
      it: 'Qual è la commissione?',
      de: { t: 'Wie hoch ist die Gebühr?', nota: 'La comisión bancaria es die Gebühr; Kommission suena a comisión de ventas.' },
      ja: { t: '手数料はいくらですか', lec: 'てすうりょうはいくらですか', rom: 'tesūryō wa ikura desu ka', lit: '¿la tarifa de gestión es cuánto?' },
      ko: { t: '수수료가 얼마예요?', rom: 'susuryoga eolmayeyo?' },
      zh: { t: '手续费是多少？', rom: 'shǒuxùfèi shì duōshao?', lit: '¿la tarifa de gestión es cuánto?' }
    },
    { ref: 'donde-hay-un-cajero' },
    {
      id: 'cajero-se-quedo-tarjeta', nivel: 2,
      nota: 'Curiosamente, la metáfora de tragarse (o comerse) la tarjeta es casi universal: inglés, francés, italiano, japonés, coreano y chino la comparten.',
      es: 'El cajero se ha quedado mi tarjeta',
      en: { t: 'The ATM swallowed my card', lit: 'el cajero se tragó mi tarjeta', alt: [{ t: 'The ATM kept my card' }] },
      fr: { t: 'Le distributeur a avalé ma carte', lit: 'el cajero se tragó mi tarjeta' },
      it: 'Il bancomat ha inghiottito la mia carta',
      de: { t: 'Der Geldautomat hat meine Karte eingezogen', lit: 'el cajero ha incautado mi tarjeta', nota: 'Einziehen es el verbo técnico; los alemanes no dicen que se la "traga".' },
      ja: { t: 'カードがATMに飲み込まれました', lec: 'カードがATMにのみこまれました', rom: 'kādo ga ē-tī-emu ni nomikomaremashita', lit: 'la tarjeta fue tragada por el cajero', nota: '飲み込む es tragar: la misma metáfora, en pasiva.' },
      ko: { t: '현금인출기가 제 카드를 먹었어요', rom: 'hyeongeuminchulgiga je kadeureul meogeosseoyo', lit: 'el cajero se comió mi tarjeta', nota: 'Al hablar se dice que el cajero se la «come» (먹다).' },
      zh: { t: '取款机把我的卡吞了', rom: 'qǔkuǎnjī bǎ wǒ de kǎ tūn le', lit: 'el cajero tragó mi tarjeta', nota: 'La construcción 把 (bǎ) pone el objeto delante del verbo: es la estructura china para "hacer algo a algo".' }
    },
    {
      id: 'puedo-pagar-en-euros', nivel: 2,
      es: { t: '¿Puedo pagar en euros?', alt: [{ t: '¿Puedo pagar en dólares?' }] },
      en: { t: 'Can I pay in euros?', alt: [{ t: 'Can I pay in dollars?' }] },
      fr: 'Je peux payer en euros ?',
      it: 'Posso pagare in euro?',
      de: 'Kann ich in Euro zahlen?',
      ja: { t: 'ユーロで払えますか', lec: 'ユーロではらえますか', rom: 'yūro de haraemasu ka', nota: 'La respuesta será casi siempre que no: en Japón se paga en yenes, y muchas veces solo en efectivo.' },
      ko: { t: '유로로 돼요?', rom: 'yuroro dwaeyo?', lit: '¿vale con euros?', alt: [{ t: '달러로 돼요?', rom: 'dalleoro dwaeyo?', nota: 'El dólar tiene algo más de aceptación en zonas turísticas.' }] },
      zh: { t: '收欧元吗？', rom: 'shōu ōuyuán ma?', lit: '¿reciben euros?', nota: 'El chino pregunta si la aceptan, no si puedes pagar. La respuesta habitual: solo yuanes (o el móvil).' }
    },
    {
      id: 'quiero-sacar-dinero', nivel: 2,
      es: 'Quiero sacar dinero',
      en: 'I\'d like to withdraw some money',
      fr: 'Je voudrais retirer de l\'argent',
      it: { t: 'Vorrei prelevare dei soldi', nota: 'Prelevare es el verbo del cajero; ritirare también se oye.' },
      de: { t: 'Ich möchte Geld abheben', nota: 'Abheben es el verbo del cajero en Alemania.' },
      ja: { t: 'お金をおろしたいです', lec: 'おかねをおろしたいです', rom: 'okane o oroshitai desu', nota: 'El verbo cotidiano es おろす ("bajar" el dinero); 引き出す es el formal del banco.', alt: [{ t: 'お金を引き出したいです', lec: 'おかねをひきだしたいです', rom: 'okane o hikidashitai desu', nota: 'más formal, de ventanilla' }] },
      ko: { t: '돈을 찾고 싶어요', rom: 'doneul chatgo sipeoyo', lit: 'quiero buscar dinero', nota: '찾다 ("buscar/recoger") es el verbo cotidiano del cajero, no 인출하다, que es el formal del banco.' },
      zh: { t: '我想取钱', rom: 'wǒ xiǎng qǔ qián', lit: 'quiero recoger dinero' }
    },
    {
      id: 'no-funciona-mi-tarjeta', nivel: 2,
      es: 'No funciona mi tarjeta',
      en: 'My card isn\'t working',
      fr: { t: 'Ma carte ne marche pas', lit: 'mi tarjeta no anda' },
      it: 'La mia carta non funziona',
      de: 'Meine Karte funktioniert nicht',
      ja: { t: 'カードが使えません', lec: 'カードがつかえません', rom: 'kādo ga tsukaemasen', lit: 'la tarjeta no se puede usar', nota: 'En Japón algunos lectores antiguos rechazan tarjetas extranjeras: prueba otro cajero o el del konbini.' },
      ko: { t: '카드가 안 돼요', rom: 'kadeuga an dwaeyo', lit: 'la tarjeta no va' },
      zh: { t: '我的卡用不了', rom: 'wǒ de kǎ yòngbuliǎo', lit: 'mi tarjeta no se puede usar', nota: '用不了 (no se puede usar) es el patrón verbo+不了 para "es imposible hacerlo".' }
    }
  ]
});
