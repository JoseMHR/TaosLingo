/* Frases · Incidencias de viaje (A2) */
LINGO.tema('incidencias-viaje', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'miss es perder un transporte (I missed my train) y lose, un objeto (They lost my bag). En EE. UU. se escribe canceled; en el Reino Unido, cancelled.',
    fr: 'rater (o manquer) es perder un transporte; la correspondance, la conexión. Un vuelo o un tren cancelado está annulé.',
    it: 'perdere sirve para el tren y para la maleta; la coincidenza es la conexión (además de «casualidad»).',
    de: 'verpassen es perder un transporte y verlieren, un objeto; umbuchen es cambiar el billete y der Anschluss, la conexión.',
    ja: 'Los retrasos se anuncian con disculpas, y en las estaciones puedes pedir un justificante de retraso (遅延証明書).',
    ko: '놓치다 es perder un transporte y 잃어버리다, un objeto; 결항 es vuelo cancelado y 지연, retraso.',
    zh: '改签 (cambiar el billete) y 退票 (devolverlo) son las dos palabras de la taquilla; 晚点 es «va con retraso».'
  },
  items: [
    { ref: 'mi-vuelo-lleva-retraso', grupo: 'Retrasos y cancelaciones' },
    {
      id: 'cuanto-retraso-lleva', nivel: 1, grupo: 'Retrasos y cancelaciones',
      es: '¿Sabe cuánto retraso lleva?',
      en: 'Do you know how long the delay is?',
      fr: { t: 'Vous savez combien de retard il a ?', nota: 'il = le train o le vol.' },
      it: 'Sa quanto ritardo ha?',
      de: { t: 'Wissen Sie, wie viel Verspätung er hat?', nota: 'er = der Zug o der Flug.' },
      ja: { t: 'どのくらい遅れそうですか', lec: 'どのくらいおくれそうですか', rom: 'dono kurai okuresō desu ka', lit: '¿cuánto parece que se retrasará?' },
      ko: { t: '얼마나 늦어지는지 아세요?', rom: 'eolmana neujeojineunji aseyo?', lit: '¿sabe cuánto se retrasa?' },
      zh: { t: '请问，大概要晚多久？', rom: 'qǐngwèn, dàgài yào wǎn duō jiǔ?', lit: 'perdone, ¿más o menos cuánto se retrasará?' }
    },
    {
      id: 'han-cancelado-mi-vuelo', nivel: 1, grupo: 'Retrasos y cancelaciones',
      es: 'Han cancelado mi vuelo. ¿Qué opciones tengo?',
      en: 'My flight has been canceled. What are my options?',
      fr: 'Mon vol a été annulé. Quelles sont mes options ?',
      it: 'Il mio volo è stato cancellato. Che alternative ho?',
      de: 'Mein Flug wurde annulliert. Welche Möglichkeiten habe ich?',
      ja: { t: '飛行機が欠航になったんですが、どうすればいいですか', lec: 'ひこうきがけっこうになったんですが、どうすればいいですか', rom: 'hikōki ga kekkō ni natta n desu ga, dō sureba ii desu ka', nota: '欠航 es la cancelación de un vuelo o un barco; la de un tren es 運休 (unkyū).' },
      ko: { t: '비행기가 결항됐는데 어떻게 해야 하나요?', rom: 'bihaenggiga gyeolhangdwaenneunde eotteoke haeya hanayo?' },
      zh: { t: '我的航班取消了，我该怎么办？', rom: 'wǒ de hángbān qǔxiāo le, wǒ gāi zěnme bàn?' }
    },
    {
      id: 'voy-a-perder-la-conexion', nivel: 2, grupo: 'Retrasos y cancelaciones',
      es: 'Con este retraso voy a perder la conexión',
      en: 'With this delay, I\'m going to miss my connection',
      fr: 'Avec ce retard, je vais rater ma correspondance',
      it: 'Con questo ritardo perderò la coincidenza',
      de: 'Mit der Verspätung verpasse ich meinen Anschluss',
      ja: { t: 'この遅れだと、乗り継ぎに間に合いそうにありません', lec: 'このおくれだと、のりつぎにまにあいそうにありません', rom: 'kono okure da to, noritsugi ni maniaisō ni arimasen', lit: 'con este retraso parece que no llegaré a tiempo al enlace' },
      ko: { t: '이렇게 늦으면 환승편을 놓칠 것 같아요', rom: 'ireoke neujeumyeon hwanseungpyeoneul nochil geot gatayo', lit: 'si se retrasa así, creo que perderé el vuelo de conexión' },
      zh: { t: '晚了这么久，我要赶不上转机了', rom: 'wǎnle zhème jiǔ, wǒ yào gǎn bu shàng zhuǎnjī le', lit: 'con tanto retraso, no voy a llegar al vuelo de conexión', nota: '转机 es la conexión entre vuelos; entre trenes o líneas, 换乘.' }
    },
    {
      id: 'he-perdido-el-tren', nivel: 1, grupo: 'Buscar otra opción', ver: ['he-perdido-el-vuelo'],
      nota: '«Perder» un transporte: miss, rater, perdere, verpassen; ja y zh dicen «no llegar a tiempo» (乗り遅れる, 没赶上) y ko «dejar escapar» (놓치다).',
      es: 'He perdido el tren de las diez. ¿Qué puedo hacer?',
      en: 'I missed the ten o\'clock train. What can I do?',
      fr: 'J\'ai raté le train de dix heures. Qu\'est-ce que je peux faire ?',
      it: 'Ho perso il treno delle dieci. Cosa posso fare?',
      de: 'Ich habe den Zug um zehn verpasst. Was kann ich jetzt machen?',
      ja: { t: '十時の電車に乗り遅れてしまいました。どうすればいいですか', lec: 'じゅうじのでんしゃにのりおくれてしまいました。どうすればいいですか', rom: 'jūji no densha ni noriokurete shimaimashita. dō sureba ii desu ka', nota: '〜てしまいました añade «sin querer, por desgracia».' },
      ko: { t: '열 시 기차를 놓쳤는데 어떻게 하면 돼요?', rom: 'yeol si gichareul nochyeonneunde eotteoke hamyeon dwaeyo?' },
      zh: { t: '我没赶上十点的火车，现在怎么办？', rom: 'wǒ méi gǎnshàng shí diǎn de huǒchē, xiànzài zěnme bàn?' }
    },
    {
      id: 'puedo-cambiar-el-billete', nivel: 1, grupo: 'Buscar otra opción',
      es: { t: '¿Puedo cambiar el billete?', alt: [{ t: '¿Puedo cambiar el boleto?', zona: 'Latinoamérica' }] },
      en: 'Can I change my ticket?',
      fr: 'Est-ce que je peux changer mon billet ?',
      it: 'Posso cambiare il biglietto?',
      de: { t: 'Kann ich mein Ticket umbuchen?', nota: 'umbuchen = pasar una reserva o un billete a otra fecha u hora.' },
      ja: { t: 'チケットを変更できますか', lec: 'チケットをへんこうできますか', rom: 'chiketto o henkō dekimasu ka', nota: 'Con billetes de tren también se dice 切符 (kippu).' },
      ko: { t: '표를 변경할 수 있어요?', rom: 'pyoreul byeongyeonghal su isseoyo?' },
      zh: { t: '可以改签吗？', rom: 'kěyǐ gǎiqiān ma?', nota: '改签 es cambiar la fecha o la hora de un billete de tren o avión.' }
    },
    {
      id: 'hay-algun-otro-hoy', tipo: 'patron', nivel: 1, grupo: 'Buscar otra opción', sentido: 'otro tren, vuelo o autobús',
      es: '¿Hay algún otro ___ hoy?',
      en: 'Is there another ___ today?',
      fr: 'Il y a un autre ___ aujourd\'hui ?',
      it: 'C\'è un altro ___ oggi?',
      de: { t: 'Gibt es heute noch einen anderen ___?', nota: 'einen anderen con masculinos (Zug, Flug, Bus).' },
      ja: { t: '今日、ほかの___はありますか', lec: 'きょう、ほかの___はありますか', rom: 'kyō, hoka no ___ wa arimasu ka' },
      ko: { t: '오늘 다른 ___ 있어요?', rom: 'oneul dareun ___ isseoyo?' },
      zh: { t: '今天还有别的___吗？', rom: 'jīntiān hái yǒu bié de ___ ma?' },
      ejemplos: [
        {
          es: '¿Hay algún otro vuelo hoy?', en: 'Is there another flight today?', fr: 'Il y a un autre vol aujourd\'hui ?', it: 'C\'è un altro volo oggi?', de: 'Gibt es heute noch einen anderen Flug?',
          ja: { t: '今日、ほかの便はありますか', lec: 'きょう、ほかのびんはありますか', rom: 'kyō, hoka no bin wa arimasu ka' }, ko: { t: '오늘 다른 항공편 있어요?', rom: 'oneul dareun hanggongpyeon isseoyo?' }, zh: { t: '今天还有别的航班吗？', rom: 'jīntiān hái yǒu bié de hángbān ma?' }
        },
        {
          es: '¿Hay algún otro tren hoy?', en: 'Is there another train today?', fr: 'Il y a un autre train aujourd\'hui ?', it: 'C\'è un altro treno oggi?', de: 'Gibt es heute noch einen anderen Zug?',
          ja: { t: '今日、ほかの電車はありますか', lec: 'きょう、ほかのでんしゃはありますか', rom: 'kyō, hoka no densha wa arimasu ka' }, ko: { t: '오늘 다른 기차 있어요?', rom: 'oneul dareun gicha isseoyo?' }, zh: { t: '今天还有别的火车吗？', rom: 'jīntiān hái yǒu bié de huǒchē ma?' }
        }
      ]
    },
    {
      id: 'me-pueden-poner-en-el-siguiente', nivel: 2, grupo: 'Buscar otra opción',
      es: '¿Me pueden poner en el siguiente vuelo?',
      en: 'Can you put me on the next flight?',
      fr: 'Vous pouvez me mettre sur le prochain vol ?',
      it: 'Mi potete mettere sul prossimo volo?',
      de: 'Können Sie mich auf den nächsten Flug umbuchen?',
      ja: { t: '次の便に変更してもらえますか', lec: 'つぎのびんにへんこうしてもらえますか', rom: 'tsugi no bin ni henkō shite moraemasu ka' },
      ko: { t: '다음 비행기로 바꿔 주실 수 있어요?', rom: 'daeum bihaenggiro bakkwo jusil su isseoyo?' },
      zh: { t: '能帮我改到下一班吗？', rom: 'néng bāng wǒ gǎi dào xià yì bān ma?', nota: '一 se lee yì delante de 班.' }
    },
    {
      id: 'tengo-que-pagar-la-diferencia', nivel: 2, grupo: 'Buscar otra opción',
      es: '¿Tengo que pagar la diferencia?',
      en: 'Do I have to pay the difference?',
      fr: 'Je dois payer la différence ?',
      it: 'Devo pagare la differenza?',
      de: { t: 'Muss ich den Aufpreis zahlen?', lit: '¿tengo que pagar el recargo?' },
      ja: { t: '差額を払う必要がありますか', lec: 'さがくをはらうひつようがありますか', rom: 'sagaku o harau hitsuyō ga arimasu ka' },
      ko: { t: '차액을 내야 하나요?', rom: 'chaaegeul naeya hanayo?' },
      zh: { t: '要补差价吗？', rom: 'yào bǔ chājià ma?' }
    },
    {
      id: 'tengo-derecho-a-compensacion', nivel: 3, grupo: 'Buscar otra opción',
      nota: 'En la Unión Europea, los retrasos largos y las cancelaciones pueden dar derecho a compensación: pregunta siempre y guarda los justificantes.',
      es: '¿Tengo derecho a alguna compensación?',
      en: 'Am I entitled to compensation?',
      fr: 'J\'ai droit à une indemnisation ?',
      it: 'Ho diritto a un risarcimento?',
      de: 'Habe ich Anspruch auf eine Entschädigung?',
      ja: { t: '補償はありますか', lec: 'ほしょうはありますか', rom: 'hoshō wa arimasu ka', lit: '¿hay compensación?' },
      ko: { t: '보상받을 수 있나요?', rom: 'bosangbadeul su innayo?', lit: '¿puedo recibir compensación?' },
      zh: { t: '有赔偿吗？', rom: 'yǒu péicháng ma?', lit: '¿hay compensación?' }
    },
    {
      id: 'mi-maleta-no-ha-llegado', nivel: 1, grupo: 'Equipaje',
      nota: 'Antes de salir de la zona de recogida, ve al mostrador de equipajes con la tarjeta de embarque y el resguardo de la maleta.',
      es: { t: 'Mi maleta no ha llegado', alt: [{ t: 'Me han perdido la maleta', nota: 'Más coloquial y acusador.' }] },
      en: { t: 'My suitcase hasn\'t arrived', alt: [{ t: 'They\'ve lost my luggage' }] },
      fr: 'Ma valise n\'est pas arrivée',
      it: 'La mia valigia non è arrivata',
      de: 'Mein Koffer ist nicht angekommen',
      ja: { t: '荷物が出てこないんですが', lec: 'にもつがでてこないんですが', rom: 'nimotsu ga dete konai n desu ga', lit: 'mi equipaje no sale' },
      ko: { t: '제 짐이 안 나왔어요', rom: 'je jimi an nawasseoyo', lit: 'mi equipaje no ha salido' },
      zh: { t: '我的行李没到', rom: 'wǒ de xíngli méi dào', alt: [{ t: '我的行李丢了', rom: 'wǒ de xíngli diū le', lit: 'mi equipaje se ha perdido' }] }
    },
    {
      id: 'donde-reclamo-la-maleta', nivel: 1, grupo: 'Equipaje',
      es: '¿Dónde puedo reclamar una maleta perdida?',
      en: 'Where can I report lost luggage?',
      fr: 'Où est-ce que je peux déclarer un bagage perdu ?',
      it: { t: 'Dov\'è l\'ufficio bagagli smarriti?', lit: '¿dónde está la oficina de equipajes extraviados?' },
      de: 'Wo kann ich verlorenes Gepäck melden?',
      ja: { t: '荷物の紛失はどこに届ければいいですか', lec: 'にもつのふんしつはどこにとどければいいですか', rom: 'nimotsu no funshitsu wa doko ni todokereba ii desu ka' },
      ko: { t: '짐 분실 신고는 어디서 해요?', rom: 'jim bunsil singoneun eodiseo haeyo?' },
      zh: { t: '行李丢了，在哪儿登记？', rom: 'xíngli diū le, zài nǎr dēngjì?' }
    },
    {
      id: 'mi-maleta-ha-llegado-rota', nivel: 2, grupo: 'Equipaje',
      es: 'Mi maleta ha llegado rota',
      en: 'My suitcase arrived damaged',
      fr: 'Ma valise est arrivée abîmée',
      it: 'La mia valigia è arrivata rotta',
      de: 'Mein Koffer ist beschädigt angekommen',
      ja: { t: 'スーツケースが壊れていたんですが', lec: 'スーツケースがこわれていたんですが', rom: 'sūtsukēsu ga kowarete ita n desu ga' },
      ko: { t: '캐리어가 망가져서 왔어요', rom: 'kaerieoga manggajyeoseo wasseoyo', nota: '캐리어 (del inglés carrier) es la maleta con ruedas.' },
      zh: { t: '我的行李箱摔坏了', rom: 'wǒ de xínglixiāng shuāihuài le', lit: 'mi maleta se ha roto de un golpe' }
    },
    {
      id: 'me-la-llevan-al-hotel', nivel: 2, grupo: 'Equipaje', sentido: 'cuando aparezca la maleta perdida',
      es: '¿Me la pueden llevar al hotel?',
      en: 'Can you deliver it to my hotel?',
      fr: 'Vous pouvez me la livrer à l\'hôtel ?',
      it: 'Me la potete consegnare in albergo?',
      de: { t: 'Können Sie ihn mir ins Hotel bringen?', nota: 'ihn = der Koffer.' },
      ja: { t: 'ホテルに届けてもらえますか', lec: 'ホテルにとどけてもらえますか', rom: 'hoteru ni todokete moraemasu ka' },
      ko: { t: '호텔로 보내 주실 수 있어요?', rom: 'hotello bonae jusil su isseoyo?' },
      zh: { t: '能送到我住的酒店吗？', rom: 'néng sòng dào wǒ zhù de jiǔdiàn ma?' }
    }
  ]
});
