/* =====================================================================
   TaosLingo — Practicar: tarjetas con repetición espaciada (sistema Leitner).
   Progreso en localStorage 'lingo.progreso': { '<idioma>|<concepto>': { caja, prox } }
     caja 0..6 → días hasta el siguiente repaso: 0, 1, 2, 4, 8, 16, 32
     prox = día (desde 1970) en que toca repasar · "sabido" = caja ≥ 3
   Actividad en 'lingo.actividad': { <día>: nº de tarjetas respondidas } (racha y objetivo).

   Modos:
     decir/entender/escuchar  autovalorados (Otra vez / Bien / Fácil)
     elegir                   4 opciones: acertar = bien, fallar = otra vez
     escribir/dictado         escribes la respuesta; vale la romanización y sin tildes
   Se practican frases y palabras (los patrones y reglas se estudian en su tema).
   ===================================================================== */
(() => {
  const L = window.LINGO;
  const { A, esc, forma, migas, cabeza, vacio, chip, enBase, comparables, IDIOMA, SECCION, guardar, normalizar } = L.app;
  const INTERVALO = [0, 1, 2, 4, 8, 16, 32];
  const NUEVAS = 15;
  const MODOS = {
    decir: '¿Cómo se dice?', entender: '¿Qué significa?', escuchar: 'Escucha y entiende',
    elegir: 'Elige la correcta', escribir: 'Escríbelo', dictado: 'Dictado', hablar: 'Dilo en voz alta'
  };
  const AUTO = ['elegir', 'escribir', 'dictado', 'hablar'];   // modos que se corrigen solos (sin botones de autovaloración)
  const hayVoz = () => !!L.habla?.disponible();
  const hoy = () => Math.floor(Date.now() / 864e5);
  const clave = (l, id) => `${l}|${id}`;
  let P;
  try { P = JSON.parse(localStorage.getItem('lingo.progreso')) || {}; } catch { P = {}; }
  const guardarP = () => { try { localStorage.setItem('lingo.progreso', JSON.stringify(P)); } catch { /* sin almacenamiento */ } };

  /* Actividad diaria: racha y objetivo */
  let ACT;
  try { ACT = JSON.parse(localStorage.getItem('lingo.actividad')) || {}; } catch { ACT = {}; }
  const guardarAct = () => { try { localStorage.setItem('lingo.actividad', JSON.stringify(ACT)); } catch { /* sin almacenamiento */ } };
  const registrarActividad = () => { const d = hoy(); ACT[d] = (ACT[d] || 0) + 1; guardarAct(); };

  /* Lo practicable: frases y palabras (los patrones y reglas se estudian en su tema) */
  const esPracticable = (c) => !c.tipo || c.tipo === 'frase' || c.tipo === 'palabra';
  const toca = (l, c, d) => P[clave(l, c.id)] && P[clave(l, c.id)].prox <= d;

  L.progreso = {
    sabidos: (l, ids) => ids.filter((id) => (P[clave(l, id)]?.caja || 0) >= 3).length,
    /* Todos los conceptos practicables cargados, sin repetir (refs) — el 100 % de Mi progreso */
    universo: (filtro = () => true) => {
      const ids = new Set();
      L.temas.filter((t) => t.sec !== 'estructuras' && L.contenido[t.id] && filtro(t))
        .forEach((t) => L.contenido[t.id].items.forEach((c) => { if (esPracticable(c)) ids.add(c.id); }));
      return [...ids];
    },
    /* Tarjetas que tocan hoy en el idioma l (únicas) y en qué temas están (portada y menú lateral) */
    pendientes: (l) => {
      const d = hoy();
      const ids = new Set();
      const temas = L.temas.filter((t) => t.sec !== 'estructuras' && L.contenido[t.id]).filter((t) => {
        const due = L.contenido[t.id].items.filter((c) => esPracticable(c) && toca(l, c, d));
        due.forEach((c) => ids.add(c.id));
        return due.length > 0;
      }).map((t) => t.id);
      return { n: ids.size, temas };
    },
    /* «Ya lo sé»: lo da por aprendido (caja 3) y lo pone a repaso en 4 días para confirmarlo;
       si en ese repaso fallas, deja de contar. Quitarlo lo devuelve a «por aprender». */
    caja: (l, id) => P[clave(l, id)]?.caja || 0,
    marcar(l, id, si) {
      const k = clave(l, id);
      if (si) P[k] = { caja: Math.max(3, P[k]?.caja || 0), prox: hoy() + 4, marcado: true };
      else P[k] = { caja: 0, prox: hoy() };
      guardarP();
    },
    entradas: (l) => Object.entries(P).filter(([k]) => k.startsWith(l + '|')).map(([k, e]) => [k.slice(l.length + 1), e]),
    actividad: () => ACT,
    hechasHoy: () => ACT[hoy()] || 0,
    racha: () => {
      let r = 0;
      let d = hoy() - (ACT[hoy()] ? 0 : 1);   // si hoy aún no hay, la racha se cuenta desde ayer
      while (ACT[d]) { r++; d--; }
      return r;
    },
    total: (l) => Object.keys(P).filter((k) => k.startsWith(l + '|')).length,
    sabidas: (l) => Object.entries(P).filter(([k, e]) => k.startsWith(l + '|') && e.caja >= 3).length,
    /* Copia de seguridad: todo lo de TaosLingo en este navegador (claves lingo.*) */
    exportar: () => JSON.stringify({ taoslingo: 2, fecha: new Date().toISOString().slice(0, 10),
      datos: Object.fromEntries(Object.keys(localStorage).filter((k) => k.startsWith('lingo.')).map((k) => [k, localStorage.getItem(k)])) }, null, 1),
    importar(json) {
      const d = JSON.parse(json);
      if (d.datos) Object.entries(d.datos).forEach(([k, v]) => { if (k.startsWith('lingo.')) localStorage.setItem(k, v); });
      else if (d.progreso) {   // copias antiguas (v1)
        localStorage.setItem('lingo.progreso', JSON.stringify(d.progreso));
        if (d.actividad) localStorage.setItem('lingo.actividad', JSON.stringify(d.actividad));
        if (d.ajustes) localStorage.setItem('lingo.ajustes', JSON.stringify(d.ajustes));
      } else throw new Error('no es una copia de TaosLingo');
    }
  };

  /* Frases y palabras practicables de unos temas, sin repetir (un concepto enlazado en dos temas cuenta una vez) */
  const practicables = (tids, l, soloN1 = A.soloN1) => {
    const vistos = new Set();
    return tids.flatMap((tid) => (L.contenido[tid]?.items || [])
      .filter((c) => esPracticable(c) && L.forma(c, l) && (!soloN1 || c.nivel === 1) && !vistos.has(c.id) && vistos.add(c.id))
      .map((c) => ({ c, tid })));
  };
  const guardadas = (l) => {
    const ids = [...new Set(A.favoritos)];
    const temas = [...new Set(ids.map((id) => L.dueno[id]).filter(Boolean))];
    const porId = new Map(practicables(temas, l, false).map((x) => [x.c.id, x]));
    return ids.map((id) => porId.get(id)).filter(Boolean);
  };

  let sesion = null;
  /* primero: id de un concepto que debe salir el primero (practicar desde su tarjeta) */
  function empezar(l, tids, modo, rapida, primero) {
    const d = hoy();
    const todas = practicables(tids, l);
    const tocan = todas.filter(({ c }) => P[clave(l, c.id)] && P[clave(l, c.id)].prox <= d);
    const nuevas = todas.filter(({ c }) => !P[clave(l, c.id)]).slice(0, rapida ? 5 : NUEVAS);
    let cola = [...tocan, ...nuevas];
    if (rapida) cola = cola.slice(0, 10);
    const pri = todas.find(({ c }) => c.id === primero);
    if (pri) cola = [pri, ...cola.filter(({ c }) => c.id !== primero)];
    iniciar(l, modo, cola, todas);
  }
  function iniciar(l, modo, cola, pool, extra = {}) {
    if (modo === 'hablar' && !hayVoz()) modo = 'decir';
    sesion = { l, modo, cola, hechas: 0, fallos: 0, girada: false, pool, ...extra };
    A.practica = l;
    guardar();
  }

  function responder(r) {
    const x = sesion.cola.shift();
    const k = clave(sesion.l, x.c.id);
    const e = P[k] || { caja: 0 };
    const antes = e.caja;
    if (r === 'otra') { e.caja = 1; sesion.cola.push(x); sesion.fallos++; } else { e.caja = Math.min(INTERVALO.length - 1, e.caja + (r === 'facil' ? 2 : 1)); sesion.hechas++; }
    e.prox = hoy() + INTERVALO[e.caja];
    if (r === 'otra') delete e.marcado;   // si lo marcaste como sabido y fallas, deja de contar como aprendido
    P[k] = e;
    guardarP();
    registrarActividad();
    /* nivel.js da la experiencia: { l, id, r, antes, despues } */
    document.dispatchEvent(new CustomEvent('lingo:respuesta', { detail: { l: sesion.l, id: x.c.id, r, antes, despues: e.caja } }));
  }

  /* ¿Vale lo escrito? Se acepta la forma, su romanización y sin tildes ni tonos ni puntuación.
     En ja/ko/zh el objetivo es el texto nativo o el rom; en los demás, el texto. */
  const acepta = (texto, f) => {
    const n = normalizar(texto);
    if (!n) return false;
    const validas = [f.t, f.rom, f.lec, ...(f.alt || []).flatMap((a) => [a.t, a.rom])].filter(Boolean).map(normalizar);
    return validas.includes(n);
  };

  const mezclar = (xs) => [...xs].sort(() => Math.random() - 0.5);

  /* 3 distractores del mismo idioma para el modo elegir */
  const opciones = (x) => {
    const correcta = L.forma(x.c, sesion.l);
    const vistos = new Set([correcta.t, ...(correcta.alt || []).map((a) => a.t)].map(normalizar));
    const otras = mezclar(sesion.pool.filter((y) => y.c.id !== x.c.id))
      .map((y) => L.forma(y.c, sesion.l)?.t).filter((t) => {
        const n = normalizar(t);
        return n && !vistos.has(n) && vistos.add(n);
      }).slice(0, 3).map((t) => ({ t, ok: false }));
    return mezclar([{ t: correcta.t, ok: true }, ...otras]);
  };

  function carta() {
    const s = sesion;
    if (!s.cola.length) {
      if (s.alTerminar) return s.alTerminar(s);
      const fin = s.hechas + s.fallos;
      return `<div class="practica fin"><h2>Hecho por hoy</h2><p>${s.hechas} tarjetas repasadas${s.fallos ? ` · ${s.fallos} repetidas` : ''}.</p>
        ${fin ? `<p class="practica-racha">Llevas <b>${L.progreso.racha() || 1} día${(L.progreso.racha() || 1) === 1 ? '' : 's'}</b> seguidos practicando.</p>` : ''}
        <a class="boton" href="?s=practicar">Practicar otra cosa</a></div>`;
    }
    const { c } = s.cola[0];
    const f = L.forma(c, s.l);
    const b = enBase(c);
    const enBaseHtml = `<div class="pregunta">${chip(b.i)}${forma(b.f, b.i.id)}${c.sentido ? `<span class="sentido">${esc(c.sentido)}</span>` : ''}</div>`;
    const enIdioma = `<div class="pregunta">${chip(IDIOMA[s.l])}${forma(f, s.l)}</div>`;
    const botonesAuto = '<button class="boton otra" data-p="otra">Otra vez</button><button class="boton" data-p="bien">Bien</button><button class="boton facil" data-p="facil">Fácil</button>';
    const botonGirar = '<button class="boton" data-p="girar">Ver respuesta</button>';
    let frente; let reverso; let botones;
    if (s.modo === 'elegir') {
      if (!s.ops) s.ops = opciones(s.cola[0]);
      frente = enBaseHtml + `<div class="opciones-practica">${s.ops.map((o) => `<button type="button" class="opcion-practica${s.girada ? (o.ok ? ' acierto' : ' fallo') : ''}" data-op="${esc(o.t)}"${s.girada ? ' disabled' : ''} lang="${IDIOMA[s.l].voz}">${esc(o.t)}</button>`).join('')}</div>`;
      reverso = s.girada ? enIdioma + enBaseHtml : '';
      botones = s.girada ? '<button class="boton" data-p="siguiente">Siguiente</button>' : '';
    } else if (s.modo === 'hablar') {
      const mic = `<button type="button" class="microfono${s.escuchando ? ' escuchando' : ''}" data-p="hablar"${s.girada ? ' disabled' : ''} title="Pulsa y dilo en ${esc(IDIOMA[s.l].nombre)}">${L.habla.icono}<span>${s.escuchando ? 'Te escucho…' : 'Pulsa y dilo'}</span></button>`;
      frente = enBaseHtml + `<div class="hablar-zona">${mic}${s.errorVoz ? `<p class="tenue hablar-error">${esc(s.errorVoz)}</p>` : ''}</div>`;
      const v = s.voz;
      reverso = s.girada && v ? `<div class="veredicto ${v.nota === 'mal' ? 'fallo-t' : 'acierto-t'}">${{ bien: '✓ ¡Perfecto!', casi: '≈ Casi: se entiende', mal: '✗ No es eso' }[v.nota]}</div>
        <p class="hablar-oido">He oído: «<span lang="${IDIOMA[s.l].voz}">${esc(v.dicho)}</span>» <span class="tenue">(${Math.round(v.parecido * 100)} % parecido)</span></p>` + enIdioma : '';
      botones = s.girada ? `<button class="boton" data-p="siguiente">Siguiente</button>${s.acierto ? '' : '<button class="boton mini" data-p="salvar">Lo dije bien: cuenta como bien</button>'}<button class="boton mini sec" data-p="reintentar">Otra vez</button>` : '';
    } else if (s.modo === 'escribir' || s.modo === 'dictado') {
      const entrada = `<form class="escribe-form" data-escribe><input type="text" class="escribe-input" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Escríbelo en ${esc(IDIOMA[s.l].nombre)}…"${s.girada ? ' disabled' : ''}><button class="boton" type="submit"${s.girada ? ' disabled' : ''}>Comprobar</button></form>`;
      const audio = s.modo === 'dictado' ? '<div class="pregunta"><button type="button" class="boton grande primario" data-p="oir">▶ Escuchar</button></div>' : '';
      frente = (s.modo === 'dictado' ? audio : enBaseHtml) + entrada;
      reverso = s.girada ? `<div class="veredicto ${s.acierto ? 'acierto-t' : 'fallo-t'}">${s.acierto ? '✓ Correcto' : '✗ Era:'}</div>` + enIdioma + (s.modo === 'dictado' ? '' : enBaseHtml) : '';
      botones = s.girada ? `<button class="boton" data-p="siguiente">Siguiente</button>${s.acierto ? '' : '<button class="boton mini" data-p="salvar">La sabía: cuenta como bien</button>'}` : '';
    } else {
      frente = { decir: enBaseHtml, entender: enIdioma, escuchar: '<div class="pregunta"><button type="button" class="boton grande primario" data-p="oir">▶ Escuchar</button></div>' }[s.modo];
      reverso = { decir: enIdioma, entender: enBaseHtml, escuchar: enIdioma + enBaseHtml }[s.modo]
        + (A.notas && f.nota ? `<div class="nota">${esc(f.nota)}</div>` : '');
      botones = s.girada ? botonesAuto : botonGirar;
    }
    return `<div class="practica"><div class="practica-meta">${MODOS[s.modo]} · ${esc(IDIOMA[s.l].nombre)} · quedan ${s.cola.length}</div>
      ${frente}${s.girada && reverso ? `<div class="respuesta">${reverso}</div>` : ''}<div class="botones">${botones}</div>
      <div class="practica-ayuda tenue">${s.modo === 'hablar' ? 'Espacio: hablar · Enter: siguiente' : AUTO.includes(s.modo) ? 'Enter: comprobar / siguiente' : 'Espacio: ver respuesta · 1 otra vez · 2 bien · 3 fácil'}</div></div>`;
  }

  const debidas = (tids, l) => {
    const d = hoy();
    return new Set(tids.flatMap((tid) => (L.contenido[tid]?.items || [])
      .filter((c) => esPracticable(c) && toca(l, c, d)).map((c) => c.id))).size;
  };

  function formulario(p) {
    const temas = L.temas.filter((t) => t.sec !== 'estructuras' && L.contenido[t.id]);
    if (!temas.length) return vacio('Todavía no hay temas con contenido para practicar.');
    const l = IDIOMA[p.get('l')] && p.get('l') !== A.base ? p.get('l') : (A.practica && A.practica !== A.base ? A.practica : A.idiomas[0] || comparables()[0].id);
    const idiomas = comparables().map((i) => `<option value="${i.id}"${i.id === l ? ' selected' : ''}>${esc(i.nombre)}</option>`).join('');
    const modos = Object.entries(MODOS).filter(([k]) => k !== 'hablar' || hayVoz())
      .map(([k, v], n) => `<label class="modo-item${n === 0 ? ' on' : ''}"><input type="radio" name="m" value="${k}"${n === 0 ? ' checked' : ''}><span>${v}</span>${k === 'hablar' ? '<span class="nuevo">micrófono</span>' : ''}</label>`).join('');
    const totalDue = debidas(temas.map((t) => t.id), l);
    const iniciales = new Set(totalDue ? [] : temas.slice(0, 2).map((t) => t.id));
    let marcados = 0;
    const fila = (t) => {
      const n = practicables([t.id], l).length;
      const sab = L.progreso.sabidos(l, L.contenido[t.id].items.map((c) => c.id));
      const due = debidas([t.id], l);
      const chk = due > 0 || iniciales.has(t.id);
      if (chk) marcados++;
      return `<label class="ajuste tema-practica" data-tn="${esc(normalizar(t.titulo))}"><input type="checkbox" name="t" value="${t.id}"${chk ? ' checked' : ''}><span class="tp-titulo">${esc(t.titulo)}</span><span class="tenue">${esc(SECCION[t.sec].nombre)} · ${sab}/${n}${due ? ` · <b>${due} hoy</b>` : ''}</span></label>`;
    };
    /* agrupados por nivel MCER, con su botón para marcar todo el bloque */
    const lista = Object.keys(L.MCER).map((m) => {
      const ts = temas.filter((t) => (t.mcer || 'A1') === m);
      return ts.length ? `<div class="practica-bloque" data-bloque="${m}"><div class="practica-bloque-cab"><b>${esc(L.MCER[m])}</b><button type="button" class="boton mini" data-todos-bloque="${m}">Marcar ${m}</button></div><div class="temas-practica-rejilla">${ts.map(fila).join('')}</div></div>` : '';
    }).join('');
    const txtBoton = marcados ? `Empezar (${marcados} tema${marcados === 1 ? '' : 's'}) →` : 'Elige al menos un tema';
    return `<form class="practica-form" action="">
      <input type="hidden" name="s" value="practicar">
      <div class="practica-cab">
        <label>Idioma que practico <select name="l" data-practica-idioma>${idiomas}</select> <span class="tenue">· desde ${esc(IDIOMA[A.base].nombre)} (base)</span></label>
        <button class="boton primario" type="submit" data-empezar-btn${marcados ? '' : ' disabled'}>${txtBoton}</button>
      </div>
      ${totalDue ? `<p class="repaso-hoy">${totalDue} tarjeta(s) tocan repasar hoy en ${esc(IDIOMA[l].nombre)}. <a href="?s=practicar&l=${l}&t=${L.progreso.pendientes(l).temas.join(',')}&m=decir&rapida=1">Repaso rápido de 10 →</a></p>` : ''}
      <fieldset><legend>Modo</legend><div class="modos-rejilla">${modos}</div></fieldset>
      <fieldset><legend class="temas-leyenda"><span>Temas</span><input type="search" class="practica-filtro" placeholder="Filtrar temas…" aria-label="Filtrar temas"><span class="marca-temas"><button type="button" class="boton mini" data-todos="1">Todos</button><button type="button" class="boton mini" data-todos="0">Ninguno</button></span></legend>${lista}</fieldset>
      <div class="practica-pie"><button class="boton primario" type="submit" data-empezar-btn${marcados ? '' : ' disabled'}>${txtBoton}</button></div>
    </form>`;
  }

  /* Lo que usa la lección del día (leccion.js) */
  L.practicar = {
    MODOS, hayVoz, practicables, guardadas,
    iniciar: (l, modo, items, extra) => iniciar(l, modo, items, items, extra),
    activa: () => !!sesion,
    cerrar: () => { sesion = null; },
    html: () => (sesion ? `<div id="practica">${carta()}</div>` : '')
  };

  L.vistas.practicar = (p) => {
    const tids = p.getAll('t').flatMap((x) => x.split(',')).filter((id) => L.contenido[id]);
    const l = IDIOMA[p.get('l')] && p.get('l') !== A.base ? p.get('l') : null;
    const favoritas = p.get('guardadas') === '1' && l;
    const modo = Object.hasOwn(MODOS, p.get('m')) ? p.get('m') : 'decir';
    if (favoritas && !sesion) {
      const items = guardadas(l);
      if (items.length) iniciar(l, 'decir', items, items);
    } else if (tids.length && l && !sesion) empezar(l, tids, modo, p.get('rapida') === '1', p.get('primero'));
    return migas(esc(SECCION.practicar.nombre))
      + cabeza(SECCION.practicar, favoritas ? 'Practica solo las palabras y frases que has guardado.' : 'Cada día te pregunta lo que toca repasar y unas pocas tarjetas nuevas. En los modos de escribir vale la romanización y no hacen falta las tildes.')
      + (sesion ? `<div id="practica">${carta()}</div>` : favoritas ? vacio('No tienes tarjetas practicables guardadas en este idioma. <a href="?s=mias">Volver a Mis frases</a>.') : formulario(p));
  };

  const hablar = () => {
    const x = sesion?.cola[0];
    if (x) L.voz.decir(IDIOMA[sesion.l].voz, L.forma(x.c, sesion.l).t, { lento: A.lento });
  };

  const pintar = () => {
    const zona = document.getElementById('practica');
    if (zona) { zona.innerHTML = carta(); const inp = zona.querySelector('.escribe-input:not([disabled])'); if (inp) inp.focus(); }
  };

  function terminar(r) {
    responder(r);
    sesion.girada = false;
    sesion.ops = null;
    sesion.acierto = false;
    sesion.voz = null;
    sesion.errorVoz = '';
  }

  /* Modo hablar: escucha por el micrófono y compara con la forma (habla.js) */
  async function escucharRespuesta() {
    const s = sesion;
    if (!s || s.girada || s.escuchando) return;
    const x = s.cola[0];
    const f = L.forma(x.c, s.l);
    s.escuchando = true; s.errorVoz = '';
    pintar();
    try {
      const alternativas = await L.habla.escuchar(IDIOMA[s.l].voz);
      if (sesion !== s || s.cola[0] !== x) return;
      s.voz = L.habla.veredicto(alternativas, f);
      s.acierto = s.voz.nota !== 'mal';
      s.girada = true;
      hablar();
    } catch (e) {
      s.errorVoz = e.message;
    }
    s.escuchando = false;
    pintar();
  }

  function accionTecla(accion) {
    if (!sesion || !document.getElementById('practica')) return;
    if (accion === 'oir') { hablar(); return; }
    if (accion === 'hablar') { escucharRespuesta(); return; }
    if (accion === 'reintentar') { sesion.girada = false; sesion.voz = null; sesion.acierto = false; pintar(); escucharRespuesta(); return; }
    if (accion === 'salvar') {   // «la sabía»: convierte el fallo en acierto antes de pasar
      sesion.acierto = true;
      pintar();
      return;
    }
    if (accion === 'siguiente') {
      if (!sesion.girada) return;
      terminar(sesion.acierto === false && AUTO.includes(sesion.modo) ? 'otra' : 'bien');
      if (sesion.modo === 'dictado' || sesion.modo === 'escuchar') setTimeout(hablar, 150);
      pintar();
      return;
    }
    if (accion === 'girar') { if (sesion.girada) return; sesion.girada = true; hablar(); pintar(); return; }
    if (!sesion.girada) return;
    terminar(accion);
    pintar();
    if (sesion.modo === 'escuchar') hablar();
  }

  /* Modos automáticos: elegir opción o comprobar lo escrito */
  function comprobar(respuesta) {
    const x = sesion?.cola[0];
    if (!x || sesion.girada) return;
    const f = L.forma(x.c, sesion.l);
    sesion.acierto = acepta(respuesta, f);
    sesion.girada = true;
    hablar();
    pintar();
  }

  const actualizarBotonesForm = (form) => {
    if (!form) return;
    const n = form.querySelectorAll('input[name="t"]:checked').length;
    const txt = n ? `Empezar (${n} tema${n === 1 ? '' : 's'}) →` : 'Elige al menos un tema';
    form.querySelectorAll('[data-empezar-btn]').forEach((b) => { b.textContent = txt; b.disabled = !n; });
  };

  document.addEventListener('click', (e) => {
    const bloque = e.target.closest('[data-todos-bloque]');
    if (bloque) {
      const cajas = [...document.querySelectorAll(`[data-bloque="${bloque.dataset.todosBloque}"] input[type="checkbox"]`)];
      const marcar = cajas.some((c) => !c.checked);
      cajas.forEach((c) => { c.checked = marcar; });
      actualizarBotonesForm(bloque.closest('form'));
      return;
    }
    const todos = e.target.closest('[data-todos]');
    if (todos) {
      const on = todos.dataset.todos === '1';
      todos.closest('fieldset').querySelectorAll('input[type="checkbox"]').forEach((c) => { if (!c.closest('[hidden]')) c.checked = on; });
      actualizarBotonesForm(todos.closest('form'));
      return;
    }
    const op = e.target.closest('.opcion-practica');
    if (op && sesion && !sesion.girada) {
      const correcta = sesion.ops.find((o) => o.ok);
      sesion.acierto = normalizar(op.dataset.op) === normalizar(correcta.t);
      sesion.girada = true;
      hablar();
      pintar();
      return;
    }
    const b = e.target.closest('[data-p]');
    if (!b || !sesion) return;
    accionTecla(b.dataset.p);
  });
  document.addEventListener('change', (e) => {
    const form = e.target.closest('.practica-form');
    if (!form) return;
    if ('practicaIdioma' in (e.target.dataset || {})) {
      A.practica = e.target.value;
      guardar();
      L.app.repintar();
      return;
    }
    if (e.target.name === 'm') {
      form.querySelectorAll('.modo-item').forEach((x) => x.classList.toggle('on', x.querySelector('input').checked));
    } else if (e.target.name === 't') {
      actualizarBotonesForm(form);
    }
  });
  document.addEventListener('input', (e) => {
    if (!e.target.classList.contains('practica-filtro')) return;
    const q = normalizar(e.target.value);
    const form = e.target.closest('.practica-form');
    form.querySelectorAll('.tema-practica').forEach((el) => { el.hidden = !!q && !el.dataset.tn.includes(q); });
    form.querySelectorAll('.practica-bloque').forEach((bl) => { bl.hidden = ![...bl.querySelectorAll('.tema-practica')].some((el) => !el.hidden); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.classList.contains('practica-filtro')) e.preventDefault();
  });
  document.addEventListener('submit', (e) => {
    if (!e.target.matches('[data-escribe]')) return;
    e.preventDefault();
    const inp = e.target.querySelector('.escribe-input');
    if (inp && inp.value.trim()) comprobar(inp.value);
  });
  /* Teclado: espacio/enter gira la tarjeta · 1 otra vez · 2 bien · 3 fácil · Enter en modo auto = siguiente */
  document.addEventListener('keydown', (e) => {
    if (!sesion) return;
    if (e.target.closest('select, textarea')) return;
    const enInput = e.target.closest('input, form');
    if (enInput) {
      /* en el input de escribir, Enter lo gestiona el form */
      if (e.key === 'Enter' && sesion.girada) { e.preventDefault(); accionTecla('siguiente'); }
      return;
    }
    if (sesion.modo === 'hablar' && e.key === ' ' && !sesion.girada && document.getElementById('practica')) { e.preventDefault(); accionTecla('hablar'); return; }
    if (AUTO.includes(sesion.modo)) {
      if ((e.key === ' ' || e.key === 'Enter') && sesion.girada) { e.preventDefault(); accionTecla('siguiente'); }
      return;
    }
    const mapa = { ' ': 'girar', Enter: 'girar', 1: 'otra', 2: 'bien', 3: 'facil' };
    const accion = mapa[e.key];
    if (!accion) return;
    e.preventDefault();
    accionTecla(accion);
  });
})();
