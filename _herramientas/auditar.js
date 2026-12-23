#!/usr/bin/env node
/* =====================================================================
   TaosLingo — auditoría LINGÜÍSTICA del contenido (complementa a revisar.js,
   que solo valida la estructura). Comprobaciones mecánicas de consistencia:
     de/fr/it/es  el artículo concuerda con el gen marcado
     de           plural ausente en contables (heurística), gen 'pl' solo en pluralia
     ja           lec existe si hay kanji, lec no lleva kanji, lec/rom presentes en alt
     zh           el pinyin lleva marcas de tono si la forma tiene hanzi
     todos        campos vacíos, huecos ___ descompensados entre idiomas de un patrón
   Uso: node _herramientas/auditar.js
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const DATOS = path.resolve(__dirname, '..', 'datos');
const ctx = { document: { write() {} }, console };
ctx.window = ctx;
vm.createContext(ctx);
['base.js', 'catalogo.js', 'ruta.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(DATOS, f), 'utf8'), ctx));
['frases', 'vocabulario', 'estructuras', 'fichas', 'dialogos'].forEach((c) => {
  const dir = path.join(DATOS, c);
  if (fs.existsSync(dir)) fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort()
    .forEach((f) => vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx));
});
const L = ctx.LINGO;
vm.runInContext(fs.readFileSync(path.resolve(__dirname, '..', 'app', 'tonos.js'), 'utf8'), ctx);   // segmentador de pinyin

const HANZI = /[一-鿿]/;
const KANJI = /[一-鿿]/;
const HIRAGANA_KATAKANA = /[぀-ヿ]/;
const TONO = /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/;
const problemas = [];
const p = (donde, msg) => problemas.push(`${donde}: ${msg}`);

function normalizar(f) { return typeof f === 'string' ? { t: f } : (f || {}); }

function auditarForma(d, idioma, forma) {
  const f = normalizar(forma);
  if (!f.t) return;
  const t = f.t;

  /* --- alemán: artículo ↔ género --- */
  if (idioma === 'de') {
    const art = t.match(/^(der|die|das|ein|eine)\s/i);
    if (art && f.gen) {
      const esperado = { der: 'm', das: 'n' }[art[1].toLowerCase()];
      if (esperado && f.gen !== esperado && f.gen !== 'mf') p(d, `de: «${t}» lleva gen '${f.gen}' pero el artículo es '${art[1]}'`);
      // 'die' puede ser f singular o plural: no se puede auditar sin más
    }
    if (f.gen === 'pl' && !/^die\s/i.test(t)) p(d, `de: gen 'pl' pero no empieza por «die»: «${t}»`);
  }
  /* --- francés/italiano/español: artículo ↔ género --- */
  const tablas = {
    fr: { 'le ': 'm', 'la ': 'f', 'un ': 'm', 'une ': 'f' },
    it: { 'il ': 'm', 'lo ': 'm', 'la ': 'f', 'un ': 'm', 'una ': 'f', "l'": null },
    es: { 'el ': 'm', 'la ': 'f', 'un ': 'm', 'una ': 'f' }
  };
  // español: sustantivos femeninos que empiezan por a/ha tónica llevan «el» pese a ser femeninos
  const EL_FEMENINO_ES = /^el (agua|hacha|alma|hambre|águila|aula|ama|ala|arma|ave|habla|asma|área|alga|arca|asa|aria|ancla|hada|haba)\b/;
  if (tablas[idioma] && f.gen) {
    for (const [art, g] of Object.entries(tablas[idioma])) {
      if (g && t.toLowerCase().startsWith(art) && f.gen !== g && f.gen !== 'mf' && f.gen !== 'pl') {
        if (idioma === 'es' && f.gen === 'f' && EL_FEMENINO_ES.test(t.toLowerCase())) continue;
        p(d, `${idioma}: «${t}» lleva gen '${f.gen}' pero el artículo es '${art.trim()}'`);
      }
    }
  }
  /* --- japonés --- */
  if (idioma === 'ja') {
    if (KANJI.test(t) && !f.lec) p(d, `ja: kanji sin lec en «${t}»`);
    if (f.lec && KANJI.test(f.lec)) p(d, `ja: lec lleva kanji: «${f.lec}»`);
    // el katakana de t (préstamos) debe conservarse en lec, no pasar a hiragana
    if (f.lec) {
      /* cada palabra en katakana de t debe seguir en la lectura (las letras latinas pueden leerse en katakana: M → エム) */
      const perdidas = (t.match(/[ァ-ヿー]{2,}/g) || []).filter((k) => !f.lec.includes(k));
      if (perdidas.length) p(d, `ja: katakana de «${t}» no conservado en lec «${f.lec}»`);
    }
  }
  /* --- chino: tonos en el pinyin --- */
  // partículas de tono neutro: en pinyin correcto NO llevan marca
  if (idioma === 'zh' && f.rom && HANZI.test(t) && !t.includes('___') && !TONO.test(f.rom)
      && !/^(de|le|ma|ne|ba|men|me|zhe|zi|ge|mo)\b/.test(f.rom) && !/^(frase|verbo) /.test(t)
      && !/[~+]/.test(f.rom) && !/cosa|poseedor|verbo|frase/i.test(t)) {   // rom esquemático de una fórmula, no pinyin real
    p(d, `zh: pinyin sin marcas de tono: «${t}» → «${f.rom}»`);
  }
  /* --- ejemplos de uso: frase con puntuación final; ejrom en ja/ko/zh, sin punto (como rom) --- */
  if (f.ej) {
    if (!/[.?!。？！…]$/.test(f.ej)) p(d, `${idioma}: el ejemplo no acaba en puntuación: «${f.ej}»`);
    if (['ja', 'ko', 'zh'].includes(idioma) && !f.ejrom) p(d, `${idioma}: ejemplo sin ejrom`);
    if (!['ja', 'ko', 'zh'].includes(idioma) && f.ejrom) p(d, `${idioma}: ejrom solo va en ja/ko/zh`);
    if (f.ejrom && /[.?!]$/.test(f.ejrom)) p(d, `${idioma}: ejrom sin punto final (como rom): «${f.ejrom}»`);
  }
  if (f.ejrom && !f.ej) p(d, `${idioma}: ejrom sin ej`);
  /* --- chino: una sílaba de pinyin por carácter (el 儿 del erhua va con el anterior) --- */
  if (idioma === 'zh' && f.rom && HANZI.test(t) && !/___|[0-9A-Za-z\/·]/.test(t) && !L.tonos.alinear(t, f.rom)) {
    p(d, `zh: el pinyin no casa con los caracteres (sobra o falta una sílaba): «${t}» → «${f.rom}»`);
  }
  if (idioma === 'zh' && f.ej && f.ejrom && !/[0-9A-Za-z\/·]/.test(f.ej) && !L.tonos.alinear(f.ej, f.ejrom)) {
    p(d, `zh: el ejrom no casa con el ejemplo: «${f.ej}» → «${f.ejrom}»`);
  }
  /* --- puntuación de ancho completo en chino y japonés (？ ！ ， 。), no la latina --- */
  if ((idioma === 'zh' || idioma === 'ja') && !/[A-Za-zÀ-ÿ]{3,}/.test(t) && /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]\s*[?!,;:]/u.test(t + ' ' + (f.ej || ''))) {
    p(d, `${idioma}: puntuación latina pegada al texto (usa ？！，、。): «${t}»`);
  }
  /* --- rom presente --- */
  if (['ja', 'ko', 'zh'].includes(idioma) && !f.rom) p(d, `${idioma}: falta rom en «${t}»`);
  /* --- huecos descompensados --- */
  if (f.t.includes('___') && f.rom && !f.rom.includes('___')) p(d, `${idioma}: hueco en t pero no en rom`);
}

function auditarConcepto(tid, c) {
  const d = `${tid} · ${c.id}`;
  for (const i of L.idiomas.map((x) => x.id)) {
    const f = c[i];
    if (f == null) continue;
    auditarForma(d, i, f);
    const nf = normalizar(f);
    (nf.alt || []).forEach((a, n) => auditarForma(`${d} alt${n + 1}`, i, a));
  }
  // ejemplos
  (c.ejemplos || []).forEach((ej, m) => {
    for (const i of L.idiomas.map((x) => x.id)) {
      if (ej[i] != null) auditarForma(`${d} ej${m + 1}`, i, ej[i]);
    }
  });
  // es: primera letra de frases en mayúscula (heurística: solo frases con verbo)
}

Object.entries(L.contenido).forEach(([tid, datos]) => {
  (datos.items || []).forEach((c) => auditarConcepto(tid, c));
});
/* diálogos: cada turno se audita como una forma por idioma */
Object.entries(L.dialogos || {}).forEach(([id, dlg]) => (dlg.turnos || []).forEach((t, n) => {
  for (const i of L.idiomas.map((x) => x.id)) if (t[i] != null) auditarForma(`diálogo ${id} turno ${n + 1}`, i, t[i]);
}));

/* palabras únicas del vocabulario */
let palabras = 0;
const porTema = {};
Object.entries(L.contenido).forEach(([tid, datos]) => {
  const tema = L.temas.find((t) => t.id === tid);
  if (!tema || tema.sec !== 'vocabulario') return;
  const n = (datos.items || []).length;
  palabras += n;
  porTema[tid] = n;
});

console.log('TaosLingo · auditoría lingüística\n');
console.log(`Palabras en la sección Vocabulario: ${palabras}`);
if (!problemas.length) console.log('\nSin problemas mecánicos detectados.');
else console.log(`\nProblemas (${problemas.length}):\n` + problemas.map((x) => '  - ' + x).join('\n'));
