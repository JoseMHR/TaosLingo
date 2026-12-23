/* =====================================================================
   TaosLingo — mando a distancia de Chrome para probar la web de verdad
   (clics, localStorage, service worker, móvil), sin dependencias: habla
   con Chrome por su protocolo de depuración (CDP) con el WebSocket de Node.

     const { abrir } = require('./navegador');
     const p = await abrir({ ancho: 375, alto: 800, movil: true });
     await p.ir('http://localhost:8642/index.html');
     await p.clic('[data-idiomaspanel]');
     const n = await p.eval("return document.querySelectorAll('.concepto').length");
     await p.captura('/tmp/x.png');
     p.errores   // excepciones y console.error recogidos
     await p.cerrar();

   Cada abrir() usa un perfil limpio (localStorage vacío = primera visita).
   ===================================================================== */
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function abrir({ ancho = 1280, alto = 860, movil = false } = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'taos-chrome-'));
  const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--remote-debugging-port=0', `--user-data-dir=${dir}`,
    '--no-first-run', '--no-default-browser-check', 'about:blank']);
  const wsNavegador = await new Promise((ok, ko) => {
    let buf = '';
    const limite = setTimeout(() => ko(new Error('Chrome no arrancó')), 20000);
    proc.stderr.on('data', (d) => {
      buf += d;
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) { clearTimeout(limite); ok(m[1]); }
    });
  });
  const puerto = new URL(wsNavegador).port;
  const pagina = (await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json()).find((t) => t.type === 'page');
  const ws = new WebSocket(pagina.webSocketDebuggerUrl);
  await new Promise((ok) => ws.addEventListener('open', ok));

  let id = 0;
  const pendientes = new Map();
  const errores = [];
  const erroresNavegador = [];
  let cargada = false;
  ws.addEventListener('message', (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pendientes.has(d.id)) {
      const { ok, ko } = pendientes.get(d.id);
      pendientes.delete(d.id);
      if (d.error) ko(new Error(d.error.message)); else ok(d.result);
      return;
    }
    if (d.method === 'Page.loadEventFired') cargada = true;
    if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') erroresNavegador.push(d.params.entry);
    if (d.method === 'Runtime.exceptionThrown') {
      const x = d.params.exceptionDetails;
      errores.push(x.exception?.description?.split('\n')[0] || x.text);
    }
    if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') {
      errores.push(d.params.args.map((a) => a.value ?? a.description).join(' '));
    }
  });
  const cmd = (method, params = {}) => new Promise((ok, ko) => {
    const i = ++id;
    pendientes.set(i, { ok, ko });
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  await cmd('Page.enable');
  await cmd('Runtime.enable');
  await cmd('Log.enable');
  await cmd('Emulation.setDeviceMetricsOverride', { width: ancho, height: alto, deviceScaleFactor: movil ? 2 : 1, mobile: movil });
  if (movil) await cmd('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

  const p = {
    errores,
    erroresNavegador,
    esperar,
    /* Acceso directo al protocolo (p. ej. Emulation.setCPUThrottlingRate para simular un móvil lento) */
    cdp: cmd,
    /* Navega y espera al evento load + un margen para los repintados */
    async ir(url, { margen = 700 } = {}) {
      cargada = false;
      await cmd('Page.navigate', { url });
      for (let t = 0; t < 150 && !cargada; t++) await esperar(100);
      await esperar(margen);
    },
    /* Ejecuta código en la página (cuerpo de una función async: usa return) */
    async eval(cuerpo) {
      const r = await cmd('Runtime.evaluate', { expression: `(async () => { ${cuerpo} })()`, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    },
    async clic(sel, { margen = 350 } = {}) {
      const ok = await p.eval(`const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return false; e.scrollIntoView({ block: 'center' }); e.click(); return true;`);
      if (!ok) throw new Error(`no existe el elemento ${sel}`);
      await esperar(margen);
    },
    /* Escribe en un input y lanza input/change (para formularios) */
    async escribir(sel, texto) {
      const ok = await p.eval(`const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return false; e.focus(); e.value = ${JSON.stringify(texto)}; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return true;`);
      if (!ok) throw new Error(`no existe el elemento ${sel}`);
    },
    async captura(ruta, { completa = false } = {}) {
      const r = await cmd('Page.captureScreenshot', { format: 'png', captureBeyondViewport: completa });
      fs.writeFileSync(ruta, Buffer.from(r.data, 'base64'));
    },
    async cerrar() {
      try { ws.close(); } catch { /* ya cerrado */ }
      proc.kill();
      await esperar(300);
      fs.rmSync(dir, { recursive: true, force: true });
    }
  };
  return p;
}

module.exports = { abrir, esperar };
