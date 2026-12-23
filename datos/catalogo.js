/* =====================================================================
   TaosLingo — catálogo: el ESQUELETO (secciones → grupos → temas).
   Aquí está el plan completo. Un tema sin fichero en datos/<seccion>/
   sale como "pronto"; con fichero, se publica (lo detecta revisar.js).

   Campos de un tema:
     id        nombre del fichero datos/<sec>/<id>.js (kebab-case, único)
     sec       frases | vocabulario | estructuras
     grupo     id del grupo dentro de la sección
     titulo    corto
     resumen   1 línea: qué incluye
     nivel     cuándo aprenderlo: 1 primeros días · 2 primeras semanas · 3 ampliación
     meta      nº de conceptos objetivo (planificación; el revisor mide el avance)
   ===================================================================== */
/* marca = glifo decorativo de la tarjeta de la sección en el inicio */
LINGO.secciones = [
  {
    id: 'ruta', nombre: 'Ruta A1 · A2', corto: 'Ruta', color: '#4fd6ff', marca: 'A1',
    resumen: 'Qué aprender y en qué orden: objetivos "puedo…" enlazados a los temas.'
  },
  {
    id: 'frases', nombre: 'Frases', color: '#5b9dff', marca: '«»',
    resumen: 'Lo que hay que saber decir, organizado por situación.',
    grupos: [
      { id: 'esencial', nombre: 'Lo esencial (día 1)' },
      { id: 'gente', nombre: 'Con la gente' },
      { id: 'trabajo', nombre: 'En el trabajo' },
      { id: 'calle', nombre: 'De viaje y en la calle' },
      { id: 'imprevistos', nombre: 'Imprevistos' }
    ]
  },
  {
    id: 'vocabulario', nombre: 'Vocabulario', color: '#a78bfa', marca: 'Aa',
    resumen: 'Las palabras imprescindibles, por temática.',
    grupos: [
      { id: 'basico', nombre: 'Lo básico' },
      { id: 'personas', nombre: 'Personas' },
      { id: 'diario', nombre: 'El día a día' },
      { id: 'mundo', nombre: 'El mundo' },
      { id: 'trabajo', nombre: 'Trabajo' },
      { id: 'acciones', nombre: 'Acciones' }
    ]
  },
  {
    id: 'estructuras', nombre: 'Estructuras', color: '#3ecf8e', marca: '___',
    resumen: 'Patrones para construir tus frases y la gramática mínima, comparada.',
    grupos: [
      { id: 'patrones', nombre: 'Patrones para construir frases' },
      { id: 'gramatica', nombre: 'Gramática mínima comparada' }
    ]
  },
  {
    id: 'idiomas', nombre: 'Los idiomas', corto: 'Idiomas', color: '#f5b342', marca: '文A',
    resumen: 'Cómo suena, cómo se escribe y qué lo hace distinto, idioma a idioma.'
  },
  {
    id: 'practicar', nombre: 'Practicar', color: '#ff6b81', marca: '↻',
    resumen: 'Tarjetas con repetición espaciada para fijarlo en la memoria.'
  }
];

/* Bloques fijos de la ficha de cada idioma (iguales en todos: así se comparan) */
LINGO.bloquesFicha = [
  { id: 'sonidos', nombre: 'Cómo suena' },
  { id: 'escritura', nombre: 'Cómo se escribe' },
  { id: 'gramatica', nombre: 'La gramática en 5 minutos' },
  { id: 'cultura', nombre: 'Trato y cultura' },
  { id: 'trampas', nombre: 'Trampas para hispanohablantes' },
  { id: 'seguir', nombre: 'Por dónde seguir' }
];

LINGO.temas = [
  /* ---------- FRASES ---------- */
  { id: 'saludos', sec: 'frases', grupo: 'esencial', nivel: 1, meta: 15, titulo: 'Saludos y despedidas', resumen: 'Hola, buenos días, adiós, hasta mañana, encantado.' },
  { id: 'cortesia', sec: 'frases', grupo: 'esencial', nivel: 1, meta: 12, titulo: 'Por favor, gracias, perdón', resumen: 'Las palabras mágicas y cómo disculparse.' },
  { id: 'respuestas', sec: 'frases', grupo: 'esencial', nivel: 1, meta: 15, titulo: 'Sí, no y respuestas cortas', resumen: 'Vale, claro, no sé, quizá, ¡genial!' },
  { id: 'entender', sec: 'frases', grupo: 'esencial', nivel: 1, meta: 17, titulo: 'Entender y hacerte entender', resumen: 'No entiendo, más despacio, ¿cómo se dice…?' },
  { id: 'presentarse', sec: 'frases', grupo: 'esencial', nivel: 1, meta: 15, titulo: 'Presentarte', resumen: 'Cómo te llamas, de dónde eres, a qué te dedicas.' },
  { id: 'estados', sec: 'frases', grupo: 'gente', nivel: 2, meta: 12, titulo: 'Cómo estoy', resumen: 'Tengo hambre, estoy cansado, tengo frío.' },
  { id: 'conversacion', sec: 'frases', grupo: 'gente', nivel: 2, meta: 17, titulo: 'Conversación ligera', resumen: 'El fin de semana, el tiempo, los gustos.' },
  { id: 'quedar', sec: 'frases', grupo: 'gente', nivel: 2, meta: 12, titulo: 'Quedar y hacer planes', resumen: '¿Quedamos?, ¿a qué hora?, llego tarde.' },
  { id: 'felicitar', sec: 'frases', grupo: 'gente', nivel: 2, meta: 12, titulo: 'Felicitar y desear', resumen: 'Feliz cumpleaños, buen provecho, ¡salud!, buen viaje.' },
  { id: 'reuniones', sec: 'frases', grupo: 'trabajo', nivel: 2, meta: 20, titulo: 'Reuniones y videollamadas', resumen: '¿Me oís?, comparto pantalla, estoy de acuerdo.' },
  { id: 'chat-email', sec: 'frases', grupo: 'trabajo', nivel: 2, meta: 15, titulo: 'Chat y correo', resumen: 'Saludos, despedidas y fórmulas de mensaje.' },
  { id: 'en-la-oficina', sec: 'frases', grupo: 'trabajo', nivel: 2, meta: 14, titulo: 'Día a día en la oficina', resumen: '¿Me ayudas?, vuelvo en cinco minutos, voy a comer.' },
  { id: 'mi-trabajo', sec: 'frases', grupo: 'trabajo', nivel: 2, meta: 12, titulo: 'Hablar de tu trabajo', resumen: 'Qué haces, en qué equipo, con qué tecnología.' },
  { id: 'restaurante', sec: 'frases', grupo: 'calle', nivel: 1, meta: 21, titulo: 'Restaurante y bar', resumen: 'Una mesa, la carta, la cuenta, alergias.' },
  { id: 'compras', sec: 'frases', grupo: 'calle', nivel: 1, meta: 17, titulo: 'Compras y dinero', resumen: '¿Cuánto cuesta?, ¿puedo pagar con tarjeta?' },
  { id: 'direcciones', sec: 'frases', grupo: 'calle', nivel: 1, meta: 21, titulo: 'Direcciones y transporte', resumen: '¿Dónde está…?, a la derecha, un billete para…' },
  { id: 'hotel', sec: 'frases', grupo: 'calle', nivel: 2, meta: 12, titulo: 'Alojamiento', resumen: 'Tengo una reserva, ¿a qué hora es el desayuno?' },
  { id: 'hora', sec: 'frases', grupo: 'calle', nivel: 1, meta: 12, titulo: 'La hora y las fechas', resumen: '¿Qué hora es?, ¿qué día es hoy?' },
  { id: 'aeropuerto', sec: 'frases', grupo: 'calle', nivel: 2, meta: 13, titulo: 'Aeropuerto y vuelos', resumen: 'Facturar, la puerta de embarque, vuelo retrasado, recoger las maletas.' },
  { id: 'contacto', sec: 'frases', grupo: 'gente', nivel: 1, meta: 10, titulo: 'Datos de contacto', resumen: 'Tu número, tu correo, cómo se escribe, ¿tienes WhatsApp?' },
  { id: 'telefono', sec: 'frases', grupo: 'calle', nivel: 3, meta: 10, titulo: 'Por teléfono', resumen: '¿Diga?, ¿puedo hablar con…?, te llamo luego.' },
  { id: 'emergencias', sec: 'frases', grupo: 'imprevistos', nivel: 1, meta: 10, titulo: 'Emergencias', resumen: '¡Ayuda!, llame a la policía, me he perdido.' },
  { id: 'salud', sec: 'frases', grupo: 'imprevistos', nivel: 2, meta: 12, titulo: 'Salud y farmacia', resumen: 'Me duele…, necesito un médico, soy alérgico.' },
  { id: 'ayuda-permiso', sec: 'frases', grupo: 'esencial', nivel: 1, meta: 12, titulo: 'Ayuda y permiso', resumen: '¿Dónde está el baño?, ¿me puede ayudar?, ¿se puede…?' },
  { id: 'gustos-frases', sec: 'frases', grupo: 'gente', nivel: 1, meta: 12, titulo: 'Opinar y compartir gustos', resumen: 'Me encanta, yo también, a mí no, estoy de acuerdo.' },
  { id: 'reacciones', sec: 'frases', grupo: 'gente', nivel: 2, meta: 15, titulo: 'Reacciones y muletillas', resumen: '¡Vaya!, no me digas, a ver…, ojalá: sonar natural.' },
  { id: 'en-casa', sec: 'frases', grupo: 'gente', nivel: 2, meta: 12, titulo: 'En casa de alguien', resumen: 'Gracias por invitarme, ¿me quito los zapatos?, estaba buenísimo.' },
  { id: 'taxi', sec: 'frases', grupo: 'calle', nivel: 1, meta: 14, titulo: 'Taxi y coche', resumen: 'Lléveme a esta dirección, pare aquí, alquilar un coche.' },
  { id: 'turismo-frases', sec: 'frases', grupo: 'calle', nivel: 2, meta: 15, titulo: 'Turismo y visitas', resumen: 'Dos entradas, ¿nos hace una foto?, ¿se puede fotografiar?' },
  { id: 'mercado', sec: 'frases', grupo: 'calle', nivel: 1, meta: 12, titulo: 'Mercado y supermercado', resumen: '¿Me pone medio kilo?, ¿me da una bolsa?, solo estoy mirando.' },
  { id: 'banco', sec: 'frases', grupo: 'calle', nivel: 2, meta: 8, titulo: 'Banco y cambio', resumen: 'Cambiar dinero, comisiones, el cajero se quedó mi tarjeta.' },

  /* ---------- VOCABULARIO ---------- */
  { id: 'numeros', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 50, titulo: 'Números', resumen: 'Del 0 al 10 000 y cómo se forman en cada idioma.' },
  { id: 'colores', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 15, titulo: 'Colores', resumen: 'Los 11 colores básicos.' },
  { id: 'calendario', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 24, titulo: 'Días, meses y estaciones', resumen: 'De lunes a domingo, de enero a diciembre.' },
  { id: 'cuando', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 24, titulo: 'Cuándo', resumen: 'Hoy, ayer, mañana, ahora, siempre, nunca.' },
  { id: 'preguntas', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 9, titulo: 'Palabras para preguntar', resumen: 'Qué, quién, dónde, cuándo, cómo, cuánto, por qué.' },
  { id: 'pronombres', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 16, titulo: 'Pronombres y posesivos', resumen: 'Yo, tú, usted, él…; mi, tu, su.' },
  { id: 'palabras-clave', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 30, titulo: 'Palabras que lo unen todo', resumen: 'Y, pero, porque, muy, también, aquí, esto.' },
  { id: 'gente-cosas', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 38, titulo: 'Las palabras nucleares', resumen: 'Persona, cosa, nombre, día, vez, mundo: las más frecuentes del idioma.' },
  { id: 'posiciones', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 16, titulo: 'Dónde: posiciones', resumen: 'Dentro, fuera, encima, debajo, delante, al lado.' },
  { id: 'medidas', sec: 'vocabulario', grupo: 'basico', nivel: 2, meta: 12, titulo: 'Medidas y cantidades', resumen: 'Kilo, litro, metro, mitad, talla, temperatura.' },
  { id: 'familia', sec: 'vocabulario', grupo: 'personas', nivel: 2, meta: 21, titulo: 'Familia', resumen: 'Padre, madre, hijo, hermano, pareja.' },
  { id: 'cuerpo', sec: 'vocabulario', grupo: 'personas', nivel: 2, meta: 28, titulo: 'El cuerpo', resumen: 'Cabeza, mano, ojo, estómago…' },
  { id: 'profesiones', sec: 'vocabulario', grupo: 'personas', nivel: 2, meta: 23, titulo: 'Profesiones', resumen: 'Desarrollador, médico, profesor…' },
  { id: 'describir', sec: 'vocabulario', grupo: 'personas', nivel: 1, meta: 30, titulo: 'Describir', resumen: 'Grande/pequeño, bueno/malo, caro/barato: por parejas.' },
  { id: 'emociones', sec: 'vocabulario', grupo: 'personas', nivel: 2, meta: 18, titulo: 'Emociones', resumen: 'Contento, triste, nervioso, preocupado.' },
  { id: 'comida', sec: 'vocabulario', grupo: 'diario', nivel: 1, meta: 45, titulo: 'Comida', resumen: 'Pan, carne, pescado, fruta, arroz…' },
  { id: 'bebida', sec: 'vocabulario', grupo: 'diario', nivel: 1, meta: 16, titulo: 'Bebidas', resumen: 'Agua, café, té, cerveza, vino, zumo.' },
  { id: 'ropa', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 23, titulo: 'Ropa', resumen: 'Camisa, pantalón, zapatos, abrigo.' },
  { id: 'casa', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 28, titulo: 'La casa', resumen: 'Habitación, cocina, baño, cama, mesa.' },
  { id: 'ciudad', sec: 'vocabulario', grupo: 'diario', nivel: 1, meta: 35, titulo: 'Ciudad y lugares', resumen: 'Calle, tienda, hospital, estación, aeropuerto.' },
  { id: 'transporte', sec: 'vocabulario', grupo: 'diario', nivel: 1, meta: 25, titulo: 'Transporte', resumen: 'Tren, autobús, metro, avión, billete.' },
  { id: 'tiendas-dinero', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 12, titulo: 'Tiendas y dinero', resumen: 'Precio, tarjeta, efectivo, cambio, recibo.' },
  { id: 'frutas-verduras', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 26, titulo: 'Frutas y verduras', resumen: 'Pera, melocotón, melón, sandía, lechuga, pepino, aguacate.' },
  { id: 'carnes-platos', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 22, titulo: 'Carnes y platos', resumen: 'Cordero, jamón, atún, gamba, tortilla, tapa, postre.' },
  { id: 'escuela', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 16, titulo: 'La escuela', resumen: 'Clase, examen, bolígrafo, deberes, universidad.' },
  { id: 'tiempo-libre', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 24, titulo: 'Tiempo libre', resumen: 'Deporte, música, película, fiesta, viaje, foto.' },
  { id: 'objetos', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 24, titulo: 'Objetos cotidianos', resumen: 'Móvil, cartera, paraguas, pasaporte, tijeras, jabón.' },
  { id: 'menaje', sec: 'vocabulario', grupo: 'diario', nivel: 3, meta: 16, titulo: 'Cocina y menaje', resumen: 'Tenedor, cuchara, plato, vaso, sartén, nevera.' },
  { id: 'animales', sec: 'vocabulario', grupo: 'mundo', nivel: 2, meta: 30, titulo: 'Animales', resumen: 'Perro, gato, pájaro, pez…' },
  { id: 'naturaleza', sec: 'vocabulario', grupo: 'mundo', nivel: 2, meta: 28, titulo: 'Naturaleza y clima', resumen: 'Sol, lluvia, calor, frío, mar, montaña.' },
  { id: 'paises', sec: 'vocabulario', grupo: 'mundo', nivel: 1, meta: 32, titulo: 'Países e idiomas', resumen: 'España, Japón, inglés, chino…' },
  { id: 'oficina', sec: 'vocabulario', grupo: 'trabajo', nivel: 2, meta: 26, titulo: 'Oficina', resumen: 'Reunión, ordenador, jefe, compañero, sala.' },
  { id: 'tecnologia', sec: 'vocabulario', grupo: 'trabajo', nivel: 2, meta: 28, titulo: 'Tecnología', resumen: 'Pantalla, contraseña, archivo, red, error.' },
  { id: 'trabajo-vocab', sec: 'vocabulario', grupo: 'trabajo', nivel: 2, meta: 12, titulo: 'El trabajo', resumen: 'Cliente, proyecto, contrato, sueldo, horario, vacaciones.' },
  { id: 'verbos', sec: 'vocabulario', grupo: 'acciones', nivel: 1, meta: 40, titulo: 'Verbos esenciales', resumen: 'Ser, estar, tener, ir, querer, poder, hacer…' },
  { id: 'verbos-2', sec: 'vocabulario', grupo: 'acciones', nivel: 2, meta: 45, titulo: 'Más verbos', resumen: 'Comprar, pagar, abrir, usar, buscar, cocinar, esperar.' },
  { id: 'describir-2', sec: 'vocabulario', grupo: 'personas', nivel: 2, meta: 48, titulo: 'Describir más', resumen: 'Importante, posible, mismo, otro, limpio, lleno, dulce.' },
  { id: 'salud-vocab', sec: 'vocabulario', grupo: 'personas', nivel: 2, meta: 12, titulo: 'La salud', resumen: 'Dolor, fiebre, resfriado, pastilla, receta, cita.' },
  { id: 'materiales', sec: 'vocabulario', grupo: 'mundo', nivel: 3, meta: 10, titulo: 'Materiales', resumen: 'Madera, metal, plástico, vidrio, oro, plata.' },
  { id: 'hora-tiempo', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 14, titulo: 'La hora y el tiempo', resumen: 'Hora, minuto, mediodía, medianoche, la mañana, reloj.' },
  { id: 'carteles', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 20, titulo: 'Carteles y avisos', resumen: 'Empuje, entrada, aseos, prohibido fumar: saber leer la calle.' },
  { id: 'preposiciones', sec: 'vocabulario', grupo: 'basico', nivel: 2, meta: 15, titulo: 'Preposiciones y conectores', resumen: 'A, en, de, por, si, aunque, además, por ejemplo.' },
  { id: 'envases', sec: 'vocabulario', grupo: 'basico', nivel: 2, meta: 10, titulo: 'Envases y porciones', resumen: 'Docena, medio, trozo, lata, paquete, rebanada, ración.' },
  { id: 'datos-personales', sec: 'vocabulario', grupo: 'personas', nivel: 2, meta: 14, titulo: 'Datos personales', resumen: 'Nombre, apellido, fecha de nacimiento, pasaporte: formularios.' },
  { id: 'caracter-aspecto', sec: 'vocabulario', grupo: 'personas', nivel: 2, meta: 25, titulo: 'Carácter y aspecto', resumen: 'Simpático, tímido, trabajador; alto, rubio, gafas, barba.' },
  { id: 'turismo-vocab', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 20, titulo: 'Turismo y visitas', resumen: 'Entrada, taquilla, audioguía, mirador, templo, recuerdo.' },
  { id: 'verbos-3', sec: 'vocabulario', grupo: 'acciones', nivel: 1, meta: 52, titulo: 'Verbos de la vida diaria', resumen: 'Vivir, pedir, viajar, sentarse, nacer, doler: con sus irregulares.' },

  /* ---------- ESTRUCTURAS ---------- */
  { id: 'ser-tener', sec: 'estructuras', grupo: 'patrones', nivel: 1, meta: 5, titulo: 'Soy, estoy, tengo', resumen: 'Decir quién eres, cómo estás y qué tienes.' },
  { id: 'pedir', sec: 'estructuras', grupo: 'patrones', nivel: 1, meta: 4, titulo: 'Pedir algo', resumen: '___, por favor · Quiero ___ · ¿Me da ___?' },
  { id: 'preguntar', sec: 'estructuras', grupo: 'patrones', nivel: 1, meta: 6, titulo: 'Preguntar', resumen: '¿Dónde está ___? · ¿Hay ___? · ¿Cuánto cuesta ___?' },
  { id: 'gustos', sec: 'estructuras', grupo: 'patrones', nivel: 2, meta: 4, titulo: 'Gustos y opiniones', resumen: 'Me gusta ___ · Prefiero ___ · Creo que ___' },
  { id: 'poder-necesitar', sec: 'estructuras', grupo: 'patrones', nivel: 2, meta: 5, titulo: 'Poder y necesitar', resumen: '¿Puedo ___? · Necesito ___ · Tengo que ___' },
  { id: 'planes', sec: 'estructuras', grupo: 'patrones', nivel: 2, meta: 3, titulo: 'Planes', resumen: 'Voy a ___ · Mañana ___' },
  { id: 'orden', sec: 'estructuras', grupo: 'gramatica', nivel: 1, meta: 2, titulo: 'El orden de la frase', resumen: 'Dónde va el verbo en cada idioma.' },
  { id: 'negacion', sec: 'estructuras', grupo: 'gramatica', nivel: 1, meta: 2, titulo: 'Negar', resumen: 'no · not · ne…pas · nicht · ません · 안 · 不' },
  { id: 'hacer-preguntas', sec: 'estructuras', grupo: 'gramatica', nivel: 1, meta: 3, titulo: 'Hacer preguntas', resumen: 'Entonación, do, est-ce que, か, 요, 吗.' },
  { id: 'tratamiento', sec: 'estructuras', grupo: 'gramatica', nivel: 1, meta: 3, titulo: 'Tú y usted', resumen: 'Cómo funciona la cortesía en cada idioma.' },
  { id: 'genero-articulos', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 3, titulo: 'Género y artículos', resumen: 'el/la, der/die/das… y los idiomas que no tienen.' },
  { id: 'plural', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 2, titulo: 'Plural', resumen: 'Cuándo se marca y cuándo no.' },
  { id: 'contadores', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 4, titulo: 'Contar cosas', resumen: 'Clasificadores en chino, japonés y coreano.' },
  { id: 'pasado', sec: 'estructuras', grupo: 'gramatica', nivel: 3, meta: 3, titulo: 'Lo mínimo del pasado', resumen: 'Ayer fui, comí, trabajé.' },
  { id: 'comparar', sec: 'estructuras', grupo: 'patrones', nivel: 2, meta: 3, titulo: 'Comparar', resumen: 'Más ___ que ___ · el más ___ · igual de ___ que.' },
  { id: 'pedir-educado', sec: 'estructuras', grupo: 'patrones', nivel: 1, meta: 3, titulo: 'Pedir con educación', resumen: '___, por favor · quisiera ___ · ¿podría ___?' },
  { id: 'particulas', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 6, titulo: 'Partículas (ja/ko)', resumen: 'は/が/を/に/で · 은는/이가/을를/에/에서: las piezas del japonés y el coreano.' },
  { id: 'presente', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 6, titulo: 'El presente de los verbos clave', resumen: 'Soy, tengo, voy, hago, quiero, puedo: persona a persona.' },
  { id: 'existencia', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 3, titulo: 'Hay y está', resumen: 'La existencia: ある/いる · 있다/없다 · 有/在 y sus trampas.' },
  { id: 'posesion', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 3, titulo: 'La posesión', resumen: 'Mi, tu, su; el libro de María; の/의/的 y el genitivo sajón.' },
  { id: 'demostrativos', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 3, titulo: 'Este, ese, aquel', resumen: 'Las distancias del este/ese/aquel en cada idioma.' },

  /* ===================== A2 · Plataforma =====================
     MCER A2: hablar de tu pasado y tu entorno, resolver gestiones
     sencillas, dar tu opinión y hacer planes con frases enlazadas. */
  /* Frases A2 */
  { id: 'mi-rutina', mcer: 'A2', sec: 'frases', grupo: 'gente', nivel: 1, meta: 14, titulo: 'Contar mi día', resumen: 'Me levanto a las siete, después…, los fines de semana suelo…' },
  { id: 'contar-pasado', mcer: 'A2', sec: 'frases', grupo: 'gente', nivel: 1, meta: 14, titulo: 'Contar lo que hice', resumen: 'El fin de semana fui…, ¿qué tal el viaje?, lo pasamos genial.' },
  { id: 'planes-futuro', mcer: 'A2', sec: 'frases', grupo: 'gente', nivel: 1, meta: 12, titulo: 'Hablar de planes', resumen: 'El verano que viene voy a…, me gustaría…, todavía no lo sé.' },
  { id: 'opinar', mcer: 'A2', sec: 'frases', grupo: 'gente', nivel: 2, meta: 14, titulo: 'Dar mi opinión', resumen: 'Creo que…, porque…, a mí me parece…, tienes razón, no estoy seguro.' },
  { id: 'invitaciones', mcer: 'A2', sec: 'frases', grupo: 'gente', nivel: 1, meta: 12, titulo: 'Invitar, aceptar y rechazar', resumen: '¿Te apetece…?, me encantaría, pero…, ¿lo dejamos para otro día?' },
  { id: 'consejos', mcer: 'A2', sec: 'frases', grupo: 'gente', nivel: 2, meta: 12, titulo: 'Pedir y dar consejos', resumen: '¿Qué me recomiendas?, deberías…, yo que tú…, no te lo pierdas.' },
  { id: 'hablar-del-trabajo', mcer: 'A2', sec: 'frases', grupo: 'trabajo', nivel: 1, meta: 12, titulo: 'Hablar de mi trabajo', resumen: 'Llevo tres años en…, me encargo de…, teletrabajo dos días.' },
  { id: 'describir-lugares', mcer: 'A2', sec: 'frases', grupo: 'calle', nivel: 2, meta: 12, titulo: 'Describir mi ciudad y mi casa', resumen: 'Vivo en un barrio tranquilo, está cerca de…, hay mucho ambiente.' },
  { id: 'alquilar', mcer: 'A2', sec: 'frases', grupo: 'calle', nivel: 2, meta: 12, titulo: 'Alquilar y contratar', resumen: 'Piso, coche, bici: la fianza, ¿qué incluye?, ¿dónde firmo?' },
  { id: 'reclamar', mcer: 'A2', sec: 'frases', grupo: 'imprevistos', nivel: 1, meta: 14, titulo: 'Reclamar y resolver problemas', resumen: 'No funciona…, me han cobrado de más, quiero hablar con el encargado.' },
  { id: 'incidencias-viaje', mcer: 'A2', sec: 'frases', grupo: 'imprevistos', nivel: 1, meta: 14, titulo: 'Incidencias de viaje', resumen: 'He perdido el tren, el vuelo va con retraso, ¿puedo cambiar el billete?' },
  { id: 'en-la-consulta', mcer: 'A2', sec: 'frases', grupo: 'imprevistos', nivel: 1, meta: 14, titulo: 'En la consulta del médico', resumen: 'Desde hace dos días…, me duele cuando…, ¿cada cuánto lo tomo?' },
  /* Vocabulario A2 */
  { id: 'adjetivos-a2', mcer: 'A2', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 30, titulo: 'Más adjetivos para describir', resumen: 'Cómodo, peligroso, famoso, lleno, vacío, raro, seguro, necesario.' },
  { id: 'conectores-a2', mcer: 'A2', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 24, titulo: 'Conectores para contar', resumen: 'Primero, luego, al final, sin embargo, por eso, de repente, todavía, ya.' },
  { id: 'frecuencia', mcer: 'A2', sec: 'vocabulario', grupo: 'basico', nivel: 1, meta: 18, titulo: 'Frecuencia y tiempo', resumen: 'A menudo, a veces, casi nunca, hace dos años, dentro de, desde hace.' },
  { id: 'sentimientos-relaciones', mcer: 'A2', sec: 'vocabulario', grupo: 'personas', nivel: 2, meta: 20, titulo: 'Relaciones y sentimientos', resumen: 'Amistad, pareja, echar de menos, confiar, discutir, hacer las paces.' },
  { id: 'salud-a2', mcer: 'A2', sec: 'vocabulario', grupo: 'personas', nivel: 1, meta: 25, titulo: 'Salud y bienestar', resumen: 'Tos, mareo, receta, cita, seguro médico, hacer ejercicio, dormir mal.' },
  { id: 'vivienda', mcer: 'A2', sec: 'vocabulario', grupo: 'diario', nivel: 1, meta: 25, titulo: 'La vivienda', resumen: 'Alquiler, piso compartido, mudanza, casero, facturas, tareas de casa.' },
  { id: 'compras-servicios', mcer: 'A2', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 22, titulo: 'Compras y servicios', resumen: 'Garantía, devolución, factura, envío, pedido, cupón, reparar.' },
  { id: 'ciudad-servicios', mcer: 'A2', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 18, titulo: 'Servicios de la ciudad', resumen: 'Ayuntamiento, correos, comisaría, biblioteca, centro de salud, trámite.' },
  { id: 'viajes', mcer: 'A2', sec: 'vocabulario', grupo: 'diario', nivel: 1, meta: 25, titulo: 'Viajes y alojamiento', resumen: 'Reserva, retraso, frontera, albergue, itinerario, recuerdo, temporada alta.' },
  { id: 'ocio-cultura', mcer: 'A2', sec: 'vocabulario', grupo: 'diario', nivel: 2, meta: 25, titulo: 'Ocio y cultura', resumen: 'Exposición, concierto, obra de teatro, afición, equipo, estreno.' },
  { id: 'internet-medios', mcer: 'A2', sec: 'vocabulario', grupo: 'trabajo', nivel: 2, meta: 20, titulo: 'Internet y medios', resumen: 'Descargar, contraseña, enlace, noticia, periódico, anuncio, seguidor.' },
  { id: 'mundo-laboral', mcer: 'A2', sec: 'vocabulario', grupo: 'trabajo', nivel: 1, meta: 25, titulo: 'El mundo laboral', resumen: 'Contrato, sueldo, entrevista, currículum, turno, ascenso, jubilarse.' },
  { id: 'medio-ambiente', mcer: 'A2', sec: 'vocabulario', grupo: 'mundo', nivel: 2, meta: 20, titulo: 'Medio ambiente y clima', resumen: 'Reciclar, contaminación, energía, sequía, temperatura, ahorrar agua.' },
  { id: 'verbos-a2', mcer: 'A2', sec: 'vocabulario', grupo: 'acciones', nivel: 1, meta: 60, titulo: 'Verbos A2', resumen: 'Ganar, ahorrar, compartir, cuidar, creer, enfadarse, mejorar: con sus irregulares.' },
  /* Estructuras A2 */
  { id: 'unir-frases', mcer: 'A2', sec: 'estructuras', grupo: 'patrones', nivel: 1, meta: 6, titulo: 'Unir frases', resumen: 'Porque, cuando, si, aunque, para: de frases sueltas a frases enlazadas.' },
  { id: 'obligacion-consejo', mcer: 'A2', sec: 'estructuras', grupo: 'patrones', nivel: 1, meta: 5, titulo: 'Tener que, deber, hay que', resumen: 'Obligación y consejo: tengo que ___, deberías ___, no hace falta ___.' },
  { id: 'experiencia', mcer: 'A2', sec: 'estructuras', grupo: 'patrones', nivel: 2, meta: 4, titulo: '¿Has ___ alguna vez?', resumen: 'La experiencia: nunca he ___, ya he ___, todavía no.' },
  { id: 'pasado-a2', mcer: 'A2', sec: 'estructuras', grupo: 'gramatica', nivel: 1, meta: 6, titulo: 'El pasado de verdad', resumen: 'He comido / comí / comía: qué pasado usa cada idioma y cuándo.' },
  { id: 'futuro', mcer: 'A2', sec: 'estructuras', grupo: 'gramatica', nivel: 1, meta: 5, titulo: 'El futuro y los planes', resumen: 'Voy a ___ · ___ré · going to / will · つもり · 을 거예요 · 要/会.' },
  { id: 'imperativo', mcer: 'A2', sec: 'estructuras', grupo: 'gramatica', nivel: 1, meta: 5, titulo: 'Dar instrucciones', resumen: 'Siéntate / siéntese, no toques: el imperativo y sus versiones educadas.' },
  { id: 'progresivo', mcer: 'A2', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 4, titulo: 'Lo que está pasando ahora', resumen: 'Estoy comiendo · I\'m eating · ている · 고 있다 · 在: el progresivo.' },
  { id: 'pronombres-objeto', mcer: 'A2', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 5, titulo: 'Lo, la, le: pronombres de objeto', resumen: 'Te lo doy, lo veo: dónde van y por qué el asiático los suele omitir.' },
  { id: 'reflexivos', mcer: 'A2', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 4, titulo: 'Verbos reflexivos', resumen: 'Me levanto, je me lève, ich wasche mich: y cómo lo resuelven ja/ko/zh.' },
  { id: 'cuantificadores', mcer: 'A2', sec: 'estructuras', grupo: 'gramatica', nivel: 2, meta: 5, titulo: 'Mucho, poco, demasiado', resumen: 'Cuánto de algo: bastante, ningún, algunos, nada, todos.' }
];

/* Catálogo de las secciones sin «temas» clásicos (se registran con sus propios tipos) */
LINGO.secciones.push(
  {
    id: 'dialogos', nombre: 'Diálogos', color: '#ff9f43', marca: 'A/B',
    resumen: 'Conversaciones modelo, turno a turno: escúchalas enteras o practica tu parte.'
  },
  {
    id: 'alfabetos', nombre: 'Alfabetos y sonidos', corto: 'Alfabetos', color: '#2dd4bf', marca: 'あ',
    resumen: 'Kana, hangul, pinyin y los sonidos difíciles, con audio al pulsar.'
  }
);
