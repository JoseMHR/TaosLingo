<div align="center">

# TaosLingo

**Ocho idiomas, un mismo concepto. Compáralos lado a lado y aprende lo imprescindible para defenderte desde el primer día.**

![Licencia MIT](https://img.shields.io/badge/licencia-MIT-4fd6ff?style=flat-square)
![Sin dependencias](https://img.shields.io/badge/dependencias-0-3ecf8e?style=flat-square)
![Niveles](https://img.shields.io/badge/MCER-A1%20%C2%B7%20A2-a78bfa?style=flat-square)
![Idiomas](https://img.shields.io/badge/idiomas-8-ff8fd0?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-offline-5b9dff?style=flat-square)

<img src="docs/img/portada.jpg" alt="Portada de TaosLingo" width="880">

</div>

---

## ¿Qué es?

TaosLingo es una web de aprendizaje de idiomas que parte de una idea sencilla: **un concepto, ocho formas**. Eliges tu idioma base y los que quieres estudiar, y cada frase, palabra o estructura aparece en todos a la vez, con su pronunciación, sus variantes y los avisos para no meter la pata.

Cubre los niveles **A1 y A2 del Marco Común Europeo** en **español, inglés, francés, italiano, alemán, japonés, coreano y chino mandarín**. Es una página estática: se abre con doble clic en `index.html`, no necesita servidor, cuenta ni conexión, y no recoge ningún dato.

<table>
<tr>
<td width="50%"><img src="docs/img/comparador.jpg" alt="Comparador de idiomas"></td>
<td width="50%"><img src="docs/img/dialogo.jpg" alt="Diálogo en modo rol"></td>
</tr>
<tr>
<td align="center"><sub><b>Comparador</b>: cada concepto en todos tus idiomas, con romanización, notas y audio</sub></td>
<td align="center"><sub><b>Modo rol</b>: tu parte del diálogo tapada, con micrófono para comprobarte</sub></td>
</tr>
</table>

## Qué incluye

| | |
|---|---|
| **2.392 conceptos** | 663 frases, 1.710 palabras y 132 estructuras gramaticales, todos en los ocho idiomas |
| **135 temas** | 99 de nivel A1 y 36 de nivel A2, organizados por situación, temática y gramática |
| **30 diálogos** | Conversaciones modelo de viaje y de vida diaria, con modo rol |
| **7 alfabetos** | Hiragana, katakana, hangul, pinyin y los sonidos difíciles de inglés, francés y alemán |
| **8 fichas de idioma** | Cómo suena, cómo se escribe, gramática en cinco minutos, cultura y trampas para hispanohablantes |
| **Ruta de estudio** | 8 etapas y 50 objetivos «puedo…» que dicen qué aprender y en qué orden |

## Para aprender, no solo para consultar

- **Comparación real**: una idea en paralelo en cada idioma, con notas cuando no hay equivalente exacto.
- **Lección del día**: cuatro conceptos nuevos de la ruta, tus repasos pendientes y un diálogo en modo rol.
- **Práctica con repetición espaciada** en siete modos: decir, entender, escuchar, elegir, escribir, dictado y *dilo en voz alta* con reconocimiento de voz.
- **Experiencia y niveles por idioma**, medidor A1/A2, rachas y 25 insignias.
- **✓ Ya lo sé**: marca lo que dominas; la app te lo vuelve a preguntar más adelante para confirmarlo.
- **Tonos del chino en color**, audio con las voces de tu sistema y modo de audio lento.
- **Buscador** que entiende cualquier idioma y su romanización (`ohayo`, `nihao`, `あ`).
- **Mis frases**: guarda tus favoritas e imprime una chuleta para el viaje.
- **Tema claro y oscuro**, adaptado a escritorio y móvil.
- **Instalable y sin conexión** cuando se sirve por HTTP(S).

<p align="center"><img src="docs/img/movil.jpg" alt="TaosLingo en el móvil" width="280"></p>

## Cómo usarlo

**Lo más simple:** descarga el proyecto y abre `index.html` en tu navegador.

**Como app instalable** (con conexión, caché y modo sin conexión):

```bash
python3 -m http.server 8642      # o: npm run servir
# abre http://localhost:8642 y usa «Instalar» en el menú de Chrome o Edge
```

> El micrófono y los avisos de racha dependen del navegador: funcionan en Chrome, Edge y Safari; Firefox no ofrece reconocimiento de voz.

## Estructura

```
├── index.html            la web (página única)
├── sw.js · manifest      instalación y modo sin conexión
├── sitemap.xml           mapa del sitio para buscadores (generado)
├── app/                  interfaz y lógica (JavaScript sin frameworks)
├── datos/                todo el contenido: catálogo, ruta, frases, vocabulario,
│                         estructuras, diálogos, alfabetos y fichas
├── _herramientas/        validadores y pruebas de navegador
└── docs/                 guía de contenido y capturas
```

Sin build, sin bundler y sin dependencias: HTML, CSS y JavaScript que se leen tal cual.

## Decisiones de diseño

| Decisión | Motivo |
|---|---|
| **El concepto es la unidad**, no la palabra ni el idioma | Los idiomas no casan 1:1; `aprox`, `alt` y `nota` absorben las diferencias. |
| Forma principal **cortés y segura**, la informal como variante | Nunca queda mal con un desconocido o un cliente. |
| Dos ejes: **importancia** (1-3) y **nivel MCER** (A1/A2) | «Imprescindible» y «básico» no significan lo mismo que A1 y A2. |
| **Referencias** entre temas en vez de copias | Una idea existe una sola vez y se practica y cuenta una vez. |
| Todo el contenido se carga al abrir | ~220 ms en un móvil lento simulado con 2.392 conceptos; `probar` avisa si pasa de 900 ms. |
| Audio y micrófono con las APIs del navegador | Cero dependencias y cero ficheros de audio. |
| **A1 y A2, de momento** | En B1 la gramática diverge mucho y los errores de IA son sutiles: antes hace falta revisión nativa. |

La web da la base: reconocer, decir, pronunciar y recordar. Conversar a velocidad real exige practicar con personas, y leer japonés, coreano o chino exige aprender su escritura.

## Calidad del contenido

El contenido se ha creado con asistencia de IA y **pasado por una segunda revisión forma a forma** (romanización, naturalidad, notas culturales y equivalencias de sentido). Es una base muy cuidada, pero **todavía no la ha validado un panel de hablantes nativos**. Las dudas que quedan están marcadas en el propio texto como `Comprobar con un nativo` y se listan con:

```bash
grep -rn "Comprobar con un nativo" datos/
```

Si encuentras un error, el botón **⚠ Algo está mal aquí** de cada concepto te ayuda a anotarlo, y las correcciones son bienvenidas.

## Desarrollo

Necesitas **Node.js 22 o superior**. Las pruebas de navegador usan Google Chrome (define `CHROME` si no está en la ruta por defecto de macOS).

```bash
npm run revisar        # valida estructura y cobertura; regenera la lista de datos y sitemap.xml
npm run auditar        # consistencia lingüística: géneros, kana, pinyin, puntuación
npm run probar         # pruebas de navegador en escritorio y móvil (file://)
npm run probar:todo    # además abre los 135 temas uno a uno
```

Antes de aceptar contenido nuevo, `revisar` debe terminar en `RESULTADO: OK`, `auditar` sin problemas y `probar` en `PRUEBAS: OK`.

**Añadir contenido:** cada tema es un fichero en `datos/` y `revisar` lo publica. Las reglas (formas, romanización, registro, ejemplos y referencias entre temas) están en [`docs/GUIA-CONTENIDO.md`](docs/GUIA-CONTENIDO.md).


## Siguientes pasos

- Revisión por hablantes nativos, empezando por la romanización coreana y las dudas marcadas.
- Exportar un tema a CSV para que lo revise alguien sin tocar código.
- Un modo de práctica para ordenar las palabras de una frase.
- Nivel B1, cuando A1 y A2 estén validados. Y portugués, una vez decidido cómo abarcar PT-PT y PT-BR.

## Autoría

Diseñado y creado por **José Manuel Heredia Reyes**, con asistencia de IA para generar y revisar parte del contenido.

## Licencia

Publicado bajo la [licencia MIT](LICENSE): puedes usarlo, copiarlo y adaptarlo manteniendo el aviso de autoría.
