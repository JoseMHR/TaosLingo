/* Vocabulario · Salud y bienestar (A2) */
LINGO.tema('salud-a2', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    es: 'En la sanidad pública se pide cita en el centro de salud con la tarjeta sanitaria; el médico de cabecera es quien te deriva al especialista.',
    en: 'En EE. UU. casi todo depende de un seguro privado; en Reino Unido la sanidad es pública y gratuita y tu médico es el GP.',
    fr: 'La carte Vitale es la tarjeta sanitaria. Se paga la consulta y la Seguridad Social reembolsa una parte, más si vas primero a tu médecin traitant.',
    it: 'El medico di base es gratuito con la tessera sanitaria. «Ho mal di…» sirve para cualquier dolor: mal di testa, mal di gola, mal di pancia.',
    de: 'El seguro médico (die Krankenkasse) es obligatorio. Los dolores se dicen casi siempre en plural: Kopfschmerzen, Halsschmerzen. Al enfermo: Gute Besserung!',
    ja: 'El seguro público cubre la mayor parte y en la clínica pagas solo una parte: lleva siempre la tarjeta del seguro. Al enfermo se le dice お大事に (odaiji ni).',
    ko: 'Muchas clínicas atienden sin cita, hay una farmacia al lado y el seguro nacional (건강보험) hace que la visita sea barata.',
    zh: 'Lo normal es ir directamente al hospital, también para cosas leves. Primero se hace el 挂号 (guàhào): registrarse y pagar la consulta.'
  },
  items: [
    /* ---------- Cómo me encuentro ---------- */
    {
      id: 'encontrarse-mal', nivel: 1, grupo: 'Cómo me encuentro',
      es: { t: 'encontrarse mal', ej: 'Hoy me encuentro mal.', nota: 'o→ue y reflexivo: me encuentro / te encuentras / se encuentra.', formas: [{ e: 'yo', t: 'me encuentro' }, { e: 'tú', t: 'te encuentras' }, { e: 'él', t: 'se encuentra' }], alt: [{ t: 'sentirse mal' }] },
      en: { t: 'to feel sick', ej: 'I feel sick today.', nota: 'En Reino Unido feel sick suele ser tener náuseas; allí se dice feel ill o feel unwell.', alt: [{ t: 'to feel unwell', reg: 'cortes' }] },
      fr: { t: 'ne pas se sentir bien', ej: 'Je ne me sens pas bien aujourd\'hui.', nota: 'Irregular: je me sens / tu te sens / il se sent.', formas: [{ e: 'yo', t: 'je me sens' }, { e: 'tú', t: 'tu te sens' }, { e: 'él', t: 'il se sent' }] },
      it: { t: 'sentirsi male', ej: 'Oggi mi sento male.', alt: [{ t: 'stare male' }] },
      de: { t: 'sich nicht wohl fühlen', ej: 'Ich fühle mich heute nicht wohl.', alt: [{ t: 'sich schlecht fühlen' }] },
      ja: { t: '具合が悪い', lec: 'ぐあいがわるい', rom: 'guai ga warui', lit: 'el estado está mal', ej: '今日は具合が悪いです。', ejrom: 'kyō wa guai ga warui desu', alt: [{ t: '体調が悪い', lec: 'たいちょうがわるい', rom: 'taichō ga warui' }] },
      ko: { t: '몸이 안 좋다', rom: 'momi an jota', lit: 'el cuerpo no está bien', ej: '오늘 몸이 안 좋아요.', ejrom: 'oneul momi an joayo' },
      zh: { t: '不舒服', rom: 'bù shūfu', lit: 'no estar cómodo', ej: '我今天不舒服。', ejrom: 'wǒ jīntiān bù shūfu' }
    },
    {
      id: 'dolor-de-cabeza', nivel: 1, grupo: 'Cómo me encuentro',
      es: { t: 'el dolor de cabeza', gen: 'm', ej: 'Tengo dolor de cabeza.' },
      en: { t: 'headache', ej: 'I have a headache.' },
      fr: { t: 'le mal de tête', gen: 'm', ej: 'J\'ai mal à la tête.', nota: 'Lo normal es avoir mal à la tête. Plural: les maux de tête.' },
      it: { t: 'il mal di testa', gen: 'm', ej: 'Ho mal di testa.' },
      de: { t: 'der Kopfschmerz', gen: 'm', pl: 'die Kopfschmerzen', ej: 'Ich habe Kopfschmerzen.', nota: 'Casi siempre en plural.' },
      ja: { t: '頭痛', lec: 'ずつう', rom: 'zutsū', ej: '頭痛がします。', ejrom: 'zutsū ga shimasu', nota: 'En la conversación también: 頭が痛いです, me duele la cabeza.' },
      ko: { t: '두통', rom: 'dutong', ej: '두통이 있어요.', ejrom: 'dutongi isseoyo', nota: 'En la conversación se dice más 머리가 아파요, me duele la cabeza.' },
      zh: { t: '头疼', rom: 'tóuténg', ej: '我头疼。', ejrom: 'wǒ tóuténg', alt: [{ t: '头痛', rom: 'tóutòng', nota: 'más escrito' }] }
    },
    {
      id: 'dolor-de-garganta', nivel: 1, grupo: 'Cómo me encuentro',
      es: { t: 'el dolor de garganta', gen: 'm', ej: 'Tengo dolor de garganta y tos.' },
      en: { t: 'sore throat', ej: 'I have a sore throat and a cough.' },
      fr: { t: 'le mal de gorge', gen: 'm', ej: 'J\'ai mal à la gorge et je tousse.' },
      it: { t: 'il mal di gola', gen: 'm', ej: 'Ho mal di gola e la tosse.' },
      de: { t: 'der Halsschmerz', gen: 'm', pl: 'die Halsschmerzen', ej: 'Ich habe Halsschmerzen und Husten.', nota: 'Casi siempre en plural.' },
      ja: { t: '喉の痛み', lec: 'のどのいたみ', rom: 'nodo no itami', ej: '喉が痛くて、咳が出ます。', ejrom: 'nodo ga itakute, seki ga demasu', nota: 'Lo normal es decirlo con el verbo: 喉が痛い, me duele la garganta.' },
      ko: { t: '목이 아프다', rom: 'mogi apeuda', lit: 'doler el cuello', ej: '목이 아프고 기침이 나요.', ejrom: 'mogi apeugo gichimi nayo', nota: '목 es a la vez cuello y garganta.' },
      zh: { t: '嗓子疼', rom: 'sǎngzi téng', ej: '我嗓子疼，还咳嗽。', ejrom: 'wǒ sǎngzi téng, hái késou', alt: [{ t: '喉咙痛', rom: 'hóulóng tòng' }] }
    },
    {
      id: 'dormir-mal', nivel: 1, grupo: 'Cómo me encuentro',
      es: { t: 'dormir mal', ej: 'Últimamente duermo mal.', nota: 'o→ue: duermo / duermes / duerme.', formas: [{ e: 'yo', t: 'duermo' }, { e: 'tú', t: 'duermes' }, { e: 'él', t: 'duerme' }] },
      en: { t: 'to sleep badly', ej: 'I\'ve been sleeping badly lately.', alt: [{ t: 'not to sleep well', nota: 'I don\'t sleep well, muy natural' }] },
      fr: { t: 'mal dormir', ej: 'Je dors mal en ce moment.', nota: 'Irregular: je dors / tu dors / il dort.', formas: [{ e: 'yo', t: 'je dors mal' }, { e: 'tú', t: 'tu dors mal' }, { e: 'él', t: 'il dort mal' }] },
      it: { t: 'dormire male', ej: 'Ultimamente dormo male.' },
      de: { t: 'schlecht schlafen', ej: 'Ich schlafe zurzeit schlecht.', nota: 'Irregular: du schläfst / er schläft.', formas: [{ e: 'tú', t: 'du schläfst schlecht' }, { e: 'él', t: 'er schläft schlecht' }] },
      ja: { t: 'よく眠れない', lec: 'よくねむれない', rom: 'yoku nemurenai', lit: 'no poder dormir bien', ej: '最近よく眠れません。', ejrom: 'saikin yoku nemuremasen' },
      ko: { t: '잠을 잘 못 자다', rom: 'jameul jal mot jada', lit: 'no poder dormir bien', ej: '요즘 잠을 잘 못 자요.', ejrom: 'yojeum jameul jal mot jayo' },
      zh: { t: '睡不好', rom: 'shuì bu hǎo', lit: 'dormir no bien', ej: '我最近睡不好。', ejrom: 'wǒ zuìjìn shuì bu hǎo' }
    },
    {
      id: 'estres', nivel: 1, grupo: 'Cómo me encuentro',
      es: { t: 'el estrés', gen: 'm', ej: 'Tengo mucho estrés en el trabajo.' },
      en: { t: 'stress', ej: 'I have a lot of stress at work.' },
      fr: { t: 'le stress', gen: 'm', ej: 'J\'ai beaucoup de stress au travail.' },
      it: { t: 'lo stress', gen: 'm', ej: 'Ho molto stress al lavoro.' },
      de: { t: 'der Stress', gen: 'm', sinpl: true, ej: 'Ich habe viel Stress bei der Arbeit.' },
      ja: { t: 'ストレス', rom: 'sutoresu', ej: '仕事でストレスがたまっています。', ejrom: 'shigoto de sutoresu ga tamatte imasu', nota: 'El estrés «se acumula»: ストレスがたまる.' },
      ko: { t: '스트레스', rom: 'seuteureseu', ej: '회사 일로 스트레스를 많이 받아요.', ejrom: 'hoesa illo seuteureseureul mani badayo', nota: 'El estrés «se recibe»: 스트레스를 받다.' },
      zh: { t: '压力', rom: 'yālì', lit: 'presión', ej: '我工作压力很大。', ejrom: 'wǒ gōngzuò yālì hěn dà', nota: 'Se dice que la presión es «grande»: 压力大.' }
    },
    { ref: 'tos', grupo: 'Cómo me encuentro' },
    { ref: 'mareo', grupo: 'Cómo me encuentro' },
    {
      id: 'dolor-de-estomago', nivel: 2, grupo: 'Cómo me encuentro',
      es: { t: 'el dolor de estómago', gen: 'm', alt: [{ t: 'el dolor de barriga', gen: 'm', reg: 'informal' }] },
      en: 'stomachache',
      fr: { t: 'le mal de ventre', gen: 'm', nota: 'avoir mal au ventre. Más preciso: mal à l\'estomac.' },
      it: { t: 'il mal di pancia', gen: 'm', alt: [{ t: 'il mal di stomaco', gen: 'm' }] },
      de: { t: 'der Bauchschmerz', gen: 'm', pl: 'die Bauchschmerzen', nota: 'Casi siempre en plural: Ich habe Bauchschmerzen.' },
      ja: { t: '腹痛', lec: 'ふくつう', rom: 'fukutsū', nota: 'Algo formal; en la conversación, お腹が痛い.', alt: [{ t: 'お腹が痛い', lec: 'おなかがいたい', rom: 'onaka ga itai', nota: 'me duele la tripa' }] },
      ko: { t: '복통', rom: 'boktong', nota: 'Formal; en la conversación, 배가 아파요 (baega apayo).' },
      zh: { t: '肚子疼', rom: 'dùzi téng' }
    },
    {
      id: 'toser', nivel: 2, grupo: 'Cómo me encuentro',
      es: 'toser',
      en: 'to cough',
      fr: 'tousser',
      it: 'tossire',
      de: 'husten',
      ja: { t: '咳をする', lec: 'せきをする', rom: 'seki o suru', alt: [{ t: '咳が出る', lec: 'せきがでる', rom: 'seki ga deru', nota: 'tener tos, «salir la tos»' }] },
      ko: { t: '기침하다', rom: 'gichimhada' },
      zh: { t: '咳嗽', rom: 'késou' }
    },
    {
      id: 'torcerse-el-tobillo', nivel: 3, grupo: 'Cómo me encuentro',
      es: { t: 'torcerse el tobillo', nota: 'o→ue: me tuerzo / te tuerces / se tuerce.', formas: [{ e: 'yo', t: 'me tuerzo' }, { e: 'tú', t: 'te tuerces' }, { e: 'él', t: 'se tuerce' }] },
      en: 'to sprain one\'s ankle',
      fr: 'se tordre la cheville',
      it: { t: 'slogarsi la caviglia', alt: [{ t: 'storcersi la caviglia' }] },
      de: { t: 'sich den Knöchel verstauchen', alt: [{ t: 'sich den Fuß verknacksen', reg: 'informal' }] },
      ja: { t: '足首をひねる', lec: 'あしくびをひねる', rom: 'ashikubi o hineru', alt: [{ t: '捻挫する', lec: 'ねんざする', rom: 'nenza suru', nota: 'hacerse un esguince' }] },
      ko: { t: '발목을 삐다', rom: 'balmogeul ppida' },
      zh: { t: '扭伤脚踝', rom: 'niǔshāng jiǎohuái', alt: [{ t: '崴脚', rom: 'wǎi jiǎo', reg: 'informal' }] }
    },

    /* ---------- En el médico ---------- */
    {
      id: 'pedir-cita', nivel: 1, grupo: 'En el médico',
      sentido: 'con el médico',
      es: { t: 'pedir cita', ej: 'Quiero pedir cita con el médico.', nota: 'e→i: pido / pides / pide.', formas: [{ e: 'yo', t: 'pido' }, { e: 'tú', t: 'pides' }, { e: 'él', t: 'pide' }] },
      en: { t: 'to make an appointment', ej: 'I\'d like to make an appointment.' },
      fr: { t: 'prendre rendez-vous', ej: 'Je voudrais prendre rendez-vous chez le médecin.' },
      it: { t: 'prendere un appuntamento', ej: 'Vorrei prendere un appuntamento dal medico.' },
      de: { t: 'einen Termin vereinbaren', ej: 'Ich möchte einen Termin vereinbaren.', alt: [{ t: 'einen Termin machen', reg: 'informal' }] },
      ja: { t: '予約する', lec: 'よやくする', rom: 'yoyaku suru', ej: '病院の予約をしたいです。', ejrom: 'byōin no yoyaku o shitai desu', nota: 'En muchas clínicas se puede ir sin cita y esperar turno.' },
      ko: { t: '예약하다', rom: 'yeyakada', ej: '진료 예약을 하고 싶어요.', ejrom: 'jillyo yeyageul hago sipeoyo', nota: 'Muchas clínicas atienden sin cita, por orden de llegada.' },
      zh: { t: '预约', rom: 'yùyuē', ej: '我想预约看医生。', ejrom: 'wǒ xiǎng yùyuē kàn yīshēng', nota: 'En el hospital se hace además el 挂号 (guàhào): registrarse y pagar la consulta.' }
    },
    { ref: 'cita-medica', grupo: 'En el médico' },
    {
      id: 'consulta', nivel: 1, grupo: 'En el médico',
      sentido: 'el lugar donde atiende el médico',
      es: { t: 'la consulta', gen: 'f', ej: 'La consulta abre a las nueve.' },
      en: { t: 'doctor\'s office', ej: 'The doctor\'s office opens at nine.', alt: [{ t: 'surgery', zona: 'Reino Unido' }] },
      fr: { t: 'le cabinet médical', gen: 'm', ej: 'Le cabinet médical ouvre à neuf heures.' },
      it: { t: 'l\'ambulatorio', gen: 'm', ej: 'L\'ambulatorio apre alle nove.', alt: [{ t: 'lo studio medico', gen: 'm' }] },
      de: { t: 'die Praxis', gen: 'f', pl: 'die Praxen', ej: 'Die Praxis öffnet um neun Uhr.', alt: [{ t: 'die Arztpraxis', gen: 'f', pl: 'die Arztpraxen' }] },
      ja: { t: 'クリニック', rom: 'kurinikku', ej: 'クリニックは九時に開きます。', ejrom: 'kurinikku wa kuji ni akimasu', alt: [{ t: '医院', lec: 'いいん', rom: 'iin' }, { t: '診療所', lec: 'しんりょうじょ', rom: 'shinryōjo', nota: 'más formal' }] },
      ko: { t: '병원', rom: 'byeongwon', ej: '병원은 아홉 시에 문을 열어요.', ejrom: 'byeongwoneun ahop sie muneul yeoreoyo', nota: 'Vale para la clínica pequeña y para el hospital. En los carteles de clínicas: 의원 (uiwon).', alt: [{ t: '의원', rom: 'uiwon' }] },
      zh: { t: '诊所', rom: 'zhěnsuǒ', ej: '诊所九点开门。', ejrom: 'zhěnsuǒ jiǔ diǎn kāimén' }
    },
    { ref: 'receta-medica', grupo: 'En el médico' },
    { ref: 'seguro-medico', grupo: 'En el médico' },
    {
      id: 'medico-de-cabecera', nivel: 2, grupo: 'En el médico',
      es: { t: 'el médico de cabecera', gen: 'm', alt: [{ t: 'la médica de cabecera', gen: 'f' }, { t: 'el médico de familia', gen: 'm' }] },
      en: { t: 'family doctor', alt: [{ t: 'GP', zona: 'Reino Unido', nota: 'general practitioner' }] },
      fr: { t: 'le médecin traitant', gen: 'm', nota: 'Hay que declararlo para que la Seguridad Social reembolse bien.', alt: [{ t: 'le médecin généraliste', gen: 'm' }] },
      it: { t: 'il medico di base', gen: 'm', alt: [{ t: 'il medico di famiglia', gen: 'm' }] },
      de: { t: 'der Hausarzt', gen: 'm', pl: 'die Hausärzte', alt: [{ t: 'die Hausärztin', gen: 'f', pl: 'die Hausärztinnen' }] },
      ja: { t: 'かかりつけ医', lec: 'かかりつけい', rom: 'kakaritsuke-i', nota: 'No es obligatorio: cada uno va a la clínica que quiere.' },
      ko: { t: '주치의', rom: 'juchiui', nota: 'Poco habitual: se suele ir directamente a la clínica del especialista.' },
      zh: { t: '家庭医生', rom: 'jiātíng yīshēng', nota: 'Poco extendido: lo normal es ir al hospital.' }
    },
    {
      id: 'tarjeta-sanitaria', nivel: 2, grupo: 'En el médico',
      es: { t: 'la tarjeta sanitaria', gen: 'f' },
      en: { t: 'health insurance card', nota: 'En EE. UU. es la tarjeta del seguro privado.' },
      fr: { t: 'la carte Vitale', gen: 'f', nota: 'Nombre propio de la tarjeta de la sanidad pública francesa.' },
      it: { t: 'la tessera sanitaria', gen: 'f' },
      de: { t: 'die Gesundheitskarte', gen: 'f', pl: 'die Gesundheitskarten', alt: [{ t: 'die Krankenkassenkarte', gen: 'f', pl: 'die Krankenkassenkarten', reg: 'informal' }] },
      ja: { t: '保険証', lec: 'ほけんしょう', rom: 'hokenshō' },
      ko: { t: '건강보험증', rom: 'geongangboheomjeung', nota: 'En la práctica se enseña el documento de identidad (신분증).' },
      zh: { t: '医保卡', rom: 'yībǎokǎ' }
    },
    {
      id: 'paciente', nivel: 2, grupo: 'En el médico',
      es: { t: 'el paciente', gen: 'mf', nota: 'Igual en femenino: la paciente.' },
      en: 'patient',
      fr: { t: 'le patient', gen: 'm', alt: [{ t: 'la patiente', gen: 'f' }] },
      it: { t: 'il paziente', gen: 'mf', nota: 'Igual en femenino: la paziente.' },
      de: { t: 'der Patient', gen: 'm', pl: 'die Patienten', alt: [{ t: 'die Patientin', gen: 'f', pl: 'die Patientinnen' }] },
      ja: { t: '患者', lec: 'かんじゃ', rom: 'kanja', nota: 'Con respeto: 患者さん.' },
      ko: { t: '환자', rom: 'hwanja' },
      zh: { t: '病人', rom: 'bìngrén', alt: [{ t: '患者', rom: 'huànzhě', nota: 'más formal' }] }
    },
    {
      id: 'tratamiento-medico', nivel: 2, grupo: 'En el médico',
      es: { t: 'el tratamiento', gen: 'm' },
      en: 'treatment',
      fr: { t: 'le traitement', gen: 'm' },
      it: { t: 'la cura', gen: 'f', nota: 'Falso amigo: es el tratamiento, no la curación.', alt: [{ t: 'il trattamento', gen: 'm' }] },
      de: { t: 'die Behandlung', gen: 'f', pl: 'die Behandlungen' },
      ja: { t: '治療', lec: 'ちりょう', rom: 'chiryō' },
      ko: { t: '치료', rom: 'chiryo' },
      zh: { t: '治疗', rom: 'zhìliáo' }
    },
    {
      id: 'recuperarse', nivel: 2, grupo: 'En el médico',
      sentido: 'ponerse bien después de una enfermedad',
      es: { t: 'recuperarse', nota: 'Al enfermo se le dice: ¡que te mejores!', alt: [{ t: 'curarse' }] },
      en: { t: 'to get better', nota: 'Al enfermo: Get well soon!', alt: [{ t: 'to recover', reg: 'cortes' }] },
      fr: { t: 'guérir', nota: 'Al enfermo: Bon rétablissement !', alt: [{ t: 'se remettre' }] },
      it: { t: 'guarire', nota: 'Con -isc-: guarisco / guarisci / guarisce. Al enfermo: Guarisci presto!', formas: [{ e: 'yo', t: 'guarisco' }, { e: 'tú', t: 'guarisci' }, { e: 'él', t: 'guarisce' }] },
      de: { t: 'gesund werden', nota: 'Al enfermo: Gute Besserung!', alt: [{ t: 'sich erholen' }] },
      ja: { t: '治る', lec: 'なおる', rom: 'naoru', nota: 'Al enfermo: お大事に (odaiji ni).' },
      ko: { t: '낫다', rom: 'natda', nota: 'Irregular: 나아요 (naayo). Al enfermo: 빨리 나으세요 (ppalli naeuseyo).' },
      zh: { t: '康复', rom: 'kāngfù', nota: 'Al enfermo: 早日康复 (zǎorì kāngfù).', alt: [{ t: '病好了', rom: 'bìng hǎo le', nota: 'coloquial: ya se me ha pasado' }] }
    },

    /* ---------- Vida sana ---------- */
    {
      id: 'hacer-ejercicio', nivel: 1, grupo: 'Vida sana',
      es: { t: 'hacer ejercicio', ej: 'Hago ejercicio tres veces por semana.', nota: 'Irregular: hago / haces / hace.', formas: [{ e: 'yo', t: 'hago' }, { e: 'tú', t: 'haces' }, { e: 'él', t: 'hace' }] },
      en: { t: 'to exercise', ej: 'I exercise three times a week.', alt: [{ t: 'to work out', nota: 'en el gimnasio' }] },
      fr: { t: 'faire du sport', ej: 'Je fais du sport trois fois par semaine.', nota: 'Irregular: je fais / tu fais / il fait.', formas: [{ e: 'yo', t: 'je fais' }, { e: 'tú', t: 'tu fais' }, { e: 'él', t: 'il fait' }] },
      it: { t: 'fare sport', ej: 'Faccio sport tre volte a settimana.', nota: 'Irregular: faccio / fai / fa.', formas: [{ e: 'yo', t: 'faccio' }, { e: 'tú', t: 'fai' }, { e: 'él', t: 'fa' }], alt: [{ t: 'fare attività fisica' }] },
      de: { t: 'Sport machen', ej: 'Ich mache dreimal pro Woche Sport.', alt: [{ t: 'Sport treiben', reg: 'cortes' }] },
      ja: { t: '運動する', lec: 'うんどうする', rom: 'undō suru', ej: '週に三回運動します。', ejrom: 'shū ni sankai undō shimasu' },
      ko: { t: '운동하다', rom: 'undonghada', ej: '일주일에 세 번 운동해요.', ejrom: 'iljuire se beon undonghaeyo' },
      zh: { t: '锻炼', rom: 'duànliàn', ej: '我每周锻炼三次。', ejrom: 'wǒ měi zhōu duànliàn sān cì', alt: [{ t: '运动', rom: 'yùndòng' }] }
    },
    {
      id: 'sano', nivel: 1, grupo: 'Vida sana',
      sentido: 'bueno para la salud',
      es: { t: 'sano', ej: 'Intento comer sano.', alt: [{ t: 'saludable', nota: 'sobre todo comida y hábitos' }] },
      en: { t: 'healthy', ej: 'I try to eat healthy.' },
      fr: { t: 'sain', ej: 'J\'essaie de manger sain.', nota: 'Femenino: saine. Una persona sana: en bonne santé.' },
      it: { t: 'sano', ej: 'Cerco di mangiare sano.' },
      de: { t: 'gesund', ej: 'Ich versuche, gesund zu essen.' },
      ja: { t: '健康的', lec: 'けんこうてき', rom: 'kenkōteki', ej: '健康的な食事をしています。', ejrom: 'kenkōteki na shokuji o shite imasu', nota: 'Adjetivo en -な: 健康的な生活, vida sana.' },
      ko: { t: '건강하다', rom: 'geonganghada', ej: '건강하게 먹으려고 해요.', ejrom: 'geonganghage meogeuryeogo haeyo' },
      zh: { t: '健康', rom: 'jiànkāng', ej: '我想吃得健康一点。', ejrom: 'wǒ xiǎng chī de jiànkāng yìdiǎn' }
    },
    {
      id: 'dieta', nivel: 2, grupo: 'Vida sana',
      sentido: 'para adelgazar',
      es: { t: 'la dieta', gen: 'f', nota: 'Estar a dieta.' },
      en: { t: 'diet', nota: 'Estar a dieta: be on a diet.' },
      fr: { t: 'le régime', gen: 'm', nota: 'Estar a dieta: être au régime.' },
      it: { t: 'la dieta', gen: 'f', nota: 'Estar a dieta: essere a dieta.' },
      de: { t: 'die Diät', gen: 'f', pl: 'die Diäten', nota: 'Hacer dieta: eine Diät machen.' },
      ja: { t: 'ダイエット', rom: 'daietto', nota: 'ダイエットする: ponerse a dieta para adelgazar.' },
      ko: { t: '다이어트', rom: 'daieoteu', nota: '다이어트하다: hacer dieta.' },
      zh: { t: '节食', rom: 'jiéshí', lit: 'moderar la comida' }
    },
    {
      id: 'adelgazar', nivel: 2, grupo: 'Vida sana',
      es: { t: 'adelgazar', alt: [{ t: 'perder peso' }] },
      en: 'to lose weight',
      fr: { t: 'maigrir', alt: [{ t: 'perdre du poids' }] },
      it: 'dimagrire',
      de: { t: 'abnehmen', nota: 'Separable e irregular: du nimmst ab / er nimmt ab.', formas: [{ e: 'tú', t: 'du nimmst ab' }, { e: 'él', t: 'er nimmt ab' }] },
      ja: { t: '痩せる', lec: 'やせる', rom: 'yaseru' },
      ko: { t: '살을 빼다', rom: 'sareul ppaeda', lit: 'quitar carne' },
      zh: { t: '减肥', rom: 'jiǎnféi', lit: 'reducir grasa' }
    },
    {
      id: 'dejar-de-fumar', nivel: 2, grupo: 'Vida sana',
      es: 'dejar de fumar',
      en: 'to quit smoking',
      fr: 'arrêter de fumer',
      it: 'smettere di fumare',
      de: { t: 'mit dem Rauchen aufhören', nota: 'Separable: ich höre mit dem Rauchen auf.' },
      ja: { t: 'タバコをやめる', rom: 'tabako o yameru' },
      ko: { t: '담배를 끊다', rom: 'dambaereul kkeunta', lit: 'cortar el tabaco' },
      zh: { t: '戒烟', rom: 'jièyān' }
    },
    {
      id: 'relajarse', nivel: 2, grupo: 'Vida sana',
      es: 'relajarse',
      en: 'to relax',
      fr: { t: 'se détendre', alt: [{ t: 'se relaxer' }] },
      it: 'rilassarsi',
      de: { t: 'sich entspannen', alt: [{ t: 'abschalten', nota: 'desconectar; separable' }] },
      ja: { t: 'リラックスする', rom: 'rirakkusu suru' },
      ko: { t: '긴장을 풀다', rom: 'ginjangeul pulda', lit: 'soltar la tensión', alt: [{ t: '푹 쉬다', rom: 'puk swida', nota: 'descansar a fondo' }] },
      zh: { t: '放松', rom: 'fàngsōng' }
    }
  ]
});
