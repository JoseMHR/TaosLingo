/* Estructuras · El pasado de verdad (A2) */
LINGO.tema('pasado-a2', {
  claves: {
    es: 'En España, «he comido» para hoy y «comí» para ayer; en casi toda Latinoamérica, «comí» para todo.',
    en: 'Con yesterday, last week o ago, jamás present perfect: I ate yesterday, nunca «I have eaten yesterday».',
    fr: 'Ojo al auxiliar: je suis allé, elle est partie. El passé simple de los libros solo hay que reconocerlo.',
    it: 'El imperfetto es casi el nuestro; lo difícil es elegir avere o essere: ho mangiato, sono andato.',
    de: 'Hablando, Perfekt; escribiendo, Präteritum. Pero war y hatte se dicen así también en la conversación.',
    ja: 'Una sola forma para «he comido» y «comí»: ～ました. La costumbre se añade con よく o ～ていました.',
    ko: 'El pasado 았/었 vale para todo; lo difícil son las contracciones: 가+았→갔, 보+았→봤, 하+였→했.',
    zh: '了 no es «pasado»: no va en costumbres (我以前住在…) ni en negaciones (我没去).'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'perfecto-o-indefinido', tipo: 'regla', nivel: 1, sentido: 'he comido o comí: el pasado reciente y el cerrado',
      es: { t: 'he comido (hoy) · comí (ayer)', nota: 'En España, el perfecto para un tiempo que aún no ha acabado (hoy, esta semana, este año) y el indefinido para el tiempo cerrado (ayer, el año pasado). En casi toda Latinoamérica, el indefinido para ambos: hoy comí paella.' },
      en: { t: 'I have eaten · I ate', nota: 'Como en España, pero más estricto: con un momento terminado (yesterday, last year, ago) solo vale el past simple. En EE. UU. el past simple invade terreno del perfecto: Did you eat yet?' },
      fr: { t: 'passé composé para los dos', nota: 'J\'ai mangé vale por «he comido» y por «comí»: hablando no hay que elegir. El passé simple (je mangeai) es de los libros.' },
      it: { t: 'passato prossimo para los dos', nota: 'Ho mangiato cubre «he comido» y «comí» en la conversación, sobre todo en el norte. En el sur y en la literatura se oye el passato remoto: mangiai.' },
      de: { t: 'Perfekt para los dos', nota: 'Ich habe gegessen sirve para «he comido» y «comí» al hablar. El Präteritum (ich aß) es sobre todo escrito, salvo war, hatte y los modales.' },
      ja: { t: '～ました para los dos', rom: '-mashita', nota: 'Una sola forma: 食べました es «he comido» y «comí». El cuándo lo dicen 今日 o 昨日, no el verbo.' },
      ko: { t: '았/었어요 para los dos', rom: '-at/eosseoyo', nota: 'Una sola forma: 먹었어요 es «he comido» y «comí». El cuándo lo dicen 오늘 (hoy) o 어제 (ayer).' },
      zh: { t: 'verbo + 了 · verbo + 过', rom: 'le · guo', nota: '了 marca que la acción se completó; 过, que se ha vivido alguna vez (去过日本, he estado en Japón). Ninguno es un tiempo verbal: el cuándo lo dan 今天, 昨天…' },
      ejemplos: [
        {
          es: 'Este año he viajado mucho', en: 'I\'ve traveled a lot this year', fr: 'Cette année, j\'ai beaucoup voyagé', it: 'Quest\'anno ho viaggiato molto', de: 'Dieses Jahr bin ich viel gereist',
          ja: { t: '今年はたくさん旅行しました', lec: 'ことしはたくさんりょこうしました', rom: 'kotoshi wa takusan ryokō shimashita' },
          ko: { t: '올해는 여행을 많이 했어요', rom: 'olhaeneun yeohaengeul mani haesseoyo' },
          zh: { t: '今年我去了很多地方', rom: 'jīnnián wǒ qù le hěn duō dìfang' }
        },
        {
          es: 'El año pasado viajé mucho', en: 'I traveled a lot last year', fr: 'L\'année dernière, j\'ai beaucoup voyagé', it: 'L\'anno scorso ho viaggiato molto', de: 'Letztes Jahr bin ich viel gereist',
          ja: { t: '去年はたくさん旅行しました', lec: 'きょねんはたくさんりょこうしました', rom: 'kyonen wa takusan ryokō shimashita' },
          ko: { t: '작년에는 여행을 많이 했어요', rom: 'jangnyeoneneun yeohaengeul mani haesseoyo' },
          zh: { t: '去年我去了很多地方', rom: 'qùnián wǒ qù le hěn duō dìfang' }
        }
      ]
    },
    {
      id: 'imperfecto-habitos', tipo: 'regla', nivel: 1, sentido: 'vivía, jugaba: costumbres y descripciones del pasado',
      es: { t: 'imperfecto: -aba, -ía', nota: 'Vivía, jugaba, era: lo que pasaba a menudo o cómo eran las cosas, sin principio ni final. Frente a «viví allí dos años», un periodo cerrado.' },
      en: { t: 'used to + verbo', nota: 'No hay imperfecto: I used to live in Madrid (antes vivía). Con «every day» también vale el past simple. Used to solo existe en pasado: «suelo» es I usually.' },
      fr: { t: 'imparfait: -ais, -ait…', nota: 'Como en español: j\'habitais, je jouais. Se forma sobre el nous del presente: nous jouons → je jouais.' },
      it: { t: 'imperfetto: -avo, -evo, -ivo', nota: 'Casi calcado del español: abitavo, giocavo, ero. Uno de los tiempos más fáciles para un hispanohablante.' },
      de: { t: 'früher + Perfekt o Präteritum', nota: 'No hay imperfecto: la costumbre la dan früher (antes), oft o immer. Früher habe ich in Madrid gewohnt.' },
      ja: { t: '～ていました · よく～ました', rom: '-te imashita · yoku -mashita', nota: '住んでいました (vivía) para estados que duraban; よく + ～ました para costumbres: よくサッカーをしました.' },
      ko: { t: '았/었어요 · -곤 했어요', rom: '-at/eosseoyo · -gon haesseoyo', nota: 'Basta el pasado normal con 예전에 (antes); -곤 했어요 subraya la costumbre: 축구를 하곤 했어요.' },
      zh: { t: '以前 + verbo (sin 了)', rom: 'yǐqián + verbo', nota: '¡Trampa! En costumbres y estados del pasado NO va 了: 我以前住在马德里. Solo aparece si cuentas cuánto duró: 我在马德里住了两年.' },
      ejemplos: [
        {
          es: 'Antes vivía en Madrid', en: 'I used to live in Madrid', fr: 'Avant, j\'habitais à Madrid', it: 'Prima abitavo a Madrid', de: 'Früher habe ich in Madrid gewohnt',
          ja: { t: '以前はマドリードに住んでいました', lec: 'いぜんはマドリードにすんでいました', rom: 'izen wa Madorīdo ni sunde imashita' },
          ko: { t: '예전에는 마드리드에 살았어요', rom: 'yejeoneneun madeurideue sarasseoyo' },
          zh: { t: '我以前住在马德里', rom: 'wǒ yǐqián zhù zài Mǎdélǐ' }
        },
        {
          es: 'De niño jugaba mucho al fútbol', en: 'As a kid, I used to play soccer a lot', fr: 'Petit, je jouais beaucoup au foot', it: 'Da bambino giocavo molto a calcio', de: 'Als Kind habe ich viel Fußball gespielt',
          ja: { t: '子どものころ、よくサッカーをしました', lec: 'こどものころ、よくサッカーをしました', rom: 'kodomo no koro, yoku sakkā o shimashita' },
          ko: { t: '어렸을 때 축구를 자주 했어요', rom: 'eoryeosseul ttae chukgureul jaju haesseoyo' },
          zh: { t: '我小时候常常踢足球', rom: 'wǒ xiǎoshíhou chángcháng tī zúqiú' }
        }
      ]
    },
    {
      id: 'auxiliar-haber-o-ser', tipo: 'regla', nivel: 1, sentido: 'he ido / je suis allé: qué auxiliar lleva el pasado compuesto',
      es: { t: 'haber + participio, siempre', nota: 'He comido, he ido, me he levantado: un solo auxiliar y el participio no cambia. La comodidad se acaba al cruzar la frontera.' },
      en: { t: 'have + participio, siempre', nota: 'Como en español. Trampa propia: she has gone (se ha ido y no está) frente a she has been (ha ido y ha vuelto).' },
      fr: { t: 'avoir o être + participio', nota: 'Être con unos 15 verbos de movimiento o cambio (aller, venir, arriver, partir, naître, mourir, rester, tomber…) y con todos los pronominales. Con être el participio concuerda: elle est partie.' },
      it: { t: 'avere o essere + participio', nota: 'Essere con la mayoría de verbos de movimiento y cambio de estado, con los reflexivos y con piacere; el participio concuerda: siamo andati. La lista es más larga que en francés.' },
      de: { t: 'haben o sein + participio', nota: 'Sein con desplazamientos (gehen, fahren, kommen), cambios de estado (aufstehen, einschlafen) y con sein y bleiben. El participio nunca concuerda.' },
      ja: { t: 'sin auxiliar: ～ました', rom: '-mashita', nota: 'Nada que elegir: 行きました y 食べました se forman igual.' },
      ko: { t: 'sin auxiliar: 았/었어요', rom: '-at/eosseoyo', nota: 'Tampoco hay auxiliar: 갔어요 y 먹었어요 llevan la misma marca.' },
      zh: { t: 'sin auxiliar: verbo + 了', rom: 'verbo + le', nota: '去了, 吃了: ni auxiliar ni participio.' },
      ejemplos: [
        {
          es: 'Mis amigos llegaron ayer', en: 'My friends arrived yesterday', fr: 'Mes amis sont arrivés hier', it: 'I miei amici sono arrivati ieri', de: 'Meine Freunde sind gestern angekommen',
          ja: { t: '友達は昨日着きました', lec: 'ともだちはきのうつきました', rom: 'tomodachi wa kinō tsukimashita' },
          ko: { t: '친구들이 어제 도착했어요', rom: 'chingudeuri eoje dochakaesseoyo' },
          zh: { t: '朋友们昨天到了', rom: 'péngyoumen zuótiān dào le' }
        },
        {
          es: 'Hemos ido a la playa', en: { t: 'We\'ve been to the beach', nota: 'Hemos ido y hemos vuelto: been, no gone.' }, fr: 'Nous sommes allés à la plage', it: 'Siamo andati al mare', de: 'Wir sind an den Strand gegangen',
          ja: { t: '海に行きました', lec: 'うみにいきました', rom: 'umi ni ikimashita' },
          ko: { t: '바다에 갔어요', rom: 'badae gasseoyo' },
          zh: { t: '我们去了海边', rom: 'wǒmen qù le hǎibiān' }
        }
      ]
    },
    {
      id: 'pasado-fondo-y-suceso', tipo: 'regla', nivel: 2, sentido: 'estaba en la ducha cuando sonó el teléfono',
      es: { t: 'imperfecto (fondo) + indefinido (lo que pasa)', nota: 'El imperfecto pinta la escena y el indefinido cuenta lo que la interrumpe: estaba en la ducha cuando sonó el teléfono.' },
      en: { t: 'was + -ing (fondo) + past simple', nota: 'El past continuous hace de imperfecto: I was taking a shower when the phone rang. Con verbos de estado (be, know, have) basta el past simple.' },
      fr: { t: 'imparfait + passé composé', nota: 'La misma lógica que en español: j\'étais sous la douche quand le téléphone a sonné.' },
      it: { t: 'imperfetto + passato prossimo', nota: 'Igual que en español; para la acción en curso, stavo + gerundio: stavo facendo la doccia.' },
      de: { t: 'als + Präteritum', nota: 'No hay imperfecto: el fondo lo da el contexto. Trampa: el «cuando» de una sola vez en el pasado es als, no wenn: als das Telefon klingelte.' },
      ja: { t: '～ていたとき、～ました', rom: '-te ita toki, -mashita', nota: 'El fondo con ～ていた (estaba haciendo) + とき (cuando); lo que pasa, en ～ました.' },
      ko: { t: '-고 있는데 + 았/었어요', rom: '-go inneunde + -at/eosseoyo', nota: 'El fondo con -고 있다 (estar haciendo) + 는데, que deja la frase abierta; lo que ocurre, en pasado. El tiempo lo marca el último verbo.' },
      zh: { t: '在 + verbo + 的时候，… + 了', rom: 'zài + verbo + de shíhou, … le', nota: '在 marca la acción en curso y 的时候 es «cuando»; lo que pasa lleva 了.' },
      ejemplos: [
        {
          es: 'Estaba en la ducha cuando sonó el teléfono', en: 'I was taking a shower when the phone rang', fr: 'J\'étais sous la douche quand le téléphone a sonné', it: 'Ero sotto la doccia quando ha squillato il telefono', de: 'Ich war unter der Dusche, als das Telefon klingelte',
          ja: { t: 'シャワーを浴びていたとき、電話が鳴りました', lec: 'シャワーをあびていたとき、でんわがなりました', rom: 'shawā o abite ita toki, denwa ga narimashita' },
          ko: { t: '샤워하고 있는데 전화가 왔어요', rom: 'syawohago inneunde jeonhwaga wasseoyo' },
          zh: { t: '我在洗澡的时候，电话响了', rom: 'wǒ zài xǐzǎo de shíhou, diànhuà xiǎng le' }
        },
        {
          es: 'Llovía cuando salí de casa', en: 'It was raining when I left home', fr: 'Il pleuvait quand je suis sorti', it: 'Pioveva quando sono uscito di casa', de: 'Es regnete, als ich aus dem Haus ging',
          ja: { t: '家を出たとき、雨が降っていました', lec: 'いえをでたとき、あめがふっていました', rom: 'ie o deta toki, ame ga futte imashita' },
          ko: { t: '집을 나왔을 때 비가 오고 있었어요', rom: 'jibeul nawasseul ttae biga ogo isseosseoyo' },
          zh: { t: '我出门的时候，正在下雨', rom: 'wǒ chūmén de shíhou, zhèngzài xiàyǔ' }
        }
      ]
    },
    {
      id: 'negar-pasado', tipo: 'regla', nivel: 2, sentido: 'no comí, no lo he visto: el pasado en negativo',
      es: { t: 'no + verbo en pasado', nota: 'No comí, no he comido: el «no» delante y el verbo igual que en positivo.' },
      en: { t: 'didn\'t + verbo base', nota: 'El pasado ya lo lleva did, así que el verbo vuelve a la forma base: I didn\'t see, nunca «I didn\'t saw».' },
      fr: { t: 'ne + auxiliar + pas + participio', nota: 'La negación envuelve al auxiliar, no al participio: je n\'ai pas vu, elle n\'est pas venue. Hablando, el ne se cae: j\'ai pas vu.' },
      it: { t: 'non + auxiliar + participio', nota: 'Como en español: non ho visto. Mai y ancora van entre auxiliar y participio: non ho mai visto.' },
      de: { t: 'nicht / kein + participio al final', nota: 'Nicht va justo antes del participio: Ich habe den Film nicht gesehen. Con un sustantivo sin artículo o con ein, kein: Ich habe keinen Kaffee getrunken.' },
      ja: { t: '～ませんでした', rom: '-masen deshita', nota: 'Negativo + でした: 見ませんでした. Para «todavía no» se usa まだ見ていません: 見ませんでした da la ocasión por cerrada.' },
      ko: { t: '안 + verbo en pasado', rom: 'an + verbo', nota: '안 봤어요: no lo vi (no lo hice o no quise). 못 봤어요: no pude verlo. Elegir entre 안 y 못 cambia el mensaje.' },
      zh: { t: '没 + verbo (sin 了)', rom: 'méi + verbo', nota: '¡Trampa! El pasado se niega con 没, nunca con 不, y el 了 desaparece: 我没看, no 我没看了. 不 es para el presente, el futuro o lo que no quieres hacer.' },
      ejemplos: [
        {
          es: 'No vi la película', en: 'I didn\'t see the movie', fr: 'Je n\'ai pas vu le film', it: 'Non ho visto il film', de: 'Ich habe den Film nicht gesehen',
          ja: { t: 'その映画は見ませんでした', lec: 'そのえいがはみませんでした', rom: 'sono eiga wa mimasen deshita' },
          ko: { t: '그 영화는 안 봤어요', rom: 'geu yeonghwaneun an bwasseoyo' },
          zh: { t: '我没看那部电影', rom: 'wǒ méi kàn nà bù diànyǐng' }
        },
        {
          es: 'Ayer no fui a clase', en: 'I didn\'t go to class yesterday', fr: 'Hier, je ne suis pas allé en cours', it: 'Ieri non sono andato a lezione', de: 'Gestern bin ich nicht zum Unterricht gegangen',
          ja: { t: '昨日は授業に行きませんでした', lec: 'きのうはじゅぎょうにいきませんでした', rom: 'kinō wa jugyō ni ikimasen deshita' },
          ko: { t: '어제는 수업에 안 갔어요', rom: 'eojeneun sueobe an gasseoyo' },
          zh: { t: '昨天我没去上课', rom: 'zuótiān wǒ méi qù shàngkè' }
        }
      ]
    },
    {
      id: 'pasado-hablado-escrito', tipo: 'regla', nivel: 3, sentido: 'el pasado de la conversación y el de los libros',
      es: { t: 'el mismo pasado hablado y escrito', nota: 'Comió, fue, dijo: el indefinido sirve para contar en un bar y en una novela. No hace falta un pasado aparte para leer.' },
      en: { t: 'el mismo pasado hablado y escrito', nota: 'He ate, she said: igual en una novela que en la conversación.' },
      fr: { t: 'passé composé (hablado) · passé simple (escrito)', nota: 'Novelas y cuentos narran en passé simple (il mangea, elle partit); hablando no se usa nunca. Basta con reconocerlo al leer.' },
      it: { t: 'passato prossimo · passato remoto', nota: 'Novelas e historia usan el remoto (mangiò, andò); hablando se oye sobre todo en el sur. En el norte, conversación = passato prossimo.' },
      de: { t: 'Perfekt (hablado) · Präteritum (escrito)', nota: 'Hablando: er hat gegessen; en periódicos y novelas: er aß. Excepción: war, hatte y los modales (konnte, musste) se dicen en Präteritum también hablando.' },
      ja: { t: '～ました (cortés) · ～た (llano)', rom: '-mashita · -ta', nota: 'La forma llana 食べた es la de los textos, los diarios y los amigos; ～ました, la de hablar con desconocidos.' },
      ko: { t: '았/었어요 (hablado) · 았/었다 (escrito)', rom: '-at/eosseoyo · -at/eotda', nota: 'Textos, noticias y diarios usan la forma en -다: 먹었다. Hablando con alguien, 먹었어요.' },
      zh: { t: '了 hablado y escrito', rom: 'le', nota: 'No hay formas distintas: el texto escrito usa el mismo 了. Lo escrito formal añade a veces 曾经 (céngjīng, «alguna vez, en otro tiempo») o 已 (yǐ, «ya»).' },
      ejemplos: [
        {
          es: 'Comió y se fue a casa', en: 'He ate and went home',
          fr: { t: 'Il mangea et rentra chez lui', nota: 'Así en una novela; hablando: il a mangé et il est rentré chez lui.' },
          it: { t: 'Mangiò e tornò a casa', nota: 'Así en una novela; hablando, en el norte: ha mangiato ed è tornato a casa.' },
          de: { t: 'Er aß und ging nach Hause', nota: 'Así en una novela; hablando: Er hat gegessen und ist nach Hause gegangen.' },
          ja: { t: '彼は食べて、家に帰った', lec: 'かれはたべて、いえにかえった', rom: 'kare wa tabete, ie ni kaetta', nota: 'Así en un texto; hablando con cortesía: 食べて、家に帰りました.' },
          ko: { t: '그는 밥을 먹고 집에 갔다', rom: 'geuneun babeul meokgo jibe gatda', nota: 'Así en un texto; hablando: 밥을 먹고 집에 갔어요.' },
          zh: { t: '他吃了饭就回家了', rom: 'tā chī le fàn jiù huí jiā le' }
        },
        {
          es: 'Ese día estaba cansado', en: 'I was tired that day', fr: 'Ce jour-là, j\'étais fatigué', it: 'Quel giorno ero stanco',
          de: { t: 'An dem Tag war ich müde', nota: 'Con sein, el Präteritum es lo normal también hablando.' },
          ja: { t: 'その日は疲れていました', lec: 'そのひはつかれていました', rom: 'sono hi wa tsukarete imashita' },
          ko: { t: '그날은 피곤했어요', rom: 'geunareun pigonhaesseoyo' },
          zh: { t: '那天我很累', rom: 'nà tiān wǒ hěn lèi' }
        }
      ]
    }
  ]
});
