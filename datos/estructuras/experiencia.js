/* Estructuras · ¿Has ___ alguna vez? */
LINGO.tema('experiencia', {
  claves: {
    es: 'La experiencia va con el pretérito perfecto: ¿has estado alguna vez…? En gran parte de Latinoamérica se oye también el indefinido: ¿alguna vez fuiste…?',
    it: 'En pregunta, mai significa «alguna vez», no «nunca»: Sei mai stato in Giappone?',
    de: 'Schon mal = alguna vez; noch nie = nunca; noch nicht = todavía no.',
    ja: 'La experiencia tiene fórmula propia: verbo en pasado + ことがある, «existe el hecho de haber…».',
    ko: 'Fórmula propia: -아/어 본 적이 있다, literalmente «existe la ocasión de haberlo probado».',
    zh: 'Basta 过 (guo) detrás del verbo: 去过 = «haber ido alguna vez». Se niega con 没, nunca con 不.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'has-alguna-vez', tipo: 'patron', nivel: 1, sentido: 'preguntar por una experiencia',
      nota: 'Las lenguas europeas usan el perfecto + «alguna vez»; japonés, coreano y chino tienen una forma solo para la experiencia.',
      es: { t: '¿Ha ___ alguna vez?', reg: 'cortes', nota: 'El hueco es el participio: comido, estado, visto.', alt: [{ t: '¿Has ___ alguna vez?', reg: 'informal' }] },
      en: { t: 'Have you ever ___?', nota: 'Participio: Have you ever eaten…? Para lugares, been to: Have you ever been to Japan?' },
      fr: { t: 'Vous avez déjà ___ ?', reg: 'cortes', nota: 'En pregunta, déjà = alguna vez. Con verbos de movimiento, être: Vous êtes déjà allé… ?', alt: [{ t: 'Tu as déjà ___ ?', reg: 'informal' }] },
      it: { t: 'Ha mai ___?', reg: 'cortes', nota: 'En pregunta, mai = alguna vez. Con verbos de movimiento, essere: È mai stato…?', alt: [{ t: 'Hai mai ___?', reg: 'informal' }] },
      de: { t: 'Haben Sie schon einmal ___?', reg: 'cortes', nota: 'Participio al final. Con sein se usa el pretérito: Waren Sie schon einmal in Japan?', alt: [{ t: 'Hast du schon mal ___?', reg: 'informal' }] },
      ja: { t: '___たことがありますか', rom: '___ ta koto ga arimasu ka', lit: '¿existe el hecho de haber ___?', nota: 'El verbo va en pasado simple: 食べた → 食べたことがありますか.' },
      ko: { t: '___아/어 본 적이 있어요?', rom: '___ a/eo bon jeogi isseoyo?', lit: '¿hay ocasión de haber probado a ___?', nota: 'Hablando se cae 이: 먹어 본 적 있어요? También sin 보다: -(으)ㄴ 적이 있어요.' },
      zh: { t: '您___过___吗？', rom: 'nín ___ guo ___ ma?', reg: 'cortes', nota: '过 va pegado al verbo, antes del objeto: 吃过寿司.', alt: [{ t: '你___过___吗？', rom: 'nǐ ___ guo ___ ma?', reg: 'neutro' }] },
      ejemplos: [
        {
          es: '¿Has comido sushi alguna vez?', en: 'Have you ever eaten sushi?', fr: 'Tu as déjà mangé des sushis ?', it: 'Hai mai mangiato il sushi?', de: 'Hast du schon mal Sushi gegessen?',
          ja: { t: '寿司を食べたことがありますか', lec: 'すしをたべたことがありますか', rom: 'sushi o tabeta koto ga arimasu ka' },
          ko: { t: '초밥을 먹어 본 적이 있어요?', rom: 'chobabeul meogeo bon jeogi isseoyo?' },
          zh: { t: '你吃过寿司吗？', rom: 'nǐ chīguo shòusī ma?' }
        }
      ]
    },
    {
      id: 'nunca-he', tipo: 'patron', nivel: 1, sentido: 'decir que algo no lo has hecho nunca',
      es: { t: 'Nunca he ___', alt: [{ t: 'No he ___ nunca', nota: 'Detrás del verbo, «nunca» pide el «no» delante.' }] },
      en: { t: 'I\'ve never ___', nota: 'Never ya niega: ✗ I haven\'t never.' },
      fr: { t: 'Je n\'ai jamais ___', nota: 'Jamais va entre el auxiliar y el participio y sustituye a pas.' },
      it: { t: 'Non ho mai ___', nota: 'Doble negación, como en español.' },
      de: { t: 'Ich habe noch nie ___', lit: 'todavía nunca', nota: 'Noch nie es la fórmula; el participio, al final.' },
      ja: { t: '___たことがありません', rom: '___ ta koto ga arimasen', nota: '一度も (ni una vez) lo refuerza: 一度も行ったことがありません.' },
      ko: { t: '___아/어 본 적이 없어요', rom: '___ a/eo bon jeogi eopseoyo', nota: '한 번도 (ni una vez) lo refuerza.' },
      zh: { t: '我没___过___', rom: 'wǒ méi ___ guo ___', nota: 'Con 过 se niega con 没 (✗ 不…过). 从来没 refuerza: 我从来没去过.' },
      ejemplos: [
        {
          es: 'Nunca he estado en Corea', en: 'I\'ve never been to Korea',
          fr: { t: 'Je ne suis jamais allé en Corée', nota: 'Si lo dice una mujer: allée.' },
          it: { t: 'Non sono mai stato in Corea', nota: 'Si lo dice una mujer: stata.' },
          de: 'Ich war noch nie in Korea',
          ja: { t: '韓国に行ったことがありません', lec: 'かんこくにいったことがありません', rom: 'Kankoku ni itta koto ga arimasen' },
          ko: { t: '한국에 가 본 적이 없어요', rom: 'hanguge ga bon jeogi eopseoyo' },
          zh: { t: '我没去过韩国', rom: 'wǒ méi qùguo Hánguó' }
        }
      ]
    },
    {
      id: 'ya-he', tipo: 'patron', nivel: 2, sentido: 'decir que algo ya está hecho',
      ver: ['todavia-no-he'],
      es: { t: 'Ya he ___', nota: 'En gran parte de Latinoamérica, con indefinido: ya comí.' },
      en: { t: 'I\'ve already ___', nota: 'En EE. UU. se oye mucho el pasado simple: I already ate.' },
      fr: 'J\'ai déjà ___',
      it: 'Ho già ___',
      de: { t: 'Ich habe schon ___', nota: 'Participio al final.' },
      ja: { t: 'もう___ました', rom: 'mō ___mashita', nota: 'El hueco es la base de ます. No hay pretérito perfecto: もう + pasado basta.' },
      ko: { t: '벌써 ___았/었어요', rom: 'beolsseo ___ asseoyo/eosseoyo', nota: '벌써 = ya (antes de lo esperado); 이미 = ya (desde antes), algo más formal.' },
      zh: { t: '我已经___了', rom: 'wǒ yǐjīng ___ le', nota: '了 marca que está hecho; 已经 lo refuerza.' },
      ejemplos: [
        {
          es: 'Ya he comido', en: 'I\'ve already eaten', fr: 'J\'ai déjà mangé', it: 'Ho già mangiato', de: 'Ich habe schon gegessen',
          ja: { t: 'もう食べました', lec: 'もうたべました', rom: 'mō tabemashita' },
          ko: { t: '벌써 먹었어요', rom: 'beolsseo meogeosseoyo' },
          zh: { t: '我已经吃饭了', rom: 'wǒ yǐjīng chīfàn le' }
        }
      ]
    },
    {
      id: 'todavia-no-he', tipo: 'patron', nivel: 2, sentido: 'decir que algo aún no ha pasado',
      ver: ['todavia-no'],
      es: { t: 'Todavía no he ___', alt: [{ t: 'Aún no he ___' }] },
      en: { t: 'I haven\'t ___ yet', nota: 'Yet va al final.' },
      fr: { t: 'Je n\'ai pas encore ___', nota: 'Pas encore va entre el auxiliar y el participio.' },
      it: { t: 'Non ho ancora ___', nota: 'Ancora va entre el auxiliar y el participio.' },
      de: { t: 'Ich habe noch nicht ___', nota: 'Noch nicht = todavía no; noch nie = nunca.' },
      ja: { t: 'まだ___ていません', rom: 'mada ___ te imasen', nota: '¡No en pasado! まだ食べませんでした suena a ocasión cerrada; lo que aún no ha pasado va con ている: まだ食べていません.' },
      ko: { t: '아직 안 ___았/었어요', rom: 'ajik an ___ asseoyo/eosseoyo', nota: 'Aquí sí en pasado, al revés que en japonés. Con 못 en vez de 안: «todavía no he podido».' },
      zh: { t: '我还没___', rom: 'wǒ hái méi ___', nota: 'Con 没 y sin 了: 我还没吃 (✗ 我还没吃了). Hablando se añade 呢 al final.' },
      ejemplos: [
        {
          es: 'Todavía no he comido', en: 'I haven\'t eaten yet', fr: 'Je n\'ai pas encore mangé', it: 'Non ho ancora mangiato', de: 'Ich habe noch nicht gegessen',
          ja: { t: 'まだ食べていません', lec: 'まだたべていません', rom: 'mada tabete imasen' },
          ko: { t: '아직 안 먹었어요', rom: 'ajik an meogeosseoyo' },
          zh: { t: '我还没吃饭', rom: 'wǒ hái méi chīfàn' }
        }
      ]
    },
    { ref: 'ha-estado-en-japon' }
  ]
});
