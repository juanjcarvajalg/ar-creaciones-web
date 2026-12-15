# AR Creaciones — Landing page

Sitio estático minimalista para @alexarivascreaciones (bisutería artesanal, Caracas).
HTML + CSS + JavaScript sin dependencias, publicado con **Cloudflare Pages** a partir de este repositorio.

El contenido de la página (textos, fotos y enlaces de WhatsApp) vive en `content.json` y se edita en local con un panel auxiliar (no incluido en el repositorio público).

## Estructura (archivos publicados)

```
├── index.html              # Landing (conserva el contenido por defecto como respaldo)
├── content.json            # Fuente única de contenido: textos, piezas, WhatsApp y fotos
├── _headers                # Reglas de caché para Cloudflare Pages
├── css/
│   └── styles.css          # Paleta, tipografía, responsive y accesibilidad
├── js/
│   ├── render.js           # Carga content.json y pinta la landing
│   └── main.js             # Menú móvil, reveal al scroll, lightbox, año automático
├── assets/
│   ├── favicon.svg
│   ├── logo-ar.webp        # Logo completo (corazón + trébol + "AR Creaciones"), fondo transparente
│   ├── logo-ar-light.webp  # Versión clara del logo para el pie de página oscuro
│   ├── logo-mark.webp      # Solo el trébol, para el badge del hero
│   ├── og-image.jpg        # Vista previa 1200×630 para WhatsApp / redes
│   └── fotos/
│       ├── hero.jpg
│       ├── stand-bazar.jpg
│       └── pieza-01.jpg ... pieza-09.jpg  # Fotos reales de las 9 piezas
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

- **15/12/2026**: preparación para publicación. Imágenes optimizadas (assets de 2,6 MB a 1,28 MB), logos en WebP con transparencia, `_headers` para Cloudflare Pages, `.gitignore` y README actualizados.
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
2. Edita los textos en las secciones: Encabezado, Hero, Carrusel, Galería (con las 9 piezas), La marca, Contacto, Footer y WhatsApp.
3. Para cambiar una foto, usa el selector de cada pieza. La vista previa se actualiza al instante y queda marcada como "pendiente de guardar".
4. Pulsa **Guardar en el proyecto** y elige la carpeta raíz del proyecto (la que contiene `index.html`).
   - La primera vez el navegador pedirá permiso de escritura sobre esa carpeta; acéptalo.
   - El panel sobrescribe `content.json` y copia las fotos seleccionadas a `assets/fotos/` con su nombre definitivo (`pieza-08.jpg`, `hero.jpg`, etc.).
   - Si eliges una carpeta equivocada, avisa y no escribe nada.
5. Publica los cambios con Git (ver **Publicar cambios**). En local puedes recargar con **Ctrl + F5**.

**Plan B (cualquier navegador):** los botones **Descargar content.json** y **Descargar fotos** descargan los archivos; cópialos manualmente a la raíz del proyecto y a `assets/fotos/` reemplazando los existentes.

> Si eliges una foto idéntica a la que ya está publicada, la página se verá igual: es el mismo archivo. Para probar un cambio real usa otra foto o modifica el nombre de la pieza.
>
> Las fotos nuevas conviene optimizarlas antes de publicar: las piezas se muestran a un máximo de 800 px de ancho (calidad JPEG ~82); no subas originales de varios megas.

### Cómo funciona la edición

- `content.json` es la fuente única. Al cargar, `js/render.js` rellena los textos, la galería, la franja animada y los enlaces de WhatsApp.
- `index.html` conserva el contenido por defecto como respaldo si el JSON no carga.
- Las piezas de la galería se generan desde `galeria.piezas` (9 elementos: `pieza-01` … `pieza-09`). Para publicar una foto nueva, selecciónala en el panel: se guardará con el mismo nombre que espera el JSON.
- En escritorio la galería se ve en 3×3; en tablet en 2 columnas; en móvil en 1 columna.
- También puedes editar `content.json` directamente desde GitHub en el navegador; al guardar el commit, Cloudflare Pages redepliega solo (~1 minuto).

## Publicar cambios

El repositorio remoto es `ar-creaciones-web` (público) y Cloudflare Pages publica automáticamente cada push a `main`.

```bash
git add -A
git commit -m "Describe el cambio"
git push
```

Pasos a tener en cuenta:

- No uses `git add -f` con archivos del `.gitignore`: el repositorio es público y todo lo que entre en un commit queda en el historial.
- Tras el push, espera a que Cloudflare termine el despliegue y recarga con **Ctrl + F5**.
- El panel local no se publica; la edición en producción se hace desde GitHub o publicando cambios hechos en local.

## Despliegue en Cloudflare Pages

1. En el dashboard de Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** y autoriza el repositorio `ar-creaciones-web`.
2. Configuración del proyecto:
   - Framework preset: **None**.
   - Build command: vacío.
   - Build output directory: `/`.
   - Production branch: `main`.
3. Cada push a `main` publica en `https://ar-creaciones-web.pages.dev` (y cada rama genera una vista previa).
4. El archivo `_headers` aplica las reglas de caché: `content.json` y las fotos se revalidan siempre; los logos versionados (`?v=N`) se cachean un año.
5. Dominio propio (opcional): en **Custom domains** añade el dominio y sigue las instrucciones DNS; el certificado SSL es gratuito.

> Al reemplazar un logo, cambia su nombre o sube la versión `?v=` en `index.html` para evitar que el navegador use la copia cacheada.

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
