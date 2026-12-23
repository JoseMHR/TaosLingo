/* Alfabetos · Sonidos especiales europeos (alemán, francés, inglés) */
LINGO.alfabeto('de-sonidos', {
  idioma: 'de',
  titulo: 'Los sonidos del alemán',
  resumen: 'El alemán se escribe bastante como suena; lo nuevo son la umlaut, el ch y alguna consonante cambiada.',
  notas: [
    'Buena noticia: el alemán se lee de forma mucho más regular que el inglés o el francés.',
    'La r alemana es gutural en la mayor parte del país; en zonas del sur y de Austria también se oye una r vibrante.',
    'Los sustantivos siempre van con mayúscula: útil para reconocerlos en la frase.'
  ],
  secciones: [
    {
      nombre: 'Vocales con umlaut',
      items: [
        { t: 'ä', rom: 'e abierta', nota: 'Como una e abierta, la de «perro»; nada que ver con la a.', ej: { t: 'ähnlich', lec: null, rom: 'énlij', es: 'parecido' } },
        { t: 'ö', rom: 'ö', nota: 'Como una e dicha con los labios redondeados en forma de o; no existe en español.', ej: { t: 'öffnen', lec: null, rom: 'öfnen', es: 'abrir' } },
        { t: 'ü', rom: 'ü', nota: 'Como la u francesa: di i con los labios fruncidos en u.', ej: { t: 'über', lec: null, rom: 'üba', es: 'sobre, encima de' } },
        { t: 'eu / äu', rom: 'oi', nota: 'Las dos se leen oi, como en «hoy».', ej: { t: 'heute', lec: null, rom: 'hóite', es: 'hoy' } }
      ]
    },
    {
      nombre: 'Consonantes especiales',
      items: [
        { t: 'ch (tras a, o, u)', rom: 'j fuerte', nota: 'Como la j española de jamón, gutural.', ej: { t: 'Buch', lec: null, rom: 'buuj', es: 'libro' } },
        { t: 'ch (tras i, e)', rom: 'j suave', nota: 'Más fina, entre sh y una j muy suave. También tras ä, ö, ü, ei, eu y tras consonante (Milch).', ej: { t: 'ich', lec: null, rom: 'ij (suave)', es: 'yo' } },
        { t: 'sch', rom: 'sh', nota: 'Como la sh inglesa.', ej: { t: 'schön', lec: null, rom: 'shön', es: 'bonito' } },
        { t: 'sp / st (al inicio)', rom: 'shp / sht', nota: 'Al inicio de palabra la s se vuelve sh: Sport suena shport, Straße suena shtrasa.', ej: { t: 'spielen', lec: null, rom: 'shpílen', es: 'jugar' } },
        { t: 'z', rom: 'ts', nota: 'Siempre ts, como en pizza.', ej: { t: 'Zeit', lec: null, rom: 'tsait', es: 'tiempo' } },
        { t: 'w', rom: 'v', nota: 'Suena como la v inglesa (labio contra dientes), nunca como una u.', ej: { t: 'Wien', lec: null, rom: 'viin', es: 'Viena' } },
        { t: 'v', rom: 'f', nota: 'Suena f en palabras alemanas: Vater suena fater.', ej: { t: 'viel', lec: null, rom: 'fiil', es: 'mucho' } },
        { t: 'ß / ss', rom: 's fuerte', nota: 'Siempre una s sorda, como la española. ß (Eszett) va tras vocal larga o diptongo; ss, tras vocal corta.', ej: { t: 'Straße', lec: null, rom: 'shtrása', es: 'calle' } },
        { t: 'r', rom: 'r gutural', nota: 'Como la r francesa, en la garganta; al final de sílaba casi se vuelve una a breve.', ej: { t: 'rot', lec: null, rom: 'root (r gutural)', es: 'rojo' } },
        { t: 'b, d, g finales', rom: 'p, t, k', nota: 'Al final de palabra o de sílaba se ensordecen: Hund suena hunt, Tag suena taak.', ej: { t: 'Tag', lec: null, rom: 'taak', es: 'día' } }
      ]
    },
    {
      nombre: 'Vocales largas y cortas',
      items: [
        { t: 'vocal + h', rom: 'vocal larga', nota: 'La h no se pronuncia: solo alarga la vocal. eh suena e larga.', ej: { t: 'sehen', lec: null, rom: 'séen', es: 'ver' } },
        { t: 'vocal doble', rom: 'vocal larga', nota: 'aa, ee, oo se leen como una sola vocal larga.', ej: { t: 'Boot', lec: null, rom: 'boot', es: 'barca' } },
        { t: 'ie / ei', rom: 'ii / ai', nota: 'ie es una i larga y ei se lee ai: no las cambies. Liebe suena líibe; mein suena main.', ej: { t: 'Liebe', lec: null, rom: 'líibe', es: 'amor' } },
        { t: 'vocal + doble consonante', rom: 'vocal corta', nota: 'Ante una consonante doble la vocal es corta y seca. Cambia el significado: Ofen (horno) tiene la o larga y offen (abierto), corta.', ej: { t: 'offen', lec: null, rom: 'ófen', es: 'abierto' } }
      ]
    }
  ]
});

LINGO.alfabeto('fr-sonidos', {
  idioma: 'fr',
  titulo: 'Los sonidos del francés',
  resumen: 'Lo escrito y lo dicho van por caminos distintos: nasales, la u francesa y muchas letras mudas.',
  notas: [
    'El francés no se lee letra a letra: conviene aprender cada palabra con su sonido completo.',
    'El acento cae siempre al final de la palabra o del grupo de palabras.',
    'Las combinaciones de letras forman sonidos fijos: ai, eu, oi, ch, gn... se aprenden como piezas.'
  ],
  secciones: [
    {
      nombre: 'Vocales nasales',
      items: [
        { t: 'an / en', rom: 'ã', nota: 'No es una n real: la vocal se nasaliza y la n no se pronuncia.', ej: { t: 'enfant', lec: null, rom: 'ãfã', es: 'niño' } },
        { t: 'on', rom: 'õ', nota: 'O nasal; la n no suena.', ej: { t: 'bonjour', lec: null, rom: 'bõʒur', es: 'buenos días' } },
        { t: 'in / ain / ein', rom: 'ẽ', nota: 'Las tres escrituras suenan igual: e nasal abierta.', ej: { t: 'pain', lec: null, rom: 'pẽ', es: 'pan' } },
        { t: 'un', rom: 'œ̃', nota: 'Nasal redondeada. En gran parte de Francia ya suena igual que in, así que no te obsesiones.', ej: { t: 'brun', lec: null, rom: 'brœ̃', es: 'moreno' } }
      ]
    },
    {
      nombre: 'La u y las vocales cerradas',
      items: [
        { t: 'u', rom: 'ü', nota: 'La famosa u francesa: di i con los labios fruncidos como si dijeras u. Igual que la ü alemana.', ej: { t: 'tu', lec: null, rom: 'tü', es: 'tú' } },
        { t: 'ou', rom: 'u', nota: 'Esta sí es la u española. u y ou son palabras distintas: cuidado.', ej: { t: 'vous', lec: null, rom: 'vu', es: 'usted, vosotros' } },
        { t: 'eu', rom: 'ö', nota: 'Como la ö alemana: e con labios de o.', ej: { t: 'deux', lec: null, rom: 'dö', es: 'dos' } },
        { t: 'oi', rom: 'ua', nota: 'Siempre se lee ua.', ej: { t: 'moi', lec: null, rom: 'muá', es: 'yo, mí' } }
      ]
    },
    {
      nombre: 'Lo que no se pronuncia',
      items: [
        { t: 'consonantes finales', rom: '(mudas)', nota: 'La mayoría de consonantes finales no suenan: petit se dice petí, beaucoup se dice bocú.', ej: { t: 'beaucoup', lec: null, rom: 'bocú', es: 'mucho' } },
        { t: 'petit', rom: 'petí', nota: 'Caso típico: la t final no suena. Ojo: en la femenina petite sí suena.', ej: { t: 'petit', lec: null, rom: 'petí', es: 'pequeño' } },
        { t: 'liaison', rom: '(enlace)', nota: 'Lo contrario: si la siguiente palabra empieza por vocal, la consonante muda resucita: les amis suena lé zamí.', ej: { t: 'les amis', lec: null, rom: 'lé zamí', es: 'los amigos' } },
        { t: 'e final', rom: '(muda)', nota: 'La e sin acento al final de palabra apenas suena: table se dice tabl.', ej: { t: 'table', lec: null, rom: 'tabl', es: 'mesa' } }
      ]
    },
    {
      nombre: 'La r francesa',
      items: [
        { t: 'r', rom: 'r gutural', nota: 'Se hace en la garganta, como unas gárgaras suaves; nunca vibra con la punta de la lengua.', ej: { t: 'merci', lec: null, rom: 'mersí (r gutural)', es: 'gracias' } },
        { t: 'r + vocal nasal', rom: 'r + ã', nota: 'Combinación frecuente en palabras comunes.', ej: { t: 'France', lec: null, rom: 'Frãs', es: 'Francia' } }
      ]
    }
  ]
});

LINGO.alfabeto('en-sonidos', {
  idioma: 'en',
  titulo: 'Las trampas del inglés para hispanohablantes',
  resumen: 'Los sonidos que no existen en español y que marcan la diferencia entre entender y no entender.',
  notas: [
    'El inglés no se escribe como suena: aprende cada palabra nueva con su pronunciación.',
    'El ritmo manda: las sílabas importantes suenan fuerte y claras, y el resto se aplasta hacia la schwa.',
    'Ninguna de estas trampas es imposible: todas son cuestión de práctica, no de talento.'
  ],
  secciones: [
    {
      nombre: 'th: dos sonidos',
      items: [
        { t: 'th (sorda)', rom: 'z española', nota: 'Lengua entre los dientes y sopla: es la z o c de caza del español de España.', ej: { t: 'think', lec: null, rom: 'zink', es: 'pensar' } },
        { t: 'th (sonora)', rom: 'd suave', nota: 'Misma posición pero con voz: se parece mucho a la d suave de «nada». Aparece en palabras muy comunes: the, this, that.', ej: { t: 'this', lec: null, rom: 'dis (d de «nada»)', es: 'esto' } }
      ]
    },
    {
      nombre: 'v vs b',
      items: [
        { t: 'v', rom: 'v', nota: 'Labio inferior contra los dientes de arriba, con zumbido. En español no existe este contraste, pero en inglés sí.', ej: { t: 'very', lec: null, rom: 'veri', es: 'muy' } },
        { t: 'b', rom: 'b', nota: 'Con los dos labios. Very y berry no suenan igual: los nativos las distinguen siempre.', ej: { t: 'berry', lec: null, rom: 'beri', es: 'baya' } }
      ]
    },
    {
      nombre: 'La schwa',
      items: [
        { t: 'ə', rom: 'schwa', nota: 'Nota de oro: la vocal neutra, la más común del inglés. Muchas vocales sin acento se relajan hasta ser una e rapidísima y borrosa.', ej: { t: 'about', lec: null, rom: 'ebáut', es: 'sobre, acerca de' } },
        { t: 'er final', rom: 'schwa + r', nota: 'En inglés americano la r final se oye (tícher); en el británico estándar no suena y teacher termina en schwa.', ej: { t: 'teacher', lec: null, rom: 'tícher', es: 'profesor' } }
      ]
    },
    {
      nombre: 'Vocales largas vs cortas',
      items: [
        { t: 'i corta', rom: 'i corta', nota: 'Relajada y breve, casi entre i y e. Cambiarla por una i larga cambia la palabra.', ej: { t: 'ship', lec: null, rom: 'ship (corta)', es: 'barco' } },
        { t: 'i larga', rom: 'ii', nota: 'Larga y tensa. Ship y sheep son palabras distintas.', ej: { t: 'sheep', lec: null, rom: 'shiip', es: 'oveja' } }
      ]
    },
    {
      nombre: 'r inglesa',
      items: [
        { t: 'r', rom: 'r suave', nota: 'No se enrolla: la lengua se curva sin tocar el paladar. En el inglés británico estándar no suena al final de palabra ni antes de consonante.', ej: { t: 'red', lec: null, rom: 'red (r suave)', es: 'rojo' } }
      ]
    },
    {
      nombre: 'h aspirada',
      items: [
        { t: 'h', rom: 'j suave', nota: 'Un soplo de aire, como una j muy suave o un suspiro. Casi nunca es muda (excepciones: hour, honest).', ej: { t: 'house', lec: null, rom: 'jaus', es: 'casa' } }
      ]
    }
  ]
});
