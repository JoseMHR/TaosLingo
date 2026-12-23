/* Estructuras · Género y artículos */
LINGO.tema('genero-articulos', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    de: 'Tres géneros sin regla fiable: das Mädchen (la niña) es neutro. Aprende cada sustantivo con su artículo.',
    en: 'The vale para todo: ni género ni declinaciones. Uno de los grandes alivios del inglés.',
    ja: 'Ni género ni artículos: 猫 es «gato», «el gato», «una gata» o «los gatos» a la vez.'
  },
  items: [
    {
      id: 'el-genero', tipo: 'regla', nivel: 2, sentido: 'los sustantivos tienen género (o no)',
      es: { t: 'el (m) / la (f)', nota: 'Cada sustantivo tiene género y hay que aprenderlo con la palabra.' },
      en: { t: 'sin género: the para todo', nota: 'Los sustantivos no tienen género. ¡Alivio!' },
      fr: { t: 'le (m) / la (f)', nota: 'Como el español, pero el género a menudo NO coincide: el problema es le problème (m) y la playa es la plage (f).' },
      it: { t: 'il/lo (m) / la (f)', nota: 'Suele coincidir con el español; el masculino tiene dos formas: il gatto, pero lo zio.' },
      de: { t: 'der (m) / die (f) / das (n)', nota: 'Tres géneros sin regla fiable: das Mädchen (la niña) es neutro. Apréndelo siempre junto con la palabra.' },
      ja: { t: 'no existe (なし)', rom: 'nashi', nota: 'Ni género ni artículos: 猫 (neko) es «gato», «el gato» o «los gatos» a la vez.' },
      ko: { t: 'no existe (없음)', rom: 'eopseum', nota: 'Ni género ni artículos: 고양이 (goyangi) vale para todo.' },
      zh: { t: 'no existe (没有)', rom: 'méiyǒu', nota: 'Ni género ni artículos: 猫 (māo) es «gato», «la gata», «los gatos»… lo que haga falta.' },
      ejemplos: [
        {
          es: 'el sol y la luna', en: 'the sun and the moon', fr: 'le soleil et la lune', it: 'il sole e la luna',
          de: { t: 'die Sonne und der Mond', nota: '¡Al revés que en español! El sol es femenino y la luna, masculino.' },
          ja: { t: '太陽と月', lec: 'たいようとつき', rom: 'taiyō to tsuki' },
          ko: { t: '태양과 달', rom: 'taeyanggwa dal' },
          zh: { t: '太阳和月亮', rom: 'tàiyáng hé yuèliang' }
        }
      ]
    },
    {
      id: 'los-articulos', tipo: 'regla', nivel: 2, sentido: 'el/la vs un/una, y cuándo hacen falta',
      es: { t: 'el/la/los/las · un/una', nota: 'Definido para lo conocido, indefinido para uno cualquiera. En general se usa más artículo que en inglés.' },
      en: { t: 'the · a(n)', nota: 'the para lo conocido, a/an para uno cualquiera. No cambia nunca de forma.' },
      fr: { t: 'le/la/les · un/une · du/de la', nota: 'Ojo al partitivo, que el español no tiene: du pain (pan, en general), de l\'eau (agua).' },
      it: { t: 'il/lo/la/i/gli/le · un/una', nota: 'Como en español, con el extra del masculino il/lo y su plural i/gli. El partitivo del/della es frecuente pero no obligatorio.' },
      de: { t: 'der/die/das · ein/eine — y cambian por caso', nota: 'El artículo se flexiona: der Mann → den Mann en acusativo. De momento basta saber que cambia.' },
      ja: { t: 'no hay; この・その・あの para «este/ese/aquel»', rom: 'kono · sono · ano', nota: 'Si hace falta precisar, se usan demostrativos delante del sustantivo.' },
      ko: { t: 'no hay; 이・그・저 para «este/ese/aquel»', rom: 'i · geu · jeo', nota: 'Como en japonés: 이 책 (este libro), 그 책 (ese libro).' },
      zh: { t: 'no hay; 这・那 para «este/ese»', rom: 'zhè · nà', nota: '这 (este) y 那 (ese) + clasificador si hace falta: 这本书 (este libro).' },
      ejemplos: [
        {
          es: 'Quiero pan', en: 'I want some bread',
          fr: { t: 'Je veux du pain', nota: 'El partitivo du («algo de») es obligatorio donde el español no pone nada.' },
          it: 'Voglio del pane', de: 'Ich möchte Brot',
          ja: { t: 'パンがほしいです', rom: 'pan ga hoshii desu' },
          ko: { t: '빵 주세요', rom: 'ppang juseyo', nota: 'Lo natural es pedirlo («deme pan»); 원해요 suena a libro.' },
          zh: { t: '我要面包', rom: 'wǒ yào miànbāo' }
        }
      ]
    },
    {
      id: 'trucos-genero', tipo: 'regla', nivel: 2, sentido: 'cómo adivinar el género por la terminación',
      es: { t: '-ción, -dad, -tad, -eza → femenino', nota: 'la nación, la ciudad, la libertad, la belleza. Ojo: muchas palabras en -ma de origen griego son masculinas (el problema, el tema), aunque otras no (la cama, la forma).' },
      en: { t: 'no hace falta', nota: 'No hay género que adivinar.' },
      fr: { t: '-tion, -té, -ette → femenino', nota: 'la nation, la liberté. Y -ment, -age (casi) siempre masculino: le fromage.' },
      it: { t: '-o → masculino, -a → femenino (casi siempre)', nota: 'il gatto, la casa. Ojo a las excepciones: la mano, il problema.' },
      de: { t: '-ung, -heit, -keit, -schaft, -ion → siempre die', nota: 'die Zeitung, die Freiheit, die Freundschaft: estos sufijos no fallan. Y -chen es neutro: das Mädchen.' },
      ja: { t: 'no hace falta (なし)', rom: 'nashi', nota: 'No hay género que adivinar.' },
      ko: { t: 'no hace falta (없음)', rom: 'eopseum', nota: 'No hay género que adivinar.' },
      zh: { t: 'no hace falta (没有)', rom: 'méiyǒu', nota: 'No hay género que adivinar.' },
      ejemplos: [
        {
          es: 'la libertad', en: 'freedom', fr: 'la liberté', it: 'la libertà',
          de: { t: 'die Freiheit', nota: 'El sufijo -heit garantiza el femenino: femenina en los cuatro idiomas con género.' },
          ja: { t: '自由', lec: 'じゆう', rom: 'jiyū' },
          ko: { t: '자유', rom: 'jayu' },
          zh: { t: '自由', rom: 'zìyóu' }
        }
      ]
    }
  ]
});
