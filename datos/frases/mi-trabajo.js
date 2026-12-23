/* Frases · Hablar de tu trabajo */
LINGO.tema('mi-trabajo', {
  claves: {
    de: '"Job" es la palabra normal para el puesto de trabajo, y el teletrabajo se dice "Homeoffice" tal cual: ambos anglicismos son ya alemán estándar de oficina.',
    ja: 'En japonés te presentas primero por tu empresa y luego por tu nombre: lo de la casa va antes que la persona. Y al hablar de tu empresa fuera, se baja lo propio (humildad) y se sube lo del otro: eso es el keigo laboral.',
    ko: '"Soy nuevo" en la empresa coreana es 신입 (sinip), casi una categoría oficial: tu año de entrada marca mucho tu relación con los demás.',
    zh: 'Para preguntar a qué se dedica alguien: 你是做什么的? (nǐ shì zuò shénme de), lit. "¿eres de hacer qué?".'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'soy-desarrollador', nivel: 2,
      es: { t: 'Soy desarrollador de software', alt: [{ t: 'Soy desarrolladora de software', nota: 'si lo dice una mujer' }] },
      en: 'I\'m a software developer',
      fr: { t: 'Je suis développeur', nota: 'En francés, "développeur" ya significa desarrollador de software; no hace falta más.', alt: [{ t: 'Je suis développeuse', nota: 'si lo dice una mujer' }] },
      it: 'Sono uno sviluppatore di software',
      de: { t: 'Ich bin Softwareentwickler', alt: [{ t: 'Ich bin Softwareentwicklerin', nota: 'si lo dice una mujer' }] },
      ja: { t: 'ソフトウェアエンジニアです', rom: 'sofutowea enjinia desu', nota: 'En japonés la profesión va sin artículo ni género: です y listo.' },
      ko: { t: '소프트웨어 개발자입니다', rom: 'sopeuteuweeo gaebaljaimnida', reg: 'cortes' },
      zh: { t: '我是软件工程师', rom: 'wǒ shì ruǎnjiàn gōngchéngshī' }
    },
    {
      id: 'trabajo-en-empresa', nivel: 2, sentido: 'sin dar el nombre de la empresa',
      es: 'Trabajo en una empresa de tecnología',
      en: 'I work for a tech company',
      fr: 'Je travaille dans une entreprise de technologie',
      it: 'Lavoro in un\'azienda di tecnologia',
      de: 'Ich arbeite bei einem Technologieunternehmen',
      ja: { t: 'IT系の会社で働いています', lec: 'ITけいのかいしゃではたらいています', rom: 'aitī-kei no kaisha de hataraite imasu', nota: 'IT系 (kei, "del ramo") es la forma natural de decir "del sector tecnológico".' },
      ko: { t: 'IT 회사에서 일해요', rom: 'aiti hoesaeseo ilhaeyo', nota: 'IT se lee 아이티: es lo más habitual.', alt: [{ t: '기술 회사에서 일해요', rom: 'gisul hoesaeseo ilhaeyo', nota: 'correcto, pero menos usado' }] },
      zh: { t: '我在一家科技公司工作', rom: 'wǒ zài yì jiā kējì gōngsī gōngzuò' }
    },
    {
      id: 'en-que-equipo-estas', nivel: 2,
      es: '¿En qué equipo estás tú?',
      en: 'What team are you on?',
      fr: { t: 'Tu es dans quelle équipe ?', nota: 'Hablado; la forma escrita cuidada es "Dans quelle équipe es-tu ?".' },
      it: 'In quale team sei?',
      de: { t: 'In welchem Team bist du?', alt: [{ t: 'In welchem Team sind Sie?', reg: 'cortes' }] },
      ja: { t: 'どのチームですか', rom: 'dono chīmu desu ka', lit: '¿de qué equipo es?' },
      ko: { t: '어느 팀이세요', rom: 'eoneu timiseyo', reg: 'cortes' },
      zh: { t: '你在哪个团队', rom: 'nǐ zài nǎge tuánduì' }
    },
    {
      id: 'soy-nuevo-aqui', nivel: 2,
      es: { t: 'Soy nuevo aquí', alt: [{ t: 'Soy nueva aquí', nota: 'si lo dice una mujer' }] },
      en: 'I\'m new here',
      fr: { t: 'Je suis nouveau ici', alt: [{ t: 'Je suis nouvelle ici', nota: 'si lo dice una mujer' }] },
      it: { t: 'Sono nuovo qui', alt: [{ t: 'Sono nuova qui', nota: 'si lo dice una mujer' }] },
      de: 'Ich bin neu hier',
      ja: { t: '新人です', lec: 'しんじんです', rom: 'shinjin desu', lit: 'soy persona nueva', nota: '新人 (shinjin) es la palabra exacta para el recién llegado a una empresa.' },
      ko: { t: '신입입니다', rom: 'sinibimnida', reg: 'cortes', lit: 'soy nuevo ingreso', nota: '신입 (sinip) es la categoría del novato en la empresa coreana.' },
      zh: { t: '我是新来的', rom: 'wǒ shì xīn lái de' }
    },
    {
      id: 'es-mi-primer-dia', nivel: 2,
      es: 'Es mi primer día',
      en: 'It\'s my first day',
      fr: 'C\'est mon premier jour',
      it: 'È il mio primo giorno',
      de: 'Es ist mein erster Tag',
      ja: { t: '今日が初日です', lec: 'きょうがしょにちです', rom: 'kyō ga shonichi desu', lit: 'hoy es el día primero' },
      ko: { t: '오늘이 첫 출근이에요', rom: 'oneuri cheot chulgeunieyo', lit: 'hoy es el primer venir al trabajo' },
      zh: { t: '今天是我第一天上班', rom: 'jīntiān shì wǒ dì-yī tiān shàngbān' }
    },
    {
      id: 'trabajo-en-equipo-de', tipo: 'patron', nivel: 2, sentido: 'tamaño del equipo',
      es: 'Trabajo en un equipo de ___ personas',
      en: 'I work in a team of ___ people',
      fr: 'Je travaille dans une équipe de ___ personnes',
      it: 'Lavoro in un team di ___ persone',
      de: { t: 'Wir sind ___ im Team', lit: 'somos ___ en el equipo', nota: 'El alemán lo dice al revés: "somos cinco en el equipo".' },
      ja: { t: '___人のチームで働いています', lec: '___にんのチームではたらいています', rom: '___-nin no chīmu de hataraite imasu', nota: 'El contador 人 cambia de lectura según el número: 1人 hitori, 2人 futari, 3人 san-nin.' },
      ko: { t: '저희 팀은 ___명이에요', rom: 'jeohui timeun ___myeongieyo', lit: 'nuestro equipo es de ___ personas', nota: '명 (myeong) es el contador de personas, con números nativos: 다섯 명. Como en chino, se dice cuántos son.' },
      zh: { t: '我们团队有___个人', rom: 'wǒmen tuánduì yǒu ___ ge rén', nota: 'Más natural decir cuántos tiene el equipo: "nuestro equipo tiene X personas".' },
      ejemplos: [
        {
          es: 'Trabajo en un equipo de cinco personas', en: 'I work in a team of five people', fr: 'Je travaille dans une équipe de cinq personnes', it: 'Lavoro in un team di cinque persone', de: 'Wir sind fünf im Team',
          ja: { t: '五人のチームで働いています', lec: 'ごにんのチームではたらいています', rom: 'gonin no chīmu de hataraite imasu' }, ko: { t: '저희 팀은 다섯 명이에요', rom: 'jeohui timeun daseot myeongieyo' }, zh: { t: '我们团队有五个人', rom: 'wǒmen tuánduì yǒu wǔ ge rén' }
        }
      ]
    },
    {
      id: 'llevo-anos-aqui', tipo: 'patron', nivel: 2,
      es: 'Llevo ___ años aquí',
      en: 'I\'ve been here for ___ years',
      fr: 'Je suis ici depuis ___ ans',
      it: 'Sono qui da ___ anni',
      de: 'Ich bin seit ___ Jahren hier',
      ja: { t: '入社して___年です', lec: 'にゅうしゃして___ねんです', rom: 'nyūsha shite ___-nen desu', lit: 'haciendo el entrar-en-la-empresa, son ___ años' },
      ko: { t: '___년째 일하고 있어요', rom: '___nyeonjjae ilhago isseoyo', nota: '째 expresa que llevas ese tiempo en ello.' },
      zh: { t: '我在这里工作___年了', rom: 'wǒ zài zhèlǐ gōngzuò ___ nián le' },
      ejemplos: [
        {
          es: 'Llevo tres años aquí', en: 'I\'ve been here for three years', fr: 'Je suis ici depuis trois ans', it: 'Sono qui da tre anni', de: 'Ich bin seit drei Jahren hier',
          ja: { t: '入社して三年です', lec: 'にゅうしゃしてさんねんです', rom: 'nyūsha shite san-nen desu' }, ko: { t: '삼 년째 일하고 있어요', rom: 'sam nyeonjjae ilhago isseoyo' }, zh: { t: '我在这里工作三年了', rom: 'wǒ zài zhèlǐ gōngzuò sān nián le' }
        }
      ]
    },
    {
      id: 'me-encargo-de', tipo: 'patron', nivel: 2,
      es: 'Me encargo de ___',
      en: 'I\'m in charge of ___',
      fr: 'Je m\'occupe de ___',
      it: 'Mi occupo di ___',
      de: 'Ich bin für ___ zuständig',
      ja: { t: '___を担当しています', lec: '___をたんとうしています', rom: '___ o tantō shite imasu' },
      ko: { t: '___를 담당하고 있어요', rom: '___reul damdanghago isseoyo', nota: 'Tras vocal, 를; tras consonante, 을.' },
      zh: { t: '我负责___', rom: 'wǒ fùzé ___' },
      ejemplos: [
        {
          es: 'Me encargo de las pruebas', en: 'I\'m in charge of testing', fr: 'Je m\'occupe des tests', it: 'Mi occupo dei test', de: 'Ich bin für die Tests zuständig',
          ja: { t: 'テストを担当しています', lec: 'テストをたんとうしています', rom: 'tesuto o tantō shite imasu' }, ko: { t: '테스트를 담당하고 있어요', rom: 'teseuteureul damdanghago isseoyo' }, zh: { t: '我负责测试', rom: 'wǒ fùzé cèshì' }
        }
      ]
    },
    {
      id: 'usamos', tipo: 'patron', nivel: 2, sentido: 'con qué herramientas o tecnología trabajáis',
      es: 'Usamos ___',
      en: 'We use ___',
      fr: 'On utilise ___',
      it: 'Usiamo ___',
      de: { t: 'Wir benutzen ___', alt: [{ t: 'Wir arbeiten mit ___' }] },
      ja: { t: '___を使っています', lec: '___をつかっています', rom: '___ o tsukatte imasu' },
      ko: { t: '___를 써요', rom: '___reul sseoyo', nota: 'Tras vocal, 를; tras consonante, 을.' },
      zh: { t: '我们用___', rom: 'wǒmen yòng ___' },
      ejemplos: [
        {
          es: 'Usamos mucho las videollamadas', en: 'We use video calls a lot', fr: 'On utilise beaucoup la visio', it: 'Usiamo molto le videochiamate', de: 'Wir benutzen oft Videocalls',
          ja: { t: 'ビデオ通話をよく使っています', lec: 'ビデオつうわをよくつかっています', rom: 'bideo tsūwa o yoku tsukatte imasu' }, ko: { t: '화상회의 툴을 많이 써요', rom: 'hwasanghoeui tureul mani sseoyo' }, zh: { t: '我们经常用视频会议', rom: 'wǒmen jīngcháng yòng shìpín huìyì' }
        }
      ]
    },
    {
      id: 'trabajo-desde-casa', nivel: 2,
      es: 'Trabajo desde casa dos días a la semana',
      en: 'I work from home two days a week',
      fr: { t: 'Je suis en télétravail deux jours par semaine', nota: 'Télétravail es la palabra exacta del trabajo a distancia en Francia.' },
      it: 'Lavoro da casa due giorni a settimana',
      de: { t: 'Ich arbeite zwei Tage pro Woche im Homeoffice', nota: 'Homeoffice se dice tal cual, como anglicismo alemán.' },
      ja: { t: '週に二日は家で働いています', lec: 'しゅうにふつかはいえではたらいています', rom: 'shū ni futsuka wa ie de hataraite imasu', alt: [{ t: '週二日は在宅勤務です', lec: 'しゅうふつかはざいたくきんむです', rom: 'shū futsuka wa zaitaku kinmu desu', nota: '在宅勤務 (zaitaku kinmu) es el término formal del teletrabajo.' }] },
      ko: { t: '일주일에 이틀은 재택근무해요', rom: 'iljuire iteureun jaetaekgeunmuhaeyo', nota: '재택근무 (jaetaekgeunmu) es la palabra exacta del teletrabajo.' },
      zh: { t: '我每周两天在家工作', rom: 'wǒ měi zhōu liǎng tiān zàijiā gōngzuò' }
    },
    {
      id: 'me-llevo-bien-con-mi-equipo', nivel: 2,
      es: 'Me llevo bien con mi equipo',
      en: 'I get along well with my team',
      fr: 'Je m\'entends bien avec mon équipe',
      it: 'Vado d\'accordo con il mio team',
      de: 'Ich komme gut mit meinem Team aus',
      ja: { t: 'チームのみんなと仲がいいです', lec: 'チームのみんなとなかがいいです', rom: 'chīmu no minna to naka ga ii desu', lit: 'con todos los del equipo la relación es buena' },
      ko: { t: '팀원들이랑 잘 지내요', rom: 'timwondeurirang jal jinaeyo', lit: 'me llevo bien con los miembros del equipo' },
      zh: { t: '我和团队相处得很好', rom: 'wǒ hé tuánduì xiāngchǔ de hěn hǎo' }
    },
    {
      id: 'me-gusta-mi-trabajo', nivel: 2,
      es: 'Me gusta mi trabajo',
      en: 'I like my job',
      fr: 'J\'aime mon travail',
      it: 'Mi piace il mio lavoro',
      de: { t: 'Meine Arbeit macht mir Spaß', lit: 'mi trabajo me hace diversión', nota: 'La forma natural en alemán; "Ich mag meinen Job" también se oye.' },
      ja: { t: '仕事が楽しいです', lec: 'しごとがたのしいです', rom: 'shigoto ga tanoshii desu', lit: 'el trabajo es divertido' },
      ko: { t: '일이 재미있어요', rom: 'iri jaemiisseoyo', lit: 'el trabajo es interesante-divertido' },
      zh: { t: '我喜欢我的工作', rom: 'wǒ xǐhuan wǒ de gōngzuò' }
    },
    {
      id: 'antes-trabajaba-en', tipo: 'patron', nivel: 2,
      es: 'Antes trabajaba en ___',
      en: 'I used to work at ___',
      fr: 'Avant, je travaillais dans ___',
      it: 'Prima lavoravo in ___',
      de: { t: 'Vorher habe ich bei ___ gearbeitet', nota: 'El alemán hablado prefiere el perfecto ("habe gearbeitet") al pasado simple.' },
      ja: { t: '前は___で働いていました', lec: 'まえは___ではたらいていました', rom: 'mae wa ___ de hataraite imashita' },
      ko: { t: '전에는 ___에서 일했어요', rom: 'jeoneneun ___eseo ilhaesseoyo' },
      zh: { t: '我以前在___工作', rom: 'wǒ yǐqián zài ___ gōngzuò' },
      ejemplos: [
        {
          es: 'Antes trabajaba en un banco', en: 'I used to work at a bank', fr: 'Avant, je travaillais dans une banque', it: 'Prima lavoravo in una banca', de: 'Vorher habe ich bei einer Bank gearbeitet',
          ja: { t: '前は銀行で働いていました', lec: 'まえはぎんこうではたらいていました', rom: 'mae wa ginkō de hataraite imashita' }, ko: { t: '전에는 은행에서 일했어요', rom: 'jeoneneun eunhaengeseo ilhaesseoyo' }, zh: { t: '我以前在银行工作', rom: 'wǒ yǐqián zài yínháng gōngzuò' }
        }
      ]
    }
  ]
});
