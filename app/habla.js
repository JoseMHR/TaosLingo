/* =====================================================================
   TaosLingo — hablar y comprobar: reconocimiento de voz del navegador
   (Web Speech API, SpeechRecognition). Chrome/Edge lo hacen en sus
   servidores (necesitan conexión); Safari, en el dispositivo. Firefox
   no lo tiene: entonces los botones de micrófono no aparecen.

     L.habla.disponible()                → true/false
     await L.habla.escuchar('ja-JP')     → ['こんにちは', …] (alternativas)
     L.habla.parecido(dicho, esperado)   → 0..1 (1 = igual)
     L.habla.veredicto(alternativas, forma) → { nota: 'bien'|'casi'|'mal', dicho, parecido }
   ===================================================================== */
window.LINGO.habla = (() => {
  const L = window.LINGO;
  const Reconocedor = window.SpeechRecognition || window.webkitSpeechRecognition;
  let activo = null;

  /* Igual que el normalizar de la app: sin tildes, sin puntuación, minúsculas */
  const limpio = L.app.normalizar;

  /* Parecido por distancia de edición (Levenshtein) sobre el texto limpio */
  function parecido(a, b) {
    a = limpio(a); b = limpio(b);
    if (!a || !b) return 0;
    if (a === b) return 1;
    const m = a.length;
    const n = b.length;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return 1 - prev[n] / Math.max(m, n);
  }

  /* Compara lo dicho con la forma (y sus variantes, lectura y romanización) */
  function veredicto(alternativas, f) {
    const validas = [f.t, f.lec, f.rom, ...(f.alt || []).flatMap((a) => [a.t, a.lec, a.rom])].filter(Boolean)
      .map((x) => x.replace(/_{3,}/g, ''));
    let mejor = { parecido: 0, dicho: alternativas[0] || '' };
    alternativas.forEach((d) => validas.forEach((v) => {
      const p = parecido(d, v);
      if (p > mejor.parecido) mejor = { parecido: p, dicho: d };
    }));
    const nota = mejor.parecido >= 0.85 ? 'bien' : mejor.parecido >= 0.6 ? 'casi' : 'mal';
    return { ...mejor, nota };
  }

  function escuchar(lang, { maximo = 7000 } = {}) {
    return new Promise((ok, ko) => {
      if (!Reconocedor) { ko(new Error('Tu navegador no reconoce la voz (prueba con Chrome, Edge o Safari).')); return; }
      parar();
      const r = new Reconocedor();
      r.lang = lang;
      r.interimResults = false;
      r.maxAlternatives = 5;
      r.continuous = false;
      activo = r;
      let resuelto = false;
      const fin = (f) => { if (!resuelto) { resuelto = true; activo = null; f(); } };
      const corte = setTimeout(() => { try { r.stop(); } catch { /* ya parado */ } }, maximo);
      r.onresult = (e) => {
        clearTimeout(corte);
        const res = e.results[0];
        fin(() => ok([...res].map((x) => x.transcript.trim())));
      };
      r.onerror = (e) => {
        clearTimeout(corte);
        const motivo = {
          'not-allowed': 'Sin permiso para usar el micrófono: actívalo en el candado de la barra de direcciones.',
          'no-speech': 'No he oído nada. Acércate al micrófono y vuelve a probar.',
          network: 'El reconocimiento de voz de este navegador necesita conexión a internet.',
          'language-not-supported': 'Tu navegador no reconoce este idioma.'
        }[e.error] || `No se pudo escuchar (${e.error}).`;
        fin(() => ko(new Error(motivo)));
      };
      r.onend = () => { clearTimeout(corte); fin(() => ko(new Error('No he oído nada. Vuelve a probar.'))); };
      try { r.start(); } catch (e) { fin(() => ko(e)); }
      document.dispatchEvent(new CustomEvent('lingo:escuchando', { detail: { si: true } }));
    }).finally(() => document.dispatchEvent(new CustomEvent('lingo:escuchando', { detail: { si: false } })));
  }
  function parar() { if (activo) { try { activo.abort(); } catch { /* ya parado */ } activo = null; } }

  /* Botón de micrófono (lo usan práctica y diálogos) */
  const icono = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V22h2v-3.08A7 7 0 0 0 19 12h-2z"/></svg>';

  return { disponible: () => !!Reconocedor, escuchar, parar, parecido, veredicto, icono, hay: !!L };
})();
