/* Vocabulario · Materiales: madera, metal, plástico, vidrio, oro, plata, piedra, cuero, tela, algodón */
LINGO.tema('materiales', {
  claves: {
    en: 'El material se usa como adjetivo delante del nombre, sin preposición: a gold ring, a plastic bag.',
    de: 'Muchos materiales son neutros (das Gold, das Holz, das Glas) y, como material, no tienen plural porque son incontables.',
    ja: 'El material se enlaza con の: 木の机 (ki no tsukue), una mesa de madera.',
    zh: 'El material va delante del objeto, normalmente sin 的: 木头桌子 (o 木桌), una mesa de madera; 塑料袋, una bolsa de plástico.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'madera', nivel: 2,
      es: { t: 'la madera', gen: 'f' },
      en: 'wood',
      fr: { t: 'le bois', gen: 'm' },
      it: { t: 'il legno', gen: 'm', nota: 'Ojo: legna es la leña para el fuego.' },
      de: { t: 'das Holz', gen: 'n', sinpl: true, nota: 'Nombre de masa: sin plural para el material.' },
      ja: { t: '木', lec: 'き', rom: 'ki', nota: 'La misma palabra que árbol; 木材 (mokuzai) es la madera como material de construcción.' },
      ko: { t: '나무', rom: 'namu', nota: 'La misma palabra que árbol.' },
      zh: { t: '木头', rom: 'mùtou',
            alt: [{ t: '木材', rom: 'mùcái', nota: 'la madera como material, más formal' }] }
    },
    {
      id: 'metal', nivel: 2,
      es: { t: 'el metal', gen: 'm' },
      en: 'metal',
      fr: { t: 'le métal', gen: 'm' },
      it: { t: 'il metallo', gen: 'm' },
      de: { t: 'das Metall', gen: 'n', sinpl: true },
      ja: { t: '金属', lec: 'きんぞく', rom: 'kinzoku' },
      ko: { t: '금속', rom: 'geumsok' },
      zh: { t: '金属', rom: 'jīnshǔ' }
    },
    {
      id: 'plastico', nivel: 2,
      es: { t: 'el plástico', gen: 'm' },
      en: 'plastic',
      fr: { t: 'le plastique', gen: 'm' },
      it: { t: 'la plastica', gen: 'f' },
      de: { t: 'das Plastik', gen: 'n', sinpl: true,
            alt: [{ t: 'der Kunststoff', gen: 'm', nota: 'la palabra técnica y oficial, lit. "material artificial"' }] },
      ja: { t: 'プラスチック', rom: 'purasuchikku',
            alt: [{ t: 'ビニール', rom: 'binīru', nota: 'el plástico de bolsas y láminas, de vinyl' }] },
      ko: { t: '플라스틱', rom: 'peullaseutik' },
      zh: { t: '塑料', rom: 'sùliào' }
    },
    {
      id: 'vidrio', nivel: 2,
      nota: 'En inglés, francés y alemán la misma palabra es el material y el vaso de beber (glass, verre, Glas); en italiano il vetro es el material y il bicchiere el vaso.',
      es: { t: 'el vidrio', gen: 'm',
            alt: [{ t: 'el cristal', gen: 'm', nota: 'la palabra de cada día en España: una copa de cristal' }] },
      en: { t: 'glass', nota: 'Incontable para el material; a glass es un vaso.' },
      fr: { t: 'le verre', gen: 'm', nota: 'La misma trampa: un verre es un vaso de beber.' },
      it: { t: 'il vetro', gen: 'm', nota: 'El material; el vaso de beber es il bicchiere.' },
      de: { t: 'das Glas', gen: 'n', sinpl: true, nota: 'Das Glas vale para el material y también para el vaso: ein Glas Wasser.' },
      ja: { t: 'ガラス', rom: 'garasu', nota: 'El material, del holandés glas; el vaso de beber es グラス (gurasu), del inglés glass. Sutileza sonora importante.' },
      ko: { t: '유리', rom: 'yuri' },
      zh: { t: '玻璃', rom: 'bōli' }
    },
    {
      id: 'tela', nivel: 3, sentido: 'el material textil',
      es: { t: 'la tela', gen: 'f' },
      en: { t: 'fabric',
            alt: [{ t: 'cloth', nota: 'también el paño o trapo, según el contexto' }] },
      fr: { t: 'le tissu', gen: 'm' },
      it: { t: 'il tessuto', gen: 'm',
            alt: [{ t: 'la stoffa', gen: 'f', nota: 'igual de común en las tiendas' }] },
      de: { t: 'der Stoff', gen: 'm', pl: 'die Stoffe', nota: 'Stoff es también "material" o "materia" en general.' },
      ja: { t: '布', lec: 'ぬの', rom: 'nuno' },
      ko: { t: '천', rom: 'cheon',
            alt: [{ t: '옷감', rom: 'otgam', nota: 'la tela para hacer ropa' }] },
      zh: { t: '布', rom: 'bù',
            alt: [{ t: '布料', rom: 'bùliào', nota: 'el material textil, más explícito' }] }
    },
    {
      id: 'oro', nivel: 2,
      nota: 'Material y color a la vez: en varios idiomas "dorado/de color oro" se dice con otra palabra (golden, doré, goldfarben).',
      es: { t: 'el oro', gen: 'm' },
      en: 'gold',
      fr: { t: 'l\'or', gen: 'm' },
      it: { t: 'l\'oro', gen: 'm' },
      de: { t: 'das Gold', gen: 'n', sinpl: true },
      ja: { t: '金', lec: 'きん', rom: 'kin', nota: 'Con la lectura かね (kane), la misma letra es el dinero.' },
      ko: { t: '금', rom: 'geum' },
      zh: { t: '黄金', rom: 'huángjīn',
            alt: [{ t: '金', rom: 'jīn', nota: 'la raíz en compuestos y en el color: 金色 (jīnsè), dorado' }] }
    },
    {
      id: 'plata', nivel: 2,
      nota: 'En Latinoamérica plata es también el dinero en la conversación; en francés pasa lo mismo con argent.',
      es: { t: 'la plata', gen: 'f' },
      en: 'silver',
      fr: { t: 'l\'argent', gen: 'm', nota: 'También es el dinero: igual que la plata en Latinoamérica.' },
      it: { t: 'l\'argento', gen: 'm' },
      de: { t: 'das Silber', gen: 'n', sinpl: true },
      ja: { t: '銀', lec: 'ぎん', rom: 'gin', nota: 'El color plata es 銀色 (gin\'iro). Sale también en 銀行 (ginkō), el banco.' },
      ko: { t: '은', rom: 'eun', nota: 'El color plata es 은색 (eunsaek). Sale también en 은행 (eunhaeng), el banco.' },
      zh: { t: '银', rom: 'yín', nota: 'El color plata es 银色 (yínsè). Sale también en 银行 (yínháng), el banco.' }
    },
    {
      id: 'piedra', nivel: 2,
      es: { t: 'la piedra', gen: 'f' },
      en: { t: 'stone',
            alt: [{ t: 'rock', zona: 'EE. UU.', nota: 'allí rock es también la piedra suelta, no solo la roca grande' }] },
      fr: { t: 'la pierre', gen: 'f' },
      it: { t: 'la pietra', gen: 'f' },
      de: { t: 'der Stein', gen: 'm', pl: 'die Steine' },
      ja: { t: '石', lec: 'いし', rom: 'ishi' },
      ko: { t: '돌', rom: 'dol' },
      zh: { t: '石头', rom: 'shítou' }
    },
    {
      id: 'cuero', nivel: 3, sentido: 'el material de la piel curtida',
      es: { t: 'el cuero', gen: 'm',
            alt: [{ t: 'la piel', gen: 'f', nota: 'en las tiendas: una chaqueta de piel' }] },
      en: 'leather',
      fr: { t: 'le cuir', gen: 'm' },
      it: { t: 'la pelle', gen: 'f', nota: 'La palabra de las tiendas: una giacca di pelle.',
            alt: [{ t: 'il cuoio', gen: 'm', nota: 'el cuero grueso y curtido' }] },
      de: { t: 'das Leder', gen: 'n', sinpl: true },
      ja: { t: '革', lec: 'かわ', rom: 'kawa', nota: 'Se lee igual que 皮 (kawa), la piel sin curtir.',
            alt: [{ t: 'レザー', rom: 'rezā', nota: 'el préstamo de las tiendas de moda' }] },
      ko: { t: '가죽', rom: 'gajuk' },
      zh: { t: '皮革', rom: 'pígé',
            alt: [{ t: '皮', rom: 'pí', nota: 'en la conversación y los compuestos: 皮鞋 (píxié), zapatos de cuero' }] }
    },
    {
      id: 'algodon', nivel: 3,
      es: { t: 'el algodón', gen: 'm' },
      en: 'cotton',
      fr: { t: 'le coton', gen: 'm' },
      it: { t: 'il cotone', gen: 'm' },
      de: { t: 'die Baumwolle', gen: 'f', lit: 'lana de árbol', sinpl: true, nota: 'Incontable, sin plural.' },
      ja: { t: '綿', lec: 'めん', rom: 'men', nota: 'La lectura de las etiquetas: 綿100% (men hyaku pāsento); sola, la fibra de la planta se lee わた (wata).',
            alt: [{ t: 'コットン', rom: 'kotton', nota: 'el préstamo de las tiendas de ropa' }] },
      ko: { t: '면', rom: 'myeon', nota: 'La palabra de las etiquetas de ropa.',
            alt: [{ t: '코튼', rom: 'koteun', nota: 'el préstamo en las tiendas' }] },
      zh: { t: '棉', rom: 'mián', nota: 'En las etiquetas: 纯棉 (chúnmián), cien por cien algodón.',
            alt: [{ t: '棉布', rom: 'miánbù', nota: 'la tela de algodón' }] }
    }
  ]
});
