/* =====================================================================
   TaosLingo — Niveles y experiencia (XP), por idioma.

   Cómo se gana experiencia (PUNTOS):
     ✓ «Ya lo sé» en un concepto           +10  (quitarlo resta lo mismo)
     Practicar: otra vez +1 · bien +5 · fácil +6, y +10 extra cuando una tarjeta pasa a «aprendida»
     Objetivo diario cumplido               +20 (una vez al día)
     Diálogo completo en modo rol           +25 la primera vez (+5 al repetirlo otro día)
     Escuchar todos los signos de una sección de un alfabeto  +15 (una vez)

   Nivel n ⇔ XP ≥ 25·n·(n−1): 0, 50, 150, 300, 500, 750… (cada nivel cuesta 50 más que el anterior).
   «Aprendido» = caja ≥ 3 en la práctica (practicar.js). «Ya lo sé» lo pone ahí y lo programa
   para un repaso a los 4 días: si fallas, deja de contar (no hay atajos).
   Medidor MCER = % de las frases y palabras de los temas de ese nivel que ya sabes.

   Guarda en localStorage: lingo.xp { idioma: XP } · lingo.xphoy { dia, xp: {} } ·
   lingo.logros { id: dia } · lingo.hitos { dialogos, signos, metas }.
   Escucha: lingo:respuesta (practicar.js), lingo:dialogo y lingo:signo (extras.js).
   ===================================================================== */
(() => {
  const L = window.LINGO;
  const { A, esc, chip, IDIOMA, comparables, visibles } = L.app;
  const hoy = () => Math.floor(Date.now() / 864e5);
  const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento */ } };
  const PR = () => L.progreso;
  const sinMovimiento = () => !A.animacion;

  const PUNTOS = { saber: 10, aprendida: 10, otra: 1, bien: 5, facil: 6, objetivo: 20, dialogo: 25, dialogoOtraVez: 5, alfabeto: 15, leccion: 15 };
  let XP = leer('lingo.xp', null);
  let HOY = leer('lingo.xphoy', { dia: 0, xp: {} });
  const LOGROS = leer('lingo.logros', {});
  const HITOS = { dialogos: {}, signos: {}, metas: [], lecciones: [], ...leer('lingo.hitos', {}) };

  /* ---------- Niveles ---------- */
  const umbral = (n) => 25 * n * (n - 1);
  const nivelDe = (xp) => Math.max(1, Math.floor((1 + Math.sqrt(1 + (4 * xp) / 25)) / 2 + 1e-9));
  const TITULOS = [[1, 'Recién llegado'], [2, 'Curioso'], [3, 'Turista'], [4, 'Mochilero'], [5, 'Viajero'], [7, 'Explorador'],
    [9, 'Conversador'], [12, 'Vecino'], [15, 'Residente'], [19, 'Casi nativo'], [24, 'Políglota']];
  const tituloDe = (n) => TITULOS.filter(([d]) => n >= d).pop()[1];
  const info = (l) => {
    const xp = XP[l] || 0;
    const nivel = nivelDe(xp);
    const desde = umbral(nivel);
    const hasta = umbral(nivel + 1);
    return { l, xp, nivel, titulo: tituloDe(nivel), desde, hasta, pct: (xp - desde) / (hasta - desde), falta: hasta - xp };
  };
  const xpHoy = (l) => (HOY.dia === hoy() ? HOY.xp[l] || 0 : 0);

  /* Idioma que estudias: el de práctica, o el primero que comparas */
  const idioma = () => {
    const c = comparables();
    if (A.practica && A.practica !== A.base && c.some((i) => i.id === A.practica)) return A.practica;
    return visibles()[0]?.id || c[0].id;
  };
  const sabe = (l, id) => PR().caja(l, id) >= 3;

  /* Primera vez con niveles: la experiencia sale de lo que ya habías practicado */
  if (!XP) {
    XP = {};
    L.idiomas.forEach((i) => {
      const es = PR().entradas(i.id);
      const pts = es.reduce((a, [, e]) => a + (e.caja >= 3 ? PUNTOS.saber : 3), 0);
      if (pts) XP[i.id] = pts;
    });
    escribir('lingo.xp', XP);
  }

  /* ---------- Medidor MCER: cuánto del contenido de un nivel sabes ---------- */
  const MCER = ['A1', 'A2'];
  const mcerDe = (t) => t.mcer || 'A1';
  const cobertura = (l, m) => {
    const ids = PR().universo((t) => mcerDe(t) === m);
    return { sab: PR().sabidos(l, ids), tot: ids.length };
  };
  const avanceTema = (tid, l = idioma()) => {
    const ids = [...new Set((L.contenido[tid]?.items || []).filter((c) => !c.tipo || c.tipo === 'frase' || c.tipo === 'palabra').map((c) => c.id))];
    return { sab: PR().sabidos(l, ids), tot: ids.length };
  };

  /* ---------- Piezas visuales ---------- */
  const anillo = (pct, centro, { tam = 54, grosor = 6, color = 'var(--acento-2)', clase = '' } = {}) => {
    const r = (tam - grosor) / 2;
    const c = 2 * Math.PI * r;
    const p = Math.max(0, Math.min(1, pct || 0));
    return `<span class="anillo ${clase}" style="--tam:${tam}px">
      <svg viewBox="0 0 ${tam} ${tam}" aria-hidden="true"><circle class="anillo-fondo" cx="${tam / 2}" cy="${tam / 2}" r="${r}" stroke-width="${grosor}"/>
      <circle class="anillo-valor" cx="${tam / 2}" cy="${tam / 2}" r="${r}" stroke-width="${grosor}" style="stroke:${color}" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - p)).toFixed(2)}" transform="rotate(-90 ${tam / 2} ${tam / 2})"/></svg>
      <span class="anillo-centro">${centro}</span></span>`;
  };
  const botonSaber = (id, l) => {
    const s = sabe(l, id);
    const n = IDIOMA[l].nombre;
    return `<button type="button" class="saber${s ? ' on' : ''}" data-saber="${esc(id)}" data-l="${l}" aria-pressed="${s}"
      title="${s ? `Ya lo sabes en ${esc(n)} · pulsa si se te ha olvidado` : `Ya lo sé en ${esc(n)} (+${PUNTOS.saber} XP)`}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg></button>`;
  };
  const anilloTema = (tid) => {
    const l = idioma();
    const { sab, tot } = avanceTema(tid, l);
    if (!sab || !tot) return '';
    return `<span class="tema-anillo" title="${sab} de ${tot} aprendidas en ${esc(IDIOMA[l].nombre)}">${anillo(sab / tot, sab === tot ? '✓' : `${Math.round((100 * sab) / tot)}`, { tam: 38, grosor: 4, color: IDIOMA[l].color })}</span>`;
  };
  const barraTema = (tid) => {
    const l = idioma();
    const { sab, tot } = avanceTema(tid, l);
    if (!tot) return '';
    return `<span class="avance-tema" data-avance="${esc(tid)}">${anillo(sab / tot, '', { tam: 22, grosor: 3.5, color: IDIOMA[l].color })}<b>${sab}</b>/${tot} en ${esc(IDIOMA[l].nombre)}</span>`;
  };
  /* Píldora de la cabecera: nivel del idioma que estudias */
  const pildora = () => {
    const l = idioma();
    const x = info(l);
    return `<a class="nivel-pildora" href="?s=progreso" data-pildora title="${esc(IDIOMA[l].nombre)} · nivel ${x.nivel} (${x.titulo}) · ${x.xp} XP · faltan ${x.falta} para el ${x.nivel + 1}">
      ${anillo(x.pct, `<b>${x.nivel}</b>`, { tam: 30, grosor: 3.5, color: IDIOMA[l].color })}<span>${l.toUpperCase()} · ${esc(x.titulo)}</span></a>`;
  };

  /* Tarjeta de un idioma: anillo de nivel + medidores MCER */
  const tarjetaIdioma = (l, grande = false) => {
    const i = IDIOMA[l];
    const x = info(l);
    const medidores = MCER.map((m) => {
      const { sab, tot } = cobertura(l, m);
      if (!tot) return '';
      const pct = (100 * sab) / tot;
      const txt = pct === 0 || pct >= 10 ? Math.floor(pct) : pct.toFixed(1).replace('.', ',');
      return `<div class="mcer" title="${m}: ${sab} de ${tot} frases y palabras aprendidas"><span class="mcer-n">${m}</span><span class="mcer-barra"><i style="width:${pct.toFixed(1)}%;background:${i.color}"></i></span><span class="mcer-pct">${txt} %</span></div>`;
    }).join('');
    return `<div class="nivel-tarjeta${grande ? ' grande' : ''}" style="--c:${i.color}">
      ${anillo(x.pct, `<b>${x.nivel}</b><small>nivel</small>`, { tam: grande ? 92 : 70, grosor: grande ? 8 : 7, color: i.color })}
      <div class="nivel-datos">
        <div class="nivel-idioma">${chip(i)} ${esc(i.nombre)}</div>
        <div class="nivel-titulo">${esc(x.titulo)}</div>
        <div class="nivel-xp">${x.xp} XP · faltan <b>${x.falta}</b> para el nivel ${x.nivel + 1}${xpHoy(l) ? ` · <span class="nivel-hoy">+${xpHoy(l)} hoy</span>` : ''}</div>
        ${medidores}
      </div>
    </div>`;
  };
  /* Idiomas que mostrar: los que tienen experiencia, y siempre el que estudias */
  const misIdiomas = () => {
    const l = idioma();
    const con = comparables().filter((i) => (XP[i.id] || 0) > 0 && i.id !== l).sort((a, b) => (XP[b.id] || 0) - (XP[a.id] || 0));
    return [l, ...con.map((i) => i.id)];
  };
  const panelPortada = () => {
    const ls = misIdiomas();
    const l = ls[0];
    const i = IDIOMA[l];
    const x = info(l);
    const otros = ls.slice(1, 4);
    const medidores = MCER.map((m) => {
      const { sab, tot } = cobertura(l, m);
      if (!tot) return '';
      const pct = (100 * sab) / tot;
      const txt = pct === 0 || pct >= 10 ? Math.floor(pct) : pct.toFixed(1).replace('.', ',');
      return `<div class="mcer" title="${m}: ${sab} de ${tot} frases y palabras aprendidas"><span class="mcer-n">${m}</span><span class="mcer-barra"><i style="width:${pct.toFixed(1)}%;background:${i.color}"></i></span><span class="mcer-pct">${txt} %</span></div>`;
    }).join('');
    return `<a class="portada-item nivel-portada" href="?s=progreso" style="--c:${i.color}">
      <div class="pi-cab"><span class="pi-etiqueta">Tu nivel</span>${otros.length
        ? `<span class="pi-otros">${otros.map((o) => `<span class="pi-otro">${o.toUpperCase()} Nv${info(o).nivel}</span>`).join('')}</span>`
        : `<span class="pi-insignia">${x.xp} XP</span>`}</div>
      <div class="nivel-tarjeta compacta">
        ${anillo(x.pct, `<b>${x.nivel}</b><small>nivel</small>`, { tam: 64, grosor: 6, color: i.color })}
        <div class="nivel-datos">
          <div class="nivel-idioma">${chip(i)} ${esc(i.nombre)} · <b class="nivel-rango">${esc(x.titulo)}</b></div>
          <div class="nivel-xp">${x.xp ? `Faltan <b>${x.falta} XP</b> para nivel ${x.nivel + 1}${xpHoy(l) ? ` · <span class="nivel-hoy">+${xpHoy(l)} hoy</span>` : ''}` : 'Marca ✓ en lo que sepas o practica'}</div>
          ${medidores}
        </div>
      </div>
      <span class="pi-accion">Mi progreso e insignias →</span>
    </a>`;
  };

  /* ---------- Insignias ---------- */
  const DEF = [
    { id: 'primera', nombre: 'Primeros pasos', desc: 'Aprende tu primera palabra o frase', glifo: '1', ok: (x) => x.total >= 1 },
    { id: 'diez', nombre: 'Diez de diez', desc: '10 conceptos aprendidos', glifo: '10', ok: (x) => x.total >= 10 },
    { id: 'cien', nombre: 'Centenario', desc: '100 conceptos aprendidos', glifo: '100', ok: (x) => x.total >= 100 },
    { id: 'quinientos', nombre: 'Medio millar', desc: '500 conceptos aprendidos', glifo: '500', ok: (x) => x.total >= 500 },
    { id: 'mil', nombre: 'Mil', desc: '1000 conceptos aprendidos', glifo: '1K', ok: (x) => x.total >= 1000 },
    { id: 'racha3', nombre: 'Constancia', desc: '3 días seguidos practicando', glifo: '3d', ok: (x) => x.racha >= 3 },
    { id: 'racha7', nombre: 'Una semana entera', desc: '7 días seguidos practicando', glifo: '7d', ok: (x) => x.racha >= 7 },
    { id: 'racha30', nombre: 'Un mes sin fallar', desc: '30 días seguidos practicando', glifo: '30d', ok: (x) => x.racha >= 30 },
    { id: 'meta', nombre: 'Meta cumplida', desc: 'Llega a tu objetivo diario', glifo: '◎', ok: (x) => x.metas >= 1 },
    { id: 'meta7', nombre: 'Siete metas', desc: 'Cumple tu objetivo diario 7 días', glifo: '7◎', ok: (x) => x.metas >= 7 },
    { id: 'leccion', nombre: 'Primera lección', desc: 'Completa una lección del día', glifo: 'L1', ok: (x) => x.lecciones >= 1 },
    { id: 'lecciones7', nombre: 'Siete lecciones', desc: 'Completa 7 lecciones del día', glifo: 'L7', ok: (x) => x.lecciones >= 7 },
    { id: 'dialogo', nombre: 'Primera conversación', desc: 'Completa un diálogo en modo rol', glifo: 'A/B', ok: (x) => x.dialogos >= 1 },
    { id: 'dialogos10', nombre: 'Buen conversador', desc: 'Completa 10 diálogos distintos en modo rol', glifo: '10', ok: (x) => x.dialogos >= 10 },
    { id: 'hiragana', nombre: 'Oído para el hiragana', desc: 'Escucha todos los signos del hiragana', glifo: 'あ', ok: (x) => x.alfabetos.has('ja-hiragana') },
    { id: 'katakana', nombre: 'Oído para el katakana', desc: 'Escucha todos los signos del katakana', glifo: 'ア', ok: (x) => x.alfabetos.has('ja-katakana') },
    { id: 'hangul', nombre: 'Oído para el hangul', desc: 'Escucha todos los signos del hangul', glifo: '한', ok: (x) => x.alfabetos.has('ko-hangul') },
    { id: 'pinyin', nombre: 'Los cuatro tonos', desc: 'Escucha toda la tabla del pinyin', glifo: 'ā', ok: (x) => x.alfabetos.has('zh-pinyin') },
    { id: 'tema', nombre: 'Tema redondo', desc: 'Aprende un tema entero en un idioma', glifo: '★', ok: (x) => x.temaCompleto },
    { id: 'kit', nombre: 'Superviviente', desc: 'Todas las frases del kit aprendidas en un idioma', glifo: 'K', ok: (x) => x.kitCompleto },
    { id: 'nivel5', nombre: 'Viajero', desc: 'Llega al nivel 5 en un idioma', glifo: 'Nv5', ok: (x) => x.maxNivel >= 5 },
    { id: 'nivel10', nombre: 'Explorador veterano', desc: 'Llega al nivel 10 en un idioma', glifo: 'Nv10', ok: (x) => x.maxNivel >= 10 },
    { id: 'poliglota', nombre: 'Políglota', desc: 'Nivel 3 en tres idiomas', glifo: '文A', ok: (x) => x.nivel3 >= 3 },
    { id: 'a1', nombre: 'A1 completo', desc: 'Todo el contenido A1 aprendido en un idioma', glifo: 'A1', ok: (x) => x.a1 },
    { id: 'a2', nombre: 'A2 completo', desc: 'Todo el contenido A2 aprendido en un idioma', glifo: 'A2', ok: (x) => x.a2 }
  ];
  const contexto = () => {
    const sabidos = {};
    L.idiomas.forEach((i) => { sabidos[i.id] = new Set(PR().entradas(i.id).filter(([, e]) => e.caja >= 3).map(([id]) => id)); });
    const conAlgo = L.idiomas.filter((i) => sabidos[i.id].size);
    const completo = (ids, l) => ids.length > 0 && ids.every((id) => sabidos[l].has(id));
    const kitIds = [...new Set(L.temas.filter((t) => t.sec === 'frases' && L.contenido[t.id])
      .flatMap((t) => L.contenido[t.id].items.filter((c) => c.nivel === 1).map((c) => c.id)))];
    const temasIds = L.temas.filter((t) => t.sec !== 'estructuras' && L.contenido[t.id])
      .map((t) => [...new Set(L.contenido[t.id].items.map((c) => c.id))]);
    const alfabetos = new Set(Object.entries(L.alfabetos || {}).filter(([aid, a]) => {
      const oidos = new Set(HITOS.signos[aid] || []);
      return (a.secciones || []).every((s) => s.items.every((x) => oidos.has(x.t)));
    }).map(([aid]) => aid));
    const niveles = L.idiomas.map((i) => info(i.id).nivel);
    const mcerCompleto = (m) => conAlgo.some((i) => { const c = cobertura(i.id, m); return c.tot > 0 && c.sab === c.tot; });
    return {
      total: L.idiomas.reduce((a, i) => a + sabidos[i.id].size, 0),
      racha: PR().racha(),
      metas: HITOS.metas.length,
      lecciones: (HITOS.lecciones || []).length,
      dialogos: new Set(Object.keys(HITOS.dialogos).map((k) => k.split('|')[0])).size,
      alfabetos,
      temaCompleto: conAlgo.some((i) => temasIds.some((ids) => completo(ids, i.id))),
      kitCompleto: conAlgo.some((i) => completo(kitIds, i.id)),
      maxNivel: Math.max(...niveles),
      nivel3: niveles.filter((n) => n >= 3).length,
      a1: mcerCompleto('A1'),
      a2: mcerCompleto('A2')
    };
  };
  function revisarLogros(avisar) {
    const x = contexto();
    const nuevos = DEF.filter((d) => !LOGROS[d.id] && d.ok(x));
    nuevos.forEach((d) => { LOGROS[d.id] = hoy(); });
    if (nuevos.length) escribir('lingo.logros', LOGROS);
    if (avisar) nuevos.forEach((d, n) => setTimeout(() => avisoLogro(d), 400 + n * 1600));
  }
  const medalla = (d, ok) => `<span class="medalla${ok ? ' ok' : ''}" aria-hidden="true">${esc(d.glifo)}</span>`;
  const logrosHtml = () => {
    const n = DEF.filter((d) => LOGROS[d.id]).length;
    return `<h2 class="grupo">Insignias <span class="tenue">${n} de ${DEF.length}</span></h2>
      <div class="logros">${DEF.map((d) => {
        const ok = !!LOGROS[d.id];
        return `<div class="logro${ok ? ' ok' : ''}" title="${ok ? `Conseguida el ${new Date(LOGROS[d.id] * 864e5).toLocaleDateString('es')}` : 'Por conseguir'}">${medalla(d, ok)}<b>${esc(d.nombre)}</b><span>${esc(d.desc)}</span></div>`;
      }).join('')}</div>`;
  };
  /* En Mi progreso salen el idioma en estudio, los que tienen XP y los visibles en la cabecera */
  const panelProgreso = () => {
    const base = misIdiomas();
    const extra = visibles().map((i) => i.id).filter((id) => !base.includes(id));
    return `<div class="nivel-rejilla grande">${[...base, ...extra].map((l) => tarjetaIdioma(l, true)).join('')}</div>`;
  };

  /* ---------- Celebraciones ---------- */
  /* «+10 XP» que sube y se desvanece junto a lo que lo provocó */
  function flotar(texto, desde, clase = '') {
    const el = document.createElement('div');
    el.className = `xp-flota ${clase}`;
    el.textContent = texto;
    const r = desde?.getBoundingClientRect?.();
    if (r && r.width) { el.style.left = `${r.left + r.width / 2}px`; el.style.top = `${r.top}px`; } else { el.style.left = '50%'; el.style.top = '70%'; }
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }
  function avisoLogro(d) {
    const el = document.createElement('div');
    el.className = 'logro-aviso';
    el.setAttribute('role', 'status');
    el.innerHTML = `${medalla(d, true)}<div><small>Nueva insignia</small><b>${esc(d.nombre)}</b><span>${esc(d.desc)}</span></div>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('visible'));
    setTimeout(() => { el.classList.remove('visible'); setTimeout(() => el.remove(), 500); }, 3800);
  }
  /* Confeti ligero en un canvas (solo con animación activada) */
  function confeti(lienzo) {
    if (sinMovimiento() || !lienzo) return;
    const ctx = lienzo.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const W = lienzo.clientWidth;
    const H = lienzo.clientHeight;
    lienzo.width = W * dpr; lienzo.height = H * dpr; ctx.scale(dpr, dpr);
    const colores = L.idiomas.map((i) => i.color);
    const ps = Array.from({ length: 180 }, () => ({
      x: W / 2 + (Math.random() - 0.5) * 120, y: H * 0.42, vx: (Math.random() - 0.5) * 22, vy: -Math.random() * 13 - 5,
      r: Math.random() * 6 + 3, g: Math.random() * Math.PI, vg: (Math.random() - 0.5) * 0.3, c: colores[Math.floor(Math.random() * colores.length)]
    }));
    const t0 = performance.now();
    const paso = (t) => {
      const dt = t - t0;
      ctx.clearRect(0, 0, W, H);
      ps.forEach((p) => {
        p.vy += 0.22; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.g += p.vg;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.g); ctx.globalAlpha = Math.max(0, 1 - dt / 2600);
        ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
      });
      if (dt < 2600) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
  function celebrar(l, x) {
    document.querySelector('.subida')?.remove();
    const i = IDIOMA[l];
    const el = document.createElement('div');
    el.className = 'subida';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', `Nivel ${x.nivel} en ${i.nombre}`);
    el.innerHTML = `<canvas class="confeti" aria-hidden="true"></canvas><div class="subida-tarjeta" style="--c:${i.color}">
      ${anillo(1, `<b>${x.nivel}</b><small>nivel</small>`, { tam: 132, grosor: 10, color: i.color, clase: 'subida-anillo' })}
      <h2>¡Nivel ${x.nivel} en ${esc(i.nombre)}!</h2>
      <p class="subida-titulo">Ahora eres <b>${esc(x.titulo)}</b></p>
      <p class="tenue">${x.xp} XP · el nivel ${x.nivel + 1} llega a los ${x.hasta}</p>
      <button type="button" class="boton primario" data-subida-cerrar>¡Seguimos!</button></div>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('visible'));
    confeti(el.querySelector('.confeti'));
    el.querySelector('[data-subida-cerrar]').focus();
  }

  /* ---------- Sumar experiencia ---------- */
  function sumar(l, pts, desde) {
    if (!pts || !IDIOMA[l]) return;
    const antes = info(l).nivel;
    XP[l] = Math.max(0, (XP[l] || 0) + pts);
    escribir('lingo.xp', XP);
    if (HOY.dia !== hoy()) HOY = { dia: hoy(), xp: {} };
    HOY.xp[l] = Math.max(0, (HOY.xp[l] || 0) + pts);
    escribir('lingo.xphoy', HOY);
    if (pts > 0) flotar(`+${pts} XP`, desde);
    const ahora = info(l);
    if (ahora.nivel > antes) setTimeout(() => celebrar(l, ahora), 450);
    revisarLogros(true);
    refrescar();
  }
  /* Repinta solo las piezas de nivel (sin recargar la vista: no se pierde el scroll) */
  function refrescar() {
    document.querySelectorAll('[data-pildora]').forEach((x) => { x.outerHTML = pildora(); });
    document.querySelectorAll('[data-avance]').forEach((x) => { x.outerHTML = barraTema(x.dataset.avance); });
  }

  /* ---------- Eventos ---------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-subida-cerrar]') || e.target.classList?.contains('subida')) {
      const s = document.querySelector('.subida');
      if (s) { s.classList.remove('visible'); setTimeout(() => s.remove(), 300); }
      return;
    }
    const b = e.target.closest('[data-saber]');
    if (!b) return;
    const { saber: id, l } = b.dataset;
    const ya = sabe(l, id);
    PR().marcar(l, id, !ya);
    document.querySelectorAll(`[data-saber="${CSS.escape(id)}"][data-l="${l}"]`).forEach((x) => {
      x.classList.toggle('on', !ya);
      x.setAttribute('aria-pressed', String(!ya));
      x.title = !ya ? `Ya lo sabes en ${IDIOMA[l].nombre} · pulsa si se te ha olvidado` : `Ya lo sé en ${IDIOMA[l].nombre} (+${PUNTOS.saber} XP)`;
    });
    if (!ya) b.classList.add('pop');
    setTimeout(() => b.classList.remove('pop'), 500);
    sumar(l, ya ? -PUNTOS.saber : PUNTOS.saber, b);
    /* con «ocultar lo que ya sé», la tarjeta se va con una transición */
    if (!ya && A.ocultarSabidos && l === idioma()) {
      const art = b.closest('.concepto, tr');
      if (art) { art.classList.add('saliendo'); setTimeout(() => { art.style.display = 'none'; }, 450); }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.querySelector('.subida')) document.querySelector('[data-subida-cerrar]')?.click();
  });
  document.addEventListener('lingo:respuesta', (e) => {
    const { l, r, antes, despues } = e.detail;
    const zona = document.querySelector('.practica .botones') || document.querySelector('.practica');
    let pts = PUNTOS[r] || 0;
    if (antes < 3 && despues >= 3) { pts += PUNTOS.aprendida; setTimeout(() => flotar('¡Aprendida!', zona, 'aprendida'), 250); }
    /* objetivo diario: el bonus llega justo al cumplirlo */
    if (PR().hechasHoy() === (A.objetivo || 10) && !HITOS.metas.includes(hoy())) {
      HITOS.metas.push(hoy());
      escribir('lingo.hitos', HITOS);
      pts += PUNTOS.objetivo;
      setTimeout(() => flotar('¡Objetivo del día!', zona, 'meta'), 600);
    }
    sumar(l, pts, zona);
  });
  document.addEventListener('lingo:dialogo', (e) => {
    const { id, l } = e.detail;
    const k = `${id}|${l}`;
    const primera = !HITOS.dialogos[k];
    if (!primera && HITOS.dialogos[k] === hoy()) return;   // una vez al día
    HITOS.dialogos[k] = hoy();
    escribir('lingo.hitos', HITOS);
    sumar(l, primera ? PUNTOS.dialogo : PUNTOS.dialogoOtraVez, document.querySelector('.dia-fin'));
    flotar(primera ? '¡Diálogo completado!' : '¡Otra vez perfecto!', document.querySelector('.dia-fin'), 'meta');
  });
  document.addEventListener('lingo:signo', (e) => {
    const { aid, t, el } = e.detail;
    const a = L.alfabetos[aid];
    if (!a) return;
    const oidos = new Set(HITOS.signos[aid] || []);
    if (oidos.has(t)) return;
    oidos.add(t);
    HITOS.signos[aid] = [...oidos];
    escribir('lingo.hitos', HITOS);
    const sec = a.secciones.find((s) => s.items.some((x) => x.t === t));
    if (sec && sec.items.every((x) => oidos.has(x.t))) {
      sumar(a.idioma, PUNTOS.alfabeto, el);
      flotar(`«${sec.nombre}» escuchada entera`, el, 'meta');
    }
    actualizarSeccionesAlf(aid);
  });
  /* Marca en la vista de un alfabeto qué signos ya has escuchado y cuánto llevas */
  function actualizarSeccionesAlf(aid) {
    const oidos = new Set(HITOS.signos[aid] || []);
    document.querySelectorAll('.alf-signo').forEach((b) => b.classList.toggle('oido', oidos.has(b.dataset.signo)));
    const a = L.alfabetos[aid];
    const tot = a.secciones.reduce((n, s) => n + s.items.length, 0);
    const cont = document.querySelector('[data-alf-avance]');
    if (cont) cont.innerHTML = `${anillo(oidos.size / tot, '', { tam: 22, grosor: 3.5, color: IDIOMA[a.idioma].color })}<b>${oidos.size}</b>/${tot} signos escuchados`;
  }

  /* Lección del día completada: una vez al día */
  function completarLeccion(l, desde) {
    if (HITOS.lecciones.includes(hoy())) return false;
    HITOS.lecciones.push(hoy());
    escribir('lingo.hitos', HITOS);
    flotar('¡Lección completada!', desde, 'meta');
    sumar(l, PUNTOS.leccion, desde);
    return true;
  }

  revisarLogros(false);

  L.nivel = {
    PUNTOS, info, idioma, sabe, anillo, botonSaber, anilloTema, barraTema, pildora, panelPortada, panelProgreso,
    logrosHtml, cobertura, avanceTema, sumar, actualizarSeccionesAlf, xpHoy,
    signosOidos: (aid) => new Set(HITOS.signos[aid] || []),
    dialogoHecho: (id, l) => !!HITOS.dialogos[`${id}|${l}`],
    leccionHecha: () => HITOS.lecciones.includes(hoy()),
    completarLeccion
  };
})();
