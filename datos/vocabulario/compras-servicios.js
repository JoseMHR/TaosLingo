/* Vocabulario · Compras y servicios (A2) */
LINGO.tema('compras-servicios', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'En la UE, lo comprado por internet se puede devolver en 14 días sin dar explicaciones; en tienda física, devolver depende de la política de cada comercio.',
    en: 'En EE. UU. devolver algo sin explicaciones es lo normal (the return policy). Ojo: receipt es el tique; recipe, la receta de cocina.',
    fr: 'El servicio postventa tiene sigla propia: le SAV (service après-vente).',
    it: 'Para devolver algo suele bastar con lo scontrino (el tique); la fattura se pide si eres empresa o autónomo.',
    de: 'Muchas tiendas por internet dejan pagar «auf Rechnung»: recibes la factura con el paquete y pagas después.',
    ja: 'Las tiendas de conveniencia sirven para casi todo: recoger y enviar paquetes, pagar facturas o lo comprado por internet.',
    ko: 'Los envíos son rapidísimos: muchos pedidos llegan al día siguiente, algunos incluso de madrugada (새벽 배송).',
    zh: 'Casi todo se compra por apps y se paga con el móvil; los paquetes se recogen a menudo en taquillas (快递柜) o en puntos del barrio.'
  },
  items: [
    /* ---------- Comprar por internet ---------- */
    {
      id: 'comprar-por-internet', nivel: 1, grupo: 'Comprar por internet',
      es: { t: 'comprar por internet', ej: 'Compro casi todo por internet.', alt: [{ t: 'comprar en línea' }] },
      en: { t: 'to buy online', ej: 'I buy almost everything online.', alt: [{ t: 'to shop online' }] },
      fr: { t: 'acheter en ligne', ej: 'J\'achète presque tout en ligne.', nota: 'e→è: j\'achète / tu achètes / il achète.', formas: [{ e: 'yo', t: 'j\'achète' }, { e: 'tú', t: 'tu achètes' }, { e: 'él', t: 'il achète' }] },
      it: { t: 'comprare online', ej: 'Compro quasi tutto online.', alt: [{ t: 'comprare su internet' }] },
      de: { t: 'online kaufen', ej: 'Ich kaufe fast alles online.', alt: [{ t: 'online bestellen', nota: 'pedir por internet' }] },
      ja: { t: 'ネットで買う', lec: 'ネットでかう', rom: 'netto de kau', ej: 'ほとんど何でもネットで買います。', ejrom: 'hotondo nandemo netto de kaimasu', alt: [{ t: 'ネットショッピング', rom: 'netto shoppingu', nota: 'la actividad' }] },
      ko: { t: '인터넷으로 사다', rom: 'inteoneseuro sada', ej: '거의 다 인터넷으로 사요.', ejrom: 'geoui da inteoneseuro sayo', alt: [{ t: '온라인 쇼핑', rom: 'ollain syoping', nota: 'la actividad' }] },
      zh: { t: '网购', rom: 'wǎnggòu', lit: 'comprar por la red', ej: '我经常网购。', ejrom: 'wǒ jīngcháng wǎnggòu' }
    },
    {
      id: 'pedido', nivel: 1, grupo: 'Comprar por internet',
      sentido: 'lo que se encarga a una tienda',
      es: { t: 'el pedido', gen: 'm', ej: 'Mi pedido todavía no ha llegado.' },
      en: { t: 'order', ej: 'My order hasn\'t arrived yet.' },
      fr: { t: 'la commande', gen: 'f', ej: 'Ma commande n\'est pas encore arrivée.' },
      it: { t: 'l\'ordine', gen: 'm', ej: 'Il mio ordine non è ancora arrivato.' },
      de: { t: 'die Bestellung', gen: 'f', pl: 'die Bestellungen', ej: 'Meine Bestellung ist noch nicht angekommen.' },
      ja: { t: '注文', lec: 'ちゅうもん', rom: 'chūmon', ej: '注文したものがまだ届いていません。', ejrom: 'chūmon shita mono ga mada todoite imasen', nota: 'Es también pedir en un restaurante: 注文する.' },
      ko: { t: '주문', rom: 'jumun', ej: '주문한 게 아직 안 왔어요.', ejrom: 'jumunhan ge ajik an wasseoyo' },
      zh: { t: '订单', rom: 'dìngdān', ej: '我的订单还没发货。', ejrom: 'wǒ de dìngdān hái méi fāhuò', nota: 'Es el pedido como registro; enviarlo la tienda es 发货 (fāhuò).' }
    },
    {
      id: 'envio', nivel: 1, grupo: 'Comprar por internet',
      sentido: 'mandar un pedido o un paquete',
      es: { t: 'el envío', gen: 'm', ej: 'El envío tarda tres días.' },
      en: { t: 'shipping', ej: 'Shipping takes three days.', alt: [{ t: 'delivery', nota: 'la entrega en casa' }] },
      fr: { t: 'la livraison', gen: 'f', ej: 'La livraison prend trois jours.', nota: 'Livraison es la entrega; l\'envoi, el hecho de mandarlo.' },
      it: { t: 'la spedizione', gen: 'f', ej: 'La spedizione ci mette tre giorni.' },
      de: { t: 'der Versand', gen: 'm', sinpl: true, ej: 'Der Versand dauert drei Tage.', alt: [{ t: 'die Lieferung', gen: 'f', pl: 'die Lieferungen', nota: 'la entrega' }] },
      ja: { t: '配送', lec: 'はいそう', rom: 'haisō', ej: '配送に三日かかります。', ejrom: 'haisō ni mikka kakarimasu', alt: [{ t: '発送', lec: 'はっそう', rom: 'hassō', nota: 'cuando la tienda lo manda' }] },
      ko: { t: '배송', rom: 'baesong', ej: '배송은 3일 걸려요.', ejrom: 'baesongeun samil geollyeoyo' },
      zh: { t: '快递', rom: 'kuàidì', lit: 'entrega rápida', ej: '快递三天就到。', ejrom: 'kuàidì sān tiān jiù dào', nota: 'Es a la vez el envío, el paquete y la empresa de mensajería.' }
    },
    {
      id: 'gastos-de-envio', nivel: 1, grupo: 'Comprar por internet',
      es: { t: 'los gastos de envío', gen: 'm', ej: 'Los gastos de envío son gratuitos.' },
      en: { t: 'shipping costs', ej: 'Shipping is free.', nota: 'Lo normal es decir solo shipping: free shipping.', alt: [{ t: 'postage', zona: 'Reino Unido' }] },
      fr: { t: 'les frais de port', gen: 'm', ej: 'Les frais de port sont gratuits.', alt: [{ t: 'les frais de livraison', gen: 'm' }] },
      it: { t: 'le spese di spedizione', gen: 'f', ej: 'Le spese di spedizione sono gratuite.' },
      de: { t: 'die Versandkosten', gen: 'pl', ej: 'Es fallen keine Versandkosten an.', nota: 'Solo existe en plural.' },
      ja: { t: '送料', lec: 'そうりょう', rom: 'sōryō', ej: '送料は無料です。', ejrom: 'sōryō wa muryō desu' },
      ko: { t: '배송비', rom: 'baesongbi', ej: '배송비는 무료예요.', ejrom: 'baesongbineun muryoyeyo' },
      zh: { t: '运费', rom: 'yùnfèi', ej: '这个不用付运费。', ejrom: 'zhège bú yòng fù yùnfèi', nota: '«Envío gratis» en las tiendas: 包邮 (bāoyóu).' }
    },
    {
      id: 'paquete-postal', nivel: 1, grupo: 'Comprar por internet',
      sentido: 'el que llega por correo o mensajería',
      es: { t: 'el paquete', gen: 'm', ej: 'Ha llegado un paquete para ti.' },
      en: { t: 'package', ej: 'A package came for you.', alt: [{ t: 'parcel', zona: 'Reino Unido' }] },
      fr: { t: 'le colis', gen: 'm', ej: 'Un colis est arrivé pour toi.' },
      it: { t: 'il pacco', gen: 'm', ej: 'È arrivato un pacco per te.' },
      de: { t: 'das Paket', gen: 'n', pl: 'die Pakete', ej: 'Für dich ist ein Paket gekommen.' },
      ja: { t: '荷物', lec: 'にもつ', rom: 'nimotsu', ej: '荷物が届いていますよ。', ejrom: 'nimotsu ga todoite imasu yo', nota: 'La palabra de siempre; en correos también 小包 (kozutsumi).' },
      ko: { t: '택배', rom: 'taekbae', ej: '택배 왔어요.', ejrom: 'taekbae wasseoyo', nota: 'Es a la vez el paquete y el servicio de mensajería. Paquete por correo: 소포 (sopo).' },
      zh: { t: '包裹', rom: 'bāoguǒ', ej: '你的包裹到了。', ejrom: 'nǐ de bāoguǒ dào le', nota: 'En la conversación se dice más 快递: 你的快递到了.' }
    },
    {
      id: 'repartidor', nivel: 2, grupo: 'Comprar por internet',
      sentido: 'el que trae los paquetes a casa',
      es: { t: 'el repartidor', gen: 'm', alt: [{ t: 'la repartidora', gen: 'f' }] },
      en: { t: 'delivery driver', alt: [{ t: 'delivery person' }] },
      fr: { t: 'le livreur', gen: 'm', alt: [{ t: 'la livreuse', gen: 'f' }] },
      it: { t: 'il corriere', gen: 'm', nota: 'El de paquetes; el de comida a domicilio es il rider.' },
      de: { t: 'der Paketbote', gen: 'm', pl: 'die Paketboten', alt: [{ t: 'die Paketbotin', gen: 'f', pl: 'die Paketbotinnen' }] },
      ja: { t: '配達員', lec: 'はいたついん', rom: 'haitatsuin', nota: 'Si no estás, deja un aviso (不在票) para pedir otra entrega.' },
      ko: { t: '택배 기사', rom: 'taekbae gisa', nota: 'Al hablarle: 기사님.' },
      zh: { t: '快递员', rom: 'kuàidìyuán', nota: 'El de comida a domicilio: 外卖员 (wàimàiyuán).' }
    },
    {
      id: 'plazo-de-entrega', nivel: 2, grupo: 'Comprar por internet',
      es: { t: 'el plazo de entrega', gen: 'm' },
      en: 'delivery time',
      fr: { t: 'le délai de livraison', gen: 'm' },
      it: { t: 'i tempi di consegna', gen: 'm', nota: 'En plural.' },
      de: { t: 'die Lieferzeit', gen: 'f', pl: 'die Lieferzeiten' },
      ja: { t: '配送日数', lec: 'はいそうにっすう', rom: 'haisō nissū', lit: 'días de envío', nota: 'En las webs se ve お届け予定日: la fecha prevista de entrega.' },
      ko: { t: '배송 기간', rom: 'baesong gigan' },
      zh: { t: '配送时间', rom: 'pèisòng shíjiān' }
    },

    /* ---------- Devolver y reclamar ---------- */
    {
      id: 'devolucion', nivel: 1, grupo: 'Devolver y reclamar',
      sentido: 'devolver lo comprado a la tienda',
      es: { t: 'la devolución', gen: 'f', ej: 'Quiero hacer una devolución.' },
      en: { t: 'return', ej: 'I\'d like to make a return.' },
      fr: { t: 'le retour', gen: 'm', ej: 'Je voudrais faire un retour.', nota: 'Devolver un artículo: retourner un article.' },
      it: { t: 'il reso', gen: 'm', ej: 'Vorrei fare un reso.', nota: 'Palabra de tienda; devolver es restituire.' },
      de: { t: 'die Rückgabe', gen: 'f', pl: 'die Rückgaben', ej: 'Ist eine Rückgabe möglich?', nota: 'Devolver: zurückgeben (separable). Por correo: die Rücksendung.' },
      ja: { t: '返品', lec: 'へんぴん', rom: 'henpin', ej: '返品したいんですが。', ejrom: 'henpin shitai n desu ga' },
      ko: { t: '반품', rom: 'banpum', ej: '반품하고 싶어요.', ejrom: 'banpumhago sipeoyo' },
      zh: { t: '退货', rom: 'tuìhuò', ej: '我想退货。', ejrom: 'wǒ xiǎng tuìhuò', nota: 'En las compras por internet hay siete días para devolver sin dar motivo: 七天无理由退货.' }
    },
    { ref: 'devolver', grupo: 'Devolver y reclamar' },
    {
      id: 'garantia', nivel: 1, grupo: 'Devolver y reclamar',
      sentido: 'de un aparato o un producto',
      es: { t: 'la garantía', gen: 'f', ej: 'La garantía es de dos años.' },
      en: { t: 'warranty', ej: 'It has a two-year warranty.', alt: [{ t: 'guarantee', nota: 'más general; en Reino Unido también la del producto' }] },
      fr: { t: 'la garantie', gen: 'f', ej: 'La garantie est de deux ans.' },
      it: { t: 'la garanzia', gen: 'f', ej: 'La garanzia è di due anni.' },
      de: { t: 'die Garantie', gen: 'f', pl: 'die Garantien', ej: 'Die Garantie gilt zwei Jahre.' },
      ja: { t: '保証', lec: 'ほしょう', rom: 'hoshō', ej: '保証は一年です。', ejrom: 'hoshō wa ichinen desu', nota: 'La del fabricante suele ser de un año; las tiendas de electrónica venden ampliaciones (延長保証).' },
      ko: { t: '보증', rom: 'bojeung', ej: '보증 기간은 1년이에요.', ejrom: 'bojeung giganeun illyeonieyo', nota: 'En las tiendas se habla mucho de A/S (에이에스): las reparaciones de la marca.' },
      zh: { t: '保修', rom: 'bǎoxiū', lit: 'garantizar la reparación', ej: '这台电脑保修两年。', ejrom: 'zhè tái diànnǎo bǎoxiū liǎng nián' }
    },
    {
      id: 'reembolso', nivel: 1, grupo: 'Devolver y reclamar',
      es: { t: 'el reembolso', gen: 'm', ej: 'Ya he recibido el reembolso.', nota: 'En la conversación: «me han devuelto el dinero».' },
      en: { t: 'refund', ej: 'I already got the refund.' },
      fr: { t: 'le remboursement', gen: 'm', ej: 'J\'ai déjà reçu le remboursement.' },
      it: { t: 'il rimborso', gen: 'm', ej: 'Ho già ricevuto il rimborso.' },
      de: { t: 'die Rückerstattung', gen: 'f', pl: 'die Rückerstattungen', ej: 'Ich habe die Rückerstattung schon bekommen.', nota: 'En la conversación: Ich habe mein Geld zurückbekommen.' },
      ja: { t: '返金', lec: 'へんきん', rom: 'henkin', ej: '返金はもう受け取りました。', ejrom: 'henkin wa mō uketorimashita' },
      ko: { t: '환불', rom: 'hwanbul', ej: '환불은 벌써 받았어요.', ejrom: 'hwanbureun beolsseo badasseoyo' },
      zh: { t: '退款', rom: 'tuìkuǎn', ej: '我已经收到退款了。', ejrom: 'wǒ yǐjīng shōudào tuìkuǎn le' }
    },
    { ref: 'factura', grupo: 'Devolver y reclamar' },
    { ref: 'recibo', grupo: 'Devolver y reclamar' },
    {
      id: 'reclamacion', nivel: 2, grupo: 'Devolver y reclamar',
      sentido: 'queja formal a una tienda o empresa',
      es: { t: 'la reclamación', gen: 'f', nota: 'En España los comercios están obligados a tener hojas de reclamaciones.', alt: [{ t: 'la queja', gen: 'f', nota: 'más general' }] },
      en: 'complaint',
      fr: { t: 'la réclamation', gen: 'f' },
      it: { t: 'il reclamo', gen: 'm' },
      de: { t: 'die Beschwerde', gen: 'f', pl: 'die Beschwerden', alt: [{ t: 'die Reklamation', gen: 'f', pl: 'die Reklamationen', nota: 'por un producto defectuoso' }] },
      ja: { t: '苦情', lec: 'くじょう', rom: 'kujō', nota: 'En la tienda se dice mucho クレーム (kurēmu); el cliente que se queja por todo es クレーマー.', alt: [{ t: 'クレーム', rom: 'kurēmu' }] },
      ko: { t: '항의', rom: 'hangui', nota: '항의 es protestar en el momento; la queja formal a una empresa es 민원 (minwon) o 불만 접수. En tiendas también se dice 컴플레인 (keompeullein).', alt: [{ t: '컴플레인', rom: 'keompeullein' }] },
      zh: { t: '投诉', rom: 'tóusù' }
    },
    {
      id: 'defectuoso', nivel: 2, grupo: 'Devolver y reclamar',
      sentido: 'un producto que viene mal de fábrica',
      es: { t: 'defectuoso', nota: 'En la conversación: «no funciona» o «viene roto».', alt: [{ t: 'defectuosa', nota: 'femenino' }] },
      en: { t: 'defective', alt: [{ t: 'faulty', zona: 'Reino Unido' }] },
      fr: { t: 'défectueux', alt: [{ t: 'défectueuse', nota: 'femenino' }] },
      it: { t: 'difettoso', alt: [{ t: 'difettosa', nota: 'femenino' }] },
      de: { t: 'defekt', alt: [{ t: 'kaputt', reg: 'informal', nota: 'roto' }] },
      ja: { t: '不良品', lec: 'ふりょうひん', rom: 'furyōhin', lit: 'artículo defectuoso', aprox: true, nota: 'Se dice del artículo: これは不良品です, esto es defectuoso.' },
      ko: { t: '불량', rom: 'bullyang', aprox: true, nota: 'El artículo defectuoso: 불량품 (bullyangpum).' },
      zh: { t: '有质量问题', rom: 'yǒu zhìliàng wèntí', lit: 'tener problemas de calidad', aprox: true, nota: 'El artículo defectuoso: 次品 (cìpǐn).' }
    },

    /* ---------- Pagar y ahorrar ---------- */
    {
      id: 'cupon', nivel: 2, grupo: 'Pagar y ahorrar',
      es: { t: 'el cupón', gen: 'm', alt: [{ t: 'el código de descuento', gen: 'm', nota: 'el que se escribe al pagar por internet' }] },
      en: { t: 'coupon', alt: [{ t: 'promo code', nota: 'por internet' }] },
      fr: { t: 'le bon de réduction', gen: 'm', alt: [{ t: 'le code promo', gen: 'm', nota: 'por internet' }] },
      it: { t: 'il buono sconto', gen: 'm', alt: [{ t: 'il codice sconto', gen: 'm', nota: 'por internet' }] },
      de: { t: 'der Gutschein', gen: 'm', pl: 'die Gutscheine', nota: 'También es el vale regalo. Por internet: der Gutscheincode.' },
      ja: { t: 'クーポン', rom: 'kūpon' },
      ko: { t: '쿠폰', rom: 'kupon' },
      zh: { t: '优惠券', rom: 'yōuhuìquàn', lit: 'vale de ventaja' }
    },
    { ref: 'descuento', grupo: 'Pagar y ahorrar' },
    {
      id: 'pagar-a-plazos', nivel: 2, grupo: 'Pagar y ahorrar',
      es: { t: 'pagar a plazos', alt: [{ t: 'pagar en cuotas', zona: 'Latinoamérica' }] },
      en: 'to pay in installments',
      fr: 'payer en plusieurs fois',
      it: 'pagare a rate',
      de: 'in Raten zahlen',
      ja: { t: '分割払いにする', lec: 'ぶんかつばらいにする', rom: 'bunkatsu-barai ni suru', nota: 'Pagar de una vez: 一括払い (ikkatsu-barai).' },
      ko: { t: '할부로 내다', rom: 'halburo naeda', nota: 'Al pagar con tarjeta te preguntan: 일시불이에요, 할부예요? (¿en un pago o a plazos?).' },
      zh: { t: '分期付款', rom: 'fēnqī fùkuǎn' }
    },
    {
      id: 'tarjeta-de-puntos', nivel: 3, grupo: 'Pagar y ahorrar',
      sentido: 'la de cliente de una tienda',
      es: { t: 'la tarjeta de puntos', gen: 'f', alt: [{ t: 'la tarjeta de cliente', gen: 'f' }] },
      en: { t: 'loyalty card', alt: [{ t: 'rewards card', zona: 'EE. UU.' }] },
      fr: { t: 'la carte de fidélité', gen: 'f' },
      it: { t: 'la carta fedeltà', gen: 'f' },
      de: { t: 'die Kundenkarte', gen: 'f', pl: 'die Kundenkarten' },
      ja: { t: 'ポイントカード', rom: 'pointo kādo', nota: 'En casi cada caja te preguntan: ポイントカードはお持ちですか？' },
      ko: { t: '포인트 카드', rom: 'pointeu kadeu', nota: 'En la caja preguntan 적립하시겠어요? (¿quiere acumular puntos?).' },
      zh: { t: '会员卡', rom: 'huìyuánkǎ', lit: 'tarjeta de socio' }
    },

    /* ---------- Servicios ---------- */
    {
      id: 'atencion-al-cliente', nivel: 1, grupo: 'Servicios',
      es: { t: 'la atención al cliente', gen: 'f', ej: 'He llamado a atención al cliente.' },
      en: { t: 'customer service', ej: 'I called customer service.' },
      fr: { t: 'le service client', gen: 'm', ej: 'J\'ai appelé le service client.' },
      it: { t: 'il servizio clienti', gen: 'm', ej: 'Ho chiamato il servizio clienti.' },
      de: { t: 'der Kundenservice', gen: 'm', sinpl: true, ej: 'Ich habe den Kundenservice angerufen.' },
      ja: { t: 'お客様センター', lec: 'おきゃくさまセンター', rom: 'okyaku-sama sentā', ej: 'お客様センターに電話しました。', ejrom: 'okyaku-sama sentā ni denwa shimashita', alt: [{ t: 'カスタマーセンター', rom: 'kasutamā sentā' }] },
      ko: { t: '고객 센터', rom: 'gogaek senteo', ej: '고객 센터에 전화했어요.', ejrom: 'gogaek senteoe jeonhwahaesseoyo' },
      zh: { t: '客服', rom: 'kèfú', ej: '我给客服打了电话。', ejrom: 'wǒ gěi kèfú dǎ le diànhuà', nota: 'Abreviatura de 客户服务; también es la persona que te atiende.' }
    },
    {
      id: 'servicio-tecnico', nivel: 2, grupo: 'Servicios',
      sentido: 'el que repara aparatos',
      es: { t: 'el servicio técnico', gen: 'm' },
      en: { t: 'repair service', alt: [{ t: 'tech support', nota: 'para ordenadores y programas' }] },
      fr: { t: 'le service après-vente', gen: 'm', nota: 'Se abrevia SAV.' },
      it: { t: 'l\'assistenza tecnica', gen: 'f' },
      de: { t: 'der Reparaturservice', gen: 'm', pl: 'die Reparaturservices', alt: [{ t: 'der Kundendienst', gen: 'm', pl: 'die Kundendienste', nota: 'el de la marca' }] },
      ja: { t: 'アフターサービス', rom: 'afutā sābisu', lit: 'servicio de después', nota: 'Para pedir una reparación: 修理 (shūri).' },
      ko: { t: 'A/S 센터', rom: 'eieseu senteo', lit: 'centro de after service', nota: 'Cada marca tiene el suyo; la reparación en sí se llama A/S.' },
      zh: { t: '售后服务', rom: 'shòuhòu fúwù', lit: 'servicio después de vender', alt: [{ t: '维修点', rom: 'wéixiūdiǎn', nota: 'el taller de reparación' }] }
    },
    { ref: 'arreglar', grupo: 'Servicios' },
    {
      id: 'presupuesto', nivel: 2, grupo: 'Servicios',
      sentido: 'el precio que te calculan antes de un trabajo',
      es: { t: 'el presupuesto', gen: 'm', nota: 'También es el dinero que tienes para gastar.' },
      en: { t: 'estimate', alt: [{ t: 'quote' }] },
      fr: { t: 'le devis', gen: 'm' },
      it: { t: 'il preventivo', gen: 'm' },
      de: { t: 'der Kostenvoranschlag', gen: 'm', pl: 'die Kostenvoranschläge', alt: [{ t: 'das Angebot', gen: 'n', pl: 'die Angebote' }] },
      ja: { t: '見積もり', lec: 'みつもり', rom: 'mitsumori' },
      ko: { t: '견적', rom: 'gyeonjeok' },
      zh: { t: '报价', rom: 'bàojià' }
    },
    {
      id: 'tintoreria', nivel: 3, grupo: 'Servicios',
      es: { t: 'la tintorería', gen: 'f' },
      en: { t: 'dry cleaners', nota: 'Coloquial: the cleaners.', alt: [{ t: 'dry cleaner\'s', zona: 'Reino Unido' }] },
      fr: { t: 'le pressing', gen: 'm' },
      it: { t: 'la tintoria', gen: 'f', nota: 'Muchas también hacen de lavandería.' },
      de: { t: 'die Reinigung', gen: 'f', pl: 'die Reinigungen' },
      ja: { t: 'クリーニング店', lec: 'クリーニングてん', rom: 'kurīningu-ten', alt: [{ t: 'クリーニング屋', lec: 'クリーニングや', rom: 'kurīningu-ya' }] },
      ko: { t: '세탁소', rom: 'setakso' },
      zh: { t: '干洗店', rom: 'gānxǐdiàn', lit: 'tienda de lavado en seco' }
    }
  ]
});
