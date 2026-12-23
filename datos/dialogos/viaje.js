/* Diálogos · De viaje */
/* Diez conversaciones de viaje, turno a turno.
   A eres tú (el viajero); B es el nativo, con su rol en español en su primer turno. */

LINGO.dialogo('en-la-cafeteria', {
  grupo: 'De viaje',
  nivel: 1,
  titulo: 'En la cafetería',
  resumen: 'Pedir café y comida, preguntar el precio y pagar.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Buenos días. Un café con leche, por favor.',
      en: 'Good morning. A latte, please.',
      fr: { t: 'Bonjour ! Un café crème, s\'il vous plaît.', nota: 'En Francia primero se saluda: pedir sin un «bonjour» inicial suena brusco.' },
      it: 'Buongiorno. Un cappuccino, per favore.',
      de: 'Guten Morgen. Einen Milchkaffee, bitte.',
      ja: { t: 'すみません、カフェラテを一つください', lec: 'すみません、カフェラテをひとつください', rom: 'sumimasen, kaferate o hitotsu kudasai' },
      ko: { t: '안녕하세요. 카페라떼 하나 주세요', rom: 'annyeonghaseyo. Kaperatte hana juseyo' },
      zh: { t: '你好，我要一杯拿铁', rom: 'nǐhǎo, wǒ yào yì bēi nátiě' }
    },
    {
      quien: 'B', rol: 'Camarera',
      es: '¿Para tomar aquí o para llevar?',
      en: 'For here or to go?',
      fr: 'Sur place ou à emporter ?',
      it: 'Al tavolo o da asporto?',
      de: 'Für hier oder zum Mitnehmen?',
      ja: { t: '店内でお召し上がりですか、お持ち帰りですか', lec: 'てんないでおめしあがりですか、おもちかえりですか', rom: 'tennai de omeshiagari desu ka, omochikaeri desu ka' },
      ko: { t: '매장에서 드실까요, 포장해 드릴까요', rom: 'maejangeseo deusilkkayo, pojanghae deurilkkayo' },
      zh: { t: '在这儿喝还是带走', rom: 'zài zhèr hē háishi dàizǒu' }
    },
    {
      quien: 'A',
      es: 'Aquí. Y un croissant, por favor.',
      en: 'Here. And a croissant, please.',
      fr: 'Sur place. Et un croissant, s\'il vous plaît.',
      it: 'Al tavolo. E un cornetto, per favore.',
      de: 'Hier, bitte. Und ein Croissant.',
      ja: { t: '店内で。あと、クロワッサンもください', lec: 'てんないで。あと、クロワッサンもください', rom: 'tennai de. Ato, kurowassan mo kudasai' },
      ko: { t: '여기서요. 크루아상도 하나 주세요', rom: 'yeogiseoyo. Keuruasangdo hana juseyo' },
      zh: { t: '在这儿。再要一个可颂', rom: 'zài zhèr. Zài yào yí ge kěsòng' }
    },
    {
      quien: 'B',
      es: 'Claro, ahora mismo se lo preparo.',
      en: 'Of course, I\'ll get that ready for you right away.',
      fr: 'Bien sûr, je vous prépare ça tout de suite.',
      it: 'Certo, glielo preparo subito.',
      de: 'Natürlich, ich mache es sofort fertig.',
      ja: { t: 'かしこまりました。すぐにお作りします', lec: 'かしこまりました。すぐにおつくりします', rom: 'kashikomarimashita. Sugu ni otsukuri shimasu' },
      ko: { t: '네, 바로 준비해 드리겠습니다', rom: 'ne, baro junbihae deurigetseumnida' },
      zh: { t: '好的，马上给您准备', rom: 'hǎo de, mǎshàng gěi nín zhǔnbèi' }
    },
    {
      quien: 'A',
      es: '¿Cuánto es todo?',
      en: 'How much is it all together?',
      fr: 'C\'est combien en tout ?',
      it: 'Quanto fa in tutto?',
      de: 'Was macht das alles zusammen?',
      ja: { t: '全部でいくらですか', lec: 'ぜんぶでいくらですか', rom: 'zenbu de ikura desu ka' },
      ko: { t: '전부 얼마예요', rom: 'jeonbu eolmayeyo' },
      zh: { t: '一共多少钱', rom: 'yígòng duōshao qián' }
    },
    {
      quien: 'B',
      es: 'Son cuatro euros cincuenta.',
      en: 'That\'s four dollars fifty.',
      fr: 'Ça fait quatre euros cinquante.',
      it: 'Sono quattro euro e cinquanta.',
      de: 'Das macht vier Euro fünfzig.',
      ja: { t: '八百円です', lec: 'はっぴゃくえんです', rom: 'happyakuen desu' },
      ko: { t: '9,500원이에요', rom: 'gucheon obaegwonieyo' },
      zh: { t: '四十五块', rom: 'sìshíwǔ kuài' }
    },
    {
      quien: 'A',
      es: '¿Puedo pagar con tarjeta?',
      en: 'Can I pay by card?',
      fr: 'Je peux payer par carte ?',
      it: 'Posso pagare con la carta?',
      de: 'Kann ich mit Karte zahlen?',
      ja: { t: 'カードで払えますか', lec: 'カードではらえますか', rom: 'kādo de haraemasu ka' },
      ko: { t: '카드로 계산할 수 있어요', rom: 'kadeuro gyesanhal su isseoyo' },
      zh: { t: '可以扫码付款吗', rom: 'kěyǐ sǎomǎ fùkuǎn ma', nota: 'En China lo habitual hoy es pagar con el móvil escaneando un código QR; la tarjeta física no siempre se acepta.' }
    },
    {
      quien: 'B',
      es: 'Sí, claro. Acerque la tarjeta al datáfono.',
      en: 'Sure. Just tap your card here.',
      fr: 'Oui, bien sûr. Approchez votre carte du terminal.',
      it: 'Certo. Avvicini la carta al lettore.',
      de: 'Ja, gern. Halten Sie die Karte hier an das Gerät.',
      ja: { t: 'はい。こちらの端末にタッチしてください', lec: 'はい。こちらのたんまつにタッチしてください', rom: 'hai. Kochira no tanmatsu ni tacchi shite kudasai' },
      ko: { t: '네, 여기에 카드 대 주세요', rom: 'ne, yeogie kadeu dae juseyo' },
      zh: { t: '可以，扫这个二维码就可以了', rom: 'kěyǐ, sǎo zhège èrwéimǎ jiù kěyǐ le' }
    }
  ]
});

LINGO.dialogo('en-el-taxi', {
  grupo: 'De viaje',
  nivel: 1,
  titulo: 'En el taxi',
  resumen: 'Dar la dirección, preguntar cuánto cuesta, parar y pagar.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: '¿Está libre? A la estación central, por favor.',
      en: 'Are you free? To Central Station, please.',
      fr: 'Vous êtes libre ? À la gare centrale, s\'il vous plaît.',
      it: 'È libero? Alla stazione centrale, per favore.',
      de: 'Sind Sie frei? Zum Hauptbahnhof, bitte.',
      ja: { t: 'すみません、中央駅までお願いします', lec: 'すみません、ちゅうおうえきまでおねがいします', rom: 'sumimasen, chūō-eki made onegaishimasu', nota: 'En Japón no abras ni cierres la puerta del taxi: el conductor la controla automáticamente desde su asiento.' },
      ko: { t: '기사님, 중앙역으로 가 주세요', rom: 'gisanim, jungangyeogeuro ga juseyo' },
      zh: { t: '师傅，请带我去中央火车站，地址在这里', rom: 'shīfu, qǐng dài wǒ qù zhōngyāng huǒchēzhàn, dìzhǐ zài zhèlǐ', nota: 'En China es muy normal enseñar al taxista la dirección escrita en el móvil, mejor en caracteres chinos.' }
    },
    {
      quien: 'B', rol: 'Taxista',
      es: 'Sí, suba. ¿Por la autopista o por el centro?',
      en: 'Yes, get in. Highway or through downtown?',
      fr: 'Oui, montez. Par l\'autoroute ou par le centre ?',
      it: 'Sì, salga. Preferisce l\'autostrada o il centro?',
      de: 'Ja, steigen Sie ein. Über die Autobahn oder durch die Innenstadt?',
      ja: { t: 'はい、どうぞ。高速をお使いになりますか、それとも下の道で行きますか', lec: 'はい、どうぞ。こうそくをおつかいになりますか、それともしたのみちでいきますか', rom: 'hai, dōzo. Kōsoku o otsukai ni narimasu ka, soretomo shita no michi de ikimasu ka' },
      ko: { t: '네, 타세요. 고속도로로 갈까요, 시내로 갈까요', rom: 'ne, taseyo. Gosokdororo galkkayo, sinaero galkkayo' },
      zh: { t: '上车吧。走高速还是走市区', rom: 'shàng chē ba. Zǒu gāosù háishi zǒu shìqū' }
    },
    {
      quien: 'A',
      es: 'Por el camino más rápido. ¿Cuánto tardaremos?',
      en: 'Whichever is faster. How long will it take?',
      fr: 'Le plus rapide. On met combien de temps ?',
      it: 'La strada più veloce. Quanto ci mettiamo?',
      de: 'Den schnellsten Weg. Wie lange dauert es?',
      ja: { t: '速い方でお願いします。どのくらいかかりますか', lec: 'はやいほうでおねがいします。どのくらいかかりますか', rom: 'hayai hō de onegaishimasu. Dono kurai kakarimasu ka' },
      ko: { t: '빠른 길로 가 주세요. 얼마나 걸릴까요', rom: 'ppareun gillo ga juseyo. Eolmana geollilkkayo' },
      zh: { t: '走最快的路。大概要多久', rom: 'zǒu zuì kuài de lù. Dàgài yào duōjiǔ' }
    },
    {
      quien: 'B',
      es: 'Unos veinte minutos, depende del tráfico.',
      en: 'About twenty minutes, depending on traffic.',
      fr: 'Une vingtaine de minutes, selon la circulation.',
      it: 'Una ventina di minuti, dipende dal traffico.',
      de: 'Etwa zwanzig Minuten, je nach Verkehr.',
      ja: { t: '道の混み具合によりますが、二十分くらいです', lec: 'みちのこみぐあいによりますが、にじゅっぷんくらいです', rom: 'michi no komiguai ni yorimasu ga, nijuppun kurai desu' },
      ko: { t: '20분쯤 걸려요. 차 막히는 정도에 따라 달라요', rom: 'isipbunjjeum geollyeoyo. Cha makineun jeongdoe ttara dallayo' },
      zh: { t: '大概二十分钟，要看路况', rom: 'dàgài èrshí fēnzhōng, yào kàn lùkuàng' }
    },
    {
      quien: 'A',
      es: 'Pare aquí, por favor. ¿Cuánto es?',
      en: 'You can stop here, please. How much is it?',
      fr: 'Vous pouvez vous arrêter ici, s\'il vous plaît. C\'est combien ?',
      it: 'Si fermi qui, per favore. Quanto le devo?',
      de: 'Halten Sie bitte hier. Was kostet es?',
      ja: { t: 'ここで止めてください。いくらですか', lec: 'ここでとめてください。いくらですか', rom: 'koko de tomete kudasai. Ikura desu ka' },
      ko: { t: '여기 세워 주세요. 얼마예요', rom: 'yeogi sewo juseyo. Eolmayeyo' },
      zh: { t: '请在这儿停。多少钱', rom: 'qǐng zài zhèr tíng. Duōshao qián' }
    },
    {
      quien: 'B',
      es: 'Catorce con ochenta. Puede pagar con tarjeta.',
      en: 'Fourteen eighty. You can pay by card.',
      fr: 'Quatorze euros quatre-vingts. Vous pouvez payer par carte.',
      it: 'Quattordici euro e ottanta. Può pagare con la carta.',
      de: 'Vierzehn Euro achtzig. Sie können mit Karte zahlen.',
      ja: { t: '四千八百円です。カードも使えます', lec: 'よんせんはっぴゃくえんです。カードもつかえます', rom: 'yonsen happyakuen desu. Kādo mo tsukaemasu' },
      ko: { t: '14,000원이에요. 카드로 결제하실 수 있어요', rom: 'man sacheonwonieyo. Kadeuro gyeoljehasil su isseoyo' },
      zh: { t: '六十八块，可以扫码', rom: 'liùshíbā kuài, kěyǐ sǎomǎ' }
    },
    {
      quien: 'A',
      es: 'Perfecto, aquí tiene. Muchas gracias.',
      en: 'Perfect, here you go. Thank you very much.',
      fr: 'Parfait, voilà. Merci beaucoup.',
      it: 'Perfetto, ecco a lei. Grazie mille.',
      de: 'Prima, hier bitte. Vielen Dank.',
      ja: { t: 'はい、ありがとうございました', rom: 'hai, arigatō gozaimashita', nota: 'En Japón no se deja propina en los taxis: pagar el importe exacto es lo correcto y agradecerlo es suficiente.' },
      ko: { t: '네, 여기요. 감사합니다', rom: 'ne, yeogiyo. Gamsahamnida' },
      zh: { t: '好的，付好了。谢谢师傅', rom: 'hǎo de, fù hǎo le. Xièxie shīfu' }
    }
  ]
});

LINGO.dialogo('check-in-hotel', {
  grupo: 'De viaje',
  nivel: 1,
  titulo: 'Check-in en el hotel',
  resumen: 'La reserva, el pasaporte, el desayuno, el wifi y la llave.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Hola, tengo una reserva a nombre de Carlos García.',
      en: 'Hi, I have a reservation under the name Carlos García.',
      fr: 'Bonjour, j\'ai une réservation au nom de Carlos García.',
      it: 'Buongiorno, ho una prenotazione a nome Carlos García.',
      de: 'Guten Tag, ich habe eine Reservierung auf den Namen Carlos García.',
      ja: { t: 'こんにちは。カルロス・ガルシアの名前で予約しています', lec: 'こんにちは。カルロス・ガルシアのなまえでよやくしています', rom: 'konnichiwa. Karurosu Garushia no namae de yoyaku shite imasu' },
      ko: { t: '안녕하세요. 카를로스 가르시아 이름으로 예약했어요', rom: 'annyeonghaseyo. Kareulloseu Gareusia ireumeuro yeyakaesseoyo' },
      zh: { t: '你好，我用卡洛斯·加西亚的名字订了房间', rom: 'nǐhǎo, wǒ yòng Kǎluòsī Jiāxīyà de míngzi dìng le fángjiān' }
    },
    {
      quien: 'B', rol: 'Recepcionista',
      es: 'Bienvenido. ¿Me permite su pasaporte?',
      en: 'Welcome. May I see your passport?',
      fr: 'Bienvenue. Votre passeport, s\'il vous plaît ?',
      it: 'Benvenuto. Mi mostra il passaporto, per favore?',
      de: 'Willkommen. Darf ich bitte Ihren Pass sehen?',
      ja: { t: 'いらっしゃいませ。パスポートをお願いいたします', lec: 'いらっしゃいませ。パスポートをおねがいいたします', rom: 'irasshaimase. Pasupōto o onegai itashimasu' },
      ko: { t: '환영합니다. 여권 좀 보여 주시겠어요', rom: 'hwanyeonghamnida. Yeogwon jom boyeo jusigesseoyo' },
      zh: { t: '欢迎您。请出示一下护照', rom: 'huānyíng nín. Qǐng chūshì yíxià hùzhào' }
    },
    {
      quien: 'A',
      es: 'Aquí lo tiene. He reservado tres noches.',
      en: 'Here you are. I booked three nights.',
      fr: 'Voilà. J\'ai réservé pour trois nuits.',
      it: 'Ecco a lei. Ho prenotato per tre notti.',
      de: 'Hier, bitte. Ich habe drei Nächte gebucht.',
      ja: { t: 'はい、どうぞ。三泊で予約しています', lec: 'はい、どうぞ。さんぱくでよやくしています', rom: 'hai, dōzo. Sanpaku de yoyaku shite imasu' },
      ko: { t: '여기요. 3박으로 예약했어요', rom: 'yeogiyo. Sambageuro yeyakaesseoyo' },
      zh: { t: '给您。我订了三个晚上', rom: 'gěi nín. Wǒ dìng le sān ge wǎnshang' }
    },
    {
      quien: 'B',
      es: 'Correcto. ¿Me firma aquí, por favor?',
      en: 'That\'s right. Could you sign here, please?',
      fr: 'C\'est exact. Vous pouvez signer ici, s\'il vous plaît ?',
      it: 'Esatto. Può firmare qui, per favore?',
      de: 'Richtig. Würden Sie bitte hier unterschreiben?',
      ja: { t: 'はい。では、こちらにご署名をお願いいたします', lec: 'はい。では、こちらにごしょめいをおねがいいたします', rom: 'hai. Dewa, kochira ni goshomei o onegai itashimasu' },
      ko: { t: '네, 맞습니다. 여기에 서명해 주시겠어요', rom: 'ne, matseumnida. Yeogie seomyeonghae jusigesseoyo' },
      zh: { t: '没错。请您在这里签个字', rom: 'méicuò. Qǐng nín zài zhèlǐ qiān ge zì' }
    },
    {
      quien: 'A',
      es: 'Claro. ¿A qué hora es el desayuno?',
      en: 'Sure. What time is breakfast?',
      fr: 'Bien sûr. Le petit-déjeuner est à quelle heure ?',
      it: 'Certo. A che ora è la colazione?',
      de: 'Gern. Wann gibt es Frühstück?',
      ja: { t: 'はい。朝食は何時ですか', lec: 'はい。ちょうしょくはなんじですか', rom: 'hai. Chōshoku wa nanji desu ka' },
      ko: { t: '네. 아침 식사는 몇 시예요', rom: 'ne. Achim siksaneun myeot siyeyo' },
      zh: { t: '好的。早餐几点开始', rom: 'hǎo de. Zǎocān jǐ diǎn kāishǐ' }
    },
    {
      quien: 'B',
      es: 'De siete a diez y media, en la planta baja.',
      en: 'From seven to ten thirty, on the ground floor.',
      fr: 'De sept heures à dix heures et demie, au rez-de-chaussée.',
      it: 'Dalle sette alle dieci e mezza, al piano terra.',
      de: 'Von sieben bis halb elf, im Erdgeschoss.',
      ja: { t: '七時から十時半まで、一階のレストランです', lec: 'しちじからじゅうじはんまで、いっかいのレストランです', rom: 'shichiji kara jūji-han made, ikkai no resutoran desu' },
      ko: { t: '아침 7시부터 10시 반까지, 1층에서 드실 수 있어요', rom: 'achim ilgopsibuteo yeolsi bankkaji, ilcheungeseo deusil su isseoyo' },
      zh: { t: '早上七点到十点半，在一楼', rom: 'zǎoshang qī diǎn dào shí diǎn bàn, zài yīlóu' }
    },
    {
      quien: 'A',
      es: 'Perfecto. ¿El wifi es gratuito?',
      en: 'Perfect. Is the Wi-Fi free?',
      fr: 'Parfait. Le wifi est gratuit ?',
      it: 'Perfetto. Il wifi è gratuito?',
      de: 'Perfekt. Ist das WLAN kostenlos?',
      ja: { t: 'いいですね。Wi-Fiは無料ですか', lec: 'いいですね。ワイファイはむりょうですか', rom: 'ii desu ne. Wai-fai wa muryō desu ka' },
      ko: { t: '좋아요. 와이파이는 무료예요', rom: 'joayo. Waipaineun muryoyeyo' },
      zh: { t: '好的。无线网免费吗', rom: 'hǎo de. Wúxiànwǎng miǎnfèi ma' }
    },
    {
      quien: 'B',
      es: 'Sí, la contraseña está en esta tarjeta. Aquí tiene la llave de la habitación 305.',
      en: 'Yes, the password is on this card. Here\'s the key to room 305.',
      fr: 'Oui, le mot de passe est sur cette carte. Voici la clé de la chambre 305.',
      it: 'Sì, la password è su questo cartellino. Ecco la chiave della camera 305.',
      de: 'Ja, das Passwort steht auf dieser Karte. Hier ist der Schlüssel für Zimmer 305.',
      ja: { t: 'はい、パスワードはこのカードに書いてあります。こちらが305号室の鍵です', lec: 'はい、パスワードはこのカードにかいてあります。こちらがさんびゃくごごうしつのかぎです', rom: 'hai, pasuwādo wa kono kādo ni kaite arimasu. Kochira ga sanbyaku gogōshitsu no kagi desu' },
      ko: { t: '네, 비밀번호는 이 카드에 적혀 있어요. 305호실 열쇠입니다', rom: 'ne, bimilbeonhoneun i kadeue jeokyeo isseoyo. Sambaegohosil yeolsoeimnida' },
      zh: { t: '免费，密码在这张卡上。这是305房间的房卡', rom: 'miǎnfèi, mìmǎ zài zhè zhāng kǎ shang. Zhè shì sān líng wǔ fángjiān de fángkǎ' }
    },
    {
      quien: 'A',
      es: 'Muchas gracias. ¿Dónde está el ascensor?',
      en: 'Thank you very much. Where is the elevator?',
      fr: 'Merci beaucoup. Où est l\'ascenseur ?',
      it: 'Grazie mille. Dov\'è l\'ascensore?',
      de: 'Vielen Dank. Wo ist der Aufzug?',
      ja: { t: 'ありがとうございます。エレベーターはどこですか', lec: 'ありがとうございます。エレベーターはどこですか', rom: 'arigatō gozaimasu. Erebētā wa doko desu ka' },
      ko: { t: '감사합니다. 엘리베이터가 어디예요', rom: 'gamsahamnida. Ellibeiteoga eodiyeyo' },
      zh: { t: '谢谢。电梯在哪里', rom: 'xièxie. Diàntī zài nǎlǐ' }
    }
  ]
});

LINGO.dialogo('en-la-farmacia', {
  grupo: 'De viaje',
  nivel: 1,
  titulo: 'En la farmacia',
  resumen: 'Dolor de cabeza, alergia y cómo tomar la medicación.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Hola, tengo dolor de cabeza y también alergia.',
      en: 'Hi, I have a headache and allergies too.',
      fr: 'Bonjour, j\'ai mal à la tête et aussi des allergies.',
      it: 'Buongiorno, ho mal di testa e anche l\'allergia.',
      de: 'Guten Tag, ich habe Kopfschmerzen und eine Allergie.',
      ja: { t: 'こんにちは。頭痛がして、アレルギーもあります', lec: 'こんにちは。ずつうがして、アレルギーもあります', rom: 'konnichiwa. Zutsū ga shite, arerugī mo arimasu' },
      ko: { t: '안녕하세요. 머리도 아프고 알레르기도 있어요', rom: 'annyeonghaseyo. Meorido apeugo allereugido isseoyo' },
      zh: { t: '你好，我头疼，还有点过敏', rom: 'nǐhǎo, wǒ tóuténg, hái yǒudiǎn guòmǐn' }
    },
    {
      quien: 'B', rol: 'Farmacéutico',
      es: '¿Desde cuándo le pasa?',
      en: 'How long has this been going on?',
      fr: 'Depuis quand vous avez ça ?',
      it: 'Da quando ha questi sintomi?',
      de: 'Seit wann haben Sie das?',
      ja: { t: 'いつからその症状がありますか', lec: 'いつからそのしょうじょうがありますか', rom: 'itsu kara sono shōjō ga arimasu ka' },
      ko: { t: '언제부터 그러셨어요', rom: 'eonjebuteo geureosyeosseoyo' },
      zh: { t: '从什么时候开始不舒服的', rom: 'cóng shénme shíhou kāishǐ bù shūfu de' }
    },
    {
      quien: 'A',
      es: 'Desde esta mañana. También estornudo mucho.',
      en: 'Since this morning. I\'m also sneezing a lot.',
      fr: 'Depuis ce matin. J\'éternue beaucoup aussi.',
      it: 'Da stamattina. Starnutisco anche molto.',
      de: 'Seit heute Morgen. Ich muss auch viel niesen.',
      ja: { t: '今朝からです。くしゃみもよく出ます', lec: 'けさからです。くしゃみもよくでます', rom: 'kesa kara desu. Kushami mo yoku demasu' },
      ko: { t: '오늘 아침부터요. 재채기도 많이 해요', rom: 'oneul achimbuteoyo. Jaechaegido mani haeyo' },
      zh: { t: '从今天早上开始，还一直打喷嚏', rom: 'cóng jīntiān zǎoshang kāishǐ, hái yìzhí dǎ pēntì' }
    },
    {
      quien: 'B',
      es: '¿Es alérgico a algún medicamento?',
      en: 'Are you allergic to any medication?',
      fr: 'Vous êtes allergique à un médicament ?',
      it: 'È allergico a qualche medicinale?',
      de: 'Sind Sie gegen irgendwelche Medikamente allergisch?',
      ja: { t: '何か薬のアレルギーはありますか', lec: 'なにかくすりのアレルギーはありますか', rom: 'nanika kusuri no arerugī wa arimasu ka' },
      ko: { t: '혹시 약물 알레르기 있으세요', rom: 'hoksi yangmul allereugi isseuseyo' },
      zh: { t: '你对什么药物过敏吗', rom: 'nǐ duì shénme yàowù guòmǐn ma' }
    },
    {
      quien: 'A',
      es: 'No, que yo sepa. ¿Qué me recomienda?',
      en: 'Not that I know of. What do you recommend?',
      fr: 'Non, pas que je sache. Vous me conseillez quoi ?',
      it: 'No, che io sappia. Cosa mi consiglia?',
      de: 'Nein, nicht dass ich wüsste. Was empfehlen Sie?',
      ja: { t: '特にないと思います。何がおすすめですか', lec: 'とくにないとおもいます。なにがおすすめですか', rom: 'toku ni nai to omoimasu. Nani ga osusume desu ka' },
      ko: { t: '없는 것 같아요. 뭐가 좋을까요', rom: 'eomneun geot gatayo. Mwoga joeulkkayo' },
      zh: { t: '应该没有。你推荐什么药', rom: 'yīnggāi méiyǒu. Nǐ tuījiàn shénme yào' }
    },
    {
      quien: 'B',
      es: 'Este antihistamínico va bien para la alergia y este analgésico para la cabeza.',
      en: 'This antihistamine works well for allergies, and this painkiller for your head.',
      fr: 'Cet antihistaminique est bien pour l\'allergie, et cet antalgique pour la tête.',
      it: 'Questo antistaminico va bene per l\'allergia, e questo analgesico per la testa.',
      de: 'Dieses Antihistaminikum hilft gegen die Allergie, und dieses Schmerzmittel gegen die Kopfschmerzen.',
      ja: { t: 'こちらの抗ヒスタミン薬がアレルギーに、こちらの鎮痛剤が頭痛に効きます', lec: 'こちらのこうヒスタミンやくがアレルギーに、こちらのちんつうざいがずつうにききます', rom: 'kochira no kō-hisutamin-yaku ga arerugī ni, kochira no chintsūzai ga zutsū ni kikimasu' },
      ko: { t: '이 항히스타민제가 알레르기에 좋고, 이 진통제가 두통에 좋아요', rom: 'i hanghiseutaminjega allereugie joko, i jintongjega dutonge joayo' },
      zh: { t: '这种抗组胺药治过敏，这种止痛药治头疼', rom: 'zhè zhǒng kàngzǔ\'àn yào zhì guòmǐn, zhè zhǒng zhǐtòngyào zhì tóuténg' }
    },
    {
      quien: 'A',
      es: '¿Cómo debo tomarlos?',
      en: 'How should I take them?',
      fr: 'Comment je dois les prendre ?',
      it: 'Come devo prenderli?',
      de: 'Wie muss ich sie einnehmen?',
      ja: { t: 'どうやって飲めばいいですか', lec: 'どうやってのめばいいですか', rom: 'dō yatte nomeba ii desu ka' },
      ko: { t: '어떻게 복용하면 돼요', rom: 'eotteoke bogyonghamyeon dwaeyo' },
      zh: { t: '这两种药怎么吃', rom: 'zhè liǎng zhǒng yào zěnme chī' }
    },
    {
      quien: 'B',
      es: 'El antihistamínico, uno al día por la mañana; el analgésico, solo si le duele, cada ocho horas.',
      en: 'Take the antihistamine once a day in the morning; the painkiller only if it hurts, every eight hours.',
      fr: 'L\'antihistaminique, un par jour le matin ; l\'antalgique, seulement si vous avez mal, toutes les huit heures.',
      it: 'L\'antistaminico, uno al giorno al mattino; l\'analgesico solo se fa male, ogni otto ore.',
      de: 'Das Antihistaminikum einmal täglich morgens; das Schmerzmittel nur bei Schmerzen, alle acht Stunden.',
      ja: { t: '抗ヒスタミン薬は朝に一日一回、鎮痛剤は痛いときだけ八時間おきに飲んでください', lec: 'こうヒスタミンやくはあさにいちにちいっかい、ちんつうざいはいたいときだけはちじかんおきにのんでください', rom: 'kō-hisutamin-yaku wa asa ni ichinichi ikkai, chintsūzai wa itai toki dake hachijikan oki ni nonde kudasai' },
      ko: { t: '항히스타민제는 아침에 하루 한 번, 진통제는 아플 때만 여덟 시간 간격으로 드세요', rom: 'hanghiseutaminjeneun achime haru han beon, jintongjeneun apeul ttaeman yeodeol sigan gangyeogeuro deuseyo' },
      zh: { t: '抗组胺药每天早上吃一次；止痛药疼的时候再吃，间隔八小时', rom: 'kàngzǔ\'àn yào měitiān zǎoshang chī yí cì; zhǐtòngyào téng de shíhou zài chī, jiàngé bā xiǎoshí' }
    }
  ]
});

LINGO.dialogo('en-la-estacion', {
  grupo: 'De viaje',
  nivel: 1,
  titulo: 'En la estación',
  resumen: 'Comprar un billete, preguntar hora, andén y transbordo.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Buenos días. Un billete a Granada, por favor.',
      en: 'Good morning. One ticket to Granada, please.',
      fr: 'Bonjour. Un billet pour Grenade, s\'il vous plaît.',
      it: 'Buongiorno. Un biglietto per Granada, per favore.',
      de: 'Guten Morgen. Eine Fahrkarte nach Granada, bitte.',
      ja: { t: 'おはようございます。グラナダまでの切符を一枚ください', lec: 'おはようございます。グラナダまでのきっぷをいちまいください', rom: 'ohayō gozaimasu. Guranada made no kippu o ichimai kudasai' },
      ko: { t: '안녕하세요. 그라나다행 표 한 장 주세요', rom: 'annyeonghaseyo. Geuranadahaeng pyo han jang juseyo' },
      zh: { t: '你好，我要一张去格拉纳达的票', rom: 'nǐhǎo, wǒ yào yì zhāng qù Gélánàdá de piào' }
    },
    {
      quien: 'B', rol: 'Empleada de ventanilla',
      es: '¿Solo ida o ida y vuelta?',
      en: 'One-way or round-trip?',
      fr: 'Aller simple ou aller-retour ?',
      it: 'Solo andata o andata e ritorno?',
      de: 'Einfach oder hin und zurück?',
      ja: { t: '片道ですか、往復ですか', lec: 'かたみちですか、おうふくですか', rom: 'katamichi desu ka, ōfuku desu ka' },
      ko: { t: '편도예요, 왕복이에요', rom: 'pyeondoyeyo, wangbogieyo' },
      zh: { t: '单程还是往返', rom: 'dānchéng háishi wǎngfǎn' }
    },
    {
      quien: 'A',
      es: 'Ida y vuelta, para hoy. ¿A qué hora sale el próximo?',
      en: 'Round-trip, for today. What time does the next one leave?',
      fr: 'Aller-retour, pour aujourd\'hui. Le prochain part à quelle heure ?',
      it: 'Andata e ritorno, per oggi. A che ora parte il prossimo?',
      de: 'Hin und zurück, für heute. Wann fährt der nächste?',
      ja: { t: '今日の往復で。次の電車は何時に出ますか', lec: 'きょうのおうふくで。つぎのでんしゃはなんじにでますか', rom: 'kyō no ōfuku de. Tsugi no densha wa nanji ni demasu ka' },
      ko: { t: '오늘 왕복으로요. 다음 기차는 몇 시에 출발해요', rom: 'oneul wangbogeuroyo. Daeum gichaneun myeot sie chulbalhaeyo' },
      zh: { t: '今天的往返票。下一班几点发车', rom: 'jīntiān de wǎngfǎn piào. Xià yì bān jǐ diǎn fāchē' }
    },
    {
      quien: 'B',
      es: 'A las diez y veinte. Tiene que hacer transbordo en la estación norte.',
      en: 'At ten twenty. You have to change at North Station.',
      fr: 'À dix heures vingt. Il faut changer à la gare du nord.',
      it: 'Alle dieci e venti. Deve cambiare alla stazione nord.',
      de: 'Um zehn Uhr zwanzig. Sie müssen am Nordbahnhof umsteigen.',
      ja: { t: '十時二十分発です。北駅で乗り換えが必要です', lec: 'じゅうじにじゅっぷんはつです。きたえきでのりかえがひつようです', rom: 'jūji nijuppun hatsu desu. Kita-eki de norikae ga hitsuyō desu' },
      ko: { t: '10시 20분에 출발해요. 북역에서 갈아타셔야 해요', rom: 'yeolsi isipbune chulbalhaeyo. Bugyeogeseo garatasyeoya haeyo' },
      zh: { t: '十点二十分发车。要在北站换乘', rom: 'shí diǎn èrshí fēn fāchē. Yào zài běizhàn huànchéng' }
    },
    {
      quien: 'A',
      es: '¿Desde qué andén sale?',
      en: 'Which platform does it leave from?',
      fr: 'Il part de quel quai ?',
      it: 'Da quale binario parte?',
      de: 'Von welchem Gleis fährt er?',
      ja: { t: '何番線から出ますか', lec: 'なんばんせんからでますか', rom: 'nanban-sen kara demasu ka' },
      ko: { t: '몇 번 승강장에서 출발해요', rom: 'myeot beon seunggangjangeseo chulbalhaeyo' },
      zh: { t: '从哪个站台上车', rom: 'cóng nǎge zhàntái shàngchē' }
    },
    {
      quien: 'B',
      es: 'Del andén cuatro. Llegue con diez minutos de antelación.',
      en: 'Platform four. Be there ten minutes early.',
      fr: 'Du quai quatre. Présentez-vous dix minutes avant.',
      it: 'Dal binario quattro. Si presenti dieci minuti prima.',
      de: 'Von Gleis vier. Seien Sie zehn Minuten früher da.',
      ja: { t: '四番線です。十分前に着くようにしてください', lec: 'よんばんせんです。じゅっぷんまえにつくようにしてください', rom: 'yonban-sen desu. Juppun mae ni tsuku yō ni shite kudasai' },
      ko: { t: '4번 승강장이에요. 10분 전에 도착하세요', rom: 'sabeon seunggangjangieyo. Sipbun jeone dochakhaseyo' },
      zh: { t: '四号站台。请提前十分钟到', rom: 'sì hào zhàntái. Qǐng tíqián shí fēnzhōng dào' }
    },
    {
      quien: 'A',
      es: 'Perfecto. ¿El transbordo está bien señalizado?',
      en: 'Perfect. Is the transfer well signposted?',
      fr: 'Parfait. La correspondance est bien indiquée ?',
      it: 'Perfetto. Il cambio è ben segnalato?',
      de: 'Perfekt. Ist der Umstieg gut ausgeschildert?',
      ja: { t: 'いいですね。乗り換えはわかりやすいですか', lec: 'いいですね。のりかえはわかりやすいですか', rom: 'ii desu ne. Norikae wa wakariyasui desu ka' },
      ko: { t: '알겠어요. 환승 표시가 잘 되어 있나요', rom: 'algesseoyo. Hwanseung pyosiga jal doeeo innayo' },
      zh: { t: '好的。换乘标识清楚吗', rom: 'hǎo de. Huànchéng biāozhì qīngchu ma' }
    },
    {
      quien: 'B',
      es: 'Sí, siga los carteles azules. No tardará más de cinco minutos.',
      en: 'Yes, follow the blue signs. It won\'t take more than five minutes.',
      fr: 'Oui, suivez les panneaux bleus. Vous en aurez pour cinq minutes maximum.',
      it: 'Sì, segua i cartelli azzurri. Ci metterà al massimo cinque minuti.',
      de: 'Ja, folgen Sie den blauen Schildern. Es dauert höchstens fünf Minuten.',
      ja: { t: 'はい、青い表示に従ってください。五分もかかりません', lec: 'はい、あおいひょうじにしたがってください。ごふんもかかりません', rom: 'hai, aoi hyōji ni shitagatte kudasai. Gofun mo kakarimasen' },
      ko: { t: '네, 파란색 표지판을 따라가세요. 5분이면 충분해요', rom: 'ne, paransaek pyojipaneul ttaragaseyo. Obunimyeon chungbunhaeyo' },
      zh: { t: '很清楚，跟着蓝色的指示牌走，五分钟就到', rom: 'hěn qīngchu, gēnzhe lánsè de zhǐshìpái zǒu, wǔ fēnzhōng jiù dào' }
    }
  ]
});

LINGO.dialogo('en-el-mercado', {
  grupo: 'De viaje',
  nivel: 2,
  titulo: 'En el mercado',
  resumen: 'Preguntar el precio, probar fruta y regatear donde procede.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Hola, ¿cuánto cuestan estas cerezas?',
      en: 'Hi, how much are these cherries?',
      fr: 'Bonjour, elles sont à combien, ces cerises ?',
      it: 'Buongiorno, quanto costano queste ciliegie?',
      de: 'Hallo, was kosten diese Kirschen?',
      ja: { t: 'すみません、このさくらんぼはいくらですか', rom: 'sumimasen, kono sakuranbo wa ikura desu ka' },
      ko: { t: '안녕하세요. 이 체리 얼마예요', rom: 'annyeonghaseyo. I cheri eolmayeyo' },
      zh: { t: '你好，这些樱桃多少钱', rom: 'nǐhǎo, zhèxiē yīngtáo duōshao qián' }
    },
    {
      quien: 'B', rol: 'Frutero',
      es: 'A seis euros el kilo. Están muy dulces.',
      en: 'Six dollars a pound. They\'re really sweet.',
      fr: 'Six euros le kilo. Elles sont bien sucrées.',
      it: 'Sei euro al chilo. Sono dolcissime.',
      de: 'Sechs Euro das Kilo. Sie sind sehr süß.',
      ja: { t: '百グラムで三百円です。とても甘いですよ', lec: 'ひゃくグラムでさんびゃくえんです。とてもあまいですよ', rom: 'hyaku guramu de sanbyakuen desu. Totemo amai desu yo' },
      ko: { t: '100그램에 천 원이에요. 아주 달아요', rom: 'baekgeurame cheonwonieyo. Aju darayo' },
      zh: { t: '二十五块一斤，很甜的', rom: 'èrshíwǔ kuài yì jīn, hěn tián de' }
    },
    {
      quien: 'A',
      es: '¿Puedo probar una?',
      en: 'Can I try one?',
      fr: 'Je peux en goûter une ?',
      it: 'Posso assaggiarne una?',
      de: 'Kann ich eine probieren?',
      ja: { t: '一つ味見してもいいですか', lec: 'ひとつあじみしてもいいですか', rom: 'hitotsu ajimi shite mo ii desu ka' },
      ko: { t: '하나 먹어 봐도 돼요', rom: 'hana meogeo bwado dwaeyo' },
      zh: { t: '我可以尝一个吗', rom: 'wǒ kěyǐ cháng yí ge ma' }
    },
    {
      quien: 'B',
      es: 'Claro, pruebe. Han llegado esta mañana.',
      en: 'Sure, go ahead. They came in this morning.',
      fr: 'Bien sûr, allez-y. Elles sont arrivées ce matin.',
      it: 'Certo, assaggi. Sono arrivate stamattina.',
      de: 'Natürlich, bitte. Sie sind heute Morgen angekommen.',
      ja: { t: 'どうぞ。今朝入荷したばかりです', lec: 'どうぞ。けさにゅうかしたばかりです', rom: 'dōzo. Kesa nyūka shita bakari desu' },
      ko: { t: '그럼요, 드셔 보세요. 오늘 아침에 들어왔어요', rom: 'geureomnyo, deusyeo boseyo. Oneul achime deureowasseoyo' },
      zh: { t: '当然可以，尝吧。今天早上刚到的', rom: 'dāngrán kěyǐ, cháng ba. Jīntiān zǎoshang gāng dào de' }
    },
    {
      quien: 'A',
      es: 'Están buenísimas. Deme medio kilo, por favor.',
      en: 'They\'re delicious. A pound, please.',
      fr: 'Elles sont excellentes. Donnez-m\'en un demi-kilo, s\'il vous plaît.',
      it: 'Sono buonissime. Me ne dia mezzo chilo, per favore.',
      de: 'Sie sind sehr lecker. Ein halbes Kilo, bitte.',
      ja: { t: 'とてもおいしいです。五百グラムください', lec: 'とてもおいしいです。ごひゃくグラムください', rom: 'totemo oishii desu. Gohyaku guramu kudasai' },
      ko: { t: '정말 맛있어요. 500그램 주세요', rom: 'jeongmal masisseoyo. Obaekgeuram juseyo' },
      zh: { t: '真好吃。给我来一斤', rom: 'zhēn hǎochī. Gěi wǒ lái yì jīn' }
    },
    {
      quien: 'B',
      es: 'Aquí tiene. ¿Algo más?',
      en: 'Here you go. Anything else?',
      fr: 'Voilà. Et avec ceci ?',
      it: 'Ecco a lei. Desidera altro?',
      de: 'Bitte schön. Sonst noch etwas?',
      ja: { t: 'はい、どうぞ。ほかに何かありますか', lec: 'はい、どうぞ。ほかになにかありますか', rom: 'hai, dōzo. Hoka ni nanika arimasu ka' },
      ko: { t: '여기 있습니다. 또 필요하신 거 있으세요', rom: 'yeogi itseumnida. Tto piryohasin geo isseuseyo' },
      zh: { t: '给您。还要别的吗', rom: 'gěi nín. Hái yào biéde ma' }
    },
    {
      quien: 'A',
      es: 'Dos melocotones también. ¿Me puede hacer un pequeño descuento?',
      en: 'Two peaches too. Can you give me a small discount?',
      fr: 'Deux pêches aussi. Vous pouvez me faire un petit prix ?',
      it: 'Anche due pesche. Mi può fare un piccolo sconto?',
      de: 'Auch zwei Pfirsiche. Können Sie mir ein bisschen entgegenkommen?',
      ja: { t: 'では、桃も二つください', lec: 'では、もももふたつください', rom: 'dewa, momo mo futatsu kudasai', nota: 'En Japón no se regatea en mercados ni tiendas de alimentación: lo natural es pedir la cantidad y aceptar el precio marcado.' },
      ko: { t: '복숭아도 두 개 주세요. 조금 깎아 주실 수 있어요', rom: 'boksungado du gae juseyo. Jogeum kkakka jusil su isseoyo' },
      zh: { t: '再来两个桃子。能便宜一点吗', rom: 'zài lái liǎng ge táozi. Néng piányi yìdiǎn ma' }
    },
    {
      quien: 'B',
      es: 'Para usted, se lo dejo todo en cinco euros.',
      en: 'For you, I\'ll make it eight dollars even.',
      fr: 'Pour vous, je vous laisse le tout à cinq euros.',
      it: 'Per lei, faccio tutto a cinque euro.',
      de: 'Für Sie mache ich alles zusammen für fünf Euro.',
      ja: { t: 'はい、全部で二千百円になります', lec: 'はい、ぜんぶでにせんひゃくえんになります', rom: 'hai, zenbu de nisen hyakuen ni narimasu' },
      ko: { t: '좋아요. 다 해서 6,500원만 주세요', rom: 'joayo. Da haeseo yukcheon obaegwonman juseyo' },
      zh: { t: '好吧，一共算你三十二块', rom: 'hǎo ba, yígòng suàn nǐ sānshí\'èr kuài' }
    }
  ]
});

LINGO.dialogo('en-el-restaurante', {
  grupo: 'De viaje',
  nivel: 2,
  titulo: 'En el restaurante',
  resumen: 'Mesa para dos, la carta, pedir y la cuenta.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'B', rol: 'Camarero',
      es: 'Buenas noches, ¿tiene reserva?',
      en: 'Good evening, do you have a reservation?',
      fr: 'Bonsoir, vous avez réservé ?',
      it: 'Buonasera, avete prenotato?',
      de: 'Guten Abend, haben Sie reserviert?',
      ja: { t: 'こんばんは。ご予約はございますか', lec: 'こんばんは。ごよやくはございますか', rom: 'konbanwa. Goyoyaku wa gozaimasu ka' },
      ko: { t: '안녕하세요. 예약하셨어요', rom: 'annyeonghaseyo. Yeyakhasyeosseoyo' },
      zh: { t: '晚上好，有预订吗', rom: 'wǎnshang hǎo, yǒu yùdìng ma' }
    },
    {
      quien: 'A',
      es: 'No, ¿tiene mesa para dos?',
      en: 'No, do you have a table for two?',
      fr: 'Non, vous auriez une table pour deux ?',
      it: 'No, avete un tavolo per due?',
      de: 'Nein, haben Sie einen Tisch für zwei?',
      ja: { t: 'いいえ。二人なんですが、席は空いていますか', lec: 'いいえ。ふたりなんですが、せきはあいていますか', rom: 'iie. Futari na n desu ga, seki wa aite imasu ka' },
      ko: { t: '아니요, 두 명인데 자리 있어요', rom: 'aniyo, du myeonginde jari isseoyo' },
      zh: { t: '没有，请问有两个人的位子吗', rom: 'méiyǒu, qǐngwèn yǒu liǎng ge rén de wèizi ma' }
    },
    {
      quien: 'B',
      es: 'Sí, junto a la ventana. Aquí tiene la carta.',
      en: 'Yes, by the window. Here\'s the menu.',
      fr: 'Oui, près de la fenêtre. Voici la carte.',
      it: 'Sì, vicino alla finestra. Ecco il menù.',
      de: 'Ja, am Fenster. Hier ist die Speisekarte.',
      ja: { t: 'はい、窓側の席です。メニューをどうぞ', lec: 'はい、まどがわのせきです。メニューをどうぞ', rom: 'hai, madogawa no seki desu. Menyū o dōzo' },
      ko: { t: '네, 창가 자리예요. 메뉴판 여기 있습니다', rom: 'ne, changga jarieyo. Menyupan yeogi itseumnida' },
      zh: { t: '有，靠窗的位置。这是菜单', rom: 'yǒu, kào chuāng de wèizhi. Zhè shì càidān' }
    },
    {
      quien: 'A',
      es: 'Gracias. Dos aguas, por favor. ¿Qué recomienda?',
      en: 'Thank you. Two waters, please. What do you recommend?',
      fr: 'Merci. Deux eaux minérales, s\'il vous plaît. Vous conseillez quoi ?',
      it: 'Grazie. Due acque naturali, per favore. Cosa consiglia?',
      de: 'Danke. Zwei Wasser, bitte. Was empfehlen Sie?',
      ja: { t: 'ありがとうございます。お水を二つください。おすすめは何ですか', lec: 'ありがとうございます。おみずをふたつください。おすすめはなんですか', rom: 'arigatō gozaimasu. Omizu o futatsu kudasai. Osusume wa nan desu ka' },
      ko: { t: '감사합니다. 물 두 잔 주세요. 추천 메뉴가 뭐예요', rom: 'gamsahamnida. Mul du jan juseyo. Chucheon menyuga mwoyeyo' },
      zh: { t: '谢谢。请来两杯水。有什么推荐的吗', rom: 'xièxie. Qǐng lái liǎng bēi shuǐ. Yǒu shénme tuījiàn de ma' }
    },
    {
      quien: 'B',
      es: 'El pescado del día está muy bueno.',
      en: 'The fish of the day is very good.',
      fr: 'Le poisson du jour est très bon.',
      it: 'Il pesce del giorno è molto buono.',
      de: 'Der Fisch des Tages ist sehr gut.',
      ja: { t: '本日のお魚がおすすめです', lec: 'ほんじつのおさかながおすすめです', rom: 'honjitsu no osakana ga osusume desu' },
      ko: { t: '오늘의 생선요리가 맛있어요', rom: 'oneurui saengseonnyoriga masisseoyo', nota: 'Comprobar con un nativo: si 생선요리 se pronuncia con la n añadida (saengseonnyori) o sin ella (saengseonyori).' },
      zh: { t: '今天的鱼很不错', rom: 'jīntiān de yú hěn búcuò' }
    },
    {
      quien: 'A',
      es: 'Perfecto, dos platos de pescado entonces.',
      en: 'Perfect, two fish dishes then.',
      fr: 'Parfait, alors deux poissons.',
      it: 'Perfetto, allora due piatti di pesce.',
      de: 'Perfekt, dann zweimal den Fisch.',
      ja: { t: 'では、その魚料理を二つお願いします', lec: 'では、そのさかなりょうりをふたつおねがいします', rom: 'dewa, sono sakana ryōri o futatsu onegaishimasu' },
      ko: { t: '좋아요. 그럼 생선요리 두 개로 할게요', rom: 'joayo. Geureom saengseonnyori du gaero halgeyo' },
      zh: { t: '好，那我们要两份鱼', rom: 'hǎo, nà wǒmen yào liǎng fèn yú' }
    },
    {
      quien: 'B',
      es: '¿Les ha gustado? ¿Desean postre o café?',
      en: 'Did you enjoy it? Would you like dessert or coffee?',
      fr: 'Ça vous a plu ? Vous voulez un dessert ou un café ?',
      it: 'Vi è piaciuto? Volete un dolce o un caffè?',
      de: 'Hat es Ihnen geschmeckt? Möchten Sie noch ein Dessert oder einen Kaffee?',
      ja: { t: 'お口に合いましたか。デザートかコーヒーはいかがですか', lec: 'おくちにあいましたか。デザートかコーヒーはいかがですか', rom: 'okuchi ni aimashita ka. Dezāto ka kōhī wa ikaga desu ka' },
      ko: { t: '맛있으셨어요? 디저트나 커피 드릴까요', rom: 'masisseusyeosseoyo? Dijeoteuna keopi deurilkkayo' },
      zh: { t: '吃得还满意吗？要不要甜点或咖啡', rom: 'chī de hái mǎnyì ma? Yào bu yào tiándiǎn huò kāfēi' }
    },
    {
      quien: 'A',
      es: 'No, gracias. ¿Nos trae la cuenta, por favor?',
      en: 'No, thank you. Could we have the check, please?',
      fr: 'Non merci. L\'addition, s\'il vous plaît ?',
      it: 'No, grazie. Ci porta il conto, per favore?',
      de: 'Nein, danke. Könnten wir bitte die Rechnung haben?',
      ja: { t: 'いいえ、大丈夫です。お会計をお願いします', lec: 'いいえ、だいじょうぶです。おかいけいをおねがいします', rom: 'iie, daijōbu desu. Okaikei o onegaishimasu' },
      ko: { t: '아니요, 괜찮아요. 계산서 주세요', rom: 'aniyo, gwaenchanayo. Gyesanseo juseyo', nota: 'En muchos restaurantes coreanos no se pide la cuenta en la mesa: se paga en la caja de la entrada al salir.' },
      zh: { t: '不用了，谢谢。麻烦买单', rom: 'búyòng le, xièxie. Máfan mǎidān' }
    },
    {
      quien: 'B',
      es: 'Claro, aquí la tiene. ¿Tarjeta o efectivo?',
      en: 'Of course, here it is. Card or cash?',
      fr: 'Bien sûr, voilà. Carte ou espèces ?',
      it: 'Certo, ecco il conto. Carta o contanti?',
      de: 'Natürlich, hier bitte. Karte oder bar?',
      ja: { t: 'かしこまりました。こちらがお会計です。お支払いはカードですか、現金ですか', lec: 'かしこまりました。こちらがおかいけいです。おしはらいはカードですか、げんきんですか', rom: 'kashikomarimashita. Kochira ga okaikei desu. Oshiharai wa kādo desu ka, genkin desu ka' },
      ko: { t: '네, 여기 있습니다. 카드로 하시겠어요, 현금으로 하시겠어요', rom: 'ne, yeogi itseumnida. Kadeuro hasigesseoyo, hyeongeumeuro hasigesseoyo' },
      zh: { t: '好的，给您。扫码还是现金', rom: 'hǎo de, gěi nín. Sǎomǎ háishi xiànjīn', nota: 'En China se paga casi siempre escaneando con el móvil; preguntar por tarjeta física sonaría raro en muchos restaurantes.' }
    }
  ]
});

LINGO.dialogo('perdido-en-la-calle', {
  grupo: 'De viaje',
  nivel: 2,
  titulo: 'Perdido en la calle',
  resumen: 'Preguntar una dirección y entender las indicaciones.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Perdone, me he perdido. ¿Cómo llego al museo?',
      en: 'Excuse me, I\'m lost. How do I get to the museum?',
      fr: 'Excusez-moi, je suis perdu. Comment je fais pour aller au musée ?',
      it: 'Mi scusi, mi sono perso. Come arrivo al museo?',
      de: 'Entschuldigen Sie, ich habe mich verlaufen. Wie komme ich zum Museum?',
      ja: { t: 'すみません、道に迷いました。美術館へはどう行けばいいですか', lec: 'すみません、みちにまよいました。びじゅつかんへはどういけばいいですか', rom: 'sumimasen, michi ni mayoimashita. Bijutsukan e wa dō ikeba ii desu ka' },
      ko: { t: '실례합니다. 길을 잃었어요. 박물관에 어떻게 가요', rom: 'sillyehamnida. Gireul ireosseoyo. Bangmulgwane eotteoke gayo' },
      zh: { t: '不好意思，我迷路了。请问博物馆怎么走', rom: 'bù hǎoyìsi, wǒ mílù le. Qǐngwèn bówùguǎn zěnme zǒu' }
    },
    {
      quien: 'B', rol: 'Una señora',
      es: 'Siga todo recto dos calles y gire a la derecha.',
      en: 'Go straight for two blocks and turn right.',
      fr: 'Allez tout droit et prenez la deuxième rue à droite.',
      it: 'Vada sempre dritto e prenda la seconda a destra.',
      de: 'Gehen Sie zwei Straßen geradeaus und dann rechts.',
      ja: { t: 'この道をまっすぐ行って、二つ目の角を右に曲がってください', lec: 'このみちをまっすぐいって、ふたつめのかどをみぎにまがってください', rom: 'kono michi o massugu itte, futatsume no kado o migi ni magatte kudasai' },
      ko: { t: '이 길로 쭉 가서 두 번째 모퉁이에서 오른쪽으로 도세요', rom: 'i gillo jjuk gaseo du beonjjae motongieseo oreunjjogeuro doseyo' },
      zh: { t: '一直往前走两个路口，然后右转', rom: 'yìzhí wǎng qián zǒu liǎng ge lùkǒu, ránhòu yòu zhuǎn' }
    },
    {
      quien: 'A',
      es: '¿A la derecha en el semáforo?',
      en: 'Right at the traffic light?',
      fr: 'À droite au feu ?',
      it: 'A destra al semaforo?',
      de: 'Rechts an der Ampel?',
      ja: { t: '信号のところを右ですか', lec: 'しんごうのところをみぎですか', rom: 'shingō no tokoro o migi desu ka' },
      ko: { t: '신호등에서 오른쪽이요', rom: 'sinhodeungeseo oreunjjogiyo' },
      zh: { t: '是在红绿灯那里右转吗', rom: 'shì zài hónglǜdēng nàlǐ yòu zhuǎn ma' }
    },
    {
      quien: 'B',
      es: 'Sí. Luego cruce la plaza y verá una farmacia.',
      en: 'Yes. Then cross the square and you\'ll see a pharmacy.',
      fr: 'Oui. Ensuite traversez la place et vous verrez une pharmacie.',
      it: 'Sì. Poi attraversi la piazza e vedrà una farmacia.',
      de: 'Ja. Dann überqueren Sie den Platz, und Sie sehen eine Apotheke.',
      ja: { t: 'はい。それから広場を渡ると、薬局が見えます', lec: 'はい。それからひろばをわたると、やっきょくがみえます', rom: 'hai. Sore kara hiroba o wataru to, yakkyoku ga miemasu' },
      ko: { t: '네. 그다음에 광장을 건너면 약국이 보여요', rom: 'ne. Geudaeume gwangjangeul geonneomyeon yakgugi boyeoyo' },
      zh: { t: '对。然后穿过广场，就能看到一家药店', rom: 'duì. Ránhòu chuānguò guǎngchǎng, jiù néng kàndào yì jiā yàodiàn' }
    },
    {
      quien: 'A',
      es: '¿El museo está detrás de la farmacia?',
      en: 'Is the museum behind the pharmacy?',
      fr: 'Le musée est derrière la pharmacie ?',
      it: 'Il museo è dietro la farmacia?',
      de: 'Ist das Museum hinter der Apotheke?',
      ja: { t: '美術館は薬局の後ろですか', lec: 'びじゅつかんはやっきょくのうしろですか', rom: 'bijutsukan wa yakkyoku no ushiro desu ka' },
      ko: { t: '박물관은 약국 뒤에 있어요', rom: 'bangmulgwaneun yakguk dwie isseoyo' },
      zh: { t: '博物馆在药店后面吗', rom: 'bówùguǎn zài yàodiàn hòumiàn ma' }
    },
    {
      quien: 'B',
      es: 'No, está justo enfrente, junto a la entrada del parque.',
      en: 'No, it\'s right across from it, next to the park entrance.',
      fr: 'Non, il est juste en face, à côté de l\'entrée du parc.',
      it: 'No, è proprio di fronte, accanto all\'ingresso del parco.',
      de: 'Nein, es ist direkt gegenüber, neben dem Parkeingang.',
      ja: { t: 'いいえ、ちょうど向かいです。公園の入口の隣です', lec: 'いいえ、ちょうどむかいです。こうえんのいりぐちのとなりです', rom: 'iie, chōdo mukai desu. Kōen no iriguchi no tonari desu' },
      ko: { t: '아니요, 바로 맞은편이에요. 공원 입구 옆이요', rom: 'aniyo, baro majeunpyeonieyo. Gongwon ipgu yeopiyo' },
      zh: { t: '不在，就在对面，公园入口旁边', rom: 'bú zài, jiù zài duìmiàn, gōngyuán rùkǒu pángbiān' }
    },
    {
      quien: 'A',
      es: 'Entendido. Muchas gracias por su ayuda.',
      en: 'Got it. Thank you very much for your help.',
      fr: 'D\'accord. Merci beaucoup pour votre aide.',
      it: 'Capito. Grazie mille dell\'aiuto.',
      de: 'Verstanden. Vielen Dank für Ihre Hilfe.',
      ja: { t: 'わかりました。ありがとうございました', rom: 'wakarimashita. Arigatō gozaimashita' },
      ko: { t: '알겠어요. 도와주셔서 감사합니다', rom: 'algesseoyo. Dowajusyeoseo gamsahamnida' },
      zh: { t: '明白了。非常感谢您的帮助', rom: 'míngbai le. Fēicháng gǎnxiè nín de bāngzhù' }
    }
  ]
});

LINGO.dialogo('en-el-aeropuerto', {
  grupo: 'De viaje',
  nivel: 2,
  titulo: 'En el aeropuerto',
  resumen: 'Facturar maletas, elegir asiento y encontrar la puerta de embarque.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Buenos días. Tengo un vuelo a Roma a las once.',
      en: 'Good morning. I have a flight to Rome at eleven.',
      fr: 'Bonjour. J\'ai un vol pour Rome à onze heures.',
      it: 'Buongiorno. Ho un volo per Roma alle undici.',
      de: 'Guten Morgen. Ich habe einen Flug nach Rom um elf.',
      ja: { t: 'おはようございます。十一時のローマ行きの便です', lec: 'おはようございます。じゅういちじのローマゆきのびんです', rom: 'ohayō gozaimasu. Jūichiji no Rōma-yuki no bin desu' },
      ko: { t: '안녕하세요. 11시 로마행 비행기예요', rom: 'annyeonghaseyo. Yeolhansi Romahaeng bihaenggiyeyo' },
      zh: { t: '你好，我坐十一点飞罗马的航班', rom: 'nǐhǎo, wǒ zuò shíyī diǎn fēi Luómǎ de hángbān' }
    },
    {
      quien: 'B', rol: 'Agente de facturación',
      es: '¿Me da su pasaporte? ¿Factura alguna maleta?',
      en: 'May I have your passport? Are you checking any bags?',
      fr: 'Votre passeport, s\'il vous plaît ? Vous enregistrez une valise ?',
      it: 'Mi dà il passaporto? Deve imbarcare qualche valigia?',
      de: 'Ihren Pass, bitte. Geben Sie einen Koffer auf?',
      ja: { t: 'パスポートをお願いします。お預けになるお荷物はありますか', lec: 'パスポートをおねがいします。おあずけになるおにもつはありますか', rom: 'pasupōto o onegaishimasu. Oazuke ni naru onimotsu wa arimasu ka' },
      ko: { t: '여권 보여 주시겠어요? 부치실 짐 있으세요', rom: 'yeogwon boyeo jusigesseoyo? Buchisil jim isseuseyo' },
      zh: { t: '请出示护照。有行李要托运吗', rom: 'qǐng chūshì hùzhào. Yǒu xíngli yào tuōyùn ma' }
    },
    {
      quien: 'A',
      es: 'Sí, esta maleta grande. ¿Hay que pagar algún suplemento?',
      en: 'Yes, this big suitcase. Do I have to pay any extra fee?',
      fr: 'Oui, cette grande valise. Il y a un supplément à payer ?',
      it: 'Sì, questa valigia grande. Devo pagare un supplemento?',
      de: 'Ja, diesen großen Koffer. Muss ich etwas dazuzahlen?',
      ja: { t: 'はい、この大きいスーツケースです。追加料金がかかりますか', lec: 'はい、このおおきいスーツケースです。ついかりょうきんがかかりますか', rom: 'hai, kono ōkii sūtsukēsu desu. Tsuika ryōkin ga kakarimasu ka' },
      ko: { t: '네, 이 큰 캐리어요. 추가 요금 내야 하나요', rom: 'ne, i keun kaerieoyo. Chuga yogeum naeya hanayo' },
      zh: { t: '有，这个大箱子。需要付额外费用吗', rom: 'yǒu, zhège dà xiāngzi. Xūyào fù éwài fèiyòng ma' }
    },
    {
      quien: 'B',
      es: 'No, está dentro del límite de peso. ¿Prefiere ventanilla o pasillo?',
      en: 'No, it\'s within the weight limit. Do you prefer a window or aisle seat?',
      fr: 'Non, elle respecte la limite de poids. Vous préférez hublot ou couloir ?',
      it: 'No, rientra nel limite di peso. Preferisce finestrino o corridoio?',
      de: 'Nein, er liegt innerhalb der Gewichtsgrenze. Fenster oder Gang?',
      ja: { t: 'いいえ、重量制限の範囲内です。窓側と通路側、どちらがよろしいですか', lec: 'いいえ、じゅうりょうせいげんのはんいないです。まどがわとつうろがわ、どちらがよろしいですか', rom: 'iie, jūryō seigen no han\'inai desu. Madogawa to tsūrogawa, dochira ga yoroshii desu ka' },
      ko: { t: '아니요, 무게 제한 이내입니다. 창가 좌석과 통로 좌석 중 어떤 게 좋으세요', rom: 'aniyo, muge jehan inaeimnida. Changga jwaseokgwa tongno jwaseok jung eotteon ge joeuseyo' },
      zh: { t: '不用，没有超重。您想坐靠窗还是靠过道', rom: 'búyòng, méiyǒu chāozhòng. Nín xiǎng zuò kào chuāng háishi kào guòdào' }
    },
    {
      quien: 'A',
      es: 'Ventanilla, por favor, si es posible.',
      en: 'Window, please, if possible.',
      fr: 'Hublot, s\'il vous plaît, si possible.',
      it: 'Finestrino, per favore, se è possibile.',
      de: 'Fenster bitte, wenn möglich.',
      ja: { t: 'できれば窓側でお願いします', lec: 'できればまどがわでおねがいします', rom: 'dekireba madogawa de onegaishimasu' },
      ko: { t: '가능하면 창가로 부탁드려요', rom: 'ganeunghamyeon changgaro butakdeuryeoyo' },
      zh: { t: '如果可以的话，靠窗吧', rom: 'rúguǒ kěyǐ dehuà, kào chuāng ba' }
    },
    {
      quien: 'B',
      es: 'Sin problema. Aquí tiene su tarjeta de embarque.',
      en: 'No problem. Here\'s your boarding pass.',
      fr: 'Pas de problème. Voici votre carte d\'embarquement.',
      it: 'Nessun problema. Ecco la sua carta d\'imbarco.',
      de: 'Kein Problem. Hier ist Ihre Bordkarte.',
      ja: { t: 'かしこまりました。こちらが搭乗券です', lec: 'かしこまりました。こちらがとうじょうけんです', rom: 'kashikomarimashita. Kochira ga tōjōken desu' },
      ko: { t: '네. 여기 탑승권 있습니다', rom: 'ne. Yeogi tapseunggwon itseumnida' },
      zh: { t: '没问题。这是您的登机牌', rom: 'méi wèntí. Zhè shì nín de dēngjīpái' }
    },
    {
      quien: 'A',
      es: 'Gracias. ¿Qué puerta de embarque es?',
      en: 'Thank you. Which gate is it?',
      fr: 'Merci. C\'est quelle porte d\'embarquement ?',
      it: 'Grazie. Qual è il gate?',
      de: 'Danke. Welches Gate ist es?',
      ja: { t: 'ありがとうございます。搭乗口は何番ですか', lec: 'ありがとうございます。とうじょうぐちはなんばんですか', rom: 'arigatō gozaimasu. Tōjōguchi wa nanban desu ka' },
      ko: { t: '감사합니다. 탑승구가 몇 번이에요', rom: 'gamsahamnida. Tapseungguga myeot beonieyo' },
      zh: { t: '谢谢。登机口是几号', rom: 'xièxie. Dēngjīkǒu shì jǐ hào' }
    },
    {
      quien: 'B',
      es: 'La B12. El embarque empieza a las diez y cuarto.',
      en: 'B12. Boarding starts at ten fifteen.',
      fr: 'La B12. L\'embarquement commence à dix heures quinze.',
      it: 'Il gate B12. L\'imbarco inizia alle dieci e un quarto.',
      de: 'Gate B12. Das Boarding beginnt um Viertel nach zehn.',
      ja: { t: 'B12番ゲートです。搭乗は十時十五分からです', lec: 'ビーじゅうにばんゲートです。とうじょうはじゅうじじゅうごふんからです', rom: 'Bī jūniban gēto desu. Tōjō wa jūji jūgofun kara desu' },
      ko: { t: 'B12번이에요. 탑승은 10시 15분에 시작해요', rom: 'bi sibi beonieyo. Tapseungeun yeolsi sibobune sijakhaeyo' },
      zh: { t: 'B12登机口。十点十五分开始登机', rom: 'B shí\'èr dēngjīkǒu. Shí diǎn shíwǔ fēn kāishǐ dēngjī' }
    }
  ]
});

LINGO.dialogo('en-la-tienda', {
  grupo: 'De viaje',
  nivel: 2,
  titulo: 'En la tienda de ropa',
  resumen: 'Buscar una talla, usar el probador, preguntar el precio y pagar con tarjeta.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'A',
      es: 'Hola, busco esta camisa en talla M.',
      en: 'Hi, I\'m looking for this shirt in a medium.',
      fr: 'Bonjour, je cherche cette chemise en taille M.',
      it: 'Buongiorno, cerco questa camicia in taglia M.',
      de: 'Hallo, ich suche dieses Hemd in Größe M.',
      ja: { t: 'すみません、このシャツのMサイズを探しています', lec: 'すみません、このシャツのエムサイズをさがしています', rom: 'sumimasen, kono shatsu no emu saizu o sagashite imasu' },
      ko: { t: '안녕하세요. 이 셔츠 M 사이즈를 찾고 있어요', rom: 'annyeonghaseyo. I syeocheu em saijeureul chatgo isseoyo' },
      zh: { t: '你好，我想找这件衬衫的中码', rom: 'nǐhǎo, wǒ xiǎng zhǎo zhè jiàn chènshān de zhōngmǎ' }
    },
    {
      quien: 'B', rol: 'Dependienta',
      es: 'A ver... aquí tiene la M. ¿Quiere probársela?',
      en: 'Let\'s see... here\'s a medium. Would you like to try it on?',
      fr: 'Voyons... voici la taille M. Vous voulez l\'essayer ?',
      it: 'Vediamo... ecco la M. Vuole provarla?',
      de: 'Mal sehen... hier ist Größe M. Möchten Sie es anprobieren?',
      ja: { t: 'ええと…こちらがMサイズです。ご試着されますか', lec: 'ええと…こちらがエムサイズです。ごしちゃくされますか', rom: 'ēto… kochira ga emu saizu desu. Goshichaku saremasu ka' },
      ko: { t: '잠깐만요… 여기 M 사이즈 있어요. 입어 보시겠어요', rom: 'jamkkanmanyo… yeogi em saijeu isseoyo. Ibeo bosigesseoyo' },
      zh: { t: '我看一下……这是中码。您要试穿吗', rom: 'wǒ kàn yíxià… zhè shì zhōngmǎ. Nín yào shìchuān ma' }
    },
    {
      quien: 'A',
      es: 'Sí, gracias. ¿Dónde está el probador?',
      en: 'Yes, thank you. Where is the fitting room?',
      fr: 'Oui, merci. Où est la cabine d\'essayage ?',
      it: 'Sì, grazie. Dov\'è il camerino?',
      de: 'Ja, danke. Wo ist die Umkleide?',
      ja: { t: 'はい。試着室はどこですか', lec: 'はい。しちゃくしつはどこですか', rom: 'hai. Shichakushitsu wa doko desu ka' },
      ko: { t: '네. 탈의실이 어디예요', rom: 'ne. Taruisiri eodiyeyo' },
      zh: { t: '好的，谢谢。试衣间在哪里', rom: 'hǎo de, xièxie. Shìyījiān zài nǎlǐ' }
    },
    {
      quien: 'B',
      es: 'Al fondo, a la izquierda. Avíseme si necesita otra talla.',
      en: 'At the back, on the left. Let me know if you need another size.',
      fr: 'Au fond, à gauche. Dites-moi s\'il vous faut une autre taille.',
      it: 'In fondo, a sinistra. Mi dica se le serve un\'altra taglia.',
      de: 'Hinten links. Sagen Sie Bescheid, wenn Sie eine andere Größe brauchen.',
      ja: { t: '奥の左側です。ほかのサイズが必要でしたら、お声がけください', lec: 'おくのひだりがわです。ほかのサイズがひつようでしたら、おこえがけください', rom: 'oku no hidarigawa desu. Hoka no saizu ga hitsuyō deshitara, okoegake kudasai' },
      ko: { t: '안쪽 왼편이에요. 다른 사이즈 필요하시면 말씀해 주세요', rom: 'anjok oenpyeonieyo. Dareun saijeu piryohasimyeon malsseumhae juseyo' },
      zh: { t: '在里面左边。需要别的尺码的话告诉我', rom: 'zài lǐmiàn zuǒbiān. Xūyào biéde chǐmǎ dehuà gàosu wǒ' }
    },
    {
      quien: 'A',
      es: 'Me queda un poco grande. ¿Tiene una pequeña?',
      en: 'It\'s a bit big on me. Do you have a small?',
      fr: 'Elle est un peu grande. Vous l\'avez en S ?',
      it: 'Mi sta un po\' grande. Ha una taglia piccola?',
      de: 'Es ist mir etwas zu groß. Haben Sie eine kleinere Größe?',
      ja: { t: '少し大きいです。Sサイズはありますか', lec: 'すこしおおきいです。エスサイズはありますか', rom: 'sukoshi ōkii desu. Esu saizu wa arimasu ka' },
      ko: { t: '조금 커요. 작은 사이즈 있어요', rom: 'jogeum keoyo. Jageun saijeu isseoyo' },
      zh: { t: '有点大。有小码吗', rom: 'yǒudiǎn dà. Yǒu xiǎomǎ ma' }
    },
    {
      quien: 'B',
      es: 'Sí, pruebe esta. Le queda muy bien.',
      en: 'Yes, try this one. It fits you very well.',
      fr: 'Oui, essayez celle-ci. Elle vous va très bien.',
      it: 'Sì, provi questa. Le sta molto bene.',
      de: 'Ja, probieren Sie dieses. Es passt Ihnen sehr gut.',
      ja: { t: 'はい、こちらをどうぞ。ぴったりですよ', rom: 'hai, kochira o dōzo. Pittari desu yo' },
      ko: { t: '네, 이걸로 입어 보세요. 아주 잘 어울려요', rom: 'ne, igeollo ibeo boseyo. Aju jal eoullyeoyo' },
      zh: { t: '有，试试这件。很合身', rom: 'yǒu, shìshi zhè jiàn. Hěn héshēn' }
    },
    {
      quien: 'A',
      es: 'Me la llevo. ¿Cuánto cuesta? ¿Puedo pagar con tarjeta?',
      en: 'I\'ll take it. How much is it? Can I pay by card?',
      fr: 'Je la prends. Elle coûte combien ? Je peux payer par carte ?',
      it: 'La prendo. Quanto costa? Posso pagare con la carta?',
      de: 'Ich nehme es. Was kostet es? Kann ich mit Karte zahlen?',
      ja: { t: 'これにします。おいくらですか。カードは使えますか', lec: 'これにします。おいくらですか。カードはつかえますか', rom: 'kore ni shimasu. Oikura desu ka. Kādo wa tsukaemasu ka' },
      ko: { t: '이걸로 할게요. 얼마예요? 카드 돼요', rom: 'igeollo halgeyo. Eolmayeyo? Kadeu dwaeyo' },
      zh: { t: '我买了。多少钱？可以扫码付款吗', rom: 'wǒ mǎi le. Duōshao qián? Kěyǐ sǎomǎ fùkuǎn ma' }
    },
    {
      quien: 'B',
      es: 'Son veinticinco euros y sí, aceptamos tarjeta. Pase a caja, por favor.',
      en: 'It\'s twenty-five dollars, and yes, we take cards. Please go to the register.',
      fr: 'Ça fait vingt-cinq euros et oui, on prend la carte. Allez à la caisse, s\'il vous plaît.',
      it: 'Sono venticinque euro e sì, accettiamo la carta. Si accomodi alla cassa, per favore.',
      de: 'Es kostet fünfundzwanzig Euro, und ja, wir nehmen Karten. Bitte gehen Sie zur Kasse.',
      ja: { t: '二千五百円です。カードも使えます。レジまでお持ちください', lec: 'にせんごひゃくえんです。カードもつかえます。レジまでおもちください', rom: 'nisen gohyakuen desu. Kādo mo tsukaemasu. Reji made omochi kudasai' },
      ko: { t: '25,000원이에요. 카드 결제돼요. 계산대로 가 주세요', rom: 'iman ocheonwonieyo. Kadeu gyeoljedwaeyo. Gyesandaero ga juseyo' },
      zh: { t: '一百九十九块。可以，扫这边的码付款', rom: 'yìbǎi jiǔshíjiǔ kuài. Kěyǐ, sǎo zhèbiān de mǎ fùkuǎn' }
    }
  ]
});
