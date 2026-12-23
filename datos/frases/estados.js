/* Frases · Cómo estoy */
LINGO.tema('estados', {
  claves: {
    en: 'Donde el español usa "tener" (tengo hambre), el inglés suele usar "to be" con adjetivo: "I am hungry", no "I have hunger".',
    de: 'Para frío y calor el alemán dice "mir ist kalt/heiß" (a mí me está frío/caliente); "ich bin kalt/heiß" cambia el sentido.',
    ja: 'El sujeto "yo" casi siempre se omite y muchos estados son adjetivos que se comportan como verbos: 寒いです (samui desu).',
    ko: 'Muchos estados se explican por el cuerpo: 목이 말라요 (mogi mallayo) es literalmente "la garganta está seca".',
    zh: 'El 了 final marca que algo ha cambiado: 我饿了 (wǒ è le) es "ya me ha entrado hambre".'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'estoy-bien', nivel: 1,
      es: 'Estoy bien',
      en: { t: "I'm fine", alt: [{ t: "I'm good", reg: 'informal' }] },
      fr: { t: 'Je vais bien', alt: [{ t: 'Ça va', reg: 'informal', nota: 'Respuesta corta y muy habitual.' }] },
      it: 'Sto bene',
      de: { t: 'Mir geht es gut', lit: 'a mí me va bien', pron: 'mir gét es gut', alt: [{ t: 'Gut', reg: 'informal', nota: 'Como respuesta corta a "¿cómo estás?".' }] },
      ja: { t: '元気です', lec: 'げんきです', rom: 'genki desu', lit: 'estoy enérgico', nota: 'Es la respuesta estándar a お元気ですか (ogenki desu ka).' },
      ko: { t: '잘 지내요', rom: 'jal jinaeyo', lit: 'voy viviendo bien', alt: [{ t: '괜찮아요', rom: 'gwaenchanayo', nota: 'Más bien "estoy bien/no pasa nada".' }] },
      zh: { t: '我很好', rom: 'wǒ hěn hǎo', nota: 'Por la combinación de terceros tonos, suena casi "wó hén hǎo".', alt: [{ t: '我还好', rom: 'wǒ hái hǎo', nota: 'Voy tirando; menos rotundo.' }] }
    },
    {
      id: 'estoy-cansado', nivel: 1,
      es: { t: 'Estoy cansado', alt: [{ t: 'Estoy cansada', nota: 'si lo dice una mujer' }] },
      en: "I'm tired",
      fr: { t: 'Je suis fatigué', alt: [{ t: 'Je suis fatiguée', nota: 'si lo dice una mujer' }] },
      it: { t: 'Sono stanco', alt: [{ t: 'Sono stanca', nota: 'si lo dice una mujer' }] },
      de: 'Ich bin müde',
      ja: { t: '疲れています', lec: 'つかれています', rom: 'tsukarete imasu', lit: 'estoy cansado', alt: [{ t: '疲れた', lec: 'つかれた', rom: 'tsukareta', reg: 'informal' }] },
      ko: { t: '피곤해요', rom: 'pigonhaeyo', alt: [{ t: '너무 피곤해요', rom: 'neomu pigonhaeyo', nota: 'Estoy muy cansado.' }] },
      zh: { t: '我累了', rom: 'wǒ lèi le', lit: 'yo cansado ya', nota: 'El 了 final marca el estado en el que has caído.' }
    },
    {
      id: 'tengo-hambre', nivel: 1,
      es: 'Tengo hambre',
      en: { t: "I'm hungry", lit: 'estoy hambriento', nota: 'No se dice "I have hunger".' },
      fr: { t: "J'ai faim", lit: 'tengo hambre', nota: 'Se dice con "avoir", como en español.' },
      it: { t: 'Ho fame', lit: 'tengo hambre' },
      de: { t: 'Ich habe Hunger', lit: 'tengo hambre', alt: [{ t: 'Ich bin hungrig', nota: 'Correcto, pero menos cotidiano que la forma con Hunger.' }] },
      ja: { t: 'お腹が空きました', lec: 'おなかがすきました', rom: 'onaka ga sukimashita', lit: 'el estómago se ha vaciado', alt: [{ t: 'お腹が空いた', lec: 'おなかがすいた', rom: 'onaka ga suita', reg: 'informal' }] },
      ko: { t: '배고파요', rom: 'baegopayo', lit: 'el estómago está vacío', nota: 'La forma cortés salta directamente de 배고프다 a 배고파요.' },
      zh: { t: '我饿了', rom: 'wǒ è le', lit: 'yo hambre ya' }
    },
    {
      id: 'tengo-sed', nivel: 1,
      es: 'Tengo sed',
      en: { t: "I'm thirsty", nota: 'También aquí el inglés usa "to be": no "I have thirst".' },
      fr: { t: "J'ai soif", lit: 'tengo sed' },
      it: { t: 'Ho sete', lit: 'tengo sed' },
      de: { t: 'Ich habe Durst', lit: 'tengo sed', alt: [{ t: 'Ich bin durstig', nota: 'Correcto, pero menos habitual.' }] },
      ja: { t: '喉が渇きました', lec: 'のどがかわきました', rom: 'nodo ga kawakimashita', lit: 'la garganta se ha secado', alt: [{ t: '喉が渇いた', lec: 'のどがかわいた', rom: 'nodo ga kawaita', reg: 'informal' }] },
      ko: { t: '목이 말라요', rom: 'mogi mallayo', lit: 'la garganta está seca', nota: 'Es lo que se dice de verdad; no un sustantivo equivalente a "sed".' },
      zh: { t: '我渴了', rom: 'wǒ kě le', lit: 'yo sediento ya' }
    },
    {
      id: 'tengo-frio', nivel: 1,
      es: 'Tengo frío',
      en: "I'm cold",
      fr: { t: "J'ai froid", lit: 'tengo frío' },
      it: { t: 'Ho freddo', lit: 'tengo frío' },
      de: { t: 'Mir ist kalt', lit: 'a mí me está frío', nota: 'No digas "ich bin kalt": describe una fría personalidad o un cuerpo frío al tacto.' },
      ja: { t: '寒いです', lec: 'さむいです', rom: 'samui desu', nota: 'Adjetivo en forma cortés; el sujeto "yo" se omite.', alt: [{ t: '寒い', lec: 'さむい', rom: 'samui', reg: 'informal' }] },
      ko: { t: '추워요', rom: 'chuwoyo', nota: 'Vale para el frío del ambiente y para sentir frío; no hace falta decir "yo".' },
      zh: { t: '我很冷', rom: 'wǒ hěn lěng', alt: [{ t: '我觉得冷', rom: 'wǒ juéde lěng', lit: 'siento frío' }] }
    },
    {
      id: 'tengo-calor', nivel: 1,
      es: 'Tengo calor',
      en: { t: "I'm hot", nota: 'En contexto de temperatura es normal; fuera de contexto "hot" puede significar "atractivo".' },
      fr: { t: "J'ai chaud", lit: 'tengo calor' },
      it: { t: 'Ho caldo', lit: 'tengo calor' },
      de: { t: 'Mir ist heiß', lit: 'a mí me está caliente', nota: 'No digas "ich bin heiß": suena a atractivo o excitación sexual.', alt: [{ t: 'Mir ist warm', nota: 'Si solo tienes calorcillo o estás a gusto.' }] },
      ja: { t: '暑いです', lec: 'あついです', rom: 'atsui desu', nota: '暑い es calor ambiental; 熱い, con el mismo sonido, es algo caliente al tacto.', alt: [{ t: '暑い', lec: 'あつい', rom: 'atsui', reg: 'informal' }] },
      ko: { t: '더워요', rom: 'deowoyo', nota: 'Como en japonés, suele referirse al calor ambiental que sientes.' },
      zh: { t: '我很热', rom: 'wǒ hěn rè' }
    },
    {
      id: 'tengo-sueno', nivel: 1,
      es: 'Tengo sueño',
      en: "I'm sleepy",
      fr: { t: "J'ai sommeil", lit: 'tengo sueño', nota: 'No se dice "je suis sommeil".' },
      it: { t: 'Ho sonno', lit: 'tengo sueño' },
      de: { t: 'Ich bin müde', nota: 'Müde cubre "cansado" y "con sueño"; el contexto decide.', alt: [{ t: 'Ich bin schläfrig', nota: 'Más exacto para sueño, pero menos cotidiano.' }] },
      ja: { t: '眠いです', lec: 'ねむいです', rom: 'nemui desu', alt: [{ t: '眠い', lec: 'ねむい', rom: 'nemui', reg: 'informal' }] },
      ko: { t: '졸려요', rom: 'jollyeoyo', nota: 'Expresa que te entra sueño, no solo cansancio.' },
      zh: { t: '我困了', rom: 'wǒ kùn le', lit: 'yo con sueño ya' }
    },
    {
      id: 'estoy-enfermo', nivel: 1,
      es: { t: 'Estoy enfermo', alt: [{ t: 'Estoy enferma', nota: 'si lo dice una mujer' }] },
      en: { t: "I'm sick", nota: 'En EE. UU. es lo normal para estar enfermo; en Reino Unido puede sonar a náuseas.', alt: [{ t: "I'm ill", zona: 'Reino Unido' }] },
      fr: 'Je suis malade',
      it: { t: 'Sono malato', alt: [{ t: 'Sono malata', nota: 'si lo dice una mujer' }] },
      de: 'Ich bin krank',
      ja: { t: '体調が悪いです', lec: 'たいちょうがわるいです', rom: 'taichō ga warui desu', lit: 'mi condición física está mal', nota: 'Suena natural para malestar general.', alt: [{ t: '病気です', lec: 'びょうきです', rom: 'byōki desu', nota: 'Más fuerte: estar enfermo de verdad.' }] },
      ko: { t: '아파요', rom: 'apayo', nota: 'Vale para estar enfermo o dolorido; el contexto aclara.', alt: [{ t: '몸이 안 좋아요', rom: 'momi an joayo', lit: 'el cuerpo no está bien' }] },
      zh: { t: '我生病了', rom: 'wǒ shēngbìng le', lit: 'me he caído enfermo', alt: [{ t: '我不舒服', rom: 'wǒ bù shūfu', nota: 'No me encuentro bien; más suave.' }] }
    },
    {
      id: 'estoy-ocupado', nivel: 1,
      es: { t: 'Estoy ocupado', alt: [{ t: 'Estoy ocupada', nota: 'si lo dice una mujer' }] },
      en: "I'm busy",
      fr: { t: 'Je suis occupé', alt: [{ t: 'Je suis occupée', nota: 'si lo dice una mujer' }] },
      it: { t: 'Sono occupato', alt: [{ t: 'Sono occupata', nota: 'si lo dice una mujer' }] },
      de: { t: 'Ich bin beschäftigt', alt: [{ t: 'Ich habe viel zu tun', lit: 'tengo mucho que hacer', nota: 'Muy habitual para decir que vas liado.' }] },
      ja: { t: '忙しいです', lec: 'いそがしいです', rom: 'isogashii desu', alt: [{ t: '忙しい', lec: 'いそがしい', rom: 'isogashii', reg: 'informal' }] },
      ko: { t: '바빠요', rom: 'bappayo' },
      zh: { t: '我很忙', rom: 'wǒ hěn máng' }
    },
    {
      id: 'estoy-contento', nivel: 1,
      es: { t: 'Estoy contento', alt: [{ t: 'Estoy contenta', nota: 'si lo dice una mujer' }] },
      en: "I'm happy",
      fr: { t: 'Je suis content', alt: [{ t: 'Je suis contente', nota: 'si lo dice una mujer' }] },
      it: { t: 'Sono contento', alt: [{ t: 'Sono contenta', nota: 'si lo dice una mujer' }] },
      de: { t: 'Ich bin froh', nota: 'Froh suele ser alivio o satisfacción por algo concreto; glücklich es felicidad más profunda.', alt: [{ t: 'Ich bin gut gelaunt', lit: 'estoy de buen humor' }] },
      ja: { t: '嬉しいです', lec: 'うれしいです', rom: 'ureshii desu', nota: 'Alegría del momento por algo concreto.', alt: [{ t: '幸せです', lec: 'しあわせです', rom: 'shiawase desu', nota: 'Felicidad más amplia o duradera.' }] },
      ko: { t: '기분이 좋아요', rom: 'gibuni joayo', lit: 'el ánimo está bien', alt: [{ t: '기뻐요', rom: 'gippeoyo', nota: 'Estoy alegre por algo concreto.' }] },
      zh: { t: '我很高兴', rom: 'wǒ hěn gāoxìng', alt: [{ t: '我很开心', rom: 'wǒ hěn kāixīn', reg: 'informal' }] }
    },
    {
      id: 'tengo-prisa', nivel: 1,
      es: 'Tengo prisa',
      en: "I'm in a hurry",
      fr: { t: 'Je suis pressé', alt: [{ t: 'Je suis pressée', nota: 'si lo dice una mujer' }] },
      it: { t: 'Ho fretta', lit: 'tengo prisa', nota: 'Como en español, se usa un sustantivo.' },
      de: { t: 'Ich habe es eilig', lit: 'lo tengo urgente', nota: 'Es la forma más natural; también se oye "Ich bin in Eile".' },
      ja: { t: '急いでいます', lec: 'いそいでいます', rom: 'isoide imasu', lit: 'estoy apurándome', nota: 'Se dice con el verbo 急ぐ (isogu), no con un sustantivo.', alt: [{ t: '急いでいる', lec: 'いそいでいる', rom: 'isoide iru', reg: 'informal' }] },
      ko: { t: '좀 급해요', rom: 'jom geupaeyo', lit: 'tengo algo de urgencia', nota: '급하다 es «tener urgencia»; 좀 suaviza la frase.', alt: [{ t: '서둘러야 해요', rom: 'seodulleoya haeyo', lit: 'tengo que darme prisa' }] },
      zh: { t: '我赶时间', rom: 'wǒ gǎn shíjiān', lit: 'persigo el tiempo' }
    },
    {
      id: 'estoy-preocupado', nivel: 2,
      es: { t: 'Estoy preocupado', alt: [{ t: 'Estoy preocupada', nota: 'si lo dice una mujer' }] },
      en: "I'm worried",
      fr: { t: 'Je suis inquiet', alt: [{ t: 'Je suis inquiète', nota: 'si lo dice una mujer; aquí sí cambia también el sonido' }] },
      it: { t: 'Sono preoccupato', alt: [{ t: 'Sono preoccupata', nota: 'si lo dice una mujer' }] },
      de: { t: 'Ich mache mir Sorgen', lit: 'me hago preocupaciones', nota: 'Es la forma más natural; también existe "ich bin besorgt".' },
      ja: { t: '心配です', lec: 'しんぱいです', rom: 'shinpai desu', lit: 'es una preocupación', alt: [{ t: '心配しています', lec: 'しんぱいしています', rom: 'shinpai shite imasu', nota: 'Lo estoy pasando preocupado ahora.' }] },
      ko: { t: '걱정돼요', rom: 'geokjeongdwaeyo', lit: 'se convierte en preocupación', nota: '돼요 es la contracción hablada de 되어요.' },
      zh: { t: '我很担心', rom: 'wǒ hěn dānxīn' }
    }
  ]
});
