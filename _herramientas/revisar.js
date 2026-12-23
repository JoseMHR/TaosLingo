#!/usr/bin/env node
/* =====================================================================
   TaosLingo — revisor. Ejecutar tras añadir o cambiar contenido:
       node _herramientas/revisar.js
   1. Regenera datos/_publicados.js (los ficheros de contenido que existen).
   2. Valida catálogo, ruta, contenido y fichas contra el modelo de base.js.
   3. Imprime la cobertura: conceptos por sección y tema (contra su meta)
      y cuántos tienen forma en cada idioma.
   Sale con código 1 si hay errores.
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DATOS = path.resolve(__dirname, '..', 'datos');
const CARPETAS = ['frases', 'vocabulario', 'estructuras', 'fichas', 'dialogos', 'alfabetos'];
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// TaosLingo es compartible: nada de empresas, clientes, proyectos ni personas reales.
// Tu lista privada de palabras a vigilar no vive en el repositorio: se busca, por orden, en
//   $TAOSLINGO_PROHIBIDAS, _herramientas/prohibidas.local.json (ignorado por Git) y ~/.config/taoslingo/prohibidas.json.
// Formato: un array JSON de expresiones regulares, p. ej. ["\\bmi-empresa", "\\bmi-cliente"].
const LISTAS = [process.env.TAOSLINGO_PROHIBIDAS, path.join(__dirname, 'prohibidas.local.json'), path.join(require('os').homedir(), '.config', 'taoslingo', 'prohibidas.json')];
const LISTA = LISTAS.find((f) => f && fs.existsSync(f));
const PROHIBIDAS = LISTA ? JSON.parse(fs.readFileSync(LISTA, 'utf8')).map((s) => new RegExp(s, 'i')) : [];
const errores = [];
const avisos = [];
const error = (donde, msg) => errores.push(`${donde}: ${msg}`);
const aviso = (donde, msg) => avisos.push(`${donde}: ${msg}`);

/* 1. Ficheros de contenido → _publicados.js */
const publicados = CARPETAS.flatMap((c) => {
  const dir = path.join(DATOS, c);
  return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort().map((f) => `${c}/${f.slice(0, -3)}`) : [];
});
fs.writeFileSync(path.join(DATOS, '_publicados.js'),
  '/* GENERADO por _herramientas/revisar.js: no editar a mano */\nLINGO.cargar([\n'
  + publicados.map((p) => `  '${p}'`).join(',\n') + '\n]);\n');

/* 2. Cargar todo como lo haría el navegador */
const ctx = { document: { write() {} }, console };
ctx.window = ctx;
vm.createContext(ctx);
const ejecutar = (rel) => vm.runInContext(fs.readFileSync(path.join(DATOS, rel), 'utf8'), ctx, { filename: rel });
['base.js', 'catalogo.js', 'ruta.js'].forEach(ejecutar);
const L = ctx.LINGO;

const origen = {};
let actual = null;
const registrarTema = L.tema.bind(L);
const registrarFicha = L.ficha.bind(L);
const registrarDialogo = L.dialogo?.bind(L);
const registrarAlfabeto = L.alfabeto?.bind(L);
L.tema = (id, datos) => {
  if (L.contenido[id]) error(actual, `el tema "${id}" ya estaba registrado en ${origen['t:' + id]}`);
  origen['t:' + id] = actual;
  registrarTema(id, datos);
};
L.ficha = (id, datos) => { origen['f:' + id] = actual; registrarFicha(id, datos); };
if (registrarDialogo) L.dialogo = (id, datos) => {
  if (L.dialogos[id]) error(actual, `el diálogo "${id}" ya estaba registrado en ${origen['d:' + id]}`);
  origen['d:' + id] = actual;
  registrarDialogo(id, datos);
};
if (registrarAlfabeto) L.alfabeto = (id, datos) => {
  if (L.alfabetos[id]) error(actual, `el alfabeto "${id}" ya estaba registrado en ${origen['a:' + id]}`);
  origen['a:' + id] = actual;
  registrarAlfabeto(id, datos);
};
publicados.forEach((rel) => {
  actual = rel;
  const texto = fs.readFileSync(path.join(DATOS, rel + '.js'), 'utf8');
  PROHIBIDAS.forEach((re) => { if (re.test(texto)) error(rel, `contiene una referencia no compartible (${re})`); });
  try { ejecutar(rel + '.js'); } catch (e) { error(rel, 'no se puede cargar: ' + e.message); }
});

const IDIOMAS = L.idiomas.map((i) => i.id);
const IDIOMA = Object.fromEntries(L.idiomas.map((i) => [i.id, i]));
const COMPARADOS = IDIOMAS.filter((i) => i !== L.base);
const SECCION = Object.fromEntries(L.secciones.map((s) => [s.id, s]));
const TEMA = {};

/* Catálogo */
L.temas.forEach((t) => {
  const d = `catálogo ${t.id}`;
  if (TEMA[t.id]) error(d, 'id duplicado');
  TEMA[t.id] = t;
  if (!KEBAB.test(t.id)) error(d, 'el id no es kebab-case');
  const s = SECCION[t.sec];
  if (!s || !s.grupos) error(d, `la sección "${t.sec}" no admite temas`);
  else if (!s.grupos.some((g) => g.id === t.grupo)) error(d, `el grupo "${t.grupo}" no existe en ${t.sec}`);
  if (!L.NIVELES[t.nivel]) error(d, 'nivel debe ser 1, 2 o 3');
  if (t.mcer && !L.MCER[t.mcer]) error(d, `mcer "${t.mcer}" no válido (${Object.keys(L.MCER).join(', ')})`);
  if (!(t.meta > 0)) error(d, 'falta meta');
  ['titulo', 'resumen'].forEach((k) => { if (!t[k]) error(d, `falta ${k}`); });
});

/* Ruta: cada etapa es de un nivel MCER y sus temas deben ser de ese nivel */
const enRuta = new Set();
(L.ruta || []).forEach((e) => {
  if (e.mcer && !L.MCER[e.mcer]) error(`ruta ${e.id}`, `mcer "${e.mcer}" no válido`);
  e.objetivos.forEach((o) => o.temas.forEach((id) => {
    if (!TEMA[id]) error(`ruta ${e.id}`, `el tema "${id}" no existe`);
    else if ((e.mcer || 'A1') !== (TEMA[id].mcer || 'A1')) error(`ruta ${e.id}`, `el tema "${id}" es ${TEMA[id].mcer || 'A1'} y la etapa ${e.mcer || 'A1'}`);
    enRuta.add(id);
  }));
});
L.temas.forEach((t) => { if (!enRuta.has(t.id)) aviso('ruta', `el tema "${t.id}" no está en ninguna etapa`); });

/* Contenido */
function revisarForma(d, idioma, f, patron) {
  if (typeof f === 'string') f = { t: f };
  if (!f || typeof f !== 'object') { error(d, `${idioma}: forma no válida`); return null; }
  const i = IDIOMA[idioma];
  Object.keys(f).forEach((k) => { if (!L.CAMPOS_FORMA.includes(k)) error(d, `${idioma}: campo desconocido "${k}"`); });
  if (!f.t || typeof f.t !== 'string') error(d, `${idioma}: falta t`);
  if (i.rom && !f.rom) error(d, `${idioma}: falta rom (${i.rom})`);
  if (f.lec && !i.lectura) error(d, `${idioma}: lec solo aplica a idiomas con lectura`);
  if (f.reg && !L.REGISTROS[f.reg]) error(d, `${idioma}: reg "${f.reg}" no válido`);
  if (f.gen && !L.GENEROS[f.gen]) error(d, `${idioma}: gen "${f.gen}" no válido`);
  if (f.gen && !i.genero) error(d, `${idioma}: este idioma no tiene género`);
  // 'pl' = sin género porque solo existe en plural: solo pasa en alemán (die Eltern). En es/fr/it el plural sí tiene género (las gafas: f)
  if (f.gen === 'pl' && !i.plural) error(d, `${idioma}: gen 'pl' solo vale en alemán; aquí el plural tiene género (m o f)`);
  if (f.rev && !L.REVISION[f.rev]) error(d, `${idioma}: rev "${f.rev}" no válido`);
  if (patron && f.t && !f.aprox && !f.t.includes('___')) error(d, `${idioma}: un patrón lleva el hueco ___`);
  if (patron && f.rom && !f.aprox && !f.rom.includes('___')) error(d, `${idioma}: el hueco ___ también va en rom`);
  (f.alt || []).forEach((a, n) => revisarForma(`${d} alt ${n + 1}`, idioma, a, patron));
  return f;
}

const CONCEPTO = {};
const refs = [];
const enlaces = [];   // { ref } entre temas
const cobertura = [];
Object.entries(L.contenido).forEach(([tid, datos]) => {
  const rel = origen['t:' + tid];
  const t = TEMA[tid];
  if (!t) { error(rel, `el tema "${tid}" no está en el catálogo`); return; }
  if (rel !== `${t.sec}/${tid}`) error(rel, `debería estar en datos/${t.sec}/${tid}.js`);
  Object.keys(datos.claves || {}).forEach((k) => { if (!IDIOMA[k]) error(rel, `claves: idioma "${k}" desconocido`); });
  Object.entries(datos.rev || {}).forEach(([k, v]) => { if (!IDIOMA[k] || !L.REVISION[v]) error(rel, `rev: "${k}: ${v}" no válido`); });
  const fila = { tema: tid, sec: t.sec, items: 0, meta: t.meta, por: {} };
  (datos.items || []).forEach((c, n) => {
    if (c.ref) {   // enlace a un concepto de otro tema: se valida al final, cuando ya se conocen todos
      Object.keys(c).forEach((k) => { if (!L.CAMPOS_REF.includes(k)) error(`${rel} #${n + 1} ref ${c.ref}`, `campo "${k}" no admitido en una ref (solo ${L.CAMPOS_REF.join(', ')})`); });
      enlaces.push([`${rel} #${n + 1} ref ${c.ref}`, c.ref, tid]);
      fila.items++;
      return;
    }
    const d = `${rel} #${n + 1} ${c.id || '(sin id)'}`;
    if (!c.id || !KEBAB.test(c.id)) error(d, 'id vacío o no kebab-case');
    else if (CONCEPTO[c.id]) error(d, `id repetido (ya está en ${CONCEPTO[c.id]})`);
    else CONCEPTO[c.id] = tid;
    Object.keys(c).forEach((k) => { if (!L.CAMPOS_CONCEPTO.includes(k) && !IDIOMA[k]) error(d, `campo desconocido "${k}"`); });
    if (!L.NIVELES[c.nivel]) error(d, 'nivel debe ser 1, 2 o 3');
    const tipo = c.tipo || { frases: 'frase', vocabulario: 'palabra' }[t.sec];
    if (!L.TIPOS[tipo]) error(d, `tipo "${c.tipo}" no válido (en estructuras es obligatorio: patron o regla)`);
    if (!c[L.base]) error(d, `falta la forma base (${L.base})`);
    const formas = {};
    IDIOMAS.forEach((i) => { if (c[i] != null) formas[i] = revisarForma(d, i, c[i], tipo === 'patron'); });
    const faltan = COMPARADOS.filter((i) => !formas[i]);
    if (faltan.length) aviso(d, `sin forma en ${faltan.join(', ')}`);
    // sustantivo = la forma base lleva género → todos los idiomas con género lo indican
    if (formas[L.base]?.gen) L.idiomas.filter((i) => i.genero && formas[i.id] && !formas[i.id].gen).forEach((i) => error(d, `${i.id}: es un sustantivo, falta gen`));
    // el plural se exige salvo que el sustantivo sea pluralitante (gen 'pl') o la nota declare que no lo hay
    L.idiomas.filter((i) => i.plural && formas[i.id]?.gen && !formas[i.id].pl
      && formas[i.id].gen !== 'pl' && !formas[i.id].sinpl
      && !/sin plural|incontable|no tiene plural|sin forma de plural/i.test(formas[i.id].nota || ''))
      .forEach((i) => aviso(d, `${i.id}: falta el plural (pl)`));
    (c.ver || []).forEach((r) => refs.push([d, r]));
    (c.ejemplos || []).forEach((ej, m) => {
      const de = `${d} ejemplo ${m + 1}`;
      Object.keys(ej).forEach((k) => { if (!IDIOMA[k]) error(de, `campo desconocido "${k}"`); else revisarForma(de, k, ej[k], false); });
      if (!ej[L.base]) error(de, 'falta la forma base');
    });
    fila.items++;
    COMPARADOS.forEach((i) => { if (formas[i]) fila.por[i] = (fila.por[i] || 0) + 1; });
  });
  cobertura.push(fila);
});
refs.forEach(([d, r]) => { if (!CONCEPTO[r]) error(d, `ver: el concepto "${r}" no existe`); });
enlaces.forEach(([d, r, tid]) => {
  if (!CONCEPTO[r]) error(d, `ref: el concepto "${r}" no existe`);
  else if (CONCEPTO[r] === tid) error(d, `ref: "${r}" ya vive en este mismo tema`);
});
const enlazadosPor = {};
enlaces.forEach(([, r, tid]) => { (enlazadosPor[tid] = enlazadosPor[tid] || new Set()).add(r); });
Object.entries(enlazadosPor).forEach(([tid, s]) => {
  const n = enlaces.filter(([, , t]) => t === tid).length;
  if (n !== s.size) error(`tema ${tid}`, 'el mismo concepto está enlazado dos veces');
});

/* Duplicados: el mismo texto en español con el mismo sentido en dos conceptos.
   Si es la misma idea, uno de los dos temas debe enlazarla con { ref: 'id' };
   si son ideas distintas que se escriben igual, el `sentido` debe distinguirlas. */
const normaliza = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[¿?¡!.,…"«»()]/g, '').replace(/^(el|la|los|las|un|una) /, '').trim();
const porTexto = {};
Object.entries(L.contenido).forEach(([tid, datos]) => (datos.items || []).forEach((c) => {
  if (c.ref || c.tipo === 'patron' || c.tipo === 'regla' || !c[L.base]) return;
  const base = typeof c[L.base] === 'string' ? c[L.base] : c[L.base].t;
  const k = normaliza(base) + '|' + normaliza(c.sentido);
  (porTexto[k] = porTexto[k] || []).push(`${tid}#${c.id}`);
}));
Object.values(porTexto).filter((v) => v.length > 1)
  .forEach((v) => aviso('duplicado', `${v.join(' y ')}: mismo texto y sentido; enlázalo con { ref } o distingue el sentido`));

/* Fichas */
const BLOQUES = L.bloquesFicha.map((b) => b.id);
Object.entries(L.fichas).forEach(([id, f]) => {
  const rel = origen['f:' + id];
  if (!IDIOMA[id]) error(rel, `ficha de un idioma desconocido: "${id}"`);
  if (rel !== `fichas/${id}`) error(rel, `debería estar en datos/fichas/${id}.js`);
  if (!f.resumen) error(rel, 'falta resumen');
  Object.keys(f.bloques || {}).forEach((b) => { if (!BLOQUES.includes(b)) error(rel, `el bloque "${b}" no existe (válidos: ${BLOQUES.join(', ')})`); });
  BLOQUES.forEach((b) => { if (!(f.bloques || {})[b]?.length) aviso(rel, `bloque "${b}" vacío`); });
});

/* Diálogos: cada turno es un hablante (A/B) + una forma por idioma como las frases */
Object.entries(L.dialogos || {}).forEach(([id, d]) => {
  const rel = origen['d:' + id] || 'dialogos/?';
  if (!KEBAB.test(id)) error(rel, `el diálogo "${id}" no es kebab-case`);
  ['titulo', 'resumen'].forEach((k) => { if (!d[k]) error(rel, `diálogo ${id}: falta ${k}`); });
  if (!L.NIVELES[d.nivel]) error(rel, `diálogo ${id}: nivel debe ser 1, 2 o 3`);
  if (d.mcer && !L.MCER[d.mcer]) error(rel, `diálogo ${id}: mcer "${d.mcer}" no válido`);
  const turnos = d.turnos || [];
  if (turnos.length < 4) error(rel, `diálogo ${id}: menos de 4 turnos`);
  if (!turnos.some((t) => t.quien === 'A') || !turnos.some((t) => t.quien === 'B')) error(rel, `diálogo ${id}: deben hablar A y B`);
  turnos.forEach((t, n) => {
    const dd = `${rel} ${id} turno ${n + 1}`;
    if (!['A', 'B'].includes(t.quien)) error(dd, `quien "${t.quien}" no válido (A o B)`);
    Object.keys(t).forEach((k) => { if (!['quien', 'rol'].includes(k) && !IDIOMA[k]) error(dd, `campo desconocido "${k}"`); });
    if (!t[L.base]) error(dd, `falta la forma base (${L.base})`);
    IDIOMAS.forEach((i) => { if (t[i] != null) revisarForma(dd, i, t[i], false); });
    const faltan = COMPARADOS.filter((i) => !t[i]);
    if (faltan.length) aviso(dd, `sin forma en ${faltan.join(', ')}`);
  });
});

/* Alfabetos: signos con romanización y ejemplos cortos */
Object.entries(L.alfabetos || {}).forEach(([id, a]) => {
  const rel = origen['a:' + id] || 'alfabetos/?';
  if (!KEBAB.test(id)) error(rel, `el alfabeto "${id}" no es kebab-case`);
  if (!IDIOMA[a.idioma]) error(rel, `alfabeto ${id}: idioma "${a.idioma}" desconocido`);
  ['titulo', 'resumen'].forEach((k) => { if (!a[k]) error(rel, `alfabeto ${id}: falta ${k}`); });
  if (!(a.secciones || []).length) error(rel, `alfabeto ${id}: sin secciones`);
  (a.secciones || []).forEach((sec, n) => {
    if (!sec.nombre) error(rel, `alfabeto ${id} sección ${n + 1}: sin nombre`);
    if (!(sec.items || []).length) error(rel, `alfabeto ${id} sección "${sec.nombre}": sin signos`);
    (sec.items || []).forEach((x, m) => {
      const dd = `${rel} ${id}/${sec.nombre} #${m + 1}`;
      if (!x.t) error(dd, 'falta t');
      if (!x.rom && !x.nota) aviso(dd, `«${x.t}» sin rom ni nota`);
      if (x.ej && (!x.ej.t || !x.ej.es)) error(dd, `ejemplo incompleto en «${x.t}»`);
    });
  });
});

/* sitemap.xml: las pantallas públicas e indexables (las personales llevan noindex) */
const urls = ['', ...['frases', 'vocabulario', 'estructuras', 'dialogos', 'alfabetos', 'idiomas', 'ruta', 'kit'].map((s) => `?s=${s}`),
  ...cobertura.map((f) => `?t=${f.tema}`),
  ...Object.keys(L.dialogos || {}).map((id) => `?d=${id}`),
  ...Object.keys(L.alfabetos || {}).map((id) => `?a=${id}`),
  ...Object.keys(L.fichas).map((id) => `?f=${id}`),
  ...Object.keys(CONCEPTO).map((id) => `?c=${id}`)];
fs.writeFileSync(path.resolve(__dirname, '..', 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<!-- GENERADO por _herramientas/revisar.js -->\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + urls.map((u) => `  <url><loc>${L.url}${u}</loc></url>`).join('\n') + '\n</urlset>\n');

/* 3. Informe */
const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0) + '%';
console.log('TaosLingo · revisión\n');
console.log(`Publicado: ${cobertura.length} de ${L.temas.length} temas · ${Object.keys(L.fichas).length} de ${IDIOMAS.length} fichas · ${Object.keys(CONCEPTO).length} conceptos`);
L.secciones.filter((s) => s.grupos).forEach((s) => {
  const meta = L.temas.filter((t) => t.sec === s.id).reduce((a, t) => a + t.meta, 0);
  const hechos = cobertura.filter((f) => f.sec === s.id).reduce((a, f) => a + f.items, 0);
  console.log(`  ${s.nombre.padEnd(12)} ${String(hechos).padStart(4)} de ${String(meta).padStart(4)} conceptos (${pct(hechos, meta)})`);
});
if (cobertura.length) {
  console.log('\nTemas publicados (conceptos con forma en cada idioma):');
  console.log('  ' + 'tema'.padEnd(20) + 'hechos/meta '.padEnd(13) + COMPARADOS.map((i) => i.padStart(4)).join(''));
  cobertura.forEach((f) => console.log('  ' + f.tema.padEnd(20) + `${f.items}/${f.meta}`.padEnd(13)
    + COMPARADOS.map((i) => String(f.por[i] || 0).padStart(4)).join('')));
}
if (avisos.length) console.log(`\nAvisos (${avisos.length}):\n` + avisos.map((a) => '  - ' + a).join('\n'));
if (errores.length) console.log(`\nErrores (${errores.length}):\n` + errores.map((e) => '  - ' + e).join('\n'));
console.log(`\nRESULTADO: ${errores.length ? errores.length + ' errores' : 'OK'}`);
process.exit(errores.length ? 1 : 0);
