/* Alfabetos · Chino (pinyin) */
LINGO.alfabeto('zh-pinyin', {
  idioma: 'zh',
  titulo: 'Pinyin: los sonidos del mandarín',
  resumen: 'El sistema oficial para escribir los sonidos del chino con letras latinas: iniciales, finales y cuatro tonos.',
  notas: [
    'El pinyin es solo para aprender: los carteles, libros y mensajes reales van en caracteres (hanzi).',
    'Dos terceros tonos seguidos no se mantienen: el primero se dice como segundo. 你好 se escribe nǐ hǎo pero se dice ní hǎo.',
    'El tono no es decoración: cambia la palabra entera, como se ve en mā/má/mǎ/mà.',
    'q, x, c y zh no suenan para nada como en español: mira las notas de las iniciales antes de fiarte.'
  ],
  secciones: [
    {
      nombre: 'Los 4 tonos (y el neutro)',
      items: [
        { t: 'ā', rom: '1er tono', nota: 'Alto y plano, como cantar una nota sostenida.', ej: { t: '妈', lec: null, rom: 'mā', es: 'mamá' } },
        { t: 'á', rom: '2º tono', nota: 'Ascendente, como cuando preguntas ¿sí?', ej: { t: '麻', lec: null, rom: 'má', es: 'cáñamo' } },
        { t: 'ǎ', rom: '3er tono', nota: 'Baja y vuelve a subir; en mitad de frase casi solo baja: grave y corto.', ej: { t: '马', lec: null, rom: 'mǎ', es: 'caballo' } },
        { t: 'à', rom: '4º tono', nota: 'Descendente y seco, como una orden: ¡ya!', ej: { t: '骂', lec: null, rom: 'mà', es: 'regañar, insultar' } },
        { t: 'a', rom: 'tono neutro', nota: 'Sin marca: ligero y rápido, como una sílaba sin acento.', ej: { t: '吗', lec: null, rom: 'ma', es: 'partícula de pregunta' } }
      ]
    },
    {
      nombre: 'Iniciales',
      items: [
        { t: 'b', rom: 'b', nota: 'Suena como la p española: sin soplo de aire. No es una b sonora.', ej: { t: '八', lec: null, rom: 'bā', es: 'ocho' } },
        { t: 'p', rom: 'p', nota: 'P aspirada, con un soplo de aire claro.', ej: { t: '跑', lec: null, rom: 'pǎo', es: 'correr' } },
        { t: 'm', rom: 'm', ej: { t: '妈妈', lec: null, rom: 'māma', es: 'mamá' } },
        { t: 'f', rom: 'f', ej: { t: '飞', lec: null, rom: 'fēi', es: 'volar' } },
        { t: 'd', rom: 'd', nota: 'Suena como la t española: sin soplo de aire.', ej: { t: '大', lec: null, rom: 'dà', es: 'grande' } },
        { t: 't', rom: 't', nota: 'T aspirada, con soplo de aire.', ej: { t: '他', lec: null, rom: 'tā', es: 'él' } },
        { t: 'n', rom: 'n', ej: { t: '你', lec: null, rom: 'nǐ', es: 'tú' } },
        { t: 'l', rom: 'l', ej: { t: '来', lec: null, rom: 'lái', es: 'venir' } },
        { t: 'g', rom: 'g', nota: 'Suena como la k española: sin soplo de aire.', ej: { t: '狗', lec: null, rom: 'gǒu', es: 'perro' } },
        { t: 'k', rom: 'k', nota: 'K aspirada, con soplo de aire.', ej: { t: '看', lec: null, rom: 'kàn', es: 'mirar' } },
        { t: 'h', rom: 'h', nota: 'Parecida a la j española de «jamón», algo más suave.', ej: { t: '好', lec: null, rom: 'hǎo', es: 'bueno' } },
        { t: 'j', rom: 'j', nota: 'Sin equivalente exacto: como una ch suave, sin soplo, con la punta de la lengua apoyada detrás de los dientes de abajo.', ej: { t: '家', lec: null, rom: 'jiā', es: 'casa, familia' } },
        { t: 'q', rom: 'q', nota: 'Como la j del pinyin pero con soplo de aire; nunca suena como la q española.', ej: { t: '七', lec: null, rom: 'qī', es: 'siete' } },
        { t: 'x', rom: 'x', nota: 'Entre s y sh, con la lengua plana detrás de los dientes de abajo; nunca como la x española.', ej: { t: '小', lec: null, rom: 'xiǎo', es: 'pequeño' } },
        { t: 'zh', rom: 'zh', nota: 'Retrofleja: como una ch sin soplo, con la punta de la lengua curvada hacia atrás.', ej: { t: '中', lec: null, rom: 'zhōng', es: 'centro, medio' } },
        { t: 'ch', rom: 'ch', nota: 'Retrofleja aspirada: como zh, pero con soplo de aire.', ej: { t: '吃', lec: null, rom: 'chī', es: 'comer' } },
        { t: 'sh', rom: 'sh', nota: 'Retrofleja: una sh con la punta de la lengua curvada hacia atrás.', ej: { t: '水', lec: null, rom: 'shuǐ', es: 'agua' } },
        { t: 'r', rom: 'r', nota: 'Retrofleja: entre la r inglesa y la j francesa de «je»; nunca vibra como la r española.', ej: { t: '人', lec: null, rom: 'rén', es: 'persona' } },
        { t: 'z', rom: 'z', nota: 'Como ts, sin soplo de aire; nunca como la z española.', ej: { t: '在', lec: null, rom: 'zài', es: 'estar en' } },
        { t: 'c', rom: 'c', nota: 'Como ts con un soplo fuerte de aire; nunca suena como la c española.', ej: { t: '菜', lec: null, rom: 'cài', es: 'verdura, plato' } },
        { t: 's', rom: 's', ej: { t: '三', lec: null, rom: 'sān', es: 'tres' } },
        { t: 'y', rom: 'y', nota: 'No es una inicial real: es como se escriben i y ü al empezar sílaba (yi, yu).', ej: { t: '一', lec: null, rom: 'yī', es: 'uno' } },
        { t: 'w', rom: 'w', nota: 'No es una inicial real: es como se escribe u al empezar sílaba (wu, wo).', ej: { t: '我', lec: null, rom: 'wǒ', es: 'yo' } }
      ]
    },
    {
      nombre: 'Finales básicas',
      items: [
        { t: 'a', rom: 'a', nota: 'Como la a española.' },
        { t: 'o', rom: 'o', nota: 'Como la o española; tras b, p, m, f suena casi uo.' },
        { t: 'e', rom: 'e', nota: 'Ojo: sola no es la e española, sino una vocal de garganta, como decir o sin redondear los labios (喝, hē, beber). En ie y üe sí suena como nuestra e.' },
        { t: 'ai', rom: 'ai', nota: 'Como en aire.' },
        { t: 'ei', rom: 'ei', nota: 'Como ei en reina.' },
        { t: 'ao', rom: 'ao', nota: 'Como au en pausa.' },
        { t: 'ou', rom: 'ou', nota: 'Como o + u corridas.' },
        { t: 'an', rom: 'an' },
        { t: 'en', rom: 'en', nota: 'La e es neutra y breve, más oscura que la española.' },
        { t: 'ang', rom: 'ang', nota: 'La ng final se hace con la parte de atrás de la lengua, como la n de «tengo», sin decir la g.' },
        { t: 'eng', rom: 'eng' },
        { t: 'er', rom: 'er', nota: 'Una e neutra con la lengua curvada hacia atrás, como er en inglés americano: 二 (èr, dos). Añadida al final de otras palabras (erhua) es típica del norte.' },
        { t: 'i', rom: 'i', nota: 'Como la i española, salvo tras zh, ch, sh, r, z, c, s, donde es una vocal zumbante casi cerrada.' },
        { t: 'ie', rom: 'ie', nota: 'Como ie en pie.' },
        { t: 'iu', rom: 'iu', nota: 'En realidad es iou abreviado: suena iou, no iu seca.' },
        { t: 'ian', rom: 'ian', nota: 'Ojo: suena ien, no ian: 天 (tiān, cielo).' },
        { t: 'in', rom: 'in' },
        { t: 'ing', rom: 'ing' },
        { t: 'u', rom: 'u', nota: 'Como la u española.' },
        { t: 'uo', rom: 'uo' },
        { t: 'ui', rom: 'ui', nota: 'En realidad es uei abreviado: suena uei.' },
        { t: 'un', rom: 'un', nota: 'Casi siempre es uen abreviado: 春 (chūn, primavera). Tras j, q, x es ün.' },
        { t: 'ong', rom: 'ong', nota: 'Suena casi ung, con la ng de «tengo».' },
        { t: 'ü', rom: 'ü', nota: 'Sin equivalente en español: frunce los labios como para decir u pero di i. Como la u francesa o la ü alemana.', ej: { t: '女', lec: null, rom: 'nǚ', es: 'mujer' } },
        { t: 'üe', rom: 'üe', nota: 'La misma ü deslizando hacia e. Tras j, q, x y como yue se escribe sin puntos, pero se sigue pronunciando üe.', ej: { t: '月', lec: null, rom: 'yuè', es: 'luna, mes' } }
      ]
    }
  ]
});
