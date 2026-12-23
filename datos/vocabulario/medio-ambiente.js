/* Vocabulario · Medio ambiente y clima (A2) */
LINGO.tema('medio-ambiente', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'En EE. UU. el reciclaje depende de cada ciudad; es habitual un único cubo para todo lo reciclable (the recycling bin).',
    fr: 'En la mayoría de municipios, el cubo amarillo (la poubelle jaune) es para envases y papel; el vidrio se lleva al contenedor de la calle.',
    it: 'En muchos municipios la raccolta differenziata es puerta a puerta: cada día se recoge un tipo de residuo y hay un calendario.',
    de: 'El país del reciclaje: cubos de colores en cada casa y depósito (das Pfand) en botellas y latas, que te devuelven en el súper.',
    ja: 'La basura se separa en varios tipos (燃えるゴミ, 燃えないゴミ, 資源ゴミ…) y cada uno se saca un día fijo: el calendario lo da el ayuntamiento.',
    ko: 'La basura general va en bolsas oficiales de pago (종량제 봉투): cuanto más tiras, más pagas. Lo reciclable y la comida van aparte.',
    zh: 'En ciudades como Shanghái o Pekín separar la basura en cuatro tipos es obligatorio: se llama 垃圾分类 (lājī fēnlèi).'
  },
  items: [
    /* ---------- El medio ambiente ---------- */
    {
      id: 'medio-ambiente', nivel: 1, grupo: 'El medio ambiente',
      es: { t: 'el medio ambiente', gen: 'm', ej: 'Hay que cuidar el medio ambiente.' },
      en: { t: 'environment', ej: 'We have to protect the environment.', nota: 'Siempre con the: the environment.' },
      fr: { t: 'l\'environnement', gen: 'm', ej: 'Il faut protéger l\'environnement.' },
      it: { t: 'l\'ambiente', gen: 'm', ej: 'Bisogna proteggere l\'ambiente.' },
      de: { t: 'die Umwelt', gen: 'f', sinpl: true, ej: 'Wir müssen die Umwelt schützen.' },
      ja: { t: '環境', lec: 'かんきょう', rom: 'kankyō', ej: '環境を大切にしましょう。', ejrom: 'kankyō o taisetsu ni shimashō' },
      ko: { t: '환경', rom: 'hwangyeong', ej: '환경을 보호해야 해요.', ejrom: 'hwangyeongeul bohohaeya haeyo' },
      zh: { t: '环境', rom: 'huánjìng', ej: '我们要保护环境。', ejrom: 'wǒmen yào bǎohù huánjìng' }
    },
    {
      id: 'contaminacion', nivel: 1, grupo: 'El medio ambiente',
      es: { t: 'la contaminación', gen: 'f', ej: 'En esta ciudad hay mucha contaminación.' },
      en: { t: 'pollution', ej: 'This city has a lot of pollution.' },
      fr: { t: 'la pollution', gen: 'f', ej: 'Il y a beaucoup de pollution dans cette ville.' },
      it: { t: 'l\'inquinamento', gen: 'm', ej: 'In questa città c\'è molto inquinamento.' },
      de: { t: 'die Verschmutzung', gen: 'f', sinpl: true, ej: 'Die Luftverschmutzung ist hier sehr hoch.', nota: 'Casi siempre en compuestos: Luftverschmutzung (del aire), Umweltverschmutzung.' },
      ja: { t: '汚染', lec: 'おせん', rom: 'osen', ej: 'この街は大気汚染がひどいです。', ejrom: 'kono machi wa taiki osen ga hidoi desu', nota: 'La del aire: 大気汚染 (taiki osen).' },
      ko: { t: '오염', rom: 'oyeom', ej: '이 도시는 공기 오염이 심해요.', ejrom: 'i dosineun gonggi oyeomi simhaeyo', nota: 'El gran tema es el 미세먼지 (misemeonji), el polvo fino: hay días en que se recomienda salir con mascarilla.' },
      zh: { t: '污染', rom: 'wūrǎn', ej: '这个城市的空气污染很严重。', ejrom: 'zhège chéngshì de kōngqì wūrǎn hěn yánzhòng', nota: 'La niebla de contaminación es 雾霾 (wùmái).' }
    },
    {
      id: 'planeta', nivel: 2, grupo: 'El medio ambiente',
      sentido: 'la Tierra, al hablar del medio ambiente',
      es: { t: 'el planeta', gen: 'm', nota: 'Masculino aunque acabe en -a.' },
      en: { t: 'planet', nota: 'Con the: save the planet.' },
      fr: { t: 'la planète', gen: 'f' },
      it: { t: 'il pianeta', gen: 'm' },
      de: { t: 'der Planet', gen: 'm', pl: 'die Planeten' },
      ja: { t: '地球', lec: 'ちきゅう', rom: 'chikyū', lit: 'la Tierra', nota: 'Al hablar de ecología se dice la Tierra; planeta en sentido astronómico es 惑星 (wakusei).' },
      ko: { t: '지구', rom: 'jigu', lit: 'la Tierra', nota: 'Al hablar de ecología se dice la Tierra; planeta en sentido astronómico es 행성 (haengseong).' },
      zh: { t: '地球', rom: 'dìqiú', lit: 'la Tierra', nota: 'Al hablar de ecología se dice la Tierra; planeta en sentido astronómico es 行星 (xíngxīng).' }
    },
    {
      id: 'ecologico', nivel: 2, grupo: 'El medio ambiente',
      sentido: 'que no daña el medio ambiente',
      es: { t: 'ecológico', nota: 'En la comida también se dice «bio».', alt: [{ t: 'ecológica', nota: 'femenino' }] },
      en: { t: 'eco-friendly', alt: [{ t: 'green' }] },
      fr: 'écologique',
      it: { t: 'ecologico', alt: [{ t: 'ecologica', nota: 'femenino' }] },
      de: { t: 'umweltfreundlich', lit: 'amigo del medio ambiente', nota: 'Ökologisch o bio se dicen sobre todo de la agricultura y la comida.' },
      ja: { t: '環境にやさしい', lec: 'かんきょうにやさしい', rom: 'kankyō ni yasashii', lit: 'amable con el medio ambiente', alt: [{ t: 'エコ', rom: 'eko', nota: 'delante del sustantivo: エコバッグ' }] },
      ko: { t: '친환경', rom: 'chinhwangyeong', lit: 'amigo del medio ambiente', nota: 'Va delante del sustantivo: 친환경 제품, producto ecológico.' },
      zh: { t: '环保', rom: 'huánbǎo', nota: 'Abreviatura de 环境保护 (proteger el medio ambiente); funciona como adjetivo: 很环保.' }
    },

    /* ---------- Reciclar ---------- */
    {
      id: 'reciclar', nivel: 1, grupo: 'Reciclar',
      es: { t: 'reciclar', ej: 'En casa reciclamos el plástico y el papel.' },
      en: { t: 'to recycle', ej: 'At home we recycle plastic and paper.' },
      fr: { t: 'recycler', ej: 'Nous recyclons le plastique et le papier.' },
      it: { t: 'riciclare', ej: 'A casa ricicliamo la plastica e la carta.' },
      de: { t: 'recyceln', ej: 'Wir recyceln Plastik und Papier.', nota: 'En el día a día se habla más de separar la basura: den Müll trennen.' },
      ja: { t: 'リサイクルする', rom: 'risaikuru suru', ej: '家でプラスチックと紙をリサイクルしています。', ejrom: 'ie de purasuchikku to kami o risaikuru shite imasu' },
      ko: { t: '재활용하다', rom: 'jaehwaryonghada', lit: 'volver a usar', ej: '집에서 플라스틱과 종이를 재활용해요.', ejrom: 'jibeseo peullaseutikgwa jongireul jaehwaryonghaeyo' },
      zh: { t: '回收', rom: 'huíshōu', lit: 'recoger de vuelta', ej: '我们家回收塑料和纸。', ejrom: 'wǒmen jiā huíshōu sùliào hé zhǐ', nota: 'Reciclar para reutilizar: 回收利用 (huíshōu lìyòng).' }
    },
    {
      id: 'separar-la-basura', nivel: 1, grupo: 'Reciclar',
      es: { t: 'separar la basura', ej: 'Aquí hay que separar la basura.' },
      en: { t: 'to sort the trash', ej: 'You have to sort your trash here.', alt: [{ t: 'to sort the rubbish', zona: 'Reino Unido' }] },
      fr: { t: 'trier les déchets', ej: 'Ici, il faut trier les déchets.', nota: 'La separación de residuos: le tri.' },
      it: { t: 'fare la raccolta differenziata', lit: 'hacer la recogida diferenciada', ej: 'Qui bisogna fare la raccolta differenziata.', nota: 'Irregular: faccio / fai / fa.', formas: [{ e: 'yo', t: 'faccio la raccolta differenziata' }, { e: 'tú', t: 'fai la raccolta differenziata' }, { e: 'él', t: 'fa la raccolta differenziata' }] },
      de: { t: 'den Müll trennen', ej: 'Hier muss man den Müll trennen.' },
      ja: { t: 'ゴミを分別する', lec: 'ゴミをぶんべつする', rom: 'gomi o bunbetsu suru', ej: 'ここではゴミを分別しなければなりません。', ejrom: 'koko de wa gomi o bunbetsu shinakereba narimasen', nota: 'Aquí 分別 se lee ぶんべつ; leído ふんべつ significa sensatez.' },
      ko: { t: '분리수거하다', rom: 'bullisugeohada', lit: 'recoger por separado', ej: '여기서는 분리수거를 해야 해요.', ejrom: 'yeogiseoneun bullisugeoreul haeya haeyo' },
      zh: { t: '垃圾分类', rom: 'lājī fēnlèi', lit: 'clasificar la basura', ej: '这里要垃圾分类。', ejrom: 'zhèlǐ yào lājī fēnlèi' }
    },
    {
      id: 'contenedor', nivel: 1, grupo: 'Reciclar',
      sentido: 'el de basura o reciclaje',
      es: { t: 'el contenedor', gen: 'm', ej: 'Este contenedor es para el vidrio.' },
      en: { t: 'bin', ej: 'This bin is for glass.', nota: 'El del reciclaje: recycling bin. El contenedor grande de la calle o de una obra: dumpster (EE. UU.).' },
      fr: { t: 'le conteneur', gen: 'm', ej: 'Ce conteneur est réservé au verre.', nota: 'El cubo de casa o de la calle: la poubelle.' },
      it: { t: 'il cassonetto', gen: 'm', ej: 'Questo cassonetto è per il vetro.', alt: [{ t: 'la campana', gen: 'f', nota: 'la del vidrio, con forma de campana' }] },
      de: { t: 'der Container', gen: 'm', pl: 'die Container', ej: 'Dieser Container ist für Glas.', nota: 'El del vidrio: der Altglascontainer. El cubo grande de casa: die Tonne.' },
      ja: { t: 'ゴミ捨て場', lec: 'ゴミすてば', rom: 'gomisuteba', lit: 'sitio para tirar la basura', aprox: true, ej: 'ゴミ捨て場はあそこです。', ejrom: 'gomisuteba wa asoko desu', nota: 'Casi no hay contenedores en la calle: las bolsas se dejan en un punto del barrio el día que toca. Para botellas y latas hay cajas de reciclaje en súper y tiendas.' },
      ko: { t: '분리수거함', rom: 'bullisugeoham', lit: 'caja de recogida separada', ej: '이 분리수거함은 유리용이에요.', ejrom: 'i bullisugeohameun yuriyongieyo', nota: 'En los bloques de pisos hay una zona de reciclaje con un cubo por material.' },
      zh: { t: '垃圾桶', rom: 'lājītǒng', lit: 'cubo de basura', ej: '这个垃圾桶是放玻璃的。', ejrom: 'zhège lājītǒng shì fàng bōli de', nota: 'Donde se separa, cada tipo tiene su color: 可回收物 es lo reciclable.' }
    },
    { ref: 'basura', grupo: 'Reciclar' },
    { ref: 'plastico', grupo: 'Reciclar' },
    {
      id: 'residuos', nivel: 2, grupo: 'Reciclar',
      es: { t: 'los residuos', gen: 'm', nota: 'La palabra de carteles y noticias; en casa se dice basura.' },
      en: 'waste',
      fr: { t: 'les déchets', gen: 'm' },
      it: { t: 'i rifiuti', gen: 'm' },
      de: { t: 'der Abfall', gen: 'm', pl: 'die Abfälle', nota: 'En casa se dice der Müll.' },
      ja: { t: '廃棄物', lec: 'はいきぶつ', rom: 'haikibutsu', nota: 'Palabra técnica; en el día a día, ゴミ.' },
      ko: { t: '폐기물', rom: 'pyegimul', nota: 'Palabra técnica; en el día a día, 쓰레기.' },
      zh: { t: '废弃物', rom: 'fèiqìwù', nota: 'Palabra técnica; en el día a día, 垃圾.' }
    },
    {
      id: 'bolsa-reutilizable', nivel: 3, grupo: 'Reciclar',
      es: { t: 'la bolsa reutilizable', gen: 'f' },
      en: { t: 'reusable bag', alt: [{ t: 'tote bag', nota: 'la de tela' }] },
      fr: { t: 'le sac réutilisable', gen: 'm' },
      it: { t: 'la borsa riutilizzabile', gen: 'f' },
      de: { t: 'die Einkaufstasche', gen: 'f', pl: 'die Einkaufstaschen', nota: 'Muy típica la de tela: der Jutebeutel.' },
      ja: { t: 'エコバッグ', rom: 'ekobaggu', nota: 'Desde 2020 las bolsas de plástico se cobran, así que mucha gente lleva la suya.' },
      ko: { t: '장바구니', rom: 'jangbaguni', lit: 'cesta de la compra', nota: 'En los supermercados grandes no se dan bolsas de plástico de un solo uso.' },
      zh: { t: '环保袋', rom: 'huánbǎodài', lit: 'bolsa ecológica', nota: 'En los supermercados las bolsas de plástico se cobran desde 2008.' }
    },

    /* ---------- Energía y agua ---------- */
    {
      id: 'energia', nivel: 1, grupo: 'Energía y agua',
      es: { t: 'la energía', gen: 'f', ej: 'La energía es cada vez más cara.' },
      en: { t: 'energy', ej: 'Energy is getting more and more expensive.' },
      fr: { t: 'l\'énergie', gen: 'f', ej: 'L\'énergie coûte de plus en plus cher.' },
      it: { t: 'l\'energia', gen: 'f', ej: 'L\'energia costa sempre di più.' },
      de: { t: 'die Energie', gen: 'f', sinpl: true, ej: 'Energie wird immer teurer.' },
      ja: { t: 'エネルギー', rom: 'enerugī', ej: 'エネルギーの値段が上がっています。', ejrom: 'enerugī no nedan ga agatte imasu' },
      ko: { t: '에너지', rom: 'eneoji', ej: '에너지 가격이 계속 올라요.', ejrom: 'eneoji gagyeogi gyesok ollayo' },
      zh: { t: '能源', rom: 'néngyuán', ej: '能源越来越贵了。', ejrom: 'néngyuán yuè lái yuè guì le', nota: 'La energía física o la de una persona es 能量 (néngliàng).' }
    },
    {
      id: 'ahorrar-agua', nivel: 1, grupo: 'Energía y agua',
      es: { t: 'ahorrar agua', ej: 'Cierro el grifo para ahorrar agua.' },
      en: { t: 'to save water', ej: 'I turn off the faucet to save water.', nota: 'El grifo es faucet en EE. UU. y tap en Reino Unido.' },
      fr: { t: 'économiser l\'eau', ej: 'Je ferme le robinet pour économiser l\'eau.' },
      it: { t: 'risparmiare acqua', ej: 'Chiudo il rubinetto per risparmiare acqua.' },
      de: { t: 'Wasser sparen', ej: 'Ich spare Wasser beim Duschen.' },
      ja: { t: '水を節約する', lec: 'みずをせつやくする', rom: 'mizu o setsuyaku suru', ej: '水を節約するために蛇口を閉めます。', ejrom: 'mizu o setsuyaku suru tame ni jaguchi o shimemasu', alt: [{ t: '節水する', lec: 'せっすいする', rom: 'sessui suru', nota: 'más formal, de carteles' }] },
      ko: { t: '물을 아끼다', rom: 'mureul akkida', ej: '물을 아끼려고 수도꼭지를 잠가요.', ejrom: 'mureul akkiryeogo sudokkokjireul jamgayo' },
      zh: { t: '节约用水', rom: 'jiéyuē yòngshuǐ', ej: '我们要节约用水。', ejrom: 'wǒmen yào jiéyuē yòngshuǐ', alt: [{ t: '省水', rom: 'shěng shuǐ', reg: 'informal' }] }
    },
    {
      id: 'apagar-la-luz', nivel: 2, grupo: 'Energía y agua',
      es: 'apagar la luz',
      en: 'to turn off the light',
      fr: { t: 'éteindre la lumière', nota: 'Irregular: j\'éteins / tu éteins / il éteint.', formas: [{ e: 'yo', t: 'j\'éteins' }, { e: 'tú', t: 'tu éteins' }, { e: 'él', t: 'il éteint' }] },
      it: { t: 'spegnere la luce', nota: 'Irregular: spengo / spegni / spegne.', formas: [{ e: 'yo', t: 'spengo' }, { e: 'tú', t: 'spegni' }, { e: 'él', t: 'spegne' }] },
      de: { t: 'das Licht ausmachen', nota: 'Separable: ich mache das Licht aus.' },
      ja: { t: '電気を消す', lec: 'でんきをけす', rom: 'denki o kesu', nota: 'La luz de casa se llama 電気, «electricidad».' },
      ko: { t: '불을 끄다', rom: 'bureul kkeuda', nota: 'La luz de casa se llama 불, «fuego».' },
      zh: { t: '关灯', rom: 'guān dēng', lit: 'cerrar la lámpara' }
    },
    {
      id: 'energia-renovable', nivel: 2, grupo: 'Energía y agua',
      nota: 'Las más conocidas: la solar y la eólica.',
      es: { t: 'la energía renovable', gen: 'f' },
      en: 'renewable energy',
      fr: { t: 'l\'énergie renouvelable', gen: 'f' },
      it: { t: 'l\'energia rinnovabile', gen: 'f' },
      de: { t: 'die erneuerbare Energie', gen: 'f', pl: 'die erneuerbaren Energien', nota: 'Casi siempre en plural.' },
      ja: { t: '再生可能エネルギー', lec: 'さいせいかのうエネルギー', rom: 'saisei kanō enerugī', nota: 'En las noticias se abrevia 再エネ (sai-ene).' },
      ko: { t: '재생 에너지', rom: 'jaesaeng eneoji' },
      zh: { t: '可再生能源', rom: 'kě zàishēng néngyuán' }
    },
    {
      id: 'transporte-publico', nivel: 2, grupo: 'Energía y agua',
      es: { t: 'el transporte público', gen: 'm' },
      en: { t: 'public transportation', alt: [{ t: 'public transport', zona: 'Reino Unido' }] },
      fr: { t: 'les transports en commun', gen: 'm' },
      it: { t: 'i mezzi pubblici', gen: 'm' },
      de: { t: 'der öffentliche Nahverkehr', gen: 'm', sinpl: true, nota: 'En coloquial, sobre todo en Austria y el sur: die Öffis.', alt: [{ t: 'das öffentliche Verkehrsmittel', gen: 'n', pl: 'die öffentlichen Verkehrsmittel', nota: 'cada medio (bus, metro, tren); casi siempre en plural' }] },
      ja: { t: '公共交通機関', lec: 'こうきょうこうつうきかん', rom: 'kōkyō kōtsū kikan', nota: 'En la conversación se nombran: 電車やバス.' },
      ko: { t: '대중교통', rom: 'daejunggyotong' },
      zh: { t: '公共交通', rom: 'gōnggòng jiāotōng' }
    },

    /* ---------- El clima cambia ---------- */
    {
      id: 'cambio-climatico', nivel: 1, grupo: 'El clima cambia',
      es: { t: 'el cambio climático', gen: 'm', ej: 'El cambio climático es un problema grave.' },
      en: { t: 'climate change', ej: 'Climate change is a serious problem.' },
      fr: { t: 'le changement climatique', gen: 'm', ej: 'Le changement climatique est un problème grave.' },
      it: { t: 'il cambiamento climatico', gen: 'm', ej: 'Il cambiamento climatico è un problema serio.' },
      de: { t: 'der Klimawandel', gen: 'm', sinpl: true, ej: 'Der Klimawandel ist ein ernstes Problem.' },
      ja: { t: '気候変動', lec: 'きこうへんどう', rom: 'kikō hendō', ej: '気候変動は深刻な問題です。', ejrom: 'kikō hendō wa shinkoku na mondai desu' },
      ko: { t: '기후 변화', rom: 'gihu byeonhwa', ej: '기후 변화는 심각한 문제예요.', ejrom: 'gihu byeonhwaneun simgakan munjeyeyo' },
      zh: { t: '气候变化', rom: 'qìhòu biànhuà', ej: '气候变化是一个严重的问题。', ejrom: 'qìhòu biànhuà shì yí ge yánzhòng de wèntí' }
    },
    {
      id: 'sequia', nivel: 1, grupo: 'El clima cambia',
      es: { t: 'la sequía', gen: 'f', ej: 'Este año hay una sequía terrible.' },
      en: { t: 'drought', ej: 'There\'s a terrible drought this year.' },
      fr: { t: 'la sécheresse', gen: 'f', ej: 'Cette année, il y a une grave sécheresse.' },
      it: { t: 'la siccità', gen: 'f', ej: 'Quest\'anno c\'è una grave siccità.', nota: 'Invariable en plural: le siccità.' },
      de: { t: 'die Dürre', gen: 'f', pl: 'die Dürren', ej: 'Dieses Jahr gibt es eine schlimme Dürre.', alt: [{ t: 'die Trockenheit', gen: 'f', nota: 'más suave: tiempo seco' }] },
      ja: { t: '干ばつ', lec: 'かんばつ', rom: 'kanbatsu', ej: '今年は干ばつがひどいです。', ejrom: 'kotoshi wa kanbatsu ga hidoi desu', nota: 'En el día a día se habla más de 水不足 (mizubusoku), falta de agua.' },
      ko: { t: '가뭄', rom: 'gamum', ej: '올해는 가뭄이 심해요.', ejrom: 'olhaeneun gamumi simhaeyo' },
      zh: { t: '干旱', rom: 'gānhàn', ej: '今年干旱很严重。', ejrom: 'jīnnián gānhàn hěn yánzhòng' }
    },
    { ref: 'temperatura', grupo: 'El clima cambia' },
    { ref: 'ola-de-calor', grupo: 'El clima cambia' },
    {
      id: 'calentamiento-global', nivel: 2, grupo: 'El clima cambia',
      es: { t: 'el calentamiento global', gen: 'm' },
      en: 'global warming',
      fr: { t: 'le réchauffement climatique', gen: 'm', nota: 'En francés se dice casi siempre «climático», no «global».' },
      it: { t: 'il riscaldamento globale', gen: 'm' },
      de: { t: 'die Erderwärmung', gen: 'f', sinpl: true, alt: [{ t: 'die globale Erwärmung', gen: 'f' }] },
      ja: { t: '地球温暖化', lec: 'ちきゅうおんだんか', rom: 'chikyū ondanka', lit: 'calentamiento de la Tierra' },
      ko: { t: '지구 온난화', rom: 'jigu onnanhwa', lit: 'calentamiento de la Tierra' },
      zh: { t: '全球变暖', rom: 'quánqiú biànnuǎn', lit: 'el mundo se calienta' }
    },
    {
      id: 'inundacion', nivel: 2, grupo: 'El clima cambia',
      es: { t: 'la inundación', gen: 'f' },
      en: 'flood',
      fr: { t: 'l\'inondation', gen: 'f' },
      it: { t: 'l\'alluvione', gen: 'f', nota: 'La causada por lluvias fuertes; l\'inondazione también existe.' },
      de: { t: 'die Überschwemmung', gen: 'f', pl: 'die Überschwemmungen', alt: [{ t: 'das Hochwasser', gen: 'n', pl: 'die Hochwasser', nota: 'la crecida de un río' }] },
      ja: { t: '洪水', lec: 'こうずい', rom: 'kōzui' },
      ko: { t: '홍수', rom: 'hongsu' },
      zh: { t: '洪水', rom: 'hóngshuǐ' }
    },
    {
      id: 'incendio-forestal', nivel: 2, grupo: 'El clima cambia',
      es: { t: 'el incendio forestal', gen: 'm' },
      en: { t: 'wildfire', alt: [{ t: 'forest fire' }] },
      fr: { t: 'l\'incendie de forêt', gen: 'm', alt: [{ t: 'le feu de forêt', gen: 'm' }] },
      it: { t: 'l\'incendio boschivo', gen: 'm' },
      de: { t: 'der Waldbrand', gen: 'm', pl: 'die Waldbrände' },
      ja: { t: '山火事', lec: 'やまかじ', rom: 'yamakaji', lit: 'incendio de montaña' },
      ko: { t: '산불', rom: 'sanbul', lit: 'fuego de montaña' },
      zh: { t: '森林火灾', rom: 'sēnlín huǒzāi', alt: [{ t: '山火', rom: 'shānhuǒ', lit: 'fuego de montaña' }] }
    }
  ]
});
