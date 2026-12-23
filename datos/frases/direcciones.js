/* Frases · Direcciones y transporte */
LINGO.tema('direcciones', {
  claves: {
    ja: 'Las calles japonesas casi no tienen nombre: las direcciones funcionan por bloques y edificios. Enseñar el punto en el mapa del móvil funciona mejor que cualquier frase.',
    ko: 'El metro y el autobús se pagan con tarjeta recargable o con una tarjeta bancaria con función de transporte; casi nadie compra billetes sueltos.',
    zh: 'Preguntar ___怎么走? (zěnme zǒu, ¿cómo se va?) es la llave maestra. En las respuestas oirás mucho 往 (wǎng, hacia): 往前走, siga recto; 往左拐, gire a la izquierda.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'donde-esta', nivel: 1, tipo: 'patron',
      es: '¿Dónde está ___?',
      en: 'Where is ___?',
      fr: 'Où est ___ ?',
      it: 'Dov\'è ___?',
      de: 'Wo ist ___?',
      ja: { t: '___はどこですか', rom: '___ wa doko desu ka' },
      ko: { t: '___가 어디 있어요?', rom: '___ga eodi isseoyo?', nota: 'La partícula es 이 tras consonante y 가 tras vocal: 역이 (la estación), 병원이… mira el ejemplo.' },
      zh: { t: '___在哪里？', rom: '___ zài nǎlǐ?' },
      ejemplos: [
        {
          es: '¿Dónde está la estación?',
          en: 'Where is the station?',
          fr: 'Où est la gare ?',
          it: 'Dov\'è la stazione?',
          de: 'Wo ist der Bahnhof?',
          ja: { t: '駅はどこですか', lec: 'えきはどこですか', rom: 'eki wa doko desu ka' },
          ko: { t: '역이 어디 있어요?', rom: 'yeogi eodi isseoyo?' },
          zh: { t: '火车站在哪里？', rom: 'huǒchēzhàn zài nǎlǐ?' }
        }
      ]
    },
    {
      id: 'como-llego-a', nivel: 1, tipo: 'patron',
      es: '¿Cómo llego a ___?',
      en: 'How do I get to ___?',
      fr: { t: 'Pour aller à ___ ?', lit: '¿para ir a?', nota: 'Es lo que dice todo el mundo en la calle, aunque sea una frase sin verbo conjugado.' },
      it: 'Come si arriva a ___?',
      de: 'Wie komme ich zu ___?',
      ja: { t: '___へはどうやって行きますか', lec: '___へはどうやっていきますか', rom: '___ e wa dōyatte ikimasu ka' },
      ko: { t: '___까지 어떻게 가요?', rom: '___kkaji eotteoke gayo?', lit: '¿hasta ___ cómo voy?' },
      zh: { t: '___怎么走？', rom: '___ zěnme zǒu?', lit: '¿cómo se anda?' },
      ejemplos: [
        {
          es: '¿Cómo llego al aeropuerto?',
          en: 'How do I get to the airport?',
          fr: { t: 'Pour aller à l\'aéroport ?', nota: '"À + le" se funde en "au": al centro sería "au centre".' },
          it: 'Come si arriva all\'aeroporto?',
          de: 'Wie komme ich zum Flughafen?',
          ja: { t: '空港へはどうやって行きますか', lec: 'くうこうへはどうやっていきますか', rom: 'kūkō e wa dōyatte ikimasu ka' },
          ko: { t: '공항까지 어떻게 가요?', rom: 'gonghangkkaji eotteoke gayo?' },
          zh: { t: '机场怎么走？', rom: 'jīchǎng zěnme zǒu?' }
        }
      ]
    },
    {
      id: 'estoy-perdido', nivel: 1,
      es: { t: 'Estoy perdido', alt: [{ t: 'Estoy perdida', nota: 'si lo dice una mujer' }] },
      en: 'I\'m lost',
      fr: { t: 'Je suis perdu', alt: [{ t: 'Je suis perdue', nota: 'si lo dice una mujer' }] },
      it: { t: 'Mi sono perso', alt: [{ t: 'Mi sono persa', nota: 'si lo dice una mujer' }] },
      de: { t: 'Ich habe mich verlaufen', nota: 'A pie es "verlaufen"; en coche o en transporte, "verfahren".' },
      ja: { t: '道に迷いました', lec: 'みちにまよいました', rom: 'michi ni mayoimashita', lit: 'me he perdido en el camino', nota: 'Si enseñas el mapa, a veces un japonés te acompañará un buen trecho en vez de solo indicarte.' },
      ko: { t: '길을 잃었어요', rom: 'gireul ireosseoyo', lit: 'he perdido el camino' },
      zh: { t: '我迷路了', rom: 'wǒ mílù le', lit: 'he perdido el camino' }
    },
    {
      id: 'esta-lejos', nivel: 1,
      es: '¿Está lejos?',
      en: 'Is it far?',
      fr: 'C\'est loin ?',
      it: 'È lontano?',
      de: 'Ist es weit?',
      ja: { t: '遠いですか', lec: 'とおいですか', rom: 'tōi desu ka' },
      ko: { t: '멀어요?', rom: 'meoreoyo?' },
      zh: { t: '远吗？', rom: 'yuǎn ma?' }
    },
    {
      id: 'esta-cerca', nivel: 1,
      es: '¿Está cerca?',
      en: { t: 'Is it nearby?', alt: [{ t: 'Is it close?' }] },
      fr: 'C\'est près d\'ici ?',
      it: 'È vicino?',
      de: 'Ist es hier in der Nähe?',
      ja: { t: '近いですか', lec: 'ちかいですか', rom: 'chikai desu ka' },
      ko: { t: '가까워요?', rom: 'gakkawoyo?' },
      zh: { t: '近吗？', rom: 'jìn ma?' }
    },
    {
      id: 'a-la-derecha', nivel: 1, sentido: 'indicación',
      nota: 'Estas frases las vas a escuchar más que a decirlas: son lo que te contestarán al preguntar.',
      es: 'A la derecha',
      en: { t: 'To the right', alt: [{ t: 'On the right', nota: 'Para decir que algo está situado a la derecha.' }] },
      fr: 'À droite',
      it: 'A destra',
      de: { t: 'Nach rechts', alt: [{ t: 'Rechts', nota: 'En indicaciones cortas: "dann rechts" (luego a la derecha).' }] },
      ja: { t: '右です', lec: 'みぎです', rom: 'migi desu', lit: 'es a la derecha', alt: [{ t: '右に曲がってください', lec: 'みぎにまがってください', rom: 'migi ni magatte kudasai', nota: 'Gire a la derecha.' }] },
      ko: { t: '오른쪽이에요', rom: 'oreunjjogieyo', lit: 'es la derecha' },
      zh: { t: '在右边', rom: 'zài yòubiān', lit: 'está al lado derecho', alt: [{ t: '右转', rom: 'yòu zhuǎn', nota: 'Gire a la derecha (lo que dice el navegador).' }] }
    },
    {
      id: 'a-la-izquierda', nivel: 1, sentido: 'indicación',
      es: 'A la izquierda',
      en: { t: 'To the left', alt: [{ t: 'On the left' }] },
      fr: 'À gauche',
      it: 'A sinistra',
      de: { t: 'Nach links', alt: [{ t: 'Links' }] },
      ja: { t: '左です', lec: 'ひだりです', rom: 'hidari desu', lit: 'es a la izquierda', alt: [{ t: '左に曲がってください', lec: 'ひだりにまがってください', rom: 'hidari ni magatte kudasai', nota: 'Gire a la izquierda.' }] },
      ko: { t: '왼쪽이에요', rom: 'oenjjogieyo', lit: 'es la izquierda' },
      zh: { t: '在左边', rom: 'zài zuǒbiān', alt: [{ t: '左转', rom: 'zuǒ zhuǎn', nota: 'Gire a la izquierda.' }] }
    },
    {
      id: 'todo-recto', nivel: 1,
      es: 'Todo recto',
      en: { t: 'Straight ahead', alt: [{ t: 'Go straight on', zona: 'Reino Unido' }] },
      fr: 'Tout droit',
      it: 'Sempre dritto',
      de: 'Geradeaus',
      ja: { t: 'まっすぐです', rom: 'massugu desu', alt: [{ t: 'まっすぐ行ってください', lec: 'まっすぐいってください', rom: 'massugu itte kudasai', nota: 'Vaya todo recto.' }] },
      ko: { t: '쭉 가세요', rom: 'jjuk gaseyo', lit: 'vaya tirando recto', nota: '쭉 (jjuk) es la palabrita que oirás en todas las indicaciones.' },
      zh: { t: '一直走', rom: 'yìzhí zǒu', lit: 'recto anda' }
    },
    {
      id: 'al-final-de-la-calle', nivel: 2,
      es: 'Al final de la calle',
      en: 'At the end of the street',
      fr: 'Au bout de la rue',
      it: { t: 'In fondo alla strada', alt: [{ t: 'Alla fine della strada' }] },
      de: 'Am Ende der Straße',
      ja: { t: '突き当たりです', lec: 'つきあたりです', rom: 'tsukiatari desu', lit: 'es el fondo del camino' },
      ko: { t: '이 길 끝에 있어요', rom: 'i gil kkeute isseoyo', lit: 'está al final de esta calle' },
      zh: { t: '在路的尽头', rom: 'zài lù de jìntóu', lit: 'está al final del camino' }
    },
    {
      id: 'cruce-la-calle', nivel: 2, sentido: 'indicación',
      es: 'Cruce la calle',
      en: 'Cross the street',
      fr: 'Traversez la rue',
      it: { t: 'Attraversi la strada', reg: 'cortes', alt: [{ t: 'Attraversa la strada', reg: 'informal' }] },
      de: { t: 'Überqueren Sie die Straße', alt: [{ t: 'Gehen Sie über die Straße' }] },
      ja: { t: '道を渡ってください', lec: 'みちをわたってください', rom: 'michi o watatte kudasai' },
      ko: { t: '길을 건너세요', rom: 'gireul geonneoseyo', lit: 'cruce el camino' },
      zh: { t: '过马路', rom: 'guò mǎlù', lit: 'cruza la calzada' }
    },
    {
      id: 'un-billete-para', nivel: 1, tipo: 'patron', sentido: 'tren, metro o autobús',
      nota: 'Ojo a cómo se construye: en japonés se dice "el billete hasta ___" (まで), en coreano el destino lleva el sufijo 행 ("con destino a") y en chino el orden es "un billete de ir a ___".',
      es: { t: 'Un billete para ___, por favor', alt: [{ t: 'Un boleto para ___, por favor', zona: 'Latinoamérica' }] },
      en: 'A ticket to ___, please',
      fr: 'Un billet pour ___, s\'il vous plaît',
      it: 'Un biglietto per ___, per favore',
      de: { t: 'Eine Fahrkarte nach ___, bitte', alt: [{ t: 'Einmal nach ___, bitte', reg: 'informal', nota: 'Lo que se oye en la ventanilla, a secas.' }] },
      ja: { t: '___までの切符をください', lec: '___までのきっぷをください', rom: '___ made no kippu o kudasai', lit: 'el billete hasta ___, por favor', alt: [{ t: '___行きの切符をください', lec: '___ゆきのきっぷをください', rom: '___ yuki no kippu o kudasai', nota: '行き (yuki), "con destino a", es lo que ves en carteles y trenes.' }] },
      ko: { t: '___행 표 한 장 주세요', rom: '___haeng pyo han jang juseyo', lit: 'un billete con destino a ___, deme', nota: '행 (haeng) significa "con destino a". Hoy casi todo el mundo paga con tarjeta de transporte recargable.' },
      zh: { t: '一张去___的票', rom: 'yì zhāng qù ___ de piào', lit: 'un billete de ir a ___', nota: 'En el tren chino hace falta el pasaporte o documento de identidad para comprar el billete y para entrar en la estación; en el metro, no.' },
      ejemplos: [
        {
          es: 'Un billete para Kioto, por favor',
          en: 'A ticket to Kyoto, please',
          fr: 'Un billet pour Kyoto, s\'il vous plaît',
          it: 'Un biglietto per Kyoto, per favore',
          de: 'Eine Fahrkarte nach Kyoto, bitte',
          ja: { t: '京都までの切符を一枚ください', lec: 'きょうとまでのきっぷをいちまいください', rom: 'Kyōto made no kippu o ichimai kudasai' },
          ko: { t: '교토행 표 한 장 주세요', rom: 'gyotohaeng pyo han jang juseyo' },
          zh: { t: '一张去京都的票', rom: 'yì zhāng qù Jīngdū de piào' }
        }
      ]
    },
    {
      id: 'donde-se-compran-los-billetes', nivel: 1,
      es: '¿Dónde se compran los billetes?',
      en: 'Where can I buy tickets?',
      fr: 'Où est-ce qu\'on achète les billets ?',
      it: 'Dove si comprano i biglietti?',
      de: 'Wo kann man Fahrkarten kaufen?',
      ja: { t: '切符はどこで買えますか', lec: 'きっぷはどこでかえますか', rom: 'kippu wa doko de kaemasu ka', nota: 'Casi siempre en máquinas automáticas: casi todas tienen botón para cambiar a inglés.' },
      ko: { t: '표 어디서 사요?', rom: 'pyo eodiseo sayo?' },
      zh: { t: '在哪里买票？', rom: 'zài nǎlǐ mǎi piào?' }
    },
    {
      id: 'que-linea-va-al-centro', nivel: 2,
      es: '¿Qué línea va al centro?',
      en: 'Which line goes downtown?',
      fr: 'Quelle ligne va au centre-ville ?',
      it: 'Che linea va in centro?',
      de: 'Welche Linie fährt ins Zentrum?',
      ja: { t: 'どの線に乗ればいいですか', lec: 'どのせんにのればいいですか', rom: 'dono sen ni noreba ii desu ka', aprox: true, lit: '¿en qué línea debería subir?', nota: 'En japonés lo natural no es preguntar a dónde va la línea, sino cuál tienes que tomar tú.' },
      ko: { t: '몇 호선이 시내로 가요?', rom: 'myeot hoseoni sinaero gayo?', lit: '¿qué número de línea va al centro?' },
      zh: { t: '哪条线到市中心？', rom: 'nǎ tiáo xiàn dào shì zhōngxīn?' }
    },
    {
      id: 'en-que-parada-me-bajo', nivel: 1,
      es: '¿En qué parada me bajo?',
      en: 'Which stop do I get off at?',
      fr: 'Je descends à quel arrêt ?',
      it: 'A quale fermata devo scendere?',
      de: 'An welcher Haltestelle muss ich aussteigen?',
      ja: { t: 'どこで降りればいいですか', lec: 'どこでおりればいいですか', rom: 'doko de orireba ii desu ka', lit: '¿dónde debería bajar?' },
      ko: { t: '어디에서 내려야 해요?', rom: 'eodieseo naeryeoya haeyo?', lit: '¿dónde debo bajar?' },
      zh: { t: '我在哪一站下车？', rom: 'wǒ zài nǎ yí zhàn xiàchē?' }
    },
    {
      id: 'va-este-autobus-al-centro', nivel: 2,
      es: '¿Va este autobús al centro?',
      en: 'Does this bus go downtown?',
      fr: 'Ce bus va au centre-ville ?',
      it: 'Questo autobus va in centro?',
      de: 'Fährt dieser Bus ins Zentrum?',
      ja: { t: 'このバスは中心部に行きますか', lec: 'このバスはちゅうしんぶにいきますか', rom: 'kono basu wa chūshinbu ni ikimasu ka', nota: 'En las grandes ciudades se oye también 都心 (としん, toshin), el centro-centro.' },
      ko: { t: '이 버스 시내로 가요?', rom: 'i beoseu sinaero gayo?' },
      zh: { t: '这辆车到市中心吗？', rom: 'zhè liàng chē dào shì zhōngxīn ma?' }
    },
    {
      id: 'cuanto-se-tarda', nivel: 1, sentido: 'en llegar a un sitio',
      es: '¿Cuánto se tarda?',
      en: 'How long does it take?',
      fr: { t: 'Ça prend combien de temps ?', alt: [{ t: 'Il faut combien de temps ?' }] },
      it: 'Quanto tempo ci vuole?',
      de: 'Wie lange dauert es?',
      ja: { t: 'どのくらいかかりますか', rom: 'dono kurai kakarimasu ka' },
      ko: { t: '얼마나 걸려요?', rom: 'eolmana geollyeoyo?' },
      zh: { t: '要多久？', rom: 'yào duōjiǔ?', lit: '¿cuánto tiempo hace falta?' }
    },
    {
      id: 'esta-al-lado-de-la-estacion', nivel: 2, sentido: 'respuesta típica',
      es: 'Está al lado de la estación',
      en: 'It\'s next to the station',
      fr: 'C\'est à côté de la gare',
      it: 'È accanto alla stazione',
      de: 'Es ist neben dem Bahnhof',
      ja: { t: '駅の隣です', lec: 'えきのとなりです', rom: 'eki no tonari desu', lit: 'es lo de al lado de la estación' },
      ko: { t: '역 옆에 있어요', rom: 'yeok yeope isseoyo' },
      zh: { t: '在车站旁边', rom: 'zài chēzhàn pángbiān' }
    },
    {
      id: 'esta-enfrente-de-la-estacion', nivel: 2,
      es: 'Está enfrente de la estación',
      en: 'It\'s across from the station',
      fr: 'C\'est en face de la gare',
      it: 'È di fronte alla stazione',
      de: 'Es ist gegenüber dem Bahnhof',
      ja: { t: '駅の向かいです', lec: 'えきのむかいです', rom: 'eki no mukai desu' },
      ko: { t: '역 건너편에 있어요', rom: 'yeok geonneopyeone isseoyo', lit: 'está al otro lado de la estación' },
      zh: { t: '在车站对面', rom: 'zài chēzhàn duìmiàn' }
    },
    {
      id: 'me-lo-puede-ensenar-en-el-mapa', nivel: 1,
      es: '¿Me lo puede enseñar en el mapa?',
      en: 'Can you show me on the map?',
      fr: 'Vous pouvez me montrer sur la carte ?',
      it: 'Me lo può indicare sulla mappa?',
      de: 'Können Sie es mir auf der Karte zeigen?',
      ja: { t: '地図で教えてもらえますか', lec: 'ちずでおしえてもらえますか', rom: 'chizu de oshiete moraemasu ka', nota: 'Como las calles casi no tienen nombre, enseñar el mapa es la mejor forma de entenderse.' },
      ko: { t: '지도에서 보여 주실 수 있어요?', rom: 'jidoeseo boyeo jusil su isseoyo?', lit: '¿me lo podría mostrar en el mapa?' },
      zh: { t: '能在地图上指一下吗？', rom: 'néng zài dìtú shàng zhǐ yíxià ma?', lit: '¿puede señalarlo en el mapa?' }
    },
    {
      id: 'de-que-anden-sale', nivel: 1,
      es: '¿De qué andén sale?',
      en: 'What platform does it leave from?',
      fr: 'Il part de quel quai ?',
      it: 'Da quale binario parte?',
      de: 'Von welchem Gleis fährt der Zug ab?',
      ja: { t: '何番線から出ますか', lec: 'なんばんせんからでますか', rom: 'nanbansen kara demasu ka' },
      ko: { t: '몇 번 승강장에서 출발해요?', rom: 'myeot beon seunggangjangeseo chulbalhaeyo?' },
      zh: { t: '这趟火车从几号站台出发？', rom: 'zhè tàng huǒchē cóng jǐ hào zhàntái chūfā?' }
    },
    {
      id: 'este-tren-para-en', nivel: 1, tipo: 'patron',
      es: '¿Este tren para en ___?',
      en: 'Does this train stop at ___?',
      fr: 'Ce train s\'arrête à ___ ?',
      it: 'Questo treno ferma a ___?',
      de: 'Hält dieser Zug in ___?',
      ja: { t: 'この電車は___に停まりますか', lec: 'このでんしゃは___にとまりますか', rom: 'kono densha wa ___ ni tomarimasu ka' },
      ko: { t: '이 기차가 ___에 서요?', rom: 'i gichaga ___e seoyo?' },
      zh: { t: '这趟车在___停吗？', rom: 'zhè tàng chē zài ___ tíng ma?' },
      ejemplos: [
        {
          es: '¿Este tren para en Kioto?',
          en: 'Does this train stop at Kyoto?',
          fr: 'Ce train s\'arrête à Kyoto ?',
          it: 'Questo treno ferma a Kyoto?',
          de: 'Hält dieser Zug in Kyoto?',
          ja: { t: 'この電車は京都に停まりますか', lec: 'このでんしゃはきょうとにとまりますか', rom: 'kono densha wa Kyōto ni tomarimasu ka' },
          ko: { t: '이 기차가 교토에 서요?', rom: 'i gichaga gyotoe seoyo?' },
          zh: { t: '这趟车在京都停吗？', rom: 'zhè tàng chē zài Jīngdū tíng ma?' }
        }
      ]
    },
    {
      id: 'hay-que-hacer-transbordo', nivel: 1,
      es: '¿Hay que hacer transbordo?',
      en: 'Do I have to change trains?',
      fr: 'Il faut changer de train ?',
      it: 'Devo cambiare treno?',
      de: 'Muss ich umsteigen?',
      ja: { t: '乗り換えが必要ですか', lec: 'のりかえがひつようですか', rom: 'norikae ga hitsuyō desu ka', nota: '乗り換え (norikae) es la palabra clave de estaciones y apps de transporte.' },
      ko: { t: '환승해야 해요?', rom: 'hwanseunghaeya haeyo?', nota: 'En el metro se oye también el verbo 갈아타다 (garatada), «cambiar de tren o de línea».' },
      zh: { t: '需要换乘吗？', rom: 'xūyào huànchéng ma?', alt: [{ t: '要转车吗？', rom: 'yào zhuǎnchē ma?', nota: 'Variante más coloquial; 换乘 es la palabra de carteles y avisos.' }] }
    }
  ]
});
