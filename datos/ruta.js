/* =====================================================================
   TaosLingo — Ruta A1: qué aprender y en qué orden.
   Cada objetivo es un "puedo…" (como los descriptores A1 del MCER) y
   enlaza los temas que lo cubren. `ficha: true` = la ficha del idioma.
   El revisor avisa si un tema del catálogo no está en ninguna etapa.
   ===================================================================== */
LINGO.ruta = [
  {
    id: 'dia-1', nombre: 'Día 1 · Sobrevivir',
    objetivos: [
      { puedo: 'Reconocer cómo suena y cómo se escribe el idioma', temas: [], ficha: true },
      { puedo: 'Saludar, despedirme y decir "encantado"', temas: ['saludos'] },
      { puedo: 'Pedir ayuda y permiso con educación (y encontrar el baño)', temas: ['ayuda-permiso', 'pedir-educado'] },
      { puedo: 'Pedir por favor, dar las gracias y disculparme', temas: ['cortesia'] },
      { puedo: 'Decir que no entiendo y pedir que me lo repitan más despacio', temas: ['entender', 'respuestas'] }
    ]
  },
  {
    id: 'semana-1', nombre: 'Semana 1 · Lo básico',
    objetivos: [
      { puedo: 'Presentarme: nombre, de dónde soy y qué idiomas hablo', temas: ['presentarse', 'paises', 'pronombres', 'ser-tener', 'datos-personales'] },
      { puedo: 'Contar, dar mi teléfono y mi correo, y entender un precio', temas: ['numeros', 'contacto'] },
      { puedo: 'Decir y preguntar la hora, el día y la fecha', temas: ['hora', 'calendario', 'cuando', 'hora-tiempo'] },
      { puedo: 'Hacer preguntas sencillas y negar', temas: ['preguntas', 'preguntar', 'hacer-preguntas', 'negacion', 'orden'] },
      { puedo: 'Unir ideas con las palabras y verbos más frecuentes', temas: ['palabras-clave', 'gente-cosas', 'verbos', 'genero-articulos', 'plural'] }
    ]
  },
  {
    id: 'semana-2', nombre: 'Semana 2 · En la calle',
    objetivos: [
      { puedo: 'Pedir comida y bebida', temas: ['restaurante', 'comida', 'bebida', 'frutas-verduras', 'carnes-platos', 'pedir'] },
      { puedo: 'Comprar, contar cosas y pagar', temas: ['compras', 'tiendas-dinero', 'medidas', 'contadores', 'mercado', 'envases', 'banco'] },
      { puedo: 'Describir algo: color, tamaño, precio', temas: ['colores', 'describir', 'describir-2', 'ropa'] },
      { puedo: 'Preguntar cómo llegar y moverme en transporte', temas: ['direcciones', 'ciudad', 'transporte', 'posiciones', 'taxi'] },
      { puedo: 'Leer los carteles y avisos de la calle', temas: ['carteles'] },
      { puedo: 'Visitar un museo o un monumento: entradas, fotos y visitas guiadas', temas: ['turismo-frases', 'turismo-vocab'] },
      { puedo: 'Moverme por el aeropuerto: facturar, embarcar y recoger las maletas', temas: ['aeropuerto'] },
      { puedo: 'Alojarme en un hotel y llevar mis cosas encima', temas: ['hotel', 'casa', 'objetos'] },
      { puedo: 'Pedir ayuda en una urgencia y explicar qué me duele', temas: ['emergencias', 'salud', 'cuerpo', 'salud-vocab'] }
    ]
  },
  {
    id: 'semana-3', nombre: 'Semana 3 · En el trabajo',
    objetivos: [
      { puedo: 'Tratar a cada persona con la cortesía adecuada', temas: ['tratamiento'] },
      { puedo: 'Saludar, seguir lo básico y despedirme en una reunión', temas: ['reuniones'] },
      { puedo: 'Escribir un mensaje corto de chat o correo', temas: ['chat-email'] },
      { puedo: 'Contar a qué me dedico', temas: ['mi-trabajo', 'profesiones', 'oficina', 'tecnologia', 'trabajo-vocab'] },
      { puedo: 'Pedir ayuda a un compañero o avisar de que vuelvo enseguida', temas: ['en-la-oficina', 'poder-necesitar'] },
      { puedo: 'Atender o hacer una llamada sencilla', temas: ['telefono'] }
    ]
  },
  {
    id: 'semana-4', nombre: 'Semana 4 · Conversar',
    objetivos: [
      { puedo: 'Hablar de mi familia, mis gustos y mis planes', temas: ['familia', 'gustos', 'gustos-frases', 'planes', 'conversacion', 'tiempo-libre', 'reacciones'] },
      { puedo: 'Ir a casa de alguien y portarme bien', temas: ['en-casa'] },
      { puedo: 'Describir a una persona: su carácter y su aspecto', temas: ['caracter-aspecto'] },
      { puedo: 'Hablar de mi día a día, mis cosas y mis estudios', temas: ['verbos-2', 'verbos-3', 'escuela', 'menaje', 'materiales'] },
      { puedo: 'Decir cómo estoy y cómo me siento', temas: ['estados', 'emociones'] },
      { puedo: 'Quedar con alguien', temas: ['quedar'] },
      { puedo: 'Felicitar y desear algo en cada ocasión', temas: ['felicitar'] },
      { puedo: 'Hablar del tiempo, la naturaleza y los animales', temas: ['naturaleza', 'animales'] },
      { puedo: 'Contar algo que hice ayer', temas: ['pasado'] },
      { puedo: 'Unir frases y usar las preposiciones sin traducir mentalmente', temas: ['preposiciones', 'particulas', 'presente', 'existencia', 'posesion', 'demostrativos', 'comparar'] }
    ]
  },

  /* ===================== A2 · Plataforma =====================
     Descriptores A2 del MCER: describir con frases enlazadas tu pasado,
     tu entorno y tus necesidades; resolver gestiones habituales. */
  {
    id: 'a2-mes-2', mcer: 'A2', nombre: 'Mes 2 · Contar y describir',
    objetivos: [
      { puedo: 'Contar mi día a día y con qué frecuencia hago las cosas', temas: ['mi-rutina', 'frecuencia', 'reflexivos', 'verbos-a2'] },
      { puedo: 'Contar lo que hice el fin de semana o en un viaje', temas: ['contar-pasado', 'pasado-a2', 'conectores-a2', 'experiencia'] },
      { puedo: 'Describir mi ciudad, mi casa y a las personas', temas: ['describir-lugares', 'adjetivos-a2', 'vivienda', 'ciudad-servicios'] },
      { puedo: 'Enlazar frases con porque, cuando, si y aunque', temas: ['unir-frases', 'cuantificadores'] }
    ]
  },
  {
    id: 'a2-mes-3', mcer: 'A2', nombre: 'Mes 3 · Resolver la vida diaria',
    objetivos: [
      { puedo: 'Reclamar cuando algo no funciona o me cobran de más', temas: ['reclamar', 'compras-servicios'] },
      { puedo: 'Resolver un retraso, un tren perdido o un cambio de billete', temas: ['incidencias-viaje', 'viajes'] },
      { puedo: 'Explicar al médico qué me pasa y desde cuándo', temas: ['en-la-consulta', 'salud-a2'] },
      { puedo: 'Alquilar un piso, un coche o una bici', temas: ['alquilar'] },
      { puedo: 'Seguir y dar instrucciones sencillas', temas: ['imperativo', 'obligacion-consejo'] }
    ]
  },
  {
    id: 'a2-mes-4', mcer: 'A2', nombre: 'Mes 4 · Relacionarme',
    objetivos: [
      { puedo: 'Hablar de mis planes y de lo que me gustaría hacer', temas: ['planes-futuro', 'futuro'] },
      { puedo: 'Invitar, aceptar o rechazar con amabilidad', temas: ['invitaciones', 'ocio-cultura'] },
      { puedo: 'Dar mi opinión y explicar por qué', temas: ['opinar', 'medio-ambiente', 'internet-medios'] },
      { puedo: 'Pedir y dar consejos', temas: ['consejos'] },
      { puedo: 'Hablar de mi trabajo y mi experiencia', temas: ['hablar-del-trabajo', 'mundo-laboral'] },
      { puedo: 'Hablar de mis relaciones y de lo que siento', temas: ['sentimientos-relaciones', 'pronombres-objeto', 'progresivo'] }
    ]
  }
];
