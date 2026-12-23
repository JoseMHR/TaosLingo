/* Estructuras · Lo mínimo del pasado */
LINGO.tema('pasado', {
  claves: {
    es: 'Ojo: «fui» vale tanto para ir como para ser — mismo pasado, dos verbos.',
    zh: 'No hay conjugación: el tiempo lo da el contexto (ayer, antes…). 了 (le) tras el verbo marca acción completada o cambio de situación: no es exactamente "pasado", pero en la práctica es tu primera herramienta.',
    de: 'En la conversación manda el Perfekt: ich habe gegessen, con el participio al final de la frase.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'pasado-simple', tipo: 'regla', nivel: 3, sentido: 'comí, trabajé, fui',
      es: { t: 'pretérito: -é, -aste, -ó…', nota: 'comí, trabajé, fui: un verbo solo, sin auxiliar.' },
      en: { t: 'verbo + -ed (e irregulares)', nota: 'worked, played; pero go → went, eat → ate, see → saw: los irregulares hay que aprenderlos de memoria.' },
      fr: { t: 'avoir + participio (passé composé)', nota: 'j\'ai mangé (he comido/comí). Con ir, venir y llegar se usa être: je suis allé.' },
      it: { t: 'avere/essere + participio', nota: 'ho mangiato; con ir y verbos de movimiento, essere: sono andato.' },
      de: { t: 'haben/sein + participio al final', nota: 'ich habe gegessen; con movimiento, sein: ich bin gegangen. El participio cierra la frase.' },
      ja: { t: '～ます → ～ました', rom: '-masu → -mashita', nota: 'Solo cambia la terminación: 食べます (como) → 食べました (comí). No importa la persona.' },
      ko: { t: 'verbo + 았/었어요', rom: '-at/eosseoyo', nota: '먹어요 (como) → 먹었어요 (comí): el pasado va dentro del verbo, como en japonés, y no importa la persona.' },
      zh: { t: 'verbo + 了', rom: 'verbo + le', nota: 'No hay conjugación: 了 tras el verbo y listo — 吃 (comer) → 吃了 (comí). Ni personas ni terminaciones.' },
      ejemplos: [
        {
          es: 'Comí arroz', en: 'I ate rice', fr: 'J\'ai mangé du riz', it: 'Ho mangiato il riso', de: 'Ich habe Reis gegessen',
          ja: { t: 'ご飯を食べました', lec: 'ごはんをたべました', rom: 'gohan o tabemashita' },
          ko: { t: '밥을 먹었어요', rom: 'babeul meogeosseoyo' },
          zh: { t: '我吃了一碗米饭', rom: 'wǒ chī le yì wǎn mǐfàn', nota: 'Con 了 tras el verbo, el objeto suele llevar cantidad (一碗, un cuenco); 我吃了米饭 a secas suena a frase sin terminar.' }
        }
      ]
    },
    {
      id: 'ir-en-pasado', tipo: 'regla', nivel: 3, sentido: 'fui, went, je suis allé…',
      es: { t: 'fui, fuiste, fue…', nota: '¡Trampa! Ir y ser comparten el mismo pasado: «fui al cine» (ir) y «fui feliz» (ser) usan la misma forma.' },
      en: { t: 'go → went', nota: 'Nada que ver con go: went viene de otro verbo antiguo. Irregular de los importantes.' },
      fr: { t: 'je suis allé/allée', nota: 'Se conjuga con être y el participio concuerda: il est allé, elle est allée.' },
      it: { t: 'sono andato/andata', nota: 'También con essere y concordancia: sono andato (él), sono andata (ella).' },
      de: { t: 'ich bin gegangen', nota: 'También con sein, no con haben: ich bin gestern ins Kino gegangen.' },
      ja: { t: '行きます → 行きました', lec: 'いきます → いきました', rom: 'ikimasu → ikimashita', nota: 'Regular en la forma cortés. En llano es irregular: 行く → 行った (itta).' },
      ko: { t: '가요 → 갔어요', rom: 'gayo → gasseoyo', nota: '가 + 았어요 se funde en 갔어요: pequeña irregularidad de las comunes.' },
      zh: { t: '去 + 了', rom: 'qù + le', nota: 'Sin sorpresas: 我去了 (wǒ qù le, fui).' },
      ejemplos: [
        {
          es: 'Ayer fui al centro', en: 'I went to the city center yesterday', fr: 'Hier, je suis allé au centre-ville', it: 'Ieri sono andato in centro', de: 'Gestern bin ich in die Stadt gegangen',
          ja: { t: '昨日、街に行きました', lec: 'きのう、まちにいきました', rom: 'kinō, machi ni ikimashita' },
          ko: { t: '어제 시내에 갔어요', rom: 'eoje sinaee gasseoyo' },
          zh: { t: '昨天我去了市中心', rom: 'zuótiān wǒ qù le shì zhōngxīn' }
        }
      ]
    },
    {
      id: 'pasado-util', tipo: 'regla', nivel: 3, sentido: 'ayer + verbo en pasado: la combinación supervivencia',
      es: { t: 'ayer + pretérito', nota: 'Con «ayer» delante y el pretérito se cubre casi todo lo pasado reciente.' },
      en: { t: 'yesterday + pasado', nota: 'El «yesterday» suele ir al final: I worked yesterday.' },
      fr: { t: 'hier + passé composé', nota: 'En la conversación diaria el passé composé vale para todo lo pasado: hier j\'ai travaillé.' },
      it: { t: 'ieri + passato prossimo', nota: 'Como en francés: ieri ho lavorato vale para la conversación de cada día.' },
      de: { t: 'gestern + Perfekt', nota: 'Gestern habe ich gearbeitet: el participio sigue cerrando la frase.' },
      ja: { t: '昨日 + ～ました', lec: 'きのう + ～ました', rom: 'kinō + -mashita', nota: 'El tiempo al principio, como siempre: 昨日、食べました.' },
      ko: { t: '어제 + verbo en pasado', rom: 'eoje + verbo', nota: 'El tiempo al principio y el verbo al final, como siempre.' },
      zh: { t: '昨天 + verbo + 了', rom: 'zuótiān + verbo + le', nota: 'El tiempo va antes del verbo: 我昨天吃了… (yo ayer comí…).' },
      ejemplos: [
        {
          es: 'Ayer comí en casa', en: 'I ate at home yesterday', fr: 'Hier, j\'ai mangé à la maison', it: 'Ieri ho mangiato a casa', de: 'Gestern habe ich zu Hause gegessen',
          ja: { t: '昨日、家で食べました', lec: 'きのう、いえでたべました', rom: 'kinō, ie de tabemashita' },
          ko: { t: '어제 집에서 먹었어요', rom: 'eoje jibeseo meogeosseoyo' },
          zh: { t: '昨天我在家吃饭了', rom: 'zuótiān wǒ zài jiā chīfàn le' }
        },
        {
          es: 'Ayer compré pan', en: 'I bought bread yesterday', fr: 'Hier, j\'ai acheté du pain', it: 'Ieri ho comprato del pane', de: 'Gestern habe ich Brot gekauft',
          ja: { t: '昨日、パンを買いました', lec: 'きのう、パンをかいました', rom: 'kinō, pan o kaimashita' },
          ko: { t: '어제 빵을 샀어요', rom: 'eoje ppangeul sasseoyo' },
          zh: { t: '昨天我买了面包', rom: 'zuótiān wǒ mǎi le miànbāo' }
        }
      ]
    }
  ]
});
