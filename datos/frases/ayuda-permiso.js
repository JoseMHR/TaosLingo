/* Frases · Pedir ayuda y pedir permiso */
LINGO.tema('ayuda-permiso', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    ja: 'Pedir permiso es EL patrón 〜てもいいですか ("¿si hago X, está bien?"): 座ってもいいですか, 入ってもいいですか… El verbo va en forma て.',
    ko: 'El patrón del permiso es 〜아/어도 돼요? ("¿si hago X, se puede?"): 앉아도 돼요?, 먹어 봐도 돼요?…',
    zh: 'El permiso se pide con 可以…吗 o 能…吗: el verbo va tal cual, sin infinitivo ni cambios.',
    fr: 'El francés cotidiano pregunta con el indicativo y la entonación (je peux…?); la inversión (puis-je…?) es correcta pero muy formal.'
  },
  items: [
    {
      id: 'donde-esta-el-bano', nivel: 1,
      es: { t: '¿Dónde está el baño?', alt: [{ t: '¿Dónde está el servicio?' }] },
      en: { t: 'Where\'s the restroom?', nota: 'Restroom es la palabra fina en EE. UU.; bathroom vale en casas y entre conocidos.', alt: [{ t: 'Where\'s the bathroom?' }] },
      fr: { t: 'Où sont les toilettes ?', nota: 'Siempre en plural; la salle de bains es el cuarto de baño de una casa, con bañera.' },
      it: { t: 'Scusi, dov\'è il bagno?', alt: [{ t: 'Dov\'è il bagno?' }] },
      de: { t: 'Wo ist die Toilette?', alt: [{ t: 'Wo sind die Toiletten?' }] },
      ja: { t: 'トイレはどこですか', rom: 'toire wa doko desu ka', alt: [{ t: 'お手洗いはどこですか', lec: 'おてあらいはどこですか', rom: 'otearai wa doko desu ka', nota: 'Más elegante: lit. "lavarse las manos".' }] },
      ko: { t: '화장실이 어디예요?', rom: 'hwajangsiri eodiyeyo?', lit: '¿el lavabo dónde es?', nota: '화장실 es lit. "cuarto de maquillaje": los eufemismos para el baño son universales.' },
      zh: { t: '洗手间在哪里？', rom: 'xǐshǒujiān zài nǎlǐ?', lit: '¿el cuarto de lavarse las manos dónde está?', alt: [{ t: '厕所在哪儿？', rom: 'cèsuǒ zài nǎr?', nota: 'Más directo; entre conocidos.' }] }
    },
    {
      id: 'me-puede-ayudar', nivel: 1,
      es: '¿Me puede ayudar, por favor?',
      en: { t: 'Can you help me, please?', alt: [{ t: 'Could you help me, please?', nota: 'Un punto más cortés.' }] },
      fr: { t: 'Vous pouvez m\'aider, s\'il vous plaît ?', alt: [{ t: 'Pouvez-vous m\'aider ?', reg: 'cortes', nota: 'La inversión: más formal.' }] },
      it: 'Mi può aiutare, per favore?',
      de: 'Können Sie mir bitte helfen?',
      ja: { t: '手伝ってもらえますか', lec: 'てつだってもらえますか', rom: 'tetsudatte moraemasu ka', lit: '¿puedo recibir su ayuda?', alt: [{ t: '助けてください', lec: 'たすけてください', rom: 'tasukete kudasai', nota: '¡Socorro!: para urgencias de verdad.' }] },
      ko: { t: '도와주시겠어요?', rom: 'dowajusigesseoyo?', lit: '¿me ayudaría?', alt: [{ t: '도와주세요', rom: 'dowajuseyo', nota: 'Más directo: "ayúdeme".' }] },
      zh: { t: '你能帮我一下吗？', rom: 'nǐ néng bāng wǒ yíxià ma?', nota: '一下 ("un poco") suaviza cualquier petición; 一 se pronuncia yí delante de cuarto tono.', alt: [{ t: '可以帮我个忙吗？', rom: 'kěyǐ bāng wǒ ge máng ma?', lit: '¿puedes ayudarme en un favor?' }] }
    },
    {
      id: 'esta-libre-este-asiento', nivel: 1,
      es: '¿Está libre este asiento?',
      en: { t: 'Is this seat free?', alt: [{ t: 'Is this seat taken?', nota: 'La pregunta al revés: también es la más habitual.' }] },
      fr: { t: 'C\'est libre ?', alt: [{ t: 'Cette place est libre ?' }] },
      it: { t: 'È libero questo posto?', alt: [{ t: 'È occupato?', nota: 'Preguntando por lo contrario.' }] },
      de: { t: 'Ist hier noch frei?', lit: '¿está aquí aún libre?', alt: [{ t: 'Ist der Platz frei?' }] },
      ja: { t: 'ここ空いてますか', lec: 'ここあいてますか', rom: 'koko aite masu ka', lit: '¿está vacío aquí?' },
      ko: { t: '이 자리 비어 있어요?', rom: 'i jari bieo isseoyo?', lit: '¿este asiento está vacío?', alt: [{ t: '여기 자리 있어요?', rom: 'yeogi jari isseoyo?', lit: '¿aquí hay sitio (de alguien)?', nota: 'Muy habitual: se pregunta si está ocupado.' }] },
      zh: { t: '这个座位有人吗？', rom: 'zhège zuòwèi yǒu rén ma?', lit: '¿este asiento tiene persona?', nota: 'En chino se pregunta por lo contrario: si está ocupado.' }
    },
    {
      id: 'puedo-sentarme-aqui', nivel: 1,
      es: '¿Puedo sentarme aquí?',
      en: { t: 'Can I sit here?', alt: [{ t: 'May I sit here?', reg: 'cortes' }] },
      fr: 'Je peux m\'asseoir ici ?',
      it: 'Posso sedermi qui?',
      de: { t: 'Kann ich mich hier hinsetzen?', alt: [{ t: 'Darf ich mich hier setzen?', nota: 'Dürfen es el verbo del permiso: más fino.' }] },
      ja: { t: 'ここに座ってもいいですか', lec: 'ここにすわってもいいですか', rom: 'koko ni suwatte mo ii desu ka', lit: '¿si me siento aquí, está bien?', nota: 'El patrón del permiso: verbo en て + mo ii desu ka.' },
      ko: { t: '여기 앉아도 돼요?', rom: 'yeogi anjado dwaeyo?', lit: '¿si me siento aquí, se puede?', nota: 'El patrón coreano del permiso: 〜아/어도 돼요?' },
      zh: { t: '我可以坐这里吗？', rom: 'wǒ kěyǐ zuò zhèlǐ ma?', lit: '¿puedo sentarme aquí?', nota: 'El patrón chino del permiso: 可以 + verbo + 吗.' }
    },
    {
      id: 'se-puede', nivel: 1,
      sentido: 'preguntar si algo está permitido',
      es: '¿Se puede ___?',
      en: { t: 'Is it OK to ___?', alt: [{ t: 'May I ___?', reg: 'cortes' }] },
      fr: { t: 'On peut ___ ?', lit: '¿uno puede?' },
      it: 'Si può ___?',
      de: { t: 'Kann man ___?', nota: 'El "se" impersonal español es man en alemán.' },
      ja: { t: '___てもいいですか', rom: '___te mo ii desu ka', nota: 'El verbo va en forma て: 写真を撮ってもいいですか (¿se puede hacer fotos?).' },
      ko: { t: '___아/어도 돼요?', rom: '___a/eodo dwaeyo?', nota: 'El verbo va en -아/어도: 사진 찍어도 돼요? (¿se pueden hacer fotos?); con 하다, 해도 돼요?' },
      zh: { t: '可以___吗？', rom: 'kěyǐ ___ ma?' }
    },
    {
      id: 'le-importa-si', nivel: 1,
      sentido: 'pedir permiso sin molestar',
      nota: 'Cuidado con la respuesta en inglés: "no" significa adelante y "yes" significa que sí molesta. Lo contrario de lo que esperarías.',
      es: '¿Le importa si ___?',
      en: { t: 'Do you mind if ___?', nota: 'Trampa: si responden "no, go ahead" es permiso; "yes" es negativa.' },
      fr: 'Ça vous dérange si ___ ?',
      it: 'Le dispiace se ___?',
      de: 'Stört es Sie, wenn ___?',
      ja: { t: '___てもかまいませんか', rom: '___te mo kamaimasen ka', lit: '¿si hago X, no le importa?', nota: 'Correcta pero algo rígida; en la vida real se usa la misma 〜てもいいですか de pedir permiso.' },
      ko: { t: '___아/어도 괜찮을까요?', rom: '___a/eodo gwaenchaneulkkayo?', lit: '¿estaría bien si hago X?', nota: 'La forma delicada de pedir permiso: 창문 열어도 괜찮을까요? (¿le importa si abro la ventana?). 〜아/어도 돼요? es más directa.' },
      zh: { t: '你介意我___吗？', rom: 'nǐ jièyì wǒ ___ ma?', lit: '¿te importa que yo X?', nota: 'Misma trampa que en inglés: 介意 es "importar/molestar".' }
    },
    {
      id: 'me-hace-un-favor', nivel: 1,
      es: '¿Me hace un favor?',
      en: 'Could you do me a favor?',
      fr: 'Pouvez-vous me rendre un service ?',
      it: 'Mi fa un favore?',
      de: 'Können Sie mir einen Gefallen tun?',
      ja: { t: 'ちょっとお願いがあるんですが', lec: 'ちょっとおねがいがあるんですが', rom: 'chotto onegai ga arun desu ga', lit: 'tengo una pequeña petición, pero…', nota: 'La frase queda en el aire a propósito: el interlocutor completa la cortesía.' },
      ko: { t: '부탁 하나 드려도 될까요?', rom: 'butak hana deuryeodo doelkkayo?', lit: '¿puedo hacerle una petición?', alt: [{ t: '부탁 좀 들어주세요', rom: 'butak jom deureojuseyo', lit: 'atienda una petición, por favor', nota: 'Más directa; 좀 ("un poco") suaviza, como el 一下 chino.' }] },
      zh: { t: '能帮我个忙吗？', rom: 'néng bāng wǒ ge máng ma?', lit: '¿puedes ayudarme un favor?', nota: '帮忙 es verbo + objeto separable: el objeto se parte y entran otras palabras (帮我个忙).' }
    },
    {
      id: 'puedo-entrar', nivel: 2,
      es: '¿Puedo entrar?',
      en: { t: 'Can I come in?', alt: [{ t: 'May I come in?', reg: 'cortes' }] },
      fr: 'Je peux entrer ?',
      it: 'Posso entrare?',
      de: { t: 'Kann ich hereinkommen?', alt: [{ t: 'Darf ich reinkommen?', nota: 'Con dürfen, el verbo del permiso; rein- es la forma hablada de herein-.' }] },
      ja: { t: '入ってもいいですか', lec: 'はいってもいいですか', rom: 'haitte mo ii desu ka', nota: 'Otra vez el patrón 〜てもいいですか: con él pides permiso para casi todo.' },
      ko: { t: '들어가도 돼요?', rom: 'deureogado dwaeyo?' },
      zh: { t: '我可以进来吗？', rom: 'wǒ kěyǐ jìnlái ma?' }
    },
    {
      id: 'puedo-probarlo', nivel: 2, sentido: 'comida, en una tienda o mercado',
      ver: ['puedo-probarmelo'],
      es: { t: '¿Puedo probarlo?', nota: 'Para ropa, ver la frase de la tienda en Compras.' },
      en: { t: 'Can I try it?', alt: [{ t: 'Can I have a taste?', nota: 'Específico de comida.' }] },
      fr: { t: 'Je peux goûter ?', nota: 'Goûter es probar comida; para ropa es essayer.', alt: [{ t: 'Je peux l\'essayer ?', nota: 'Para ropa.' }] },
      it: { t: 'Posso assaggiarlo?', nota: 'Assaggiare es probar comida; provare sirve para ambas.', alt: [{ t: 'Posso provarlo?' }] },
      de: { t: 'Kann ich mal probieren?', nota: 'El mal no significa "mal": es el suavizante universal de las peticiones alemanas. Para ropa: anprobieren.', alt: [{ t: 'Kann ich es kosten?', nota: 'Kosten es solo comida.' }] },
      ja: { t: '試食してもいいですか', lec: 'ししょくしてもいいですか', rom: 'shishoku shite mo ii desu ka', nota: '試食 es probar comida en la tienda: en supermercados y mercados es costumbre ofrecerlo.' },
      ko: { t: '먹어 봐도 돼요?', rom: 'meogeo bwado dwaeyo?', lit: '¿si como probando, se puede?', nota: '보다 detrás del verbo es "probar a": comer-probando, poner-probando.' },
      zh: { t: '我可以尝尝吗？', rom: 'wǒ kěyǐ chángchang ma?', nota: 'Los verbos duplicados (尝尝, 看看) suavizan: "probar un poquito".' }
    },
    {
      id: 'me-lo-puede-repetir', nivel: 2,
      es: '¿Me lo puede repetir?',
      en: { t: 'Can you say that again, please?', alt: [{ t: 'Can you repeat that?' }] },
      fr: 'Vous pouvez répéter, s\'il vous plaît ?',
      it: 'Me lo può ripetere, per favore?',
      de: 'Können Sie das bitte wiederholen?',
      ja: { t: 'もう一度言っていただけますか', lec: 'もういちどいっていただけますか', rom: 'mō ichido itte itadakemasu ka', lit: '¿puedo recibir que lo diga otra vez?', alt: [{ t: 'もう一度お願いします', lec: 'もういちどおねがいします', rom: 'mō ichido onegaishimasu', nota: 'La versión rápida: "otra vez, por favor".' }] },
      ko: { t: '다시 한번 말씀해 주세요', rom: 'dasi hanbeon malsseumhae juseyo', lit: 'dígamelo de nuevo una vez, por favor', alt: [{ t: '다시 한 번 말해 주세요', rom: 'dasi han beon malhae juseyo', reg: 'neutro' }] },
      zh: { t: '你可以再说一遍吗？', rom: 'nǐ kěyǐ zài shuō yíbiàn ma?', lit: '¿puedes otra vez decirlo una vez?', nota: '遍 es el contador de veces completas.' }
    },
    {
      id: 'no-se-la-palabra', nivel: 2,
      sentido: 'buscando una palabra en el idioma',
      es: 'No sé la palabra en ___',
      en: 'I don\'t know the word in ___',
      fr: 'Je ne connais pas le mot en ___',
      it: 'Non so la parola in ___',
      de: { t: 'Ich kenne das Wort auf ___ nicht', nota: 'Los idiomas van con auf: auf Japanisch, auf Koreanisch.' },
      ja: { t: '___語で何と言うかわかりません', lec: '___ごでなんというかわかりません', rom: '___go de nan to iu ka wakarimasen', lit: 'no sé cómo se dice en ___', nota: 'El hueco es el nombre del país o la lengua + 語: 日本語で, en japonés.' },
      ko: { t: '___로 뭐라고 하는지 몰라요', rom: '___ro mworago haneunji mollayo', lit: 'no sé cómo se dice en ___', nota: 'Con el nombre del idioma: 한국어로, en coreano.' },
      zh: { t: '我不知道这个词用___怎么说', rom: 'wǒ bù zhīdào zhège cí yòng ___ zěnme shuō', lit: 'no sé esta palabra usando ___ cómo se dice' }
    },
    {
      id: 'como-se-llama-esto', nivel: 2,
      es: { t: '¿Cómo se llama esto?', alt: [{ t: '¿Cómo se llama eso que…?', nota: 'Cuando no recuerdas la palabra y describes.' }] },
      en: { t: 'What\'s this called?', alt: [{ t: 'What do you call this?' }] },
      fr: { t: 'Comment ça s\'appelle ?', alt: [{ t: 'Comment s\'appelle ceci ?', reg: 'cortes' }] },
      it: 'Come si chiama questo?',
      de: { t: 'Wie heißt das?', lit: '¿cómo se llama eso?', nota: 'Heißen es el verbo de llamarse: ich heiße…, wie heißt…' },
      ja: { t: 'これは何と言いますか', lec: 'これはなんといいますか', rom: 'kore wa nan to iimasu ka', lit: '¿esto cómo se dice?', nota: 'El japonés "dice" las cosas, no las "llama": nan to iu.' },
      ko: { t: '이거 뭐라고 해요?', rom: 'igeo mworago haeyo?', lit: '¿esto cómo se dice?', alt: [{ t: '이걸 뭐라고 불러요?', rom: 'igeol mworago bulleoyo?', lit: '¿esto cómo lo llaman?' }] },
      zh: { t: '这个叫什么？', rom: 'zhège jiào shénme?', lit: '¿esto se llama qué?' }
    }
  ]
});
