/* Vocabulario · Posiciones */
LINGO.tema('posiciones', {
  claves: {
    de: 'in, auf, unter, vor, hinter, neben y zwischen cambian de caso: dativo si es posición (in der Kiste), acusativo si es movimiento (in die Kiste).',
    fr: 'No es lo mismo estar arriba que encima: en haut/en bas orientan en el espacio; au-dessus/en dessous relacionan una cosa con otra.',
    ja: 'Las posiciones son sustantivos: 箱の中に es literalmente «en el interior de la caja». La referencia lleva の y la posición suele cerrar con に.',
    ko: 'Como en japonés, la posición es un sustantivo: 상자 안에 «en el interior de la caja». 에 marca ubicación y 에서 dónde ocurre una acción.',
    zh: 'La palabra de posición va después del objeto: 书在桌子上 es «el libro está encima de la mesa», literalmente «libro estar mesa-encima»; así funcionan 里, 上 y 下面.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'dentro', nivel: 1,
      es: { t: 'dentro', ej: 'Las llaves están dentro del bolso.', nota: 'Con «de»: dentro de la caja.' },
      en: { t: 'inside', ej: 'The keys are inside the bag.', alt: [{ t: 'in', nota: 'más simple cuando ya se nombra el lugar: in the box' }] },
      fr: { t: 'à l\'intérieur', ej: 'Les clés sont à l\'intérieur du sac.', nota: 'Con «de»: à l\'intérieur de la boîte.', alt: [{ t: 'dedans', nota: 'como adverbio: il est dedans' }] },
      it: { t: 'dentro', ej: 'Le chiavi sono dentro la borsa.', nota: 'Directo o con «a»: dentro la scatola, dentro al cassetto; con pronombre, con «di»: dentro di me.', alt: [{ t: 'all\'interno', nota: 'más explícito: all\'interno della scatola' }] },
      de: { t: 'in', ej: 'Die Schlüssel sind in der Tasche.', nota: 'Posición: dativo, in der Kiste. Movimiento: acusativo, in die Kiste.', alt: [{ t: 'innerhalb', nota: '«dentro de» como límite, más formal; suele ir con genitivo' }] },
      ja: { t: '中', lec: 'なか', rom: 'naka', ej: '鍵はかばんの中にあります。', ejrom: 'kagi wa kaban no naka ni arimasu', nota: 'Se construye 〜の中に/で: 箱の中に (dentro de la caja).' },
      ko: { t: '안', rom: 'an', ej: '열쇠는 가방 안에 있어요.', ejrom: 'yeolsoeneun gabang ane isseoyo', nota: 'Se construye sustantivo + 안에: 상자 안에 (dentro de la caja).' },
      zh: { t: '里面', rom: 'lǐmiàn', ej: '钥匙在包里面。', ejrom: 'yàoshi zài bāo lǐmiàn', nota: 'Va después de la referencia: 在盒子里面/里 (dentro de la caja).', alt: [{ t: '里边', rom: 'lǐbian', nota: 'más hablado' }] }
    },
    {
      id: 'fuera', nivel: 1,
      es: { t: 'fuera', ej: 'Te espero fuera.', nota: 'Con «de»: fuera de la casa.' },
      en: { t: 'outside', ej: 'I\'ll wait for you outside.', alt: [{ t: 'out', nota: 'como salida o movimiento: go out' }] },
      fr: { t: 'à l\'extérieur', ej: 'Je t\'attends à l\'extérieur.', nota: 'Con «de»: à l\'extérieur de la maison.', alt: [{ t: 'dehors', nota: 'como adverbio: il est dehors' }] },
      it: { t: 'fuori', ej: 'Ti aspetto fuori.', nota: 'También con «da»: fuori dalla scatola.', alt: [{ t: 'all\'esterno', nota: 'más explícito o formal' }] },
      de: { t: 'draußen', ej: 'Ich warte draußen auf dich.', nota: 'Adverbio: fuera, sin nombrar la referencia.', alt: [{ t: 'außerhalb', nota: '«fuera de» algo; lleva genitivo: außerhalb der Stadt' }] },
      ja: { t: '外', lec: 'そと', rom: 'soto', ej: '外で待っています。', ejrom: 'soto de matte imasu', nota: 'Se construye 〜の外に/で: 家の外に (fuera de la casa).' },
      ko: { t: '밖', rom: 'bak', ej: '밖에서 기다릴게요.', ejrom: 'bakkeseo gidarilgeyo', nota: 'Se construye sustantivo + 밖에: 집 밖에 (fuera de la casa).' },
      zh: { t: '外面', rom: 'wàimiàn', ej: '我在外面等你。', ejrom: 'wǒ zài wàimiàn děng nǐ', nota: 'Va después de la referencia: 在房子外面 (fuera de la casa).', alt: [{ t: '外边', rom: 'wàibian', nota: 'más hablado' }] }
    },
    {
      id: 'encima', nivel: 1,
      es: { t: 'encima', ej: 'El móvil está encima de la mesa.', nota: 'Con «de»: encima de la mesa.' },
      en: { t: 'on top of', ej: 'The phone is on top of the fridge.', alt: [{ t: 'on', nota: 'si hay contacto con la superficie: on the table' }] },
      fr: { t: 'au-dessus', ej: 'La lampe est au-dessus de la table.', nota: 'Con «de»: au-dessus de la table. Si hay contacto directo, lo normal es sur la table.', alt: [{ t: 'sur', nota: 'sobre una superficie, con contacto' }] },
      it: { t: 'sopra', ej: 'Il telefono è sopra il tavolo.', nota: 'Vale para contacto y para «por encima»: sopra il tavolo, sopra di me.' },
      de: { t: 'auf', ej: 'Das Handy liegt auf dem Tisch.', nota: 'Posición: dativo, auf dem Tisch. Movimiento: acusativo, auf den Tisch.' },
      ja: { t: '上', lec: 'うえ', rom: 'ue', ej: 'スマホは机の上にあります。', ejrom: 'sumaho wa tsukue no ue ni arimasu', nota: 'Se construye 〜の上に/で: テーブルの上に (encima de la mesa).' },
      ko: { t: '위', rom: 'wi', ej: '핸드폰은 책상 위에 있어요.', ejrom: 'haendeuponeun chaeksang wie isseoyo', nota: 'Se construye sustantivo + 위에: 테이블 위에 (encima de la mesa).' },
      zh: { t: '上面', rom: 'shàngmiàn', ej: '手机在桌子上面。', ejrom: 'shǒujī zài zhuōzi shàngmiàn', nota: 'En la frase suele bastar 上 después del objeto: 桌子上 (encima de la mesa).', alt: [{ t: '上边', rom: 'shàngbian', nota: 'más hablado' }] }
    },
    {
      id: 'debajo', nivel: 1,
      es: { t: 'debajo', ej: 'El gato está debajo de la cama.', nota: 'Con «de»: debajo de la mesa.' },
      en: { t: 'under', ej: 'The cat is under the bed.', alt: [{ t: 'underneath', nota: 'más enfático' }] },
      fr: { t: 'sous', ej: 'Le chat est sous le lit.', nota: 'Preposición directa, sin «de»: sous la table. Sin referencia, como adverbio: en dessous.', alt: [{ t: 'en dessous', nota: 'adverbio, o con «de»: en dessous de la table' }] },
      it: { t: 'sotto', ej: 'Il gatto è sotto il letto.', nota: 'Ante pronombre lleva «di»: sotto di me.' },
      de: { t: 'unter', ej: 'Die Katze ist unter dem Bett.', nota: 'Posición: dativo, unter dem Tisch. Movimiento: acusativo, unter den Tisch.' },
      ja: { t: '下', lec: 'した', rom: 'shita', ej: '猫がベッドの下にいます。', ejrom: 'neko ga beddo no shita ni imasu', nota: 'Se construye 〜の下に/で: テーブルの下に (debajo de la mesa).' },
      ko: { t: '밑', rom: 'mit', ej: '고양이가 침대 밑에 있어요.', ejrom: 'goyangiga chimdae mite isseoyo', nota: 'Es «justo debajo». Para una zona inferior más general se usa 아래 (arae).' },
      zh: { t: '下面', rom: 'xiàmiàn', ej: '猫在床下面。', ejrom: 'māo zài chuáng xiàmiàn', nota: 'Va después de la referencia: 桌子下面 (debajo de la mesa).', alt: [{ t: '下边', rom: 'xiàbian', nota: 'más hablado' }] }
    },
    {
      id: 'delante', nivel: 1,
      es: { t: 'delante', ej: 'Te espero delante del cine.', nota: 'Con «de»: delante de la puerta.' },
      en: { t: 'in front of', ej: 'I\'ll wait in front of the cinema.' },
      fr: { t: 'devant', ej: 'Je t\'attends devant le cinéma.', nota: 'Ya lleva la relación incorporada: devant la porte, sin «de».' },
      it: { t: 'davanti', ej: 'Ti aspetto davanti al cinema.', nota: 'Con «a»: davanti alla porta.' },
      de: { t: 'vor', ej: 'Ich warte vor dem Kino.', nota: 'Posición: dativo, vor der Tür. Movimiento: acusativo, vor die Tür.' },
      ja: { t: '前', lec: 'まえ', rom: 'mae', ej: '映画館の前で待っています。', ejrom: 'eigakan no mae de matte imasu', nota: 'Se construye 〜の前に/で: ドアの前に (delante de la puerta).' },
      ko: { t: '앞', rom: 'ap', ej: '영화관 앞에서 기다릴게요.', ejrom: 'yeonghwagwan apeseo gidarilgeyo', nota: 'Se construye sustantivo + 앞에: 문 앞에 (delante de la puerta).' },
      zh: { t: '前面', rom: 'qiánmiàn', ej: '我在电影院前面等你。', ejrom: 'wǒ zài diànyǐngyuàn qiánmiàn děng nǐ', nota: 'Va después de la referencia: 门前面 (delante de la puerta).', alt: [{ t: '前边', rom: 'qiánbian', nota: 'más hablado' }] }
    },
    {
      id: 'detras', nivel: 1,
      es: { t: 'detrás', ej: 'El parking está detrás del hotel.', nota: 'Con «de»: detrás de la casa.' },
      en: { t: 'behind', ej: 'The parking lot is behind the hotel.' },
      fr: { t: 'derrière', ej: 'Le parking est derrière l\'hôtel.', nota: 'Ya lleva la relación incorporada: derrière la maison, sin «de».' },
      it: { t: 'dietro', ej: 'Il parcheggio è dietro l\'albergo.', nota: 'Con «a» o «di»: dietro alla casa, dietro di me.' },
      de: { t: 'hinter', ej: 'Der Parkplatz ist hinter dem Hotel.', nota: 'Posición: dativo, hinter dem Haus. Movimiento: acusativo, hinter das Haus.' },
      ja: { t: '後ろ', lec: 'うしろ', rom: 'ushiro', ej: '駐車場はホテルの後ろです。', ejrom: 'chūshajō wa hoteru no ushiro desu', nota: 'Se construye 〜の後ろに/で: 家の後ろに (detrás de la casa).' },
      ko: { t: '뒤', rom: 'dwi', ej: '주차장은 호텔 뒤에 있어요.', ejrom: 'juchajangeun hotel dwie isseoyo', nota: 'Se construye sustantivo + 뒤에: 집 뒤에 (detrás de la casa).' },
      zh: { t: '后面', rom: 'hòumiàn', ej: '停车场在酒店后面。', ejrom: 'tíngchēchǎng zài jiǔdiàn hòumiàn', nota: 'Va después de la referencia: 房子后面 (detrás de la casa).', alt: [{ t: '后边', rom: 'hòubian', nota: 'más hablado' }] }
    },
    {
      id: 'al-lado', nivel: 1,
      es: { t: 'al lado', ej: 'La farmacia está al lado del banco.', nota: 'Con «de»: al lado del banco.' },
      en: { t: 'next to', ej: 'The pharmacy is next to the bank.', alt: [{ t: 'beside', nota: 'un poco más formal' }] },
      fr: { t: 'à côté', ej: 'La pharmacie est à côté de la banque.', nota: 'Con «de»: à côté de la banque.' },
      it: { t: 'accanto', ej: 'La farmacia è accanto alla banca.', nota: 'Con «a»: accanto alla banca.' },
      de: { t: 'neben', ej: 'Die Apotheke ist neben der Bank.', nota: 'Posición: dativo, neben der Bank. Movimiento: acusativo, neben die Bank.' },
      ja: { t: '隣', lec: 'となり', rom: 'tonari', ej: '薬局は銀行の隣です。', ejrom: 'yakkyoku wa ginkō no tonari desu', nota: 'Es el lado inmediato. そば (soba) es «cerca», no necesariamente pegado.' },
      ko: { t: '옆', rom: 'yeop', ej: '약국은 은행 옆에 있어요.', ejrom: 'yakgugeun eunhaeng yeope isseoyo', nota: 'Se construye sustantivo + 옆에: 은행 옆에 (al lado del banco).' },
      zh: { t: '旁边', rom: 'pángbiān', ej: '药店在银行旁边。', ejrom: 'yàodiàn zài yínháng pángbiān', nota: 'Va después de la referencia: 银行旁边 (al lado del banco).' }
    },
    {
      id: 'enfrente', nivel: 1,
      es: { t: 'enfrente', ej: 'El hotel está enfrente de la estación.', nota: 'Con «de»: enfrente del banco.' },
      en: { t: 'across from', ej: 'The hotel is across from the station.', alt: [{ t: 'opposite', nota: 'también correcto, sobre todo como preposición: opposite the bank' }] },
      fr: { t: 'en face', ej: 'L\'hôtel est en face de la gare.', nota: 'Con «de»: en face de la banque.' },
      it: { t: 'di fronte', ej: 'L\'albergo è di fronte alla stazione.', nota: 'Con «a»: di fronte alla banca.' },
      de: { t: 'gegenüber', ej: 'Das Hotel ist gegenüber dem Bahnhof.', nota: 'Va con dativo y a menudo detrás de la referencia: dem Bahnhof gegenüber (enfrente de la estación).' },
      ja: { t: '向かい', lec: 'むかい', rom: 'mukai', ej: 'ホテルは駅の向かいです。', ejrom: 'hoteru wa eki no mukai desu', nota: 'Se construye 〜の向かいに/で: 銀行の向かいに (enfrente del banco).' },
      ko: { t: '맞은편', rom: 'majeunpyeon', ej: '호텔은 역 맞은편에 있어요.', ejrom: 'hotereun yeok majeunpyeone isseoyo', nota: 'También 건너편 (geonneopyeon), «al otro lado».' },
      zh: { t: '对面', rom: 'duìmiàn', ej: '酒店在车站对面。', ejrom: 'jiǔdiàn zài chēzhàn duìmiàn', nota: 'Va después de la referencia: 银行对面 (enfrente del banco).' }
    },
    {
      id: 'entre', nivel: 1,
      es: { t: 'entre', ej: 'Siéntate entre Ana y yo.' },
      en: { t: 'between', ej: 'Sit between Ana and me.', alt: [{ t: 'among', nota: 'dentro de un grupo, sin delimitar dos extremos' }] },
      fr: { t: 'entre', ej: 'Assieds-toi entre Ana et moi.' },
      it: { t: 'tra', ej: 'Siediti tra Ana e me.', alt: [{ t: 'fra', nota: 'mismo significado; se elige por sonoridad' }] },
      de: { t: 'zwischen', ej: 'Setz dich zwischen Ana und mich.', nota: 'Posición: dativo, zwischen dem Tisch und der Tür. Movimiento: acusativo.' },
      ja: { t: '間', lec: 'あいだ', rom: 'aida', ej: 'アナさんと私の間に座ってください。', ejrom: 'Ana-san to watashi no aida ni suwatte kudasai', nota: 'Con dos referencias: AとBの間 (entre A y B).' },
      ko: { t: '사이', rom: 'sai', ej: '아나 씨와 저 사이에 앉으세요.', ejrom: 'Ana ssiwa jeo saie anjeuseyo', nota: 'Con dos referencias: A와/과 B 사이 (entre A y B).' },
      zh: { t: '之间', rom: 'zhījiān', ej: '药店在银行和超市之间。', ejrom: 'yàodiàn zài yínháng hé chāoshì zhījiān', nota: 'Con dos referencias: A和B之间 (entre A y B).' }
    },
    {
      id: 'arriba', nivel: 1, sentido: 'en la parte alta o superior',
      es: { t: 'arriba', ej: 'Los dormitorios están arriba.' },
      en: { t: 'up', ej: 'Look up, there\'s a rainbow!', alt: [{ t: 'upstairs', nota: 'en un piso superior' }, { t: 'above', nota: 'por encima, sin movimiento' }] },
      fr: { t: 'en haut', ej: 'Les chambres sont en haut.', nota: 'Posición general: está arriba. Para «encima de» algo concreto, au-dessus o sur.' },
      it: { t: 'in alto', ej: 'La valigia è in alto, sull\'armadio.', alt: [{ t: 'di sopra', nota: 'en la parte o planta superior' }] },
      de: { t: 'oben', ej: 'Die Schlafzimmer sind oben.', nota: 'Sin movimiento: arriba. Hacia arriba es nach oben.' },
      ja: { t: '上', lec: 'うえ', rom: 'ue', ej: '上を見てください。', ejrom: 'ue o mite kudasai', nota: 'La misma palabra de «encima». Si es un piso superior de la casa, suele precisarse 上の階 o 二階.' },
      ko: { t: '위', rom: 'wi', ej: '위를 보세요.', ejrom: 'wireul boseyo', nota: 'La misma palabra de «encima». Un piso superior es 위층 (wicheung).' },
      zh: { t: '上面', rom: 'shàngmiàn', ej: '你的书在上面。', ejrom: 'nǐ de shū zài shàngmiàn', nota: 'Comparte la raíz 上 con «encima». Si es la planta superior, se dice 楼上 (lóushàng).', alt: [{ t: '上边', rom: 'shàngbian', nota: 'más hablado' }] }
    },
    {
      id: 'abajo', nivel: 1, sentido: 'en la parte baja o inferior',
      es: { t: 'abajo', ej: 'Te espero abajo, en el portal.' },
      en: { t: 'down', ej: 'Don\'t look down!', alt: [{ t: 'downstairs', nota: 'en un piso inferior' }, { t: 'below', nota: 'por debajo, sin movimiento' }] },
      fr: { t: 'en bas', ej: 'Je t\'attends en bas.', nota: 'Posición general: está abajo. Para «debajo de» algo concreto, en dessous o sous.' },
      it: { t: 'in basso', ej: 'Firma qui in basso, per favore.', alt: [{ t: 'di sotto', nota: 'en la parte o planta inferior' }] },
      de: { t: 'unten', ej: 'Ich warte unten auf dich.', nota: 'Sin movimiento: abajo. Hacia abajo es nach unten.' },
      ja: { t: '下', lec: 'した', rom: 'shita', ej: '下を見ないでください。', ejrom: 'shita o minaide kudasai', nota: 'La misma palabra de «debajo». Para una planta inferior se precisa 下の階.' },
      ko: { t: '아래', rom: 'arae', ej: '아래를 보지 마세요.', ejrom: 'araereul boji maseyo', nota: 'Zona inferior general; 밑 (mit) es justo debajo de algo.' },
      zh: { t: '下面', rom: 'xiàmiàn', ej: '我在下面等你。', ejrom: 'wǒ zài xiàmiàn děng nǐ', nota: 'Comparte la raíz 下 con «debajo». Si es la planta inferior, se dice 楼下 (lóuxià).', alt: [{ t: '下边', rom: 'xiàbian', nota: 'más hablado' }] }
    },
    {
      id: 'alli', nivel: 1, sentido: 'a distancia lejana del hablante y del oyente', ver: ['ahi'],
      es: { t: 'allí', ej: 'El taxi está allí.', nota: 'Marca más lejanía que «ahí», aunque en el uso real la frontera es flexible.' },
      en: { t: 'over there', ej: 'The taxi is over there.', alt: [{ t: 'there', nota: 'no marca la lejanía' }] },
      fr: { t: 'là-bas', ej: 'Le taxi est là-bas.', nota: 'Marca más lejanía que là.' },
      it: { t: 'laggiù', ej: 'Il taxi è laggiù.', alt: [{ t: 'là', nota: 'más neutro; no siempre tan lejos' }] },
      de: { t: 'dort', ej: 'Das Taxi steht dort.', alt: [{ t: 'da drüben', nota: '«ahí al otro lado», más explícito' }] },
      ja: { t: 'あそこ', rom: 'asoko', ej: 'タクシーはあそこです。', ejrom: 'takushī wa asoko desu', nota: 'Lejos de quien habla y de quien escucha; そこ (soko) es cerca del oyente.' },
      ko: { t: '저기', rom: 'jeogi', ej: '택시는 저기 있어요.', ejrom: 'taeksineun jeogi isseoyo', nota: 'Lejos de ambos; 거기 (geogi) es cerca del oyente o un lugar ya mencionado.' },
      zh: { t: '那里', rom: 'nàli', aprox: true, ej: '出租车在那里。', ejrom: 'chūzūchē zài nàli', nota: 'El chino básico distingue cerca/lejos, pero no separa «ahí» de «allí».', alt: [{ t: '那儿', rom: 'nàr', zona: 'norte de China', nota: 'muy hablado' }] }
    },
    {
      id: 'alrededor', nivel: 2,
      es: { t: 'alrededor', nota: 'Con «de»: alrededor de la mesa.' },
      en: 'around',
      fr: { t: 'autour', nota: 'Con «de»: autour de la table.' },
      it: { t: 'intorno', nota: 'Con «a»: intorno al tavolo.' },
      de: { t: 'um ___ herum', nota: 'Rodea a la referencia: um den Tisch herum. En muchos contextos basta um + acusativo.' },
      ja: { t: '周り', lec: 'まわり', rom: 'mawari', nota: 'Se construye 〜の周りに/で: テーブルの周りに (alrededor de la mesa).' },
      ko: { t: '주위', rom: 'juwi', alt: [{ t: '둘레', rom: 'dulle', nota: 'el contorno o la vuelta' }] },
      zh: { t: '周围', rom: 'zhōuwéi', nota: 'Va después de la referencia: 桌子周围 (alrededor de la mesa).' }
    },
    {
      id: 'en-medio', nivel: 2,
      es: { t: 'en medio', nota: 'Con «de»: en medio de la plaza.' },
      en: 'in the middle',
      fr: { t: 'au milieu', nota: 'Con «de»: au milieu de la place.' },
      it: { t: 'in mezzo', nota: 'Con «a»: in mezzo alla piazza.' },
      de: { t: 'in der Mitte', nota: 'Literalmente «en el centro». Con referencia: in der Mitte des Platzes.' },
      ja: { t: '真ん中', lec: 'まんなか', rom: 'mannaka', nota: 'Es el centro exacto o muy central; 間 (aida) es «entre» dos cosas.' },
      ko: { t: '가운데', rom: 'gaunde', nota: 'Puede ser el centro de un espacio o el punto entre dos cosas.' },
      zh: { t: '中间', rom: 'zhōngjiān', nota: 'Puede ser «en medio» de un espacio; para «entre A y B» explícito se usa A和B之间.' }
    },
    {
      id: 'en-la-esquina', nivel: 2, sentido: 'en la esquina de la calle',
      es: 'en la esquina',
      en: { t: 'on the corner', alt: [{ t: 'at the corner', nota: 'también muy habitual; matiza el punto exacto' }] },
      fr: { t: 'au coin', nota: 'De la calle: au coin de la rue. Una esquina interior de una habitación es dans le coin.' },
      it: { t: 'all\'angolo', nota: 'De la calle: all\'angolo della strada. Si es el rincón interior, también nell\'angolo.' },
      de: { t: 'an der Ecke', nota: 'De la calle. Una esquina interior de una habitación suele ser in der Ecke.' },
      ja: { t: '角に', lec: 'かどに', rom: 'kado ni', nota: 'Ubicación estática. Si la acción ocurre allí («esperar en la esquina»), suele ser 角で. La esquina interior de una habitación es 隅 (sumi).' },
      ko: { t: '모퉁이에', rom: 'motungie', nota: 'Ubicación estática. Para una acción allí se usa 모퉁이에서. El rincón interior es 구석 (guseok).' },
      zh: { t: '在街角', rom: 'zài jiējiǎo', lit: 'estar esquina de calle', nota: 'La esquina interior de una habitación es 角落 (jiǎoluò).' }
    },
    {
      id: 'al-final-de', nivel: 2, sentido: 'de una calle o un recorrido',
      es: 'al final de',
      en: 'at the end of',
      fr: { t: 'au bout de', nota: 'Para un recorrido físico: au bout de la rue. Para tiempo o un acto: à la fin de.', alt: [{ t: 'à la fin de', nota: 'al final de un periodo, una película o un acto' }] },
      it: { t: 'in fondo a', nota: 'Para calles, pasillos y filas: in fondo alla strada. Para tiempo o un acto: alla fine di.', alt: [{ t: 'alla fine di', nota: 'al final de un periodo, una película o un acto' }] },
      de: { t: 'am Ende', nota: 'La referencia suele ir en genitivo: am Ende der Straße. También am Ende von + dativo en la conversación.' },
      ja: { t: '突き当たり', lec: 'つきあたり', rom: 'tsukiatari', nota: 'El final físico de una calle o pasillo: 道の突き当たり. Para el final de tiempo, texto o acto: 終わり (owari).', alt: [{ t: '終わり', lec: 'おわり', rom: 'owari', nota: 'final de tiempo, texto o acto' }] },
      ko: { t: '끝', rom: 'kkeut', nota: 'Se construye sustantivo + 끝에: 길 끝에 (al final del camino).' },
      zh: { t: '尽头', rom: 'jìntóu', lit: 'extremo final', nota: 'Para calles y recorridos: 路的尽头. Para el final de un periodo o una película: 最后 (zuìhòu) o 结尾 (jiéwěi).' }
    }
  ]
});
