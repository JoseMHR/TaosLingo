/* Estructuras · La posesión */
LINGO.tema('posesion', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    fr: 'El posesivo concuerda con la cosa poseída, no con el dueño: son livre puede ser «su libro» de él o de ella.',
    de: 'Mein/dein/sein cambian el final según género, caso y número de la cosa poseída: mein Buch, meine Katze, meinen Bruder.',
    ko: '제 es la forma corta de 저의 («mi») y se usa muchísimo; 의 entero suena escrito o muy cuidado.',
    zh: 'El posesivo es transparente: pronombre + 的. 我 + 的 + 书 = «mi libro».'
  },
  items: [
    {
      id: 'posesivos', tipo: 'regla', nivel: 1, sentido: 'mi, tu, su: adjetivos posesivos',
      es: { t: 'mi · tu · su (+s en plural)', nota: 'mi casa, tu casa, su casa; mis libros, tus libros. No cambian por género, solo por número.' },
      en: { t: 'my · your · his/her/its', nota: 'La tercera persona sí distingue al dueño: his (de él), her (de ella), its (de cosa o animal).' },
      fr: { t: 'mon/ma/mes · ton/ta/tes · son/sa/ses', nota: 'Concuerdan con la cosa poseída, no con el dueño: son livre vale «su libro» tanto de él como de ella. Delante de vocal femenina se usa mon/ton/son: mon amie.' },
      it: { t: 'il mio/la mia · il tuo/la tua · il suo/la sua', nota: 'Concuerdan en género y número con la cosa: il mio libro, la mia casa, i miei libri. Suelen llevar artículo.' },
      de: { t: 'mein/dein/sein/ihr + terminación', nota: 'La base indica el dueño y la terminación depende de la cosa: mein Bruder, meine Schwester, mein Buch; acusativo masculino meinen Bruder.' },
      ja: { t: '私の · あなたの · 彼の/彼女の', lec: 'わたしの · あなたの · かれの/かのじょの', rom: 'watashi no · anata no · kare no/kanojo no', nota: 'Pronombre + の. En la vida real los pronombres de 2ª y 3ª persona se evitan mucho si el contexto ya lo dice.' },
      ko: { t: '제 · 네 · 그의/그녀의', rom: 'je · ne · geu-ui/geunyeo-ui', nota: '제 es la forma corta de 저의. 네 («tu») es de trato informal y se pronuncia a menudo ni para no confundirse con 내. 그의/그녀의 son de lengua escrita: hablando se usa el nombre.' },
      zh: { t: '我的 · 你的 · 他的/她的', rom: 'wǒ de · nǐ de · tā de', nota: 'Pronombre + 的. 他 y 她 suenan igual (tā), aunque se escriben distinto.' },
      ejemplos: [
        {
          es: 'mi casa', en: 'my house', fr: 'ma maison', it: 'la mia casa', de: 'mein Haus',
          ja: { t: '私の家', lec: 'わたしのいえ', rom: 'watashi no ie' },
          ko: { t: '제 집', rom: 'je jip', nota: 'Hablando se dice más 우리 집 («nuestra casa»), aunque vivas solo.' },
          zh: { t: '我的家', rom: 'wǒ de jiā' }
        },
        {
          es: 'tu libro', en: 'your book', fr: 'ton livre', it: 'il tuo libro', de: 'dein Buch',
          ja: { t: 'あなたの本', lec: 'あなたのほん', rom: 'anata no hon' },
          ko: { t: '네 책', rom: 'ne chaek' },
          zh: { t: '你的书', rom: 'nǐ de shū' }
        }
      ]
    },
    {
      id: 'de-posesivo', tipo: 'regla', nivel: 1, sentido: 'la posesión con de: el libro de María',
      es: { t: 'cosa + de + poseedor', nota: 'El poseedor va detrás: el coche de David.' },
      en: { t: 'poseedor + \'s + cosa · cosa + of + cosa', nota: 'Con personas y animales manda el genitivo sajón (David\'s car), aunque el poseedor sea una frase entera (my brother\'s car). Of se usa más con cosas: the end of the movie.' },
      fr: { t: 'chose + de + possesseur', nota: 'La estructura es paralela al español: la voiture de David.' },
      it: { t: 'cosa + di + possessore', nota: 'Paralela al español: la macchina di David.' },
      de: { t: 'cosa + genitivo · von + poseedor', nota: 'Das Auto meines Bruders es el genitivo cuidado; das Auto von meinem Bruder es muy habitual en la conversación. Con nombre propio: Davids Auto.' },
      ja: { t: 'poseedor + の + cosa', rom: '~ + no + ~', nota: 'El poseedor va delante y lo une の: デイビッドの車.' },
      ko: { t: 'poseedor + 의 + cosa', rom: '~ + ui + ~', nota: 'Como en japonés. Hablando, 의 se omite a menudo: 데이비드 차.' },
      zh: { t: 'poseedor + 的 + cosa', rom: '~ + de + ~', nota: 'El poseedor va delante y 的 lo une con la cosa: 大卫的车.' },
      ejemplos: [
        {
          es: 'el coche de David', en: 'David\'s car', fr: 'la voiture de David', it: 'la macchina di David', de: 'Davids Auto',
          ja: { t: 'デイビッドの車', lec: 'デイビッドのくるま', rom: 'Deibiddo no kuruma' },
          ko: { t: '데이비드의 차', rom: 'Deibideu-ui cha' },
          zh: { t: '大卫的车', rom: 'Dàwèi de chē' }
        },
        {
          es: 'el final de la película', en: 'the end of the movie', fr: 'la fin du film', it: 'la fine del film', de: 'das Ende des Films',
          ja: { t: '映画の終わり', lec: 'えいがのおわり', rom: 'eiga no owari' },
          ko: { t: '영화의 끝', rom: 'yeonghwa-ui kkeut' },
          zh: { t: '电影的结尾', rom: 'diànyǐng de jiéwěi' }
        }
      ]
    },
    {
      id: 'posesion-propio', tipo: 'regla', nivel: 2, sentido: 'propio: my own house / mi propia casa — énfasis de posesión',
      es: { t: 'mi propio/a + sustantivo', nota: 'propio concuerda con la cosa: mi propio coche, mi propia casa. Refuerza que es de uno y no prestado o compartido.' },
      en: { t: 'my/your/his own + sustantivo', nota: 'own va después del posesivo: my own house. No se dice «an own house».' },
      fr: { t: 'mon/ma propre + sustantivo', nota: 'propre también concuerda: mon propre livre, ma propre maison. Ojo: detrás del sustantivo propre significa «limpio»: ma maison propre = mi casa limpia.' },
      it: { t: 'il mio proprio / la mia propria + sustantivo', nota: 'Concuerda con la cosa: il mio proprio libro, la mia propria casa. Hablando suena algo redundante: suele bastar casa mia o, con énfasis, una casa tutta mia.' },
      de: { t: 'mein/dein eigen- + sustantivo', nota: 'eigen se flexiona como adjetivo: mein eigenes Haus, meine eigene Wohnung.' },
      ja: { t: '自分の + sustantivo', lec: 'じぶんの', rom: 'jibun no + sustantivo', nota: '自分 indica la propia persona del sujeto; no lleva en sí «mi» o «tu», lo decide el contexto.' },
      ko: { t: '자기 + sustantivo', rom: 'jagi + sustantivo', nota: '자기 («uno mismo») marca lo propio, sobre todo hablando de otro: 자기 집이 있어요 (tiene casa propia). Para uno mismo basta 제 con énfasis; 자신의 suena escrito. Comprobar con un nativo: si para «casa propia» (frente a alquilada) es más natural 자가.' },
      zh: { t: '自己的 · 我自己的 + sustantivo', rom: 'zìjǐ de · wǒ zìjǐ de + sustantivo', nota: '自己的 ya refuerza la posesión propia; añadir el pronombre lo hace más explícito: 我自己的房子.' },
      ejemplos: [
        {
          es: 'Es mi propia casa', en: 'It\'s my own house', fr: 'C\'est ma propre maison', it: 'È la mia propria casa', de: 'Es ist mein eigenes Haus',
          ja: { t: '自分の家です', lec: 'じぶんのいえです', rom: 'jibun no ie desu' },
          ko: { t: '제 집이에요', rom: 'je jibieyo', nota: 'El matiz de «propia» lo da el contexto o la entonación; 제 자신의 집 suena forzado.' },
          zh: { t: '这是我自己的房子', rom: 'zhè shì wǒ zìjǐ de fángzi' }
        },
        {
          es: 'Tengo mi propio coche', en: 'I have my own car', fr: 'J\'ai ma propre voiture', it: 'Ho la mia propria macchina', de: 'Ich habe mein eigenes Auto',
          ja: { t: '自分の車を持っています', lec: 'じぶんのくるまをもっています', rom: 'jibun no kuruma o motte imasu' },
          ko: { t: '제 차가 있어요', rom: 'je chaga isseoyo', nota: 'Hablando de otro: 자기 차가 있어요 (tiene coche propio).' },
          zh: { t: '我有自己的车', rom: 'wǒ yǒu zìjǐ de chē' }
        }
      ]
    }
  ]
});
