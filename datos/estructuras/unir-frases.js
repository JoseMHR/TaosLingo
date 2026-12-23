/* Estructuras · Unir frases */
LINGO.tema('unir-frases', {
  claves: {
    es: '«Cuando» y «aunque» piden subjuntivo si hablan de algo que aún no ha pasado: cuando llegues, aunque llueva.',
    fr: '«Bien que» exige subjuntivo incluso para hechos reales (bien qu\'il pleuve); «même si», no.',
    de: 'Con weil, wenn, dass y obwohl el verbo conjugado salta al final: …, weil ich müde bin.',
    ja: 'La parte subordinada va siempre delante y el conector detrás, pegado al verbo: 雨が降ったら (si llueve), 高いけど (aunque es caro).',
    ko: 'Los conectores son terminaciones del verbo: -아서/어서 (porque), -(으)면 (si), -지만 (aunque), -(으)려고 (para).',
    zh: 'Los conectores van en pareja, uno en cada parte de la frase: 因为…所以…, 虽然…但是…, 如果…就….'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'frase-porque', tipo: 'patron', nivel: 1, sentido: 'dar la causa de algo',
      ver: ['porque'],
      nota: 'En japonés, coreano y chino la causa va primero y la consecuencia después: el orden contrario al español.',
      es: '___ porque ___',
      en: '___ because ___',
      fr: { t: '___ parce que ___', nota: 'Ante vocal, parce qu\': parce qu\'il pleut.' },
      it: { t: '___ perché ___', nota: 'La misma palabra sirve para «¿por qué?» y para «porque».' },
      de: { t: '___, weil ___', nota: 'El verbo conjugado va al final: …, weil ich müde bin. Con denn el orden no cambia: …, denn ich bin müde.' },
      ja: { t: '___から、___', rom: '___ kara, ___', nota: 'El primer hueco es la causa: va delante, con から pegado. ので es más suave y educado para excusas y peticiones.', alt: [{ t: '___ので、___', rom: '___ node, ___' }] },
      ko: { t: '___아서/어서 ___', rom: '___ aseo/eoseo ___', nota: 'El primer hueco es la causa, sin pasado (✗ 왔어서). Si detrás va una orden o una propuesta, se usa -(으)니까.', alt: [{ t: '___(으)니까 ___', rom: '___ (eu)nikka ___' }] },
      zh: { t: '因为___，所以___', rom: 'yīnwèi ___, suǒyǐ ___', nota: 'La causa va primero; puede quitarse una de las dos palabras. Hablando también se añade la causa al final: 我不去，因为…' },
      ejemplos: [
        {
          es: 'Me quedo en casa porque llueve', en: 'I\'m staying home because it\'s raining', fr: 'Je reste à la maison parce qu\'il pleut', it: 'Resto a casa perché piove', de: 'Ich bleibe zu Hause, weil es regnet',
          ja: { t: '雨が降っているから、家にいます', lec: 'あめがふっているから、いえにいます', rom: 'ame ga futte iru kara, ie ni imasu' },
          ko: { t: '비가 와서 집에 있어요', rom: 'biga waseo jibe isseoyo' },
          zh: { t: '因为下雨，所以我待在家里', rom: 'yīnwèi xià yǔ, suǒyǐ wǒ dāi zài jiā lǐ' }
        }
      ]
    },
    {
      id: 'frase-cuando', tipo: 'patron', nivel: 1, sentido: 'decir en qué momento pasa algo',
      ver: ['cuando-conjuncion'],
      es: { t: 'Cuando ___, ___', nota: 'Si es futuro, subjuntivo: cuando llegues (✗ cuando llegarás).' },
      en: { t: 'When ___, ___', nota: 'Si es futuro, presente: When I get home, I\'ll call you (✗ when I will get).' },
      fr: { t: 'Quand ___, ___', nota: 'Al revés que en español: si es futuro, futuro: quand j\'arriverai.' },
      it: { t: 'Quando ___, ___', nota: 'Si es futuro, el italiano cuidado usa futuro (quando arriverò); hablando, presente.' },
      de: { t: 'Wenn ___, ___', nota: 'Verbo al final y la principal empieza por el verbo: Wenn ich ankomme, rufe ich an. Para una sola vez en el pasado, als.', alt: [{ t: 'Als ___, ___', nota: 'Solo para un hecho único del pasado: als ich klein war.' }] },
      ja: { t: '___とき、___', rom: '___ toki, ___', nota: 'La forma del verbo cambia el sentido: 行くとき (al ir, antes de llegar), 行ったとき (una vez allí). Para «cuando llegue, haré…», lo natural es たら.', alt: [{ t: '___たら、___', rom: '___ tara, ___', nota: 'Una vez que pase lo primero: 着いたら (cuando llegue).' }] },
      ko: { t: '___(으)ㄹ 때 ___', rom: '___ (eu)l ttae ___', nota: 'En pasado, -았/었을 때. Para «cuando llegue, haré…», lo habitual es -(으)면.' },
      zh: { t: '___的时候，___', rom: '___ de shíhou, ___', nota: 'Se pone detrás de lo que ocurre (下雨的时候), nunca delante como «cuando». Para algo futuro que ocurre antes, 以后 (después de) suena más natural.' },
      ejemplos: [
        {
          es: 'Cuando llegue a casa, te llamo', en: 'When I get home, I\'ll call you', fr: 'Quand j\'arriverai chez moi, je t\'appellerai',
          it: { t: 'Quando arrivo a casa, ti chiamo', nota: 'Hablado. Más cuidado: quando arriverò a casa, ti chiamerò.' },
          de: 'Wenn ich zu Hause bin, rufe ich dich an',
          ja: { t: '家に着いたら、電話します', lec: 'いえについたら、でんわします', rom: 'ie ni tsuitara, denwa shimasu' },
          ko: { t: '집에 도착하면 전화할게요', rom: 'jibe dochakamyeon jeonhwahalgeyo' },
          zh: { t: '我到家以后给你打电话', rom: 'wǒ dào jiā yǐhòu gěi nǐ dǎ diànhuà' }
        },
        {
          es: 'Cuando era pequeño, vivía en Sevilla', en: 'When I was little, I lived in Seville', fr: 'Quand j\'étais petit, j\'habitais à Séville', it: 'Quando ero piccolo, abitavo a Siviglia', de: 'Als ich klein war, habe ich in Sevilla gewohnt',
          ja: { t: '子どものとき、セビリアに住んでいました', lec: 'こどものとき、セビリアにすんでいました', rom: 'kodomo no toki, Sebiria ni sunde imashita' },
          ko: { t: '어렸을 때 세비야에 살았어요', rom: 'eoryeosseul ttae sebiyae sarasseoyo' },
          zh: { t: '我小时候住在塞维利亚', rom: 'wǒ xiǎoshíhou zhù zài Sàiwéilìyà' }
        }
      ]
    },
    {
      id: 'frase-si', tipo: 'patron', nivel: 1, sentido: 'poner una condición real',
      ver: ['si-condicional'],
      es: { t: 'Si ___, ___', nota: 'Tras «si», nunca futuro ni presente de subjuntivo: si llueve (✗ si lloverá, ✗ si llueva).' },
      en: { t: 'If ___, ___', nota: 'Tras if, presente: If it rains, I\'ll stay home (✗ if it will rain).' },
      fr: { t: 'Si ___, ___', nota: 'Si + il se contrae: s\'il pleut. Nunca futuro ni condicional tras si.' },
      it: { t: 'Se ___, ___', nota: 'Ojo: es se, no si (si es el pronombre reflexivo). Aquí el futuro sí vale: se pioverà, resterò a casa.' },
      de: { t: 'Wenn ___, ___', nota: 'Wenn es «si» y «cuando»; falls es solo «si» (en caso de que). El verbo va al final: Wenn es regnet, bleibe ich zu Hause.' },
      ja: { t: '___たら、___', rom: '___ tara, ___', nota: 'Se forma desde el pasado: 降った → 降ったら. Vale para «si» y «cuando». もし delante solo refuerza; ば, と y なら tienen matices propios.' },
      ko: { t: '___(으)면 ___', rom: '___ (eu)myeon ___', nota: '으면 tras consonante, 면 tras vocal: 먹으면, 오면. 만약 delante refuerza, como もし.' },
      zh: { t: '如果___，就___', rom: 'rúguǒ ___, jiù ___', nota: '就 va detrás del sujeto de la segunda parte: 如果下雨，我就…. Hablando, 要是 en vez de 如果.' },
      ejemplos: [
        {
          es: 'Si llueve, me quedo en casa', en: 'If it rains, I\'ll stay home', fr: 'S\'il pleut, je reste à la maison', it: 'Se piove, resto a casa', de: 'Wenn es regnet, bleibe ich zu Hause',
          ja: { t: '雨が降ったら、家にいます', lec: 'あめがふったら、いえにいます', rom: 'ame ga futtara, ie ni imasu' },
          ko: { t: '비가 오면 집에 있을 거예요', rom: 'biga omyeon jibe isseul geoyeyo' },
          zh: { t: '如果下雨，我就待在家里', rom: 'rúguǒ xià yǔ, wǒ jiù dāi zài jiā lǐ' }
        }
      ]
    },
    {
      id: 'frase-aunque', tipo: 'patron', nivel: 2, sentido: 'unir dos ideas que chocan',
      ver: ['aunque'],
      nota: 'El español distingue un hecho (aunque llueve) de una hipótesis (aunque llueva). Los demás lo hacen con otra palabra, no con el modo.',
      es: { t: 'Aunque ___, ___', nota: 'Indicativo si es un hecho: aunque es caro. Subjuntivo si es hipótesis o no importa: aunque sea caro, lo compro.' },
      en: { t: 'Although ___, ___', alt: [{ t: 'Even though ___, ___', nota: 'Más enfático y más hablado.' }, { t: 'Even if ___, ___', nota: 'Para la hipótesis: aunque llueva.' }] },
      fr: { t: 'Bien que ___, ___', nota: 'Siempre con subjuntivo, también para hechos: bien que ce soit cher.', alt: [{ t: 'Même si ___, ___', nota: 'Con indicativo; es el «aunque llueva» y muy frecuente hablando.' }] },
      it: { t: 'Anche se ___, ___', nota: 'Con indicativo. Benché y sebbene, más formales, piden subjuntivo.' },
      de: { t: 'Obwohl ___, ___', nota: 'Verbo al final y la principal empieza por el verbo. Para la hipótesis: auch wenn.', alt: [{ t: 'Auch wenn ___, ___', nota: 'Aunque + subjuntivo: auch wenn es regnet, gehe ich.' }] },
      ja: { t: '___けど、___', rom: '___ kedo, ___', nota: 'けど es hablado; けれども y が, más formales. のに añade queja o sorpresa.', alt: [{ t: '___ても、___', rom: '___ te mo, ___', nota: 'La hipótesis: 雨が降っても (aunque llueva).' }] },
      ko: { t: '___지만 ___', rom: '___ jiman ___', alt: [{ t: '___아도/어도 ___', rom: '___ ado/eodo ___', nota: 'La hipótesis: 비가 와도 (aunque llueva).' }] },
      zh: { t: '虽然___，但是___', rom: 'suīrán ___, dànshì ___', nota: 'Al revés que en español, se marcan las dos partes. Para la hipótesis: 就算/即使…也….', alt: [{ t: '就算___，也___', rom: 'jiùsuàn ___, yě ___', nota: 'Aunque llueva: 就算下雨，我也去.' }] },
      ejemplos: [
        {
          es: 'Aunque es caro, me gusta', en: 'Although it\'s expensive, I like it', fr: 'Bien que ce soit cher, ça me plaît', it: 'Anche se è caro, mi piace', de: 'Obwohl es teuer ist, gefällt es mir',
          ja: { t: '高いけど、気に入っています', lec: 'たかいけど、きにいっています', rom: 'takai kedo, ki ni itte imasu' },
          ko: { t: '비싸지만 마음에 들어요', rom: 'bissajiman maeume deureoyo' },
          zh: { t: '虽然很贵，但是我很喜欢', rom: 'suīrán hěn guì, dànshì wǒ hěn xǐhuan' }
        },
        {
          es: 'Aunque llueva, iré', en: 'Even if it rains, I\'ll go', fr: 'Même s\'il pleut, j\'irai', it: 'Anche se piove, ci vado', de: 'Auch wenn es regnet, gehe ich hin',
          ja: { t: '雨が降っても行きます', lec: 'あめがふってもいきます', rom: 'ame ga futte mo ikimasu' },
          ko: { t: '비가 와도 갈 거예요', rom: 'biga wado gal geoyeyo' },
          zh: { t: '就算下雨，我也去', rom: 'jiùsuàn xià yǔ, wǒ yě qù' }
        }
      ]
    },
    {
      id: 'frase-para', tipo: 'patron', nivel: 2, sentido: 'decir para qué haces algo',
      es: { t: '___ para ___', nota: 'Mismo sujeto: para + infinitivo. Sujeto distinto: para que + subjuntivo (para que lo veas).' },
      en: { t: '___ to ___', nota: 'Basta el infinitivo con to: I\'m saving to travel (✗ for to travel). Más formal: in order to.' },
      fr: { t: '___ pour ___', nota: 'Sujeto distinto: pour que + subjuntivo.' },
      it: { t: '___ per ___', nota: 'Sujeto distinto: perché + subjuntivo (perché tu lo veda).' },
      de: { t: '___, um ___ zu ___', nota: 'um al principio y zu + infinitivo al final: …, um Japanisch zu lernen. Sujeto distinto: damit.' },
      ja: { t: '___ために、___', rom: '___ tame ni, ___', nota: 'Verbo en forma de diccionario (行くために) o sustantivo + のために. Con ir/venir es más natural ___に行く: 買いに行く (ir a comprar).' },
      ko: { t: '___(으)려고 ___', rom: '___ (eu)ryeogo ___', nota: 'No admite orden ni propuesta detrás. Más formal: -기 위해서. Con ir/venir: -(으)러 가다 (사러 가요, voy a comprar).' },
      zh: { t: '为了___，___', rom: 'wèile ___, ___', nota: '为了 abre la frase. Hablando basta encadenar verbos: 我去日本学日语 (voy a Japón a aprender japonés).' },
      ejemplos: [
        {
          es: 'Estoy ahorrando para ir a Japón', en: 'I\'m saving up to go to Japan', fr: 'J\'économise pour aller au Japon', it: 'Sto risparmiando per andare in Giappone', de: 'Ich spare Geld, um nach Japan zu reisen',
          ja: { t: '日本に行くために、お金を貯めています', lec: 'にほんにいくために、おかねをためています', rom: 'Nihon ni iku tame ni, okane o tamete imasu' },
          ko: { t: '일본에 가려고 돈을 모으고 있어요', rom: 'ilbone garyeogo doneul moeugo isseoyo' },
          zh: { t: '为了去日本，我在存钱', rom: 'wèile qù Rìběn, wǒ zài cún qián' }
        }
      ]
    },
    {
      id: 'frase-asi-que', tipo: 'patron', nivel: 2, sentido: 'sacar la consecuencia de algo',
      ver: ['asi-que'],
      nota: 'Es «porque» visto desde el otro lado: llueve, así que me quedo = me quedo porque llueve.',
      es: '___, así que ___',
      en: '___, so ___',
      fr: { t: '___, donc ___', alt: [{ t: '___, alors ___', nota: 'Muy frecuente hablando.' }] },
      it: '___, quindi ___',
      de: { t: '___, deshalb ___', nota: 'deshalb ocupa la primera posición y el verbo va justo detrás: …, deshalb bleibe ich zu Hause. Igual con also (= así que, no «también»).' },
      ja: { t: '___。だから、___', rom: '___. dakara, ___', nota: 'Abre la segunda frase; más cortés, ですから. En una sola frase, lo natural es ので: 遅いので、帰ります.' },
      ko: { t: '___. 그래서 ___', rom: '___. geuraeseo ___', nota: 'Abre la segunda frase. En una sola, con -아서/어서: 시간이 늦어서 먼저 갈게요.' },
      zh: { t: '___，所以___', rom: '___, suǒyǐ ___' },
      ejemplos: [
        {
          es: 'Es tarde, así que me voy', en: 'It\'s late, so I\'m leaving', fr: 'Il est tard, donc je m\'en vais', it: 'È tardi, quindi vado', de: 'Es ist spät, deshalb gehe ich jetzt',
          ja: { t: 'もう遅いです。だから、帰ります', lec: 'もうおそいです。だから、かえります', rom: 'mō osoi desu. dakara, kaerimasu' },
          ko: { t: '시간이 늦었어요. 그래서 이제 갈게요', rom: 'sigani neujeosseoyo. geuraeseo ije galgeyo' },
          zh: { t: '太晚了，所以我先走了', rom: 'tài wǎn le, suǒyǐ wǒ xiān zǒu le' }
        }
      ]
    },
    {
      id: 'orden-subordinada', tipo: 'regla', nivel: 2, sentido: 'dónde va cada parte al unir dos frases',
      ver: ['orden-basico'],
      es: { t: 'conector + orden normal', nota: 'La parte con «porque», «si» o «cuando» puede ir delante o detrás sin cambiar el orden de las palabras.' },
      en: { t: 'conjunction + normal order', nota: 'Como en español: la subordinada delante (con coma) o detrás.' },
      fr: { t: 'conjonction + ordre normal', nota: 'Como en español; algunos conectores piden subjuntivo: bien que, pour que.' },
      it: { t: 'congiunzione + ordine normale', nota: 'Como en español; benché y affinché piden subjuntivo.' },
      de: { t: 'weil/wenn/dass/obwohl … verbo al final', nota: 'El verbo conjugado cierra la subordinada; si esta va delante, la principal empieza por el verbo: Weil ich müde bin, gehe ich nicht. Con und, aber, denn, orden normal.' },
      ja: { t: 'subordinada + conector → principal', rom: '~ kara / ~ toki / ~ tara + ~', nota: 'Lo subordinado va siempre delante y el conector detrás; la frase principal cierra.' },
      ko: { t: 'subordinada + terminación → principal', rom: '~ aseo / ~ myeon / ~ jiman + ~', nota: 'Como en japonés: el conector es una terminación del primer verbo y la principal va al final.' },
      zh: { t: '因为…，所以… (un conector en cada parte)', rom: 'yīnwèi…, suǒyǐ…', nota: 'La subordinada suele ir delante y los conectores se emparejan: 因为…所以, 虽然…但是, 如果…就.' },
      ejemplos: [
        {
          es: 'No voy porque estoy cansado', en: 'I\'m not going because I\'m tired', fr: 'Je n\'y vais pas parce que je suis fatigué', it: 'Non ci vado perché sono stanco', de: 'Ich gehe nicht, weil ich müde bin',
          ja: { t: '疲れているから、行きません', lec: 'つかれているから、いきません', rom: 'tsukarete iru kara, ikimasen' },
          ko: { t: '피곤해서 안 가요', rom: 'pigonhaeseo an gayo' },
          zh: { t: '因为我很累，所以我不去', rom: 'yīnwèi wǒ hěn lèi, suǒyǐ wǒ bú qù' }
        }
      ]
    }
  ]
});
