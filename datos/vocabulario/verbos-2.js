/* Vocabulario · Más verbos */
LINGO.tema('verbos-2', {
  claves: {
    es: 'Muchos verbos españoles juntan matices que otros idiomas separan: perder/perderse, llevar/traer, contar una historia/contar números.',
    en: 'Ojo con las preposiciones y partículas: wait for, look for, put away, give back. Cambiarlas o quitarlas cambia el verbo.',
    de: 'Muchos verbos de este tema son separables: aufmachen, zumachen, anrufen, zurückgeben. En la frase el prefijo salta al final.',
    ja: 'Los pares transitivo/intransitivo importan mucho: 開ける es abrir algo y 開く es abrirse. Para deportes y actividades suele usarse する.',
    ko: 'Muchos verbos son nombre + 하다 (청소하다, 요리하다). La misma forma 쓰다 cubre usar, escribir y gastar (son homónimos).',
    zh: 'Nada se conjuga, pero los verbos suelen llevar objeto o complemento: 做饭, 打电话, 找到. El mismo 开 aparece en abrir y conducir.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    /* ---------- Dinero y tiendas ---------- */
    {
      id: 'comprar', nivel: 2, grupo: 'Dinero y tiendas',
      es: 'comprar',
      en: 'to buy',
      fr: { t: 'acheter', nota: 'j\'achète: la e cambia a è en varias formas del presente.' },
      it: 'comprare',
      de: 'kaufen',
      ja: { t: '買う', lec: 'かう', rom: 'kau', nota: 'Verbo godan ejemplar: 買います (kaimasu), 買った (katta).' },
      ko: { t: '사다', rom: 'sada' },
      zh: { t: '买', rom: 'mǎi' }
    },
    {
      id: 'pagar', nivel: 2, grupo: 'Dinero y tiendas',
      es: 'pagar',
      en: { t: 'to pay', nota: 'Con la cosa comprada suele llevar for: pay for the ticket. Con persona o cuenta, no: pay me / pay the bill.' },
      fr: { t: 'payer', nota: 'je paie / je paye: ambas grafías existen.' },
      it: 'pagare',
      de: { t: 'bezahlen', nota: 'La cuenta, una persona o una compra: die Rechnung bezahlen.', alt: [{ t: 'zahlen', nota: 'general; en restaurante: zahlen, bitte' }] },
      ja: { t: '払う', lec: 'はらう', rom: 'harau' },
      ko: { t: '지불하다', rom: 'jibulhada', nota: 'Correcto y algo formal.', alt: [{ t: '내다', rom: 'naeda', nota: 'muy común: 돈을 내다, pagar dinero' }] },
      zh: { t: '付钱', rom: 'fù qián', lit: 'pagar-dinero', nota: 'En contexto basta 付 (fù): 付现金, pagar en efectivo.' }
    },
    {
      id: 'vender', nivel: 2, grupo: 'Dinero y tiendas',
      es: 'vender',
      en: 'to sell',
      fr: 'vendre',
      it: 'vendere',
      de: 'verkaufen',
      ja: { t: '売る', lec: 'うる', rom: 'uru' },
      ko: { t: '팔다', rom: 'palda' },
      zh: { t: '卖', rom: 'mài', nota: 'Solo cambia el tono respecto a 买 (mǎi, comprar): trampa clásica.' }
    },
    {
      id: 'costar', nivel: 2, grupo: 'Dinero y tiendas',
      sentido: 'tener un precio',
      es: { t: 'costar', nota: 'cuesta / cuestan' },
      en: 'to cost',
      fr: 'coûter',
      it: 'costare',
      de: 'kosten',
      ja: { t: 'かかる', rom: 'kakaru', nota: 'Vale para dinero y tiempo: 千円かかる, cuesta mil yenes; 一時間かかる, lleva una hora.' },
      ko: { t: '들다', rom: 'deulda', nota: 'También vale para dinero y tiempo: 돈이 들다, cuesta dinero.' },
      zh: { t: '花费', rom: 'huāfèi', aprox: true, nota: 'Correcto sobre todo para lo que cuesta una actividad. Para una cosa, lo normal es 这个十块钱 (esto, diez yuanes) o 这个要十块钱.' }
    },
    {
      id: 'gastar', nivel: 2, grupo: 'Dinero y tiendas',
      sentido: 'gastar dinero',
      es: 'gastar',
      en: { t: 'to spend', nota: 'Pasado: spent. Para tiempo también vale spend time.' },
      fr: 'dépenser',
      it: 'spendere',
      de: { t: 'ausgeben', nota: 'Separable: ich gebe Geld aus. Pasar tiempo es verbringen.' },
      ja: { t: '使う', lec: 'つかう', rom: 'tsukau', nota: 'El mismo verbo que usar: お金を使う, gastar dinero.' },
      ko: { t: '쓰다', rom: 'sseuda', nota: 'El mismo verbo que usar y escribir: 돈을 쓰다, gastar dinero.' },
      zh: { t: '花', rom: 'huā', nota: 'Gastar dinero o tiempo: 花钱, gastar dinero; 花时间, dedicar tiempo.' }
    },
    {
      id: 'cambiar', nivel: 2, grupo: 'Dinero y tiendas',
      sentido: 'cambiar una cosa por otra',
      nota: 'Cambiar dinero, ropa, trenes o planes usa verbos distintos en varios idiomas: aquí va el sentido general de sustituir o intercambiar.',
      es: 'cambiar',
      en: { t: 'to change', alt: [{ t: 'to exchange', nota: 'intercambiar, cambiar dinero' }] },
      fr: { t: 'changer', nota: 'Con trenes, ropa o planes lleva de: changer de train.', alt: [{ t: 'échanger', nota: 'intercambiar' }] },
      it: 'cambiare',
      de: { t: 'wechseln', nota: 'Sirve para dinero, ropa y trenes.', alt: [{ t: 'tauschen', nota: 'intercambiar una cosa por otra' }] },
      ja: { t: '取り替える', lec: 'とりかえる', rom: 'torikaeru', nota: 'Sustituir o intercambiar. Cambiar dinero es 両替する (ryōgae suru); cambiar de tren, 乗り換える (norikaeru).' },
      ko: { t: '바꾸다', rom: 'bakkuda', nota: 'Amplio: cambiar ropa, dinero, planes o asientos.' },
      zh: { t: '换', rom: 'huàn', nota: 'Amplio: cambiar dinero, ropa, asiento o tren.' }
    },
    {
      id: 'devolver', nivel: 2, grupo: 'Dinero y tiendas',
      sentido: 'devolver algo a su dueño o a la tienda',
      es: 'devolver',
      en: { t: 'to give back', nota: 'Devolver a su dueño. En tiendas también se dice to return.', alt: [{ t: 'to return', nota: 'devolver un producto; más formal' }] },
      fr: { t: 'rendre', nota: 'Con la persona lleva à: rendre le livre à Marie. Devolver un producto a la tienda también puede ser rapporter.', alt: [{ t: 'rapporter', nota: 'llevar de vuelta a la tienda' }] },
      it: { t: 'restituire', alt: [{ t: 'riportare', nota: 'llevar de vuelta' }] },
      de: { t: 'zurückgeben', nota: 'Separable: ich gebe das Buch zurück.' },
      ja: { t: '返す', lec: 'かえす', rom: 'kaesu' },
      ko: { t: '돌려주다', rom: 'dollyeojuda', lit: 'volver-dar' },
      zh: { t: '还', rom: 'huán', nota: 'Aquí se lee huán. El mismo carácter se lee hái cuando significa todavía.' }
    },

    /* ---------- Objetos y casa ---------- */
    {
      id: 'abrir', nivel: 2, grupo: 'Objetos y casa',
      sentido: 'abrir algo',
      es: { t: 'abrir', nota: 'Participio irregular: abierto.' },
      en: 'to open',
      fr: { t: 'ouvrir', nota: 'Aunque acaba en -ir, se conjuga como -er: j\'ouvre.' },
      it: 'aprire',
      de: { t: 'öffnen', alt: [{ t: 'aufmachen', nota: 'muy común y separable: ich mache die Tür auf' }] },
      ja: { t: '開ける', lec: 'あける', rom: 'akeru', nota: 'Abrir algo tú. Que algo se abra es 開く (aku): la puerta se abre.' },
      ko: { t: '열다', rom: 'yeolda' },
      zh: { t: '开', rom: 'kāi', nota: 'Abrir puertas, tiendas o aplicaciones. El mismo carácter aparece en 开车 (kāichē), conducir: no se conjuga; el sentido sale de la combinación.' }
    },
    {
      id: 'cerrar', nivel: 2, grupo: 'Objetos y casa',
      sentido: 'cerrar algo',
      es: { t: 'cerrar', nota: 'cierro / cierras' },
      en: { t: 'to close', alt: [{ t: 'to shut', nota: 'más directo o brusco a veces' }] },
      fr: 'fermer',
      it: 'chiudere',
      de: { t: 'schließen', alt: [{ t: 'zumachen', nota: 'muy común y separable: ich mache das Fenster zu' }] },
      ja: { t: '閉める', lec: 'しめる', rom: 'shimeru', nota: 'Cerrar algo tú. Que algo se cierre es 閉まる (shimaru).' },
      ko: { t: '닫다', rom: 'datda' },
      zh: { t: '关', rom: 'guān', nota: 'También apagar luces, el grifo o el móvil: 关灯, apagar la luz.' }
    },
    {
      id: 'usar', nivel: 2, grupo: 'Objetos y casa',
      es: 'usar',
      en: 'to use',
      fr: 'utiliser',
      it: 'usare',
      de: { t: 'benutzen', alt: [{ t: 'verwenden', reg: 'cortes' }] },
      ja: { t: '使う', lec: 'つかう', rom: 'tsukau' },
      ko: { t: '쓰다', rom: 'sseuda', nota: 'Muy común; también escribir y gastar.', alt: [{ t: '사용하다', rom: 'sayonghada', reg: 'cortes' }] },
      zh: { t: '用', rom: 'yòng' }
    },
    {
      id: 'poner', nivel: 2, grupo: 'Objetos y casa',
      sentido: 'colocar algo en un lugar',
      es: { t: 'poner', nota: 'pongo / pones / pone' },
      en: { t: 'to put', nota: 'Pasado y participio también: put.' },
      fr: { t: 'mettre', nota: 'je mets / tu mets' },
      it: { t: 'mettere', nota: 'metto / metti / mette' },
      de: { t: 'legen', aprox: true, nota: 'No hay un verbo totalmente general: legen es colocar algo tumbado (ich lege das Buch auf den Tisch); de pie es stellen; sentado, setzen.', alt: [{ t: 'stellen', nota: 'colocar de pie' }, { t: 'setzen', nota: 'sentar o colocar algo sentado' }] },
      ja: { t: '置く', lec: 'おく', rom: 'oku', nota: 'Colocar o dejar algo en un sitio.' },
      ko: { t: '놓다', rom: 'nota', nota: 'Colocar o dejar algo. 두다 (duda) se acerca más a dejarlo puesto.' },
      zh: { t: '放', rom: 'fàng' }
    },
    {
      id: 'buscar', nivel: 2, grupo: 'Objetos y casa',
      es: 'buscar',
      en: { t: 'to look for', nota: 'look solo es mirar: la preposición for convierte la mirada en búsqueda.' },
      fr: 'chercher',
      it: 'cercare',
      de: 'suchen',
      ja: { t: '探す', lec: 'さがす', rom: 'sagasu', nota: 'Buscar algo que falta o que quieres conseguir.' },
      ko: { t: '찾다', rom: 'chatda', nota: 'Cubre buscar y a menudo también encontrar: el contexto decide.' },
      zh: { t: '找', rom: 'zhǎo', nota: 'Solo buscar; encontrar añade el resultado 到: 找到.' }
    },
    {
      id: 'encontrar', nivel: 2, grupo: 'Objetos y casa',
      sentido: 'encontrar algo que se buscaba',
      es: { t: 'encontrar', nota: 'encuentro / encuentras' },
      en: 'to find',
      fr: 'trouver',
      it: 'trovare',
      de: 'finden',
      ja: { t: '見つける', lec: 'みつける', rom: 'mitsukeru', nota: 'Encontrar algo tú. Que algo aparezca es 見つかる (mitsukaru).', alt: [{ t: '見つかる', lec: 'みつかる', rom: 'mitsukaru', nota: 'ser encontrado, aparecer' }] },
      ko: { t: '찾다', rom: 'chatda', nota: 'El mismo verbo que buscar; encontrar por accidente puede ser 발견하다 (balgyeonhada), más formal.' },
      zh: { t: '找到', rom: 'zhǎodào', lit: 'buscar-llegar', nota: 'El complemento 到 marca que la búsqueda tuvo resultado.' }
    },
    {
      id: 'perder', nivel: 2, grupo: 'Objetos y casa',
      sentido: 'perder un objeto',
      nota: 'Aquí solo perder cosas. Para perderse en una ciudad muchos idiomas usan otro verbo o una forma reflexiva.',
      es: { t: 'perder', nota: 'pierdo / pierdes. Perderse es otra idea: me he perdido.' },
      en: { t: 'to lose', nota: 'lose things; to get lost es perderse.' },
      fr: { t: 'perdre', nota: 'Perderse es se perdre.' },
      it: { t: 'perdere', nota: 'Perderse es perdersi.' },
      de: { t: 'verlieren', nota: 'Perderse a pie es sich verlaufen; en coche, sich verfahren.' },
      ja: { t: 'なくす', rom: 'nakusu', nota: 'Perder cosas. Perderse es 道に迷う (michi ni mayou), lit. extraviarse en el camino.' },
      ko: { t: '잃다', rom: 'ilta', nota: 'Perder cosas. Muy común la forma reforzada 잃어버리다 (ireobeorida); perderse es 길을 잃다, lit. perder el camino.' },
      zh: { t: '丢', rom: 'diū', nota: 'Perder cosas. Perderse es 迷路 (mílù).' }
    },
    {
      id: 'guardar', nivel: 2, grupo: 'Objetos y casa',
      sentido: 'poner algo en su sitio',
      es: 'guardar',
      en: { t: 'to put away', nota: 'Phrasal verb: put the clothes away. Guardar un archivo es to save.' },
      fr: { t: 'ranger', nota: 'Ordenar y poner en su sitio. Guardar/conservar es garder; guardar un archivo, enregistrer.' },
      it: { t: 'mettere via', lit: 'poner fuera', nota: 'Guardar un archivo es salvare.' },
      de: { t: 'weglegen', nota: 'Separable: ich lege das Buch weg. Guardar un archivo es speichern.', alt: [{ t: 'aufbewahren', nota: 'conservar, custodiar' }] },
      ja: { t: 'しまう', rom: 'shimau', nota: 'Guardar algo en su sitio. Guardar datos es 保存する (hozon suru).' },
      ko: { t: '치우다', rom: 'chiuda', nota: 'Recoger y poner en su sitio. Guardar datos es 저장하다 (jeojanghada).' },
      zh: { t: '收起来', rom: 'shōuqǐlái', nota: 'Guardar datos es 保存 (bǎocún).' }
    },
    {
      id: 'cortar', nivel: 2, grupo: 'Objetos y casa',
      es: 'cortar',
      en: 'to cut',
      fr: 'couper',
      it: 'tagliare',
      de: 'schneiden',
      ja: { t: '切る', lec: 'きる', rom: 'kiru' },
      ko: { t: '자르다', rom: 'jareuda' },
      zh: { t: '切', rom: 'qiē', nota: 'Cortar con cuchillo. Con tijeras se usa 剪 (jiǎn): el chino sí distingue la herramienta.', alt: [{ t: '剪', rom: 'jiǎn', nota: 'cortar con tijeras' }] }
    },
    {
      id: 'romper', nivel: 2, grupo: 'Objetos y casa',
      sentido: 'romper un objeto',
      es: { t: 'romper', nota: 'Participio irregular: roto.' },
      en: 'to break',
      fr: { t: 'casser', alt: [{ t: 'rompre', reg: 'cortes' }] },
      it: 'rompere',
      de: { t: 'kaputt machen', nota: 'Separable y muy común: ich mache das Handy kaputt. También se admite escrito junto.', alt: [{ t: 'brechen', nota: 'quebrar físicamente; du brichst' }] },
      ja: { t: '壊す', lec: 'こわす', rom: 'kowasu', nota: 'Romper aparatos u objetos. Rasgar papel o tela es 破く (yabuku); que algo se rompa, 壊れる (kowareru).' },
      ko: { t: '깨다', rom: 'kkaeda', nota: 'Romper cosas frágiles, como un vaso o un huevo. Para aparatos se usa 고장내다 (gojangnaeda); para papel/tela, 찢다 (jjitda), rasgar.' },
      zh: { t: '弄坏', rom: 'nònghuài', lit: 'manipular-estropeado', nota: 'Romper o estropear un objeto. Para papel/tela se usa 撕 (sī).' }
    },
    {
      id: 'arreglar', nivel: 2, grupo: 'Objetos y casa',
      sentido: 'reparar algo estropeado',
      es: { t: 'arreglar', nota: 'También ordenar o preparar: aquí va solo reparar.' },
      en: { t: 'to fix', alt: [{ t: 'to repair', reg: 'cortes' }] },
      fr: 'réparer',
      it: 'riparare',
      de: 'reparieren',
      ja: { t: '直す', lec: 'なおす', rom: 'naosu', nota: 'También corregir un error o volver algo a su estado correcto.' },
      ko: { t: '고치다', rom: 'gochida', nota: 'Sirve para reparar objetos y corregir errores.' },
      zh: { t: '修', rom: 'xiū' }
    },
    {
      id: 'pesar', nivel: 2, grupo: 'Objetos y casa',
      sentido: 'medir el peso de algo',
      es: 'pesar',
      en: 'to weigh',
      fr: 'peser',
      it: 'pesare',
      de: 'wiegen',
      ja: { t: '量る', lec: 'はかる', rom: 'hakaru', nota: 'Medir peso o cantidad. Decir cuánto pesas suele ser 体重は…です (taijū wa … desu), mi peso es…' },
      ko: { t: '재다', rom: 'jaeda', nota: 'Medir peso, longitud o cantidad. “Peso 70 kilos” se dice 몸무게가 70킬로예요, no con 재다.' },
      zh: { t: '称', rom: 'chēng', nota: 'Pesar algo. “Peso 70 kilos” es 我七十公斤 (wǒ qīshí gōngjīn), sin verbo de pesar.' }
    },

    /* ---------- Acciones del día ---------- */
    {
      id: 'esperar', nivel: 2, grupo: 'Acciones del día',
      sentido: 'esperar tiempo o a una persona',
      es: 'esperar',
      en: { t: 'to wait', nota: 'Casi siempre wait for: wait for me, wait for the bus.' },
      fr: { t: 'attendre', nota: 'Directo, sin preposición: j\'attends le bus. Vale para tiempo y personas.' },
      it: { t: 'aspettare', nota: 'Directo: aspetto il bus. Vale para tiempo y personas.' },
      de: { t: 'warten', nota: 'Siempre con auf + acusativo: ich warte auf dich / auf den Bus.' },
      ja: { t: '待つ', lec: 'まつ', rom: 'matsu', nota: 'El mismo verbo para esperar tiempo, personas o el autobús.' },
      ko: { t: '기다리다', rom: 'gidarida', nota: 'Vale para esperar tiempo, personas o cosas.' },
      zh: { t: '等', rom: 'děng', nota: 'Directo: 等我, espérame; 等公交车, esperar el autobús.' }
    },
    {
      id: 'cocinar', nivel: 2, grupo: 'Acciones del día',
      es: 'cocinar',
      en: 'to cook',
      fr: 'cuisiner',
      it: 'cucinare',
      de: { t: 'kochen', nota: 'También hervir: el contexto decide.' },
      ja: { t: '料理する', lec: 'りょうりする', rom: 'ryōri suru', lit: 'cocina-hacer' },
      ko: { t: '요리하다', rom: 'yorihada', lit: 'cocina-hacer' },
      zh: { t: '做饭', rom: 'zuò fàn', lit: 'hacer-comida', nota: 'Cocinar un plato concreto también puede ser 做菜 (zuò cài).' }
    },
    {
      id: 'limpiar', nivel: 2, grupo: 'Acciones del día',
      es: 'limpiar',
      en: 'to clean',
      fr: 'nettoyer',
      it: 'pulire',
      de: { t: 'putzen', nota: 'Limpiar frotando o limpiar la casa. sauber machen también es muy común.' },
      ja: { t: '掃除する', lec: 'そうじする', rom: 'sōji suru', lit: 'limpieza-hacer' },
      ko: { t: '청소하다', rom: 'cheongsohada', lit: 'limpieza-hacer' },
      zh: { t: '打扫', rom: 'dǎsǎo' }
    },
    {
      id: 'llevar', nivel: 2, grupo: 'Acciones del día',
      sentido: 'llevar algo o a alguien a otro lugar',
      nota: 'La dirección importa: llevar aleja del hablante; traer se acerca a él. Además, muchos idiomas distinguen cosas de personas y cargar de transportar.',
      es: { t: 'llevar', nota: 'Aquí no vale el sentido de llevar ropa puesta.' },
      en: { t: 'to take', nota: 'take the keys there. En dirección al hablante sería bring.' },
      fr: { t: 'emporter', nota: 'Para cosas.', alt: [{ t: 'emmener', nota: 'para personas o animales' }] },
      it: { t: 'portare', nota: 'Un solo verbo para llevar y traer: la dirección la dan las personas y el contexto.' },
      de: { t: 'bringen', nota: 'Llevar/traer al destino. tragen es cargar en brazos o sobre el cuerpo; fahren es transportar en vehículo.', alt: [{ t: 'tragen', nota: 'cargar a mano; du trägst' }, { t: 'fahren', nota: 'transportar en vehículo; du fährst' }] },
      ja: { t: '持って行く', lec: 'もっていく', rom: 'motte iku', lit: 'tener-ir', nota: 'Para cosas. Con personas: 連れて行く.', alt: [{ t: '連れて行く', lec: 'つれていく', rom: 'tsurete iku', nota: 'llevar a una persona o animal' }] },
      ko: { t: '가져가다', rom: 'gajyeogada', lit: 'tener-ir', nota: 'Para cosas. Con personas: 데려가다.', alt: [{ t: '데려가다', rom: 'deryeogada', nota: 'llevar a una persona o animal' }] },
      zh: { t: '带', rom: 'dài', nota: 'Llevar consigo cosas o personas. Cargar algo en la mano es 拿 (ná).' }
    },
    {
      id: 'traer', nivel: 2, grupo: 'Acciones del día',
      sentido: 'traer algo o a alguien hacia aquí',
      es: { t: 'traer', nota: 'traigo / traes / trae' },
      en: { t: 'to bring', nota: 'bring it here. En dirección contraria, take.' },
      fr: { t: 'apporter', nota: 'Para cosas.', alt: [{ t: 'amener', nota: 'para personas o animales' }] },
      it: { t: 'portare', nota: 'El mismo verbo que llevar: portamelo es tráemelo.' },
      de: { t: 'bringen', nota: 'El mismo verbo que llevar; el destino y la persona lo orientan: bring mir das Buch.' },
      ja: { t: '持って来る', lec: 'もってくる', rom: 'motte kuru', lit: 'tener-venir', nota: 'Para cosas. Con personas: 連れて来る.', alt: [{ t: '連れて来る', lec: 'つれてくる', rom: 'tsurete kuru', nota: 'traer a una persona o animal' }] },
      ko: { t: '가져오다', rom: 'gajyeooda', lit: 'tener-venir', nota: 'Para cosas. Con personas: 데려오다.', alt: [{ t: '데려오다', rom: 'deryeooda', nota: 'traer a una persona o animal' }] },
      zh: { t: '带来', rom: 'dàilái', lit: 'llevar-venir' }
    },
    {
      id: 'dar', nivel: 2, grupo: 'Acciones del día',
      es: { t: 'dar', nota: 'doy / das / da' },
      en: { t: 'to give', nota: 'Pasado: gave; participio: given.' },
      fr: 'donner',
      it: { t: 'dare', nota: 'do / dai / dà' },
      de: { t: 'geben', nota: 'Irregular: ich gebe / du gibst.' },
      ja: { t: 'あげる', rom: 'ageru', nota: 'Tú das a otra persona (a un superior suena condescendiente; se usa さしあげる). Cuando alguien da algo al hablante o a su grupo se usa くれる (kureru): la dirección del regalo importa.', alt: [{ t: 'くれる', rom: 'kureru', nota: 'me dan o nos dan' }] },
      ko: { t: '주다', rom: 'juda' },
      zh: { t: '给', rom: 'gěi' }
    },
    {
      id: 'conducir', nivel: 2, grupo: 'Acciones del día',
      es: { t: 'conducir', nota: 'conduzco / conduces' },
      en: 'to drive',
      fr: { t: 'conduire', nota: 'je conduis / tu conduis' },
      it: 'guidare',
      de: { t: 'fahren', nota: 'Irregular: du fährst. También es ir en un vehículo, no solo conducirlo.' },
      ja: { t: '運転する', lec: 'うんてんする', rom: 'unten suru' },
      ko: { t: '운전하다', rom: 'unjeonhada' },
      zh: { t: '开车', rom: 'kāi chē', lit: 'abrir/operar-coche', nota: 'Mismo 开 (kāi) que en abrir: en chino no se conjuga; el significado sale de la combinación.' }
    },

    /* ---------- Palabra y memoria ---------- */
    {
      id: 'llamar', nivel: 2, grupo: 'Palabra y memoria',
      sentido: 'llamar por teléfono',
      es: 'llamar',
      en: { t: 'to call', alt: [{ t: 'to phone', nota: 'especialmente común en Reino Unido' }] },
      fr: { t: 'appeler', nota: 'Directo: j\'appelle Marie. téléphoner va con à: téléphoner à Marie.', alt: [{ t: 'téléphoner', nota: 'hablar por teléfono' }] },
      it: { t: 'chiamare', alt: [{ t: 'telefonare', nota: 'llamar por teléfono a alguien' }] },
      de: { t: 'anrufen', nota: 'Separable: ich rufe dich an.' },
      ja: { t: '電話をかける', lec: 'でんわをかける', rom: 'denwa o kakeru', lit: 'teléfono-aplicar', nota: 'Llamar a alguien: 友達に電話をかける. 電話する (denwa suru) es igual de común y significa lo mismo.', alt: [{ t: '電話する', lec: 'でんわする', rom: 'denwa suru' }] },
      ko: { t: '전화하다', rom: 'jeonhwahada', lit: 'teléfono-hacer' },
      zh: { t: '打电话', rom: 'dǎ diànhuà', lit: 'golpear-teléfono' }
    },
    {
      id: 'enviar', nivel: 2, grupo: 'Palabra y memoria',
      es: 'enviar',
      en: 'to send',
      fr: { t: 'envoyer', nota: 'j\'envoie / tu envoies' },
      it: { t: 'inviare', alt: [{ t: 'spedire', nota: 'mandar por correo' }] },
      de: { t: 'schicken', alt: [{ t: 'senden', nota: 'más formal o técnico' }] },
      ja: { t: '送る', lec: 'おくる', rom: 'okuru' },
      ko: { t: '보내다', rom: 'bonaeda' },
      zh: { t: '寄', rom: 'jì', nota: 'Para cartas y paquetes. Para mensajes y correos electrónicos se usa 发 (fā).', alt: [{ t: '发', rom: 'fā', nota: 'enviar mensajes, correos o archivos' }] }
    },
    {
      id: 'recibir', nivel: 2, grupo: 'Palabra y memoria',
      es: 'recibir',
      en: { t: 'to receive', alt: [{ t: 'to get', nota: 'muy común en conversación' }] },
      fr: { t: 'recevoir', nota: 'je reçois / tu reçois' },
      it: 'ricevere',
      de: { t: 'bekommen', nota: 'Falso amigo del inglés become: bekommen es recibir; llegar a ser es werden.', alt: [{ t: 'erhalten', reg: 'cortes' }] },
      ja: { t: '受け取る', lec: 'うけとる', rom: 'uketoru', nota: 'Recibir algo físico en la mano. Para correo o noticias también se usa 届く (todoku), llegar.', alt: [{ t: 'もらう', rom: 'morau', nota: 'recibir algo de alguien; lo más común al hablar' }] },
      ko: { t: '받다', rom: 'batda' },
      zh: { t: '收到', rom: 'shōudào', lit: 'recibir-llegar' }
    },
    {
      id: 'repetir', nivel: 2, grupo: 'Palabra y memoria',
      es: { t: 'repetir', nota: 'repito / repites' },
      en: 'to repeat',
      fr: 'répéter',
      it: 'ripetere',
      de: 'wiederholen',
      ja: { t: '繰り返す', lec: 'くりかえす', rom: 'kurikaesu', nota: 'Repetir una acción o unas palabras. Para “repita, por favor” también es natural もう一度言ってください.' },
      ko: { t: '반복하다', rom: 'banbokhada', nota: 'Repetir como ejercicio o acción. “Repita, por favor” es 다시 말해 주세요.' },
      zh: { t: '重复', rom: 'chóngfù', nota: 'Aquí 重 se lee chóng (repetir), no zhòng (pesado).' }
    },
    {
      id: 'explicar', nivel: 2, grupo: 'Palabra y memoria',
      es: 'explicar',
      en: 'to explain',
      fr: 'expliquer',
      it: 'spiegare',
      de: 'erklären',
      ja: { t: '説明する', lec: 'せつめいする', rom: 'setsumei suru' },
      ko: { t: '설명하다', rom: 'seolmyeonghada' },
      zh: { t: '解释', rom: 'jiěshì' }
    },
    {
      id: 'contar', nivel: 2, grupo: 'Palabra y memoria',
      sentido: 'contar o relatar una historia',
      nota: 'No confundir con contar números: en inglés tell/count, en francés raconter/compter y en alemán erzählen/zählen son verbos distintos.',
      es: { t: 'contar', nota: 'cuento / cuentas. También contar números.' },
      en: { t: 'to tell', nota: 'tell a story. Contar números es to count.' },
      fr: { t: 'raconter', nota: 'Contar números es compter.' },
      it: { t: 'raccontare', nota: 'Contar números es contare: el italiano hace la misma trampa que el español.' },
      de: { t: 'erzählen', nota: 'Contar números es zählen.' },
      ja: { t: '話す', lec: 'はなす', rom: 'hanasu', nota: 'El mismo verbo que hablar; con un relato funciona como contar. Más literario: 語る (kataru).' },
      ko: { t: '이야기하다', rom: 'iyagihada', nota: 'Lit. hacer historia/conversación. Contar números es 세다 (seda).' },
      zh: { t: '讲', rom: 'jiǎng', nota: 'Contar o explicar un relato: 讲故事, contar un cuento. Contar números es 数 (shǔ).' }
    },
    {
      id: 'mostrar', nivel: 2, grupo: 'Palabra y memoria',
      es: { t: 'mostrar', nota: 'muestro / muestras', alt: [{ t: 'enseñar', nota: 'mostrar algo a alguien' }] },
      en: 'to show',
      fr: 'montrer',
      it: 'mostrare',
      de: 'zeigen',
      ja: { t: '見せる', lec: 'みせる', rom: 'miseru', nota: 'Verbo ichidan: 見せます (misemasu).' },
      ko: { t: '보여주다', rom: 'boyeojuda', lit: 'mostrar-dar' },
      zh: { t: '给___看', rom: 'gěi ___ kàn', lit: 'dar-ver', aprox: true, nota: 'Es una construcción: 给我看你的票, muéstrame tu billete. 展示 (zhǎnshì) es mostrar/exhibir en registro formal.' }
    },
    {
      id: 'recordar', nivel: 2, grupo: 'Palabra y memoria',
      sentido: 'acordarse de algo',
      es: { t: 'recordar', nota: 'recuerdo / recuerdas' },
      en: 'to remember',
      fr: { t: 'se souvenir de', nota: 'Reflexivo y con de: je me souviens de lui.', alt: [{ t: 'se rappeler', nota: 'también recordar; je me le rappelle' }] },
      it: { t: 'ricordare', alt: [{ t: 'ricordarsi', nota: 'reflexivo, muy común: mi ricordo' }] },
      de: { t: 'sich erinnern an', nota: 'Reflexivo y con an: ich erinnere mich an dich.' },
      ja: { t: '思い出す', lec: 'おもいだす', rom: 'omoidasu', nota: 'Traer un recuerdo a la mente. Tenerlo presente es 覚えている (oboete iru).' },
      ko: { t: '기억하다', rom: 'gieokhada', nota: 'Recordar. “Me acuerdo” se dice mucho 기억나요 (gieongnayo), lit. me sale el recuerdo.' },
      zh: { t: '记得', rom: 'jìde' }
    },
    {
      id: 'olvidar', nivel: 2, grupo: 'Palabra y memoria',
      es: { t: 'olvidar', alt: [{ t: 'olvidarse de', nota: 'me olvidé de llamar' }] },
      en: 'to forget',
      fr: 'oublier',
      it: 'dimenticare',
      de: { t: 'vergessen', nota: 'Irregular: du vergisst. Participio: vergessen.' },
      ja: { t: '忘れる', lec: 'わすれる', rom: 'wasureru', nota: 'Verbo ichidan ejemplar: 忘れます (wasuremasu), 忘れた (wasureta).' },
      ko: { t: '잊다', rom: 'itda', nota: 'Muy común reforzado: 잊어버리다 (ijeobeorida).' },
      zh: { t: '忘记', rom: 'wàngjì' }
    },
    {
      id: 'firmar', nivel: 2, grupo: 'Palabra y memoria',
      es: 'firmar',
      en: 'to sign',
      fr: 'signer',
      it: 'firmare',
      de: 'unterschreiben',
      ja: { t: 'サインする', rom: 'sain suru', nota: 'Lo más habitual en la vida diaria.', alt: [{ t: '署名する', lec: 'しょめいする', rom: 'shomei suru', reg: 'cortes' }] },
      ko: { t: '서명하다', rom: 'seomyeonghada', alt: [{ t: '사인하다', rom: 'sainhada', nota: 'préstamo del inglés sign, muy habitual' }] },
      zh: { t: '签名', rom: 'qiānmíng', lit: 'firmar-nombre' }
    },

    /* ---------- Movimiento y ocio ---------- */
    {
      id: 'caminar', nivel: 2, grupo: 'Movimiento y ocio',
      es: 'caminar',
      en: 'to walk',
      fr: { t: 'marcher', alt: [{ t: 'se promener', nota: 'pasear' }] },
      it: 'camminare',
      de: { t: 'zu Fuß gehen', lit: 'a pie ir', nota: 'La forma clara de ir andando. laufen puede ser andar o correr según región y contexto.', alt: [{ t: 'laufen', nota: 'andar/correr; ambiguo' }] },
      ja: { t: '歩く', lec: 'あるく', rom: 'aruku' },
      ko: { t: '걷다', rom: 'geotda', nota: 'Irregular: 걸어요 (georeoyo).' },
      zh: { t: '走路', rom: 'zǒulù', lit: 'andar-camino' }
    },
    {
      id: 'correr', nivel: 2, grupo: 'Movimiento y ocio',
      es: 'correr',
      en: 'to run',
      fr: 'courir',
      it: 'correre',
      de: { t: 'laufen', nota: 'Correr o hacer footing. rennen es correr rápido/huir.', alt: [{ t: 'rennen', nota: 'correr rápido' }] },
      ja: { t: '走る', lec: 'はしる', rom: 'hashiru' },
      ko: { t: '달리다', rom: 'dallida', alt: [{ t: '뛰다', rom: 'ttwida', nota: 'correr o saltar, más brusco' }] },
      zh: { t: '跑', rom: 'pǎo' }
    },
    {
      id: 'nadar', nivel: 2, grupo: 'Movimiento y ocio',
      es: 'nadar',
      en: 'to swim',
      fr: 'nager',
      it: 'nuotare',
      de: 'schwimmen',
      ja: { t: '泳ぐ', lec: 'およぐ', rom: 'oyogu' },
      ko: { t: '수영하다', rom: 'suyeonghada', lit: 'natación-hacer' },
      zh: { t: '游泳', rom: 'yóuyǒng' }
    },
    {
      id: 'jugar', nivel: 2, grupo: 'Movimiento y ocio',
      nota: 'En japonés y coreano el verbo de “jugar” también significa divertirse o pasar el rato; para deportes suele usarse hacer (する / 하다).',
      es: { t: 'jugar', nota: 'juego / juegas' },
      en: 'to play',
      fr: { t: 'jouer', nota: 'Con juegos y deportes lleva à: jouer au foot. Con instrumentos, de: jouer du piano.' },
      it: 'giocare',
      de: 'spielen',
      ja: { t: '遊ぶ', lec: 'あそぶ', rom: 'asobu', nota: 'Jugar, divertirse o pasar el rato. Para deportes: サッカーをする (sakkā o suru), jugar al fútbol.' },
      ko: { t: '놀다', rom: 'nolda', nota: 'Jugar, divertirse o pasar el rato. Para deportes: 축구하다 (chukguhada), jugar al fútbol.' },
      zh: { t: '玩', rom: 'wán', nota: 'Jugar y divertirse. Los deportes cambian de verbo: 打篮球 (dǎ lánqiú), jugar al baloncesto; 踢足球 (tī zúqiú), al fútbol.' }
    },
    {
      id: 'bailar', nivel: 2, grupo: 'Movimiento y ocio',
      es: 'bailar',
      en: 'to dance',
      fr: 'danser',
      it: 'ballare',
      de: 'tanzen',
      ja: { t: '踊る', lec: 'おどる', rom: 'odoru' },
      ko: { t: '춤추다', rom: 'chumchuda', lit: 'danza-bailar' },
      zh: { t: '跳舞', rom: 'tiàowǔ', lit: 'saltar-danza' }
    },
    {
      id: 'cantar', nivel: 2, grupo: 'Movimiento y ocio',
      es: 'cantar',
      en: 'to sing',
      fr: 'chanter',
      it: 'cantare',
      de: 'singen',
      ja: { t: '歌う', lec: 'うたう', rom: 'utau' },
      ko: { t: '노래하다', rom: 'noraehada', lit: 'canción-hacer', nota: 'Cantar una canción concreta es 노래를 부르다 (noraereul bureuda).' },
      zh: { t: '唱歌', rom: 'chàng gē', lit: 'cantar-canción' }
    },

    /* ---------- Emociones y pruebas ---------- */
    {
      id: 'llorar', nivel: 2, grupo: 'Emociones y pruebas',
      es: 'llorar',
      en: 'to cry',
      fr: 'pleurer',
      it: 'piangere',
      de: 'weinen',
      ja: { t: '泣く', lec: 'なく', rom: 'naku' },
      ko: { t: '울다', rom: 'ulda' },
      zh: { t: '哭', rom: 'kū' }
    },
    {
      id: 'reir', nivel: 2, grupo: 'Emociones y pruebas',
      sentido: 'reír o reírse',
      nota: 'En español reír y reírse suelen equivaler; pero reírse de alguien es burlarse de esa persona.',
      es: { t: 'reír', alt: [{ t: 'reírse', nota: 'forma reflexiva muy común' }] },
      en: { t: 'to laugh', nota: 'laugh at someone puede ser reírse de esa persona, a menudo burlarse.' },
      fr: { t: 'rire', nota: 'rire de quelqu\'un es reírse/burlarse de alguien.' },
      it: 'ridere',
      de: { t: 'lachen', nota: 'Sonreír es lächeln, otro verbo.' },
      ja: { t: '笑う', lec: 'わらう', rom: 'warau', nota: 'Cubre reír y sonreír. Sonreír explícitamente es 微笑む (hohoemu).' },
      ko: { t: '웃다', rom: 'utda', nota: 'Cubre reír y sonreír: el contexto decide.' },
      zh: { t: '笑', rom: 'xiào', nota: 'Cubre reír y sonreír.' }
    },
    {
      id: 'probar', nivel: 2, grupo: 'Emociones y pruebas',
      sentido: 'probar comida',
      nota: 'El español probar cubre comida, ropa e intentos. Esta ficha va de comida; con ropa se usa probarse y para intentar algo suele decirse intentar o tratar de.',
      es: 'probar',
      en: { t: 'to try', nota: 'Lo habitual para probar comida: try this cake. to taste es catar el sabor, sobre todo al cocinar.', alt: [{ t: 'to taste', nota: 'catar el sabor' }] },
      fr: { t: 'goûter', nota: 'También merendar. essayer es probar/intentar en general.' },
      it: { t: 'assaggiare', nota: 'Probar comida. provare vale para ropa, coches e intentos.' },
      de: { t: 'probieren', nota: 'Amplio: probar comida, ropa o algo nuevo. versuchen es intentar hacer algo.' },
      ja: { t: '味見する', lec: 'あじみする', rom: 'ajimi suru', lit: 'mirar el sabor', nota: 'Probar un poco para ver el sabor. Para probar algo nuevo se usa 〜てみる: 食べてみる, probar a comerlo.' },
      ko: { t: '맛보다', rom: 'matboda', lit: 'ver el sabor', nota: 'Probar comida. Para intentar algo se usa 〜보다: 먹어 보다, probar a comer.' },
      zh: { t: '尝', rom: 'cháng', nota: 'Probar comida o bebida. 试试 (shìshi) es probar/intentar en general.' }
    }
  ]
});
