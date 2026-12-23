/* Estructuras · Poder y necesitar */
LINGO.tema('poder-necesitar', {
  claves: {
    de: 'El modal va en segunda posición y el infinitivo al final: Kann ich hier mit Karte zahlen?',
    ja: 'Pedir permiso, prohibir y obligar se construyen cambiando el verbo: -てもいい, -てはいけない, -ないといけない.',
    ko: 'Las ideas de permiso y obligación van pegadas al final verbal: -아/어도 돼요, -면 안 돼요, -아/어야 해요.',
    zh: 'No hay conjugación: se ponen delante auxiliares como 可以 (poder), 需要 (necesitar) y 得 (tener que).'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'puedo-pedir-permiso', tipo: 'patron', nivel: 1, sentido: 'pedir permiso para hacer algo',
      es: '¿Puedo ___?',
      en: { t: 'Can I ___?', alt: [{ t: 'May I ___?', reg: 'cortes', nota: 'Más formal; en la calle Can I es lo normal.' }] },
      fr: 'Est-ce que je peux ___ ?',
      it: 'Posso ___?',
      de: { t: 'Kann ich ___?', nota: 'El infinitivo va al final: Kann ich hier mit Karte zahlen?' },
      ja: { t: '___てもいいですか', rom: '___ te mo ii desu ka', nota: 'El hueco es la base a la que se pega -て; la combinación cambia según el verbo: 食べ → 食べて, 払 → 払って.' },
      ko: { t: '___아/어도 돼요?', rom: '___ a/eodo dwaeyo?', nota: 'El hueco es la base verbal; se elige 아 o 어 según la vocal. Ejemplos: 가도, 먹어도, 해도.' },
      zh: { t: '我可以___吗？', rom: 'wǒ kěyǐ ___ ma?' },
      ejemplos: [
        {
          es: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?', fr: 'Est-ce que je peux payer par carte ?', it: 'Posso pagare con la carta?', de: 'Kann ich hier mit Karte zahlen?',
          ja: { t: 'カードで払ってもいいですか', lec: 'カードではらってもいいですか', rom: 'kādo de haratte mo ii desu ka' }, ko: { t: '카드로 결제해도 돼요?', rom: 'kadeuro gyeoljehaedo dwaeyo?' }, zh: { t: '我可以刷卡吗？', rom: 'wǒ kěyǐ shuākǎ ma?' }
        },
        {
          es: '¿Puedo usar el baño?', en: 'Can I use the bathroom?', fr: 'Est-ce que je peux utiliser les toilettes ?', it: 'Posso usare il bagno?', de: 'Kann ich hier die Toilette benutzen?',
          ja: { t: 'トイレを使ってもいいですか', lec: 'トイレをつかってもいいですか', rom: 'toire o tsukatte mo ii desu ka' }, ko: { t: '화장실을 이용해도 돼요?', rom: 'hwajangsireul iyonghaedo dwaeyo?' }, zh: { t: '我可以用一下洗手间吗？', rom: 'wǒ kěyǐ yòng yíxià xǐshǒujiān ma?' }
        }
      ]
    },
    {
      id: 'necesito-algo', tipo: 'patron', nivel: 1, sentido: 'necesitar una cosa o una persona',
      nota: 'En francés e italiano la preposición se fusiona con el artículo; en japonés, coreano y chino a menudo se reformula con un verbo (ver, usar, tomar).',
      es: 'Necesito ___',
      en: 'I need ___',
      fr: { t: "J'ai besoin de ___", nota: 'de cambia: d\'un, du, de la, de l\'.' },
      it: { t: 'Ho bisogno di ___', nota: 'di cambia: di un, del, della, dell\'.' },
      de: 'Ich brauche ___',
      ja: { t: '___が必要です', lec: '___がひつようです', rom: '___ ga hitsuyō desu', nota: 'Correcto, pero algo formal; en situaciones concretas se suele decir lo que quieres hacer.' },
      ko: { t: '___이/가 필요해요', rom: '___ i/ga piryohaeyo', nota: 'Como en japonés, suena más natural decir la acción necesaria si hay una.' },
      zh: { t: '我需要___', rom: 'wǒ xūyào ___' },
      ejemplos: [
        {
          es: 'Necesito un médico', en: 'I need a doctor', fr: "J'ai besoin d'un médecin", it: 'Ho bisogno di un medico', de: 'Ich brauche einen Arzt',
          ja: { t: '医者に診てもらいたいです', lec: 'いしゃにみてもらいたいです', rom: 'isha ni mite moraitai desu', nota: 'Natural para "necesito que me vea un médico".' }, ko: { t: '의사를 만나야 해요', rom: 'uisareul mannaya haeyo', lit: 'tengo que ver a un médico' }, zh: { t: '我需要看医生', rom: 'wǒ xūyào kàn yīshēng', lit: 'necesito ver médico' }
        },
        {
          es: 'Necesito agua', en: 'I need water', fr: "J'ai besoin d'eau", it: "Ho bisogno d'acqua", de: 'Ich brauche Wasser',
          ja: { t: '水が必要です', lec: 'みずがひつようです', rom: 'mizu ga hitsuyō desu' }, ko: { t: '물이 필요해요', rom: 'muri piryohaeyo' }, zh: { t: '我需要水', rom: 'wǒ xūyào shuǐ' }
        }
      ]
    },
    {
      id: 'necesito-verbo', tipo: 'patron', nivel: 2, sentido: 'necesitar hacer algo',
      es: 'Necesito ___',
      en: 'I need to ___',
      fr: "J'ai besoin de ___",
      it: 'Ho bisogno di ___',
      de: { t: 'Ich muss ___', nota: 'Para "tener necesidad de hacer" el alemán usa normalmente müssen, no brauchen en afirmativo.' },
      ja: { t: '___必要があります', lec: '___ひつようがあります', rom: '___ hitsuyō ga arimasu', nota: 'El hueco va en forma de diccionario. En conversación es más natural la alternativa.', alt: [{ t: '___ないといけません', rom: '___ nai to ikemasen', nota: 'Forma hablada de obligación/necesidad.' }] },
      ko: { t: '___아/어야 해요', rom: '___ a/eoya haeyo', nota: 'La base verbal toma 아야 o 어야; hablando se funde: 자야, 가야, 해야.' },
      zh: { t: '我需要___', rom: 'wǒ xūyào ___' },
      ejemplos: [
        {
          es: 'Necesito dormir', en: 'I need to sleep', fr: "J'ai besoin de dormir", it: 'Ho bisogno di dormire', de: 'Ich muss schlafen',
          ja: { t: '寝ないといけません', lec: 'ねないといけません', rom: 'nenai to ikemasen' }, ko: { t: '자야 해요', rom: 'jaya haeyo' }, zh: { t: '我需要睡觉', rom: 'wǒ xūyào shuìjiào' }
        }
      ]
    },
    {
      id: 'tengo-que', tipo: 'patron', nivel: 1, sentido: 'tener la obligación de hacer algo',
      es: 'Tengo que ___',
      en: 'I have to ___',
      fr: { t: 'Je dois ___', alt: [{ t: 'Il faut que je ___', nota: 'Muy habitual, pero exige subjuntivo.' }] },
      it: 'Devo ___',
      de: 'Ich muss ___',
      ja: { t: '___ないといけません', rom: '___ nai to ikemasen', nota: 'El hueco es la base negativa, la parte anterior a ない: 働か… → 働かないといけません.', alt: [{ t: '___なければなりません', rom: '___ nakereba narimasen', nota: 'Más formal y escrito.' }] },
      ko: { t: '___아/어야 해요', rom: '___ a/eoya haeyo', nota: 'Se elige 아야 o 어야 según la base verbal; hablando aparece fundido.' },
      zh: { t: '我得___', rom: 'wǒ děi ___', nota: '得 se lee aquí děi. 必须 (bìxū) es más fuerte o formal.' },
      ejemplos: [
        {
          es: 'Tengo que trabajar mañana', en: 'I have to work tomorrow', fr: 'Je dois travailler demain', it: 'Devo lavorare domani', de: 'Ich muss morgen arbeiten',
          ja: { t: '明日働かないといけません', lec: 'あしたはたらかないといけません', rom: 'ashita hatarakanai to ikemasen' }, ko: { t: '내일 일해야 해요', rom: 'naeil ilhaeya haeyo' }, zh: { t: '我明天得工作', rom: 'wǒ míngtiān děi gōngzuò' }
        }
      ]
    },
    {
      id: 'no-se-puede', tipo: 'patron', nivel: 2, sentido: 'decir que algo está prohibido o no es posible',
      es: 'No se puede ___',
      en: "You can't ___",
      fr: { t: 'On ne peut pas ___', alt: [{ t: 'Il est interdit de ___', reg: 'cortes', nota: 'La fórmula de carteles y normas.' }] },
      it: 'Non si può ___',
      de: { t: 'Man darf nicht ___', nota: 'En la frase real el infinitivo va al final: Hier darf man nicht rauchen.' },
      ja: { t: '___てはいけません', rom: '___ te wa ikemasen', nota: 'El hueco es la base a la que se pega -て. Vale para prohibiciones y para «no debes».' },
      ko: { t: '___으면/면 안 돼요', rom: '___ eumyeon/myeon an dwaeyo', nota: '으면 tras consonante y 면 tras vocal; literalmente: "si haces ___, no está bien".' },
      zh: { t: '不能___', rom: 'bù néng ___', alt: [{ t: '不可以___', rom: 'bù kěyǐ ___', nota: 'Más cercano a prohibir o no permitir.' }] },
      ejemplos: [
        {
          es: 'No se puede fumar aquí', en: "You can't smoke here", fr: 'On ne peut pas fumer ici', it: 'Non si può fumare qui', de: 'Hier darf man nicht rauchen',
          ja: { t: 'ここでたばこを吸ってはいけません', lec: 'ここでたばこをすってはいけません', rom: 'koko de tabako o sutte wa ikemasen' }, ko: { t: '여기서 담배를 피우면 안 돼요', rom: 'yeogiseo dambaereul piumyeon an dwaeyo' }, zh: { t: '这里不能抽烟', rom: 'zhèlǐ bù néng chōuyān' }
        }
      ]
    },
    {
      id: 'hay-que', tipo: 'patron', nivel: 2, sentido: 'expresar una obligación impersonal',
      es: 'Hay que ___',
      en: 'You have to ___',
      fr: 'Il faut ___',
      it: 'Bisogna ___',
      de: 'Man muss ___',
      ja: { t: '___ないといけません', rom: '___ nai to ikemasen', nota: 'Sin sujeto funciona como obligación general, igual que hay que.' },
      ko: { t: '___아/어야 해요', rom: '___ a/eoya haeyo', nota: 'Sin sujeto puede sonar impersonal; el contexto decide si es general o va dirigido a ti.' },
      zh: { t: '得___', rom: 'děi ___', alt: [{ t: '必须___', rom: 'bìxū ___', nota: 'Obligación fuerte o norma.' }] },
      ejemplos: [
        {
          es: 'Hay que pagar antes', en: 'You have to pay first', fr: "Il faut payer d'abord", it: 'Bisogna pagare prima', de: 'Man muss vorher bezahlen',
          ja: { t: '先に払わないといけません', lec: 'さきにはらわないといけません', rom: 'saki ni harawanai to ikemasen' }, ko: { t: '먼저 내야 해요', rom: 'meonjeo naeya haeyo' }, zh: { t: '得先付钱', rom: 'děi xiān fù qián' }
        }
      ]
    }
  ]
});
