/* Estructuras · Este, ese y aquel */
LINGO.tema('demostrativos', {
  claves: {
    es: 'El español distingue tres distancias: este (conmigo), ese (contigo) y aquel (lejos de los dos).',
    ja: 'La distinción clave no es solo la distancia: これ/それ/あれ van solos y この/その/あの llevan nombre detrás.',
    ko: '이, 그 y 저 también hacen tres distancias; para ir solos aparecen formas como 이것, 그것 y 저것.',
    zh: '这/那 necesitan normalmente un clasificador antes del sustantivo: 这本书, no 这书.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'este-demo', tipo: 'regla', nivel: 1, sentido: 'este/esta: lo cercano al hablante',
      es: { t: 'este/esta + nombre · esto solo', nota: 'este libro, esta mesa; esto cuando no se nombra o es una idea.' },
      en: { t: 'this (+ noun)', nota: 'Sirve solo y con nombre: this is expensive, this book.' },
      fr: { t: 'ce/cet/cette + nombre · ça/ceci solo', nota: 'ce livre, cet hôtel, cette table. Solo: ça al hablar, ceci/cela por escrito; delante de être, c\': c\'est cher.' },
      it: { t: 'questo/questa + nombre · questo solo', nota: 'questo libro, questa casa; questo también puede ir solo.' },
      de: { t: 'dieser/diese/dieses + nombre · dies/das solo', nota: 'dieses Buch; la forma se adapta al género y caso. Hablando, das sustituye muchísimo al demostrativo solo.' },
      ja: { t: 'これ solo · この + nombre', rom: 'kore solo · kono + nombre', nota: 'Distinción clave: これ no puede llevar nombre detrás; con nombre hay que usar この.' },
      ko: { t: '이것 solo · 이 + nombre', rom: 'igeot solo · i + nombre', nota: 'Al hablar, 이것 se reduce a 이거 (y 이것은 a 이건); 이 va pegado al nombre: 이 책.' },
      zh: { t: '这/这个 solo · 这 + clasificador + nombre', rom: 'zhè/zhège solo · zhè + clasificador + nombre', nota: 'Con nombre se necesita clasificador: 这本书. 个 es el comodín si no sabes cuál usar.' },
      ejemplos: [
        {
          es: 'Esto es caro', en: 'This is expensive', fr: 'C\'est cher', it: 'Questo è caro', de: 'Das ist teuer',
          ja: { t: 'これは高いです', lec: 'これはたかいです', rom: 'kore wa takai desu' },
          ko: { t: '이건 비싸요', rom: 'igeon bissayo' },
          zh: { t: '这个很贵', rom: 'zhège hěn guì' }
        },
        {
          es: 'Este libro es caro', en: 'This book is expensive', fr: 'Ce livre est cher', it: 'Questo libro è caro', de: 'Dieses Buch ist teuer',
          ja: { t: 'この本は高いです', lec: 'このほんはたかいです', rom: 'kono hon wa takai desu' },
          ko: { t: '이 책은 비싸요', rom: 'i chaegeun bissayo' },
          zh: { t: '这本书很贵', rom: 'zhè běn shū hěn guì' }
        }
      ]
    },
    {
      id: 'ese-demo', tipo: 'regla', nivel: 1, sentido: 'ese/esa: lo cercano al oyente o no tan cercano',
      es: { t: 'ese/esa + nombre · eso solo', nota: 'ese libro, esa mesa; eso cuando no se nombra.' },
      en: { t: 'that (+ noun)', nota: 'El inglés solo separa this/that; that cubre gran parte de ese y aquel.' },
      fr: { t: 'ce/cet/cette…-là · cela solo', nota: 'El francés no distingue dos lejanías en el demostrativo básico; -là lo aleja de «este»: ce livre-là.' },
      it: { t: 'quel/quello/quella + nombre · quello solo', nota: 'El italiano tiene dos distancias en uso normal: questo/questa cerca y quello/quella lejos.' },
      de: { t: 'das/der/die + nombre · das solo', nota: 'En la conversación der/die/das (acentuado, a menudo con da) es lo habitual; jener suena escrito o contrastivo. El alemán tampoco separa ese de aquel de forma estable.' },
      ja: { t: 'それ solo · その + nombre', rom: 'sore solo · sono + nombre', nota: 'それ/その se asocia a lo cercano al oyente o ya mencionado; con nombre hay que usar その.' },
      ko: { t: '그것 solo · 그 + nombre', rom: 'geugeot solo · geu + nombre', nota: 'Al hablar, 그것 se reduce a 그거 (y 그것은 a 그건); 그 va delante del nombre. También sirve para algo ya mencionado.' },
      zh: { t: '那/那个 solo · 那 + clasificador + nombre', rom: 'nà/nàge solo · nà + clasificador + nombre', nota: 'El chino solo tiene la oposición 这/那; con nombre vuelve el clasificador: 那本书.' },
      ejemplos: [
        {
          es: 'Eso es caro', en: 'That is expensive', fr: 'Ça, c\'est cher', it: 'Quello è caro', de: 'Das ist teuer',
          ja: { t: 'それは高いです', lec: 'それはたかいです', rom: 'sore wa takai desu' },
          ko: { t: '그건 비싸요', rom: 'geugeon bissayo' },
          zh: { t: '那个很贵', rom: 'nàge hěn guì' }
        },
        {
          es: 'Ese libro es caro', en: 'That book is expensive', fr: 'Ce livre-là est cher', it: 'Quel libro è caro', de: 'Das Buch da ist teuer',
          ja: { t: 'その本は高いです', lec: 'そのほんはたかいです', rom: 'sono hon wa takai desu' },
          ko: { t: '그 책은 비싸요', rom: 'geu chaegeun bissayo' },
          zh: { t: '那本书很贵', rom: 'nà běn shū hěn guì' }
        }
      ]
    },
    {
      id: 'aquel', tipo: 'regla', nivel: 2, sentido: 'aquel: lo lejano a ambos',
      nota: 'Comparación clave: español, japonés y coreano tienen tres distancias; inglés, francés, italiano, alemán y chino tienen dos y añaden «ahí/allí» si hace falta.',
      es: { t: 'aquel/aquella + nombre · aquello solo', nota: 'Lejos del hablante y del oyente, física o mentalmente: aquella casa, aquello fue difícil.' },
      en: { t: 'that … over there', aprox: true, nota: 'No hay una tercera forma: se refuerza that con over there si hace falta precisar.' },
      fr: { t: 'ce/cette… là-bas', aprox: true, nota: 'No hay una tercera serie; là-bas («allí») añade la distancia.' },
      it: { t: 'quello/quella… laggiù', aprox: true, nota: 'Quello ya es el demostrativo lejano; laggiù refuerza que está lejos de ambos.' },
      de: { t: 'jener/jene/jenes · das da drüben', aprox: true, nota: 'Jener existe, pero suena escrito o contrastivo; en la calle se dice das da drüben. No es una tercera distancia sistemática.' },
      ja: { t: 'あれ solo · あの + nombre', rom: 'are solo · ano + nombre', nota: 'あれ/あの señala lo lejano a ambos; con nombre se usa あの.' },
      ko: { t: '저것 solo · 저 + nombre', rom: 'jeogeot solo · jeo + nombre', nota: 'Al hablar, 저것 se reduce a 저거 (y 저것은 a 저건); 저 delante del nombre marca lo lejano a ambos.' },
      zh: { t: '那 + clasificador + nombre (+ 那边)', aprox: true, rom: 'nà + clasificador + nombre (+ nàbiān)', nota: 'Solo hay 这/那; 那边 («allí») ayuda a precisar la lejanía.' },
      ejemplos: [
        {
          es: 'Aquel libro es caro', en: 'That book over there is expensive', fr: 'Ce livre là-bas est cher', it: 'Quel libro laggiù è caro', de: 'Das Buch da drüben ist teuer',
          ja: { t: 'あの本は高いです', lec: 'あのほんはたかいです', rom: 'ano hon wa takai desu' },
          ko: { t: '저 책은 비싸요', rom: 'jeo chaegeun bissayo' },
          zh: { t: '那边那本书很贵', rom: 'nàbiān nà běn shū hěn guì' }
        },
        {
          es: '¿Qué es aquello?', en: 'What is that over there?', fr: 'Qu\'est-ce que c\'est, là-bas ?', it: 'Cos\'è quello laggiù?', de: 'Was ist das da drüben?',
          ja: { t: 'あれは何ですか', lec: 'あれはなんですか', rom: 'are wa nan desu ka' },
          ko: { t: '저건 뭐예요?', rom: 'jeogeon mwoyeyo?' },
          zh: { t: '那边那个是什么？', rom: 'nàbiān nàge shì shénme?' }
        }
      ]
    }
  ]
});
