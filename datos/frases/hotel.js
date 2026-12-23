/* Frases · Alojamiento */
LINGO.tema('hotel', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'En EE. UU. «double room» es ambiguo (puede ser una cama grande o dos camas): lo seguro es pedir «a king room», con una cama grande, o «a room with two beds».',
    it: 'Una camera doppia es una habitación para dos personas; si quieres una cama de matrimonio, pide una camera matrimoniale.',
    ja: 'ホテルの部屋 se anuncia con préstamos del inglés: シングル (individual), ダブル (una cama grande) y ツイン (dos camas).',
    zh: '退房 (tuìfáng, «salir de la habitación») es la palabra para hacer el check-out; 发票 (fāpiào) es la factura fiscal oficial, no el simple recibo.'
  },
  items: [
    {
      id: 'tengo-una-reserva', nivel: 1,
      es: 'Tengo una reserva',
      en: 'I have a reservation',
      fr: { t: "J'ai une réservation", alt: [{ t: "J'ai réservé une chambre", lit: 'he reservado una habitación' }] },
      it: 'Ho una prenotazione',
      de: { t: 'Ich habe eine Reservierung', alt: [{ t: 'Ich habe ein Zimmer gebucht', lit: 'he reservado una habitación' }] },
      ja: { t: '予約しています', lec: 'よやくしています', rom: 'yoyaku shite imasu', lit: 'he reservado', nota: 'Al llegar se suele encadenar con el nombre: 予約した___です.' },
      ko: { t: '예약했어요', rom: 'yeyakaesseoyo', lit: 'hice una reserva', nota: 'En pasado es lo natural al presentarse en recepción.' },
      zh: { t: '我预订了房间', rom: 'wǒ yùdìng le fángjiān', lit: 'reservé una habitación', alt: [{ t: '我有预订', rom: 'wǒ yǒu yùdìng' }] }
    },
    {
      id: 'reserva-a-nombre-de', nivel: 1, tipo: 'patron',
      nota: 'La respuesta típica cuando recepción pregunta a nombre de quién está la reserva. Enseñar la confirmación en el móvil ahorra deletrear apellidos difíciles.',
      es: 'He reservado a nombre de ___',
      en: 'I booked under the name ___',
      fr: "J'ai réservé au nom de ___",
      it: 'Ho prenotato a nome di ___',
      de: 'Ich habe auf den Namen ___ gebucht',
      ja: { t: '___の名前で予約しています', lec: '___のなまえでよやくしています', rom: '___ no namae de yoyaku shite imasu', lit: 'he reservado con el nombre de ___' },
      ko: { t: '___ 이름으로 예약했어요', rom: '___ ireumeuro yeyakaesseoyo', lit: 'reservé con el nombre de ___' },
      zh: { t: '是用___的名字预订的', rom: 'shì yòng ___ de míngzi yùdìng de', lit: 'se reservó usando el nombre de ___' },
      ejemplos: [
        {
          es: 'He reservado a nombre de Alex',
          en: 'I booked under the name Alex',
          fr: "J'ai réservé au nom d'Alex",
          it: 'Ho prenotato a nome di Alex',
          de: 'Ich habe auf den Namen Alex gebucht',
          ja: { t: 'アレックスの名前で予約しています', lec: 'アレックスのなまえでよやくしています', rom: 'Arekkusu no namae de yoyaku shite imasu' },
          ko: { t: '알렉스 이름으로 예약했어요', rom: 'allekseu ireumeuro yeyakaesseoyo' },
          zh: { t: '是用亚历克斯的名字预订的', rom: 'shì yòng Yàlìkèsī de míngzi yùdìng de' }
        }
      ]
    },
    {
      id: 'habitacion-doble', nivel: 1,
      nota: 'Comprueba si «doble» significa dos personas o una cama grande: no es lo mismo en todos los países.',
      es: 'Quería una habitación doble',
      en: "I'd like a double room",
      fr: 'Je voudrais une chambre double',
      it: { t: 'Vorrei una camera doppia', nota: 'Doppia = para dos personas; matrimoniale = una cama grande.' },
      de: 'Ich hätte gern ein Doppelzimmer',
      ja: { t: 'ダブルルームをお願いします', lec: 'ダブルルームをおねがいします', rom: 'daburu rūmu o onegaishimasu', nota: 'En Japón ダブル suele ser una cama grande; dos camas separadas son ツイン (tsuin).' },
      ko: { t: '더블룸으로 부탁드려요', rom: 'deobeullumeuro butakdeuryeoyo', nota: 'Como en Japón, 더블 es una cama grande; dos camas son 트윈 (teuwin).' },
      zh: { t: '我想要一间双人间', rom: 'wǒ xiǎng yào yì jiān shuāngrénjiān', lit: 'quiero una habitación para dos', nota: 'Una cama grande es 大床房 (dàchuángfáng); dos camas, 双床房 (shuāngchuángfáng).' }
    },
    {
      id: 'habitacion-individual', nivel: 1,
      es: 'Quería una habitación individual',
      en: "I'd like a single room",
      fr: 'Je voudrais une chambre simple',
      it: 'Vorrei una camera singola',
      de: 'Ich hätte gern ein Einzelzimmer',
      ja: { t: 'シングルルームをお願いします', lec: 'シングルルームをおねがいします', rom: 'shinguru rūmu o onegaishimasu' },
      ko: { t: '싱글룸으로 부탁드려요', rom: 'singgeullumeuro butakdeuryeoyo' },
      zh: { t: '我想要一间单人间', rom: 'wǒ xiǎng yào yì jiān dānrénjiān' }
    },
    {
      id: 'a-que-hora-es-el-desayuno', nivel: 1,
      es: '¿A qué hora es el desayuno?',
      en: 'What time is breakfast?',
      fr: 'À quelle heure est servi le petit-déjeuner ?',
      it: 'A che ora è servita la colazione?',
      de: 'Um wie viel Uhr gibt es Frühstück?',
      ja: { t: '朝食は何時からですか', lec: 'ちょうしょくはなんじからですか', rom: 'chōshoku wa nanji kara desu ka', lit: '¿desde qué hora es el desayuno?', nota: 'Como suele ser bufé con horario, lo natural es preguntar desde qué hora.' },
      ko: { t: '아침 식사는 몇 시부터예요?', rom: 'achim siksaneun myeot sibuteoyeyo', lit: '¿desde qué hora es el desayuno?' },
      zh: { t: '早餐几点开始？', rom: 'zǎocān jǐ diǎn kāishǐ?', lit: '¿a qué hora empieza el desayuno?' }
    },
    {
      id: 'a-que-hora-hay-que-dejar-la-habitacion', nivel: 1,
      es: '¿A qué hora hay que dejar la habitación?',
      en: { t: 'What time do we have to check out?', alt: [{ t: 'What time is checkout?' }] },
      fr: 'À quelle heure faut-il libérer la chambre ?',
      it: 'A che ora bisogna lasciare la camera?',
      de: { t: 'Um wie viel Uhr ist der Check-out?', alt: [{ t: 'Bis wann muss man das Zimmer räumen?', lit: '¿hasta cuándo hay que desalojar la habitación?' }] },
      ja: { t: 'チェックアウトは何時ですか', lec: 'チェックアウトはなんじですか', rom: 'chekkuauto wa nanji desu ka', nota: 'En muchos hoteles japoneses es a las 10 u 11, y salir más tarde puede cobrarse.' },
      ko: { t: '체크아웃은 몇 시예요?', rom: 'chekeuauseun myeot siyeyo?' },
      zh: { t: '几点退房？', rom: 'jǐ diǎn tuìfáng?', lit: '¿a qué hora se sale de la habitación?' }
    },
    {
      id: 'la-tarjeta-no-funciona', nivel: 1,
      nota: 'Las tarjetas de banda magnética se desmagnetizan con facilidad (por ejemplo, junto a otra tarjeta o al imán de una funda); recepción la rehace en un momento.',
      es: 'La tarjeta no funciona',
      en: "The key card doesn't work",
      fr: 'La carte ne marche pas',
      it: { t: 'La chiave magnetica non funziona', nota: 'Tessera es más bien carné o tarjeta de socio; la del hotel es la chiave magnetica.' },
      de: 'Die Karte funktioniert nicht',
      ja: { t: 'カードキーが使えません', lec: 'カードキーがつかえません', rom: 'kādo kī ga tsukaemasen' },
      ko: { t: '카드키가 안 돼요', rom: 'kadeukiga an dwaeyo', lit: 'la tarjeta-llave no funciona' },
      zh: { t: '房卡打不开门', rom: 'fángkǎ dǎ bu kāi mén', lit: 'la tarjeta no abre la puerta' }
    },
    {
      id: 'puedo-dejar-el-equipaje', nivel: 1,
      es: '¿Puedo dejar el equipaje aquí?',
      en: 'Can I leave my luggage here?',
      fr: 'Est-ce que je peux laisser mes bagages ici ?',
      it: 'Posso lasciare qui i bagagli?',
      de: 'Kann ich mein Gepäck hier lassen?',
      ja: { t: '荷物を預かってもらえますか', lec: 'にもつをあずかってもらえますか', rom: 'nimotsu o azukatte moraemasu ka', lit: '¿pueden guardarme el equipaje?', nota: 'Es la fórmula natural de hotel: no preguntas si puedes «dejarlo», pides que lo guarden.' },
      ko: { t: '짐을 보관해 주시겠어요?', rom: 'jimeul bogwanhae jusigesseoyo?', lit: '¿me lo podrían guardar?' },
      zh: { t: '可以寄存行李吗？', rom: 'kěyǐ jìcún xíngli ma?', lit: '¿se puede depositar el equipaje?' }
    },
    {
      id: 'hay-wifi', nivel: 1,
      es: '¿Hay wifi?',
      en: 'Is there Wi-Fi?',
      fr: "Est-ce qu'il y a le wifi ?",
      it: "C'è il wifi?",
      de: { t: 'Gibt es WLAN?', nota: 'En alemán se dice casi siempre WLAN, no wifi.' },
      ja: { t: 'Wi-Fiはありますか', rom: 'waifai wa arimasu ka' },
      ko: { t: '와이파이가 있어요?', rom: 'waipaiga isseoyo?' },
      zh: { t: '有无线网吗？', rom: 'yǒu wúxiànwǎng ma?', nota: 'Wi-Fi se entiende, pero 无线网 es la palabra china; a veces piden registrarse con un número de móvil.' }
    },
    {
      id: 'cual-es-la-contrasena-del-wifi', nivel: 1,
      es: '¿Cuál es la contraseña del wifi?',
      en: "What's the Wi-Fi password?",
      fr: 'Quel est le mot de passe du wifi ?',
      it: 'Qual è la password del wifi?',
      de: { t: 'Wie lautet das WLAN-Passwort?', lit: '¿cómo suena el password?', nota: 'Wie lautet es la fórmula alemana para preguntar códigos, nombres y contraseñas.' },
      ja: { t: 'Wi-Fiのパスワードは何ですか', lec: 'Wi-Fiのパスワードはなんですか', rom: 'waifai no pasuwādo wa nan desu ka' },
      ko: { t: '와이파이 비밀번호가 뭐예요?', rom: 'waipai bimilbeonhoga mwoyeyo?' },
      zh: { t: '无线网密码是什么？', rom: 'wúxiànwǎng mìmǎ shì shénme?' }
    },
    {
      id: 'la-factura-por-favor', nivel: 1,
      nota: 'Factura, cuenta, recibo y comprobante fiscal no son siempre lo mismo. Si lo necesitas para la empresa, dilo expresamente.',
      es: 'La factura, por favor',
      en: { t: 'The bill, please', alt: [{ t: 'Could I have the invoice, please?', nota: 'Si necesitas el documento formal para justificar gastos.' }] },
      fr: 'La facture, s\'il vous plaît',
      it: { t: 'Il conto, per favore', nota: 'Conto es la cuenta final; fattura es el documento fiscal.', alt: [{ t: 'La fattura, per favore' }] },
      de: 'Die Rechnung, bitte',
      ja: { t: 'お会計をお願いします', lec: 'おかいけいをおねがいします', rom: 'okaikei o onegaishimasu', lit: 'el pago, por favor', nota: 'El justificante de pago es 領収書 (ryōshūsho); 請求書 es una factura a pagar.' },
      ko: { t: '계산서 주세요', rom: 'gyesanseo juseyo', lit: 'deme la cuenta', nota: '영수증 (yeongsujeung) es el recibo tras pagar.' },
      zh: { t: '请给我账单', rom: 'qǐng gěi wǒ zhàngdān', lit: 'deme la cuenta', nota: 'Si es para justificar gastos en China, pide 发票 (fāpiào), la factura fiscal oficial.' }
    },
    {
      id: 'me-despierta-a-las-siete', nivel: 2,
      es: '¿Me puede despertar a las siete?',
      en: 'Could you give me a wake-up call at seven?',
      fr: 'Pourriez-vous me réveiller à sept heures ?',
      it: 'Può svegliarmi alle sette?',
      de: 'Könnten Sie mich um sieben Uhr wecken?',
      ja: { t: '七時にモーニングコールをお願いします', lec: 'しちじにモーニングコールをおねがいします', rom: 'shichiji ni mōningu kōru o onegaishimasu', nota: 'El servicio se llama モーニングコール, préstamo de "morning call".' },
      ko: { t: '일곱 시에 모닝콜을 부탁드려요', rom: 'ilgop sie moningkoreul butakdeuryeoyo', nota: 'El horario usa número nativo: 일곱 시, no 칠 시.' },
      zh: { t: '请在七点打电话叫醒我', rom: 'qǐng zài qī diǎn dǎ diànhuà jiàoxǐng wǒ', lit: 'a las siete llame por teléfono y despiérteme' }
    },
    {
      id: 'me-voy-manana', nivel: 2, sentido: 'avisar en recepción de la salida',
      es: 'Me voy mañana',
      en: { t: "I'm checking out tomorrow", nota: 'En el hotel, checking out comunica exactamente lo que recepción necesita saber.' },
      fr: 'Je pars demain',
      it: 'Parto domani',
      de: { t: 'Ich reise morgen ab', lit: 'parto mañana', alt: [{ t: 'Ich checke morgen aus' }] },
      ja: { t: '明日チェックアウトします', lec: 'あしたチェックアウトします', rom: 'ashita chekkuauto shimasu' },
      ko: { t: '내일 체크아웃해요', rom: 'naeil chekeuautaeyo' },
      zh: { t: '我明天退房', rom: 'wǒ míngtiān tuìfáng', lit: 'mañana dejo la habitación' }
    },
    {
      id: 'tiene-un-adaptador-de-enchufe', nivel: 2,
      es: '¿Tiene un adaptador de enchufe?',
      en: 'Do you have a plug adapter?',
      fr: 'Avez-vous un adaptateur de prise ?',
      it: 'Ha un adattatore per la presa?',
      de: { t: 'Haben Sie einen Reiseadapter?', alt: [{ t: 'Haben Sie einen Steckeradapter?' }] },
      ja: { t: '変換プラグはありますか', lec: 'へんかんプラグはありますか', rom: 'henkan puragu wa arimasu ka', nota: 'Japón usa clavijas planas tipo A y 100 voltios; comprueba además el voltaje de tu aparato.' },
      ko: { t: '변환 플러그가 있어요?', rom: 'byeonhwan peulleoguga isseoyo?', nota: 'Corea usa enchufes redondos de dos clavijas, parecidos a muchos europeos.' },
      zh: { t: '有转换插头吗？', rom: 'yǒu zhuǎnhuàn chātóu ma?', nota: 'En China conviven varios tipos de enchufe; un adaptador universal es muy útil.' }
    },
    {
      id: 'no-hay-agua-caliente', nivel: 2, sentido: 'queja en recepción',
      es: 'No hay agua caliente',
      en: "There's no hot water",
      fr: 'Il n\'y a pas d\'eau chaude',
      it: 'Non c\'è acqua calda',
      de: 'Es gibt kein warmes Wasser',
      ja: { t: 'お湯が出ません', lec: 'おゆがでません', rom: 'oyu ga demasen', lit: 'no sale agua caliente', nota: 'En japonés el agua caliente (お湯) y la fría (水) son palabras distintas, no agua + adjetivo.' },
      ko: { t: '온수가 안 나와요', rom: 'onsuga an nawayo', lit: 'el agua caliente no sale' },
      zh: { t: '没有热水', rom: 'méiyǒu rèshuǐ' }
    },
    {
      id: 'el-aire-acondicionado-no-funciona', nivel: 2,
      es: 'El aire acondicionado no funciona',
      en: { t: "The air conditioning isn't working", alt: [{ t: "The AC doesn't work", reg: 'informal' }] },
      fr: { t: 'L\'air conditionné ne marche pas', alt: [{ t: 'La climatisation ne marche pas', nota: 'La clim, en el habla.' }] },
      it: 'L\'aria condizionata non funziona',
      de: 'Die Klimaanlage funktioniert nicht',
      ja: { t: 'エアコンが使えません', lec: 'エアコンがつかえません', rom: 'eakon ga tsukaemasen', lit: 'el aire no se puede usar', nota: 'Terminar con んですが (n desu ga) suaviza la queja: エアコンが使えないんですが.' },
      ko: { t: '에어컨이 안 돼요', rom: 'eeokeoni an dwaeyo' },
      zh: { t: '空调坏了', rom: 'kōngtiáo huài le', lit: 'el aire acondicionado está roto' }
    },
    {
      id: 'puedo-cambiar-de-habitacion', nivel: 2,
      es: '¿Puedo cambiar de habitación?',
      en: 'Could I change to another room?',
      fr: 'Est-ce que je peux changer de chambre ?',
      it: 'Posso cambiare camera?',
      de: 'Kann ich das Zimmer wechseln?',
      ja: { t: '部屋を変えてもらえますか', lec: 'へやをかえてもらえますか', rom: 'heya o kaete moraemasu ka', lit: '¿pueden cambiarme la habitación?' },
      ko: { t: '방을 바꿀 수 있어요?', rom: 'bangeul bakkul su isseoyo?', alt: [{ t: '방을 바꿔 주시겠어요?', rom: 'bangeul bakkwo jusigesseoyo?', lit: '¿me la podrían cambiar?', nota: 'Más suave: pide el favor en vez del permiso.' }] },
      zh: { t: '可以换房间吗？', rom: 'kěyǐ huàn fángjiān ma?' }
    },
    {
      id: 'hace-mucho-ruido', nivel: 2, sentido: 'queja en recepción por el ruido',
      es: 'Hay mucho ruido',
      en: "It's very noisy",
      fr: 'Il y a beaucoup de bruit',
      it: 'C\'è molto rumore',
      de: 'Es ist sehr laut',
      ja: { t: 'とてもうるさいです', rom: 'totemo urusai desu', nota: 'Si identificas el origen, dilo: 隣の部屋がうるさいです (la habitación de al lado es ruidosa) ayuda mucho a recepción.' },
      ko: { t: '너무 시끄러워요', rom: 'neomu sikkeureowoyo', lit: 'es demasiado ruidoso' },
      zh: { t: '太吵了', rom: 'tài chǎo le', lit: 'demasiado ruidoso' }
    },
    {
      id: 'me-he-dejado-la-llave-dentro', nivel: 2,
      es: { t: 'Me he dejado la llave dentro', alt: [{ t: 'Me he quedado fuera de la habitación' }] },
      en: { t: "I've locked myself out of my room", nota: 'La forma natural: no se explica dónde está la llave, se dice que te has quedado fuera.', alt: [{ t: 'I left my key in the room' }] },
      fr: 'J\'ai laissé la clé dans la chambre',
      it: 'Ho lasciato la chiave in camera',
      de: { t: 'Ich habe mich ausgesperrt', lit: 'me he encerrado fuera', nota: 'Una sola palabra lo dice todo: la situación es tan común que tiene verbo propio.' },
      ja: { t: '鍵を部屋に忘れました', lec: 'かぎをへやにわすれました', rom: 'kagi o heya ni wasuremashita', lit: 'me olvidé la llave en la habitación' },
      ko: { t: '열쇠를 방 안에 두고 왔어요', rom: 'yeolsoereul bang ane dugo wasseoyo', lit: 'dejé la llave dentro de la habitación y salí' },
      zh: { t: '我把房卡忘在房间里了', rom: 'wǒ bǎ fángkǎ wàng zài fángjiān lǐ le', lit: 'la tarjeta (把) la olvidé en la habitación', nota: 'Otro ejemplo de la construcción con 把 que adelanta el objeto.' }
    },
    {
      id: 'me-puede-llamar-un-taxi', nivel: 2,
      es: '¿Me puede llamar un taxi?',
      en: 'Could you call me a taxi?',
      fr: 'Pourriez-vous m\'appeler un taxi ?',
      it: 'Può chiamarmi un taxi?',
      de: 'Können Sie mir ein Taxi rufen?',
      ja: { t: 'タクシーを呼んでもらえますか', lec: 'タクシーをよんでもらえますか', rom: 'takushī o yonde moraemasu ka', lit: '¿pueden llamarme un taxi?' },
      ko: { t: '택시를 불러 주시겠어요?', rom: 'taeksireul bulleo jusigesseoyo?' },
      zh: { t: '能帮我叫一辆出租车吗？', rom: 'néng bāng wǒ jiào yí liàng chūzūchē ma?', nota: 'En China lo habitual es pedirlo tú con una app de taxis en el móvil: recepción puede ayudarte a configurarla.' }
    },
    {
      id: 'hay-servicio-de-habitaciones', nivel: 2,
      es: '¿Hay servicio de habitaciones?',
      en: 'Is there room service?',
      fr: { t: 'Est-ce qu\'il y a un service d\'étage ?', nota: 'Service d\'étage es el término francés de hostelería; en la práctica se oye mucho room service.', alt: [{ t: 'Est-ce qu\'il y a un room service ?' }] },
      it: 'C\'è il servizio in camera?',
      de: 'Gibt es Zimmerservice?',
      ja: { t: 'ルームサービスはありますか', rom: 'rūmu sābisu wa arimasu ka' },
      ko: { t: '룸서비스가 있어요?', rom: 'rumseobiseuga isseoyo?' },
      zh: { t: '有客房服务吗？', rom: 'yǒu kèfáng fúwù ma?' }
    }
  ]
});
