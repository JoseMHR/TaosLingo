/* Alfabetos · Japonés */
LINGO.alfabeto('ja-hiragana', {
  idioma: 'ja',
  titulo: 'Hiragana',
  resumen: 'Los 46 signos básicos: con ellos se puede escribir cualquier palabra japonesa.',
  notas: [
    'Cada signo es una sílaba y las vocales suenan casi como en español. Se lee como se escribe, salvo las partículas は y へ, que se leen wa y e.',
    'En las filas básicas, し, ち, つ y ふ se salen del patrón: shi, chi, tsu, fu.',
    'Las vocales largas se marcan con macrón (ā, ī, ū, ē, ō) y cambian la palabra: おばさん (obasan, tía) no es おばあさん (obāsan, abuela).',
    'Una っ pequeña no suena: dobla la consonante siguiente con una pausa breve. きって (kitte, sello).',
    'Aprende el hiragana antes que nada: es la base de toda la escritura japonesa.'
  ],
  secciones: [
    {
      nombre: 'Vocales',
      items: [
        { t: 'あ', rom: 'a', ej: { t: 'あさ', lec: null, rom: 'asa', es: 'mañana' } },
        { t: 'い', rom: 'i', ej: { t: 'いぬ', lec: null, rom: 'inu', es: 'perro' } },
        { t: 'う', rom: 'u', ej: { t: 'うみ', lec: null, rom: 'umi', es: 'mar' } },
        { t: 'え', rom: 'e', ej: { t: 'えき', lec: null, rom: 'eki', es: 'estación' } },
        { t: 'お', rom: 'o', ej: { t: 'おちゃ', lec: null, rom: 'ocha', es: 'té' } }
      ]
    },
    {
      nombre: 'Fila K',
      items: [
        { t: 'か', rom: 'ka', ej: { t: 'かさ', lec: null, rom: 'kasa', es: 'paraguas' } },
        { t: 'き', rom: 'ki', ej: { t: 'きのこ', lec: null, rom: 'kinoko', es: 'seta' } },
        { t: 'く', rom: 'ku', ej: { t: 'くま', lec: null, rom: 'kuma', es: 'oso' } },
        { t: 'け', rom: 'ke', ej: { t: 'たけ', lec: null, rom: 'take', es: 'bambú' } },
        { t: 'こ', rom: 'ko', ej: { t: 'ここ', lec: null, rom: 'koko', es: 'aquí' } }
      ]
    },
    {
      nombre: 'Fila S',
      items: [
        { t: 'さ', rom: 'sa', ej: { t: 'さけ', lec: null, rom: 'sake', es: 'sake; también salmón' } },
        { t: 'し', rom: 'shi', ej: { t: 'すし', lec: null, rom: 'sushi', es: 'sushi' } },
        { t: 'す', rom: 'su', ej: { t: 'いす', lec: null, rom: 'isu', es: 'silla' } },
        { t: 'せ', rom: 'se', ej: { t: 'せかい', lec: null, rom: 'sekai', es: 'mundo' } },
        { t: 'そ', rom: 'so', ej: { t: 'そら', lec: null, rom: 'sora', es: 'cielo' } }
      ]
    },
    {
      nombre: 'Fila T',
      items: [
        { t: 'た', rom: 'ta', ej: { t: 'たまご', lec: null, rom: 'tamago', es: 'huevo' } },
        { t: 'ち', rom: 'chi', ej: { t: 'ちず', lec: null, rom: 'chizu', es: 'mapa' } },
        { t: 'つ', rom: 'tsu', ej: { t: 'つき', lec: null, rom: 'tsuki', es: 'luna' } },
        { t: 'て', rom: 'te', ej: { t: 'て', lec: null, rom: 'te', es: 'mano' } },
        { t: 'と', rom: 'to', ej: { t: 'とり', lec: null, rom: 'tori', es: 'pájaro' } }
      ]
    },
    {
      nombre: 'Fila N',
      items: [
        { t: 'な', rom: 'na', ej: { t: 'なつ', lec: null, rom: 'natsu', es: 'verano' } },
        { t: 'に', rom: 'ni', ej: { t: 'にく', lec: null, rom: 'niku', es: 'carne' } },
        { t: 'ぬ', rom: 'nu', ej: { t: 'ぬの', lec: null, rom: 'nuno', es: 'tela' } },
        { t: 'ね', rom: 'ne', ej: { t: 'ねこ', lec: null, rom: 'neko', es: 'gato' } },
        { t: 'の', rom: 'no', ej: { t: 'のり', lec: null, rom: 'nori', es: 'alga (la del sushi)' } }
      ]
    },
    {
      nombre: 'Fila H',
      items: [
        { t: 'は', rom: 'ha', nota: 'Como partícula de tema se lee wa: こんにちは (konnichiwa).', ej: { t: 'はな', lec: null, rom: 'hana', es: 'flor' } },
        { t: 'ひ', rom: 'hi', ej: { t: 'ひと', lec: null, rom: 'hito', es: 'persona' } },
        { t: 'ふ', rom: 'fu', nota: 'Una f muy suave, soplando con los dos labios, sin tocar los dientes.', ej: { t: 'ふね', lec: null, rom: 'fune', es: 'barco' } },
        { t: 'へ', rom: 'he', nota: 'Como partícula de dirección se lee e.', ej: { t: 'へび', lec: null, rom: 'hebi', es: 'serpiente' } },
        { t: 'ほ', rom: 'ho', ej: { t: 'ほし', lec: null, rom: 'hoshi', es: 'estrella' } }
      ]
    },
    {
      nombre: 'Fila M',
      items: [
        { t: 'ま', rom: 'ma', ej: { t: 'まど', lec: null, rom: 'mado', es: 'ventana' } },
        { t: 'み', rom: 'mi', ej: { t: 'みず', lec: null, rom: 'mizu', es: 'agua' } },
        { t: 'む', rom: 'mu', ej: { t: 'むし', lec: null, rom: 'mushi', es: 'insecto' } },
        { t: 'め', rom: 'me', ej: { t: 'め', lec: null, rom: 'me', es: 'ojo' } },
        { t: 'も', rom: 'mo', ej: { t: 'もも', lec: null, rom: 'momo', es: 'melocotón' } }
      ]
    },
    {
      nombre: 'Fila Y',
      items: [
        { t: 'や', rom: 'ya', ej: { t: 'やま', lec: null, rom: 'yama', es: 'montaña' } },
        { t: 'ゆ', rom: 'yu', ej: { t: 'ゆき', lec: null, rom: 'yuki', es: 'nieve' } },
        { t: 'よ', rom: 'yo', ej: { t: 'よる', lec: null, rom: 'yoru', es: 'noche' } }
      ]
    },
    {
      nombre: 'Fila R',
      items: [
        { t: 'ら', rom: 'ra', nota: 'Un solo toque de lengua, como la r de «pero»; nunca la rr. A veces se acerca a una l.', ej: { t: 'さくら', lec: null, rom: 'sakura', es: 'cerezo' } },
        { t: 'り', rom: 'ri', ej: { t: 'りんご', lec: null, rom: 'ringo', es: 'manzana' } },
        { t: 'る', rom: 'ru', ej: { t: 'さる', lec: null, rom: 'saru', es: 'mono' } },
        { t: 'れ', rom: 're', ej: { t: 'れきし', lec: null, rom: 'rekishi', es: 'historia' } },
        { t: 'ろ', rom: 'ro', ej: { t: 'いろ', lec: null, rom: 'iro', es: 'color' } }
      ]
    },
    {
      nombre: 'Fila W',
      items: [
        { t: 'わ', rom: 'wa', ej: { t: 'わに', lec: null, rom: 'wani', es: 'cocodrilo' } },
        { t: 'を', rom: 'o', nota: 'Se lee o (a veces se romaniza wo). Hoy solo se usa como partícula de objeto directo.', ej: { t: 'みずをのむ', lec: null, rom: 'mizu o nomu', es: 'beber agua' } }
      ]
    },
    {
      nombre: 'N final',
      items: [
        { t: 'ん', rom: 'n', nota: 'La única consonante que va sola. Antes de b, m o p suena casi como m: しんぶん (shinbun → shimbun, periódico).' }
      ]
    },
    {
      nombre: 'Sonidos con dakuten',
      items: [
        { t: 'が ぎ ぐ げ ご', rom: 'ga gi gu ge go', nota: 'La fila K con ゛(dakuten): la k se vuelve g. Ojo: gi y ge suenan siempre con la g de «gato» (como gui, gue), nunca como la j española.' },
        { t: 'ざ じ ず ぜ ぞ', rom: 'za ji zu ze zo', nota: 'La fila S con ゛. La z es una s con voz (como la s de «mismo»), nunca la z española; ji suena como la j inglesa de «jeans».' },
        { t: 'だ ぢ づ で ど', rom: 'da ji zu de do', nota: 'La fila T con ゛. Ojo: ぢ y づ suenan como じ y ず y solo aparecen en unas pocas palabras.' },
        { t: 'ば び ぶ べ ぼ', rom: 'ba bi bu be bo', nota: 'La fila H con ゛: la h se vuelve b.' },
        { t: 'ぱ ぴ ぷ ぺ ぽ', rom: 'pa pi pu pe po', nota: 'La fila H con ゜(handakuten): la h se vuelve p.' }
      ]
    },
    {
      nombre: 'Combinaciones',
      items: [
        { t: 'きゃ きゅ きょ', rom: 'kya kyu kyo', nota: 'Se escriben con ゃ ゅ ょ pequeñas pegadas al signo de la fila I: suenan como una sola sílaba.', ej: { t: 'きょう', lec: null, rom: 'kyō', es: 'hoy' } },
        { t: 'しゃ しゅ しょ', rom: 'sha shu sho', ej: { t: 'しゃしん', lec: null, rom: 'shashin', es: 'foto' } },
        { t: 'ちゃ ちゅ ちょ', rom: 'cha chu cho', ej: { t: 'ちゅうごく', lec: null, rom: 'chūgoku', es: 'China' } },
        { t: 'にゃ にゅ にょ', rom: 'nya nyu nyo' },
        { t: 'ひゃ ひゅ ひょ', rom: 'hya hyu hyo', ej: { t: 'ひゃく', lec: null, rom: 'hyaku', es: 'cien' } },
        { t: 'みゃ みゅ みょ', rom: 'mya myu myo' },
        { t: 'りゃ りゅ りょ', rom: 'rya ryu ryo', ej: { t: 'りょこう', lec: null, rom: 'ryokō', es: 'viaje' } },
        { t: 'ぎゃ ぎゅ ぎょ', rom: 'gya gyu gyo', ej: { t: 'ぎゅうにゅう', lec: null, rom: 'gyūnyū', es: 'leche' } },
        { t: 'じゃ じゅ じょ', rom: 'ja ju jo', nota: 'La j es la inglesa de «jeans», no la española.', ej: { t: 'じゅう', lec: null, rom: 'jū', es: 'diez' } },
        { t: 'びゃ びゅ びょ', rom: 'bya byu byo', ej: { t: 'びょういん', lec: null, rom: 'byōin', es: 'hospital' } },
        { t: 'ぴゃ ぴゅ ぴょ', rom: 'pya pyu pyo', ej: { t: 'ろっぴゃく', lec: null, rom: 'roppyaku', es: 'seiscientos' } }
      ]
    }
  ]
});

LINGO.alfabeto('ja-katakana', {
  idioma: 'ja',
  titulo: 'Katakana',
  resumen: 'Los mismos 46 sonidos del hiragana con otro trazo: se usa sobre todo para palabras extranjeras.',
  notas: [
    'El katakana se usa para palabras extranjeras, nombres foráneos y onomatopeyas.',
    'La barra larga ー alarga la vocal: コーヒー se lee kōhī.',
    'La ッ pequeña dobla la consonante, igual que っ: ベッド (beddo, cama).',
    'Los sonidos son los mismos que en hiragana; solo cambia el dibujo.'
  ],
  secciones: [
    {
      nombre: 'Vocales',
      items: [
        { t: 'ア', rom: 'a', ej: { t: 'アイス', lec: null, rom: 'aisu', es: 'helado' } },
        { t: 'イ', rom: 'i' },
        { t: 'ウ', rom: 'u' },
        { t: 'エ', rom: 'e' },
        { t: 'オ', rom: 'o' }
      ]
    },
    {
      nombre: 'Fila K',
      items: [
        { t: 'カ', rom: 'ka' },
        { t: 'キ', rom: 'ki' },
        { t: 'ク', rom: 'ku' },
        { t: 'ケ', rom: 'ke', ej: { t: 'ケーキ', lec: null, rom: 'kēki', es: 'tarta' } },
        { t: 'コ', rom: 'ko', ej: { t: 'コーヒー', lec: null, rom: 'kōhī', es: 'café' } }
      ]
    },
    {
      nombre: 'Fila S',
      items: [
        { t: 'サ', rom: 'sa' },
        { t: 'シ', rom: 'shi' },
        { t: 'ス', rom: 'su', ej: { t: 'スープ', lec: null, rom: 'sūpu', es: 'sopa' } },
        { t: 'セ', rom: 'se' },
        { t: 'ソ', rom: 'so' }
      ]
    },
    {
      nombre: 'Fila T',
      items: [
        { t: 'タ', rom: 'ta', ej: { t: 'タクシー', lec: null, rom: 'takushī', es: 'taxi' } },
        { t: 'チ', rom: 'chi' },
        { t: 'ツ', rom: 'tsu' },
        { t: 'テ', rom: 'te', ej: { t: 'テレビ', lec: null, rom: 'terebi', es: 'tele' } },
        { t: 'ト', rom: 'to' }
      ]
    },
    {
      nombre: 'Fila N',
      items: [
        { t: 'ナ', rom: 'na' },
        { t: 'ニ', rom: 'ni' },
        { t: 'ヌ', rom: 'nu' },
        { t: 'ネ', rom: 'ne' },
        { t: 'ノ', rom: 'no', ej: { t: 'ノート', lec: null, rom: 'nōto', es: 'cuaderno' } }
      ]
    },
    {
      nombre: 'Fila H',
      items: [
        { t: 'ハ', rom: 'ha' },
        { t: 'ヒ', rom: 'hi' },
        { t: 'フ', rom: 'fu' },
        { t: 'ヘ', rom: 'he' },
        { t: 'ホ', rom: 'ho', ej: { t: 'ホテル', lec: null, rom: 'hoteru', es: 'hotel' } }
      ]
    },
    {
      nombre: 'Fila M',
      items: [
        { t: 'マ', rom: 'ma' },
        { t: 'ミ', rom: 'mi' },
        { t: 'ム', rom: 'mu' },
        { t: 'メ', rom: 'me' },
        { t: 'モ', rom: 'mo' }
      ]
    },
    {
      nombre: 'Fila Y',
      items: [
        { t: 'ヤ', rom: 'ya' },
        { t: 'ユ', rom: 'yu' },
        { t: 'ヨ', rom: 'yo' }
      ]
    },
    {
      nombre: 'Fila R',
      items: [
        { t: 'ラ', rom: 'ra', ej: { t: 'ラーメン', lec: null, rom: 'rāmen', es: 'ramen' } },
        { t: 'リ', rom: 'ri' },
        { t: 'ル', rom: 'ru' },
        { t: 'レ', rom: 're' },
        { t: 'ロ', rom: 'ro' }
      ]
    },
    {
      nombre: 'Fila W',
      items: [
        { t: 'ワ', rom: 'wa', ej: { t: 'ワイン', lec: null, rom: 'wain', es: 'vino' } },
        { t: 'ヲ', rom: 'o', nota: 'Casi no se usa: solo como partícula en textos escritos todo en katakana. En las palabras extranjeras, el sonido o se escribe オ.' }
      ]
    },
    {
      nombre: 'N final',
      items: [
        { t: 'ン', rom: 'n', nota: 'Igual que ん: la única consonante que puede ir sola.' }
      ]
    },
    {
      nombre: 'Sonidos con dakuten',
      items: [
        { t: 'ガ ギ グ ゲ ゴ', rom: 'ga gi gu ge go', nota: 'La fila K con ゛.' },
        { t: 'ザ ジ ズ ゼ ゾ', rom: 'za ji zu ze zo', nota: 'La fila S con ゛.' },
        { t: 'ダ ヂ ヅ デ ド', rom: 'da ji zu de do', nota: 'La fila T con ゛.' },
        { t: 'バ ビ ブ ベ ボ', rom: 'ba bi bu be bo', nota: 'La fila H con ゛.', ej: { t: 'バス', lec: null, rom: 'basu', es: 'autobús' } },
        { t: 'パ ピ プ ペ ポ', rom: 'pa pi pu pe po', nota: 'La fila H con ゜.', ej: { t: 'パン', lec: null, rom: 'pan', es: 'pan (viene del portugués)' } }
      ]
    },
    {
      nombre: 'Combinaciones y sonidos extra',
      items: [
        { t: 'キャ キュ キョ', rom: 'kya kyu kyo', nota: 'Con ャ ュ ョ pequeñas, como en hiragana.' },
        { t: 'シャ シュ ショ', rom: 'sha shu sho' },
        { t: 'チャ チュ チョ', rom: 'cha chu cho' },
        { t: 'ニャ ニュ ニョ', rom: 'nya nyu nyo' },
        { t: 'ヒャ ヒュ ヒョ', rom: 'hya hyu hyo' },
        { t: 'ミャ ミュ ミョ', rom: 'mya myu myo' },
        { t: 'リャ リュ リョ', rom: 'rya ryu ryo' },
        { t: 'ギャ ギュ ギョ', rom: 'gya gyu gyo' },
        { t: 'ジャ ジュ ジョ', rom: 'ja ju jo', ej: { t: 'ジュース', lec: null, rom: 'jūsu', es: 'zumo' } },
        { t: 'ビャ ビュ ビョ', rom: 'bya byu byo' },
        { t: 'ピャ ピュ ピョ', rom: 'pya pyu pyo' },
        { t: 'シェ チェ ジェ', rom: 'she che je', nota: 'Solo en préstamos.', ej: { t: 'チェック', lec: null, rom: 'chekku', es: 'comprobación; cuadros (tela)' } },
        { t: 'ファ フィ フェ フォ', rom: 'fa fi fe fo', nota: 'Solo en préstamos: el japonés no tiene f + a/i/e/o naturalmente.', ej: { t: 'フォーク', lec: null, rom: 'fōku', es: 'tenedor' } },
        { t: 'ティ ディ', rom: 'ti di', nota: 'Solo en préstamos: en japonés nativo la t y la d no van con i (ち es chi).', ej: { t: 'パーティー', lec: null, rom: 'pātī', es: 'fiesta' } },
        { t: 'トゥ', rom: 'tu', nota: 'Solo en préstamos.' },
        { t: 'ウィ ウェ ウォ', rom: 'wi we wo', nota: 'Solo en préstamos.' },
        { t: 'ヴァ ヴィ ヴェ ヴォ', rom: 'va vi ve vo', nota: 'Solo en préstamos; muchos japoneses la pronuncian como b.' }
      ]
    }
  ]
});
