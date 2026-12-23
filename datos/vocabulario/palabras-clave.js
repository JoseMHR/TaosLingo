/* Vocabulario · Palabras que lo unen todo */
LINGO.tema('palabras-clave', {
  claves: {
    de: 'aber es "pero"; tras una negación que corrige, se usa sondern: nicht X, sondern Y.',
    ja: 'と une sustantivos; そして enlaza frases. No son intercambiables.',
    ko: '-하고 o -와/-과 une sustantivos; 그리고 enlaza frases.',
    zh: '和 (hé) une sustantivos y pronombres, no frases: la "y" española es mucho más amplia.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'y', nivel: 1, grupo: 'Conectores',
      es: { t: 'y', ej: 'Pan y queso, por favor.', nota: 'Se escribe e delante de i-/hi-: padre e hijo.' },
      en: { t: 'and', ej: 'Bread and cheese, please.' },
      fr: { t: 'et', ej: 'Du pain et du fromage, s\'il vous plaît.' },
      it: { t: 'e', ej: 'Pane e formaggio, per favore.', alt: [{ t: 'ed', nota: 'a veces delante de vocal, por sonoridad' }] },
      de: { t: 'und', ej: 'Brot und Käse, bitte.' },
      ja: { t: 'と', rom: 'to', ej: 'パンとチーズをください。', ejrom: 'pan to chīzu o kudasai', nota: 'Une sustantivos en lista cerrada.', alt: [{ t: 'そして', rom: 'soshite', nota: 'enlaza frases' }, { t: 'や', rom: 'ya', nota: 'lista abierta: "cosas como…"' }] },
      ko: { t: '-하고', rom: '-hago', ej: '빵하고 치즈 주세요.', ejrom: 'ppanghago chijeu juseyo', nota: 'Muy hablado; se pega al sustantivo.', alt: [{ t: '-와', rom: '-wa', nota: 'tras vocal' }, { t: '-과', rom: '-gwa', nota: 'tras consonante' }, { t: '그리고', rom: 'geurigo', nota: 'enlaza frases' }] },
      zh: { t: '和', rom: 'hé', ej: '我要面包和奶酪。', ejrom: 'wǒ yào miànbāo hé nǎilào', nota: 'Une sustantivos o pronombres: 我和你. No enlaza dos frases.' }
    },
    {
      id: 'o', nivel: 1, grupo: 'Conectores',
      es: { t: 'o', ej: '¿Café o té?', nota: 'Se escribe u delante de o-/ho-: uno u otro.' },
      en: { t: 'or', ej: 'Coffee or tea?' },
      fr: { t: 'ou', ej: 'Café ou thé ?' },
      it: { t: 'o', ej: 'Caffè o tè?', alt: [{ t: 'oppure' }] },
      de: { t: 'oder', ej: 'Kaffee oder Tee?' },
      ja: { t: 'か', rom: 'ka', ej: 'コーヒーか紅茶をください。', ejrom: 'kōhī ka kōcha o kudasai', nota: 'Entre sustantivos u opciones.', alt: [{ t: 'それとも', rom: 'soretomo', nota: 'al presentar la segunda alternativa de una pregunta' }] },
      ko: { t: '또는', rom: 'ttoneun', ej: '현금 또는 카드로 결제할 수 있어요.', ejrom: 'hyeongeum ttoneun kadeuro gyeoljehal su isseoyo', nota: 'Tras sustantivo también se usa el sufijo -이나/-나.' },
      zh: { t: '或者', rom: 'huòzhě', ej: '我明天或者后天去。', ejrom: 'wǒ míngtiān huòzhě hòutiān qù', nota: 'En afirmaciones. En preguntas de elección se usa 还是.', alt: [{ t: '还是', rom: 'háishi', nota: '¿A o B?' }] }
    },
    {
      id: 'pero', nivel: 1, grupo: 'Conectores',
      es: { t: 'pero', ej: 'Es caro, pero es bueno.' },
      en: { t: 'but', ej: 'It\'s expensive, but it\'s good.' },
      fr: { t: 'mais', ej: 'C\'est cher, mais c\'est bon.' },
      it: { t: 'ma', ej: 'È caro, ma è buono.' },
      de: { t: 'aber', ej: 'Es ist teuer, aber gut.', alt: [{ t: 'sondern', nota: 'tras una negación, para corregir: nicht X, sondern Y' }] },
      ja: { t: 'でも', rom: 'demo', ej: '高いです。でも、おいしいです。', ejrom: 'takai desu. demo, oishii desu', alt: [{ t: 'けど', rom: 'kedo', reg: 'informal' }, { t: 'しかし', rom: 'shikashi', reg: 'cortes', nota: 'más escrito o formal' }] },
      ko: { t: '그런데', rom: 'geureonde', ej: '비싸요. 그런데 맛있어요.', ejrom: 'bissayo. geureonde masisseoyo', nota: 'Muy natural al hablar, aunque también matiza o cambia de tema.', alt: [{ t: '하지만', rom: 'hajiman', nota: 'más directo o escrito' }] },
      zh: { t: '但是', rom: 'dànshì', ej: '有点贵，但是很好吃。', ejrom: 'yǒudiǎn guì, dànshì hěn hǎochī', alt: [{ t: '可是', rom: 'kěshì', nota: 'más hablado' }] }
    },
    {
      id: 'porque', nivel: 1, grupo: 'Conectores',
      es: { t: 'porque', ej: 'No salgo porque estoy cansado.' },
      en: { t: 'because', ej: 'I\'m not going out because I\'m tired.' },
      fr: { t: 'parce que', ej: 'Je rentre parce que je suis fatigué.' },
      it: { t: 'perché', ej: 'Non esco perché sono stanco.' },
      de: { t: 'weil', ej: 'Ich bleibe zu Hause, weil ich müde bin.', nota: 'Con weil el verbo va al final de la subordinada.', alt: [{ t: 'denn', nota: 'coordina; no cambia el orden del verbo' }] },
      ja: { t: 'から', rom: 'kara', ej: '疲れたから、帰ります。', ejrom: 'tsukareta kara, kaerimasu', nota: 'Va después de la causa.', alt: [{ t: 'ので', rom: 'node', nota: 'más suave o explicativo' }] },
      ko: { t: '때문에', rom: 'ttaemune', aprox: true, ej: '비 때문에 못 가요.', ejrom: 'bi ttaemune mot gayo', nota: 'Tras sustantivo. Para una frase completa se usa -기 때문에 o -아서/어서.' },
      zh: { t: '因为', rom: 'yīnwèi', ej: '因为下雨，我不去了。', ejrom: 'yīnwèi xià yǔ, wǒ bú qù le' }
    },
    {
      id: 'entonces', nivel: 1, grupo: 'Conectores', sentido: 'conector de consecuencia: entonces/pues',
      es: { t: 'entonces', ej: 'Entonces, ¿nos vemos mañana?', alt: [{ t: 'pues' }] },
      en: { t: 'then', ej: 'See you tomorrow, then.', alt: [{ t: 'so', nota: 'muy frecuente para consecuencia' }] },
      fr: { t: 'alors', ej: 'Alors, on se voit demain ?', alt: [{ t: 'donc', nota: 'marca conclusión' }] },
      it: { t: 'allora', ej: 'Allora, ci vediamo domani?', alt: [{ t: 'quindi', nota: 'marca conclusión' }] },
      de: { t: 'dann', ej: 'Dann sehen wir uns morgen.', alt: [{ t: 'also', nota: 'conclusión: "pues/entonces"' }] },
      ja: { t: 'それでは', rom: 'sore de wa', ej: 'それでは、また明日会いましょう。', ejrom: 'sore de wa, mata ashita aimashō', alt: [{ t: 'じゃあ', rom: 'jā', reg: 'informal', nota: 'muy habitual al hablar' }] },
      ko: { t: '그러면', rom: 'geureomyeon', ej: '그러면 내일 봐요.', ejrom: 'geureomyeon naeil bwayo', alt: [{ t: '그럼', rom: 'geureum', reg: 'informal' }] },
      zh: { t: '那么', rom: 'nàme', ej: '那么，明天见。', ejrom: 'nàme, míngtiān jiàn' }
    },
    {
      id: 'tambien', nivel: 1, grupo: 'Conectores',
      es: { t: 'también', ej: 'Yo también hablo inglés.' },
      en: { t: 'also', ej: 'I also speak English.', alt: [{ t: 'too', nota: 'normalmente al final de la frase' }] },
      fr: { t: 'aussi', ej: 'Je parle aussi anglais.' },
      it: { t: 'anche', ej: 'Parlo anche inglese.' },
      de: { t: 'auch', ej: 'Ich spreche auch Englisch.' },
      ja: { t: 'も', rom: 'mo', ej: '私も英語を話します。', ejrom: 'watashi mo eigo o hanashimasu', nota: 'Partícula: sustituye a は/が en la palabra repetida, no se añade al final.' },
      ko: { t: '도', rom: 'do', ej: '저도 영어를 해요.', ejrom: 'jeodo yeong-eoreul haeyo', nota: 'Partícula pegada al sustantivo o pronombre: 나도 (yo también).' },
      zh: { t: '也', rom: 'yě', ej: '我也会说英语。', ejrom: 'wǒ yě huì shuō Yīngyǔ', nota: 'Va antes del verbo: 我也去 (yo también voy).' }
    },
    {
      id: 'tampoco', nivel: 1, grupo: 'Conectores',
      es: { t: 'tampoco', ej: 'Yo tampoco como carne.' },
      en: { t: 'neither', ej: 'Neither do I.', nota: 'Como respuesta o con inversión. Tras una frase negativa normal: not … either.', alt: [{ t: 'not … either', nota: 'I don\'t either = yo tampoco' }] },
      fr: { t: 'non plus', ej: 'Je n\'aime pas ça non plus.', nota: 'Moi non plus = yo tampoco.' },
      it: { t: 'neanche', ej: 'Neanche io mangio carne.', nota: 'Si va detrás del verbo, hace falta non: non lo so neanche io.', alt: [{ t: 'nemmeno' }] },
      de: { t: 'auch nicht', ej: 'Ich weiß es auch nicht.', nota: 'Con sustantivo indefinido: auch kein/keine.' },
      ja: { t: 'も～ない', rom: 'mo ~nai', ej: '私も肉を食べません。', ejrom: 'watashi mo niku o tabemasen', nota: 'La misma partícula も, pero con verbo negativo.' },
      ko: { t: '도', rom: 'do', ej: '저도 고기를 안 먹어요.', ejrom: 'jeodo gogireul an meogeoyo', nota: 'La misma partícula que "también", pero dentro de frase negativa: 나도 안 가요.' },
      zh: { t: '也不', rom: 'yě bù', ej: '我也不吃肉。', ejrom: 'wǒ yě bù chī ròu', nota: 'Para pasado o "tener" suele ser 也没 (yě méi).' }
    },
    {
      id: 'con', nivel: 1, grupo: 'Conectores',
      es: { t: 'con', ej: 'Vivo con mi hermana.' },
      en: { t: 'with', ej: 'I live with my sister.' },
      fr: { t: 'avec', ej: 'J\'habite avec ma sœur.' },
      it: { t: 'con', ej: 'Vivo con mia sorella.' },
      de: { t: 'mit', ej: 'Ich wohne mit meiner Schwester zusammen.', nota: 'Lleva dativo: mit mir, mit dem Hund.' },
      ja: { t: 'と', rom: 'to', ej: '友達と映画を見ます。', ejrom: 'tomodachi to eiga o mimasu', nota: 'Acompañamiento: 友達と (con un amigo). Es la misma partícula que la "y" de sustantivos.' },
      ko: { t: '-하고', rom: '-hago', ej: '친구하고 영화를 봐요.', ejrom: 'chinguhago yeonghwareul bwayo', nota: 'Pegado al sustantivo. En registro más cuidado: -와/-과.' },
      zh: { t: '跟', rom: 'gēn', ej: '我跟朋友去看电影。', ejrom: 'wǒ gēn péngyou qù kàn diànyǐng', nota: 'Muy habitual para acompañamiento.', alt: [{ t: '和', rom: 'hé' }] }
    },
    {
      id: 'sin', nivel: 1, grupo: 'Conectores',
      es: { t: 'sin', ej: 'Un café sin azúcar, por favor.' },
      en: { t: 'without', ej: 'A coffee without sugar, please.' },
      fr: { t: 'sans', ej: 'Un café sans sucre, s\'il vous plaît.' },
      it: { t: 'senza', ej: 'Un caffè senza zucchero, per favore.' },
      de: { t: 'ohne', ej: 'Einen Kaffee ohne Zucker, bitte.', nota: 'Lleva acusativo: ohne mich, ohne den Hund.' },
      ja: { t: '～なしで', rom: '~nashi de', ej: '砂糖なしでお願いします。', ejrom: 'satō nashi de onegai shimasu', nota: 'Va después del sustantivo: 砂糖なしで (sin azúcar).' },
      ko: { t: '없이', rom: 'eopsi', ej: '설탕 없이 주세요.', ejrom: 'seoltang eopsi juseyo', nota: 'Va después del sustantivo.' },
      zh: { t: '没有', rom: 'méiyǒu', aprox: true, ej: '没有你，我不行。', ejrom: 'méiyǒu nǐ, wǒ bù xíng', nota: 'No es una preposición exacta; a menudo se reformula: 不加糖 (sin añadir azúcar).' }
    },
    {
      id: 'para', nivel: 1, grupo: 'Conectores',
      es: { t: 'para', ej: 'Este regalo es para ti.' },
      en: { t: 'for', ej: 'This gift is for you.' },
      fr: { t: 'pour', ej: 'Ce cadeau est pour toi.' },
      it: { t: 'per', ej: 'Questo regalo è per te.' },
      de: { t: 'für', ej: 'Das Geschenk ist für dich.', nota: 'Lleva acusativo: für mich, für den Hund.' },
      ja: { t: '～のために', rom: '~no tame ni', ej: '家族のために働いています。', ejrom: 'kazoku no tame ni hataraite imasu', nota: 'Tras sustantivo. Con verbo de finalidad cambia la construcción.' },
      ko: { t: '위해', rom: 'wihae', aprox: true, ej: '가족을 위해 일해요.', ejrom: 'gajogeul wihae ilhaeyo', nota: 'Se usa tras el sustantivo + 을/를. Para finalidad de verbo: -(으)려고.' },
      zh: { t: '为了', rom: 'wèile', ej: '为了家人，他每天工作。', ejrom: 'wèile jiārén, tā měitiān gōngzuò', nota: 'Finalidad o beneficio. "Para ti" como destinatario suele ser 给你 (gěi nǐ).' }
    },
    {
      id: 'de-origen', nivel: 1, grupo: 'Conectores', sentido: 'posesión u origen',
      es: { t: 'de', ej: 'Es el coche de mi padre.' },
      en: { t: 'of', ej: 'It\'s a photo of my family.', alt: [{ t: 'from', nota: 'para origen' }] },
      fr: { t: 'de', ej: 'C\'est la voiture de mon père.', nota: 'Delante de vocal se hace d\': d\'un ami (de un amigo).' },
      it: { t: 'di', ej: 'È la macchina di mio padre.', alt: [{ t: 'da', nota: 'para origen o procedencia' }] },
      de: { t: 'von', ej: 'Das ist ein Geschenk von meiner Mutter.', nota: 'Lleva dativo: von mir, von dem Hund.', alt: [{ t: 'aus', nota: 'procedencia de un lugar' }] },
      ja: { t: 'の', rom: 'no', ej: '父の車です。', ejrom: 'chichi no kuruma desu', nota: 'Posesión o relación.', alt: [{ t: 'から', rom: 'kara', nota: 'origen en espacio o tiempo' }] },
      ko: { t: '의', rom: 'ui', ej: '이건 아버지의 차예요.', ejrom: 'igeon abeojiui chayeyo', nota: 'Posesión o relación; al hablar se omite a menudo: 아버지 차. Para origen en un lugar: 에서/부터.' },
      zh: { t: '的', rom: 'de', ej: '这是我爸爸的车。', ejrom: 'zhè shì wǒ bàba de chē', nota: 'Posesión o relación.', alt: [{ t: '从', rom: 'cóng', nota: 'desde/de un lugar' }] }
    },
    {
      id: 'en-lugar', nivel: 1, grupo: 'Conectores', sentido: 'dentro o en un lugar',
      es: { t: 'en', ej: 'Las llaves están en el bolso.' },
      en: { t: 'in', ej: 'The keys are in my bag.' },
      fr: { t: 'dans', ej: 'Les clés sont dans mon sac.', nota: 'Dentro de algo concreto. Para países y usos abstractos cambia: en France, en été.' },
      it: { t: 'in', ej: 'Le chiavi sono in borsa.' },
      de: { t: 'in', ej: 'Die Schlüssel sind in der Tasche.', nota: 'Dativo para lugar (in dem Haus) y acusativo para dirección (in das Haus).' },
      ja: { t: 'に', rom: 'ni', ej: 'かばんに鍵があります。', ejrom: 'kaban ni kagi ga arimasu', nota: 'Lugar donde algo está o destino. Para lugar donde ocurre una acción: で (de).' },
      ko: { t: '에', rom: 'e', ej: '가방에 열쇠가 있어요.', ejrom: 'gabang-e yeolsoega isseoyo', nota: 'Lugar o destino. Para lugar donde ocurre una acción: 에서 (eseo).' },
      zh: { t: '在', rom: 'zài', ej: '钥匙在包里。', ejrom: 'yàoshi zài bāo lǐ', nota: 'Con contenedores suele completarse: 在房子里 (dentro de la casa).' }
    },
    {
      id: 'como-comparacion', nivel: 1, grupo: 'Conectores', sentido: 'como, en comparaciones',
      es: { t: 'como', ej: 'Ríe como un niño.' },
      en: { t: 'like', ej: 'He laughs like a child.', alt: [{ t: 'as', nota: 'en calidad de o en construcciones formales' }] },
      fr: { t: 'comme', ej: 'Il rit comme un enfant.' },
      it: { t: 'come', ej: 'Ride come un bambino.' },
      de: { t: 'wie', ej: 'Er lacht wie ein Kind.' },
      ja: { t: '～のように', rom: '~no yō ni', ej: '彼は子供のように笑います。', ejrom: 'kare wa kodomo no yō ni waraimasu', alt: [{ t: '～みたい', rom: '~mitai', reg: 'informal', nota: 'muy hablado' }] },
      ko: { t: '처럼', rom: 'cheoreom', ej: '그는 아이처럼 웃어요.', ejrom: 'geuneun aicheoreom useoyo' },
      zh: { t: '像', rom: 'xiàng', ej: '他像孩子一样笑。', ejrom: 'tā xiàng háizi yíyàng xiào' }
    },

    {
      id: 'muy', nivel: 1, grupo: 'Cantidad y grado',
      es: { t: 'muy', ej: 'Este café está muy bueno.' },
      en: { t: 'very', ej: 'This coffee is very good.' },
      fr: { t: 'très', ej: 'Ce café est très bon.' },
      it: { t: 'molto', ej: 'Questo caffè è molto buono.' },
      de: { t: 'sehr', ej: 'Der Kaffee ist sehr gut.' },
      ja: { t: 'とても', rom: 'totemo', ej: 'このコーヒーはとてもおいしいです。', ejrom: 'kono kōhī wa totemo oishii desu' },
      ko: { t: '아주', rom: 'aju', ej: '이 커피는 아주 맛있어요.', ejrom: 'i keopineun aju masisseoyo', alt: [{ t: '매우', rom: 'maeu', nota: 'más escrito o formal' }] },
      zh: { t: '很', rom: 'hěn', ej: '这个咖啡很好喝。', ejrom: 'zhège kāfēi hěn hǎohē', nota: 'A menudo solo enlaza el adjetivo y no suena tan fuerte como very.' }
    },
    {
      id: 'mucho', nivel: 1, grupo: 'Cantidad y grado',
      es: { t: 'mucho', ej: 'Esta semana trabajo mucho.' },
      en: { t: 'a lot', ej: 'I\'m working a lot this week.', nota: 'Delante de sustantivo: a lot of.', alt: [{ t: 'much', nota: 'sobre todo en negativas y preguntas, con incontables' }, { t: 'many', nota: 'con contables' }] },
      fr: { t: 'beaucoup', ej: 'Je travaille beaucoup cette semaine.', nota: 'Delante de sustantivo lleva de: beaucoup de temps.' },
      it: { t: 'molto', ej: 'Questa settimana lavoro molto.', nota: 'Como adjetivo concuerda: molto, molta, molti, molte.' },
      de: { t: 'viel', ej: 'Diese Woche arbeite ich viel.', nota: 'Con contables en plural suele ser viele.' },
      ja: { t: 'たくさん', rom: 'takusan', ej: '野菜をたくさん食べます。', ejrom: 'yasai o takusan tabemasu' },
      ko: { t: '많이', rom: 'mani', ej: '이번 주에 일을 많이 해요.', ejrom: 'ibeon jue ireul mani haeyo', nota: 'Forma adverbial. Delante de sustantivo: 많은 (maneun).' },
      zh: { t: '很多', rom: 'hěn duō', ej: '今天有很多人。', ejrom: 'jīntiān yǒu hěn duō rén' }
    },
    {
      id: 'poco', nivel: 1, grupo: 'Cantidad y grado', sentido: 'cantidad pequeña',
      es: { t: 'poco', ej: 'Tengo poco tiempo.' },
      en: { t: 'little', ej: 'I have little time.', alt: [{ t: 'a little', nota: 'una pequeña cantidad, en tono positivo' }] },
      fr: { t: 'peu', ej: 'J\'ai peu de temps.', nota: 'Delante de sustantivo lleva de: peu de temps.' },
      it: { t: 'poco', ej: 'Ho poco tempo.' },
      de: { t: 'wenig', ej: 'Ich habe wenig Zeit.', nota: 'Con contables en plural suele ser wenige.' },
      ja: { t: '少し', lec: 'すこし', rom: 'sukoshi', aprox: true, ej: '日本語を少し話します。', ejrom: 'nihongo o sukoshi hanashimasu', nota: 'Es "un poco". "Poco/no mucho" suele ser あまり + negativo.' },
      ko: { t: '조금', rom: 'jogeum', aprox: true, ej: '한국어를 조금 해요.', ejrom: 'hangugeoreul jogeum haeyo', nota: 'Es "un poco". "No mucho" suele ser 별로 + negativo.' },
      zh: { t: '一点', rom: 'yìdiǎn', aprox: true, ej: '我会说一点中文。', ejrom: 'wǒ huì shuō yìdiǎn Zhōngwén', nota: 'Es "un poco". Para "muy poco" suele usarse 很少 o reformularse.' }
    },
    {
      id: 'mas', nivel: 1, grupo: 'Cantidad y grado',
      es: { t: 'más', ej: 'Necesito más tiempo.' },
      en: { t: 'more', ej: 'I need more time.' },
      fr: { t: 'plus', ej: 'Parlez plus lentement, s\'il vous plaît.' },
      it: { t: 'più', ej: 'Parli più piano, per favore.' },
      de: { t: 'mehr', ej: 'Ich brauche mehr Zeit.' },
      ja: { t: 'もっと', rom: 'motto', ej: 'もっとゆっくり話してください。', ejrom: 'motto yukkuri hanashite kudasai' },
      ko: { t: '더', rom: 'deo', ej: '더 천천히 말해 주세요.', ejrom: 'deo cheoncheonhi malhae juseyo' },
      zh: { t: '更多', rom: 'gèng duō', ej: '我需要更多时间。', ejrom: 'wǒ xūyào gèng duō shíjiān', nota: 'En comparaciones de adjetivo suele bastar 更 + adjetivo.' }
    },
    {
      id: 'menos', nivel: 1, grupo: 'Cantidad y grado',
      es: { t: 'menos', ej: 'Ahora como menos azúcar.' },
      en: { t: 'less', ej: 'I eat less sugar now.' },
      fr: { t: 'moins', ej: 'Je mange moins de sucre.' },
      it: { t: 'meno', ej: 'Mangio meno zucchero.' },
      de: { t: 'weniger', ej: 'Ich esse weniger Zucker.' },
      ja: { t: 'より少ない', lec: 'よりすくない', rom: 'yori sukunai', aprox: true, ej: '今年の雨は去年より少ないです。', ejrom: 'kotoshi no ame wa kyonen yori sukunai desu', nota: 'Para cantidad. Con verbos y adjetivos suele reformularse.' },
      ko: { t: '덜', rom: 'deol', ej: '설탕을 덜 먹어요.', ejrom: 'seoltang-eul deol meogeoyo' },
      zh: { t: '更少', rom: 'gèng shǎo', ej: '我想花更少的钱。', ejrom: 'wǒ xiǎng huā gèng shǎo de qián', nota: 'Para cantidad. Con adjetivos y verbos suele reformularse.' }
    },
    {
      id: 'todo', nivel: 1, grupo: 'Cantidad y grado',
      es: { t: 'todo', ej: 'Todo va bien, gracias.' },
      en: { t: 'all', ej: 'That\'s all, thank you.', alt: [{ t: 'everything', nota: 'cuando es "todo" como pronombre' }] },
      fr: { t: 'tout', ej: 'Tout va bien, merci.', nota: 'Cambia: tout, toute, tous, toutes.' },
      it: { t: 'tutto', ej: 'Tutto bene, grazie.', nota: 'Concuerda: tutto, tutta, tutti, tutte.' },
      de: { t: 'alles', ej: 'Alles gut, danke.', nota: 'Como pronombre. Delante de sustantivo se flexiona: all-/alle…' },
      ja: { t: '全部', lec: 'ぜんぶ', rom: 'zenbu', ej: '全部でいくらですか。', ejrom: 'zenbu de ikura desu ka', alt: [{ t: 'すべて', rom: 'subete', nota: 'más abstracto o escrito' }] },
      ko: { t: '모두', rom: 'modu', ej: '모두 얼마예요?', ejrom: 'modu eolmayeyo', alt: [{ t: '다', rom: 'da', reg: 'informal', nota: 'muy hablado' }] },
      zh: { t: '全部', rom: 'quánbù', ej: '我全部吃完了。', ejrom: 'wǒ quánbù chī wán le' }
    },
    {
      id: 'nada', nivel: 1, grupo: 'Cantidad y grado',
      es: { t: 'nada', ej: 'No quiero nada, gracias.' },
      en: { t: 'nothing', ej: 'There\'s nothing in the fridge.' },
      fr: { t: 'rien', ej: 'Je ne veux rien, merci.', nota: 'En frase completa lleva ne: je ne vois rien.' },
      it: { t: 'niente', ej: 'Non voglio niente, grazie.', alt: [{ t: 'nulla' }] },
      de: { t: 'nichts', ej: 'Ich möchte nichts, danke.' },
      ja: { t: '何も～ない', lec: 'なにも～ない', rom: 'nani mo ~nai', ej: '何もいりません。', ejrom: 'nani mo irimasen', nota: 'Necesita el verbo en negativo.' },
      ko: { t: '아무것도', rom: 'amugeotdo', ej: '아무것도 필요 없어요.', ejrom: 'amugeotdo piryo eopseoyo', nota: 'Normalmente acompaña a una forma negativa.' },
      zh: { t: '没什么', rom: 'méi shénme', aprox: true, lit: 'no hay qué', ej: '没什么，我很好。', ejrom: 'méi shénme, wǒ hěn hǎo', nota: 'Respuesta natural a "¿qué pasa?". En frase completa se dice 什么都 + negación: 我什么都不要 (no quiero nada).' }
    },
    {
      id: 'algo', nivel: 1, grupo: 'Cantidad y grado',
      es: { t: 'algo', ej: '¿Quieres algo de beber?' },
      en: { t: 'something', ej: 'Do you want something to drink?' },
      fr: { t: 'quelque chose', ej: 'Tu veux boire quelque chose ?' },
      it: { t: 'qualcosa', ej: 'Vuoi qualcosa da bere?' },
      de: { t: 'etwas', ej: 'Möchtest du etwas trinken?' },
      ja: { t: '何か', lec: 'なにか', rom: 'nanika', ej: '何か飲みますか。', ejrom: 'nanika nomimasu ka' },
      ko: { t: '뭔가', rom: 'mwonga', ej: '뭔가 이상해요.', ejrom: 'mwonga isanghaeyo', alt: [{ t: '무엇인가', rom: 'mueosinga', nota: 'más completo o escrito' }] },
      zh: { t: '什么', rom: 'shénme', aprox: true, ej: '你想喝点什么吗？', ejrom: 'nǐ xiǎng hē diǎn shénme ma', nota: 'Puede valer "algo" en contextos indefinidos; a menudo se concreta con 某个/一些 o se reformula.' }
    },
    {
      id: 'solo-solamente', nivel: 1, grupo: 'Cantidad y grado',
      es: { t: 'solo', ej: 'Solo tengo diez euros.', alt: [{ t: 'solamente' }] },
      en: { t: 'only', ej: 'I only have ten euros.', alt: [{ t: 'just' }] },
      fr: { t: 'seulement', ej: 'J\'ai seulement dix euros.', alt: [{ t: 'ne … que', nota: 'muy habitual: je n\'ai que dix euros' }] },
      it: { t: 'solo', ej: 'Ho solo dieci euro.', alt: [{ t: 'soltanto' }] },
      de: { t: 'nur', ej: 'Ich habe nur zehn Euro.' },
      ja: { t: 'だけ', rom: 'dake', ej: '水だけください。', ejrom: 'mizu dake kudasai', nota: 'Va después de la palabra limitada.' },
      ko: { t: '만', rom: 'man', ej: '물만 주세요.', ejrom: 'mulman juseyo', nota: 'Va después de la palabra limitada.' },
      zh: { t: '只', rom: 'zhǐ', ej: '我只有十块钱。', ejrom: 'wǒ zhǐ yǒu shí kuài qián' }
    },
    {
      id: 'bastante', nivel: 1, grupo: 'Cantidad y grado', sentido: 'suficiente o considerablemente',
      es: { t: 'bastante', ej: 'Tenemos bastante tiempo.' },
      en: { t: 'enough', ej: 'We have enough time.', alt: [{ t: 'quite', nota: 'cuando es "bastante bueno"' }] },
      fr: { t: 'assez', ej: 'J\'ai assez mangé, merci.', nota: 'Vale para "suficiente" y para "bastante bueno".' },
      it: { t: 'abbastanza', ej: 'Ho mangiato abbastanza, grazie.' },
      de: { t: 'genug', ej: 'Wir haben genug Zeit.', nota: 'Delante de sustantivo; después de adjetivo: gut genug.', alt: [{ t: 'ziemlich', nota: 'cuando es "bastante bueno"' }] },
      ja: { t: '十分', lec: 'じゅうぶん', rom: 'jūbun', ej: '時間は十分あります。', ejrom: 'jikan wa jūbun arimasu', nota: 'Suficiente. También puede matizar "bastante" según el contexto.' },
      ko: { t: '충분히', rom: 'chungbunhi', ej: '충분히 먹었어요.', ejrom: 'chungbunhi meogeosseoyo', alt: [{ t: '꽤', rom: 'kkwae', nota: 'cuando es "bastante bueno"' }] },
      zh: { t: '足够', rom: 'zúgòu', ej: '我们有足够的时间。', ejrom: 'wǒmen yǒu zúgòu de shíjiān', alt: [{ t: '相当', rom: 'xiāngdāng', nota: 'cuando es "bastante bueno"' }] }
    },
    {
      id: 'demasiado', nivel: 1, grupo: 'Cantidad y grado',
      es: { t: 'demasiado', ej: 'He comido demasiado.' },
      en: { t: 'too much', ej: 'I ate too much.', alt: [{ t: 'too', nota: 'delante de adjetivo: too big' }] },
      fr: { t: 'trop', ej: 'J\'ai trop mangé.' },
      it: { t: 'troppo', ej: 'Ho mangiato troppo.' },
      de: { t: 'zu viel', ej: 'Ich habe zu viel gegessen.', nota: 'Con contables en plural: zu viele.', alt: [{ t: 'zu', nota: 'delante de adjetivo: zu groß' }] },
      ja: { t: '～すぎる', rom: '~sugiru', ej: '食べすぎました。', ejrom: 'tabesugimashita', nota: 'Se engancha al verbo o adjetivo: 食べすぎる (comer demasiado).' },
      ko: { t: '너무', rom: 'neomu', ej: '너무 비싸요.', ejrom: 'neomu bissayo', nota: 'También se usa como "muy"; el exceso lo da el contexto.', alt: [{ t: '너무 많이', rom: 'neomu mani', nota: 'demasiado en cantidad o frecuencia' }] },
      zh: { t: '太', rom: 'tài', ej: '太贵了！', ejrom: 'tài guì le', nota: 'Con adjetivo suele completarse con 了: 太大了 (demasiado grande).', alt: [{ t: '太多', rom: 'tài duō', nota: 'demasiado en cantidad' }] }
    },

    {
      id: 'aqui', nivel: 1, grupo: 'Deícticos',
      es: { t: 'aquí', ej: 'Espere aquí, por favor.' },
      en: { t: 'here', ej: 'Wait here, please.' },
      fr: { t: 'ici', ej: 'Attendez ici, s\'il vous plaît.' },
      it: { t: 'qui', ej: 'Aspetti qui, per favore.', alt: [{ t: 'qua' }] },
      de: { t: 'hier', ej: 'Bitte warten Sie hier.' },
      ja: { t: 'ここ', rom: 'koko', ej: 'ここで待ってください。', ejrom: 'koko de matte kudasai' },
      ko: { t: '여기', rom: 'yeogi', ej: '여기서 기다려 주세요.', ejrom: 'yeogiseo gidaryeo juseyo' },
      zh: { t: '这里', rom: 'zhèlǐ', ej: '请在这里等一下。', ejrom: 'qǐng zài zhèlǐ děng yíxià', alt: [{ t: '这儿', rom: 'zhèr', zona: 'norte de China', nota: 'muy hablado' }] }
    },
    {
      id: 'ahi', nivel: 1, grupo: 'Deícticos', sentido: 'allí, a distancia media',
      es: { t: 'ahí', ej: 'Tus llaves están ahí.', alt: [{ t: 'allí', nota: 'un poco más lejos o más preciso' }] },
      en: { t: 'there', ej: 'Your keys are there.' },
      fr: { t: 'là', ej: 'Tes clés sont là.', alt: [{ t: 'là-bas', nota: 'más lejos' }] },
      it: { t: 'lì', ej: 'Le tue chiavi sono lì.', alt: [{ t: 'là' }] },
      de: { t: 'da', ej: 'Deine Schlüssel liegen da.', alt: [{ t: 'dort', nota: 'más preciso o literario' }] },
      ja: { t: 'そこ', rom: 'soko', ej: '鍵はそこにあります。', ejrom: 'kagi wa soko ni arimasu', nota: 'Cerca de quien escucha.' },
      ko: { t: '거기', rom: 'geogi', ej: '열쇠는 거기에 있어요.', ejrom: 'yeolsoeneun geogie isseoyo' },
      zh: { t: '那里', rom: 'nàlǐ', ej: '钥匙在那里。', ejrom: 'yàoshi zài nàlǐ', alt: [{ t: '那儿', rom: 'nàr', zona: 'norte de China', nota: 'muy hablado' }] }
    },
    {
      id: 'esto', nivel: 1, grupo: 'Deícticos', sentido: 'esta cosa cercana, sin nombrarla',
      es: { t: 'esto', ej: '¿Cuánto cuesta esto?' },
      en: { t: 'this', ej: 'How much is this?' },
      fr: { t: 'ceci', ej: 'Je prends ceci.', alt: [{ t: 'ça', reg: 'informal', nota: 'lo normal en conversación' }] },
      it: { t: 'questo', ej: 'Quanto costa questo?' },
      de: { t: 'dies', ej: 'Dies ist mein Zimmer.', nota: 'Suena escrito; al hablar se usa das.', alt: [{ t: 'das', nota: 'lo normal al hablar: Was kostet das?' }] },
      ja: { t: 'これ', rom: 'kore', ej: 'これはいくらですか。', ejrom: 'kore wa ikura desu ka' },
      ko: { t: '이것', rom: 'igeot', ej: '이것은 얼마예요?', ejrom: 'igeoseun eolmayeyo', alt: [{ t: '이거', rom: 'igeo', reg: 'informal' }] },
      zh: { t: '这个', rom: 'zhège', ej: '这个多少钱？', ejrom: 'zhège duōshao qián' }
    },
    {
      id: 'eso', nivel: 1, grupo: 'Deícticos', sentido: 'esa cosa, sin nombrarla',
      es: { t: 'eso', ej: 'Eso no es verdad.' },
      en: { t: 'that', ej: 'That\'s not true.' },
      fr: { t: 'cela', ej: 'Cela me plaît beaucoup.', alt: [{ t: 'ça', reg: 'informal', nota: 'lo normal en conversación' }] },
      it: { t: 'quello', ej: 'Quello non mi piace.' },
      de: { t: 'das', ej: 'Das stimmt nicht.' },
      ja: { t: 'それ', rom: 'sore', ej: 'それは本当ですか。', ejrom: 'sore wa hontō desu ka' },
      ko: { t: '그것', rom: 'geugeot', ej: '그것은 사실이 아니에요.', ejrom: 'geugeoseun sasiri anieyo', alt: [{ t: '그거', rom: 'geugeo', reg: 'informal' }] },
      zh: { t: '那个', rom: 'nàge', ej: '那个不是我的。', ejrom: 'nàge bú shì wǒ de' }
    },
    {
      id: 'aquello', nivel: 1, grupo: 'Deícticos', sentido: 'esa cosa lejana, sin nombrarla',
      es: { t: 'aquello', ej: '¿Qué es aquello?' },
      en: { t: 'that over there', ej: 'What\'s that over there?' },
      fr: { t: 'cela', aprox: true, ej: 'Regarde cela, là-bas !', nota: 'No marca la lejanía; para hacerlo se añade là-bas.', alt: [{ t: 'ça là-bas', reg: 'informal', nota: 'la forma hablada habitual' }] },
      it: { t: 'quello laggiù', ej: 'Cos\'è quello laggiù?', nota: 'La distinción de tres distancias tampoco es tan estricta.' },
      de: { t: 'das dort', ej: 'Was ist das dort?', alt: [{ t: 'das da drüben', nota: 'al otro lado, más explícito' }] },
      ja: { t: 'あれ', rom: 'are', ej: 'あれは何ですか。', ejrom: 'are wa nan desu ka' },
      ko: { t: '저것', rom: 'jeogeot', ej: '저것은 뭐예요?', ejrom: 'jeogeoseun mwoyeyo', alt: [{ t: '저거', rom: 'jeogeo', reg: 'informal' }] },
      zh: { t: '那个', rom: 'nàge', ej: '那个是什么？', ejrom: 'nàge shì shénme', nota: 'El chino básico solo distingue cerca/lejos: usa la misma palabra que "eso".' }
    },
    {
      id: 'este', nivel: 1, grupo: 'Deícticos', sentido: 'este + sustantivo',
      es: { t: 'este', ej: 'Este libro es interesante.', nota: 'Masculino singular; femenino: esta.' },
      en: { t: 'this', ej: 'This book is interesting.' },
      fr: { t: 'ce', ej: 'Ce livre est intéressant.', nota: 'Masculino: ce/cet. Femenino: cette.' },
      it: { t: 'questo', ej: 'Questo libro è interessante.', nota: 'Concuerda: questo/questa/questi/queste.' },
      de: { t: 'dieser', ej: 'Dieser Zug fährt nach Berlin.', nota: 'Masculino nominativo; cambia por género y caso: diese, dieses…' },
      ja: { t: 'この', rom: 'kono', ej: 'この本はおもしろいです。', ejrom: 'kono hon wa omoshiroi desu', nota: 'Va siempre delante del sustantivo: この本 (este libro).' },
      ko: { t: '이', rom: 'i', ej: '이 책은 재미있어요.', ejrom: 'i chaegeun jaemiisseoyo', nota: 'Va siempre delante del sustantivo.' },
      zh: { t: '这个', rom: 'zhège', ej: '这个菜很好吃。', ejrom: 'zhège cài hěn hǎochī', nota: 'El clasificador cambia: 这本书 (este libro), 这个人 (esta persona).' }
    },
    {
      id: 'ese', nivel: 1, grupo: 'Deícticos', sentido: 'ese + sustantivo',
      es: { t: 'ese', ej: '¿Cuánto cuesta ese bolso?', nota: 'Masculino singular; femenino: esa.' },
      en: { t: 'that', ej: 'How much is that bag?' },
      fr: { t: 'ce … -là', aprox: true, ej: 'Je voudrais ce sac-là.', nota: 'El sustantivo va en medio: ce livre-là. Sin -là, ce no distingue "este" de "ese".' },
      it: { t: 'quello', ej: 'Quanto costa quello zaino?', nota: 'Concuerda y cambia mucho según el sustantivo: quel, quella, quei…' },
      de: { t: 'jener', ej: 'Jener Abend war unvergesslich.', nota: 'Marcado o formal. En la conversación se usa mucho der/die/das con énfasis.', alt: [{ t: 'der … da', nota: 'lo habitual al hablar: der Rucksack da' }] },
      ja: { t: 'その', rom: 'sono', ej: 'そのかばんはいくらですか。', ejrom: 'sono kaban wa ikura desu ka', nota: 'Va siempre delante del sustantivo.' },
      ko: { t: '그', rom: 'geu', ej: '그 가방은 얼마예요?', ejrom: 'geu gabang-eun eolmayeyo', nota: 'Va siempre delante del sustantivo.' },
      zh: { t: '那个', rom: 'nàge', ej: '那个包多少钱？', ejrom: 'nàge bāo duōshao qián', nota: 'El clasificador cambia según el sustantivo.' }
    },

    {
      id: 'bien-adverbio', nivel: 2, grupo: 'Más palabras clave', sentido: 'bien como adverbio: habla bien',
      es: 'bien',
      en: { t: 'well', nota: 'Good es el adjetivo; well el adverbio: she sings well.' },
      fr: 'bien',
      it: 'bene',
      de: 'gut',
      ja: { t: '上手に', lec: 'じょうずに', rom: 'jōzu ni', aprox: true, nota: 'No hay un adverbio neutro: 上手 es "hábil". Lo más general es よく, el adverbio de いい (bueno).', alt: [{ t: 'よく', rom: 'yoku', nota: 'bien, a menudo; el adverbio de いい' }] },
      ko: { t: '잘', rom: 'jal', nota: 'Se pega a la acción: 잘해요 = lo hace bien.' },
      zh: { t: '好', rom: 'hǎo', nota: 'Va tras el verbo con 得: 说得很好 (habla bien).' }
    },
    {
      id: 'mal-adverbio', nivel: 2, grupo: 'Más palabras clave', sentido: 'mal como adverbio',
      es: 'mal',
      en: { t: 'badly', nota: 'Bad es el adjetivo; badly el adverbio: he sings badly.' },
      fr: 'mal',
      it: 'male',
      de: 'schlecht',
      ja: { t: '下手に', lec: 'へたに', rom: 'heta ni', aprox: true, nota: '下手 es "torpe". Muchas veces se reformula con negativo: よくない (no bien) suena más natural.', alt: [{ t: 'よくない', rom: 'yokunai', nota: '"no bien": lo más natural' }] },
      ko: { t: '못', rom: 'mot', aprox: true, nota: 'Adverbio: 못해요 = lo hace mal / no sabe hacerlo. También sirve de "no poder".' },
      zh: { t: '差', rom: 'chà', aprox: true, nota: 'Con 得 tras el verbo: 说得很差. A menudo se dice simplemente 不好 (no bien).', alt: [{ t: '不好', rom: 'bù hǎo', nota: '"no bien": lo más dicho' }] }
    },
    {
      id: 'casi', nivel: 2, grupo: 'Más palabras clave',
      es: 'casi',
      en: { t: 'almost', alt: [{ t: 'nearly' }] },
      fr: 'presque',
      it: 'quasi',
      de: { t: 'fast', nota: 'Falso amigo: fast no es "rápido", es casi.' },
      ja: { t: 'ほとんど', rom: 'hotondo', nota: 'Con verbo afirmativo es "casi"; con negativo cambia a "apenas/casi no": ほとんど行かない (casi no voy).' },
      ko: { t: '거의', rom: 'geoui', nota: 'Igual que en japonés: con negativo vale "casi nunca": 거의 안 가요.' },
      zh: { t: '几乎', rom: 'jīhū' }
    },
    {
      id: 'otra-vez', nivel: 2, grupo: 'Más palabras clave',
      es: { t: 'otra vez', alt: [{ t: 'de nuevo' }] },
      en: 'again',
      fr: { t: 'encore', nota: 'La forma completa es encore une fois.', alt: [{ t: 'à nouveau', reg: 'cortes', nota: 'más escrito o formal' }] },
      it: { t: 'di nuovo', alt: [{ t: 'ancora' }] },
      de: { t: 'noch einmal', alt: [{ t: 'wieder', nota: 'de nuevo; más ligado al verbo: er kommt wieder' }] },
      ja: { t: 'もう一度', lec: 'もういちど', rom: 'mō ichido', nota: 'La frase de clase y de la vida real: もう一度お願いします (otra vez, por favor).' },
      ko: { t: '다시', rom: 'dasi', alt: [{ t: '한 번 더', rom: 'han beon deo', nota: 'una vez más' }] },
      zh: { t: '再', rom: 'zài', nota: 'Va antes del verbo: 再说一次 (dilo otra vez).', alt: [{ t: '再次', rom: 'zàicì', nota: 'más explícito o escrito' }] }
    },
    {
      id: 'juntos', nivel: 2, grupo: 'Más palabras clave',
      es: { t: 'juntos', nota: 'Concuerda: juntos/juntas.' },
      en: 'together',
      fr: 'ensemble',
      it: 'insieme',
      de: 'zusammen',
      ja: { t: '一緒に', lec: 'いっしょに', rom: 'issho ni' },
      ko: { t: '같이', rom: 'gachi', alt: [{ t: '함께', rom: 'hamkke', nota: 'más cuidado o escrito' }] },
      zh: { t: '一起', rom: 'yìqǐ' }
    },
    {
      id: 'de-verdad', nivel: 2, grupo: 'Más palabras clave', sentido: 'de verdad / en serio',
      es: { t: 'de verdad', nota: '¿De verdad? = ¿en serio?', alt: [{ t: 'de veras', zona: 'Latinoamérica' }] },
      en: { t: 'really', alt: [{ t: 'truly', nota: 'más enfático o formal' }] },
      fr: { t: 'vraiment', alt: [{ t: 'pour de vrai', reg: 'informal', nota: 'familiar: "en serio, no de broma"' }] },
      it: { t: 'davvero', alt: [{ t: 'veramente' }] },
      de: { t: 'wirklich', alt: [{ t: 'echt', reg: 'informal', nota: 'muy dicho: echt? = ¿de verdad?' }] },
      ja: { t: '本当に', lec: 'ほんとうに', rom: 'hontō ni', alt: [{ t: '本当', lec: 'ほんとう', rom: 'hontō', nota: 'a secas: ¿de verdad?' }] },
      ko: { t: '정말', rom: 'jeongmal', alt: [{ t: '진짜', rom: 'jinjja', reg: 'informal', nota: 'muy dicho: 진짜? = ¿de verdad?' }] },
      zh: { t: '真的', rom: 'zhēn de', nota: '¿De verdad?: 真的吗？' }
    },
    {
      id: 'despacio', nivel: 2, grupo: 'Más palabras clave',
      es: 'despacio',
      en: 'slowly',
      fr: { t: 'lentement', alt: [{ t: 'doucement', nota: 'suavemente, sin prisa; muy dicho' }] },
      it: { t: 'lentamente', alt: [{ t: 'piano', nota: 'lo más dicho: piano! = ¡despacio!' }] },
      de: 'langsam',
      ja: { t: 'ゆっくり', rom: 'yukkuri', nota: 'Vale "despacio" y "con calma": ゆっくりしてね (tómatelo con calma).' },
      ko: { t: '천천히', rom: 'cheoncheonhi' },
      zh: { t: '慢慢', rom: 'mànmàn', nota: 'Forma duplicada de 慢; antes del verbo puede llevar 地: 慢慢(地)说.' }
    },
    {
      id: 'rapido-adverbio', nivel: 2, grupo: 'Más palabras clave', sentido: 'rápido como adverbio: habla rápido',
      es: { t: 'rápido', nota: 'También rápidamente, más escrito.' },
      en: { t: 'fast', nota: 'Fast vale de adjetivo y de adverbio; fastly no existe.', alt: [{ t: 'quickly', nota: 'rápidamente, en poco tiempo' }] },
      fr: { t: 'vite', nota: 'Rapide es el adjetivo; el adverbio es vite.' },
      it: { t: 'velocemente', alt: [{ t: 'in fretta', nota: 'deprisa, lo más hablado' }] },
      de: 'schnell',
      ja: { t: '速く', lec: 'はやく', rom: 'hayaku', nota: 'El adjetivo 速い se hace adverbio cambiando -い por -く.', alt: [{ t: '早く', lec: 'はやく', rom: 'hayaku', nota: 'mismo sonido con otro kanji: pronto/temprano' }] },
      ko: { t: '빨리', rom: 'ppalli', nota: 'Del adjetivo 빠르다; 빨리 빨리 es casi lema nacional: ¡deprisa, deprisa!' },
      zh: { t: '快', rom: 'kuài', nota: 'Antes del verbo: 快走. ¡Rápido!: 快点！' }
    },
    {
      id: 'seguramente', nivel: 2, grupo: 'Más palabras clave',
      nota: 'En japonés, coreano y chino la certeza se matiza con la forma de la frase, no solo con el adverbio: por eso van marcados como aproximados.',
      es: { t: 'seguramente', alt: [{ t: 'seguro', nota: 'seguro que…' }] },
      en: { t: 'probably', nota: 'Trampa: surely ya casi no significa "probablemente"; suena retórico o espera confirmación.', alt: [{ t: 'surely', nota: '"sin duda", esperando confirmación' }] },
      fr: { t: 'probablement', alt: [{ t: 'sûrement', nota: 'igual de habitual' }] },
      it: { t: 'probabilmente', alt: [{ t: 'sicuramente' }] },
      de: { t: 'wahrscheinlich', nota: 'Sicher es más fuerte: "sin duda".', alt: [{ t: 'sicher', nota: 'seguro, sin duda' }] },
      ja: { t: 'たぶん', rom: 'tabun', aprox: true, nota: 'Es más bien "probablemente"; la certeza se ajusta con el verbo: 来るでしょう (seguramente vendrá).', alt: [{ t: 'きっと', rom: 'kitto', nota: 'seguro que sí, con más convicción' }] },
      ko: { t: '아마', rom: 'ama', aprox: true, nota: 'Es "probablemente"; se combina con -(으)ㄹ 거예요: 아마 올 거예요 (seguramente vendrá).', alt: [{ t: '분명히', rom: 'bunmyeonghi', nota: 'sin duda, más fuerte' }] },
      zh: { t: '可能', rom: 'kěnéng', aprox: true, nota: 'Es "posiblemente/probablemente". Para más certeza: 肯定.', alt: [{ t: '肯定', rom: 'kěndìng', nota: 'seguro que sí, más fuerte' }] }
    }
  ]
});
