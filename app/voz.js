/* =====================================================================
   TaosLingo — audio con la síntesis de voz del navegador (Web Speech API).
   Sin ficheros de audio: usa las voces instaladas en el sistema operativo
   (si un idioma no suena, hay que instalar su voz en el sistema).
   Emite el evento 'lingo:voz' en document con { hablando: true|false }
   al empezar y al terminar (o parar) lo que haya en cola.
   ===================================================================== */
window.LINGO.voz = (() => {
  const s = window.speechSynthesis;
  let voces = [];
  let vigilancia = null;
  const cargar = () => { voces = s ? s.getVoices() : []; };
  if (s) { cargar(); s.addEventListener('voiceschanged', cargar); }
  /* Voz elegida a mano en Opciones (localStorage 'lingo.voces': { 'es-ES': 'nombre de voz' });
     si no hay, la primera del idioma que ofrezca el sistema */
  const manual = () => { try { return JSON.parse(localStorage.getItem('lingo.voces')) || {}; } catch { return {}; } };
  const elegir = (lang) => {
    const l = lang.toLowerCase();
    const delIdioma = voces.filter((v) => v.lang.replace('_', '-').toLowerCase() === l
      || v.lang.toLowerCase().startsWith(l.slice(0, 2)));
    const elegida = manual()[lang];
    return delIdioma.find((v) => v.name === elegida) || delIdioma[0];
  };
  const avisar = (hablando) => document.dispatchEvent(new CustomEvent('lingo:voz', { detail: { hablando } }));
  /* Los eventos de fin de cada frase no son fiables al cancelar: se vigila el estado */
  const vigilar = () => {
    if (vigilancia) return;
    avisar(true);
    vigilancia = setInterval(() => {
      if (s.speaking || s.pending) return;
      clearInterval(vigilancia);
      vigilancia = null;
      avisar(false);
    }, 200);
  };
  return {
    disponible: () => !!s,
    hablando: () => !!vigilancia,
    parar: () => { if (s) s.cancel(); },
    /* Voces de un idioma para elegir en Opciones; y cuáles no tienen ninguna instalada */
    delIdioma: (lang) => {
      const l = lang.toLowerCase();
      return voces.filter((v) => v.lang.replace('_', '-').toLowerCase() === l || v.lang.toLowerCase().startsWith(l.slice(0, 2)));
    },
    decir(lang, texto, { cola = false, lento = false } = {}) {
      if (!s || !texto) return;
      if (!cola) s.cancel();
      const u = new SpeechSynthesisUtterance(texto.replace(/_{3,}/g, '…'));
      u.lang = lang;
      const v = elegir(lang);
      if (v) u.voice = v;
      u.rate = lento ? 0.6 : 0.9;
      s.speak(u);
      vigilar();
    }
  };
})();
