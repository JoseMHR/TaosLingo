/* Estructuras · Contar cosas */
LINGO.tema('contadores', {
  claves: {
    zh: 'No puedes decir «tres libros» directo: número + clasificador + sustantivo. El comodín 个 (gè) vale para casi todo.',
    ko: 'Los contadores de cosas (개, 명, 잔, 마리) van con números NATIVOS (한, 두, 세) hasta 99; desde 100, sinocoreanos (백 개). Pero dinero, minutos o pisos (원, 분, 층) van con sinocoreanos. Trampa clásica.',
    ja: 'Los contadores cambian de sonido según el número: いっぴき, にひき, さんびき para un mismo animal.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'que-es-un-clasificador', tipo: 'regla', nivel: 2, sentido: 'número + clasificador + sustantivo',
      es: { t: 'no existe en español', nota: 'Lo más parecido: «dos BOTELLAS de agua», «tres PLAZAS de garaje». En Asia casi todo necesita su «medida» al contar.' },
      en: { t: 'no existe en inglés', nota: 'Lo más parecido: two bottles of water, a piece of cake.' },
      fr: { t: 'no existe en francés', nota: 'Lo más parecido: deux bouteilles d\'eau.' },
      it: { t: 'no existe en italiano', nota: 'Lo más parecido: due bottiglie d\'acqua.' },
      de: { t: 'no existe en alemán', nota: 'Lo más parecido: zwei Flaschen Wasser, ein Stück Kuchen; solo con envases y medidas, como en español.' },
      ja: { t: 'número + contador (冊・枚・人…)', lec: 'さつ・まい・にん', rom: 'satsu · mai · nin…', nota: 'Misma idea, con contadores propios: 三冊の本 (sansatsu no hon). El contador también puede ir tras el sustantivo: 本を三冊.' },
      ko: { t: 'sustantivo + número nativo + contador: 책 세 권', rom: 'chaek se gwon', nota: 'El orden cambia: el sustantivo primero — 책 세 권 (chaek se gwon) es literalmente «libro tres-volúmenes».' },
      zh: { t: 'número + clasificador + sustantivo: 三本书', rom: 'sān běn shū', nota: 'Es el orden normal. El comodín 个 (gè) vale para casi todo cuando no sabes el clasificador.' },
      ejemplos: [
        {
          es: 'tres libros', en: 'three books', fr: 'trois livres', it: 'tre libri', de: 'drei Bücher',
          ja: { t: '三冊の本', lec: 'さんさつのほん', rom: 'sansatsu no hon' },
          ko: { t: '책 세 권', rom: 'chaek se gwon', lit: 'libro tres-volúmenes' },
          zh: { t: '三本书', rom: 'sān běn shū' }
        }
      ]
    },
    {
      id: 'clasificadores-comunes-zh', tipo: 'regla', nivel: 2, sentido: 'los cinco clasificadores que cubren casi todo',
      es: { t: 'no aplica', nota: 'En español el número va directo con el sustantivo.' },
      en: { t: 'no aplica', nota: 'Como en español.' },
      fr: { t: 'no aplica', nota: 'Como en español.' },
      it: { t: 'no aplica', nota: 'Como en español.' },
      de: { t: 'no aplica', nota: 'Como en español.' },
      ja: { t: 'el japonés tiene los suyos: 人・枚・匹…', lec: 'にん・まい・ひき', rom: 'nin · mai · hiki…', nota: 'Misma lógica, otras palabras: ver el concepto de contadores japoneses.' },
      ko: { t: 'el coreano tiene los suyos: 명・개・마리…', rom: 'myeong · gae · mari…', nota: 'Misma lógica, otras palabras: ver el concepto de contadores coreanos.' },
      zh: { t: '个・本・杯・只・张', rom: 'gè · běn · bēi · zhī · zhāng', nota: '个 personas y cosas en general (el comodín); 本 libros; 杯 vasos y tazas; 只 animales pequeños; 张 cosas planas (mesas, papel, billetes). Y ojo: «dos» + clasificador es 两 (liǎng), no 二.' },
      ejemplos: [
        {
          es: 'dos gatos', en: 'two cats', fr: 'deux chats', it: 'due gatti', de: 'zwei Katzen',
          ja: { t: '二匹の猫', lec: 'にひきのねこ', rom: 'nihiki no neko' },
          ko: { t: '고양이 두 마리', rom: 'goyangi du mari' },
          zh: { t: '两只猫', rom: 'liǎng zhī māo', nota: '«Dos» delante de clasificador es 两 (liǎng), nunca 二.' }
        },
        {
          es: 'tres personas', en: 'three people', fr: 'trois personnes', it: 'tre persone', de: 'drei Personen',
          ja: { t: '三人', lec: 'さんにん', rom: 'sannin', nota: 'Con personas el contador es la propia palabra 人.' },
          ko: { t: '사람 세 명', rom: 'saram se myeong' },
          zh: { t: '三个人', rom: 'sān ge rén' }
        }
      ]
    },
    {
      id: 'contadores-ja', tipo: 'regla', nivel: 2, sentido: 'los contadores japoneses esenciales',
      es: { t: 'no aplica', nota: 'En español el número va directo con el sustantivo.' },
      en: { t: 'no aplica', nota: 'Como en español.' },
      fr: { t: 'no aplica', nota: 'Como en español.' },
      it: { t: 'no aplica', nota: 'Como en español.' },
      de: { t: 'no aplica', nota: 'Como en español.' },
      ja: { t: '人・枚・杯・冊・匹', lec: 'にん・まい・はい・さつ・ひき', rom: 'nin · mai · hai · satsu · hiki', nota: '人 personas; 枚 cosas planas; 杯 bebidas; 冊 libros; 匹 animales pequeños. Ojo a los cambios de sonido: 一匹 es いっぴき (ippiki), 三匹 es さんびき (sanbiki).' },
      ko: { t: 'el coreano tiene los suyos: 명・개・잔…', rom: 'myeong · gae · jan…', nota: 'Ver el concepto siguiente.' },
      zh: { t: 'el chino tiene los suyos: 个・本・杯…', rom: 'gè · běn · bēi…', nota: 'Ver el concepto de clasificadores chinos.' },
      ejemplos: [
        {
          es: 'un gato', en: 'one cat', fr: 'un chat', it: 'un gatto', de: 'eine Katze',
          ja: { t: '一匹の猫', lec: 'いっぴきのねこ', rom: 'ippiki no neko', nota: '一 + 匹 se lee いっぴき: el sonido cambia.' },
          ko: { t: '고양이 한 마리', rom: 'goyangi han mari' },
          zh: { t: '一只猫', rom: 'yì zhī māo' }
        }
      ]
    },
    {
      id: 'contadores-ko', tipo: 'regla', nivel: 2, sentido: 'los contadores coreanos esenciales',
      es: { t: 'no aplica', nota: 'En español el número va directo con el sustantivo.' },
      en: { t: 'no aplica', nota: 'Como en español.' },
      fr: { t: 'no aplica', nota: 'Como en español.' },
      it: { t: 'no aplica', nota: 'Como en español.' },
      de: { t: 'no aplica', nota: 'Como en español.' },
      ja: { t: 'el japonés tiene los suyos: 人・杯・冊…', lec: 'にん・はい・さつ', rom: 'nin · hai · satsu…', nota: 'Ver el concepto anterior.' },
      ko: { t: '명・개・장・마리・잔', rom: 'myeong · gae · jang · mari · jan', nota: '명 personas; 개 cosas — el comodín coreano; 장 cosas planas; 마리 animales; 잔 bebidas. ¡Y estos se cuentan con números NATIVOS: 한, 두, 세, 네 (no 일, 이, 삼)! Otros contadores, como 원, 분 o 층, van con sinocoreanos.' },
      zh: { t: 'el chino tiene los suyos: 个・本・杯…', rom: 'gè · běn · bēi…', nota: 'Ver el concepto de clasificadores chinos.' },
      ejemplos: [
        {
          es: 'tres vasos de agua', en: 'three glasses of water', fr: 'trois verres d\'eau', it: 'tre bicchieri d\'acqua', de: 'drei Gläser Wasser',
          ja: { t: '水三杯', lec: 'みずさんばい', rom: 'mizu sanbai' },
          ko: { t: '물 세 잔', rom: 'mul se jan', nota: 'Número nativo 세 + contador 잔.' },
          zh: { t: '三杯水', rom: 'sān bēi shuǐ' }
        }
      ]
    }
  ]
});
