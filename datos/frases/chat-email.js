/* Frases · Chat y correo */
LINGO.tema('chat-email', {
  claves: {
    de: 'El cierre formal "Mit freundlichen Grüßen" se abrevia MfG; entre colegas basta "Viele Grüße" (VG) o un simple "Danke".',
    ja: 'El correo profesional japonés se abre con お世話になっております (osewa ni natte orimasu, lit. "estoy a su cuidado"): fórmula fija sin equivalente, casi obligatoria. Con compañeros, お疲れ様です.',
    ko: 'El correo coreano se abre con el nombre y el cargo del destinatario ("…님, 안녕하세요"): empezar solo con "hola" queda frío.',
    zh: 'Entre colegas chinos, 辛苦了 (xīnkǔ le, "te has esforzado") sirve de agradecimiento y de cierre: no tiene traducción directa.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'saludo-de-apertura', nivel: 2, sentido: 'al abrir un correo o chat, a una persona',
      es: 'Hola, buenos días',
      en: { t: 'Good morning', alt: [{ t: 'Hi', reg: 'informal', nota: 'Lo más habitual en chat: "Hi" + nombre.' }] },
      fr: 'Bonjour',
      it: { t: 'Buongiorno', alt: [{ t: 'Ciao', reg: 'informal' }] },
      de: { t: 'Guten Morgen', alt: [{ t: 'Hallo', reg: 'neutro', nota: 'El estándar entre colegas.' }] },
      ja: { t: 'お疲れ様です', lec: 'おつかれさまです', rom: 'otsukaresama desu', aprox: true, nota: 'El chat interno se abre con esta fórmula a cualquier hora; おはようございます solo primera hora.' },
      ko: { t: '안녕하세요', rom: 'annyeonghaseyo', reg: 'cortes', nota: 'En correo interno vale sola; con externos o jefes, antes va el nombre y el cargo.' },
      zh: { t: '你好', rom: 'nǐ hǎo', alt: [{ t: '早上好', rom: 'zǎoshang hǎo', nota: 'Si escribes por la mañana.' }] }
    },
    {
      id: 'buenos-dias-a-todos', nivel: 2, sentido: 'al abrir un mensaje al grupo',
      es: 'Buenos días a todos',
      en: { t: 'Good morning, everyone', alt: [{ t: 'Hi all', reg: 'informal' }] },
      fr: 'Bonjour à tous',
      it: 'Buongiorno a tutti',
      de: { t: 'Guten Morgen zusammen', nota: '"Zusammen" (juntos) es lo más natural en alemán; "an alle" también se oye, pero menos.', alt: [{ t: 'Hallo zusammen', reg: 'neutro' }] },
      ja: { t: 'お疲れ様です', lec: 'おつかれさまです', rom: 'otsukaresama desu', aprox: true, nota: 'También para el grupo: no hace falta "a todos".' },
      ko: { t: '여러분, 안녕하세요', rom: 'yeoreobun, annyeonghaseyo', reg: 'cortes', lit: 'todos, hola' },
      zh: { t: '大家好', rom: 'dàjiā hǎo', lit: 'todos bien' }
    },
    {
      id: 'gracias-por-tu-mensaje', nivel: 2,
      es: 'Gracias por tu mensaje',
      en: 'Thanks for your message',
      fr: { t: 'Merci pour ton message', alt: [{ t: 'Merci pour votre message', reg: 'cortes' }] },
      it: { t: 'Grazie per il tuo messaggio', alt: [{ t: 'Grazie del messaggio', reg: 'informal' }] },
      de: { t: 'Danke für deine Nachricht', alt: [{ t: 'Danke für Ihre Nachricht', reg: 'cortes' }] },
      ja: { t: 'メッセージありがとうございます', rom: 'messēji arigatō gozaimasu' },
      ko: { t: '메시지 주셔서 감사합니다', rom: 'mesiji juseoseo gamsahamnida', reg: 'cortes', lit: 'gracias por haber enviado el mensaje' },
      zh: { t: '谢谢你的消息', rom: 'xièxie nǐ de xiāoxi', alt: [{ t: '谢谢你的邮件', rom: 'xièxie nǐ de yóujiàn', nota: 'si es un correo (邮件)' }] }
    },
    {
      id: 'te-escribo-para-preguntar', nivel: 2,
      es: 'Te escribo para preguntarte una cosa',
      en: 'I\'m writing to ask you something',
      fr: { t: 'Je t\'écris pour te demander quelque chose', alt: [{ t: 'Je vous écris pour vous demander quelque chose', reg: 'cortes' }] },
      it: 'Ti scrivo per chiederti una cosa',
      de: { t: 'Ich schreibe dir, weil ich dich etwas fragen wollte', nota: 'Más natural que la calca "um dich etwas zu fragen"; muy dicho también: "Ich wollte dich kurz etwas fragen".' },
      ja: { t: '一つ聞きたくて連絡しました', lec: 'ひとつききたくてれんらくしました', rom: 'hitotsu kikitakute renraku shimashita', lit: 'quería preguntar una cosa y contacté' },
      ko: { t: '한 가지 여쭤보려고 연락드렸어요', rom: 'han gaji yeojjwoboryeogo yeollakdeuryeosseoyo', reg: 'cortes', nota: '여쭤보다 es el verbo humilde de "preguntar": lo esperable al escribir a alguien de más rango o a quien tratas con respeto.' },
      zh: { t: '我想问你一件事', rom: 'wǒ xiǎng wèn nǐ yí jiàn shì', lit: 'quiero preguntarte una cosa', nota: 'El chino no suele decir "te escribo" (写信 es escribir una carta): va directo a la pregunta.' }
    },
    {
      id: 'te-paso-el-enlace', nivel: 2,
      es: 'Te paso el enlace',
      en: 'Here\'s the link',
      fr: { t: 'Je t\'envoie le lien', alt: [{ t: 'Voici le lien' }] },
      it: { t: 'Ti mando il link', alt: [{ t: 'Ecco il link' }] },
      de: { t: 'Hier ist der Link', alt: [{ t: 'Ich schicke dir den Link' }] },
      ja: { t: 'リンクを送ります', lec: 'リンクをおくります', rom: 'rinku o okurimasu' },
      ko: { t: '링크 보내드릴게요', rom: 'ringkeu bonae deurilgeyo', reg: 'cortes', nota: '드리다 es el verbo humilde de "dar": se usa al mandar algo a alguien.' },
      zh: { t: '我把链接发给你', rom: 'wǒ bǎ liànjiē fā gěi nǐ' }
    },
    {
      id: 'te-paso-el-archivo', nivel: 2,
      es: 'Te paso el archivo',
      en: 'Here\'s the file',
      fr: { t: 'Je t\'envoie le fichier', alt: [{ t: 'Voici le fichier' }] },
      it: { t: 'Ti mando il file', alt: [{ t: 'Ecco il file' }] },
      de: { t: 'Hier ist die Datei', alt: [{ t: 'Ich schicke dir die Datei' }] },
      ja: { t: 'ファイルを送ります', lec: 'ファイルをおくります', rom: 'fairu o okurimasu' },
      ko: { t: '파일 보내드릴게요', rom: 'pail bonae deurilgeyo', reg: 'cortes' },
      zh: { t: '我把文件发给你', rom: 'wǒ bǎ wénjiàn fā gěi nǐ' }
    },
    {
      id: 'lo-reviso-y-te-digo', nivel: 2,
      es: 'Lo reviso y te digo',
      en: { t: 'I\'ll take a look and get back to you', lit: 'le echo un vistazo y vuelvo a ti' },
      fr: 'Je regarde et je te dis',
      it: 'Ci do un\'occhiata e ti faccio sapere',
      de: 'Ich schaue es mir an und melde mich',
      ja: { t: '確認して連絡します', lec: 'かくにんしてれんらくします', rom: 'kakunin shite renraku shimasu' },
      ko: { t: '확인하고 말씀드릴게요', rom: 'hwaginhago malsseumdeurilgeyo', reg: 'cortes' },
      zh: { t: '我看一下再回复你', rom: 'wǒ kàn yíxià zài huífù nǐ' }
    },
    {
      id: 'perdona-el-retraso', nivel: 2, sentido: 'al responder tarde',
      es: 'Perdona el retraso en responder',
      en: 'Sorry for the late reply',
      fr: 'Désolé de répondre si tard',
      it: 'Scusa se rispondo solo ora',
      de: { t: 'Entschuldige die späte Antwort', alt: [{ t: 'Entschuldigung für die späte Antwort', reg: 'cortes' }] },
      ja: { t: '返事が遅くなってすみません', lec: 'へんじがおそくなってすみません', rom: 'henji ga osoku natte sumimasen', lit: 'la respuesta se hizo tarde, perdón' },
      ko: { t: '답장이 늦어 죄송합니다', rom: 'dapjangi neujeo joesonghamnida', reg: 'cortes' },
      zh: { t: '抱歉回复晚了', rom: 'bàoqiàn huífù wǎn le' }
    },
    {
      id: 'lo-tienes', nivel: 2, sentido: 'comprobar que ha llegado lo que enviaste',
      es: '¿Lo tienes?',
      en: 'Did you get it?',
      fr: 'Tu l\'as reçu ?',
      it: 'L\'hai ricevuto?',
      de: { t: 'Hast du es?', alt: [{ t: 'Ist es angekommen?', nota: 'Lit. "¿ha llegado?": muy habitual para correos y archivos.' }] },
      ja: { t: '届きましたか', lec: 'とどきましたか', rom: 'todokimashita ka', lit: '¿llegó?', nota: 'En japonés se pregunta por la llegada, no por la posesión.' },
      ko: { t: '받으셨어요?', rom: 'badeusyeosseoyo', reg: 'cortes', lit: '¿lo recibió?' },
      zh: { t: '收到了吗', rom: 'shōudào le ma', lit: '¿recibido ya?' }
    },
    {
      id: 'listo', nivel: 2, sentido: 'avisar de que algo está terminado',
      es: { t: 'Listo', alt: [{ t: 'Hecho' }] },
      en: 'Done',
      fr: 'C\'est fait',
      it: 'Fatto',
      de: { t: 'Erledigt', lit: 'resuelto', nota: 'La palabra estándar en la oficina alemana para "hecho".' },
      ja: { t: 'できました', rom: 'dekimashita', alt: [{ t: '完了しました', lec: 'かんりょうしました', rom: 'kanryō shimashita', reg: 'cortes' }] },
      ko: { t: '완료했습니다', rom: 'wallyohaesseumnida', reg: 'cortes', lit: 'completado', alt: [{ t: '됐어요', rom: 'dwaesseoyo', reg: 'neutro' }] },
      zh: { t: '完成了', rom: 'wánchéng le', alt: [{ t: '好了', rom: 'hǎo le', reg: 'informal' }] }
    },
    {
      id: 'ok-perfecto', nivel: 2,
      es: 'Vale, perfecto',
      en: 'OK, perfect',
      fr: 'OK, parfait',
      it: 'Ok, perfetto',
      de: { t: 'OK, perfekt', alt: [{ t: 'Alles klar', nota: 'Lit. "todo claro": la respuesta más habitual.' }] },
      ja: { t: '了解です', lec: 'りょうかいです', rom: 'ryōkai desu', lit: 'entendido', nota: 'La respuesta estándar del chat de trabajo entre compañeros. A un superior o a un cliente es más seguro 承知しました (shōchi shimashita).', alt: [{ t: '承知しました', lec: 'しょうちしました', rom: 'shōchi shimashita', reg: 'cortes', nota: 'a superiores y clientes' }] },
      ko: { t: '네, 알겠습니다', rom: 'ne, algesseumnida', reg: 'cortes', lit: 'sí, entendido' },
      zh: { t: '好的', rom: 'hǎo de', nota: 'El "vale" estándar del chat; contestar solo 好 puede quedar seco.' }
    },
    {
      id: 'gracias-de-antemano', nivel: 2,
      es: 'Gracias de antemano',
      en: 'Thanks in advance',
      fr: 'Merci d\'avance',
      it: 'Grazie in anticipo',
      de: 'Vielen Dank im Voraus',
      ja: { t: 'よろしくお願いします', lec: 'よろしくおねがいします', rom: 'yoroshiku onegaishimasu', aprox: true, nota: 'No hay "gracias de antemano": esta fórmula comodín pide buena voluntad y agradece a la vez. Es el cierre más usado del correo japonés.' },
      ko: { t: '미리 감사합니다', rom: 'miri gamsahamnida', reg: 'cortes', lit: 'gracias por adelantado' },
      zh: { t: '先谢谢你了', rom: 'xiān xièxie nǐ le', lit: 'primero gracias' }
    },
    {
      id: 'saludos-cierre', nivel: 2, sentido: 'cierre estándar de correo',
      es: 'Saludos',
      en: { t: 'Best regards', alt: [{ t: 'Best', reg: 'informal' }] },
      fr: { t: 'Cordialement', lit: 'cordialmente', nota: 'El cierre profesional estándar en Francia, casi obligatorio.' },
      it: { t: 'Un saluto', alt: [{ t: 'Cordiali saluti', reg: 'cortes' }] },
      de: { t: 'Viele Grüße', lit: 'muchos saludos', alt: [{ t: 'Mit freundlichen Grüßen', reg: 'cortes', nota: 'El cierre formal; se abrevia MfG.' }] },
      ja: { t: 'よろしくお願いします', lec: 'よろしくおねがいします', rom: 'yoroshiku onegaishimasu', aprox: true, nota: 'No existe cierre tipo "saludos": el correo se termina con esta fórmula o simplemente con el nombre.' },
      ko: { t: '감사합니다', rom: 'gamsahamnida', reg: 'cortes', aprox: true, nota: 'El correo coreano se cierra muchas veces con un simple "gracias" y el nombre.' },
      zh: { t: '祝好', rom: 'zhù hǎo', aprox: true, lit: 'deseo bien', nota: 'Cierre breve y habitual; el muy formal es 此致敬礼 (cǐ zhì jìnglǐ).' }
    },
    {
      id: 'un-abrazo-cierre', nivel: 2, sentido: 'cierre cercano, con confianza',
      es: 'Un abrazo',
      en: { t: 'Take care', alt: [{ t: 'Cheers', zona: 'Reino Unido', reg: 'informal' }] },
      fr: { t: 'Bises', reg: 'informal', lit: 'besos', nota: 'Solo con confianza; en correo profesional, "cordialement".' },
      it: 'Un abbraccio',
      de: { t: 'Liebe Grüße', lit: 'saludos cariñosos', nota: 'El cierre cálido estándar: no se abraza en el texto alemán.' },
      ja: { t: 'では、また', rom: 'dewa mata', aprox: true, lit: 'entonces, hasta luego', nota: 'No hay equivalente al abrazo: lo más cercano es este "nos vemos".' },
      ko: { t: '수고하세요', rom: 'sugohaseyo', aprox: true, nota: 'Lit. "siga esforzándose": cierre entre colegas; a un superior se considera poco respetuoso.' },
      zh: { t: '辛苦了', rom: 'xīnkǔ le', aprox: true, lit: 'te has esforzado', nota: 'El cierre con compañeros: reconoce el trabajo del otro.' }
    },
    { ref: 'buen-fin-de-semana-deseo' },
    {
      id: 'feliz-dia', nivel: 2, sentido: 'cierre amable de jornada',
      es: 'Feliz día',
      en: 'Have a nice day',
      fr: 'Bonne journée',
      it: 'Buona giornata',
      de: 'Schönen Tag noch',
      ja: { t: 'いい一日を', lec: 'いいいちにちを', rom: 'ii ichinichi o', aprox: true, nota: 'Se entiende pero suena a traducción: en la práctica el cierre es お疲れ様です.' },
      ko: { t: '좋은 하루 보내세요', rom: 'joeun haru bonaeseyo', reg: 'cortes', lit: 'pase un buen día' },
      zh: { t: '祝你今天愉快', rom: 'zhù nǐ jīntiān yúkuài', aprox: true, nota: 'No es tan automática como en español: se usa sobre todo al cerrar el correo del día.' }
    }
  ]
});
