/* Frases · Compras y dinero */
LINGO.tema('compras', {
  claves: {
    de: 'Alemania sigue siendo un país de efectivo: pregunta siempre antes si aceptan tarjeta, sobre todo en cafeterías y tiendas pequeñas.',
    ja: 'No se regatea y el dependiente te tratará con extrema cortesía. El efectivo sigue pesando mucho: algunas tiendas pequeñas no aceptan tarjeta.',
    ko: 'En las tiendas el precio es fijo, pero en los mercados tradicionales se espera un poco de regateo: prueba con 깎아 주세요 (kkakka juseyo, "hágame un descuento").',
    zh: 'En las ciudades casi nadie usa ya efectivo ni tarjeta: todo se paga con el móvil escaneando un código QR. El regateo es lo normal en los mercados, nunca en centros comerciales.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'cuanto-cuesta', nivel: 1,
      es: '¿Cuánto cuesta?',
      en: { t: 'How much is it?', alt: [{ t: 'How much does it cost?' }] },
      fr: { t: 'C\'est combien ?', alt: [{ t: 'Ça coûte combien ?' }] },
      it: 'Quanto costa?',
      de: { t: 'Wie viel kostet das?', pron: 'vi fíl kóstet das', alt: [{ t: 'Was kostet das?' }] },
      ja: { t: 'いくらですか', rom: 'ikura desu ka', nota: 'Preguntar el precio está bien; regatear, jamás.' },
      ko: { t: '얼마예요?', rom: 'eolmayeyo?', nota: 'En mercados puede ir seguida de un intento de rebaja; en tiendas el precio es fijo.' },
      zh: { t: '多少钱？', rom: 'duōshao qián?', lit: '¿cuánto dinero?', nota: 'En mercados y puestos turísticos el primer precio suele estar inflado: regatear es lo esperado.' }
    },
    {
      id: 'cuanto-es-en-total', nivel: 1,
      es: '¿Cuánto es en total?',
      en: 'How much is it in total?',
      fr: 'Ça fait combien en tout ?',
      it: 'Quanto è in totale?',
      de: 'Wie viel ist das insgesamt?',
      ja: { t: '全部でいくらですか', lec: 'ぜんぶでいくらですか', rom: 'zenbu de ikura desu ka', lit: '¿todo junto cuánto es?' },
      ko: { t: '다 합쳐서 얼마예요?', rom: 'da hapchyeoseo eolmayeyo?', lit: '¿todo sumado cuánto es?' },
      zh: { t: '一共多少钱？', rom: 'yígòng duōshao qián?', lit: '¿en total cuánto dinero?' }
    },
    {
      id: 'es-muy-caro', nivel: 1,
      es: 'Es muy caro',
      en: 'It\'s very expensive',
      fr: 'C\'est très cher',
      it: 'È molto caro',
      de: 'Das ist sehr teuer',
      ja: { t: 'ちょっと高いですね', lec: 'ちょっとたかいですね', rom: 'chotto takai desu ne', lit: 'es un poco caro, ¿no?', nota: 'El ちょっと (chotto, "un poco") y el ね (ne) final suavizan la frase: decir solo «es caro» sonaría brusco.' },
      ko: { t: '너무 비싸요', rom: 'neomu bissayo', lit: 'es demasiado caro', alt: [{ t: '깎아 주세요', rom: 'kkakka juseyo', lit: 'rebájemelo, por favor', nota: 'Solo en mercados; en tiendas de precio fijo no se usa.' }] },
      zh: { t: '太贵了', rom: 'tài guì le', lit: 'demasiado caro', alt: [{ t: '能便宜一点吗？', rom: 'néng piányi yìdiǎn ma?', lit: '¿puede ser un poco más barato?', nota: 'La frase clave del regateo en mercados.' }] }
    },
    {
      id: 'tiene-algo-mas-barato', nivel: 2,
      es: '¿Tiene algo más barato?',
      en: 'Do you have anything cheaper?',
      fr: 'Vous avez quelque chose de moins cher ?',
      it: 'Ha qualcosa di più economico?',
      de: { t: 'Haben Sie etwas Günstigeres?', nota: 'günstig (asequible) suena más cortés que billig (barato, a veces de mala calidad).', alt: [{ t: 'Haben Sie etwas Billigeres?' }] },
      ja: { t: 'もっと安いのはありますか', lec: 'もっとやすいのはありますか', rom: 'motto yasui no wa arimasu ka' },
      ko: { t: '더 싼 거 있어요?', rom: 'deo ssan geo isseoyo?', lit: '¿hay algo más barato?' },
      zh: { t: '有便宜一点的吗？', rom: 'yǒu piányi yìdiǎn de ma?' }
    },
    {
      id: 'solo-estoy-mirando', nivel: 1,
      es: 'Solo estoy mirando, gracias',
      en: 'I\'m just looking, thanks',
      fr: 'Je regarde seulement, merci',
      it: 'Sto solo guardando, grazie',
      de: { t: 'Ich sehe mich nur um, danke', lit: 'solo miro a mi alrededor', alt: [{ t: 'Ich schaue nur, danke', nota: 'más corto, igual de común' }] },
      ja: { t: '見ているだけです', lec: 'みているだけです', rom: 'mite iru dake desu', nota: 'Al entrar te saludarán con un いらっしゃいませ (irasshaimase) gritado: no espera respuesta, sigue mirando tranquilo.' },
      ko: { t: '그냥 보고 있어요', rom: 'geunyang bogo isseoyo', lit: 'solo estoy mirando', alt: [{ t: '그냥 구경하는 거예요', rom: 'geunyang gugyeonghaneun geoyeyo', nota: 'solo estoy echando un vistazo; muy habitual' }] },
      zh: { t: '我随便看看', rom: 'wǒ suíbiàn kànkan', lit: 'miro sin compromiso', nota: 'Es LA frase estándar para quitarte de encima al dependiente.' }
    },
    {
      id: 'puedo-probarmelo', nivel: 1, sentido: 'ropa',
      es: { t: '¿Puedo probármelo?', nota: 'Cambia a "¿probármela?" si es femenino (la falda, la camisa).' },
      en: 'Can I try it on?',
      fr: 'Je peux l\'essayer ?',
      it: 'Posso provarlo?',
      de: 'Kann ich es anprobieren?',
      ja: { t: '試着できますか', lec: 'しちゃくできますか', rom: 'shichaku dekimasu ka', nota: 'En muchas tiendas te darán una capucha de tela para no manchar la ropa de maquillaje al probártela.', alt: [{ t: '試着してもいいですか', lec: 'しちゃくしてもいいですか', rom: 'shichaku shite mo ii desu ka' }] },
      ko: { t: '입어 봐도 돼요?', rom: 'ibeo bwado dwaeyo?', lit: '¿puedo probármelo poniéndomelo?' },
      zh: { t: '可以试穿吗？', rom: 'kěyǐ shìchuān ma?', lit: '¿se puede probar vistiendo?' }
    },
    {
      id: 'tiene-otra-talla', nivel: 1,
      es: '¿Tiene otra talla?',
      en: 'Do you have another size?',
      fr: 'Vous avez une autre taille ?',
      it: 'Ha un\'altra taglia?',
      de: 'Haben Sie eine andere Größe?',
      ja: { t: '他のサイズはありますか', lec: 'ほかのサイズはありますか', rom: 'hoka no saizu wa arimasu ka', nota: 'Las tallas japonesas son más pequeñas que las europeas: una M japonesa equivale más o menos a una S.' },
      ko: { t: '다른 사이즈 있어요?', rom: 'dareun saijeu isseoyo?', nota: 'En Corea abundan las tiendas de "talla única" (프리사이즈, peuri saijeu): no hay otra.' },
      zh: { t: '有别的尺码吗？', rom: 'yǒu bié de chǐmǎ ma?' }
    },
    {
      id: 'tiene-otro-color', nivel: 2,
      es: '¿Tiene otro color?',
      en: 'Do you have it in another color?',
      fr: 'Vous l\'avez dans une autre couleur ?',
      it: 'Lo ha in un altro colore?',
      de: 'Haben Sie das in einer anderen Farbe?',
      ja: { t: '他の色はありますか', lec: 'ほかのいろはありますか', rom: 'hoka no iro wa arimasu ka' },
      ko: { t: '다른 색 있어요?', rom: 'dareun saek isseoyo?' },
      zh: { t: '有别的颜色吗？', rom: 'yǒu bié de yánsè ma?' }
    },
    {
      id: 'me-lo-llevo', nivel: 1, sentido: 'decisión de compra',
      es: 'Me lo llevo',
      en: 'I\'ll take it',
      fr: 'Je le prends',
      it: 'Lo prendo',
      de: { t: 'Ich nehme es', nota: 'El pronombre concuerda con el género: ihn (masculino), sie (femenino), es (neutro).' },
      ja: { t: 'これにします', rom: 'kore ni shimasu', lit: 'me decido por esto', nota: 'Es la forma natural de comprar: no se dice "lo compro".' },
      ko: { t: '이걸로 할게요', rom: 'igeollo halgeyo', lit: 'lo haré con este' },
      zh: { t: '我买这个', rom: 'wǒ mǎi zhège', lit: 'compro este' }
    },
    {
      id: 'aceptan-tarjetas', nivel: 1,
      ver: ['puedo-pagar-con-tarjeta'],
      es: '¿Aceptan tarjetas?',
      en: 'Do you take cards?',
      fr: 'Vous prenez la carte ?',
      it: 'Accettate le carte?',
      de: { t: 'Nehmen Sie Karten?', nota: 'Pregunta siempre antes: Alemania sigue siendo un país de efectivo.' },
      ja: { t: 'カードは使えますか', lec: 'カードはつかえますか', rom: 'kādo wa tsukaemasu ka', nota: 'En tiendas pequeñas y mercados el efectivo sigue siendo el rey.' },
      ko: { t: '카드 돼요?', rom: 'kadeu dwaeyo?', lit: '¿vale con tarjeta?', nota: 'Casi todo el mundo paga con tarjeta o móvil; la pregunta apenas hace falta.' },
      zh: { t: '可以刷卡吗？', rom: 'kěyǐ shuākǎ ma?', lit: '¿se puede pasar tarjeta?', nota: 'Lo normal es pagar con el móvil escaneando un código QR; la tarjeta física no siempre se acepta.' }
    },
    {
      id: 'en-efectivo', nivel: 1, sentido: 'respuesta a "¿cómo paga?"',
      es: { t: 'En efectivo', alt: [{ t: 'Con tarjeta' }] },
      en: { t: 'In cash', alt: [{ t: 'By card' }] },
      fr: { t: 'En espèces', alt: [{ t: 'Par carte' }] },
      it: { t: 'In contanti', alt: [{ t: 'Con la carta' }] },
      de: { t: 'Bar', nota: 'bar significa «en efectivo»: bar bezahlen, pagar en efectivo. El efectivo es das Bargeld.', alt: [{ t: 'Mit Karte' }] },
      ja: { t: '現金で', lec: 'げんきんで', rom: 'genkin de', lit: 'con efectivo', alt: [{ t: 'カードで', rom: 'kādo de' }] },
      ko: { t: '현금이요', rom: 'hyeongeumiyo', alt: [{ t: '카드로요', rom: 'kadeuroyo' }] },
      zh: { t: '现金', rom: 'xiànjīn', nota: 'Hoy la respuesta más habitual es enseñar el móvil: el pago por QR lo domina todo.', alt: [{ t: '刷卡', rom: 'shuākǎ', lit: 'pasando tarjeta' }] }
    },
    {
      id: 'me-da-un-recibo', nivel: 1,
      es: '¿Me da un recibo?',
      en: 'Can I have a receipt?',
      fr: 'Un reçu, s\'il vous plaît',
      it: { t: 'Mi dà lo scontrino?', nota: 'El recibo de compra es "lo scontrino"; "la ricevuta" es más formal.' },
      de: { t: 'Kann ich eine Quittung haben?', alt: [{ t: 'Den Bon, bitte', nota: '"Der Bon" es el ticket de caja de toda la vida.' }] },
      ja: { t: 'レシートをください', rom: 'reshīto o kudasai', alt: [{ t: '領収書をお願いします', lec: 'りょうしゅうしょをおねがいします', rom: 'ryōshūsho o onegaishimasu', nota: 'El recibo formal con membrete, para gastos de empresa.' }] },
      ko: { t: '영수증 주세요', rom: 'yeongsujeung juseyo' },
      zh: { t: '请给我收据', rom: 'qǐng gěi wǒ shōujù', nota: 'Si necesitas una factura oficial para la empresa o un reembolso, pide 发票 (fāpiào): es un documento fiscal distinto.', alt: [{ t: '可以给我小票吗？', rom: 'kěyǐ gěi wǒ xiǎopiào ma?', nota: 'el tique de caja de una tienda' }] }
    },
    {
      id: 'puedo-devolverlo', nivel: 2,
      es: '¿Puedo devolverlo?',
      en: 'Can I return it?',
      fr: { t: 'Je peux le retourner ?', alt: [{ t: 'Je peux l\'échanger ?', nota: 'En Francia muchas tiendas ofrecen cambio o vale, no devolución del dinero.' }] },
      it: { t: 'Posso restituirlo?', alt: [{ t: 'Posso fare il reso?' }] },
      de: { t: 'Kann ich es zurückgeben?', alt: [{ t: 'Kann ich das umtauschen?', nota: '"Umtauschen" es cambiarlo por otra cosa.' }] },
      ja: { t: '返品できますか', lec: 'へんぴんできますか', rom: 'henpin dekimasu ka', nota: 'En Japón devolver algo por simple arrepentimiento no es lo habitual; guarda siempre el recibo.' },
      ko: { t: '환불할 수 있어요?', rom: 'hwanbulhal su isseoyo?', lit: '¿se puede reembolsar?', alt: [{ t: '교환해 주세요', rom: 'gyohwanhae juseyo', nota: 'Para cambiarlo por otra talla o color.' }] },
      zh: { t: '可以退货吗？', rom: 'kěyǐ tuìhuò ma?', lit: '¿se puede devolver la mercancía?' }
    },
    {
      id: 'donde-hay-un-cajero', nivel: 1,
      es: '¿Dónde hay un cajero?',
      en: 'Is there an ATM near here?',
      fr: { t: 'Il y a un distributeur près d\'ici ?', nota: 'El cajero automático es "un distributeur" (de billets).' },
      it: 'Dove c\'è un bancomat?',
      de: 'Wo ist ein Geldautomat?',
      ja: { t: 'ATMはどこですか', rom: 'ē-tī-emu wa doko desu ka', nota: 'Los cajeros de las tiendas de conveniencia (konbini), abiertas 24 h, aceptan tarjetas extranjeras.' },
      ko: { t: '현금인출기가 어디 있어요?', rom: 'hyeongeuminchulgiga eodi isseoyo?', lit: '¿dónde hay una máquina de sacar efectivo?', nota: 'Hay cajeros en bancos y en las tiendas de conveniencia.', alt: [{ t: 'ATM 어디 있어요?', rom: 'eitiem eodi isseoyo?', nota: 'lo más oído en la calle; ATM se lee 에이티엠' }] },
      zh: { t: '取款机在哪里？', rom: 'qǔkuǎnjī zài nǎlǐ?', nota: 'Con el pago móvil tan extendido, los cajeros se usan cada vez menos.' }
    },
    {
      id: 'a-que-hora-abren', nivel: 1,
      es: '¿A qué hora abren?',
      en: 'What time do you open?',
      fr: 'Vous ouvrez à quelle heure ?',
      it: 'A che ora aprite?',
      de: 'Um wie viel Uhr öffnen Sie?',
      ja: { t: '何時に開きますか', lec: 'なんじにあきますか', rom: 'nanji ni akimasu ka' },
      ko: { t: '몇 시에 열어요?', rom: 'myeot sie yeoreoyo?' },
      zh: { t: '几点开门？', rom: 'jǐ diǎn kāimén?', lit: '¿a qué hora abre la puerta?' }
    },
    {
      id: 'a-que-hora-cierran', nivel: 1,
      es: '¿A qué hora cierran?',
      en: 'What time do you close?',
      fr: 'Vous fermez à quelle heure ?',
      it: 'A che ora chiudete?',
      de: 'Um wie viel Uhr schließen Sie?',
      ja: { t: '何時に閉まりますか', lec: 'なんじにしまりますか', rom: 'nanji ni shimarimasu ka' },
      ko: { t: '몇 시에 닫아요?', rom: 'myeot sie dadayo?' },
      zh: { t: '几点关门？', rom: 'jǐ diǎn guānmén?', lit: '¿a qué hora cierra la puerta?' }
    },
    {
      id: 'esta-abierto', nivel: 1,
      es: '¿Está abierto?',
      en: 'Is it open?',
      fr: 'C\'est ouvert ?',
      it: 'È aperto?',
      de: { t: 'Haben Sie geöffnet?', lit: '¿tienen abierto?' },
      ja: { t: '開いていますか', lec: 'あいていますか', rom: 'aite imasu ka', nota: 'Los carteles de las puertas dicen 営業中 (eigyōchū, abierto) y 準備中 (junbichū, en preparación = cerrado).' },
      ko: { t: '문 열었어요?', rom: 'mun yeoreosseoyo?', lit: '¿han abierto la puerta?' },
      zh: { t: '开门了吗？', rom: 'kāimén le ma?', lit: '¿ya abrió la puerta?' }
    },
    {
      id: 'hay-rebajas', nivel: 2,
      nota: 'En Francia e Italia las rebajas tienen fechas oficiales; en muchos otros países dependen de cada tienda.',
      es: { t: '¿Hay rebajas?', alt: [{ t: '¿Cuándo empiezan las rebajas?' }] },
      en: { t: 'Do you have anything on sale?', nota: 'En EE. UU. las rebajas no tienen fechas nacionales: cada tienda pone las suyas.', alt: [{ t: 'When do the sales start?' }] },
      fr: { t: 'Il y a des soldes ?', alt: [{ t: 'Quand commencent les soldes ?' }] },
      it: { t: 'Ci sono i saldi?', alt: [{ t: 'Quando iniziano i saldi?' }] },
      de: { t: 'Gibt es gerade einen Sale?', nota: 'Sale es el anglicismo habitual; Schlussverkauf es la liquidación de temporada más tradicional.', alt: [{ t: 'Wann fängt der Sale an?' }] },
      ja: { t: 'セールはやっていますか', rom: 'sēru wa yatte imasu ka', lit: '¿están haciendo rebajas?', alt: [{ t: 'セールはいつからですか', rom: 'sēru wa itsu kara desu ka' }] },
      ko: { t: '세일해요?', rom: 'seilhaeyo?', lit: '¿hacen rebajas?', alt: [{ t: '세일 언제 시작해요?', rom: 'seil eonje sijakhaeyo?' }] },
      zh: { t: '有折扣吗？', rom: 'yǒu zhékòu ma?', lit: '¿hay descuento?', alt: [{ t: '什么时候开始打折？', rom: 'shénme shíhou kāishǐ dǎzhé?' }] }
    },
    {
      id: 'tiene-garantia', nivel: 2, sentido: 'al comprar un aparato',
      es: '¿Tiene garantía?',
      en: 'Does it come with a warranty?',
      fr: 'Est-ce qu\'il y a une garantie ?',
      it: 'C\'è la garanzia?',
      de: { t: 'Gibt es eine Garantie?', nota: 'Ojo: la Garantie del fabricante no es lo mismo que la Gewährleistung legal que cubre la tienda.' },
      ja: { t: '保証はありますか', lec: 'ほしょうはありますか', rom: 'hoshō wa arimasu ka' },
      ko: { t: '보증 있어요?', rom: 'bojeung isseoyo?', nota: 'En electrónica se oye mucho A/S 돼요? para preguntar si tiene servicio posventa.' },
      zh: { t: '有保修吗？', rom: 'yǒu bǎoxiū ma?' }
    }
  ]
});
