/* =====================================================================
   TaosLingo — fondo animado: manchas de color que derivan, malla y una
   "red de letras" (glifos de los idiomas que flotan y se enlazan, y se
   acercan al puntero). Se mueve solo si <html data-animacion="si">
   (interruptor "Animación"; por defecto, no si el sistema pide menos movimiento).
   ===================================================================== */
window.LINGO.fondo = (() => {
  const raiz = document.documentElement;
  const GLIFOS = 'ñáéçßüöèàòœæ¿¡あかさなはまやらわ日本語字文한글말안녕你好中学人ÄÉÑ'.split('');
  const COLORES = ['#5b9dff', '#4fd6ff', '#8fb6ff', '#a78bfa'];
  const red = { activa: false, puntos: [], ctx: null, lienzo: null, raf: 0, raton: null };

  function montar() {
    const fondo = document.createElement('div');
    fondo.className = 'fondo';
    fondo.setAttribute('aria-hidden', 'true');
    fondo.innerHTML = '<div class="mancha m1"></div><div class="mancha m2"></div><div class="mancha m3"></div><div class="mancha m4"></div><div class="malla"></div><canvas></canvas>';
    document.body.prepend(fondo);
    red.lienzo = fondo.querySelector('canvas');
    red.ctx = red.lienzo.getContext('2d');
    window.addEventListener('resize', redimensionar);
    window.addEventListener('pointermove', (e) => { red.raton = { x: e.clientX, y: e.clientY }; });
    document.addEventListener('pointerleave', () => { red.raton = null; });
    document.addEventListener('visibilitychange', () => (document.hidden ? parar() : arrancar()));
    redimensionar();
    arrancar();
  }

  function redimensionar() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    red.lienzo.width = w * dpr;
    red.lienzo.height = h * dpr;
    red.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, (w * h) / 20000));
    red.puntos = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      g: GLIFOS[Math.floor(Math.random() * GLIFOS.length)],
      t: 11 + Math.random() * 13,
      c: COLORES[Math.floor(Math.random() * COLORES.length)],
      a: 0.12 + Math.random() * 0.22
    }));
    if (!red.activa) pintar();
  }

  function pintar() {
    const { ctx, puntos: p, raton } = red;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const lejos = 150 * 150;
    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < p.length; i++) {
      const a = p[i];
      for (let j = i + 1; j < p.length; j++) {
        const b = p[j];
        const d2 = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
        if (d2 < lejos) {
          ctx.globalAlpha = (1 - d2 / lejos) * 0.2;
          ctx.strokeStyle = '#5b9dff';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      if (raton) {
        const d2 = (a.x - raton.x) ** 2 + (a.y - raton.y) ** 2;
        if (d2 < lejos * 1.6) {
          ctx.globalAlpha = (1 - d2 / (lejos * 1.6)) * 0.5;
          ctx.strokeStyle = '#4fd6ff';
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(raton.x, raton.y); ctx.stroke();
        }
      }
      ctx.globalAlpha = a.a;
      ctx.fillStyle = a.c;
      ctx.font = `600 ${a.t}px "Hiragino Sans", "Apple SD Gothic Neo", "PingFang SC", sans-serif`;
      ctx.fillText(a.g, a.x, a.y);
    }
    ctx.globalAlpha = 1;
  }

  function paso() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    red.puntos.forEach((a) => {
      if (red.raton) {   // atracción suave hacia el puntero
        const dx = red.raton.x - a.x;
        const dy = red.raton.y - a.y;
        const d = Math.hypot(dx, dy);
        if (d < 220 && d > 30) { a.x += (dx / d) * 0.25; a.y += (dy / d) * 0.25; }
      }
      a.x += a.vx; a.y += a.vy;
      if (a.x < -20) a.x = w + 20; else if (a.x > w + 20) a.x = -20;
      if (a.y < -20) a.y = h + 20; else if (a.y > h + 20) a.y = -20;
    });
    pintar();
    red.raf = requestAnimationFrame(paso);
  }

  function arrancar() {
    if (red.activa || !red.ctx || raiz.dataset.animacion !== 'si' || document.hidden) return;
    red.activa = true;
    red.raf = requestAnimationFrame(paso);
  }
  function parar() { red.activa = false; cancelAnimationFrame(red.raf); }

  montar();
  return {
    poner(si) {
      raiz.dataset.animacion = si ? 'si' : 'no';
      if (si) arrancar(); else { parar(); pintar(); }
    }
  };
})();
