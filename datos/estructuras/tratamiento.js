/* Estructuras · Tú y usted */
LINGO.tema('tratamiento', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    ja: 'No existe el tuteo como tal: se evita el pronombre «tú» y la cortesía va dentro del verbo (です/ます).',
    ko: 'La cortesía no es una palabra sino un nivel gramatical: el verbo entero cambia (존댓말).',
    en: 'You vale para todo el mundo: la cortesía va en las palabras (please, could you…), no en el pronombre.'
  },
  items: [
    {
      id: 'tu-o-usted', tipo: 'regla', nivel: 1, sentido: 'cuándo tutear y cuándo no',
      es: { t: 'tú / usted', nota: 'En España, tú casi siempre, también en el trabajo; usted queda para personas mayores y situaciones muy formales.' },
      en: { t: 'you para todo', nota: 'No hay distinción: la cortesía va en las palabras (please, could you…?) y en sir/ma\'am.' },
      fr: { t: 'tu / vous', nota: 'Vous por defecto con desconocidos, mayores y en el trabajo al principio; tutear a quien no toca es una falta real.' },
      it: { t: 'tu / Lei', nota: 'Lei (con el verbo en 3ª persona) con desconocidos y clientes, aunque cada vez menos entre jóvenes.' },
      de: { t: 'du / Sie', nota: 'Sie (siempre con mayúscula) hasta que te ofrezcan el du, normalmente la persona mayor o de más rango.' },
      ja: { t: '～さん + です/ます', rom: '-san + desu/masu', nota: 'No hay tuteo como tal: se evita el pronombre (あなた puede sonar hasta brusco), se usa el nombre + さん y la cortesía va dentro del verbo.' },
      ko: { t: '～씨 + -요 (존댓말)', rom: '-ssi + -yo (jondaenmal)', nota: 'Igual que en japonés: se evita decir «tú» y la cortesía es un nivel gramatical que cambia el verbo entero (-요, o más formal -습니다). En llano entre amigos: 반말 (banmal).' },
      zh: { t: '你 / 您', rom: 'nǐ / nín', nota: 'Simple: 您 se escribe con 你 y 心 (corazón) debajo, pero se pronuncia nín. Para clientes y personas mayores; en la vida diaria, 你 casi siempre.' },
      ejemplos: [
        {
          es: '¿Cómo está usted?', en: 'How are you?', fr: 'Comment allez-vous ?', it: 'Come sta?', de: 'Wie geht es Ihnen?',
          ja: { t: 'お元気ですか', lec: 'おげんきですか', rom: 'ogenki desu ka' },
          ko: { t: '어떻게 지내세요?', rom: 'eotteoke jinaeseyo?' },
          zh: { t: '您最近好吗？', rom: 'nín zuìjìn hǎo ma?' }
        }
      ]
    },
    {
      id: 'como-llamar', tipo: 'regla', nivel: 2, sentido: 'señor, señora, Mr, Ms…',
      es: { t: 'señor/señora (+ apellido)', nota: 'En España el apellido se usa poco; «señor/señora» a secas sirve para llamar la atención de un desconocido.' },
      en: { t: 'Mr./Ms. + apellido', nota: 'Ms. (miz) es lo seguro con mujeres si no sabes si está casada. Sin saber el nombre: sir/ma\'am.' },
      fr: { t: 'Monsieur/Madame (+ apellido)', nota: '«Bonjour Madame» a secas es lo correcto y muy usado; nunca se usa el apellido solo.' },
      it: { t: 'Signor/Signora (+ apellido)', nota: 'Con apellido, Signor pierde la -e: Signor Rossi, pero la Signora Rossi.' },
      de: { t: 'Herr/Frau + apellido', nota: 'Casi siempre con apellido: Herr Müller. Frau vale para todas las mujeres adultas; Fräulein está en desuso.' },
      ja: { t: 'apellido + さん', rom: 'apellido + -san', nota: 'さん vale para hombres y mujeres, con apellido o nombre. Nunca te lo pongas a ti mismo. Más respeto con clientes: さま (sama).' },
      ko: { t: 'nombre completo + 씨', rom: 'nombre completo + -ssi', nota: '씨 va tras el nombre de pila o el nombre completo, no tras el apellido solo. Mejor aún, el cargo + 님 (nim): 과장님 (jefe de sección).' },
      zh: { t: 'apellido + 先生/女士', rom: 'xiānsheng / nǚshì', nota: 'El apellido va primero: 王先生 = «Wang señor». 女士 es el tratamiento formal para mujer; evita 小姐 a secas para llamar a alguien, que en China continental puede sonar mal (con apellido, 王小姐, sigue siendo normal en servicios).' },
      ejemplos: [
        {
          es: 'Señor García', en: 'Mr. Smith', fr: 'Monsieur Dupont', it: 'Signor Rossi', de: 'Herr Müller',
          ja: { t: '田中さん', lec: 'たなかさん', rom: 'Tanaka-san' },
          ko: { t: '김민수 씨', rom: 'Gim Min-su ssi' },
          zh: { t: '王先生', rom: 'Wáng xiānsheng', lit: 'Wang señor' }
        }
      ]
    },
    {
      id: 'ofrecer-el-tu', tipo: 'regla', nivel: 2, sentido: 'proponer pasar al tuteo',
      es: { t: '¿Nos tuteamos?', nota: 'También: «puedes tutearme». En España se tutea tan pronto que a menudo ni hace falta.' },
      en: { t: 'Call me + nombre', nota: 'No hay tuteo que ofrecer: la confianza se da pasando al nombre de pila.', aprox: true },
      fr: { t: 'On se tutoie ?', nota: 'También: On peut se tutoyer ? La respuesta típica: Bien sûr !' },
      it: { t: 'Diamoci del tu', nota: 'O en pregunta: Possiamo darci del tu? «Dare del tu» es tutear; «dare del Lei», tratar de usted.' },
      de: { t: 'Wollen wir uns duzen?', nota: 'Duzen = tutear, siezen = tratar de usted. Quien lo ofrece suele ser el mayor o el superior, a veces con un «Ich bin übrigens Peter».' },
      ja: { t: 'タメ口で話しませんか', lec: 'タメぐちではなしませんか', rom: 'tameguchi de hanashimasen ka', lit: '¿hablamos en llano?', nota: 'No hay tuteo: lo que se propone es dejar la forma です/ます y hablar en llano (タメ口, tameguchi). Para dar permiso al otro: 敬語じゃなくていいですよ.', alt: [{ t: '敬語はなしにしましょう', lec: 'けいごはなしにしましょう', rom: 'keigo wa nashi ni shimashō', lit: 'dejemos los honoríficos' }] },
      ko: { t: '우리 말 놓을까요?', rom: 'uri mal noeulkkayo?', lit: '¿soltamos el habla?', nota: '말을 놓다 es pasar a 반말 (banmal), el habla llana. Para pedir permiso tú: 말 편하게 해도 돼요?; para dárselo al otro: 말 편하게 하세요.', alt: [{ t: '말 편하게 해도 돼요?', rom: 'mal pyeonhage haedo dwaeyo?', lit: '¿puedo hablar cómodamente?' }] },
      zh: { t: '叫我名字就行', rom: 'jiào wǒ míngzi jiù xíng', lit: 'con llamarme por el nombre basta', aprox: true, nota: 'El paso de 您 a 你 no tiene fórmula propia: se invita a usar el nombre o se dice 别叫我“您”了 (no me trates de 您).' },
      ejemplos: [
        {
          es: 'Oye, ¿nos tuteamos?', en: 'Please call me Sam.', fr: 'On se tutoie ?', it: 'Diamoci del tu?', de: 'Wollen wir uns duzen?',
          ja: { t: 'タメ口で話しませんか', lec: 'タメぐちではなしませんか', rom: 'tameguchi de hanashimasen ka' },
          ko: { t: '우리 말 놓을까요?', rom: 'uri mal noeulkkayo?' },
          zh: { t: '叫我名字就行', rom: 'jiào wǒ míngzi jiù xíng' }
        }
      ]
    }
  ]
});
