/* Frases · Describir mi ciudad y mi casa (A2) */
LINGO.tema('describir-lugares', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'apartment en EE. UU., flat en el Reino Unido. Y en EE. UU. la planta baja ya es el first floor.',
    fr: 'Tener ambiente es «c\'est animé». En los anuncios, un T3 o F3 son tres piezas: salón y dos dormitorios.',
    it: 'casa vale para cualquier vivienda: se dice «a casa mia» aunque sea un piso.',
    de: 'Wohnung es el piso; WG, el piso compartido. Las plantas se cuentan como en España: Erdgeschoss y luego erster Stock.',
    ja: 'Los pisos se describen con fórmulas como 2LDK (dos habitaciones más salón-comedor-cocina) y el tamaño de las habitaciones en tatamis (畳).',
    ko: 'Se dice 우리 집, 우리 동네 («nuestra casa», «nuestro barrio») aunque vivas solo.',
    zh: 'Los pisos se anuncian como 两室一厅 (dos habitaciones y un salón); 小区 es la urbanización de bloques donde vive mucha gente.'
  },
  items: [
    {
      id: 'vivo-en-un-barrio-tranquilo', nivel: 1, grupo: 'Mi barrio', ver: ['vivo-en', 'tranquilo-lugar'],
      es: 'Vivo en un barrio tranquilo',
      en: 'I live in a quiet neighborhood',
      fr: 'J\'habite dans un quartier calme',
      it: 'Abito in un quartiere tranquillo',
      de: 'Ich wohne in einem ruhigen Viertel',
      ja: { t: '静かな所に住んでいます', lec: 'しずかなところにすんでいます', rom: 'shizuka na tokoro ni sunde imasu', lit: 'vivo en un sitio tranquilo' },
      ko: { t: '조용한 동네에 살아요', rom: 'joyonghan dongnee sarayo' },
      zh: { t: '我住在一个很安静的小区', rom: 'wǒ zhù zài yí ge hěn ānjìng de xiǎoqū', lit: 'vivo en una urbanización muy tranquila' }
    },
    {
      id: 'esta-cerca-de', tipo: 'patron', nivel: 1, grupo: 'Mi barrio', sentido: 'situar tu casa o tu barrio', ver: ['cerca'],
      es: 'Está cerca de ___',
      en: { t: 'It\'s near ___', alt: [{ t: 'It\'s close to ___' }] },
      fr: 'C\'est près de ___',
      it: { t: 'È vicino a ___', nota: 'a se une al artículo: al centro, alla stazione.' },
      de: { t: 'Es ist in der Nähe von ___', nota: 'von + artículo en dativo: vom Bahnhof, von der Uni.' },
      ja: { t: '___の近くです', lec: '___のちかくです', rom: '___ no chikaku desu' },
      ko: { t: '___ 근처예요', rom: '___ geuncheoyeyo' },
      zh: { t: '离___很近', rom: 'lí ___ hěn jìn', lit: 'dista de ___ muy cerca' },
      ejemplos: [
        {
          es: 'Está cerca de la estación', en: 'It\'s near the station', fr: 'C\'est près de la gare', it: 'È vicino alla stazione', de: 'Es ist in der Nähe vom Bahnhof',
          ja: { t: '駅の近くです', lec: 'えきのちかくです', rom: 'eki no chikaku desu' }, ko: { t: '역 근처예요', rom: 'yeok geuncheoyeyo' }, zh: { t: '离车站很近', rom: 'lí chēzhàn hěn jìn' }
        },
        {
          es: 'Está cerca de la playa', en: 'It\'s near the beach', fr: 'C\'est près de la plage', it: 'È vicino al mare', de: 'Es ist in der Nähe vom Strand',
          ja: { t: '海の近くです', lec: 'うみのちかくです', rom: 'umi no chikaku desu' }, ko: { t: '바다 근처예요', rom: 'bada geuncheoyeyo' }, zh: { t: '离海边很近', rom: 'lí hǎibiān hěn jìn' }
        }
      ]
    },
    {
      id: 'hay-mucho-ambiente', nivel: 1, grupo: 'Mi barrio', sentido: 'un sitio con mucha vida: gente, bares, tiendas',
      es: 'Hay mucho ambiente',
      en: 'It\'s really lively',
      fr: 'C\'est très animé',
      it: 'È una zona molto vivace',
      de: { t: 'Da ist immer viel los', lit: 'allí siempre pasa mucho' },
      ja: { t: 'とてもにぎやかです', rom: 'totemo nigiyaka desu', nota: 'にぎやか = animado, con gente y ruido alegre.' },
      ko: { t: '활기가 넘쳐요', rom: 'hwalgiga neomchyeoyo', lit: 'rebosa de vida' },
      zh: { t: '很热闹', rom: 'hěn rènao', nota: '热闹 (lit. «calor y ruido») es algo bueno: animado.' }
    },
    {
      id: 'en-mi-barrio-hay', tipo: 'patron', nivel: 2, grupo: 'Mi barrio',
      es: 'En mi barrio hay ___',
      en: 'My neighborhood has ___',
      fr: 'Dans mon quartier, il y a ___',
      it: { t: 'Nel mio quartiere c\'è ___', nota: 'Con plural: ci sono.' },
      de: 'In meinem Viertel gibt es ___',
      ja: { t: 'うちの近所には___があります', lec: 'うちのきんじょには___があります', rom: 'uchi no kinjo ni wa ___ ga arimasu', nota: 'Con personas y animales, います.' },
      ko: { t: '우리 동네에는 ___ 있어요', rom: 'uri dongneeneun ___ isseoyo', nota: 'Lo que hay lleva 이/가: 공원이 있어요.' },
      zh: { t: '我家附近有___', rom: 'wǒ jiā fùjìn yǒu ___', lit: 'cerca de mi casa hay ___' },
      ejemplos: [
        {
          es: 'En mi barrio hay un parque y un supermercado', en: 'My neighborhood has a park and a supermarket', fr: 'Dans mon quartier, il y a un parc et un supermarché', it: 'Nel mio quartiere ci sono un parco e un supermercato', de: 'In meinem Viertel gibt es einen Park und einen Supermarkt',
          ja: { t: 'うちの近所には公園やスーパーがあります', lec: 'うちのきんじょにはこうえんやスーパーがあります', rom: 'uchi no kinjo ni wa kōen ya sūpā ga arimasu' }, ko: { t: '우리 동네에는 공원하고 마트가 있어요', rom: 'uri dongneeneun gongwonhago mateuga isseoyo' }, zh: { t: '我家附近有一个公园和一家超市', rom: 'wǒ jiā fùjìn yǒu yí ge gōngyuán hé yì jiā chāoshì' }
        }
      ]
    },
    {
      id: 'lejos-pero-bien-comunicado', nivel: 2, grupo: 'Mi barrio',
      es: 'Está un poco lejos del centro, pero está bien comunicado',
      en: 'It\'s a bit far from downtown, but there\'s good public transportation',
      fr: 'C\'est un peu loin du centre, mais c\'est bien desservi',
      it: 'È un po\' lontano dal centro, ma è ben collegato',
      de: 'Es ist ein bisschen weit weg vom Zentrum, aber gut angebunden',
      ja: { t: '中心部からちょっと遠いですが、交通の便がいいです', lec: 'ちゅうしんぶからちょっととおいですが、こうつうのべんがいいです', rom: 'chūshinbu kara chotto tōi desu ga, kōtsū no ben ga ii desu', lit: 'está un poco lejos del centro, pero el transporte es cómodo' },
      ko: { t: '시내에서 좀 멀지만 교통이 편해요', rom: 'sinaeeseo jom meoljiman gyotongi pyeonhaeyo', lit: 'está algo lejos del centro, pero el transporte es cómodo' },
      zh: { t: '离市中心有点儿远，但是交通很方便', rom: 'lí shìzhōngxīn yǒudiǎnr yuǎn, dànshì jiāotōng hěn fāngbiàn' }
    },
    {
      id: 'hay-demasiado-trafico', nivel: 2, grupo: 'Mi barrio',
      es: 'Hay demasiado tráfico y mucho ruido',
      en: 'There\'s too much traffic and a lot of noise',
      fr: 'Il y a trop de circulation et beaucoup de bruit',
      it: 'C\'è troppo traffico e tanto rumore',
      de: 'Es gibt zu viel Verkehr und es ist sehr laut',
      ja: { t: '車が多くて、うるさいです', lec: 'くるまがおおくて、うるさいです', rom: 'kuruma ga ōkute, urusai desu', lit: 'hay muchos coches y es ruidoso' },
      ko: { t: '차가 너무 많고 시끄러워요', rom: 'chaga neomu manko sikkeureowoyo', lit: 'hay demasiados coches y es ruidoso' },
      zh: { t: '车太多了，也很吵', rom: 'chē tài duō le, yě hěn chǎo', lit: 'demasiados coches, y también mucho ruido' }
    },
    {
      id: 'lo-que-mas-me-gusta-de-mi-barrio', tipo: 'patron', nivel: 2, grupo: 'Mi barrio',
      nota: 'Una estructura para destacar algo; en ja y ko se dice «el punto que más me gusta es…».',
      es: 'Lo que más me gusta de mi barrio es ___',
      en: 'What I like most about my neighborhood is ___',
      fr: 'Ce que j\'aime le plus dans mon quartier, c\'est ___',
      it: 'La cosa che mi piace di più del mio quartiere è ___',
      de: { t: 'Was mir an meinem Viertel am besten gefällt, ist ___', nota: 'Si sigue una frase con dass, el verbo va al final: …, ist, dass alles in der Nähe ist.' },
      ja: { t: 'うちの近所でいちばん好きなところは___です', lec: 'うちのきんじょでいちばんすきなところは___です', rom: 'uchi no kinjo de ichiban suki na tokoro wa ___ desu' },
      ko: { t: '우리 동네에서 제일 좋은 점은 ___ 거예요', rom: 'uri dongneeseo jeil joeun jeomeun ___ geoyeyo' },
      zh: { t: '我最喜欢我们小区的一点是___', rom: 'wǒ zuì xǐhuan wǒmen xiǎoqū de yì diǎn shì ___' },
      ejemplos: [
        {
          es: 'Lo que más me gusta de mi barrio es que está todo cerca', en: 'What I like most about my neighborhood is that everything is close by', fr: 'Ce que j\'aime le plus dans mon quartier, c\'est que tout est à côté', it: 'La cosa che mi piace di più del mio quartiere è che è tutto vicino', de: 'Was mir an meinem Viertel am besten gefällt, ist, dass alles in der Nähe ist',
          ja: { t: 'うちの近所でいちばん好きなところは、何でも近くにあるところです', lec: 'うちのきんじょでいちばんすきなところは、なんでもちかくにあるところです', rom: 'uchi no kinjo de ichiban suki na tokoro wa, nan demo chikaku ni aru tokoro desu' },
          ko: { t: '우리 동네에서 제일 좋은 점은 뭐든지 가까이 있다는 거예요', rom: 'uri dongneeseo jeil joeun jeomeun mwodeunji gakkai itdaneun geoyeyo' },
          zh: { t: '我最喜欢我们小区的一点是，去哪儿都很近', rom: 'wǒ zuì xǐhuan wǒmen xiǎoqū de yì diǎn shì, qù nǎr dōu hěn jìn' }
        }
      ]
    },
    {
      id: 'mi-piso-pequeno-luminoso', nivel: 1, grupo: 'Mi casa',
      es: 'Mi piso es pequeño, pero muy luminoso',
      en: { t: 'My apartment is small, but very bright', alt: [{ t: 'My flat is small, but very bright', zona: 'Reino Unido' }] },
      fr: 'Mon appartement est petit, mais très lumineux',
      it: 'Il mio appartamento è piccolo, ma molto luminoso',
      de: 'Meine Wohnung ist klein, aber sehr hell',
      ja: { t: '部屋は狭いですが、とても明るいです', lec: 'へやはせまいですが、とてもあかるいです', rom: 'heya wa semai desu ga, totemo akarui desu', lit: 'el piso es estrecho, pero muy claro', nota: 'Una vivienda pequeña es 狭い (estrecha), no 小さい.' },
      ko: { t: '우리 집은 작지만 햇빛이 잘 들어요', rom: 'uri jibeun jakjiman haetbichi jal deureoyo', lit: 'nuestra casa es pequeña, pero entra bien el sol' },
      zh: { t: '我家不大，但是采光很好', rom: 'wǒ jiā bú dà, dànshì cǎiguāng hěn hǎo', lit: 'mi casa no es grande, pero la luz natural es buena' }
    },
    {
      id: 'tiene-dos-dormitorios', nivel: 2, grupo: 'Mi casa', sentido: 'describir cómo es tu piso',
      nota: 'Cada país cuenta las piezas a su manera en los anuncios: T3, trilocale, 3-Zimmer-Wohnung, 2LDK, 투룸, 两室一厅.',
      es: 'Tiene dos dormitorios, un salón y una cocina',
      en: 'It has two bedrooms, a living room and a kitchen',
      fr: { t: 'Il y a deux chambres, un salon et une cuisine', nota: 'En un anuncio sería un T3: tres piezas sin contar cocina ni baño.' },
      it: { t: 'Ha due camere da letto, un soggiorno e una cucina', nota: 'En un anuncio sería un trilocale: se cuentan las habitaciones principales, sin el baño ni, normalmente, la cocina.' },
      de: { t: 'Sie hat zwei Schlafzimmer, ein Wohnzimmer und eine Küche', nota: 'Sie = die Wohnung. En un anuncio, una 3-Zimmer-Wohnung: el salón cuenta, la cocina y el baño no.' },
      ja: { t: '寝室が二つと、リビングとキッチンがあります', lec: 'しんしつがふたつと、リビングとキッチンがあります', rom: 'shinshitsu ga futatsu to, ribingu to kitchin ga arimasu', alt: [{ t: '2LDKです', rom: 'ni eru dī kē desu', nota: 'Dos habitaciones más un espacio de salón (L), comedor (D) y cocina (K): así se describe cualquier piso.' }] },
      ko: { t: '방 두 개하고 거실, 부엌이 있어요', rom: 'bang du gaehago geosil, bueogi isseoyo', alt: [{ t: '투룸이에요', rom: 'turumieyo', nota: '투룸 (two room) = piso de dos habitaciones; así se anuncian.' }] },
      zh: { t: '有两个卧室、一个客厅和一个厨房', rom: 'yǒu liǎng ge wòshì, yí ge kètīng hé yí ge chúfáng', alt: [{ t: '两室一厅', rom: 'liǎng shì yì tīng', nota: 'Dos habitaciones y un salón: así se anuncian.' }] }
    },
    {
      id: 'vivo-en-un-tercero', nivel: 2, grupo: 'Mi casa',
      nota: 'Ojo con las plantas: en EE. UU., Japón, Corea y China la planta baja ya es el piso 1, así que el tercero español es su cuarto.',
      es: 'Vivo en un tercero sin ascensor',
      en: { t: 'I live on the fourth floor, and there\'s no elevator', alt: [{ t: 'I live on the third floor, and there\'s no lift', zona: 'Reino Unido' }] },
      fr: 'J\'habite au troisième, sans ascenseur',
      it: 'Abito al terzo piano, senza ascensore',
      de: 'Ich wohne im dritten Stock, und es gibt keinen Aufzug',
      ja: { t: '四階に住んでいて、エレベーターがありません', lec: 'よんかいにすんでいて、エレベーターがありません', rom: 'yonkai ni sunde ite, erebētā ga arimasen' },
      ko: { t: '4층에 사는데 엘리베이터가 없어요', rom: 'sacheunge saneunde ellibeiteoga eopseoyo' },
      zh: { t: '我住四楼，没有电梯', rom: 'wǒ zhù sì lóu, méiyǒu diàntī' }
    },
    {
      id: 'comparto-piso', nivel: 2, grupo: 'Mi casa', ver: ['piso-compartido'],
      es: 'Comparto piso con dos amigos',
      en: { t: 'I share an apartment with two friends', alt: [{ t: 'I share a flat with two friends', zona: 'Reino Unido' }] },
      fr: { t: 'Je suis en colocation avec deux amis', nota: 'En la lengua hablada, la coloc.' },
      it: 'Divido l\'appartamento con due amici',
      de: { t: 'Ich wohne mit zwei Freunden in einer WG', nota: 'WG (Wohngemeinschaft) = piso compartido; muy habitual entre estudiantes y jóvenes.' },
      ja: { t: '友達二人とルームシェアしています', lec: 'ともだちふたりとルームシェアしています', rom: 'tomodachi futari to rūmushea shite imasu' },
      ko: { t: '친구 두 명이랑 같이 살아요', rom: 'chingu du myeongirang gachi sarayo', lit: 'vivo junto con dos amigos' },
      zh: { t: '我跟两个朋友合租', rom: 'wǒ gēn liǎng ge péngyou hézū', nota: '合租 = alquilar a medias.' }
    },
    {
      id: 'me-gustaria-mudarme', nivel: 3, grupo: 'Mi casa', ver: ['mudarse'],
      es: 'Me gustaría mudarme a un piso más grande',
      en: 'I\'d like to move to a bigger apartment',
      fr: 'J\'aimerais déménager dans un appartement plus grand',
      it: 'Mi piacerebbe trasferirmi in un appartamento più grande',
      de: 'Ich würde gern in eine größere Wohnung ziehen',
      ja: { t: 'もっと広い部屋に引っ越したいです', lec: 'もっとひろいへやにひっこしたいです', rom: 'motto hiroi heya ni hikkoshitai desu' },
      ko: { t: '더 넓은 집으로 이사하고 싶어요', rom: 'deo neolbeun jibeuro isahago sipeoyo' },
      zh: { t: '我想换个大一点儿的房子', rom: 'wǒ xiǎng huàn ge dà yìdiǎnr de fángzi', lit: 'quiero cambiar a una casa un poco más grande' }
    },
    {
      id: 'como-es-su-barrio', nivel: 1, grupo: 'Preguntar',
      es: { t: '¿Cómo es su barrio?', reg: 'cortes', alt: [{ t: '¿Cómo es tu barrio?', reg: 'informal' }] },
      en: 'What\'s your neighborhood like?',
      fr: { t: 'Il est comment, votre quartier ?', reg: 'cortes', alt: [{ t: 'Il est comment, ton quartier ?', reg: 'informal' }] },
      it: { t: 'Com\'è il suo quartiere?', reg: 'cortes', alt: [{ t: 'Com\'è il tuo quartiere?', reg: 'informal' }] },
      de: { t: 'Wie ist es in Ihrem Viertel?', reg: 'cortes', alt: [{ t: 'Wie ist es in deinem Viertel?', reg: 'informal' }] },
      ja: { t: 'お住まいはどんな所ですか', lec: 'おすまいはどんなところですか', rom: 'osumai wa donna tokoro desu ka', reg: 'cortes', lit: '¿qué tipo de sitio es donde vive?' },
      ko: { t: '사시는 동네는 어때요?', rom: 'sasineun dongneneun eottaeyo?', reg: 'cortes' },
      zh: { t: '您住的地方怎么样？', rom: 'nín zhù de dìfang zěnmeyàng?', reg: 'cortes', alt: [{ t: '你住的地方怎么样？', rom: 'nǐ zhù de dìfang zěnmeyàng?', reg: 'informal' }] }
    },
    { ref: 'cuanto-tiempo-vive-aqui', grupo: 'Preguntar' }
  ]
});
