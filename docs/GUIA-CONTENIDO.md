# TaosLingo: guía de contenido

> Reglas para escribir conceptos (a mano o con IA) de forma que todo sea comparable entre idiomas. Léela antes de añadir o revisar contenido en `datos/`.

## 1. La unidad: el concepto
Un concepto es **una idea** con su forma en cada idioma. Se compara poniendo las formas en paralelo.

```js
{
  id: 'adios', nivel: 1,                      // id único en todo TaosLingo (kebab-case, en español, sin tildes)
  sentido: 'al despedirse',                   // opcional: aclara el significado si el español es ambiguo
  nota: 'Nota general, en español',           // opcional: lo que vale para todos los idiomas
  ver: ['hasta-manana'],                      // opcional: conceptos relacionados
  es: 'Adiós',                                // forma simple: solo texto
  de: { t: 'Auf Wiedersehen', reg: 'cortes',  // forma completa
        alt: [{ t: 'Tschüss', reg: 'informal' }] },
  ko: { t: '안녕히 가세요', rom: 'annyeonghi gaseyo', reg: 'cortes',
        lit: 'vaya en paz', nota: 'Se lo dices al que se va.' }
}
```

### Campos del concepto
| Campo | Obligatorio | Qué es |
|---|---|---|
| `id` | sí | Único en todo TaosLingo, kebab-case, en español sin tildes |
| `nivel` | sí | Importancia **dentro de su tema**: 1 imprescindible · 2 básico · 3 ampliación. (El nivel MCER, A1 o A2, es del tema y va en el catálogo: §3) |
| `tipo` | solo en estructuras | `frase` (defecto en Frases) · `palabra` (defecto en Vocabulario) · `patron` · `regla` |
| `grupo` | no | Subtítulo dentro del tema ("Del 0 al 10") |
| `sentido`, `nota`, `ver` | no | Ver ejemplo |
| `ejemplos` | no | Lista de mini-conceptos sin id (mismo formato por idioma). Para patrones y reglas |
| `es`, `en`, `fr`… | `es` sí | Forma en cada idioma (texto o objeto) |

### Campos de una forma (por idioma)
| Campo | Cuándo | Qué es |
|---|---|---|
| `t` | siempre | La forma principal (ver §2) |
| `rom` | **obligatorio en ja, ko, zh** | Romanización: Hepburn con macrones y `n'` ante vocal o y (ja); Romanización Revisada (ko), que refleja la pronunciación real: asimilación nasal (박물관 *bangmulgwan*), ㄹ entre vocales = *r*, aspiración (ㅎ), y **no** marca las consonantes tensas; pinyin con tonos (zh), con el cambio de tono de 一/不 escrito (*yíxià*, *bú shì*) y **una sílaba por carácter** (el 儿 del erhua va con la anterior: 那儿 *nàr*). El auditor comprueba esto último |
| `lec` | ja, si hay kanji | Lectura en hiragana |
| `pron` | opcional | Pronunciación figurada para hispanohablantes, con tilde en la sílaba fuerte: `gúten mórguen` |
| `reg` | si no es neutro | `cortes` · `neutro` · `informal` |
| `gen` | **obligatorio en sustantivos** de es, fr, it, de | `m` · `f` · `n` · `mf` · `pl`. **`pl` solo en alemán**: sustantivo que solo existe en plural y por eso no muestra género (die Eltern). En es/fr/it un plural sí tiene género: *las gafas* `f`, *les vacances* `f`, *i compiti* `m`. Un sustantivo = la forma `es` lleva `gen` |
| `pl` | sustantivos en alemán | Plural con artículo: `die Hunde` |
| `sinpl` | `true` si el sustantivo no tiene plural real (nombres de masa, colectivos) | solo cuando procede; el validador deja de exigir `pl` |
| `lit` | cuando ayuda a recordar | Traducción literal: 再见 → «otra vez ver» |
| `nota` | cuando hay algo que saber | En español, una o dos frases |
| `aprox` | si no hay equivalente exacto | `true` → sale "≈ no exacto" |
| `alt` | variantes | Lista de formas: otro registro, otra zona (`zona: 'Reino Unido'`), otro hablante (`nota: 'si lo dice una mujer'`) |
| `zona` | en una variante regional | País o región |
| `rev` | al revisar | `ia` (defecto) · `repasado` · `cruzado` · `nativo` (ver §5) |
| `formas` | verbos irregulares | Presente de las personas que cambian: `[{ e: 'yo', t: 'me siento' }, { e: 'tú', t: 'te sientas' }]`. La app lo enseña bajo la forma |
| `ej`, `ejrom` | palabras de nivel 1 | Ejemplo de uso (§4d) |

## 2. Reglas editoriales (las decisiones que lo hacen comparable)
1. **Forma principal = la cortés-segura**: la que no queda mal con un desconocido o un cliente. Si la neutra ya es segura (你好, Hello), va la neutra. La informal, en `alt`.
2. **Una forma principal por idioma**. Lo demás (registros, regiones, quién lo dice), en `alt`. Máximo 3 variantes: solo las que de verdad se usan.
3. **Sustantivos con artículo** en es, fr, it y de (`el perro`, `der Hund`); en inglés sin artículo (`dog`). Con `l'` el género solo se ve en `gen`: por eso es obligatorio.
4. **Variedades de referencia**: español de España (Latinoamérica en `alt` con `zona` si cambia la palabra), inglés de EE. UU. (Reino Unido en `alt` si cambia), francés de Francia, alemán de Alemania, japonés estándar, coreano de Seúl, mandarín continental en simplificado (tradicional en `alt` con `zona: 'Taiwán'` solo si cambia).
5. **Si no hay equivalente, no se fuerza**: se pone lo que se dice en esa situación, `aprox: true` y una `nota` que lo explique (Bonjour vale para "buenos días" y "hola"; en coreano no hay "buenos días").
6. **Notas cortas y útiles**: cultura, trampas, cuándo usarlo. Nada de gramática larga (eso va en Estructuras).
7. **Patrones**: el hueco es `___` en `t` y en `rom` de todos los idiomas. Siempre con 1-3 `ejemplos` completos: el hueco no se rellena solo, porque artículos, casos y partículas cambian (`einen Kaffee`, `コーヒーを`).
8. **Reglas**: `t` es la fórmula (`ne + verbo + pas`), `nota` la explicación en una línea y al menos un ejemplo.
9. **Compartible**: nada de empresas, clientes, proyectos ni personas reales (el revisor lo comprueba). Nombres de apps de uso común solo si son *la* forma natural de decirlo («¿Tienes WhatsApp?»).
10. **Puntuación china y japonesa de ancho completo** en el texto (`？` `！` `，` `。`), nunca la latina; en `rom`/`ejrom`, la latina o ninguna.
11. **Una idea, un concepto**: si una frase ya existe en otro tema, no se copia: se enlaza con `{ ref: 'id' }` (§3). El revisor avisa de los textos en español repetidos con el mismo `sentido`.

## 3. El tema (fichero)
`datos/<sección>/<id-del-tema>.js`. El título, la importancia (`nivel`), el **nivel MCER** (`mcer: 'A2'`; sin él, A1) y la meta viven en `datos/catalogo.js` (no se repiten aquí). Cada tema del catálogo va en una etapa de `datos/ruta.js` del mismo nivel MCER (el revisor lo exige).

```js
LINGO.tema('saludos', {
  claves: { ja: 'Lo que hay que saber de este tema en japonés', fr: '…' },  // opcional, 1 frase por idioma
  rev: { de: 'nativo' },                                                     // opcional, revisión del tema entero
  items: [
    /* conceptos, del más útil al menos útil */
    { ref: 'donde-hay-un-cajero', grupo: 'El cajero' }   // concepto que vive en otro tema: se ve aquí, pero existe una vez
  ]
});
```
Orden de los conceptos: primero los de nivel 1, después por frecuencia de uso real.
Una `ref` solo admite `ref` y `grupo`. El concepto se edita en su tema dueño; aquí se ve igual, se practica una sola vez y cuenta una sola vez en el progreso.

## 4. La ficha de un idioma
`datos/fichas/<idioma>.js` (cualquier idioma, también `es`: la base es elegible) con los 6 bloques fijos de `LINGO.bloquesFicha` (mismos en todos, para compararlos): cómo suena, cómo se escribe, la gramática en 5 minutos, trato y cultura, trampas para hispanohablantes (falsos amigos), por dónde seguir (examen oficial y recursos). 2-4 frases por bloque.

## 4b. El diálogo
`datos/dialogos/<grupo>.js` — cada fichero reúne los diálogos de un grupo (`grupo: '…'` en cada uno). Conversaciones modelo de 6-10 turnos entre dos hablantes: `A` eres tú (el viajero/estudiante), `B` el nativo. Cada turno lleva `quien` ('A'/'B'), `rol` opcional en español ('Camarera', 'Taxista'…) y una forma por idioma como las frases (mismas reglas: cortesía adecuada a la situación, `rom`/`lec` en ja/ko/zh). Conserva quién hace qué y para qué: devolver un producto no es lo mismo que pedir un reembolso. Si adaptas monedas, horarios o condiciones, comprueba que los turnos sigan encajando y aclara que son ejemplos, no reglas generales. En una consulta ficticia se practica cómo describir síntomas y pedir aclaraciones, sin presentar dosis o plazos inventados como indicaciones médicas.

```js
LINGO.dialogo('en-la-cafeteria', {
  grupo: 'De viaje', nivel: 1, duracion: '1 min',
  titulo: 'En la cafetería', resumen: 'Pedir café y comida, preguntar el precio y pagar.',
  turnos: [
    { quien: 'B', rol: 'Camarera', es: '…', en: { t: '…' }, ja: { t: '…', lec: '…', rom: '…' }, /* … */ },
    { quien: 'A', es: '…' /* … */ }
  ]
});
```

## 4c. El alfabeto o tabla de sonidos
`datos/alfabetos/<idioma-o-familia>.js` — signos con audio al pulsar. Cada item: `t` el signo, `rom` su sonido romanizado, `nota` opcional corta, `ej` opcional `{ t, rom?, es }` una palabra de ejemplo. El campo `notas` del alfabeto (array) son las 3-5 cosas que hay que saber del sistema (qué es una sílaba, qué es el batchim…).

```js
LINGO.alfabeto('ja-hiragana', {
  idioma: 'ja', titulo: 'Hiragana', resumen: '…', notas: ['…'],
  secciones: [{ nombre: 'Vocales', items: [{ t: 'あ', rom: 'a', ej: { t: 'あめ', rom: 'ame', es: 'lluvia' } }] }]
});
```

## 4d. Ejemplos de uso en palabras
Las palabras nivel 1 llevan un ejemplo de uso por idioma en su forma: `ej` la frase en ese idioma (corta, máx. 8 palabras, natural, que use la palabra) y `ejrom` su romanización en ja/ko/zh. En verbos, conjuga en presente respetando las irregularidades de las notas.

```js
es: { t: 'la casa', gen: 'f', ej: 'Vivo en una casa pequeña.' },
ja: { t: '家', lec: 'いえ', rom: 'ie', ej: '家は小さいです。', ejrom: 'ie wa chiisai desu.' },
```

## 5. Validación del contenido (de IA a nativo)
| Estado | Quién | Cómo |
|---|---|---|
| `ia` (defecto) | Un modelo genera el tema con estas reglas | — |
| `repasado` | Un **segundo agente del mismo modelo** revisa el fichero forma a forma como profesor nativo (corrección, romanización, naturalidad, notas ciertas) y corrige | `rev: { es: 'repasado', … }` en el tema. Las dudas que no puede resolver quedan en la `nota` como «Comprobar con un nativo: …» |
| `cruzado` | Otro modelo **de otra familia** revisa el fichero | Las discrepancias se corrigen o se marcan con `nota` |
| `nativo` | Un compañero nativo revisa su idioma | `rev: { de: 'nativo' }` en el tema |

Lo que más corrigió el repaso (primera pasada, 99 temas): romanización coreana (asimilación, ㄹ entre vocales, consonantes tensas), cambio de tono de 一/不 en el pinyin, notas culturales exageradas o falsas, `gen: 'pl'` mal usado en es/fr/it y formas principales de libro de texto. Para ver qué queda pendiente: `grep -rn "Comprobar con un nativo" datos/`.

## 6. Plantilla de encargo para generar un tema con IA
> Genera el fichero `datos/<sección>/<id>.js` de TaosLingo para el tema "<título>" (<resumen>), con <meta> conceptos ordenados por utilidad, en es, en, fr, it, de, ja, ko, zh. Sigue al pie de la letra `docs/GUIA-CONTENIDO.md` (forma principal cortés-segura, variantes en `alt`, `rom` en ja/ko/zh, `gen` y artículo en sustantivos, `pl` en alemán, `aprox` + `nota` cuando no haya equivalente, notas cortas en español). Añade `claves` solo donde haya algo que de verdad sorprenda. No inventes: si dudas de una forma, deja una `nota` diciendo qué hay que comprobar.

**Cuidado con los apóstrofos**: en las cadenas con comillas simples, el apóstrofo francés/italiano/inglés se escapa con **una sola** barra: `s\'il vous plaît`, `l\'uomo`, `I\'m`. NUNCA `\\'` (doble barra): eso rompe el fichero entero. Tras escribir, comprueba `node --check <fichero>`.

Después: `node _herramientas/revisar.js` hasta `RESULTADO: OK` y `node _herramientas/auditar.js` sin problemas (detecta inconsistencias lingüísticas mecánicas: artículo que no concuerda con `gen`, kanji sin `lec`, katakana perdido en `lec`, pinyin sin tonos).
