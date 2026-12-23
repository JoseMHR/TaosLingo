/* Estructuras · Hacer preguntas */
LINGO.tema('hacer-preguntas', {
  claves: {
    ja: 'En registro cortés (です/ます), la partícula か (ka) al final convierte cualquier frase en pregunta, sin tocar nada más.',
    zh: 'La palabra interrogativa no se mueve: queda exactamente donde iría la respuesta. 你吃什么？ es literalmente «tú comes ¿qué?».',
    ko: 'En el registro cortés en -요, afirmar y preguntar se escriben igual (salvo el signo ?): solo cambia la entonación.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'pregunta-si-no', tipo: 'regla', nivel: 1, sentido: 'pregunta cerrada, de sí o no',
      es: { t: '¿frase? con entonación ↑', nota: 'No cambia el orden ni hace falta auxiliar: solo sube la entonación. ¿Vienes?' },
      en: { t: 'Do/Does + sujeto + verbo?', nota: 'Do you eat…? Con to be y can/will no hay do: se invierte directamente (Are you…?, Can you…?).' },
      fr: { t: 'Est-ce que + frase?', nota: 'La fórmula segura a cualquier nivel. Más formal: inversión (Venez-vous ?); hablando, solo entonación: Tu viens ?' },
      it: { t: 'frase con entonación ↑', nota: 'Como en español: no cambia nada más. Vieni?' },
      de: { t: 'verbo + sujeto…?', nota: 'El verbo pasa al primer puesto: Kommst du? (¿vienes?).' },
      ja: { t: 'frase + か', rom: 'frase + ka', nota: 'La partícula か al final la convierte en pregunta; el orden no cambia en absoluto.' },
      ko: { t: 'frase + 요↑', rom: 'frase + yo↑', nota: 'La terminación cortés no cambia: igual que al afirmar, pero subiendo la entonación al final. En registro formal (anuncios, atención al cliente) se usa -ㅂ니까/-습니까 (seumnikka).' },
      zh: { t: 'frase + 吗', rom: 'frase + ma', nota: 'La partícula 吗 al final convierte cualquier frase en pregunta de sí/no; el orden no cambia.' },
      ejemplos: [
        {
          es: '¿Vienes?', en: 'Are you coming?', fr: 'Est-ce que tu viens ?', it: 'Vieni?', de: 'Kommst du?',
          ja: { t: '来ますか', lec: 'きますか', rom: 'kimasu ka' },
          ko: { t: '와요?', rom: 'wayo?' },
          zh: { t: '你来吗？', rom: 'nǐ lái ma?' }
        }
      ]
    },
    {
      id: 'pregunta-abierta', tipo: 'regla', nivel: 1, sentido: 'pregunta con qué, dónde, cuándo…',
      es: { t: '¿Qué/Dónde/Cuándo + verbo…?', nota: 'La palabra interrogativa va al principio: ¿Qué comes?, ¿Dónde vives?' },
      en: { t: 'What/Where + do/does + sujeto + verbo?', nota: 'El do/does sigue haciendo falta: What do you eat? (no «What you eat?»).' },
      fr: { t: 'Qu\'est-ce que…? / Où/Quand est-ce que…?', nota: '«Qué» es qu\'est-ce que delante de la frase: Qu\'est-ce que tu manges ?; las demás añaden est-ce que: Où est-ce que tu vas ? Hablando también: Tu vas où ?' },
      it: { t: 'Cosa/Dove/Quando + verbo…?', nota: 'Como en español: Cosa mangi?' },
      de: { t: 'W-… + verbo + sujeto?', nota: 'Las palabras interrogativas empiezan por W (was, wo, wann); el verbo sigue en 2ª posición: Was isst du?' },
      ja: { t: '何・どこ・いつ in situ + か', lec: 'なに・どこ・いつ in situ + か', rom: 'nani · doko · itsu in situ + ka', nota: 'La palabra interrogativa no se mueve al principio: ocupa el lugar donde iría la respuesta.' },
      ko: { t: '뭐・어디・언제 in situ', rom: 'mwo · eodi · eonje in situ', nota: 'Tampoco se mueve: queda donde iría la respuesta, sin cambiar el orden de la frase.' },
      zh: { t: '什么・哪儿 in situ', rom: 'shénme · nǎr in situ', nota: '¡El orden no cambia nunca! La palabra interrogativa queda donde iría la respuesta: 你吃什么？(nǐ chī shénme?) es literalmente «tú comes ¿qué?».' },
      ejemplos: [
        {
          es: '¿Qué comes?', en: 'What do you eat?', fr: 'Qu\'est-ce que tu manges ?', it: 'Cosa mangi?', de: 'Was isst du?',
          ja: { t: '何を食べますか', lec: 'なにをたべますか', rom: 'nani o tabemasu ka' },
          ko: { t: '뭐 먹어요?', rom: 'mwo meogeoyo?' },
          zh: { t: '你吃什么？', rom: 'nǐ chī shénme?', lit: 'tú comes ¿qué?' }
        }
      ]
    },
    {
      id: 'pregunta-coletilla', tipo: 'regla', nivel: 2, sentido: '«¿verdad?», «¿no?» al final',
      es: { t: '…, ¿verdad? / ¿no?', nota: 'Siempre igual, no cambia con el verbo.' },
      en: { t: '…, isn\'t it? / don\'t you?', nota: 'La coletilla concuerda con el verbo de la frase y eso la hace difícil: It\'s hot, isn\'t it? · You like it, don\'t you? Truco: …, right? vale casi siempre.' },
      fr: { t: '…, n\'est-ce pas ?', nota: 'Una sola coletilla para todo. Hablando se usa mucho «…, non ?».' },
      it: { t: '…, vero? / …, no?', nota: 'Fácil: no cambia con el verbo.' },
      de: { t: '…, oder? / …, nicht wahr?', nota: '«oder?» es la coletilla hablada por excelencia; «nicht wahr?», más cuidada.' },
      ja: { t: '～ですね / ～ね', rom: '~desu ne / ~ne', nota: 'ね no es solo pregunta: busca la complicidad del otro, como un «¿a que sí?» cariñoso. ですよね (desu yo ne) pide confirmación directa.' },
      ko: { t: '～죠?', rom: '-jyo?', nota: 'Se pega al verbo y pide confirmación: 덥죠? (hace calor, ¿no?). Más formal: -지요.' },
      zh: { t: '…, 对吗？/ …, 对吧？', rom: 'duì ma? / duì ba?', nota: '对吗/对吧 (lit. «¿correcto?») van al final; también vale repetir el verbo en positivo-negativo: 是不是.' },
      ejemplos: [
        {
          es: 'Hace calor, ¿verdad?', en: 'It\'s hot, isn\'t it?', fr: 'Il fait chaud, n\'est-ce pas ?', it: 'Fa caldo, vero?', de: 'Es ist heiß, nicht wahr?',
          ja: { t: '暑いですね', lec: 'あついですね', rom: 'atsui desu ne' },
          ko: { t: '덥죠?', rom: 'deopjyo?' },
          zh: { t: '很热，对吧？', rom: 'hěn rè, duì ba?' }
        }
      ]
    }
  ]
});
