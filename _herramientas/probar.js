/* =====================================================================
   TaosLingo — pruebas de navegador de la web real (Chrome sin ventana).
   Recorre las pantallas en escritorio y móvil, comprueba que no haya
   errores de JS y que lo importante funcione (clics, guardado, práctica…).

     node _herramientas/probar.js                 con file:// (doble clic, sin servidor)
     node _herramientas/probar.js http://localhost:8642   con servidor (incluye el service worker)
     node _herramientas/probar.js --todos         además abre los ~100 temas uno a uno
     node _herramientas/probar.js --capturas      guarda capturas en /tmp/taoslingo-capturas/

   Termina con «PRUEBAS: OK» o con la lista de fallos (código de salida 1).
   ===================================================================== */
const fs = require('fs');
const path = require('path');
const { abrir } = require('./navegador');

const RAIZ = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const BASE = (args.find((a) => /^https?:|^file:/.test(a)) || `file://${RAIZ}/`).replace(/\/?$/, '/');
const TODOS = args.includes('--todos');
const CAPTURAS = args.includes('--capturas') ? '/tmp/taoslingo-capturas' : null;
if (CAPTURAS) fs.mkdirSync(CAPTURAS, { recursive: true });

const fallos = [];
let pasadas = 0;
const comprobar = (nombre, ok, detalle = '') => {
  if (ok) pasadas++; else fallos.push(`${nombre}${detalle ? ': ' + detalle : ''}`);
};
const url = (q = '') => `${BASE}index.html${q}`;
/* Ajustes de un usuario que ya pasó la bienvenida */
const USUARIO = { bienvenida: true, base: 'es', idiomas: ['en', 'fr', 'ja'], practica: 'en', animacion: false };
const preparar = async (p, ajustes = USUARIO, extra = '') => {
  await p.ir(url());
  await p.eval(`localStorage.clear(); localStorage.setItem('lingo.ajustes', ${JSON.stringify(JSON.stringify(ajustes))}); ${extra}`);
};
const contar = (p, sel) => p.eval(`return document.querySelectorAll(${JSON.stringify(sel)}).length`);
const texto = (p, sel) => p.eval(`return document.querySelector(${JSON.stringify(sel)})?.textContent.trim() || ''`);

/* Rendimiento: todo el contenido se carga al abrir. Si la portada tarda más de LIMITE ms
   (móvil simulado con CPU 6 veces más lenta), es hora de cargar los temas bajo demanda. */
async function rendimiento(p) {
  const LIMITE = 900;
  await p.cdp('Emulation.setCPUThrottlingRate', { rate: 6 });
  const ts = [];
  for (let k = 0; k < 3; k++) {
    await p.ir(url(), { margen: 200 });
    ts.push(await p.eval(`return Math.round(performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd)`));
  }
  await p.cdp('Emulation.setCPUThrottlingRate', { rate: 1 });
  const mejor = Math.min(...ts);
  console.log(`  carga en móvil lento: ${ts.join(' / ')} ms (límite ${LIMITE})`);
  comprobar('rendimiento: la portada carga a tiempo en un móvil lento', mejor < LIMITE, `${mejor} ms`);
}

async function manifiesto(p) {
  await p.ir(url());
  const local = BASE.startsWith('file:');
  const href = await p.eval(`return document.querySelector('link[rel="manifest"]')?.href || ''`);
  if (local) {
    comprobar('file:// no intenta cargar el manifiesto', !href, href);
    comprobar('file:// abre sin errores de consola del navegador', p.erroresNavegador.length === 0, p.erroresNavegador.map((e) => e.text).join(' | '));
  } else {
    comprobar('HTTP conserva el manifiesto de TaosLingo', !!href && await p.eval(`const r = await fetch(${JSON.stringify(href)}); return r.ok && (await r.json()).name === 'TaosLingo'`), href);
  }
}

async function seo(p) {
  const local = BASE.startsWith('file:');
  const meta = (n) => p.eval(`return document.head.querySelector('meta[name="${n}"]')?.content || ''`);
  const canon = () => p.eval(`return document.head.querySelector('link[rel="canonical"]')?.href || ''`);
  await p.ir(url('?t=saludos'));
  comprobar('SEO: título propio en cada tema', (await p.eval('return document.title')).startsWith('Saludos y despedidas en 8 idiomas'));
  comprobar('SEO: descripción propia en cada tema', (await meta('description')).includes('Hola, buenos días'));
  comprobar('SEO: los temas se indexan', (await meta('robots')).startsWith('index'));
  if (!local) comprobar('SEO: URL canónica del tema', await canon() === 'https://josemhr.github.io/TaosLingo/?t=saludos', await canon());
  await p.ir(url('?d=en-el-taxi&l=ja&rol=1'));
  if (!local) comprobar('SEO: la canónica quita los ajustes de la URL', await canon() === 'https://josemhr.github.io/TaosLingo/?d=en-el-taxi', await canon());
  await p.ir(url('?s=progreso'));
  comprobar('SEO: las pantallas personales no se indexan', (await meta('robots')).startsWith('noindex') && !(await canon()));
  if (local) comprobar('SEO: sin URL canónica con file://', !(await canon()));
}

async function pantallas(p, tam) {
  const rutas = [
    ['portada', '', '.saludo-caja'],
    ['kit', '?s=kit', '.kit-grupo'],
    ['frases', '?s=frases', '.tarjeta-tema'],
    ['vocabulario', '?s=vocabulario', '.tarjeta-tema'],
    ['estructuras', '?s=estructuras', '.tarjeta-tema'],
    ['tema saludos', '?t=saludos', '.concepto'],
    ['tema verbos-3', '?t=verbos-3', '.concepto'],
    ['concepto hola', '?c=hola', '.concepto'],
    ['ficha ja', '?f=ja', '.bloque'],
    ['idiomas', '?s=idiomas', '.tarjeta-idioma'],
    ['diálogos', '?s=dialogos', '.tarjeta-tema'],
    ['diálogo', '?d=en-la-cafeteria', '.dia-turno'],
    ['alfabetos', '?s=alfabetos', '.tarjeta-tema'],
    ['alfabeto hangul', '?a=ko-hangul', '.alf-signo'],
    ['practicar', '?s=practicar', '.practica-form'],
    ['progreso', '?s=progreso', '.progreso-rejilla'],
    ['mis frases', '?s=mias', '.vacio, .chuleta'],
    ['ruta', '?s=ruta', '.objetivo'],
    ['buscar', '?q=gracias', '.concepto']
  ];
  for (const [nombre, q, sel] of rutas) {
    const antes = p.errores.length;
    await p.ir(url(q));
    const n = await contar(p, sel);
    comprobar(`[${tam}] ${nombre} muestra ${sel}`, n > 0, `0 elementos en ${q || 'portada'}`);
    comprobar(`[${tam}] ${nombre} sin errores JS`, p.errores.length === antes, p.errores.slice(antes).join(' | '));
    const ancho = await p.eval('return document.documentElement.scrollWidth - window.innerWidth');
    comprobar(`[${tam}] ${nombre} sin desbordar en horizontal`, ancho <= 1, `${ancho}px de más`);
    if (CAPTURAS) await p.captura(`${CAPTURAS}/${tam}-${nombre.replace(/\W+/g, '-')}.png`);
  }
}

async function comportamiento(p) {
  /* Bienvenida: primera visita, multiselección */
  await p.ir(url());
  await p.eval('localStorage.clear()');
  await p.ir(url());
  comprobar('bienvenida en la primera visita', await contar(p, '.bienvenida') === 1);
  comprobar('bienvenida: 8 idiomas para elegir', await contar(p, '.bienvenida-idiomas input') === 8);
  await p.eval(`document.querySelectorAll('.bienvenida-idiomas input').forEach((x) => { x.checked = ['fr', 'ko'].includes(x.value); });`);
  await p.eval(`document.querySelector('[data-bienvenida]').requestSubmit()`);
  await p.esperar(400);
  const aj = await p.eval(`return JSON.parse(localStorage.getItem('lingo.ajustes'))`);
  comprobar('bienvenida guarda varios idiomas', JSON.stringify(aj.idiomas) === '["fr","ko"]', JSON.stringify(aj.idiomas));
  comprobar('bienvenida desaparece', await contar(p, '.bienvenida') === 0);

  /* Refs: un concepto enlazado sale en los dos temas, pero cuenta una vez */
  await preparar(p);
  await p.ir(url('?t=mercado'));
  comprobar('ref visible en el tema que la enlaza', await p.eval(`return !!document.querySelector('[data-fav="me-lo-llevo"]')`));
  await p.ir(url('?c=me-lo-llevo'));
  comprobar('concepto enlazado: migas con su tema dueño', (await texto(p, '.migas')).includes('Compras'), await texto(p, '.migas'));
  await p.ir(url('?s=kit'));
  const repes = await p.eval(`const ids = [...document.querySelectorAll('[data-fav]')].map((b) => b.dataset.fav); return ids.length - new Set(ids).size;`);
  comprobar('kit sin frases repetidas', repes === 0, `${repes} repetidas`);

  /* Práctica: modo elegir, acierto, progreso y actividad */
  await p.ir(url('?s=practicar&l=en&t=mercado,compras&m=elegir'));
  const quedan = await texto(p, '.practica-meta');
  const ids = await p.eval(`return document.querySelectorAll('.opcion-practica').length`);
  comprobar('práctica elegir: 4 opciones', ids === 4, String(ids));
  const n1 = Number((quedan.match(/quedan (\d+)/) || [])[1]);
  comprobar('práctica sin repetidos entre temas enlazados', n1 > 0 && n1 <= 30, quedan);
  await p.eval(`const ok = [...document.querySelectorAll('.opcion-practica')]; ok[0].click();`);
  await p.esperar(300);
  comprobar('práctica elegir: corrige', await contar(p, '.opcion-practica.acierto') === 1);
  await p.clic('[data-p="siguiente"]');
  const act = await p.eval(`return Object.values(JSON.parse(localStorage.getItem('lingo.actividad') || '{}')).reduce((a, n) => a + n, 0)`);
  comprobar('práctica registra la actividad del día', act === 1, String(act));

  /* Mi progreso: denominador = conceptos practicables */
  await p.ir(url('?s=progreso'));
  const fila = await texto(p, '.progreso-tabla td');
  const tot = Number((fila.match(/de (\d+)/) || [])[1]);
  const universo = await p.eval('return LINGO.progreso.universo().length');
  comprobar('Mi progreso: el total son los conceptos practicables', tot === universo && tot > 1000, `${fila} vs ${universo}`);

  /* Niveles MCER: filtro en las secciones, ruta con A1 y A2, kit solo A1 */
  await p.ir(url('?s=frases'));
  await p.clic('[data-mcer="A2"]');
  comprobar('filtro A2: solo temas A2', await contar(p, '.tarjeta-tema .mcer-tag.m-a1') === 0 && await contar(p, '.tarjeta-tema .mcer-tag.m-a2') > 0);
  await p.clic('[data-mcer="todo"]');
  comprobar('filtro Todo: A1 y A2', await contar(p, '.tarjeta-tema .mcer-tag.m-a1') > 0 && await contar(p, '.tarjeta-tema .mcer-tag.m-a2') > 0);
  await p.ir(url('?s=ruta'));
  comprobar('ruta con cabeceras A1 y A2', await contar(p, '.ruta-nivel') === 2);

  /* Buscador: también temas, diálogos y alfabetos */
  await p.ir(url('?q=taxi'));
  comprobar('buscar «taxi» encuentra el diálogo', await p.eval(`return !!document.querySelector('.busca-otros a[href="?d=en-el-taxi"]')`));
  await p.ir(url('?q=' + encodeURIComponent('あ')));
  comprobar('buscar «あ» encuentra el signo del hiragana', await p.eval(`return !!document.querySelector('.busca-otros a[href="?a=ja-hiragana"]')`));

  /* Favoritos */
  await p.ir(url('?t=saludos'));
  await p.clic('[data-fav="hola"]');
  await p.ir(url('?s=mias'));
  comprobar('favorito aparece en Mis frases', await contar(p, '.chuleta tbody tr') === 1);
  const guardadas = await p.eval(`return document.querySelector('.barra-acciones a[href*="s=practicar"]').search`);
  await p.ir(url(guardadas));
  comprobar('Mis frases: practica solo los conceptos guardados', (await texto(p, '.practica-meta')).endsWith('quedan 1') && (await texto(p, '.pregunta')).includes('Hola'));

  comprobar('texto: ignora puntuación china sin confundir kana', await p.eval(`return LINGO.app.normalizar('你好吗？') === LINGO.app.normalizar('你好吗') && LINGO.app.normalizar('は') !== LINGO.app.normalizar('ば')`));
  comprobar('micrófono: distingue kana con dakuten', await p.eval(`return LINGO.habla.parecido('は', 'ば') === 0`));

  return true;
}

/* Niveles y experiencia: ✓ Ya lo sé, XP, subida de nivel, insignias, avance de tema, alfabetos */
async function niveles(p) {
  await preparar(p, { ...USUARIO, practica: 'en' });
  await p.ir(url('?t=saludos'));
  const xp0 = await p.eval(`return LINGO.nivel.info('en').xp`);
  comprobar('niveles: empieza en 0 XP', xp0 === 0, String(xp0));
  comprobar('niveles: botón ✓ en cada fila de idioma', await contar(p, '.concepto .saber') >= 3 * 15);
  await p.clic('.saber[data-saber="hola"][data-l="en"]');
  comprobar('niveles: ✓ marca como sabido', await p.eval(`return LINGO.nivel.sabe('en', 'hola')`));
  comprobar('niveles: ✓ suma 10 XP', await p.eval(`return LINGO.nivel.info('en').xp`) === 10);
  comprobar('niveles: aparece «+10 XP»', await contar(p, '.xp-flota') >= 1);
  comprobar('niveles: la barra del tema cuenta 1 aprendida', (await texto(p, '[data-avance]')).startsWith('1/'), await texto(p, '[data-avance]'));
  await p.clic('.saber[data-saber="hola"][data-l="en"]');
  comprobar('niveles: quitar ✓ resta los 10 XP', await p.eval(`return LINGO.nivel.info('en').xp`) === 0);
  /* cinco ✓ = 50 XP = nivel 2: celebración */
  for (const id of ['hola', 'adios', 'buenos-dias', 'hasta-manana', 'encantado']) {
    if (await p.eval(`return !!document.querySelector('.saber[data-saber="${id}"][data-l="en"]')`)) await p.clic(`.saber[data-saber="${id}"][data-l="en"]`, { margen: 120 });
  }
  await p.esperar(700);
  const nv = await p.eval(`return LINGO.nivel.info('en')`);
  comprobar('niveles: 50 XP = nivel 2', nv.nivel === 2, JSON.stringify(nv));
  comprobar('niveles: celebración de subida de nivel', await contar(p, '.subida') === 1);
  await p.clic('[data-subida-cerrar]', { margen: 500 });
  comprobar('niveles: la celebración se cierra', await contar(p, '.subida') === 0);
  comprobar('niveles: insignia «Primeros pasos»', await p.eval(`return !!JSON.parse(localStorage.getItem('lingo.logros') || '{}').primera`));
  /* ocultar lo que ya sé */
  const antes = await contar(p, '.concepto');
  await p.clic('[data-ocultar]');
  const despues = await contar(p, '.concepto');
  comprobar('niveles: «Ocultar lo que ya sé» esconde las aprendidas', despues === antes - 5, `${antes} → ${despues}`);
  await p.clic('[data-ocultar]');
  /* anillo en la tarjeta del tema, portada y Mi progreso */
  await p.ir(url('?s=frases'));
  comprobar('niveles: anillo de avance en la tarjeta del tema', await p.eval(`return !!document.querySelector('a[href="?t=saludos"] .tema-anillo')`));
  await p.ir(url());
  comprobar('niveles: «Tu nivel» en la portada', await contar(p, '.nivel-portada .nivel-tarjeta') >= 1);
  comprobar('niveles: píldora de nivel en la cabecera', (await texto(p, '.nivel-pildora')).includes('EN'));
  await p.ir(url('?s=progreso'));
  comprobar('niveles: tarjetas de nivel en Mi progreso', await contar(p, '.nivel-rejilla.grande .nivel-tarjeta') >= 1);
  comprobar('niveles: medidor A1', (await texto(p, '.nivel-tarjeta .mcer')).startsWith('A1'));
  comprobar('niveles: insignias con 1 conseguida', await contar(p, '.logro.ok') >= 1);
  /* práctica: XP por respuesta */
  const xpAntes = await p.eval(`return LINGO.nivel.info('en').xp`);
  await p.ir(url('?s=practicar&l=en&t=cortesia&m=decir'));
  await p.clic('[data-p="girar"]');
  await p.clic('[data-p="bien"]');
  comprobar('niveles: practicar «Bien» suma 5 XP', await p.eval(`return LINGO.nivel.info('en').xp`) === xpAntes + 5);
  /* alfabetos: signos escuchados */
  await p.ir(url('?a=ja-hiragana'));
  const vocales = await p.eval(`return [...document.querySelectorAll('.alf-rejilla')[0].querySelectorAll('.alf-signo')].length`);
  for (let k = 0; k < vocales; k++) await p.eval(`document.querySelectorAll('.alf-rejilla')[0].querySelectorAll('.alf-signo')[${k}].click()`);
  await p.esperar(300);
  comprobar('niveles: signos escuchados se marcan', await contar(p, '.alf-signo.oido') === vocales);
  comprobar('niveles: sección entera escuchada = +15 XP en japonés', await p.eval(`return LINGO.nivel.info('ja').xp`) === 15);
  /* diálogo en modo rol completado */
  await p.ir(url('?d=en-el-taxi&rol=1&l=en'));
  await p.eval(`document.querySelectorAll('.dia-bocadillo.tapado').forEach((b) => b.click())`);
  await p.esperar(300);
  comprobar('niveles: diálogo completo en modo rol = +25 XP', await p.eval(`return LINGO.nivel.info('en').xp`) === xpAntes + 5 + 25);
}

async function movil(p) {
  await preparar(p, { ...USUARIO, idiomas: ['en', 'fr', 'it', 'de', 'ja'] });
  await p.ir(url());
  const resumen = await texto(p, '.idiomas-resumen');
  comprobar('móvil: resumen de idiomas «EN·FR +3»', /^EN·FR \+3/.test(resumen), resumen);
  const solapa = await p.eval(`const a = document.querySelector('.idiomas-resumen').getBoundingClientRect(); const b = document.querySelector('.opciones').getBoundingClientRect(); return a.right > b.left;`);
  comprobar('móvil: el resumen no pisa Opciones', !solapa);
  await p.clic('[data-idiomaspanel]');
  comprobar('móvil: desplegable de idiomas propio', await contar(p, '.idiomas-desplegable .idioma-panel') === 7);
  comprobar('móvil: Opciones no se abre con él', await contar(p, '.fila-3 .ajustes') === 0);
}

/* Fase F: lección del día, practicar desde el concepto, tonos, aviso de racha, lógica del micrófono */
async function extrasF(p) {
  await preparar(p, { ...USUARIO, practica: 'fr', idiomas: ['fr', 'zh'] });
  await p.ir(url());
  comprobar('portada: fila de 3 tarjetas (lección, palabra, nivel)', await contar(p, '.portada-panel > .portada-item') === 3);
  comprobar('portada: 9 secciones en cuadrícula 3x3', await contar(p, '.rejilla.secciones > .tarjeta-seccion') === 9);
  comprobar('portada: tarjeta «Lección del día» pendiente', await contar(p, '.leccion-dia:not(.hecha)') === 1);
  /* lección: paso 1 → 2 → 3 → hecha */
  await p.ir(url('?s=leccion'));
  comprobar('lección paso 1: 4 conceptos nuevos', await contar(p, '.concepto') === 4);
  comprobar('lección paso 1: solo base + idioma que estudio', await p.eval(`return [...document.querySelectorAll('.concepto')[0].querySelectorAll('.fila .chip')].map((c) => c.textContent.trim()).join(',')`) === 'FR');
  await p.clic('[data-leccion="2"]');
  const opciones = await p.eval(`return [...document.querySelectorAll('.opcion-practica')].map((b) => LINGO.app.normalizar(b.textContent))`);
  comprobar('lección paso 2: respuestas distintas aunque dos tarjetas tengan la misma traducción', opciones.length >= 2 && opciones.length <= 4 && new Set(opciones).size === opciones.length);
  const cola = await p.eval(`const plan = JSON.parse(localStorage.getItem('lingo.leccion')); return [...plan.repaso, ...plan.nuevas].map((id) => LINGO.forma(LINGO.contenido[LINGO.dueno[id]].items.find((c) => c.id === id), 'fr').t);`);
  for (const t of cola) {
    await p.eval(`const opcion = [...document.querySelectorAll('.opcion-practica')].find((b) => b.dataset.op === ${JSON.stringify(t)}); opcion.click(); document.querySelector('[data-p="siguiente"]').click();`);
  }
  comprobar('lección paso 2: al acabar ofrece el paso 3', await contar(p, '[data-leccion="3"]') === 1);
  await p.clic('[data-leccion="3"]');
  comprobar('lección paso 3: propone un diálogo', await p.eval(`return !!document.querySelector('.leccion-dialogo a[href*="rol=1"]')`));
  const xp = await p.eval(`return LINGO.nivel.info('fr').xp`);
  const dialogo = await p.eval(`return document.querySelector('.leccion-dialogo a').search`);
  const abrirDialogo = async (cambios) => {
    const pDia = new URLSearchParams(dialogo);
    for (const [k, v] of Object.entries(cambios)) v === null ? pDia.delete(k) : pDia.set(k, v);
    await p.ir(url(`?${pDia}`));
    await p.eval(`document.querySelectorAll('.dia-bocadillo.tapado').forEach((b) => b.click())`);
  };
  await abrirDialogo({ l: 'en' });
  comprobar('lección: no se completa con un diálogo en otro idioma', await p.eval(`return !LINGO.nivel.leccionHecha()`));
  await abrirDialogo({ leccion: null });
  comprobar('lección: un diálogo fuera de la lección no la completa', await p.eval(`return !LINGO.nivel.leccionHecha()`));
  await abrirDialogo({});
  await p.ir(url('?s=leccion'));
  comprobar('lección completada desde su diálogo', await contar(p, '.leccion-fin') === 1);
  comprobar('lección: +25 XP por diálogo y +15 XP por lección', await p.eval(`return LINGO.nivel.info('fr').xp`) === xp + 40);
  comprobar('lección: insignia «Primera lección»', await p.eval(`return !!JSON.parse(localStorage.getItem('lingo.logros')).leccion`));
  await p.ir(url());
  comprobar('portada: tarjeta lección marcada como hecha hoy', await contar(p, '.leccion-dia.hecha') === 1);
  /* formulario de reportar oculto hasta pulsar */
  await p.ir(url('?c=hola'));
  comprobar('concepto: formulario de reportar oculto por defecto', await p.eval(`return getComputedStyle(document.querySelector('.reportar-form')).display === 'none'`));
  /* practicar: temas preseleccionados al empezar de cero */
  await p.ir(url('?s=practicar'));
  comprobar('practicar: preselecciona temas iniciales si no hay pendientes', await contar(p, '.practica-form input[name="t"]:checked') >= 1);
  /* diálogos: filtro A1/A2 */
  await p.ir(url('?s=dialogos'));
  comprobar('diálogos: filtro A1/A2 presente', await contar(p, '.filtro-mcer [data-mcer]') === 3);
  await p.cdp('Emulation.setDeviceMetricsOverride', { width: 1024, height: 650, deviceScaleFactor: 1, mobile: false });
  await p.ir(url());
  comprobar('portada: tres tarjetas en una fila a 1024 px', await p.eval(`const tarjetas = [...document.querySelectorAll('.portada-item')]; return tarjetas.length === 3 && new Set(tarjetas.map((x) => x.offsetTop)).size === 1 && document.documentElement.scrollWidth <= innerWidth;`));
  await p.cdp('Emulation.setDeviceMetricsOverride', { width: 1280, height: 860, deviceScaleFactor: 1, mobile: false });
  /* practicar desde el concepto */
  await p.ir(url('?t=cortesia'));
  const enlace = await p.eval(`return document.querySelector('.concepto .practicar-c')?.getAttribute('href')`);
  comprobar('concepto: botón practicar', /primero=/.test(enlace || ''), enlace);
  const primero = (enlace.match(/primero=([^&]+)/) || [])[1];
  await p.ir(url(enlace.replace(/m=hablar/, 'm=decir')));
  const pregunta = await texto(p, '.practica .pregunta');
  const esperado = await p.eval(`return LINGO.contenido.cortesia.items.find((c) => c.id === '${primero}').es.t || LINGO.contenido.cortesia.items.find((c) => c.id === '${primero}').es`);
  comprobar('practicar desde el concepto: empieza por él', pregunta.includes(esperado), `${pregunta} / ${esperado}`);
  /* tonos del chino */
  await p.ir(url('?t=saludos'));
  comprobar('tonos: 你好 en color (3.º tono)', await p.eval(`return [...document.querySelectorAll('.tono.t3')].some((x) => x.textContent === '你')`));
  /* lógica del micrófono (sin micrófono real) */
  const v = await p.eval(`const f = { t: 'Bonjour', alt: [{ t: 'Salut' }] };
    return [LINGO.habla.veredicto(['bonjour'], f).nota, LINGO.habla.veredicto(['bonjours'], f).nota, LINGO.habla.veredicto(['merci'], f).nota, LINGO.habla.veredicto(['salut'], f).nota].join(',')`);
  comprobar('micrófono: bien / casi / mal / variante', v === 'bien,bien,mal,bien' || v === 'bien,casi,mal,bien', v);
}

async function dialogosA2(p) {
  const dialogos = await p.eval(`return Object.entries(LINGO.dialogos).filter(([, d]) => d.mcer === 'A2').map(([id,d]) => ({ id, turnos: d.turnos.length, completos: d.turnos.every((t) => LINGO.idiomas.every((i) => LINGO.forma(t, i.id)?.t)) }))`);
  comprobar('A2: diez diálogos completos en los ocho idiomas', dialogos.length === 10 && dialogos.every((d) => d.completos));
  for (const { id, turnos } of dialogos) {
    const antes = p.errores.length;
    await p.ir(url(`?d=${id}&l=ja&rol=1`), { margen: 200 });
    comprobar(`diálogo A2 ${id}: turnos completos y modo rol`, await contar(p, '.dia-lengua[lang="ja-JP"]') === turnos && await contar(p, '.dia-bocadillo.tapado') > 0);
    comprobar(`diálogo A2 ${id}: sin errores JS`, p.errores.length === antes, p.errores.slice(antes).join(' | '));
  }
}

async function todosLosTemas(p) {
  await preparar(p, { ...USUARIO, idiomas: ['en', 'fr', 'it', 'de', 'ja', 'ko', 'zh'] });
  const temas = await p.eval('return LINGO.temas.map((t) => t.id)');
  for (const t of temas) {
    const antes = p.errores.length;
    await p.ir(url(`?t=${t}`), { margen: 200 });
    comprobar(`tema ${t} tiene conceptos`, await contar(p, '.concepto') > 0);
    comprobar(`tema ${t} sin errores JS`, p.errores.length === antes, p.errores.slice(antes).join(' | '));
  }
}

(async () => {
  console.log(`Probando ${BASE}`);
  const esc = await abrir({ ancho: 1280, alto: 860 });
  try {
    await manifiesto(esc);
    await preparar(esc);
    await seo(esc);
    await pantallas(esc, 'escritorio');
    await comportamiento(esc);
    await niveles(esc);
    await extrasF(esc);
    if (TODOS) {
      await dialogosA2(esc);
      await todosLosTemas(esc);
    }
  } finally { await esc.cerrar(); }
  const mov = await abrir({ ancho: 375, alto: 760, movil: true });
  try {
    await preparar(mov);
    await pantallas(mov, 'móvil');
    await movil(mov);
    await rendimiento(mov);
  } finally { await mov.cerrar(); }

  console.log(`\n${pasadas} comprobaciones superadas · ${fallos.length} fallos`);
  fallos.forEach((f) => console.log('  ✗ ' + f));
  if (CAPTURAS) console.log(`Capturas en ${CAPTURAS}`);
  console.log(fallos.length ? '\nPRUEBAS: FALLAN' : '\nPRUEBAS: OK');
  process.exit(fallos.length ? 1 : 0);
})().catch((e) => { console.error('Error de la herramienta:', e.message); process.exit(2); });
