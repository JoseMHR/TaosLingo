/* Estructuras · Mucho, poco, demasiado (A2) */
LINGO.tema('cuantificadores', {
  claves: {
    es: 'Ante adjetivo, mucho pasa a muy: muy caro (✗ mucho caro). Demasiado y bastante no cambian: demasiado caro, bastante caro.',
    en: 'Much y many suenan formales en frases afirmativas: lo natural es a lot of. Y «demasiado» ante adjetivo es too, no too much.',
    fr: 'Beaucoup de, trop de, peu de, assez de: siempre de y sin artículo (beaucoup de livres, ✗ beaucoup des livres).',
    it: 'Molto, troppo y poco concuerdan con el sustantivo (molte persone), pero no con el adjetivo (molto belle).',
    de: 'Viel/viele y wenig/wenige según el sustantivo; «ningún» es kein y «todos los días», jeden Tag.',
    ja: 'Muchos cuantificadores van junto al verbo, no al sustantivo: 本をたくさん読みます. Y あまり y 全然 piden el verbo en negativo (salvo el coloquial 全然大丈夫, «está totalmente bien»).',
    ko: 'Lo natural es «X es mucho» con verbo: 사람이 많아요 (hay mucha gente). 별로 y 전혀 piden negativo.',
    zh: '都 es casi obligatorio con «todos» y detrás de 每: 我们都去, 他每天都来. Y 太 casi siempre cierra con 了: 太贵了.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'mucho-muchos', tipo: 'regla', nivel: 1, sentido: 'mucho tiempo, muchos libros: mucho con sustantivos',
      ver: ['mucho'],
      es: { t: 'mucho/mucha/muchos/muchas + sustantivo', nota: 'Concuerda como un adjetivo (muchas personas); con verbo, invariable (trabajo mucho); ante adjetivo, muy.' },
      en: { t: 'a lot of · much + incontable · many + contable', nota: 'En afirmativas, a lot of (a lot of time, a lot of books). Much y many, sobre todo en negativas y preguntas: not much time, how many?' },
      fr: { t: 'beaucoup de + sustantivo', nota: 'Invariable y con de sin artículo: beaucoup de livres, beaucoup de temps. Ante adjetivo, très.' },
      it: { t: 'molto/molta/molti/molte + sustantivo', nota: 'Concuerda como en español: molti libri, molta gente. Ante adjetivo es invariable: molto belli.' },
      de: { t: 'viel + singular · viele + plural', nota: 'Viel Zeit, viel Geld; viele Bücher, viele Leute. Ante adjetivo, sehr (sehr gut), nunca viel.' },
      ja: { t: 'たくさん + verbo · 多い', lec: 'たくさん + verbo · おおい', rom: 'takusan + ~ · ōi', nota: 'たくさん suele ir pegado al verbo: 本をたくさん読みます. «Hay mucha gente»: 人が多いです (多い, «ser numeroso»). Ante sustantivo, 多くの人, nunca ✗ 多い人.' },
      ko: { t: '많이 + verbo · 많다', rom: 'mani + ~ · manta', nota: 'Ante sustantivo, 많은 (많은 사람), pero lo natural es con verbo: 사람이 많아요 (hay mucha gente).' },
      zh: { t: '很多 + sustantivo · verbo + 很多', rom: 'hěn duō + ~ · ~ + hěn duō', nota: 'Ante sustantivo, 很多 (很多人); 多 solo no vale (✗ 多人). También como predicado: 人很多 (hay mucha gente).' },
      ejemplos: [
        {
          es: 'Hay mucha gente', en: 'There are a lot of people', fr: 'Il y a beaucoup de monde', it: 'C\'è molta gente', de: 'Hier sind viele Leute',
          ja: { t: '人が多いです', lec: 'ひとがおおいです', rom: 'hito ga ōi desu' },
          ko: { t: '사람이 많아요', rom: 'sarami manayo' },
          zh: { t: '人很多', rom: 'rén hěn duō' }
        },
        {
          es: 'No tengo mucho tiempo', en: 'I don\'t have much time', fr: 'Je n\'ai pas beaucoup de temps', it: 'Non ho molto tempo', de: 'Ich habe nicht viel Zeit',
          ja: { t: 'あまり時間がありません', lec: 'あまりじかんがありません', rom: 'amari jikan ga arimasen' },
          ko: { t: '시간이 별로 없어요', rom: 'sigani byeollo eopseoyo' },
          zh: { t: '我时间不多', rom: 'wǒ shíjiān bù duō' }
        }
      ]
    },
    {
      id: 'demasiado-cantidad', tipo: 'regla', nivel: 1, sentido: 'demasiado caro, demasiada gente: pasarse de la cuenta',
      ver: ['demasiado'],
      es: { t: 'demasiado + adjetivo · demasiado/a/os/as + sustantivo', nota: 'Ante adjetivo, invariable (demasiado caras); ante sustantivo, concuerda (demasiada gente).' },
      en: { t: 'too + adjetivo · too much/too many + sustantivo', nota: 'Too expensive (✗ too much expensive). Too much con incontables, too many con contables.' },
      fr: { t: 'trop + adjetivo · trop de + sustantivo', nota: 'Invariable: trop cher, trop de monde.' },
      it: { t: 'troppo + adjetivo · troppo/a/i/e + sustantivo', nota: 'Como en español: troppo caro, troppa gente, troppi turisti.' },
      de: { t: 'zu + adjetivo · zu viel/zu viele + sustantivo', nota: 'Zu teuer (✗ zu viel teuer); zu viel Arbeit, zu viele Leute.' },
      ja: { t: 'adjetivo/verbo + すぎる', rom: '~ + sugiru', nota: 'Se pega a la raíz: 高い → 高すぎる (demasiado caro), 食べる → 食べすぎる (comer demasiado).' },
      ko: { t: '너무 + adjetivo/verbo', rom: 'neomu + ~', nota: 'Hablando, 너무 también es «muy» con cosas buenas (너무 좋아요): el exceso lo da el contexto.' },
      zh: { t: '太 + adjetivo + 了', rom: 'tài + ~ + le', nota: 'El 了 final casi no falta: 太贵了. Ojo: 太好了 es «¡genial!», sin exceso.' },
      ejemplos: [
        {
          es: 'Este hotel es demasiado caro', en: 'This hotel is too expensive', fr: 'Cet hôtel est trop cher', it: 'Questo hotel è troppo caro', de: 'Dieses Hotel ist zu teuer',
          ja: { t: 'このホテルは高すぎます', lec: 'このホテルはたかすぎます', rom: 'kono hoteru wa takasugimasu' },
          ko: { t: '이 호텔은 너무 비싸요', rom: 'i hoteleun neomu bissayo' },
          zh: { t: '这家酒店太贵了', rom: 'zhè jiā jiǔdiàn tài guì le' }
        },
        {
          es: 'Hay demasiada gente', en: 'There are too many people', fr: 'Il y a trop de monde', it: 'C\'è troppa gente', de: 'Hier sind zu viele Leute',
          ja: { t: '人が多すぎます', lec: 'ひとがおおすぎます', rom: 'hito ga ōsugimasu' },
          ko: { t: '사람이 너무 많아요', rom: 'sarami neomu manayo' },
          zh: { t: '人太多了', rom: 'rén tài duō le' }
        }
      ]
    },
    {
      id: 'poco-un-poco', tipo: 'regla', nivel: 1, sentido: 'poco frente a un poco: casi nada o algo',
      ver: ['poco'],
      nota: '«Poco» es negativo (casi nada) y «un poco», positivo (algo). Japonés y coreano dicen «poco» con un verbo en negativo: «no mucho».',
      es: { t: 'poco (casi nada) · un poco (algo)', nota: 'Hablo poco inglés ≠ hablo un poco de inglés. Poco concuerda (pocas personas); un poco, no.' },
      en: { t: 'little/few · a little/a few', nota: 'Little y a little con incontables; few y a few con contables. Hablando, «poco» suele ser not much / not many: I don\'t sleep much.' },
      fr: { t: 'peu de · un peu de', nota: 'Peu de temps (poco), un peu de temps (un poco). Invariables.' },
      it: { t: 'poco/poca/pochi/poche · un po\' di', nota: 'Poco concuerda (poche persone); un po\' (con apóstrofo) es invariable: un po\' di pane.' },
      de: { t: 'wenig(e) · ein bisschen · ein paar', nota: 'Wenig Zeit (poco), ein bisschen Zeit (un poco); con plurales, wenige (pocos) frente a ein paar (unos cuantos): ein paar Tage.' },
      ja: { t: 'あまり + negativo · 少し', lec: 'あまり + negativo · すこし', rom: 'amari + ~ · sukoshi', nota: '«Poco» se dice en negativo: あまり寝ていません (duermo poco). 少し o ちょっと = un poco. Nada en absoluto: 全然 + negativo (全然わかりません).' },
      ko: { t: '별로 + negativo · 조금', rom: 'byeollo + ~ · jogeum', nota: '«Poco» se dice en negativo: 별로 안 먹어요 (como poco). 조금 o 좀 = un poco. Nada en absoluto: 전혀 + negativo.' },
      zh: { t: '很少 / 不太 · 一点儿 / 有点儿', rom: 'hěn shǎo / bú tài · yìdiǎnr / yǒudiǎnr', nota: '很少 = poco o casi nunca (我很少喝酒). Un poco: 一点儿 detrás del verbo (说一点儿中文), 有点儿 delante de un adjetivo (有点儿贵).' },
      ejemplos: [
        {
          es: 'Hablo un poco de japonés', en: 'I speak a little Japanese', fr: 'Je parle un peu japonais', it: 'Parlo un po\' di giapponese', de: 'Ich spreche ein bisschen Japanisch',
          ja: { t: '日本語が少し話せます', lec: 'にほんごがすこしはなせます', rom: 'nihongo ga sukoshi hanasemasu' },
          ko: { t: '일본어를 조금 할 수 있어요', rom: 'ilboneoreul jogeum hal su isseoyo' },
          zh: { t: '我会说一点儿日语', rom: 'wǒ huì shuō yìdiǎnr Rìyǔ' }
        },
        {
          es: 'Duermo poco', en: { t: 'I don\'t sleep much', nota: 'I sleep little suena escrito.' }, fr: 'Je dors peu', it: 'Dormo poco', de: 'Ich schlafe wenig',
          ja: { t: 'あまり寝ていません', lec: 'あまりねていません', rom: 'amari nete imasen' },
          ko: { t: '잠을 별로 안 자요', rom: 'jameul byeollo an jayo' },
          zh: { t: '我睡得很少', rom: 'wǒ shuì de hěn shǎo' }
        }
      ]
    },
    {
      id: 'bastante-suficiente', tipo: 'regla', nivel: 2, sentido: 'bastante dinero, bastante caro: suficiente o considerablemente',
      ver: ['bastante'],
      nota: 'El español mezcla dos ideas en «bastante»: suficiente y «más bien mucho». Inglés, alemán y las lenguas asiáticas las separan.',
      es: { t: 'bastante(s) + sustantivo · bastante + adjetivo', nota: 'Bastante dinero (suficiente), bastante caro (considerablemente). Con plurales, bastantes: bastantes personas.' },
      en: { t: 'enough · quite / pretty', nota: 'Enough va delante del sustantivo (enough money) y detrás del adjetivo (big enough). «Bastante caro»: quite o pretty expensive.' },
      fr: { t: 'assez de + sustantivo · assez + adjetivo', nota: 'Los dos sentidos, como en español: assez d\'argent, assez cher.' },
      it: { t: 'abbastanza', nota: 'Los dos sentidos e invariable: abbastanza soldi, abbastanza caro.' },
      de: { t: 'genug · ziemlich', nota: 'Genug = suficiente (genug Geld; detrás del adjetivo: groß genug). Ziemlich = bastante: ziemlich teuer.' },
      ja: { t: '十分 · けっこう / かなり', lec: 'じゅうぶん · けっこう / かなり', rom: 'jūbun · kekkō / kanari', nota: '十分 = suficiente; «no hay bastante», 足りません. Bastante caro: けっこう高い, かなり高い (más fuerte).' },
      ko: { t: '충분히 · 꽤', rom: 'chungbunhi · kkwae', nota: '충분해요 = es suficiente; «no hay bastante», 부족해요. Bastante caro: 꽤 비싸요.' },
      zh: { t: '够 · 挺…的 / 比较', rom: 'gòu · tǐng … de / bǐjiào', nota: '够 = suficiente y va detrás (钱够了). Bastante caro: 挺贵的 o 比较贵.' },
      ejemplos: [
        {
          es: 'No tengo bastante dinero', en: 'I don\'t have enough money', fr: 'Je n\'ai pas assez d\'argent', it: 'Non ho abbastanza soldi', de: 'Ich habe nicht genug Geld',
          ja: { t: 'お金が足りません', lec: 'おかねがたりません', rom: 'okane ga tarimasen' },
          ko: { t: '돈이 부족해요', rom: 'doni bujokaeyo' },
          zh: { t: '我的钱不够', rom: 'wǒ de qián bú gòu' }
        },
        {
          es: 'Es bastante caro', en: 'It\'s pretty expensive', fr: 'C\'est assez cher', it: 'È abbastanza caro', de: 'Das ist ziemlich teuer',
          ja: { t: 'けっこう高いです', lec: 'けっこうたかいです', rom: 'kekkō takai desu' },
          ko: { t: '꽤 비싸요', rom: 'kkwae bissayo' },
          zh: { t: '挺贵的', rom: 'tǐng guì de' }
        }
      ]
    },
    {
      id: 'algunos-ninguno', tipo: 'regla', nivel: 2, sentido: 'algunas preguntas, ninguna pregunta',
      ver: ['nada-nadie-nunca'],
      es: { t: 'algún/alguna/algunos/algunas · ningún/ninguna + singular', nota: 'Ningún va en singular (ninguna pregunta) y, detrás del verbo, con «no» delante: no tengo ninguna pregunta.' },
      en: { t: 'some · any · no', nota: 'Some en afirmativas; any en negativas y preguntas: I don\'t have any questions = I have no questions. ✗ I don\'t have no questions.' },
      fr: { t: 'quelques · ne… aucun(e)', nota: 'Aucun sustituye a pas: je n\'ai aucune question. Para «algunos» también vale des: j\'ai des questions.' },
      it: { t: 'alcuni/alcune · qualche + singular · non… nessun(o)', nota: 'Trampa: qualche va con singular aunque signifique «algunos»: qualche domanda. Nessuno, como ninguno: non ho nessuna domanda.' },
      de: { t: 'einige / ein paar · kein(e)', nota: 'Kein niega el sustantivo y se declina como ein: kein Problem, keine Fragen (nicht eine Frage es «ni una sola»). Ein paar es lo más hablado para «algunos».' },
      ja: { t: 'いくつか · 一つも / 何も + negativo', lec: 'いくつか · ひとつも / なにも + negativo', rom: 'ikutsuka · hitotsu mo / nani mo + ~', nota: '«Ningún» no tiene palabra: «ni uno» o «nada» + verbo negativo. Con personas, 誰も (だれも).' },
      ko: { t: '몇 + contador · 하나도 / 아무 ~도 + negativo', rom: 'myeot + ~ · hanado / amu ~do + ~', nota: '몇 sin pregunta = unos cuantos: 몇 개. «Ningún»: 하나도 o 아무 + sustantivo + 도 + negativo (아무 문제도 없어요).' },
      zh: { t: '一些 / 几个 · 没有 + sustantivo', rom: 'yìxiē / jǐ ge · méiyǒu + ~', nota: '几 sin pregunta = unos cuantos. «Ningún» no tiene palabra propia: 没有问题; para insistir, 一个…都没有 (ni uno).' },
      ejemplos: [
        {
          es: 'Tengo algunas preguntas', en: 'I have some questions', fr: 'J\'ai quelques questions', it: { t: 'Ho alcune domande', alt: [{ t: 'Ho qualche domanda', nota: 'Con singular: muy frecuente.' }] }, de: 'Ich habe ein paar Fragen',
          ja: { t: 'いくつか質問があります', lec: 'いくつかしつもんがあります', rom: 'ikutsuka shitsumon ga arimasu' },
          ko: { t: '질문이 몇 개 있어요', rom: 'jilmuni myeot gae isseoyo' },
          zh: { t: '我有几个问题', rom: 'wǒ yǒu jǐ ge wèntí' }
        },
        {
          es: 'No tengo ninguna pregunta', en: 'I don\'t have any questions', fr: 'Je n\'ai aucune question', it: 'Non ho nessuna domanda', de: 'Ich habe keine Fragen',
          ja: { t: '質問は何もありません', lec: 'しつもんはなにもありません', rom: 'shitsumon wa nani mo arimasen' },
          ko: { t: '질문은 하나도 없어요', rom: 'jilmuneun hanado eopseoyo' },
          zh: { t: '我没有什么问题', rom: 'wǒ méiyǒu shénme wèntí', nota: 'Aquí 什么 no pregunta: significa «ningún».' }
        }
      ]
    },
    {
      id: 'todos-cada', tipo: 'regla', nivel: 2, sentido: 'todos, todos los días, todo el día',
      ver: ['todo'],
      es: { t: 'todo/a/os/as + el/la/los/las + sustantivo', nota: 'Con artículo detrás: todos los días, toda la noche (✗ todos días). Todos los días (cada día) ≠ todo el día (el día entero).' },
      en: { t: 'all · every + singular · everyone', nota: 'Every + singular: every day (todos los días) ≠ all day (todo el día). «Todos» de personas: everyone, everybody.' },
      fr: { t: 'tout le / toute la / tous les / toutes les', nota: 'Como en español: tous les jours, toute la nuit. Tous se pronuncia /tu/ ante sustantivo y /tus/ solo: ils sont tous là.' },
      it: { t: 'tutto il / tutta la / tutti i / tutte le', nota: 'Como en español: tutti i giorni, tutta la notte. «Todo el mundo» = tutti.' },
      de: { t: 'alle + plural · jeden Tag · den ganzen Tag', nota: '«Todos los días» se dice jeden Tag (cada día); «todo el día», den ganzen Tag; alle con plurales: alle Kinder.' },
      ja: { t: 'みんな · 全部 · 毎日', lec: 'みんな · ぜんぶ · まいにち', rom: 'minna · zenbu · mainichi', nota: '«Todos los X» suele ser 毎 + X: 毎日, 毎週. Personas: みんな (cortés: 皆さん). «Todo el día»: 一日中.' },
      ko: { t: '다 · 모두 · 매일', rom: 'da · modu · maeil', nota: '다 y 모두 van delante del verbo: 다 먹었어요 (me lo he comido todo). «Todos los X»: 매 + X (매일, 매주). «Todo el día»: 하루 종일.' },
      zh: { t: '都 delante del verbo · 每…都', rom: 'dōu · měi… dōu', nota: '«Todos» pide 都 delante del verbo: 我们都去 (vamos todos). 每 también lo pide: 我每天都去. «Todo el día»: 一整天.' },
      ejemplos: [
        {
          es: 'Vamos todos', en: 'We\'re all going', fr: 'On y va tous ensemble', it: 'Andiamo tutti', de: 'Wir gehen alle',
          ja: { t: 'みんなで行きます', lec: 'みんなでいきます', rom: 'minna de ikimasu', lit: 'vamos con todos' },
          ko: { t: '다 같이 가요', rom: 'da gachi gayo', lit: 'todos juntos vamos' },
          zh: { t: '我们都去', rom: 'wǒmen dōu qù' }
        },
        {
          es: 'Voy al gimnasio todos los días', en: 'I go to the gym every day', fr: 'Je vais à la salle de sport tous les jours', it: 'Vado in palestra tutti i giorni', de: 'Ich gehe jeden Tag ins Fitnessstudio',
          ja: { t: '毎日ジムに行きます', lec: 'まいにちジムにいきます', rom: 'mainichi jimu ni ikimasu' },
          ko: { t: '매일 헬스장에 가요', rom: 'maeil helseujange gayo' },
          zh: { t: '我每天都去健身房', rom: 'wǒ měitiān dōu qù jiànshēnfáng' }
        }
      ]
    },
    { ref: 'nada-nadie-nunca' }
  ]
});
