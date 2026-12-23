/* Frases · Contar mi día (A2) */
LINGO.tema('mi-rutina', {
  claves: {
    en: 'Sin reflexivos (I get up, I go to bed) y sin verbo «soler»: usually va delante del verbo.',
    fr: 'Los verbos de rutina son reflexivos como en español (je me lève, je me couche) y los horarios se dicen a menudo en 24 h: à 17 h.',
    it: 'Reflexivos como en español (mi alzo, mi riposo) y la hora con artículo: alle sette, dalle nove alle cinque.',
    de: 'Muchos verbos de rutina son separables (aufstehen → Ich stehe um sieben auf) y tras una expresión de tiempo el verbo va segundo: Abends esse ich…',
    ja: 'Para encadenar acciones, todas van en forma て y solo el último verbo lleva ます: 起きて、シャワーを浴びて、出かけます.',
    ko: 'Las acciones se encadenan con -고 y solo el último verbo lleva el tiempo y la cortesía: 일어나고, 샤워하고, 출근해요.',
    zh: 'El orden es fijo: quién + cuándo + dónde + qué (我每天七点在家吃早饭). La hora y el lugar van siempre antes del verbo.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'me-levanto-a-las', tipo: 'patron', nivel: 1, grupo: 'Entre semana',
      nota: '«Levantarse» es reflexivo en es, fr e it; en inglés, alemán y las lenguas asiáticas no: get up, aufstehen, 起きる, 일어나다, 起床.',
      es: 'Me levanto a las ___',
      en: 'I get up at ___',
      fr: { t: 'Je me lève à ___', nota: 'La hora lleva heures: à sept heures.' },
      it: { t: 'Mi alzo alle ___', nota: 'alle = a + le: la hora lleva artículo, como en español.', alt: [{ t: 'Mi sveglio alle ___', nota: 'Me despierto: muy habitual al contar la rutina.' }] },
      de: { t: 'Ich stehe um ___ auf', nota: 'aufstehen es separable: el auf se va al final de la frase.' },
      ja: { t: '___に起きます', lec: '___におきます', rom: '___ ni okimasu', nota: 'La hora lleva に. 起きる es a la vez despertarse y levantarse.' },
      ko: { t: '___에 일어나요', rom: '___e ireonayo', nota: 'Las horas van con los números coreanos nativos: 일곱 시 (las siete), no 칠 시.' },
      zh: { t: '我每天___起床', rom: 'wǒ měitiān ___ qǐchuáng', nota: 'La hora va delante del verbo, nunca detrás.' },
      ejemplos: [
        {
          es: 'Me levanto a las siete', en: 'I get up at seven', fr: 'Je me lève à sept heures', it: 'Mi alzo alle sette', de: 'Ich stehe um sieben auf',
          ja: { t: '七時に起きます', lec: 'しちじにおきます', rom: 'shichiji ni okimasu' }, ko: { t: '일곱 시에 일어나요', rom: 'ilgop sie ireonayo' }, zh: { t: '我每天七点起床', rom: 'wǒ měitiān qī diǎn qǐchuáng' }
        }
      ]
    },
    {
      id: 'primero-desayuno-despues', nivel: 1, grupo: 'Entre semana',
      nota: 'La pareja «primero… después…» convierte una lista de acciones en un relato: cada idioma tiene la suya.',
      es: { t: 'Primero desayuno y después me ducho', alt: [{ t: 'Primero desayuno y luego me ducho' }] },
      en: { t: 'First I have breakfast, and then I take a shower', nota: 'have breakfast, nunca «take breakfast».', alt: [{ t: 'First I have breakfast, and then I have a shower', zona: 'Reino Unido' }] },
      fr: { t: 'D\'abord, je prends mon petit-déjeuner, puis je me douche', nota: 'puis o ensuite = después; après es más oral.' },
      it: { t: 'Prima faccio colazione e poi faccio la doccia', lit: 'primero hago desayuno y luego hago la ducha', nota: 'El italiano «hace» el desayuno y la ducha: fare colazione, fare la doccia.' },
      de: { t: 'Zuerst frühstücke ich und dann dusche ich', nota: 'Tras zuerst y dann el verbo va segundo y el sujeto detrás: dann dusche ich.' },
      ja: { t: 'まず朝ご飯を食べて、それからシャワーを浴びます', lec: 'まずあさごはんをたべて、それからシャワーをあびます', rom: 'mazu asagohan o tabete, sore kara shawā o abimasu', nota: 'La primera acción va en forma て; solo el último verbo lleva ます. La ducha «se recibe encima» (浴びる).' },
      ko: { t: '먼저 아침을 먹고 그다음에 샤워해요', rom: 'meonjeo achimeul meokgo geudaeume syawohaeyo', nota: 'La primera acción termina en -고 y solo el último verbo lleva -요. 아침 es «mañana» y también «desayuno».' },
      zh: { t: '我先吃早饭，然后洗澡', rom: 'wǒ xiān chī zǎofàn, ránhòu xǐzǎo', nota: '先… 然后… es la pareja fija de «primero… después»; 先 va detrás del sujeto.' }
    },
    {
      id: 'voy-al-trabajo-en', tipo: 'patron', nivel: 1, grupo: 'Entre semana',
      nota: 'El medio de transporte cambia de preposición en cada idioma: en metro, by subway, en métro, in metropolitana, mit der U-Bahn, 地下鉄で, 지하철로, 坐地铁.',
      es: 'Voy al trabajo en ___',
      en: { t: 'I go to work by ___', nota: 'Sin artículo: by bus, by car. A pie es on foot, aunque lo más natural es I walk to work.' },
      fr: { t: 'Je vais au travail en ___', nota: 'en métro, en voiture, pero à pied y à vélo.' },
      it: { t: 'Vado al lavoro in ___', nota: 'in macchina, in autobus, pero a piedi.' },
      de: { t: 'Ich fahre mit ___ zur Arbeit', nota: 'mit + dativo con artículo: mit dem Bus, mit der U-Bahn. Andando cambia el verbo: Ich gehe zu Fuß zur Arbeit.' },
      ja: { t: '___で会社に行きます', lec: '___でかいしゃにいきます', rom: '___ de kaisha ni ikimasu', lit: 'voy a la empresa en ___', nota: 'Lo habitual es decir «voy a la empresa» (会社), no «al trabajo».' },
      ko: { t: '___로 출근해요', rom: '___ro chulgeunhaeyo', lit: 'voy a trabajar con ___', nota: '출근하다 ya es «ir al trabajo». Tras consonante (salvo ㄹ) la partícula es 으로.' },
      zh: { t: '我坐___去上班', rom: 'wǒ zuò ___ qù shàngbān', nota: '坐 para lo que te lleva (metro, autobús); 骑 para la bici; 开车 si conduces tú.' },
      ejemplos: [
        {
          es: 'Voy al trabajo en metro', en: 'I go to work by subway', fr: 'Je vais au travail en métro', it: 'Vado al lavoro in metropolitana', de: 'Ich fahre mit der U-Bahn zur Arbeit',
          ja: { t: '地下鉄で会社に行きます', lec: 'ちかてつでかいしゃにいきます', rom: 'chikatetsu de kaisha ni ikimasu' }, ko: { t: '지하철로 출근해요', rom: 'jihacheollo chulgeunhaeyo' }, zh: { t: '我坐地铁去上班', rom: 'wǒ zuò dìtiě qù shàngbān' }
        }
      ]
    },
    {
      id: 'vuelvo-a-casa-sobre', nivel: 1, grupo: 'Entre semana',
      nota: 'La hora aproximada: sobre, around, vers, verso, gegen… En ja, ko y zh la palabra (ごろ, 쯤, 左右) va detrás de la hora.',
      es: { t: 'Vuelvo a casa sobre las seis', alt: [{ t: 'Vuelvo a casa hacia las seis' }] },
      en: { t: 'I get home around six', alt: [{ t: 'I get home at about six' }] },
      fr: { t: 'Je rentre vers six heures', nota: 'rentrer ya es «volver a casa»: no hace falta añadir à la maison.' },
      it: 'Torno a casa verso le sei',
      de: { t: 'Ich komme gegen sechs nach Hause', nota: 'nach Hause cuando vas hacia casa; zu Hause cuando ya estás en ella.' },
      ja: { t: '六時ごろ家に帰ります', lec: 'ろくじごろいえにかえります', rom: 'rokuji goro ie ni kaerimasu', nota: '帰る es volver al sitio propio (casa, país); no vale para volver a cualquier lugar.' },
      ko: { t: '여섯 시쯤 집에 가요', rom: 'yeoseot sijjeum jibe gayo', lit: 'sobre las seis voy a casa' },
      zh: { t: '我六点左右回家', rom: 'wǒ liù diǎn zuǒyòu huíjiā', nota: '回家 ya significa «volver a casa».' }
    },
    {
      id: 'normalmente-me-acuesto', nivel: 1, grupo: 'Entre semana',
      nota: '«Normalmente» cambia de sitio: en inglés va delante del verbo; en alemán, si abre la frase, el verbo va justo detrás.',
      es: 'Normalmente me acuesto a las once',
      en: 'I usually go to bed at eleven',
      fr: 'D\'habitude, je me couche à onze heures',
      it: 'Di solito vado a letto alle undici',
      de: { t: 'Normalerweise gehe ich um elf ins Bett', nota: 'Empieza por normalerweise, así que el verbo va segundo: gehe ich.' },
      ja: { t: 'たいてい十一時に寝ます', lec: 'たいていじゅういちじにねます', rom: 'taitei jūichiji ni nemasu', nota: '寝る es acostarse y dormir: aquí el japonés no los distingue.' },
      ko: { t: '보통 열한 시에 자요', rom: 'botong yeolhan sie jayo', lit: 'normalmente duermo a las once', nota: 'Como en japonés, 자다 (dormir) sirve para «acostarse».' },
      zh: { t: '我一般十一点睡觉', rom: 'wǒ yìbān shíyī diǎn shuìjiào', nota: '一般 (normalmente) se lee yìbān: 一 cambia a cuarto tono ante primer tono.' }
    },
    {
      id: 'trabajo-de-nueve-a-cinco', nivel: 2, grupo: 'Entre semana',
      nota: '«De… a…» con horas: from/to, de/à, dalle/alle, von/bis, から/まで, 부터/까지. El chino prefiere decir cuándo entras y cuándo sales.',
      es: 'Trabajo de nueve a cinco',
      en: 'I work from nine to five',
      fr: { t: 'Je travaille de neuf heures à dix-sept heures', nota: 'En horarios el francés prefiere las 24 h: de 9 h à 17 h.' },
      it: { t: 'Lavoro dalle nove alle cinque', nota: 'dalle = da + le, alle = a + le.' },
      de: 'Ich arbeite von neun bis fünf',
      ja: { t: '九時から五時まで働いています', lec: 'くじからごじまではたらいています', rom: 'kuji kara goji made hataraite imasu', nota: 'Ojo: las nueve son 九時 (kuji), nunca kyūji. Lo habitual va en forma ている.' },
      ko: { t: '아홉 시부터 다섯 시까지 일해요', rom: 'ahop sibuteo daseot sikkaji ilhaeyo' },
      zh: { t: '我九点上班，五点下班', rom: 'wǒ jiǔ diǎn shàngbān, wǔ diǎn xiàbān', lit: 'a las nueve entro a trabajar, a las cinco salgo', alt: [{ t: '朝九晚五', rom: 'zhāo jiǔ wǎn wǔ', lit: 'mañana nueve, tarde cinco', nota: 'Frase hecha para el horario de oficina.' }] }
    },
    {
      id: 'a-mediodia-como-algo', nivel: 2, grupo: 'Entre semana',
      es: 'A mediodía como algo rápido cerca de la oficina',
      en: { t: 'For lunch I grab something quick near the office', nota: 'grab = pillar algo sobre la marcha; muy natural.' },
      fr: { t: 'Le midi, je mange quelque chose de rapide près du bureau', nota: 'quelque chose de + adjetivo: el de es obligatorio.' },
      it: { t: 'A pranzo mangio qualcosa di veloce vicino all\'ufficio', nota: 'qualcosa di + adjetivo, como en francés.' },
      de: { t: 'Mittags esse ich schnell etwas in der Nähe des Büros', lit: 'a mediodía como rápido algo cerca de la oficina' },
      ja: { t: '昼は会社の近くで簡単に済ませます', lec: 'ひるはかいしゃのちかくでかんたんにすませます', rom: 'hiru wa kaisha no chikaku de kantan ni sumasemasu', lit: 'a mediodía lo resuelvo de forma sencilla cerca de la empresa', nota: '済ませる («despachar») es la forma natural de decir que comes rápido y sin complicarte.' },
      ko: { t: '점심은 회사 근처에서 간단하게 먹어요', rom: 'jeomsimeun hoesa geuncheoeseo gandanhage meogeoyo', lit: 'el almuerzo lo como sencillo cerca de la empresa' },
      zh: { t: '中午我在公司附近随便吃点儿', rom: 'zhōngwǔ wǒ zài gōngsī fùjìn suíbiàn chī diǎnr', lit: 'a mediodía como cualquier cosilla cerca de la empresa', nota: '随便吃点儿 = comer algo sin complicarse.' }
    },
    {
      id: 'por-la-noche-ceno', nivel: 2, grupo: 'Entre semana',
      es: 'Por la noche ceno y veo una serie',
      en: { t: 'In the evening I have dinner and watch a show', nota: 'show vale para series y programas; es lo más habitual en EE. UU.' },
      fr: { t: 'Le soir, je dîne et je regarde une série', nota: 'dîner es cenar en Francia; en Bélgica, Suiza y Quebec es la comida de mediodía.' },
      it: 'La sera ceno e guardo una serie',
      de: { t: 'Abends esse ich und schaue eine Serie', nota: 'No hay un verbo diario para «cenar»: se dice essen o zu Abend essen.' },
      ja: { t: '夜は晩ご飯を食べて、ドラマを見ます', lec: 'よるはばんごはんをたべて、ドラマをみます', rom: 'yoru wa bangohan o tabete, dorama o mimasu', nota: 'ドラマ es cualquier serie de ficción, no solo los dramas.' },
      ko: { t: '저녁에는 저녁을 먹고 드라마를 봐요', rom: 'jeonyeogeneun jeonyeogeul meokgo deuramareul bwayo', nota: '저녁 es a la vez «la noche» y «la cena»: aquí sale dos veces.' },
      zh: { t: '晚上我吃完饭看看电视剧', rom: 'wǎnshang wǒ chīwán fàn kànkan diànshìjù', nota: '吃完饭 = después de cenar; el verbo repetido (看看) suena relajado.' }
    },
    {
      id: 'fines-de-semana-suelo', tipo: 'patron', nivel: 1, grupo: 'El fin de semana',
      nota: '«Soler» no tiene equivalente directo: casi todos los idiomas usan un adverbio como «normalmente» (usually, d\'habitude, di solito, meistens, たいてい, 보통, 一般).',
      es: 'Los fines de semana suelo ___',
      en: { t: 'On weekends I usually ___', alt: [{ t: 'At the weekend I usually ___', zona: 'Reino Unido' }] },
      fr: { t: 'Le week-end, d\'habitude, je ___', nota: 'Le week-end, sin preposición, ya significa «los fines de semana».' },
      it: { t: 'Nel fine settimana di solito ___', nota: 'El verbo va conjugado en el hueco: di solito esco.' },
      de: { t: 'Am Wochenende ___ ich meistens …', nota: 'El verbo conjugado entra en el hueco (segunda posición) y el resto va detrás: Am Wochenende treffe ich meistens Freunde.' },
      ja: { t: '週末はたいてい___', lec: 'しゅうまつはたいてい___', rom: 'shūmatsu wa taitei ___', nota: 'Con 会う, la persona lleva と: 友達と会います.' },
      ko: { t: '주말에는 보통 ___', rom: 'jumareneun botong ___', nota: 'Con 만나다, la persona lleva 을/를: 친구들을 만나요.' },
      zh: { t: '周末我一般___', rom: 'zhōumò wǒ yìbān ___', nota: '见面 no admite objeto: 跟朋友见面, nunca 见面朋友.' },
      ejemplos: [
        {
          es: 'Los fines de semana suelo quedar con amigos', en: 'On weekends I usually meet up with friends', fr: 'Le week-end, d\'habitude, je vois des amis', it: 'Nel fine settimana di solito esco con gli amici', de: 'Am Wochenende treffe ich meistens Freunde',
          ja: { t: '週末はたいてい友達と会います', lec: 'しゅうまつはたいていともだちとあいます', rom: 'shūmatsu wa taitei tomodachi to aimasu' }, ko: { t: '주말에는 보통 친구들을 만나요', rom: 'jumareneun botong chingudeureul mannayo' }, zh: { t: '周末我一般跟朋友见面', rom: 'zhōumò wǒ yìbān gēn péngyou jiànmiàn' }
        }
      ]
    },
    {
      id: 'gimnasio-dos-veces-semana', nivel: 2, grupo: 'El fin de semana',
      nota: 'La frecuencia: dos veces por semana, twice a week, deux fois par semaine, zweimal pro Woche. En chino las veces van detrás del verbo.',
      es: { t: 'Voy al gimnasio dos veces por semana', alt: [{ t: 'Voy al gimnasio dos veces a la semana' }] },
      en: { t: 'I go to the gym twice a week', nota: 'Una vez es once, dos twice; desde tres, three times.' },
      fr: { t: 'Je vais à la salle de sport deux fois par semaine', nota: 'Falso amigo: un gymnase es un polideportivo; el gimnasio de pesas es la salle de sport.' },
      it: { t: 'Vado in palestra due volte a settimana', nota: 'in palestra sin artículo, como in ufficio o in banca.' },
      de: { t: 'Ich gehe zweimal pro Woche ins Fitnessstudio', nota: 'Falso amigo: das Gymnasium es el instituto.' },
      ja: { t: '週に二回ジムに行きます', lec: 'しゅうににかいジムにいきます', rom: 'shū ni nikai jimu ni ikimasu', lit: 'en la semana, dos veces, voy al gimnasio' },
      ko: { t: '일주일에 두 번 헬스장에 가요', rom: 'iljuire du beon helseujange gayo', nota: '헬스장 viene del inglés health: es el gimnasio de pesas.' },
      zh: { t: '我一个星期去两次健身房', rom: 'wǒ yí ge xīngqī qù liǎng cì jiànshēnfáng', nota: 'Las veces (两次) van entre el verbo y el lugar; con cantidades se dice 两, no 二.' }
    },
    {
      id: 'a-veces-me-quedo-en-casa', nivel: 2, grupo: 'El fin de semana',
      es: 'A veces me quedo en casa y descanso',
      en: { t: 'Sometimes I stay home and relax', alt: [{ t: 'Sometimes I stay at home and relax', zona: 'Reino Unido' }] },
      fr: { t: 'Parfois, je reste à la maison et je me repose', nota: 'rester es quedarse, no «restar».' },
      it: 'A volte resto a casa e mi riposo',
      de: 'Manchmal bleibe ich zu Hause und entspanne mich',
      ja: { t: '時々家でゆっくりします', lec: 'ときどきいえでゆっくりします', rom: 'tokidoki ie de yukkuri shimasu', lit: 'a veces en casa me lo tomo con calma', nota: 'ゆっくりする es descansar sin prisas: muy japonés y muy útil.' },
      ko: { t: '가끔은 집에서 푹 쉬어요', rom: 'gakkeumeun jibeseo puk swieoyo', nota: '푹 refuerza el descanso: «a fondo».' },
      zh: { t: '有时候我在家休息', rom: 'yǒushíhou wǒ zài jiā xiūxi' }
    },
    { ref: 'que-haces-en-tu-tiempo-libre', grupo: 'El fin de semana' },
    {
      id: 'a-que-hora-se-levanta', nivel: 2, grupo: 'Preguntar por la rutina',
      es: { t: '¿A qué hora se levanta normalmente?', reg: 'cortes', alt: [{ t: '¿A qué hora te levantas normalmente?', reg: 'informal' }] },
      en: 'What time do you usually get up?',
      fr: { t: 'À quelle heure vous levez-vous, d\'habitude ?', reg: 'cortes', alt: [{ t: 'Tu te lèves à quelle heure, d\'habitude ?', reg: 'informal' }] },
      it: { t: 'A che ora si alza di solito?', reg: 'cortes', alt: [{ t: 'A che ora ti alzi di solito?', reg: 'informal' }] },
      de: { t: 'Wann stehen Sie normalerweise auf?', reg: 'cortes', alt: [{ t: 'Wann stehst du normalerweise auf?', reg: 'informal' }] },
      ja: { t: '普段は何時に起きますか', lec: 'ふだんはなんじにおきますか', rom: 'fudan wa nanji ni okimasu ka', reg: 'cortes' },
      ko: { t: '보통 몇 시에 일어나세요?', rom: 'botong myeot sie ireonaseyo?', reg: 'cortes', alt: [{ t: '보통 몇 시에 일어나?', rom: 'botong myeot sie ireona?', reg: 'informal' }] },
      zh: { t: '您平时几点起床？', rom: 'nín píngshí jǐ diǎn qǐchuáng?', reg: 'cortes', alt: [{ t: '你平时几点起床？', rom: 'nǐ píngshí jǐ diǎn qǐchuáng?', reg: 'neutro' }] }
    },
    {
      id: 'como-es-un-dia-normal', nivel: 2, grupo: 'Preguntar por la rutina',
      nota: 'La pregunta perfecta para practicar todo el tema: la respuesta es tu rutina enlazada.',
      es: { t: '¿Cómo es un día normal para usted?', reg: 'cortes', alt: [{ t: '¿Cómo es tu día a día?', reg: 'informal' }] },
      en: 'What\'s a typical day like for you?',
      fr: { t: 'Comment se passe une journée type pour vous ?', reg: 'cortes', alt: [{ t: 'C\'est quoi, ta journée type ?', reg: 'informal' }] },
      it: { t: 'Com\'è la sua giornata tipo?', reg: 'cortes', alt: [{ t: 'Com\'è la tua giornata tipo?', reg: 'informal' }] },
      de: { t: 'Wie sieht ein normaler Tag bei Ihnen aus?', reg: 'cortes', lit: '¿cómo se ve un día normal en su caso?', alt: [{ t: 'Wie sieht dein Alltag aus?', reg: 'informal' }] },
      ja: { t: '普段どんな一日を過ごしていますか', lec: 'ふだんどんないちにちをすごしていますか', rom: 'fudan donna ichinichi o sugoshite imasu ka', reg: 'cortes', lit: '¿qué tipo de día pasa normalmente?' },
      ko: { t: '보통 하루를 어떻게 보내세요?', rom: 'botong harureul eotteoke bonaeseyo?', reg: 'cortes', lit: '¿cómo pasa normalmente el día?' },
      zh: { t: '您平时一天是怎么过的？', rom: 'nín píngshí yì tiān shì zěnme guò de?', reg: 'cortes', alt: [{ t: '你平时一天怎么过？', rom: 'nǐ píngshí yì tiān zěnme guò?', reg: 'neutro' }] }
    }
  ]
});
