/* Vocabulario · Días, meses y estaciones: de lunes a domingo, de enero a diciembre */
LINGO.tema('calendario', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    ja: 'Los días de la semana llevan 曜日 y un elemento: luna, fuego, agua, madera, metal, tierra y sol. Los meses son simplemente «mes uno», «mes dos»…',
    ko: 'Los días terminan en 요일 con el mismo sistema de elementos que el japonés. Los meses se escriben con cifra + 월: 1월 se lee irwol.',
    zh: 'Los días son «semana + número» (星期一 = lunes, lit. «semana uno») y los meses «número + mes» (一月 = enero).'
  },
  items: [
    /* ---------- Días de la semana ---------- */
    {
      id: 'lunes', nivel: 1, grupo: 'Días de la semana', nota: 'En inglés y alemán los días se escriben con mayúscula; en español, francés e italiano, con minúscula.',
      es: { t: 'lunes', ej: 'El lunes empiezo un trabajo nuevo.', nota: 'Se usa con artículo: el lunes, los lunes.' },
      en: { t: 'Monday', ej: 'I start a new job on Monday.' },
      fr: { t: 'lundi', ej: 'Je commence un nouveau travail lundi.' },
      it: { t: 'lunedì', ej: 'Lunedì comincio un nuovo lavoro.' },
      de: { t: 'Montag', ej: 'Am Montag fange ich einen neuen Job an.', nota: 'Todos los días son masculinos: der Montag.' },
      ja: { t: '月曜日', lec: 'げつようび', rom: 'getsuyōbi', lit: 'día de la luna', ej: '月曜日から新しい仕事です。', ejrom: 'getsuyōbi kara atarashii shigoto desu' },
      ko: { t: '월요일', rom: 'woryoil', lit: 'día de la luna', ej: '월요일부터 새 일을 시작해요.', ejrom: 'woryoilbuteo sae ireul sijakaeyo' },
      zh: { t: '星期一', rom: 'xīngqīyī', lit: 'semana uno', ej: '我星期一开始新工作。', ejrom: 'wǒ xīngqīyī kāishǐ xīn gōngzuò' }
    },
    {
      id: 'martes', nivel: 1, grupo: 'Días de la semana',
      es: { t: 'martes', ej: 'Los martes tengo clase de yoga.' },
      en: { t: 'Tuesday', ej: 'I have yoga on Tuesdays.' },
      fr: { t: 'mardi', ej: 'Le mardi, j\'ai cours de yoga.' },
      it: { t: 'martedì', ej: 'Il martedì ho lezione di yoga.' },
      de: { t: 'Dienstag', ej: 'Dienstags habe ich Yoga.', nota: 'Para la costumbre («los martes») se usa el adverbio en minúscula: dienstags.' },
      ja: { t: '火曜日', lec: 'かようび', rom: 'kayōbi', lit: 'día del fuego', ej: '火曜日にヨガがあります。', ejrom: 'kayōbi ni yoga ga arimasu' },
      ko: { t: '화요일', rom: 'hwayoil', lit: 'día del fuego', ej: '화요일마다 요가 수업이 있어요.', ejrom: 'hwayoilmada yoga sueobi isseoyo' },
      zh: { t: '星期二', rom: 'xīngqī\'èr', lit: 'semana dos', ej: '我星期二有瑜伽课。', ejrom: 'wǒ xīngqī\'èr yǒu yújiā kè' }
    },
    {
      id: 'miercoles', nivel: 1, grupo: 'Días de la semana',
      es: { t: 'miércoles', ej: 'El miércoles es mi cumpleaños.' },
      en: { t: 'Wednesday', ej: 'My birthday is on Wednesday.' },
      fr: { t: 'mercredi', ej: 'Mon anniversaire, c\'est mercredi.' },
      it: { t: 'mercoledì', ej: 'Mercoledì è il mio compleanno.' },
      de: { t: 'Mittwoch', ej: 'Am Mittwoch habe ich Geburtstag.' },
      ja: { t: '水曜日', lec: 'すいようび', rom: 'suiyōbi', lit: 'día del agua', ej: '水曜日は私の誕生日です。', ejrom: 'suiyōbi wa watashi no tanjōbi desu' },
      ko: { t: '수요일', rom: 'suyoil', lit: 'día del agua', ej: '수요일이 제 생일이에요.', ejrom: 'suyoiri je saengirieyo' },
      zh: { t: '星期三', rom: 'xīngqīsān', lit: 'semana tres', ej: '星期三是我的生日。', ejrom: 'xīngqīsān shì wǒ de shēngrì' }
    },
    {
      id: 'jueves', nivel: 1, grupo: 'Días de la semana',
      es: { t: 'jueves', ej: 'Nos vemos el jueves.' },
      en: { t: 'Thursday', ej: 'See you on Thursday.' },
      fr: { t: 'jeudi', ej: 'On se voit jeudi.' },
      it: { t: 'giovedì', ej: 'Ci vediamo giovedì.' },
      de: { t: 'Donnerstag', ej: 'Wir sehen uns am Donnerstag.' },
      ja: { t: '木曜日', lec: 'もくようび', rom: 'mokuyōbi', lit: 'día de la madera', ej: '木曜日に会いましょう。', ejrom: 'mokuyōbi ni aimashō' },
      ko: { t: '목요일', rom: 'mogyoil', lit: 'día de la madera', ej: '목요일에 만나요.', ejrom: 'mogyoire mannayo' },
      zh: { t: '星期四', rom: 'xīngqīsì', lit: 'semana cuatro', ej: '我们星期四见。', ejrom: 'wǒmen xīngqīsì jiàn' }
    },
    {
      id: 'viernes', nivel: 1, grupo: 'Días de la semana',
      es: { t: 'viernes', ej: 'El viernes salimos a cenar.' },
      en: { t: 'Friday', ej: 'On Friday we\'re going out for dinner.' },
      fr: { t: 'vendredi', ej: 'Vendredi, on va au restaurant.' },
      it: { t: 'venerdì', ej: 'Venerdì andiamo a cena fuori.' },
      de: { t: 'Freitag', ej: 'Am Freitag gehen wir essen.' },
      ja: { t: '金曜日', lec: 'きんようび', rom: 'kin\'yōbi', lit: 'día del metal', ej: '金曜日に食事に行きます。', ejrom: 'kin\'yōbi ni shokuji ni ikimasu' },
      ko: { t: '금요일', rom: 'geumyoil', lit: 'día del metal', ej: '금요일에 외식해요.', ejrom: 'geumyoire oesikaeyo' },
      zh: { t: '星期五', rom: 'xīngqīwǔ', lit: 'semana cinco', ej: '星期五我们出去吃饭。', ejrom: 'xīngqīwǔ wǒmen chūqù chīfàn' }
    },
    {
      id: 'sabado', nivel: 1, grupo: 'Días de la semana',
      es: { t: 'sábado', ej: 'El sábado no trabajo.' },
      en: { t: 'Saturday', ej: 'I don\'t work on Saturdays.' },
      fr: { t: 'samedi', ej: 'Je ne travaille pas le samedi.' },
      it: { t: 'sabato', ej: 'Il sabato non lavoro.' },
      de: { t: 'Samstag', ej: 'Am Samstag arbeite ich nicht.', alt: [{ t: 'Sonnabend', zona: 'norte y este de Alemania' }] },
      ja: { t: '土曜日', lec: 'どようび', rom: 'doyōbi', lit: 'día de la tierra', ej: '土曜日は仕事が休みです。', ejrom: 'doyōbi wa shigoto ga yasumi desu' },
      ko: { t: '토요일', rom: 'toyoil', lit: 'día de la tierra', ej: '토요일에는 일 안 해요.', ejrom: 'toyoireneun il an haeyo' },
      zh: { t: '星期六', rom: 'xīngqīliù', lit: 'semana seis', ej: '我星期六不上班。', ejrom: 'wǒ xīngqīliù bú shàngbān' }
    },
    {
      id: 'domingo', nivel: 1, grupo: 'Días de la semana',
      es: { t: 'domingo', ej: 'Los domingos comemos en familia.' },
      en: { t: 'Sunday', ej: 'On Sundays we eat together as a family.' },
      fr: { t: 'dimanche', ej: 'Le dimanche, on mange en famille.' },
      it: { t: 'domenica', ej: 'La domenica pranziamo con la famiglia.' },
      de: { t: 'Sonntag', ej: 'Am Sonntag essen wir mit der Familie.' },
      ja: { t: '日曜日', lec: 'にちようび', rom: 'nichiyōbi', lit: 'día del sol', ej: '日曜日は家族と食事をします。', ejrom: 'nichiyōbi wa kazoku to shokuji o shimasu' },
      ko: { t: '일요일', rom: 'iryoil', lit: 'día del sol', ej: '일요일에는 가족이랑 밥을 먹어요.', ejrom: 'iryoireneun gajogirang babeul meogeoyo' },
      zh: { t: '星期日', rom: 'xīngqīrì', lit: 'semana sol', ej: '星期日我和家人一起吃饭。', ejrom: 'xīngqīrì wǒ hé jiārén yìqǐ chīfàn', alt: [{ t: '星期天', rom: 'xīngqītiān', nota: 'más coloquial' }] }
    },
    /* ---------- Meses ---------- */
    {
      id: 'enero', nivel: 2, grupo: 'Meses', nota: 'Como los días: mayúscula en inglés y alemán, minúscula en español, francés e italiano.',
      es: 'enero',
      en: 'January',
      fr: 'janvier',
      it: 'gennaio',
      de: 'Januar',
      ja: { t: '一月', lec: 'いちがつ', rom: 'ichigatsu', lit: 'mes uno' },
      ko: { t: '1월', rom: 'irwol', lit: 'mes uno', nota: 'Los meses se escriben con cifra + 월 «mes» y se leen en sinocoreano.' },
      zh: { t: '一月', rom: 'yīyuè', lit: 'mes uno' }
    },
    {
      id: 'febrero', nivel: 2, grupo: 'Meses',
      es: 'febrero',
      en: 'February',
      fr: 'février',
      it: 'febbraio',
      de: 'Februar',
      ja: { t: '二月', lec: 'にがつ', rom: 'nigatsu', lit: 'mes dos' },
      ko: { t: '2월', rom: 'iwol', lit: 'mes dos' },
      zh: { t: '二月', rom: 'èryuè', lit: 'mes dos' }
    },
    {
      id: 'marzo', nivel: 2, grupo: 'Meses',
      es: 'marzo',
      en: 'March',
      fr: 'mars',
      it: 'marzo',
      de: 'März',
      ja: { t: '三月', lec: 'さんがつ', rom: 'sangatsu', lit: 'mes tres' },
      ko: { t: '3월', rom: 'samwol', lit: 'mes tres' },
      zh: { t: '三月', rom: 'sānyuè', lit: 'mes tres' }
    },
    {
      id: 'abril', nivel: 2, grupo: 'Meses',
      es: 'abril',
      en: 'April',
      fr: 'avril',
      it: 'aprile',
      de: 'April',
      ja: { t: '四月', lec: 'しがつ', rom: 'shigatsu', lit: 'mes cuatro', nota: 'Ojo: se lee shi, no yon.' },
      ko: { t: '4월', rom: 'sawol', lit: 'mes cuatro' },
      zh: { t: '四月', rom: 'sìyuè', lit: 'mes cuatro' }
    },
    {
      id: 'mayo', nivel: 2, grupo: 'Meses',
      es: 'mayo',
      en: 'May',
      fr: 'mai',
      it: 'maggio',
      de: 'Mai',
      ja: { t: '五月', lec: 'ごがつ', rom: 'gogatsu', lit: 'mes cinco' },
      ko: { t: '5월', rom: 'owol', lit: 'mes cinco' },
      zh: { t: '五月', rom: 'wǔyuè', lit: 'mes cinco' }
    },
    {
      id: 'junio', nivel: 2, grupo: 'Meses',
      es: 'junio',
      en: 'June',
      fr: 'juin',
      it: 'giugno',
      de: 'Juni',
      ja: { t: '六月', lec: 'ろくがつ', rom: 'rokugatsu', lit: 'mes seis' },
      ko: { t: '6월', rom: 'yuwol', lit: 'mes seis', nota: 'Excepción: no se dice yukwol.' },
      zh: { t: '六月', rom: 'liùyuè', lit: 'mes seis' }
    },
    {
      id: 'julio', nivel: 2, grupo: 'Meses',
      es: 'julio',
      en: 'July',
      fr: 'juillet',
      it: 'luglio',
      de: 'Juli',
      ja: { t: '七月', lec: 'しちがつ', rom: 'shichigatsu', lit: 'mes siete', nota: 'Ojo: se lee shichi, no nana.' },
      ko: { t: '7월', rom: 'chirwol', lit: 'mes siete' },
      zh: { t: '七月', rom: 'qīyuè', lit: 'mes siete' }
    },
    {
      id: 'agosto', nivel: 2, grupo: 'Meses',
      es: 'agosto',
      en: 'August',
      fr: 'août',
      it: 'agosto',
      de: 'August',
      ja: { t: '八月', lec: 'はちがつ', rom: 'hachigatsu', lit: 'mes ocho' },
      ko: { t: '8월', rom: 'parwol', lit: 'mes ocho' },
      zh: { t: '八月', rom: 'bāyuè', lit: 'mes ocho' }
    },
    {
      id: 'septiembre', nivel: 2, grupo: 'Meses',
      es: 'septiembre',
      en: 'September',
      fr: 'septembre',
      it: 'settembre',
      de: 'September',
      ja: { t: '九月', lec: 'くがつ', rom: 'kugatsu', lit: 'mes nueve', nota: 'Ojo: se lee ku, no kyū.' },
      ko: { t: '9월', rom: 'guwol', lit: 'mes nueve' },
      zh: { t: '九月', rom: 'jiǔyuè', lit: 'mes nueve' }
    },
    {
      id: 'octubre', nivel: 2, grupo: 'Meses',
      es: 'octubre',
      en: 'October',
      fr: 'octobre',
      it: 'ottobre',
      de: 'Oktober',
      ja: { t: '十月', lec: 'じゅうがつ', rom: 'jūgatsu', lit: 'mes diez' },
      ko: { t: '10월', rom: 'siwol', lit: 'mes diez', nota: 'Excepción: no se dice sipwol.' },
      zh: { t: '十月', rom: 'shíyuè', lit: 'mes diez' }
    },
    {
      id: 'noviembre', nivel: 2, grupo: 'Meses',
      es: 'noviembre',
      en: 'November',
      fr: 'novembre',
      it: 'novembre',
      de: 'November',
      ja: { t: '十一月', lec: 'じゅういちがつ', rom: 'jūichigatsu', lit: 'mes once' },
      ko: { t: '11월', rom: 'sibirwol', lit: 'mes once', nota: 'Se pronuncia con enlace: la ㄹ final pasa a la sílaba siguiente.' },
      zh: { t: '十一月', rom: 'shíyīyuè', lit: 'mes once' }
    },
    {
      id: 'diciembre', nivel: 2, grupo: 'Meses',
      es: 'diciembre',
      en: 'December',
      fr: 'décembre',
      it: 'dicembre',
      de: 'Dezember',
      ja: { t: '十二月', lec: 'じゅうにがつ', rom: 'jūnigatsu', lit: 'mes doce' },
      ko: { t: '12월', rom: 'sibiwol', lit: 'mes doce' },
      zh: { t: '十二月', rom: 'shí\'èryuè', lit: 'mes doce' }
    },
    /* ---------- Estaciones y momentos ---------- */
    {
      id: 'primavera', nivel: 2, grupo: 'Estaciones y momentos',
      es: { t: 'la primavera', gen: 'f' },
      en: 'spring',
      fr: { t: 'le printemps', gen: 'm', nota: 'Masculino a pesar de la s final.' },
      it: { t: 'la primavera', gen: 'f' },
      de: { t: 'der Frühling', gen: 'm', pl: 'die Frühlinge' },
      ja: { t: '春', lec: 'はる', rom: 'haru' },
      ko: { t: '봄', rom: 'bom' },
      zh: { t: '春天', rom: 'chūntiān' }
    },
    {
      id: 'verano', nivel: 2, grupo: 'Estaciones y momentos',
      es: { t: 'el verano', gen: 'm' },
      en: 'summer',
      fr: { t: 'l\'été', gen: 'm' },
      it: { t: 'l\'estate', gen: 'f' },
      de: { t: 'der Sommer', gen: 'm', pl: 'die Sommer' },
      ja: { t: '夏', lec: 'なつ', rom: 'natsu' },
      ko: { t: '여름', rom: 'yeoreum' },
      zh: { t: '夏天', rom: 'xiàtiān' }
    },
    {
      id: 'otono', nivel: 2, grupo: 'Estaciones y momentos',
      es: { t: 'el otoño', gen: 'm' },
      en: { t: 'fall', alt: [{ t: 'autumn', zona: 'Reino Unido', nota: 'también frecuente escrito en EE. UU.' }] },
      fr: { t: 'l\'automne', gen: 'm' },
      it: { t: 'l\'autunno', gen: 'm' },
      de: { t: 'der Herbst', gen: 'm', pl: 'die Herbste' },
      ja: { t: '秋', lec: 'あき', rom: 'aki' },
      ko: { t: '가을', rom: 'gaeul' },
      zh: { t: '秋天', rom: 'qiūtiān' }
    },
    {
      id: 'invierno', nivel: 2, grupo: 'Estaciones y momentos',
      es: { t: 'el invierno', gen: 'm' },
      en: 'winter',
      fr: { t: 'l\'hiver', gen: 'm' },
      it: { t: 'l\'inverno', gen: 'm' },
      de: { t: 'der Winter', gen: 'm', pl: 'die Winter' },
      ja: { t: '冬', lec: 'ふゆ', rom: 'fuyu' },
      ko: { t: '겨울', rom: 'gyeoul' },
      zh: { t: '冬天', rom: 'dōngtiān' }
    },
    {
      id: 'fin-de-semana', nivel: 1, grupo: 'Estaciones y momentos',
      es: { t: 'el fin de semana', gen: 'm', ej: '¿Qué haces el fin de semana?' },
      en: { t: 'weekend', ej: 'What are you doing this weekend?' },
      fr: { t: 'le week-end', gen: 'm', ej: 'Qu\'est-ce que tu fais ce week-end ?' },
      it: { t: 'il fine settimana', gen: 'm', ej: 'Cosa fai questo fine settimana?', nota: 'Invariable en plural; también se oye il weekend.', alt: [{ t: 'il weekend', gen: 'm' }] },
      de: { t: 'das Wochenende', gen: 'n', pl: 'die Wochenenden', ej: 'Was machst du am Wochenende?' },
      ja: { t: '週末', lec: 'しゅうまつ', rom: 'shūmatsu', ej: '週末は何をしますか。', ejrom: 'shūmatsu wa nani o shimasu ka' },
      ko: { t: '주말', rom: 'jumal', ej: '주말에 뭐 해요?', ejrom: 'jumare mwo haeyo' },
      zh: { t: '周末', rom: 'zhōumò', ej: '你周末做什么？', ejrom: 'nǐ zhōumò zuò shénme' }
    }
  ]
});
