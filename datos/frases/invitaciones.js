/* Frases · Invitar, aceptar y rechazar (A2) */
LINGO.tema('invitaciones', {
  claves: {
    es: '«Invitar» incluye pagar: «te invito a un café» significa que pagas tú.',
    en: 'Se invita con Would you like to…? y se rechaza con I\'d love to, but…: un No, thanks a secas suena frío.',
    fr: 'Ça vous dirait ? / Ça te dit ? es la invitación más natural. Y je t\'invite, como en español, significa que pagas tú.',
    it: 'Ti va di…? (lit. «¿te va de…?») es la invitación de todos los días; para decir que pagas tú: offro io.',
    de: 'Lust haben (tener ganas) es la clave: Hast du Lust? Y einladen también es pagar: ich lade dich ein.',
    ja: 'Se invita con la pregunta negativa (〜ませんか) y se rechaza sin decir «no»: ちょっと… y una frase a medias bastan.',
    ko: 'Se invita con -(으)ㄹ래요? (cortés: -(으)실래요?) y se rechaza suavizando: 선약이 있어요, 것 같아요.',
    zh: '请客 es invitar pagando; 改天 («otro día») puede ser una fecha real o una forma amable de decir que no.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'te-apetece', tipo: 'patron', nivel: 1, grupo: 'Invitar',
      nota: 'En japonés la invitación es una pregunta negativa (〜ませんか, «¿no vamos…?»); en chino, 要不要 («¿quiere o no quiere?»).',
      es: { t: '¿Le apetece ___?', reg: 'cortes', alt: [{ t: '¿Te apetece ___?', reg: 'informal' }] },
      en: { t: 'Would you like to ___?', alt: [{ t: 'Do you feel like ___?', reg: 'informal', nota: 'Con -ing: Do you feel like going out?' }] },
      fr: { t: 'Ça vous dirait de ___ ?', reg: 'cortes', lit: '¿eso le diría de ___?', alt: [{ t: 'Ça te dit de ___ ?', reg: 'informal' }] },
      it: { t: 'Le andrebbe di ___?', reg: 'cortes', alt: [{ t: 'Ti va di ___?', reg: 'informal' }] },
      de: { t: 'Hätten Sie Lust, ___?', reg: 'cortes', lit: '¿tendría ganas de ___?', nota: 'El hueco acaba en zu + infinitivo: …ins Kino zu gehen?', alt: [{ t: 'Hast du Lust, ___?', reg: 'informal' }] },
      ja: { t: '一緒に___ませんか', lec: 'いっしょに___ませんか', rom: 'issho ni ___masen ka', lit: '¿no ___ juntos?', nota: 'La pregunta negativa es la invitación cortés; 〜ましょう («vamos a…») ya da el plan por hecho.', alt: [{ t: '一緒に___ない？', lec: 'いっしょに___ない？', rom: 'issho ni ___nai?', reg: 'informal' }] },
      ko: { t: '같이 ___(으)실래요?', rom: 'gachi ___(eu)sillaeyo?', reg: 'cortes', lit: '¿querría ___ juntos?', nota: 'Tras vocal, sin 으: 보실래요; tras consonante, con 으: 먹으실래요.', alt: [{ t: '같이 ___(으)ㄹ래?', rom: 'gachi ___(eu)llae?', reg: 'informal' }] },
      zh: { t: '要不要一起___？', rom: 'yào bu yào yìqǐ ___?', lit: '¿quiere o no ___ juntos?', alt: [{ t: '一起___吧！', rom: 'yìqǐ ___ ba!', reg: 'informal', nota: 'Más directo: «¡vamos a ___!».' }] },
      ejemplos: [
        {
          es: '¿Le apetece ir al cine el sábado?', en: 'Would you like to go to the movies on Saturday?', fr: 'Ça vous dirait d\'aller au cinéma samedi ?', it: 'Le andrebbe di andare al cinema sabato?', de: 'Hätten Sie Lust, am Samstag ins Kino zu gehen?',
          ja: { t: '土曜日、一緒に映画を見に行きませんか', lec: 'どようび、いっしょにえいがをみにいきませんか', rom: 'doyōbi, issho ni eiga o mi ni ikimasen ka' }, ko: { t: '토요일에 같이 영화 보실래요?', rom: 'toyoire gachi yeonghwa bosillaeyo?' }, zh: { t: '星期六要不要一起去看电影？', rom: 'xīngqīliù yào bu yào yìqǐ qù kàn diànyǐng?' }
        }
      ]
    },
    {
      id: 'le-gustaria-venir-a', tipo: 'patron', nivel: 1, grupo: 'Invitar', sentido: 'invitar a casa o a un evento',
      nota: 'El condicional («¿le gustaría…?», would, aimeriez, piacerebbe, möchten) hace la invitación más amable que un simple «¿quiere…?».',
      es: { t: '¿Le gustaría venir a ___?', reg: 'cortes', alt: [{ t: '¿Te gustaría venir a ___?', reg: 'informal' }, { t: '¿Quieres venir a ___?', reg: 'informal' }] },
      en: { t: 'Would you like to come to ___?', alt: [{ t: 'Do you want to come to ___?', reg: 'informal' }] },
      fr: { t: 'Vous aimeriez venir ___ ?', reg: 'cortes', nota: 'El hueco lleva su preposición: à ma fête; con un verbo, sin nada: venir dîner.', alt: [{ t: 'Tu veux venir ___ ?', reg: 'informal' }] },
      it: { t: 'Le piacerebbe venire ___?', reg: 'cortes', alt: [{ t: 'Ti va di venire ___?', reg: 'informal' }] },
      de: { t: 'Möchten Sie ___ kommen?', reg: 'cortes', nota: 'kommen cierra la frase: Möchten Sie zu meiner Feier kommen?', alt: [{ t: 'Möchtest du ___ kommen?', reg: 'informal' }] },
      ja: { t: '___に来ませんか', lec: '___にきませんか', rom: '___ ni kimasen ka', alt: [{ t: '___に来ない？', lec: '___にこない？', rom: '___ ni konai?', reg: 'informal' }] },
      ko: { t: '___에 오실래요?', rom: '___e osillaeyo?', reg: 'cortes', alt: [{ t: '___에 올래?', rom: '___e ollae?', reg: 'informal' }] },
      zh: { t: '您想来___吗？', rom: 'nín xiǎng lái ___ ma?', reg: 'cortes', alt: [{ t: '你要不要来___？', rom: 'nǐ yào bu yào lái ___?', reg: 'neutro' }] },
      ejemplos: [
        {
          es: '¿Le gustaría venir a cenar a casa el viernes?', en: 'Would you like to come to dinner at our place on Friday?', fr: 'Vous aimeriez venir dîner à la maison vendredi ?', it: 'Le piacerebbe venire a cena da noi venerdì?', de: 'Möchten Sie am Freitag zum Abendessen zu uns kommen?',
          ja: { t: '金曜日、うちに晩ご飯を食べに来ませんか', lec: 'きんようび、うちにばんごはんをたべにきませんか', rom: 'kin\'yōbi, uchi ni bangohan o tabe ni kimasen ka' }, ko: { t: '금요일에 저희 집에 저녁 드시러 오실래요?', rom: 'geumyoire jeohui jibe jeonyeok deusireo osillaeyo?' }, zh: { t: '星期五您想来我家吃晚饭吗？', rom: 'xīngqīwǔ nín xiǎng lái wǒ jiā chī wǎnfàn ma?' }
        },
        {
          es: '¿Quieres venir a mi cumpleaños el sábado?', en: 'Do you want to come to my birthday party on Saturday?', fr: 'Tu veux venir à mon anniversaire samedi ?', it: 'Ti va di venire al mio compleanno sabato?', de: 'Möchtest du am Samstag zu meinem Geburtstag kommen?',
          ja: { t: '土曜日に誕生日パーティーをするんだけど、来ない？', lec: 'どようびにたんじょうびパーティーをするんだけど、こない？', rom: 'doyōbi ni tanjōbi pātī o suru n da kedo, konai?' }, ko: { t: '토요일에 내 생일 파티에 올래?', rom: 'toyoire nae saengil patie ollae?' }, zh: { t: '星期六你要不要来我的生日聚会？', rom: 'xīngqīliù nǐ yào bu yào lái wǒ de shēngrì jùhuì?' }
        }
      ]
    },
    { ref: 'nos-tomamos-un-cafe', grupo: 'Invitar' },
    {
      id: 'invito-yo', nivel: 2, grupo: 'Invitar', sentido: 'pagar yo la cuenta',
      nota: 'Como en español, «invitar» también es pagar en francés, italiano y alemán (je t\'invite, ti invito io, ich lade dich ein) y en chino (请客).',
      es: 'Hoy invito yo',
      en: { t: 'It\'s on me today', alt: [{ t: 'My treat', reg: 'informal' }] },
      fr: { t: 'Aujourd\'hui, c\'est moi qui invite', alt: [{ t: 'C\'est pour moi', nota: 'Al coger la cuenta.' }] },
      it: { t: 'Oggi offro io', lit: 'hoy ofrezco yo' },
      de: { t: 'Heute lade ich Sie ein', reg: 'cortes', alt: [{ t: 'Heute lade ich dich ein', reg: 'informal' }, { t: 'Das geht auf mich', nota: 'Al pagar la cuenta.' }] },
      ja: { t: '今日は私がごちそうします', lec: 'きょうはわたしがごちそうします', rom: 'kyō wa watashi ga gochisō shimasu', alt: [{ t: '今日はおごるよ', lec: 'きょうはおごるよ', rom: 'kyō wa ogoru yo', reg: 'informal' }] },
      ko: { t: '오늘은 제가 살게요', rom: 'oneureun jega salgeyo', lit: 'hoy compro yo', nota: 'Es habitual que quien no pagó la comida pague después el café.' },
      zh: { t: '今天我请客', rom: 'jīntiān wǒ qǐngkè', nota: 'Es normal «pelearse» por pagar: insistir un poco forma parte de la cortesía.' }
    },
    {
      id: 'me-encantaria', nivel: 1, grupo: 'Aceptar', sentido: 'aceptar una invitación',
      nota: 'Aceptar con entusiasmo: ja, ko y zh lo expresan con «sin falta» (ぜひ, 꼭, 一定).',
      es: { t: '¡Me encantaría!', alt: [{ t: '¡Claro, con mucho gusto!' }] },
      en: 'I\'d love to!',
      fr: { t: 'Avec plaisir !', alt: [{ t: 'Volontiers !' }] },
      it: { t: 'Molto volentieri!', alt: [{ t: 'Mi piacerebbe tanto!' }] },
      de: { t: 'Sehr gern!', alt: [{ t: 'Das wäre schön!' }] },
      ja: { t: 'いいですね、ぜひ！', rom: 'ii desu ne, zehi!', lit: '¡qué bien, sin falta!' },
      ko: { t: '좋아요, 꼭 갈게요!', rom: 'joayo, kkok galgeyo!', lit: '¡vale, iré sin falta!' },
      zh: { t: '太好了，我一定去！', rom: 'tài hǎo le, wǒ yídìng qù!', lit: '¡estupendo, iré seguro!', nota: '一定 se lee yídìng.' }
    },
    { ref: 'gracias-por-invitarme', grupo: 'Aceptar' },
    { ref: 'a-que-hora-quedamos', grupo: 'Aceptar' },
    {
      id: 'llevo-algo', nivel: 2, grupo: 'Aceptar', sentido: 'al aceptar una invitación a casa',
      nota: 'Lo normal es ofrecerse; aunque digan que no, en muchos países se lleva algo (postre, vino, flores).',
      es: '¿Llevo algo?',
      en: 'Should I bring anything?',
      fr: 'J\'apporte quelque chose ?',
      it: 'Porto qualcosa?',
      de: 'Soll ich etwas mitbringen?',
      ja: { t: '何か持っていきましょうか', lec: 'なにかもっていきましょうか', rom: 'nanika motte ikimashō ka', nota: 'En Japón se lleva un pequeño regalo al visitar una casa (手土産, temiyage).' },
      ko: { t: '뭐 가져갈까요?', rom: 'mwo gajyeogalkkayo?' },
      zh: { t: '要我带点儿什么吗？', rom: 'yào wǒ dài diǎnr shénme ma?' }
    },
    {
      id: 'me-encantaria-pero', nivel: 1, grupo: 'Rechazar o aplazar', sentido: 'rechazar una invitación con tacto',
      nota: 'La fórmula segura: primero las ganas, después la excusa. En ja basta con empezar la excusa: el resto se entiende.',
      es: 'Me encantaría, pero ya tengo planes',
      en: 'I\'d love to, but I already have plans',
      fr: { t: 'J\'aimerais bien, mais j\'ai déjà quelque chose de prévu', lit: '…ya tengo algo previsto' },
      it: { t: 'Mi piacerebbe tanto, ma ho già un impegno', lit: '…ya tengo un compromiso' },
      de: { t: 'Ich würde ja gern, aber ich habe schon etwas vor', nota: 'Aquí ja no es «sí»: refuerza las ganas («bien que me gustaría»).' },
      ja: { t: '行きたいんですが、その日はちょっと…', lec: 'いきたいんですが、そのひはちょっと…', rom: 'ikitai n desu ga, sono hi wa chotto…', lit: 'quiero ir, pero ese día es un poco…', nota: 'ちょっと… sin terminar ya es un «no» claro y amable; no hace falta explicar más.' },
      ko: { t: '정말 가고 싶은데, 그날은 선약이 있어요', rom: 'jeongmal gago sipeunde, geunareun seonyagi isseoyo', lit: 'de verdad quiero ir, pero ese día tengo un compromiso previo', nota: '선약 («cita anterior») es la excusa educada por excelencia.' },
      zh: { t: '我很想去，可是那天已经有安排了', rom: 'wǒ hěn xiǎng qù, kěshì nà tiān yǐjīng yǒu ānpái le' }
    },
    {
      id: 'lo-dejamos-para-otro-dia', nivel: 1, grupo: 'Rechazar o aplazar', ver: ['otro-dia-sera'],
      nota: 'Proponer otro día suena a «sí, pero más tarde»; si das una fecha concreta, nadie lo toma como excusa.',
      es: { t: '¿Lo dejamos para otro día?', alt: [{ t: '¿Podemos cambiarlo a otro día?' }] },
      en: { t: 'Could we make it another day?', alt: [{ t: 'Can I take a rain check?', reg: 'informal', nota: 'Muy de EE. UU.: «¿me guardas la invitación para otra vez?».' }] },
      fr: { t: 'On peut remettre ça à un autre jour ?', lit: '¿podemos dejar eso para otro día?' },
      it: 'Possiamo rimandare a un altro giorno?',
      de: 'Können wir das auf einen anderen Tag verschieben?',
      ja: { t: '別の日にしてもらえませんか', lec: 'べつのひにしてもらえませんか', rom: 'betsu no hi ni shite moraemasen ka', lit: '¿no podría ser otro día?' },
      ko: { t: '다른 날로 미뤄도 될까요?', rom: 'dareun nallo mirwodo doelkkayo?', lit: '¿puedo aplazarlo a otro día?' },
      zh: { t: '我们改天好吗？', rom: 'wǒmen gǎitiān hǎo ma?', lit: 'lo cambiamos a otro día, ¿vale?', nota: 'Propón una fecha (下周六怎么样？, ¿qué tal el sábado que viene?) para que no suene a excusa.' }
    },
    { ref: 'lo-siento-no-puedo-plan', grupo: 'Rechazar o aplazar' },
    {
      id: 'se-lo-confirmo-manana', nivel: 2, grupo: 'Rechazar o aplazar', sentido: 'no decir ni sí ni no todavía',
      es: { t: 'Se lo confirmo mañana', reg: 'cortes', alt: [{ t: 'Te lo confirmo mañana', reg: 'informal' }] },
      en: 'I\'ll let you know tomorrow',
      fr: { t: 'Je vous confirme ça demain', reg: 'cortes', alt: [{ t: 'Je te dis ça demain', reg: 'informal' }] },
      it: { t: 'Le faccio sapere domani', reg: 'cortes', alt: [{ t: 'Ti faccio sapere domani', reg: 'informal' }] },
      de: { t: 'Ich sage Ihnen morgen Bescheid', reg: 'cortes', alt: [{ t: 'Ich sag dir morgen Bescheid', reg: 'informal' }] },
      ja: { t: '明日お返事します', lec: 'あしたおへんじします', rom: 'ashita o-henji shimasu', lit: 'mañana le contesto', nota: 'Ojo: 考えておきます («lo pensaré») suele ser un «no» educado.' },
      ko: { t: '내일 알려 드릴게요', rom: 'naeil allyeo deurilgeyo', reg: 'cortes', alt: [{ t: '내일 알려 줄게', rom: 'naeil allyeo julge', reg: 'informal' }] },
      zh: { t: '我明天给您答复', rom: 'wǒ míngtiān gěi nín dáfù', reg: 'cortes', alt: [{ t: '我明天告诉你', rom: 'wǒ míngtiān gàosu nǐ', reg: 'neutro' }] }
    },
    {
      id: 'avisame-la-proxima-vez', nivel: 2, grupo: 'Rechazar o aplazar', sentido: 'tras rechazar, mostrar interés',
      nota: 'Después de un «no», deja claro que quieres que vuelvan a invitarte.',
      es: { t: 'Avíseme la próxima vez', reg: 'cortes', alt: [{ t: 'Avísame la próxima vez', reg: 'informal' }] },
      en: { t: 'Please ask me again next time', alt: [{ t: 'Count me in next time', reg: 'informal' }] },
      fr: { t: 'Pensez à moi la prochaine fois', reg: 'cortes', lit: 'piense en mí la próxima vez', alt: [{ t: 'Pense à moi la prochaine fois', reg: 'informal' }] },
      it: { t: 'Mi avvisi la prossima volta', reg: 'cortes', alt: [{ t: 'Avvisami la prossima volta', reg: 'informal' }] },
      de: { t: 'Sagen Sie mir nächstes Mal Bescheid', reg: 'cortes', alt: [{ t: 'Sag mir nächstes Mal Bescheid', reg: 'informal' }] },
      ja: { t: 'また誘ってください', lec: 'またさそってください', rom: 'mata sasotte kudasai', lit: 'invíteme otra vez', alt: [{ t: 'また誘ってね', lec: 'またさそってね', rom: 'mata sasotte ne', reg: 'informal' }] },
      ko: { t: '다음에 또 불러 주세요', rom: 'daeume tto bulleo juseyo', lit: 'llámeme otra vez la próxima', alt: [{ t: '다음에 또 불러 줘', rom: 'daeume tto bulleo jwo', reg: 'informal' }] },
      zh: { t: '下次再叫上我吧', rom: 'xià cì zài jiàoshang wǒ ba', lit: 'la próxima vez vuelve a contar conmigo' }
    }
  ]
});
