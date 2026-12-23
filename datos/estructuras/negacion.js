/* Estructuras · Negar */
LINGO.tema('negacion', {
  claves: {
    es: 'La doble negación es correcta y obligatoria: «no veo nada».',
    en: 'Al revés que en español: la doble negación está prohibida. I don\'t see anything, nunca «I don\'t see nothing».',
    zh: '什么 (qué) + 都 + negación sirve para decir «nada»: 我什么都不懂.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'negar-verbo', tipo: 'regla', nivel: 1, sentido: 'negar una acción',
      es: { t: 'no + verbo', nota: 'Delante del verbo.' },
      en: { t: 'don\'t + verbo', nota: 'Con "to be" y con can/will basta "not": I\'m not, I can\'t. Con el resto, do/does + not.' },
      fr: { t: 'ne + verbo + pas', nota: 'Rodea al verbo. Hablando, el "ne" se suele perder: je comprends pas.' },
      it: { t: 'non + verbo', nota: 'Como en español.' },
      de: { t: 'nicht · kein', nota: '"nicht" niega verbos y adjetivos (suele ir al final); "kein" niega sustantivos: Ich habe keine Zeit (no tengo tiempo).' },
      ja: { t: 'verbo en ～ません', rom: '~masen', nota: 'Es una terminación del verbo, al final de la frase: わかります (entiendo) → わかりません (no entiendo).' },
      ko: { t: '안 + verbo · verbo + 지 않아요', rom: 'an · -ji anayo', nota: '안 delante es lo corto y hablado; -지 않아요 detrás, más cuidado. "No poder" es 못 (mot).' },
      zh: { t: '不 / 没 + verbo', rom: 'bù / méi', nota: '不 niega el presente, los hábitos y el futuro; 没 niega el pasado y "tener" (没有, méiyǒu).' },
      ejemplos: [
        {
          es: 'No entiendo', en: 'I don\'t understand', fr: 'Je ne comprends pas', it: 'Non capisco', de: 'Ich verstehe nicht',
          ja: { t: 'わかりません', rom: 'wakarimasen' }, ko: { t: '이해가 안 돼요', rom: 'ihaega an dwaeyo' }, zh: { t: '我不懂', rom: 'wǒ bù dǒng' }
        }
      ]
    },
    {
      id: 'nada-nadie-nunca', tipo: 'regla', nivel: 2, sentido: 'no veo nada, no viene nadie, no voy nunca',
      es: { t: 'no + verbo + nada/nadie/nunca', nota: 'La doble negación es CORRECTA y obligatoria: no veo nada. Solo sin «no» si van delante del verbo: Nadie vino, Nunca voy.' },
      en: { t: 'don\'t + anything/anybody · nothing/nobody', nota: '¡Prohibida la doble negación! I don\'t see anything o I see nothing, pero nunca «I don\'t see nothing».' },
      fr: { t: 'ne + verbo + rien/personne/jamais', nota: 'rien, personne y jamais sustituyen a «pas» (no se suman): je ne vois rien, je ne viens jamais.' },
      it: { t: 'non + verbo + niente/nessuno/mai', nota: 'Como en español, la doble negación es correcta: non vedo niente, non viene nessuno.' },
      de: { t: 'nichts/niemand/nie', nota: 'Una sola palabra negativa basta: ich sehe nichts, niemand kommt, ich gehe nie.' },
      ja: { t: '何も・誰も + verbo negativo', lec: 'なにも・だれも', rom: 'nani mo · dare mo', nota: 'も pide el verbo en negativo: 何もわかりません (no entiendo nada), 誰も来ません (no viene nadie).' },
      ko: { t: '아무것도・아무도 + verbo negativo', rom: 'amugeotdo · amudo', nota: 'Piden el verbo en negativo, como en japonés: 아무것도 안 먹어요 (no como nada). «Nunca»: 절대 o 결코 + negativo.' },
      zh: { t: '什么都/什么也不 + verbo', rom: 'shénme dōu/yě bù', nota: '什么 (qué) + 都/也 + negación = «nada»: 我什么都不懂 (no entiendo nada). «Nadie»: 谁都不…' },
      ejemplos: [
        {
          es: 'No entiendo nada', en: 'I don\'t understand anything', fr: 'Je ne comprends rien', it: 'Non capisco niente', de: 'Ich verstehe nichts',
          ja: { t: '何もわかりません', lec: 'なにもわかりません', rom: 'nani mo wakarimasen' },
          ko: { t: '아무것도 모르겠어요', rom: 'amugeotdo moreugesseoyo' },
          zh: { t: '我什么都不懂', rom: 'wǒ shénme dōu bù dǒng' }
        },
        {
          es: 'No viene nadie', en: 'Nobody is coming', fr: 'Personne ne vient', it: 'Non viene nessuno', de: 'Niemand kommt',
          ja: { t: '誰も来ません', lec: 'だれもきません', rom: 'dare mo kimasen' },
          ko: { t: '아무도 안 와요', rom: 'amudo an wayo' },
          zh: { t: '没有人来', rom: 'méiyǒu rén lái', nota: 'Lo natural; 谁都不来 suena a «nadie quiere venir».' }
        }
      ]
    }
  ]
});
