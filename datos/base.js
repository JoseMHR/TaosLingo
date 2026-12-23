/* =====================================================================
   TaosLingo — base: idiomas, modelo de datos y registro del contenido.
   Lo cargan la web (index.html) y el revisor (_herramientas/revisar.js).

   La unidad de todo es el CONCEPTO: una idea ("buenos días", "perro",
   "pedir algo") con su forma en cada idioma. Comparar = poner en paralelo
   las formas de un concepto en los idiomas elegidos.
   Esquema completo y reglas de redacción: docs/GUIA-CONTENIDO.md
   ===================================================================== */
window.LINGO = {
  nombre: 'TaosLingo',
  lema: 'Lo imprescindible de cada idioma, comparado lado a lado',
  /* Dirección pública: la usan la URL canónica de cada pantalla y el sitemap.xml (revisar.js) */
  url: 'https://josemhr.github.io/TaosLingo/',
  /* Idioma de referencia de los DATOS: obligatorio en cada concepto y el de las notas y la interfaz.
     La base de la VISTA (la columna de referencia) la elige el usuario; por defecto, esta. */
  base: 'es',

  /* Idiomas. Añadir uno = una línea aquí (+ su ficha y sus formas en el contenido).
     voz       BCP-47 para el audio y para el atributo lang (elige la tipografía CJK correcta)
     color     el de su etiqueta en toda la web
     genero    sus sustantivos tienen género: se exige `gen` (y se colorea)
     plural    el plural es irregular: se pide `pl` en los sustantivos
     rom       sistema de romanización: si existe, `rom` es obligatorio
     lectura   escritura con ideogramas que necesita lectura fonética (`lec`)
     Portugués: aparcado hasta decidir PT-PT / PT-BR (ver README.md). */
  idiomas: [
    { id: 'es', nombre: 'Español', nativo: 'Español', voz: 'es-ES', color: '#f5b342', genero: true, escritura: 'Alfabeto latino' },
    { id: 'en', nombre: 'Inglés', nativo: 'English', voz: 'en-US', color: '#5b9dff', escritura: 'Alfabeto latino' },
    { id: 'fr', nombre: 'Francés', nativo: 'Français', voz: 'fr-FR', color: '#a78bfa', genero: true, escritura: 'Alfabeto latino' },
    { id: 'it', nombre: 'Italiano', nativo: 'Italiano', voz: 'it-IT', color: '#3ecf8e', genero: true, escritura: 'Alfabeto latino' },
    { id: 'de', nombre: 'Alemán', nativo: 'Deutsch', voz: 'de-DE', color: '#ff9f43', genero: true, plural: true, escritura: 'Alfabeto latino' },
    { id: 'ja', nombre: 'Japonés', nativo: '日本語', voz: 'ja-JP', color: '#f472b6', rom: 'Hepburn', lectura: true, escritura: 'Kanji + hiragana + katakana' },
    { id: 'ko', nombre: 'Coreano', nativo: '한국어', voz: 'ko-KR', color: '#2dd4bf', rom: 'Romanización revisada', escritura: 'Hangul' },
    { id: 'zh', nombre: 'Chino mandarín', nativo: '中文', voz: 'zh-CN', color: '#ef6461', rom: 'Pinyin con tonos', escritura: 'Hanzi simplificado' }
  ],

  /* Valores cerrados del modelo (el revisor rechaza cualquier otro) */
  /* Dos ejes distintos:
     - MCER (por tema, en el catálogo): A1 o A2, el nivel del Marco Común Europeo al que pertenece el tema.
     - NIVELES (por concepto): importancia DENTRO de su tema (imprescindible, básico, ampliación). */
  MCER: { A1: 'A1 · Acceso', A2: 'A2 · Plataforma' },
  NIVELES: { 1: 'Imprescindible', 2: 'Básico', 3: 'Ampliación' },
  TIPOS: { frase: 'Frase', palabra: 'Palabra', patron: 'Patrón', regla: 'Regla' },
  REGISTROS: { cortes: 'cortés', neutro: 'neutro', informal: 'informal' },
  GENEROS: { m: 'masculino', f: 'femenino', n: 'neutro', mf: 'masc. y fem.', pl: 'solo plural (sin género)' },
  /* Estado de revisión (por tema e idioma: rev: { ja: 'repasado' }). Sin rev = 'ia'.
     repasado = un segundo agente de IA (mismo modelo) lo revisó; cruzado = un modelo de OTRA familia; nativo = una persona nativa */
  REVISION: { ia: 'Generado con IA', repasado: 'Repasado por un segundo agente de IA', cruzado: 'Revisado por un modelo de otra familia', nativo: 'Validado por un nativo' },
  CAMPOS_CONCEPTO: ['id', 'nivel', 'tipo', 'grupo', 'sentido', 'nota', 'ver', 'ejemplos'],
  CAMPOS_REF: ['ref', 'grupo'],   // { ref: 'id', grupo? }: el concepto vive en otro tema y aquí solo se enlaza
  CAMPOS_FORMA: ['t', 'rom', 'lec', 'pron', 'reg', 'gen', 'pl', 'lit', 'nota', 'alt', 'zona', 'aprox', 'rev', 'formas', 'sinpl', 'ej', 'ejrom'],

  /* ---------- Registro del contenido (lo llaman los ficheros de datos/) ---------- */
  contenido: {},   // id de tema -> { claves, rev, items }
  fichas: {},      // id de idioma -> { resumen, bloques }
  dialogos: {},    // id de diálogo -> { nivel, titulo, resumen, duracion, turnos: [{ quien, rol?, es, en… }] }
  alfabetos: {},   // id de alfabeto -> { idioma, titulo, resumen, notas, secciones: [{ nombre, items: [{ t, rom, nota?, ej? }] }] }
  tema(id, datos) { this.contenido[id] = datos; },
  ficha(id, datos) { this.fichas[id] = datos; },
  dialogo(id, datos) { this.dialogos[id] = datos; },
  /* Diálogos en orden de estudio: De viaje antes que Con la gente, A1 antes que A2 y por importancia */
  dialogosOrdenados() {
    return Object.entries(this.dialogos).sort(([, a], [, b]) => ((a.grupo === 'De viaje' ? 0 : 1) - (b.grupo === 'De viaje' ? 0 : 1))
      || (a.mcer || 'A1').localeCompare(b.mcer || 'A1') || a.nivel - b.nivel);
  },
  alfabeto(id, datos) { this.alfabetos[id] = datos; },
  /* Alfabetos: primero las escrituras no latinas (ja, ko, zh) y después los sonidos europeos */
  alfabetosOrdenados() {
    const orden = ['ja', 'ko', 'zh', 'en', 'fr', 'de', 'it', 'es'];
    return Object.entries(this.alfabetos).sort(([, a], [, b]) => orden.indexOf(a.idioma) - orden.indexOf(b.idioma));
  },

  /* Carga los ficheros de contenido publicados (lo llama datos/_publicados.js, generado) */
  cargar(lista) {
    this.publicados = lista;
    lista.forEach((f) => document.write('<script src="datos/' + f + '.js"><\/script>'));
  },

  /* Referencias entre temas. Un tema puede incluir un concepto de otro con
     { ref: 'id' }: se muestra en los dos, pero existe una sola vez (se practica
     y se cuenta una vez). resolver() sustituye cada ref por el concepto real
     cuando el tema dueño está cargado; se puede llamar varias veces (carga bajo
     demanda). dueno[id] = tema donde vive el concepto. */
  dueno: {},
  resolver() {
    const temas = Object.values(this.contenido);
    temas.forEach((d) => { if (!d.fuente) d.fuente = d.items || []; });
    Object.entries(this.contenido).forEach(([tid, d]) => d.fuente.forEach((c) => { if (!c.ref) this.dueno[c.id] = tid; }));
    temas.forEach((d) => {
      d.items = d.fuente.map((c) => {
        if (!c.ref) return c;
        const real = this.contenido[this.dueno[c.ref]]?.fuente.find((x) => x.id === c.ref);
        return real ? (c.grupo && c.grupo !== real.grupo ? { ...real, grupo: c.grupo, _ref: true } : real) : null;
      }).filter(Boolean);
    });
  },

  /* Forma de un concepto en un idioma, normalizada: 'Hola' -> { t: 'Hola' } */
  forma(concepto, idioma) {
    const f = concepto[idioma];
    if (f == null) return null;
    return typeof f === 'string' ? { t: f } : f;
  }
};
