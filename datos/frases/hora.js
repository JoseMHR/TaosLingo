/* Frases · La hora y las fechas */
LINGO.tema('hora', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    fr: 'En horarios se usa mucho el sistema de 24 horas (15 h); hablando se aclara con du matin, de l\'après-midi o du soir.',
    de: 'halb vier no son las 4:30: son las 3:30, «la mitad camino de las cuatro». Además, en parte de Alemania viertel vier significa 3:15.',
    ja: 'Las horas llevan 時 y los minutos 分, pero 4時 se lee yoji y 9時 kuji; los minutos cambian entre fun y pun.',
    ko: 'El reloj mezcla los dos sistemas numéricos: la hora va en número nativo (세 시) y los minutos en sinocoreano (십오 분).',
    zh: 'La fecha va de mayor a menor: mes y después día. Para la hora se usa 点 (diǎn) y 上午/下午 (a. m./p. m.) va delante, no detrás.'
  },
  items: [
    {
      id: 'que-hora-es', nivel: 1,
      es: '¿Qué hora es?',
      en: 'What time is it?',
      fr: { t: 'Quelle heure est-il ?', alt: [{ t: 'Il est quelle heure ?', reg: 'informal', nota: 'La forma más oída en la conversación.' }] },
      it: { t: 'Che ore sono?', lit: '¿qué horas son?', nota: 'El plural es lo normal; con la una se responde è l\'una.', alt: [{ t: 'Che ora è?' }] },
      de: { t: 'Wie viel Uhr ist es?', alt: [{ t: 'Wie spät ist es?', lit: '¿qué tarde es?', nota: 'Igual de normal; no implica que sea tarde.' }] },
      ja: { t: '今何時ですか', lec: 'いまなんじですか', rom: 'ima nanji desu ka' },
      ko: { t: '지금 몇 시예요?', rom: 'jigeum myeot siyeyo?' },
      zh: { t: '现在几点了？', rom: 'xiànzài jǐ diǎn le?' }
    },
    {
      id: 'decir-la-hora', nivel: 1, tipo: 'patron',
      nota: 'No basta con cambiar los números: el español usa la una / las dos, el italiano concuerda, el alemán cuenta hacia la hora siguiente y el coreano cambia de sistema numérico.',
      es: { t: 'Son las ___', nota: 'Singular solo con la una: es la una y media.' },
      en: 'It\'s ___',
      fr: 'Il est ___',
      it: 'Sono le ___',
      de: 'Es ist ___',
      ja: { t: '___です', rom: '___ desu' },
      ko: { t: '___이에요/예요', rom: '___ ieyo/yeyo', nota: 'Se usa 이에요 tras consonante y 예요 tras vocal: 세 시예요, pero 반이에요.' },
      zh: { t: '现在___', rom: 'xiànzài ___' },
      ejemplos: [
        {
          es: 'Son las tres y media',
          en: { t: "It's three thirty", alt: [{ t: "It's half past three", zona: 'Reino Unido' }] },
          fr: 'Il est trois heures et demie',
          it: 'Sono le tre e mezza',
          de: { t: 'Es ist halb vier', lit: 'es es mitad de las cuatro', nota: 'Trampa de oro: halb vier son las 3:30, no las 4:30.' },
          ja: { t: '三時半です', lec: 'さんじはんです', rom: 'sanji han desu' },
          ko: { t: '세 시 반이에요', rom: 'se si banieyo', nota: 'Para «y media» se usa 반; también vale 세 시 삼십 분이에요.' },
          zh: { t: '现在三点半', rom: 'xiànzài sān diǎn bàn' }
        },
        {
          es: 'Son las tres y cuarto',
          en: { t: "It's three fifteen", alt: [{ t: "It's quarter past three", zona: 'Reino Unido' }] },
          fr: 'Il est trois heures et quart',
          it: 'Sono le tre e un quarto',
          de: { t: 'Es ist Viertel nach drei', alt: [{ t: 'Es ist viertel vier', zona: 'este y sur de Alemania', nota: 'En ese sistema, «un cuarto camino de las cuatro» también es 3:15.' }] },
          ja: { t: '三時十五分です', lec: 'さんじじゅうごふんです', rom: 'sanji jūgofun desu' },
          ko: { t: '세 시 십오 분이에요', rom: 'se si sibo bunieyo', nota: 'Hora nativa (세) + minutos sinocoreanos (십오).' },
          zh: { t: '现在三点十五分', rom: 'xiànzài sān diǎn shíwǔ fēn' }
        },
        {
          es: 'Son las cuatro menos cuarto',
          en: { t: "It's three forty-five", alt: [{ t: "It's quarter to four", zona: 'Reino Unido' }] },
          fr: 'Il est quatre heures moins le quart',
          it: 'Sono le quattro meno un quarto',
          de: { t: 'Es ist Viertel vor vier', alt: [{ t: 'Es ist drei viertel vier', zona: 'este y sur de Alemania', nota: 'En el sistema regional, 3:45 son «tres cuartos de la cuarta hora».' }] },
          ja: { t: '三時四十五分です', lec: 'さんじよんじゅうごふんです', rom: 'sanji yonjūgofun desu', nota: 'El japonés suele sumar minutos desde la hora actual, no restarlos hacia la siguiente.' },
          ko: { t: '세 시 사십오 분이에요', rom: 'se si sasibo bunieyo' },
          zh: { t: '现在三点四十五分', rom: 'xiànzài sān diǎn sìshíwǔ fēn' }
        }
      ]
    },
    {
      id: 'en-punto', nivel: 1,
      es: 'Son las tres en punto',
      en: { t: "It's three o'clock sharp", alt: [{ t: "It's exactly three o'clock" }] },
      fr: { t: 'Il est trois heures pile', nota: 'Pile es la palabra hablada para «en punto».' },
      it: 'Sono le tre in punto',
      de: { t: 'Es ist Punkt drei Uhr', alt: [{ t: 'Es ist genau drei Uhr' }] },
      ja: { t: '三時ちょうどです', lec: 'さんじちょうどです', rom: 'sanji chōdo desu' },
      ko: { t: '세 시 정각이에요', rom: 'se si jeonggagieyo', lit: 'es exactamente las tres' },
      zh: { t: '现在三点整', rom: 'xiànzài sān diǎn zhěng', lit: 'ahora tres horas exactas', alt: [{ t: '三点整', rom: 'sān diǎn zhěng', nota: 'Como respuesta corta.' }] }
    },
    {
      id: 'a-que-hora-empieza', nivel: 1,
      es: '¿A qué hora empieza?',
      en: 'What time does it start?',
      fr: { t: 'À quelle heure est-ce que ça commence ?', alt: [{ t: 'Ça commence à quelle heure ?', reg: 'informal', nota: 'Muy natural en conversación.' }] },
      it: 'A che ora inizia?',
      de: 'Um wie viel Uhr fängt es an?',
      ja: { t: '何時に始まりますか', lec: 'なんじにはじまりますか', rom: 'nanji ni hajimarimasu ka' },
      ko: { t: '몇 시에 시작해요?', rom: 'myeot sie sijakaeyo?' },
      zh: { t: '几点开始？', rom: 'jǐ diǎn kāishǐ?' }
    },
    {
      id: 'que-dia-es-hoy', nivel: 1, sentido: 'preguntar el día de la semana',
      es: '¿Qué día es hoy?',
      en: 'What day is it today?',
      fr: { t: 'Quel jour sommes-nous aujourd\'hui ?', lit: '¿qué día estamos hoy?', alt: [{ t: 'On est quel jour aujourd\'hui ?', reg: 'informal' }] },
      it: 'Che giorno è oggi?',
      de: { t: 'Welcher Tag ist heute?', alt: [{ t: 'Welchen Wochentag haben wir heute?', lit: '¿qué día de la semana tenemos hoy?', nota: 'Más precisa, pero menos frecuente.' }] },
      ja: { t: '今日は何曜日ですか', lec: 'きょうはなんようびですか', rom: 'kyō wa nan\'yōbi desu ka', lit: '¿qué día de la semana es hoy?' },
      ko: { t: '오늘 무슨 요일이에요?', rom: 'oneul museun yoirieyo?', lit: 'hoy ¿qué día de la semana es?' },
      zh: { t: '今天星期几？', rom: 'jīntiān xīngqījǐ?', lit: 'hoy ¿semana qué número?' }
    },
    {
      id: 'hoy-es-martes', nivel: 1,
      ver: ['martes'],
      es: 'Hoy es martes',
      en: 'Today is Tuesday',
      fr: { t: 'On est mardi', lit: 'estamos martes', nota: 'Es la forma francesa natural de decir qué día es hoy.' },
      it: 'Oggi è martedì',
      de: 'Heute ist Dienstag',
      ja: { t: '今日は火曜日です', lec: 'きょうはかようびです', rom: 'kyō wa kayōbi desu' },
      ko: { t: '오늘 화요일이에요', rom: 'oneul hwayoirieyo' },
      zh: { t: '今天星期二', rom: 'jīntiān xīngqī\'èr' }
    },
    {
      id: 'a-cuantos-estamos', nivel: 1, sentido: 'preguntar el número del día del mes',
      nota: 'No es lo mismo que preguntar el día de la semana. Esta pregunta busca «estamos a 15», no «es martes».',
      es: { t: '¿A cuántos estamos?', alt: [{ t: '¿A cuántos estamos hoy?' }] },
      en: "What's the date today?",
      fr: { t: 'On est le combien aujourd\'hui ?', lit: '¿a el cuánto estamos hoy?' },
      it: 'Quanti ne abbiamo oggi?',
      de: { t: 'Den Wievielten haben wir heute?', lit: '¿el cuánto tenemos hoy?', alt: [{ t: 'Der Wievielte ist heute?' }] },
      ja: { t: '今日は何日ですか', lec: 'きょうはなんにちですか', rom: 'kyō wa nannichi desu ka', nota: '何日 pregunta el día del mes; el día de la semana era 何曜日.' },
      ko: { t: '오늘 며칠이에요?', rom: 'oneul myeochirieyo?', nota: '며칠 es palabra nativa para el número de día del mes.' },
      zh: { t: '今天几号？', rom: 'jīntiān jǐ hào?', nota: '号 es la palabra hablada para el día del mes; en formularios y escritura se usa 日.' }
    },
    {
      id: 'estamos-a-quince', nivel: 1, sentido: 'respuesta con el número del día',
      es: 'Estamos a quince',
      en: { t: "It's the fifteenth", nota: 'En inglés hace falta el ordinal: fifteenth, no fifteen.' },
      fr: 'On est le quinze',
      it: 'Ne abbiamo quindici',
      de: { t: 'Wir haben den Fünfzehnten', lit: 'tenemos el decimoquinto', alt: [{ t: 'Heute ist der Fünfzehnte' }] },
      ja: { t: '今日は十五日です', lec: 'きょうはじゅうごにちです', rom: 'kyō wa jūgonichi desu' },
      ko: { t: '오늘 15일이에요', rom: 'oneul siboirieyo', nota: 'Se escribe con cifra y se lee 십오일 (siboil), en sinocoreano.' },
      zh: { t: '今天十五号', rom: 'jīntiān shíwǔ hào' }
    },
    {
      id: 'que-fecha-es-hoy', nivel: 1, sentido: 'preguntar la fecha completa',
      es: '¿Qué fecha es hoy?',
      en: "What's today's date?",
      fr: 'Quelle est la date d\'aujourd\'hui ?',
      it: 'Che data è oggi?',
      de: 'Welches Datum haben wir heute?',
      ja: { t: '今日は何月何日ですか', lec: 'きょうはなんがつなんにちですか', rom: 'kyō wa nangatsu nannichi desu ka', lit: '¿qué mes y qué día es hoy?' },
      ko: { t: '오늘 날짜가 어떻게 돼요?', rom: 'oneul naljjaga eotteoke dwaeyo?', lit: '¿cómo queda la fecha de hoy?' },
      zh: { t: '今天几月几号？', rom: 'jīntiān jǐ yuè jǐ hào?', lit: 'hoy ¿qué mes y qué número?' }
    },
    {
      id: 'hoy-es-quince-de-mayo', nivel: 1,
      nota: 'Fíjate en el orden: español, francés, italiano y alemán dicen día-mes; inglés de EE. UU. dice mes-día; japonés, coreano y chino van de mayor a menor.',
      es: 'Hoy es quince de mayo',
      en: { t: 'Today is May fifteenth', nota: 'En EE. UU. el mes va primero: May 15. También se oye May 15th.' },
      fr: 'On est le 15 mai',
      it: 'Oggi è il 15 maggio',
      de: { t: 'Heute ist der 15. Mai', nota: 'El punto tras la cifra la convierte en ordinal: der Fünfzehnte.' },
      ja: { t: '今日は5月15日です', lec: 'きょうはごがつじゅうごにちです', rom: 'kyō wa gogatsu jūgonichi desu' },
      ko: { t: '오늘은 5월 15일이에요', rom: 'oneureun owol siboirieyo' },
      zh: { t: '今天5月15号', rom: 'jīntiān wǔ yuè shíwǔ hào' }
    },
    {
      id: 'cuando-es', nivel: 1, sentido: 'preguntar cuándo es un evento ya mencionado',
      ver: ['cuando'],
      es: '¿Cuándo es?',
      en: 'When is it?',
      fr: "C'est quand ?",
      it: "Quand'è?",
      de: 'Wann ist es?',
      ja: { t: 'いつですか', rom: 'itsu desu ka' },
      ko: { t: '언제예요?', rom: 'eonjeyeyo?' },
      zh: { t: '什么时候？', rom: 'shénme shíhou?', aprox: true, nota: 'Suelta, significa «¿cuándo?». Con el evento explícito: 会议是什么时候? (¿cuándo es la reunión?).' }
    },
    {
      id: 'dentro-de-una-hora', nivel: 2, sentido: 'cuando falte una hora',
      es: 'Dentro de una hora',
      en: { t: 'In an hour', nota: 'In + tiempo marca cuándo ocurrirá, no la duración: I\'ll be there in an hour.' },
      fr: 'Dans une heure',
      it: "Tra un'ora",
      de: 'In einer Stunde',
      ja: { t: '一時間後に', lec: 'いちじかんごに', rom: 'ichijikan go ni', lit: 'una hora después' },
      ko: { t: '한 시간 후에', rom: 'han sigan hue', lit: 'una hora después' },
      zh: { t: '一小时后', rom: 'yì xiǎoshí hòu', lit: 'una hora después' }
    },
    {
      id: 'a-tiempo', nivel: 2,
      es: 'A tiempo',
      en: 'On time',
      fr: { t: "À l'heure", nota: 'Être à l\'heure es «ser puntual / llegar a tiempo».' },
      it: 'In orario',
      de: 'Pünktlich',
      ja: { t: '時間通りに', lec: 'じかんどおりに', rom: 'jikan dōri ni', lit: 'siguiendo la hora' },
      ko: { t: '제시간에', rom: 'jesigane', lit: 'en la hora debida' },
      zh: { t: '准时', rom: 'zhǔnshí', lit: 'exacto a la hora' }
    },
    {
      id: 'nos-vemos-la-semana-que-viene', nivel: 2,
      ver: ['semana-que-viene'],
      es: 'Nos vemos la semana que viene',
      en: 'See you next week',
      fr: 'À la semaine prochaine',
      it: 'Ci vediamo la settimana prossima',
      de: 'Bis nächste Woche',
      ja: { t: '来週また会いましょう', lec: 'らいしゅうまたあいましょう', rom: 'raishū mata aimashō', alt: [{ t: 'また来週', lec: 'またらいしゅう', rom: 'mata raishū', reg: 'informal' }] },
      ko: { t: '다음 주에 봬요', rom: 'daeum jue bwaeyo', alt: [{ t: '다음 주에 만나요', rom: 'daeum jue mannayo' }] },
      zh: { t: '下星期见', rom: 'xià xīngqī jiàn', lit: 'la próxima semana ver' }
    }
  ]
});
