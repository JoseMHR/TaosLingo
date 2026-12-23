/* Frases · Pedir y dar consejos (A2) */
LINGO.tema('consejos', {
  claves: {
    en: 'should es el consejo de cada día; If I were you, I\'d… el más personal. Y advice es incontable: some advice, nunca ✗ an advice.',
    fr: 'El consejo va en condicional: vous devriez…, à votre place, je…; conseiller es a la vez aconsejar y recomendar.',
    it: 'Se fossi in te (lit. «si yo fuera en ti») es el «yo que tú» italiano: congiuntivo + condizionale, se fossi in te, prenoterei.',
    de: 'sollten en Konjunktiv (Sie sollten) es el consejo neutro; doch suaviza el imperativo hasta volverlo sugerencia: Fragen Sie doch…',
    ja: 'El consejo se da como «es mejor que…» (〜たほうがいい, con el verbo en pasado) y casi siempre con よ o ね para que no suene a orden.',
    ko: 'Se aconseja con «sería bueno…» (-는 게 좋겠어요) y se recomienda con 꼭 + -아/어 보세요 («pruébelo sin falta»).',
    zh: '最好 («lo mejor es») es el consejo amable; 应该 («debe») suena más a obligación.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'que-me-recomienda-para', tipo: 'patron', nivel: 1, grupo: 'Pedir consejo', ver: ['que-recomienda', 'que-me-recomienda-ver'],
      es: { t: '¿Qué me recomienda para ___?', reg: 'cortes', alt: [{ t: '¿Qué me recomiendas para ___?', reg: 'informal' }] },
      en: 'What would you recommend for ___?',
      fr: { t: 'Qu\'est-ce que vous me conseillez pour ___ ?', reg: 'cortes', alt: [{ t: 'Qu\'est-ce que tu me conseilles pour ___ ?', reg: 'informal' }] },
      it: { t: 'Cosa mi consiglia per ___?', reg: 'cortes', alt: [{ t: 'Cosa mi consigli per ___?', reg: 'informal' }] },
      de: { t: 'Was können Sie mir ___ empfehlen?', reg: 'cortes', nota: 'El hueco lleva su preposición: für eine Woche, gegen Rückenschmerzen, zum Sprachenlernen.', alt: [{ t: 'Was kannst du mir ___ empfehlen?', reg: 'informal' }] },
      ja: { t: '___には何がおすすめですか', lec: '___にはなにがおすすめですか', rom: '___ ni wa nani ga osusume desu ka', lit: 'para ___, ¿qué es lo recomendable?' },
      ko: { t: '___에 뭐가 좋을까요?', rom: '___e mwoga joeulkkayo?', lit: '¿qué sería bueno para ___?' },
      zh: { t: '___有什么好办法吗？', rom: '___ yǒu shénme hǎo bànfǎ ma?', lit: 'para ___, ¿hay algún buen método?', nota: 'Para elegir un producto o un sitio: 有什么推荐的吗？' },
      ejemplos: [
        {
          es: '¿Qué me recomienda para aprender idiomas?', en: 'What would you recommend for learning languages?', fr: 'Qu\'est-ce que vous me conseillez pour apprendre une langue ?', it: 'Cosa mi consiglia per imparare una lingua?', de: 'Was können Sie mir zum Sprachenlernen empfehlen?',
          ja: { t: '語学の勉強には何がおすすめですか', lec: 'ごがくのべんきょうにはなにがおすすめですか', rom: 'gogaku no benkyō ni wa nani ga osusume desu ka' }, ko: { t: '외국어 공부에 뭐가 좋을까요?', rom: 'oegugeo gongbue mwoga joeulkkayo?' }, zh: { t: '学外语有什么好办法吗？', rom: 'xué wàiyǔ yǒu shénme hǎo bànfǎ ma?' }
        }
      ]
    },
    {
      id: 'que-me-aconseja', nivel: 1, grupo: 'Pedir consejo', sentido: 'ante un problema o una decisión',
      es: { t: '¿Qué me aconseja?', reg: 'cortes', alt: [{ t: '¿Qué me aconsejas?', reg: 'informal' }] },
      en: { t: 'What would you advise me to do?', alt: [{ t: 'What do you think I should do?' }] },
      fr: { t: 'Qu\'est-ce que vous me conseillez ?', reg: 'cortes', alt: [{ t: 'Qu\'est-ce que tu me conseilles ?', reg: 'informal' }] },
      it: { t: 'Cosa mi consiglia di fare?', reg: 'cortes', alt: [{ t: 'Cosa mi consigli di fare?', reg: 'informal' }] },
      de: { t: 'Was raten Sie mir?', reg: 'cortes', alt: [{ t: 'Was rätst du mir?', reg: 'informal' }] },
      ja: { t: 'どうしたらいいと思いますか', lec: 'どうしたらいいとおもいますか', rom: 'dō shitara ii to omoimasu ka', lit: '¿qué cree que estaría bien hacer?' },
      ko: { t: '어떻게 하면 좋을까요?', rom: 'eotteoke hamyeon joeulkkayo?', lit: '¿qué sería bueno hacer?' },
      zh: { t: '您有什么建议吗？', rom: 'nín yǒu shénme jiànyì ma?', reg: 'cortes', lit: '¿tiene alguna sugerencia?', alt: [{ t: '你说我该怎么办？', rom: 'nǐ shuō wǒ gāi zěnme bàn?', reg: 'informal', lit: '¿tú qué dices que haga?' }] }
    },
    {
      id: 'que-haria-en-mi-lugar', nivel: 2, grupo: 'Pedir consejo',
      nota: 'Todos lo preguntan en condicional o con «si fuera usted»: es la forma natural de pedir un consejo personal.',
      es: { t: '¿Usted qué haría en mi lugar?', reg: 'cortes', alt: [{ t: '¿Tú qué harías en mi lugar?', reg: 'informal' }] },
      en: { t: 'What would you do if you were me?', alt: [{ t: 'What would you do in my shoes?', reg: 'informal', lit: '¿qué harías en mis zapatos?' }] },
      fr: { t: 'Vous feriez quoi, à ma place ?', reg: 'cortes', alt: [{ t: 'Tu ferais quoi, à ma place ?', reg: 'informal' }] },
      it: { t: 'Lei cosa farebbe al posto mio?', reg: 'cortes', alt: [{ t: 'Tu cosa faresti al posto mio?', reg: 'informal' }] },
      de: { t: 'Was würden Sie an meiner Stelle machen?', reg: 'cortes', alt: [{ t: 'Was würdest du an meiner Stelle machen?', reg: 'informal' }] },
      ja: { t: 'もし私の立場だったら、どうしますか', lec: 'もしわたしのたちばだったら、どうしますか', rom: 'moshi watashi no tachiba dattara, dō shimasu ka', lit: 'si estuviera en mi posición, ¿qué haría?' },
      ko: { t: '제 입장이라면 어떻게 하시겠어요?', rom: 'je ipjangiramyeon eotteoke hasigesseoyo?', lit: 'si estuviera en mi lugar, ¿qué haría?' },
      zh: { t: '如果您是我，您会怎么做？', rom: 'rúguǒ nín shì wǒ, nín huì zěnme zuò?', reg: 'cortes', alt: [{ t: '换作是你，你会怎么做？', rom: 'huànzuò shì nǐ, nǐ huì zěnme zuò?', reg: 'informal' }] }
    },
    {
      id: 'gracias-por-el-consejo', nivel: 2, grupo: 'Pedir consejo',
      es: 'Gracias por el consejo',
      en: { t: 'Thanks for the advice', nota: 'advice es incontable: un consejo = a piece of advice.', alt: [{ t: 'Thanks for the tip', nota: 'Para un consejo práctico.' }] },
      fr: 'Merci du conseil',
      it: 'Grazie del consiglio',
      de: { t: 'Danke für den Tipp', alt: [{ t: 'Danke für den Rat', nota: 'Más serio: un consejo sobre un problema.' }] },
      ja: { t: 'アドバイスありがとうございます', rom: 'adobaisu arigatō gozaimasu' },
      ko: { t: '조언 감사합니다', rom: 'joeon gamsahamnida', reg: 'cortes', alt: [{ t: '조언 고마워', rom: 'joeon gomawo', reg: 'informal' }] },
      zh: { t: '谢谢您的建议', rom: 'xièxie nín de jiànyì', reg: 'cortes', alt: [{ t: '谢谢你的建议', rom: 'xièxie nǐ de jiànyì', reg: 'neutro' }] }
    },
    {
      id: 'deberias', tipo: 'patron', nivel: 1, grupo: 'Dar consejo',
      nota: 'El consejo va en condicional en es, fr, it y de (debería, devriez, dovrebbe, sollten); ja y ko dicen «es mejor ___».',
      es: { t: 'Debería ___', reg: 'cortes', nota: 'Con usted coincide con «yo debería»: el contexto lo aclara.', alt: [{ t: 'Deberías ___', reg: 'informal' }] },
      en: 'You should ___',
      fr: { t: 'Vous devriez ___', reg: 'cortes', alt: [{ t: 'Tu devrais ___', reg: 'informal' }] },
      it: { t: 'Dovrebbe ___', reg: 'cortes', alt: [{ t: 'Dovresti ___', reg: 'informal' }] },
      de: { t: 'Sie sollten ___', reg: 'cortes', nota: 'El infinitivo va al final: Sie sollten zum Arzt gehen.', alt: [{ t: 'Du solltest ___', reg: 'informal' }] },
      ja: { t: '___ほうがいいですよ', rom: '___ hō ga ii desu yo', lit: 'es mejor ___', nota: 'El verbo va en pasado: 行ったほうがいい («mejor que vaya»).', alt: [{ t: '___ほうがいいよ', rom: '___ hō ga ii yo', reg: 'informal' }] },
      ko: { t: '___는 게 좋겠어요', rom: '___neun ge jokesseoyo', lit: 'sería bueno ___', alt: [{ t: '___는 게 좋겠어', rom: '___neun ge jokesseo', reg: 'informal' }] },
      zh: { t: '您最好___', rom: 'nín zuìhǎo ___', reg: 'cortes', lit: 'lo mejor es que usted ___', alt: [{ t: '你应该___', rom: 'nǐ yīnggāi ___', reg: 'neutro', nota: '应该 = debería: más directo.' }] },
      ejemplos: [
        {
          es: 'Debería ir al médico', en: 'You should see a doctor', fr: 'Vous devriez aller chez le médecin', it: 'Dovrebbe andare dal medico', de: 'Sie sollten zum Arzt gehen',
          ja: { t: '病院に行ったほうがいいですよ', lec: 'びょういんにいったほうがいいですよ', rom: 'byōin ni itta hō ga ii desu yo' }, ko: { t: '병원에 가 보는 게 좋겠어요', rom: 'byeongwone ga boneun ge jokesseoyo' }, zh: { t: '您最好去看医生', rom: 'nín zuìhǎo qù kàn yīshēng' }
        },
        {
          es: 'Deberías descansar un poco', en: 'You should get some rest', fr: 'Tu devrais te reposer un peu', it: 'Dovresti riposarti un po\'', de: 'Du solltest dich ein bisschen ausruhen',
          ja: { t: '少し休んだほうがいいよ', lec: 'すこしやすんだほうがいいよ', rom: 'sukoshi yasunda hō ga ii yo' }, ko: { t: '좀 쉬는 게 좋겠어', rom: 'jom swineun ge jokesseo' }, zh: { t: '你应该休息一下', rom: 'nǐ yīnggāi xiūxi yíxià' }
        }
      ]
    },
    {
      id: 'yo-que-tu', tipo: 'patron', nivel: 1, grupo: 'Dar consejo',
      nota: 'Lo que sigue va en condicional: yo que tú, reservaría. ja y ko dicen «si fuera yo…»; zh, «si yo fuera usted».',
      es: { t: 'Yo que usted, ___', reg: 'cortes', alt: [{ t: 'Yo que tú, ___', reg: 'informal' }] },
      en: { t: 'If I were you, I\'d ___', nota: 'Se dice were, aunque oirás también If I was you.' },
      fr: { t: 'À votre place, je ___', reg: 'cortes', nota: 'El verbo en condicional: je réserverais.', alt: [{ t: 'À ta place, je ___', reg: 'informal' }] },
      it: { t: 'Al posto suo, ___', reg: 'cortes', nota: 'El verbo en condicional: prenoterei.', alt: [{ t: 'Se fossi in te, ___', reg: 'informal', lit: 'si yo fuera en ti' }] },
      de: { t: 'An Ihrer Stelle würde ich ___', reg: 'cortes', nota: 'El infinitivo va al final: …würde ich früh buchen.', alt: [{ t: 'An deiner Stelle würde ich ___', reg: 'informal' }, { t: 'Ich würde ___', nota: 'Más corto y muy frecuente.' }] },
      ja: { t: '私なら___ますね', lec: 'わたしなら___ますね', rom: 'watashi nara ___masu ne', lit: 'si fuera yo, ___' },
      ko: { t: '저라면 ___ 것 같아요', rom: 'jeoramyeon ___ geot gatayo', lit: 'si fuera yo, creo que ___', nota: 'El verbo en -(으)ㄹ: 예약할 것 같아요.' },
      zh: { t: '如果我是您，我会___', rom: 'rúguǒ wǒ shì nín, wǒ huì ___', reg: 'cortes', alt: [{ t: '要是我，我就___', rom: 'yàoshi wǒ, wǒ jiù ___', reg: 'informal' }] },
      ejemplos: [
        {
          es: 'Yo que usted, reservaría con antelación', en: 'If I were you, I\'d book in advance', fr: 'À votre place, je réserverais à l\'avance', it: 'Al posto suo, prenoterei in anticipo', de: 'An Ihrer Stelle würde ich rechtzeitig buchen',
          ja: { t: '私なら早めに予約しますね', lec: 'わたしならはやめによやくしますね', rom: 'watashi nara hayame ni yoyaku shimasu ne' }, ko: { t: '저라면 미리 예약할 것 같아요', rom: 'jeoramyeon miri yeyakal geot gatayo' }, zh: { t: '如果我是您，我会提前预订', rom: 'rúguǒ wǒ shì nín, wǒ huì tíqián yùdìng' }
        }
      ]
    },
    {
      id: 'por-que-no-sugerencia', tipo: 'patron', nivel: 2, grupo: 'Dar consejo', sentido: 'sugerir algo',
      nota: 'Una sugerencia en forma de pregunta suena menos impositiva que «debería».',
      es: '¿Por qué no ___?',
      en: 'Why don\'t you ___?',
      fr: { t: 'Pourquoi ne pas ___ ?', nota: 'Con infinitivo: vale para tú y para usted.' },
      it: { t: 'Perché non ___?', nota: 'Con Lei: perché non chiede…; con tu: perché non chiedi…' },
      de: { t: 'Warum ___ Sie nicht ___?', reg: 'cortes', nota: 'Igual de natural con doch: Fragen Sie doch an der Rezeption.', alt: [{ t: 'Warum ___ du nicht ___?', reg: 'informal' }] },
      ja: { t: '___てみたらどうですか', rom: '___te mitara dō desu ka', lit: '¿y si prueba a ___?', alt: [{ t: '___てみたら？', rom: '___te mitara?', reg: 'informal' }] },
      ko: { t: '___ 보는 게 어때요?', rom: '___ boneun ge eottaeyo?', lit: '¿qué tal probar a ___?' },
      zh: { t: '您不如___', rom: 'nín bùrú ___', lit: 'más vale que usted ___', alt: [{ t: '要不你___吧', rom: 'yàobù nǐ ___ ba', reg: 'informal' }] },
      ejemplos: [
        {
          es: '¿Por qué no pregunta en recepción?', en: 'Why don\'t you ask at the front desk?', fr: 'Pourquoi ne pas demander à la réception ?', it: 'Perché non chiede alla reception?', de: 'Warum fragen Sie nicht an der Rezeption?',
          ja: { t: 'フロントで聞いてみたらどうですか', lec: 'フロントできいてみたらどうですか', rom: 'furonto de kiite mitara dō desu ka' }, ko: { t: '프런트에 물어보는 게 어때요?', rom: 'peureonteue mureoboneun ge eottaeyo?' }, zh: { t: '您不如去前台问问', rom: 'nín bùrú qù qiántái wènwen' }
        }
      ]
    },
    {
      id: 'lo-mejor-es', tipo: 'patron', nivel: 2, grupo: 'Dar consejo',
      es: 'Lo mejor es ___',
      en: 'The best thing is to ___',
      fr: 'Le mieux, c\'est de ___',
      it: 'La cosa migliore è ___',
      de: { t: 'Am besten ___', nota: 'El verbo va justo detrás: Am besten geht man früh hin.' },
      ja: { t: '___のが一番いいです', lec: '___のがいちばんいいです', rom: '___ no ga ichiban ii desu' },
      ko: { t: '___는 게 제일 좋아요', rom: '___neun ge jeil joayo' },
      zh: { t: '最好是___', rom: 'zuìhǎo shì ___' },
      ejemplos: [
        {
          es: 'Lo mejor es ir temprano por la mañana', en: 'The best thing is to go early in the morning', fr: 'Le mieux, c\'est d\'y aller tôt le matin', it: 'La cosa migliore è andarci la mattina presto', de: 'Am besten geht man morgens früh hin',
          ja: { t: '朝早く行くのが一番いいです', lec: 'あさはやくいくのがいちばんいいです', rom: 'asa hayaku iku no ga ichiban ii desu' }, ko: { t: '아침 일찍 가는 게 제일 좋아요', rom: 'achim iljjik ganeun ge jeil joayo' }, zh: { t: '最好是早上早点儿去', rom: 'zuìhǎo shì zǎoshang zǎo diǎnr qù' }
        }
      ]
    },
    {
      id: 'no-te-lo-pierdas', nivel: 1, grupo: 'Recomendar o desaconsejar',
      nota: 'ja y ko no dicen «no te lo pierdas», sino «ve sin falta» (ぜひ, 꼭).',
      es: { t: 'No se lo pierda', reg: 'cortes', alt: [{ t: 'No te lo pierdas', reg: 'informal' }] },
      en: { t: 'Don\'t miss it!', nota: 'Ojo: You can\'t miss it significa «no tiene pérdida» (es fácil de encontrar).' },
      fr: { t: 'À ne pas manquer !', lit: '¡para no perderse!', alt: [{ t: 'Ne le rate pas !', reg: 'informal' }] },
      it: { t: 'Da non perdere!', alt: [{ t: 'Non perdertelo!', reg: 'informal' }] },
      de: { t: 'Das sollten Sie sich nicht entgehen lassen', reg: 'cortes', lit: 'no debería dejar que se le escape', alt: [{ t: 'Das musst du unbedingt sehen!', reg: 'informal', lit: '¡tienes que verlo sin falta!' }] },
      ja: { t: 'ぜひ行ってみてください', lec: 'ぜひいってみてください', rom: 'zehi itte mite kudasai', lit: 'vaya a verlo sin falta', alt: [{ t: '絶対行ったほうがいいよ', lec: 'ぜったいいったほうがいいよ', rom: 'zettai itta hō ga ii yo', reg: 'informal' }] },
      ko: { t: '꼭 가 보세요', rom: 'kkok ga boseyo', lit: 'vaya a verlo sin falta', alt: [{ t: '꼭 가 봐', rom: 'kkok ga bwa', reg: 'informal' }] },
      zh: { t: '千万别错过！', rom: 'qiānwàn bié cuòguò!', lit: '¡no te lo pierdas de ninguna manera!', alt: [{ t: '一定要去看看！', rom: 'yídìng yào qù kànkan!', lit: '¡tienes que ir a verlo!' }] }
    },
    {
      id: 'mejor-no', nivel: 1, grupo: 'Recomendar o desaconsejar', sentido: 'desaconsejar algo',
      es: 'Mejor no',
      en: { t: 'I wouldn\'t', lit: 'yo no lo haría', alt: [{ t: 'Better not', reg: 'informal' }] },
      fr: { t: 'Mieux vaut éviter', lit: 'mejor evitarlo', alt: [{ t: 'Il vaut mieux pas', reg: 'informal' }] },
      it: 'Meglio di no',
      de: 'Lieber nicht',
      ja: { t: 'やめたほうがいいですよ', rom: 'yameta hō ga ii desu yo', lit: 'mejor que lo deje' },
      ko: { t: '안 하는 게 좋을 것 같아요', rom: 'an haneun ge joeul geot gatayo', lit: 'creo que es mejor no hacerlo' },
      zh: { t: '还是别了吧', rom: 'háishi bié le ba', lit: 'mejor no, ¿eh?' }
    },
    {
      id: 'merece-mucho-la-pena', nivel: 2, grupo: 'Recomendar o desaconsejar', ver: ['merece-la-pena'],
      nota: 'ja y ko dicen qué es lo que merece la pena: ir (行く価値, 가 볼 만해요), ver, probar…',
      es: { t: 'Merece mucho la pena', alt: [{ t: 'Vale mucho la pena', zona: 'Latinoamérica' }] },
      en: 'It\'s really worth it',
      fr: 'Ça vaut vraiment le coup',
      it: 'Ne vale davvero la pena',
      de: 'Es lohnt sich wirklich',
      ja: { t: '本当に行く価値がありますよ', lec: 'ほんとうにいくかちがありますよ', rom: 'hontō ni iku kachi ga arimasu yo', lit: 'de verdad tiene valor ir' },
      ko: { t: '정말 가 볼 만해요', rom: 'jeongmal ga bol manhaeyo', lit: 'de verdad merece ir a verlo' },
      zh: { t: '真的很值得', rom: 'zhēn de hěn zhíde' }
    },
    { ref: 'merece-la-pena', grupo: 'Recomendar o desaconsejar' },
    {
      id: 'no-te-lo-recomiendo', nivel: 2, grupo: 'Recomendar o desaconsejar',
      nota: 'Desaconsejar dando la razón suena útil, no negativo; en ja y ko se suaviza con «no mucho» (あまり, 별로).',
      es: { t: 'No se lo recomiendo: es caro y hay mucha gente', reg: 'cortes', alt: [{ t: 'No te lo recomiendo: es caro y hay mucha gente', reg: 'informal' }] },
      en: 'I wouldn\'t recommend it: it\'s expensive and really crowded',
      fr: { t: 'Je ne vous le conseille pas : c\'est cher et il y a beaucoup de monde', reg: 'cortes', alt: [{ t: 'Je ne te le conseille pas : c\'est cher et il y a beaucoup de monde', reg: 'informal' }] },
      it: { t: 'Non glielo consiglio: è caro e c\'è troppa gente', reg: 'cortes', nota: 'glielo = se lo (a usted).', alt: [{ t: 'Non te lo consiglio: è caro e c\'è troppa gente', reg: 'informal' }] },
      de: { t: 'Das würde ich Ihnen nicht empfehlen: Es ist teuer und sehr voll', reg: 'cortes', alt: [{ t: 'Das würde ich dir nicht empfehlen: Es ist teuer und total überfüllt', reg: 'informal' }] },
      ja: { t: 'あまりおすすめしません。高いし、人も多いですから', lec: 'あまりおすすめしません。たかいし、ひともおおいですから', rom: 'amari osusume shimasen. takai shi, hito mo ōi desu kara', nota: 'し enlaza razones: «es caro, y además…».' },
      ko: { t: '별로 추천 안 해요. 비싸고 사람도 많아요', rom: 'byeollo chucheon an haeyo. bissago saramdo manayo' },
      zh: { t: '我不太推荐，又贵，人又多', rom: 'wǒ bú tài tuījiàn, yòu guì, rén yòu duō', nota: '又…又… = «a la vez… y…»; aquí el segundo 又 va tras su sujeto (人).' }
    }
  ]
});
