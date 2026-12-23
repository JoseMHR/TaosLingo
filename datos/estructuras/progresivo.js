/* Estructuras · Lo que está pasando ahora */
LINGO.tema('progresivo', {
  claves: {
    en: 'El progresivo es obligatorio para lo que pasa ahora: I eat es un hábito; ahora mismo, I\'m eating.',
    fr: 'No hace falta progresivo: je mange ya es «estoy comiendo». En train de solo subraya que está en curso.',
    de: 'El alemán no tiene progresivo: presente + gerade (ahora mismo). ✗ Ich bin essend.',
    ja: '-ている tiene dos caras: acción en curso (食べている) y estado resultante (結婚している = está casado).',
    zh: '在 delante del verbo y 呢 al final: 我在吃饭呢. Ojo: 在 delante de un lugar es «en», no progresivo.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'estoy-haciendo', tipo: 'patron', nivel: 1, sentido: 'acción en curso en este momento',
      es: { t: 'Estoy ___', nota: 'El hueco es el gerundio: estoy comiendo, estoy trabajando.' },
      en: { t: 'I\'m ___ing', nota: 'Verbos de estado (know, like, want) no lo admiten: I know, ✗ I\'m knowing.' },
      fr: { t: 'Je suis en train de ___', nota: 'Opcional: je mange ya vale para «estoy comiendo».' },
      it: { t: 'Sto ___', nota: 'stare + gerundio: sto mangiando. Se usa algo menos que en español: mangio también vale.' },
      de: { t: 'Ich ___ gerade', aprox: true, nota: 'No hay progresivo: presente + gerade (ahora mismo): Ich esse gerade.', alt: [{ t: 'Ich bin gerade am ___', nota: 'Coloquial y muy extendido, con el infinitivo en mayúscula: Ich bin am Essen.' }] },
      ja: { t: '___ています', rom: '___ te imasu', nota: 'El hueco es la forma て sin て: 食べ → 食べています, 書い → 書いています; si la forma て acaba en で, でいます: 読んでいます.' },
      ko: { t: '___고 있어요', rom: '___ go isseoyo', nota: 'El hueco es la base verbal: 먹고 있어요. Hablando, a menudo basta el presente: 밥 먹어요.' },
      zh: { t: '我在___呢', rom: 'wǒ zài ___ ne', nota: '正在 es más enfático. Basta 在 o 呢: 我吃饭呢 también vale.' },
      ejemplos: [
        {
          es: 'Estoy comiendo', en: 'I\'m eating', fr: 'Je suis en train de manger', it: 'Sto mangiando', de: 'Ich esse gerade',
          ja: { t: '食べています', lec: 'たべています', rom: 'tabete imasu' },
          ko: { t: '먹고 있어요', rom: 'meokgo isseoyo' },
          zh: { t: '我在吃饭呢', rom: 'wǒ zài chīfàn ne' }
        },
        {
          es: 'Está lloviendo', en: 'It\'s raining', fr: { t: 'Il pleut', nota: 'Sin en train de: lo normal.' }, it: 'Sta piovendo', de: 'Es regnet gerade',
          ja: { t: '雨が降っています', lec: 'あめがふっています', rom: 'ame ga futte imasu' },
          ko: { t: '비가 오고 있어요', rom: 'biga ogo isseoyo' },
          zh: { t: '外面在下雨', rom: 'wàimiàn zài xià yǔ' }
        }
      ]
    },
    {
      id: 'teiru-doble-valor', tipo: 'regla', nivel: 1, sentido: 'en curso o estado resultante: «se está casando» frente a «está casado»',
      nota: 'Las lenguas europeas separan la acción en curso (gerundio) del resultado (participio); el japonés usa ている para las dos cosas.',
      es: { t: 'estar + gerundio · estar + participio', nota: 'Se está casando (en curso) / está casado (resultado).' },
      en: { t: 'be + -ing · be + participle', nota: 'He\'s getting married / he\'s married.' },
      fr: { t: 'être en train de · être + participe', nota: 'Il est en train de se marier / il est marié.' },
      it: { t: 'stare + gerundio · essere + participio', nota: 'Si sta sposando / è sposato.' },
      de: { t: 'gerade + presente · sein + participio', nota: 'Er heiratet gerade / er ist verheiratet.' },
      ja: { t: 'て + いる (dos valores)', rom: 'te + iru', nota: 'Con verbos de acción, en curso (食べている); con verbos de cambio, el resultado sigue: 結婚している (está casado), 来ている (ha venido y está). Trampa: 知っています = lo sé.' },
      ko: { t: '고 있다 · 아/어 있다', rom: 'go itda · a/eo itda', nota: 'El coreano los separa: 먹고 있다 (comiendo), 앉아 있다 (sentado). «Está casado» va en pasado: 결혼했어요. Ponerse ropa: 입고 있다 = lo lleva puesto.' },
      zh: { t: '在 + verbo · verbo + 着 · 了', rom: 'zài · zhe · le', nota: '在, en curso; 着, estado que dura (门开着, la puerta está abierta); «está casado» = 结婚了.' },
      ejemplos: [
        {
          es: 'Está casado', en: 'He\'s married', fr: 'Il est marié', it: 'È sposato', de: 'Er ist verheiratet',
          ja: { t: '結婚しています', lec: 'けっこんしています', rom: 'kekkon shite imasu' },
          ko: { t: '결혼했어요', rom: 'gyeolhonhaesseoyo' },
          zh: { t: '他结婚了', rom: 'tā jiéhūn le' }
        },
        {
          es: 'Lo sé', en: 'I know', fr: 'Je sais', it: 'Lo so', de: 'Ich weiß',
          ja: { t: '知っています', lec: 'しっています', rom: 'shitte imasu', nota: 'En negativo, sin ている: 知りません (no lo sé).' },
          ko: { t: '알아요', rom: 'arayo' },
          zh: { t: '我知道', rom: 'wǒ zhīdào' }
        }
      ]
    },
    {
      id: 'ahora-o-temporada', tipo: 'regla', nivel: 2, sentido: 'algo en curso estos días, no en este instante',
      es: { t: 'estar + gerundio: ahora o estos días', nota: 'Estoy aprendiendo japonés vale aunque ahora no estés estudiando.' },
      en: { t: 'be + -ing: now or these days', nota: 'Igual que en español: I\'m learning Japanese. Lo permanente, presente simple: I work at a bank.' },
      fr: { t: 'présent', nota: 'El presente basta: j\'apprends le japonais. En train de suena a «en este momento».' },
      it: { t: 'presente o stare + gerundio', nota: 'Las dos: imparo / sto imparando il giapponese.' },
      de: { t: 'presente (+ gerade)', nota: 'Ich lerne Japanisch; gerade subraya que es ahora, en esta época.' },
      ja: { t: 'ている：ahora, temporada y hábito', rom: 'te iru', nota: 'También para trabajos y costumbres: 銀行で働いています (trabajo en un banco), 毎朝走っています (corro cada mañana).' },
      ko: { t: '고 있다: ahora o estos días', rom: 'go itda', nota: 'Para trabajos y costumbres basta el presente: 은행에서 일해요.' },
      zh: { t: '在 + verbo: ahora o estos días', rom: 'zài', nota: 'Lo permanente sin 在 progresivo. Ojo: en 我在银行工作, 在 es «en» (lugar).' },
      ejemplos: [
        {
          es: 'Estoy aprendiendo japonés', en: 'I\'m learning Japanese', fr: 'J\'apprends le japonais', it: 'Sto imparando il giapponese', de: 'Ich lerne gerade Japanisch',
          ja: { t: '日本語を勉強しています', lec: 'にほんごをべんきょうしています', rom: 'nihongo o benkyō shite imasu' },
          ko: { t: '일본어를 배우고 있어요', rom: 'ilboneoreul baeugo isseoyo' },
          zh: { t: '我在学日语', rom: 'wǒ zài xué Rìyǔ' }
        },
        {
          es: 'Trabajo en un banco', en: 'I work at a bank', fr: 'Je travaille dans une banque', it: 'Lavoro in banca', de: 'Ich arbeite bei einer Bank',
          ja: { t: '銀行で働いています', lec: 'ぎんこうではたらいています', rom: 'ginkō de hataraite imasu' },
          ko: { t: '은행에서 일해요', rom: 'eunhaengeseo ilhaeyo' },
          zh: { t: '我在银行工作', rom: 'wǒ zài yínháng gōngzuò' }
        }
      ]
    },
    { ref: 'pasado-fondo-y-suceso' }
  ]
});
