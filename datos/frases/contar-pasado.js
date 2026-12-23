/* Frases · Contar lo que hice (A2) */
LINGO.tema('contar-pasado', {
  claves: {
    en: 'Un solo pasado para contar (I went, I saw). Con un momento ya terminado nunca va el present perfect: ✗ I have gone last weekend.',
    fr: 'Hablando se cuenta con el passé composé (je suis allé, j\'ai vu) y se describe el fondo con el imparfait (il faisait beau). Los verbos con être concuerdan: allée, allés.',
    it: 'Passato prossimo para los hechos (sono andato, ho visto) e imperfetto para describir (faceva caldo). Con essere el participio concuerda: sono andata.',
    de: 'Hablando se usa el Perfekt (ich bin gefahren, ich habe gesehen) con el participio al final; solo war, hatte y los modales prefieren el Präteritum.',
    ja: 'Pasado cortés: 〜ました, y en negativo 〜ませんでした. Los adjetivos en い cambian ellos mismos: 楽しい → 楽しかったです.',
    ko: 'El pasado se forma con -았/었어요 (갔어요, 먹었어요). Al enlazar frases con -고 o -아서/-어서, solo el último verbo lleva el pasado.',
    zh: 'No hay tiempos: 了 marca que la acción se completó y 没 + verbo es «no lo hice» (sin 了). Muchas frases en pasado no llevan ninguna marca: 天气特别好.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'el-fin-de-semana-fui-a', tipo: 'patron', nivel: 1, grupo: 'Contar qué hice',
      nota: 'En España: «el fin de semana fui» (ya cerrado) frente a «este fin de semana he ido» (dentro de la misma semana). En Latinoamérica, casi siempre «fui».',
      es: 'El fin de semana fui a ___',
      en: { t: 'Last weekend I went to ___', nota: 'Con un momento terminado, solo el pasado simple: nunca I have gone last weekend.' },
      fr: { t: 'Le week-end dernier, je suis allé ___', nota: 'aller va con être. El hueco lleva su preposición: à la plage, au cinéma.', alt: [{ t: 'Le week-end dernier, je suis allée ___', nota: 'si lo dice una mujer (suena igual)' }] },
      it: { t: 'Il fine settimana scorso sono andato ___', nota: 'andare va con essere y el participio concuerda con quien habla.', alt: [{ t: 'Il fine settimana scorso sono andata ___', nota: 'si lo dice una mujer' }] },
      de: { t: 'Letztes Wochenende bin ich ___ gefahren', nota: 'fahren (en vehículo) y gehen (a pie) hacen el Perfekt con sein; el participio cierra la frase.' },
      ja: { t: '週末は___に行きました', lec: 'しゅうまつは___にいきました', rom: 'shūmatsu wa ___ ni ikimashita' },
      ko: { t: '주말에 ___에 갔어요', rom: 'jumare ___e gasseoyo' },
      zh: { t: '周末我去了___', rom: 'zhōumò wǒ qùle ___', nota: '了 detrás del verbo indica que se hizo; no es un tiempo pasado.' },
      ejemplos: [
        {
          es: 'El fin de semana fui a la playa', en: 'Last weekend I went to the beach', fr: 'Le week-end dernier, je suis allé à la plage', it: 'Il fine settimana scorso sono andato al mare', de: 'Letztes Wochenende bin ich ans Meer gefahren',
          ja: { t: '週末は海に行きました', lec: 'しゅうまつはうみにいきました', rom: 'shūmatsu wa umi ni ikimashita' }, ko: { t: '주말에 바다에 갔어요', rom: 'jumare badae gasseoyo' }, zh: { t: '周末我去了海边', rom: 'zhōumò wǒ qùle hǎibiān' }
        }
      ]
    },
    {
      id: 'no-hice-nada-especial', nivel: 1, grupo: 'Contar qué hice',
      nota: 'Negar en pasado: en chino 没 (no 不) y sin 了; en fr, it y de, «nada especial» lleva de/di o un adjetivo con mayúscula.',
      es: { t: 'No hice nada especial', alt: [{ t: 'No he hecho nada especial', nota: 'Si aún es la misma semana (España).' }] },
      en: 'I didn\'t do anything special',
      fr: { t: 'Je n\'ai rien fait de spécial', nota: 'rien va entre el auxiliar y el participio; el adjetivo, con de.' },
      it: 'Non ho fatto niente di speciale',
      de: { t: 'Ich habe nichts Besonderes gemacht', nota: 'Tras nichts, el adjetivo va con mayúscula y -es: nichts Besonderes.' },
      ja: { t: '特に何もしませんでした', lec: 'とくになにもしませんでした', rom: 'toku ni nani mo shimasen deshita', lit: 'en especial no hice nada' },
      ko: { t: '특별한 건 안 했어요', rom: 'teukbyeolhan geon an haesseoyo', lit: 'nada especial hice', alt: [{ t: '별일 없었어요', rom: 'byeollil eopseosseoyo', lit: 'no hubo nada especial', nota: 'La respuesta típica a «¿qué tal el fin de semana?».' }] },
      zh: { t: '没做什么特别的', rom: 'méi zuò shénme tèbié de', nota: '没 + verbo, sin 了: así se niega lo que no se hizo.' }
    },
    {
      id: 'primero-fuimos-a-cenar', nivel: 1, grupo: 'Contar qué hice',
      nota: 'En una secuencia, ja y ko solo ponen el pasado en el último verbo; fr, it y de pueden cambiar de auxiliar a mitad de frase.',
      es: 'Primero fuimos a cenar y después dimos un paseo',
      en: 'First we went out for dinner, and then we went for a walk',
      fr: { t: 'D\'abord, on est allés dîner, puis on a fait une balade', nota: 'on = nosotros en la lengua hablada; con être el participio suele ir en plural (allés).' },
      it: { t: 'Prima siamo andati a cena e poi abbiamo fatto una passeggiata', nota: 'Dos auxiliares en una frase: essere con andare, avere con fare.' },
      de: { t: 'Zuerst sind wir essen gegangen und danach haben wir einen Spaziergang gemacht', nota: 'sein con gehen, haben con machen; cada participio al final de su parte.' },
      ja: { t: 'まず晩ご飯を食べに行って、それから散歩しました', lec: 'まずばんごはんをたべにいって、それからさんぽしました', rom: 'mazu bangohan o tabe ni itte, sore kara sanpo shimashita', nota: '行って queda en forma て; solo el último verbo va en pasado.' },
      ko: { t: '먼저 저녁을 먹고 그다음에 산책했어요', rom: 'meonjeo jeonyeogeul meokgo geudaeume sanchaekaesseoyo', lit: 'primero cenamos y después paseamos', nota: '-고 no lleva pasado: el tiempo lo marca el último verbo.' },
      zh: { t: '我们先去吃晚饭，然后去散步了', rom: 'wǒmen xiān qù chī wǎnfàn, ránhòu qù sànbù le', nota: 'Un solo 了 al final basta para toda la secuencia.' }
    },
    {
      id: 'el-ano-pasado-estuve-en', tipo: 'patron', nivel: 2, grupo: 'Contar qué hice',
      nota: 'En ja, ko y zh «estuve en un país» se dice «fui a»: con いました o 있었어요 sonaría a que pasaste allí una temporada.',
      es: 'El año pasado estuve en ___',
      en: { t: 'Last year I went to ___', nota: 'También I was in ___, pero went to es lo más natural para un viaje.' },
      fr: { t: 'L\'année dernière, je suis allé ___', nota: 'Con países: en France, au Portugal, aux États-Unis.', alt: [{ t: 'L\'année dernière, j\'ai été ___', reg: 'informal', nota: 'Muy oral; la forma cuidada es je suis allé.' }] },
      it: { t: 'L\'anno scorso sono stato ___', nota: 'stato o stata según quien habla; los países van con in: in Portogallo.' },
      de: { t: 'Letztes Jahr war ich in ___', nota: 'Con sein se prefiere el Präteritum war, no el Perfekt.' },
      ja: { t: '去年___に行きました', lec: 'きょねん___にいきました', rom: 'kyonen ___ ni ikimashita' },
      ko: { t: '작년에 ___에 갔어요', rom: 'jangnyeone ___e gasseoyo', nota: '작년 se pronuncia jangnyeon: la k se nasaliza ante n.' },
      zh: { t: '我去年去了___', rom: 'wǒ qùnián qùle ___' },
      ejemplos: [
        {
          es: 'El año pasado estuve en Portugal', en: 'Last year I went to Portugal', fr: 'L\'année dernière, je suis allé au Portugal', it: 'L\'anno scorso sono stato in Portogallo', de: 'Letztes Jahr war ich in Portugal',
          ja: { t: '去年ポルトガルに行きました', lec: 'きょねんポルトガルにいきました', rom: 'kyonen porutogaru ni ikimashita' }, ko: { t: '작년에 포르투갈에 갔어요', rom: 'jangnyeone poreutugare gasseoyo' }, zh: { t: '我去年去了葡萄牙', rom: 'wǒ qùnián qùle Pútáoyá' }
        }
      ]
    },
    {
      id: 'al-final-no-fuimos', nivel: 2, grupo: 'Contar qué hice',
      nota: 'Dos pasados en una frase: el hecho (no fuimos) y la situación de fondo (estábamos cansados). es, fr e it los distinguen; los demás, no.',
      es: 'Al final no fuimos porque estábamos cansados',
      en: 'In the end we didn\'t go because we were tired',
      fr: { t: 'Finalement, on n\'y est pas allés parce qu\'on était fatigués', nota: 'Con aller hace falta y (allí): on n\'y est pas allés.' },
      it: { t: 'Alla fine non ci siamo andati perché eravamo stanchi', nota: 'ci (allí) acompaña a andare, como el y francés.' },
      de: { t: 'Am Ende sind wir nicht hingegangen, weil wir müde waren', nota: 'Tras weil, el verbo va al final: weil wir müde waren.' },
      ja: { t: '疲れていたので、結局行きませんでした', lec: 'つかれていたので、けっきょくいきませんでした', rom: 'tsukarete ita node, kekkyoku ikimasen deshita', nota: 'La causa va delante con ので y la conclusión al final.' },
      ko: { t: '피곤해서 결국 안 갔어요', rom: 'pigonhaeseo gyeolguk an gasseoyo', nota: '-아서/-어서 (porque) nunca lleva pasado: ✗ 피곤했어서.' },
      zh: { t: '因为太累了，最后我们没去', rom: 'yīnwèi tài lèi le, zuìhòu wǒmen méi qù', nota: '因为 abre la causa; 没去 = no fuimos, sin 了.' }
    },
    {
      id: 'de-repente-empezo-a-llover', nivel: 3, grupo: 'Contar qué hice',
      nota: 'Cada idioma hace llover a su manera: la lluvia «cae» en japonés (降る), «viene» en coreano (오다) y «baja» en chino (下雨).',
      es: 'De repente empezó a llover',
      en: 'Suddenly it started to rain',
      fr: { t: 'Tout à coup, il s\'est mis à pleuvoir', nota: 'se mettre à = ponerse a, empezar a.' },
      it: 'All\'improvviso ha cominciato a piovere',
      de: { t: 'Plötzlich hat es angefangen zu regnen', nota: 'El tiempo lleva sujeto es: es regnet.' },
      ja: { t: '急に雨が降ってきました', lec: 'きゅうにあめがふってきました', rom: 'kyū ni ame ga futte kimashita', nota: '〜てきた: algo que empieza y «viene» hacia ti.' },
      ko: { t: '갑자기 비가 오기 시작했어요', rom: 'gapjagi biga ogi sijakaesseoyo', lit: 'de repente la lluvia empezó a venir' },
      zh: { t: '突然下起雨来了', rom: 'tūrán xià qǐ yǔ lái le', nota: '起…来 = empezar a; el objeto (雨) va en medio.' }
    },
    {
      id: 'que-tal-el-viaje', nivel: 1, grupo: 'Preguntar', sentido: 'a alguien que ha vuelto de viaje',
      es: '¿Qué tal el viaje?',
      en: 'How was your trip?',
      fr: { t: 'Votre voyage s\'est bien passé ?', reg: 'cortes', alt: [{ t: 'C\'était bien, ton voyage ?', reg: 'informal' }] },
      it: 'Com\'è andato il viaggio?',
      de: { t: 'Wie war Ihre Reise?', reg: 'cortes', alt: [{ t: 'Wie war deine Reise?', reg: 'informal' }] },
      ja: { t: '旅行はどうでしたか', lec: 'りょこうはどうでしたか', rom: 'ryokō wa dō deshita ka', reg: 'cortes' },
      ko: { t: '여행 잘 다녀오셨어요?', rom: 'yeohaeng jal danyeoosyeosseoyo?', reg: 'cortes', lit: '¿fue y volvió bien del viaje?', nota: 'Lo más natural: más que «cómo fue», se interesa por que volvieras bien.', alt: [{ t: '여행은 어땠어요?', rom: 'yeohaengeun eottaesseoyo?', lit: '¿qué tal fue el viaje?' }] },
      zh: { t: '这次旅行怎么样？', rom: 'zhè cì lǚxíng zěnmeyàng?', alt: [{ t: '玩得开心吗？', rom: 'wán de kāixīn ma?', lit: '¿lo pasaste bien?' }] }
    },
    { ref: 'que-tal-fin-de-semana', grupo: 'Preguntar' },
    {
      id: 'que-hizo-el-fin-de-semana', nivel: 2, grupo: 'Preguntar',
      es: { t: '¿Qué hizo el fin de semana?', reg: 'cortes', alt: [{ t: '¿Qué hiciste el fin de semana?', reg: 'informal' }] },
      en: 'What did you do over the weekend?',
      fr: { t: 'Qu\'est-ce que vous avez fait ce week-end ?', reg: 'cortes', alt: [{ t: 'T\'as fait quoi ce week-end ?', reg: 'informal' }] },
      it: { t: 'Cosa ha fatto nel fine settimana?', reg: 'cortes', alt: [{ t: 'Cosa hai fatto nel fine settimana?', reg: 'informal' }] },
      de: { t: 'Was haben Sie am Wochenende gemacht?', reg: 'cortes', alt: [{ t: 'Was hast du am Wochenende gemacht?', reg: 'informal' }] },
      ja: { t: '週末は何をしましたか', lec: 'しゅうまつはなにをしましたか', rom: 'shūmatsu wa nani o shimashita ka', reg: 'cortes' },
      ko: { t: '주말에 뭐 하셨어요?', rom: 'jumare mwo hasyeosseoyo?', reg: 'cortes', alt: [{ t: '주말에 뭐 했어?', rom: 'jumare mwo haesseo?', reg: 'informal' }] },
      zh: { t: '您周末做什么了？', rom: 'nín zhōumò zuò shénme le?', reg: 'cortes', alt: [{ t: '周末干什么了？', rom: 'zhōumò gàn shénme le?', reg: 'informal' }] }
    },
    {
      id: 'lo-pasamos-genial', nivel: 1, grupo: 'Cómo fue', sentido: 'contar que una salida o un viaje fue muy bien',
      ver: ['me-lo-he-pasado-muy-bien'],
      es: { t: 'Lo pasamos genial', alt: [{ t: 'Lo pasamos muy bien' }] },
      en: 'We had a great time',
      fr: { t: 'On a passé un super moment', alt: [{ t: 'On s\'est bien amusés', nota: 'Si fue divertido, no solo agradable.' }] },
      it: { t: 'Ci siamo divertiti un sacco', nota: 'un sacco (un saco) = muchísimo; coloquial, pero normal con todo el mundo.', alt: [{ t: 'Ci siamo trovati benissimo', nota: 'Si hablas de un sitio o de cómo os trataron.' }] },
      de: { t: 'Wir hatten viel Spaß', alt: [{ t: 'Es war super schön' }] },
      ja: { t: 'すごく楽しかったです', lec: 'すごくたのしかったです', rom: 'sugoku tanoshikatta desu', lit: 'fue muy divertido', nota: 'No hace falta decir «nosotros»: el adjetivo 楽しい va en pasado.' },
      ko: { t: '정말 재미있게 놀았어요', rom: 'jeongmal jaemiitge norasseoyo', lit: 'jugamos de forma muy divertida', nota: '놀다 es «jugar», pero entre adultos es salir y pasarlo bien.' },
      zh: { t: '我们玩得很开心', rom: 'wǒmen wán de hěn kāixīn', lit: 'jugamos muy contentos', nota: '玩 (jugar) también es pasarlo bien de viaje o de fiesta; 得 introduce cómo salió.' }
    },
    {
      id: 'me-gusto-mucho', nivel: 1, grupo: 'Cómo fue',
      nota: 'En pasado, gustar sigue funcionando «al revés» en es, fr, it y de: lo que gustó es el sujeto.',
      es: { t: 'Me gustó mucho', alt: [{ t: 'Me ha gustado mucho', nota: 'Si acaba de terminar (España).' }] },
      en: { t: 'I really liked it', alt: [{ t: 'I loved it' }] },
      fr: { t: 'Ça m\'a beaucoup plu', nota: 'plu es el participio de plaire… y también de pleuvoir (llover): il a plu.', alt: [{ t: 'J\'ai adoré' }] },
      it: { t: 'Mi è piaciuto molto', nota: 'piacere va con essere y concuerda con lo que gusta: mi è piaciuta la città.' },
      de: 'Es hat mir sehr gut gefallen',
      ja: { t: 'とても良かったです', lec: 'とてもよかったです', rom: 'totemo yokatta desu', lit: 'fue muy bueno', nota: 'いい tiene pasado irregular: 良かった (yokatta), nunca «ikatta».' },
      ko: { t: '정말 좋았어요', rom: 'jeongmal joasseoyo', lit: 'fue realmente bueno' },
      zh: { t: '我很喜欢', rom: 'wǒ hěn xǐhuan', nota: 'Sin marca de pasado: el contexto basta.', alt: [{ t: '挺好的', rom: 'tǐng hǎo de', lit: 'bastante bien', nota: 'Valoración más tibia.' }] }
    },
    {
      id: 'hacia-buen-tiempo', nivel: 2, grupo: 'Cómo fue',
      nota: 'Para describir el escenario (el tiempo, el sitio), es, fr e it usan el imperfecto; los demás idiomas no hacen esa distinción.',
      es: 'Hacía muy buen tiempo',
      en: 'The weather was great',
      fr: { t: 'Il faisait très beau', nota: 'Imparfait: describe el fondo, no un hecho.' },
      it: { t: 'Faceva un tempo bellissimo', nota: 'Imperfetto, igual que en español.' },
      de: 'Das Wetter war super',
      ja: { t: '天気がとても良かったです', lec: 'てんきがとてもよかったです', rom: 'tenki ga totemo yokatta desu' },
      ko: { t: '날씨가 정말 좋았어요', rom: 'nalssiga jeongmal joasseoyo' },
      zh: { t: '天气特别好', rom: 'tiānqì tèbié hǎo', nota: 'Ninguna marca de pasado: el contexto lo dice todo.' }
    },
    {
      id: 'habia-mucha-gente', nivel: 2, grupo: 'Cómo fue',
      nota: 'Donde el español dice «había mucha gente», ja, ko y zh dicen «la gente era mucha».',
      es: 'Había muchísima gente',
      en: { t: 'There were a lot of people', alt: [{ t: 'It was really crowded' }] },
      fr: { t: 'Il y avait beaucoup de monde', nota: 'monde = gente aquí; más natural que beaucoup de gens.' },
      it: { t: 'C\'era tantissima gente', nota: 'gente es singular: c\'era, no c\'erano.' },
      de: { t: 'Es war sehr voll', lit: 'estaba muy lleno', alt: [{ t: 'Es waren sehr viele Leute da' }] },
      ja: { t: '人がすごく多かったです', lec: 'ひとがすごくおおかったです', rom: 'hito ga sugoku ōkatta desu', lit: 'la gente era muy mucha' },
      ko: { t: '사람이 정말 많았어요', rom: 'sarami jeongmal manasseoyo', lit: 'la gente era muy mucha' },
      zh: { t: '人特别多', rom: 'rén tèbié duō', lit: 'la gente, especialmente mucha' }
    },
    {
      id: 'fue-un-desastre', nivel: 3, grupo: 'Cómo fue',
      es: 'Fue un desastre',
      en: 'It was a disaster',
      fr: { t: 'C\'était une catastrophe', nota: 'Para valorar algo pasado, el francés prefiere c\'était (imparfait).' },
      it: 'È stato un disastro',
      de: 'Es war eine Katastrophe',
      ja: { t: '散々でした', lec: 'さんざんでした', rom: 'sanzan deshita', lit: 'fue lamentable', nota: 'La forma idiomática de decir que todo salió mal.' },
      ko: { t: '정말 엉망이었어요', rom: 'jeongmal eongmangieosseoyo', lit: 'fue un auténtico desorden', alt: [{ t: '완전 엉망이었어', rom: 'wanjeon eongmangieosseo', reg: 'informal', lit: 'fue un desastre total' }] },
      zh: { t: '简直一团糟', rom: 'jiǎnzhí yì tuán zāo', lit: 'simplemente un lío total', nota: '一 se lee yì ante segundo tono.' }
    }
  ]
});
