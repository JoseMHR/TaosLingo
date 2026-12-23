/* Diálogos · Con la gente (A2) */
/* Seis conversaciones de nivel A2: frases enlazadas, pasado, planes y opiniones.
   A eres tú (el aprendiz); B es el nativo, con su rol en español en su primer turno. */

LINGO.dialogo('consulta-medica', {
  grupo: 'Con la gente',
  nivel: 1,
  mcer: 'A2',
  titulo: 'En el médico',
  resumen: 'Explicar tus síntomas y pedir que te aclaren una receta. Diálogo ficticio para practicar el idioma, no una indicación médica.',
  duracion: '3 min',
  turnos: [
    {
      quien: 'B', rol: 'La médica',
      es: 'Buenos días. Siéntese, por favor. ¿Qué le pasa?',
      en: 'Good morning. Please have a seat. What seems to be the problem?',
      fr: 'Bonjour. Asseyez-vous, je vous en prie. Qu\'est-ce qui ne va pas ?',
      it: 'Buongiorno, si accomodi. Mi dica, qual è il problema?',
      de: 'Guten Tag. Setzen Sie sich bitte. Was fehlt Ihnen denn?',
      ja: { t: 'こんにちは。どうぞおかけください。今日はどうされましたか', lec: 'こんにちは。どうぞおかけください。きょうはどうされましたか', rom: 'konnichiwa. Dōzo okake kudasai. Kyō wa dō saremashita ka' },
      ko: { t: '안녕하세요. 여기 앉으세요. 어디가 불편하세요', rom: 'annyeonghaseyo. Yeogi anjeuseyo. Eodiga bulpyeonhaseyo' },
      zh: { t: '您好，请坐。您哪里不舒服', rom: 'nín hǎo, qǐng zuò. Nín nǎlǐ bù shūfu' }
    },
    {
      quien: 'A',
      es: 'Me duele mucho la garganta y además tengo tos.',
      en: 'My throat really hurts, and I\'ve also got a cough.',
      fr: 'J\'ai très mal à la gorge, et en plus je tousse.',
      it: 'Ho molto mal di gola e in più ho la tosse.',
      de: 'Mein Hals tut sehr weh, und außerdem habe ich Husten.',
      ja: { t: '喉がとても痛くて、咳も出ます', lec: 'のどがとてもいたくて、せきもでます', rom: 'nodo ga totemo itakute, seki mo demasu' },
      ko: { t: '목이 많이 아프고 기침도 나요', rom: 'mogi mani apeugo gichimdo nayo' },
      zh: { t: '我嗓子很疼，还有点咳嗽', rom: 'wǒ sǎngzi hěn téng, hái yǒudiǎn késou' }
    },
    {
      quien: 'B',
      es: '¿Desde cuándo tiene estos síntomas?',
      en: 'How long have you had these symptoms?',
      fr: 'Depuis quand avez-vous ces symptômes ?',
      it: 'Da quando ha questi sintomi?',
      de: 'Seit wann haben Sie diese Beschwerden?',
      ja: { t: '症状はいつからですか', lec: 'しょうじょうはいつからですか', rom: 'shōjō wa itsu kara desu ka' },
      ko: { t: '언제부터 그러셨어요', rom: 'eonjebuteo geureosyeosseoyo' },
      zh: { t: '这些症状是从什么时候开始的', rom: 'zhèxiē zhèngzhuàng shì cóng shénme shíhou kāishǐ de' }
    },
    {
      quien: 'A',
      es: 'Desde el sábado. Al principio solo me dolía la garganta, pero ayer empecé a toser.',
      en: 'Since Saturday. At first it was just my throat, but yesterday I started coughing.',
      fr: 'Depuis samedi. Au début, j\'avais seulement mal à la gorge, mais hier j\'ai commencé à tousser.',
      it: 'Da sabato. All\'inizio mi faceva male solo la gola, ma ieri ho cominciato a tossire.',
      de: 'Seit Samstag. Am Anfang hatte ich nur Halsschmerzen, aber gestern habe ich angefangen zu husten.',
      ja: { t: '土曜日からです。最初は喉だけでしたが、昨日から咳が出始めました', lec: 'どようびからです。さいしょはのどだけでしたが、きのうからせきがではじめました', rom: 'doyōbi kara desu. Saisho wa nodo dake deshita ga, kinō kara seki ga dehajimemashita' },
      ko: { t: '토요일부터요. 처음에는 목만 아팠는데 어제부터 기침이 나기 시작했어요', rom: 'toyoilbuteoyo. Cheoeumeneun mongman apanneunde eojebuteo gichimi nagi sijakaesseoyo' },
      zh: { t: '从星期六开始的。一开始只是嗓子疼，但是昨天开始咳嗽了', rom: 'cóng xīngqīliù kāishǐ de. Yì kāishǐ zhǐshì sǎngzi téng, dànshì zuótiān kāishǐ késou le' }
    },
    {
      quien: 'B',
      es: '¿Ha tenido fiebre? ¿Tiene alergia a algún medicamento?',
      en: 'Have you had a fever? Are you allergic to any medication?',
      fr: 'Vous avez eu de la fièvre ? Vous êtes allergique à un médicament ?',
      it: 'Ha avuto la febbre? Ha qualche allergia ai farmaci?',
      de: 'Hatten Sie Fieber? Sind Sie gegen ein Medikament allergisch?',
      ja: { t: '熱はありましたか。何か薬のアレルギーはありますか', lec: 'ねつはありましたか。なにかくすりのアレルギーはありますか', rom: 'netsu wa arimashita ka. Nanika kusuri no arerugī wa arimasu ka' },
      ko: { t: '열도 나셨어요? 약 알레르기 있으세요', rom: 'yeoldo nasyeosseoyo? Yak allereugi isseuseyo' },
      zh: { t: '发烧了吗？您有没有药物过敏', rom: 'fāshāo le ma? Nín yǒu méiyǒu yàowù guòmǐn' }
    },
    {
      quien: 'A',
      es: 'Anoche tuve un poco de fiebre. Y no, no tengo alergias.',
      en: 'I had a slight fever last night. And no, I don\'t have any allergies.',
      fr: 'Hier soir, j\'avais un peu de fièvre. Et non, je n\'ai pas d\'allergies.',
      it: 'Ieri sera avevo un po\' di febbre. E no, non ho allergie.',
      de: 'Gestern Abend hatte ich ein bisschen Fieber. Und nein, ich habe keine Allergien.',
      ja: { t: '昨日の夜、少し熱がありました。アレルギーはありません', lec: 'きのうのよる、すこしねつがありました。アレルギーはありません', rom: 'kinō no yoru, sukoshi netsu ga arimashita. Arerugī wa arimasen' },
      ko: { t: '어젯밤에 열이 조금 났어요. 알레르기는 없어요', rom: 'eojetbame yeori jogeum nasseoyo. Allereugineun eopseoyo' },
      zh: { t: '昨天晚上有点发烧。我没有药物过敏', rom: 'zuótiān wǎnshang yǒudiǎn fāshāo. Wǒ méiyǒu yàowù guòmǐn' }
    },
    {
      quien: 'B',
      es: 'Aquí tiene la receta. Le voy a explicar cómo tomar el medicamento.',
      en: 'Here\'s your prescription. I\'ll explain how to take the medication.',
      fr: 'Voici votre ordonnance. Je vais vous expliquer comment prendre le médicament.',
      it: 'Ecco la ricetta. Le spiego come prendere il farmaco.',
      de: 'Hier ist Ihr Rezept. Ich erkläre Ihnen, wie Sie das Medikament einnehmen.',
      ja: { t: 'こちらが処方箋です。お薬の飲み方をご説明します', lec: 'こちらがしょほうせんです。おくすりののみかたをごせつめいします', rom: 'kochira ga shohōsen desu. Okusuri no nomikata o gosetsumei shimasu' },
      ko: { t: '여기 처방전입니다. 약을 어떻게 먹는지 설명해 드릴게요', rom: 'yeogi cheobangjeonimnida. Yageul eotteoke meongneunji seolmyeonghae deurilgeyo' },
      zh: { t: '这是您的处方。我给您讲一下这个药怎么吃', rom: 'zhè shì nín de chǔfāng. Wǒ gěi nín jiǎng yíxià zhè ge yào zěnme chī' }
    },
    {
      quien: 'A',
      es: '¿Podría anotar cada cuánto tengo que tomarlo?',
      en: 'Could you write down how often I should take it?',
      fr: 'Pourriez-vous noter à quelle fréquence je dois le prendre ?',
      it: 'Potrebbe scrivermi ogni quanto devo prenderlo?',
      de: 'Könnten Sie mir aufschreiben, wie oft ich es einnehmen soll?',
      ja: { t: 'どのくらいの間隔で飲むか、書いていただけますか', lec: 'どのくらいのかんかくでのむか、かいていただけますか', rom: 'dono kurai no kankaku de nomu ka, kaite itadakemasu ka' },
      ko: { t: '얼마나 자주 먹어야 하는지 적어 주실 수 있을까요', rom: 'eolmana jaju meogeoya haneunji jeogeo jusil su isseulkkayo' },
      zh: { t: '您能写一下这个药多久吃一次吗', rom: 'nín néng xiě yíxià zhè ge yào duōjiǔ chī yí cì ma' }
    },
    {
      quien: 'B',
      es: 'Claro. Se lo anoto aquí. ¿Tiene alguna otra pregunta?',
      en: 'Of course. I\'ll write it down here. Do you have any other questions?',
      fr: 'Bien sûr. Je vous le note ici. Vous avez d\'autres questions ?',
      it: 'Certo. Glielo scrivo qui. Ha altre domande?',
      de: 'Natürlich. Ich schreibe es hier auf. Haben Sie noch Fragen?',
      ja: { t: 'はい、ここに書いておきますね。ほかにご質問はありますか', lec: 'はい、ここにかいておきますね。ほかにごしつもんはありますか', rom: 'hai, koko ni kaite okimasu ne. Hoka ni goshitsumon wa arimasu ka' },
      ko: { t: '네, 여기에 적어 드릴게요. 또 궁금한 점 있으세요', rom: 'ne, yeogie jeogeo deurilgeyo. Tto gunggeumhan jeom isseuseyo' },
      zh: { t: '当然可以。我给您写在这里。您还有别的问题吗', rom: 'dāngrán kěyǐ. Wǒ gěi nín xiě zài zhèlǐ. Nín hái yǒu bié de wèntí ma' }
    },
    {
      quien: 'A',
      es: 'De acuerdo. Muchas gracias, doctora.',
      en: 'All right. Thank you very much, doctor.',
      fr: 'D\'accord. Merci beaucoup, docteur.',
      it: 'Va bene. Grazie mille, dottoressa.',
      de: 'Alles klar. Vielen Dank!',
      ja: { t: 'わかりました。ありがとうございました', rom: 'wakarimashita. Arigatō gozaimashita' },
      ko: { t: '알겠습니다. 감사합니다, 선생님', rom: 'algetseumnida. Gamsahamnida, seonsaengnim' },
      zh: { t: '好的，谢谢医生', rom: 'hǎo de, xièxie yīshēng' }
    }
  ]
});

LINGO.dialogo('contar-el-fin-de-semana', {
  grupo: 'Con la gente',
  nivel: 1,
  mcer: 'A2',
  titulo: 'Contar el fin de semana',
  resumen: 'El lunes en el trabajo: qué hiciste el fin de semana, qué tiempo hizo y cómo fue.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'B', rol: 'Una compañera de trabajo',
      es: '¡Buenos días! ¿Qué tal el fin de semana?',
      en: 'Morning! How was your weekend?',
      fr: 'Salut ! Ton week-end s\'est bien passé ?',
      it: 'Buongiorno! Com\'è andato il fine settimana?',
      de: 'Morgen! Wie war dein Wochenende?',
      ja: { t: 'おはようございます。週末はどうでしたか', lec: 'おはようございます。しゅうまつはどうでしたか', rom: 'ohayō gozaimasu. Shūmatsu wa dō deshita ka', nota: 'Entre compañeros el です・ます ligero es lo más seguro; la forma llana queda para los que ya tienen confianza.' },
      ko: { t: '안녕하세요! 주말 잘 보냈어요', rom: 'annyeonghaseyo! Jumal jal bonaesseoyo' },
      zh: { t: '早！周末过得怎么样', rom: 'zǎo! Zhōumò guò de zěnmeyàng' }
    },
    {
      quien: 'A',
      es: 'Muy bien, gracias. El sábado fui a la sierra con unos amigos e hicimos una ruta.',
      en: 'Really good, thanks. On Saturday I went to the mountains with some friends, and we went hiking.',
      fr: 'Très bien, merci. Samedi, je suis allé à la montagne avec des amis, et on a fait une randonnée.',
      it: 'Benissimo, grazie. Sabato sono andato in montagna con degli amici e abbiamo fatto un\'escursione.',
      de: 'Sehr gut, danke. Am Samstag bin ich mit Freunden in die Berge gefahren, und wir sind gewandert.',
      ja: { t: 'よかったですよ。土曜日に友達と山に行って、ハイキングをしました', lec: 'よかったですよ。どようびにともだちとやまにいって、ハイキングをしました', rom: 'yokatta desu yo. Doyōbi ni tomodachi to yama ni itte, haikingu o shimashita' },
      ko: { t: '잘 보냈어요. 토요일에 친구들이랑 산에 가서 등산했어요', rom: 'jal bonaesseoyo. Toyoire chingudeurirang sane gaseo deungsanhaesseoyo' },
      zh: { t: '挺好的，谢谢。星期六我跟几个朋友去爬山了', rom: 'tǐng hǎo de, xièxie. Xīngqīliù wǒ gēn jǐ ge péngyou qù páshān le' }
    },
    {
      quien: 'B',
      es: '¡Qué bien! ¿Y qué tal el tiempo? Aquí llovió todo el sábado.',
      en: 'Nice! How was the weather? It rained all day Saturday here.',
      fr: 'Super ! Et il a fait quel temps ? Ici, il a plu toute la journée samedi.',
      it: 'Che bello! E il tempo com\'era? Qui sabato ha piovuto tutto il giorno.',
      de: 'Schön! Und wie war das Wetter? Hier hat es am Samstag den ganzen Tag geregnet.',
      ja: { t: 'いいですね！天気はどうでしたか。こっちは土曜日、一日中雨でしたよ', lec: 'いいですね！てんきはどうでしたか。こっちはどようび、いちにちじゅうあめでしたよ', rom: 'ii desu ne! Tenki wa dō deshita ka. Kotchi wa doyōbi, ichinichijū ame deshita yo' },
      ko: { t: '좋았겠네요! 날씨는 어땠어요? 여기는 토요일에 하루 종일 비가 왔어요', rom: 'joatgenneyo! Nalssineun eottaesseoyo? Yeogineun toyoire haru jongil biga wasseoyo' },
      zh: { t: '真好！天气怎么样？这边星期六下了一整天雨', rom: 'zhēn hǎo! Tiānqì zěnmeyàng? Zhèbiān xīngqīliù xià le yì zhěng tiān yǔ' }
    },
    {
      quien: 'A',
      es: 'Allí hizo sol, pero bastante frío. ¿Y tú, qué hiciste?',
      en: 'It was sunny there, but pretty cold. What about you? What did you do?',
      fr: 'Là-bas, il faisait beau, mais assez froid. Et toi, tu as fait quoi ?',
      it: 'Lì c\'era il sole, ma faceva abbastanza freddo. E tu, che cosa hai fatto?',
      de: 'Dort war es sonnig, aber ziemlich kalt. Und du, was hast du gemacht?',
      ja: { t: '向こうは晴れていましたが、けっこう寒かったです。アナさんは何をしましたか', lec: 'むこうははれていましたが、けっこうさむかったです。アナさんはなにをしましたか', rom: 'mukō wa harete imashita ga, kekkō samukatta desu. Ana-san wa nani o shimashita ka' },
      ko: { t: '거기는 맑았는데 꽤 추웠어요. 아나 씨는 뭐 했어요', rom: 'geogineun malganneunde kkwae chuwosseoyo. Ana ssineun mwo haesseoyo' },
      zh: { t: '那边是晴天，不过挺冷的。你呢？周末干什么了', rom: 'nàbiān shì qíngtiān, búguò tǐng lěng de. Nǐ ne? Zhōumò gàn shénme le' }
    },
    {
      quien: 'B',
      es: 'Nada especial. Me quedé en casa porque mi hermana vino a verme con sus hijos.',
      en: 'Nothing special. I stayed home because my sister came to visit with her kids.',
      fr: 'Rien de spécial. Je suis restée à la maison parce que ma sœur est venue me voir avec ses enfants.',
      it: 'Niente di speciale. Sono rimasta a casa perché mia sorella è venuta a trovarmi con i suoi figli.',
      de: 'Nichts Besonderes. Ich bin zu Hause geblieben, weil meine Schwester mit ihren Kindern zu Besuch kam.',
      ja: { t: '特に何も。姉が子どもを連れて遊びに来たので、ずっと家にいました', lec: 'とくになにも。あねがこどもをつれてあそびにきたので、ずっといえにいました', rom: 'toku ni nani mo. Ane ga kodomo o tsurete asobi ni kita node, zutto ie ni imashita' },
      ko: { t: '별거 안 했어요. 언니가 애들 데리고 놀러 와서 집에 있었어요', rom: 'byeolgeo an haesseoyo. Eonniga aedeul derigo nolleo waseo jibe isseosseoyo', nota: 'Una mujer llama 언니 a su hermana mayor; un hombre diría 누나.' },
      zh: { t: '没干什么特别的。我姐姐带着孩子来看我，所以我一直在家', rom: 'méi gàn shénme tèbié de. Wǒ jiějie dàizhe háizi lái kàn wǒ, suǒyǐ wǒ yìzhí zài jiā' }
    },
    {
      quien: 'A',
      es: 'Eso también está bien. ¿Salisteis a algún sitio?',
      en: 'That sounds nice too. Did you go out anywhere?',
      fr: 'C\'est sympa aussi. Vous êtes sortis quelque part ?',
      it: 'Anche questo è bello. Siete usciti da qualche parte?',
      de: 'Das ist doch auch schön. Wart ihr irgendwo unterwegs?',
      ja: { t: 'それもいいですね。どこかに出かけましたか', lec: 'それもいいですね。どこかにでかけましたか', rom: 'sore mo ii desu ne. Dokoka ni dekakemashita ka' },
      ko: { t: '그것도 좋네요. 어디 놀러 갔어요', rom: 'geugeotdo jonneyo. Eodi nolleo gasseoyo' },
      zh: { t: '那也挺好的。你们出去玩了吗', rom: 'nà yě tǐng hǎo de. Nǐmen chūqù wán le ma' }
    },
    {
      quien: 'B',
      es: 'Sí, el domingo fuimos al zoo. A los niños les encantó, pero yo terminé agotada.',
      en: 'Yes, on Sunday we went to the zoo. The kids loved it, but I ended up exhausted.',
      fr: 'Oui, dimanche, on est allés au zoo. Les enfants ont adoré, mais moi, j\'étais épuisée.',
      it: 'Sì, domenica siamo andati allo zoo. Ai bambini è piaciuto tantissimo, ma io ero distrutta.',
      de: 'Ja, am Sonntag waren wir im Zoo. Die Kinder fanden es toll, aber ich war danach total kaputt.',
      ja: { t: 'はい、日曜日に動物園に行きました。子どもたちは大喜びでしたけど、私はもうくたくたです', lec: 'はい、にちようびにどうぶつえんにいきました。こどもたちはおおよろこびでしたけど、わたしはもうくたくたです', rom: 'hai, nichiyōbi ni dōbutsuen ni ikimashita. Kodomotachi wa ōyorokobi deshita kedo, watashi wa mō kutakuta desu' },
      ko: { t: '네, 일요일에 동물원에 갔어요. 애들은 정말 좋아했는데 저는 너무 피곤했어요', rom: 'ne, iryoire dongmurwone gasseoyo. Aedeureun jeongmal joahaenneunde jeoneun neomu pigonhaesseoyo' },
      zh: { t: '出去了，星期天我们去了动物园。孩子们玩得特别开心，可是我累坏了', rom: 'chūqù le, xīngqītiān wǒmen qù le dòngwùyuán. Háizimen wán de tèbié kāixīn, kěshì wǒ lèi huài le' }
    },
    {
      quien: 'A',
      es: 'Me imagino. Bueno, ¿vamos a por un café antes de la reunión?',
      en: 'I bet. Well, shall we grab a coffee before the meeting?',
      fr: 'J\'imagine. Bon, on va prendre un café avant la réunion ?',
      it: 'Immagino. Allora, andiamo a prendere un caffè prima della riunione?',
      de: 'Kann ich mir vorstellen. Na, holen wir uns vor dem Meeting noch einen Kaffee?',
      ja: { t: 'そうでしょうね。じゃあ、会議の前にコーヒーでも飲みに行きませんか', lec: 'そうでしょうね。じゃあ、かいぎのまえにコーヒーでものみにいきませんか', rom: 'sō deshō ne. Jā, kaigi no mae ni kōhī demo nomi ni ikimasen ka' },
      ko: { t: '그랬겠네요. 그럼 회의 전에 커피 한잔하러 갈래요', rom: 'geuraetgenneyo. Geureom hoeui jeone keopi hanjanhareo gallaeyo' },
      zh: { t: '肯定很累吧。那我们开会前去喝杯咖啡吧', rom: 'kěndìng hěn lèi ba. Nà wǒmen kāihuì qián qù hē bēi kāfēi ba' }
    },
    {
      quien: 'B',
      es: '¡Sí, por favor! Lo necesito.',
      en: 'Yes, please! I really need one.',
      fr: 'Oh oui, volontiers ! J\'en ai bien besoin.',
      it: 'Sì, volentieri! Ne ho proprio bisogno.',
      de: 'Ja, unbedingt! Den brauche ich jetzt.',
      ja: { t: 'ぜひ！今日はコーヒーがないと無理です', lec: 'ぜひ！きょうはコーヒーがないとむりです', rom: 'zehi! Kyō wa kōhī ga nai to muri desu' },
      ko: { t: '좋아요! 커피가 꼭 필요해요', rom: 'joayo! Keopiga kkok piryohaeyo' },
      zh: { t: '好啊！我正需要一杯', rom: 'hǎo a! Wǒ zhèng xūyào yì bēi' }
    }
  ]
});

LINGO.dialogo('invitacion-rechazada', {
  grupo: 'Con la gente',
  nivel: 1,
  mcer: 'A2',
  titulo: 'Decir que no a una invitación',
  resumen: 'Te invitan a cenar, no puedes: lo explicas, propones otro día y quedáis.',
  duracion: '2 min',
  turnos: [
    {
      quien: 'B', rol: 'Una amiga',
      es: 'Oye, el sábado hago una cena en casa. ¿Te vienes?',
      en: 'Hey, I\'m having a few friends over for dinner on Saturday. Want to come?',
      fr: 'Dis, samedi je fais un dîner chez moi. Tu veux venir ?',
      it: 'Senti, sabato faccio una cena a casa mia. Ti va di venire?',
      de: 'Du, am Samstag koche ich für ein paar Freunde. Hast du Lust zu kommen?',
      ja: { t: 'ねえ、土曜日、うちでみんなでご飯食べるんだけど、来ない', lec: 'ねえ、どようび、うちでみんなでごはんたべるんだけど、こない', rom: 'nē, doyōbi, uchi de minna de gohan taberu n da kedo, konai', nota: 'Entre amigos, forma llana; el 来ない con tono de pregunta es una invitación, no una negación.' },
      ko: { t: '있잖아요, 토요일에 우리 집에서 저녁 파티 하는데 올래요', rom: 'itjanayo, toyoire uri jibeseo jeonyeok pati haneunde ollaeyo' },
      zh: { t: '哎，星期六我在家请朋友吃饭，你来吗', rom: 'āi, xīngqīliù wǒ zài jiā qǐng péngyou chīfàn, nǐ lái ma' }
    },
    {
      quien: 'A',
      es: '¡Qué pena! Me encantaría, pero este sábado no puedo: es el cumpleaños de mi madre.',
      en: 'Oh no! I\'d love to, but I can\'t this Saturday: it\'s my mom\'s birthday.',
      fr: 'Oh, dommage ! J\'aimerais bien, mais ce samedi, je ne peux pas : c\'est l\'anniversaire de ma mère.',
      it: 'Che peccato! Mi piacerebbe tanto, ma questo sabato non posso: è il compleanno di mia madre.',
      de: 'Oh, schade! Ich würde wirklich gern kommen, aber diesen Samstag geht es nicht: Meine Mutter hat Geburtstag.',
      ja: { t: '行きたいんだけど、土曜日はちょっと…。母の誕生日なんだ', lec: 'いきたいんだけど、どようびはちょっと…。ははのたんじょうびなんだ', rom: 'ikitai n da kedo, doyōbi wa chotto... Haha no tanjōbi nan da', nota: 'Para decir que no se deja la frase a medias con ちょっと…; un いいえ directo sonaría brusco.' },
      ko: { t: '가고 싶은데 토요일은 좀 어려워요. 엄마 생신이라서요', rom: 'gago sipeunde toyoireun jom eoryeowoyo. Eomma saengsiniraseoyo', nota: 'Para el cumpleaños de los padres se usa el honorífico 생신 en vez de 생일.' },
      zh: { t: '真可惜！我很想去，可是这个星期六不行，是我妈妈的生日', rom: 'zhēn kěxī! Wǒ hěn xiǎng qù, kěshì zhège xīngqīliù bùxíng, shì wǒ māma de shēngrì' }
    },
    {
      quien: 'B',
      es: 'Ah, claro, la familia es lo primero. ¿Y qué vais a hacer?',
      en: 'Oh, of course, family comes first. So what are you guys doing?',
      fr: 'Ah, bien sûr, la famille d\'abord. Et vous allez faire quoi ?',
      it: 'Ah, certo, la famiglia prima di tutto. E che cosa farete?',
      de: 'Ach so, klar, Familie geht vor. Und was macht ihr?',
      ja: { t: 'そっか、家族が一番だもんね。何するの', lec: 'そっか、かぞくがいちばんだもんね。なにするの', rom: 'sokka, kazoku ga ichiban da mon ne. Nani suru no' },
      ko: { t: '아, 그렇군요. 가족이 먼저죠. 뭐 할 거예요', rom: 'a, geureokunyo. Gajogi meonjeojyo. Mwo hal geoyeyo' },
      zh: { t: '哦，当然，家人最重要。你们打算干什么', rom: 'ò, dāngrán, jiārén zuì zhòngyào. Nǐmen dǎsuàn gàn shénme' }
    },
    {
      quien: 'A',
      es: 'Vamos a comer todos juntos en un restaurante y luego, seguramente, a dar un paseo. ¿Y si quedamos otro día?',
      en: 'We\'re all having lunch at a restaurant, and then probably going for a walk. How about we get together another day?',
      fr: 'On va déjeuner tous ensemble au restaurant, et après, sûrement faire une petite balade. Et si on se voyait un autre jour ?',
      it: 'Pranziamo tutti insieme al ristorante e poi probabilmente facciamo una passeggiata. E se ci vedessimo un altro giorno?',
      de: 'Wir gehen alle zusammen essen und danach wahrscheinlich spazieren. Sollen wir uns an einem anderen Tag treffen?',
      ja: { t: 'みんなでレストランでお昼を食べて、そのあと散歩でもすると思う。別の日に会わない', lec: 'みんなでレストランでおひるをたべて、そのあとさんぽでもするとおもう。べつのひにあわない', rom: 'minna de resutoran de ohiru o tabete, sono ato sanpo demo suru to omou. Betsu no hi ni awanai' },
      ko: { t: '다 같이 식당에서 점심 먹고 아마 산책할 거예요. 우리 다른 날 만날까요', rom: 'da gachi sikdangeseo jeomsim meokgo ama sanchaekal geoyeyo. Uri dareun nal mannalkkayo' },
      zh: { t: '我们一家人去饭馆吃午饭，然后可能去散散步。要不我们改天再约', rom: 'wǒmen yì jiā rén qù fànguǎn chī wǔfàn, ránhòu kěnéng qù sànsan bù. Yàobù wǒmen gǎitiān zài yuē', nota: '改天 («otro día») a veces es solo un no amable; por eso conviene proponer enseguida una fecha concreta.' }
    },
    {
      quien: 'B',
      es: '¡Vale! ¿Te va bien el viernes que viene?',
      en: 'Sure! Does next Friday work for you?',
      fr: 'D\'accord ! Vendredi prochain, ça te va ?',
      it: 'Va bene! Venerdì prossimo ti va bene?',
      de: 'Gern! Passt dir nächster Freitag?',
      ja: { t: 'いいよ！来週の金曜日はどう', lec: 'いいよ！らいしゅうのきんようびはどう', rom: 'ii yo! Raishū no kin\'yōbi wa dō' },
      ko: { t: '좋아요! 다음 주 금요일 괜찮아요', rom: 'joayo! Daeum ju geumyoil gwaenchanayo' },
      zh: { t: '好啊！下个星期五你方便吗', rom: 'hǎo a! Xià ge xīngqīwǔ nǐ fāngbiàn ma' }
    },
    {
      quien: 'A',
      es: 'El viernes salgo tarde de trabajar. ¿Y el sábado siguiente?',
      en: 'I finish work late on Friday. How about the Saturday after that?',
      fr: 'Vendredi, je finis tard. Et le samedi juste après ?',
      it: 'Venerdì esco tardi dal lavoro. E il sabato subito dopo?',
      de: 'Am Freitag arbeite ich lange. Wie wäre es mit dem Samstag danach?',
      ja: { t: '金曜日は仕事が遅くなるんだ。来週の土曜日はどう', lec: 'きんようびはしごとがおそくなるんだ。らいしゅうのどようびはどう', rom: 'kin\'yōbi wa shigoto ga osoku naru n da. Raishū no doyōbi wa dō' },
      ko: { t: '금요일은 일이 늦게 끝나요. 그럼 다음 주 토요일은 어때요', rom: 'geumyoireun iri neutge kkeunnayo. Geureom daeum ju toyoireun eottaeyo' },
      zh: { t: '星期五我下班很晚。那下个星期六呢', rom: 'xīngqīwǔ wǒ xiàbān hěn wǎn. Nà xià ge xīngqīliù ne' }
    },
    {
      quien: 'B',
      es: '¡Perfecto! Pues ven a cenar a casa a las nueve. Así te enseño el piso nuevo.',
      en: 'Perfect! Come over for dinner at seven, then. That way I can show you my new apartment.',
      fr: 'Parfait ! Alors viens dîner à la maison vers huit heures. Comme ça, je te montre mon nouvel appart.',
      it: 'Perfetto! Allora vieni a cena da me alle otto. Così ti faccio vedere la casa nuova.',
      de: { t: 'Perfekt! Dann komm um sieben zum Abendessen zu mir. Dann zeige ich dir auch meine neue Wohnung.', nota: 'La hora cambia en algunas versiones para practicar distintas expresiones. Los horarios reales dependen de la persona y la situación.' },
      ja: { t: 'いいね！じゃあ、七時にうちにご飯食べに来て。新しい部屋も見せたいし', lec: 'いいね！じゃあ、しちじにうちにごはんたべにきて。あたらしいへやもみせたいし', rom: 'ii ne! Jā, shichiji ni uchi ni gohan tabe ni kite. Atarashii heya mo misetai shi' },
      ko: { t: '좋아요! 그럼 일곱 시에 우리 집에 저녁 먹으러 와요. 새집도 보여 줄게요', rom: 'joayo! Geureom ilgop sie uri jibe jeonyeok meogeureo wayo. Saejipdo boyeo julgeyo' },
      zh: { t: '太好了！那你七点来我家吃晚饭吧，顺便看看我的新家', rom: 'tài hǎo le! Nà nǐ qī diǎn lái wǒ jiā chī wǎnfàn ba, shùnbiàn kànkan wǒ de xīn jiā' }
    },
    {
      quien: 'A',
      es: '¡Genial! ¿Llevo algo? ¿Postre o vino?',
      en: 'Great! Should I bring anything? Dessert or wine?',
      fr: 'Génial ! J\'apporte quelque chose ? Un dessert ou du vin ?',
      it: 'Fantastico! Porto qualcosa? Il dolce o del vino?',
      de: 'Super! Soll ich was mitbringen? Nachtisch oder Wein?',
      ja: { t: 'やった！何か持っていこうか。デザートとかワインとか', lec: 'やった！なにかもっていこうか。デザートとかワインとか', rom: 'yatta! Nanika motte ikō ka. Dezāto toka wain toka' },
      ko: { t: '잘됐네요! 뭐 사 갈까요? 디저트나 와인 같은 거요', rom: 'jaldwaenneyo! Mwo sa galkkayo? Dijeoteuna wain gateun geoyo' },
      zh: { t: '太棒了！要我带点什么吗？甜点还是红酒', rom: 'tài bàng le! Yào wǒ dài diǎn shénme ma? Tiándiǎn háishi hóngjiǔ' }
    },
    {
      quien: 'B',
      es: 'Trae el postre, que tus tartas están buenísimas. ¡Hasta el sábado!',
      en: 'Bring dessert, your cakes are amazing. See you Saturday!',
      fr: 'Apporte le dessert, tes gâteaux sont délicieux. À samedi !',
      it: 'Porta il dolce, che le tue torte sono buonissime. Ci vediamo sabato!',
      de: 'Bring den Nachtisch mit, deine Kuchen sind super. Bis Samstag!',
      ja: { t: 'デザートお願い！ケーキ作るの上手だもんね。じゃ、土曜日にね', lec: 'デザートおねがい！ケーキつくるのじょうずだもんね。じゃ、どようびにね', rom: 'dezāto onegai! Kēki tsukuru no jōzu da mon ne. Ja, doyōbi ni ne' },
      ko: { t: '디저트 가져와요. 케이크 진짜 잘 만들잖아요. 토요일에 봐요', rom: 'dijeoteu gajyeowayo. Keikeu jinjja jal mandeuljanayo. Toyoire bwayo' },
      zh: { t: '带甜点吧，你做的蛋糕特别好吃。星期六见', rom: 'dài tiándiǎn ba, nǐ zuò de dàngāo tèbié hǎochī. Xīngqīliù jiàn' }
    }
  ]
});

LINGO.dialogo('alquilar-un-piso', {
  grupo: 'Con la gente',
  nivel: 2,
  mcer: 'A2',
  titulo: 'Ver un piso de alquiler',
  resumen: 'Preguntar por el precio, la fianza y la fecha de entrada. Los importes y las condiciones son ejemplos adaptados a cada versión.',
  duracion: '3 min',
  turnos: [
    {
      quien: 'B', rol: 'La casera',
      es: 'Buenos días. Pase, pase. Este es el piso: salón, dos dormitorios, cocina y baño.',
      en: 'Good morning. Come on in. So this is the apartment: living room, two bedrooms, kitchen and bathroom.',
      fr: 'Bonjour. Entrez, je vous en prie. Voici l\'appartement : un séjour, deux chambres, une cuisine et une salle de bains.',
      it: 'Buongiorno. Prego, entri. Ecco l\'appartamento: soggiorno, due camere, cucina e bagno.',
      de: 'Guten Tag. Kommen Sie herein. Das ist die Wohnung: Wohnzimmer, zwei Schlafzimmer, Küche und Bad.',
      ja: { t: 'こんにちは。どうぞお入りください。こちらがお部屋です。リビングと寝室が二つ、それにキッチンとお風呂です', lec: 'こんにちは。どうぞおはいりください。こちらがおへやです。リビングとしんしつがふたつ、それにキッチンとおふろです', rom: 'konnichiwa. Dōzo ohairi kudasai. Kochira ga oheya desu. Ribingu to shinshitsu ga futatsu, sore ni kitchin to ofuro desu', nota: 'En anuncios japoneses, 2LDK significa dos habitaciones más un espacio de salón, comedor y cocina.' },
      ko: { t: '안녕하세요. 들어오세요. 여기가 집이에요. 거실하고 방 두 개, 주방, 화장실이 있어요', rom: 'annyeonghaseyo. Deureooseyo. Yeogiga jibieyo. Geosilhago bang du gae, jubang, hwajangsiri isseoyo' },
      zh: { t: '您好，请进。这就是房子：一个客厅、两个卧室、厨房和卫生间', rom: 'nín hǎo, qǐng jìn. Zhè jiù shì fángzi: yí ge kètīng, liǎng ge wòshì, chúfáng hé wèishēngjiān' }
    },
    {
      quien: 'A',
      es: 'Es muy luminoso. ¿Cuánto es el alquiler al mes?',
      en: 'It\'s very bright. How much is the rent per month?',
      fr: 'C\'est très lumineux. Le loyer, c\'est combien par mois ?',
      it: 'È molto luminoso. Quant\'è l\'affitto al mese?',
      de: 'Sie ist sehr hell. Wie hoch ist die Miete im Monat?',
      ja: { t: '明るいですね。家賃は月いくらですか', lec: 'あかるいですね。やちんはつきいくらですか', rom: 'akarui desu ne. Yachin wa tsuki ikura desu ka' },
      ko: { t: '집이 정말 밝네요. 월세가 얼마예요', rom: 'jibi jeongmal bangneyo. Wolsega eolmayeyo' },
      zh: { t: '采光真好。房租一个月多少钱', rom: 'cǎiguāng zhēn hǎo. Fángzū yí ge yuè duōshao qián' }
    },
    {
      quien: 'B',
      es: 'Son 950 euros al mes, con los gastos de comunidad incluidos. El agua y la luz se pagan aparte.',
      en: 'It\'s 1,800 dollars a month. Water and electricity aren\'t included; you pay those separately.',
      fr: 'C\'est mille cent euros par mois, charges comprises. L\'électricité est en plus.',
      it: 'Sono 850 euro al mese, spese condominiali comprese. Le bollette di luce e gas sono a parte.',
      de: { t: 'Die Kaltmiete beträgt 900 Euro, dazu kommen 200 Euro Nebenkosten. Strom zahlen Sie extra.', nota: 'Kaltmiete es solo el piso; con los gastos (Nebenkosten: calefacción, agua, basuras) se habla de Warmmiete.' },
      ja: { t: '家賃は八万五千円で、管理費が五千円です。電気、ガス、水道は別です', lec: 'やちんははちまんごせんえんで、かんりひがごせんえんです。でんき、ガス、すいどうはべつです', rom: 'yachin wa hachiman gosen\'en de, kanrihi ga gosen\'en desu. Denki, gasu, suidō wa betsu desu' },
      ko: { t: '월세는 칠십만 원이에요. 관리비는 포함돼 있고, 전기세랑 가스비는 따로 내셔야 해요', rom: 'wolseneun chilsimman wonieyo. Gwallibineun pohamdwae itgo, jeongiserang gaseubineun ttaro naesyeoya haeyo' },
      zh: { t: '每个月四千五，物业费包括在里面。水电费您自己另付', rom: 'měi ge yuè sìqiān wǔ, wùyèfèi bāokuò zài lǐmiàn. Shuǐdiànfèi nín zìjǐ lìng fù' }
    },
    {
      quien: 'A',
      es: '¿Y cuánto hay que dejar de fianza?',
      en: 'And how much is the security deposit?',
      fr: 'Et le dépôt de garantie, c\'est combien ?',
      it: 'E quanto bisogna lasciare di deposito?',
      de: 'Und wie hoch ist die Kaution?',
      ja: { t: '敷金と礼金はいくらですか', lec: 'しききんとれいきんはいくらですか', rom: 'shikikin to reikin wa ikura desu ka' },
      ko: { t: '보증금은 얼마예요', rom: 'bojeunggeumeun eolmayeyo' },
      zh: { t: '押金要交多少', rom: 'yājīn yào jiāo duōshao' }
    },
    {
      quien: 'B',
      es: 'Un mes de fianza, y el primer mes se paga al firmar el contrato.',
      en: 'One month\'s rent as a deposit, and you pay the first month when you sign the lease.',
      fr: 'Un mois de loyer hors charges, et le premier loyer se paie à la signature du bail.',
      it: { t: 'Tre mensilità di deposito, e il primo mese si paga alla firma del contratto.', nota: 'Deposito cauzionale significa «fianza». En esta escena equivale a tres mensualidades.' },
      de: { t: 'Drei Monatsmieten Kaution, und die erste Miete zahlen Sie bei der Vertragsunterschrift.', nota: 'La Kaution se calcula sobre la Kaltmiete (sin gastos) y se devuelve al dejar el piso.' },
      ja: { t: '敷金が一か月分、礼金も一か月分です。契約のときに最初の家賃と一緒にお支払いください', lec: 'しききんがいっかげつぶん、れいきんもいっかげつぶんです。けいやくのときにさいしょのやちんといっしょにおしはらいください', rom: 'shikikin ga ikkagetsubun, reikin mo ikkagetsubun desu. Keiyaku no toki ni saisho no yachin to issho ni oshiharai kudasai', nota: '敷金 es la fianza y se devuelve (menos los desperfectos); 礼金 es un «regalo» al casero que no se devuelve.' },
      ko: { t: '보증금은 천만 원이에요. 계약할 때 첫 달 월세를 내시면 돼요', rom: 'bojeunggeumeun cheonman wonieyo. Gyeyakal ttae cheot dal wolsereul naesimyeon dwaeyo', nota: '보증금 es la fianza; 월세 es el alquiler mensual. El importe corresponde a este ejemplo.' },
      zh: { t: '押一付三，就是押一个月的房租，再先付三个月的。签合同的时候交', rom: 'yā yī fù sān, jiù shì yā yí ge yuè de fángzū, zài xiān fù sān ge yuè de. Qiān hétong de shíhou jiāo', nota: '押一付三 significa un mes de fianza y tres meses de alquiler por adelantado. Es la condición de este ejemplo, no una regla general.' }
    },
    {
      quien: 'A',
      es: '¿Se alquila amueblado?',
      en: 'Is it furnished?',
      fr: 'Il est loué meublé ?',
      it: 'Si affitta arredato?',
      de: 'Ist die Wohnung möbliert?',
      ja: { t: '家具は付いていますか', lec: 'かぐはついていますか', rom: 'kagu wa tsuite imasu ka' },
      ko: { t: '가구는 포함돼 있어요', rom: 'gaguneun pohamdwae isseoyo' },
      zh: { t: '带家具吗', rom: 'dài jiājù ma' }
    },
    {
      quien: 'B',
      es: 'Sí, se queda todo lo que ve: el sofá, las camas y los electrodomésticos.',
      en: 'Yes, everything you see stays: the sofa, the beds and the appliances.',
      fr: 'Oui, tout ce que vous voyez reste : le canapé, les lits et l\'électroménager.',
      it: 'Sì, resta tutto quello che vede: il divano, i letti e gli elettrodomestici.',
      de: 'Ja, alles, was Sie hier sehen, bleibt drin: das Sofa, die Betten und die Elektrogeräte.',
      ja: { t: 'はい、このお部屋は家具付きです。ソファー、ベッド、冷蔵庫と洗濯機もそのまま使えます', lec: 'はい、このおへやはかぐつきです。ソファー、ベッド、れいぞうことせんたくきもそのままつかえます', rom: 'hai, kono oheya wa kagutsuki desu. Sofā, beddo, reizōko to sentakuki mo sono mama tsukaemasu', nota: '家具付き significa «amueblado». Para saber qué muebles y electrodomésticos quedan, pregunta qué incluye el alquiler.' },
      ko: { t: '네, 보시는 거 다 있어요. 소파, 침대, 가전제품까지요', rom: 'ne, bosineun geo da isseoyo. Sopa, chimdae, gajeonjepumkkajiyo' },
      zh: { t: '带，您看到的家具都能用：沙发、床，还有家电', rom: 'dài, nín kàndào de jiājù dōu néng yòng: shāfā, chuáng, hái yǒu jiādiàn' }
    },
    {
      quien: 'A',
      es: 'Me gusta mucho, aunque la cocina es un poco pequeña. ¿Desde cuándo se puede entrar?',
      en: 'I really like it, although the kitchen is a bit small. When could I move in?',
      fr: 'Il me plaît beaucoup, même si la cuisine est un peu petite. On peut emménager à partir de quand ?',
      it: 'Mi piace molto, anche se la cucina è un po\' piccola. Da quando si può entrare?',
      de: 'Sie gefällt mir sehr, auch wenn die Küche etwas klein ist. Ab wann kann ich einziehen?',
      ja: { t: 'キッチンが少し狭いですが、とても気に入りました。いつから入居できますか', lec: 'キッチンがすこしせまいですが、とてもきにいりました。いつからにゅうきょできますか', rom: 'kitchin ga sukoshi semai desu ga, totemo ki ni irimashita. Itsu kara nyūkyo dekimasu ka' },
      ko: { t: '주방이 좀 작긴 하지만 정말 마음에 들어요. 언제부터 입주할 수 있어요', rom: 'jubangi jom jakgin hajiman jeongmal maeume deureoyo. Eonjebuteo ipjuhal su isseoyo' },
      zh: { t: '虽然厨房有点小，但是我很喜欢。什么时候可以搬进来', rom: 'suīrán chúfáng yǒudiǎn xiǎo, dànshì wǒ hěn xǐhuan. Shénme shíhou kěyǐ bān jìnlái' }
    },
    {
      quien: 'B',
      es: 'Está libre desde el uno de mayo. El contrato es de un año, prorrogable.',
      en: 'It\'s available from May first. It\'s a one-year lease, and you can renew it after that.',
      fr: { t: 'Il est libre à partir du premier mai. Le bail est d\'un an, renouvelable.', nota: 'Bail renovable se dice bail renouvelable; bail es el contrato de alquiler.' },
      it: { t: 'È libero dal primo maggio. Il contratto è il classico 4+4: quattro anni, rinnovabili per altri quattro.', nota: 'En esta versión, 4+4 describe el contrato ofrecido: cuatro años, con renovación por otros cuatro.' },
      de: { t: 'Sie ist ab dem ersten Mai frei. Der Mietvertrag ist unbefristet.', nota: 'Unbefristet significa que el contrato no tiene una fecha de fin fijada.' },
      ja: { t: '五月一日から入居できます。契約は二年で、更新もできます', lec: 'ごがつついたちからにゅうきょできます。けいやくはにねんで、こうしんもできます', rom: 'gogatsu tsuitachi kara nyūkyo dekimasu. Keiyaku wa ninen de, kōshin mo dekimasu', nota: '更新 significa «renovación». Si el contrato menciona 更新料, se refiere a una tasa de renovación.' },
      ko: { t: '5월 1일부터 입주 가능해요. 계약은 2년이고, 연장도 할 수 있어요', rom: 'owol irilbuteo ipju ganeunghaeyo. Gyeyageun inyeonigo, yeonjangdo hal su isseoyo' },
      zh: { t: '五月一号就可以入住。合同签一年，到期可以续签', rom: 'wǔ yuè yī hào jiù kěyǐ rùzhù. Hétong qiān yì nián, dàoqī kěyǐ xùqiān' }
    },
    {
      quien: 'A',
      es: 'Me lo pienso y la llamo mañana, ¿le parece?',
      en: 'Let me think about it, and I\'ll call you tomorrow, if that\'s all right.',
      fr: 'Je vais réfléchir et je vous rappelle demain, ça vous va ?',
      it: 'Ci penso un po\' e la richiamo domani, va bene?',
      de: 'Ich überlege es mir und rufe Sie morgen an, ist das in Ordnung?',
      ja: { t: '少し考えて、明日お電話してもよろしいですか', lec: 'すこしかんがえて、あしたおでんわしてもよろしいですか', rom: 'sukoshi kangaete, ashita odenwa shite mo yoroshii desu ka' },
      ko: { t: '좀 생각해 보고 내일 연락드려도 될까요', rom: 'jom saenggakae bogo naeil yeollakdeuryeodo doelkkayo' },
      zh: { t: '我考虑一下，明天给您打电话，可以吗', rom: 'wǒ kǎolǜ yíxià, míngtiān gěi nín dǎ diànhuà, kěyǐ ma' }
    }
  ]
});

LINGO.dialogo('entrevista-sencilla', {
  grupo: 'Con la gente',
  nivel: 2,
  mcer: 'A2',
  titulo: 'Entrevista de trabajo',
  resumen: 'Una entrevista sencilla para recepcionista de hotel: experiencia, horarios y por qué quieres el puesto.',
  duracion: '3 min',
  turnos: [
    {
      quien: 'B', rol: 'La entrevistadora',
      es: 'Buenos días. Siéntese, por favor. Cuénteme un poco sobre usted.',
      en: 'Good morning. Please have a seat. Tell me a little about yourself.',
      fr: 'Bonjour, asseyez-vous. Parlez-moi un peu de vous.',
      it: 'Buongiorno, si accomodi. Mi parli un po\' di lei.',
      de: 'Guten Morgen, nehmen Sie bitte Platz. Erzählen Sie mir ein bisschen von sich.',
      ja: { t: 'おはようございます。どうぞおかけください。では、簡単に自己紹介をお願いします', lec: 'おはようございます。どうぞおかけください。では、かんたんにじこしょうかいをおねがいします', rom: 'ohayō gozaimasu. Dōzo okake kudasai. Dewa, kantan ni jikoshōkai o onegaishimasu' },
      ko: { t: '안녕하세요. 앉으세요. 간단하게 자기소개 부탁드려요', rom: 'annyeonghaseyo. Anjeuseyo. Gandanhage jagisogae butakdeuryeoyo' },
      zh: { t: '您好，请坐。请先简单介绍一下您自己', rom: 'nín hǎo, qǐng zuò. Qǐng xiān jiǎndān jièshào yíxià nín zìjǐ' }
    },
    {
      quien: 'A',
      es: 'Me llamo Daniel y tengo veintiocho años. Estudié Turismo y hablo tres idiomas.',
      en: 'My name is Daniel, and I\'m twenty-eight. I studied tourism, and I speak three languages.',
      fr: 'Je m\'appelle Daniel, j\'ai vingt-huit ans. J\'ai fait des études de tourisme et je parle trois langues.',
      it: 'Mi chiamo Daniel e ho ventotto anni. Ho studiato turismo e parlo tre lingue.',
      de: 'Ich heiße Daniel und bin achtundzwanzig. Ich habe Tourismus studiert und spreche drei Sprachen.',
      ja: { t: 'ダニエルと申します。二十八歳です。観光を勉強して、三か国語が話せます', lec: 'ダニエルともうします。にじゅうはっさいです。かんこうをべんきょうして、さんかこくごがはなせます', rom: 'Danieru to mōshimasu. Nijūhassai desu. Kankō o benkyō shite, sankakokugo ga hanasemasu', nota: 'En una entrevista, と申します es una forma humilde y formal de presentarse.' },
      ko: { t: '다니엘이라고 합니다. 스물여덟 살입니다. 관광을 공부했고, 3개 국어를 할 수 있습니다', rom: 'Danierirago hamnida. Seumullyeodeol sarimnida. Gwangwangeul gongbuhaetgo, sam gae gugeoreul hal su itseumnida', nota: 'El candidato usa el registro formal 합니다체, adecuado para una entrevista.' },
      zh: { t: '我叫丹尼尔，今年二十八岁。我学的是旅游，会说三种语言', rom: 'wǒ jiào Dānní\'ěr, jīnnián èrshíbā suì. Wǒ xué de shì lǚyóu, huì shuō sān zhǒng yǔyán' }
    },
    {
      quien: 'B',
      es: 'Muy bien. ¿Tiene experiencia en la recepción de un hotel?',
      en: 'Very good. Do you have any experience at a hotel front desk?',
      fr: 'Très bien. Vous avez déjà travaillé à la réception d\'un hôtel ?',
      it: 'Molto bene. Ha esperienza come receptionist in un albergo?',
      de: 'Sehr gut. Haben Sie schon Erfahrung an einer Hotelrezeption?',
      ja: { t: 'ありがとうございます。ホテルのフロントで働いた経験はありますか', lec: 'ありがとうございます。ホテルのフロントではたらいたけいけんはありますか', rom: 'arigatō gozaimasu. Hoteru no furonto de hataraita keiken wa arimasu ka' },
      ko: { t: '네, 좋습니다. 호텔 프런트에서 일해 본 경험이 있으세요', rom: 'ne, joseumnida. Hotel peureonteueseo ilhae bon gyeongheomi isseuseyo' },
      zh: { t: '好的。您有没有在酒店前台工作的经验', rom: 'hǎo de. Nín yǒu méiyǒu zài jiǔdiàn qiántái gōngzuò de jīngyàn' }
    },
    {
      quien: 'A',
      es: 'Sí. Trabajé dos años en un hotel pequeño de Sevilla. Atendía a los clientes y llevaba las reservas.',
      en: 'Yes. I worked for two years at a small hotel in Seville. I looked after guests and handled bookings.',
      fr: 'Oui. J\'ai travaillé deux ans dans un petit hôtel à Séville. J\'accueillais les clients et je m\'occupais des réservations.',
      it: 'Sì. Ho lavorato due anni in un piccolo albergo a Siviglia. Accoglievo i clienti e gestivo le prenotazioni.',
      de: 'Ja. Ich habe zwei Jahre in einem kleinen Hotel in Sevilla gearbeitet. Ich habe die Gäste betreut und mich um die Reservierungen gekümmert.',
      ja: { t: 'はい、セビリアの小さいホテルで二年間働きました。お客様の対応と予約の管理をしていました', lec: 'はい、セビリアのちいさいホテルでにねんかんはたらきました。おきゃくさまのたいおうとよやくのかんりをしていました', rom: 'hai, Sebiria no chiisai hoteru de ninenkan hatarakimashita. Okyakusama no taiō to yoyaku no kanri o shite imashita' },
      ko: { t: '네, 세비야에 있는 작은 호텔에서 이 년 동안 일했습니다. 손님 응대와 예약 관리를 했습니다', rom: 'ne, Sebiyae inneun jageun hotereseo i nyeon dongan ilhaetseumnida. Sonnim eungdaewa yeyak gwallireul haetseumnida' },
      zh: { t: '有。我在塞维利亚的一家小酒店工作了两年，负责接待客人和管理预订', rom: 'yǒu. Wǒ zài Sàiwéilìyà de yì jiā xiǎo jiǔdiàn gōngzuò le liǎng nián, fùzé jiēdài kèrén hé guǎnlǐ yùdìng' }
    },
    {
      quien: 'B',
      es: '¿Y por qué quiere trabajar con nosotros?',
      en: 'And why do you want to work with us?',
      fr: 'Et pourquoi voulez-vous travailler chez nous ?',
      it: 'E perché vuole lavorare con noi?',
      de: 'Und warum möchten Sie bei uns arbeiten?',
      ja: { t: 'どうしてこのホテルで働きたいと思ったんですか', lec: 'どうしてこのホテルではたらきたいとおもったんですか', rom: 'dōshite kono hoteru de hatarakitai to omotta n desu ka' },
      ko: { t: '왜 저희 호텔에서 일하고 싶으세요', rom: 'wae jeohui hotereseo ilhago sipeuseyo' },
      zh: { t: '您为什么想来我们酒店工作', rom: 'nín wèishénme xiǎng lái wǒmen jiǔdiàn gōngzuò' }
    },
    {
      quien: 'A',
      es: 'Porque me gusta mucho el trato con la gente y quiero usar mis idiomas. Además, este hotel tiene muy buena fama.',
      en: 'Because I really enjoy working with people, and I\'d like to use my languages. Also, this hotel has an excellent reputation.',
      fr: 'Parce que j\'aime beaucoup le contact avec les gens et je veux utiliser mes langues. En plus, cet hôtel a une très bonne réputation.',
      it: 'Perché mi piace molto il contatto con le persone e vorrei usare le lingue che parlo. E poi questo albergo ha un\'ottima reputazione.',
      de: 'Weil ich gern mit Menschen arbeite und meine Sprachen nutzen möchte. Außerdem hat dieses Hotel einen sehr guten Ruf.',
      ja: { t: '人と接する仕事が好きで、語学も生かしたいと思いました。それに、こちらのホテルはとても評判がいいと聞いています', lec: 'ひととせっするしごとがすきで、ごがくもいかしたいとおもいました。それに、こちらのホテルはとてもひょうばんがいいときいています', rom: 'hito to sessuru shigoto ga suki de, gogaku mo ikashitai to omoimashita. Sore ni, kochira no hoteru wa totemo hyōban ga ii to kiite imasu' },
      ko: { t: '사람을 대하는 일을 좋아하고, 제 외국어 실력도 살리고 싶습니다. 그리고 이 호텔은 평판이 아주 좋다고 들었습니다', rom: 'sarameul daehaneun ireul joahago, je oegugeo sillyeokdo salligo sipseumnida. Geurigo i hotereun pyeongpani aju jotago deureotseumnida' },
      zh: { t: '因为我很喜欢跟人打交道，也想用上我的外语。而且，贵酒店的口碑非常好', rom: 'yīnwèi wǒ hěn xǐhuan gēn rén dǎ jiāodao, yě xiǎng yòngshang wǒ de wàiyǔ. Érqiě, guì jiǔdiàn de kǒubēi fēicháng hǎo', nota: '贵 + empresa (贵公司, 贵酒店) es la forma respetuosa de referirse a la empresa del otro en una entrevista.' }
    },
    {
      quien: 'B',
      es: 'El puesto es por turnos, de mañana y de tarde, y hay que trabajar algunos fines de semana. ¿Le supone algún problema?',
      en: 'The job is shift work, mornings and afternoons, and you\'d have to work some weekends. Is that a problem for you?',
      fr: 'Le poste est en horaires décalés, le matin ou l\'après-midi, et il faut travailler certains week-ends. Est-ce que cela vous pose problème ?',
      it: 'Il lavoro è su turni, di mattina e di pomeriggio, e bisogna lavorare anche qualche fine settimana. Per lei è un problema?',
      de: 'Die Stelle ist im Schichtdienst, mit Früh- und Spätschicht, und Sie müssten auch an manchen Wochenenden arbeiten. Ist das ein Problem für Sie?',
      ja: { t: '勤務は早番と遅番のシフト制で、週末に働くこともあります。大丈夫ですか', lec: 'きんむははやばんとおそばんのシフトせいで、しゅうまつにはたらくこともあります。だいじょうぶですか', rom: 'kinmu wa hayaban to osoban no shifutosei de, shūmatsu ni hataraku koto mo arimasu. Daijōbu desu ka' },
      ko: { t: '오전, 오후 교대 근무이고 주말에 일할 때도 있어요. 괜찮으세요', rom: 'ojeon, ohu gyodae geunmuigo jumare ilhal ttaedo isseoyo. Gwaenchaneuseyo' },
      zh: { t: '这个职位要倒班，有早班和晚班，有时候周末也要上班。您觉得可以吗', rom: 'zhège zhíwèi yào dǎobān, yǒu zǎobān hé wǎnbān, yǒu shíhou zhōumò yě yào shàngbān. Nín juéde kěyǐ ma' }
    },
    {
      quien: 'A',
      es: 'No, ningún problema; en mi anterior trabajo también hacía turnos. ¿Cuándo empezaría?',
      en: 'No, not at all; I also worked shifts in my last job. When would I start?',
      fr: 'Non, aucun problème ; dans mon ancien poste, je travaillais aussi en horaires décalés. Je commencerais quand ?',
      it: 'No, nessun problema: anche nel lavoro precedente facevo i turni. Quando inizierei?',
      de: 'Nein, gar nicht. In meiner letzten Stelle habe ich auch im Schichtdienst gearbeitet. Wann würde ich anfangen?',
      ja: { t: 'はい、大丈夫です。前の職場でもシフト勤務でした。いつからの勤務になりますか', lec: 'はい、だいじょうぶです。まえのしょくばでもシフトきんむでした。いつからのきんむになりますか', rom: 'hai, daijōbu desu. Mae no shokuba demo shifuto kinmu deshita. Itsu kara no kinmu ni narimasu ka' },
      ko: { t: '네, 괜찮습니다. 전 직장에서도 교대 근무를 했습니다. 언제부터 일하게 되나요', rom: 'ne, gwaenchanseumnida. Jeon jikjangeseodo gyodae geunmureul haetseumnida. Eonjebuteo ilhage doenayo' },
      zh: { t: '没问题，我以前的工作也是倒班。请问什么时候开始上班', rom: 'méi wèntí, wǒ yǐqián de gōngzuò yě shì dǎobān. Qǐngwèn shénme shíhou kāishǐ shàngbān' }
    },
    {
      quien: 'B',
      es: 'A principios de marzo. Esta semana vemos a otros candidatos y le llamamos antes del viernes.',
      en: 'At the beginning of March. We\'re seeing other candidates this week, and we\'ll call you by Friday.',
      fr: 'Début mars. Nous recevons d\'autres candidats cette semaine et nous vous appelons avant vendredi.',
      it: 'All\'inizio di marzo. Questa settimana vediamo altri candidati e la chiamiamo entro venerdì.',
      de: 'Anfang März. Diese Woche sprechen wir noch mit anderen Bewerbern, und wir melden uns bis Freitag bei Ihnen.',
      ja: { t: '三月の初めからです。今週ほかの方の面接もありますので、金曜日までにご連絡します', lec: 'さんがつのはじめからです。こんしゅうほかのかたのめんせつもありますので、きんようびまでにごれんらくします', rom: 'sangatsu no hajime kara desu. Konshū hoka no kata no mensetsu mo arimasu node, kin\'yōbi made ni gorenraku shimasu' },
      ko: { t: '3월 초부터예요. 이번 주에 다른 지원자 면접도 있어서 금요일까지 연락드릴게요', rom: 'samwol chobuteoyeyo. Ibeon jue dareun jiwonja myeonjeopdo isseoseo geumyoilkkaji yeollakdeurilgeyo' },
      zh: { t: '三月初。这周我们还要面试其他人，星期五之前给您打电话', rom: 'sān yuè chū. Zhè zhōu wǒmen hái yào miànshì qítā rén, xīngqīwǔ zhīqián gěi nín dǎ diànhuà' }
    },
    {
      quien: 'A',
      es: 'Perfecto. Muchas gracias por su tiempo.',
      en: 'Great. Thank you very much for your time.',
      fr: 'Parfait. Merci beaucoup de m\'avoir reçu.',
      it: 'Perfetto. La ringrazio molto per il suo tempo.',
      de: 'Sehr gut. Vielen Dank für Ihre Zeit.',
      ja: { t: '承知しました。本日はありがとうございました', lec: 'しょうちしました。ほんじつはありがとうございました', rom: 'shōchi shimashita. Honjitsu wa arigatō gozaimashita', nota: 'Al terminar una entrevista se dice 本日はありがとうございました y se hace una reverencia antes de salir.' },
      ko: { t: '알겠습니다. 오늘 시간 내 주셔서 감사합니다', rom: 'algetseumnida. Oneul sigan nae jusyeoseo gamsahamnida' },
      zh: { t: '好的，谢谢您今天抽时间见我', rom: 'hǎo de, xièxie nín jīntiān chōu shíjiān jiàn wǒ' }
    }
  ]
});

LINGO.dialogo('planes-de-vacaciones', {
  grupo: 'Con la gente',
  nivel: 2,
  mcer: 'A2',
  titulo: 'Planes de vacaciones',
  resumen: 'Dos amigos cuentan sus planes para el verano, recuerdan un viaje y se dan consejos.',
  duracion: '3 min',
  turnos: [
    {
      quien: 'A',
      es: '¿Ya sabes qué vas a hacer en las vacaciones de verano?',
      en: 'Do you know what you\'re doing for your summer vacation yet?',
      fr: 'Tu sais déjà ce que tu fais pendant les vacances d\'été ?',
      it: 'Hai già deciso cosa fare per le vacanze estive?',
      de: 'Weißt du schon, was du im Sommerurlaub machst?',
      ja: { t: '夏休み、もう何するか決めた', lec: 'なつやすみ、もうなにするかきめた', rom: 'natsuyasumi, mō nani suru ka kimeta', nota: 'Entre amigos, forma llana en todo el diálogo.' },
      ko: { t: '여름휴가 때 뭐 할지 정했어요', rom: 'yeoreumhyuga ttae mwo halji jeonghaesseoyo' },
      zh: { t: '夏天放假你有什么打算', rom: 'xiàtiān fàngjià nǐ yǒu shénme dǎsuàn' }
    },
    {
      quien: 'B', rol: 'Un amigo',
      es: 'Sí, voy a ir a Portugal con mi novia. Vamos a alquilar un coche y recorrer la costa.',
      en: 'Yeah, I\'m going to Portugal with my girlfriend. We\'re going to rent a car and drive along the coast.',
      fr: 'Oui, je pars au Portugal avec ma copine. On va louer une voiture et faire toute la côte.',
      it: 'Sì, vado in Portogallo con la mia ragazza. Noleggiamo una macchina e giriamo la costa.',
      de: 'Ja, ich fahre mit meiner Freundin nach Portugal. Wir mieten ein Auto und fahren die Küste entlang.',
      ja: { t: 'うん、彼女とポルトガルに行くんだ。車を借りて、海沿いを回るつもり', lec: 'うん、かのじょとポルトガルにいくんだ。くるまをかりて、うみぞいをまわるつもり', rom: 'un, kanojo to Porutogaru ni iku n da. Kuruma o karite, umizoi o mawaru tsumori' },
      ko: { t: '네, 여자 친구랑 포르투갈에 가요. 차를 빌려서 해안을 따라 여행할 거예요', rom: 'ne, yeoja chingurang Poreutugare gayo. Chareul billyeoseo haeaneul ttara yeohaenghal geoyeyo' },
      zh: { t: '我要跟女朋友去葡萄牙。我们打算租辆车，沿着海边玩一圈', rom: 'wǒ yào gēn nǚpéngyou qù Pútáoyá. Wǒmen dǎsuàn zū liàng chē, yánzhe hǎibiān wán yì quān' }
    },
    {
      quien: 'A',
      es: '¡Qué buena idea! Yo estuve allí hace dos años y me encantó. Se come muy bien y no es caro.',
      en: 'Great idea! I went there two years ago and loved it. The food is amazing, and it\'s not expensive.',
      fr: 'Bonne idée ! J\'y suis allé il y a deux ans et j\'ai adoré. On y mange super bien et ce n\'est pas cher.',
      it: 'Che bella idea! Io ci sono stato due anni fa e mi è piaciuto tantissimo. Si mangia benissimo e non è caro.',
      de: 'Gute Idee! Ich war vor zwei Jahren dort, und es hat mir total gefallen. Das Essen ist super, und es ist nicht teuer.',
      ja: { t: 'いいね！二年前に行ったけど、すごくよかったよ。料理がおいしいし、物価も安いし', lec: 'いいね！にねんまえにいったけど、すごくよかったよ。りょうりがおいしいし、ぶっかもやすいし', rom: 'ii ne! Ninen mae ni itta kedo, sugoku yokatta yo. Ryōri ga oishii shi, bukka mo yasui shi' },
      ko: { t: '좋은 생각이에요! 저는 이 년 전에 가 봤는데 정말 좋았어요. 음식도 맛있고 물가도 싸요', rom: 'joeun saenggagieyo! Jeoneun i nyeon jeone ga bwanneunde jeongmal joasseoyo. Eumsikdo masitgo mulgado ssayo' },
      zh: { t: '好主意！我两年前去过，特别喜欢。菜很好吃，而且不贵', rom: 'hǎo zhǔyi! Wǒ liǎng nián qián qù guo, tèbié xǐhuan. Cài hěn hǎochī, érqiě bú guì' }
    },
    {
      quien: 'B',
      es: '¿Y tú? ¿Tienes algún plan?',
      en: 'What about you? Got any plans?',
      fr: 'Et toi ? Tu as des projets ?',
      it: 'E tu? Hai qualche programma?',
      de: 'Und du? Hast du schon Pläne?',
      ja: { t: 'カルロスは？何か予定ある', lec: 'カルロスは？なにかよていある', rom: 'Karurosu wa? Nanika yotei aru' },
      ko: { t: '카를로스 씨는요? 무슨 계획 있어요', rom: 'Kareulloseu ssineunyo? Museun gyehoek isseoyo' },
      zh: { t: '你呢？有什么计划吗', rom: 'nǐ ne? Yǒu shénme jìhuà ma' }
    },
    {
      quien: 'A',
      es: 'Todavía no lo sé. Me gustaría ir a Islandia, pero los vuelos están carísimos.',
      en: 'I don\'t know yet. I\'d like to go to Iceland, but the flights are really expensive.',
      fr: 'Je ne sais pas encore. J\'aimerais aller en Islande, mais les vols sont hors de prix.',
      it: 'Non lo so ancora. Mi piacerebbe andare in Islanda, ma i voli sono carissimi.',
      de: 'Ich weiß es noch nicht. Ich würde gern nach Island fliegen, aber die Flüge sind wahnsinnig teuer.',
      ja: { t: 'まだ決めてない。アイスランドに行きたいけど、飛行機代がすごく高くて', lec: 'まだきめてない。アイスランドにいきたいけど、ひこうきだいがすごくたかくて', rom: 'mada kimetenai. Aisurando ni ikitai kedo, hikōkidai ga sugoku takakute' },
      ko: { t: '아직 몰라요. 아이슬란드에 가고 싶은데 비행기 표가 너무 비싸요', rom: 'ajik mollayo. Aiseullandeue gago sipeunde bihaenggi pyoga neomu bissayo' },
      zh: { t: '还没定。我想去冰岛，可是机票太贵了', rom: 'hái méi dìng. Wǒ xiǎng qù Bīngdǎo, kěshì jīpiào tài guì le' }
    },
    {
      quien: 'B',
      es: 'Pues yo, en tu lugar, iría en septiembre: es más barato y hay menos turistas.',
      en: 'Well, if I were you, I\'d go in September: it\'s cheaper and there are fewer tourists.',
      fr: 'Moi, à ta place, j\'irais en septembre : c\'est moins cher et il y a moins de touristes.',
      it: 'Io, al posto tuo, ci andrei a settembre: costa meno e ci sono meno turisti.',
      de: 'Also, ich an deiner Stelle würde im September fliegen: Da ist es billiger, und es gibt weniger Touristen.',
      ja: { t: '僕だったら、九月に行くかな。安いし、観光客も少ないし', lec: 'ぼくだったら、くがつにいくかな。やすいし、かんこうきゃくもすくないし', rom: 'boku dattara, kugatsu ni iku ka na. Yasui shi, kankōkyaku mo sukunai shi' },
      ko: { t: '저라면 9월에 갈 것 같아요. 더 싸고 관광객도 적어요', rom: 'jeoramyeon guwore gal geot gatayo. Deo ssago gwangwanggaekdo jeogeoyo' },
      zh: { t: '要是我，我就九月去，又便宜，游客又少', rom: 'yàoshi wǒ, wǒ jiù jiǔ yuè qù, yòu piányi, yóukè yòu shǎo' }
    },
    {
      quien: 'A',
      es: 'Tienes razón. Además, en septiembre a lo mejor puedo ver auroras boreales.',
      en: 'You\'re right. Plus, in September I might be able to see the northern lights.',
      fr: 'Tu as raison. En plus, en septembre, je pourrai peut-être voir des aurores boréales.',
      it: 'Hai ragione. E poi a settembre forse riesco a vedere l\'aurora boreale.',
      de: 'Stimmt. Außerdem kann ich im September vielleicht Polarlichter sehen.',
      ja: { t: 'たしかに。それに、九月ならオーロラが見られるかもしれないし', lec: 'たしかに。それに、くがつならオーロラがみられるかもしれないし', rom: 'tashika ni. Sore ni, kugatsu nara ōrora ga mirareru kamo shirenai shi' },
      ko: { t: '맞아요. 그리고 9월에는 오로라를 볼 수 있을지도 몰라요', rom: 'majayo. Geurigo guworeneun ororareul bol su isseuljido mollayo' },
      zh: { t: '有道理。而且九月说不定还能看到极光', rom: 'yǒu dàolǐ. Érqiě jiǔ yuè shuōbudìng hái néng kàndào jíguāng' }
    },
    {
      quien: 'B',
      es: '¡Claro! Y si vas, tienes que probar las aguas termales. Dicen que son increíbles.',
      en: 'Exactly! And if you go, you have to try the hot springs. People say they\'re amazing.',
      fr: 'Exactement ! Et si tu y vas, il faut que tu essaies les sources chaudes. Il paraît que c\'est incroyable.',
      it: 'Esatto! E se ci vai, devi provare le terme. Dicono che siano incredibili.',
      de: 'Genau! Und wenn du hinfliegst, musst du unbedingt in die heißen Quellen. Die sollen unglaublich sein.',
      ja: { t: 'そうそう！行くなら温泉にも入ってみて。すごくいいらしいよ', lec: 'そうそう！いくならおんせんにもはいってみて。すごくいいらしいよ', rom: 'sō sō! Iku nara onsen ni mo haitte mite. Sugoku ii rashii yo' },
      ko: { t: '그렇죠! 가면 온천도 꼭 가 봐요. 정말 좋대요', rom: 'geureochyo! Gamyeon oncheondo kkok ga bwayo. Jeongmal jotaeyo' },
      zh: { t: '对啊！要是去的话，一定要去泡温泉，听说特别棒', rom: 'duì a! Yàoshi qù dehuà, yídìng yào qù pào wēnquán, tīngshuō tèbié bàng' }
    },
    {
      quien: 'A',
      es: 'Pues decidido: esta noche miro vuelos. ¡Ya te contaré!',
      en: 'Then it\'s decided: I\'ll look at flights tonight. I\'ll keep you posted!',
      fr: 'Alors c\'est décidé : ce soir, je regarde les vols. Je te tiens au courant !',
      it: 'Allora è deciso: stasera guardo i voli. Ti faccio sapere!',
      de: 'Dann ist es beschlossen: Heute Abend schaue ich nach Flügen. Ich halte dich auf dem Laufenden!',
      ja: { t: 'よし、決めた。今晩、飛行機を調べてみる。また話すね', lec: 'よし、きめた。こんばん、ひこうきをしらべてみる。またはなすね', rom: 'yoshi, kimeta. Konban, hikōki o shirabete miru. Mata hanasu ne' },
      ko: { t: '그럼 결정했어요. 오늘 밤에 비행기 표 찾아볼게요. 나중에 얘기해 줄게요', rom: 'geureom gyeoljeonghaesseoyo. Oneul bame bihaenggi pyo chajabolgeyo. Najunge yaegihae julgeyo' },
      zh: { t: '那就这么定了，今晚我就查机票。到时候告诉你', rom: 'nà jiù zhème dìng le, jīnwǎn wǒ jiù chá jīpiào. Dào shíhou gàosu nǐ' }
    },
    {
      quien: 'B',
      es: '¡Genial! Y si te vas, mándame fotos.',
      en: 'Awesome! And if you go, send me pictures.',
      fr: 'Génial ! Et si tu pars, envoie-moi des photos.',
      it: 'Grande! E se parti, mandami le foto.',
      de: 'Super! Und wenn du fliegst, schick mir Fotos.',
      ja: { t: 'いいね！行ったら写真送ってね', lec: 'いいね！いったらしゃしんおくってね', rom: 'ii ne! Ittara shashin okutte ne' },
      ko: { t: '좋아요! 가면 사진 보내 줘요', rom: 'joayo! Gamyeon sajin bonae jwoyo' },
      zh: { t: '太好了！去了记得给我发照片', rom: 'tài hǎo le! Qù le jìde gěi wǒ fā zhàopiàn' }
    }
  ]
});
