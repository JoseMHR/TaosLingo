/* =====================================================================
   TaosLingo — tonos del chino en color.
   Parte el pinyin en sílabas («nǐhǎo» → nǐ · hǎo), saca el tono de cada
   una por su marca (ā 1 · á 2 · ǎ 3 · à 4 · sin marca = neutro) y lo pinta.
   Si el número de sílabas coincide con el de caracteres, colorea también
   los hanzi (你好). Palabras que no son pinyin (Wi-Fi, ATM) quedan igual.
     L.tonos.pinyin('nǐhǎo')        → HTML con <span class="tono t3">nǐ</span>…
     L.tonos.hanzi('你好', 'nǐhǎo')  → HTML coloreado, o null si no cuadra
   ===================================================================== */
window.LINGO.tonos = (() => {
  const TONO = {};
  [['āēīōūǖ', 1], ['áéíóúǘ', 2], ['ǎěǐǒǔǚ', 3], ['àèìòùǜ', 4]].forEach(([vs, n]) => [...vs].forEach((v) => { TONO[v] = n; TONO[v.toUpperCase()] = n; }));
  const U = 'üǖǘǚǜÜǕǗǙǛ';
  /* Sílaba válida (sin marcas; ü = v): inicial opcional + final + r de erhua opcional */
  const SILABA = /^(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ueng|ang|eng|ing|ong|ian|iao|uai|uan|van|ai|ei|ao|ou|an|en|in|un|vn|ia|ie|iu|ua|uo|ui|ve|ue|er|a|o|e|i|u|v)r?$/;
  /* Un carácter → su letra base (misma longitud que el original, para alinear) */
  const baseDe = (c) => (U.includes(c) ? 'v' : c.normalize('NFD')[0].toLowerCase());
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* Segmenta una palabra en sílabas (programación dinámica, prefiere sílabas largas) */
  function silabas(palabra) {
    const b = [...palabra].map(baseDe).join('');
    const memo = new Map();
    const seg = (i) => {
      if (i === b.length) return [];
      if (memo.has(i)) return memo.get(i);
      let r = null;
      for (let n = Math.min(7, b.length - i); n > 0 && !r; n--) {
        if (SILABA.test(b.slice(i, i + n))) { const resto = seg(i + n); if (resto) r = [n, ...resto]; }
      }
      memo.set(i, r);
      return r;
    };
    const largos = seg(0);
    if (!largos) return null;
    const cs = [...palabra];
    let k = 0;
    return largos.map((n) => {
      const s = cs.slice(k, k + n).join('');
      k += n;
      const marca = [...s].find((c) => TONO[c]);
      const bs = [...s].map(baseDe).join('');
      return { s, tono: marca ? TONO[marca] : 5, erhua: bs.length > 2 && bs.endsWith('r') && bs !== 'er' };
    });
  }

  /* Recorre el pinyin: palabras (letras) y lo demás (espacios, puntuación, huecos) */
  function trozos(rom) {
    return rom.split(/([A-Za-zÀ-ÿĀ-ž\u01cd-\u01dc]+)/).filter((x) => x !== '').map((x) => {
      if (!/^[A-Za-zÀ-ÿĀ-ž\u01cd-\u01dc]+$/.test(x)) return { otro: x };
      const ss = silabas(x);
      return ss ? { ss } : { otro: x };
    });
  }

  const NOMBRE = { 1: '1.º tono (alto y plano)', 2: '2.º tono (sube)', 3: '3.º tono (baja y sube)', 4: '4.º tono (cae)', 5: 'tono neutro' };
  function pinyin(rom) {
    return trozos(rom).map((x) => (x.otro != null
      ? esc(x.otro).replace(/_{3,}/g, '<span class="hueco">…</span>')
      : x.ss.map(({ s, tono }) => `<span class="tono t${tono}" title="${NOMBRE[tono]}">${esc(s)}</span>`).join(''))).join('');
  }
  /* Tono de cada carácter chino de t, o null si pinyin y caracteres no casan.
     El 儿 del erhua (那儿 = nàr) comparte la sílaba del carácter anterior. */
  function alinear(t, rom) {
    const ss = trozos(rom).flatMap((x) => x.ss || []);
    const cs = [...t];
    const tonos = [];
    let k = 0;
    for (let n = 0; n < cs.length; n++) {
      if (!/\p{Script=Han}/u.test(cs[n])) continue;
      if (cs[n] === '儿' && k > 0 && ss[k - 1].erhua && !ss[k - 1].usado) { ss[k - 1].usado = true; tonos[n] = ss[k - 1].tono; continue; }
      if (k >= ss.length) return null;
      tonos[n] = ss[k++].tono;
    }
    return k === ss.length && tonos.length ? tonos : null;
  }
  function hanzi(t, rom) {
    if (/_{3}/.test(t)) return null;
    const tonos = alinear(t, rom);
    if (!tonos) return null;
    return [...t].map((c, n) => (tonos[n] ? `<span class="tono t${tonos[n]}">${esc(c)}</span>` : esc(c))).join('');
  }
  return { pinyin, hanzi, silabas, alinear, NOMBRE };
})();
