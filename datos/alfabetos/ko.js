/* Alfabetos · Coreano */
LINGO.alfabeto('ko-hangul', {
  idioma: 'ko',
  titulo: 'Hangul',
  resumen: 'Un alfabeto de verdad, diseñado en el siglo XV para ser fácil: las letras se agrupan en bloques de sílaba.',
  notas: [
    'No se escribe en línea como el alfabeto latino: las letras se apilan en bloques, uno por sílaba.',
    'Conocer las 24 letras básicas no basta: hay que aprender a montar el bloque (mira la última sección).',
    'La romanización es solo una ayuda: dos consonantes coreanas pueden sonar igual a oídos españoles pero no lo son.',
    'Al final de sílaba (batchim) solo suenan siete consonantes: k, n, t, l, m, p y ng. Por eso 옷 (ropa) se dice ot.'
  ],
  secciones: [
    {
      nombre: 'Vocales básicas',
      items: [
        { t: 'ㅏ', rom: 'a', ej: { t: '아이', lec: null, rom: 'ai', es: 'niño, niña' } },
        { t: 'ㅑ', rom: 'ya' },
        { t: 'ㅓ', rom: 'eo', nota: 'Como una o española abierta y relajada; no es la e española.' },
        { t: 'ㅕ', rom: 'yeo' },
        { t: 'ㅗ', rom: 'o', ej: { t: '오리', lec: null, rom: 'ori', es: 'pato' } },
        { t: 'ㅛ', rom: 'yo' },
        { t: 'ㅜ', rom: 'u', ej: { t: '우유', lec: null, rom: 'uyu', es: 'leche' } },
        { t: 'ㅠ', rom: 'yu' },
        { t: 'ㅡ', rom: 'eu', nota: 'Sin equivalente en español: di u pero sin redondear los labios, con la boca estirada como en una sonrisa.' },
        { t: 'ㅣ', rom: 'i', ej: { t: '이', lec: null, rom: 'i', es: 'diente; también dos' } }
      ]
    },
    {
      nombre: 'Vocales compuestas',
      items: [
        { t: 'ㅐ', rom: 'ae' },
        { t: 'ㅒ', rom: 'yae' },
        { t: 'ㅔ', rom: 'e', nota: 'En el Seúl de hoy ㅐ y ㅔ suenan casi igual, como una e española; el contexto las distingue.' },
        { t: 'ㅖ', rom: 'ye' },
        { t: 'ㅘ', rom: 'wa' },
        { t: 'ㅙ', rom: 'wae' },
        { t: 'ㅚ', rom: 'oe', nota: 'Hoy casi siempre suena we, igual que ㅞ.' },
        { t: 'ㅝ', rom: 'wo' },
        { t: 'ㅞ', rom: 'we' },
        { t: 'ㅟ', rom: 'wi' },
        { t: 'ㅢ', rom: 'ui', nota: 'La más difícil: eu deslizándose hacia i. Tras consonante suena i (희망, himang, esperanza); como partícula de posesión (의) suele sonar e.' }
      ]
    },
    {
      nombre: 'Consonantes básicas',
      items: [
        { t: 'ㄱ', rom: 'g/k', nota: 'Al inicio de palabra suena como una k suave, con poco aire; entre vocales, como una g.', ej: { t: '가다', lec: null, rom: 'gada', es: 'ir' } },
        { t: 'ㄴ', rom: 'n', ej: { t: '나', lec: null, rom: 'na', es: 'yo (informal)' } },
        { t: 'ㄷ', rom: 'd/t', nota: 'Al inicio de palabra, como una t suave; entre vocales, como una d.' },
        { t: 'ㄹ', rom: 'r/l', nota: 'Entre vocales suena como la r de «pero» (un solo toque) y al final de sílaba suena l. ㄹㄹ juntas suenan como una l larga, no como la ll española.', ej: { t: '라디오', lec: null, rom: 'radio', es: 'radio' } },
        { t: 'ㅁ', rom: 'm', ej: { t: '물', lec: null, rom: 'mul', es: 'agua' } },
        { t: 'ㅂ', rom: 'b/p', nota: 'Al inicio de palabra, como una p suave; entre vocales, como una b.' },
        { t: 'ㅅ', rom: 's', nota: 'Antes de i y de las vocales con y (ㅑ ㅕ ㅛ ㅠ) suena casi sh: 시 suena shi.', ej: { t: '사과', lec: null, rom: 'sagwa', es: 'manzana' } },
        { t: 'ㅇ', rom: '-/ng', nota: 'Al inicio de sílaba es muda (solo marca que empieza con vocal); al final suena ng, como en \"sing\".' },
        { t: 'ㅈ', rom: 'j', nota: 'Al inicio, como una ch suave con poco aire; entre vocales, más sonora, como una dy.' },
        { t: 'ㅊ', rom: 'ch', nota: 'Como ㅈ pero con un soplido de aire fuerte (aspirada).' },
        { t: 'ㅋ', rom: 'k', nota: 'Como ㄱ pero aspirada: una k inglesa con soplido.' },
        { t: 'ㅌ', rom: 't', nota: 'Como ㄷ pero aspirada.' },
        { t: 'ㅍ', rom: 'p', nota: 'Como ㅂ pero aspirada.' },
        { t: 'ㅎ', rom: 'h', nota: 'Suave, casi un suspiro; entre vocales a veces casi desaparece.', ej: { t: '하나', lec: null, rom: 'hana', es: 'uno' } }
      ]
    },
    {
      nombre: 'Consonantes dobles y aspiradas',
      items: [
        { t: 'ㄲ ㄸ ㅃ ㅆ ㅉ', rom: 'kk tt pp ss jj', nota: 'Se llaman tensas: se dicen con la garganta apretada, sin aire. A un oído español suenan más duras y cortas que ㄱ ㄷ ㅂ ㅅ ㅈ.', ej: { t: '쌀', lec: null, rom: 'ssal', es: 'arroz (crudo)' } },
        { t: 'ㅋ ㅌ ㅍ ㅊ', rom: 'k t p ch', nota: 'Repaso: las aspiradas llevan un soplido de aire claro. Tensa, suave y aspirada son tres sonidos distintos en coreano.' }
      ]
    },
    {
      nombre: 'Cómo se monta una sílaba',
      items: [
        { t: '사', rom: 'sa', nota: 'Lo mínimo: consonante + vocal. ㅅ(s) + ㅏ(a). La vocal vertical va a la derecha.' },
        { t: '한', rom: 'han', nota: 'ㅎ(h) + ㅏ(a) + ㄴ(n). La consonante final se pone debajo.' },
        { t: '국', rom: 'guk', nota: 'ㄱ(g) + ㅜ(u) + ㄱ(k final). La vocal horizontal va debajo de la primera consonante. 한국 = Corea.' },
        { t: '글', rom: 'geul', nota: 'ㄱ(g) + ㅡ(eu) + ㄹ(l final). 한 + 글 = hangeul (también escrito hangul), la escritura coreana.' },
        { t: '랑', rom: 'rang', nota: 'ㄹ(r) + ㅏ(a) + ㅇ(ng). Aquí el ㅇ final sí suena: como la ng de \"sing\".' }
      ]
    }
  ]
});
