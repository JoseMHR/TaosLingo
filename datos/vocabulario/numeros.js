/* Vocabulario · Números: del 0 al 10 000 y cómo se forman en cada idioma */
LINGO.tema('numeros', {
  claves: {
    de: 'Desde el 21 se invierte el orden: 25 = fünfundzwanzig, lit. «cinco y veinte».',
    fr: 'El francés cuenta de veinte en veinte: 70 = soixante-dix, 80 = quatre-vingts, 90 = quatre-vingt-dix.',
    ja: 'Los números grandes se agrupan de diez mil en diez mil: 万 (man) = 10 000 es una unidad propia.',
    ko: 'Hay dos sistemas: el sinocoreano (일, 이, 삼) para dinero, minutos, fechas y teléfonos, y el nativo (하나, 둘, 셋) para contar cosas, las horas y la edad.',
    zh: 'Los números grandes se agrupan de diez mil en diez mil: 万 (wàn) = 10 000; un millón es «cien diezmiles».'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    /* ---------- Del 0 al 10 ---------- */
    {
      id: 'cero', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'cero', ej: 'Hoy hace cero grados.' },
      en: { t: 'zero', ej: 'It is zero degrees today.' },
      fr: { t: 'zéro', ej: 'Il fait zéro degré aujourd\'hui.' },
      it: { t: 'zero', ej: 'Oggi ci sono zero gradi.' },
      de: { t: 'null', ej: 'Heute haben wir null Grad.' },
      ja: { t: 'ゼロ', rom: 'zero', ej: '今日はゼロ度です。', ejrom: 'kyō wa zero do desu', alt: [{ t: '零', lec: 'れい', rom: 'rei', nota: 'más formal' }] },
      ko: { t: '영', rom: 'yeong', ej: '오늘은 영도예요.', ejrom: 'oneureun yeongdoyeyo', alt: [{ t: '공', rom: 'gong', nota: 'en números de teléfono' }] },
      zh: { t: '零', rom: 'líng', ej: '今天是零度。', ejrom: 'jīntiān shì líng dù' }
    },
    {
      id: 'uno', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'uno', ej: 'Solo tengo uno.' },
      en: { t: 'one', ej: 'I only have one.' },
      fr: { t: 'un', ej: 'Un café, s\'il vous plaît.' },
      it: { t: 'uno', ej: 'Ne ho solo uno.', nota: 'Delante de sustantivo: un, una.' },
      de: { t: 'eins', ej: 'Ich habe nur eins.', nota: 'Delante de sustantivo se flexiona: ein, eine.' },
      ja: { t: '一', lec: 'いち', rom: 'ichi', ej: '一、二、三と数えます。', ejrom: 'ichi, ni, san to kazoemasu' },
      ko: { t: '일', rom: 'il', ej: '일 더하기 일은 이예요.', ejrom: 'il deohagi ireun iyeyo', nota: 'El coreano tiene dos sistemas de números: el sinocoreano (일, 이, 삼…) para dinero, minutos, fechas y teléfonos, y el nativo (하나, 둘, 셋…) para contar cosas, decir la hora (한 시, la una) y la edad.', alt: [{ t: '하나', rom: 'hana', nota: 'sistema nativo' }] },
      zh: { t: '一', rom: 'yī', ej: '一加一等于二。', ejrom: 'yī jiā yī děngyú èr' }
    },
    {
      id: 'dos', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'dos', ej: 'Para dos personas, por favor.' },
      en: { t: 'two', ej: 'A table for two, please.' },
      fr: { t: 'deux', ej: 'Une table pour deux, s\'il vous plaît.' },
      it: { t: 'due', ej: 'Un tavolo per due, per favore.' },
      de: { t: 'zwei', ej: 'Einen Tisch für zwei, bitte.' },
      ja: { t: '二', lec: 'に', rom: 'ni', ej: '二番線から出ます。', ejrom: 'nibansen kara demasu' },
      ko: { t: '이', rom: 'i', ej: '이천 원이에요.', ejrom: 'icheon wonieyo', alt: [{ t: '둘', rom: 'dul', nota: 'sistema nativo' }] },
      zh: { t: '二', rom: 'èr', ej: '二月很冷。', ejrom: 'èryuè hěn lěng', alt: [{ t: '两', rom: 'liǎng', nota: 'delante de clasificador: 两个人, dos personas' }] }
    },
    {
      id: 'tres', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'tres', ej: 'Tengo tres hijos.' },
      en: { t: 'three', ej: 'I have three children.' },
      fr: { t: 'trois', ej: 'J\'ai trois enfants.' },
      it: { t: 'tre', ej: 'Ho tre figli.' },
      de: { t: 'drei', ej: 'Ich habe drei Kinder.' },
      ja: { t: '三', lec: 'さん', rom: 'san', ej: '子供が三人います。', ejrom: 'kodomo ga sannin imasu' },
      ko: { t: '삼', rom: 'sam', ej: '삼천 원이에요.', ejrom: 'samcheon wonieyo', alt: [{ t: '셋', rom: 'set', nota: 'sistema nativo' }] },
      zh: { t: '三', rom: 'sān', ej: '我有三个孩子。', ejrom: 'wǒ yǒu sān ge háizi' }
    },
    {
      id: 'cuatro', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'cuatro', ej: 'Somos cuatro en casa.' },
      en: { t: 'four', ej: 'There are four of us.' },
      fr: { t: 'quatre', ej: 'Nous sommes quatre à la maison.' },
      it: { t: 'quattro', ej: 'Siamo quattro in casa.' },
      de: { t: 'vier', ej: 'Wir sind vier Personen.' },
      ja: { t: '四', lec: 'よん', rom: 'yon', ej: '家族は四人です。', ejrom: 'kazoku wa yonin desu', alt: [{ t: '四', lec: 'し', rom: 'shi', nota: 'se evita a menudo: suena como 死, muerte' }] },
      ko: { t: '사', rom: 'sa', ej: '사 번 버스를 타요.', ejrom: 'sa beon beoseureul tayo', alt: [{ t: '넷', rom: 'net', nota: 'sistema nativo' }] },
      zh: { t: '四', rom: 'sì', ej: '我家有四口人。', ejrom: 'wǒ jiā yǒu sì kǒu rén' }
    },
    {
      id: 'cinco', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'cinco', ej: 'Trabajo cinco días a la semana.' },
      en: { t: 'five', ej: 'I work five days a week.' },
      fr: { t: 'cinq', ej: 'Je travaille cinq jours par semaine.' },
      it: { t: 'cinque', ej: 'Lavoro cinque giorni a settimana.' },
      de: { t: 'fünf', ej: 'Ich arbeite fünf Tage pro Woche.' },
      ja: { t: '五', lec: 'ご', rom: 'go', ej: '五時に起きます。', ejrom: 'goji ni okimasu' },
      ko: { t: '오', rom: 'o', ej: '오 번 버스를 타요.', ejrom: 'o beon beoseureul tayo', alt: [{ t: '다섯', rom: 'daseot', nota: 'sistema nativo' }] },
      zh: { t: '五', rom: 'wǔ', ej: '我一周工作五天。', ejrom: 'wǒ yì zhōu gōngzuò wǔ tiān' }
    },
    {
      id: 'seis', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'seis', ej: 'El tren sale a las seis.' },
      en: { t: 'six', ej: 'The train leaves at six.' },
      fr: { t: 'six', ej: 'Le train part à six heures.' },
      it: { t: 'sei', ej: 'Il treno parte alle sei.' },
      de: { t: 'sechs', ej: 'Der Zug fährt um sechs.' },
      ja: { t: '六', lec: 'ろく', rom: 'roku', ej: '電車は六時に出ます。', ejrom: 'densha wa rokuji ni demasu' },
      ko: { t: '육', rom: 'yuk', ej: '육 번 출구로 나가요.', ejrom: 'yuk beon chulguro nagayo', alt: [{ t: '여섯', rom: 'yeoseot', nota: 'sistema nativo' }] },
      zh: { t: '六', rom: 'liù', ej: '火车六点开。', ejrom: 'huǒchē liù diǎn kāi' }
    },
    {
      id: 'siete', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'siete', ej: 'La semana tiene siete días.' },
      en: { t: 'seven', ej: 'The week has seven days.' },
      fr: { t: 'sept', ej: 'La semaine a sept jours.' },
      it: { t: 'sette', ej: 'La settimana ha sette giorni.' },
      de: { t: 'sieben', ej: 'Die Woche hat sieben Tage.' },
      ja: { t: '七', lec: 'なな', rom: 'nana', ej: '一週間は七日です。', ejrom: 'isshūkan wa nanoka desu', alt: [{ t: '七', lec: 'しち', rom: 'shichi' }] },
      ko: { t: '칠', rom: 'chil', ej: '칠 번 버스를 타요.', ejrom: 'chil beon beoseureul tayo', alt: [{ t: '일곱', rom: 'ilgop', nota: 'sistema nativo' }] },
      zh: { t: '七', rom: 'qī', ej: '一周有七天。', ejrom: 'yì zhōu yǒu qī tiān' }
    },
    {
      id: 'ocho', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'ocho', ej: 'El banco abre a las ocho.' },
      en: { t: 'eight', ej: 'The bank opens at eight.' },
      fr: { t: 'huit', ej: 'La banque ouvre à huit heures.' },
      it: { t: 'otto', ej: 'La banca apre alle otto.' },
      de: { t: 'acht', ej: 'Die Bank öffnet um acht Uhr.' },
      ja: { t: '八', lec: 'はち', rom: 'hachi', ej: '銀行は八時に開きます。', ejrom: 'ginkō wa hachiji ni akimasu' },
      ko: { t: '팔', rom: 'pal', ej: '팔 층에 있어요.', ejrom: 'pal cheunge isseoyo', alt: [{ t: '여덟', rom: 'yeodeol', nota: 'sistema nativo' }] },
      zh: { t: '八', rom: 'bā', ej: '银行八点开门。', ejrom: 'yínháng bā diǎn kāimén' }
    },
    {
      id: 'nueve', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'nueve', ej: 'El museo cierra a las nueve.' },
      en: { t: 'nine', ej: 'The museum closes at nine.' },
      fr: { t: 'neuf', ej: 'Le musée ferme à neuf heures.' },
      it: { t: 'nove', ej: 'Il museo chiude alle nove.' },
      de: { t: 'neun', ej: 'Das Museum schließt um neun Uhr.' },
      ja: { t: '九', lec: 'きゅう', rom: 'kyū', ej: 'これは九十円です。', ejrom: 'kore wa kyūjū en desu', alt: [{ t: '九', lec: 'く', rom: 'ku', nota: 'a veces se evita: suena como 苦, sufrimiento' }] },
      ko: { t: '구', rom: 'gu', ej: '구십 원이에요.', ejrom: 'gusip wonieyo', alt: [{ t: '아홉', rom: 'ahop', nota: 'sistema nativo' }] },
      zh: { t: '九', rom: 'jiǔ', ej: '博物馆九点关门。', ejrom: 'bówùguǎn jiǔ diǎn guānmén' }
    },
    {
      id: 'diez', nivel: 1, grupo: 'Del 0 al 10',
      es: { t: 'diez', ej: 'Cuesta diez euros.' },
      en: { t: 'ten', ej: 'It costs ten euros.' },
      fr: { t: 'dix', ej: 'Ça coûte dix euros.' },
      it: { t: 'dieci', ej: 'Costa dieci euro.' },
      de: { t: 'zehn', ej: 'Das kostet zehn Euro.' },
      ja: { t: '十', lec: 'じゅう', rom: 'jū', ej: 'これは十ドルです。', ejrom: 'kore wa jū doru desu' },
      ko: { t: '십', rom: 'sip', ej: '삼십 분 걸려요.', ejrom: 'samsip bun geollyeoyo', alt: [{ t: '열', rom: 'yeol', nota: 'sistema nativo' }] },
      zh: { t: '十', rom: 'shí', ej: '这个十块钱。', ejrom: 'zhège shí kuài qián' }
    },
    /* ---------- Del 11 al 20 ---------- */
    {
      id: 'once', nivel: 2, grupo: 'Del 11 al 20',
      es: 'once',
      en: 'eleven',
      fr: 'onze',
      it: 'undici',
      de: 'elf',
      ja: { t: '十一', lec: 'じゅういち', rom: 'jūichi', lit: 'diez uno' },
      ko: { t: '십일', rom: 'sibil', alt: [{ t: '열하나', rom: 'yeolhana', nota: 'sistema nativo' }] },
      zh: { t: '十一', rom: 'shíyī', lit: 'diez uno' }
    },
    {
      id: 'doce', nivel: 2, grupo: 'Del 11 al 20',
      es: 'doce',
      en: 'twelve',
      fr: 'douze',
      it: 'dodici',
      de: 'zwölf',
      ja: { t: '十二', lec: 'じゅうに', rom: 'jūni' },
      ko: { t: '십이', rom: 'sibi', alt: [{ t: '열둘', rom: 'yeoldul', nota: 'sistema nativo' }] },
      zh: { t: '十二', rom: 'shí\'èr' }
    },
    {
      id: 'trece', nivel: 2, grupo: 'Del 11 al 20', nota: 'En inglés y alemán, del 13 al 19 se forman como «tres-diez» (thirteen, dreizehn). En es, fr e it, trece/treize/tredici vienen del latín «tres-diez», pero desde el 16-17 se dice «diez y…» (dieciséis, dix-sept, diciassette). En ja, ko y zh es siempre «diez tres».',
      es: 'trece',
      en: { t: 'thirteen', lit: 'tres-diez' },
      fr: { t: 'treize', lit: 'tres-diez' },
      it: { t: 'tredici', lit: 'tres-diez' },
      de: { t: 'dreizehn', lit: 'tres-diez' },
      ja: { t: '十三', lec: 'じゅうさん', rom: 'jūsan', lit: 'diez tres' },
      ko: { t: '십삼', rom: 'sipsam', alt: [{ t: '열셋', rom: 'yeolset', nota: 'sistema nativo' }] },
      zh: { t: '十三', rom: 'shísān', lit: 'diez tres' }
    },
    {
      id: 'catorce', nivel: 2, grupo: 'Del 11 al 20',
      es: 'catorce',
      en: 'fourteen',
      fr: 'quatorze',
      it: 'quattordici',
      de: 'vierzehn',
      ja: { t: '十四', lec: 'じゅうよん', rom: 'jūyon' },
      ko: { t: '십사', rom: 'sipsa', alt: [{ t: '열넷', rom: 'yeollet', nota: 'sistema nativo' }] },
      zh: { t: '十四', rom: 'shísì' }
    },
    {
      id: 'quince', nivel: 2, grupo: 'Del 11 al 20',
      es: 'quince',
      en: 'fifteen',
      fr: 'quinze',
      it: 'quindici',
      de: 'fünfzehn',
      ja: { t: '十五', lec: 'じゅうご', rom: 'jūgo' },
      ko: { t: '십오', rom: 'sibo', alt: [{ t: '열다섯', rom: 'yeoldaseot', nota: 'sistema nativo' }] },
      zh: { t: '十五', rom: 'shíwǔ' }
    },
    {
      id: 'dieciseis', nivel: 2, grupo: 'Del 11 al 20',
      es: 'dieciséis',
      en: 'sixteen',
      fr: 'seize',
      it: 'sedici',
      de: 'sechzehn',
      ja: { t: '十六', lec: 'じゅうろく', rom: 'jūroku' },
      ko: { t: '십육', rom: 'simnyuk', alt: [{ t: '열여섯', rom: 'yeollyeoseot', nota: 'sistema nativo' }] },
      zh: { t: '十六', rom: 'shíliù' }
    },
    {
      id: 'diecisiete', nivel: 2, grupo: 'Del 11 al 20',
      es: 'diecisiete',
      en: 'seventeen',
      fr: { t: 'dix-sept', lit: 'diez-siete' },
      it: 'diciassette',
      de: 'siebzehn',
      ja: { t: '十七', lec: 'じゅうなな', rom: 'jūnana', alt: [{ t: '十七', lec: 'じゅうしち', rom: 'jūshichi' }] },
      ko: { t: '십칠', rom: 'sipchil', alt: [{ t: '열일곱', rom: 'yeorilgop', nota: 'sistema nativo' }] },
      zh: { t: '十七', rom: 'shíqī' }
    },
    {
      id: 'dieciocho', nivel: 2, grupo: 'Del 11 al 20',
      es: 'dieciocho',
      en: 'eighteen',
      fr: 'dix-huit',
      it: 'diciotto',
      de: 'achtzehn',
      ja: { t: '十八', lec: 'じゅうはち', rom: 'jūhachi' },
      ko: { t: '십팔', rom: 'sippal', alt: [{ t: '열여덟', rom: 'yeollyeodeol', nota: 'sistema nativo' }] },
      zh: { t: '十八', rom: 'shíbā' }
    },
    {
      id: 'diecinueve', nivel: 2, grupo: 'Del 11 al 20',
      es: 'diecinueve',
      en: 'nineteen',
      fr: 'dix-neuf',
      it: 'diciannove',
      de: 'neunzehn',
      ja: { t: '十九', lec: 'じゅうきゅう', rom: 'jūkyū' },
      ko: { t: '십구', rom: 'sipgu', alt: [{ t: '열아홉', rom: 'yeorahop', nota: 'sistema nativo' }] },
      zh: { t: '十九', rom: 'shíjiǔ' }
    },
    {
      id: 'veinte', nivel: 2, grupo: 'Del 11 al 20',
      es: 'veinte',
      en: 'twenty',
      fr: 'vingt',
      it: 'venti',
      de: 'zwanzig',
      ja: { t: '二十', lec: 'にじゅう', rom: 'nijū', lit: 'dos diez' },
      ko: { t: '이십', rom: 'isip', lit: 'dos diez', alt: [{ t: '스물', rom: 'seumul', nota: 'sistema nativo' }] },
      zh: { t: '二十', rom: 'èrshí', lit: 'dos diez' }
    },
    /* ---------- Las decenas ---------- */
    {
      id: 'treinta', nivel: 2, grupo: 'Las decenas',
      es: 'treinta',
      en: 'thirty',
      fr: 'trente',
      it: 'trenta',
      de: { t: 'dreißig', nota: 'Desde el 21 se invierte el orden: 25 = fünfundzwanzig, lit. «cinco y veinte».' },
      ja: { t: '三十', lec: 'さんじゅう', rom: 'sanjū', lit: 'tres diez' },
      ko: { t: '삼십', rom: 'samsip', alt: [{ t: '서른', rom: 'seoreun', nota: 'sistema nativo' }] },
      zh: { t: '三十', rom: 'sānshí', lit: 'tres diez' }
    },
    {
      id: 'cuarenta', nivel: 2, grupo: 'Las decenas',
      es: 'cuarenta',
      en: { t: 'forty', nota: 'Ojo: sin u, a diferencia de four.' },
      fr: 'quarante',
      it: 'quaranta',
      de: 'vierzig',
      ja: { t: '四十', lec: 'よんじゅう', rom: 'yonjū' },
      ko: { t: '사십', rom: 'sasip', alt: [{ t: '마흔', rom: 'maheun', nota: 'sistema nativo' }] },
      zh: { t: '四十', rom: 'sìshí' }
    },
    {
      id: 'cincuenta', nivel: 2, grupo: 'Las decenas',
      es: 'cincuenta',
      en: 'fifty',
      fr: 'cinquante',
      it: 'cinquanta',
      de: 'fünfzig',
      ja: { t: '五十', lec: 'ごじゅう', rom: 'gojū' },
      ko: { t: '오십', rom: 'osip', alt: [{ t: '쉰', rom: 'swin', nota: 'sistema nativo' }] },
      zh: { t: '五十', rom: 'wǔshí' }
    },
    {
      id: 'sesenta', nivel: 2, grupo: 'Las decenas',
      es: 'sesenta',
      en: 'sixty',
      fr: 'soixante',
      it: 'sessanta',
      de: 'sechzig',
      ja: { t: '六十', lec: 'ろくじゅう', rom: 'rokujū' },
      ko: { t: '육십', rom: 'yuksip', alt: [{ t: '예순', rom: 'yesun', nota: 'sistema nativo' }] },
      zh: { t: '六十', rom: 'liùshí' }
    },
    {
      id: 'setenta', nivel: 2, grupo: 'Las decenas',
      es: 'setenta',
      en: 'seventy',
      fr: { t: 'soixante-dix', lit: 'sesenta-diez', nota: 'El francés sigue sumando sobre 60: 71 = soixante et onze.', alt: [{ t: 'septante', zona: 'Bélgica y Suiza' }] },
      it: 'settanta',
      de: 'siebzig',
      ja: { t: '七十', lec: 'ななじゅう', rom: 'nanajū', alt: [{ t: '七十', lec: 'しちじゅう', rom: 'shichijū' }] },
      ko: { t: '칠십', rom: 'chilsip', alt: [{ t: '일흔', rom: 'ilheun', nota: 'sistema nativo' }] },
      zh: { t: '七十', rom: 'qīshí' }
    },
    {
      id: 'ochenta', nivel: 2, grupo: 'Las decenas',
      es: 'ochenta',
      en: 'eighty',
      fr: { t: 'quatre-vingts', lit: 'cuatro veintes', nota: 'El francés multiplica: 4 × 20. Con número detrás pierde la s: quatre-vingt-un.' },
      it: 'ottanta',
      de: 'achtzig',
      ja: { t: '八十', lec: 'はちじゅう', rom: 'hachijū' },
      ko: { t: '팔십', rom: 'palsip', alt: [{ t: '여든', rom: 'yeodeun', nota: 'sistema nativo' }] },
      zh: { t: '八十', rom: 'bāshí' }
    },
    {
      id: 'noventa', nivel: 2, grupo: 'Las decenas',
      es: 'noventa',
      en: 'ninety',
      fr: { t: 'quatre-vingt-dix', lit: 'cuatro-veinte-diez', nota: 'Lo más retorcido del francés: 4 × 20 + 10.', alt: [{ t: 'nonante', zona: 'Bélgica y Suiza' }] },
      it: 'novanta',
      de: 'neunzig',
      ja: { t: '九十', lec: 'きゅうじゅう', rom: 'kyūjū' },
      ko: { t: '구십', rom: 'gusip', alt: [{ t: '아흔', rom: 'aheun', nota: 'sistema nativo' }] },
      zh: { t: '九十', rom: 'jiǔshí' }
    },
    {
      id: 'cien', nivel: 2, grupo: 'Las decenas',
      es: { t: 'cien', nota: 'Delante de sustantivo y de mil o millones se dice cien (cien euros, cien mil); ciento solo cuando sigue otra cifra (ciento uno).' },
      en: 'one hundred',
      fr: 'cent',
      it: 'cento',
      de: 'hundert',
      ja: { t: '百', lec: 'ひゃく', rom: 'hyaku' },
      ko: { t: '백', rom: 'baek' },
      zh: { t: '一百', rom: 'yìbǎi', lit: 'uno cien', nota: 'El 一 es obligatorio: no se dice 百 a secas.' }
    },
    /* ---------- Centenas y miles ---------- */
    {
      id: 'doscientos', nivel: 3, grupo: 'Centenas y miles',
      es: 'doscientos',
      en: 'two hundred',
      fr: { t: 'deux cents', nota: 'Con s solo si no lleva número detrás: deux cents / deux cent un.' },
      it: 'duecento',
      de: 'zweihundert',
      ja: { t: '二百', lec: 'にひゃく', rom: 'nihyaku' },
      ko: { t: '이백', rom: 'ibaek' },
      zh: { t: '二百', rom: 'èrbǎi', alt: [{ t: '两百', rom: 'liǎngbǎi', nota: 'más coloquial' }] }
    },
    {
      id: 'quinientos', nivel: 3, grupo: 'Centenas y miles',
      es: 'quinientos',
      en: 'five hundred',
      fr: 'cinq cents',
      it: 'cinquecento',
      de: 'fünfhundert',
      ja: { t: '五百', lec: 'ごひゃく', rom: 'gohyaku' },
      ko: { t: '오백', rom: 'obaek' },
      zh: { t: '五百', rom: 'wǔbǎi' }
    },
    {
      id: 'mil', nivel: 2, grupo: 'Centenas y miles',
      es: 'mil',
      en: 'one thousand',
      fr: 'mille',
      it: 'mille',
      de: 'tausend',
      ja: { t: '千', lec: 'せん', rom: 'sen', alt: [{ t: '一千', lec: 'いっせん', rom: 'issen', nota: 'para dejar claro que es exactamente mil' }] },
      ko: { t: '천', rom: 'cheon' },
      zh: { t: '一千', rom: 'yìqiān', lit: 'uno mil' }
    },
    {
      id: 'dos-mil', nivel: 3, grupo: 'Centenas y miles',
      es: 'dos mil',
      en: 'two thousand',
      fr: 'deux mille',
      it: 'duemila',
      de: 'zweitausend',
      ja: { t: '二千', lec: 'にせん', rom: 'nisen' },
      ko: { t: '이천', rom: 'icheon' },
      zh: { t: '两千', rom: 'liǎngqiān', nota: 'Con mil se prefiere 两, no 二.', alt: [{ t: '二千', rom: 'èrqiān' }] }
    },
    {
      id: 'diez-mil', nivel: 3, grupo: 'Centenas y miles', nota: 'En japonés y chino existe una palabra propia para 10 000 (万): los números grandes se piensan de diez mil en diez mil, no de mil en mil.',
      es: 'diez mil',
      en: 'ten thousand',
      fr: 'dix mille',
      it: 'diecimila',
      de: 'zehntausend',
      ja: { t: '一万', lec: 'いちまん', rom: 'ichiman', lit: 'uno diezmil' },
      ko: { t: '만', rom: 'man' },
      zh: { t: '一万', rom: 'yíwàn', lit: 'uno diezmil' }
    },
    {
      id: 'cien-mil', nivel: 3, grupo: 'Centenas y miles',
      es: 'cien mil',
      en: 'one hundred thousand',
      fr: 'cent mille',
      it: 'centomila',
      de: 'hunderttausend',
      ja: { t: '十万', lec: 'じゅうまん', rom: 'jūman', lit: 'diez diezmiles' },
      ko: { t: '십만', rom: 'simman' },
      zh: { t: '十万', rom: 'shíwàn', lit: 'diez diezmiles' }
    },
    {
      id: 'millon', nivel: 3, grupo: 'Centenas y miles',
      es: 'un millón',
      en: 'one million',
      fr: 'un million',
      it: 'un milione',
      de: 'eine Million',
      ja: { t: '百万', lec: 'ひゃくまん', rom: 'hyakuman', lit: 'cien diezmiles' },
      ko: { t: '백만', rom: 'baengman', lit: 'cien diezmiles' },
      zh: { t: '一百万', rom: 'yìbǎiwàn', lit: 'cien diezmiles' }
    },
    /* ---------- Útiles ---------- */
    {
      id: 'primero', nivel: 2, grupo: 'Útiles',
      es: 'primero',
      en: 'first',
      fr: { t: 'premier', nota: 'Femenino: première.' },
      it: 'primo',
      de: 'erste',
      ja: { t: '一番', lec: 'いちばん', rom: 'ichiban', nota: 'En orden formal: 第一 (daiichi).' },
      ko: { t: '첫째', rom: 'cheotjjae', alt: [{ t: '첫 번째', rom: 'cheot beonjjae', nota: 'lo más habitual delante de sustantivo' }] },
      zh: { t: '第一', rom: 'dìyī', lit: 'orden uno' }
    },
    {
      id: 'segundo', nivel: 2, grupo: 'Útiles',
      es: 'segundo',
      en: 'second',
      fr: { t: 'deuxième', alt: [{ t: 'second', nota: 'cuando solo hay dos' }] },
      it: 'secondo',
      de: 'zweite',
      ja: { t: '二番', lec: 'にばん', rom: 'niban' },
      ko: { t: '둘째', rom: 'duljjae' },
      zh: { t: '第二', rom: 'dì\'èr', lit: 'orden dos' }
    },
    {
      id: 'mitad', nivel: 2, grupo: 'Útiles',
      es: { t: 'la mitad', gen: 'f' },
      en: 'half',
      fr: { t: 'la moitié', gen: 'f' },
      it: { t: 'la metà', gen: 'f' },
      de: { t: 'die Hälfte', gen: 'f', pl: 'die Hälften' },
      ja: { t: '半分', lec: 'はんぶん', rom: 'hanbun' },
      ko: { t: '반', rom: 'ban', alt: [{ t: '절반', rom: 'jeolban', nota: '«la mitad de» algo' }] },
      zh: { t: '一半', rom: 'yíbàn' }
    },
    {
      id: 'un-par-de', nivel: 3, grupo: 'Útiles', sentido: 'dos o algunos, cantidad vaga',
      es: 'un par de',
      en: 'a couple of',
      fr: { t: 'deux ou trois', nota: 'Une paire de solo vale para pares reales (une paire de chaussures); para una cantidad vaga se dice deux ou trois o quelques.', alt: [{ t: 'quelques', nota: 'unos cuantos' }] },
      it: 'un paio di',
      de: { t: 'ein paar', nota: 'Con minúscula es cantidad vaga; ein Paar (mayúscula) es exactamente un par, como un par de zapatos.' },
      ja: { t: '二、三', lec: 'にさん', rom: 'nisan', aprox: true, nota: 'Va delante del contador: 二、三日 (nisan nichi) «un par de días», 二、三人 (nisan nin) «un par de personas».' },
      ko: { t: '두세', rom: 'duse', aprox: true, nota: 'Va delante del contador: 두세 개 «un par de cosas».' },
      zh: { t: '两三个', rom: 'liǎng sān ge', aprox: true, nota: 'Se adapta al clasificador: 两三天 «un par de días».' }
    },
    {
      id: 'tercero', nivel: 2, grupo: 'Útiles',
      es: { t: 'tercero', nota: 'Delante de masculino singular se apocopa: tercer (el tercer día).' },
      en: 'third',
      fr: 'troisième',
      it: 'terzo',
      de: { t: 'dritte', nota: 'Aquí con -e, como tras artículo determinado; la terminación cambia según género, caso y artículo.' },
      ja: { t: '三番', lec: 'さんばん', rom: 'sanban', nota: 'Como posición o puesto; para el elemento en orden suele añadirse 目. 第三 es formal.', alt: [{ t: '三番目', lec: 'さんばんめ', rom: 'sanbanme', nota: 'el tercero en una serie' }, { t: '第三', lec: 'だいさん', rom: 'daisan', nota: 'formal o escrito' }] },
      ko: { t: '셋째', rom: 'setjjae', nota: 'Sistema nativo. Delante de sustantivo es muy habitual 세 번째; el sistema formal usa 제 + número sinocoreano.', alt: [{ t: '세 번째', rom: 'se beonjjae', nota: 'delante de sustantivo' }, { t: '제삼', rom: 'jesam', nota: 'formal o escrito' }] },
      zh: { t: '第三', rom: 'dìsān', lit: 'orden tres', nota: 'Delante de sustantivo suele llevar clasificador: 第三本书 (dìsān běn shū), el tercer libro.' }
    },
    {
      id: 'cuarto', nivel: 2, grupo: 'Útiles',
      es: 'cuarto',
      en: 'fourth',
      fr: 'quatrième',
      it: 'quarto',
      de: 'vierte',
      ja: { t: '四番', lec: 'よんばん', rom: 'yonban' },
      ko: { t: '넷째', rom: 'netjjae' },
      zh: { t: '第四', rom: 'dìsì', lit: 'orden cuatro' }
    },
    {
      id: 'quinto', nivel: 2, grupo: 'Útiles',
      es: 'quinto',
      en: 'fifth',
      fr: 'cinquième',
      it: 'quinto',
      de: 'fünfte',
      ja: { t: '五番', lec: 'ごばん', rom: 'goban' },
      ko: { t: '다섯째', rom: 'daseotjjae' },
      zh: { t: '第五', rom: 'dìwǔ', lit: 'orden cinco' }
    },
    {
      id: 'sexto', nivel: 2, grupo: 'Útiles',
      es: 'sexto',
      en: 'sixth',
      fr: 'sixième',
      it: 'sesto',
      de: 'sechste',
      ja: { t: '六番', lec: 'ろくばん', rom: 'rokuban' },
      ko: { t: '여섯째', rom: 'yeoseotjjae' },
      zh: { t: '第六', rom: 'dìliù', lit: 'orden seis' }
    },
    {
      id: 'septimo', nivel: 2, grupo: 'Útiles',
      es: 'séptimo',
      en: 'seventh',
      fr: 'septième',
      it: 'settimo',
      de: { t: 'siebte', alt: [{ t: 'siebente', nota: 'variante antigua o elevada' }] },
      ja: { t: '七番', lec: 'ななばん', rom: 'nanaban' },
      ko: { t: '일곱째', rom: 'ilgopjjae' },
      zh: { t: '第七', rom: 'dìqī', lit: 'orden siete' }
    },
    {
      id: 'octavo', nivel: 2, grupo: 'Útiles',
      es: 'octavo',
      en: 'eighth',
      fr: 'huitième',
      it: 'ottavo',
      de: 'achte',
      ja: { t: '八番', lec: 'はちばん', rom: 'hachiban' },
      ko: { t: '여덟째', rom: 'yeodeoljjae' },
      zh: { t: '第八', rom: 'dìbā', lit: 'orden ocho' }
    },
    {
      id: 'noveno', nivel: 2, grupo: 'Útiles',
      es: 'noveno',
      en: 'ninth',
      fr: 'neuvième',
      it: 'nono',
      de: 'neunte',
      ja: { t: '九番', lec: 'きゅうばん', rom: 'kyūban' },
      ko: { t: '아홉째', rom: 'ahopjjae' },
      zh: { t: '第九', rom: 'dìjiǔ', lit: 'orden nueve' }
    },
    {
      id: 'decimo', nivel: 2, grupo: 'Útiles',
      es: 'décimo',
      en: 'tenth',
      fr: 'dixième',
      it: 'decimo',
      de: 'zehnte',
      ja: { t: '十番', lec: 'じゅうばん', rom: 'jūban' },
      ko: { t: '열째', rom: 'yeoljjae' },
      zh: { t: '第十', rom: 'dìshí', lit: 'orden diez' }
    }
  ]
});
