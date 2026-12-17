---
name: AR Creaciones
description: "Bisutería artesanal hecha a mano en Caracas: sistema editorial cálido en papel marfil, verde trébol y pan de oro."
colors:
  papel-marfil: "#faf9f6"
  blanco-papel: "#ffffff"
  piedra-caliza: "#f4f3ef"
  lino-crudo: "#e7e2d8"
  tinta-imprenta: "#242424"
  gris-piedra: "#6e665c"
  trebol: "#1f8a4c"
  trebol-profundo: "#176b3b"
  cacao-caracas: "#5a4636"
  cacao-tostado: "#2a211b"
  pan-de-oro: "#a67c37"
typography:
  display:
    fontFamily: "Cormorant Garamond, Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.6rem, 5.6vw, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Cormorant Garamond, Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(2rem, 3.6vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Cormorant Garamond, Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "1.35rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  quote:
    fontFamily: "Cormorant Garamond, Playfair Display, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.25rem, 2vw, 1.55rem)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
  body:
    fontFamily: "Inter, Montserrat, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "0em"
  lead:
    fontFamily: "Inter, Montserrat, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1rem, 1.1vw, 1.1rem)"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0em"
  eyebrow:
    fontFamily: "Inter, Montserrat, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 500
    lineHeight: 1.7
    letterSpacing: "0.26em"
  label:
    fontFamily: "Inter, Montserrat, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 500
    lineHeight: 1.7
    letterSpacing: "0.18em"
rounded:
  sm: "2px"
spacing:
  gutter: "1.5rem"
  container-max: "1180px"
  section-y: "clamp(4.5rem, 9vw, 7.5rem)"
  section-head-y: "clamp(2.5rem, 5vw, 4rem)"
  gallery-gap: "clamp(1.4rem, 2.6vw, 2.4rem)"
  action-gap: "0.85rem"
components:
  button-primary:
    backgroundColor: "{colors.trebol}"
    textColor: "{colors.blanco-papel}"
    rounded: "{rounded.sm}"
    padding: "1rem 1.9rem"
  button-primary-hover:
    backgroundColor: "{colors.trebol-profundo}"
    textColor: "{colors.blanco-papel}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cacao-caracas}"
    rounded: "{rounded.sm}"
    padding: "1rem 1.9rem"
  button-ghost-hover:
    backgroundColor: "rgba(90, 70, 54, 0.05)"
    textColor: "{colors.cacao-caracas}"
  button-sm:
    rounded: "{rounded.sm}"
    padding: "0.72rem 1.25rem"
  order-card:
    backgroundColor: "{colors.blanco-papel}"
    textColor: "{colors.cacao-caracas}"
    rounded: "{rounded.sm}"
    padding: "0.55rem"
  order-badge:
    backgroundColor: "transparent"
    textColor: "{colors.pan-de-oro}"
    rounded: "{rounded.sm}"
    padding: "0.18rem 0.42rem"
  order-badge-promo:
    backgroundColor: "rgba(31, 138, 76, 0.07)"
    textColor: "{colors.trebol}"
    rounded: "{rounded.sm}"
    padding: "0.18rem 0.42rem"
  order-checkout:
    backgroundColor: "{colors.piedra-caliza}"
    textColor: "{colors.cacao-caracas}"
    rounded: "{rounded.sm}"
    padding: "clamp(1.4rem, 3.5vw, 2.4rem)"
  textarea:
    backgroundColor: "{colors.papel-marfil}"
    textColor: "{colors.tinta-imprenta}"
    rounded: "{rounded.sm}"
    padding: "0.9rem 1rem"
  site-header:
    backgroundColor: "rgba(250, 249, 246, 0.82)"
---

# Design System: AR Creaciones

## Overview

**Creative North Star: "El Taller Iluminado"**

AR Creaciones se ve como un taller de joyería artesanal bañado de luz de día: una mesa de papel marfil donde los cristales, las perlas y las piedras naturales brillan sin artificios, y donde el verde trébol y el pan de oro aparecen como pequeños hallazgos de la mano de Alexa. El sitio no imita una vitrina de lujo ni una tienda por departamentos; se comporta como una hoja editorial bien compuesta que deja que la foto de la pieza y el aire alrededor hagan el trabajo.

Cálido, sereno y confiado: el sistema usa una serif de alto contraste (Cormorant Garamond) para los momentos expresivos, con itálicas en Trébol como único gesto de color en los titulares, e Inter en versalitas espaciadas para las etiquetas y acciones. La jerarquía se construye con escala, espacio y filetes de 1px, no con sombras ni adornos.

Referencia externa nombrada por el cliente: **La Pájara Pinta**. Anti-referencias confirmadas: nada de lujo recargado ni brillos (sin negro + oro, degradados llamativos, neones, sombras pesadas ni tarjetas muy redondeadas); nada de e-commerce genérico (sin insignias de descuento estridentes, banners de urgencia, estética de marketplace ni carrito); nada de minimalismo frío (sin blanco puro dominante, negro puro, todo-sans ni paleta tecnológica gris-azul).

**Key Characteristics:**
- Papel Marfil (#FAF9F6) como campo base y Piedra Caliza (#F4F3EF) para cortes tonales de sección; Cacao Tostado (#2A211B) solo en el pie de página y en overlays oscuros.
- Cormorant Garamond (400/500) para titulares, nombres de pieza y citas; Inter (300–600) para cuerpo, etiquetas y controles.
- Etiquetas en versalitas: Inter 500, mayúsculas, tracking 0.14em–0.28em, casi siempre precedidas por un filete de 28px.
- Rectángulos de radio 2px; los círculos quedan reservados para puntos, anillos decorativos, la insignia del trébol y controles circulares.
- Verde Trébol (#1F8A4C) como acción y énfasis; Pan de Oro (#A67C37) como hilo artesanal fino; nunca como fondos extensos.
- Profundidad plana por capas tonales y bordes de 1px; sombra solo en elementos flotantes o seleccionados y elevación hover máxima de 2px.
- Movimiento contenido: ease `cubic-bezier(0.22, 0.61, 0.36, 1)`, reveals de 0.9s con `translateY(26px)` y soporte completo de `prefers-reduced-motion`.

## Colors

Paleta de papel cálido con dos acentos de oficio: un verde trébol de acción y un pan de oro de hilo fino, ambos montados sobre marfil, piedra y cacao.

### Primary
- **Trébol** (#1F8A4C): relleno del botón primario, énfasis en itálica dentro de titulares serif, borde y halo de la pieza seleccionada, enlaces de texto (`Consultar ↗`), anillo de foco (`:focus-visible`), subrayado animado de la navegación, punto del marquee y fondo de `::selection`.
- **Trébol Profundo** (#176B3B): estado hover del botón primario.

### Secondary
- **Pan de Oro** (#A67C37): etiquetas eyebrow y su filete de 28px, números de la lista de valores, filete izquierdo de la cita, marco desfasado de la foto del hero, subrayado de enlaces en el pie de galería, títulos de columna del footer, insignia de estado neutro (`Stock`), puntos de las notas del hero y acento de la sección de pedido (`order-hint`).

### Neutral
- **Papel Marfil** (#FAF9F6): fondo base de la página, texto sobre fondos oscuros (footer, lightbox, skip link) y fondo del textarea.
- **Blanco Papel** (#FFFFFF): fondo de la franja del marquee, fondo de las tarjetas de pedido y texto del botón primario.
- **Piedra Caliza** (#F4F3EF): superficie tonal de la sección "La marca", fondos de marcos de imagen, panel de checkout y respaldo de las miniaturas del pedido.
- **Lino Crudo** (#E7E2D8): bordes de 1px, divisores, borde inferior del header al hacer scroll, bordes del menú móvil, anillos de la sección de contacto y bordes de tarjetas.
- **Tinta de Imprenta** (#242424): color de texto por defecto del cuerpo y de las etiquetas de formulario.
- **Gris Piedra** (#6E665C): párrafos lead y notas, descripciones de tarjeta, textos auxiliares, metadatos y placeholders de interfaz.
- **Cacao de Caracas** (#5A4636): títulos de tarjeta y de pieza, enlaces de navegación, botón ghost, texto de la cita, etiquetas de formulario y marca verbal (`AR Creaciones`).
- **Cacao Tostado** (#2A211B): fondo del footer y base de los degradados oscuros sobre imagen (overlay de tarjeta); el lightbox usa su propio tono `rgba(26, 21, 17, 0.92)`.

Acentos literales fuera de tokens: error de estado `#A33D2F`, placeholder `#9A9185`, borde de botón ghost y textarea `#D6CEC1`, borde hover de tarjeta de pedido `#CFC6B7`.

### Named Rules

**The Trébol Is a Verb Rule.** El verde Trébol solo aparece para actuar o enfatizar: botones primarios, itálicas de titular, selección, foco y enlaces. Prueba de auditoría: si una superficie verde grande no es un botón primario, es sospechosa.

**The Pan de Oro Thread Rule.** El Pan de Oro se usa como hilo, nunca como sábana: filetes, números, eyebrows, bordes de insignia y subrayados de 1–2px. No rellena fondos ni se usa para texto largo.

## Typography

**Display Font:** Cormorant Garamond (respaldo: Playfair Display, Georgia, Times New Roman, serif) — serif de alto contraste, cargada en 300–600 e itálicas 300–500 desde Google Fonts; da el tono editorial y artesanal.
**Body & Label Font:** Inter (respaldo: Montserrat, system-ui, -apple-system, Segoe UI, sans-serif) — cargada en 300–600; se usa en cuerpo y en todas las etiquetas/controles en mayúsculas espaciadas.

### Hierarchy

- **Display** (Cormorant 400, `clamp(2.6rem, 5.6vw, 4.5rem)`, línea 1.05, tracking -0.01em, máx. 12ch; en ≤1024px máx. 16ch): solo el `h1` del hero. En ≤620px baja a `clamp(2.35rem, 10.5vw, 3.1rem)`.
- **Headline** (Cormorant 400, `clamp(2rem, 3.6vw, 3rem)`, línea 1.05, tracking -0.01em): `h2` de secciones en la landing y en contacto; el `h1` de `pedido.html` usa `clamp(2.5rem, 5.6vw, 4.2rem)` (móvil `clamp(2.2rem, 10vw, 3rem)`) y su `h2` de checkout `clamp(1.8rem, 3vw, 2.5rem)`.
- **Title** (Cormorant 400, 1.35rem, línea 1.05): nombre de pieza en la galería (`h3`), 1.05rem en ≤620px; el nombre en la tarjeta de pedido es Cormorant 1.12rem / línea 1.2 en Cacao de Caracas (1rem en móvil).
- **Quote** (Cormorant itálica 400, `clamp(1.25rem, 2vw, 1.55rem)`, línea 1.4, máx. 40ch): cita de marca, con borde izquierdo de 2px Pan de Oro y padding `1.2rem 0 1.2rem 1.6rem`.
- **Lead** (Inter 400, `clamp(1rem, 1.1vw, 1.1rem)`, línea 1.75, máx. 46ch, Gris Piedra): párrafo introductorio del hero; el lead de pedido usa 0.98rem / línea 1.8 / máx. 60ch.
- **Body** (Inter 400, 1rem, línea 1.7, Tinta de Imprenta): base del documento. Párrafos de "La marca": 0.97rem / máx. 52ch; descripción de tarjeta: 0.78rem / tracking 0.04em / Gris Piedra (0.72rem en móvil); notas legales o auxiliares: 0.75–0.9rem.
- **Eyebrow** (Inter 500, 0.68rem, mayúsculas, tracking 0.26em, línea 1.7, Pan de Oro): etiqueta de sección con filete previo de 28px × 1px y separación 0.85rem; en contacto se centra y oculta el filete.
- **Label / Button / Nav** (Inter 500, mayúsculas): botones a 0.72rem / tracking 0.18em; botón pequeño `.btn-sm` a 0.64rem / 0.14em; enlaces de nav a 0.7rem / 0.18em en Cacao de Caracas; chips de badge a 0.54rem / 0.16em; metadatos a 0.66–0.7rem / 0.16–0.2em.
- **Brand wordmark** (Cormorant 500, 1.42rem en header / 1.32rem base, línea 1, tracking 0.06em, Cacao de Caracas): "AR *Creaciones*"; en footer pasa a Papel Marfil. La tagline es Inter 0.6rem en Gris Piedra (oculta ≤820px).
- **Signature** (Cormorant itálica 0.85rem, tracking 0.02em, 42% de Papel Marfil): firma del footer.

### Named Rules

**The Italic Accent Rule.** El énfasis dentro de un titular serif es siempre una itálica de Cormorant en Trébol, nunca negrita ni Pan de Oro; en el hero, además, lleva un subrayado hecho a mano de 1px al 35% de opacidad.

**The Versalitas Rule.** Toda micro-etiqueta, enlace de acción, botón, badge y enlace de navegación va en Inter 500, mayúsculas y tracking entre 0.14em y 0.28em; no hay micro-etiquetas en caja baja.

## Layout

- **Contenedor:** `width: min(100% - 3rem, 1180px)` centrado (margen lateral de 1.5rem); en ≤620px pasa a `min(100% - 2.2rem, 1180px)` (1.1rem por lado).
- **Ritmo vertical:** secciones con `padding-block: clamp(4.5rem, 9vw, 7.5rem)`; cabecera de sección con `margin-bottom: clamp(2.5rem, 5vw, 4rem)` y separación interna de `clamp(2.5rem, 6vw, 6rem)` en grids de dos columnas.
- **Breakpoints observados:** 1024px (hero y about a una columna; galería a 2; footer a 2 con marca a ancho completo), 1000px (catálogo de pedido de 4 a 2 columnas), 820px (menú móvil; header de 104px a 92px), 620px (ajustes móviles de galería, tipografía y footer a una columna).
- **Header:** fijo, 104px de alto (92px ≤820px), fondo `rgba(250, 249, 246, 0.82)` con `backdrop-filter: blur(14px)`; al hacer scroll (>12px) sube a 0.94 de opacidad y muestra borde inferior Lino Crudo. En ≤820px el nav se vuelve panel fijo bajo el header con enlaces apilados y CTA a ancho completo.
- **Hero:** grid `1.02fr 0.98fr` con gap `clamp(2.5rem, 6vw, 6rem)`; `padding-top: clamp(8rem, 14vw, 11rem)`; un lavado radial cálido `#F1EEE6` ocupa el 46vw derecho detrás de la imagen. Colapsa a una columna en ≤1024px.
- **Marquee:** franja de ancho completo en Blanco Papel con bordes de 1px Lino Crudo arriba y abajo, padding vertical 0.95rem, items duplicados en bucle lineal de 38s.
- **Galería:** 3 columnas con gap `clamp(1.4rem, 2.6vw, 2.4rem)`; 2 columnas en ≤1024px y también en móvil (≤620px, gap `1.3rem 0.95rem`). Miniaturas con relación 4/5 (4/4.6 en móvil).
- **La marca:** grid `0.92fr 1.08fr`, gap `clamp(2.5rem, 6vw, 5.5rem)`; la imagen queda sticky a `top: 110px` en escritorio y se apila en ≤1024px. Fondo Piedra Caliza con bordes superior e inferior Lino Crudo.
- **Contacto:** columna centrada con marca de logo a 168px de alto (140px en móvil), dos anillos de 1px concéntricos de 520px y 760px (340px y 480px en móvil); acciones en fila con gap 0.85rem que pasan a columna a ancho completo en ≤620px.
- **Footer:** fondo Cacao Tostado, grid `1.5fr 0.8fr 0.8fr` con gap `clamp(2rem, 5vw, 4rem)`, dividido por una línea de 1px al 12% de Papel Marfil; colapsa a 2 columnas ≤1024px y a 1 columna ≤620px.
- **Página de pedido:** intro de máx. 760px; catálogo en 4 columnas (>1000px) o 2 columnas (≤1000px) con gap 1.2rem (0.9rem en ≤620px); miniaturas de 168px de alto (150px en móvil); panel de checkout con padding `clamp(1.4rem, 3.5vw, 2.4rem)`.

## Elevation & Depth

El sistema es **plano con capas tonales y filetes**: la profundidad viene de alternar Papel Marfil, Piedra Caliza y superficies blancas, más bordes de 1px Lino Crudo. Ninguna tarjeta o sección en reposo proyecta sombra.

**Shadow Vocabulary:**
- **Insignia trébol flotante** — `0 10px 30px rgba(90, 70, 54, 0.08)`: solo en el sello circular de 58px sobre la foto del hero.
- **Indicador de selección** — `0 2px 8px rgba(42, 33, 27, 0.08)`: círculo de check de 27px en la tarjeta de pedido.
- **Halo de pieza seleccionada** — `0 0 0 2px rgba(31, 138, 76, 0.16)`: anillo de 2px alrededor de la tarjeta elegida, junto a su borde Trébol.
- **Panel de menú móvil** — `0 20px 40px rgba(42, 33, 27, 0.06)`: solo con el nav desplegado en ≤820px.

**Translucidez y blur:** header `blur(14px)` sobre Papel Marfil al 82–94%; etiqueta "Ver detalle" sobre la foto con `blur(3px)` y fondo `rgba(42, 33, 27, 0.18)`; lightbox con fondo `rgba(26, 21, 17, 0.92)` y `blur(8px)`.

**Movimiento y profundidad:** hover de botones y tarjetas de pedido con `translateY(-2px)` (vuelve a 0 en `:active`); zoom de imagen al hover: hero `scale(1.02)` en 1.4s, tarjeta de galería `scale(1.045)` en 1.1s, miniatura de pedido `scale(1.035)` en 0.8s; reveals de entrada con opacidad 0 → 1 y `translateY(26px)` → 0 en 0.9s, con retardos escalonados de 80/120/160ms vía `--delay`.

### Named Rules

**The Paper Rests Rule.** En reposo todo es plano; solo flota lo que se separa del papel (insignia, check, menú móvil) o lo que está seleccionado. Un hover no levanta más de 2px y nunca añade sombra nueva.

## Shapes

- **Radio:** un único token `--radius: 2px` para botones, marcos de imagen, tarjetas, badges, textarea y panel de checkout. Cualquier rectángulo con radio mayor a 2px rompe el sistema.
- **Círculos (50%):** reservados a puntos de 4px (marquee, notas del hero), anillos decorativos de contacto, insignia del trébol (58px), indicador de check (27px; 24px en móvil) y botón de cierre del lightbox (46px; 40px en móvil).
- **Filetes de 1px:** bordes de tarjetas y paneles, subrayados de nav (animados con `scaleX`), filete de 28px de las eyebrows, y el marco interior blanco de 12px con opacidad 55% sobre la foto del hero.
- **Marcos desfasados:** el hero lleva un marco de 1px Pan de Oro al 45% desplazado `inset: 18px -18px -18px 18px` detrás de la imagen; "La marca" lleva un marco de 1px Trébol al 35% desplazado `inset: 20px 20px -20px -20px`. Son marcos de papel, no sombras.
- **Medios:** marcos con `overflow: hidden`, relación 4/5 (hero 4/4.6, tarjeta de pedido 168px de alto) y fondo Piedra Caliza mientras carga la foto.
- **Badges e insignias:** rectángulos de 2px con borde de 1px; nunca píldoras.
- **Foco:** contorno global `1.5px solid Trébol` con `outline-offset: 4px`; en tarjetas de pedido `offset: 3px` sobre `:focus-within`, y en textarea `offset: 2px`.

## Components

**Buttons** — rectángulos de papel con etiqueta en versalitas; se sienten impresos, no de app.
- **Primario (`.btn.btn-primary`)**: relleno Trébol, texto Blanco Papel, borde 1px Trébol, radio 2px, padding `1rem 1.9rem`, Inter 500 0.72rem/0.18em mayúsculas, gap interno 0.6rem. Hover: fondo y borde Trébol Profundo + `translateY(-2px)`. Active: `translateY(0)`. Transición 0.35s ease en color, borde y transform.
- **Ghost (`.btn.btn-ghost`)**: fondo transparente, texto Cacao de Caracas, borde 1px `#D6CEC1`. Hover: borde Cacao de Caracas y lavado `rgba(90, 70, 54, 0.05)`.
- **Pequeño (`.btn-sm`)**: padding `0.72rem 1.25rem`, 0.64rem/0.14em.
- **Foco**: contorno global de 1.5px Trébol, offset 4px. **Disabled**: usa el atributo nativo `disabled` (el botón de envío del pedido arranca así); no hay estilo visual propio.

**Eyebrow (`.eyebrow`)** — etiqueta de sección en versalitas doradas; Inter 500 0.68rem/0.26em mayúsculas en Pan de Oro, con filete de 28px × 1px delante y gap 0.85rem, margen inferior 1.4rem. En contacto se centra (`justify-content: center`) y el filete se oculta.

**Header y navegación (`.site-header`, `.nav`)** — barra fija translúcida sobre el papel; 104px (92px ≤820px), fondo `rgba(250, 249, 246, 0.82)` + blur 14px, y estado `.is-scrolled` a 0.94 con borde inferior Lino Crudo. Marca: logo 82px de alto en header (62px ≤820px, 52px ≤620px), wordmark Cormorant 500 1.42rem y tagline Inter 0.6rem oculta en móvil. Enlaces de nav: Inter 500 0.7rem/0.18em mayúsculas en Cacao de Caracas, subrayado Trébol de 1px que crece de derecha a izquierda con `scaleX`. Botón hamburguesa de 42px con dos líneas de 22px × 1.5px que rotan ±45° con `aria-expanded="true"`. En ≤820px, panel móvil fijo con enlaces apilados de 0.78rem separados por filetes Lino Crudo y CTA a ancho completo.

**Marquee (`.marquee`)** — franja editorial en Blanco Papel con bordes Lino Crudo; texto Inter 500 0.64rem/0.28em mayúsculas en Cacao de Caracas, puntos Trébol de 4px, gap 2.4rem y bucle lineal infinito de 38s con pista duplicada.

**Tarjeta de pieza (`.card`)** — la foto es el botón; el texto es la ficha.
- **Medio (`.card-media`)**: botón de ancho completo, relación 4/5 (4/4.6 en móvil), fondo Piedra Caliza, radio 2px, `overflow: hidden`. La imagen hace `scale(1.045)` en hover/focus en 1.1s.
- **Overlay (`.card-overlay`)**: degradado de `rgba(42, 33, 27, 0.34)` a `rgba(42, 33, 27, 0.06)` que aparece en hover/focus en 0.5s; etiqueta "Ver detalle" en Papel Marfil 0.66rem/0.22em mayúsculas, borde 1px `rgba(250, 249, 246, 0.7)`, fondo `rgba(42, 33, 27, 0.18)` + blur 3px, padding `0.8rem 1.4rem`, radio 2px, que sube de `translateY(8px)` a 0.
- **Ficha (`.card-info`)**: padding superior 1.15rem, gap 0.15rem; `h3` Cormorant 1.35rem en Cacao de Caracas (1.05rem en móvil); descripción Inter 0.78rem/0.04em en Gris Piedra (0.72rem en móvil); enlace "Consultar ↗" Inter 500 0.66rem/0.2em mayúsculas en Trébol (0.6rem/0.14em en móvil), con borde inferior Trébol y gap 0.4rem → 0.65rem en hover.

**Tarjeta de pedido (`.order-card`)** — ficha de selección tipo etiqueta de archivo; el checkbox real queda oculto (1px, opacidad 0) dentro de un `<label>`.
- **Reposo**: fondo Blanco Papel, borde 1px Lino Crudo, radio 2px, padding 0.55rem (0.42rem en móvil), cursor pointer.
- **Hover**: borde `#CFC6B7` + `translateY(-2px)`. **Foco**: `:focus-within` con contorno 1.5px Trébol, offset 3px. **Seleccionada (`.is-selected`)**: borde Trébol + halo `0 0 0 2px rgba(31, 138, 76, 0.16)`.
- **Medio (`.order-media`)**: 168px de alto (150px en móvil), fondo Piedra Caliza, radio 2px; imagen `scale(1.035)` en hover.
- **Check (`.order-check`)**: círculo de 27px (24px en móvil) arriba a la derecha, fondo `rgba(250, 249, 246, 0.92)`, borde `rgba(90, 70, 54, 0.25)`, sombra de indicador; punto interior Trébol de 11px que escala de 0 a 1 en 0.22s.
- **Ficha (`.order-info`)**: padding `0.72rem 0.25rem 0.28rem`, gap 0.28rem; nombre Cormorant 1.12rem en Cacao de Caracas (1rem en móvil); precio Inter 0.8rem en Gris Piedra con valor en `<strong>` Cacao de Caracas 500 (0.75rem en móvil).

**Badge de estado (`.order-badge`)** — micro-etiqueta rectangular de 0.54rem/0.16em mayúsculas, padding `0.18rem 0.42rem`, radio 2px, borde de 1px. Variante neutra (`Stock`): texto y borde `rgba(166, 124, 55, 0.4)` en Pan de Oro sobre transparente. Variante promoción (`.order-badge--promo`): texto Trébol, borde `rgba(31, 138, 76, 0.35)` y lavado `rgba(31, 138, 76, 0.07)`.

**Panel de cotización (`.order-checkout`)** — bloque de papel Piedra Caliza con borde Lino Crudo y radio 2px que cierra la página de pedido.
- **Cabecera**: eyebrow "Tu selección" + `h2` Cormorant `clamp(1.8rem, 3vw, 2.5rem)` en Cacao de Caracas; contador con número Cormorant 500 1.6rem en Trébol y etiqueta Inter 0.74rem/0.08em en Gris Piedra.
- **Campo (`.order-field`)**: label Inter 500 0.7rem/0.16em mayúsculas en Cacao de Caracas; textarea con fondo Papel Marfil, borde 1px `#D6CEC1`, radio 2px, padding `0.9rem 1rem`, altura mínima 120px, Inter 0.9rem/línea 1.7, placeholder `#9A9185`; foco con contorno 1.5px Trébol y offset 2px.
- **Acciones**: botón primario "Enviar por WhatsApp" (deshabilitado hasta elegir al menos una pieza) y enlace "Limpiar selección" en versalitas 0.68rem/0.14em Gris Piedra que se oculta sin selección; en móvil las acciones se apilan y el botón ocupa el 100%.
- **Ayuda (`.order-help`)**: 0.75rem en Gris Piedra; estado listo `.is-ready` en Trébol. **Estado de catálogo (`.order-status`)**: 0.78rem/0.08em en Gris Piedra, error `#A33D2F`. **Vacío (`.order-grid-empty`)**: 0.9rem en Gris Piedra, ocupa todas las columnas con padding 2rem 0.

**Lightbox (`.lightbox`)** — visor nocturno sobre papel; overlay `rgba(26, 21, 17, 0.92)` con blur 8px, padding 2rem, fadeIn 0.35s. Figura de máx. `min(560px, 88vw)`, imagen con `max-height: 74vh`, radio 2px y fondo Papel Marfil; título en Cormorant 1.5rem Papel Marfil; metadatos en 0.7rem/0.18em mayúsculas al 60% de Papel Marfil. Cierre circular de 46px (40px en móvil) con borde `rgba(250, 249, 246, 0.25)` que en hover pasa a fondo 10% y borde 50%; se cierra con Escape, clic en el fondo o el botón, y devuelve el foco al disparador.

**Lista de valores (`.values`)** — divisor superior Lino Crudo, gap 1.4rem; número en Cormorant 0.95rem Pan de Oro; título Inter 600 0.78rem/0.14em mayúsculas en Cacao de Caracas; descripción Inter 0.87rem en Gris Piedra, máx. 42ch.

**Footer (`.site-footer`)** — bloque Cacao Tostado con texto `rgba(250, 249, 246, 0.72)`; títulos de columna Inter 500 0.64rem/0.24em mayúsculas en Pan de Oro; enlaces 0.85rem que pasan a Papel Marfil en hover; barra inferior 0.7rem/0.05em al 42% de Papel Marfil; firma en Cormorant itálica 0.85rem.

**Skip link (`.skip-link`)** — oculto fuera de pantalla hasta recibir foco; al enfocarse aparece arriba a la izquierda con fondo Cacao de Caracas, texto Papel Marfil, padding `0.75rem 1.25rem`, 0.8rem/0.08em mayúsculas.

## Do's and Don'ts

### Do:
- **Do** mantener Papel Marfil (#FAF9F6) como campo de página y Piedra Caliza (#F4F3EF) para cortes tonales de sección, separados por bordes de 1px Lino Crudo (#E7E2D8).
- **Do** componer titulares en Cormorant Garamond 400 con línea 1.05 y tracking -0.01em, y poner el énfasis en itálica Trébol (#1F8A4C) dentro del titular.
- **Do** usar etiquetas Inter 500 en mayúsculas con tracking de 0.14em–0.28em para eyebrows, botones, enlaces de nav, badges y metadatos.
- **Do** mantener el radio en 2px para todo rectángulo y reservar el 50% para puntos, anillos, la insignia del trébol y controles circulares.
- **Do** reservar Trébol (#1F8A4C) para acción y énfasis, y Pan de Oro (#A67C37) para filetes, eyebrows, números y bordes de insignia.
- **Do** verificar 1024px, 1000px, 820px y 620px: la galería se mantiene a 2 columnas en móvil y el catálogo de pedido a 2 columnas desde 1000px.
- **Do** respetar `prefers-reduced-motion`: animaciones a 0.001ms, scroll automático y reveals visibles sin desplazamiento.
- **Do** conservar objetivos táctiles cómodos: botón de menú de 42px, cierre de lightbox de 46px y botones con padding `1rem 1.9rem`.
- **Do** mantener el foco visible con contorno de 1.5px Trébol (offset 4px global; 3px en tarjetas de pedido; 2px en textarea).

### Don't:
- **Don't** introducir lujo recargado: nada de negro + oro como código de lujo, degradados brillantes, neones, sombras pesadas ni tarjetas de esquinas muy redondeadas.
- **Don't** copiar patrones de e-commerce genérico: sin insignias de descuento estridentes, banners de urgencia, estética de marketplace ni carrito.
- **Don't** caer en minimalismo frío: sin blanco puro dominante, negro puro, titulares todo-sans ni paleta tecnológica gris-azul.
- **Don't** rellenar superficies extensas con Trébol o Pan de Oro; son acentos y acciones, no fondos (salvo lavados mínimos de selección o promoción).
- **Don't** usar familias fuera de las pilas de Cormorant Garamond e Inter ni pesos superiores a 600.
- **Don't** añadir sombras en reposo ni elevar un hover más de 2px.
- **Don't** superar el radio de 2px en botones, tarjetas, badges, textarea o paneles rectangulares.
- **Don't** usar Pan de Oro para párrafos ni textos largos sobre Papel Marfil; es un acento de etiqueta y filete, no un color de cuerpo.
