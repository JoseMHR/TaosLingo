/* Estructuras · Verbos reflexivos (A2) */
LINGO.tema('reflexivos', {
  claves: {
    es: 'El me/te/se va donde lo/la: me levanto, voy a levantarme, levántate.',
    en: 'Casi nunca hay reflexivo: get up, sit down, get dressed. Myself solo cuando la acción vuelve de verdad sobre uno: I cut myself.',
    fr: 'Todos los reflexivos hacen el pasado con être y casi siempre concuerdan: je me suis levé, elle s\'est levée (pero elle s\'est lavé les mains).',
    it: 'Pasado con essere y concordancia: mi sono alzata. Y «me voy» lleva dos pronombres: me ne vado.',
    de: 'Mich o mir: ich wasche mich, pero ich wasche mir die Hände. Y levantarse no es reflexivo: aufstehen.',
    ja: 'No hay reflexivo: hay parejas de verbos, uno intransitivo (起きる, levantarse) y otro transitivo (起こす, levantar o despertar a alguien).',
    ko: 'Igual que en japonés: 일어나다 (levantarse) frente a 깨우다 (despertar a alguien). 자기 («uno mismo») remite a una tercera persona.',
    zh: 'No hay reflexivo; para «uno mismo», 自己, que vale para todas las personas: 我自己, 你自己, 他自己.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'reflexivo-me-levanto', tipo: 'regla', nivel: 1, sentido: 'me levanto, je me lève: el pronombre que repite al sujeto',
      ver: ['levantarse', 'me-levanto-a-las'],
      nota: 'Español, francés e italiano marcan muchos verbos de rutina con reflexivo; el alemán solo algunos, el inglés casi ninguno, y japonés, coreano y chino usan un verbo intransitivo.',
      es: { t: 'me/te/se/nos/os/se + verbo', nota: 'Va donde lo/la: delante del verbo conjugado, pegado al infinitivo y al imperativo: voy a ducharme, levántate.' },
      en: { t: 'verbo sin reflexivo: get up, sit down', nota: 'Get up, get dressed, sit down, go to bed. ✗ I get me up.' },
      fr: { t: 'me/te/se/nous/vous/se + verbo', nota: 'Como en español; ante vocal, m\', t\', s\': je m\'habille. En passé composé, siempre être: je me suis levé(e).' },
      it: { t: 'mi/ti/si/ci/vi/si + verbo', nota: 'Como en español; en passato prossimo, essere y concordancia: mi sono alzato/alzata.' },
      de: { t: 'verbo + mich/dich/sich…', nota: 'Detrás del verbo conjugado; sich vale para él, ella, ellos y usted. Pero muchos de rutina no son reflexivos: aufstehen, ins Bett gehen.' },
      ja: { t: '起きる・座る (verbo intransitivo)', lec: 'おきる・すわる', rom: 'okiru · suwaru', nota: 'Sin pronombre: el verbo ya dice que la acción no pasa a otro. Levantar a otro es otro verbo: 起こす.' },
      ko: { t: '일어나다・앉다 (verbo intransitivo)', rom: 'ireonada · anda', nota: 'Sin pronombre. Despertar o levantar a otro es otro verbo: 깨우다.' },
      zh: { t: '起床・坐下 (sin pronombre)', rom: 'qǐchuáng · zuòxià', nota: 'Verbo a secas, a menudo con un complemento que da el resultado: 坐下 (sentarse), 站起来 (ponerse de pie).' },
      ejemplos: [
        {
          es: 'Me levanto temprano', en: 'I get up early', fr: 'Je me lève tôt', it: 'Mi alzo presto', de: 'Ich stehe früh auf',
          ja: { t: '早く起きます', lec: 'はやくおきます', rom: 'hayaku okimasu' },
          ko: { t: '일찍 일어나요', rom: 'iljjik ireonayo' },
          zh: { t: '我起得很早', rom: 'wǒ qǐ de hěn zǎo' }
        },
        {
          es: 'Ayer me acosté tarde', en: 'I went to bed late yesterday',
          fr: { t: 'Hier, je me suis couché tard', nota: 'Si lo dice una mujer: couchée.' },
          it: { t: 'Ieri sono andato a letto tardi', nota: 'Lo natural no es reflexivo (mi sono coricato suena cuidado). Si lo dice una mujer: andata.' },
          de: 'Gestern bin ich spät ins Bett gegangen',
          ja: { t: '昨日は遅く寝ました', lec: 'きのうはおそくねました', rom: 'kinō wa osoku nemashita' },
          ko: { t: '어제 늦게 잤어요', rom: 'eoje neutge jasseoyo' },
          zh: { t: '我昨天睡得很晚', rom: 'wǒ zuótiān shuì de hěn wǎn' }
        }
      ]
    },
    {
      id: 'me-lavo-las-manos', tipo: 'regla', nivel: 1, sentido: 'me lavo las manos, ich wasche mir die Hände: reflexivo con partes del cuerpo y ropa',
      ver: ['lavarse'],
      es: { t: 'me + verbo + el/la/las (parte del cuerpo)', nota: 'Reflexivo + artículo, no posesivo: me lavo las manos (✗ lavo mis manos), me pongo el abrigo.' },
      en: { t: 'verbo + my/your (sin reflexivo)', nota: 'Al revés que en español: posesivo y sin reflexivo: I wash my hands (✗ I wash me the hands).' },
      fr: { t: 'me + verbo + les (parte del cuerpo)', nota: 'Como en español con el cuerpo: je me lave les mains. Con ropa, posesivo: je mets mon manteau.' },
      it: { t: 'mi + verbo + le (parte del cuerpo)', nota: 'Como en español: mi lavo le mani, mi metto il cappotto.' },
      de: { t: 'mich (acusativo) · mir + objeto (dativo)', nota: 'Si hay otro objeto, el reflexivo pasa a dativo: ich wasche mich, pero ich wasche mir die Hände. Solo se nota con ich y du (mich/mir, dich/dir); sich no cambia.' },
      ja: { t: '手を洗う (parte del cuerpo + を)', lec: 'てをあらう', rom: 'te o arau', nota: 'Ni reflexivo ni posesivo: se entiende que son tus manos.' },
      ko: { t: '손을 씻다 (parte del cuerpo + 을/를)', rom: 'soneul ssitda', nota: 'Igual: ni reflexivo ni posesivo.' },
      zh: { t: '洗手', rom: 'xǐ shǒu', nota: 'Verbo + parte del cuerpo, sin pronombre: 洗手 (lavarse las manos), 刷牙 (lavarse los dientes).' },
      ejemplos: [
        {
          es: 'Me lavo las manos', en: 'I wash my hands', fr: 'Je me lave les mains', it: 'Mi lavo le mani', de: 'Ich wasche mir die Hände',
          ja: { t: '手を洗います', lec: 'てをあらいます', rom: 'te o araimasu' },
          ko: { t: '손을 씻어요', rom: 'soneul ssiseoyo' },
          zh: { t: '我洗手', rom: 'wǒ xǐ shǒu' }
        },
        {
          es: 'Me pongo el abrigo', en: 'I put on my coat', fr: 'Je mets mon manteau', it: 'Mi metto il cappotto',
          de: { t: 'Ich ziehe mir den Mantel an', nota: 'También sin mir: Ich ziehe den Mantel an.' },
          ja: { t: 'コートを着ます', lec: 'コートをきます', rom: 'kōto o kimasu' },
          ko: { t: '코트를 입어요', rom: 'koteureul ibeoyo' },
          zh: { t: '我穿上外套', rom: 'wǒ chuānshang wàitào' }
        }
      ]
    },
    {
      id: 'yo-mismo', tipo: 'regla', nivel: 2, sentido: 'yo mismo, myself, 自分, 自己: «uno mismo» de verdad',
      nota: 'El reflexivo de rutina (me levanto) no es «a uno mismo»; para eso cada idioma tiene una palabra de refuerzo, y es lo que usan japonés, coreano y chino.',
      es: { t: 'yo mismo · por mí mismo', nota: 'Refuerza o significa «sin ayuda»: lo he hecho yo mismo (yo misma, si es mujer).' },
      en: { t: 'myself/yourself/himself…', nota: 'Dos usos: acción sobre uno (I cut myself, enjoy yourself) y «sin ayuda» (I did it myself). Para la rutina no: I shower (✗ I shower myself).' },
      fr: { t: 'moi-même · toi-même…', nota: 'Solo refuerza: je l\'ai fait moi-même. La acción sobre uno ya la da me/te/se.' },
      it: { t: 'da solo · io stesso', nota: '«Sin ayuda», lo más hablado es da solo/da sola: l\'ho fatto da solo. Me stesso = a mí mismo: parlo a me stesso.' },
      de: { t: 'selbst', nota: 'Ich habe es selbst gemacht. No sustituye a mich/mir: selbst solo refuerza.' },
      ja: { t: '自分 · 自分で', lec: 'じぶん · じぶんで', rom: 'jibun · jibun de', nota: '自分で = por uno mismo, sin ayuda; 自分を責める = culparse a uno mismo. Para la rutina no se usa.' },
      ko: { t: '직접 · 스스로 · 자기', rom: 'jikjeop · seuseuro · jagi', nota: '«Lo hice yo mismo»: 제가 직접. 자기 remite a una tercera persona (자기 방, su propio cuarto); para uno mismo, 저 자신 / 나 자신.' },
      zh: { t: '自己', rom: 'zìjǐ', nota: 'Vale para todas las personas y como «sin ayuda»: 我自己做 (lo hago yo mismo), 照顾好自己 (cuídate).' },
      ejemplos: [
        {
          es: 'Lo he hecho yo mismo', en: 'I made it myself', fr: 'Je l\'ai fait moi-même', it: 'L\'ho fatto da solo', de: 'Ich habe es selbst gemacht',
          ja: { t: '自分で作りました', lec: 'じぶんでつくりました', rom: 'jibun de tsukurimashita' },
          ko: { t: '제가 직접 만들었어요', rom: 'jega jikjeop mandeureosseoyo' },
          zh: { t: '是我自己做的', rom: 'shì wǒ zìjǐ zuò de' }
        },
        {
          es: 'Cuídate', en: 'Take care of yourself', fr: 'Prends soin de toi', it: 'Abbi cura di te', de: 'Pass auf dich auf',
          ja: { t: '体に気をつけてね', lec: 'からだにきをつけてね', rom: 'karada ni ki o tsukete ne', lit: 'ten cuidado con el cuerpo' },
          ko: { t: '몸 조심해', rom: 'mom josimhae', lit: 'cuida el cuerpo' },
          zh: { t: '照顾好自己', rom: 'zhàogù hǎo zìjǐ' }
        }
      ]
    },
    {
      id: 'irse-dormirse', tipo: 'regla', nivel: 2, sentido: 'ir / irse, dormir / dormirse: el «se» que cambia el significado',
      es: { t: 'ir → irse · dormir → dormirse', nota: 'Este se no es «a uno mismo»: añade «marcharse» o «empezar a»: me voy, me dormí en el sofá.' },
      en: { t: 'go → leave · sleep → fall asleep', nota: 'El inglés cambia de verbo o añade una palabra: I\'m leaving, I fell asleep.' },
      fr: { t: 'aller → s\'en aller · dormir → s\'endormir', nota: 'Je m\'en vais (me voy); hablando también je pars. Pasado con être: je me suis endormi.' },
      it: { t: 'andare → andarsene · dormire → addormentarsi', nota: 'Me ne vado (me voy), con dos pronombres. Mi sono addormentato.' },
      de: { t: 'gehen · einschlafen', nota: 'Sin reflexivo: ich gehe jetzt (me voy), ich bin eingeschlafen. Ojo: otros sí lo son en los dos idiomas: sich erinnern (acordarse).' },
      ja: { t: '帰ります · 寝てしまう', lec: 'かえります · ねてしまう', rom: 'kaerimasu · nete shimau', nota: '«Me voy» depende de adónde: 帰ります (a casa); al despedirse, 失礼します. «Me quedé dormido»: てしまう añade «sin querer».' },
      ko: { t: '갈게요 · 잠들다', rom: 'galgeyo · jamdeulda', nota: '«Me voy» al despedirse: 갈게요 o 먼저 갈게요. Dormirse: 잠들다 (잠이 들다, «entra el sueño»).' },
      zh: { t: '走了 · 睡着', rom: 'zǒu le · shuìzháo', nota: '我走了 = me voy. 睡着 = quedarse dormido: el complemento 着 (zháo) da el resultado.' },
      ejemplos: [
        {
          es: 'Me dormí en el sofá', en: 'I fell asleep on the sofa',
          fr: { t: 'Je me suis endormi sur le canapé', nota: 'Si lo dice una mujer: endormie.' },
          it: { t: 'Mi sono addormentato sul divano', nota: 'Si lo dice una mujer: addormentata.' },
          de: 'Ich bin auf dem Sofa eingeschlafen',
          ja: { t: 'ソファで寝てしまいました', lec: 'ソファでねてしまいました', rom: 'sofa de nete shimaimashita' },
          ko: { t: '소파에서 잠들었어요', rom: 'sopaeseo jamdeureosseoyo' },
          zh: { t: '我在沙发上睡着了', rom: 'wǒ zài shāfā shang shuìzháo le' }
        },
        {
          es: 'Bueno, me voy', en: 'Well, I\'m off', fr: 'Bon, je m\'en vais', it: 'Bene, me ne vado', de: 'So, ich gehe jetzt',
          ja: { t: 'じゃ、そろそろ失礼します', lec: 'じゃ、そろそろしつれいします', rom: 'ja, sorosoro shitsurei shimasu' },
          ko: { t: '그럼 이만 가 볼게요', rom: 'geureom iman ga bolgeyo' },
          zh: { t: '好，我先走了', rom: 'hǎo, wǒ xiān zǒu le' }
        }
      ]
    }
  ]
});
