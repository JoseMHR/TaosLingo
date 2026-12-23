/* Estructuras · Las partículas */
LINGO.tema('particulas', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    ja: 'Las partículas van detrás de la palabra y dicen qué papel tiene: は tema, が sujeto, を objeto, に destino o punto, で escenario de la acción y の relación.',
    ko: 'La lógica es casi la del japonés, pero muchas partículas tienen dos formas según la última letra: 은/는, 이/가 y 을/를.',
    zh: 'El chino no marca sujeto ni objeto con partículas: lo resuelve el orden de palabras. Sí usa 的 para la relación y partículas de final de frase como 了, 吗 o 吧.'
  },
  items: [
    {
      id: 'particula-tema', tipo: 'regla', nivel: 1, grupo: 'Sujeto y tema', sentido: 'marca el tema de la frase: は / 은는',
      es: { t: 'orden y énfasis', aprox: true, nota: 'No hay partícula: el tema suele ir al principio o se introduce con «en cuanto a…».' },
      en: { t: 'word order and emphasis', aprox: true, nota: 'No hay partícula: el tema se coloca al principio o se introduce con as for….' },
      fr: { t: 'ordre et mise en avant', aprox: true, nota: 'No hay partícula: se usa el orden, la entonación o una estructura como quant à….' },
      it: { t: 'ordine e enfasi', aprox: true, nota: 'No hay partícula: el tema se pone delante o se introduce con quanto a….' },
      de: { t: 'Wortstellung und Betonung', aprox: true, nota: 'No hay partícula: el tema suele ocupar la primera posición, con el verbo siempre segundo.' },
      ja: { t: 'tema + は', rom: '~ + wa', nota: 'Se escribe は pero se pronuncia wa. Presenta el tema o el contraste: «hablando de esto…».' },
      ko: { t: 'tema + 은/는', rom: '~ + eun/neun', nota: '은 tras consonante y 는 tras vocal. Marca tema y también contraste.' },
      zh: { t: 'no existe (没有): tema al principio + pausa', aprox: true, rom: 'méiyǒu', nota: 'No hay partícula: el tema puede ir separado al principio y luego comentarse.' },
      ejemplos: [
        {
          es: 'El café me gusta', en: 'Coffee, I like', fr: 'Le café, je l\'aime', it: 'Il caffè mi piace', de: 'Kaffee mag ich',
          ja: { t: 'コーヒーは好きです', lec: 'コーヒーはすきです', rom: 'kōhī wa suki desu' },
          ko: { t: '커피는 좋아요', rom: 'keopineun joayo' },
          zh: { t: '咖啡，我喜欢', rom: 'kāfēi, wǒ xǐhuan' }
        }
      ]
    },
    {
      id: 'particula-sujeto', tipo: 'regla', nivel: 1, grupo: 'Sujeto y tema', sentido: 'marca el sujeto gramatical: が / 이가',
      es: { t: 'sujeto + verbo', aprox: true, nota: 'No hay partícula: el sujeto se reconoce por el orden y la concordancia del verbo.' },
      en: { t: 'subject + verb', aprox: true, nota: 'El orden fijo muestra quién hace la acción; el sujeto casi nunca se omite.' },
      fr: { t: 'sujet + verbe', aprox: true, nota: 'El orden y la concordancia identifican al sujeto.' },
      it: { t: 'soggetto + verbo', aprox: true, nota: 'La concordancia del verbo suele bastar y el sujeto puede omitirse.' },
      de: { t: 'nominativo + verbo en 2ª posición', aprox: true, nota: 'El caso nominativo marca el sujeto; se ve sobre todo en artículos y pronombres.' },
      ja: { t: 'sujeto + が', rom: '~ + ga', nota: 'が presenta o enfoca quién/qué hace la acción; no es simplemente equivalente a は.' },
      ko: { t: 'sujeto + 이/가', rom: '~ + i/ga', nota: '이 tras consonante y 가 tras vocal. Marca el sujeto gramatical o el foco de la información.' },
      zh: { t: 'no existe (没有): sujeto antes del verbo', aprox: true, rom: 'méiyǒu', nota: 'No hay partícula ni concordancia: el orden lo decide.' },
      ejemplos: [
        {
          es: 'El gato bebe agua', en: 'The cat drinks water', fr: 'Le chat boit de l\'eau', it: 'Il gatto beve acqua', de: 'Die Katze trinkt Wasser',
          ja: { t: '猫が水を飲みます', lec: 'ねこがみずをのみます', rom: 'neko ga mizu o nomimasu' },
          ko: { t: '고양이가 물을 마셔요', rom: 'goyangiga mureul masyeoyo' },
          zh: { t: '猫喝水', rom: 'māo hē shuǐ' }
        }
      ]
    },
    {
      id: 'particula-objeto', tipo: 'regla', nivel: 1, grupo: 'Objeto y lugar', sentido: 'marca el objeto directo: を / 을를',
      es: { t: 'verbo + objeto', aprox: true, nota: 'El objeto suele ir detrás del verbo; con personas puede aparecer la «a personal».' },
      en: { t: 'verb + object', aprox: true, nota: 'El objeto va detrás del verbo, sin marca especial en el sustantivo.' },
      fr: { t: 'verbe + objet', aprox: true, nota: 'El objeto va detrás del verbo; los pronombres cambian de posición.' },
      it: { t: 'verbo + oggetto', aprox: true, nota: 'El objeto va detrás del verbo y no lleva una marca fija.' },
      de: { t: 'acusativo tras el verbo', aprox: true, nota: 'La función sí se marca por caso: der Mann → den Mann en masculino.' },
      ja: { t: 'objeto + を', rom: '~ + o', nota: 'Se escribe を y se pronuncia o. Marca lo que recibe directamente la acción.' },
      ko: { t: 'objeto + 을/를', rom: '~ + eul/reul', nota: '을 tras consonante y 를 tras vocal. Hablando se omite mucho si el contexto es claro.' },
      zh: { t: 'no existe (没有): verbo + objeto', aprox: true, rom: 'méiyǒu', nota: 'No hay partícula: el objeto se coloca detrás del verbo.' },
      ejemplos: [
        {
          es: 'Leo un libro', en: 'I read a book', fr: 'Je lis un livre', it: 'Leggo un libro', de: 'Ich lese ein Buch',
          ja: { t: '本を読みます', lec: 'ほんをよみます', rom: 'hon o yomimasu' },
          ko: { t: '책을 읽어요', rom: 'chaegeul ilgeoyo' },
          zh: { t: '我看书', rom: 'wǒ kàn shū' }
        }
      ]
    },
    {
      id: 'particula-lugar-tiempo', tipo: 'regla', nivel: 1, grupo: 'Objeto y lugar', sentido: 'marca destino, ubicación o momento: に / 에',
      es: { t: 'a / en + lugar o momento', aprox: true, nota: 'Las preposiciones hacen ese trabajo: a la estación, en casa, a las tres.' },
      en: { t: 'to / in / at + place or time', aprox: true, nota: 'Las preposiciones reparten destino, posición y hora.' },
      fr: { t: 'à / en + lieu ou moment', aprox: true, nota: 'Las preposiciones marcan destino, lugar y momento.' },
      it: { t: 'a / in + luogo o momento', aprox: true, nota: 'Las preposiciones marcan destino, posición y hora.' },
      de: { t: 'nach/zu/in/an + lugar; um + hora', aprox: true, nota: 'Las preposiciones cambian según destino, posición o tiempo y pueden exigir caso.' },
      ja: { t: 'lugar/momento + に', rom: '~ + ni', nota: 'Marca destino, ubicación estática y punto temporal: 駅に, 三時に.' },
      ko: { t: 'lugar/momento + 에', rom: '~ + e', nota: 'Marca destino, ubicación estática y momento: 역에, 세 시에.' },
      zh: { t: '在 + lugar · hora sin preposición', aprox: true, rom: 'zài + ~', nota: '在 sirve para estar en un lugar; la hora suele ir desnuda antes del verbo.' },
      ejemplos: [
        {
          es: 'Voy a la estación', en: 'I\'m going to the station', fr: 'Je vais à la gare', it: 'Vado alla stazione', de: 'Ich gehe zum Bahnhof',
          ja: { t: '駅に行きます', lec: 'えきにいきます', rom: 'eki ni ikimasu' },
          ko: { t: '역에 가요', rom: 'yeoge gayo' },
          zh: { t: '我去火车站', rom: 'wǒ qù huǒchēzhàn' }
        },
        {
          es: 'El tren llega a las tres', en: 'The train arrives at three', fr: 'Le train arrive à trois heures', it: 'Il treno arriva alle tre', de: 'Der Zug kommt um drei Uhr an',
          ja: { t: '電車は三時に着きます', lec: 'でんしゃはさんじにつきます', rom: 'densha wa sanji ni tsukimasu' },
          ko: { t: '기차는 세 시에 도착해요', rom: 'gichaneun se sie dochakaeyo' },
          zh: { t: '火车三点到', rom: 'huǒchē sān diǎn dào' }
        }
      ]
    },
    {
      id: 'particula-en-accion', tipo: 'regla', nivel: 2, grupo: 'Objeto y lugar', sentido: 'lugar donde ocurre la acción: で / 에서',
      es: { t: 'en + lugar', aprox: true, nota: 'La preposición «en» indica dónde sucede la acción: trabajo en la oficina.' },
      en: { t: 'at / in + place', aprox: true, nota: 'At e in indican dónde sucede la acción.' },
      fr: { t: 'à / dans + lieu', aprox: true, nota: 'Las preposiciones indican el lugar de la acción.' },
      it: { t: 'a / in + luogo', aprox: true, nota: 'Las preposiciones indican el lugar de la acción.' },
      de: { t: 'in/an/bei + lugar', aprox: true, nota: 'Las preposiciones locales marcan dónde ocurre la acción, normalmente con dativo si no hay movimiento.' },
      ja: { t: 'lugar + で + acción', rom: '~ + de + ~', nota: 'で marca el escenario donde ocurre la acción. Ojo: también marca medio o instrumento.' },
      ko: { t: 'lugar + 에서 + acción', rom: '~ + eseo + ~', nota: '에서 marca el lugar donde ocurre la acción; no hay que confundirlo con 에, que marca destino o el lugar donde se está.' },
      zh: { t: '在 + lugar + verbo', rom: 'zài + ~ + ~', nota: '在 antes del lugar indica dónde se realiza la acción.' },
      ejemplos: [
        {
          es: 'Trabajo en la oficina', en: 'I work at the office', fr: 'Je travaille au bureau', it: 'Lavoro in ufficio', de: 'Ich arbeite im Büro',
          ja: { t: '会社で働きます', lec: 'かいしゃではたらきます', rom: 'kaisha de hatarakimasu' },
          ko: { t: '회사에서 일해요', rom: 'hoesaeseo ilhaeyo' },
          zh: { t: '我在公司工作', rom: 'wǒ zài gōngsī gōngzuò' }
        }
      ]
    },
    {
      id: 'particula-posesion', tipo: 'regla', nivel: 1, grupo: 'Objeto y lugar', sentido: 'posesión y relación: の / 의 / 的',
      es: { t: 'de + poseedor', aprox: true, nota: 'No hay partícula tras el poseedor; la relación se construye con «de»: el libro de María.' },
      en: { t: 'of + owner / apostrophe s', aprox: true, nota: 'Se usa of o el genitivo sajón \'s, que, como の, va detrás del poseedor: Maria\'s book.' },
      fr: { t: 'de + possesseur', aprox: true, nota: 'La relación se construye con de: le livre de Marie.' },
      it: { t: 'di + possessore', aprox: true, nota: 'La relación se construye con di: il libro di Maria.' },
      de: { t: 'von + poseedor / genitivo', aprox: true, nota: 'Se usa von o el genitivo; no es una partícula pospuesta como の.' },
      ja: { t: 'poseedor + の + cosa', rom: '~ + no + ~', nota: 'の une dos sustantivos y marca posesión o relación: 私の本, 日本の車.' },
      ko: { t: 'poseedor + 의 + cosa', rom: '~ + ui + ~', nota: '의 une dos sustantivos como の, aunque en la conversación se omite muy a menudo.' },
      zh: { t: 'poseedor + 的 + cosa', rom: '~ + de + ~', nota: '的 sí funciona de forma muy parecida: une poseedor o descripción con el sustantivo.' },
      ejemplos: [
        {
          es: 'el libro de María', en: 'Maria\'s book', fr: 'le livre de Marie', it: 'il libro di Maria', de: 'Marias Buch',
          ja: { t: 'マリアの本', lec: 'マリアのほん', rom: 'Maria no hon' },
          ko: { t: '마리아의 책', rom: 'Maria-ui chaek' },
          zh: { t: '玛丽亚的书', rom: 'Mǎlìyà de shū' }
        },
        {
          es: 'mi casa', en: 'my house', fr: 'ma maison', it: 'la mia casa', de: 'mein Haus',
          ja: { t: '私の家', lec: 'わたしのいえ', rom: 'watashi no ie' },
          ko: { t: '제 집', rom: 'je jip', nota: 'Con pronombre se usa mucho 제 en vez de 저의.' },
          zh: { t: '我的家', rom: 'wǒ de jiā' }
        }
      ]
    }
  ]
});
