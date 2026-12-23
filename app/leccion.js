/* =====================================================================
   TaosLingo — Lección del día (?s=leccion): un solo botón, unos minutos.
     1. Aprende   4 conceptos nuevos, siguiendo la ruta (A1 y luego A2)
     2. Practica  esos 4 + hasta 6 repasos pendientes (modo «elige»)
     3. Conversa  un diálogo en modo rol que aún no hayas hecho
   Todo en el idioma que estudias (L.nivel.idioma()). El plan del día se
   guarda en lingo.leccion { dia, l, nuevas, repaso, dialogo, paso } para
   que sea el mismo si sales y vuelves. Completarla da +15 XP (nivel.js).
   ===================================================================== */
(() => {
  const L = window.LINGO;
  const { A, esc, migas, cabeza, IDIOMA, TEMA, guardar, repintar } = L.app;
  const hoy = () => Math.floor(Date.now() / 864e5);
  const leer = () => { try { return JSON.parse(localStorage.getItem('lingo.leccion')) || null; } catch { return null; } };
  const escribir = (v) => { try { localStorage.setItem('lingo.leccion', JSON.stringify(v)); } catch { /* sin almacenamiento */ } };
  const NUEVAS = 4;
  const REPASO = 6;
  const COLOR = '#ff8fd0';

  /* Índice id → { c, tid } (el tema dueño) */
  const CONCEPTO = {};
  Object.entries(L.contenido).forEach(([tid, d]) => (d.fuente || d.items).forEach((c) => { if (!c.ref) CONCEPTO[c.id] = { c, tid }; }));
  const practicable = (c) => !c.tipo || c.tipo === 'frase' || c.tipo === 'palabra';

  /* Temas en el orden de la ruta (los que no están en la ruta, al final) */
  const ordenRuta = () => {
    const vistos = new Set();
    L.ruta.forEach((e) => e.objetivos.forEach((o) => o.temas.forEach((t) => vistos.add(t))));
    L.temas.forEach((t) => vistos.add(t.id));
    return [...vistos].filter((t) => TEMA[t] && TEMA[t].sec !== 'estructuras' && L.contenido[t]);
  };

  /* Plan del día: se calcula una vez y se guarda */
  function plan() {
    const l = L.nivel.idioma();
    const g = leer();
    if (g && g.dia === hoy() && g.l === l) return g;
    const entradas = L.progreso.entradas(l);
    const vistos = new Set(entradas.map(([id]) => id));   // ya practicados o marcados: no son nuevos
    const tocan = new Set(entradas.filter(([, e]) => e.prox <= hoy()).map(([id]) => id));
    const nuevas = [];
    for (const tid of ordenRuta()) {
      for (const nivel of [1, 2, 3]) {
        L.contenido[tid].items.filter((c) => c.nivel === nivel && practicable(c) && L.forma(c, l) && !vistos.has(c.id) && !nuevas.includes(c.id))
          .forEach((c) => { if (nuevas.length < NUEVAS) nuevas.push(c.id); });
        if (nuevas.length >= NUEVAS) break;
      }
      if (nuevas.length >= NUEVAS) break;
    }
    const repaso = [...tocan].filter((id) => CONCEPTO[id] && practicable(CONCEPTO[id].c) && !nuevas.includes(id)).slice(0, REPASO);
    const dialogos = Object.entries(L.dialogos).filter(([, d]) => d.turnos.every((t) => L.forma(t, l)))
      .sort(([, a], [, b]) => (a.mcer || 'A1').localeCompare(b.mcer || 'A1') || a.nivel - b.nivel);
    const dialogo = (dialogos.find(([id]) => !L.nivel.dialogoHecho(id, l)) || dialogos[0] || [null])[0];
    const nuevo = { dia: hoy(), l, nuevas, repaso, dialogo, paso: 1 };
    escribir(nuevo);
    return nuevo;
  }
  const avanzar = (paso) => { const g = plan(); g.paso = paso; escribir(g); };

  /* Pasos visibles arriba */
  const pasos = (actual) => `<ol class="leccion-pasos">${['Aprende', 'Practica', 'Conversa'].map((n, k) => {
    const estado = actual > k + 1 ? 'hecho' : actual === k + 1 ? 'actual' : '';
    return `<li class="${estado}"><span class="leccion-n">${actual > k + 1 ? '✓' : k + 1}</span>${n}</li>`;
  }).join('')}</ol>`;

  /* Las tarjetas se muestran solo en la base y el idioma que estudias */
  const conFoco = (l, fn) => {
    const antes = { foco: A.foco, practica: A.practica, idiomas: A.idiomas };
    A.foco = true; A.practica = l; if (!A.idiomas.includes(l)) A.idiomas = [...A.idiomas, l];
    try { return fn(); } finally { Object.assign(A, antes); }
  };

  function vista() {
    const g = plan();
    const l = g.l;
    const i = IDIOMA[l];
    const cab = migas('Lección del día') + cabeza({ nombre: 'Lección del día', color: COLOR },
      `Unos minutos al día en ${i.nombre}: 4 cosas nuevas siguiendo la ruta, tus repasos pendientes y una conversación. Completarla suma +${L.nivel.PUNTOS.leccion} XP.`);
    if (L.nivel.leccionHecha() || g.paso === 4) {
      const racha = L.progreso.racha() || 1;
      return cab + pasos(4) + `<div class="leccion-fin"><div class="leccion-sello">✓</div><h2>¡Lección de hoy completada!</h2>
        <p>Llevas <b>${racha} día${racha === 1 ? '' : 's'}</b> seguidos. Mañana te espera la siguiente.</p>
        <div class="leccion-acciones"><a class="boton" href="?s=practicar&l=${l}&t=${L.progreso.pendientes(l).temas.join(',') || g.repaso.map((id) => CONCEPTO[id]?.tid).filter(Boolean).join(',')}&m=decir">Repasar más</a><a class="boton sec" href="?s=progreso">Ver mi progreso</a></div></div>`;
    }
    if (!g.nuevas.length && !g.repaso.length) {
      return cab + `<p class="vacio">¡Has visto todo el contenido en ${esc(i.nombre)}! Repasa en Practicar o elige otro idioma en Opciones.</p>`;
    }
    if (g.paso === 1) {
      const items = g.nuevas.map((id) => CONCEPTO[id]).filter(Boolean);
      const tema = items[0] ? TEMA[items[0].tid] : null;
      return cab + pasos(1)
        + `<p class="leccion-intro">Hoy: <b>${items.length} ${items.length === 1 ? 'cosa nueva' : 'cosas nuevas'}</b>${tema ? ` de «${esc(tema.titulo)}»` : ''}. Léelas, escúchalas (▶) y, si ya las sabías, márcalas con ✓.</p>`
        + conFoco(l, () => L.app.lista(items))
        + `<div class="leccion-acciones"><button class="boton primario grande" data-leccion="2">Las he visto: ¡a practicar! →</button></div>`;
    }
    if (g.paso === 2) {
      if (!L.practicar.activa()) {
        const ids = [...g.repaso, ...g.nuevas];
        const items = ids.map((id) => CONCEPTO[id]).filter((x) => x && L.forma(x.c, l));
        L.practicar.iniciar(l, items.length >= 4 ? 'elegir' : 'decir', items, {
          alTerminar: (s) => `<div class="practica fin"><h2>¡Práctica hecha!</h2><p>${s.hechas} tarjetas${s.fallos ? ` · ${s.fallos} repetidas` : ''}.</p>
            <button class="boton primario grande" data-leccion="3">Último paso: conversar →</button></div>`
        });
      }
      return cab + pasos(2) + `<p class="leccion-intro">${g.repaso.length ? `${g.repaso.length} repasos pendientes y ` : ''}las ${g.nuevas.length} nuevas. Elige la respuesta correcta.</p>` + L.practicar.html();
    }
    const d = L.dialogos[g.dialogo];
    return cab + pasos(3)
      + (d ? `<div class="leccion-dialogo"><span class="leccion-dia-marca">A/B</span><div><h3>${esc(d.titulo)}</h3><p>${esc(d.resumen)}</p>
          <p class="tenue">Modo rol: los bocadillos de tu parte salen tapados; dilos en voz alta y destápalos. Al completar el diálogo, la lección queda hecha.</p></div>
          <a class="boton primario" href="?d=${g.dialogo}&rol=1&l=${l}&leccion=1">Empezar el diálogo →</a></div>` : '')
      + `<div class="leccion-acciones"><button class="boton sec" data-leccion="fin">${d ? 'Hoy me salto el diálogo: terminar' : 'Terminar la lección'}</button></div>`;
  }
  L.vistas.leccion = vista;

  /* Botones de la lección */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-leccion]');
    if (!b) return;
    const paso = b.dataset.leccion;
    if (paso === 'fin') { const g = plan(); L.nivel.completarLeccion(g.l, b); avanzar(4); setTimeout(repintar, 700); return; }
    L.practicar.cerrar();
    avanzar(Number(paso));
    repintar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  /* El diálogo de la lección, completado en modo rol, cierra la lección */
  document.addEventListener('lingo:dialogo', (e) => {
    const g = leer();
    const p = new URLSearchParams(location.search);
    if (!g || g.dia !== hoy() || g.paso !== 3 || p.get('leccion') !== '1' || p.get('d') !== g.dialogo
      || e.detail.id !== g.dialogo || e.detail.l !== g.l) return;
    L.nivel.completarLeccion(g.l, document.querySelector('.dia-fin'));
    avanzar(4);
    const fin = document.querySelector('.dia-fin');
    if (fin) fin.insertAdjacentHTML('afterend', '<p class="leccion-aviso">✓ Lección del día completada. <a href="?s=leccion">Ver resumen</a></p>');
  });

  /* Recordatorio del sistema (sw.js): la página deja su estado en la caché para el service worker */
  const RECORDATORIO = {
    posible: () => location.protocol.startsWith('http') && 'serviceWorker' in navigator && 'Notification' in window,
    async guardarEstado() {
      if (!this.posible() || !window.caches) return;
      const act = L.progreso.actividad();
      const dias = Object.keys(act).map(Number).filter((d) => act[d] > 0);
      const estado = { ultimoDia: dias.length ? Math.max(...dias) : 0, racha: L.progreso.racha(), activo: !!A.recordatorio };
      try { await (await caches.open('taoslingo-estado')).put('./estado', new Response(JSON.stringify(estado))); } catch { /* sin caché */ }
    },
    async activar(si) {
      if (!this.posible()) return 'Las notificaciones necesitan la app instalada (abierta desde http/https, no con doble clic en el fichero).';
      if (si) {
        if (await Notification.requestPermission() !== 'granted') return 'Sin permiso para notificaciones: actívalo en los ajustes del navegador.';
        const reg = await navigator.serviceWorker.ready;
        if (!('periodicSync' in reg)) { A.recordatorio = false; return 'Este navegador no permite avisos con la app cerrada (sí Chrome y Edge con la app instalada). Verás el aviso al abrirla.'; }
        try { await reg.periodicSync.register('racha', { minInterval: 12 * 3600 * 1000 }); } catch { return 'Instala la app (menú del navegador → Instalar) para recibir el aviso diario.'; }
      } else {
        try { (await navigator.serviceWorker.ready).periodicSync?.unregister('racha'); } catch { /* nada que quitar */ }
      }
      A.recordatorio = si;
      guardar();
      await this.guardarEstado();
      return si ? 'Hecho: si un día no practicas, te avisará por la tarde.' : 'Recordatorio desactivado.';
    }
  };
  RECORDATORIO.guardarEstado();
  document.addEventListener('lingo:respuesta', () => RECORDATORIO.guardarEstado());

  /* Tarjeta resumen para la fila de 3 columnas de la portada */
  L.leccion = {
    recordatorio: RECORDATORIO,
    tarjetaPortada() {
      const l = L.nivel.idioma();
      const i = IDIOMA[l];
      const hecha = L.nivel.leccionHecha();
      const racha = L.progreso.racha();
      const pend = L.progreso.pendientes(l).n;
      const viva = !hecha && racha > 0 && L.progreso.hechasHoy() === 0;
      const insignia = hecha
        ? '<span class="pi-insignia ok">✓ Hecha hoy</span>'
        : racha
          ? `<span class="pi-insignia aviso">${racha}d de racha</span>`
          : `<span class="pi-insignia">+${L.nivel.PUNTOS.leccion} XP</span>`;
      const titulo = hecha
        ? '¡Lección completada!'
        : viva
          ? `Mantén tu racha en ${esc(i.nombre)}`
          : `Sesión rápida en ${esc(i.nombre)}`;
      const desc = hecha
        ? `${racha ? `Llevas <b>${racha} día${racha === 1 ? '' : 's'}</b> seguidos.` : 'Puntos sumados hoy.'} ${pend ? `Quedan ${pend} tarjeta${pend === 1 ? '' : 's'} por repasar.` : 'Mañana tendrás 4 cosas nuevas.'}`
        : `4 conceptos nuevos de la ruta${pend ? `, ${Math.min(6, pend)} repasos` : ''} y un diálogo corto en unos minutos.`;
      const accion = hecha ? 'Ver resumen →' : 'Empezar lección →';
      return `<a class="portada-item leccion-dia${hecha ? ' hecha' : viva ? ' racha-viva' : ''}" href="?s=leccion" style="--c:#ff8fd0">
        <div class="pi-cab"><span class="pi-etiqueta">Lección del día</span>${insignia}</div>
        <strong class="pi-titulo">${titulo}</strong>
        <p class="pi-desc">${desc}</p>
        <span class="pi-accion">${accion}</span>
      </a>`;
    }
  };
})();
