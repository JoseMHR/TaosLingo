/* Diálogos · De viaje (A2) */
/* Cuatro conversaciones de viaje de nivel A2: reclamar, cambiar un billete,
   devolver una compra y pedir recomendaciones. Frases enlazadas, pasado
   reciente y peticiones educadas.
   A eres tú (el viajero); B es el nativo, con su rol en español en su primer turno. */

LINGO.dialogo('reclamar-en-el-hotel', {
  grupo: 'De viaje',
  nivel: 1,
  mcer: 'A2',
  titulo: 'Reclamar en el hotel',
  resumen: 'El aire acondicionado no funciona y hay ruido: pedir una solución y otra habitación.',
  duracion: '3 min',
  turnos: [
    {
      quien: 'A',
      es: 'Buenas noches. Perdone, tengo un problema con mi habitación, la 412.',
      en: 'Good evening. Excuse me, I have a problem with my room, 412.',
      fr: { t: 'Bonsoir. Excusez-moi, j\'ai un problème avec ma chambre, la 412.', nota: 'En una recepción, empezar con Bonsoir y Excusez-moi es una forma cortés de plantear la queja.' },
      it: 'Buonasera. Mi scusi, ho un problema con la mia camera, la 412.',
      de: 'Guten Abend. Entschuldigung, ich habe ein Problem mit meinem Zimmer, Nummer 412.',
      ja: { t: 'すみません、412号室の者なんですが、部屋のことでちょっと…', lec: 'すみません、よんひゃくじゅうにごうしつのものなんですが、へやのことでちょっと…', rom: 'sumimasen, yonhyaku jūni-gōshitsu no mono na n desu ga, heya no koto de chotto…', nota: 'La queja se abre con すみません y se deja la frase abierta (〜んですが…) para que el empleado pregunte.' },
      ko: { t: '안녕하세요. 죄송한데요, 412호인데 방에 문제가 좀 있어서요', rom: 'annyeonghaseyo. Joesonghandeyo, sabaeksibihoinde bange munjega jom isseoseoyo', nota: '죄송한데요 equivale aquí a «perdone que le moleste»: suaviza la queja antes de plantearla.' },
      zh: { t: '晚上好。不好意思，我是412房间的，房间有点儿问题', rom: 'wǎnshang hǎo. Bù hǎoyìsi, wǒ shì sì yāo èr fángjiān de, fángjiān yǒudiǎnr wèntí', nota: 'Al dictar números como el de una habitación o un teléfono, el 1 puede leerse yāo en lugar de yī.' }
    },
    {
      quien: 'B', rol: 'Recepcionista',
      es: 'Buenas noches. Dígame, ¿qué ha pasado?',
      en: 'Good evening. What seems to be the problem?',
      fr: 'Bonsoir. Je vous écoute, que se passe-t-il ?',
      it: 'Buonasera. Mi dica, che cosa è successo?',
      de: 'Guten Abend. Worum geht es denn?',
      ja: { t: 'はい、どうなさいましたか', rom: 'hai, dō nasaimashita ka' },
      ko: { t: '네, 고객님. 어떤 문제가 있으신가요', rom: 'ne, gogaengnim. Eotteon munjega isseusingayo' },
      zh: { t: '晚上好。请问出什么问题了', rom: 'wǎnshang hǎo. Qǐngwèn chū shénme wèntí le' }
    },
    {
      quien: 'A',
      es: 'El aire acondicionado no funciona. Lo he encendido varias veces, pero solo sale aire caliente.',
      en: 'The air conditioning isn\'t working. I\'ve turned it on several times, but it only blows hot air.',
      fr: 'La climatisation ne marche pas. Je l\'ai allumée plusieurs fois, mais il ne sort que de l\'air chaud.',
      it: 'L\'aria condizionata non funziona. L\'ho accesa diverse volte, ma esce solo aria calda.',
      de: 'Die Klimaanlage funktioniert nicht. Ich habe sie mehrmals eingeschaltet, aber es kommt nur warme Luft.',
      ja: { t: 'エアコンが効かないんです。何度かつけ直したんですが、暖かい風しか出てこなくて', lec: 'エアコンがきかないんです。なんどかつけなおしたんですが、あたたかいかぜしかでてこなくて', rom: 'eakon ga kikanai n desu. Nando ka tsukenaoshita n desu ga, atatakai kaze shika dete konakute', nota: '効かない: funciona pero no enfría; 動かない sería que no arranca.' },
      ko: { t: '에어컨이 고장 났어요. 몇 번 다시 켜 봤는데 더운 바람만 나와요', rom: 'eeokeoni gojang nasseoyo. Myeot beon dasi kyeo bwanneunde deoun baramman nawayo' },
      zh: { t: '空调坏了。我开了好几次，可是只吹热风', rom: 'kōngtiáo huài le. Wǒ kāi le hǎo jǐ cì, kěshì zhǐ chuī rèfēng' }
    },
    {
      quien: 'B',
      es: 'Lo siento mucho. Ahora mismo mando a alguien de mantenimiento.',
      en: 'I\'m very sorry. I\'ll send someone from maintenance right away.',
      fr: 'Je suis vraiment désolé. J\'envoie quelqu\'un de la maintenance tout de suite.',
      it: 'Mi dispiace molto. Mando subito qualcuno della manutenzione.',
      de: 'Das tut mir sehr leid. Ich schicke sofort jemanden von der Haustechnik.',
      ja: { t: '大変申し訳ございません。すぐに係の者を向かわせます', lec: 'たいへんもうしわけございません。すぐにかかりのものをむかわせます', rom: 'taihen mōshiwake gozaimasen. Sugu ni kakari no mono o mukawasemasu' },
      ko: { t: '정말 죄송합니다. 바로 수리 기사를 보내 드리겠습니다', rom: 'jeongmal joesonghamnida. Baro suri gisareul bonae deurigetseumnida' },
      zh: { t: '非常抱歉，我马上派维修人员过去', rom: 'fēicháng bàoqiàn, wǒ mǎshàng pài wéixiū rényuán guòqu' }
    },
    {
      quien: 'A',
      es: 'Gracias. Además, la habitación da a la calle y hay mucho ruido. Anoche casi no dormí.',
      en: 'Thank you. Also, the room faces the street and it\'s very noisy. I hardly slept last night.',
      fr: 'Merci. Et puis la chambre donne sur la rue, il y a beaucoup de bruit. J\'ai très peu dormi la nuit dernière.',
      it: 'Grazie. Inoltre la camera dà sulla strada e c\'è molto rumore. La notte scorsa ho dormito pochissimo.',
      de: 'Danke. Außerdem liegt das Zimmer zur Straße hin, und es ist sehr laut. Letzte Nacht habe ich kaum geschlafen.',
      ja: { t: 'ありがとうございます。それと、部屋が道路側なので、とてもうるさいんです。昨夜はほとんど眠れませんでした', lec: 'ありがとうございます。それと、へやがどうろがわなので、とてもうるさいんです。ゆうべはほとんどねむれませんでした', rom: 'arigatō gozaimasu. Sore to, heya ga dōro-gawa na node, totemo urusai n desu. Yūbe wa hotondo nemuremasen deshita' },
      ko: { t: '감사합니다. 그리고 방이 도로 쪽이라서 너무 시끄러워요. 어젯밤에 거의 못 잤어요', rom: 'gamsahamnida. Geurigo bangi doro jjogiraseo neomu sikkeureowoyo. Eojetbame geoui mot jasseoyo' },
      zh: { t: '谢谢。还有，房间对着马路，太吵了，我昨晚几乎没睡着', rom: 'xièxie. Háiyǒu, fángjiān duìzhe mǎlù, tài chǎo le, wǒ zuówǎn jīhū méi shuìzháo' }
    },
    {
      quien: 'B',
      es: 'Vaya, lo siento. ¿Quiere que le cambiemos de habitación?',
      en: 'Oh, I\'m so sorry about that. Would you like us to move you to another room?',
      fr: 'Oh, je suis navré. Vous voulez que nous vous changions de chambre ?',
      it: 'Oh, mi dispiace davvero. Vuole che le cambiamo camera?',
      de: 'Oh, das tut mir leid. Möchten Sie, dass wir Ihnen ein anderes Zimmer geben?',
      ja: { t: 'それは失礼いたしました。お部屋を変更いたしましょうか', lec: 'それはしつれいいたしました。おへやをへんこういたしましょうか', rom: 'sore wa shitsurei itashimashita. Oheya o henkō itashimashō ka' },
      ko: { t: '많이 불편하셨겠네요. 다른 방으로 바꿔 드릴까요', rom: 'mani bulpyeonhasyeotgenneyo. Dareun bangeuro bakkwo deurilkkayo' },
      zh: { t: '真不好意思。要不要给您换个房间', rom: 'zhēn bù hǎoyìsi. Yào bu yào gěi nín huàn ge fángjiān' }
    },
    {
      quien: 'A',
      es: 'Sí, por favor. ¿Tienen alguna habitación más tranquila, que no dé a la calle?',
      en: 'Yes, please. Do you have a quieter room that doesn\'t face the street?',
      fr: 'Oui, s\'il vous plaît. Vous auriez une chambre plus calme, qui ne donne pas sur la rue ?',
      it: 'Sì, grazie. Avreste una camera più tranquilla, che non dia sulla strada?',
      de: 'Ja, bitte. Hätten Sie ein ruhigeres Zimmer, das nicht zur Straße hin liegt?',
      ja: { t: 'はい、お願いします。道路側ではない、静かな部屋はありますか', lec: 'はい、おねがいします。どうろがわではない、しずかなへやはありますか', rom: 'hai, onegaishimasu. Dōro-gawa de wa nai, shizuka na heya wa arimasu ka' },
      ko: { t: '네, 부탁드려요. 도로 쪽이 아닌 조용한 방 있어요', rom: 'ne, butakdeuryeoyo. Doro jjogi anin joyonghan bang isseoyo' },
      zh: { t: '好的，麻烦您了。有没有不对着马路、安静一点儿的房间', rom: 'hǎo de, máfan nín le. Yǒu méiyǒu bú duìzhe mǎlù, ānjìng yìdiǎnr de fángjiān' }
    },
    {
      quien: 'B',
      es: 'Sí, tenemos una libre en la sexta planta que da al patio. Es la 615.',
      en: 'Yes, we have one available on the sixth floor, facing the courtyard. It\'s room 615.',
      fr: 'Oui, nous en avons une de libre au sixième étage, côté cour. C\'est la 615.',
      it: 'Sì, ne abbiamo una libera al sesto piano che dà sul cortile. È la 615.',
      de: 'Ja, im sechsten Stock ist ein Zimmer zum Innenhof frei. Es ist Zimmer 615.',
      ja: { t: 'はい、六階に中庭側のお部屋が空いております。615号室です', lec: 'はい、ろっかいになかにわがわのおへやがあいております。ろっぴゃくじゅうごごうしつです', rom: 'hai, rokkai ni nakaniwa-gawa no oheya ga aite orimasu. Roppyaku jūgo-gōshitsu desu' },
      ko: { t: '네, 6층에 안뜰 쪽 방이 하나 비어 있습니다. 615호입니다', rom: 'ne, yukcheunge antteul jjok bangi hana bieo itseumnida. Yukbaeksibohoimnida' },
      zh: { t: '有，六楼有一间朝院子的空房，安静多了。是615', rom: 'yǒu, liù lóu yǒu yì jiān cháo yuànzi de kōngfáng, ānjìng duō le. Shì liù yāo wǔ' }
    },
    {
      quien: 'A',
      es: 'Muchas gracias. ¿Podría alguien ayudarme con las maletas?',
      en: 'Thank you so much. Could someone help me with my luggage?',
      fr: 'Merci beaucoup. Quelqu\'un pourrait m\'aider avec mes valises ?',
      it: 'Grazie mille. Qualcuno potrebbe aiutarmi con le valigie?',
      de: 'Vielen Dank. Könnte mir jemand mit dem Gepäck helfen?',
      ja: { t: 'ありがとうございます。荷物を運ぶのを手伝っていただけますか', lec: 'ありがとうございます。にもつをはこぶのをてつだっていただけますか', rom: 'arigatō gozaimasu. Nimotsu o hakobu no o tetsudatte itadakemasu ka' },
      ko: { t: '감사합니다. 짐 옮기는 것 좀 도와주실 수 있어요', rom: 'gamsahamnida. Jim omgineun geot jom dowajusil su isseoyo' },
      zh: { t: '太感谢了。能找人帮我搬一下行李吗', rom: 'tài gǎnxiè le. Néng zhǎo rén bāng wǒ bān yíxià xíngli ma' }
    },
    {
      quien: 'B',
      es: 'Por supuesto. Un compañero sube en cinco minutos. Y disculpe las molestias.',
      en: 'Of course. A colleague will be up in five minutes. And sorry for the inconvenience.',
      fr: 'Bien sûr. Un collègue monte dans cinq minutes. Et toutes nos excuses pour le dérangement.',
      it: 'Certamente. Un collega sale tra cinque minuti. E ci scusi per il disagio.',
      de: 'Selbstverständlich. Ein Kollege kommt in fünf Minuten hoch. Und entschuldigen Sie bitte die Unannehmlichkeiten.',
      ja: { t: 'かしこまりました。五分ほどでスタッフが伺います。ご迷惑をおかけして申し訳ございませんでした', lec: 'かしこまりました。ごふんほどでスタッフがうかがいます。ごめいわくをおかけしてもうしわけございませんでした', rom: 'kashikomarimashita. Gofun hodo de sutaffu ga ukagaimasu. Gomeiwaku o okake shite mōshiwake gozaimasen deshita' },
      ko: { t: '물론입니다. 5분 안에 직원이 올라가겠습니다. 불편을 드려 다시 한번 죄송합니다', rom: 'mullonimnida. Obun ane jigwoni ollagagetseumnida. Bulpyeoneul deuryeo dasi hanbeon joesonghamnida' },
      zh: { t: '没问题，五分钟后同事上去帮您。给您添麻烦了，真抱歉', rom: 'méi wèntí, wǔ fēnzhōng hòu tóngshì shàngqu bāng nín. Gěi nín tiān máfan le, zhēn bàoqiàn' }
    }
  ]
});

LINGO.dialogo('tren-perdido', {
  grupo: 'De viaje',
  nivel: 1,
  mcer: 'A2',
  titulo: 'He perdido el tren',
  resumen: 'Cambiar el billete en la taquilla y preguntar por el próximo tren y el andén.',
  duracion: '3 min',
  turnos: [
    {
      quien: 'A',
      es: 'Buenos días. Acabo de perder el tren de las diez y cuarto. ¿Puedo cambiar el billete?',
      en: 'Good morning. I\'ve just missed the 10:15 train. Can I change my ticket?',
      fr: 'Bonjour. Je viens de rater le train de 10 h 15. Est-ce que je peux changer mon billet ?',
      it: 'Buongiorno. Ho appena perso il treno delle 10:15. Posso cambiare il biglietto?',
      de: 'Guten Morgen. Ich habe gerade den Zug um 10:15 Uhr verpasst. Kann ich meine Fahrkarte umtauschen?',
      ja: { t: 'すみません、十時十五分の特急に乗り遅れてしまったんですが、切符を変更できますか', lec: 'すみません、じゅうじじゅうごふんのとっきゅうにのりおくれてしまったんですが、きっぷをへんこうできますか', rom: 'sumimasen, jūji jūgofun no tokkyū ni noriokurete shimatta n desu ga, kippu o henkō dekimasu ka' },
      ko: { t: '실례합니다. 방금 10시 15분 기차를 놓쳤는데, 표를 바꿀 수 있을까요', rom: 'sillyehamnida. Banggeum yeol si sibobun gichareul nochyeonneunde, pyoreul bakkul su isseulkkayo', nota: '놓치다 es perder un transporte; 잃어버리다, perder un objeto.' },
      zh: { t: '您好，我刚才没赶上十点十五的火车，可以改签吗', rom: 'nín hǎo, wǒ gāngcái méi gǎnshàng shí diǎn shíwǔ de huǒchē, kěyǐ gǎiqiān ma', nota: '改签 es cambiar la fecha o la hora de un billete de tren o avión.' }
    },
    {
      quien: 'B', rol: 'Taquillera',
      es: 'Vamos a ver. ¿Me enseña el billete, por favor?',
      en: 'Let me take a look. Could I see your ticket, please?',
      fr: 'Voyons. Vous pouvez me montrer votre billet, s\'il vous plaît ?',
      it: 'Vediamo. Mi fa vedere il biglietto, per favore?',
      de: 'Mal sehen. Darf ich bitte Ihre Fahrkarte sehen?',
      ja: { t: 'お調べします。切符を拝見してもよろしいですか', lec: 'おしらべします。きっぷをはいけんしてもよろしいですか', rom: 'oshirabe shimasu. Kippu o haiken shite mo yoroshii desu ka' },
      ko: { t: '네, 확인해 드릴게요. 표 좀 보여 주시겠어요', rom: 'ne, hwaginhae deurilgeyo. Pyo jom boyeo jusigesseoyo' },
      zh: { t: '好的，请出示一下您的车票或者证件', rom: 'hǎo de, qǐng chūshì yíxià nín de chēpiào huòzhě zhèngjiàn', nota: 'En China los billetes de tren van asociados al documento de identidad; al extranjero le pedirán el pasaporte.' }
    },
    {
      quien: 'A',
      es: 'Aquí tiene. Es que mi autobús ha llegado con retraso y el tren ha salido justo cuando yo llegaba.',
      en: 'Here you are. My bus was late, and the train left just as I got there.',
      fr: 'Voilà. Mon bus a eu du retard, et le train est parti juste au moment où j\'arrivais.',
      it: 'Ecco a lei. Il mio autobus era in ritardo e il treno è partito proprio mentre arrivavo.',
      de: 'Bitte schön. Mein Bus hatte Verspätung, und der Zug ist mir vor der Nase weggefahren.',
      ja: { t: 'はい、どうぞ。バスが遅れて、ホームに着いたときにはもう出てしまっていたんです', lec: 'はい、どうぞ。バスがおくれて、ホームについたときにはもうでてしまっていたんです', rom: 'hai, dōzo. Basu ga okurete, hōmu ni tsuita toki ni wa mō dete shimatte ita n desu' },
      ko: { t: '여기요. 버스가 늦게 와서 도착했을 때 기차가 막 떠났어요', rom: 'yeogiyo. Beoseuga neutge waseo dochakaesseul ttae gichaga mak tteonasseoyo' },
      zh: { t: '给您。路上堵车，我到的时候已经停止检票了', rom: 'gěi nín. Lùshang dǔchē, wǒ dào de shíhou yǐjīng tíngzhǐ jiǎnpiào le', nota: '停止检票 indica que se ha cerrado el control de billetes. En algunas estaciones el acceso al andén se cierra antes de la salida del tren.' }
    },
    {
      quien: 'B',
      es: 'No se preocupe. Se lo puedo cambiar por otro tren de hoy, pero el cambio cuesta quince euros.',
      en: 'Don\'t worry. I can change it to another train today, but there\'s a $20 change fee.',
      fr: 'Ne vous inquiétez pas. Je peux vous le changer pour un autre train aujourd\'hui, mais l\'échange coûte quinze euros.',
      it: 'Non si preoccupi. Posso cambiarglielo con un altro treno di oggi, ma il cambio costa quindici euro.',
      de: 'Kein Problem. Ich kann sie auf einen anderen Zug heute umbuchen, aber das kostet fünfzehn Euro.',
      ja: { t: '大丈夫ですよ。指定席は無効になりますが、本日の後続の特急の自由席でしたら、追加料金なしでご乗車いただけます', lec: 'だいじょうぶですよ。していせきはむこうになりますが、ほんじつのこうぞくのとっきゅうのじゆうせきでしたら、ついかりょうきんなしでごじょうしゃいただけます', rom: 'daijōbu desu yo. Shiteiseki wa mukō ni narimasu ga, honjitsu no kōzoku no tokkyū no jiyūseki deshitara, tsuika ryōkin nashi de gojōsha itadakemasu', nota: 'Algunos billetes permiten viajar ese mismo día en un vagón sin reserva (自由席) de un tren posterior. Comprueba las condiciones de tu billete.' },
      ko: { t: '오늘 다른 열차로 바꿀 수 있는지 확인해 드릴게요. 수수료가 붙을 수도 있습니다', rom: 'oneul dareun yeolcharo bakkul su inneunji hwaginhae deurilgeyo. Susuryoga buteul sudo itseumnida', nota: '수수료 es una comisión. La posibilidad de cambiar el billete y el coste dependen de sus condiciones.' },
      zh: { t: '别着急。可以给您改签到今天后面的车次，改签不收手续费', rom: 'bié zháojí. Kěyǐ gěi nín gǎiqiān dào jīntiān hòumiàn de chēcì, gǎiqiān bù shōu shǒuxùfèi', nota: 'En este ejemplo no hay comisión. Consulta las condiciones de tu billete; el coste de cambiarlo puede depender de la tarifa y del momento.' }
    },
    {
      quien: 'A',
      es: 'Vale, gracias. ¿A qué hora sale el próximo?',
      en: 'OK, thanks. What time does the next one leave?',
      fr: 'D\'accord, merci. Le prochain part à quelle heure ?',
      it: 'Va bene, grazie. A che ora parte il prossimo?',
      de: 'Gut, danke. Wann fährt der nächste?',
      ja: { t: 'わかりました。次の特急は何時ですか', lec: 'わかりました。つぎのとっきゅうはなんじですか', rom: 'wakarimashita. Tsugi no tokkyū wa nanji desu ka' },
      ko: { t: '네, 감사합니다. 다음 열차는 몇 시에 출발해요', rom: 'ne, gamsahamnida. Daeum yeolchaneun myeot sie chulbalhaeyo' },
      zh: { t: '好的，谢谢。下一班几点开', rom: 'hǎo de, xièxie. Xià yì bān jǐ diǎn kāi' }
    },
    {
      quien: 'B',
      es: 'Hay uno a las once, pero con transbordo. El directo sale a las doce y media.',
      en: 'There\'s one at eleven, but you have to change trains. The direct one leaves at twelve thirty.',
      fr: 'Il y en a un à onze heures, mais avec une correspondance. Le direct part à midi et demi.',
      it: 'Ce n\'è uno alle undici, ma con cambio. Quello diretto parte alle dodici e mezza.',
      de: 'Um elf fährt einer, aber mit Umstieg. Der direkte Zug fährt um halb eins.',
      ja: { t: '十一時の特急は途中で乗り換えがあります。乗り換えなしですと、十二時半です', lec: 'じゅういちじのとっきゅうはとちゅうでのりかえがあります。のりかえなしですと、じゅうにじはんです', rom: 'jūichiji no tokkyū wa tochū de norikae ga arimasu. Norikae nashi desu to, jūniji-han desu' },
      ko: { t: '11시에 하나 있는데 갈아타셔야 합니다. 직행은 12시 반에 출발합니다', rom: 'yeolhan sie hana inneunde garatasyeoya hamnida. Jikhaengeun yeoldu si bane chulbalhamnida' },
      zh: { t: '十一点有一班，不过要换乘。直达的是十二点半', rom: 'shíyī diǎn yǒu yì bān, búguò yào huànchéng. Zhídá de shì shí\'èr diǎn bàn' }
    },
    {
      quien: 'A',
      es: 'Prefiero el directo, aunque tenga que esperar. ¿De qué andén sale?',
      en: 'I\'d rather take the direct one, even if I have to wait. Which platform does it leave from?',
      fr: 'Je préfère le direct, même s\'il faut attendre. Il part de quelle voie ?',
      it: 'Preferisco il diretto, anche se devo aspettare. Da quale binario parte?',
      de: 'Ich nehme lieber den direkten, auch wenn ich warten muss. Von welchem Gleis fährt er?',
      ja: { t: '待ってもいいので、乗り換えなしのほうがいいです。何番線から出ますか', lec: 'まってもいいので、のりかえなしのほうがいいです。なんばんせんからでますか', rom: 'matte mo ii node, norikae nashi no hō ga ii desu. Nanbansen kara demasu ka' },
      ko: { t: '기다려도 괜찮으니까 직행으로 할게요. 몇 번 타는 곳으로 가면 돼요', rom: 'gidaryeodo gwaenchaneunikka jikhaengeuro halgeyo. Myeot beon taneun goseuro gamyeon dwaeyo' },
      zh: { t: '多等一会儿没关系，我要直达的。在哪个检票口检票', rom: 'duō děng yíhuìr méi guānxi, wǒ yào zhídá de. Zài nǎge jiǎnpiàokǒu jiǎnpiào', nota: '检票口 es el acceso donde se comprueba el billete. En muchas estaciones se indica en las pantallas de la sala de espera.' }
    },
    {
      quien: 'B',
      es: 'Del andén cuatro. Aquí tiene su billete nuevo: coche cinco, asiento 12A.',
      en: 'Platform four. Here\'s your new ticket: car five, seat 12A.',
      fr: 'Voie quatre. Voici votre nouveau billet : voiture cinq, place 12A.',
      it: 'Dal binario quattro. Ecco il nuovo biglietto: carrozza cinque, posto 12A.',
      de: 'Von Gleis vier. Hier ist Ihre neue Fahrkarte: Wagen fünf, Platz 12A.',
      ja: { t: '四番線です。切符はそのままお使いください。自由席は一号車から三号車です', lec: 'よんばんせんです。きっぷはそのままおつかいください。じゆうせきはいちごうしゃからさんごうしゃです', rom: 'yonbansen desu. Kippu wa sono mama otsukai kudasai. Jiyūseki wa ichigōsha kara sangōsha desu' },
      ko: { t: '4번 타는 곳입니다. 새 승차권 여기 있습니다. 5호차 12A 좌석입니다', rom: 'sabeon taneun gosimnida. Sae seungchagwon yeogi itseumnida. Ohocha sibi-ei jwaseogimnida' },
      zh: { t: '改好了，在四号检票口检票，五车厢十二A座', rom: 'gǎi hǎo le, zài sì hào jiǎnpiàokǒu jiǎnpiào, wǔ chēxiāng shí\'èr A zuò' }
    },
    {
      quien: 'A',
      es: 'Muchas gracias. ¿Y cuánto se tarda en llegar?',
      en: 'Thank you very much. And how long does the journey take?',
      fr: 'Merci beaucoup. Et le trajet dure combien de temps ?',
      it: 'Grazie mille. E quanto ci mette ad arrivare?',
      de: 'Vielen Dank. Und wie lange dauert die Fahrt?',
      ja: { t: 'ありがとうございます。着くまでどのくらいかかりますか', lec: 'ありがとうございます。つくまでどのくらいかかりますか', rom: 'arigatō gozaimasu. Tsuku made dono kurai kakarimasu ka' },
      ko: { t: '감사합니다. 도착까지 얼마나 걸려요', rom: 'gamsahamnida. Dochakkkaji eolmana geollyeoyo' },
      zh: { t: '太谢谢了。到那儿要多长时间', rom: 'tài xièxie le. Dào nàr yào duō cháng shíjiān' }
    },
    {
      quien: 'B',
      es: 'Unas dos horas y media. ¡Buen viaje!',
      en: 'About two and a half hours. Have a good trip!',
      fr: 'Environ deux heures et demie. Bon voyage !',
      it: 'Circa due ore e mezza. Buon viaggio!',
      de: 'Ungefähr zweieinhalb Stunden. Gute Reise!',
      ja: { t: '二時間半ぐらいです。お気をつけていってらっしゃいませ', lec: 'にじかんはんぐらいです。おきをつけていってらっしゃいませ', rom: 'nijikan-han gurai desu. Oki o tsukete itterasshaimase' },
      ko: { t: '두 시간 반 정도 걸립니다. 즐거운 여행 되세요', rom: 'du sigan ban jeongdo geollimnida. Jeulgeoun yeohaeng doeseyo' },
      zh: { t: '大概两个半小时。祝您旅途愉快', rom: 'dàgài liǎng ge bàn xiǎoshí. Zhù nín lǚtú yúkuài' }
    }
  ]
});

LINGO.dialogo('devolver-en-la-tienda', {
  grupo: 'De viaje',
  nivel: 2,
  mcer: 'A2',
  titulo: 'Devolver algo en la tienda',
  resumen: 'Explicar que un producto no funciona, enseñar el tique y elegir cambio o reembolso.',
  duracion: '3 min',
  turnos: [
    {
      quien: 'A',
      es: 'Buenas tardes. Compré estos auriculares el sábado y el lado izquierdo no suena.',
      en: 'Good afternoon. I bought these headphones on Saturday, and the left side doesn\'t work.',
      fr: 'Bonjour. J\'ai acheté ces écouteurs samedi, et le côté gauche ne marche pas.',
      it: 'Buonasera. Ho comprato queste cuffie sabato e il lato sinistro non funziona.',
      de: 'Guten Tag. Ich habe diese Kopfhörer am Samstag gekauft, und links kommt kein Ton.',
      ja: { t: 'すみません、土曜日にこのイヤホンを買ったんですが、左から音が出ないんです', lec: 'すみません、どようびにこのイヤホンをかったんですが、ひだりからおとがでないんです', rom: 'sumimasen, doyōbi ni kono iyahon o katta n desu ga, hidari kara oto ga denai n desu' },
      ko: { t: '안녕하세요. 토요일에 이 이어폰을 샀는데, 왼쪽에서 소리가 안 나요', rom: 'annyeonghaseyo. Toyoire i ieoponeul sanneunde, oenjjogeseo soriga an nayo' },
      zh: { t: '您好，我星期六买了这副耳机，左边没有声音', rom: 'nín hǎo, wǒ xīngqīliù mǎi le zhè fù ěrjī, zuǒbian méiyǒu shēngyīn' }
    },
    {
      quien: 'B', rol: 'Dependienta',
      es: 'Vaya, lo siento. ¿Tiene el tique de compra?',
      en: 'Oh, I\'m sorry about that. Do you have the receipt?',
      fr: 'Ah, je suis désolée. Vous avez le ticket de caisse ?',
      it: 'Ah, mi dispiace. Ha lo scontrino?',
      de: 'Oh, das tut mir leid. Haben Sie den Kassenbon dabei?',
      ja: { t: '申し訳ございません。レシートはお持ちですか', lec: 'もうしわけございません。レシートはおもちですか', rom: 'mōshiwake gozaimasen. Reshīto wa omochi desu ka' },
      ko: { t: '아, 죄송합니다. 영수증 가지고 계세요', rom: 'a, joesonghamnida. Yeongsujeung gajigo gyeseyo' },
      zh: { t: '不好意思。您带购物小票了吗', rom: 'bù hǎoyìsi. Nín dài gòuwù xiǎopiào le ma' }
    },
    {
      quien: 'A',
      es: 'Sí, aquí lo tiene. Los he probado con dos móviles distintos y pasa lo mismo.',
      en: 'Yes, here it is. I\'ve tried them with two different phones, and it\'s the same.',
      fr: 'Oui, le voici. Je les ai essayés avec deux téléphones différents, et c\'est pareil.',
      it: 'Sì, eccolo. Le ho provate con due telefoni diversi e succede la stessa cosa.',
      de: 'Ja, hier, bitte. Ich habe sie mit zwei verschiedenen Handys ausprobiert, es ist immer dasselbe.',
      ja: { t: 'はい、これです。二台のスマホで試してみましたが、どちらも同じでした', lec: 'はい、これです。にだいのスマホでためしてみましたが、どちらもおなじでした', rom: 'hai, kore desu. Nidai no sumaho de tameshite mimashita ga, dochira mo onaji deshita' },
      ko: { t: '네, 여기 있어요. 휴대폰 두 대로 해 봤는데 둘 다 똑같았어요', rom: 'ne, yeogi isseoyo. Hyudaepon du daero hae bwanneunde dul da ttokgatasseoyo' },
      zh: { t: '带了，给您。我用两部手机都试过了，都一样', rom: 'dài le, gěi nín. Wǒ yòng liǎng bù shǒujī dōu shìguo le, dōu yíyàng' }
    },
    {
      quien: 'B',
      es: 'Déjeme comprobarlo… Sí, no funcionan bien. ¿Prefiere cambiarlos por otros o que le devolvamos el dinero?',
      en: 'Let me check… Yes, they\'re faulty. Would you prefer an exchange or a refund?',
      fr: 'Je vérifie… Oui, ils sont défectueux. Vous préférez un échange ou un remboursement ?',
      it: 'Controllo un attimo… Sì, sono difettose. Preferisce un cambio o il rimborso?',
      de: 'Ich schaue mal… Ja, die sind defekt. Möchten Sie sie umtauschen oder lieber das Geld zurück?',
      ja: { t: '確認いたします…確かに不良品のようです。新しいものとの交換と返金、どちらがよろしいでしょうか', lec: 'かくにんいたします…たしかにふりょうひんのようです。あたらしいものとのこうかんとへんきん、どちらがよろしいでしょうか', rom: 'kakunin itashimasu… Tashika ni furyōhin no yō desu. Atarashii mono to no kōkan to henkin, dochira ga yoroshii deshō ka' },
      ko: { t: '확인해 보겠습니다… 네, 불량이네요. 새 제품으로 교환해 드릴까요, 아니면 환불해 드릴까요', rom: 'hwaginhae bogetseumnida… Ne, bullyangineyo. Sae jepumeuro gyohwanhae deurilkkayo, animyeon hwanbulhae deurilkkayo' },
      zh: { t: '我看一下……确实有问题。您是想换一副新的，还是退货', rom: 'wǒ kàn yíxià… Quèshí yǒu wèntí. Nín shì xiǎng huàn yí fù xīn de, háishi tuìhuò' }
    },
    {
      quien: 'A',
      es: 'Preferiría que me devolvieran el dinero, si es posible. Pagué con tarjeta.',
      en: 'I\'d prefer a refund, if possible. I paid by card.',
      fr: 'Je préférerais un remboursement, si c\'est possible. J\'ai payé par carte.',
      it: 'Preferirei il rimborso, se possibile. Ho pagato con la carta.',
      de: 'Ich hätte lieber das Geld zurück, wenn das geht. Ich habe mit Karte bezahlt.',
      ja: { t: 'できれば返金をお願いしたいです。カードで払いました', lec: 'できればへんきんをおねがいしたいです。カードではらいました', rom: 'dekireba henkin o onegai shitai desu. Kādo de haraimashita' },
      ko: { t: '가능하면 환불로 해 주세요. 카드로 결제했어요', rom: 'ganeunghamyeon hwanbullo hae juseyo. Kadeuro gyeoljehaesseoyo' },
      zh: { t: '可以的话，我想退款。我是用手机付的款', rom: 'kěyǐ dehuà, wǒ xiǎng tuìkuǎn. Wǒ shì yòng shǒujī fù de kuǎn', nota: '退款 es recuperar el dinero; 退货 es devolver el producto. Este turno usa el pago móvil como ejemplo.' }
    },
    {
      quien: 'B',
      es: 'Muy bien. Se lo devolvemos en la misma tarjeta; suele tardar de tres a cinco días.',
      en: 'Of course. We\'ll refund it to the same card; it usually takes three to five days.',
      fr: 'Très bien. Nous vous remboursons sur la même carte ; cela prend en général trois à cinq jours.',
      it: 'Va bene. Le riaccreditiamo l\'importo sulla stessa carta; di solito ci vogliono da tre a cinque giorni.',
      de: 'In Ordnung. Wir erstatten den Betrag auf dieselbe Karte; das dauert meistens drei bis fünf Tage.',
      ja: { t: 'かしこまりました。お支払いのカードに返金いたします。反映まで数日かかる場合がございます', lec: 'かしこまりました。おしはらいのカードにへんきんいたします。はんえいまですうじつかかるばあいがございます', rom: 'kashikomarimashita. Oshiharai no kādo ni henkin itashimasu. Han\'ei made sūjitsu kakaru baai ga gozaimasu' },
      ko: { t: '알겠습니다. 결제하신 카드로 취소해 드릴게요. 보통 3일에서 5일 정도 걸립니다', rom: 'algetseumnida. Gyeoljehasin kadeuro chwisohae deurilgeyo. Botong samireseo oil jeongdo geollimnida', nota: 'En Corea, devolver una compra con tarjeta es anular el cobro: 카드 취소.' },
      zh: { t: '好的，原路退回，一般一到三个工作日到账', rom: 'hǎo de, yuánlù tuìhuí, yìbān yī dào sān ge gōngzuòrì dàozhàng', nota: '原路退回: el dinero vuelve por el mismo medio con el que pagaste.' }
    },
    {
      quien: 'A',
      es: 'Perfecto. ¿Necesita algo más de mí?',
      en: 'Great. Do you need anything else from me?',
      fr: 'Parfait. Vous avez besoin d\'autre chose ?',
      it: 'Perfetto. Le serve altro da me?',
      de: 'Gut. Brauchen Sie sonst noch etwas von mir?',
      ja: { t: 'わかりました。ほかに何か必要ですか', lec: 'わかりました。ほかになにかひつようですか', rom: 'wakarimashita. Hoka ni nani ka hitsuyō desu ka' },
      ko: { t: '네. 그 밖에 필요한 거 있어요', rom: 'ne. Geu bakke piryohan geo isseoyo' },
      zh: { t: '好的。还需要我提供什么吗', rom: 'hǎo de. Hái xūyào wǒ tígōng shénme ma' }
    },
    {
      quien: 'B',
      es: 'Solo la tarjeta con la que pagó. Acérquela al datáfono, por favor.',
      en: 'Just the card you paid with. Please tap it on the reader.',
      fr: 'Juste la carte avec laquelle vous avez payé. Approchez-la du terminal, s\'il vous plaît.',
      it: 'Solo la carta con cui ha pagato. La avvicini al POS, per favore.',
      de: 'Nur die Karte, mit der Sie bezahlt haben. Halten Sie sie bitte an das Lesegerät.',
      ja: { t: 'お支払いの際にお使いになったカードをお預かりしてもよろしいですか', lec: 'おしはらいのさいにおつかいになったカードをおあずかりしてもよろしいですか', rom: 'oshiharai no sai ni otsukai ni natta kādo o oazukari shite mo yoroshii desu ka' },
      ko: { t: '결제하신 카드만 주시면 됩니다', rom: 'gyeoljehasin kadeuman jusimyeon doemnida' },
      zh: { t: '请出示一下付款记录', rom: 'qǐng chūshì yíxià fùkuǎn jìlù' }
    },
    {
      quien: 'A',
      es: 'Aquí tiene. ¿Me podría dar un justificante de la devolución?',
      en: 'Here you go. Could I have a receipt for the refund?',
      fr: 'Tenez. Vous pourriez me donner un justificatif du remboursement ?',
      it: 'Ecco. Potrebbe darmi una ricevuta del rimborso?',
      de: 'Bitte schön. Könnte ich einen Beleg für die Rückerstattung bekommen?',
      ja: { t: 'はい、お願いします。返金の控えをいただけますか', lec: 'はい、おねがいします。へんきんのひかえをいただけますか', rom: 'hai, onegaishimasu. Henkin no hikae o itadakemasu ka' },
      ko: { t: '여기요. 취소 영수증도 주시겠어요', rom: 'yeogiyo. Chwiso yeongsujeungdo jusigesseoyo' },
      zh: { t: '给您。能给我一张退款凭证吗', rom: 'gěi nín. Néng gěi wǒ yì zhāng tuìkuǎn píngzhèng ma' }
    },
    {
      quien: 'B',
      es: 'Claro, aquí tiene: le hemos devuelto 59,90 euros. Disculpe las molestias.',
      en: 'Sure, here you are: we\'ve refunded $59.99. Sorry for the trouble.',
      fr: 'Bien sûr, voici : nous vous avons remboursé 59,90 euros. Désolée pour le désagrément.',
      it: 'Certo, ecco a lei: le abbiamo rimborsato 59,90 euro. Ci scusi per il disagio.',
      de: 'Natürlich, bitte schön: Wir haben Ihnen 59,90 Euro erstattet. Entschuldigen Sie die Unannehmlichkeiten.',
      ja: { t: 'はい、こちらが控えです。八千九百八十円のご返金となります。ご迷惑をおかけしました', lec: 'はい、こちらがひかえです。はっせんきゅうひゃくはちじゅうえんのごへんきんとなります。ごめいわくをおかけしました', rom: 'hai, kochira ga hikae desu. Hassen kyūhyaku hachijū-en no gohenkin to narimasu. Gomeiwaku o okake shimashita' },
      ko: { t: '네, 여기 있습니다. 79,000원 취소됐습니다. 불편을 드려 죄송합니다', rom: 'ne, yeogi itseumnida. Chilman gucheon won chwisodwaetseumnida. Bulpyeoneul deuryeo joesonghamnida' },
      zh: { t: '这是退款凭证。三百九十九块已经退回去了，给您添麻烦了', rom: 'zhè shì tuìkuǎn píngzhèng. Sānbǎi jiǔshíjiǔ kuài yǐjīng tuì huíqu le, gěi nín tiān máfan le' }
    }
  ]
});

LINGO.dialogo('pedir-recomendacion', {
  grupo: 'De viaje',
  nivel: 2,
  mcer: 'A2',
  titulo: 'Pedir una recomendación',
  resumen: 'Preguntar a un local qué ver y dónde comer, y decir qué te ha parecido lo que ya has visto.',
  duracion: '3 min',
  turnos: [
    {
      quien: 'A',
      es: 'Perdone, ¿le puedo hacer una pregunta? Es mi primer día aquí y no sé qué visitar.',
      en: 'Excuse me, could I ask you something? It\'s my first day here, and I don\'t know what to see.',
      fr: 'Excusez-moi, je peux vous poser une question ? C\'est mon premier jour ici et je ne sais pas quoi visiter.',
      it: 'Mi scusi, posso farle una domanda? È il mio primo giorno qui e non so cosa visitare.',
      de: 'Entschuldigung, darf ich Sie etwas fragen? Es ist mein erster Tag hier, und ich weiß nicht, was ich mir ansehen soll.',
      ja: { t: 'すみません、ちょっとお聞きしてもいいですか。この町は初めてで、どこを見ればいいかわからなくて', lec: 'すみません、ちょっとおききしてもいいですか。このまちははじめてで、どこをみればいいかわからなくて', rom: 'sumimasen, chotto okiki shite mo ii desu ka. Kono machi wa hajimete de, doko o mireba ii ka wakaranakute' },
      ko: { t: '저, 실례지만 뭐 좀 여쭤봐도 될까요? 여기 처음 왔는데 어디를 구경해야 할지 모르겠어요', rom: 'jeo, sillyejiman mwo jom yeojjwobwado doelkkayo? Yeogi cheoeum wanneunde eodireul gugyeonghaeya halji moreugesseoyo' },
      zh: { t: '不好意思，想跟您打听一下。我第一次来这儿，不知道去哪儿玩儿', rom: 'bù hǎoyìsi, xiǎng gēn nín dǎting yíxià. Wǒ dì-yī cì lái zhèr, bù zhīdào qù nǎr wánr' }
    },
    {
      quien: 'B', rol: 'Camarero',
      es: 'Claro, con mucho gusto. ¿Qué le gusta más: los museos o pasear?',
      en: 'Sure, happy to help. What do you prefer, museums or walking around?',
      fr: 'Bien sûr, avec plaisir. Qu\'est-ce que vous préférez, les musées ou vous promener ?',
      it: 'Certo, volentieri. Cosa preferisce, i musei o fare una passeggiata?',
      de: 'Gern. Was mögen Sie lieber, Museen oder Spaziergänge?',
      ja: { t: 'ええ、どうぞ。美術館や博物館と散歩、どちらがお好きですか', lec: 'ええ、どうぞ。びじゅつかんやはくぶつかんとさんぽ、どちらがおすきですか', rom: 'ē, dōzo. Bijutsukan ya hakubutsukan to sanpo, dochira ga osuki desu ka' },
      ko: { t: '네, 그럼요. 박물관이 좋으세요, 아니면 걷는 걸 좋아하세요', rom: 'ne, geureomyo. Bangmulgwani joeuseyo, animyeon geonneun geol joahaseyo' },
      zh: { t: '当然可以。您喜欢逛博物馆，还是喜欢到处走走', rom: 'dāngrán kěyǐ. Nín xǐhuan guàng bówùguǎn, háishi xǐhuan dàochù zǒuzou' }
    },
    {
      quien: 'A',
      es: 'Prefiero pasear. Ayer fui al museo de arte y, la verdad, me pareció un poco aburrido.',
      en: 'I prefer walking. Yesterday I went to the art museum and, to be honest, I found it a bit boring.',
      fr: 'Je préfère me promener. Hier, j\'ai visité le musée d\'art et, franchement, je l\'ai trouvé un peu ennuyeux.',
      it: 'Preferisco passeggiare. Ieri ho visitato il museo d\'arte e, a dire il vero, mi è sembrato un po\' noioso.',
      de: 'Ich gehe lieber spazieren. Gestern war ich im Kunstmuseum und fand es ehrlich gesagt etwas langweilig.',
      ja: { t: '散歩のほうが好きです。昨日美術館に行ったんですが、正直ちょっと退屈でした', lec: 'さんぽのほうがすきです。きのうびじゅつかんにいったんですが、しょうじきちょっとたいくつでした', rom: 'sanpo no hō ga suki desu. Kinō bijutsukan ni itta n desu ga, shōjiki chotto taikutsu deshita' },
      ko: { t: '걷는 게 더 좋아요. 어제 미술관에 갔는데, 솔직히 좀 지루했어요', rom: 'geonneun ge deo joayo. Eoje misulgwane ganneunde, soljiki jom jiruhaesseoyo' },
      zh: { t: '我更喜欢到处走走。昨天去了美术馆，说实话，有点儿无聊', rom: 'wǒ gèng xǐhuan dàochù zǒuzou. Zuótiān qù le měishùguǎn, shuō shíhuà, yǒudiǎnr wúliáo' }
    },
    {
      quien: 'B',
      es: 'Entonces le recomiendo el casco antiguo. Las calles son preciosas y hoy hay mercado en la plaza.',
      en: 'Then I\'d recommend the old town. The streets are beautiful, and there\'s a market in the square today.',
      fr: 'Alors je vous conseille la vieille ville. Les rues sont magnifiques, et aujourd\'hui il y a le marché sur la place.',
      it: 'Allora le consiglio il centro storico. Le strade sono bellissime e oggi c\'è il mercato in piazza.',
      de: 'Dann empfehle ich Ihnen die Altstadt. Die Gassen sind wunderschön, und heute ist Markt auf dem Platz.',
      ja: { t: 'それなら、古い町並みが残っている地区がおすすめです。歩いているだけで楽しいですし、今日は広場で市場もやっていますよ', lec: 'それなら、ふるいまちなみがのこっているちくがおすすめです。あるいているだけでたのしいですし、きょうはひろばでいちばもやっていますよ', rom: 'sore nara, furui machinami ga nokotte iru chiku ga osusume desu. Aruite iru dake de tanoshii desu shi, kyō wa hiroba de ichiba mo yatte imasu yo' },
      ko: { t: '그럼 한옥마을을 추천해 드려요. 골목이 예쁘고, 오늘은 근처에 장도 서요', rom: 'geureom hanongmaeureul chucheonhae deuryeoyo. Golmogi yeppeugo, oneureun geuncheoe jangdo seoyo', nota: '장이 서다: «hay mercado ese día». Muchos pueblos coreanos siguen teniendo un mercado cada cinco días (5일장).' },
      zh: { t: '那我推荐您去老城区，街道特别漂亮，今天广场上还有集市', rom: 'nà wǒ tuījiàn nín qù lǎo chéngqū, jiēdào tèbié piàoliang, jīntiān guǎngchǎng shang hái yǒu jíshì' }
    },
    {
      quien: 'A',
      es: '¡Qué bien! ¿Y dónde se puede comer bien sin gastar mucho?',
      en: 'Sounds great! And where can I eat well without spending too much?',
      fr: 'Super ! Et où est-ce qu\'on peut bien manger sans trop dépenser ?',
      it: 'Che bello! E dove si mangia bene senza spendere troppo?',
      de: 'Toll! Und wo kann man gut essen, ohne viel Geld auszugeben?',
      ja: { t: 'いいですね！それから、安くておいしいお店はありますか', lec: 'いいですね！それから、やすくておいしいおみせはありますか', rom: 'ii desu ne! Sorekara, yasukute oishii omise wa arimasu ka' },
      ko: { t: '좋네요! 그리고 싸고 맛있는 식당도 있을까요', rom: 'jonneyo! Geurigo ssago masinneun sikdangdo isseulkkayo' },
      zh: { t: '太好了！那有没有又好吃又便宜的地方', rom: 'tài hǎo le! Nà yǒu méiyǒu yòu hǎochī yòu piányi de dìfang' }
    },
    {
      quien: 'B',
      es: 'En la misma plaza hay varios restaurantes pequeños. Pida el menú del día: cuesta unos trece euros.',
      en: 'There are several small restaurants on the same square. Get the lunch special: it\'s about fifteen dollars.',
      fr: 'Sur la même place, il y a plusieurs petits restaurants. Prenez le plat du jour : c\'est environ quatorze euros.',
      it: 'Nella stessa piazza ci sono diverse trattorie. Prenda il piatto del giorno: costa sui dodici euro.',
      de: 'Am selben Platz gibt es mehrere kleine Restaurants. Nehmen Sie den Mittagstisch, der kostet etwa zwölf Euro.',
      ja: { t: '同じ広場に小さな食堂がいくつかあります。日替わり定食なら千円くらいですよ', lec: 'おなじひろばにちいさなしょくどうがいくつかあります。ひがわりていしょくならせんえんくらいですよ', rom: 'onaji hiroba ni chiisa na shokudō ga ikutsu ka arimasu. Higawari teishoku nara sen\'en kurai desu yo', nota: '日替わり定食 es un menú que cambia cada día. Puede incluir arroz, sopa y un plato principal, según el local.' },
      ko: { t: '시장 안에 작은 식당이 많아요. 백반을 드셔 보세요. 9,000원 정도예요', rom: 'sijang ane jageun sikdangi manayo. Baekbaneul deusyeo boseyo. Gucheonwon jeongdoyeyo', nota: '백반: menú casero barato con arroz, sopa y varios acompañamientos (반찬).' },
      zh: { t: '集市旁边有很多小吃，二三十块就能吃饱', rom: 'jíshì pángbiān yǒu hěn duō xiǎochī, èrsānshí kuài jiù néng chībǎo', nota: '小吃: platos pequeños y baratos de puesto o de local sencillo; en cada ciudad hay especialidades propias.' }
    },
    {
      quien: 'A',
      es: '¿Hay que reservar?',
      en: 'Do I need a reservation?',
      fr: 'Il faut réserver ?',
      it: 'Bisogna prenotare?',
      de: 'Muss man reservieren?',
      ja: { t: '予約したほうがいいですか', lec: 'よやくしたほうがいいですか', rom: 'yoyaku shita hō ga ii desu ka' },
      ko: { t: '예약해야 돼요', rom: 'yeyakaeya dwaeyo' },
      zh: { t: '需要提前订位吗', rom: 'xūyào tíqián dìngwèi ma' }
    },
    {
      quien: 'B',
      es: { t: 'No hace falta, pero vaya antes de las dos, porque luego se llena.', nota: 'En España se come tarde: el menú del día se suele servir más o menos de una a cuatro.' },
      en: 'No need, but go before twelve, because it gets busy after that.',
      fr: 'Pas besoin, mais allez-y avant midi, parce qu\'après c\'est plein.',
      it: 'Non serve, ma ci vada prima dell\'una, perché poi si riempie.',
      de: 'Nicht nötig, aber gehen Sie vor zwölf hin, danach wird es voll.',
      ja: { t: '予約はいりませんが、お昼の十二時を過ぎると混むので、早めに行ったほうがいいですよ', lec: 'よやくはいりませんが、おひるのじゅうにじをすぎるとこむので、はやめにいったほうがいいですよ', rom: 'yoyaku wa irimasen ga, ohiru no jūniji o sugiru to komu node, hayame ni itta hō ga ii desu yo' },
      ko: { t: '예약은 안 하셔도 되는데, 12시 넘으면 사람이 많으니까 일찍 가세요', rom: 'yeyageun an hasyeodo doeneunde, yeoldu si neomeumyeon sarami maneunikka iljjik gaseyo' },
      zh: { t: '不用订，不过最好十二点以前去，不然人很多', rom: 'búyòng dìng, búguò zuìhǎo shí\'èr diǎn yǐqián qù, bùrán rén hěn duō' }
    },
    {
      quien: 'A',
      es: 'Me parece un plan estupendo: me encanta probar la comida de cada sitio. ¡Muchas gracias!',
      en: 'That sounds like a great plan. I love trying local food. Thank you so much!',
      fr: 'C\'est parfait, j\'adore goûter la cuisine locale. Merci beaucoup !',
      it: 'Mi sembra un\'ottima idea: adoro assaggiare la cucina locale. Grazie mille!',
      de: 'Das klingt super, ich probiere sehr gern die regionale Küche. Vielen Dank!',
      ja: { t: 'ぜひ行ってみます。地元の料理を食べるのが大好きなんです。ありがとうございました', lec: 'ぜひいってみます。じもとのりょうりをたべるのがだいすきなんです。ありがとうございました', rom: 'zehi itte mimasu. Jimoto no ryōri o taberu no ga daisuki na n desu. Arigatō gozaimashita' },
      ko: { t: '좋은 생각이네요. 현지 음식 먹어 보는 걸 정말 좋아하거든요. 정말 감사합니다', rom: 'joeun saenggagineyo. Hyeonji eumsik meogeo boneun geol jeongmal joahageodeunyo. Jeongmal gamsahamnida' },
      zh: { t: '听起来不错，我特别喜欢尝当地的小吃。谢谢您', rom: 'tīng qǐlai búcuò, wǒ tèbié xǐhuan cháng dāngdì de xiǎochī. Xièxie nín' }
    },
    {
      quien: 'B',
      es: 'De nada. ¡Que disfrute de la ciudad!',
      en: 'You\'re welcome. Enjoy the city!',
      fr: 'Je vous en prie. Profitez bien de la ville !',
      it: 'Si figuri. Si goda la città!',
      de: 'Gern geschehen. Viel Spaß in der Stadt!',
      ja: { t: 'どういたしまして。楽しんできてくださいね', lec: 'どういたしまして。たのしんできてくださいね', rom: 'dō itashimashite. Tanoshinde kite kudasai ne' },
      ko: { t: '아니에요. 즐거운 시간 보내세요', rom: 'anieyo. Jeulgeoun sigan bonaeseyo' },
      zh: { t: '不客气。祝您玩儿得开心', rom: 'bú kèqi. Zhù nín wánr de kāixīn' }
    }
  ]
});
