/* Estructuras · Tener que, deber, hay que */
LINGO.tema('obligacion-consejo', {
  claves: {
    en: 'En negativo se separan: you mustn\'t = está prohibido; you don\'t have to = no hace falta.',
    fr: 'Il ne faut pas prohíbe («no hay que»); para «no hace falta» se dice ce n\'est pas la peine de….',
    de: 'Sie müssen nicht = no hace falta; prohibir es nicht dürfen: Sie dürfen hier nicht parken.',
    ja: 'Obligación, consejo y «no hace falta» son finales del verbo: -なければならない, -たほうがいい, -なくてもいい.',
    ko: 'Igual que en japonés, todo va al final: -아/어야 해요, -는 게 좋아요, -지 않아도 돼요.',
    zh: '不用 = no hace falta; 不要 y 别 = no lo hagas. Confundirlos cambia el mensaje.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    { ref: 'tengo-que' },
    { ref: 'deberias' },
    {
      id: 'no-hace-falta', tipo: 'patron', nivel: 1, sentido: 'decir que algo no es necesario (no que esté prohibido)',
      nota: 'La trampa del tema: en inglés, francés y alemán la negación de «tener que» puede prohibir en vez de dispensar.',
      es: { t: 'No hace falta ___', nota: 'También «no tienes que ___»: dispensa, no prohíbe.', alt: [{ t: 'No tiene que ___', reg: 'cortes' }, { t: 'No tienes que ___', reg: 'informal' }] },
      en: { t: 'You don\'t have to ___', nota: '¡No digas you mustn\'t, que significa «no debes, está prohibido»!', alt: [{ t: 'You don\'t need to ___' }] },
      fr: { t: 'Ce n\'est pas la peine de ___', nota: 'Il ne faut pas ___ significa lo contrario: «no hay que, no se debe».', alt: [{ t: 'Vous n\'êtes pas obligé de ___', reg: 'cortes' }, { t: 'Pas besoin de ___', reg: 'informal' }] },
      it: { t: 'Non c\'è bisogno di ___', nota: 'Non devi ___ suele sonar a «no debes»: para dispensar, mejor non c\'è bisogno di o non sei obbligato a.', alt: [{ t: 'Non è necessario ___' }] },
      de: { t: 'Sie müssen nicht ___', reg: 'cortes', nota: 'Infinitivo al final: Sie müssen nicht reservieren. Prohibir es nicht dürfen.', alt: [{ t: 'Sie brauchen nicht zu ___', nota: 'Igual de frecuente: Sie brauchen nicht zu reservieren.' }, { t: 'Du musst nicht ___', reg: 'informal' }] },
      ja: { t: '___なくてもいいです', rom: '___ nakute mo ii desu', lit: 'aunque no ___, está bien', nota: 'El hueco es la base negativa: 払わ → 払わなくてもいいです.' },
      ko: { t: '___지 않아도 돼요', rom: '___ji anado dwaeyo', lit: 'aunque no ___, vale', nota: 'Hablando, también 안 ___아/어도 돼요: 안 내도 돼요 (no hace falta pagar).' },
      zh: { t: '不用___', rom: 'búyòng ___', nota: 'No confundir con 不要 o 别, que prohíben: 不要预订 = no reserves.', alt: [{ t: '不必___', rom: 'búbì ___', nota: 'Más formal o escrito.' }] },
      ejemplos: [
        {
          es: 'No hace falta reservar', en: 'You don\'t have to book', fr: 'Ce n\'est pas la peine de réserver', it: 'Non c\'è bisogno di prenotare', de: 'Sie müssen nicht reservieren',
          ja: { t: '予約しなくてもいいです', lec: 'よやくしなくてもいいです', rom: 'yoyaku shinakute mo ii desu' },
          ko: { t: '예약하지 않아도 돼요', rom: 'yeyakaji anado dwaeyo' },
          zh: { t: '不用预订', rom: 'búyòng yùdìng' }
        }
      ]
    },
    { ref: 'hay-que' },
    {
      id: 'grados-obligacion', tipo: 'regla', nivel: 2, sentido: 'cuánto obliga cada verbo: obligación, consejo y «no hace falta»',
      es: { t: 'tener que > deber > debería', nota: 'Tener que, obligación; deber, más moral o formal; debería, consejo. «Debe de» es suposición (debe de estar en casa), aunque se mezclan mucho.' },
      en: { t: 'must / have to > should', nota: 'Have to es la obligación hablada; must, la que impone quien habla o un cartel. Should, consejo.' },
      fr: { t: 'devoir / il faut > tu devrais', nota: 'Il faut es impersonal y muy frecuente (il faut partir). Devrais, consejo.' },
      it: { t: 'dovere / bisogna > dovresti', nota: 'Bisogna es impersonal (bisogna partire). Dovresti, consejo.' },
      de: { t: 'müssen > sollen > solltest', nota: 'Müssen, obligación; sollen, lo que otro manda o espera (ich soll… = me han dicho que…); solltest, consejo.' },
      ja: { t: 'なければならない > べきだ > ほうがいい', rom: 'nakereba naranai > beki da > hō ga ii', nota: 'Hablando, なければ se acorta en なきゃ. べき suena tajante o moralizante: para aconsejar, ほうがいい.' },
      ko: { t: '아/어야 하다 > 는 게 좋다', rom: 'a/eoya hada > neun ge jota', nota: 'También 아/어야 되다, igual de frecuente hablando. Para aconsejar, -는 게 좋아요 o, más suave, -는 게 좋겠어요.' },
      zh: { t: '必须 > 得 > 应该 > 最好', rom: 'bìxū > děi > yīnggāi > zuìhǎo', nota: '必须, obligación fuerte o norma; 得 (děi), la hablada; 应该, debería; 最好, lo mejor sería.' },
      ejemplos: [
        {
          es: 'Tienes que llevar el pasaporte, pero no hace falta imprimir el billete', en: 'You have to bring your passport, but you don\'t have to print the ticket', fr: 'Tu dois prendre ton passeport, mais ce n\'est pas la peine d\'imprimer le billet', it: 'Devi portare il passaporto, ma non c\'è bisogno di stampare il biglietto', de: 'Du musst deinen Pass mitnehmen, aber du musst das Ticket nicht ausdrucken',
          ja: { t: 'パスポートは持っていかなければなりませんが、チケットは印刷しなくてもいいです', lec: 'パスポートはもっていかなければなりませんが、チケットはいんさつしなくてもいいです', rom: 'pasupōto wa motte ikanakereba narimasen ga, chiketto wa insatsu shinakute mo ii desu' },
          ko: { t: '여권은 가져가야 하지만 표는 출력하지 않아도 돼요', rom: 'yeogwoneun gajyeogaya hajiman pyoneun chullyeokaji anado dwaeyo' },
          zh: { t: '你得带护照，但是不用打印车票', rom: 'nǐ děi dài hùzhào, dànshì búyòng dǎyìn chēpiào' }
        }
      ]
    },
    {
      id: 'tuve-que', tipo: 'patron', nivel: 2, sentido: 'obligación en pasado: lo que tuve que hacer',
      es: { t: 'Tuve que ___', alt: [{ t: 'He tenido que ___', nota: 'Para algo de hoy o reciente (España).' }] },
      en: { t: 'I had to ___', nota: 'Must no tiene pasado: siempre had to.' },
      fr: { t: 'J\'ai dû ___', nota: 'dû, con acento. También il a fallu ___ (hizo falta).' },
      it: { t: 'Ho dovuto ___', nota: 'Con verbos que van con essere, el italiano cuidado dice sono dovuto: sono dovuto andare.' },
      de: { t: 'Ich musste ___', nota: 'Con los modales se prefiere el pretérito (musste) al perfecto. Infinitivo al final.' },
      ja: { t: '___なければなりませんでした', rom: '___ nakereba narimasen deshita', nota: 'El hueco es la base negativa. Hablando: ___なきゃいけなかった.' },
      ko: { t: '___아/어야 했어요', rom: '___ a/eoya haesseoyo', nota: 'Solo cambia el último verbo: 해요 → 했어요.' },
      zh: { t: '我只好___', rom: 'wǒ zhǐhǎo ___', lit: 'no tuve más remedio que', nota: 'El chino no conjuga: el pasado lo da el contexto o 了. 只好 o 不得不 son lo habitual al contarlo.', alt: [{ t: '我不得不___', rom: 'wǒ bùdébù ___' }] },
      ejemplos: [
        {
          es: 'Tuve que esperar una hora', en: 'I had to wait an hour', fr: 'J\'ai dû attendre une heure', it: 'Ho dovuto aspettare un\'ora', de: 'Ich musste eine Stunde warten',
          ja: { t: '一時間待たなければなりませんでした', lec: 'いちじかんまたなければなりませんでした', rom: 'ichijikan matanakereba narimasen deshita' },
          ko: { t: '한 시간 기다려야 했어요', rom: 'han sigan gidaryeoya haesseoyo' },
          zh: { t: '我只好等了一个小时', rom: 'wǒ zhǐhǎo děng le yí ge xiǎoshí' }
        }
      ]
    }
  ]
});
