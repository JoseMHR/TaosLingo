/* =====================================================================
   TaosLingo — Diálogos y Alfabetos: las vistas de los nuevos tipos.
     ?s=dialogos · ?d=<diálogo>   conversaciones modelo, con modo rol
     ?s=alfabetos · ?a=<alfabeto> signos con audio al pulsar
   Datos: datos/dialogos/*.js y datos/alfabetos/*.js (ver base.js).
   ===================================================================== */
(() => {
  const L = window.LINGO;
  const { A, esc, migas, cabeza, vacio, chip, IDIOMA, SECCION, guardar, repintar } = L.app;
  const vozMini = (lang, texto) => (texto ? `<button class="voz mini" data-l="${lang}" data-t="${esc(texto)}" title="Escuchar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>` : '');
  const nivelTag = (n) => `<span class="nivel n${n}">${L.NIVELES[n] || ''}</span>`;

  /* Idioma en que se escucha/practica el diálogo: el de práctica o el primero visible */
  const idiomaDialogo = (p) => {
    const pedido = p.get('l');
    if (pedido && IDIOMA[pedido] && pedido !== A.base) return pedido;
    return (A.practica && A.practica !== A.base) ? A.practica : (L.app.visibles()[0]?.id || L.app.comparables()[0].id);
  };

  /* ---------- Diálogos: índice ---------- */
  function indiceDialogos() {
    const s = SECCION.dialogos;
    const todos = L.dialogosOrdenados();
    if (!todos.length) return migas(esc(s.nombre)) + cabeza(s) + vacio('Diálogos en preparación.');
    const hayA2 = todos.some(([, d]) => d.mcer === 'A2');
    const lista = todos.filter(([, d]) => L.app.pasaMcer(d));
    const grupos = [...new Set(lista.map(([, d]) => d.grupo || 'De viaje'))];
    const l = L.nivel ? L.nivel.idioma() : null;
    const tarjeta = ([id, d]) => {
      const hecho = l && L.nivel?.dialogoHecho(id, l);
      return `<a class="tarjeta-tema" href="?d=${id}" style="--c:${s.color}">
        ${hecho ? `<span class="tema-anillo" title="Completado en modo rol (${esc(IDIOMA[l].nombre)})">${L.nivel.anillo(1, '✓', { tam: 34, grosor: 3.5, color: 'var(--ok)' })}</span>` : ''}
        <h3>${esc(d.titulo)}</h3><p>${esc(d.resumen)}</p>
        <span class="pie"><span class="pie-tags">${L.app.mcerTag(d)}${nivelTag(d.nivel)}</span><span>${d.turnos.length} turnos${d.duracion ? ' · ' + esc(d.duracion) : ''}</span></span></a>`;
    };
    return migas(esc(s.nombre)) + cabeza(s, 'Conversaciones modelo de la vida real: escúchalas enteras, mira cada turno en tu idioma o practica tu parte con el modo rol.')
      + (hayA2 ? L.app.filtroMcer() : '')
      + grupos.map((g) => `<h2 class="grupo">${esc(g)}</h2><div class="rejilla">${lista.filter(([, d]) => (d.grupo || 'De viaje') === g).map(tarjeta).join('')}</div>`).join('');
  }

  /* ---------- Diálogo: transcripción ---------- */
  function dialogo(id, p) {
    const d = L.dialogos[id];
    if (!d) return vacio('Este diálogo no existe. <a href="?s=dialogos">Ver todos</a>.');
    const s = SECCION.dialogos;
    const l = idiomaDialogo(p);
    const i = IDIOMA[l];
    const rol = p.get('rol') === '1';
    const opciones = L.app.comparables().map((x) => `<option value="${x.id}"${x.id === l ? ' selected' : ''}>${esc(x.nombre)}</option>`).join('');
    const turnos = d.turnos.map((t, n) => {
      const f = L.forma(t, l);
      const fb = L.forma(t, L.base);
      const propio = t.quien === 'A';
      const oculto = propio && rol;   // modo rol: tu parte se tapa para que la digas tú
      const cuerpo = f
        ? `<div class="dia-lengua" lang="${i.voz}">${L.app.tonosT(f.t, f.rom, l)}</div>`
          + (f.rom && A.rom ? `<div class="dia-rom">${L.app.tonosRom(f.rom, l)}</div>` : '')
          + (fb && l !== L.base ? `<div class="dia-base">${esc(fb.t)}</div>` : '')
        : `<div class="dia-base">pendiente en ${esc(i.nombre)}</div><div class="dia-lengua" lang="${L.base}">${esc(fb?.t || '')}</div>`;
      return `<div class="dia-turno ${propio ? 'propio' : 'otro'}">
        ${!propio && t.rol ? `<div class="dia-rol">${esc(t.rol)}</div>` : ''}
        <div class="dia-bocadillo${oculto ? ' tapado' : ''}" data-turno="${n}">
          ${cuerpo}
          ${A.notas && f?.nota ? `<div class="dia-nota">${esc(f.nota)}</div>` : ''}
        </div>
        <div class="dia-botones">${f ? vozMini(i.voz, f.t) : ''}${oculto && f && L.habla?.disponible() ? `<button type="button" class="microfono mini" data-diamic="${n}" title="Dilo en voz alta: si lo dices bien, se destapa">${L.habla.icono}</button>` : ''}</div>
      </div>`;
    }).join('');
    const hermanos = L.dialogosOrdenados();
    const k = hermanos.findIndex(([x]) => x === id);
    const nav = hermanos.length > 1
      ? `<nav class="anterior-siguiente dia-nav">${k > 0 ? `<a href="?d=${hermanos[k - 1][0]}&l=${l}">‹ ${esc(hermanos[k - 1][1].titulo)}</a>` : '<span></span>'}<a href="?s=dialogos">Todos los diálogos</a>${k < hermanos.length - 1 ? `<a href="?d=${hermanos[k + 1][0]}&l=${l}">${esc(hermanos[k + 1][1].titulo)} ›</a>` : '<span></span>'}</nav>`
      : '';
    return migas(`<a href="?s=dialogos">${esc(s.nombre)}</a>`, esc(d.titulo))
      + cabeza({ nombre: d.titulo, color: s.color }, d.resumen)
      + `<div class="barra-tema"><span>${L.app.mcerTag(d)} ${nivelTag(d.nivel)} · ${d.turnos.length} turnos${d.duracion ? ' · ' + esc(d.duracion) : ''}</span>
        <span class="barra-acciones">
          <label class="dia-idioma">Escuchar en <select data-diaidioma aria-label="Idioma del diálogo">${opciones}</select></label>
          <button class="boton mini" data-diatodos title="Escuchar el diálogo entero">▶ Entero</button>
          <button class="boton mini${rol ? ' on' : ''}" data-diarol title="Se tapa tu parte: dilo tú y pulsa para comprobar">${rol ? '◉' : '◎'} Modo rol</button>
        </span></div>
      ${rol ? `<p class="dia-pista">Modo rol: los bocadillos de <b>tu parte</b> están tapados. Dilo en voz alta y pulsa el bocadillo para comprobar${L.habla?.disponible() ? ', o pulsa el micrófono y la app te escucha' : ''}.</p>` : ''}
      <div class="dia-guion" data-dia="${esc(id)}" data-l="${l}">${turnos}</div>
      <div class="dia-fin"></div>${nav}`;
  }

  L.vistas.dialogos = (p) => p.get('d') ? dialogo(p.get('d'), p) : indiceDialogos();

  /* ---------- Alfabetos: índice y tabla ---------- */
  function indiceAlfabetos() {
    const s = SECCION.alfabetos;
    const lista = L.alfabetosOrdenados();
    if (!lista.length) return migas(esc(s.nombre)) + cabeza(s) + vacio('Alfabetos en preparación.');
    const tarjeta = ([id, a]) => {
      const i = IDIOMA[a.idioma];
      const n = (a.secciones || []).reduce((t, x) => t + x.items.length, 0);
      const oidos = L.nivel ? L.nivel.signosOidos(id).size : 0;
      const items0 = a.secciones?.[0]?.items?.slice(0, 5).map((x) => x.t) || [];
      const cortos = items0.every((t) => t.length <= 2);
      const muestra = items0.join(cortos ? '  ' : ' · ');
      return `<a class="tarjeta-tema" href="?a=${id}" style="--c:${i?.color || s.color}">
        ${oidos ? `<span class="tema-anillo" title="${oidos} de ${n} signos escuchados">${L.nivel.anillo(oidos / Math.max(1, n), oidos >= n ? '✓' : `${Math.round((100 * oidos) / n)}`, { tam: 38, grosor: 4, color: i?.color || s.color })}</span>` : ''}
        <h3>${chip(i || { id: '?', color: '#888', nombre: '' })} ${esc(a.titulo)}</h3><p>${esc(a.resumen)}</p>
        <p class="alf-muestra${cortos ? ' cortos' : ''}" lang="${i?.voz || ''}">${esc(muestra)}</p>
        <span class="pie"><span>${n} signos</span>${oidos ? `<span>${oidos}/${n} escuchados</span>` : ''}</span></a>`;
    };
    return migas(esc(s.nombre)) + cabeza(s, 'Los signos uno a uno, con su sonido: pulsa cualquiera para escucharlo. Es la puerta de lectura de cada idioma.')
      + `<div class="rejilla">${lista.map(tarjeta).join('')}</div>`;
  }

  function alfabeto(id) {
    const a = L.alfabetos[id];
    if (!a) return vacio('Este alfabeto no existe. <a href="?s=alfabetos">Ver todos</a>.');
    const s = SECCION.alfabetos;
    const i = IDIOMA[a.idioma];
    const oidos = L.nivel ? L.nivel.signosOidos(id) : new Set();
    const secciones = (a.secciones || []).map((sec) => `<h2 class="grupo">${esc(sec.nombre)} <span class="tenue alf-sec-n">${sec.items.filter((x) => oidos.has(x.t)).length}/${sec.items.length}</span></h2>
      <div class="alf-rejilla">${sec.items.map((x) => {
        const suena = x.ej?.t || x.t;   // si hay palabra de ejemplo, suena la palabra
        return `<button type="button" class="alf-signo${oidos.has(x.t) ? ' oido' : ''}" data-aid="${esc(id)}" data-signo="${esc(x.t)}" data-l="${i.voz}" data-t="${esc(suena)}"${x.nota ? ` title="${esc(x.nota)}"` : ''}>
          <span class="alf-t" lang="${i.voz}">${esc(x.t)}</span>
          ${x.rom ? `<span class="alf-rom">${a.idioma === 'zh' ? L.app.tonosRom(x.rom, 'zh') : esc(x.rom)}</span>` : ''}
          ${x.ej ? `<span class="alf-ej"><span lang="${i.voz}">${esc(x.ej.t)}</span>${x.ej.rom ? ` <i>${esc(x.ej.rom)}</i>` : ''} · ${esc(x.ej.es)}</span>` : ''}
          ${x.nota ? `<span class="alf-nota">${esc(x.nota)}</span>` : ''}
        </button>`;
      }).join('')}</div>`).join('');
    const notas = (a.notas || []).map((n) => `<li>${esc(n)}</li>`).join('');
    const hermanos = L.alfabetosOrdenados();
    const k = hermanos.findIndex(([x]) => x === id);
    const nav = hermanos.length > 1
      ? `<nav class="anterior-siguiente">${k > 0 ? `<a href="?a=${hermanos[k - 1][0]}">‹ ${esc(hermanos[k - 1][1].titulo)}</a>` : '<span></span>'}${L.fichas[a.idioma] ? `<a href="?f=${a.idioma}">Ficha de ${esc(i.nombre)}</a>` : '<span></span>'}${k < hermanos.length - 1 ? `<a href="?a=${hermanos[k + 1][0]}">${esc(hermanos[k + 1][1].titulo)} ›</a>` : '<span></span>'}</nav>`
      : '';
    return migas(`<a href="?s=alfabetos">${esc(s.nombre)}</a>`, esc(a.titulo))
      + cabeza({ nombre: a.titulo, color: i?.color || s.color }, a.resumen)
      + (notas ? `<details class="claves" open><summary>Lo que hay que saber</summary><ul>${notas}</ul></details>` : '')
      + `<div class="barra-tema"><span class="avance-tema" data-alf-avance>${L.nivel ? `${L.nivel.anillo(oidos.size / Math.max(1, a.secciones.reduce((n, x) => n + x.items.length, 0)), '', { tam: 22, grosor: 3.5, color: i.color })}<b>${oidos.size}</b>/${a.secciones.reduce((n, x) => n + x.items.length, 0)} signos escuchados` : ''}</span><span class="barra-acciones">${L.fichas[a.idioma] ? `<a class="boton mini" href="?f=${a.idioma}">Ficha de ${esc(i.nombre)}</a>` : ''}</span></div>`
      + `<p class="tenue alf-pista">Pulsa cada signo para escucharlo${A.lento ? ' (audio lento activado)' : ''}: escuchar una sección entera da +${L.nivel?.PUNTOS.alfabeto || 15} XP.</p>`
      + secciones + nav;
  }

  L.vistas.alfabetos = (p) => p.get('a') ? alfabeto(p.get('a')) : indiceAlfabetos();

  /* ---------- Progreso: racha, objetivo diario, calendario, copia de seguridad ---------- */
  function progreso() {
    const P = L.progreso;
    if (!P) return vacio('El progreso se activa con la sección Practicar.');
    const racha = P.racha();
    const hechasHoy = P.hechasHoy();
    const objetivo = A.objetivo || 10;
    const idiomas = L.app.comparables().filter((i) => P.total(i.id) > 0);
    const todosIds = P.universo();   // solo frases y palabras, sin repetir: lo que se puede aprender practicando
    /* Calendario de 12 semanas: cada casilla un día, más color = más tarjetas */
    const hoyDia = Math.floor(Date.now() / 864e5);
    const act = P.actividad();
    const dias = [];
    for (let d = hoyDia - 83; d <= hoyDia; d++) dias.push(d);
    const max = Math.max(4, ...Object.values(act));
    const calor = dias.map((d) => {
      const n = act[d] || 0;
      const nivel = n === 0 ? '' : n < max * 0.25 ? 'd1' : n < max * 0.5 ? 'd2' : n < max * 0.8 ? 'd3' : 'd4';
      return `<i class="${nivel}" title="${new Date(d * 864e5).toLocaleDateString('es')}: ${n} tarjetas"></i>`;
    }).join('');
    const filas = idiomas.map((i) => {
      const sab = P.sabidos(i.id, todosIds);   // solo cuenta conceptos que existen (no ids antiguos)
      const tot = todosIds.length;
      const pend = P.pendientes(i.id).n;
      return `<tr><th>${chip(i)} ${esc(i.nombre)}</th><td>${sab} sabidas de ${tot}</td><td>${pend ? `${pend} para hoy` : 'al día'}</td><td>${L.app.barra(sab / Math.max(1, tot))}</td></tr>`;
    }).join('');
    return migas('Mi progreso') + cabeza({ nombre: 'Mi progreso', color: SECCION.practicar.color }, 'Lo que has practicado, idioma a idioma. La copia de seguridad guarda tu progreso, tus ajustes y tus favoritos en un texto que puedes pegar en otro dispositivo.')
      + (L.nivel ? L.nivel.panelProgreso() : '')
      + `<div class="progreso-rejilla">
        <div class="progreso-tarjeta"><h3>Racha</h3><div class="progreso-num">${racha}</div><div class="progreso-detalle">día${racha === 1 ? '' : 's'} seguido${racha === 1 ? '' : 's'} practicando</div></div>
        <div class="progreso-tarjeta"><h3>Hoy</h3><div class="progreso-num">${hechasHoy} / ${objetivo}</div><div class="progreso-detalle">tarjetas de tu objetivo diario ${L.app.barra(Math.min(1, hechasHoy / objetivo))}</div>
          <label class="ajuste" style="margin-top:8px">Objetivo: <select data-objetivo>${[5, 10, 20, 30].map((n) => `<option value="${n}"${n === objetivo ? ' selected' : ''}>${n} tarjetas</option>`).join('')}</select></label></div>
        <div class="progreso-tarjeta"><h3>12 semanas</h3><div class="calor">${calor}</div><div class="progreso-detalle">Cada casilla es un día; más brillo, más tarjetas.</div></div>
      </div>`
      + (L.nivel ? L.nivel.logrosHtml() : '')
      + (filas ? `<h2 class="grupo">Por idioma</h2><div class="tabla-caja"><table class="progreso-tabla">${filas}</table></div>` : '<p class="tenue">Todavía no has practicado: empieza en <a href="?s=practicar">Practicar</a> y aquí verás tu avance.</p>')
      + `<h2 class="grupo">Recordatorio diario</h2><div class="exportar-caja">
          <label class="ajuste"><input type="checkbox" data-recordatorio${A.recordatorio ? ' checked' : ''}> Avisarme por la tarde si ese día no he practicado</label>
          <span class="tenue" data-recordatorio-estado>${L.leccion?.recordatorio.posible() ? 'Con la app instalada en Chrome o Edge llega aunque esté cerrada.' : 'Al abrir la app ya verás el aviso de tu racha. Las notificaciones del sistema necesitan la app instalada desde una web (http/https).'}</span>
        </div>`
      + `<h2 class="grupo">Copia de seguridad</h2><div class="exportar-caja">
          <button class="boton mini" data-descargar>Descargar copia</button>
          <button class="boton mini sec" data-exportar>Copiar al portapapeles</button>
          <label class="boton mini sec" style="cursor:pointer">Restaurar<input type="file" accept=".json,application/json" data-importar hidden></label>
          <span class="tenue" data-exportar-estado>El progreso vive solo en este navegador: haz copia de vez en cuando.</span>
        </div>`
      + (() => {
        let reportes = [];
        try { reportes = JSON.parse(localStorage.getItem('lingo.reportes')) || []; } catch { /* sin almacenamiento */ }
        if (!reportes.length) return '';
        return `<h2 class="grupo">Errores que has reportado (${reportes.length})</h2>
          <ul class="reportes-lista">${reportes.map((r) => `<li><a href="?c=${esc(r.id)}">${esc(r.id)}</a> <span class="tenue">${esc(r.fecha)}</span>${r.texto ? ` — ${esc(r.texto)}` : ''}</li>`).join('')}</ul>
          <div class="exportar-caja"><button class="boton mini" data-copiar-reportes>Copiar la lista para enviarla</button><span class="tenue" data-reportes-estado></span></div>`;
      })();
  }
  L.vistas.progreso = () => progreso();

  /* ---------- Mis frases: favoritos y chuleta imprimible ---------- */
  function misFrases() {
    const CONCEPTO = {};
    Object.entries(L.contenido).forEach(([tid, d]) => (d.fuente || d.items || []).forEach((c) => { if (!c.ref) CONCEPTO[c.id] = { c, tid }; }));
    const favs = A.favoritos.filter((id) => CONCEPTO[id]);
    if (!favs.length) {
      return migas('Mis frases') + cabeza({ nombre: 'Mis frases', color: '#f5b342' }, 'Tu lista personal: la chuleta para tu viaje.')
        + vacio('Todavía no has guardado nada. Pulsa la ☆ de cualquier concepto para tenerlo aquí.');
    }
    const items = favs.map((id) => CONCEPTO[id]);
    const visibles = L.app.visibles();
    const filas = items.map(({ c }) => {
      const b = L.app.enBase(c);
      return `<tr><th scope="row"><a href="?c=${c.id}">${L.app.tonosT(b.f.t, b.f.rom, b.i.id)}</a>${c.sentido ? `<div class="sentido">${esc(c.sentido)}</div>` : ''}</th>`
        + visibles.map((i) => {
          const f = L.forma(c, i.id);
          return `<td>${f ? `<span lang="${i.voz}" class="mias-t">${L.app.tonosT(f.t, f.rom, i.id)}</span>${f.rom && A.rom ? ` <span class="rom">${L.app.tonosRom(f.rom, i.id)}</span>` : ''}` : '—'}</td>`;
        }).join('') + '</tr>';
    }).join('');
    const l = L.nivel.idioma();
    const practicar = L.practicar.guardadas(l).length ? `<a class="boton mini" href="?s=practicar&l=${l}&guardadas=1">Practicar estas</a>` : '';
    return migas('Mis frases') + cabeza({ nombre: 'Mis frases', color: '#f5b342' }, `${favs.length} conceptos guardados. Imprime esta página (o guárdala en PDF) y tienes la chuleta de tu viaje en tus idiomas elegidos.`)
      + `<div class="barra-tema"><span>${favs.length} guardados</span><span class="barra-acciones"><button class="boton mini" data-imprimir>Imprimir / PDF</button>${practicar}</span></div>`
      + `<div class="tabla-caja chuleta"><table class="comparativa"><thead><tr><th>${esc(IDIOMA[A.base].nombre)}</th>${visibles.map((i) => `<th>${chip(i)} ${esc(i.nombre)}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table></div>`;
  }
  L.vistas.mias = () => misFrases();


  /* Modo rol con micrófono: dices tu turno y, si se parece lo bastante, se destapa */
  async function escucharTurno(boton) {
    const guion = boton.closest('.dia-guion');
    const d = L.dialogos[guion.dataset.dia];
    const l = guion.dataset.l;
    const n = Number(boton.dataset.diamic);
    const turno = boton.closest('.dia-turno');
    const bocadillo = turno.querySelector('.dia-bocadillo');
    const f = L.forma(d.turnos[n], l);
    turno.querySelector('.dia-oido')?.remove();
    boton.classList.add('escuchando');
    try {
      const v = L.habla.veredicto(await L.habla.escuchar(IDIOMA[l].voz), f);
      const texto = { bien: '✓ ¡Perfecto!', casi: '≈ Casi: se entiende', mal: '✗ Prueba otra vez' }[v.nota];
      bocadillo.insertAdjacentHTML('beforeend', `<div class="dia-oido ${v.nota}">${texto} · he oído «<span lang="${IDIOMA[l].voz}">${esc(v.dicho)}</span>»</div>`);
      if (v.nota !== 'mal') { boton.remove(); bocadillo.click(); }
    } catch (err) {
      bocadillo.insertAdjacentHTML('beforeend', `<div class="dia-oido mal">${esc(err.message)}</div>`);
    }
    boton.classList.remove('escuchando');
  }

  /* ---------- Eventos ---------- */
  document.addEventListener('click', (e) => {
    const signo = e.target.closest('.alf-signo');
    if (signo) {
      L.voz.decir(signo.dataset.l, signo.dataset.t, { lento: A.lento });
      signo.classList.add('sonado');
      setTimeout(() => signo.classList.remove('sonado'), 600);
      document.dispatchEvent(new CustomEvent('lingo:signo', { detail: { aid: signo.dataset.aid, t: signo.dataset.signo, el: signo } }));
      return;
    }
    const mic = e.target.closest('[data-diamic]');
    if (mic) { escucharTurno(mic); return; }
    const tapado = e.target.closest('.dia-bocadillo.tapado');
    if (tapado && !e.target.closest('button')) {
      tapado.classList.add('destapado');
      const guion = tapado.closest('.dia-guion');
      if (guion && !guion.querySelector('.dia-bocadillo.tapado:not(.destapado)')) {
        document.dispatchEvent(new CustomEvent('lingo:dialogo', { detail: { id: guion.dataset.dia, l: guion.dataset.l } }));
      }
      return;
    }
    const todos = e.target.closest('[data-diatodos]');
    if (todos) {
      const guion = document.querySelector('.dia-guion');
      if (!guion) return;
      const d = L.dialogos[guion.dataset.dia];
      const l = guion.dataset.l;
      const i = IDIOMA[l];
      L.voz.parar();
      d.turnos.forEach((t) => { const f = L.forma(t, l); if (f) L.voz.decir(i.voz, f.t, { cola: true, lento: A.lento }); });
      return;
    }
    const rolBtn = e.target.closest('[data-diarol]');
    if (rolBtn) {
      const p = new URLSearchParams(location.search);
      p.set('rol', p.get('rol') === '1' ? '0' : '1');
      location.search = p.toString();
      return;
    }
    if (e.target.closest('[data-imprimir]')) { window.print(); return; }
    if (e.target.closest('[data-descargar]')) {
      const enlace = document.createElement('a');
      enlace.href = URL.createObjectURL(new Blob([L.progreso.exportar()], { type: 'application/json' }));
      enlace.download = `taoslingo-copia-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(enlace);
      enlace.click();
      setTimeout(() => { URL.revokeObjectURL(enlace.href); enlace.remove(); }, 1000);
      const x = document.querySelector('[data-exportar-estado]');
      if (x) x.textContent = 'Copia descargada: guárdala; con «Restaurar» la recuperas aquí o en otro dispositivo.';
      return;
    }
    if (e.target.closest('[data-copiar-reportes]')) {
      let reportes = [];
      try { reportes = JSON.parse(localStorage.getItem('lingo.reportes')) || []; } catch { /* sin almacenamiento */ }
      const texto = reportes.map((r) => `- ${r.id}${r.texto ? `: ${r.texto}` : ''} (${r.fecha})`).join('\n');
      navigator.clipboard?.writeText(texto).then(() => {
        const x = document.querySelector('[data-reportes-estado]');
        if (x) x.textContent = 'Copiada: pégala donde quieras enviarla.';
      });
      return;
    }
    const exp = e.target.closest('[data-exportar]');
    if (exp) {
      const texto = L.progreso.exportar();
      const copiar = async () => {
        try { await navigator.clipboard.writeText(texto); estado('Copiado al portapapeles: guárdalo en un archivo .json o en tus notas.'); }
        catch {
          const area = document.createElement('textarea');
          area.value = texto;
          exp.closest('.exportar-caja').appendChild(area);
          area.select();
          estado('Selecciona y copia el texto (Ctrl/Cmd+C).');
        }
      };
      const estado = (msg) => { const x = document.querySelector('[data-exportar-estado]'); if (x) x.textContent = msg; };
      copiar();
      return;
    }
  });
  document.addEventListener('change', (e) => {
    if ('diaidioma' in (e.target.dataset || {})) {
      const p = new URLSearchParams(location.search);
      p.set('l', e.target.value);
      location.search = p.toString();
      return;
    }
    if ('recordatorio' in (e.target.dataset || {})) {
      const caja = e.target;
      L.leccion.recordatorio.activar(caja.checked).then((msg) => {
        caja.checked = !!A.recordatorio;
        const x = document.querySelector('[data-recordatorio-estado]');
        if (x) x.textContent = msg;
      });
      return;
    }
    if ('objetivo' in (e.target.dataset || {})) {
      A.objetivo = Number(e.target.value) || 10;
      guardar();
      repintar();
      return;
    }
    if ('importar' in (e.target.dataset || {}) && e.target.files?.[0]) {
      const estado = document.querySelector('[data-exportar-estado]');
      e.target.files[0].text().then((texto) => {
        try {
          L.progreso.importar(texto);
          if (estado) estado.textContent = 'Restaurado. Recargando…';
          setTimeout(() => location.reload(), 600);
        } catch (err) {
          if (estado) estado.textContent = 'No se pudo restaurar: ' + err.message;
        }
      });
    }
  });
})();
