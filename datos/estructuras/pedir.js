/* Estructuras · Pedir algo */
LINGO.tema('pedir', {
  claves: {
    de: 'Lo que pides va en acusativo: ein Kaffee → einen Kaffee (solo cambia el masculino).',
    ja: 'Lo que pides va delante y la partícula を lo marca como objeto; を se lee "o".',
    zh: 'Al pedir una cantidad, el número lleva clasificador: 一杯咖啡 (yì bēi kāfēi), "una taza de café".'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'pedir-por-favor', tipo: 'patron', nivel: 1, sentido: 'pedir algo',
      es: '___, por favor',
      en: '___, please',
      fr: '___, s\'il vous plaît',
      it: '___, per favore',
      de: '___, bitte',
      ja: { t: '___をください', rom: '___ o kudasai', reg: 'cortes', alt: [{ t: '___をお願いします', lec: '___をおねがいします', rom: '___ o onegaishimasu', reg: 'cortes', nota: 'Más suave; sirve también para pedir un servicio.' }] },
      ko: { t: '___ 주세요', rom: '___ juseyo', reg: 'cortes' },
      zh: { t: '请给我___', rom: 'qǐng gěi wǒ ___', reg: 'cortes', alt: [{ t: '我要___', rom: 'wǒ yào ___', nota: 'Lo más habitual al pedir en un bar o en una tienda.' }] },
      ejemplos: [
        {
          es: 'Un café, por favor', en: 'A coffee, please', fr: 'Un café, s\'il vous plaît', it: 'Un caffè, per favore', de: 'Einen Kaffee, bitte',
          ja: { t: 'コーヒーをください', rom: 'kōhī o kudasai' }, ko: { t: '커피 주세요', rom: 'keopi juseyo' }, zh: { t: '请给我一杯咖啡', rom: 'qǐng gěi wǒ yì bēi kāfēi' }
        },
        {
          es: 'Agua, por favor', en: 'Water, please', fr: 'De l\'eau, s\'il vous plaît', it: 'Dell\'acqua, per favore', de: 'Ein Wasser, bitte',
          ja: { t: '水をください', lec: 'みずをください', rom: 'mizu o kudasai' }, ko: { t: '물 주세요', rom: 'mul juseyo' }, zh: { t: '请给我一杯水', rom: 'qǐng gěi wǒ yì bēi shuǐ' }
        }
      ]
    },
    {
      id: 'quiero-algo', tipo: 'patron', nivel: 2, sentido: 'decir directamente que quieres algo',
      nota: 'Como petición puede sonar exigente en inglés, francés, italiano y alemán. En chino 我要 es muy habitual al pedir, aunque también puede sonar decidido.',
      es: { t: 'Quiero ___', nota: 'Normal como deseo; en un bar suele sonar más seco que las otras fórmulas.' },
      en: { t: 'I want ___', nota: 'Como deseo es correcto; al pedir puede sonar brusco o infantil.' },
      fr: { t: 'Je veux ___', nota: 'Marca voluntad fuerte; para pedir, je voudrais es mucho más cortés.' },
      it: { t: 'Voglio ___', nota: 'Directo; vorrei suena más amable.' },
      de: { t: 'Ich will ___', nota: 'Directo; ich möchte o ich hätte gern suenan mejor al pedir.' },
      ja: { t: '___が欲しいです', lec: '___がほしいです', rom: '___ ga hoshii desu', nota: 'Expresa deseo de poseer algo; no es la fórmula normal para pedir en un restaurante.' },
      ko: { t: '___을/를 원해요', rom: '___ eul/reul wonhaeyo', nota: 'Correcto como deseo, pero demasiado directo para pedir comida o bebida.' },
      zh: { t: '我要___', rom: 'wǒ yào ___', nota: 'Muy usado al pedir en bares y tiendas; el tono decide si suena decidido o brusco.' },
      ejemplos: [
        {
          es: 'Quiero un café', en: 'I want a coffee', fr: 'Je veux un café', it: 'Voglio un caffè', de: 'Ich will einen Kaffee',
          ja: { t: 'コーヒーが欲しいです', lec: 'コーヒーがほしいです', rom: 'kōhī ga hoshii desu' }, ko: { t: '커피를 원해요', rom: 'keopireul wonhaeyo' }, zh: { t: '我要一杯咖啡', rom: 'wǒ yào yì bēi kāfēi' }
        }
      ]
    },
    {
      id: 'me-da-un', tipo: 'patron', nivel: 1, sentido: 'pedir algo en un bar o una tienda',
      nota: 'No todas las lenguas piden con un equivalente de "dar": unas usan tener, recibir, poder o simplemente anunciar lo que vas a tomar.',
      es: { t: '¿Me da ___?', nota: 'La fórmula de bar con usted.', alt: [{ t: '¿Me pone ___?', nota: 'Muy español de bar; no lo traduzcas literalmente.' }] },
      en: { t: 'Could I have ___?', alt: [{ t: 'Can I get ___?', reg: 'informal', nota: 'Muy habitual, aunque menos cuidado.' }] },
      fr: { t: 'Je vais prendre ___', lit: 'voy a tomar ___', nota: 'La forma más habitual de anunciar tu pedido.', alt: [{ t: 'Est-ce que je peux avoir ___ ?', nota: 'Correcto y cortés, aunque más cercano a pedir permiso.' }] },
      it: { t: 'Posso avere ___?', alt: [{ t: 'Mi dà ___?', nota: 'También existe como en español, hablando con una persona.' }] },
      de: { t: 'Kann ich ___ bekommen?', nota: 'La fórmula más habitual; el sustantivo va en acusativo.', alt: [{ t: 'Ich bekomme ___', lit: 'recibo ___', nota: 'No es pregunta: es la forma habitual de encargar.' }] },
      ja: { t: '___をもらえますか', rom: '___ o moraemasu ka', nota: '¿Puedo recibir ___? Para más cortesía, ___をいただけますか.' },
      ko: { t: '___ 주실 수 있어요?', rom: '___ jusil su isseoyo?', nota: 'Hablando se omite mucho la partícula del objeto 을/를.' },
      zh: { t: '可以给我___吗？', rom: 'kěyǐ gěi wǒ ___ ma?' },
      ejemplos: [
        {
          es: '¿Me da un café?', en: 'Could I have a coffee?', fr: 'Je vais prendre un café', it: 'Posso avere un caffè?', de: 'Kann ich einen Kaffee bekommen?',
          ja: { t: 'コーヒーをもらえますか', rom: 'kōhī o moraemasu ka' }, ko: { t: '커피 주실 수 있어요?', rom: 'keopi jusil su isseoyo?' }, zh: { t: '可以给我一杯咖啡吗？', rom: 'kěyǐ gěi wǒ yì bēi kāfēi ma?' }
        }
      ]
    },
    {
      id: 'me-gustaria-pedir', tipo: 'patron', nivel: 1, sentido: 'pedir con la fórmula más cortés',
      nota: 'El "condicional de cortesía" ablanda la petición en las lenguas europeas. Japonés, coreano y chino no usan ese condicional: la cortesía está en la fórmula o en la terminación verbal.',
      es: { t: 'Me gustaría ___', alt: [{ t: 'Querría ___', nota: 'Correcto, menos frecuente en la calle.' }, { t: '¿Me trae ___?', nota: 'En un restaurante; pide que te lo traigan.' }] },
      en: { t: 'I would like ___', reg: 'cortes', alt: [{ t: "I'd like ___", nota: 'La contracción habitual al hablar.' }] },
      fr: { t: 'Je voudrais ___', reg: 'cortes' },
      it: { t: 'Vorrei ___', reg: 'cortes' },
      de: { t: 'Ich hätte gern ___', reg: 'cortes', nota: 'El sustantivo sigue yendo en acusativo: einen Kaffee.' },
      ja: { t: '___をいただけますか', rom: '___ o itadakemasu ka', reg: 'cortes', nota: 'Literalmente, ¿podría recibir ___?' },
      ko: { t: '___ 주시겠어요?', rom: '___ jusigesseoyo?', reg: 'cortes', nota: 'No es condicional; es una petición honorífica y muy natural.' },
      zh: { t: '我想要___', rom: 'wǒ xiǎng yào ___', reg: 'cortes', nota: 'Más suave que 我要, aunque no es un condicional gramatical.' },
      ejemplos: [
        {
          es: 'Me gustaría un té', en: 'I would like a cup of tea', fr: 'Je voudrais un thé', it: 'Vorrei un tè', de: 'Ich hätte gern einen Tee',
          ja: { t: 'お茶をいただけますか', lec: 'おちゃをいただけますか', rom: 'ocha o itadakemasu ka' }, ko: { t: '차 주시겠어요?', rom: 'cha jusigesseoyo?' }, zh: { t: '我想要一杯茶', rom: 'wǒ xiǎng yào yì bēi chá' }
        }
      ]
    }
  ]
});
