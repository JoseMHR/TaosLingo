/* Estructuras · El orden de la frase */
LINGO.tema('orden', {
  claves: {
    de: 'El verbo conjugado va siempre en segunda posición y el infinitivo o participio, al final de la frase.',
    ja: 'El verbo cierra la frase: todo lo demás es flexible, pero el verbo va al final sí o sí.',
    zh: 'El tiempo va antes del verbo: 我明天去 es literalmente «yo mañana ir».'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'orden-basico', tipo: 'regla', nivel: 1, sentido: 'dónde va el verbo',
      nota: 'Cinco idiomas ponen sujeto – verbo – objeto; el alemán amarra el verbo a la 2ª posición; japonés y coreano lo dejan siempre para el final.',
      es: { t: 'sujeto – verbo – objeto', nota: 'Como en inglés, francés, italiano y chino. El sujeto se omite a menudo: «como arroz».' },
      en: { t: 'subject – verb – object', nota: 'El orden es fijo y el sujeto, obligatorio: nunca «eat rice» a secas.' },
      fr: { t: 'sujet – verbe – objet', nota: 'Fijo y con sujeto obligatorio, como en inglés.' },
      it: { t: 'soggetto – verbo – oggetto', nota: 'Como en español, con el sujeto a menudo omitido.' },
      de: { t: 'verbo conjugado en 2ª posición; infinitivo/participio al final', nota: 'Ich muss morgen arbeiten (tengo que trabajar mañana): muss en 2ª posición y arbeiten cerrando la frase.' },
      ja: { t: '～は ～を ～ます', rom: '~wa ~o ~masu', nota: 'Verbo siempre al final. Las partículas marcan cada papel: は (wa) el tema, を (o) el objeto.' },
      ko: { t: '～은/는 ～을/를 ～요', rom: '~eun/neun ~eul/reul ~yo', nota: 'Igual que el japonés: verbo al final. 은/는 marcan el tema (o contraste) y 을/를 el objeto; el sujeto se señala con 이/가.' },
      zh: { t: 'sujeto + verbo + objeto', rom: 'sujeto + verbo + objeto', nota: 'Como en español, pero más rígido: sin casos ni conjugación, el orden es lo que marca quién hace qué.' },
      ejemplos: [
        {
          es: 'Yo como arroz', en: 'I eat rice', fr: 'Je mange du riz', it: 'Mangio riso', de: 'Ich esse Reis',
          ja: { t: '私はご飯を食べます', lec: 'わたしはごはんをたべます', rom: 'watashi wa gohan o tabemasu', lit: 'yo-arroz-comer' },
          ko: { t: '저는 밥을 먹어요', rom: 'jeoneun babeul meogeoyo' },
          zh: { t: '我吃米饭', rom: 'wǒ chī mǐfàn' }
        }
      ]
    },
    {
      id: 'orden-tiempo', tipo: 'regla', nivel: 2, sentido: 'dónde va «mañana», «ayer», «hoy»',
      es: { t: 'mañana al principio o al final', nota: 'Flexible: «Mañana voy» o «Voy mañana».' },
      en: { t: 'tomorrow al final (o al principio)', nota: 'I\'m going tomorrow; al principio para dar énfasis: Tomorrow I\'m going.' },
      fr: { t: 'demain al principio o al final', nota: 'Flexible, como en español: Demain, je vais… / Je vais… demain.' },
      it: { t: 'domani al principio o al final', nota: 'Flexible, como en español.' },
      de: { t: 'tiempo antes que lugar', nota: 'Primero cuándo, luego dónde: Ich fahre morgen in die Stadt. Si «mañana» abre la frase, el verbo sigue en 2ª posición y el sujeto va detrás: Morgen fahre ich…' },
      ja: { t: '明日 + frase + verbo', lec: 'あした + frase + verbo', rom: 'ashita + frase + verbo', nota: 'El tiempo va al principio (o tras el tema: 私は明日…) y el verbo sigue cerrando: 明日、行きます (ashita, ikimasu).' },
      ko: { t: '내일 + frase + verbo', rom: 'naeil + frase + verbo', nota: 'Como en japonés: el tiempo al principio y el verbo al final.' },
      zh: { t: 'sujeto + 明天 + verbo', rom: 'sujeto + míngtiān + verbo', nota: '¡Nunca al final! El tiempo va antes del verbo, tras el sujeto o delante de él: 我明天去 / 明天我去 (wǒ míngtiān qù), lit. «yo mañana ir».' },
      ejemplos: [
        {
          es: 'Mañana voy al centro', en: 'I\'m going to the city center tomorrow', fr: 'Demain, je vais au centre-ville', it: 'Domani vado in centro', de: 'Morgen fahre ich in die Stadt',
          ja: { t: '明日、街に行きます', lec: 'あした、まちにいきます', rom: 'ashita, machi ni ikimasu' },
          ko: { t: '내일 시내에 가요', rom: 'naeil sinaee gayo' },
          zh: { t: '我明天去市中心', rom: 'wǒ míngtiān qù shìzhōngxīn', lit: 'yo mañana ir centro' }
        }
      ]
    }
  ]
});
