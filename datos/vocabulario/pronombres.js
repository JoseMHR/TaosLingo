/* Vocabulario · Pronombres y posesivos */
LINGO.tema('pronombres', {
  claves: {
    en: 'His/her miran al poseedor, no a lo poseído: his es "de él" y her es "de ella".',
    fr: 'Tu marca confianza; vous es el plural y también el "usted" seguro con una persona.',
    de: 'du es confianza y Sie (siempre con mayúscula) es la forma segura; sein/ihr siguen al poseedor, como his/her.',
    ja: 'Los pronombres se omiten muchísimo; "tú" directo puede sonar frío o demasiado íntimo: se prefiere nombre + さん o el cargo.',
    ko: 'También aquí se omite el pronombre o se usa nombre/cargo: 너 es solo informal y 당신 puede sonar íntimo o agresivo.',
    zh: '他, 她 y 它 se escriben distinto, pero se pronuncian igual: tā.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'yo', nivel: 1, grupo: 'Personas',
      es: { t: 'yo', ej: 'Yo soy de Madrid, ¿y tú?' },
      en: { t: 'I', ej: 'I live in London.', nota: 'Siempre va en mayúscula.' },
      fr: { t: 'je', ej: 'Je viens de Paris.', nota: 'Delante de vocal se hace j\': j\'aime.' },
      it: { t: 'io', ej: 'Io sono italiano, e tu?' },
      de: { t: 'ich', ej: 'Ich komme aus Berlin.' },
      ja: { t: '私', lec: 'わたし', rom: 'watashi', ej: '私は学生です。', ejrom: 'watashi wa gakusei desu', alt: [{ t: '僕', lec: 'ぼく', rom: 'boku', reg: 'informal', nota: 'lo usan sobre todo hombres y chicos' }] },
      ko: { t: '저', rom: 'jeo', reg: 'cortes', ej: '저는 학생이에요.', ejrom: 'jeoneun haksaeng-ieyo', nota: 'Forma humilde que acompaña a terminaciones corteses.', alt: [{ t: '나', rom: 'na', reg: 'informal' }] },
      zh: { t: '我', rom: 'wǒ', ej: '我是老师。', ejrom: 'wǒ shì lǎoshī' }
    },
    {
      id: 'tu', nivel: 1, grupo: 'Personas',
      es: { t: 'tú', ej: 'Y tú, ¿cómo te llamas?' },
      en: { t: 'you', ej: 'Do you speak English?' },
      fr: { t: 'tu', ej: 'Tu parles français ?' },
      it: { t: 'tu', ej: 'Tu sei di Roma?' },
      de: { t: 'du', ej: 'Du sprichst gut Deutsch.' },
      ja: { t: 'あなた', rom: 'anata', ej: 'あなたは学生ですか。', ejrom: 'anata wa gakusei desu ka', nota: 'Se usa mucho menos que "tú": según el contexto puede sonar distante o demasiado íntimo.' },
      ko: { t: '너', rom: 'neo', reg: 'informal', ej: '너는 이름이 뭐야?', ejrom: 'neoneun ireumi mwoya', nota: 'Solo con confianza o con alguien más joven.', alt: [{ t: '당신', rom: 'dangsin', nota: 'no es un "usted" seguro: puede sonar íntimo o desafiante' }] },
      zh: { t: '你', rom: 'nǐ', ej: '你是哪国人？', ejrom: 'nǐ shì nǎ guó rén' }
    },
    {
      id: 'usted', nivel: 1, grupo: 'Personas',
      es: { t: 'usted', ej: '¿Usted es el señor García?', nota: 'Se dirige a quien escucha, pero el verbo va como con él/ella.' },
      en: { t: 'you', ej: 'Can you help me, please?', nota: 'El inglés no marca la cortesía en el pronombre.' },
      fr: { t: 'vous', ej: 'Vous parlez espagnol ?' },
      it: { t: 'Lei', ej: 'Lei è il signor Rossi?', nota: 'En escritura cuidada lleva mayúscula; el verbo va en tercera persona.' },
      de: { t: 'Sie', ej: 'Sprechen Sie Englisch?', nota: 'Siempre con mayúscula; igual en singular y en plural.' },
      ja: { t: 'そちら', rom: 'sochira', aprox: true, ej: 'そちらのご都合はいかがですか。', ejrom: 'sochira no gotsugō wa ikaga desu ka', nota: 'Cortés en negocios, pero indirecto. En la vida real suele usarse el nombre o apellido + さん, o el cargo.' },
      ko: { t: '당신', rom: 'dangsin', aprox: true, ej: '당신을 사랑해요.', ejrom: 'dangsineul saranghaeyo', nota: 'No es seguro con desconocidos: puede sonar íntimo en pareja o agresivo en una discusión. Se omite o se usa nombre/cargo.' },
      zh: { t: '您', rom: 'nín', ej: '您贵姓？', ejrom: 'nín guìxìng' }
    },
    {
      id: 'el', nivel: 1, grupo: 'Personas',
      es: { t: 'él', ej: 'Él es mi hermano.' },
      en: { t: 'he', ej: 'He works in a bank.' },
      fr: { t: 'il', ej: 'Il habite à Lyon.' },
      it: { t: 'lui', ej: 'Lui è mio fratello.', alt: [{ t: 'egli', nota: 'literario o muy formal; casi no se usa al hablar' }] },
      de: { t: 'er', ej: 'Er kommt aus Spanien.' },
      ja: { t: '彼', lec: 'かれ', rom: 'kare', ej: '彼は医者です。', ejrom: 'kare wa isha desu', nota: 'A menudo se omite; también puede significar "novio".' },
      ko: { t: '그', rom: 'geu', ej: '그는 의사예요.', ejrom: 'geuneun uisayeyo', nota: 'Los coreanos omiten mucho los pronombres; 그 también es "ese".' },
      zh: { t: '他', rom: 'tā', ej: '他是我哥哥。', ejrom: 'tā shì wǒ gēge' }
    },
    {
      id: 'ella', nivel: 1, grupo: 'Personas',
      es: { t: 'ella', ej: 'Ella habla tres idiomas.' },
      en: { t: 'she', ej: 'She speaks three languages.' },
      fr: { t: 'elle', ej: 'Elle parle trois langues.' },
      it: { t: 'lei', ej: 'Lei parla tre lingue.', nota: 'En minúscula es "ella"; Lei con mayúscula es el trato de cortesía.' },
      de: { t: 'sie', ej: 'Sie spricht drei Sprachen.' },
      ja: { t: '彼女', lec: 'かのじょ', rom: 'kanojo', ej: '彼女は先生です。', ejrom: 'kanojo wa sensei desu', nota: 'También puede significar "novia".' },
      ko: { t: '그녀', rom: 'geunyeo', ej: '그녀는 선생님이에요.', ejrom: 'geunyeoneun seonsaengnimieyo', nota: 'Más de la escritura que de la conversación; a menudo se omite.' },
      zh: { t: '她', rom: 'tā', ej: '她会说三种语言。', ejrom: 'tā huì shuō sān zhǒng yǔyán' }
    },
    {
      id: 'nosotros', nivel: 1, grupo: 'Personas',
      es: { t: 'nosotros', ej: 'Nosotros vivimos en Sevilla.', alt: [{ t: 'nosotras', nota: 'si el grupo es solo de mujeres' }] },
      en: { t: 'we', ej: 'We live in Seville.' },
      fr: { t: 'nous', ej: 'Nous habitons à Séville.' },
      it: { t: 'noi', ej: 'Noi abitiamo a Siviglia.' },
      de: { t: 'wir', ej: 'Wir wohnen in Sevilla.' },
      ja: { t: '私たち', lec: 'わたしたち', rom: 'watashitachi', ej: '私たちは友達です。', ejrom: 'watashitachi wa tomodachi desu' },
      ko: { t: '저희', rom: 'jeohui', reg: 'cortes', ej: '저희는 스페인에서 왔어요.', ejrom: 'jeohuineun Seupeineseo wasseoyo', nota: 'Forma humilde y segura con desconocidos.', alt: [{ t: '우리', rom: 'uri', nota: 'neutra o informal' }] },
      zh: { t: '我们', rom: 'wǒmen', ej: '我们是朋友。', ejrom: 'wǒmen shì péngyou' }
    },
    {
      id: 'vosotros', nivel: 1, grupo: 'Personas',
      es: { t: 'vosotros', ej: '¿Vosotros venís esta noche?', nota: 'En España es el plural informal; en Latinoamérica se usa ustedes para todo.', alt: [{ t: 'vosotras', nota: 'si el grupo es solo de mujeres' }] },
      en: { t: 'you', ej: 'Are you coming tonight?', alt: [{ t: 'you all', nota: 'si hace falta marcar el plural' }] },
      fr: { t: 'vous', ej: 'Vous venez ce soir ?' },
      it: { t: 'voi', ej: 'Voi venite stasera?' },
      de: { t: 'ihr', ej: 'Kommt ihr heute Abend?' },
      ja: { t: 'あなたたち', rom: 'anatatachi', ej: 'あなたたちはどこから来ましたか。', ejrom: 'anatatachi wa doko kara kimashita ka', nota: 'Correcto, pero algo directo; no se usa tanto como "vosotros" en español.' },
      ko: { t: '너희', rom: 'neohui', reg: 'informal', ej: '너희 오늘 밤에 와?', ejrom: 'neohui oneul bame wa' },
      zh: { t: '你们', rom: 'nǐmen', ej: '你们今晚来吗？', ejrom: 'nǐmen jīnwǎn lái ma' }
    },
    {
      id: 'ustedes', nivel: 1, grupo: 'Personas',
      es: { t: 'ustedes', ej: '¿Ustedes quieren algo de beber?', nota: 'En España es plural cortés; en Latinoamérica es el plural general.' },
      en: { t: 'you', ej: 'Would you like something to drink?', alt: [{ t: 'you all', nota: 'si hace falta marcar el plural' }] },
      fr: { t: 'vous', ej: 'Vous voulez boire quelque chose ?' },
      it: { t: 'voi', ej: 'Cosa prendete voi?', nota: 'Es el plural normal también con cortesía.', alt: [{ t: 'Loro', reg: 'cortes', nota: 'muy formal y poco frecuente' }] },
      de: { t: 'Sie', ej: 'Möchten Sie etwas trinken?' },
      ja: { t: '皆さん', lec: 'みなさん', rom: 'minasan', aprox: true, lit: 'todos ustedes', ej: '皆さん、こんにちは。', ejrom: 'minasan, konnichiwa', nota: 'Es la manera natural de dirigirse a un grupo.' },
      ko: { t: '여러분', rom: 'yeoreobun', aprox: true, lit: 'todos ustedes', ej: '여러분, 안녕하세요.', ejrom: 'yeoreobun, annyeonghaseyo', nota: 'Es la manera normal y cortés de dirigirse a un grupo.' },
      zh: { t: '你们', rom: 'nǐmen', ej: '你们想喝点什么？', ejrom: 'nǐmen xiǎng hē diǎn shénme', nota: 'No se usa 您们 en la conversación normal; la cortesía se marca en el resto de la frase.' }
    },
    {
      id: 'ellos', nivel: 1, grupo: 'Personas',
      es: { t: 'ellos', ej: 'Ellos viven en México.', alt: [{ t: 'ellas', nota: 'si el grupo es solo de mujeres' }] },
      en: { t: 'they', ej: 'They live in Mexico.' },
      fr: { t: 'ils', ej: 'Ils habitent au Mexique.', alt: [{ t: 'elles', nota: 'si el grupo es solo de mujeres' }] },
      it: { t: 'loro', ej: 'Loro abitano in Messico.' },
      de: { t: 'sie', ej: 'Morgen kommen sie zu uns.', nota: 'Igual que "ella"; el verbo y el contexto dicen si es plural.' },
      ja: { t: '彼ら', lec: 'かれら', rom: 'karera', ej: '彼らは私の同僚です。', ejrom: 'karera wa watashi no dōryō desu', nota: 'Para hombres o grupos mixtos; para un grupo de mujeres, 彼女たち (kanojotachi). En conversación se suele omitir.' },
      ko: { t: '그들', rom: 'geudeul', ej: '그들은 제 동료예요.', ejrom: 'geudeureun je dongnyoyeyo', nota: 'Correcto, pero en conversación se omite o se usa el sustantivo.' },
      zh: { t: '他们', rom: 'tāmen', ej: '他们是我的同事。', ejrom: 'tāmen shì wǒ de tóngshì', alt: [{ t: '她们', rom: 'tāmen', nota: 'si el grupo es solo de mujeres; suena igual' }] }
    },

    {
      id: 'mi-mio', nivel: 1, grupo: 'Posesivos', sentido: 'de mí',
      es: { t: 'mi', ej: 'Mi hermano vive en Berlín.', alt: [{ t: 'mío', nota: 'tras el sustantivo o solo: un amigo mío, el mío' }] },
      en: { t: 'my', ej: 'My brother lives in Berlin.', alt: [{ t: 'mine', nota: 'como pronombre: el mío' }] },
      fr: { t: 'mon', ej: 'Mon frère habite à Paris.', nota: 'Concuerda con lo poseído: mon (masc.), ma (fem.), mes (plural).', alt: [{ t: 'le mien', nota: 'como pronombre; cambia: la mienne…' }] },
      it: { t: 'mio', ej: 'Il mio telefono è nuovo.', nota: 'Concuerda (mio/mia/miei/mie) y normalmente lleva artículo: il mio libro.' },
      de: { t: 'mein', ej: 'Mein Bruder wohnt in Berlin.', nota: 'Cambia la terminación por género, caso y número. Como pronombre: meiner/meine/meins.' },
      ja: { t: '私の', lec: 'わたしの', rom: 'watashi no', ej: '私の名前はアナです。', ejrom: 'watashi no namae wa Ana desu' },
      ko: { t: '제', rom: 'je', reg: 'cortes', ej: '제 이름은 아나예요.', ejrom: 'je ireumeun Anayeyo', nota: 'Contracción de 저의, la forma humilde.', alt: [{ t: '저의', rom: 'jeoui' }, { t: '내', rom: 'nae', reg: 'informal' }] },
      zh: { t: '我的', rom: 'wǒ de', ej: '这是我的书。', ejrom: 'zhè shì wǒ de shū' }
    },
    {
      id: 'tu-tuyo', nivel: 1, grupo: 'Posesivos', sentido: 'de ti',
      es: { t: 'tu', ej: '¿Esta es tu mochila?', alt: [{ t: 'tuyo', nota: 'tras el sustantivo o solo: un amigo tuyo, el tuyo' }] },
      en: { t: 'your', ej: 'Is this your bag?', alt: [{ t: 'yours', nota: 'como pronombre: el tuyo' }] },
      fr: { t: 'ton', ej: 'C\'est ton sac ?', nota: 'Concuerda con lo poseído: ton (masc.), ta (fem.), tes (plural).', alt: [{ t: 'le tien', nota: 'como pronombre; cambia: la tienne…' }] },
      it: { t: 'tuo', ej: 'È il tuo zaino?', nota: 'Concuerda (tuo/tua/tuoi/tue) y normalmente lleva artículo.' },
      de: { t: 'dein', ej: 'Ist das dein Rucksack?', nota: 'Cambia la terminación por género, caso y número.' },
      ja: { t: 'あなたの', rom: 'anata no', ej: 'これはあなたの本ですか。', ejrom: 'kore wa anata no hon desu ka', nota: 'Correcto, pero como あなた se evita más que en español.' },
      ko: { t: '네', rom: 'ne', reg: 'informal', ej: '이거 네 가방이야?', ejrom: 'igeo ne gabang-iya', nota: 'Contracción de 너의. En la pronunciación suele acercarse a ni para distinguirlo de 내 (mi).', alt: [{ t: '너의', rom: 'neoui', reg: 'informal' }] },
      zh: { t: '你的', rom: 'nǐ de', ej: '这是你的包吗？', ejrom: 'zhè shì nǐ de bāo ma' }
    },
    {
      id: 'su-de-el', nivel: 1, grupo: 'Posesivos', sentido: 'de él',
      es: { t: 'su', ej: 'Su hermano es médico.', alt: [{ t: 'suyo', nota: 'tras el sustantivo o solo; sigue sin decir si es de él o de ella' }] },
      en: { t: 'his', ej: 'His brother is a doctor.', nota: 'Es "de él" porque el poseedor es hombre; no cambia según lo poseído.' },
      fr: { t: 'son', ej: 'Son frère est médecin.', nota: 'Mira al sustantivo poseído (son/sa/ses), no al sexo del dueño.', alt: [{ t: 'le sien', nota: 'como pronombre; cambia: la sienne…' }] },
      it: { t: 'suo', ej: 'Suo fratello è medico.', nota: 'Concuerda con lo poseído (suo/sua/suoi/sue), no con el dueño.' },
      de: { t: 'sein', ej: 'Sein Bruder ist Arzt.', nota: 'Es "de él" por el poseedor, como his; luego cambia la terminación según lo poseído.' },
      ja: { t: '彼の', lec: 'かれの', rom: 'kare no', ej: '彼の兄は医者です。', ejrom: 'kare no ani wa isha desu' },
      ko: { t: '그의', rom: 'geuui', ej: '그의 형은 의사예요.', ejrom: 'geuui hyeong-eun uisayeyo' },
      zh: { t: '他的', rom: 'tā de', ej: '他的哥哥是医生。', ejrom: 'tā de gēge shì yīshēng' }
    },
    {
      id: 'su-de-ella', nivel: 1, grupo: 'Posesivos', sentido: 'de ella',
      es: { t: 'su', ej: 'Su hermano vive en Roma.', alt: [{ t: 'suyo', nota: 'igual que para "de él"; el español no lo distingue' }] },
      en: { t: 'her', ej: 'Her brother lives in Rome.', nota: 'Es "de ella" porque la poseedora es mujer.', alt: [{ t: 'hers', nota: 'como pronombre: el suyo' }] },
      fr: { t: 'son', ej: 'Son frère habite à Rome.', nota: 'Exactamente igual que para "de él": lo manda el sustantivo poseído.', alt: [{ t: 'le sien', nota: 'como pronombre; cambia: la sienne…' }] },
      it: { t: 'suo', ej: 'Suo fratello vive a Roma.', nota: 'Igual que para "de él": concuerda con lo poseído.' },
      de: { t: 'ihr', ej: 'Ihr Bruder wohnt in Rom.', nota: 'Es "de ella" por la poseedora, como her; en minúscula.' },
      ja: { t: '彼女の', lec: 'かのじょの', rom: 'kanojo no', ej: '彼女の兄はローマに住んでいます。', ejrom: 'kanojo no ani wa Rōma ni sunde imasu' },
      ko: { t: '그녀의', rom: 'geunyeoui', ej: '그녀의 오빠는 로마에 살아요.', ejrom: 'geunyeoui oppaneun Roma-e sarayo' },
      zh: { t: '她的', rom: 'tā de', ej: '她的哥哥住在罗马。', ejrom: 'tā de gēge zhù zài Luómǎ', nota: 'Se escribe distinto de 他的, pero suena igual.' }
    },
    {
      id: 'nuestro', nivel: 1, grupo: 'Posesivos',
      es: { t: 'nuestro', ej: 'Nuestro piso es pequeño.' },
      en: { t: 'our', ej: 'Our apartment is small.', alt: [{ t: 'ours', nota: 'como pronombre: el nuestro' }] },
      fr: { t: 'notre', ej: 'Notre appartement est petit.', nota: 'notre con lo poseído en singular; nos en plural.', alt: [{ t: 'le nôtre', nota: 'como pronombre' }] },
      it: { t: 'nostro', ej: 'Il nostro appartamento è piccolo.', nota: 'Concuerda (nostro/nostra/nostri/nostre) y normalmente lleva artículo.' },
      de: { t: 'unser', ej: 'Unsere Wohnung ist klein.', nota: 'Cambia la terminación por género, caso y número.' },
      ja: { t: '私たちの', lec: 'わたしたちの', rom: 'watashitachi no', ej: '私たちの家は小さいです。', ejrom: 'watashitachi no ie wa chiisai desu' },
      ko: { t: '저희', rom: 'jeohui', reg: 'cortes', ej: '저희 집은 작아요.', ejrom: 'jeohui jibeun jagayo', nota: 'Forma humilde; al hablar se omite 의 (저희 집). Si incluye a quien escucha, 우리.', alt: [{ t: '우리', rom: 'uri', nota: 'neutra; también afectiva: 우리 엄마 (mi madre)' }, { t: '우리의', rom: 'uriui', nota: 'más escrito' }] },
      zh: { t: '我们的', rom: 'wǒmen de', ej: '我们的老师很好。', ejrom: 'wǒmen de lǎoshī hěn hǎo' }
    },
    {
      id: 'vuestro', nivel: 1, grupo: 'Posesivos',
      es: { t: 'vuestro', ej: '¿Vuestro hotel está lejos?', nota: 'Plural informal en España; en Latinoamérica se usa "su" o "de ustedes".' },
      en: { t: 'your', ej: 'Is your hotel far?', alt: [{ t: 'yours', nota: 'como pronombre' }] },
      fr: { t: 'votre', ej: 'Votre hôtel est loin ?', nota: 'También es posesivo de cortesía; votre con lo poseído en singular y vos en plural.', alt: [{ t: 'le vôtre', nota: 'como pronombre' }] },
      it: { t: 'vostro', ej: 'Il vostro albergo è lontano?', nota: 'Concuerda (vostro/vostra/vostri/vostre) y normalmente lleva artículo.' },
      de: { t: 'euer', ej: 'Ist euer Hotel weit weg?', nota: 'Cambia la terminación: euer Buch, eure Bücher.' },
      ja: { t: 'あなたたちの', rom: 'anatatachi no', ej: 'あなたたちの家はどこですか。', ejrom: 'anatatachi no ie wa doko desu ka' },
      ko: { t: '너희', rom: 'neohui', reg: 'informal', ej: '너희 호텔은 멀어?', ejrom: 'neohui hotereun meoreo', nota: 'Al hablar se omite 의: 너희 집.', alt: [{ t: '너희의', rom: 'neohuiui', reg: 'informal', nota: 'más escrito' }] },
      zh: { t: '你们的', rom: 'nǐmen de', ej: '你们的酒店远吗？', ejrom: 'nǐmen de jiǔdiàn yuǎn ma' }
    },
    {
      id: 'su-de-ellos', nivel: 1, grupo: 'Posesivos', sentido: 'de ellos',
      es: { t: 'su', ej: 'Mis vecinos venden su casa.', alt: [{ t: 'suyo', nota: 'igual que para otros dueños; el contexto lo aclara' }] },
      en: { t: 'their', ej: 'My neighbors are selling their house.', alt: [{ t: 'theirs', nota: 'como pronombre' }] },
      fr: { t: 'leur', ej: 'Mes voisins vendent leur maison.', nota: 'leur con lo poseído en singular; leurs en plural.', alt: [{ t: 'le leur', nota: 'como pronombre' }] },
      it: { t: 'loro', ej: 'I miei vicini vendono la loro casa.', nota: 'No cambia por género ni número; normalmente lleva artículo: il loro libro, la loro casa.' },
      de: { t: 'ihr', ej: 'Meine Nachbarn verkaufen ihr Haus.', nota: 'En minúscula es "de ellos"; Ihr con mayúscula es "de usted/ustedes".' },
      ja: { t: '彼らの', lec: 'かれらの', rom: 'karera no', ej: '彼らの家は大きいです。', ejrom: 'karera no ie wa ōkii desu' },
      ko: { t: '그들의', rom: 'geudeurui', ej: '그들의 집은 커요.', ejrom: 'geudeurui jibeun keoyo' },
      zh: { t: '他们的', rom: 'tāmen de', ej: '他们的房子很大。', ejrom: 'tāmen de fángzi hěn dà' }
    }
  ]
});
