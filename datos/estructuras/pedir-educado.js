/* Estructuras · Pedir con educación */
LINGO.tema('pedir-educado', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'El imperativo inglés parece infinitivo porque no cambia: wait, open, speak. Please lo ablanda, pero could you suena aún más fino.',
    ja: 'La fórmula de acción cortés es forma en て + ください: 待ってください. Hacer bien la forma て es la parte difícil.',
    ko: '주세요 es la petición de la calle: verbo en forma 아/어 + 주세요. Para más respeto, 해 주시겠어요.',
    zh: '请 va delante de la acción: 请等一下. No hay imperativo conjugado ni cambio de persona.'
  },
  items: [
    {
      id: 'imperativo-cortes', tipo: 'patron', nivel: 1, sentido: '___ por favor: el imperativo cortés',
      es: { t: '___, por favor', nota: 'El hueco es el imperativo de usted: espere, entre, hable. En positivo suele acabar en -a/-e según la conjugación.' },
      en: { t: 'Please ___', nota: 'Please + infinitivo sin to; el imperativo inglés tiene la misma forma que el infinitivo: wait, open, speak.', alt: [{ t: '___, please', nota: 'También muy natural al final.' }] },
      fr: { t: '___, s\'il vous plaît', nota: 'El hueco es el imperativo de vous, normalmente acabado en -ez: attendez, entrez, parlez.' },
      it: { t: '___, per favore', nota: 'Con Lei se usa el imperativo formal: aspetti, entri, parli. No es la forma de tu.' },
      de: { t: '___ bitte', nota: 'Con Sie el verbo va primero y Sie después: warten Sie, kommen Sie, sprechen Sie. Bitte va sin coma tras Sie (kommen Sie bitte herein) o al principio (bitte warten Sie).' },
      ja: { t: '___てください', rom: '___ te kudasai', nota: 'El hueco es la base antes de て; la combinación cambia según el verbo: 待ち→待って, 入り→入って.' },
      ko: { t: '___(으)세요 · ___ 주세요', rom: '___ (eu)seyo · ___ juseyo', nota: '으세요/세요 es directo pero cortés; forma 아/어 + 주세요 es la petición más habitual de la calle.' },
      zh: { t: '请___', rom: 'qǐng ___', nota: '请 va delante de la acción y el verbo no cambia: 请进, 请等一下.' },
      ejemplos: [
        {
          es: 'Espere, por favor', en: 'Please wait', fr: 'Attendez, s\'il vous plaît', it: 'Aspetti, per favore', de: 'Warten Sie bitte',
          ja: { t: '待ってください', lec: 'まってください', rom: 'matte kudasai' },
          ko: { t: '기다려 주세요', rom: 'gidaryeo juseyo' },
          zh: { t: '请等一下', rom: 'qǐng děng yíxià' }
        },
        {
          es: 'Entre, por favor', en: 'Please come in', fr: 'Entrez, s\'il vous plaît', it: 'Entri, per favore', de: 'Kommen Sie bitte herein',
          ja: { t: '入ってください', lec: 'はいってください', rom: 'haitte kudasai' },
          ko: { t: '들어오세요', rom: 'deureooseyo' },
          zh: { t: '请进', rom: 'qǐng jìn' }
        }
      ]
    },
    {
      id: 'quisiera', tipo: 'patron', nivel: 1, sentido: 'quisiera / me gustaría ___',
      nota: 'Las lenguas europeas ablandan con un condicional; japonés, coreano y chino no lo usan así y recurren a fórmulas reales de petición o deseo.',
      es: { t: 'Quisiera ___', reg: 'cortes', alt: [{ t: 'Me gustaría ___', reg: 'cortes', nota: 'Más frecuente en la conversación actual.' }] },
      en: { t: 'I\'d like ___', reg: 'cortes', nota: 'Contracción de I would like; es la fórmula estándar de petición cortés.' },
      fr: { t: 'Je voudrais ___', reg: 'cortes', nota: 'Condicional de vouloir; mucho más suave que je veux.' },
      it: { t: 'Vorrei ___', reg: 'cortes', nota: 'Condicional de volere; mucho más amable que voglio.' },
      de: { t: 'Ich hätte gern ___', reg: 'cortes', nota: 'Literalmente «tendría con gusto»; el sustantivo va en acusativo. También ich möchte.' },
      ja: { t: '___をください', rom: '___ o kudasai', nota: 'No es condicional: es la petición cortés real. ～がほしいです expresa deseo, pero no es la fórmula normal para pedir en un mostrador.', alt: [{ t: '___がほしいです', lec: '___がほしいです', rom: '___ ga hoshii desu', nota: 'Quisiera/tener ganas de tener algo.' }] },
      ko: { t: '___ 주세요', rom: '___ juseyo', nota: 'No es condicional; es la petición cortés real. 원해요 expresa deseo, pero suena demasiado directo al pedir.' },
      zh: { t: '我想要___', rom: 'wǒ xiǎng yào ___', nota: 'No es condicional gramatical, pero suaviza 我要. Al pedir una cantidad puede aparecer un clasificador.' },
      ejemplos: [
        {
          es: 'Quisiera un billete', en: 'I\'d like a ticket', fr: 'Je voudrais un billet', it: 'Vorrei un biglietto', de: 'Ich hätte gern eine Fahrkarte',
          ja: { t: '切符をください', lec: 'きっぷをください', rom: 'kippu o kudasai' },
          ko: { t: '표 주세요', rom: 'pyo juseyo' },
          zh: { t: '我想要一张票', rom: 'wǒ xiǎng yào yì zhāng piào' }
        },
        {
          es: 'Me gustaría una habitación doble', en: 'I\'d like a double room', fr: 'Je voudrais une chambre double', it: 'Vorrei una camera doppia', de: 'Ich hätte gern ein Doppelzimmer',
          ja: { t: 'ダブルルームをください', rom: 'dabururūmu o kudasai' },
          ko: { t: '더블룸 주세요', rom: 'deobeullum juseyo' },
          zh: { t: '我想要一间双人房', rom: 'wǒ xiǎng yào yì jiān shuāngrénfáng' }
        }
      ]
    },
    {
      id: 'podria-usted', tipo: 'patron', nivel: 2, sentido: '¿podría ___? la petición indirecta',
      es: { t: '¿Podría ___?', reg: 'cortes', nota: 'El infinitivo va en el hueco; es la petición indirecta clásica con usted.' },
      en: { t: 'Could you ___?', reg: 'cortes', nota: 'Could + you + infinitivo sin to; no lleva do ni -s.' },
      fr: { t: 'Pourriez-vous ___ ?', reg: 'cortes', nota: 'Condicional de pouvoir + vous + infinitivo.' },
      it: { t: 'Potrebbe ___?', reg: 'cortes', nota: 'Condicional en tercera persona por el trato Lei; el infinitivo llena el hueco.' },
      de: { t: 'Könnten Sie ___?', reg: 'cortes', nota: 'El infinitivo va al final de la frase real: Könnten Sie das Fenster öffnen?' },
      ja: { t: '___ていただけますか', rom: '___ te itadakemasu ka', reg: 'cortes', nota: 'La más fina: literalmente, ¿podría recibir que usted hiciera…? El hueco es la base antes de la forma て.' },
      ko: { t: '___해 주시겠어요?', rom: '___ hae jusigesseoyo?', reg: 'cortes', nota: 'Petición honorífica muy natural. Si el verbo no usa 해, aparece en forma 아/어 + 주시겠어요: 열어 주시겠어요.' },
      zh: { t: '您能___吗？', rom: 'nín néng ___ ma?', reg: 'cortes', nota: 'Con 您 (usted) es la forma segura con desconocidos.', alt: [{ t: '你能不能___？', rom: 'nǐ néng bu néng ___?', nota: 'Más directo, entre conocidos; con cierto tono puede sonar a reproche. Ya es pregunta positivo-negativa y no lleva 吗.' }, { t: '你可以___吗？', rom: 'nǐ kěyǐ ___ ma?', nota: 'Pregunta por posibilidad o permiso.' }] },
      ejemplos: [
        {
          es: '¿Podría abrir la ventana?', en: 'Could you open the window?', fr: 'Pourriez-vous ouvrir la fenêtre ?', it: 'Potrebbe aprire la finestra?', de: 'Könnten Sie das Fenster öffnen?',
          ja: { t: '窓を開けていただけますか', lec: 'まどをあけていただけますか', rom: 'mado o akete itadakemasu ka' },
          ko: { t: '창문을 열어 주시겠어요?', rom: 'changmuneul yeoreo jusigesseoyo?' },
          zh: { t: '您能打开窗户吗？', rom: 'nín néng dǎkāi chuānghu ma?' }
        },
        {
          es: '¿Podría hablar más despacio?', en: 'Could you speak more slowly?', fr: 'Pourriez-vous parler plus lentement ?', it: 'Potrebbe parlare più lentamente?', de: 'Könnten Sie langsamer sprechen?',
          ja: { t: 'もう少しゆっくり話していただけますか', lec: 'もうすこしゆっくりはなしていただけますか', rom: 'mō sukoshi yukkuri hanashite itadakemasu ka' },
          ko: { t: '조금 천천히 말씀해 주시겠어요?', rom: 'jogeum cheoncheonhi malsseumhae jusigesseoyo?' },
          zh: { t: '您能说得慢一点吗？', rom: 'nín néng shuō de màn yìdiǎn ma?' }
        }
      ]
    }
  ]
});
