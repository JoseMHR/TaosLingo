/* Estructuras · Plural */
LINGO.tema('plural', {
  claves: {
    fr: 'La -s del plural no se pronuncia: lo que cambia al oír es el artículo (le/les).',
    de: 'No hay una regla fija: cada sustantivo se aprende con su plural, y por eso en TaosLingo lleva pl.',
    zh: 'Con número + clasificador el plural está prohibido: 三个学生 (tres estudiantes), nunca 三个学生们.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'formar-plural', tipo: 'regla', nivel: 2, sentido: 'cómo se forma el plural',
      es: { t: '+s tras vocal, +es tras consonante', nota: 'gato → gatos, flor → flores.' },
      en: { t: '+s, con irregulares', nota: 'dogs, cats; pero man → men, child → children, mouse → mice.' },
      fr: { t: '+s muda', nota: 'Se añade -s pero no se pronuncia: le chat / les chats suenan igual; lo delata el artículo (les suena «lé»).' },
      it: { t: '-o → -i, -a → -e, -e → -i', nota: 'il gatto → i gatti, la casa → le case, il fiore → i fiori. Cambia la vocal final, no se añade nada.' },
      de: { t: 'cinco o más formas, sin regla fija', nota: 'Hund → Hunde, Kind → Kinder, Frau → Frauen, Auto → Autos…: se aprende con la palabra; por eso cada sustantivo alemán lleva su pl aquí.' },
      ja: { t: 'no se marca (そのまま)', rom: 'sono mama', nota: 'El sustantivo no cambia: 猫 es «gato» y «gatos». Ver el concepto siguiente.' },
      ko: { t: 'no se marca (그대로)', rom: 'geudaero', nota: 'El sustantivo no cambia: 고양이 es «gato» y «gatos». Ver el concepto siguiente.' },
      zh: { t: 'no se marca (不变)', rom: 'bú biàn', nota: 'El sustantivo no cambia: 猫 es «gato» y «gatos». Ver el concepto siguiente.' },
      ejemplos: [
        {
          es: 'el gato / los gatos', en: 'the cat / the cats', fr: 'le chat / les chats', it: 'il gatto / i gatti', de: 'die Katze / die Katzen',
          ja: { t: '猫', lec: 'ねこ', rom: 'neko', nota: 'Una sola forma para uno y para mil.' },
          ko: { t: '고양이', rom: 'goyangi' },
          zh: { t: '猫', rom: 'māo' }
        }
      ]
    },
    {
      id: 'plural-en-asiaticos', tipo: 'regla', nivel: 2, sentido: 'los sufijos de plural opcionales de ja/ko/zh',
      es: { t: 'no aplica', nota: 'En español el plural es obligatorio si son varios: «gatos» no es opcional.' },
      en: { t: 'no aplica', nota: 'Como en español: cats es obligatorio.' },
      fr: { t: 'no aplica', nota: 'Como en español.' },
      it: { t: 'no aplica', nota: 'Como en español.' },
      de: { t: 'no aplica', nota: 'Como en español.' },
      ja: { t: '～たち opcional, sobre todo personas', rom: '-tachi', nota: 'Se puede marcar con ～たち (子どもたち, los niños), sobre todo con personas (con animales, en tono cariñoso: 猫たち); a menudo se omite y el contexto manda.' },
      ko: { t: '들 opcional', rom: 'deul', nota: '들 se añade sobre todo a personas (학생들, los estudiantes) y se omite si ya hay un número o el contexto es claro.' },
      zh: { t: '们 solo personas y pronombres', rom: 'men', nota: '们 va con personas y pronombres (我们, nosotros; 学生们, los estudiantes). ¡Y con número + clasificador está prohibido: 三个学生 (tres estudiantes), nunca 三个学生们!' },
      ejemplos: [
        {
          es: 'los estudiantes', en: 'the students', fr: 'les étudiants', it: 'gli studenti', de: 'die Studenten',
          ja: { t: '学生たち', lec: 'がくせいたち', rom: 'gakuseitachi', nota: 'También vale 学生 a secas: たち es opcional.' },
          ko: { t: '학생들', rom: 'haksaengdeul' },
          zh: { t: '学生们', rom: 'xuéshengmen' }
        },
        {
          es: 'tres libros', en: 'three books', fr: 'trois livres', it: 'tre libri', de: 'drei Bücher',
          ja: { t: '三冊の本', lec: 'さんさつのほん', rom: 'sansatsu no hon', nota: 'Número + contador: ver el tema «Contar cosas».' },
          ko: { t: '책 세 권', rom: 'chaek se gwon' },
          zh: { t: '三本书', rom: 'sān běn shū', nota: 'Sin 们: 们 no va con cosas, y con número nunca.' }
        }
      ]
    }
  ]
});
