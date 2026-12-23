/* Vocabulario · Animales */
LINGO.tema('animales', {
  claves: {
    de: 'Aprende cada sustantivo con su artículo y su plural: no hay una regla fiable.',
    fr: 'Con l\' delante no se ve el género: fíjate en la marca.',
    ja: 'Sin género, sin artículos y sin plural: 犬 es "perro" y también "perros".',
    ko: 'La carne suele ser el animal + 고기 (gogi, carne): 돼지 (cerdo) → 돼지고기; 소 (vaca) → 소고기.',
    zh: 'Para contar animales se usa un clasificador: 一只猫 (yì zhī māo), un gato.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'perro', nivel: 1,
      es: { t: 'el perro', gen: 'm', ej: 'Mi perro es muy cariñoso.' },
      en: { t: 'dog', ej: 'My dog is very friendly.' },
      fr: { t: 'le chien', gen: 'm', ej: 'Mon chien est très gentil.' },
      it: { t: 'il cane', gen: 'm', ej: 'Il mio cane è molto affettuoso.' },
      de: { t: 'der Hund', gen: 'm', pl: 'die Hunde', ej: 'Mein Hund ist sehr lieb.' },
      ja: { t: '犬', lec: 'いぬ', rom: 'inu', ej: '犬が好きです。', ejrom: 'inu ga suki desu' },
      ko: { t: '개', rom: 'gae', ej: '개를 좋아해요.', ejrom: 'gaereul joahaeyo', alt: [{ t: '강아지', rom: 'gangaji', nota: 'cachorro; en el habla diaria, también el perro de compañía' }] },
      zh: { t: '狗', rom: 'gǒu', ej: '我很喜欢狗。', ejrom: 'wǒ hěn xǐhuan gǒu' }
    },
    {
      id: 'gato', nivel: 1,
      es: { t: 'el gato', gen: 'm', ej: 'El gato duerme en el sofá.' },
      en: { t: 'cat', ej: 'The cat is sleeping on the sofa.' },
      fr: { t: 'le chat', gen: 'm', ej: 'Le chat dort sur le canapé.' },
      it: { t: 'il gatto', gen: 'm', ej: 'Il gatto dorme sul divano.' },
      de: { t: 'die Katze', gen: 'f', pl: 'die Katzen', ej: 'Die Katze schläft auf dem Sofa.' },
      ja: { t: '猫', lec: 'ねこ', rom: 'neko', ej: '猫がソファで寝ています。', ejrom: 'neko ga sofa de nete imasu' },
      ko: { t: '고양이', rom: 'goyangi', ej: '고양이가 소파에서 자요.', ejrom: 'goyangiga sopaeseo jayo' },
      zh: { t: '猫', rom: 'māo', ej: '猫在沙发上睡觉。', ejrom: 'māo zài shāfā shang shuìjiào', nota: 'El mismo carácter que en japonés, con otra pronunciación.' }
    },
    {
      id: 'pajaro', nivel: 2,
      es: { t: 'el pájaro', gen: 'm' },
      en: 'bird',
      fr: { t: 'l\'oiseau', gen: 'm' },
      it: { t: 'l\'uccello', gen: 'm' },
      de: { t: 'der Vogel', gen: 'm', pl: 'die Vögel' },
      ja: { t: '鳥', lec: 'とり', rom: 'tori' },
      ko: { t: '새', rom: 'sae' },
      zh: { t: '鸟', rom: 'niǎo' }
    },
    {
      id: 'pez', nivel: 2, nota: 'Español y coreano distinguen el animal vivo del alimento; el resto usa la misma palabra.',
      es: { t: 'el pez', gen: 'm', nota: 'Como comida: el pescado.' },
      en: 'fish',
      fr: { t: 'le poisson', gen: 'm' },
      it: { t: 'il pesce', gen: 'm' },
      de: { t: 'der Fisch', gen: 'm', pl: 'die Fische' },
      ja: { t: '魚', lec: 'さかな', rom: 'sakana' },
      ko: { t: '물고기', rom: 'mulgogi', nota: 'Como comida: 생선 (saengseon).' },
      zh: { t: '鱼', rom: 'yú', nota: 'Ojo: suena casi igual que 雨 (yǔ, lluvia): cambia solo el tono.' }
    },
    {
      id: 'caballo', nivel: 2,
      es: { t: 'el caballo', gen: 'm' },
      en: 'horse',
      fr: { t: 'le cheval', gen: 'm', nota: 'Plural irregular: les chevaux.' },
      it: { t: 'il cavallo', gen: 'm' },
      de: { t: 'das Pferd', gen: 'n', pl: 'die Pferde' },
      ja: { t: '馬', lec: 'うま', rom: 'uma' },
      ko: { t: '말', rom: 'mal', nota: 'Ojo: la misma palabra es "palabra, idioma".' },
      zh: { t: '马', rom: 'mǎ', nota: 'Ojo: suena casi igual que 妈 (mā, mamá): cambia solo el tono.' }
    },
    {
      id: 'vaca', nivel: 2,
      es: { t: 'la vaca', gen: 'f' },
      en: 'cow',
      fr: { t: 'la vache', gen: 'f' },
      it: { t: 'la mucca', gen: 'f', alt: [{ t: 'la vacca', gen: 'f', nota: 'más técnico' }] },
      de: { t: 'die Kuh', gen: 'f', pl: 'die Kühe' },
      ja: { t: '牛', lec: 'うし', rom: 'ushi', nota: 'Vale para vaca, toro y buey: el sexo no importa.' },
      ko: { t: '소', rom: 'so' },
      zh: { t: '牛', rom: 'niú', nota: 'Vale para vaca y toro; la vaca exacta es 母牛 (mǔniú).' }
    },
    {
      id: 'cerdo', nivel: 2, sentido: 'el animal', nota: 'La carne, en el tema de comida.',
      es: { t: 'el cerdo', gen: 'm' },
      en: 'pig',
      fr: { t: 'le cochon', gen: 'm', alt: [{ t: 'le porc', gen: 'm', nota: 'más para la carne y lo técnico' }] },
      it: { t: 'il maiale', gen: 'm' },
      de: { t: 'das Schwein', gen: 'n', pl: 'die Schweine' },
      ja: { t: '豚', lec: 'ぶた', rom: 'buta', nota: '豚 es el cerdo doméstico; 猪 (inoshishi) es el jabalí.' },
      ko: { t: '돼지', rom: 'dwaeji' },
      zh: { t: '猪', rom: 'zhū' }
    },
    {
      id: 'pollo', nivel: 2, sentido: 'el animal', nota: 'El animal de la granja; la carne y el plato van en el tema de comida.',
      es: { t: 'la gallina', gen: 'f', nota: 'El animal de granja es la gallina; el pollo es la cría y la carne.', alt: [{ t: 'el pollo', gen: 'm', nota: 'la cría y la carne' }, { t: 'el gallo', gen: 'm', nota: 'el macho' }] },
      en: 'chicken',
      fr: { t: 'la poule', gen: 'f', alt: [{ t: 'le poulet', gen: 'm', nota: 'el joven y la carne' }] },
      it: { t: 'la gallina', gen: 'f', alt: [{ t: 'il pollo', gen: 'm', nota: 'la cría y, sobre todo, la carne' }, { t: 'il gallo', gen: 'm', nota: 'el macho' }] },
      de: { t: 'das Huhn', gen: 'n', pl: 'die Hühner', alt: [{ t: 'das Hähnchen', gen: 'n', pl: 'die Hähnchen', nota: 'el joven y el asado' }] },
      ja: { t: '鶏', lec: 'にわとり', rom: 'niwatori', lit: 'patio pájaro' },
      ko: { t: '닭', rom: 'dak' },
      zh: { t: '鸡', rom: 'jī', nota: 'Vale para el animal y la carne, como en inglés.' }
    },
    {
      id: 'oveja', nivel: 2,
      es: { t: 'la oveja', gen: 'f' },
      en: 'sheep',
      fr: { t: 'le mouton', gen: 'm', nota: 'Es la palabra general y es masculina aunque sea hembra; la oveja hembra es la brebis.' },
      it: { t: 'la pecora', gen: 'f' },
      de: { t: 'das Schaf', gen: 'n', pl: 'die Schafe' },
      ja: { t: '羊', lec: 'ひつじ', rom: 'hitsuji' },
      ko: { t: '양', rom: 'yang' },
      zh: { t: '羊', rom: 'yáng', nota: 'Vale también para la cabra: la oveja exacta es 绵羊 (miányáng) y la cabra 山羊 (shānyáng).' }
    },
    {
      id: 'conejo', nivel: 2,
      es: { t: 'el conejo', gen: 'm' },
      en: 'rabbit',
      fr: { t: 'le lapin', gen: 'm' },
      it: { t: 'il coniglio', gen: 'm' },
      de: { t: 'das Kaninchen', gen: 'n', pl: 'die Kaninchen', alt: [{ t: 'der Hase', gen: 'm', pl: 'die Hasen', nota: 'técnicamente la liebre, pero muy usado' }] },
      ja: { t: '兎', lec: 'うさぎ', rom: 'usagi', nota: 'El kanji es raro en la escritura diaria: se ve mucho en hiragana, うさぎ.' },
      ko: { t: '토끼', rom: 'tokki' },
      zh: { t: '兔子', rom: 'tùzi' }
    },
    {
      id: 'raton', nivel: 2,
      es: { t: 'el ratón', gen: 'm' },
      en: 'mouse',
      fr: { t: 'la souris', gen: 'f' },
      it: { t: 'il topo', gen: 'm' },
      de: { t: 'die Maus', gen: 'f', pl: 'die Mäuse' },
      ja: { t: '鼠', lec: 'ねずみ', rom: 'nezumi', nota: 'En el habla diaria vale para ratón y rata; suele escribirse en katakana, ネズミ.' },
      ko: { t: '쥐', rom: 'jwi', nota: 'Vale para ratón y rata.' },
      zh: { t: '老鼠', rom: 'lǎoshǔ', lit: 'viejo ratón', nota: 'Ese 老 (lǎo, viejo) es un prefijo sin idea de edad, como en 老虎 (tigre).' }
    },
    {
      id: 'oso', nivel: 2,
      es: { t: 'el oso', gen: 'm' },
      en: 'bear',
      fr: { t: 'l\'ours', gen: 'm' },
      it: { t: 'l\'orso', gen: 'm' },
      de: { t: 'der Bär', gen: 'm', pl: 'die Bären' },
      ja: { t: '熊', lec: 'くま', rom: 'kuma' },
      ko: { t: '곰', rom: 'gom' },
      zh: { t: '熊', rom: 'xióng' }
    },
    {
      id: 'leon', nivel: 2,
      es: { t: 'el león', gen: 'm' },
      en: 'lion',
      fr: { t: 'le lion', gen: 'm' },
      it: { t: 'il leone', gen: 'm' },
      de: { t: 'der Löwe', gen: 'm', pl: 'die Löwen' },
      ja: { t: 'ライオン', rom: 'raion', alt: [{ t: '獅子', lec: 'しし', rom: 'shishi', nota: 'la palabra tradicional, hoy en dichos y arte' }] },
      ko: { t: '사자', rom: 'saja' },
      zh: { t: '狮子', rom: 'shīzi' }
    },
    {
      id: 'tigre', nivel: 2,
      es: { t: 'el tigre', gen: 'm' },
      en: 'tiger',
      fr: { t: 'le tigre', gen: 'm' },
      it: { t: 'la tigre', gen: 'f', nota: 'Femenino en italiano, masculino en el resto de lenguas romances.' },
      de: { t: 'der Tiger', gen: 'm', pl: 'die Tiger' },
      ja: { t: '虎', lec: 'とら', rom: 'tora' },
      ko: { t: '호랑이', rom: 'horangi', nota: 'Animal símbolo de Corea: aparece en cuentos y mascotas por todas partes.' },
      zh: { t: '老虎', rom: 'lǎohǔ' }
    },
    {
      id: 'elefante', nivel: 3,
      es: { t: 'el elefante', gen: 'm' },
      en: 'elephant',
      fr: { t: 'l\'éléphant', gen: 'm' },
      it: { t: 'l\'elefante', gen: 'm' },
      de: { t: 'der Elefant', gen: 'm', pl: 'die Elefanten' },
      ja: { t: '象', lec: 'ぞう', rom: 'zō' },
      ko: { t: '코끼리', rom: 'kokkiri', lit: 'nariz larga' },
      zh: { t: '大象', rom: 'dàxiàng', lit: 'grande elefante' }
    },
    {
      id: 'mono', nivel: 2,
      es: { t: 'el mono', gen: 'm' },
      en: 'monkey',
      fr: { t: 'le singe', gen: 'm' },
      it: { t: 'la scimmia', gen: 'f' },
      de: { t: 'der Affe', gen: 'm', pl: 'die Affen' },
      ja: { t: '猿', lec: 'さる', rom: 'saru' },
      ko: { t: '원숭이', rom: 'wonsungi' },
      zh: { t: '猴子', rom: 'hóuzi' }
    },
    {
      id: 'serpiente', nivel: 3,
      es: { t: 'la serpiente', gen: 'f' },
      en: 'snake',
      fr: { t: 'le serpent', gen: 'm' },
      it: { t: 'il serpente', gen: 'm' },
      de: { t: 'die Schlange', gen: 'f', pl: 'die Schlangen' },
      ja: { t: '蛇', lec: 'へび', rom: 'hebi' },
      ko: { t: '뱀', rom: 'baem' },
      zh: { t: '蛇', rom: 'shé' }
    },
    {
      id: 'tortuga', nivel: 3,
      es: { t: 'la tortuga', gen: 'f' },
      en: { t: 'turtle', alt: [{ t: 'tortoise', nota: 'la de tierra' }] },
      fr: { t: 'la tortue', gen: 'f' },
      it: { t: 'la tartaruga', gen: 'f' },
      de: { t: 'die Schildkröte', gen: 'f', pl: 'die Schildkröten', lit: 'escudo-sapo' },
      ja: { t: '亀', lec: 'かめ', rom: 'kame', nota: 'Símbolo de larga vida: sale en felicitaciones y en el cuento de Urashima Tarō.' },
      ko: { t: '거북이', rom: 'geobugi' },
      zh: { t: '乌龟', rom: 'wūguī', lit: 'negro tortuga' }
    },
    {
      id: 'pato', nivel: 3,
      es: { t: 'el pato', gen: 'm' },
      en: 'duck',
      fr: { t: 'le canard', gen: 'm' },
      it: { t: 'l\'anatra', gen: 'f' },
      de: { t: 'die Ente', gen: 'f', pl: 'die Enten' },
      ja: { t: '鴨', lec: 'かも', rom: 'kamo', nota: '鴨 es el pato salvaje; el doméstico, el de granja o de estanque, es アヒル (ahiru).', alt: [{ t: 'アヒル', rom: 'ahiru', nota: 'el pato doméstico' }] },
      ko: { t: '오리', rom: 'ori' },
      zh: { t: '鸭子', rom: 'yāzi' }
    },
    {
      id: 'mosca', nivel: 3,
      es: { t: 'la mosca', gen: 'f' },
      en: 'fly',
      fr: { t: 'la mouche', gen: 'f' },
      it: { t: 'la mosca', gen: 'f' },
      de: { t: 'die Fliege', gen: 'f', pl: 'die Fliegen' },
      ja: { t: 'はえ', rom: 'hae', nota: 'El kanji 蝿 existe, pero es tan raro que se escribe en hiragana.' },
      ko: { t: '파리', rom: 'pari', nota: 'Ojo: suena igual que la capital de Francia.' },
      zh: { t: '苍蝇', rom: 'cāngying' }
    },
    {
      id: 'zorro', nivel: 2,
      es: { t: 'el zorro', gen: 'm' },
      en: 'fox',
      fr: { t: 'le renard', gen: 'm' },
      it: { t: 'la volpe', gen: 'f', nota: 'Femenino en italiano aunque sea macho, como la tigre.' },
      de: { t: 'der Fuchs', gen: 'm', pl: 'die Füchse' },
      ja: { t: '狐', lec: 'きつね', rom: 'kitsune', nota: 'Zorro mensajero de Inari: sale en santuarios, cuentos y manga por todas partes.' },
      ko: { t: '여우', rom: 'yeou', nota: 'Sin género gramatical: no hay palabra distinta para la zorra.' },
      zh: { t: '狐狸', rom: 'húli', nota: 'Sin género: el segundo carácter va en tono neutro.' }
    },
    {
      id: 'lobo', nivel: 2,
      es: { t: 'el lobo', gen: 'm' },
      en: 'wolf',
      fr: { t: 'le loup', gen: 'm' },
      it: { t: 'il lupo', gen: 'm' },
      de: { t: 'der Wolf', gen: 'm', pl: 'die Wölfe' },
      ja: { t: '狼', lec: 'おおかみ', rom: 'ōkami' },
      ko: { t: '늑대', rom: 'neukdae' },
      zh: { t: '狼', rom: 'láng' }
    },
    {
      id: 'abeja', nivel: 2, nota: 'En japonés, coreano y chino la palabra general cubre abejas y avispas; la abeja melífera se precisa con "miel".',
      es: { t: 'la abeja', gen: 'f' },
      en: 'bee',
      fr: { t: 'l\'abeille', gen: 'f' },
      it: { t: 'l\'ape', gen: 'f' },
      de: { t: 'die Biene', gen: 'f', pl: 'die Bienen' },
      ja: { t: '蜂', lec: 'はち', rom: 'hachi', nota: 'Vale para abeja y avispa. La abeja de la miel exacta es 蜜蜂 (mitsubachi).', alt: [{ t: '蜜蜂', lec: 'みつばち', rom: 'mitsubachi', nota: 'la abeja melífera' }] },
      ko: { t: '벌', rom: 'beol', nota: 'Cubre abejas y avispas; la abeja melífera es 꿀벌 (kkulbeol).', alt: [{ t: '꿀벌', rom: 'kkulbeol', nota: 'la abeja melífera' }] },
      zh: { t: '蜜蜂', rom: 'mìfēng', lit: 'abeja de miel', nota: '蜂 (fēng) a secas cubre abejas y avispas.' }
    },
    {
      id: 'mosquito', nivel: 2,
      es: { t: 'el mosquito', gen: 'm' },
      en: 'mosquito',
      fr: { t: 'le moustique', gen: 'm' },
      it: { t: 'la zanzara', gen: 'f' },
      de: { t: 'die Mücke', gen: 'f', pl: 'die Mücken', alt: [{ t: 'der Moskito', gen: 'm', pl: 'die Moskitos', nota: 'sobre todo el tropical' }] },
      ja: { t: '蚊', lec: 'か', rom: 'ka', nota: 'Un solo mora: la palabra más corta del tema.' },
      ko: { t: '모기', rom: 'mogi' },
      zh: { t: '蚊子', rom: 'wénzi' }
    },
    {
      id: 'mariposa', nivel: 2,
      es: { t: 'la mariposa', gen: 'f' },
      en: 'butterfly',
      fr: { t: 'le papillon', gen: 'm' },
      it: { t: 'la farfalla', gen: 'f' },
      de: { t: 'der Schmetterling', gen: 'm', pl: 'die Schmetterlinge' },
      ja: { t: '蝶', lec: 'ちょう', rom: 'chō', alt: [{ t: '蝶々', lec: 'ちょうちょう', rom: 'chōchō', nota: 'forma doble muy usada en el habla' }] },
      ko: { t: '나비', rom: 'nabi', nota: 'Sin género gramatical: el mismo 나비 vale para cualquier mariposa.' },
      zh: { t: '蝴蝶', rom: 'húdié' }
    },
    {
      id: 'arana', nivel: 3,
      es: { t: 'la araña', gen: 'f' },
      en: 'spider',
      fr: { t: 'l\'araignée', gen: 'f' },
      it: { t: 'il ragno', gen: 'm' },
      de: { t: 'die Spinne', gen: 'f', pl: 'die Spinnen' },
      ja: { t: '蜘蛛', lec: 'くも', rom: 'kumo', nota: 'Homófono de 雲 (kumo, nube): el contexto decide.' },
      ko: { t: '거미', rom: 'geomi' },
      zh: { t: '蜘蛛', rom: 'zhīzhū' }
    },
    {
      id: 'hormiga', nivel: 3,
      es: { t: 'la hormiga', gen: 'f' },
      en: 'ant',
      fr: { t: 'la fourmi', gen: 'f' },
      it: { t: 'la formica', gen: 'f' },
      de: { t: 'die Ameise', gen: 'f', pl: 'die Ameisen' },
      ja: { t: '蟻', lec: 'あり', rom: 'ari', nota: 'El kanji 蟻 existe, pero se escribe mucho en kana: アリ o あり.' },
      ko: { t: '개미', rom: 'gaemi' },
      zh: { t: '蚂蚁', rom: 'mǎyǐ' }
    },
    {
      id: 'ardilla', nivel: 3,
      es: { t: 'la ardilla', gen: 'f' },
      en: 'squirrel',
      fr: { t: 'l\'écureuil', gen: 'm' },
      it: { t: 'lo scoiattolo', gen: 'm' },
      de: { t: 'das Eichhörnchen', gen: 'n', pl: 'die Eichhörnchen', nota: 'Palabra larga para un animal tan pequeño: diminutivo con -chen.' },
      ja: { t: 'リス', rom: 'risu', nota: 'El kanji 栗鼠 existe, pero casi siempre se escribe en katakana.' },
      ko: { t: '다람쥐', rom: 'daramjwi' },
      zh: { t: '松鼠', rom: 'sōngshǔ', lit: 'ratón de pino' }
    },
    {
      id: 'ballena', nivel: 3,
      es: { t: 'la ballena', gen: 'f' },
      en: 'whale',
      fr: { t: 'la baleine', gen: 'f' },
      it: { t: 'la balena', gen: 'f' },
      de: { t: 'der Wal', gen: 'm', pl: 'die Wale' },
      ja: { t: '鯨', lec: 'くじら', rom: 'kujira', nota: 'El kanji lleva el radical de pez 魚, aunque es un mamífero.' },
      ko: { t: '고래', rom: 'gorae' },
      zh: { t: '鲸鱼', rom: 'jīngyú', lit: 'pez ballena', nota: 'Lleva 鱼 (pez), pero no es un pez: es un mamífero.' }
    },
    {
      id: 'delfin', nivel: 3,
      es: { t: 'el delfín', gen: 'm' },
      en: 'dolphin',
      fr: { t: 'le dauphin', gen: 'm' },
      it: { t: 'il delfino', gen: 'm' },
      de: { t: 'der Delfin', gen: 'm', pl: 'die Delfine' },
      ja: { t: '海豚', lec: 'いるか', rom: 'iruka', lit: 'cerdo de mar', nota: 'Los mismos caracteres que en chino: 海 mar + 豚 cerdo.' },
      ko: { t: '돌고래', rom: 'dolgorae' },
      zh: { t: '海豚', rom: 'hǎitún', lit: 'cerdo de mar' }
    }
  ]
});
