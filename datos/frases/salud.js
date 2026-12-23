/* Frases · Salud y farmacia */
LINGO.tema('salud', {
  claves: {
    es: 'Con el cuerpo se usa el artículo, no el posesivo: me duele LA cabeza, no «me duele mi cabeza».',
    en: 'En inglés es al revés: el posesivo es obligatorio, my head hurts; «the head hurts» suena raro, como si hablaras de una cabeza ajena.',
    fr: 'La receta médica es une ordonnance; une recette es una receta de cocina, no un medicamento recetado.',
    de: 'El dolor físico se construye como Mir tut der Kopf weh («la cabeza me duele a mí»); Kopfschmerzen suele ir en plural.',
    ja: 'Para una dolencia normal se va primero a una pequeña clínica (クリニック), no a un gran hospital; la farmacia de dispensación es 薬局.',
    ko: 'En la 약국 el farmacéutico pregunta los síntomas y a menudo prepara sobres con las pastillas de cada toma.',
    zh: 'El cuerpo no lleva posesivo en la frase de dolor: 我头疼 es literalmente «yo cabeza doler».'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'me-duele', nivel: 1, tipo: 'patron',
      nota: 'En singular es me duele / mi fa male; en plural cambian a me duelen los pies / mi fanno male i piedi. El inglés también cambia: my feet hurt.',
      es: 'Me duele ___',
      en: 'My ___ hurts',
      fr: { t: "J'ai mal à ___", nota: 'Ojo a las fusiones: à la tête, pero au ventre (à + le) y à l\'estomac.' },
      it: 'Mi fa male ___',
      de: 'Mir tut ___ weh',
      ja: { t: '___が痛いです', lec: '___がいたいです', rom: '___ ga itai desu' },
      ko: { t: '___이/가 아파요', rom: '___ i/ga apayo', nota: '이 tras consonante y 가 tras vocal: 목이, 머리가.' },
      zh: { t: '我___疼', rom: 'wǒ ___ téng' },
      ejemplos: [
        {
          es: 'Me duele la cabeza',
          en: 'My head hurts',
          fr: "J'ai mal à la tête",
          it: { t: 'Mi fa male la testa', alt: [{ t: 'Ho mal di testa', nota: 'Fórmula fija y muy natural para «tengo dolor de cabeza».' }] },
          de: 'Mir tut der Kopf weh',
          ja: { t: '頭が痛いです', lec: 'あたまがいたいです', rom: 'atama ga itai desu' },
          ko: { t: '머리가 아파요', rom: 'meoriga apayo' },
          zh: { t: '我头疼', rom: 'wǒ tóuténg' }
        },
        {
          es: 'Me duele el estómago',
          en: 'My stomach hurts',
          fr: { t: "J'ai mal à l'estomac", alt: [{ t: "J'ai mal au ventre", nota: 'Más habitual si es dolor de barriga en general.' }] },
          it: { t: 'Mi fa male lo stomaco', alt: [{ t: 'Ho mal di stomaco' }] },
          de: { t: 'Mir tut der Bauch weh', lit: 'me duele la barriga', nota: 'Para el malestar digestivo real el alemán suele decir Bauch, no Magen.' },
          ja: { t: 'お腹が痛いです', lec: 'おなかがいたいです', rom: 'onaka ga itai desu', nota: 'お腹 es la barriga; rara vez se nombra el órgano estómago al hablar.' },
          ko: { t: '배가 아파요', rom: 'baega apayo', nota: '배 es la barriga; es la forma natural de decir dolor de estómago.' },
          zh: { t: '我胃疼', rom: 'wǒ wèiténg', alt: [{ t: '我肚子疼', rom: 'wǒ dùzi téng', nota: 'dolor de barriga en general' }] }
        },
        {
          es: 'Me duele la garganta',
          en: { t: 'My throat hurts', alt: [{ t: 'I have a sore throat', nota: 'La forma más natural de decirlo.' }] },
          fr: "J'ai mal à la gorge",
          it: { t: 'Mi fa male la gola', alt: [{ t: 'Ho mal di gola' }] },
          de: 'Mir tut der Hals weh',
          ja: { t: '喉が痛いです', lec: 'のどがいたいです', rom: 'nodo ga itai desu' },
          ko: { t: '목이 아파요', rom: 'mogi apayo', nota: 'La ㄱ final de 목 se enlaza: suena mogi.' },
          zh: { t: '我嗓子疼', rom: 'wǒ sǎngzi téng' }
        }
      ]
    },
    {
      id: 'me-encuentro-mal', nivel: 2,
      es: { t: 'Me encuentro mal', alt: [{ t: 'Me siento mal' }] },
      en: { t: "I don't feel well", alt: [{ t: 'I feel sick', nota: 'En EE. UU. puede sugerir náuseas.' }] },
      fr: 'Je ne me sens pas bien',
      it: 'Non mi sento bene',
      de: { t: 'Mir geht es nicht gut', nota: 'Mir ist schlecht es «tengo náuseas», no malestar general.' },
      ja: { t: '体調が悪いです', lec: 'たいちょうがわるいです', rom: 'taichō ga warui desu', lit: 'mi condición física es mala', alt: [{ t: '気分が悪いです', lec: 'きぶんがわるいです', rom: 'kibun ga warui desu', nota: 'Más cercano a náuseas o malestar repentino.' }] },
      ko: { t: '몸이 안 좋아요', rom: 'momi an joayo', lit: 'el cuerpo no está bien' },
      zh: { t: '我不舒服', rom: 'wǒ bù shūfu', lit: 'no estoy cómodo/a gusto' }
    },
    {
      id: 'necesito-un-medico', nivel: 1,
      ver: ['necesito-algo'],
      es: 'Necesito un médico',
      en: 'I need to see a doctor',
      fr: "J'ai besoin de voir un médecin",
      it: 'Ho bisogno di vedere un medico',
      de: 'Ich brauche einen Arzt',
      ja: { t: '医者に診てもらいたいです', lec: 'いしゃにみてもらいたいです', rom: 'isha ni mite moraitai desu', lit: 'quiero que me vea un médico' },
      ko: { t: '의사를 만나야 해요', rom: 'uisareul mannaya haeyo', lit: 'tengo que ver a un médico' },
      zh: { t: '我需要看医生', rom: 'wǒ xūyào kàn yīshēng', lit: 'necesito ver médico' }
    },
    {
      id: 'donde-hay-una-farmacia', nivel: 1,
      ver: ['farmacia'],
      es: '¿Dónde hay una farmacia?',
      en: { t: "Where's the nearest pharmacy?", nota: 'Es la pregunta real en la calle: nadie pregunta where is there a pharmacy.' },
      fr: 'Où est la pharmacie la plus proche ?',
      it: "Dov'è la farmacia più vicina?",
      de: 'Wo ist die nächste Apotheke?',
      ja: { t: '薬局はどこですか', lec: 'やっきょくはどこですか', rom: 'yakkyoku wa doko desu ka', alt: [{ t: '近くに薬局はありますか', lec: 'ちかくにやっきょくはありますか', rom: 'chikaku ni yakkyoku wa arimasu ka', nota: '¿Hay una farmacia cerca?' }] },
      ko: { t: '약국이 어디 있어요?', rom: 'yakgugi eodi isseoyo?' },
      zh: { t: '最近的药店在哪里？', rom: 'zuìjìn de yàodiàn zài nǎlǐ?', alt: [{ t: '哪里有药店？', rom: 'nǎlǐ yǒu yàodiàn?', lit: '¿dónde hay farmacia?' }] }
    },
    {
      id: 'tiene-algo-para-el-dolor-de-cabeza', nivel: 2,
      es: '¿Tiene algo para el dolor de cabeza?',
      en: 'Do you have something for a headache?',
      fr: 'Avez-vous quelque chose contre le mal de tête ?',
      it: 'Ha qualcosa per il mal di testa?',
      de: { t: 'Haben Sie etwas gegen Kopfschmerzen?', nota: 'En alemán lo natural es el plural Kopfschmerzen.' },
      ja: { t: '頭痛に効く薬はありますか', lec: 'ずつうにきくくすりはありますか', rom: 'zutsū ni kiku kusuri wa arimasu ka', lit: '¿hay medicina eficaz contra el dolor de cabeza?' },
      ko: { t: '두통에 좋은 약이 있어요?', rom: 'dutonge joeun yagi isseoyo?', lit: '¿hay alguna medicina buena para el dolor de cabeza?' },
      zh: { t: '有治头疼的药吗？', rom: 'yǒu zhì tóuténg de yào ma?' }
    },
    {
      id: 'tengo-fiebre', nivel: 2,
      es: 'Tengo fiebre',
      en: 'I have a fever',
      fr: "J'ai de la fièvre",
      it: 'Ho la febbre',
      de: 'Ich habe Fieber',
      ja: { t: '熱があります', lec: 'ねつがあります', rom: 'netsu ga arimasu' },
      ko: { t: '열이 나요', rom: 'yeori nayo', lit: 'me sale calor/fiebre', nota: 'La fiebre «sale» (나다); también se dice 열이 있어요.' },
      zh: { t: '我发烧了', rom: 'wǒ fāshāo le', nota: 'Con 了 es lo natural: indica que la fiebre ya está ahí.' }
    },
    {
      id: 'me-he-cortado', nivel: 2,
      nota: 'En japonés, coreano y chino suena más natural nombrar la parte afectada; si no es el dedo, cambia la palabra.',
      es: 'Me he cortado',
      en: "I've cut myself",
      fr: { t: 'Je me suis coupé', alt: [{ t: 'Je me suis coupée', nota: 'si lo dice una mujer (suena igual)' }] },
      it: { t: 'Mi sono tagliato', alt: [{ t: 'Mi sono tagliata', nota: 'si lo dice una mujer' }] },
      de: 'Ich habe mich geschnitten',
      ja: { t: '指を切ってしまいました', lec: 'ゆびをきってしまいました', rom: 'yubi o kitte shimaimashita', aprox: true, lit: 'me corté el dedo', nota: 'La forma -te shimaimashita añade la idea de accidente o fastidio.' },
      ko: { t: '손가락을 베었어요', rom: 'songarageul beeosseoyo', aprox: true, lit: 'me corté el dedo' },
      zh: { t: '我割伤了手指', rom: 'wǒ gēshāng le shǒuzhǐ', aprox: true, lit: 'me corté el dedo' }
    },
    {
      id: 'me-he-hecho-dano', nivel: 2,
      es: 'Me he hecho daño',
      en: "I've hurt myself",
      fr: 'Je me suis fait mal',
      it: { t: 'Mi sono fatto male', alt: [{ t: 'Mi sono fatta male', nota: 'si lo dice una mujer' }] },
      de: { t: 'Ich habe mich verletzt', nota: 'Verletzt es «lesionado»: más serio que un simple golpe. Para algo leve también se oye Ich habe mir wehgetan.' },
      ja: { t: 'けがをしました', rom: 'kega o shimashita', lit: 'me hice una lesión', nota: 'Suele escribirse 怪我, aunque en la conversación cotidiana también aparece en kana.' },
      ko: { t: '다쳤어요', rom: 'dachyeosseoyo', lit: 'me he lesionado' },
      zh: { t: '我受伤了', rom: 'wǒ shòushāng le', lit: 'he recibido una herida' }
    },
    {
      id: 'llevo-dos-dias-asi', nivel: 2,
      es: 'Llevo dos días así',
      en: "I've been like this for two days",
      fr: 'Ça fait deux jours que je suis comme ça',
      it: 'Sono due giorni che sto così',
      de: 'Seit zwei Tagen geht es mir so',
      ja: { t: '症状は二日前からです', lec: 'しょうじょうはふつかまえからです', rom: 'shōjō wa futsuka mae kara desu', lit: 'los síntomas son desde hace dos días', nota: 'En la consulta se contesta así a «¿desde cuándo?».' },
      ko: { t: '이틀째 이래요', rom: 'iteuljjae iraeyo', lit: 'es el segundo día así', alt: [{ t: '이틀 전부터 이랬어요', rom: 'iteul jeonbuteo iraesseoyo', nota: 'Desde hace dos días estaba así.' }] },
      zh: { t: '我这样已经两天了', rom: 'wǒ zhèyàng yǐjīng liǎng tiān le', nota: 'Delante de medida se usa 两 (liǎng), no 二 (èr): dos días.' }
    },
    {
      id: 'necesito-receta', nivel: 2, sentido: 'preguntar si hace falta receta médica',
      es: '¿Necesito receta?',
      en: 'Do I need a prescription?',
      fr: { t: "Est-ce qu'il me faut une ordonnance ?", nota: 'Ordonnance = receta médica. Une recette es solo la receta de cocina.' },
      it: { t: 'Serve la ricetta?', lit: '¿hace falta la receta?', nota: 'Ricetta vale para medicina y cocina; aquí se entiende por el contexto de la farmacia.' },
      de: 'Brauche ich ein Rezept?',
      ja: { t: '処方箋が必要ですか', lec: 'しょほうせんがひつようですか', rom: 'shohōsen ga hitsuyō desu ka' },
      ko: { t: '처방전이 필요해요?', rom: 'cheobangjeoni piryohaeyo?' },
      zh: { t: '需要处方吗？', rom: 'xūyào chǔfāng ma?' }
    },
    {
      id: 'tengo-seguro-de-viaje', nivel: 2,
      es: 'Tengo seguro de viaje',
      en: 'I have travel insurance',
      fr: "J'ai une assurance voyage",
      it: "Ho un'assicurazione di viaggio",
      de: 'Ich habe eine Reiseversicherung',
      ja: { t: '海外旅行保険に入っています', lec: 'かいがいりょこうほけんにはいっています', rom: 'kaigai ryokō hoken ni haitte imasu', lit: 'estoy dentro del seguro de viaje al extranjero' },
      ko: { t: '여행자 보험에 가입했어요', rom: 'yeohaengja boheome gaipaesseoyo', lit: 'estoy inscrito en un seguro de viaje' },
      zh: { t: '我有旅行保险', rom: 'wǒ yǒu lǚxíng bǎoxiǎn' }
    },
    {
      id: 'alergico-medicamentos', nivel: 1, sentido: 'avisar en la farmacia de una alergia concreta',
      ver: ['soy-alergico-a'],
      nota: 'Ejemplo con penicilina; cambia el medicamento por el tuyo. Para alergias a comida, usa el patrón del tema de restaurante.',
      es: { t: 'Soy alérgico a la penicilina', alt: [{ t: 'Soy alérgica a la penicilina', nota: 'si lo dice una mujer' }] },
      en: "I'm allergic to penicillin",
      fr: { t: 'Je suis allergique à la pénicilline', nota: 'Allergique no cambia en la escritura para mujeres.' },
      it: { t: 'Sono allergico alla penicillina', alt: [{ t: 'Sono allergica alla penicillina', nota: 'si lo dice una mujer' }] },
      de: 'Ich bin allergisch gegen Penicillin',
      ja: { t: 'ペニシリンアレルギーです', rom: 'penishirin arerugī desu', lit: 'soy alergia a la penicilina' },
      ko: { t: '페니실린 알레르기가 있어요', rom: 'penisillin allereugiga isseoyo', lit: 'tengo alergia a la penicilina' },
      zh: { t: '我对青霉素过敏', rom: 'wǒ duì qīngméisù guòmǐn', lit: 'hacia la penicilina soy alérgico' }
    },
    {
      id: 'estoy-mareado', nivel: 2,
      es: { t: 'Estoy mareado', alt: [{ t: 'Estoy mareada', nota: 'si lo dice una mujer' }] },
      en: { t: 'I feel dizzy', alt: [{ t: "I'm dizzy" }] },
      fr: 'J\'ai des vertiges',
      it: { t: 'Mi gira la testa', lit: 'me gira la cabeza', alt: [{ t: 'Ho le vertigini', nota: 'Más propio del médico.' }] },
      de: 'Mir ist schwindelig',
      ja: { t: 'めまいがします', rom: 'memai ga shimasu', lit: 'me hace mareo' },
      ko: { t: '어지러워요', rom: 'eojireowoyo' },
      zh: { t: '我头晕', rom: 'wǒ tóuyūn', lit: 'yo cabeza desvanecida' }
    },
    {
      id: 'tengo-nauseas', nivel: 2,
      es: { t: 'Tengo náuseas', alt: [{ t: 'Tengo ganas de vomitar' }] },
      en: { t: 'I feel nauseous', alt: [{ t: 'I feel sick to my stomach' }] },
      fr: 'J\'ai des nausées',
      it: 'Ho la nausea',
      de: { t: 'Mir ist übel', lit: 'a mí está malo', nota: 'Mir ist schlecht vale igual; ich habe Übelkeit suena más a consulta médica.' },
      ja: { t: '吐き気がします', lec: 'はきけがします', rom: 'hakike ga shimasu', lit: 'me hace ganas de vomitar' },
      ko: { t: '메스꺼워요', rom: 'meseukkeowoyo' },
      zh: { t: '我想吐', rom: 'wǒ xiǎng tù', lit: 'quiero vomitar', alt: [{ t: '我有点儿恶心', rom: 'wǒ yǒudiǎnr ěxīn', nota: '恶心 vale para náusea y para asco; con 有点儿 suena claramente a malestar físico.' }] }
    },
    {
      id: 'tengo-tos', nivel: 2,
      es: 'Tengo tos',
      en: 'I have a cough',
      fr: { t: 'Je tousse', lit: 'toso', nota: 'En francés se usa el verbo: «estoy tosiendo» vale por «tengo tos».' },
      it: 'Ho la tosse',
      de: 'Ich habe Husten',
      ja: { t: '咳が出ます', lec: 'せきがでます', rom: 'seki ga demasu', lit: 'me sale tos' },
      ko: { t: '기침이 나요', rom: 'gichimi nayo', lit: 'me sale tos' },
      zh: { t: '我咳嗽', rom: 'wǒ késou' }
    },
    {
      id: 'estoy-embarazada', nivel: 2,
      nota: 'Frase clave en una urgencia médica: cambia qué medicamentos y pruebas se pueden hacer.',
      es: 'Estoy embarazada',
      en: "I'm pregnant",
      fr: 'Je suis enceinte',
      it: 'Sono incinta',
      de: 'Ich bin schwanger',
      ja: { t: '妊娠しています', lec: 'にんしんしています', rom: 'ninshin shite imasu' },
      ko: { t: '임신했어요', rom: 'imsinhaesseoyo' },
      zh: { t: '我怀孕了', rom: 'wǒ huáiyùn le' }
    },
    {
      id: 'tengo-diabetes', nivel: 2,
      es: { t: 'Tengo diabetes', alt: [{ t: 'Soy diabético' }, { t: 'Soy diabética', nota: 'si lo dice una mujer' }] },
      en: { t: 'I have diabetes', alt: [{ t: "I'm diabetic" }] },
      fr: 'Je suis diabétique',
      it: { t: 'Ho il diabete', alt: [{ t: 'Sono diabetico' }, { t: 'Sono diabetica', nota: 'si lo dice una mujer' }] },
      de: { t: 'Ich habe Diabetes', alt: [{ t: 'Ich bin Diabetiker' }, { t: 'Ich bin Diabetikerin', nota: 'si lo dice una mujer' }] },
      ja: { t: '糖尿病です', lec: 'とうにょうびょうです', rom: 'tōnyōbyō desu', lit: 'soy diabetes' },
      ko: { t: '당뇨가 있어요', rom: 'dangnyoga isseoyo', lit: 'tengo diabetes' },
      zh: { t: '我有糖尿病', rom: 'wǒ yǒu tángniàobìng' }
    },
    {
      id: 'tengo-asma', nivel: 2,
      es: { t: 'Tengo asma', alt: [{ t: 'Soy asmático' }, { t: 'Soy asmática', nota: 'si lo dice una mujer' }] },
      en: { t: 'I have asthma', alt: [{ t: "I'm asthmatic" }] },
      fr: 'Je suis asthmatique',
      it: { t: 'Ho l\'asma', nota: 'En italiano asma es femenino: l\'asma.', alt: [{ t: 'Sono asmatico' }] },
      de: { t: 'Ich habe Asthma', alt: [{ t: 'Ich bin Asthmatiker' }] },
      ja: { t: '喘息です', lec: 'ぜんそくです', rom: 'zensoku desu', lit: 'soy asma' },
      ko: { t: '천식이 있어요', rom: 'cheonsigi isseoyo', lit: 'tengo asma' },
      zh: { t: '我有哮喘', rom: 'wǒ yǒu xiàochuǎn' }
    },
    {
      id: 'cada-cuantas-horas', nivel: 2, sentido: 'preguntar la pauta de un medicamento',
      nota: 'La respuesta típica es cada 6, 8 o 12 horas. En japonés la medicina se «bebe» (飲む); en coreano y chino se «come» (먹다, 吃).',
      es: '¿Cada cuántas horas?',
      en: 'How often should I take it?',
      fr: 'Toutes les combien d\'heures ?',
      it: 'Ogni quante ore?',
      de: { t: 'Wie oft muss ich das nehmen?', lit: '¿cada cuánto tengo que tomarlo?', alt: [{ t: 'Alle wie viele Stunden?', reg: 'informal', nota: '¿cada cuántas horas?; coloquial' }] },
      ja: { t: '何時間おきに飲みますか', lec: 'なんじかんおきにのみますか', rom: 'nanjikan oki ni nomimasu ka', lit: '¿cada cuántas horas lo bebo?' },
      ko: { t: '몇 시간마다 먹어요?', rom: 'myeot siganmada meogeoyo?', lit: '¿cada cuántas horas lo como?' },
      zh: { t: '几个小时吃一次？', rom: 'jǐ ge xiǎoshí chī yí cì?', lit: '¿cuántas horas comer una vez?' }
    },
    {
      id: 'antes-o-despues-de-comer', nivel: 2, sentido: 'preguntando por un medicamento',
      nota: 'En japonés y coreano, 食前/식전 (antes de comer) y 食後/식후 (después de comer) son las palabras exactas de los prospectos.',
      es: '¿Antes o después de comer?',
      en: 'Before or after meals?',
      fr: 'Avant ou après les repas ?',
      it: 'Prima o dopo i pasti?',
      de: 'Vor oder nach dem Essen?',
      ja: { t: '食前ですか、食後ですか', lec: 'しょくぜんですか、しょくごですか', rom: 'shokuzen desu ka, shokugo desu ka', lit: '¿antes de comer, después de comer?' },
      ko: { t: '식전에 먹어요, 식후에 먹어요?', rom: 'sikjeone meogeoyo, sikhue meogeoyo?', lit: '¿lo como antes de comer, lo como después?' },
      zh: { t: '饭前吃还是饭后吃？', rom: 'fànqián chī háishi fànhòu chī?', lit: '¿antes de comer tomar o después de comer tomar?' }
    },
    {
      id: 'es-grave', nivel: 2,
      es: '¿Es grave?',
      en: 'Is it serious?',
      fr: 'C\'est grave ?',
      it: 'È grave?',
      de: { t: 'Ist es ernst?', alt: [{ t: 'Ist es schlimm?', reg: 'informal' }] },
      ja: { t: '大丈夫ですか', lec: 'だいじょうぶですか', rom: 'daijōbu desu ka', aprox: true, lit: '¿está bien?', nota: 'El paciente japonés pregunta al revés: «¿no es nada?», esperando que el médico lo tranquilice.' },
      ko: { t: '심각한 거예요?', rom: 'simgakan geoyeyo?', lit: '¿es serio?' },
      zh: { t: '严重吗？', rom: 'yánzhòng ma?', lit: '¿es grave?' }
    }
  ]
});
