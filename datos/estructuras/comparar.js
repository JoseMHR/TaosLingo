/* Estructuras · Comparar */
LINGO.tema('comparar', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    de: 'El comparativo normal se hace con -er: schneller, teurer, größer. «Mehr + adjetivo» no es la fórmula general.',
    ja: 'No hay palabra para «más» y el adjetivo va al final sin cambiar: AはBより高い, literalmente «A, comparado con B, es caro».',
    zh: '比 (bǐ) se pone entre los dos términos y el adjetivo va al final: A比B贵 = «A es más caro que B».'
  },
  items: [
    {
      id: 'mas-que', tipo: 'patron', nivel: 2, sentido: 'más ___ que ___',
      es: '___ es más ___ que ___',
      en: { t: '___ is more ___ than ___', nota: 'Con adjetivos cortos se usa -er en vez de more: faster, cheaper, bigger.' },
      fr: '___ est plus ___ que ___',
      it: { t: '___ è più ___ di ___', nota: 'di se fusiona con el artículo: del, della, dell\', dei…' },
      de: { t: '___ ist ___er als ___', nota: 'La forma normal añade -er al adjetivo: schneller, teurer. No se construye con «mehr + adjetivo» como regla general.' },
      ja: { t: '___は___より___です', rom: '___ wa ___ yori ___ desu', nota: 'Primero el término comparado con は, después la referencia con より y al final el adjetivo, sin palabra para «más».' },
      ko: { t: '___은/는 ___보다 더 ___', rom: '___ eun/neun ___ boda deo ___', nota: '더 puede omitirse a veces, pero lo hace explícito. El último hueco es el adjetivo conjugado: 빨라요, 비싸요, 커요.' },
      zh: { t: '___比___ ___', rom: '___ bǐ ___ ___', nota: '比 une A con B y el adjetivo cierra: A比B快. No se usa 很 en la comparación real.' },
      ejemplos: [
        {
          es: 'Este tren es más caro que el autobús', en: 'This train is more expensive than the bus', fr: 'Ce train est plus cher que le bus', it: 'Questo treno è più caro dell\'autobus', de: 'Dieser Zug ist teurer als der Bus',
          ja: { t: 'この電車はバスより高いです', lec: 'このでんしゃはバスよりたかいです', rom: 'kono densha wa basu yori takai desu' },
          ko: { t: '이 기차는 버스보다 더 비싸요', rom: 'i gichaneun beoseuboda deo bissayo' },
          zh: { t: '这列火车比公交车贵', rom: 'zhè liè huǒchē bǐ gōngjiāochē guì' }
        },
        {
          es: 'Madrid es más grande que Sevilla', en: 'Madrid is bigger than Seville', fr: 'Madrid est plus grand que Séville', it: 'Madrid è più grande di Siviglia', de: 'Madrid ist größer als Sevilla',
          ja: { t: 'マドリードはセビリアより大きいです', lec: 'マドリードはセビリアよりおおきいです', rom: 'Madorīdo wa Sebiria yori ōkii desu' },
          ko: { t: '마드리드는 세비야보다 더 커요', rom: 'madeurideuneun sebiyaboda deo keoyo' },
          zh: { t: '马德里比塞维利亚大', rom: 'Mǎdélǐ bǐ Sàiwéilìyà dà' }
        }
      ]
    },
    {
      id: 'el-mas', tipo: 'patron', nivel: 2, sentido: 'el más ___',
      es: { t: '___ es el/la más ___', nota: 'el/la concuerda con el sustantivo; también los/las en plural.' },
      en: { t: '___ is the most ___', nota: 'Con adjetivos cortos se usa the ___est: the fastest, the cheapest.' },
      fr: { t: '___ est le/la plus ___', nota: 'le/la concuerda con el sustantivo; plural: les plus.' },
      it: { t: '___ è il/la più ___', nota: 'il/la concuerda con el sustantivo; plural: i/le più.' },
      de: { t: '___ ist am ___sten', nota: 'En predicado se usa am + superlativo + -sten: am schnellsten, am teuersten.' },
      ja: { t: '___が一番___です', lec: '___がいちばん___です', rom: '___ ga ichiban ___ desu', nota: '一番 (ichiban) va delante del adjetivo. Si hay un grupo de referencia: この中で一番….' },
      ko: { t: '___이/가 가장/제일 ___', rom: '___ i/ga gajang/jeil ___', nota: '가장 es algo más escrito y 제일 muy cotidiano; el último hueco es el adjetivo conjugado.' },
      zh: { t: '___最___', rom: '___ zuì ___', nota: '最 va directamente delante del adjetivo; a menudo no hace falta 是.' },
      ejemplos: [
        {
          es: 'Este café es el más caro', en: 'This coffee is the most expensive', fr: 'Ce café est le plus cher', it: 'Questo caffè è il più caro', de: 'Dieser Kaffee ist am teuersten',
          ja: { t: 'このコーヒーが一番高いです', lec: 'このコーヒーがいちばんたかいです', rom: 'kono kōhī ga ichiban takai desu' },
          ko: { t: '이 커피가 제일 비싸요', rom: 'i keopiga jeil bissayo' },
          zh: { t: '这款咖啡最贵', rom: 'zhè kuǎn kāfēi zuì guì' }
        },
        {
          es: 'El tren es el más rápido', en: 'The train is the fastest', fr: 'Le train est le plus rapide', it: 'Il treno è il più veloce', de: 'Der Zug ist am schnellsten',
          ja: { t: '電車が一番速いです', lec: 'でんしゃがいちばんはやいです', rom: 'densha ga ichiban hayai desu' },
          ko: { t: '기차가 제일 빨라요', rom: 'gichaga jeil ppallayo' },
          zh: { t: '火车最快', rom: 'huǒchē zuì kuài' }
        }
      ]
    },
    {
      id: 'igual-de', tipo: 'patron', nivel: 2, sentido: 'igual de ___ que / tan ___ como',
      es: { t: '___ es tan ___ como ___', alt: [{ t: '___ es igual de ___ que ___', nota: 'Muy natural cuando se compara el grado de una cualidad.' }] },
      en: '___ is as ___ as ___',
      fr: '___ est aussi ___ que ___',
      it: { t: '___ è ___ quanto ___', nota: 'Lo más natural es omitir tanto: caldo quanto quello. Más enfático: tanto ___ quanto.', alt: [{ t: '___ è così ___ come ___', nota: 'También correcto; tanto/così y quanto/come se combinan con bastante libertad.' }] },
      de: '___ ist so ___ wie ___',
      ja: { t: '___は___と同じくらい___です', lec: '___は___とおなじくらい___です', rom: '___ wa ___ to onaji kurai ___ desu', nota: '同じくらい significa «más o menos igual que»; el orden es AはBと同じくらい + adjetivo.' },
      ko: { t: '___은/는 ___만큼 ___', rom: '___ eun/neun ___ mankeum ___', nota: '만큼 marca el punto de referencia; el último hueco es el adjetivo conjugado.' },
      zh: { t: '___跟/和___一样___', rom: '___ gēn/hé ___ yíyàng ___', nota: '跟/和 introduce el segundo término y 一样 significa «igual»: A跟B一样热.' },
      ejemplos: [
        {
          es: 'Este café está tan caliente como ese', en: 'This coffee is as hot as that one', fr: 'Ce café est aussi chaud que celui-là', it: 'Questo caffè è caldo quanto quello', de: 'Dieser Kaffee ist so heiß wie der da',
          ja: { t: 'このコーヒーはそのコーヒーと同じくらい熱いです', lec: 'このコーヒーはそのコーヒーとおなじくらいあついです', rom: 'kono kōhī wa sono kōhī to onaji kurai atsui desu' },
          ko: { t: '이 커피는 그 커피만큼 뜨거워요', rom: 'i keopineun geu keopimankeum tteugeowoyo' },
          zh: { t: '这杯咖啡跟那杯一样热', rom: 'zhè bēi kāfēi gēn nà bēi yíyàng rè' }
        },
        {
          es: 'El autobús es tan barato como el metro', en: 'The bus is as cheap as the subway', fr: 'Le bus est aussi bon marché que le métro', it: 'L\'autobus è economico quanto la metro', de: 'Der Bus ist so billig wie die U-Bahn',
          ja: { t: 'バスは地下鉄と同じくらい安いです', lec: 'バスはちかてつとおなじくらいやすいです', rom: 'basu wa chikatetsu to onaji kurai yasui desu' },
          ko: { t: '버스는 지하철만큼 싸요', rom: 'beoseuneun jihacheolmankeum ssayo' },
          zh: { t: '公交车跟地铁一样便宜', rom: 'gōngjiāochē gēn dìtiě yíyàng piányi' }
        }
      ]
    }
  ]
});
