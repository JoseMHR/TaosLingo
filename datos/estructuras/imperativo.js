/* Estructuras · Dar instrucciones (A2) */
LINGO.tema('imperativo', {
  claves: {
    es: 'El negativo no es el positivo con «no»: siéntate → no te sientes; ven → no vengas.',
    en: 'Una forma para todos (sit down): la cortesía la ponen please, could you o would you mind.',
    fr: 'En los verbos en -er, el imperativo de tu pierde la -s: mange, regarde. En avisos formales, veuillez + infinitivo.',
    it: 'El negativo de tu es el infinitivo: non toccare, non preoccuparti.',
    de: 'Con Sie el pronombre no se omite: Kommen Sie! Y muchos imperativos de du cambian e→i: nimm, iss, lies.',
    ja: 'La forma て es la llave: 待って (espera), 待ってください (espere, por favor), 待たないでください (no espere).',
    ko: '-(으)세요 suena amable, no a orden: es lo que un dependiente le dice a un cliente.',
    zh: 'El verbo nunca cambia: se le añaden 请 (cortés), 吧 (suave), 别 (no) o 请勿 (carteles).'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'sientate-sientese', tipo: 'regla', nivel: 1, sentido: 'siéntate / siéntese: dar una orden de tú o de usted',
      es: { t: 'siéntate (tú) · siéntese (usted)', nota: 'Tú: la 3.ª persona del presente (come, mira), salvo irregulares (ven, pon, haz, di). Usted: la forma de subjuntivo (coma, mire). El pronombre va pegado detrás: siéntate, siéntese.' },
      en: { t: 'sit down (para todos)', nota: 'Una sola forma, sin sujeto: sit down, come in. La cortesía no la da el verbo, sino please o could you.' },
      fr: { t: 'assieds-toi (tu) · asseyez-vous (vous)', nota: 'Sin sujeto y con el pronombre detrás, unido con guion. En los verbos en -er, el de tu pierde la -s: mange, regarde.' },
      it: { t: 'siediti (tu) · si sieda (Lei)', nota: 'Con tu el pronombre va pegado (siediti, como siéntate); con Lei va delante y separado (si sieda), al contrario que nuestro siéntese.' },
      de: { t: 'setz dich (du) · setzen Sie sich (Sie)', nota: 'Con du, la raíz sola (komm, setz dich; con e→i: nimm, iss). Con Sie, el verbo primero y Sie obligatorio detrás.' },
      ja: { t: '座って · 座ってください', lec: 'すわって · すわってください', rom: 'suwatte · suwatte kudasai', nota: 'La forma て sola es la orden amable entre amigos; con ください, la cortés. El imperativo puro (座れ) suena brusco: señales (止まれ), deportes o broncas.' },
      ko: { t: '앉아 · 앉으세요', rom: 'anja · anjeuseyo', nota: '-(으)세요 es la forma estándar con desconocidos y suena amable, no a orden. 앉아 solo con amigos o niños.' },
      zh: { t: '坐吧 · 请坐', rom: 'zuò ba · qǐng zuò', nota: 'El verbo no cambia: 吧 lo suaviza y 请 lo hace cortés. 坐 a secas suena seco.' },
      ejemplos: [
        {
          es: 'Siéntate aquí', en: 'Sit here', fr: 'Assieds-toi ici', it: 'Siediti qui', de: 'Setz dich hierhin',
          ja: { t: 'ここに座って', lec: 'ここにすわって', rom: 'koko ni suwatte' },
          ko: { t: '여기 앉아', rom: 'yeogi anja' },
          zh: { t: '坐这儿吧', rom: 'zuò zhèr ba' }
        },
        {
          es: 'Siéntese, por favor', en: 'Please have a seat', fr: 'Asseyez-vous, je vous en prie', it: 'Si sieda, prego', de: 'Setzen Sie sich bitte',
          ja: { t: 'どうぞお座りください', lec: 'どうぞおすわりください', rom: 'dōzo osuwari kudasai', nota: 'お + base + ください: más respetuoso todavía que 座ってください.' },
          ko: { t: '앉으세요', rom: 'anjeuseyo' },
          zh: { t: '请坐', rom: 'qǐng zuò' }
        }
      ]
    },
    {
      id: 'no-toques', tipo: 'regla', nivel: 1, sentido: 'no toques, no toque: prohibir o pedir que no se haga algo',
      es: { t: 'no + subjuntivo', nota: 'El negativo cambia de forma: toca → no toques, siéntate → no te sientes. Nunca «no toca».' },
      en: { t: 'don\'t + verbo', nota: 'Una sola forma: don\'t touch. En carteles, do not touch.' },
      fr: { t: 'ne + verbo + pas', nota: 'Ne touche pas, ne touchez pas. En carteles, con infinitivo: ne pas toucher.' },
      it: { t: 'non + infinitivo (tu)', nota: '¡Trampa! Con tu el negativo es el infinitivo: non toccare, non ti preoccupare. Con Lei: non tocchi.' },
      de: { t: 'verbo + nicht', nota: 'Fass das nicht an! En carteles, nicht + infinitivo al final: Bitte nicht berühren.' },
      ja: { t: '～ないでください', rom: '-naide kudasai', nota: 'La forma negativa + でください: 触らないでください. Entre amigos, 触らないで a secas.' },
      ko: { t: '-지 마세요', rom: '-ji maseyo', nota: 'Raíz + 지 마세요: 만지지 마세요. Con amigos, 만지지 마.' },
      zh: { t: '别 / 不要 + verbo', rom: 'bié / búyào + verbo', nota: '别碰 o 不要碰 (no toques); 请 delante lo suaviza: 请不要碰.' },
      ejemplos: [
        {
          es: 'No toques nada', en: 'Don\'t touch anything', fr: 'Ne touche à rien', it: 'Non toccare niente', de: 'Fass nichts an',
          ja: { t: '何も触らないで', lec: 'なにもさわらないで', rom: 'nani mo sawaranaide' },
          ko: { t: '아무것도 만지지 마', rom: 'amugeotdo manjiji ma' },
          zh: { t: '什么都别碰', rom: 'shénme dōu bié pèng' }
        },
        {
          es: 'No fume aquí, por favor', en: 'Please don\'t smoke here', fr: 'Ne fumez pas ici, s\'il vous plaît', it: 'Non fumi qui, per favore', de: 'Bitte rauchen Sie hier nicht',
          ja: { t: 'ここでたばこを吸わないでください', lec: 'ここでたばこをすわないでください', rom: 'koko de tabako o suwanaide kudasai' },
          ko: { t: '여기서 담배를 피우지 마세요', rom: 'yeogiseo dambaereul piuji maseyo' },
          zh: { t: '请不要在这里抽烟', rom: 'qǐng bú yào zài zhèlǐ chōuyān' }
        }
      ]
    },
    { ref: 'imperativo-cortes' },
    {
      id: 'proponer-juntos', tipo: 'patron', nivel: 2, sentido: 'vamos a ___: proponer hacer algo juntos',
      es: { t: 'Vamos a ___', nota: 'Con infinitivo: vamos a empezar. La forma de imperativo (empecemos) es más formal o escrita.' },
      en: { t: 'Let\'s ___', nota: 'Let\'s + verbo: let\'s go, let\'s eat. En negativo: let\'s not.' },
      fr: { t: '___ons', nota: 'El imperativo de nous: allons-y, commençons.', alt: [{ t: 'On ___ ?', nota: 'Lo más hablado: on y va ?, on mange ?' }] },
      it: { t: '___iamo', nota: 'El presente de noi hace de imperativo: andiamo, cominciamo. La entonación lo convierte en propuesta.' },
      de: { t: 'Lass uns ___', nota: 'Con el infinitivo al final: lass uns gehen.', alt: [{ t: '___ wir!', nota: 'Verbo + wir, algo más formal: gehen wir, fangen wir an.' }] },
      ja: { t: '___ましょう', rom: '___ mashō', nota: 'Base de ます + ましょう: 行きましょう. Con más tacto, en pregunta negativa: 行きませんか.' },
      ko: { t: '___(으)ㄹ까요?', rom: '___ (eu)lkkayo?', nota: 'Propuesta cortés en forma de pregunta: 갈까요? (¿vamos?). -(으)ㅂ시다 (갑시다) suena a orden de grupo: no se dice a un superior.', alt: [{ t: '같이 ___아/어요', rom: 'gachi ___ a/eoyo', nota: 'Más decidido: 같이 가요 (vamos juntos).' }] },
      zh: { t: '我们___吧', rom: 'wǒmen ___ ba', nota: '吧 al final convierte la frase en propuesta: 我们走吧.' },
      ejemplos: [
        {
          es: 'Vamos a empezar', en: 'Let\'s start', fr: 'Commençons', it: 'Cominciamo', de: 'Lass uns anfangen',
          ja: { t: '始めましょう', lec: 'はじめましょう', rom: 'hajimemashō' },
          ko: { t: '시작할까요?', rom: 'sijakalkkayo?' },
          zh: { t: '我们开始吧', rom: 'wǒmen kāishǐ ba' }
        },
        {
          es: 'Vamos a comer algo', en: 'Let\'s get something to eat', fr: 'Allons manger un morceau', it: 'Andiamo a mangiare qualcosa', de: 'Lass uns etwas essen gehen',
          ja: { t: '何か食べに行きましょう', lec: 'なにかたべにいきましょう', rom: 'nanika tabe ni ikimashō' },
          ko: { t: '뭐 먹으러 갈까요?', rom: 'mwo meogeureo galkkayo?' },
          zh: { t: '我们去吃点儿东西吧', rom: 'wǒmen qù chī diǎnr dōngxi ba' }
        }
      ]
    },
    {
      id: 'instrucciones-escritas', tipo: 'regla', nivel: 2, sentido: 'carteles, recetas y avisos: cómo se escribe una orden',
      es: { t: 'infinitivo: No tocar, Mezclar bien', nota: 'Carteles y recetas usan el infinitivo (no fumar, batir los huevos) o el se impersonal (se ruega silencio).' },
      en: { t: 'imperativo: Do not touch, Mix well', nota: 'El mismo imperativo que hablando; en carteles, también no + -ing: No smoking.' },
      fr: { t: 'infinitivo: Ne pas toucher · Veuillez + infinitivo', nota: 'Recetas e instrucciones en infinitivo (bien mélanger); en avisos formales, veuillez + infinitivo: veuillez patienter (espere, por favor).' },
      it: { t: 'infinitivo · Vietato + infinitivo', nota: 'Recetas en infinitivo (mescolare bene); prohibiciones con vietato: vietato fumare, vietato toccare.' },
      de: { t: 'infinitivo al final: Bitte nicht berühren', nota: 'Carteles y recetas con el infinitivo al final: Zwiebeln klein schneiden, Bitte nicht stören.' },
      ja: { t: '～てください · ～禁止', lec: '～てください · ～きんし', rom: '-te kudasai · -kinshi', nota: 'Avisos con ～てください o con sustantivos secos: 禁煙 (prohibido fumar), 撮影禁止 (prohibido hacer fotos). Las recetas, en forma ます o de diccionario.' },
      ko: { t: '-(으)십시오 · -(으)세요', rom: '-(eu)sipsio · -(eu)seyo', nota: 'Los avisos oficiales usan -(으)십시오, la forma más formal: 잠시 기다려 주십시오. Las recetas, -(으)세요.' },
      zh: { t: '请勿 + verbo', rom: 'qǐngwù + verbo', nota: 'El 勿 (no) escrito solo vive en carteles: 请勿吸烟 (no fumar), 请勿拍照 (no hacer fotos).' },
      ejemplos: [
        {
          es: 'No tocar', en: 'Do not touch', fr: 'Ne pas toucher', it: 'Vietato toccare', de: 'Bitte nicht berühren',
          ja: { t: '触らないでください', lec: 'さわらないでください', rom: 'sawaranaide kudasai' },
          ko: { t: '만지지 마십시오', rom: 'manjiji masipsio' },
          zh: { t: '请勿触摸', rom: 'qǐngwù chùmō' }
        },
        {
          es: 'Mezclar bien', en: 'Mix well', fr: 'Bien mélanger', it: 'Mescolare bene', de: 'Gut umrühren',
          ja: { t: 'よく混ぜます', lec: 'よくまぜます', rom: 'yoku mazemasu' },
          ko: { t: '잘 섞으세요', rom: 'jal seokkeuseyo' },
          zh: { t: '搅拌均匀', rom: 'jiǎobàn jūnyún' }
        }
      ]
    }
  ]
});
