/* Frases · En la consulta del médico (A2) */
LINGO.tema('en-la-consulta', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'En EE. UU. casi todo pasa por el seguro: en recepción te piden la tarjeta (insurance card) y a menudo un copago (copay).',
    fr: 'Primero se va al médecin traitant (de cabecera). La consulta se paga y la Sécurité sociale devuelve una parte; la carte Vitale lo agiliza.',
    it: 'Muchos médicos de cabecera (medico di base) atienden también sin cita, por orden de llegada, en su horario de consulta.',
    de: 'En la consulta se enseña la tarjeta del seguro (Gesundheitskarte); para faltar al trabajo hace falta la Krankschreibung.',
    ja: 'En recepción te piden el 保険証 (tarjeta del seguro) y te dan un cuestionario (問診票) para rellenar antes de entrar.',
    ko: 'En las clínicas de barrio (의원) muchas veces no hace falta cita: das el nombre en recepción y esperas tu turno.',
    zh: 'En China se va al hospital más que a un médico de cabecera: primero se saca número (挂号) para la especialidad.'
  },
  items: [
    {
      id: 'queria-pedir-cita', nivel: 1, grupo: 'Pedir cita', ver: ['pedir-cita'],
      nota: 'El imperfecto de cortesía («quería») tiene equivalente en casi todos: I\'d like, je voudrais, vorrei, ich hätte gern.',
      es: 'Quería pedir cita con el médico',
      en: { t: 'I\'d like to make an appointment with a doctor', alt: [{ t: 'I\'d like to book an appointment with a doctor', zona: 'Reino Unido' }] },
      fr: { t: 'Je voudrais prendre rendez-vous avec le médecin', nota: 'prendre rendez-vous = pedir cita; rendez-vous no es solo una cita amorosa.' },
      it: { t: 'Vorrei prendere un appuntamento con il medico', alt: [{ t: 'Vorrei prenotare una visita', nota: 'visita = consulta médica.' }] },
      de: { t: 'Ich hätte gern einen Termin beim Arzt', nota: 'Termin es cualquier cita formal: médico, peluquería, oficina.' },
      ja: { t: '診察の予約をしたいんですが', lec: 'しんさつのよやくをしたいんですが', rom: 'shinsatsu no yoyaku o shitai n desu ga', nota: 'El んですが final deja la frase en el aire y suena más cortés.' },
      ko: { t: '진료 예약을 하고 싶은데요', rom: 'jillyo yeyageul hago sipeundeyo', nota: '진료 se pronuncia jillyo: la n se asimila a la l.' },
      zh: { t: '我想预约看医生', rom: 'wǒ xiǎng yùyuē kàn yīshēng', alt: [{ t: '我想挂个号', rom: 'wǒ xiǎng guà ge hào', nota: 'En el hospital: sacar número para ese mismo día.' }] }
    },
    {
      id: 'primera-vez-consulta', nivel: 2, grupo: 'Pedir cita', sentido: 'en la recepción de una consulta',
      es: 'Es la primera vez que vengo',
      en: { t: 'I\'m a new patient', lit: 'soy un paciente nuevo' },
      fr: 'C\'est la première fois que je viens',
      it: 'È la prima volta che vengo',
      de: 'Ich bin zum ersten Mal hier',
      ja: { t: '初診です', lec: 'しょしんです', rom: 'shoshin desu', lit: 'es primera consulta', nota: 'Palabra fija de las clínicas.' },
      ko: { t: '처음 왔어요', rom: 'cheoeum wasseoyo', lit: 'he venido por primera vez', alt: [{ t: '초진이에요', rom: 'chojinieyo', nota: 'Término de recepción: primera consulta.' }] },
      zh: { t: '我是第一次来', rom: 'wǒ shì dì yī cì lái' }
    },
    {
      id: 'tengo-desde-hace', tipo: 'patron', nivel: 1, grupo: 'Qué me pasa', ver: ['llevo-dos-dias-asi'],
      nota: 'fr, it y de usan el presente, como el español (depuis, da, seit); el inglés exige el present perfect: I\'ve had.',
      es: 'Tengo ___ desde hace dos días',
      en: 'I\'ve had ___ for two days',
      fr: 'J\'ai ___ depuis deux jours',
      it: 'Ho ___ da due giorni',
      de: { t: 'Ich habe seit zwei Tagen ___', nota: 'Muchos síntomas van sin artículo: Fieber, Husten, Halsschmerzen.' },
      ja: { t: '二日前から___', lec: 'ふつかまえから___', rom: 'futsuka mae kara ___', lit: 'desde hace dos días ___', nota: 'En el hueco va el síntoma con su verbo: 熱があります, 喉が痛いです.' },
      ko: { t: '이틀 전부터 ___', rom: 'iteul jeonbuteo ___', nota: 'En el hueco va el síntoma con su verbo: 열이 나요, 목이 아파요.' },
      zh: { t: '我___已经两天了', rom: 'wǒ ___ yǐjīng liǎng tiān le', lit: 'yo ___ ya dos días' },
      ejemplos: [
        {
          es: 'Tengo fiebre desde hace dos días', en: 'I\'ve had a fever for two days', fr: 'J\'ai de la fièvre depuis deux jours', it: 'Ho la febbre da due giorni', de: 'Ich habe seit zwei Tagen Fieber',
          ja: { t: '二日前から熱があります', lec: 'ふつかまえからねつがあります', rom: 'futsuka mae kara netsu ga arimasu' }, ko: { t: '이틀 전부터 열이 나요', rom: 'iteul jeonbuteo yeori nayo' }, zh: { t: '我发烧已经两天了', rom: 'wǒ fāshāo yǐjīng liǎng tiān le' }
        },
        {
          es: 'Tengo dolor de garganta desde hace dos días', en: 'I\'ve had a sore throat for two days', fr: 'J\'ai mal à la gorge depuis deux jours', it: 'Ho mal di gola da due giorni', de: 'Ich habe seit zwei Tagen Halsschmerzen',
          ja: { t: '二日前から喉が痛いです', lec: 'ふつかまえからのどがいたいです', rom: 'futsuka mae kara nodo ga itai desu' }, ko: { t: '이틀 전부터 목이 아파요', rom: 'iteul jeonbuteo mogi apayo' }, zh: { t: '我嗓子疼已经两天了', rom: 'wǒ sǎngzi téng yǐjīng liǎng tiān le' }
        }
      ]
    },
    {
      id: 'me-duele-cuando', tipo: 'patron', nivel: 1, grupo: 'Qué me pasa', ver: ['me-duele'],
      es: 'Me duele cuando ___',
      en: 'It hurts when I ___',
      fr: 'J\'ai mal quand je ___',
      it: 'Mi fa male quando ___',
      de: { t: 'Es tut weh, wenn ich ___', nota: 'Tras wenn, el verbo va al final: wenn ich schlucke.' },
      ja: { t: '___と痛いです', lec: '___といたいです', rom: '___ to itai desu', nota: 'El verbo va en forma de diccionario + と: «si hago X, duele».' },
      ko: { t: '___ 때 아파요', rom: '___ ttae apayo', nota: 'El verbo va en -(으)ㄹ: 걸을 때, 삼킬 때.' },
      zh: { t: '___的时候疼', rom: '___ de shíhou téng' },
      ejemplos: [
        {
          es: 'Me duele cuando trago', en: 'It hurts when I swallow', fr: 'J\'ai mal quand j\'avale', it: 'Mi fa male quando inghiotto', de: 'Es tut weh, wenn ich schlucke',
          ja: { t: '飲み込むと痛いです', lec: 'のみこむといたいです', rom: 'nomikomu to itai desu' }, ko: { t: '삼킬 때 아파요', rom: 'samkil ttae apayo' }, zh: { t: '咽东西的时候疼', rom: 'yàn dōngxi de shíhou téng' }
        },
        {
          es: 'Me duele cuando camino', en: 'It hurts when I walk', fr: 'J\'ai mal quand je marche', it: 'Mi fa male quando cammino', de: 'Es tut weh, wenn ich gehe',
          ja: { t: '歩くと痛いです', lec: 'あるくといたいです', rom: 'aruku to itai desu' }, ko: { t: '걸을 때 아파요', rom: 'georeul ttae apayo' }, zh: { t: '走路的时候疼', rom: 'zǒulù de shíhou téng' }
        }
      ]
    },
    {
      id: 'me-duele-aqui', nivel: 1, grupo: 'Qué me pasa', sentido: 'señalando el sitio',
      es: 'Me duele aquí',
      en: 'It hurts here',
      fr: 'J\'ai mal ici',
      it: 'Mi fa male qui',
      de: 'Hier tut es weh',
      ja: { t: 'ここが痛いです', lec: 'ここがいたいです', rom: 'koko ga itai desu' },
      ko: { t: '여기가 아파요', rom: 'yeogiga apayo' },
      zh: { t: '这儿疼', rom: 'zhèr téng', alt: [{ t: '这里疼', rom: 'zhèlǐ téng' }] }
    },
    {
      id: 'estoy-tomando', tipo: 'patron', nivel: 1, grupo: 'Qué me pasa', sentido: 'medicación que ya tomas',
      nota: 'Díselo siempre al médico. La medicina se «bebe» en japonés (飲む) y se «come» en coreano y chino (먹다, 吃).',
      es: 'Estoy tomando ___',
      en: 'I\'m taking ___',
      fr: 'Je prends ___',
      it: 'Sto prendendo ___',
      de: 'Ich nehme ___',
      ja: { t: '今、___を飲んでいます', lec: 'いま、___をのんでいます', rom: 'ima, ___ o nonde imasu' },
      ko: { t: '지금 ___ 먹고 있어요', rom: 'jigeum ___ meokgo isseoyo', nota: 'El medicamento lleva 을/를: 항생제를.' },
      zh: { t: '我在吃___', rom: 'wǒ zài chī ___' },
      ejemplos: [
        {
          es: 'Estoy tomando antibióticos', en: 'I\'m taking antibiotics', fr: 'Je prends des antibiotiques', it: 'Sto prendendo degli antibiotici', de: 'Ich nehme Antibiotika',
          ja: { t: '今、抗生物質を飲んでいます', lec: 'いま、こうせいぶっしつをのんでいます', rom: 'ima, kōsei busshitsu o nonde imasu' }, ko: { t: '지금 항생제를 먹고 있어요', rom: 'jigeum hangsaengjereul meokgo isseoyo' }, zh: { t: '我在吃抗生素', rom: 'wǒ zài chī kàngshēngsù' }
        }
      ]
    },
    {
      id: 'desde-ayer-estoy-peor', nivel: 2, grupo: 'Qué me pasa',
      nota: 'En ja, ko y zh no se dice «estoy peor», sino que el síntoma «se ha agravado».',
      es: 'Desde ayer estoy peor',
      en: 'I\'ve been feeling worse since yesterday',
      fr: 'Je me sens plus mal depuis hier',
      it: 'Da ieri sto peggio',
      de: 'Seit gestern geht es mir schlechter',
      ja: { t: '昨日からひどくなりました', lec: 'きのうからひどくなりました', rom: 'kinō kara hidoku narimashita', lit: 'desde ayer se ha puesto peor' },
      ko: { t: '어제부터 더 심해졌어요', rom: 'eojebuteo deo simhaejyeosseoyo', lit: 'desde ayer se ha agravado más' },
      zh: { t: '从昨天开始更严重了', rom: 'cóng zuótiān kāishǐ gèng yánzhòng le', lit: 'desde ayer es más grave' }
    },
    {
      id: 'no-me-ha-hecho-efecto', nivel: 2, grupo: 'Qué me pasa',
      es: 'He tomado un analgésico, pero no me ha hecho efecto',
      en: 'I took a painkiller, but it didn\'t help',
      fr: 'J\'ai pris un antidouleur, mais ça ne m\'a rien fait',
      it: 'Ho preso un antidolorifico, ma non mi ha fatto effetto',
      de: 'Ich habe eine Schmerztablette genommen, aber sie hat nicht geholfen',
      ja: { t: '痛み止めを飲みましたが、効きませんでした', lec: 'いたみどめをのみましたが、ききませんでした', rom: 'itamidome o nomimashita ga, kikimasen deshita' },
      ko: { t: '진통제를 먹었는데 효과가 없었어요', rom: 'jintongjereul meogeonneunde hyogwaga eopseosseoyo', lit: 'tomé un analgésico, pero no hubo efecto' },
      zh: { t: '我吃了止痛药，但是没用', rom: 'wǒ chīle zhǐtòngyào, dànshì méi yòng', lit: 'comí un analgésico, pero no sirvió' }
    },
    { ref: 'alergico-medicamentos', grupo: 'Qué me pasa' },
    { ref: 'es-grave', grupo: 'El tratamiento' },
    {
      id: 'tengo-que-volver', nivel: 1, grupo: 'El tratamiento', sentido: 'a la consulta, para una revisión',
      es: '¿Tengo que volver?',
      en: 'Do I need to come back?',
      fr: 'Est-ce que je dois revenir ?',
      it: 'Devo tornare?',
      de: 'Muss ich wiederkommen?',
      ja: { t: 'また来たほうがいいですか', lec: 'またきたほうがいいですか', rom: 'mata kita hō ga ii desu ka', lit: '¿es mejor que vuelva?' },
      ko: { t: '다시 와야 하나요?', rom: 'dasi waya hanayo?', nota: 'El final -나요 suaviza la pregunta.' },
      zh: { t: '我还需要再来吗？', rom: 'wǒ hái xūyào zài lái ma?' }
    },
    { ref: 'cada-cuantas-horas', grupo: 'El tratamiento' },
    {
      id: 'cuantos-dias-lo-tomo', nivel: 2, grupo: 'El tratamiento',
      es: '¿Durante cuántos días lo tengo que tomar?',
      en: 'How many days do I need to take it for?',
      fr: 'Je dois le prendre pendant combien de jours ?',
      it: 'Per quanti giorni lo devo prendere?',
      de: 'Wie viele Tage muss ich das nehmen?',
      ja: { t: '何日間飲めばいいですか', lec: 'なんにちかんのめばいいですか', rom: 'nan-nichikan nomeba ii desu ka', lit: '¿cuántos días lo bebo?' },
      ko: { t: '며칠 동안 먹어야 돼요?', rom: 'myeochil dongan meogeoya dwaeyo?' },
      zh: { t: '要吃几天？', rom: 'yào chī jǐ tiān?' }
    },
    { ref: 'necesito-receta', grupo: 'El tratamiento' },
    {
      id: 'justificante-para-el-trabajo', nivel: 2, grupo: 'Papeles y seguro',
      nota: 'Cada país tiene su papel: un justificante de la visita no es lo mismo que la baja de varios días.',
      es: { t: '¿Me puede dar un justificante para el trabajo?', nota: 'Si vas a faltar varios días, en España lo que se pide es la baja.' },
      en: { t: 'Could I get a doctor\'s note for work?', alt: [{ t: 'Could I get a sick note for work?', zona: 'Reino Unido' }] },
      fr: { t: 'Vous pourriez me faire un arrêt de travail ?', nota: 'arrêt de travail = la baja; para justificar solo la visita se pide un justificatif.' },
      it: { t: 'Mi può fare un certificato per il lavoro?', nota: 'Si es una baja de varios días, es el certificato di malattia.' },
      de: { t: 'Können Sie mich krankschreiben?', lit: '¿me puede dar de baja?', nota: 'A partir de unos pocos días de enfermedad la Krankschreibung es obligatoria, y la empresa puede pedirla desde el primer día.' },
      ja: { t: '会社に出す診断書をいただけますか', lec: 'かいしゃにだすしんだんしょをいただけますか', rom: 'kaisha ni dasu shindansho o itadakemasu ka', lit: '¿me podría dar un certificado médico para la empresa?', nota: 'El 診断書 (certificado médico) suele cobrarse aparte.' },
      ko: { t: '회사에 낼 진단서를 받을 수 있을까요?', rom: 'hoesae nael jindanseoreul badeul su isseulkkayo?', nota: '진단서 (certificado médico) se paga aparte; para justificar solo la visita basta el 진료확인서.' },
      zh: { t: '能给我开一张病假条吗？', rom: 'néng gěi wǒ kāi yì zhāng bìngjiàtiáo ma?', nota: '病假条 = justificante de baja; el verbo es 开 (abrir), como con las recetas.' }
    },
    {
      id: 'lo-cubre-el-seguro', nivel: 2, grupo: 'Papeles y seguro',
      es: '¿Esto lo cubre el seguro?',
      en: { t: 'Is this covered by my insurance?', nota: 'En EE. UU. es la pregunta clave: según el seguro, pagas un copago (copay) o la factura entera.' },
      fr: { t: 'C\'est remboursé ?', lit: '¿está reembolsado?', nota: 'Se paga la consulta y la Sécurité sociale (y la mutuelle, el seguro complementario) devuelven una parte.' },
      it: 'È coperto dall\'assicurazione?',
      de: { t: 'Übernimmt das die Krankenkasse?', lit: '¿lo asume la caja del seguro médico?', nota: 'En Alemania el seguro médico es obligatorio; algunos tratamientos se pagan aparte.' },
      ja: { t: 'これは保険がききますか', lec: 'これはほけんがききますか', rom: 'kore wa hoken ga kikimasu ka', lit: '¿con esto funciona el seguro?', nota: 'Con el seguro público japonés pagas solo una parte; sin él, el precio entero.' },
      ko: { t: '보험 적용이 되나요?', rom: 'boheom jeogyongi doenayo?', lit: '¿se aplica el seguro?', nota: 'Pregunta habitual: el seguro nacional (건강보험) no lo cubre todo.' },
      zh: { t: '这个能用医保报销吗？', rom: 'zhège néng yòng yībǎo bàoxiāo ma?', nota: '医保 = seguro médico público; 报销 = que te lo reembolsen.' }
    }
  ]
});
