# AR Creaciones — Landing page

Sitio estático minimalista para @alexarivascreaciones (bisutería artesanal, Caracas).
HTML + CSS + JavaScript sin dependencias, publicado con **Cloudflare Workers** (assets estáticos) a partir de este repositorio.

**URL de producción:** https://ar-creaciones-web.juanjcarvajalg.workers.dev
**Repositorio:** https://github.com/juanjcarvajalg/ar-creaciones-web

El contenido de la página (textos, fotos y enlaces de WhatsApp) vive en `content.json` y se edita en local con un panel auxiliar (no incluido en el repositorio público).

## Estructura (archivos publicados)

```
├── index.html              # Landing (conserva el contenido por defecto como respaldo)
├── pedido.html             # Catálogo Promoción · Stock · Cotiza con envío a WhatsApp
├── content.json            # Textos, WhatsApp y las 12 piezas (nombre, materiales, foto...) de la colección
├── stock.json              # Precio y estado (Promoción / Stock) de cada pieza, solo para pedido.html
├── favicon.ico             # Icono de la pestaña (marca de AR Creaciones)
├── apple-touch-icon.png    # Icono para móviles y accesos directos
├── _headers                # Reglas de caché para Cloudflare
├── css/
│   ├── styles.css          # Paleta, tipografía, responsive y accesibilidad
│   └── pedido.css          # Estilos de la página de pedido
├── js/
│   ├── render.js           # Carga content.json y pinta la landing
│   ├── main.js             # Menú móvil, reveal al scroll, lightbox, año automático
│   └── pedido.js           # Selección de piezas y mensaje de WhatsApp de pedido.html
├── assets/
│   ├── favicon.svg         # Versión vectorial del icono (marca de AR Creaciones)
│   ├── logo-ar.webp        # Logo completo (corazón + trébol + "AR Creaciones"), fondo transparente
│   ├── logo-ar-light.webp  # Versión clara del logo para el pie de página oscuro
│   ├── logo-mark.webp      # Solo el trébol, para el badge del hero
│   ├── og-image.jpg        # Vista previa 1200×630 para WhatsApp / redes
│   └── fotos/
│       ├── hero.jpg
│       ├── stand-bazar.jpg
│       └── pieza-01.jpg ... pieza-12.jpg  # Fotos reales de las piezas
└── README.md
```

### Archivos de trabajo (locales, ignorados por Git)

Estos archivos siguen en el equipo para editar, pero `.gitignore` impide que se suban al repositorio público:

- `admin.html`, `css/admin.css`, `js/admin.js`: panel local de edición.
- `backups/`: copias ZIP y respaldos de assets.
- `.venv/`: entorno Python local.
- `optimizar-imagenes.ps1`, `frases_Arcreaciones.txt`, `Landingpage alexarivascreaciones.md`, `content (1).json`, `content (2).json`.
- Originales y duplicados sueltos (carpeta hermana `Arcreaciones For Landing Page/` y fotos `.jpeg`/`.jpg` en la raíz).

## Versiones

- **17/12/2026**: las 12 piezas viven en `content.json` (la landing muestra las 12 fotos sin precio ni estado) y `stock.json` queda solo con `id`, `precio` y `estado` para `pedido.html`. El panel local edita las 12 piezas (foto optimizada, textos, precio y estado como selector Stock/Promoción) y guarda/descarga `content.json` y `stock.json`. La landing pasa a 12 piezas (4 filas de 3 en escritorio, 6 de 2 en móvil).
- **17/12/2026**: el panel local optimiza las fotos automáticamente al seleccionarlas (redimensiona en el navegador y recomprime a JPEG ~82; piezas 800 px, hero 1600 px, stand 1200 px; las que ya pesan menos de 300 KB y están dentro de tamaño se dejan igual).
- **16/12/2026**: catálogo de pedido separado en `stock.json` con 12 piezas (fotos `pieza-10` a `pieza-12` añadidas), precios de $25 a $35, las 6 primeras en **Promoción** y el resto en **Stock**; `pedido.html` lee `stock.json` y `content.json`. Encabezado con enlace “Promoción y Stock” y botón de Contacto primario.
- **16/12/2026**: nueva página `pedido.html` (botón “Promoción · Stock · Cotiza” en Contacto). Catálogo en 4 columnas en escritorio y 2 en móvil, con selección múltiple, mensaje opcional y envío a WhatsApp con piezas, precios y estados. Cada pieza incorpora `precio` y `estado` en `content.json` (valores iniciales “Consultar” y “Stock”, editables desde el panel local). La galería principal pasa a 2 columnas en móvil.
- **15/12/2026**: publicación en Cloudflare Workers (`ar-creaciones-web.juanjcarvajalg.workers.dev`). Imágenes optimizadas (assets de 2,6 MB a 1,28 MB), logos en WebP con transparencia, `_headers` verificados, `.gitignore` y README actualizados.
- **14/12/2026**: logo del corazón en cabecera (82 px) y contacto (168 px), versión clara en el pie, piezas 02–08 renombradas según sus fotos, galería completa de 9 piezas.
- Respaldo previo a la optimización: `backups/assets-antes-optimizar-2026-12-15/`.
- Copia de seguridad de la versión anterior: `backups/ar-creaciones_2026-12-14.zip`.

## Servir en local

Opción A (Python, ya disponible en `.venv`):

```bash
.venv\Scripts\python.exe -m http.server 8000
```

Luego abre `http://localhost:8000` en el navegador.

Opción B: VS Code con la extensión **Live Server** sobre `index.html`.

> El sitio debe abrirse desde un servidor local (no con doble clic en `index.html`), porque `render.js` y el panel leen `content.json` con `fetch`.

## Editar el contenido

### Con el panel local

1. Con el servidor local encendido, abre `http://localhost:8000/admin.html` en **Chrome o Edge**.
2. Edita los textos en las secciones: Encabezado, Hero, Carrusel, Galería (12 piezas: foto, textos, precio y estado), Página de pedido, La marca, Contacto, Footer y WhatsApp.
3. Para cambiar una foto, usa el selector de cada pieza. La vista previa se actualiza al instante y queda marcada como "pendiente de guardar".
4. Pulsa **Guardar en el proyecto** y elige la carpeta raíz del proyecto (la que contiene `index.html`).
   - La primera vez el navegador pedirá permiso de escritura sobre esa carpeta; acéptalo.
   - El panel sobrescribe `content.json` y `stock.json`, y copia las fotos seleccionadas a `assets/fotos/` con su nombre definitivo (`pieza-08.jpg`, `hero.jpg`, etc.).
   - Si eliges una carpeta equivocada, avisa y no escribe nada.
5. Publica los cambios con Git (ver **Publicar cambios**). En local puedes recargar con **Ctrl + F5**.

**Plan B (cualquier navegador):** los botones **Descargar content.json**, **Descargar stock.json** y **Descargar fotos** descargan los archivos; cópialos manualmente a la raíz del proyecto y a `assets/fotos/` reemplazando los existentes.

> Si eliges una foto idéntica a la que ya está publicada, la página se verá igual: es el mismo archivo. Para probar un cambio real usa otra foto o modifica el nombre de la pieza.
>
> El panel **optimiza las fotos automáticamente** al seleccionarlas: redimensiona en el navegador y recomprime a JPEG ~82 (piezas: máx. 800 px de ancho; hero: 1600 px; stand: 1200 px). Si la foto ya está dentro de ese ancho y pesa menos de 300 KB, se deja tal cual. SVG y GIF se dejan intactos. Las 12 fotos de la colección (tanto para la landing como para la página de pedido) se cambian desde el panel.

### Cómo funciona la edición

- `content.json` es la fuente de textos y de las 12 piezas (sin precio ni estado). Al cargar, `js/render.js` rellena la landing con las 12 fotos, sin mostrar precio ni estado.
- `index.html` conserva el contenido por defecto como respaldo si el JSON no carga.
- Las piezas de la galería se generan desde `galeria.piezas` (12 elementos: `pieza-01` … `pieza-12`). Para cambiar una foto, selecciónala en el panel: se optimiza y se guarda con el mismo nombre que espera el JSON (`assets/fotos/pieza-NN.jpg`).
- En escritorio la galería se ve en 3 columnas (4 filas de 3); en tablet en 2 columnas; en móvil en 2 columnas (6 filas de 2).
- `pedido.html` cruza `content.json` (foto, nombre, materiales…) con `stock.json` (`id`, `precio`, `estado`) por `id`. Muestra las 12 piezas con precio y estado (4 columnas en escritorio = 3 filas de 4; 2 en móvil) y los textos de `catalogo`. El mensaje de WhatsApp se arma con la selección, precios, estados y el texto del cliente, y se abre en `wa.me/584142676856`.
- `stock.json` se puede editar desde el panel (precio y estado por pieza, guardado junto con `content.json`) o directamente a mano; solo afecta a `pedido.html`.
- También puedes editar `content.json` directamente desde GitHub en el navegador; al guardar el commit, Cloudflare redepliega solo (~1 minuto).

## Publicar cambios

El repositorio remoto es `ar-creaciones-web` (público) y Cloudflare Workers publica automáticamente cada push a `main`.

```bash
git add -A
git commit -m "Describe el cambio"
git push
```

Pasos a tener en cuenta:

- No uses `git add -f` con archivos del `.gitignore`: el repositorio es público y todo lo que entre en un commit queda en el historial.
- Tras el push, espera a que Cloudflare termine el despliegue (~1 minuto) y recarga con **Ctrl + F5**.
- El panel local no se publica; la edición en producción se hace desde GitHub o publicando cambios hechos en local.

## Despliegue en Cloudflare

El proyecto está conectado a **Cloudflare Workers Builds** (el flujo actual de Cloudflare para sitios estáticos; antes llamado Pages):

- **Proyecto / Worker:** `ar-creaciones-web`.
- **Repositorio:** `juanjcarvajalg/ar-creaciones-web`, rama de producción `main`.
- **URL pública:** `https://ar-creaciones-web.juanjcarvajalg.workers.dev` (el subdominio `*.pages.dev` no aplica en este modo).
- **Compilación:** sin build propio; Cloudflare sube los archivos estáticos del repositorio (24 archivos, ~1,3 MB) mediante Wrangler.
- **Caché:** el archivo `_headers` se aplica correctamente: `content.json` y las fotos se revalidan siempre; los logos versionados (`?v=N`) se cachean un año.
- **Rutas:** `/index.html` redirige (307) a `/`, comportamiento normal de assets estáticos.

Para conectar otro proyecto desde cero: en Cloudflare → **Workers & Pages → Create → Connect to Git**, autoriza el repositorio, deja el proyecto como sitio estático (sin framework) y publica. Para dominio propio: en el Worker → **Settings → Domains & Routes → Add custom domain** y sigue las instrucciones DNS; el certificado SSL es gratuito.

> Al reemplazar un logo, cambia su nombre o sube la versión `?v=` en `index.html` para evitar que el navegador use la copia cacheada.
>
> Solo se publica lo que está en GitHub: `admin.html`, `js/admin.js`, `css/admin.css`, `backups/` y `.venv/` no son accesibles en la URL pública (responden 404).

## Paleta de marca (en `css/styles.css`)

- Fondo: `#FAF9F6` (crema)
- Superficie: `#F4F3EF`
- Verde marca: `#1F8A4C`
- Espresso: `#5A4636`
- Dorado: `#A67C37`
- Texto: `#242424`

Tipografías: Cormorant Garamond (títulos) e Inter (cuerpo), cargadas desde Google Fonts.

## Accesibilidad ya incluida

- Link "Saltar al contenido"
- `:focus-visible` con color de marca
- Menú móvil con `aria-expanded` y teclado (Escape)
- Lightbox con manejo de foco y cierre con Escape
- `prefers-reduced-motion` respeta la preferencia del usuario
