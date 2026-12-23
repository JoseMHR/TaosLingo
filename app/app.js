/* =====================================================================
   TaosLingo — la app: ajustes, cabecera, rutas y vistas.
   Los datos vienen de datos/ (ver README.md). Rutas por query string
   (funciona con file://, sin servidor):
     (vacío) inicio · ?s=<sección> · ?t=<tema> · ?c=<concepto> · ?f=<idioma>
     ?s=kit (lo imprescindible) · ?q=<búsqueda> · ?s=practicar (practicar.js)
   Base: el idioma de referencia de la VISTA (lo elige el usuario; por
   defecto L.base). Sale como título de cada concepto y no se compara.
   ===================================================================== */
(() => {
  const L = window.LINGO;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IDIOMA = Object.fromEntries(L.idiomas.map((i) => [i.id, i]));
  const SECCION = Object.fromEntries(L.secciones.map((s) => [s.id, s]));
  const TEMA = Object.fromEntries(L.temas.map((t) => [t.id, t]));
  /* Índice de conceptos: cada uno apunta al tema donde vive (las refs de otros temas no lo duplican) */
  L.resolver();
  const CONCEPTO = {};
  Object.entries(L.contenido).forEach(([tid, d]) => d.fuente.forEach((c) => { if (!c.ref) CONCEPTO[c.id] = { c, tid }; }));
  const publicado = (tid) => !!L.contenido[tid];
  const tipoDe = (c, tid) => c.tipo || (TEMA[tid]?.sec === 'vocabulario' ? 'palabra' : 'frase');

  /* ---------- Ajustes (localStorage) ---------- */
  const sinMovimiento = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const DEF = { base: L.base, idiomas: null, rom: true, pron: false, notas: true, variantes: true, soloN1: false, vista: 'tarjetas', lento: false, animacion: !sinMovimiento, practica: null, lateral: true, abiertas: [], recientes: [], tapar: false, favoritos: [], objetivo: 10, foco: false, claro: false, bienvenida: false, ocultarSabidos: false, tonos: true };
  const primeraVez = (() => { try { return !localStorage.getItem('lingo.ajustes'); } catch { return false; } })();
  const A = (() => { try { return { ...DEF, ...JSON.parse(localStorage.getItem('lingo.ajustes')) }; } catch { return { ...DEF }; } })();
  if (!IDIOMA[A.base]) A.base = L.base;
  const comparables = () => L.idiomas.filter((i) => i.id !== A.base);
  A.idiomas = (A.idiomas || comparables().map((i) => i.id)).filter((id) => IDIOMA[id] && id !== A.base);
  const guardar = () => { try { localStorage.setItem('lingo.ajustes', JSON.stringify(A)); } catch { /* sin almacenamiento */ } };
  /* Idiomas a comparar. En modo foco solo sale el que practicas: para estudiar a uno sin ruido */
  const visibles = () => {
    const xs = comparables().filter((i) => A.idiomas.includes(i.id));
    if (A.foco && A.practica && xs.some((i) => i.id === A.practica)) return xs.filter((i) => i.id === A.practica);
    return xs;
  };
  document.documentElement.dataset.animacion = A.animacion ? 'si' : 'no';
  document.documentElement.dataset.lateral = A.lateral ? 'si' : 'no';
  document.documentElement.dataset.claro = A.claro ? 'si' : 'no';

  /* Forma de un concepto en la base; si falta, la de los datos (español) marcada como respaldo */
  const enBase = (c) => {
    const f = L.forma(c, A.base);
    return f ? { f, i: IDIOMA[A.base] } : { f: L.forma(c, L.base) || { t: c.id }, i: IDIOMA[L.base], respaldo: true };
  };

  /* ---------- Piezas ---------- */
  const ICONO_VOZ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
  const voz = (lang, texto, clase = '') => (texto ? `<button class="voz ${clase}" data-l="${lang}" data-t="${esc(texto)}" title="Escuchar">${ICONO_VOZ}</button>` : '');
  const chip = (i, extra = '') => `<span class="chip ${extra}" style="--c:${i.color}" title="${esc(i.nombre)}">${i.id.toUpperCase()}</span>`;
  const hueco = (s) => esc(s).replace(/_{3,}/g, '<span class="hueco">…</span>');
  const barra = (v) => `<span class="barra"><span style="width:${Math.round(Math.min(1, v || 0) * 100)}%"></span></span>`;
  const nivel = (n) => `<span class="nivel n${n}">${L.NIVELES[n] || ''}</span>`;
  const migas = (...partes) => `<nav class="migas"><a href="index.html">Inicio</a>${partes.map((p) => ` › ${p}`).join('')}</nav>`;
  const cabeza = (s, texto) => `<header class="cabeza" style="--c:${s.color || 'var(--acento)'}"><h1>${esc(s.nombre)}</h1><p>${esc(texto || s.resumen)}</p></header>`;
  const vacio = (texto) => `<p class="vacio">${texto}</p>`;

  /* Chino: caracteres y pinyin coloreados por tono (tonos.js), si está activado */
  const conTonos = (idioma) => idioma === 'zh' && A.tonos !== false && L.tonos;
  const tonosT = (t, rom, idioma) => (conTonos(idioma) && rom && L.tonos.hanzi(t, rom)) || hueco(t);
  const tonosRom = (rom, idioma) => (conTonos(idioma) ? L.tonos.pinyin(rom) : hueco(rom));

  /* Una forma: texto + lectura + romanización + pronunciación + plural + marcas + conjugación */
  function forma(f, idioma) {
    const i = IDIOMA[idioma];
    const marcas = (f.reg ? `<span class="marca reg-${f.reg}">${L.REGISTROS[f.reg]}</span>` : '')
      + (f.zona ? `<span class="marca">${esc(f.zona)}</span>` : '')
      + (f.aprox ? '<span class="marca aprox" title="No hay un equivalente exacto">≈ no exacto</span>' : '');
    return `<span class="forma${f.gen ? ' gen-' + f.gen : ''}">`
      + (f.gen ? `<span class="g" title="${L.GENEROS[f.gen]}">${f.gen}</span>` : '')
      + `<span class="t" lang="${i.voz}">${tonosT(f.t, f.rom, idioma)}</span>`
      + (A.rom && f.lec ? `<span class="lec" lang="${i.voz}">${esc(f.lec)}</span>` : '')
      + (A.rom && f.rom ? `<span class="rom">${tonosRom(f.rom, idioma)}</span>` : '')
      + (A.pron && f.pron ? `<span class="pron">[${esc(f.pron)}]</span>` : '')
      + (f.pl ? `<span class="pl">pl. <span lang="${i.voz}">${esc(f.pl)}</span></span>` : '')
      + marcas + '</span>';
  }
  /* Conjugación mínima (verbos irregulares): yo me siento · tú te sientas… */
  const conj = (f, idioma) => (f.formas
    ? `<div class="conj" lang="${IDIOMA[idioma].voz}">${f.formas.map((x) => `<span class="conj-par"><span class="conj-p">${esc(x.e)}</span> <b>${esc(x.t)}</b></span>`).join('')}</div>`
    : '');
  const notas = (f) => (A.notas ? (f.lit ? `<div class="lit">Literal: «${esc(f.lit)}»</div>` : '') + (f.nota ? `<div class="nota">${esc(f.nota)}</div>` : '') : '');
  const ejemplo = (f, i) => (f && f.ej ? `<div class="ejemplo"><span class="ej-t" lang="${i.voz}">${tonosT(f.ej, f.ejrom, i.id)}</span>${f.ejrom && A.rom ? ` <span class="ej-rom">${tonosRom(f.ejrom, i.id)}</span>` : ''}${voz(i.voz, f.ej, 'mini')}</div>` : '');
  /* Variantes: con 2 o más se pliegan tras «+N variantes» para que las tarjetas respiren */
  const variantes = (f, idioma) => {
    if (!A.variantes || !f.alt) return '';
    const alts = f.alt.map((a) => `<div class="alt">${forma(a, idioma)}${voz(IDIOMA[idioma].voz, a.t, 'mini')}${A.notas && a.nota ? `<span class="nota-alt">${esc(a.nota)}</span>` : ''}</div>`).join('');
    if (f.alt.length < 2) return alts;
    return `<button type="button" class="alt-mas" data-altmas>+${f.alt.length} variantes</button><div class="alt-caja" hidden>${alts}</div>`;
  };

  /* Una fila del comparador: el concepto en un idioma */
  function fila(c, i, tipo) {
    const f = L.forma(c, i.id);
    if (!f) return `<div class="fila falta">${chip(i)}<span class="tenue">pendiente</span></div>`;
    const saber = (tipo === 'frase' || tipo === 'palabra') && L.nivel ? L.nivel.botonSaber(c.id, i.id) : '';
    return `<div class="fila">${chip(i)}<div class="cuerpo"><div class="principal">${forma(f, i.id)}</div>${conj(f, i.id)}${notas(f)}${ejemplo(f, i)}${variantes(f, i.id)}</div><div class="fila-acciones">${tipo === 'regla' ? '' : voz(i.voz, f.t)}${saber}</div></div>`;
  }

  /* Botón "Todos": reproduce el concepto en los idiomas visibles; mientras suena, es "Parar" */
  let sonando = null;
  const botonTodos = (id) => `<button class="boton mini escuchar-todos${sonando === id ? ' sonando' : ''}" data-c="${id}" title="Escuchar en todos los idiomas visibles">${sonando === id ? '■ Parar' : '▶ Todos'}</button>`;

  /* Modo tapar: difumina las traducciones; cada fila se destapa al pulsarla */
  const botonTapar = () => `<button class="boton mini${A.tapar ? ' on' : ''}" data-tapar title="Oculta las traducciones para ponerte a prueba">${A.tapar ? '◉ Destapar todo' : '◎ Tapar traducciones'}</button>`;

  /* Tarjeta de un concepto en todos los idiomas visibles */
  function tarjeta(c, tid, conTema) {
    const tipo = tipoDe(c, tid);
    const b = enBase(c);
    const ejemplos = (c.ejemplos || []).map((ej) => `<div class="ejemplo"><div class="ej-base">${esc(enBase(ej).f.t)}</div>${visibles().map((i) => {
      const f = L.forma(ej, i.id);
      return f ? `<div class="ej-fila">${chip(i)}${forma(f, i.id)}${voz(i.voz, f.t, 'mini')}</div>` : '';
    }).join('')}</div>`).join('');
    const t = TEMA[tid];
    return `<article class="concepto tipo-${tipo}" id="c-${c.id}">
      <header>
        <div class="cab-1"><span class="tipo">${L.TIPOS[tipo]}</span><div class="acciones">${nivel(c.nivel)}<button type="button" class="estrella${A.favoritos.includes(c.id) ? ' on' : ''}" data-fav="${c.id}" title="${A.favoritos.includes(c.id) ? 'Quitar de Mis frases' : 'Guardar en Mis frases'}">${A.favoritos.includes(c.id) ? '★' : '☆'}</button>${tipo === 'regla' ? '' : botonTodos(c.id)}${(tipo === 'frase' || tipo === 'palabra') && L.nivel ? `<a class="boton mini practicar-c" href="?s=practicar&l=${L.nivel.idioma()}&t=${tid}&m=${L.habla?.disponible() ? 'hablar' : 'decir'}&primero=${c.id}" title="Practicarlo ahora (empieza por este y sigue con su tema)">↻</a>` : ''}<a class="enlace" href="?c=${c.id}" title="Enlace a este concepto">#</a></div></div>
        <div class="titulo">${chip(b.i)}${forma(b.f, b.i.id)}${b.respaldo ? `<span class="marca aprox">falta en ${A.base.toUpperCase()}</span>` : ''}${tipo === 'regla' ? '' : voz(b.i.voz, b.f.t, 'mini')}${c.sentido ? `<span class="sentido">${esc(c.sentido)}</span>` : ''}</div>
      </header>
      ${conj(b.f, b.i.id)}${notas(b.f)}${ejemplo(b.f, b.i)}${variantes(b.f, b.i.id)}${A.notas && c.nota ? `<p class="nota-concepto">${esc(c.nota)}</p>` : ''}
      <div class="filas">${visibles().map((i) => fila(c, i, tipo)).join('')}</div>
      ${ejemplos ? `<div class="ejemplos"><h4>Ejemplos</h4>${ejemplos}</div>` : ''}
      ${conTema && t ? `<footer><a href="?t=${tid}">${esc(SECCION[t.sec].nombre)} · ${esc(t.titulo)}</a></footer>` : ''}
    </article>`;
  }

  /* Tabla: filas = conceptos, columnas = idiomas visibles */
  function tabla(items) {
    const cols = visibles();
    const celda = (f, i, c) => (f ? `<div class="principal">${forma(f, i.id)}${voz(i.voz, f.t, 'mini')}${L.nivel && (!c.tipo || c.tipo === 'frase' || c.tipo === 'palabra') ? L.nivel.botonSaber(c.id, i.id) : ''}</div>${conj(f, i.id)}${ejemplo(f, i)}${variantes(f, i.id)}` : '<span class="tenue">—</span>');
    return `<div class="tabla-caja"><table class="comparativa">
      <thead><tr><th>${chip(IDIOMA[A.base])} ${esc(IDIOMA[A.base].nombre)}</th>${cols.map((i) => `<th>${chip(i)} ${esc(i.nombre)}</th>`).join('')}</tr></thead>
      <tbody>${items.map(({ c }) => { const b = enBase(c); return `<tr><th scope="row"><a href="?c=${c.id}">${forma(b.f, b.i.id)}</a>${c.sentido ? `<div class="sentido">${esc(c.sentido)}</div>` : ''}</th>${cols.map((i) => `<td>${celda(L.forma(c, i.id), i, c)}</td>`).join('')}</tr>`; }).join('')}</tbody>
    </table></div>`;
  }

  /* Lista de conceptos [{ c, tid }] en la vista elegida (tarjetas o tabla) */
  function lista(items, conTema = false) {
    const l = L.nivel?.idioma();
    const xs = items.filter(({ c }) => (!A.soloN1 || c.nivel === 1) && !(A.ocultarSabidos && l && L.nivel.sabe(l, c.id)));
    if (!xs.length) return vacio(A.ocultarSabidos ? '¡Ya lo sabes todo aquí! Desactiva «Ocultar lo que ya sé» para repasarlo.' : 'No hay conceptos con este filtro.');
    if (A.vista === 'tabla') return tabla(xs);
    let grupo = null;
    return `<div class="conceptos">${xs.map(({ c, tid }) => {
      const titulo = c.grupo && c.grupo !== grupo ? `<h3 class="grupo-items" id="g-${normalizar(c.grupo)}">${esc(c.grupo)}</h3>` : '';
      grupo = c.grupo || grupo;
      return titulo + tarjeta(c, tid, conTema);
    }).join('')}</div>`;
  }

  /* Distintivo del nivel MCER de un tema (A1 / A2) */
  const mcerTag = (t) => `<span class="mcer-tag m-${(t.mcer || 'A1').toLowerCase()}" title="${esc(L.MCER[t.mcer || 'A1'])}">${t.mcer || 'A1'}</span>`;
  /* Filtro A1/A2 de las secciones: 'todo' | 'A1' | 'A2' (se recuerda) */
  const pasaMcer = (t) => !A.mcerVer || A.mcerVer === 'todo' || (t.mcer || 'A1') === A.mcerVer;
  const filtroMcer = () => `<div class="filtro-mcer" role="tablist" aria-label="Nivel">${['todo', 'A1', 'A2'].map((m) => `<button type="button" role="tab" class="boton mini${(A.mcerVer || 'todo') === m ? ' on' : ''}" data-mcer="${m}" aria-selected="${(A.mcerVer || 'todo') === m}">${m === 'todo' ? 'Todo' : esc(L.MCER[m])}</button>`).join('')}</div>`;

  /* ---------- Vistas ---------- */
  const tarjetaSeccion = (s, dato, avance) => `<a class="tarjeta-seccion" href="?s=${s.id}" style="--c:${s.color}"><span class="glifo" aria-hidden="true">${esc(s.marca || '')}</span><h2>${esc(s.nombre)}</h2><p>${esc(s.resumen)}</p><span class="dato">${dato}</span>${avance != null ? barra(avance) : ''}</a>`;

  function inicio() {
    const unidad = { frases: 'frases', vocabulario: 'palabras', estructuras: 'estructuras' };
    const contenido = ['frases', 'vocabulario', 'estructuras'].map((id) => {
      const pub = L.temas.filter((t) => t.sec === id && publicado(t.id));
      const n = pub.reduce((a, t) => a + L.contenido[t.id].items.length, 0);
      return tarjetaSeccion(SECCION[id], `<span>${pub.length} temas</span><span>${n} ${unidad[id]}</span>`);
    }).join('');
    const conFicha = comparables().filter((i) => L.fichas[i.id]).length;
    const recientes = A.recientes.filter((id) => TEMA[id] && publicado(id));
    const l = A.practica && A.practica !== A.base && IDIOMA[A.practica] ? A.practica : null;
    const rep = l && L.progreso?.pendientes ? L.progreso.pendientes(l) : { n: 0, temas: [] };
    /* Palabra del día: determinista (misma para todos hoy) entre las imprescindibles */
    const pool = L.temas.filter((t) => t.sec === 'vocabulario' && publicado(t.id))
      .flatMap((t) => L.contenido[t.id].items.filter((c) => c.nivel === 1 && L.dueno[c.id] === t.id).map((c) => ({ c, tid: t.id })));
    const dia = Math.floor(Date.now() / 864e5);
    const pd = pool.length ? pool[dia % pool.length] : null;
    const pdTema = pd ? TEMA[pd.tid] : null;
    const palabraDia = pd ? `<a class="portada-item palabra-dia" href="?c=${pd.c.id}" style="--c:var(--violeta)" title="La palabra del día: una imprescindible cada día">
        <div class="pi-cab"><span class="pi-etiqueta">Palabra del día</span>${pdTema ? `<span class="pi-insignia">${esc(pdTema.titulo)}</span>` : ''}</div>
        <strong class="pd-t">${esc(enBase(pd.c).f.t)}</strong>
        <div class="pd-eq">${visibles().slice(0, 4).map((i) => { const f = L.forma(pd.c, i.id); return f ? `<span class="pd-par">${chip(i)} <span lang="${i.voz}">${tonosT(f.t, f.rom, i.id)}</span></span>` : ''; }).join('')}</div>
        <span class="pi-accion">Comparar y escuchar →</span></a>` : '';
    const nKit = L.temas.filter((t) => t.sec === 'frases' && (t.mcer || 'A1') === 'A1' && publicado(t.id))
      .reduce((a, t) => a + L.contenido[t.id].items.filter((c) => c.nivel === 1 && L.dueno[c.id] === t.id).length, 0);
    const ult = TEMA[recientes[0]];
    const sigue = ult || rep.n ? `<section class="sigue"><h2 class="grupo">Sigue donde lo dejaste</h2><div class="sigue-caja">
        ${ult ? `<a class="sigue-tarjeta" href="?t=${ult.id}" style="--c:${SECCION[ult.sec].color}"><span class="tenue">Último tema · ${esc(SECCION[ult.sec].nombre)}</span><strong>${esc(ult.titulo)}</strong><span class="sigue-accion">Continuar →</span></a>` : ''}
        ${rep.n ? `<a class="sigue-tarjeta" href="?s=practicar&l=${l}&t=${rep.temas.join(',')}&m=decir" style="--c:${SECCION.practicar.color}"><span class="tenue">Repaso de hoy · ${esc(IDIOMA[l].nombre)}</span><strong>${rep.n} tarjeta${rep.n === 1 ? '' : 's'} pendiente${rep.n === 1 ? '' : 's'}</strong><span class="sigue-accion">Repasar ahora →</span></a>` : ''}
        ${recientes.length > 1 ? `<div class="sigue-otros"><span class="tenue">También visitaste</span><span class="enlaces">${recientes.slice(1).map((id) => `<a class="chip-tema" href="?t=${id}">${esc(TEMA[id].titulo)}</a>`).join('')}</span></div>` : ''}
      </div></section>` : '';
    return `<section class="portada">
        <h1 class="degradado">TaosLingo</h1>
        <p class="lema">${esc(L.lema)}</p>
        <div class="saludo">
          <button type="button" class="saludo-caja" data-saludo-oir title="Pulsa para escuchar cómo suena">
            <span class="saludo-voz" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></span>
            <span class="saludo-chip"></span><span class="saludo-t"></span><span class="saludo-rom"></span>
          </button>
          <div class="saludo-puntos" role="group" aria-label="Elegir idioma del saludo"></div>
          <div class="saludo-pie">${L.idiomas.length} idiomas · un mismo concepto · pulsa para escuchar</div>
        </div>
      </section>
      <section class="portada-panel" aria-label="Tu día">
        ${L.leccion ? L.leccion.tarjetaPortada() : ''}
        ${palabraDia}
        ${L.nivel ? L.nivel.panelPortada() : ''}
      </section>
      ${sigue}
      <h2 class="grupo explorar-grupo">Explorar</h2>
      <section class="rejilla secciones">${contenido}
        ${tarjetaSeccion(SECCION.dialogos, `<span>${Object.keys(L.dialogos || {}).length} conversaciones</span>`)}
        ${tarjetaSeccion(SECCION.alfabetos, `<span>${Object.keys(L.alfabetos || {}).length} tablas de signos</span>`)}
        ${tarjetaSeccion({ id: 'kit', nombre: 'Kit de supervivencia', color: '#4fd6ff', marca: '!', resumen: 'Las frases imprescindibles reunidas para salir del paso desde el día 1.' }, `<span>${nKit} frases clave</span>`)}
        ${tarjetaSeccion(SECCION.idiomas, `<span>${conFicha} de ${comparables().length} fichas</span>`)}
        ${tarjetaSeccion(SECCION.ruta, `<span>${L.ruta.length} etapas · ${L.ruta.reduce((a, e) => a + e.objetivos.length, 0)} objetivos</span>`)}
        ${tarjetaSeccion(SECCION.practicar, '<span>7 modos · repetición espaciada</span>')}
      </section>`;
  }

  /* Saludo de la portada: "hola" en cada idioma, rotando y clicable para escuchar */
  let rotador = null;
  let opcionesAbiertas = false;   // panel de opciones de la cabecera
  let idiomasAbierto = false;   // desplegable de idiomas a comparar (móvil)
  function arrancarSaludo() {
    const caja = document.querySelector('.saludo-caja');
    if (!caja) return;
    const hola = CONCEPTO.hola?.c;
    const lista = hola ? L.idiomas.map((i) => ({ i, f: L.forma(hola, i.id) })).filter((x) => x.f) : [];
    if (!lista.length) { caja.closest('.saludo').remove(); return; }
    const puntos = caja.parentElement.querySelector('.saludo-puntos');
    puntos.innerHTML = lista.map(({ i }, k) => `<button type="button" class="saludo-punto" data-saludo-k="${k}" style="--c:${i.color}" title="${esc(i.nombre)}">${i.id.toUpperCase()}</button>`).join('');
    let actual = Math.max(0, lista.findIndex((x) => x.i.id === A.base));
    const mostrar = (k) => {
      actual = (k + lista.length) % lista.length;
      const { i, f } = lista[actual];
      caja.style.setProperty('--c', i.color);
      caja.dataset.voz = i.voz;
      caja.dataset.texto = f.t;
      caja.querySelector('.saludo-chip').textContent = i.nombre;
      const t = caja.querySelector('.saludo-t');
      t.innerHTML = tonosT(f.t, f.rom, i.id);
      t.lang = i.voz;
      const r = caja.querySelector('.saludo-rom');
      r.innerHTML = f.rom ? tonosRom(f.rom, i.id) : '';
      puntos.querySelectorAll('.saludo-punto').forEach((b, idx) => b.classList.toggle('activo', idx === actual));
      caja.classList.remove('cambia');
      void caja.offsetWidth;
      caja.classList.add('cambia');
    };
    const reiniciar = () => { clearInterval(rotador); rotador = setInterval(() => mostrar(actual + 1), 2600); };
    mostrar(actual);
    reiniciar();
    caja.onclick = () => { L.voz.decir(caja.dataset.voz, caja.dataset.texto, { lento: A.lento }); reiniciar(); };
    puntos.onclick = (e) => {
      const b = e.target.closest('[data-saludo-k]');
      if (!b) return;
      mostrar(Number(b.dataset.saludoK));
      L.voz.decir(caja.dataset.voz, caja.dataset.texto, { lento: A.lento });
      reiniciar();
    };
  }

  function tarjetaTema(t) {
    const d = L.contenido[t.id];
    const pie = `<span class="pie"><span class="pie-tags">${mcerTag(t)}${nivel(t.nivel)}</span><span>${d ? d.items.length : 'pronto'}</span></span>`;
    if (!d) return `<div class="tarjeta-tema pronto"><h3>${esc(t.titulo)}</h3><p>${esc(t.resumen)}</p>${pie}</div>`;
    return `<a class="tarjeta-tema" href="?t=${t.id}" style="--c:${SECCION[t.sec].color}">${L.nivel ? L.nivel.anilloTema(t.id) : ''}<h3>${esc(t.titulo)}</h3><p>${esc(t.resumen)}</p>${pie}</a>`;
  }

  function seccion(s) {
    const hayA2 = L.temas.some((t) => t.sec === s.id && t.mcer === 'A2');
    return migas(esc(s.nombre)) + cabeza(s) + (hayA2 ? filtroMcer() : '') + s.grupos.map((g) => {
      const ts = L.temas.filter((t) => t.sec === s.id && t.grupo === g.id && pasaMcer(t));
      return ts.length ? `<h2 class="grupo">${esc(g.nombre)}</h2><div class="rejilla">${ts.map(tarjetaTema).join('')}</div>` : '';
    }).join('');
  }

  function tema(t) {
    const s = SECCION[t.sec];
    const d = L.contenido[t.id];
    const hermanos = L.temas.filter((x) => x.sec === t.sec);
    const k = hermanos.indexOf(t);
    const nav = `<nav class="anterior-siguiente">${k > 0 ? `<a href="?t=${hermanos[k - 1].id}">‹ ${esc(hermanos[k - 1].titulo)}</a>` : '<span></span>'}${k < hermanos.length - 1 ? `<a href="?t=${hermanos[k + 1].id}">${esc(hermanos[k + 1].titulo)} ›</a>` : ''}</nav>`;
    const arriba = migas(`<a href="?s=${s.id}">${esc(s.nombre)}</a>`, esc(t.titulo)) + cabeza({ nombre: t.titulo, color: s.color }, t.resumen);
    if (!d) return arriba + vacio('Tema planificado, todavía sin contenido.') + nav;
    const claves = [IDIOMA[A.base], ...visibles()].filter((i) => d.claves?.[i.id]).map((i) => `<li>${chip(i)}<span lang="${i.voz}">${esc(d.claves[i.id])}</span></li>`).join('');
    const practicar = t.sec === 'estructuras' ? '' : `<a class="boton mini" href="?s=practicar&t=${t.id}&l=${A.practica && A.practica !== A.base ? A.practica : visibles()[0]?.id || comparables()[0].id}&m=decir">Practicar este tema</a>`;
    const grupos = [...new Set(d.items.filter((c) => !A.soloN1 || c.nivel === 1).map((c) => c.grupo).filter(Boolean))];
    const indice = A.vista !== 'tabla' && grupos.length > 1 ? `<nav class="kit-nav indice-tema">${grupos.map((g) => `<a href="#g-${normalizar(g)}">${esc(g)}</a>`).join('')}</nav>` : '';
    return arriba
      + (claves ? `<details class="claves" open><summary>Lo que hay que saber</summary><ul>${claves}</ul></details>` : '')
      + `<div class="barra-tema"><span>${mcerTag(t)} ${d.items.length} conceptos · ${nivel(t.nivel)}${t.sec !== 'estructuras' && L.nivel ? ' · ' + L.nivel.barraTema(t.id) : ''}</span><span class="barra-acciones">${t.sec !== 'estructuras' ? `<button class="boton mini${A.ocultarSabidos ? ' on' : ''}" data-ocultar title="Esconde lo que ya has marcado como sabido en el idioma que estudias">${A.ocultarSabidos ? '◉' : '◎'} Ocultar lo que ya sé</button>` : ''}${botonTapar()}${practicar}</span></div>`
      + indice + lista(d.items.map((c) => ({ c, tid: t.id }))) + nav;
  }

  function concepto(id) {
    const x = CONCEPTO[id];
    if (!x) return noEncontrado();
    const t = TEMA[x.tid];
    const relacionados = (x.c.ver || []).filter((r) => CONCEPTO[r]).map((r) => CONCEPTO[r]);
    /* Anterior / siguiente dentro del tema: recorrerlo concepto a concepto */
    const hermanos = (L.contenido[x.tid]?.items || []).map((c) => c.id);
    const k = hermanos.indexOf(id);
    const reportes = (() => { try { return JSON.parse(localStorage.getItem('lingo.reportes')) || []; } catch { return []; } })();
    const yaReportado = reportes.some((r) => r.id === id);
    const reportarHtml = `<div class="reportar"><button type="button" class="reportar-boton" data-reportar="${id}"${yaReportado ? ' disabled' : ''}>${yaReportado ? 'Error reportado ✓' : '⚠ Algo está mal aquí'}</button>
      <form class="reportar-form" data-reportar-form="${id}" hidden><input type="text" class="reportar-texto" placeholder="¿Qué está mal? (opcional)" maxlength="200"><button class="boton mini" type="submit">Enviar</button><button class="boton mini sec" type="button" data-reportar-cancelar>Cancelar</button></form></div>`;
    const navCon = hermanos.length > 1
      ? `<nav class="anterior-siguiente">${k > 0 ? `<a href="?c=${hermanos[k - 1]}">‹ ${esc(enBase(CONCEPTO[hermanos[k - 1]].c).f.t)}</a>` : '<span></span>'}${reportarHtml}${k < hermanos.length - 1 ? `<a href="?c=${hermanos[k + 1]}">${esc(enBase(CONCEPTO[hermanos[k + 1]].c).f.t)} ›</a>` : '<span></span>'}</nav>`
      : reportarHtml;
    return migas(`<a href="?s=${t.sec}">${esc(SECCION[t.sec].nombre)}</a>`, `<a href="?t=${t.id}">${esc(t.titulo)}</a>`, esc(enBase(x.c).f.t))
      + `<div class="concepto-vista"><div class="conceptos solo">${tarjeta(x.c, x.tid, false)}</div>${navCon}</div>`
      + (relacionados.length ? '<h2 class="grupo">Relacionados</h2>' + lista(relacionados, true) : '');
  }

  function kit() {
    const grupos = L.temas.filter((t) => t.sec === 'frases' && (t.mcer || 'A1') === 'A1' && publicado(t.id))
      .map((t) => ({ t, items: L.contenido[t.id].items.filter((c) => c.nivel === 1 && L.dueno[c.id] === t.id) }))   // cada frase, una vez: en su tema
      .filter((x) => x.items.length);
    const total = grupos.reduce((a, x) => a + x.items.length, 0);
    if (!total) return migas('Kit de supervivencia') + cabeza({ nombre: 'Kit de supervivencia', color: '#4fd6ff' }, '') + vacio('Todavía no hay frases imprescindibles publicadas.');
    const salto = `<nav class="kit-nav">${grupos.map((x) => `<a href="#kit-${x.t.id}">${esc(x.t.titulo)}</a>`).join('')}</nav>`;
    const cuerpo = grupos.map((x) => `<h2 class="grupo kit-grupo" id="kit-${x.t.id}"><a href="?t=${x.t.id}">${esc(x.t.titulo)}</a><span class="tenue">${x.items.length}</span></h2>`
      + lista(x.items.map((c) => ({ c, tid: x.t.id })))).join('');
    return migas('Kit de supervivencia') + cabeza({ nombre: 'Kit de supervivencia', color: '#4fd6ff' }, `Las ${total} frases imprescindibles, agrupadas por situación: lo primero que hay que saber decir.`)
      + `<div class="barra-tema"><span>${total} frases</span><span class="barra-acciones">${botonTapar()}</span></div>` + salto + cuerpo;
  }

  /* Búsqueda en todos los idiomas, romanización y lectura incluidas, sin tildes ni tonos */
  const normalizar = (s) => String(s || '').normalize('NFC').toLowerCase()
    .replace(/\p{Script=Latin}/gu, (c) => c.normalize('NFD').replace(/\p{M}/gu, ''))
    .replace(/[\p{P}\s~]/gu, '');
  const textos = (c) => {
    const out = [c.sentido];
    [c, ...(c.ejemplos || [])].forEach((x) => L.idiomas.forEach((i) => {
      const f = L.forma(x, i.id);
      if (f) [f, ...(f.alt || [])].forEach((v) => out.push(v.t, v.rom, v.lec));
    }));
    return out.filter(Boolean).map(normalizar);
  };
  function buscar(q) {
    const n = normalizar(q);
    /* Orden: coincidencia exacta, luego empieza por, luego contiene (búsqueda "gracias" → "Gracias" antes que "Gracias por tu mensaje") */
    const nota = (c) => { const ts = textos(c); return ts.includes(n) ? 0 : ts.some((s) => s.startsWith(n)) ? 1 : 2; };
    const items = n ? Object.values(CONCEPTO).filter(({ c }) => textos(c).some((s) => s.includes(n)))
      .map((x) => ({ x, k: nota(x.c) })).sort((a, b) => a.k - b.k).map(({ x }) => x) : [];
    /* Además de conceptos: temas por título, diálogos (título y lo que se dice) y signos de los alfabetos */
    const temas = n ? L.temas.filter((t) => publicado(t.id) && [t.titulo, t.resumen].some((s) => normalizar(s).includes(n))) : [];
    const formasDe = (x) => L.idiomas.map((i) => L.forma(x, i.id)).filter(Boolean).flatMap((f) => [f.t, f.rom]).filter(Boolean);
    const dialogos = n ? Object.entries(L.dialogos || {}).filter(([, d]) => [d.titulo, d.resumen, ...d.turnos.flatMap(formasDe)]
      .some((s) => normalizar(s).includes(n))) : [];
    const signos = n ? Object.entries(L.alfabetos || {}).flatMap(([aid, a]) => (a.secciones || []).flatMap((sec) => sec.items
      .filter((x) => normalizar(x.t) === n || (n.length > 1 && normalizar(x.rom || '') === n)).map((x) => ({ aid, a, x })))) : [];
    const alfabetos = n ? Object.entries(L.alfabetos || {}).filter(([, a]) => normalizar(a.titulo).includes(n)) : [];
    const otros = [
      temas.length && `<div class="busca-otros"><span class="tenue">Temas</span>${temas.map((t) => `<a class="chip-tema" href="?t=${t.id}">${esc(t.titulo)}</a>`).join('')}</div>`,
      dialogos.length && `<div class="busca-otros"><span class="tenue">Diálogos</span>${dialogos.map(([id, d]) => `<a class="chip-tema" href="?d=${id}">${esc(d.titulo)}</a>`).join('')}</div>`,
      (signos.length || alfabetos.length) && `<div class="busca-otros"><span class="tenue">Alfabetos</span>${alfabetos.map(([id, a]) => `<a class="chip-tema" href="?a=${id}">${esc(a.titulo)}</a>`).join('')}${signos.map(({ aid, a, x }) => `<a class="chip-tema" href="?a=${aid}"><b lang="${IDIOMA[a.idioma]?.voz || ''}">${esc(x.t)}</b> ${esc(x.rom || '')} · ${esc(a.titulo)}</a>`).join('')}</div>`
    ].filter(Boolean).join('');
    const total = items.length + temas.length + dialogos.length + signos.length + alfabetos.length;
    return migas('Buscar') + cabeza({ nombre: `«${q}»` }, `${total} resultado(s) en cualquier idioma, romanización incluida.`)
      + otros
      + (items.length ? lista(items, true) : total ? '' : vacio('Nada todavía. Prueba con otra palabra o en otro idioma (también vale la romanización: "ohayo", "nihao").'));
  }

  const bloque = (i, b) => {
    const xs = L.fichas[i.id]?.bloques?.[b.id] || [];
    return `<div class="bloque"><h4>${chip(i)} ${esc(b.nombre)}</h4>${xs.length ? `<ul lang="${i.voz}">${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="tenue">Pronto.</p>'}</div>`;
  };
  function idiomas() {
    const s = SECCION.idiomas;
    const tarjetas = comparables().map((i) => {
      const f = L.fichas[i.id];
      return `<a class="tarjeta-idioma${f ? '' : ' pronto'}" href="?f=${i.id}" style="--c:${i.color}"><span class="glifo" aria-hidden="true" lang="${i.voz}">${esc(i.nativo.slice(0, 2))}</span>${chip(i, 'grande')}<h3>${esc(i.nombre)} <span lang="${i.voz}">${esc(i.nativo)}</span></h3><p>${esc(f?.resumen || 'Ficha pronto.')}</p><span class="pie"><span>${esc(i.escritura)}</span><span>${esc(i.rom || '')}</span></span></a>`;
    }).join('');
    const con = visibles().filter((i) => L.fichas[i.id]);
    const comparar = con.length > 1
      ? '<h2 class="seccion-sub">Comparar fichas</h2>' + L.bloquesFicha.map((b) => `<h2 class="grupo">${esc(b.nombre)}</h2><div class="rejilla">${con.map((i) => bloque(i, b)).join('')}</div>`).join('')
      : '<p class="tenue">Con dos o más idiomas con ficha seleccionados arriba, aquí se comparan bloque a bloque.</p>';
    return migas(esc(s.nombre)) + cabeza(s) + `<div class="rejilla">${tarjetas}</div>` + comparar;
  }
  function ficha(id) {
    const i = IDIOMA[id];
    if (!i) return noEncontrado();
    const f = L.fichas[id];
    const alfs = Object.entries(L.alfabetos || {}).filter(([, a]) => a.idioma === id);
    const enlacesAlf = alfs.length
      ? `<div class="barra-tema"><span>${esc(i.escritura)}${i.rom ? ' · Romanización: ' + esc(i.rom) : ''}</span><span class="barra-acciones">${alfs.map(([aid, a]) => `<a class="boton mini" href="?a=${aid}">Tabla interactiva: ${esc(a.titulo)} →</a>`).join('')}</span></div>`
      : `<p class="tenue">${esc(i.escritura)}${i.rom ? ' · Romanización: ' + esc(i.rom) : ''}</p>`;
    const hermanos = comparables().filter((x) => L.fichas[x.id]);
    const k = hermanos.findIndex((x) => x.id === id);
    const nav = hermanos.length > 1 && k >= 0
      ? `<nav class="anterior-siguiente">${k > 0 ? `<a href="?f=${hermanos[k - 1].id}">‹ ${esc(hermanos[k - 1].nombre)}</a>` : '<span></span>'}${k < hermanos.length - 1 ? `<a href="?f=${hermanos[k + 1].id}">${esc(hermanos[k + 1].nombre)} ›</a>` : '<span></span>'}</nav>`
      : '';
    return migas('<a href="?s=idiomas">Los idiomas</a>', esc(i.nombre))
      + `<header class="cabeza" style="--c:${i.color}"><h1>${esc(i.nombre)} <span lang="${i.voz}">${esc(i.nativo)}</span></h1><p>${esc(f?.resumen || 'Ficha pendiente.')}</p></header>`
      + enlacesAlf
      + (f ? `<div class="rejilla">${L.bloquesFicha.map((b) => bloque(i, b)).join('')}</div>` : '')
      + nav;
  }

  function ruta() {
    const s = SECCION.ruta;
    const enlaceTema = (tid) => `<a class="chip-tema${publicado(tid) ? '' : ' pronto'}" href="?t=${tid}" title="${esc(SECCION[TEMA[tid].sec].nombre)}">${esc(TEMA[tid].titulo)}</a>`;
    const enlaceFicha = (i) => `<a class="chip-tema${L.fichas[i.id] ? '' : ' pronto'}" href="?f=${i.id}">Ficha ${i.id.toUpperCase()}</a>`;
    const hechos = A.rutaHecha || [];
    const total = L.ruta.reduce((a, e) => a + e.objetivos.length, 0);
    /* Qué significa cada nivel (descriptores del MCER, resumidos) */
    const QUE_ES = {
      A1: 'Entender y usar expresiones cotidianas, presentarte y mantener una conversación sencilla si el otro habla despacio.',
      A2: 'Contar con frases enlazadas tu pasado, tu entorno y tus planes; resolver gestiones habituales (reclamar, alquilar, ir al médico) y dar tu opinión.'
    };
    let mcer = null;
    return migas(esc(s.nombre)) + cabeza(s, 'Qué aprender y en qué orden. Marca cada «puedo» cuando lo tengas: la ruta es tuya.')
      + `<div class="barra-tema"><span>${hechos.length} de ${total} objetivos conseguidos</span>${barra(hechos.length / total)}</div>`
      + L.ruta.map((e, n) => {
        const deEtapa = e.objetivos.filter((o) => hechos.includes(`${e.id}:${e.objetivos.indexOf(o)}`)).length;
        const m = e.mcer || 'A1';
        const etapasM = L.ruta.filter((x) => (x.mcer || 'A1') === m);
        const hechosM = etapasM.reduce((a, x) => a + x.objetivos.filter((o, k) => hechos.includes(`${x.id}:${k}`)).length, 0);
        const totM = etapasM.reduce((a, x) => a + x.objetivos.length, 0);
        const cabecera = m !== mcer ? `<header class="ruta-nivel m-${m.toLowerCase()}"><span class="ruta-nivel-n">${m}</span><div><h2>${esc(L.MCER[m])}</h2><p>${esc(QUE_ES[m] || '')}</p></div><span class="ruta-nivel-av">${hechosM}/${totM}</span></header>` : '';
        mcer = m;
        return cabecera + `<section class="etapa"><span class="etapa-num">${n + 1}</span><h2>${esc(e.nombre)} <span class="tenue etapa-avance">${deEtapa}/${e.objetivos.length}</span></h2><ol>${e.objetivos.map((o, k) => {
          const claveO = `${e.id}:${k}`;
          const hecho = hechos.includes(claveO);
          return `<li class="objetivo${hecho ? ' hecho' : ''}"><label class="objetivo-check"><input type="checkbox" data-objetivo-ruta="${claveO}"${hecho ? ' checked' : ''}><span class="puedo">${esc(o.puedo)}</span></label><span class="enlaces">${o.ficha ? visibles().map(enlaceFicha).join('') : ''}${o.temas.map(enlaceTema).join('')}</span></li>`;
        }).join('')}</ol></section>`;
      }).join('');
  }

  const noEncontrado = () => migas('No encontrado') + vacio('Esta página no existe. <a href="index.html">Volver al inicio</a>.');

  /* Bienvenida de la primera visita: base, idioma que aprendes y para qué (3 pasos en una sola tarjeta) */
  function bienvenida() {
    const ops = (sel) => L.idiomas.map((i) => `<option value="${i.id}"${i.id === sel ? ' selected' : ''}>${esc(i.nombre)}</option>`).join('');
    const delNavegador = (navigator.languages || [navigator.language || '']).map((x) => x.slice(0, 2).toLowerCase());
    const baseDetectada = delNavegador.find((x) => IDIOMA[x]) || 'es';
    return `<div class="bienvenida" role="dialog" aria-modal="true" aria-label="Bienvenida">
      <div class="bienvenida-tarjeta">
        <h1 class="degradado">TaosLingo</h1>
        <p class="lema">Lo imprescindible de cada idioma, comparado lado a lado</p>
        <form data-bienvenida>
          <label>Mi idioma es <select name="base">${ops(baseDetectada)}</select></label>
          <fieldset class="bienvenida-idiomas"><legend>Quiero aprender <span class="tenue">(puedes varios)</span></legend>
            ${L.idiomas.map((i) => `<label class="idioma-panel${i.id === (baseDetectada === 'en' ? 'es' : 'en') ? ' on' : ''}" style="--c:${i.color}"><input type="checkbox" name="aprendo" value="${i.id}"${i.id === (baseDetectada === 'en' ? 'es' : 'en') ? ' checked' : ''}>${esc(i.nombre)}</label>`).join('')}
          </fieldset>
          <button class="boton primario grande" type="submit">Empezar →</button>
          <button class="boton mini sec" type="button" data-bienvenida-saltar>Entrar sin configurar</button>
        </form>
      </div>
    </div>`;
  }

  /* ---------- Menú lateral: toda la web a un clic ---------- */
  function lateral() {
    const p = new URLSearchParams(location.search);
    const tActual = p.get('t') || CONCEPTO[p.get('c')]?.tid;
    const sActual = p.get('s') || TEMA[tActual]?.sec || (p.get('f') ? 'idiomas' : '') || (p.get('d') ? 'dialogos' : '') || (p.get('a') ? 'alfabetos' : '');
    const l = A.practica && A.practica !== A.base && IDIOMA[A.practica] ? A.practica : null;
    const pend = l && L.progreso?.pendientes ? L.progreso.pendientes(l).n : 0;
    const enlace = (href, txt, activo, color, extra = '') => `<a class="lat-enlace${activo ? ' activo' : ''}" href="${href}" style="--c:${color}"${activo ? ' aria-current="page"' : ''}>${txt}${extra}</a>`;
    const abierta = (id) => id === sActual || A.abiertas.includes(id);
    const seccion = (s) => {
      const temas = L.temas.filter((t) => t.sec === s.id && publicado(t.id));
      const grupos = s.grupos.map((g) => {
        const ts = temas.filter((t) => t.grupo === g.id);
        return ts.length ? `<div class="lat-grupo">${esc(g.nombre)}</div>` + ts.map((t) => `<a class="lat-tema${t.id === tActual ? ' activo' : ''}" href="?t=${t.id}" data-n="${esc(normalizar(t.titulo))}"${t.id === tActual ? ' aria-current="page"' : ''}>${esc(t.titulo)}${t.mcer === 'A2' ? ' ' + mcerTag(t) : ''}</a>`).join('') : '';
      }).join('');
      return `<details class="lat-sec" data-sec="${s.id}" style="--c:${s.color}"${abierta(s.id) ? ' open' : ''}><summary><span>${esc(s.nombre)}</span><span class="lat-num">${temas.length}</span></summary>
        ${enlace(`?s=${s.id}`, 'Ver todos los temas', p.get('s') === s.id, s.color)}${grupos}</details>`;
    };
    const fichas = comparables().filter((i) => L.fichas[i.id]).map((i) => `<a class="lat-tema${p.get('f') === i.id ? ' activo' : ''}" href="?f=${i.id}" data-n="${esc(normalizar(i.nombre))}">${chip(i)} ${esc(i.nombre)}</a>`).join('');
    return `<input type="search" class="lat-filtro" placeholder="Filtrar temas…" aria-label="Filtrar temas">
      <nav class="lat-arriba">
        ${enlace('index.html', 'Inicio', ![...p.keys()].length, 'var(--acento-2)')}
        ${enlace('?s=leccion', 'Lección del día', sActual === 'leccion', '#ff8fd0', L.nivel?.leccionHecha() ? '<span class="lat-hecho" title="Hecha hoy">✓</span>' : '')}
        ${enlace('?s=kit', 'Kit de supervivencia', sActual === 'kit', '#4fd6ff')}
        ${enlace('?s=practicar', 'Practicar', sActual === 'practicar', SECCION.practicar.color, pend ? `<span class="lat-insignia" title="Tarjetas para repasar hoy">${pend}</span>` : '')}
        ${enlace('?s=progreso', 'Mi progreso', sActual === 'progreso', SECCION.practicar.color)}
        ${enlace('?s=mias', 'Mis frases', sActual === 'mias', '#f5b342', A.favoritos.length ? `<span class="lat-insignia" style="background:var(--aviso);box-shadow:none" title="Conceptos guardados">${A.favoritos.length}</span>` : '')}
        ${enlace('?s=ruta', 'Ruta A1 · A2', sActual === 'ruta', SECCION.ruta.color)}
      </nav>
      ${['frases', 'vocabulario', 'estructuras'].map((id) => seccion(SECCION[id])).join('')}
      <details class="lat-sec" data-sec="dialogos" style="--c:${SECCION.dialogos.color}"${abierta('dialogos') || p.get('d') || sActual === 'dialogos' ? ' open' : ''}><summary><span>${esc(SECCION.dialogos.nombre)}</span><span class="lat-num">${Object.keys(L.dialogos || {}).length}</span></summary>
        ${enlace('?s=dialogos', 'Todos los diálogos', sActual === 'dialogos' && !p.get('d'), SECCION.dialogos.color)}${(() => {
          const ds = L.dialogosOrdenados();
          const gs = [...new Set(ds.map(([, d]) => d.grupo || 'De viaje'))];
          return gs.map((g) => `<div class="lat-grupo">${esc(g)}</div>` + ds.filter(([, d]) => (d.grupo || 'De viaje') === g)
            .map(([id, d]) => `<a class="lat-tema${p.get('d') === id ? ' activo' : ''}" href="?d=${id}" data-n="${esc(normalizar(d.titulo))}">${esc(d.titulo)}${d.mcer === 'A2' ? ' ' + mcerTag(d) : ''}</a>`).join('')).join('');
        })()}</details>
      <details class="lat-sec" data-sec="alfabetos" style="--c:${SECCION.alfabetos.color}"${abierta('alfabetos') || p.get('a') || sActual === 'alfabetos' ? ' open' : ''}><summary><span>${esc(SECCION.alfabetos.nombre)}</span><span class="lat-num">${Object.keys(L.alfabetos || {}).length}</span></summary>
        ${enlace('?s=alfabetos', 'Todos los alfabetos', sActual === 'alfabetos' && !p.get('a'), SECCION.alfabetos.color)}${L.alfabetosOrdenados().map(([id, a]) => `<a class="lat-tema${p.get('a') === id ? ' activo' : ''}" href="?a=${id}" data-n="${esc(normalizar(a.titulo))}">${esc(a.titulo)}</a>`).join('')}</details>
      <details class="lat-sec" data-sec="idiomas" style="--c:${SECCION.idiomas.color}"${abierta('idiomas') ? ' open' : ''}><summary><span>${esc(SECCION.idiomas.nombre)}</span><span class="lat-num">${comparables().length}</span></summary>
        ${enlace('?s=idiomas', 'Comparar fichas', p.get('s') === 'idiomas', SECCION.idiomas.color)}${fichas}</details>
      <p class="lat-vacio tenue" hidden>Ningún tema coincide.</p>`;
  }

  /* Filtro del menú: oculta lo que no coincide y abre las secciones con resultados */
  function filtrarLateral(q) {
    const n = normalizar(q);
    const aside = document.getElementById('lateral');
    let alguno = false;
    aside.querySelectorAll('.lat-sec').forEach((d) => {
      if (d.dataset.orig == null) d.dataset.orig = d.open ? '1' : '';
      let hay = false;
      d.querySelectorAll('.lat-tema').forEach((a) => { const si = !n || a.dataset.n.includes(n); a.hidden = !si; hay = hay || si; });
      d.querySelectorAll('.lat-grupo, .lat-enlace').forEach((x) => { x.hidden = !!n; });
      d.hidden = !!n && !hay;
      d.open = n ? hay : d.dataset.orig === '1';
      if (!n) delete d.dataset.orig;
      alguno = alguno || hay;
    });
    aside.querySelector('.lat-arriba').hidden = !!n;
    aside.querySelector('.lat-vacio').hidden = !n || alguno;
  }

  /* ---------- Cabecera ---------- */
  function cabecera() {
    const p = new URLSearchParams(location.search);
    const activo = p.get('s') || TEMA[p.get('t')]?.sec || TEMA[CONCEPTO[p.get('c')]?.tid]?.sec || (p.get('f') ? 'idiomas' : '') || (p.get('d') ? 'dialogos' : '') || (p.get('a') ? 'alfabetos' : '');
    const nav = ['frases', 'vocabulario', 'estructuras', 'dialogos', 'alfabetos', 'idiomas', 'practicar', 'ruta']
      .map((id) => `<a href="?s=${id}" data-nav="${id}"${activo === id ? ' class="activo"' : ''} style="--c:${SECCION[id].color}" title="${esc(SECCION[id].nombre)}">${esc(SECCION[id].corto || SECCION[id].nombre)}</a>`).join('');
    const bases = L.idiomas.map((i) => `<option value="${i.id}"${i.id === A.base ? ' selected' : ''}>${esc(i.nombre)}</option>`).join('');
    const chips = comparables().map((i) => `<button class="chip${A.idiomas.includes(i.id) ? ' on' : ''}" style="--c:${i.color}" data-idioma="${i.id}" title="${esc(i.nombre)}">${i.id.toUpperCase()}</button>`).join('');
    const ajuste = (k, txt) => `<label class="ajuste"><input type="checkbox" data-ajuste="${k}"${A[k] ? ' checked' : ''}>${txt}</label>`;
    /* Selector de voz por idioma (las que el sistema tenga instaladas); aviso si un idioma no tiene */
    const vocesHtml = () => {
      if (!L.voz?.delIdioma) return '';
      let elegidas = {};
      try { elegidas = JSON.parse(localStorage.getItem('lingo.voces')) || {}; } catch { /* sin almacenamiento */ }
      const items = visibles().map((i) => {
        const vs = L.voz.delIdioma(i.voz);
        if (!vs.length) return `<span class="voz-aviso" title="Instala la voz de este idioma en los ajustes de voz de tu sistema operativo">⚠ ${esc(i.nombre)} sin voz</span>`;
        if (vs.length < 2) return '';
        const ops = vs.map((v) => `<option value="${esc(v.name)}"${elegidas[i.voz] === v.name ? ' selected' : ''}>${esc(v.name.replace(/^(Microsoft|Google|Apple) /, '').slice(0, 26))}</option>`).join('');
        return `<label class="ajuste voz-sel" title="Voz para ${esc(i.nombre)}">${chip(i)}<select data-vozsel="${i.voz}"><option value="">Voz automática</option>${ops}</select></label>`;
      }).join('');
      return items.trim() ? `<span class="voces-panel">${items}</span>` : '';
    };
    return `<div class="fila-1">
        <button class="boton-lateral" data-lateral title="Mostrar u ocultar el índice" aria-label="Índice"><span></span><span></span><span></span></button>
        <a class="logo" href="index.html"><span class="logo-marca" aria-hidden="true">文A</span><span>Taos<b>Lingo</b></span></a>
        <nav class="principal">${nav}</nav>
        <form class="buscador" action=""><input type="search" name="q" placeholder="${window.matchMedia('(max-width: 760px)').matches ? 'Buscar…' : 'Buscar en cualquier idioma…'}" value="${esc(p.get('q') || '')}"><kbd class="atajo" title="Pulsa / para buscar">/</kbd></form>
      </div>
      <div class="fila-2">
        <div class="idiomas">
          <label class="base" title="Idioma de referencia: da nombre a cada concepto y no se compara"><span class="base-txt">Base</span> <select data-base aria-label="Idioma base">${bases}</select></label>
          <span class="etiqueta">Comparar</span>${chips}
          <button class="boton mini" data-preset="todos">Todos</button>
          <button type="button" class="boton mini idiomas-resumen${idiomasAbierto ? ' on' : ''}" data-idiomaspanel title="Idiomas con los que comparar: pulsa para elegirlos">${(() => { const sel = comparables().filter((i) => A.idiomas.includes(i.id)); if (!sel.length) return 'Comparar ▾'; const dos = sel.slice(0, 2).map((i) => i.id.toUpperCase()).join('·'); return dos + (sel.length > 2 ? ` +${sel.length - 2}` : '') + ' ▾'; })()}</button>
        </div>
        ${L.nivel ? L.nivel.pildora() : ''}
        <button class="boton mini opciones${opcionesAbiertas ? ' on' : ''}" data-opciones>${opcionesAbiertas ? '▾' : '▸'} Opciones</button>
      </div>
      ${idiomasAbierto ? `<div class="fila-3 idiomas-desplegable">
        <div class="idiomas-panel"><span class="etiqueta-panel">Comparar con:</span>${comparables().map((i) => `<label class="idioma-panel${A.idiomas.includes(i.id) ? ' on' : ''}" style="--c:${i.color}"><input type="checkbox" data-idioma-check="${i.id}"${A.idiomas.includes(i.id) ? ' checked' : ''}>${esc(i.nombre)}</label>`).join('')}<button type="button" class="boton mini" data-preset="todos">Todos</button></div>
      </div>` : ''}
      ${opcionesAbiertas ? `<div class="fila-3">
        <div class="ajustes"><label class="ajuste" title="El idioma en que se cuentan tu nivel, lo aprendido y la práctica">Estudio <select data-practica-sel>${comparables().map((i) => `<option value="${i.id}"${i.id === (L.nivel ? L.nivel.idioma() : A.practica) ? ' selected' : ''}>${esc(i.nombre)}</option>`).join('')}</select></label>${ajuste('rom', 'Romanización')}${ajuste('pron', 'Pronunciación')}${ajuste('notas', 'Notas')}${ajuste('variantes', 'Variantes')}${ajuste('soloN1', 'Solo imprescindible')}${ajuste('lento', 'Audio lento')}${ajuste('animacion', 'Animación')}${ajuste('foco', 'Modo foco (solo mi idioma)')}${ajuste('claro', 'Tema claro')}${A.idiomas.includes('zh') || A.base === 'zh' ? ajuste('tonos', '<span class="tonos-leyenda" title="1.º alto · 2.º sube · 3.º baja y sube · 4.º cae · neutro"><i class="tono t1">ā</i><i class="tono t2">á</i><i class="tono t3">ǎ</i><i class="tono t4">à</i></span> Tonos en color') : ''}
          <span class="vista">${['tarjetas', 'tabla'].map((v) => `<button class="boton mini${A.vista === v ? ' on' : ''}" data-vista="${v}">${v === 'tarjetas' ? 'Tarjetas' : 'Tabla'}</button>`).join('')}</span>
          ${vocesHtml()}</div>
      </div>` : ''}`;
  }

  /* ---------- Render ---------- */
  L.vistas = {};   // vistas extra registradas por otros scripts (practicar.js)
  function render(entrada = false) {
    const p = new URLSearchParams(location.search);
    const s = p.get('s');
    let html;
    if (p.has('q')) html = buscar(p.get('q'));
    else if (p.get('d') && L.vistas.dialogos) html = L.vistas.dialogos(p);
    else if (p.get('a') && L.vistas.alfabetos) html = L.vistas.alfabetos(p);
    else if (L.vistas[s]) html = L.vistas[s](p);   // antes que ?t=: "?s=practicar&t=…" es una sesión, no el tema
    else if (p.get('t')) html = TEMA[p.get('t')] ? tema(TEMA[p.get('t')]) : noEncontrado();
    else if (p.get('c')) html = concepto(p.get('c'));
    else if (p.get('f')) html = ficha(p.get('f'));
    else if (!s) html = inicio();
    else if (s === 'kit') html = kit();
    else if (s === 'ruta') html = ruta();
    else if (s === 'idiomas') html = idiomas();
    else html = SECCION[s]?.grupos ? seccion(SECCION[s]) : noEncontrado();
    const t = p.get('t');
    if (entrada && !s && TEMA[t] && publicado(t)) { A.recientes = [t, ...A.recientes.filter((x) => x !== t)].slice(0, 6); guardar(); }
    clearInterval(rotador);
    document.getElementById('cabecera').innerHTML = cabecera();
    const aside = document.getElementById('lateral');
    const scrollLateral = aside.scrollTop;
    aside.innerHTML = lateral();
    const activo = aside.querySelector('.lat-tema.activo, .lat-enlace.activo');
    aside.scrollTop = entrada && activo ? activo.offsetTop - aside.clientHeight / 2 : scrollLateral;
    medirCabecera();
    const vista = document.getElementById('vista');
    vista.innerHTML = (primeraVez && !A.bienvenida ? bienvenida() : '') + html;
    vista.classList.toggle('entrada', entrada);
    vista.classList.toggle('tapar', A.tapar && !!vista.querySelector('[data-tapar]'));
    if (entrada) vista.querySelectorAll('.rejilla > *, .conceptos > *, .etapa').forEach((el, n) => el.style.setProperty('--i', Math.min(n, 14)));
    arrancarSaludo();
    metadatos(p);
  }

  /* SEO: título, descripción, robots y URL canónica de cada pantalla.
     Las pantallas personales (progreso, práctica, búsquedas…) no se indexan. */
  const OCHO = 'español, inglés, francés, italiano, alemán, japonés, coreano y chino';
  function metadatos(p) {
    const s = p.get('s');
    const t = TEMA[p.get('t')];
    const d = L.dialogos?.[p.get('d')];
    const a = L.alfabetos?.[p.get('a')];
    const f = IDIOMA[p.get('f')];
    const c = CONCEPTO[p.get('c')]?.c;
    const privada = p.has('q') || ['practicar', 'progreso', 'mias', 'leccion'].includes(s);
    let titulo = `${L.nombre} · Aprende 8 idiomas comparándolos lado a lado (A1-A2)`;
    let desc = `Frases, vocabulario, gramática, diálogos y alfabetos en ${OCHO}, comparados concepto a concepto. Niveles A1 y A2, con audio, romanización y práctica. Gratis y sin registro.`;
    let canon = '';
    if (d) [titulo, desc, canon] = [`${d.titulo}: diálogo en 8 idiomas`, `${d.resumen} Conversación ${d.mcer || 'A1'} en ${OCHO}, con modo rol.`, `?d=${p.get('d')}`];
    else if (a) [titulo, desc, canon] = [a.titulo, a.resumen, `?a=${p.get('a')}`];
    else if (t) [titulo, desc, canon] = [`${t.titulo} en 8 idiomas`, `${t.resumen} En ${OCHO}, nivel ${t.mcer || 'A1'}.`, `?t=${t.id}`];
    else if (c) { const b = enBase(c).f.t;[titulo, desc, canon] = [`«${b}» en 8 idiomas`, `Cómo se dice «${b}»${c.sentido ? ` (${c.sentido})` : ''} en ${OCHO}, con pronunciación y notas.`, `?c=${p.get('c')}`]; }
    else if (f) [titulo, desc, canon] = [`${f.nombre}: la ficha del idioma`, L.fichas[f.id]?.resumen || `Cómo suena y cómo se escribe el ${f.nombre.toLowerCase()}.`, `?f=${f.id}`];
    else if (s === 'kit') [titulo, desc, canon] = ['Kit de supervivencia en 8 idiomas', `Las frases imprescindibles para viajar, en ${OCHO}.`, '?s=kit'];
    else if (s && SECCION[s] && !privada) [titulo, desc, canon] = [`${SECCION[s].nombre} en 8 idiomas`, SECCION[s].resumen || desc, `?s=${s}`];
    document.title = canon ? `${titulo} · ${L.nombre}` : titulo;
    const meta = (atr, nombre, valor) => {
      let m = document.head.querySelector(`meta[${atr}="${nombre}"]`);
      if (!m) { m = document.createElement('meta'); m.setAttribute(atr, nombre); document.head.append(m); }
      m.content = valor;
    };
    meta('name', 'description', desc);
    meta('name', 'robots', privada ? 'noindex, follow' : 'index, follow');
    let link = document.head.querySelector('link[rel="canonical"]');
    if (privada || !/^https?:$/.test(location.protocol)) { link?.remove(); return; }
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.append(link); }
    link.href = L.url + canon;
  }
  /* Alto real de la cabecera (cambia con el panel de opciones y el ancho): lo usan el menú y los saltos */
  const medirCabecera = () => document.documentElement.style.setProperty('--alto-cab', `${document.getElementById('cabecera').offsetHeight}px`);
  window.addEventListener('resize', medirCabecera);
  const repintar = () => { const y = window.scrollY; render(); window.scrollTo(0, y); };

  /* ---------- Audio: "Todos" con parada, botón flotante y Esc ---------- */
  const marcarTodos = () => document.querySelectorAll('.escuchar-todos').forEach((b) => {
    const si = b.dataset.c === sonando;
    b.classList.toggle('sonando', si);
    b.textContent = si ? '■ Parar' : '▶ Todos';
  });
  document.addEventListener('lingo:voz', (e) => {
    document.getElementById('parar-voz').hidden = !e.detail.hablando;
    if (!e.detail.hablando) { sonando = null; marcarTodos(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { if (L.voz.hablando()) L.voz.parar(); cajon(false); return; }
    /* "/" salta al buscador desde cualquier sitio (salvo escribiendo en un campo) */
    if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.closest('input, select, textarea')) {
      const q = document.querySelector('.buscador input');
      if (q) { e.preventDefault(); q.focus(); q.select(); }
    }
  });

  /* ---------- Menú lateral: en escritorio se oculta/muestra; en pantallas estrechas es un cajón ---------- */
  const estrecha = () => window.matchMedia('(max-width: 900px)').matches;
  function cajon(abrir) {
    document.body.classList.toggle('lateral-abierto', abrir);
    document.getElementById('velo').hidden = !abrir;
  }
  document.addEventListener('input', (e) => { if (e.target.classList.contains('lat-filtro')) filtrarLateral(e.target.value); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || !e.target.classList.contains('lat-filtro')) return;
    const primero = [...document.querySelectorAll('#lateral .lat-tema')].find((a) => !a.hidden && !a.closest('[hidden]'));
    if (primero && e.target.value.trim()) location.href = primero.href;
  });
  /* Recordar qué secciones abre o cierra el usuario (solo sus clics; no el filtro ni el pintado) */
  document.addEventListener('click', (e) => {
    const d = e.target.closest('.lat-sec > summary')?.parentElement;
    if (!d || d.dataset.orig != null) return;
    setTimeout(() => {
      A.abiertas = d.open ? [...new Set([...A.abiertas, d.dataset.sec])] : A.abiertas.filter((x) => x !== d.dataset.sec);
      guardar();
    });
  });

  /* Modo tapar: pulsar una fila (o celda de la tabla) la destapa */
  document.addEventListener('click', (e) => {
    if (e.target.id === 'velo') { cajon(false); return; }
    if (!document.getElementById('vista').classList.contains('tapar') || e.target.closest('button, a')) return;
    const x = e.target.closest('.fila, .comparativa td');
    if (x && x.closest('#vista')) x.classList.toggle('destapada');
  });

  /* Botón "volver arriba": aparece al bajar */
  window.addEventListener('scroll', () => { const b = document.getElementById('arriba'); if (b) b.hidden = window.scrollY < 700; }, { passive: true });

  /* ---------- Eventos ---------- */
  function cambiarBase(nueva) {
    if (!IDIOMA[nueva] || nueva === A.base) return;
    const vieja = A.base;
    A.base = nueva;
    A.idiomas = [...A.idiomas.filter((x) => x !== nueva), vieja];   // la base anterior pasa a compararse
    if (A.practica === nueva) A.practica = null;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'parar-voz') { L.voz.parar(); return; }
    if (b.classList.contains('voz')) { sonando = null; marcarTodos(); L.voz.decir(b.dataset.l, b.dataset.t, { lento: A.lento }); return; }
    if (b.classList.contains('escuchar-todos')) {
      if (sonando === b.dataset.c) { L.voz.parar(); return; }
      const c = CONCEPTO[b.dataset.c].c;
      L.voz.parar();
      visibles().forEach((i) => { const f = L.forma(c, i.id); if (f) L.voz.decir(i.voz, f.t, { cola: true, lento: A.lento }); });
      sonando = b.dataset.c;
      marcarTodos();
      return;
    }
    if (b.id === 'arriba') { window.scrollTo({ top: 0, behavior: sinMovimiento ? 'auto' : 'smooth' }); return; }
    if ('lateral' in b.dataset) {
      if (estrecha()) { cajon(!document.body.classList.contains('lateral-abierto')); return; }
      A.lateral = !A.lateral;
      document.documentElement.dataset.lateral = A.lateral ? 'si' : 'no';
      guardar();
      return;
    }
    if ('idiomaspanel' in b.dataset) {
      idiomasAbierto = !idiomasAbierto;
      repintar();
      return;
    }
    if ('opciones' in b.dataset) {
      opcionesAbiertas = !opcionesAbiertas;
      repintar();
      return;
    }
    if (b.dataset.mcer) {
      A.mcerVer = b.dataset.mcer;
      guardar();
      repintar();
      return;
    }
    if ('ocultar' in b.dataset) {
      A.ocultarSabidos = !A.ocultarSabidos;
      guardar();
      repintar();
      return;
    }
    if ('tapar' in b.dataset) {
      A.tapar = !A.tapar;
      guardar();
      repintar();
      return;
    }
    if ('altmas' in b.dataset) {
      const caja = b.nextElementSibling;
      const abierta = caja && !caja.hidden;
      if (caja) caja.hidden = abierta;
      b.textContent = abierta ? b.textContent.replace('−', '+') : b.textContent.replace('+', '−');
      return;
    }
    if (b.dataset.fav) {
      const id = b.dataset.fav;
      A.favoritos = A.favoritos.includes(id) ? A.favoritos.filter((x) => x !== id) : [...A.favoritos, id];
      guardar();
      document.querySelectorAll(`[data-fav="${id}"]`).forEach((x) => {
        const on = A.favoritos.includes(id);
        x.classList.toggle('on', on);
        x.textContent = on ? '★' : '☆';
        x.title = on ? 'Quitar de Mis frases' : 'Guardar en Mis frases';
      });
      return;
    }
    if (b.dataset.idioma) {
      const id = b.dataset.idioma;
      A.idiomas = A.idiomas.includes(id) ? A.idiomas.filter((x) => x !== id) : [...A.idiomas, id];
    } else if (b.dataset.preset) {
      A.idiomas = comparables().map((i) => i.id);   // el único preset que queda: Todos
    } else if (b.dataset.vista) {
      A.vista = b.dataset.vista;
    } else return;
    guardar();
    repintar();
  });
  document.addEventListener('change', (e) => {
    const d = e.target.dataset || {};
    if ('objetivoRuta' in d) {
      const claveO = d.objetivoRuta;
      A.rutaHecha = e.target.checked ? [...new Set([...(A.rutaHecha || []), claveO])] : (A.rutaHecha || []).filter((x) => x !== claveO);
      guardar();
      repintar();
      return;
    }
    if ('practicaSel' in d) {
      A.practica = e.target.value;
      guardar();
      repintar();
      return;
    }
    if ('idiomaCheck' in d) {
      const id = d.idiomaCheck;
      A.idiomas = e.target.checked ? [...new Set([...A.idiomas, id])] : A.idiomas.filter((x) => x !== id);
      guardar();
      repintar();
      return;
    }
    if ('vozsel' in d) {
      let elegidas = {};
      try { elegidas = JSON.parse(localStorage.getItem('lingo.voces')) || {}; } catch { /* sin almacenamiento */ }
      if (e.target.value) elegidas[d.vozsel] = e.target.value; else delete elegidas[d.vozsel];
      try { localStorage.setItem('lingo.voces', JSON.stringify(elegidas)); } catch { /* sin almacenamiento */ }
      return;
    }
    if ('base' in d) cambiarBase(e.target.value);
    else if (d.ajuste === 'animacion') { A.animacion = e.target.checked; L.fondo?.poner(A.animacion); guardar(); return; }
    else if (d.ajuste === 'claro') { A.claro = e.target.checked; document.documentElement.dataset.claro = A.claro ? 'si' : 'no'; guardar(); return; }
    else if (d.ajuste) A[d.ajuste] = e.target.checked;
    else return;
    guardar();
    repintar();
  });

  /* Bienvenida: configura base, idioma y propósito, y entra */
  document.addEventListener('submit', (e) => {
    if (!e.target.matches('[data-bienvenida]')) return;
    e.preventDefault();
    const f = new FormData(e.target);
    const base = f.get('base');
    const aprendo = f.getAll('aprendo').filter((x) => x !== base);
    if (IDIOMA[base]) {
      A.base = base;
      if (aprendo.length) {
        A.idiomas = aprendo;
        A.practica = aprendo[0];
      }
    }
    A.bienvenida = true;
    guardar();
    repintar();
  });
  document.addEventListener('change', (e) => {
    if (e.target.name === 'aprendo') e.target.closest('.idioma-panel')?.classList.toggle('on', e.target.checked);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-bienvenida-saltar]')) return;
    A.bienvenida = true;
    guardar();
    repintar();
  });

  /* Reportar un error: se guarda en local y se copia desde Mi progreso */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-reportar]');
    if (b && !b.disabled) {
      const form = document.querySelector(`[data-reportar-form="${b.dataset.reportar}"]`);
      if (form) { form.hidden = !form.hidden; if (!form.hidden) form.querySelector('input')?.focus(); }
      return;
    }
    if (e.target.closest('[data-reportar-cancelar]')) {
      e.target.closest('.reportar-form').hidden = true;
    }
  });
  document.addEventListener('submit', (e) => {
    if (!e.target.matches('[data-reportar-form]')) return;
    e.preventDefault();
    const id = e.target.dataset.reportarForm;
    const texto = e.target.querySelector('.reportar-texto')?.value.trim() || '';
    let reportes = [];
    try { reportes = JSON.parse(localStorage.getItem('lingo.reportes')) || []; } catch { /* sin almacenamiento */ }
    reportes.push({ id, texto, fecha: new Date().toISOString().slice(0, 10) });
    try { localStorage.setItem('lingo.reportes', JSON.stringify(reportes)); } catch { /* sin almacenamiento */ }
    e.target.hidden = true;
    const b = document.querySelector(`[data-reportar="${id}"]`);
    if (b) { b.disabled = true; b.textContent = 'Error reportado ✓ ¡gracias!'; }
  });

  /* Lo que usan otros scripts (practicar.js, extras.js) */
  L.app = { A, lista, tonosT, tonosRom, mcerTag, pasaMcer, filtroMcer, esc, forma, migas, cabeza, vacio, chip, enBase, comparables, visibles, IDIOMA, TEMA, SECCION, guardar, repintar, normalizar, barra, voz };
  document.addEventListener('DOMContentLoaded', () => {
    document.body.insertAdjacentHTML('beforeend', '<button id="parar-voz" class="parar-voz" hidden title="Parar el audio (Esc)"><span class="ondas" aria-hidden="true"><i></i><i></i><i></i><i></i></span>Parar audio</button><button id="arriba" class="arriba" hidden title="Volver arriba" aria-label="Volver arriba">↑</button>');
    render(true);
  });
})();
