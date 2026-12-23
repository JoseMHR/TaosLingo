/* Estructuras · El futuro y los planes (A2) */
LINGO.tema('futuro', {
  claves: {
    es: 'Tras «cuando» el futuro se dice en subjuntivo: cuando llegue, nunca «cuando llegaré».',
    en: 'Will no es el único futuro: going to para lo ya decidido, presente continuo para lo organizado y will para lo que decides en el momento.',
    fr: 'Tras quand va futuro (quand j\'arriverai), justo donde el español pone subjuntivo.',
    it: 'El futuro también sirve para suponer, como en español: saranno le tre (serán las tres).',
    de: 'Ich will significa «quiero», no «haré». Y werden se usa menos que el presente + morgen.',
    ja: 'No existe un tiempo futuro: 行きます es «voy» e «iré». La intención va con つもり y el plan fijado con 予定.',
    ko: 'Dos formas para lo que vas a hacer: 갈 거예요 informa de un plan; 갈게요 se lo promete al que escucha.',
    zh: '要 (voy a, inminente), 会 (pasará) y 打算 (tengo pensado): ninguno se conjuga y el verbo no cambia.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    { ref: 'voy-a' },
    {
      id: 'futuro-prediccion', tipo: 'regla', nivel: 1, sentido: 'mañana lloverá: predecir lo que pasará',
      es: { t: 'futuro simple: -é, -ás, -á', nota: 'Lloverá, será, tendrás: se añade al infinitivo. Hablando, «va a llover» es igual de normal y a menudo más natural.' },
      en: { t: 'will + verbo', nota: 'It will rain = lloverá. Si hay pruebas delante (nubes negras), se prefiere going to: it\'s going to rain.' },
      fr: { t: 'futur simple: -ai, -as, -a', nota: 'Sobre el infinitivo, como en español: il pleuvra, tu aimeras. Hablando se oye más el futur proche: il va pleuvoir.' },
      it: { t: 'futuro semplice: -rò, -rai, -rà', nota: 'Pioverà, sarà: muy parecido al español. Para planes cercanos suele bastar el presente: domani parto.' },
      de: { t: 'werden + infinitivo al final', nota: 'Es wird regnen: werden se conjuga y el infinitivo cierra la frase. Con una palabra de tiempo, el presente también vale: Morgen regnet es.' },
      ja: { t: 'forma no pasada + でしょう', rom: '~ deshō', nota: 'No hay futuro: 降ります vale para «llueve» y «lloverá». でしょう añade «probablemente»: es el tono del parte meteorológico.' },
      ko: { t: '-(으)ㄹ 거예요', rom: '-(eu)l geoyeyo', nota: 'La misma forma sirve para predecir (비가 올 거예요) y para contar planes (갈 거예요).' },
      zh: { t: '会 + verbo', rom: 'huì + verbo', nota: '会 predice lo que pasará: 明天会下雨. Es el mismo 会 de «saber hacer», pero aquí significa «es probable que».' },
      ejemplos: [
        {
          es: 'Mañana lloverá', en: 'It will rain tomorrow', fr: 'Demain, il pleuvra', it: 'Domani pioverà', de: 'Morgen wird es regnen',
          ja: { t: '明日は雨が降るでしょう', lec: 'あしたはあめがふるでしょう', rom: 'ashita wa ame ga furu deshō' },
          ko: { t: '내일은 비가 올 거예요', rom: 'naeireun biga ol geoyeyo' },
          zh: { t: '明天会下雨', rom: 'míngtiān huì xiàyǔ' }
        },
        {
          es: 'Te gustará', en: 'You\'ll like it', fr: 'Ça te plaira', it: 'Ti piacerà', de: 'Das wird dir gefallen',
          ja: { t: 'きっと気に入りますよ', lec: 'きっときにいりますよ', rom: 'kitto ki ni irimasu yo' },
          ko: { t: '마음에 들 거예요', rom: 'maeume deul geoyeyo' },
          zh: { t: '你会喜欢的', rom: 'nǐ huì xǐhuan de' }
        }
      ]
    },
    {
      id: 'intencion-pienso', tipo: 'patron', nivel: 1, sentido: 'pienso ___: contar lo que tienes intención de hacer',
      es: { t: 'Pienso ___', nota: 'Con infinitivo: pienso estudiar japonés.', alt: [{ t: 'Tengo pensado ___' }] },
      en: { t: 'I\'m planning to ___', nota: 'Si la decisión ya está tomada, lo más común es going to.' },
      fr: { t: 'Je compte ___', nota: 'Con infinitivo: je compte partir en juin.', alt: [{ t: 'J\'ai l\'intention de ___', nota: 'Más formal.' }] },
      it: { t: 'Ho intenzione di ___', alt: [{ t: 'Penso di ___', nota: 'Más hablado: penso di andare in Corea.' }] },
      de: { t: 'Ich habe vor, ___', nota: 'El hueco termina en zu + infinitivo: Ich habe vor, Japanisch zu lernen. Ojo: ich will ___ es «quiero», no «voy a».' },
      ja: { t: '___つもりです', rom: '___ tsumori desu', nota: 'El hueco va en forma de diccionario: 行くつもりです. Habla de tu intención; para un plan ya fijado con otros se prefiere 予定です.' },
      ko: { t: '___(으)려고 해요', rom: '___ (eu)ryeogo haeyo', nota: 'El hueco es la base verbal: 가려고 해요, 먹으려고 해요. Algo más tentativo que 갈 거예요.' },
      zh: { t: '我打算___', rom: 'wǒ dǎsuàn ___', alt: [{ t: '我准备___', rom: 'wǒ zhǔnbèi ___', nota: 'Me preparo para: el plan está más cerca.' }] },
      ejemplos: [
        {
          es: 'Pienso estudiar japonés', en: 'I\'m planning to study Japanese', fr: 'Je compte apprendre le japonais', it: 'Ho intenzione di studiare giapponese', de: 'Ich habe vor, Japanisch zu lernen',
          ja: { t: '日本語を勉強するつもりです', lec: 'にほんごをべんきょうするつもりです', rom: 'nihongo o benkyō suru tsumori desu' },
          ko: { t: '일본어를 공부하려고 해요', rom: 'ilboneoreul gongbuharyeogo haeyo' },
          zh: { t: '我打算学日语', rom: 'wǒ dǎsuàn xué Rìyǔ' }
        },
        {
          es: 'Este verano pienso ir a Corea', en: 'I\'m planning to go to Korea this summer', fr: 'Cet été, je compte aller en Corée', it: 'Quest\'estate ho intenzione di andare in Corea', de: 'Ich habe vor, diesen Sommer nach Korea zu fliegen',
          ja: { t: '今年の夏は韓国に行くつもりです', lec: 'ことしのなつはかんこくにいくつもりです', rom: 'kotoshi no natsu wa Kankoku ni iku tsumori desu' },
          ko: { t: '이번 여름에 한국에 가려고 해요', rom: 'ibeon yeoreume hanguge garyeogo haeyo' },
          zh: { t: '今年夏天我打算去韩国', rom: 'jīnnián xiàtiān wǒ dǎsuàn qù Hánguó' }
        }
      ]
    },
    {
      id: 'decidir-en-el-momento', tipo: 'regla', nivel: 1, sentido: 'luego te llamo, ya lo hago yo: decidir o prometer en el momento',
      es: { t: 'presente: luego te llamo', nota: 'Para decidir sobre la marcha, el español usa el presente. Trasladarlo al inglés da el error «I call you later».' },
      en: { t: 'I\'ll + verbo', nota: 'Will es la forma de lo que decides en ese instante: I\'ll call you later, I\'ll do it. Going to, para lo que ya tenías decidido.' },
      fr: { t: 'présent', nota: 'Como en español: je t\'appelle plus tard, je m\'en occupe.' },
      it: { t: 'presente', nota: 'Como en español: ti chiamo più tardi, lo faccio io.' },
      de: { t: 'presente', nota: 'Ich rufe dich später an, ich mache das: sin werden, que aquí sonaría solemne.' },
      ja: { t: '～ます', rom: '-masu', nota: 'La forma ます no pasada basta: 後で電話します. El japonés no distingue aquí plan y decisión.' },
      ko: { t: '-(으)ㄹ게요', rom: '-(eu)lgeyo', nota: 'Promesa o decisión que afecta al que escucha: 전화할게요. Solo en primera persona; para informar de un plan, 거예요.' },
      zh: { t: '我 + verbo (+ 吧)', rom: 'wǒ + verbo (+ ba)', nota: 'Basta el verbo sin más: 我一会儿给你打电话. Para ofrecerte: 我来吧 (ya lo hago yo).' },
      ejemplos: [
        {
          es: 'Luego te llamo', en: 'I\'ll call you later', fr: 'Je t\'appelle plus tard', it: 'Ti chiamo più tardi', de: 'Ich rufe dich später an',
          ja: { t: '後で電話します', lec: 'あとででんわします', rom: 'ato de denwa shimasu' },
          ko: { t: '이따가 전화할게요', rom: 'ittaga jeonhwahalgeyo' },
          zh: { t: '我一会儿给你打电话', rom: 'wǒ yíhuìr gěi nǐ dǎ diànhuà' }
        },
        {
          es: 'Ya lo hago yo', en: 'I\'ll do it', fr: 'Je m\'en occupe', it: 'Lo faccio io', de: 'Ich mache das',
          ja: { t: '私がやります', lec: 'わたしがやります', rom: 'watashi ga yarimasu' },
          ko: { t: '제가 할게요', rom: 'jega halgeyo' },
          zh: { t: '我来吧', rom: 'wǒ lái ba' }
        }
      ]
    },
    {
      id: 'la-semana-que-viene', tipo: 'patron', nivel: 2, sentido: 'la semana que viene, el año que viene',
      es: { t: '___ que viene', nota: 'Con artículo: la semana que viene, el mes que viene.', alt: [{ t: 'el próximo ___', nota: 'el próximo lunes, el próximo verano' }] },
      en: { t: 'next ___', nota: 'Sin artículo ni preposición: next week, next year. «The next week» es «la semana siguiente».' },
      fr: { t: '___ prochain(e)', nota: 'Detrás del sustantivo: la semaine prochaine, l\'année prochaine. Delante (la prochaine fois) significa «la próxima, la siguiente».' },
      it: { t: '___ prossimo/a', nota: 'Delante o detrás, las dos valen: la settimana prossima, la prossima settimana.' },
      de: { t: 'nächste(n/s) ___', nota: 'Sin preposición y en acusativo: nächste Woche, nächsten Monat, nächstes Jahr.' },
      ja: { t: '来___', lec: 'らい___', rom: 'rai___', nota: 'Solo con algunas palabras: 来週 (raishū), 来月 (raigetsu), 来年 (rainen). Con las demás, 次の (tsugi no): 次の日曜日.' },
      ko: { t: '다음 ___', rom: 'daeum ___', nota: '다음 주, 다음 달; pero el año que viene tiene palabra propia: 내년 (naenyeon).' },
      zh: { t: '下(个)___', rom: 'xià (ge) ___', nota: '下个星期, 下个月: «abajo» es lo que viene y 上 lo anterior. Pero el año que viene es 明年.' },
      ejemplos: [
        {
          es: 'Nos vemos la semana que viene', en: 'See you next week', fr: 'À la semaine prochaine', it: 'Ci vediamo la settimana prossima', de: 'Wir sehen uns nächste Woche',
          ja: { t: 'また来週会いましょう', lec: 'またらいしゅうあいましょう', rom: 'mata raishū aimashō' },
          ko: { t: '다음 주에 봐요', rom: 'daeum jue bwayo' },
          zh: { t: '下个星期见', rom: 'xià ge xīngqī jiàn' }
        },
        {
          es: 'El año que viene voy a Japón', en: 'Next year I\'m going to Japan', fr: 'L\'année prochaine, je vais au Japon', it: 'L\'anno prossimo vado in Giappone', de: 'Nächstes Jahr fliege ich nach Japan',
          ja: { t: '来年、日本に行きます', lec: 'らいねん、にほんにいきます', rom: 'rainen, Nihon ni ikimasu' },
          ko: { t: '내년에 일본에 가요', rom: 'naenyeone ilbone gayo' },
          zh: { t: '明年我去日本', rom: 'míngnián wǒ qù Rìběn' }
        }
      ]
    },
    {
      id: 'cuando-llegue', tipo: 'regla', nivel: 2, sentido: 'cuando llegue, te llamo: el futuro detrás de «cuando»',
      es: { t: 'cuando + subjuntivo', nota: 'Cuando llegue, cuando tenga tiempo: nunca «cuando llegaré». De lo que más cuesta a los extranjeros.' },
      en: { t: 'when + presente', nota: 'When I get there, I\'ll call you: tras when va el presente, nunca will.' },
      fr: { t: 'quand + futur', nota: '¡Al revés que en español! Quand j\'arriverai, je t\'appellerai: el francés pone futuro en los dos lados.' },
      it: { t: 'quando + futuro (o presente)', nota: 'Quando arriverò, ti chiamerò es lo de libro; hablando, quando arrivo, ti chiamo.' },
      de: { t: 'wenn + presente, verbo al final', nota: 'Wenn ich ankomme, rufe ich dich an: presente en los dos lados y el verbo de la subordinada al final.' },
      ja: { t: '～たら', rom: '-tara', nota: '着いたら、電話します: たら parece un pasado, pero aquí significa «una vez que».' },
      ko: { t: '-(으)면', rom: '-(eu)myeon', nota: '도착하면 전화할게요: -(으)면 sirve para «cuando» y para «si».' },
      zh: { t: 'verbo + 了 + 就…', rom: 'le … jiù', nota: '我到了就给你打电话: aquí 了 no es pasado, sino «una vez hecho»; 就 enlaza con lo que viene después.' },
      ejemplos: [
        {
          es: 'Cuando llegue, te llamo', en: 'When I get there, I\'ll call you', fr: 'Quand j\'arriverai, je t\'appellerai', it: 'Quando arrivo, ti chiamo', de: 'Wenn ich ankomme, rufe ich dich an',
          ja: { t: '着いたら、電話します', lec: 'ついたら、でんわします', rom: 'tsuitara, denwa shimasu' },
          ko: { t: '도착하면 전화할게요', rom: 'dochakamyeon jeonhwahalgeyo' },
          zh: { t: '我到了就给你打电话', rom: 'wǒ dào le jiù gěi nǐ dǎ diànhuà' }
        },
        {
          es: 'Cuando tenga tiempo, lo leeré', en: 'When I have time, I\'ll read it', fr: 'Quand j\'aurai le temps, je le lirai', it: 'Quando avrò tempo, lo leggerò', de: 'Wenn ich Zeit habe, lese ich es',
          ja: { t: '時間があったら、読みます', lec: 'じかんがあったら、よみます', rom: 'jikan ga attara, yomimasu' },
          ko: { t: '시간이 있으면 읽을게요', rom: 'sigani isseumyeon ilgeulgeyo' },
          zh: { t: '等我有时间了就看', rom: 'děng wǒ yǒu shíjiān le jiù kàn' }
        }
      ]
    }
  ]
});
