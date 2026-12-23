/* Vocabulario · Datos personales: formularios de hotel, inmigración y registros */
LINGO.tema('datos-personales', {
  claves: {
    ja: 'Los formularios japoneses piden a menudo ふりがな: cómo se lee tu nombre en kana. El orden habitual es apellido + nombre.',
    ko: 'En coreano el apellido también va primero: 김민수 es Kim (apellido) Min-su (nombre).',
    zh: 'En China el apellido va primero: 张伟 es Zhang (apellido) Wei (nombre). No inviertas el orden al rellenar un formulario.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'nombre-de-pila', nivel: 1, grupo: 'En un formulario', sentido: 'nombre de pila',
      es: { t: 'el nombre de pila', gen: 'm', ej: '¿Cuál es tu nombre de pila?' },
      en: { t: 'first name', ej: 'What\'s your first name?', alt: [{ t: 'given name', nota: 'Más formal o internacional en formularios.' }] },
      fr: { t: 'le prénom', gen: 'm', ej: 'Quel est ton prénom ?' },
      it: { t: 'il nome', gen: 'm', ej: 'Il mio nome è Marco.', nota: 'En formularios italianos nome suele ser el nombre de pila y cognome el apellido.' },
      de: { t: 'der Vorname', gen: 'm', pl: 'die Vornamen', ej: 'Mein Vorname ist Anna.' },
      ja: { t: '名前', lec: 'なまえ', rom: 'namae', aprox: true, ej: 'お名前は何ですか。', ejrom: 'onamae wa nan desu ka', nota: 'Vale para nombre y a veces nombre completo. En formularios oficiales se pide muchas veces 氏名 (shimei), nombre completo, y su ふりがな.', alt: [{ t: '下の名前', lec: 'したのなまえ', rom: 'shita no namae', nota: 'el nombre de pila, sin el apellido' }] },
      ko: { t: '이름', rom: 'ireum', aprox: true, ej: '이름이 뭐예요?', ejrom: 'ireumi mwoyeyo', nota: 'Vale para el nombre; el nombre completo formal es 성명 (seongmyeong).' },
      zh: { t: '名字', rom: 'míngzi', aprox: true, ej: '你叫什么名字？', ejrom: 'nǐ jiào shénme míngzi', nota: 'Al hablar suele ser el nombre completo. En formularios el nombre de pila es 名 (míng) y el completo 姓名 (xìngmíng).' }
    },
    {
      id: 'apellido', nivel: 1, grupo: 'En un formulario',
      nota: 'En China, Japón y Corea el orden habitual es apellido + nombre. En formularios internacionales conviene comprobar qué casilla es cuál.',
      es: { t: 'el apellido', gen: 'm', ej: '¿Cómo se escribe su apellido?' },
      en: { t: 'last name', ej: 'How do you spell your last name?', alt: [{ t: 'surname', nota: 'Más formal o habitual en documentos.' }, { t: 'family name', nota: 'Común en formularios internacionales.' }] },
      fr: { t: 'le nom de famille', gen: 'm', ej: 'Comment s\'écrit votre nom de famille ?', nota: 'En un formulario, nom solo suele significar el apellido; prénom es el nombre de pila.' },
      it: { t: 'il cognome', gen: 'm', ej: 'Come si scrive il suo cognome?' },
      de: { t: 'der Nachname', gen: 'm', pl: 'die Nachnamen', ej: 'Wie schreibt man Ihren Nachnamen?', alt: [{ t: 'der Familienname', gen: 'm', pl: 'die Familiennamen' }] },
      ja: { t: '苗字', lec: 'みょうじ', rom: 'myōji', ej: '苗字は田中です。', ejrom: 'myōji wa Tanaka desu', nota: 'En japonés va delante: 田中太郎: Tanaka es el apellido y Tarō el nombre.' },
      ko: { t: '성', rom: 'seong', ej: '제 성은 김이에요.', ejrom: 'je seongeun Gimieyo', nota: 'Va delante: 김민수 empieza por el apellido Kim.' },
      zh: { t: '姓', rom: 'xìng', ej: '我姓王。', ejrom: 'wǒ xìng Wáng', nota: 'Va delante: 张伟 empieza por el apellido Zhang. Preguntar "¿cómo se apellida?": 您贵姓?' }
    },
    {
      id: 'nacionalidad', nivel: 1, grupo: 'En un formulario',
      es: { t: 'la nacionalidad', gen: 'f', ej: '¿Cuál es su nacionalidad?' },
      en: { t: 'nationality', ej: 'What\'s your nationality?' },
      fr: { t: 'la nationalité', gen: 'f', ej: 'Quelle est votre nationalité ?' },
      it: { t: 'la cittadinanza', gen: 'f', ej: 'Ho la cittadinanza italiana.', nota: 'La casilla habitual en formularios. Nazionalità existe, pero puede sonar más amplio.', alt: [{ t: 'la nazionalità', gen: 'f' }] },
      de: { t: 'die Staatsangehörigkeit', gen: 'f', pl: 'die Staatsangehörigkeiten', ej: 'Ich habe die deutsche Staatsangehörigkeit.', nota: 'La palabra formal de los documentos; Nationalität también se entiende.', alt: [{ t: 'die Nationalität', gen: 'f', pl: 'die Nationalitäten' }] },
      ja: { t: '国籍', lec: 'こくせき', rom: 'kokuseki', ej: '国籍はスペインです。', ejrom: 'kokuseki wa Supein desu' },
      ko: { t: '국적', rom: 'gukjeok', ej: '국적이 어디예요?', ejrom: 'gukjeogi eodiyeyo' },
      zh: { t: '国籍', rom: 'guójí', ej: '你的国籍是什么？', ejrom: 'nǐ de guójí shì shénme' }
    },
    {
      id: 'edad', nivel: 1, grupo: 'En un formulario',
      es: { t: 'la edad', gen: 'f', ej: 'La edad no importa.' },
      en: { t: 'age', ej: 'Age is just a number.' },
      fr: { t: 'l\'âge', gen: 'm', ej: 'L\'âge n\'a pas d\'importance.' },
      it: { t: 'l\'età', gen: 'f', ej: 'L\'età non conta.' },
      de: { t: 'das Alter', gen: 'n', sinpl: true, ej: 'Das Alter spielt keine Rolle.', nota: 'En este sentido no se pluraliza en uso normal.' },
      ja: { t: '年齢', lec: 'ねんれい', rom: 'nenrei', ej: '年齢は関係ありません。', ejrom: 'nenrei wa kankei arimasen' },
      ko: { t: '나이', rom: 'nai', ej: '나이는 숫자에 불과해요.', ejrom: 'naineun sutjae bulgwahaeyo', alt: [{ t: '연령', rom: 'yeollyeong', nota: 'Más formal, propio de formularios.' }] },
      zh: { t: '年龄', rom: 'niánlíng', ej: '年龄不是问题。', ejrom: 'niánlíng bú shì wèntí' }
    },
    {
      id: 'fecha-de-nacimiento', nivel: 2, grupo: 'En un formulario',
      nota: 'En Japón, Corea y China los formularios suelen ordenar año-mes-día: 1990-05-12.',
      es: { t: 'la fecha de nacimiento', gen: 'f' },
      en: 'date of birth',
      fr: { t: 'la date de naissance', gen: 'f' },
      it: { t: 'la data di nascita', gen: 'f' },
      de: { t: 'das Geburtsdatum', gen: 'n', pl: 'die Geburtsdaten' },
      ja: { t: '生年月日', lec: 'せいねんがっぴ', rom: 'seinengappi', lit: 'año-mes-día de nacimiento' },
      ko: { t: '생년월일', rom: 'saengnyeonworil', lit: 'año-mes-día de nacimiento' },
      zh: { t: '出生日期', rom: 'chūshēng rìqī' }
    },
    {
      id: 'lugar-de-nacimiento', nivel: 2, grupo: 'En un formulario',
      es: { t: 'el lugar de nacimiento', gen: 'm' },
      en: 'place of birth',
      fr: { t: 'le lieu de naissance', gen: 'm' },
      it: { t: 'il luogo di nascita', gen: 'm' },
      de: { t: 'der Geburtsort', gen: 'm', pl: 'die Geburtsorte' },
      ja: { t: '出生地', lec: 'しゅっしょうち', rom: 'shusshōchi', nota: 'En documentos japoneses internos aparece a menudo 本籍 (honseki), el domicilio registral familiar, que no es exactamente lo mismo.' },
      ko: { t: '출생지', rom: 'chulsaengji' },
      zh: { t: '出生地', rom: 'chūshēngdì' }
    },
    {
      id: 'sexo', nivel: 2, grupo: 'En un formulario',
      es: { t: 'el sexo', gen: 'm' },
      en: 'sex',
      fr: { t: 'le sexe', gen: 'm' },
      it: { t: 'il sesso', gen: 'm' },
      de: { t: 'das Geschlecht', gen: 'n', pl: 'die Geschlechter' },
      ja: { t: '性別', lec: 'せいべつ', rom: 'seibetsu' },
      ko: { t: '성별', rom: 'seongbyeol' },
      zh: { t: '性别', rom: 'xìngbié' }
    },
    {
      id: 'estado-civil', nivel: 2, grupo: 'En un formulario',
      es: { t: 'el estado civil', gen: 'm' },
      en: 'marital status',
      fr: { t: 'la situation familiale', gen: 'f', aprox: true, nota: 'La casilla habitual para soltero/casado. État civil es más amplio: identidad y registro civil.', alt: [{ t: 'l\'état civil', gen: 'm', nota: 'En algunos formularios administrativos.' }] },
      it: { t: 'lo stato civile', gen: 'm' },
      de: { t: 'der Familienstand', gen: 'm', pl: 'die Familienstände' },
      ja: { t: '婚姻状況', lec: 'こんいんじょうきょう', rom: 'kon\'in jōkyō', lit: 'situación matrimonial', nota: 'En formularios también se ve 配偶者の有無 (haigūsha no umu), si tienes o no cónyuge.' },
      ko: { t: '혼인 여부', rom: 'honin yeobu', lit: 'si está casado o no', aprox: true, nota: 'Es la fórmula habitual de las casillas; no un sustantivo abstracto como en español.' },
      zh: { t: '婚姻状况', rom: 'hūnyīn zhuàngkuàng' }
    },
    {
      id: 'profesion-formulario', nivel: 2, grupo: 'En un formulario', sentido: 'profesión/ocupación en un formulario',
      es: { t: 'la profesión', gen: 'f' },
      en: { t: 'occupation', nota: 'La casilla típica de formularios; profession puede sonar a carrera cualificada.', alt: [{ t: 'profession' }] },
      fr: { t: 'la profession', gen: 'f' },
      it: { t: 'la professione', gen: 'f' },
      de: { t: 'der Beruf', gen: 'm', pl: 'die Berufe' },
      ja: { t: '職業', lec: 'しょくぎょう', rom: 'shokugyō' },
      ko: { t: '직업', rom: 'jigeop' },
      zh: { t: '职业', rom: 'zhíyè' }
    },
    {
      id: 'pasaporte-numero', nivel: 2, grupo: 'En un formulario', sentido: 'número de pasaporte',
      es: { t: 'el número de pasaporte', gen: 'm' },
      en: 'passport number',
      fr: { t: 'le numéro de passeport', gen: 'm' },
      it: { t: 'il numero di passaporto', gen: 'm' },
      de: { t: 'die Passnummer', gen: 'f', pl: 'die Passnummern', alt: [{ t: 'die Reisepassnummer', gen: 'f', pl: 'die Reisepassnummern' }] },
      ja: { t: '旅券番号', lec: 'りょけんばんごう', rom: 'ryoken bangō', nota: '旅券 es la palabra oficial para pasaporte; en la conversación se dice mucho パスポート.', alt: [{ t: 'パスポート番号', lec: 'パスポートばんごう', rom: 'pasupōto bangō' }] },
      ko: { t: '여권 번호', rom: 'yeogwon beonho' },
      zh: { t: '护照号码', rom: 'hùzhào hàomǎ' }
    },
    {
      id: 'telefono-de-contacto', nivel: 2, grupo: 'En un formulario',
      es: { t: 'el teléfono de contacto', gen: 'm' },
      en: { t: 'contact phone number', alt: [{ t: 'contact number', nota: 'Lo más compacto en formularios.' }] },
      fr: { t: 'le téléphone de contact', gen: 'm', alt: [{ t: 'le numéro de contact', gen: 'm' }] },
      it: { t: 'il recapito telefonico', gen: 'm', aprox: true, nota: 'La fórmula típica italiana de formularios; recapito también puede ser una dirección.' },
      de: { t: 'die Kontaktnummer', gen: 'f', pl: 'die Kontaktnummern', alt: [{ t: 'die Telefonnummer', gen: 'f', pl: 'die Telefonnummern' }] },
      ja: { t: '連絡先電話番号', lec: 'れんらくさきでんわばんごう', rom: 'renrakusaki denwa bangō', nota: '連絡先 (renrakusaki) a secas puede ser teléfono, correo u otro dato de contacto, según la casilla.' },
      ko: { t: '연락처', rom: 'yeollakcheo', aprox: true, nota: 'La palabra habitual de los formularios; cubre número y datos de contacto.' },
      zh: { t: '联系电话', rom: 'liánxì diànhuà' }
    },
    {
      id: 'codigo-postal', nivel: 2, grupo: 'En un formulario',
      es: { t: 'el código postal', gen: 'm' },
      en: { t: 'ZIP code', alt: [{ t: 'postcode', zona: 'Reino Unido' }, { t: 'postal code', nota: 'Neutro e internacional.' }] },
      fr: { t: 'le code postal', gen: 'm' },
      it: { t: 'il CAP', gen: 'm', nota: 'Sigla de codice di avviamento postale: lo que pone en formularios y direcciones.', alt: [{ t: 'il codice postale', gen: 'm', nota: 'se entiende, pero es menos habitual' }] },
      de: { t: 'die Postleitzahl', gen: 'f', pl: 'die Postleitzahlen', nota: 'En direcciones se abrevia PLZ.' },
      ja: { t: '郵便番号', lec: 'ゆうびんばんごう', rom: 'yūbin bangō' },
      ko: { t: '우편번호', rom: 'upyeon beonho' },
      zh: { t: '邮政编码', rom: 'yóuzhèng biānmǎ' }
    },
    {
      id: 'firma-formulario', nivel: 2, grupo: 'En un formulario',
      es: { t: 'la firma', gen: 'f' },
      en: 'signature',
      fr: { t: 'la signature', gen: 'f' },
      it: { t: 'la firma', gen: 'f' },
      de: { t: 'die Unterschrift', gen: 'f', pl: 'die Unterschriften' },
      ja: { t: '署名', lec: 'しょめい', rom: 'shomei', nota: 'En la vida diaria japonesa muchos documentos se sellan con el 判子 (hanko), el sello personal.', alt: [{ t: 'サイン', rom: 'sain', nota: 'Muy habitual en la conversación.' }] },
      ko: { t: '서명', rom: 'seomyeong', alt: [{ t: '사인', rom: 'sain', nota: 'Préstamo de sign, muy habitual.' }] },
      zh: { t: '签名', rom: 'qiānmíng', lit: 'firmar-nombre', nota: 'Vale para la firma y el acto de firmar. En China también tienen mucho valor los sellos 印章.' }
    },
    {
      id: 'motivo-del-viaje', nivel: 2, grupo: 'En un formulario',
      es: { t: 'el motivo del viaje', gen: 'm' },
      en: { t: 'purpose of travel', alt: [{ t: 'reason for travel', nota: 'Más literal; purpose of visit es típico en inmigración.' }] },
      fr: { t: 'le motif du voyage', gen: 'm' },
      it: { t: 'il motivo del viaggio', gen: 'm' },
      de: { t: 'der Reisezweck', gen: 'm', pl: 'die Reisezwecke' },
      ja: { t: '渡航目的', lec: 'とこうもくてき', rom: 'tokō mokuteki', nota: '渡航 es viajar al extranjero; en formularios de entrada es la fórmula habitual.', alt: [{ t: '旅行目的', lec: 'りょこうもくてき', rom: 'ryokō mokuteki', nota: 'Más general.' }] },
      ko: { t: '여행 목적', rom: 'yeohaeng mokjeok', alt: [{ t: '방문 목적', rom: 'bangmun mokjeok', nota: 'Habitual en tarjetas de entrada.' }] },
      zh: { t: '旅行目的', rom: 'lǚxíng mùdì' }
    }
  ]
});
