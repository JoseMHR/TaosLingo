/* Frases · Alquilar y contratar (A2) */
LINGO.tema('alquilar', {
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  claves: {
    en: 'En EE. UU., para alquilar un piso suelen pedir un informe de crédito (credit check), justificante de ingresos y una fianza (security deposit).',
    fr: 'Para alquilar un piso piden muchos papeles y a menudo un avalista (garant). La fianza (dépôt de garantie) está limitada por ley.',
    it: 'El contrato de alquiler más común es el 4+4: cuatro años, renovables otros cuatro.',
    de: 'Fíjate si el precio es Kaltmiete (solo el piso) o Warmmiete (con calefacción y gastos). La Kaution tiene un máximo legal y se puede pagar a plazos.',
    ja: 'Al alquilar un piso, además de la fianza (敷金) se suele pagar 礼金, un «regalo» al casero que no se devuelve, y hace falta un avalista o una empresa de garantía.',
    ko: 'Existe el 전세: se deja una fianza enorme y no se paga mensualidad. Lo habitual para extranjeros es el 월세: fianza (보증금) más un alquiler al mes.',
    zh: 'Lo típico es 押一付三: un mes de fianza y tres meses de alquiler por adelantado.'
  },
  items: [
    {
      id: 'cuanto-es-el-alquiler', nivel: 1, grupo: 'Alquilar un piso', ver: ['alquiler'],
      es: '¿Cuánto es el alquiler al mes?',
      en: 'How much is the rent per month?',
      fr: 'Le loyer est de combien par mois ?',
      it: 'Quanto è l\'affitto al mese?',
      de: { t: 'Wie hoch ist die Miete im Monat?', nota: 'Pregunta si es kalt (sin gastos) o warm (con gastos).' },
      ja: { t: '家賃は月いくらですか', lec: 'やちんはつきいくらですか', rom: 'yachin wa tsuki ikura desu ka' },
      ko: { t: '월세가 얼마예요?', rom: 'wolsega eolmayeyo?', lit: '¿cuánto es el alquiler mensual?' },
      zh: { t: '房租一个月多少钱？', rom: 'fángzū yí ge yuè duōshao qián?' }
    },
    {
      id: 'cuanto-es-la-fianza', nivel: 1, grupo: 'Alquilar un piso', sentido: 'al alquilar un piso', ver: ['fianza'],
      es: '¿Cuánto es la fianza?',
      en: { t: 'How much is the deposit?', alt: [{ t: 'How much is the security deposit?' }] },
      fr: { t: 'Le dépôt de garantie est de combien ?', alt: [{ t: 'C\'est combien, la caution ?', reg: 'informal', nota: 'caution es la palabra corriente; dépôt de garantie, la del contrato.' }] },
      it: 'Quant\'è la cauzione?',
      de: 'Wie hoch ist die Kaution?',
      ja: { t: '敷金はいくらですか', lec: 'しききんはいくらですか', rom: 'shikikin wa ikura desu ka', nota: 'Pregunta también por el 礼金 (reikin): se paga y no se devuelve.' },
      ko: { t: '보증금이 얼마예요?', rom: 'bojeunggeumi eolmayeyo?' },
      zh: { t: '押金是多少？', rom: 'yājīn shì duōshao?' }
    },
    {
      id: 'estan-incluidos-los-gastos', nivel: 2, grupo: 'Alquilar un piso', sentido: 'agua, luz, comunidad… en el alquiler', ver: ['gastos-vivienda'],
      es: '¿Están incluidos los gastos?',
      en: 'Are utilities included?',
      fr: 'Les charges sont comprises ?',
      it: 'Le spese sono incluse?',
      de: { t: 'Sind die Nebenkosten inklusive?', alt: [{ t: 'Ist das warm oder kalt?', reg: 'informal', nota: 'warm = con gastos; kalt = sin ellos.' }] },
      ja: { t: '光熱費は込みですか', lec: 'こうねつひはこみですか', rom: 'kōnetsuhi wa komi desu ka', lit: '¿los gastos de luz y gas van incluidos?', nota: 'Aparte suelen ir los gastos de comunidad (管理費 o 共益費).' },
      ko: { t: '관리비 포함이에요?', rom: 'gwallibi pohamieyo?', nota: '관리비 son los gastos de comunidad; luz y gas suelen ir aparte.' },
      zh: { t: '房租包括水电费吗？', rom: 'fángzū bāokuò shuǐdiànfèi ma?', lit: '¿el alquiler incluye agua y luz?' }
    },
    {
      id: 'se-puede-ver-el-piso', nivel: 2, grupo: 'Alquilar un piso',
      es: '¿Se puede visitar el piso?',
      en: { t: 'Can I come and see the apartment?', alt: [{ t: 'Can I come and see the flat?', zona: 'Reino Unido' }] },
      fr: 'Est-ce que je peux visiter l\'appartement ?',
      it: 'Posso vedere l\'appartamento?',
      de: 'Kann ich mir die Wohnung ansehen?',
      ja: { t: '内見できますか', lec: 'ないけんできますか', rom: 'naiken dekimasu ka', nota: '内見 = visitar un piso antes de alquilarlo.' },
      ko: { t: '집을 좀 볼 수 있을까요?', rom: 'jibeul jom bol su isseulkkayo?' },
      zh: { t: '可以看看房子吗？', rom: 'kěyǐ kànkan fángzi ma?' }
    },
    {
      id: 'se-pueden-tener-mascotas', nivel: 2, grupo: 'Alquilar un piso',
      es: '¿Se pueden tener mascotas?',
      en: 'Are pets allowed?',
      fr: 'Les animaux sont acceptés ?',
      it: 'Si possono tenere animali?',
      de: 'Sind Haustiere erlaubt?',
      ja: { t: 'ペットは飼えますか', lec: 'ペットはかえますか', rom: 'petto wa kaemasu ka', nota: 'Muchos pisos lo prohíben: en los anuncios se busca ペット可 (se admiten mascotas).' },
      ko: { t: '반려동물 키워도 돼요?', rom: 'ballyeodongmul kiwodo dwaeyo?' },
      zh: { t: '可以养宠物吗？', rom: 'kěyǐ yǎng chǒngwù ma?' }
    },
    {
      id: 'cuanto-dura-el-contrato', nivel: 2, grupo: 'Alquilar un piso', ver: ['contrato-de-alquiler'],
      es: '¿Para cuánto tiempo es el contrato?',
      en: 'How long is the lease?',
      fr: 'Quelle est la durée du bail ?',
      it: 'Quanto dura il contratto?',
      de: 'Wie lange läuft der Vertrag?',
      ja: { t: '契約期間はどのくらいですか', lec: 'けいやくきかんはどのくらいですか', rom: 'keiyaku kikan wa dono kurai desu ka', nota: 'Lo normal son dos años; renovar (更新) suele costar una tasa (更新料), sobre todo en la zona de Tokio.' },
      ko: { t: '계약 기간이 얼마나 돼요?', rom: 'gyeyak gigani eolmana dwaeyo?' },
      zh: { t: '合同签多长时间？', rom: 'hétong qiān duō cháng shíjiān?' }
    },
    { ref: 'quiero-alquilar-un-coche', grupo: 'Coche y bici' },
    {
      id: 'cuanto-cuesta-por', tipo: 'patron', nivel: 1, grupo: 'Coche y bici', sentido: 'el precio del alquiler por hora, día o semana',
      es: '¿Cuánto cuesta por ___?',
      en: 'How much is it per ___?',
      fr: 'C\'est combien par ___ ?',
      it: { t: 'Quanto costa ___?', nota: 'Con artículo: al giorno, all\'ora, alla settimana.' },
      de: 'Was kostet es pro ___?',
      ja: { t: '___いくらですか', rom: '___ ikura desu ka' },
      ko: { t: '___에 얼마예요?', rom: '___e eolmayeyo?' },
      zh: { t: '___多少钱？', rom: '___ duōshao qián?' },
      ejemplos: [
        {
          es: '¿Cuánto cuesta por día?', en: 'How much is it per day?', fr: 'C\'est combien par jour ?', it: 'Quanto costa al giorno?', de: 'Was kostet es pro Tag?',
          ja: { t: '一日いくらですか', lec: 'いちにちいくらですか', rom: 'ichinichi ikura desu ka' }, ko: { t: '하루에 얼마예요?', rom: 'harue eolmayeyo?' }, zh: { t: '一天多少钱？', rom: 'yì tiān duōshao qián?' }
        },
        {
          es: '¿Cuánto cuesta por hora?', en: 'How much is it per hour?', fr: 'C\'est combien de l\'heure ?', it: 'Quanto costa all\'ora?', de: 'Was kostet es pro Stunde?',
          ja: { t: '一時間いくらですか', lec: 'いちじかんいくらですか', rom: 'ichijikan ikura desu ka' }, ko: { t: '한 시간에 얼마예요?', rom: 'han sigane eolmayeyo?' }, zh: { t: '一个小时多少钱？', rom: 'yí ge xiǎoshí duōshao qián?' }
        }
      ]
    },
    {
      id: 'esta-incluido-el-seguro', nivel: 1, grupo: 'Coche y bici', sentido: 'al alquilar un vehículo',
      nota: 'Pregunta también por la franquicia (deductible, franchise, franchigia, Selbstbeteiligung): lo que pagas tú si hay un golpe.',
      es: '¿Está incluido el seguro?',
      en: 'Is insurance included?',
      fr: 'L\'assurance est comprise ?',
      it: 'L\'assicurazione è inclusa?',
      de: 'Ist die Versicherung inklusive?',
      ja: { t: '保険は料金に含まれていますか', lec: 'ほけんはりょうきんにふくまれていますか', rom: 'hoken wa ryōkin ni fukumarete imasu ka', lit: '¿el seguro está incluido en la tarifa?' },
      ko: { t: '보험도 포함돼 있어요?', rom: 'boheomdo pohamdwae isseoyo?', lit: '¿el seguro también está incluido?' },
      zh: { t: '包括保险吗？', rom: 'bāokuò bǎoxiǎn ma?' }
    },
    {
      id: 'devolverlo-con-el-deposito-lleno', nivel: 2, grupo: 'Coche y bici',
      es: '¿Hay que devolverlo con el depósito lleno?',
      en: 'Do I have to return it with a full tank?',
      fr: { t: 'Je dois la rendre avec le plein ?', nota: 'la = la voiture.' },
      it: { t: 'Devo riportarla con il pieno?', nota: 'riportarla: la macchina es femenino.' },
      de: 'Muss ich es vollgetankt zurückbringen?',
      ja: { t: '満タンで返さないといけませんか', lec: 'まんタンでかえさないといけませんか', rom: 'mantan de kaesanai to ikemasen ka', nota: '満タン = depósito lleno.' },
      ko: { t: '기름을 가득 채워서 반납해야 돼요?', rom: 'gireumeul gadeuk chaewoseo bannapaeya dwaeyo?', lit: '¿hay que devolverlo llenando la gasolina?' },
      zh: { t: '还车的时候要加满油吗？', rom: 'huán chē de shíhou yào jiāmǎn yóu ma?', lit: '¿al devolver el coche hay que llenar el depósito?' }
    },
    {
      id: 'que-incluye-el-precio', nivel: 1, grupo: 'Condiciones y firma',
      es: '¿Qué incluye el precio?',
      en: 'What does the price include?',
      fr: 'Qu\'est-ce qui est compris dans le prix ?',
      it: 'Cosa comprende il prezzo?',
      de: 'Was ist im Preis inbegriffen?',
      ja: { t: '料金には何が含まれていますか', lec: 'りょうきんにはなにがふくまれていますか', rom: 'ryōkin ni wa nani ga fukumarete imasu ka' },
      ko: { t: '가격에 뭐가 포함돼 있어요?', rom: 'gagyeoge mwoga pohamdwae isseoyo?' },
      zh: { t: '这个价格包括什么？', rom: 'zhège jiàgé bāokuò shénme?' }
    },
    {
      id: 'hay-que-pagar-algo-mas', nivel: 2, grupo: 'Condiciones y firma',
      es: '¿Hay que pagar algo más?',
      en: 'Are there any extra fees?',
      fr: 'Il y a des frais en plus ?',
      it: 'Ci sono altre spese?',
      de: 'Gibt es noch zusätzliche Kosten?',
      ja: { t: 'ほかに費用はかかりますか', lec: 'ほかにひようはかかりますか', rom: 'hoka ni hiyō wa kakarimasu ka', nota: 'Al alquilar un piso se suman 礼金, la comisión de la agencia (仲介手数料) y a veces el cambio de cerradura.' },
      ko: { t: '추가 비용이 있어요?', rom: 'chuga biyongi isseoyo?' },
      zh: { t: '还有别的费用吗？', rom: 'hái yǒu bié de fèiyòng ma?' }
    },
    {
      id: 'puedo-darme-de-baja', nivel: 2, grupo: 'Condiciones y firma', sentido: 'de un contrato: gimnasio, móvil, internet',
      es: '¿Puedo darme de baja cuando quiera?',
      en: 'Can I cancel at any time?',
      fr: { t: 'Je peux résilier quand je veux ?', nota: 'résilier = rescindir un contrato.' },
      it: 'Posso disdire quando voglio?',
      de: { t: 'Kann ich jederzeit kündigen?', nota: 'Ojo con la Kündigungsfrist: el plazo de preaviso.' },
      ja: { t: 'いつでも解約できますか', lec: 'いつでもかいやくできますか', rom: 'itsu demo kaiyaku dekimasu ka' },
      ko: { t: '언제든지 해지할 수 있어요?', rom: 'eonjedeunji haejihal su isseoyo?' },
      zh: { t: '随时可以解约吗？', rom: 'suíshí kěyǐ jiěyuē ma?' }
    },
    {
      id: 'donde-firmo', nivel: 1, grupo: 'Condiciones y firma',
      es: '¿Dónde firmo?',
      en: 'Where do I sign?',
      fr: 'Où est-ce que je signe ?',
      it: 'Dove firmo?',
      de: 'Wo muss ich unterschreiben?',
      ja: { t: 'どこにサインすればいいですか', rom: 'doko ni sain sureba ii desu ka', nota: 'En los contratos japoneses se usa mucho el sello personal (印鑑); a los extranjeros suelen aceptarles la firma.' },
      ko: { t: '어디에 서명하면 돼요?', rom: 'eodie seomyeonghamyeon dwaeyo?', alt: [{ t: '어디에 사인하면 돼요?', rom: 'eodie sainhamyeon dwaeyo?', nota: 'Más coloquial.' }] },
      zh: { t: '在哪儿签字？', rom: 'zài nǎr qiānzì?' }
    }
  ]
});
