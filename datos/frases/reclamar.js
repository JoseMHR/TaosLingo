/* Frases · Reclamar y resolver problemas (A2) */
LINGO.tema('reclamar', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'El imperfecto y el condicional suavizan sin quitar firmeza: «quería…», «¿podría…?». En España los negocios están obligados a tener hojas de reclamaciones.',
    en: 'Se empieza con I\'m afraid there\'s a problem with… y se pide con Could you…?: la cortesía no quita firmeza.',
    fr: 'Empieza siempre con Bonjour: entrar directamente con la queja predispone en contra.',
    it: 'Mi scusi abre cualquier queja; Potrei…? y Vorrei… suavizan la petición.',
    de: 'Un tono directo y objetivo (sachlich) es normal y no se toma como grosería: Das funktioniert nicht.',
    ja: 'Una queja empieza con すみません y deja la frase abierta (〜んですが…). Se habla del problema, no de la persona, y nunca se levanta la voz.',
    ko: 'Se abre con 죄송한데요 o 저기요 aunque la culpa no sea tuya; se puede ser firme, pero con 좀 y -는데요, que suavizan.',
    zh: 'Se puede ser más directo que en japonés o coreano (坏了, 不对); 不好意思 abre la conversación y 投诉 («reclamación formal») es la palabra que hace reaccionar.'
  },
  items: [
    {
      id: 'tengo-un-problema-con', tipo: 'patron', nivel: 1, grupo: 'Explicar el problema',
      nota: 'Empieza disculpándote: en ja y ko la queja se abre con «perdone, es que…» y se deja la frase abierta para que el empleado pregunte.',
      es: 'Perdone, tengo un problema con ___',
      en: 'Excuse me, I have a problem with ___',
      fr: 'Excusez-moi, j\'ai un problème avec ___',
      it: 'Mi scusi, ho un problema con ___',
      de: { t: 'Entschuldigung, ich habe ein Problem mit ___', nota: 'mit pide dativo: mit meinem Zimmer.' },
      ja: { t: 'すみません、___のことなんですが…', rom: 'sumimasen, ___ no koto na n desu ga…', lit: 'perdone, es sobre ___…', nota: 'Dejar la frase abierta con が… es la forma natural de empezar una queja.' },
      ko: { t: '죄송한데요, ___에 문제가 좀 있어서요', rom: 'joesonghandeyo, ___e munjega jom isseoseoyo', lit: 'perdone, es que hay un pequeño problema con ___', nota: 'Pedir perdón antes de quejarse es lo normal, aunque la culpa no sea tuya.' },
      zh: { t: '不好意思，___有点儿问题', rom: 'bù hǎoyìsi, ___ yǒudiǎnr wèntí', lit: 'perdone, ___ tiene un pequeño problema' },
      ejemplos: [
        {
          es: 'Perdone, tengo un problema con la habitación', en: 'Excuse me, I have a problem with my room', fr: 'Excusez-moi, j\'ai un problème avec ma chambre', it: 'Mi scusi, ho un problema con la camera', de: 'Entschuldigung, ich habe ein Problem mit meinem Zimmer',
          ja: { t: 'すみません、部屋のことなんですが…', lec: 'すみません、へやのことなんですが…', rom: 'sumimasen, heya no koto na n desu ga…' }, ko: { t: '죄송한데요, 방에 문제가 좀 있어서요', rom: 'joesonghandeyo, bange munjega jom isseoseoyo' }, zh: { t: '不好意思，我的房间有点儿问题', rom: 'bù hǎoyìsi, wǒ de fángjiān yǒudiǎnr wèntí' }
        }
      ]
    },
    {
      id: 'no-funciona-algo', tipo: 'patron', nivel: 1, grupo: 'Explicar el problema', ver: ['el-aire-acondicionado-no-funciona'],
      nota: 'es, en, fr, it y de usan un verbo para todo; ja, ko y zh eligen según el aparato (no arranca, no se enciende, está roto).',
      es: '___ no funciona',
      en: '___ isn\'t working',
      fr: { t: '___ ne marche pas', alt: [{ t: '___ ne fonctionne pas', nota: 'Más formal.' }] },
      it: '___ non funziona',
      de: '___ funktioniert nicht',
      ja: { t: '___が動かないんですが', lec: '___がうごかないんですが', rom: '___ ga ugokanai n desu ga', lit: '___ no se mueve, y…', nota: 'Según el aparato: 動かない (no arranca), つかない (no se enciende: テレビがつかない), 使えない (no se puede usar).' },
      ko: { t: '___가 고장 났어요', rom: '___ga gojang nasseoyo', lit: '___ se ha averiado', nota: 'Tras consonante, 이: 에어컨이 고장 났어요. Más suave: ___가 잘 안 돼요.' },
      zh: { t: '___坏了', rom: '___ huài le', lit: '___ se ha roto', alt: [{ t: '___用不了', rom: '___ yòng bu liǎo', nota: 'No se puede usar, aunque no esté roto.' }] },
      ejemplos: [
        {
          es: 'El ascensor no funciona', en: 'The elevator isn\'t working', fr: 'L\'ascenseur ne marche pas', it: 'L\'ascensore non funziona', de: 'Der Aufzug funktioniert nicht',
          ja: { t: 'エレベーターが動かないんですが', lec: 'エレベーターがうごかないんですが', rom: 'erebētā ga ugokanai n desu ga' }, ko: { t: '엘리베이터가 고장 났어요', rom: 'ellibeiteoga gojang nasseoyo' }, zh: { t: '电梯坏了', rom: 'diàntī huài le' }
        },
        {
          es: 'La tele no funciona', en: 'The TV isn\'t working', fr: 'La télé ne marche pas', it: 'La televisione non funziona', de: 'Der Fernseher funktioniert nicht',
          ja: { t: 'テレビがつかないんですが', rom: 'terebi ga tsukanai n desu ga' }, ko: { t: '텔레비전이 안 나와요', rom: 'tellebijeoni an nawayo' }, zh: { t: '电视打不开', rom: 'diànshì dǎ bu kāi' }
        }
      ]
    },
    {
      id: 'lo-compre-ayer-no-funciona', nivel: 1, grupo: 'Explicar el problema', ver: ['tiene-garantia'],
      nota: 'Lleva el tique o el recibo: en casi todas partes es lo primero que te pedirán.',
      es: 'Lo compré ayer y ya no funciona',
      en: 'I bought it yesterday and it\'s already stopped working',
      fr: 'Je l\'ai acheté hier et il ne marche déjà plus',
      it: 'L\'ho comprato ieri e già non funziona più',
      de: 'Ich habe es gestern gekauft und es funktioniert schon nicht mehr',
      ja: { t: '昨日買ったばかりなのに、もう動かないんです', lec: 'きのうかったばかりなのに、もううごかないんです', rom: 'kinō katta bakari na noni, mō ugokanai n desu', nota: 'ばかり = «recién»; のに marca la queja: «y eso que…».' },
      ko: { t: '어제 샀는데 벌써 고장 났어요', rom: 'eoje sanneunde beolsseo gojang nasseoyo' },
      zh: { t: '我昨天刚买的，现在就坏了', rom: 'wǒ zuótiān gāng mǎi de, xiànzài jiù huài le', nota: '刚 = «acabo de»; 就 subraya lo pronto que ha pasado.' }
    },
    {
      id: 'me-han-cobrado-de-mas', nivel: 1, grupo: 'Explicar el problema',
      nota: 'En todos los idiomas se suaviza con «creo que» o «parece que»: puede ser un error, no un engaño.',
      es: { t: 'Creo que me han cobrado de más', alt: [{ t: 'Me han cobrado de más', nota: 'Sin «creo que» suena a acusación.' }] },
      en: 'I think I\'ve been overcharged',
      fr: { t: 'Je crois que vous m\'avez fait payer trop cher', alt: [{ t: 'Je crois qu\'il y a une erreur dans l\'addition', nota: 'En el restaurante.' }] },
      it: { t: 'Credo che mi abbiate fatto pagare troppo', nota: 'credo che pide congiuntivo: abbiate.' },
      de: 'Ich glaube, Sie haben mir zu viel berechnet',
      ja: { t: '金額が違うと思うんですが', lec: 'きんがくがちがうとおもうんですが', rom: 'kingaku ga chigau to omou n desu ga', lit: 'creo que el importe no es correcto', nota: 'Se habla del importe, no de quien cobró: así nadie queda mal.' },
      ko: { t: '계산이 잘못된 것 같아요', rom: 'gyesani jalmotdoen geot gatayo', lit: 'parece que la cuenta está mal' },
      zh: { t: '好像多收了我的钱', rom: 'hǎoxiàng duō shōule wǒ de qián', lit: 'parece que me han cobrado dinero de más' }
    },
    {
      id: 'la-habitacion-no-esta-limpia', nivel: 1, grupo: 'Explicar el problema',
      nota: 'Decir «no está limpia» en lugar de «está sucia» es la forma educada en casi todos los idiomas.',
      es: { t: 'La habitación no está limpia', alt: [{ t: 'La habitación está sucia', nota: 'Más directo.' }] },
      en: { t: 'The room hasn\'t been cleaned', alt: [{ t: 'The room is dirty', nota: 'Más directo.' }] },
      fr: 'La chambre n\'est pas propre',
      it: 'La camera non è pulita',
      de: 'Das Zimmer ist nicht sauber',
      ja: { t: '部屋が掃除されていないようなんですが', lec: 'へやがそうじされていないようなんですが', rom: 'heya ga sōji sarete inai yō na n desu ga', lit: 'parece que no han limpiado la habitación' },
      ko: { t: '방 청소가 안 돼 있어요', rom: 'bang cheongsoga an dwae isseoyo', lit: 'la limpieza de la habitación no está hecha' },
      zh: { t: '房间不太干净', rom: 'fángjiān bú tài gānjìng', lit: 'la habitación no está muy limpia' }
    },
    { ref: 'esto-no-es-lo-que-he-pedido', grupo: 'Explicar el problema' },
    {
      id: 'en-la-reserva-ponia', nivel: 2, grupo: 'Explicar el problema',
      nota: 'Lo que decía la reserva es tu mejor argumento: enseña la confirmación en el móvil.',
      es: 'En la reserva ponía que el desayuno estaba incluido',
      en: 'The booking said breakfast was included',
      fr: 'Sur la réservation, il était indiqué que le petit-déjeuner était compris',
      it: 'Nella prenotazione c\'era scritto che la colazione era inclusa',
      de: 'In der Buchung stand, dass das Frühstück inklusive ist',
      ja: { t: '予約では朝食付きになっていたんですが', lec: 'よやくではちょうしょくつきになっていたんですが', rom: 'yoyaku de wa chōshokutsuki ni natte ita n desu ga', lit: 'en la reserva figuraba con desayuno, pero…' },
      ko: { t: '예약할 때는 조식 포함이라고 되어 있었는데요', rom: 'yeyakal ttaeneun josik pohamirago doeeo isseonneundeyo', lit: 'al reservar ponía que el desayuno estaba incluido, pero…' },
      zh: { t: '预订确认单上写着含早餐', rom: 'yùdìng quèrèndān shang xiězhe hán zǎocān', lit: 'en la confirmación de la reserva pone «con desayuno»' }
    },
    {
      id: 'me-pueden-devolver-el-dinero', nivel: 1, grupo: 'Pedir una solución', ver: ['puedo-devolverlo'],
      nota: 'Aquí se pide el dinero, no devolver el producto: refund, remboursement, rimborso, 返金, 환불, 退款.',
      es: '¿Me pueden devolver el dinero?',
      en: { t: 'Can I get a refund?', alt: [{ t: 'Could I have my money back?' }] },
      fr: { t: 'Est-ce que je peux être remboursé ?', alt: [{ t: 'Est-ce que je peux être remboursée ?', nota: 'si lo dice una mujer (suena igual)' }] },
      it: 'Posso avere il rimborso?',
      de: 'Kann ich mein Geld zurückbekommen?',
      ja: { t: '返金してもらえますか', lec: 'へんきんしてもらえますか', rom: 'henkin shite moraemasu ka' },
      ko: { t: '환불받을 수 있을까요?', rom: 'hwanbulbadeul su isseulkkayo?' },
      zh: { t: '可以退款吗？', rom: 'kěyǐ tuìkuǎn ma?' }
    },
    { ref: 'puedo-cambiar-de-habitacion', grupo: 'Pedir una solución' },
    {
      id: 'pueden-mandar-a-alguien', nivel: 2, grupo: 'Pedir una solución', sentido: 'en un hotel o un piso',
      es: '¿Pueden mandar a alguien a mirarlo?',
      en: 'Could you send someone to take a look?',
      fr: 'Vous pourriez envoyer quelqu\'un pour regarder ?',
      it: 'Potreste mandare qualcuno a controllare?',
      de: 'Könnten Sie jemanden schicken, der sich das ansieht?',
      ja: { t: '誰か見に来てもらえますか', lec: 'だれかみにきてもらえますか', rom: 'dareka mi ni kite moraemasu ka' },
      ko: { t: '사람 좀 보내 주실 수 있을까요?', rom: 'saram jom bonae jusil su isseulkkayo?' },
      zh: { t: '能派人来看一下吗？', rom: 'néng pài rén lái kàn yíxià ma?' }
    },
    {
      id: 'como-lo-podemos-solucionar', nivel: 2, grupo: 'Pedir una solución',
      nota: 'Hablar en plural convierte la queja en un problema común: funciona en todos los idiomas.',
      es: '¿Cómo lo podemos solucionar?',
      en: 'How can we sort this out?',
      fr: 'Comment est-ce qu\'on peut régler ça ?',
      it: 'Come possiamo risolvere la cosa?',
      de: 'Wie können wir das lösen?',
      ja: { t: 'どうにかなりませんか', rom: 'dō ni ka narimasen ka', lit: '¿no se puede arreglar de algún modo?', aprox: true, nota: 'Muy natural: pide una solución sin exigir.' },
      ko: { t: '어떻게 해결할 수 있을까요?', rom: 'eotteoke haegyeolhal su isseulkkayo?' },
      zh: { t: '这个问题怎么解决比较好？', rom: 'zhège wèntí zěnme jiějué bǐjiào hǎo?', lit: '¿cómo sería mejor resolver este problema?' }
    },
    {
      id: 'gracias-por-solucionarlo', nivel: 3, grupo: 'Pedir una solución',
      es: 'Gracias por solucionarlo tan rápido',
      en: 'Thanks for sorting it out so quickly',
      fr: 'Merci d\'avoir réglé ça si vite',
      it: 'Grazie per averlo risolto così in fretta',
      de: 'Danke, dass Sie das so schnell geregelt haben',
      ja: { t: 'すぐに対応していただいて、ありがとうございました', lec: 'すぐにたいおうしていただいて、ありがとうございました', rom: 'sugu ni taiō shite itadaite, arigatō gozaimashita' },
      ko: { t: '빨리 해결해 주셔서 감사합니다', rom: 'ppalli haegyeolhae jusyeoseo gamsahamnida' },
      zh: { t: '谢谢你们这么快就解决了', rom: 'xièxie nǐmen zhème kuài jiù jiějué le' }
    },
    {
      id: 'podria-hablar-con-el-encargado', nivel: 1, grupo: 'Si no se resuelve',
      nota: 'En Japón y Corea pedir al responsable es un paso serio: antes se insiste con calma ante el empleado.',
      es: { t: '¿Podría hablar con el encargado, por favor?', alt: [{ t: 'Quiero hablar con el encargado', nota: 'Más tajante.' }] },
      en: 'Could I speak to the manager, please?',
      fr: 'Je pourrais parler au responsable, s\'il vous plaît ?',
      it: 'Potrei parlare con il responsabile, per favore?',
      de: { t: 'Könnte ich bitte mit Ihrem Vorgesetzten sprechen?', lit: '¿podría hablar con su superior?', alt: [{ t: 'Könnte ich bitte mit der Geschäftsleitung sprechen?', lit: '…con la dirección' }] },
      ja: { t: '責任者の方とお話しできますか', lec: 'せきにんしゃのかたとおはなしできますか', rom: 'sekininsha no kata to o-hanashi dekimasu ka', lit: '¿puedo hablar con la persona responsable?' },
      ko: { t: '책임자분과 이야기할 수 있을까요?', rom: 'chaegimjabungwa iyagihal su isseulkkayo?', alt: [{ t: '매니저님 좀 불러 주시겠어요?', rom: 'maenijeonim jom bulleo jusigesseoyo?', nota: 'En tiendas y restaurantes.' }] },
      zh: { t: '我可以跟你们经理谈一下吗？', rom: 'wǒ kěyǐ gēn nǐmen jīnglǐ tán yíxià ma?' }
    },
    {
      id: 'quiero-poner-una-reclamacion', nivel: 2, grupo: 'Si no se resuelve',
      es: { t: 'Quería poner una reclamación', nota: 'El imperfecto «quería» suaviza sin quitar firmeza.', alt: [{ t: 'Quiero poner una reclamación' }] },
      en: 'I\'d like to make a complaint',
      fr: 'Je voudrais faire une réclamation',
      it: 'Vorrei fare un reclamo',
      de: { t: 'Ich möchte mich beschweren', alt: [{ t: 'Ich möchte eine Beschwerde einreichen', nota: 'Formal, por escrito.' }] },
      ja: { t: '苦情を伝えたいんですが', lec: 'くじょうをつたえたいんですが', rom: 'kujō o tsutaetai n desu ga', nota: 'Suena serio. También se dice クレーム (kurēmu); el cliente que se queja por todo es una クレーマー.' },
      ko: { t: '불만 사항을 접수하고 싶은데요', rom: 'bulman sahangeul jeopsuhago sipeundeyo', lit: 'quiero registrar una queja' },
      zh: { t: '我想投诉', rom: 'wǒ xiǎng tóusù', nota: '投诉 es la reclamación formal: suele hacer que intervenga un responsable.' }
    },
    {
      id: 'ya-lo-he-dicho-dos-veces', nivel: 3, grupo: 'Si no se resuelve',
      es: 'Ya lo he dicho dos veces y sigue igual',
      en: 'I\'ve already mentioned it twice and nothing has changed',
      fr: 'Je l\'ai déjà signalé deux fois et rien n\'a changé',
      it: 'L\'ho già segnalato due volte e non è cambiato niente',
      de: 'Ich habe es schon zweimal gesagt, und es hat sich nichts geändert',
      ja: { t: 'もう二回お伝えしたんですが、まだ直っていません', lec: 'もうにかいおつたえしたんですが、まだなおっていません', rom: 'mō nikai o-tsutae shita n desu ga, mada naotte imasen', lit: 'ya se lo he dicho dos veces, pero aún no está arreglado' },
      ko: { t: '벌써 두 번이나 말씀드렸는데 아직 그대로예요', rom: 'beolsseo du beonina malsseumdeuryeonneunde ajik geudaeroyeyo', lit: 'ya se lo he dicho nada menos que dos veces y sigue igual' },
      zh: { t: '我已经说了两次了，还是没解决', rom: 'wǒ yǐjīng shuōle liǎng cì le, háishi méi jiějué', lit: 'ya lo he dicho dos veces y sigue sin resolverse' }
    }
  ]
});
