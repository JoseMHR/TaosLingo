/* Frases · Te invitan a casa */
LINGO.tema('en-casa', {
  claves: {
    ja: 'Los zapatos se quitan siempre en el genkan (la entrada). Y ojo: en el baño hay zapatillas exclusivas, solo para el baño; pasearlas por el resto de la casa es el error clásico del extranjero.',
    ko: 'En Corea los zapatos también se quedan en la entrada, siempre. El suelo coreano es para sentarse y vivir: por eso andar descalzo en casa es cosa seria.',
    zh: 'Los cumplidos se rechazan por modestia: espera un 哪里哪里 (¿dónde?, ¿dónde?) que significa «exageras». No insistas demasiado, pero no te lo creas del todo.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'gracias-por-invitarme', nivel: 1,
      es: 'Gracias por invitarme',
      en: { t: 'Thank you for inviting me', alt: [{ t: 'Thanks for having me', nota: 'Más cálido y natural al llegar o al irte.' }] },
      fr: { t: 'Merci de m\'avoir invité', alt: [{ t: 'Merci pour l\'invitation' }] },
      it: { t: 'Grazie per avermi invitato', alt: [{ t: 'Grazie dell\'invito' }] },
      de: 'Danke für die Einladung',
      ja: { t: 'お招きありがとうございます', lec: 'おまねきありがとうございます', rom: 'omaneki arigatō gozaimasu', lit: 'gracias por la invitación', nota: 'La fórmula cortés completa; en confianza basta 呼んでくれてありがとう (yonde kurete arigatō).' },
      ko: { t: '초대해 주셔서 감사합니다', rom: 'chodaehae jusyeoseo gamsahamnida', lit: 'gracias por invitarme', alt: [{ t: '초대해 줘서 고마워', rom: 'chodaehae jwoseo gomawo', reg: 'informal' }] },
      zh: { t: '谢谢你邀请我', rom: 'xièxie nǐ yāoqǐng wǒ', alt: [{ t: '谢谢您的邀请', rom: 'xièxie nín de yāoqǐng', reg: 'cortes' }] }
    },
    {
      id: 'me-quito-los-zapatos', nivel: 1,
      es: '¿Me quito los zapatos?',
      en: 'Should I take off my shoes?',
      fr: 'J\'enlève mes chaussures ?',
      it: 'Mi tolgo le scarpe?',
      de: 'Soll ich die Schuhe ausziehen?',
      ja: { t: '靴を脱ぎましょうか', lec: 'くつをぬぎましょうか', rom: 'kutsu o nugimashō ka', nota: 'En Japón no hace falta ni preguntar: se quitan siempre. Al entrar en el baño, cámbiate a las zapatillas de baño que hay junto a la puerta y déjalas dentro al salir.' },
      ko: { t: '신발 벗어야 해요?', rom: 'sinbal beoseoya haeyo?', nota: 'En Corea se quitan siempre; normalmente te ofrecerán zapatillas de casa.' },
      zh: { t: '我要脱鞋吗？', rom: 'wǒ yào tuōxié ma?', nota: 'En muchas casas chinas también es la costumbre: el anfitrión suele ofrecerte 拖鞋 (tuōxié, zapatillas de casa) nada más entrar.' }
    },
    {
      id: 'te-ayudo-con-algo', nivel: 1,
      es: { t: '¿Te ayudo con algo?', alt: [{ t: '¿Le ayudo con algo?', reg: 'cortes' }] },
      en: { t: 'Can I help you with anything?', alt: [{ t: 'Do you need a hand?', reg: 'informal' }] },
      fr: { t: 'Je peux t\'aider ?', alt: [{ t: 'Je peux vous aider ?', reg: 'cortes' }, { t: 'Tu veux un coup de main ?', reg: 'informal', nota: '¿Quieres una mano?' }] },
      it: { t: 'Posso aiutarti?', alt: [{ t: 'Ti serve una mano?', reg: 'informal' }] },
      de: { t: 'Kann ich dir helfen?', alt: [{ t: 'Brauchst du Hilfe?', reg: 'informal' }] },
      ja: { t: '何か手伝いましょうか', lec: 'なにかてつだいましょうか', rom: 'nanika tetsudaimashō ka', nota: 'El anfitrión japonés probablemente dirá que no; ofrecerse una vez es la cortesía, insistir mucho incomoda.' },
      ko: { t: '도와드릴까요?', rom: 'dowadeurilkkayo?', nota: 'El -드리- honorífico marca respeto hacia el anfitrión: es la forma correcta en casa ajena.' },
      zh: { t: '需要我帮忙吗？', rom: 'xūyào wǒ bāngmáng ma?', alt: [{ t: '我来帮忙吧', rom: 'wǒ lái bāngmáng ba', nota: 'Ofreciéndote directamente: déjame ayudar.' }] }
    },
    {
      id: 'estaba-todo-buenissimo', nivel: 1,
      es: 'Estaba todo buenísimo',
      en: 'Everything was delicious',
      fr: 'Tout était délicieux',
      it: 'Era tutto buonissimo',
      de: 'Es war alles sehr lecker',
      ja: { t: '全部とてもおいしかったです', lec: 'ぜんぶとてもおいしかったです', rom: 'zenbu totemo oishikatta desu', nota: 'El cumplido se dice en pasado. Y al terminar de comer no faltes al ritual: ごちそうさまでした (gochisōsama deshita), «gracias por el festín».' },
      ko: { t: '다 너무 맛있었어요', rom: 'da neomu masisseosseoyo', nota: 'Al terminar de comer en casa ajena se dice 잘 먹었습니다 (jal meogeotseumnida, «he comido bien»): es el agradecimiento ritual.' },
      zh: { t: '菜都非常好吃', rom: 'cài dōu fēicháng hǎochī', lit: 'los platos todos muy ricos', nota: 'Halagar los platos es el cumplido de rigor; si sabes quién ha cocinado: 你做的菜真好吃 (lo que has cocinado está riquísimo).' }
    },
    {
      id: 'me-lo-he-pasado-muy-bien', nivel: 1,
      es: 'Me lo he pasado muy bien',
      en: { t: 'I\'ve had a great time', alt: [{ t: 'I had a really good time' }] },
      fr: 'J\'ai passé un très bon moment',
      it: { t: 'Mi sono divertito tantissimo', alt: [{ t: 'Mi sono divertita tantissimo', nota: 'si lo dice una mujer' }] },
      de: { t: 'Es war sehr schön bei euch', nota: 'Lo natural al despedirse.', alt: [{ t: 'Ich habe mich sehr gut amüsiert' }] },
      ja: { t: 'とても楽しかったです', lec: 'とてもたのしかったです', rom: 'totemo tanoshikatta desu' },
      ko: { t: '정말 즐거웠어요', rom: 'jeongmal jeulgeowosseoyo' },
      zh: { t: '我今天过得很开心', rom: 'wǒ jīntiān guòde hěn kāixīn' }
    },
    {
      id: 'te-he-traido-esto', nivel: 2, sentido: 'un detalle',
      es: 'Te he traído esto',
      en: { t: 'I brought you this', alt: [{ t: 'I\'ve brought you a little something', nota: 'La fórmula natural al entregar el detalle.' }] },
      fr: { t: 'Je vous ai apporté un petit quelque chose', alt: [{ t: 'Je t\'ai apporté un petit quelque chose', reg: 'informal' }] },
      it: 'Ti ho portato una cosetta',
      de: { t: 'Ich habe dir etwas mitgebracht', alt: [{ t: 'Das ist für dich' }] },
      ja: { t: 'これ、つまらないものですが…', rom: 'kore, tsumaranai mono desu ga…', lit: 'esto es una cosa sin valor, pero…', nota: 'La frase ritual al entregar el omiyage o el regalo: por modestia se dice que es «una tontería» aunque sea estupendo. Hoy a algunos les suena anticuada; también se oye ほんの気持ちですが (hon no kimochi desu ga, «es solo un detalle»).' },
      ko: { t: '이거 선물이에요', rom: 'igeo seonmurieyo', lit: 'esto es un regalo', alt: [{ t: '별거 아니지만…', rom: 'byeolgeo anijiman…', nota: '«No es gran cosa, pero…»: la modestia también es ritual en Corea.' }] },
      zh: { t: '这是我的一点心意', rom: 'zhè shì wǒ de yìdiǎn xīnyì', lit: 'esto es un poquito de mi sentimiento', nota: 'La fórmula ritual al entregar el regalo. El anfitrión puede rehusar una o dos veces por cortesía antes de aceptar: insiste suavemente.' }
    },
    {
      id: 'que-casa-mas-bonita', nivel: 2,
      es: '¡Qué casa más bonita!',
      en: 'You have a lovely home',
      fr: { t: 'Quelle jolie maison !', alt: [{ t: 'Vous avez une très belle maison' }] },
      it: 'Che bella casa!',
      de: 'Was für ein schönes Zuhause!',
      ja: { t: '素敵なおうちですね', lec: 'すてきなおうちですね', rom: 'suteki na ouchi desu ne', nota: 'El cumplido se recibe con modestia («qué va, es pequeña y vieja»): no significa que no les agrade.' },
      ko: { t: '집이 정말 예뻐요', rom: 'jibi jeongmal yeppeoyo' },
      zh: { t: '你家真漂亮', rom: 'nǐ jiā zhēn piàoliang', nota: 'Espera el rechazo ritual: 哪里哪里 (nǎli nǎli, «¿dónde?, ¿dónde?») o un «qué va, está sin ordenar». Es cortesía, no desaire.' }
    },
    {
      id: 'puedo-usar-el-bano', nivel: 2,
      es: '¿Puedo usar el baño?',
      en: 'Can I use the bathroom?',
      fr: { t: 'Je peux aller aux toilettes ?', alt: [{ t: 'Je peux utiliser les toilettes ?' }] },
      it: 'Posso usare il bagno?',
      de: { t: 'Kann ich mal kurz die Toilette benutzen?', alt: [{ t: 'Wo ist die Toilette?' }] },
      ja: { t: 'お手洗いをお借りしてもいいですか', lec: 'おてあらいをおかりしてもいいですか', rom: 'otearai o okari shite mo ii desu ka', lit: '¿puedo tomar prestado el lavabo?', nota: 'お手洗い es la palabra fina para el baño. Recuerda las zapatillas de baño: se dejan dentro, siempre.' },
      ko: { t: '화장실 좀 써도 될까요?', rom: 'hwajangsil jom sseodo doelkkayo?', nota: 'En muchas casas coreanas la ducha no tiene plato ni mampara: todo el baño se moja y suele haber chanclas para entrar.' },
      zh: { t: '我可以用一下洗手间吗？', rom: 'wǒ kěyǐ yòng yíxià xǐshǒujiān ma?', nota: '洗手间 (literalmente «sala para lavarse las manos») es la palabra cortés para el baño.' }
    },
    {
      id: 'me-tengo-que-ir-ya', nivel: 2,
      es: 'Me tengo que ir ya',
      en: { t: 'I have to go now', alt: [{ t: 'I should get going', nota: 'La fórmula natural para empezar a despedirse.' }] },
      fr: { t: 'Il faut que j\'y aille', lit: 'hace falta que me vaya', alt: [{ t: 'Je dois y aller' }] },
      it: { t: 'Devo andare', alt: [{ t: 'Devo proprio andare', nota: 'El proprio suaviza: «me tengo que ir de verdad».' }] },
      de: { t: 'Ich muss jetzt leider los', alt: [{ t: 'Ich muss mich jetzt leider verabschieden', reg: 'cortes' }] },
      ja: { t: 'そろそろ失礼します', lec: 'そろそろしつれいします', rom: 'sorosoro shitsurei shimasu', lit: 'ya va siendo hora de ser descortés (irme)', nota: 'La fórmula ritual japonesa para anunciar la partida: elegante y esperada.' },
      ko: { t: '이제 가 봐야겠어요', rom: 'ije ga bwayagesseoyo', lit: 'ahora parece que tengo que irme', nota: 'La forma natural de arrancar la despedida; el anfitrión protestará («¡ya no!»), como en todas partes.' },
      zh: { t: '我得走了', rom: 'wǒ děi zǒu le', alt: [{ t: '时间不早了，我该走了', rom: 'shíjiān bù zǎo le, wǒ gāi zǒu le', nota: '«Ya es tarde, debo irme»: la fórmula cortés completa.' }] }
    },
    {
      id: 'gracias-por-todo', nivel: 2,
      es: 'Gracias por todo',
      en: 'Thank you for everything',
      fr: 'Merci pour tout',
      it: 'Grazie di tutto',
      de: 'Vielen Dank für alles',
      ja: { t: 'お邪魔しました', lec: 'おじゃましました', rom: 'ojama shimashita', aprox: true, lit: 'he sido una molestia', nota: 'La frase ritual al salir de una casa japonesa: la modestia es la cortesía. También vale いろいろありがとうございました (gracias por todo).' },
      ko: { t: '오늘 정말 감사했어요', rom: 'oneul jeongmal gamsahaesseoyo', lit: 'hoy de verdad gracias', alt: [{ t: '잘 먹고 갑니다', rom: 'jal meokgo gamnida', nota: '«He comido bien y me voy»: la fórmula ritual tras comer en casa ajena.' }] },
      zh: { t: '谢谢你们的招待', rom: 'xièxie nǐmen de zhāodài', lit: 'gracias por vuestra hospitalidad' }
    },
    {
      id: 'la-proxima-en-mi-casa', nivel: 2,
      es: 'La próxima en mi casa',
      en: 'Next time at my place',
      fr: 'La prochaine fois, c\'est chez moi !',
      it: { t: 'La prossima volta da me', alt: [{ t: 'La prossima volta a casa mia' }] },
      de: 'Nächstes Mal bei mir!',
      ja: { t: '次はうちで', lec: 'つぎはうちで', rom: 'tsugi wa uchi de', lit: 'la próxima, en casa', nota: 'En Japón invitar a casa es menos habitual —las casas son pequeñas y se queda fuera—, así que la oferta tiene más peso del que parece.' },
      ko: { t: '다음엔 우리 집에서', rom: 'daeumen uri jibeseo', lit: 'la próxima, en nuestra casa', nota: '우리 («nuestro») se usa aunque vivas solo: es la forma coreana de decir «mi casa», «mi familia».' },
      zh: { t: '下次在我家吧', rom: 'xiàcì zài wǒ jiā ba', lit: 'la próxima vez en mi casa, ¿vale?' }
    },
    {
      id: 'me-ensenas-la-casa', nivel: 2,
      es: '¿Me enseñas la casa?',
      en: { t: 'Can you show me around the house?', alt: [{ t: 'Mind showing me around?', reg: 'informal' }] },
      fr: { t: 'Tu me fais visiter ?', alt: [{ t: 'Vous me faites visiter ?', reg: 'cortes' }] },
      it: 'Mi fai vedere la casa?',
      de: 'Zeigst du mir die Wohnung?',
      ja: { t: 'おうちを見せてもらえますか', lec: 'おうちをみせてもらえますか', rom: 'ouchi o misete moraemasu ka', nota: 'Petición atrevida en Japón: muchas casas solo se enseñan a medias y no pasa nada.' },
      ko: { t: '집 좀 보여 주시겠어요?', rom: 'jip jom boyeo jusigesseoyo?' },
      zh: { t: '能带我参观一下你家吗？', rom: 'néng dài wǒ cānguān yíxià nǐ jiā ma?', nota: '参观 (cānguān, «visitar») es el mismo verbo que para museos o fábricas.' }
    }
  ]
});
