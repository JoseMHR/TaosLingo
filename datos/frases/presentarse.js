/* Frases · Presentarte */
LINGO.tema('presentarse', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    de: 'Las nacionalidades son sustantivos con mayúscula: ich bin Spanier, y Spanierin si lo dice una mujer.',
    ja: 'Nunca さん con tu propio nombre, y evita あなた (tú): pregunta por la otra persona con su nombre o título.',
    ko: 'La edad se cuenta con números nativos (서른 살), no con los de origen chino que usan las fechas y el dinero.',
    zh: 'Preguntar la edad o el trabajo al conocer a alguien no es indiscreción: es conversación normal.'
  },
  items: [
    {
      id: 'me-llamo', nivel: 1,
      es: { t: 'Me llamo ___', alt: [{ t: 'Soy ___' }] },
      en: { t: 'My name is ___', alt: [{ t: 'I\'m ___', nota: 'Lo más habitual en conversación.' }] },
      fr: 'Je m\'appelle ___',
      it: 'Mi chiamo ___',
      de: { t: 'Ich heiße ___', alt: [{ t: 'Ich bin ___' }] },
      ja: {
        t: '___と言います', lec: '___といいます', rom: '___ to iimasu', lit: 'me llaman ___',
        alt: [
          { t: '___です', rom: '___ desu', nota: 'Más simple y muy común: el nombre y nada más.' },
          { t: '___と申します', lec: '___ともうします', rom: '___ to mōshimasu', reg: 'cortes', nota: 'En contextos formales de negocios.' }
        ]
      },
      ko: {
        t: '저는 ___예요', rom: 'jeoneun ___ yeyo', nota: 'Tras consonante es 이에요 (ieyo) en vez de 예요.',
        alt: [{ t: '___라고 해요', rom: '___ rago haeyo', lit: 'me llaman ___' }]
      },
      zh: { t: '我叫___', rom: 'wǒ jiào ___', lit: 'me llaman ___' }
    },
    {
      id: 'como-te-llamas', nivel: 1,
      es: { t: '¿Cómo se llama?', reg: 'cortes', alt: [{ t: '¿Cómo te llamas?', nota: 'En España el tuteo es lo normal enseguida.' }] },
      en: 'What\'s your name?',
      fr: { t: 'Comment vous appelez-vous ?', reg: 'cortes', alt: [{ t: 'Comment tu t\'appelles ?', reg: 'informal' }] },
      it: { t: 'Come si chiama?', reg: 'cortes', alt: [{ t: 'Come ti chiami?', reg: 'informal' }] },
      de: { t: 'Wie heißen Sie?', reg: 'cortes', alt: [{ t: 'Wie heißt du?', reg: 'informal' }] },
      ja: {
        t: 'お名前は何ですか', lec: 'おなまえはなんですか', rom: 'onamae wa nan desu ka', reg: 'cortes',
        alt: [{ t: 'お名前は', lec: 'おなまえは', rom: 'onamae wa', nota: 'Más ligero e igual de cortés, con tono de pregunta.' }]
      },
      ko: {
        t: '성함이 어떻게 되세요', rom: 'seonghami eotteoke doeseyo', reg: 'cortes', lit: '¿cómo es su nombre?',
        alt: [{ t: '이름이 뭐예요', rom: 'ireumi mwoyeyo', reg: 'neutro' }]
      },
      zh: {
        t: '你叫什么名字', rom: 'nǐ jiào shénme míngzi', lit: 'te llamas qué nombre',
        alt: [{ t: '您贵姓', rom: 'nín guìxìng', reg: 'cortes', lit: 'su apellido noble', nota: 'Pregunta cortés por el apellido.' }]
      }
    },
    {
      id: 'soy-de', tipo: 'patron', nivel: 1,
      es: 'Soy de ___',
      en: 'I\'m from ___',
      fr: { t: 'Je viens de ___', nota: 'Con países femeninos, de → d\' sin artículo (je viens d\'Espagne); con masculinos, du (je viens du Japon).', alt: [{ t: 'Je suis de ___', nota: 'Solo con ciudades: je suis de Madrid.' }] },
      it: { t: 'Vengo da ___', nota: 'Con países lleva artículo: vengo dalla Spagna.', alt: [{ t: 'Sono di ___', nota: 'Solo con ciudades: sono di Madrid.' }] },
      de: { t: 'Ich komme aus ___', nota: 'Con países y ciudades se usa aus.' },
      ja: {
        t: '___出身です', lec: '___しゅっしんです', rom: '___ shusshin desu', lit: 'soy originario de ___',
        alt: [{ t: '___から来ました', lec: '___からきました', rom: '___ kara kimashita', lit: 'vine de ___' }]
      },
      ko: {
        t: '___에서 왔어요', rom: '___ eseo wasseoyo', lit: 'vine de ___',
        alt: [{ t: '___ 사람이에요', rom: '___ saramieyo', lit: 'soy persona de ___' }]
      },
      zh: {
        t: '我从___来', rom: 'wǒ cóng ___ lái', lit: 'desde ___ vengo',
        alt: [{ t: '我是___人', rom: 'wǒ shì ___ rén', nota: 'Con países: 西班牙 + 人 = español.' }]
      },
      ejemplos: [
        {
          es: 'Soy de España', en: 'I\'m from Spain', fr: 'Je viens d\'Espagne', it: 'Vengo dalla Spagna', de: 'Ich komme aus Spanien',
          ja: { t: 'スペイン出身です', lec: 'スペインしゅっしんです', rom: 'supein shusshin desu' },
          ko: { t: '스페인에서 왔어요', rom: 'seupeineseo wasseoyo' },
          zh: { t: '我从西班牙来', rom: 'wǒ cóng xībānyá lái' }
        }
      ]
    },
    {
      id: 'de-donde-eres', nivel: 1,
      es: { t: '¿De dónde es?', reg: 'cortes', alt: [{ t: '¿De dónde eres?', reg: 'informal' }] },
      en: 'Where are you from?',
      fr: { t: 'D\'où venez-vous ?', reg: 'cortes', alt: [{ t: 'Tu viens d\'où ?', reg: 'informal' }] },
      it: { t: 'Di dov\'è?', reg: 'cortes', alt: [{ t: 'Di dove sei?', reg: 'informal' }] },
      de: { t: 'Woher kommen Sie?', reg: 'cortes', alt: [{ t: 'Woher kommst du?', reg: 'informal' }] },
      ja: {
        t: 'どこから来ましたか', lec: 'どこからきましたか', rom: 'doko kara kimashita ka',
        alt: [{ t: 'ご出身はどちらですか', lec: 'ごしゅっしんはどちらですか', rom: 'goshusshin wa dochira desu ka', reg: 'cortes' }]
      },
      ko: {
        t: '어디서 오셨어요', rom: 'eodiseo osyeosseoyo',
        alt: [{ t: '어느 나라에서 오셨어요', rom: 'eoneu naraeseo osyeosseoyo', nota: 'Preguntando por el país.' }]
      },
      zh: {
        t: '你是哪里人', rom: 'nǐ shì nǎlǐ rén', lit: 'eres persona de dónde',
        alt: [{ t: '你从哪里来', rom: 'nǐ cóng nǎlǐ lái' }]
      }
    },
    {
      id: 'y-tu', nivel: 1, sentido: 'devolver la pregunta',
      es: { t: '¿Y usted?', reg: 'cortes', alt: [{ t: '¿Y tú?', reg: 'informal' }] },
      en: 'And you?',
      fr: { t: 'Et vous ?', reg: 'cortes', alt: [{ t: 'Et toi ?', reg: 'informal' }] },
      it: { t: 'E lei?', reg: 'cortes', alt: [{ t: 'E tu?', reg: 'informal' }] },
      de: { t: 'Und Sie?', reg: 'cortes', alt: [{ t: 'Und du?', reg: 'informal' }] },
      ja: { t: '___さんは', rom: '___ san wa', nota: 'Se devuelve la pregunta con el nombre + さん: 田中さんは (¿y usted, Tanaka?).', alt: [{ t: 'あなたは', rom: 'anata wa', nota: 'Se entiende, pero suena distante o brusco.' }] },
      ko: {
        t: '___씨는요', rom: '___ ssineunyo', nota: 'El coreano evita el "tú": se devuelve la pregunta con el nombre + 씨는요, o con el cargo + 님은요 (선생님은요).'
      },
      zh: { t: '你呢', rom: 'nǐ ne', alt: [{ t: '您呢', rom: 'nín ne', reg: 'cortes' }] }
    },
    {
      id: 'mucho-gusto', nivel: 1, sentido: 'al conocer a alguien',
      ver: ['encantado'],
      es: { t: 'Mucho gusto', nota: 'El saludo estándar al presentarse en Latinoamérica; en España suena algo más formal que "encantado".' },
      en: 'Pleased to meet you',
      fr: { t: 'Ravi de faire votre connaissance', reg: 'cortes', nota: 'Ravie si lo dice una mujer (suena igual). Más elaborado que enchanté.' },
      it: { t: 'Piacere di conoscerla', reg: 'cortes', lit: 'placer de conocerla' },
      de: { t: 'Es freut mich, Sie kennenzulernen', reg: 'cortes', lit: 'me alegra conocerle', nota: 'La fórmula cortés al estrechar la mano.', alt: [{ t: 'Sehr erfreut', lit: 'muy contento', nota: 'Muy formal y algo anticuada.' }] },
      ja: { t: 'お会いできてうれしいです', lec: 'おあいできてうれしいです', rom: 'oai dekite ureshii desu', lit: 'me alegra haber podido verle', alt: [{ t: 'どうぞよろしくお願いします', lec: 'どうぞよろしくおねがいします', rom: 'dōzo yoroshiku onegai shimasu', nota: 'La fórmula con la que de verdad se cierra una presentación.' }] },
      ko: {
        t: '처음 뵙겠습니다', rom: 'cheoeum boepgesseumnida', reg: 'cortes', lit: 'le veo por primera vez', nota: 'La fórmula de las presentaciones formales.',
        alt: [{ t: '만나서 반갑습니다', rom: 'mannaseo bangapseumnida', reg: 'cortes' }]
      },
      zh: { t: '很荣幸认识您', rom: 'hěn róngxìng rènshi nín', lit: 'un honor conocerle', nota: 'Más formal que 很高兴认识你; por eso va con 您.' }
    },
    {
      id: 'vivo-en', tipo: 'patron', nivel: 1,
      es: 'Vivo en ___',
      en: 'I live in ___',
      fr: { t: 'J\'habite à ___', alt: [{ t: 'J\'habite en ___', nota: 'Con la mayoría de los países: en Espagne.' }] },
      it: { t: 'Vivo a ___', alt: [{ t: 'Vivo in ___', nota: 'Con los países: in Spagna.' }] },
      de: 'Ich wohne in ___',
      ja: { t: '___に住んでいます', lec: '___にすんでいます', rom: '___ ni sunde imasu' },
      ko: { t: '___에 살아요', rom: '___ e sarayo' },
      zh: { t: '我住在___', rom: 'wǒ zhù zài ___', lit: 'yo resido en ___' },
      ejemplos: [
        {
          es: 'Vivo en España', en: 'I live in Spain', fr: 'J\'habite en Espagne', it: 'Vivo in Spagna', de: 'Ich wohne in Spanien',
          ja: { t: 'スペインに住んでいます', lec: 'スペインにすんでいます', rom: 'supein ni sunde imasu' },
          ko: { t: '스페인에 살아요', rom: 'seupeine sarayo' },
          zh: { t: '我住在西班牙', rom: 'wǒ zhù zài xībānyá' }
        }
      ]
    },
    {
      id: 'soy-espanol', nivel: 2,
      nota: 'En japonés, coreano y chino la nacionalidad se construye literalmente: país + persona.',
      es: { t: 'Soy español', alt: [{ t: 'Soy española', nota: 'si lo dice una mujer' }] },
      en: 'I\'m Spanish',
      fr: { t: 'Je suis espagnol', alt: [{ t: 'Je suis espagnole', nota: 'si lo dice una mujer' }] },
      it: { t: 'Sono spagnolo', alt: [{ t: 'Sono spagnola', nota: 'si lo dice una mujer' }] },
      de: { t: 'Ich bin Spanier', alt: [{ t: 'Ich bin Spanierin', nota: 'si lo dice una mujer' }] },
      ja: { t: 'スペイン人です', lec: 'スペインじんです', rom: 'supeinjin desu', lit: 'soy persona de España' },
      ko: { t: '스페인 사람이에요', rom: 'seupein saramieyo', lit: 'soy persona de España' },
      zh: { t: '我是西班牙人', rom: 'wǒ shì xībānyá rén', lit: 'soy persona de España' }
    },
    {
      id: 'hablo-espanol-ingles', nivel: 2,
      es: 'Hablo español e inglés',
      en: 'I speak Spanish and English',
      fr: 'Je parle espagnol et anglais',
      it: 'Parlo spagnolo e inglese',
      de: 'Ich spreche Spanisch und Englisch',
      ja: { t: 'スペイン語と英語を話します', lec: 'スペインごとえいごをはなします', rom: 'supeingo to eigo o hanashimasu' },
      ko: { t: '스페인어랑 영어를 해요', rom: 'seupeineorang yeongeoreul haeyo' },
      zh: { t: '我会说西班牙语和英语', rom: 'wǒ huì shuō xībānyáyǔ hé yīngyǔ' }
    },
    {
      id: 'soy-profesion', tipo: 'patron', nivel: 2, sentido: 'a qué te dedicas',
      nota: 'Las profesiones cambian de género en varios idiomas: mírate el tema de profesiones en vocabulario.',
      es: { t: 'Soy ___', nota: 'Sin artículo: soy profesor, no "soy un profesor".' },
      en: { t: 'I\'m a ___', nota: 'Con artículo: la gran diferencia con el español.' },
      fr: { t: 'Je suis ___', nota: 'Sin artículo, como en español.' },
      it: 'Sono ___',
      de: { t: 'Ich bin ___', nota: 'Sin artículo: ich bin Entwickler.' },
      ja: { t: '___です', rom: '___ desu' },
      ko: { t: '___예요', rom: '___ yeyo', nota: 'Tras consonante es 이에요 (ieyo).' },
      zh: { t: '我是___', rom: 'wǒ shì ___' },
      ejemplos: [
        {
          es: 'Soy desarrollador', en: 'I\'m a developer', fr: 'Je suis développeur', it: 'Sono sviluppatore', de: 'Ich bin Entwickler',
          ja: { t: 'エンジニアです', rom: 'enjinia desu', nota: 'El desarrollador de software se presenta como "ingeniero".' },
          ko: { t: '개발자예요', rom: 'gaebaljayeyo' },
          zh: { t: '我是程序员', rom: 'wǒ shì chéngxùyuán' }
        },
        {
          es: 'Soy profesor', en: 'I\'m a teacher', fr: 'Je suis professeur', it: 'Sono insegnante', de: 'Ich bin Lehrer',
          ja: { t: '教師です', lec: 'きょうしです', rom: 'kyōshi desu', nota: 'Llamarse a uno mismo 先生 (sensei) suena presumido.' },
          ko: { t: '교사예요', rom: 'gyosayeyo', nota: 'Uno mismo no se llama 선생님: lleva el honorífico 님.' },
          zh: { t: '我是老师', rom: 'wǒ shì lǎoshī' }
        }
      ]
    },
    {
      id: 'trabajo-en', tipo: 'patron', nivel: 2,
      es: 'Trabajo en ___',
      en: { t: 'I work at ___', alt: [{ t: 'I work in ___', nota: 'Con lugares y sectores: in a hospital, in IT.' }] },
      fr: 'Je travaille dans ___',
      it: 'Lavoro in ___',
      de: { t: 'Ich arbeite in ___', nota: 'Con empresas suele decirse bei: ich arbeite bei einer Bank.' },
      ja: { t: '___で働いています', lec: '___ではたらいています', rom: '___ de hataraite imasu' },
      ko: {
        t: '___에서 일해요', rom: '___ eseo ilhaeyo',
        alt: [{ t: '___에 다녀요', rom: '___ e danyeoyo', lit: 'ando a ___', nota: 'Muy habitual hablando.' }]
      },
      zh: { t: '我在___工作', rom: 'wǒ zài ___ gōngzuò', lit: 'yo en ___ trabajo' },
      ejemplos: [
        {
          es: 'Trabajo en un hospital', en: 'I work in a hospital', fr: 'Je travaille dans un hôpital', it: 'Lavoro in un ospedale', de: 'Ich arbeite in einem Krankenhaus',
          ja: { t: '病院で働いています', lec: 'びょういんではたらいています', rom: 'byōin de hataraite imasu' },
          ko: { t: '병원에서 일해요', rom: 'byeongwoneseo ilhaeyo' },
          zh: { t: '我在医院工作', rom: 'wǒ zài yīyuàn gōngzuò' }
        }
      ]
    },
    {
      id: 'estoy-de-vacaciones', nivel: 2,
      es: { t: 'Estoy aquí de vacaciones', alt: [{ t: 'Estoy aquí por trabajo' }] },
      en: { t: 'I\'m here on vacation', alt: [{ t: 'I\'m here on business', nota: 'Por trabajo: on business.' }] },
      fr: { t: 'Je suis ici en vacances', alt: [{ t: 'Je suis ici pour le travail' }] },
      it: { t: 'Sono qui in vacanza', alt: [{ t: 'Sono qui per lavoro' }] },
      de: { t: 'Ich bin hier im Urlaub', alt: [{ t: 'Ich bin geschäftlich hier' }] },
      ja: {
        t: '旅行で来ています', lec: 'りょこうできています', rom: 'ryokō de kite imasu', lit: 'he venido de viaje',
        alt: [{ t: '仕事で来ています', lec: 'しごとできています', rom: 'shigoto de kite imasu', nota: 'Por trabajo.' }]
      },
      ko: {
        t: '여행하러 왔어요', rom: 'yeohaenghareo wasseoyo', lit: 'vine a viajar',
        alt: [{ t: '출장으로 왔어요', rom: 'chuljangeuro wasseoyo', nota: 'Por trabajo: de viaje de negocios.' }]
      },
      zh: {
        t: '我来这里度假', rom: 'wǒ lái zhèlǐ dùjià',
        alt: [{ t: '我来这里出差', rom: 'wǒ lái zhèlǐ chūchāi', nota: 'Por trabajo: 出差 es el viaje de negocios.' }]
      }
    },
    {
      id: 'mi-pareja', nivel: 2, sentido: 'presentando a tu mujer o marido',
      es: { t: 'Esta es mi mujer', alt: [{ t: 'Este es mi marido' }] },
      en: { t: 'This is my wife', alt: [{ t: 'This is my husband' }] },
      fr: { t: 'Voici ma femme', alt: [{ t: 'Voici mon mari' }] },
      it: { t: 'Questa è mia moglie', nota: 'Con la familia el posesivo va sin artículo: mia moglie, no "la mia moglie".', alt: [{ t: 'Questo è mio marito' }] },
      de: { t: 'Das ist meine Frau', alt: [{ t: 'Das ist mein Mann' }] },
      ja: {
        t: 'こちらは妻です', lec: 'こちらはつまです', rom: 'kochira wa tsuma desu', nota: 'La propia mujer es 妻; 奥さん (okusan) es la de los demás.',
        alt: [{ t: 'こちらは夫です', lec: 'こちらはおっとです', rom: 'kochira wa otto desu', nota: 'Mi marido.' }]
      },
      ko: {
        t: '제 아내예요', rom: 'je anaeyeyo',
        alt: [{ t: '제 남편이에요', rom: 'je nampyeonieyo', nota: 'Mi marido.' }]
      },
      zh: {
        t: '这是我太太', rom: 'zhè shì wǒ tàitai',
        alt: [{ t: '这是我丈夫', rom: 'zhè shì wǒ zhàngfu', nota: 'Mi marido.' }]
      }
    },
    {
      id: 'tengo-anos', tipo: 'patron', nivel: 2,
      es: { t: 'Tengo ___ años', nota: 'Se dice "tener", no "ser".' },
      en: { t: 'I\'m ___ years old', nota: 'Con "ser": la gran trampa. Hablando se suele soltar solo el número: I\'m thirty.' },
      fr: 'J\'ai ___ ans',
      it: 'Ho ___ anni',
      de: { t: 'Ich bin ___ Jahre alt', nota: 'Con "ser", como en inglés.' },
      ja: { t: '___歳です', lec: '___さいです', rom: '___ sai desu', nota: 'El número lleva el contador 歳.' },
      ko: {
        t: '___살이에요', rom: '___ sarieyo',
        nota: 'En 2023 Corea adoptó por ley la edad internacional, pero en la vida diaria aún se oye la edad coreana, uno o dos años más.'
      },
      zh: { t: '我___岁', rom: 'wǒ ___ suì' },
      ejemplos: [
        {
          es: 'Tengo treinta años', en: 'I\'m thirty years old', fr: 'J\'ai trente ans', it: 'Ho trent\'anni', de: 'Ich bin dreißig Jahre alt',
          ja: { t: '三十歳です', lec: 'さんじゅっさいです', rom: 'sanjussai desu' },
          ko: { t: '서른 살이에요', rom: 'seoreun sarieyo', nota: 'La edad se cuenta con números nativos.' },
          zh: { t: '我三十岁', rom: 'wǒ sānshí suì' }
        }
      ]
    },
    {
      id: 'cuantos-anos', nivel: 2,
      es: { t: '¿Cuántos años tiene?', reg: 'cortes', alt: [{ t: '¿Cuántos años tienes?', reg: 'informal' }] },
      en: 'How old are you?',
      fr: { t: 'Quel âge avez-vous ?', reg: 'cortes', alt: [{ t: 'Tu as quel âge ?', reg: 'informal' }] },
      it: { t: 'Quanti anni ha?', reg: 'cortes', alt: [{ t: 'Quanti anni hai?', reg: 'informal' }] },
      de: { t: 'Wie alt sind Sie?', reg: 'cortes', alt: [{ t: 'Wie alt bist du?', reg: 'informal' }] },
      ja: {
        t: 'おいくつですか', rom: 'oikutsu desu ka', reg: 'cortes',
        alt: [{ t: '何歳ですか', lec: 'なんさいですか', rom: 'nansai desu ka', reg: 'neutro' }]
      },
      ko: {
        t: '나이가 어떻게 되세요', rom: 'naiga eotteoke doeseyo', reg: 'cortes', lit: '¿cómo es su edad?',
        alt: [{ t: '몇 살이에요', rom: 'myeot sarieyo', reg: 'neutro' }]
      },
      zh: {
        t: '你多大了', rom: 'nǐ duō dà le', lit: 'tú qué tan grande',
        alt: [{ t: '您多大年纪了', rom: 'nín duō dà niánjì le', reg: 'cortes', nota: 'Con personas mayores.' }]
      }
    },
    {
      id: 'a-que-te-dedicas', nivel: 2,
      nota: 'En China, Corea y Japón preguntar por el trabajo al conocer a alguien es conversación normal, no indiscreción.',
      es: { t: '¿A qué se dedica?', reg: 'cortes', alt: [{ t: '¿A qué te dedicas?', reg: 'informal' }] },
      en: 'What do you do for a living?',
      fr: { t: 'Que faites-vous dans la vie ?', reg: 'cortes', alt: [{ t: 'Tu fais quoi dans la vie ?', reg: 'informal' }] },
      it: { t: 'Che lavoro fa?', reg: 'cortes', alt: [{ t: 'Che lavoro fai?', reg: 'informal' }] },
      de: { t: 'Was machen Sie beruflich?', reg: 'cortes', alt: [{ t: 'Was machst du beruflich?', reg: 'informal' }] },
      ja: {
        t: 'お仕事は何をされていますか', lec: 'おしごとはなにをされていますか', rom: 'oshigoto wa nani o sarete imasu ka', reg: 'cortes',
        alt: [{ t: 'どんなお仕事ですか', lec: 'どんなおしごとですか', rom: 'donna oshigoto desu ka', nota: 'Más ligera: ¿qué tipo de trabajo?' }]
      },
      ko: {
        t: '무슨 일 하세요', rom: 'museun il haseyo', lit: '¿qué trabajo hace?',
        alt: [{ t: '직업이 뭐예요', rom: 'jigeobi mwoyeyo', reg: 'neutro', nota: 'Más directa: preguntar a secas por la 직업 (profesión) puede sonar algo frío.' }]
      },
      zh: {
        t: '你是做什么工作的', rom: 'nǐ shì zuò shénme gōngzuò de', lit: '¿eres de hacer qué trabajo?',
        alt: [{ t: '你做什么工作', rom: 'nǐ zuò shénme gōngzuò' }]
      }
    },
    {
      id: 'estas-casado', nivel: 2,
      nota: 'Pregunta bastante normal en Asia oriental y personal en Europa: en Alemania o Francia no se hace a la primera.',
      es: { t: '¿Está casado?', reg: 'cortes', alt: [{ t: '¿Estás casado?', reg: 'informal' }, { t: '¿Estás casada?', nota: 'a una mujer' }] },
      en: 'Are you married?',
      fr: { t: 'Vous êtes marié ?', alt: [{ t: 'Tu es marié ?', reg: 'informal' }, { t: 'Vous êtes mariée ?', nota: 'a una mujer' }] },
      it: { t: 'È sposato?', reg: 'cortes', alt: [{ t: 'Sei sposato?', reg: 'informal' }, { t: 'È sposata?', nota: 'a una mujer' }] },
      de: { t: 'Sind Sie verheiratet?', reg: 'cortes', alt: [{ t: 'Bist du verheiratet?', reg: 'informal' }] },
      ja: {
        t: '結婚はされていますか', lec: 'けっこんはされていますか', rom: 'kekkon wa sarete imasu ka', reg: 'cortes',
        alt: [{ t: '結婚していますか', lec: 'けっこんしていますか', rom: 'kekkon shite imasu ka', reg: 'neutro', nota: 'Correcta, pero más directa.' }]
      },
      ko: { t: '결혼하셨어요', rom: 'gyeolhonhasyeosseoyo', reg: 'cortes', lit: '¿se ha casado?', nota: 'En Corea es una pregunta frecuente al conocer a alguien, aunque entre jóvenes cada vez se evita más.' },
      zh: { t: '你结婚了吗', rom: 'nǐ jiéhūn le ma', lit: '¿ya te casaste?' }
    },
    {
      id: 'tienes-hijos', nivel: 2,
      es: { t: '¿Tiene hijos?', reg: 'cortes', alt: [{ t: '¿Tienes hijos?', reg: 'informal' }] },
      en: { t: 'Do you have children?', alt: [{ t: 'Do you have kids?', nota: 'Lo más habitual hablando.' }] },
      fr: { t: 'Vous avez des enfants ?', reg: 'cortes', alt: [{ t: 'Tu as des enfants ?', reg: 'informal' }] },
      it: { t: 'Ha figli?', reg: 'cortes', alt: [{ t: 'Hai figli?', reg: 'informal' }] },
      de: { t: 'Haben Sie Kinder?', reg: 'cortes', alt: [{ t: 'Hast du Kinder?', reg: 'informal' }] },
      ja: { t: 'お子さんはいますか', lec: 'おこさんはいますか', rom: 'okosan wa imasu ka', lit: '¿hay hijos?', nota: 'El hijo de los demás lleva el honorífico お y el -さん; 子供はいますか es correcto, pero menos cortés.' },
      ko: { t: '자녀가 있으세요', rom: 'janyega isseuseyo', reg: 'cortes', alt: [{ t: '아이가 있어요', rom: 'aiga isseoyo', reg: 'neutro' }] },
      zh: { t: '你有孩子吗', rom: 'nǐ yǒu háizi ma' }
    },
    {
      id: 'es-mi-primera-vez-aqui', nivel: 2,
      nota: 'Frase mágica: a menudo desbloquea recomendaciones y ayuda extra del local.',
      es: 'Es mi primera vez aquí',
      en: "It's my first time here",
      fr: 'C\'est la première fois que je viens ici',
      it: 'È la prima volta che vengo qui',
      de: 'Ich bin zum ersten Mal hier',
      ja: { t: 'ここに来るのは初めてです', lec: 'ここにくるのははじめてです', rom: 'koko ni kuru no wa hajimete desu', lit: 'venir aquí es la primera vez', alt: [{ t: '初めて来ました', lec: 'はじめてきました', rom: 'hajimete kimashita', nota: 'Es la primera vez que vengo.' }] },
      ko: { t: '여기는 처음이에요', rom: 'yeogineun cheoeumieyo', lit: 'aquí es la primera vez' },
      zh: { t: '这是我第一次来这里', rom: 'zhè shì wǒ dìyīcì lái zhèlǐ', lit: 'esta es mi primera vez de venir aquí' }
    },
    {
      id: 'cuanto-tiempo-te-quedas', nivel: 2, sentido: 'preguntando al viajero cuánto se queda',
      es: { t: '¿Cuánto tiempo se queda?', reg: 'cortes', alt: [{ t: '¿Cuánto tiempo te quedas?', reg: 'informal' }] },
      en: 'How long are you staying?',
      fr: { t: 'Combien de temps restez-vous ?', reg: 'cortes', alt: [{ t: 'Tu restes combien de temps ?', reg: 'informal' }] },
      it: { t: 'Quanto tempo resta?', reg: 'cortes', alt: [{ t: 'Quanto tempo resti?', reg: 'informal' }] },
      de: { t: 'Wie lange bleiben Sie?', reg: 'cortes', alt: [{ t: 'Wie lange bleibst du?', reg: 'informal' }] },
      ja: { t: 'どのくらい滞在しますか', lec: 'どのくらいたいざいしますか', rom: 'dono kurai taizai shimasu ka', alt: [{ t: 'いつまでいますか', rom: 'itsu made imasu ka', lit: '¿hasta cuándo está?', nota: 'Más directa y muy usada.' }] },
      ko: { t: '얼마나 머무실 거예요', rom: 'eolmana meomusil geoyeyo', reg: 'cortes', alt: [{ t: '얼마 동안 있을 거예요', rom: 'eolma dongan isseul geoyeyo', reg: 'neutro' }] },
      zh: { t: '你在这里待多久', rom: 'nǐ zài zhèlǐ dāi duōjiǔ', lit: 'tú aquí te quedas cuánto', alt: [{ t: '你要待几天', rom: 'nǐ yào dāi jǐ tiān', lit: '¿cuántos días te quedas?' }] }
    }
  ]
});
