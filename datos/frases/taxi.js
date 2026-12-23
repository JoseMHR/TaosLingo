/* Frases · Taxi, coche compartido y alquiler */
LINGO.tema('taxi', {
  claves: {
    ja: 'La puerta trasera del taxi japonés la abre y la cierra el conductor desde su asiento: no la toques. Y no se deja propina, ni en el taxi ni en ningún sitio.',
    ko: 'Tampoco en Corea hay propina. Los taxis blancos o naranjas son los normales; los negros son 모범택시 (de lujo) y cuestan bastante más.',
    zh: 'Enseña la dirección escrita en caracteres chinos: el taxista no lee pinyin. Pídela en la recepción del hotel o haz captura del mapa con el nombre del sitio.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'llevar-direccion', nivel: 1,
      es: 'Lléveme a esta dirección, por favor',
      en: 'Take me to this address, please',
      fr: { t: 'Conduisez-moi à cette adresse, s\'il vous plaît', alt: [{ t: 'À cette adresse, s\'il vous plaît', nota: 'Lo que dice casi todo el mundo, enseñando el papel o el móvil.' }] },
      it: 'Mi porti a questo indirizzo, per favore',
      de: 'Bitte fahren Sie mich zu dieser Adresse',
      ja: { t: 'この住所までお願いします', lec: 'このじゅうしょまでおねがいします', rom: 'kono jūsho made onegai shimasu', lit: 'hasta esta dirección, por favor', nota: 'La forma estándar: se dice enseñando la dirección escrita o el mapa.' },
      ko: { t: '이 주소로 가 주세요', rom: 'i jusoro ga juseyo', lit: 'a esta dirección vaya, por favor' },
      zh: { t: '请带我去这个地址', rom: 'qǐng dài wǒ qù zhège dìzhǐ', nota: 'Aunque la digas perfecto, enseña la dirección escrita en caracteres: muchas calles suenan casi igual.' }
    },
    {
      id: 'pare-aqui', nivel: 1,
      es: 'Pare aquí, por favor',
      en: 'Stop here, please',
      fr: 'Arrêtez ici, s\'il vous plaît',
      it: 'Si fermi qui, per favore',
      de: { t: 'Halten Sie bitte hier', alt: [{ t: 'Hier bitte', nota: 'A secas es lo que más se oye.' }] },
      ja: { t: 'ここで止めてください', lec: 'ここでとめてください', rom: 'koko de tomete kudasai' },
      ko: { t: '여기서 세워 주세요', rom: 'yeogiseo sewo juseyo', lit: 'aquí deténgase, por favor' },
      zh: { t: '请在这里停车', rom: 'qǐng zài zhèlǐ tíngchē', alt: [{ t: '在这儿停吧', rom: 'zài zhèr tíng ba', nota: 'Más coloquial, con el 吧 final que suaviza.' }] }
    },
    {
      id: 'cuanto-costara-centro', nivel: 1, sentido: '¿cuánto costará hasta…?',
      es: '¿Cuánto costará hasta el centro?',
      en: 'How much will it cost to get downtown?',
      fr: 'Combien coûtera la course jusqu\'au centre ?',
      it: 'Quanto costerà fino al centro?',
      de: 'Wie viel kostet es ungefähr bis ins Zentrum?',
      ja: { t: '中心部までいくらくらいかかりますか', lec: 'ちゅうしんぶまでいくらくらいかかりますか', rom: 'chūshinbu made ikura kurai kakarimasu ka', nota: 'くらい (kurai) es «aproximadamente»: suaviza la pregunta por el precio.' },
      ko: { t: '시내까지 얼마나 나올까요?', rom: 'sinaekkaji eolmana naolkkayo?', lit: '¿hasta el centro cuánto saldrá?' },
      zh: { t: '到市中心要多少钱？', rom: 'dào shì zhōngxīn yào duōshao qián?' }
    },
    {
      id: 'cuanto-le-debo', nivel: 1,
      es: { t: '¿Cuánto es?', alt: [{ t: '¿Cuánto le debo?' }] },
      en: { t: 'How much is it?', alt: [{ t: 'How much do I owe you?' }] },
      fr: { t: 'Ça fait combien ?', alt: [{ t: 'Je vous dois combien ?' }] },
      it: { t: 'Quant\'è?', alt: [{ t: 'Quanto le devo?' }] },
      de: { t: 'Wie viel kostet die Fahrt?', alt: [{ t: 'Was bekommen Sie?', nota: 'Lo que se oye en los taxis alemanes, literalmente «¿cuánto recibe?».' }] },
      ja: { t: 'いくらですか', rom: 'ikura desu ka', nota: 'Si no entiendes la cifra, el taxímetro está a la vista: señálalo sin problema.' },
      ko: { t: '얼마예요?', rom: 'eolmayeyo?' },
      zh: { t: '多少钱？', rom: 'duōshao qián?' }
    },
    {
      id: 'con-taximetro', nivel: 1,
      es: { t: '¿Me pone el taxímetro?', alt: [{ t: 'Con taxímetro, por favor' }] },
      en: 'Can you turn on the meter, please?',
      fr: { t: 'Vous pouvez mettre le compteur ?', alt: [{ t: 'Avec le compteur, s\'il vous plaît' }] },
      it: 'Può accendere il tassametro, per favore?',
      de: 'Können Sie bitte das Taxameter einschalten?',
      ja: { t: 'メーターでお願いします', lec: 'メーターでおねがいします', rom: 'mētā de onegai shimasu', lit: 'con taxímetro, por favor', nota: 'Ojo: en Japón el taxímetro va siempre puesto por ley; pedirlo puede sonar a desconfianza. La frase sirve sobre todo fuera de Japón.' },
      ko: { t: '미터기 켜 주세요', rom: 'miteogi kyeo juseyo', lit: 'encienda el taxímetro', nota: 'En Seúl el taxímetro es obligatorio; un precio cerrado «sin taxímetro» es mala señal.' },
      zh: { t: '请打表', rom: 'qǐng dǎbiǎo', lit: 'haga funcionar el taxímetro', nota: 'La frase de oro en China: si el taxista no quiere ponerlo, baja y coge otro.' }
    },
    {
      id: 'puede-esperarme', nivel: 1,
      es: '¿Puede esperarme?',
      en: 'Can you wait for me?',
      fr: 'Vous pouvez m\'attendre ?',
      it: 'Può aspettarmi?',
      de: 'Können Sie auf mich warten?',
      ja: { t: 'ここで待っていてもらえますか', lec: 'ここでまっていてもらえますか', rom: 'koko de matte ite moraemasu ka', nota: 'El taxímetro sigue corriendo durante la espera: es lo normal en todas partes.' },
      ko: { t: '기다려 주시겠어요?', rom: 'gidaryeo jusigesseoyo?', lit: '¿podría esperarme?' },
      zh: { t: '您能等我一下吗？', rom: 'nín néng děng wǒ yíxià ma?' }
    },
    {
      id: 'quiero-alquilar-un-coche', nivel: 2,
      es: 'Quiero alquilar un coche',
      en: 'I\'d like to rent a car',
      fr: 'Je voudrais louer une voiture',
      it: 'Vorrei noleggiare una macchina',
      de: 'Ich möchte ein Auto mieten',
      ja: { t: 'レンタカーを借りたいです', lec: 'レンタカーをかりたいです', rom: 'rentakā o karitai desu' },
      ko: { t: '렌터카를 빌리고 싶어요', rom: 'renteokareul billigo sipeoyo', lit: 'quiero alquilar un coche de alquiler' },
      zh: { t: '我想租一辆车', rom: 'wǒ xiǎng zū yí liàng chē' }
    },
    {
      id: 'donde-hay-gasolinera', nivel: 2,
      es: '¿Dónde hay una gasolinera?',
      en: 'Where can I find a gas station?',
      fr: 'Où est-ce qu\'il y a une station-service ?',
      it: 'Dove c\'è un distributore di benzina?',
      de: 'Wo gibt es hier eine Tankstelle?',
      ja: { t: 'ガソリンスタンドはどこですか', rom: 'gasorin sutando wa doko desu ka', nota: 'ガソリンスタンド es la palabra japonesa para gasolinera: inglés creado en Japón (en inglés no se dice gasoline stand).' },
      ko: { t: '주유소가 어디 있어요?', rom: 'juyusoga eodi isseoyo?' },
      zh: { t: '哪里有加油站？', rom: 'nǎlǐ yǒu jiāyóuzhàn?' }
    },
    {
      id: 'que-documentos-alquilar', nivel: 2,
      es: '¿Qué documentos necesito para alquilar?',
      en: 'What documents do I need to rent a car?',
      fr: 'Quels documents me faut-il pour louer ?',
      it: 'Quali documenti servono per noleggiare?',
      de: 'Welche Unterlagen brauche ich zum Mieten?',
      ja: { t: '必要な書類は何ですか', lec: 'ひつようなしょるいはなんですか', rom: 'hitsuyō na shorui wa nan desu ka', nota: 'En Japón hace falta el permiso internacional de la convención de Ginebra de 1949: conviene comprobarlo antes de viajar.' },
      ko: { t: '어떤 서류가 필요해요?', rom: 'eotteon seoryuga piryohaeyo?', lit: '¿qué documentos se necesitan?' },
      zh: { t: '租车需要什么证件？', rom: 'zūchē xūyào shénme zhèngjiàn?', nota: 'En China el carné de conducir extranjero no sirve: hay que tramitar un permiso chino temporal. En la práctica, muchos viajeros contratan coche con conductor o usan el transporte público.' }
    },
    {
      id: 'tiene-gps', nivel: 2,
      es: { t: '¿Tiene GPS?', alt: [{ t: '¿Tiene navegador?' }] },
      en: 'Does it come with GPS?',
      fr: 'Est-ce qu\'il y a un GPS ?',
      it: { t: 'C\'è il navigatore?', alt: [{ t: 'Ha il GPS?' }] },
      de: 'Hat das Auto ein Navi?',
      ja: { t: 'ナビはついていますか', rom: 'nabi wa tsuite imasu ka', nota: 'Casi todos los coches de alquiler japoneses lo llevan; en muchos puedes poner el idioma en inglés.' },
      ko: { t: '내비게이션 있어요?', rom: 'naebigeisyeon isseoyo?' },
      zh: { t: '有导航吗？', rom: 'yǒu dǎoháng ma?' }
    },
    {
      id: 'donde-se-aparca', nivel: 2,
      es: '¿Dónde se aparca?',
      en: 'Where can I park?',
      fr: 'Où est-ce qu\'on peut se garer ?',
      it: 'Dove si può parcheggiare?',
      de: 'Wo kann man hier parken?',
      ja: { t: 'どこに駐車できますか', lec: 'どこにちゅうしゃできますか', rom: 'doko ni chūsha dekimasu ka', nota: 'En Japón está prohibido aparcar en casi cualquier calle: busca los parkings de pago, reconocibles por la P azul.' },
      ko: { t: '어디에 주차할 수 있어요?', rom: 'eodie juchahal su isseoyo?' },
      zh: { t: '哪里可以停车？', rom: 'nǎlǐ kěyǐ tíngchē?' }
    },
    {
      id: 'esta-ocupado-taxi', nivel: 2, sentido: 'un taxi',
      es: '¿Está ocupado?',
      en: { t: 'Are you free?', alt: [{ t: 'Is this taxi taken?' }] },
      fr: { t: 'Vous êtes pris ?', aprox: true, nota: 'En Francia se mira la luz del techo: verde, libre; roja, ocupado. Casi nadie pregunta.' },
      it: 'È occupato?',
      de: 'Ist das Taxi besetzt?',
      ja: { t: 'すみません、乗れますか', lec: 'すみません、のれますか', rom: 'sumimasen, noremasu ka', aprox: true, lit: 'disculpe, ¿puedo subir?', nota: 'En Japón se mira el letrero del parabrisas, al revés de lo que esperarías: 空車 (rojo) significa libre y 賃走 (verde), ocupado.' },
      ko: { t: '타도 돼요?', rom: 'tado dwaeyo?', aprox: true, lit: '¿puedo subir?', nota: 'En Corea se busca el letrero rojo 빈차 (taxi libre) en el parabrisas.' },
      zh: { t: '师傅，走吗？', rom: 'shīfu, zǒu ma?', aprox: true, lit: 'maestro, ¿va?', nota: 'Se mira el cartel 空车 (kōngchē, libre) del parabrisas; al acercarte se pregunta si te lleva: 师傅，去机场走吗? Comprobar con un nativo: que 师傅，走吗? sea lo habitual fuera del norte.' }
    },
    {
      id: 'al-aeropuerto-taxi', nivel: 2,
      es: 'Al aeropuerto, por favor',
      en: 'To the airport, please',
      fr: 'À l\'aéroport, s\'il vous plaît',
      it: 'All\'aeroporto, per favore',
      de: 'Zum Flughafen, bitte',
      ja: { t: '空港までお願いします', lec: 'くうこうまでおねがいします', rom: 'kūkō made onegai shimasu', nota: 'Conviene decir la terminal: 第1ターミナル (dai-ichi tāminaru) es la terminal 1.' },
      ko: { t: '공항으로 가 주세요', rom: 'gonghangeuro ga juseyo' },
      zh: { t: '师傅，去机场', rom: 'shīfu, qù jīchǎng', nota: '师傅 (shīfu, «maestro») es la forma estándar y respetuosa de dirigirse al taxista en China.' }
    },
    {
      id: 'puede-abrir-maletero', nivel: 2,
      es: '¿Puede abrir el maletero?',
      en: { t: 'Can you open the trunk?', alt: [{ t: 'Can you open the boot?', zona: 'Reino Unido' }] },
      fr: 'Vous pouvez ouvrir le coffre ?',
      it: 'Può aprire il bagagliaio?',
      de: 'Können Sie den Kofferraum öffnen?',
      ja: { t: 'トランクを開けてもらえますか', lec: 'トランクをあけてもらえますか', rom: 'toranku o akete moraemasu ka', nota: 'En Japón el conductor suele abrirlo desde su asiento y a menudo baja a cargar las maletas él mismo.' },
      ko: { t: '트렁크 좀 열어 주세요', rom: 'teureongkeu jom yeoreo juseyo', nota: '좀 (jom) suaviza cualquier petición: es el «porfa» coreano.' },
      zh: { t: '请帮我开一下后备箱', rom: 'qǐng bāng wǒ kāi yíxià hòubèixiāng', lit: 'por favor, ábrame un momento el maletero' }
    }
  ]
});
