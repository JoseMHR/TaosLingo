/* Frases · Hablar de planes (A2) */
LINGO.tema('planes-futuro', {
  claves: {
    en: 'Para planes ya decididos, going to o el presente continuo (I\'m flying on Monday); will es para decisiones del momento y promesas.',
    fr: 'aller + infinitivo funciona como en español (je vais partir). Pero tras quand el francés pone futuro: quand je serai à Paris.',
    it: 'No existe «ir a + infinitivo»: un plan va en presente (domani parto) o en futuro (partirò). Vado a… solo si de verdad vas a un sitio.',
    de: 'Con una expresión de tiempo basta el presente: Nächste Woche fahre ich nach Berlin. werden existe, pero suena más a predicción.',
    ja: 'つもり (intención), 予定 (plan fijado) y 〜たい (deseo) cubren casi todo; la forma ます sin más ya puede ser futuro.',
    ko: '-(으)ㄹ 거예요 cuenta planes y -고 싶어요 deseos; -(으)ㄹ게요 es una promesa hacia quien te escucha (갈게요: iré, cuenta conmigo).',
    zh: '打算 (tener pensado), 想 (querer, me gustaría) y 要 (ir a) son la base; el verbo no cambia: el tiempo lo dan 明年, 下个月…'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'el-verano-que-viene-voy-a', tipo: 'patron', nivel: 1, grupo: 'Mis planes',
      nota: 'El futuro de los planes: es, en y fr usan «ir a»; it, el presente o el futuro (andrò); de, el presente; ja つもり, ko -(으)ㄹ 거예요 y zh 打算.',
      es: 'El verano que viene voy a ___',
      en: { t: 'Next summer I\'m going to ___', nota: 'going to para planes ya pensados; will suena a decisión del momento.' },
      fr: { t: 'L\'été prochain, je vais ___', nota: 'visiter es para lugares; a personas se les rend visite: rendre visite à ma famille.' },
      it: { t: 'La prossima estate ___', nota: 'Sin «ir a»: presente o futuro (andrò, farò). andare a trovare = visitar a alguien.' },
      de: { t: 'Nächsten Sommer ___ ich …', nota: 'Basta el presente con el verbo en segunda posición: Nächsten Sommer besuche ich meine Familie.' },
      ja: { t: '今年の夏は___つもりです', lec: 'ことしのなつは___つもりです', rom: 'kotoshi no natsu wa ___ tsumori desu', nota: 'Si el verano aún no ha llegado se dice «el verano de este año»; 来年の夏 es el del año próximo. El verbo va en forma de diccionario.' },
      ko: { t: '이번 여름에 ___ 거예요', rom: 'ibeon yeoreume ___ geoyeyo', nota: 'El verbo va en -(으)ㄹ: 갈 거예요. 이번 여름 es el próximo verano si aún no ha llegado; 내년 여름, el del año que viene.' },
      zh: { t: '今年夏天我打算___', rom: 'jīnnián xiàtiān wǒ dǎsuàn ___', nota: '打算 = tener pensado; el verbo no cambia. Si el verano de este año ya pasó: 明年夏天.' },
      ejemplos: [
        {
          es: 'El verano que viene voy a visitar a mi familia', en: 'Next summer I\'m going to visit my family', fr: 'L\'été prochain, je vais rendre visite à ma famille', it: 'La prossima estate andrò a trovare la mia famiglia', de: 'Nächsten Sommer besuche ich meine Familie',
          ja: { t: '今年の夏は家族に会いに行くつもりです', lec: 'ことしのなつはかぞくにあいにいくつもりです', rom: 'kotoshi no natsu wa kazoku ni ai ni iku tsumori desu' }, ko: { t: '이번 여름에 가족을 보러 갈 거예요', rom: 'ibeon yeoreume gajogeul boreo gal geoyeyo' }, zh: { t: '今年夏天我打算去看望家人', rom: 'jīnnián xiàtiān wǒ dǎsuàn qù kànwàng jiārén' }
        }
      ]
    },
    {
      id: 'estoy-pensando-en', tipo: 'patron', nivel: 2, grupo: 'Mis planes', sentido: 'un plan todavía sin decidir',
      nota: 'Fíjate en la forma del verbo: -ing en inglés, infinitivo en las lenguas románicas, zu + infinitivo en alemán.',
      es: 'Estoy pensando en ___',
      en: { t: 'I\'m thinking about ___', nota: 'Tras about, el verbo en -ing: thinking about changing jobs.' },
      fr: { t: 'Je pense ___', nota: 'penser + infinitivo, sin preposición = tener pensado.' },
      it: 'Sto pensando di ___',
      de: { t: 'Ich überlege, ___', nota: 'El hueco lleva zu + infinitivo al final: den Job zu wechseln.' },
      ja: { t: '___と思っています', lec: '___とおもっています', rom: '___ to omotte imasu', nota: 'El verbo va en forma volitiva (〜よう/〜おう): 転職しよう.' },
      ko: { t: '___까 생각 중이에요', rom: '___kka saenggak jungieyo', lit: 'estoy pensando si ___', nota: 'El verbo va con -(으)ㄹ까 («¿y si…?»): 이직할까, 갈까.' },
      zh: { t: '我在考虑___', rom: 'wǒ zài kǎolǜ ___' },
      ejemplos: [
        {
          es: 'Estoy pensando en cambiar de trabajo', en: 'I\'m thinking about changing jobs', fr: 'Je pense changer de travail', it: 'Sto pensando di cambiare lavoro', de: 'Ich überlege, den Job zu wechseln',
          ja: { t: '転職しようと思っています', lec: 'てんしょくしようとおもっています', rom: 'tenshoku shiyō to omotte imasu' }, ko: { t: '이직할까 생각 중이에요', rom: 'ijikalkka saenggak jungieyo' }, zh: { t: '我在考虑换工作', rom: 'wǒ zài kǎolǜ huàn gōngzuò' }
        }
      ]
    },
    {
      id: 'ya-he-reservado-billetes', nivel: 2, grupo: 'Mis planes',
      es: { t: 'Ya he reservado los billetes', alt: [{ t: 'Ya reservé los boletos', zona: 'Latinoamérica' }] },
      en: { t: 'I already booked the tickets', nota: 'En EE. UU. basta el pasado simple con already; en Reino Unido, I\'ve already booked.' },
      fr: 'J\'ai déjà réservé les billets',
      it: 'Ho già prenotato i biglietti',
      de: { t: 'Ich habe die Tickets schon gebucht', nota: 'buchen para viajes y hoteles; reservieren, para mesas y asientos.' },
      ja: { t: 'もうチケットを予約しました', lec: 'もうチケットをよやくしました', rom: 'mō chiketto o yoyaku shimashita' },
      ko: { t: '벌써 표를 예매했어요', rom: 'beolsseo pyoreul yemaehaesseoyo', nota: '예매 es comprar billetes o entradas por adelantado; 예약, reservar hotel o mesa.' },
      zh: { t: '我已经订好票了', rom: 'wǒ yǐjīng dìnghǎo piào le', nota: '好 detrás del verbo indica que ya está hecho y listo.' }
    },
    {
      id: 'algun-dia-me-gustaria', tipo: 'patron', nivel: 1, grupo: 'Deseos y condiciones',
      nota: '«Me gustaría» es el condicional de cortesía; para los deseos, ja y ko cambian la terminación del verbo (〜たい, -고 싶다) y zh usa 希望 o 想.',
      es: 'Algún día me gustaría ___',
      en: { t: 'Someday I\'d like to ___', alt: [{ t: 'One day I\'d like to ___' }] },
      fr: 'Un jour, j\'aimerais ___',
      it: 'Un giorno mi piacerebbe ___',
      de: { t: 'Irgendwann würde ich gern ___', nota: 'El infinitivo va al final del hueco: gern im Ausland leben.' },
      ja: { t: 'いつか___たいです', rom: 'itsuka ___tai desu', nota: '〜たい se pega a la raíz del verbo (住み + たい) y solo vale para tus propios deseos.' },
      ko: { t: '언젠가 ___고 싶어요', rom: 'eonjenga ___go sipeoyo' },
      zh: { t: '我希望有一天能___', rom: 'wǒ xīwàng yǒu yì tiān néng ___', nota: '有一天 (algún día) se lee yǒu yì tiān.' },
      ejemplos: [
        {
          es: 'Algún día me gustaría vivir en el extranjero', en: 'Someday I\'d like to live abroad', fr: 'Un jour, j\'aimerais vivre à l\'étranger', it: 'Un giorno mi piacerebbe vivere all\'estero', de: 'Irgendwann würde ich gern im Ausland leben',
          ja: { t: 'いつか海外に住みたいです', lec: 'いつかかいがいにすみたいです', rom: 'itsuka kaigai ni sumitai desu' }, ko: { t: '언젠가 외국에서 살고 싶어요', rom: 'eonjenga oegugeseo salgo sipeoyo' }, zh: { t: '我希望有一天能去国外生活', rom: 'wǒ xīwàng yǒu yì tiān néng qù guówài shēnghuó' }
        }
      ]
    },
    {
      id: 'si-tengo-tiempo-ire', nivel: 1, grupo: 'Deseos y condiciones',
      nota: 'Trampa: tras el «si» de condición no va futuro en es, en ni fr (✗ si tendré, ✗ if I will have). El italiano sí lo admite.',
      es: 'Si tengo tiempo, iré',
      en: 'If I have time, I\'ll go',
      fr: { t: 'Si j\'ai le temps, j\'y irai', nota: 'Presente tras si, futuro en la otra parte. y (allí) es casi obligatorio con aller: j\'y irai.' },
      it: { t: 'Se ho tempo, ci vado', nota: 'También se avrò tempo, ci andrò: el italiano sí admite futuro tras se.' },
      de: { t: 'Wenn ich Zeit habe, gehe ich hin', nota: 'wenn manda el verbo al final; la segunda parte empieza por el verbo.' },
      ja: { t: '時間があったら行きます', lec: 'じかんがあったらいきます', rom: 'jikan ga attara ikimasu', nota: '〜たら es el «si» más usado en la conversación.' },
      ko: { t: '시간이 있으면 갈게요', rom: 'sigani isseumyeon galgeyo', nota: '-(으)면 = si; -(으)ㄹ게요 lo convierte en un compromiso con quien te invita.' },
      zh: { t: '如果有时间，我就去', rom: 'rúguǒ yǒu shíjiān, wǒ jiù qù', nota: '如果… 就… es la pareja de «si…, entonces…».' }
    },
    {
      id: 'me-gustaria-ir-pero', nivel: 2, grupo: 'Deseos y condiciones',
      nota: 'Este «si» es de duda (pregunta indirecta), no de condición: aquí sí cabe el futuro en es, en y fr; el alemán usa otra palabra (ob).',
      es: 'Me gustaría ir, pero no sé si podré',
      en: 'I\'d like to go, but I don\'t know if I\'ll be able to',
      fr: 'J\'aimerais bien y aller, mais je ne sais pas si je pourrai',
      it: 'Mi piacerebbe andarci, ma non so se ci riuscirò',
      de: { t: 'Ich würde gern hingehen, aber ich weiß noch nicht, ob es klappt', lit: '…si sale bien', nota: 'ob es el «si» de duda; wenn, el de condición.' },
      ja: { t: '行きたいんですが、行けるかどうかわかりません', lec: 'いきたいんですが、いけるかどうかわかりません', rom: 'ikitai n desu ga, ikeru ka dō ka wakarimasen', nota: '〜かどうか = «si… o no».' },
      ko: { t: '가고 싶은데 갈 수 있을지 모르겠어요', rom: 'gago sipeunde gal su isseulji moreugesseoyo', nota: '-(으)ㄴ데 enlaza con un «pero» suave.' },
      zh: { t: '我很想去，但不知道能不能去', rom: 'wǒ hěn xiǎng qù, dàn bù zhīdào néng bu néng qù', nota: 'La duda se forma con «puedo-no-puedo»: 能不能.' }
    },
    {
      id: 'cuando-termine-estudios', nivel: 2, grupo: 'Deseos y condiciones',
      nota: '«Cuando» + futuro: subjuntivo en español (termine), futuro en francés e italiano, presente en inglés y alemán.',
      es: 'Cuando termine los estudios, quiero viajar',
      en: 'When I finish my studies, I want to travel',
      fr: { t: 'Quand j\'aurai fini mes études, je voudrais voyager', nota: 'Tras quand va futuro; aquí, futur antérieur (j\'aurai fini).' },
      it: 'Quando finirò gli studi, vorrei viaggiare',
      de: { t: 'Wenn ich mit dem Studium fertig bin, möchte ich reisen', nota: 'Para el futuro, cuando = wenn (als solo vale para el pasado).' },
      ja: { t: '卒業したら、旅行したいです', lec: 'そつぎょうしたら、りょこうしたいです', rom: 'sotsugyō shitara, ryokō shitai desu', lit: 'cuando me gradúe, quiero viajar' },
      ko: { t: '졸업하면 여행하고 싶어요', rom: 'joreopamyeon yeohaenghago sipeoyo', lit: 'cuando me gradúe, quiero viajar' },
      zh: { t: '毕业以后，我想去旅行', rom: 'bìyè yǐhòu, wǒ xiǎng qù lǚxíng', lit: 'después de graduarme, quiero ir de viaje' }
    },
    {
      id: 'este-ano-quiero-deporte', nivel: 3, grupo: 'Deseos y condiciones', sentido: 'un propósito para el año',
      es: 'Este año quiero hacer más deporte',
      en: { t: 'This year I want to exercise more', nota: 'do sport suena raro en inglés: se dice exercise o work out.' },
      fr: 'Cette année, je veux faire plus de sport',
      it: 'Quest\'anno voglio fare più sport',
      de: 'Dieses Jahr will ich mehr Sport machen',
      ja: { t: '今年はもっと運動したいです', lec: 'ことしはもっとうんどうしたいです', rom: 'kotoshi wa motto undō shitai desu' },
      ko: { t: '올해는 운동을 더 많이 하고 싶어요', rom: 'olhaeneun undongeul deo mani hago sipeoyo' },
      zh: { t: '今年我想多运动', rom: 'jīnnián wǒ xiǎng duō yùndòng', nota: '多 delante del verbo = hacer más de eso.' }
    },
    {
      id: 'todavia-no-lo-se', nivel: 1, grupo: 'Si aún no está decidido', sentido: 'sobre un plan',
      ver: ['no-se'],
      es: { t: 'Todavía no lo sé', alt: [{ t: 'Aún no lo sé' }] },
      en: 'I don\'t know yet',
      fr: 'Je ne sais pas encore',
      it: 'Non lo so ancora',
      de: { t: 'Das weiß ich noch nicht', nota: 'Empezar por das (eso) es lo natural: lit. «eso no lo sé todavía».' },
      ja: { t: 'まだ決めていません', lec: 'まだきめていません', rom: 'mada kimete imasen', lit: 'todavía no lo he decidido', nota: 'Para planes suena más natural que まだわかりません.', alt: [{ t: 'まだわかりません', rom: 'mada wakarimasen' }] },
      ko: { t: '아직 잘 모르겠어요', rom: 'ajik jal moreugesseoyo', alt: [{ t: '아직 안 정했어요', rom: 'ajik an jeonghaesseoyo', lit: 'todavía no lo he decidido' }] },
      zh: { t: '我还不知道', rom: 'wǒ hái bù zhīdào', alt: [{ t: '还没决定', rom: 'hái méi juédìng', lit: 'todavía no lo he decidido' }] }
    },
    {
      id: 'a-lo-mejor-voy-a-la-montana', nivel: 2, grupo: 'Si aún no está decidido',
      ver: ['quiza'],
      nota: '«A lo mejor» va con indicativo (voy), aunque «quizá» admite subjuntivo. En ja y ko la duda va al final del verbo.',
      es: 'A lo mejor me voy unos días a la montaña',
      en: 'I might go to the mountains for a few days',
      fr: 'Je vais peut-être partir quelques jours à la montagne',
      it: 'Forse vado qualche giorno in montagna',
      de: 'Vielleicht fahre ich ein paar Tage in die Berge',
      ja: { t: '何日か山に行くかもしれません', lec: 'なんにちかやまにいくかもしれません', rom: 'nannichi ka yama ni iku kamo shiremasen', nota: 'かもしれません (puede que) cierra la frase.' },
      ko: { t: '며칠 산에 갈 수도 있어요', rom: 'myeochil sane gal sudo isseoyo', nota: '-(으)ㄹ 수도 있어요 = puede que.' },
      zh: { t: '我可能去山里待几天', rom: 'wǒ kěnéng qù shān li dāi jǐ tiān', nota: '可能 (quizá) va delante del verbo.' }
    },
    {
      id: 'que-planes-tiene-vacaciones', nivel: 1, grupo: 'Preguntar por planes',
      es: { t: '¿Qué planes tiene para las vacaciones?', reg: 'cortes', alt: [{ t: '¿Qué planes tienes para las vacaciones?', reg: 'informal' }] },
      en: { t: 'Do you have any plans for your vacation?', alt: [{ t: 'Any plans for the holidays?', zona: 'Reino Unido' }] },
      fr: { t: 'Qu\'est-ce que vous faites pour les vacances ?', reg: 'cortes', alt: [{ t: 'Tu fais quoi pour les vacances ?', reg: 'informal' }] },
      it: { t: 'Che programmi ha per le vacanze?', reg: 'cortes', alt: [{ t: 'Che programmi hai per le vacanze?', reg: 'informal' }] },
      de: { t: 'Was haben Sie im Urlaub vor?', reg: 'cortes', nota: 'Urlaub son las vacaciones del trabajo; Ferien, las escolares.', alt: [{ t: 'Was hast du im Urlaub vor?', reg: 'informal' }] },
      ja: { t: 'お休みは何か予定がありますか', lec: 'おやすみはなにかよていがありますか', rom: 'o-yasumi wa nanika yotei ga arimasu ka', reg: 'cortes' },
      ko: { t: '휴가 때 무슨 계획 있으세요?', rom: 'hyuga ttae museun gyehoek isseuseyo?', reg: 'cortes', alt: [{ t: '휴가 때 뭐 할 거야?', rom: 'hyuga ttae mwo hal geoya?', reg: 'informal' }] },
      zh: { t: '假期您有什么打算？', rom: 'jiàqī nín yǒu shénme dǎsuàn?', reg: 'cortes', alt: [{ t: '放假你打算干什么？', rom: 'fàngjià nǐ dǎsuàn gàn shénme?', reg: 'informal' }] }
    },
    { ref: 'que-hace-este-fin-de-semana', grupo: 'Preguntar por planes' }
  ]
});
