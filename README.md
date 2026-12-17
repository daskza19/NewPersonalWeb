# Josep Sànchez Arbona · Portfolio

Web estática hecha con **Vue 3 + TypeScript + Vite**, textos con **vue-i18n** (català, español, english) y despliegue automático a **GitHub Pages**.

## Arrancar en local

Requisitos: Node 22.12 o superior (en CI se usa Node 24).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Comando              | Qué hace                                                     |
| -------------------- | ------------------------------------------------------------ |
| `npm run dev`        | Servidor de desarrollo con recarga en caliente               |
| `npm run build`      | Comprueba los idiomas, hace type-check y genera `dist/`      |
| `npm run preview`    | Sirve el build de `dist/` en local                           |
| `npm run lint`       | ESLint (incluye el orden de imports)                         |
| `npm run format`     | Prettier                                                     |
| `npm run check:i18n` | Verifica que todos los JSON de idioma tienen las mismas keys |

## Estructura

```
src/
  assets/
    hero/portrait.webp     Foto central del hero
    tools/*.webp           Logos del carrusel (se cargan solos: añade o borra ficheros)
    about/*.webp           Fotos que aparecen en "Sobre mí" (igual: carpeta automática)
  components/
    layout/                Cabecera, selector de idioma, fondo pixelado, barra de secciones
    home/                  Secciones de la home (hero, about, cronología, proyectos, contacto)
    project/               Piezas de la página de proyecto
    ui/                    Componentes genéricos (botón, vídeo, swap vertical, campos…)
  composables/             Lógica reutilizable (scroll, intervalos, rastro de píxeles, formulario)
  config/sections.ts       Secciones de la barra lateral y tiempos (5 s, 30 s, 3 s…)
  data/
    roles.json             Manifest de los cargos del hero (key + icono)
    timeline.json          Manifest de la cronología
    projects.json          Manifest de proyectos
  locales/{ca,es,en}.json  Todos los textos (solo keys en el código)
  styles/tokens.scss       Design system: colores, tipografía, espaciados, radios, blur…
public/media/              Iconos de cargos, fotos de la cronología y vídeos/pósters/logos de proyectos
server/                    Lógica del formulario (validación, plantilla de email, Resend)
worker/                    Cloudflare Worker que expone el formulario en producción
```

## Editar contenido

### Textos e idiomas

Todos los textos están en `src/locales/*.json`. El idioma por defecto es el catalán (`ca`). Para añadir un idioma: crea el JSON con las mismas keys, impórtalo en `src/i18n/index.ts` y añade el código a `LOCALES`. `npm run check:i18n` avisa si falta alguna key.

En los textos de "Sobre mí" y en las descripciones de la cronología puedes usar:

- `**negrita**`
- `*énfasis*`: se pinta con la tipografía de énfasis (Instrument Serif en cursiva), pensada para arranques como `*Hola!*`. La fuente y su escala están en `--font-family-emphasis` y `--emphasis-scale`.

### Cargos del hero

`src/data/roles.json` define el carrusel del chip: cada entrada tiene `key` (texto en i18n), `icon` (ruta `.webp` dentro de `public/`: un círculo oscuro con el símbolo en blanco sobre fondo transparente; se tiñe solo, el círculo con el tono oscuro del cargo y el símbolo con el color del chip) y `color` (fondo del chip para ese cargo, en hex; el cambio entre colores es animado).

En `tokens.scss`: `--font-size-hero` (tamaño de «PortFolio»), `--hero-portrait-width` (ancho de la foto con su marco, relativo al título), `--hero-photo-border` (grosor del marco blanco, como fracción del ancho), `--hero-photo-tilt` / `--hero-photo-hover-scale` (giro en reposo y escala al pasar el ratón), `--hero-photo-ease` / `--hero-photo-duration` (curva y duración de esa animación), `--color-paper` (color del marco), `--hero-orb-size` / `--hero-orb-blur` / `--hero-orb-duration` (radio de los dos círculos que desenfocan «PortFolio», uno por cada lado; desenfoque máximo en su centro; segundos por vuelta del círculo izquierdo, el derecho tarda un 30% más), `--font-size-role` (texto del chip), `--role-chip-opacity` (opacidad del color del chip) y `--role-ink-lightness` / `--role-ink-chroma` (luminosidad y saturación del tono oscuro que se calcula a partir de `color` para el texto y el icono). En móvil `--font-size-hero` tiene su propio valor; el de tablet/escritorio está en el bloque `@include from(md)`.

### Cronología

`src/data/timeline.json`:

```json
[
  {
    "year": 2025,
    "experiences": [
      {
        "title": "timeline.items.productOwner.title",
        "description": "timeline.items.productOwner.description",
        "photo": "media/timeline/2025-liveops.webp"
      }
    ]
  }
]
```

`title` y `description` son keys de i18n; `photo` es una ruta dentro de `public/`.

### Proyectos

`src/data/projects.json`: cada proyecto tiene `slug` (URL `/projects/<slug>`), `year`, keys de i18n (`title`, `category`, `headline`, `text`, `role`, `team`) y rutas a `video` (`.webm`), `poster` y `logo` dentro de `public/media/projects/<slug>/`, `color`: el color pastel del botón, y `cta`, que decide qué hace ese botón: `"page"` («Saber más», lleva a la página del proyecto) o `"video"` («Ver vídeo», abre en una ventana el vídeo de YouTube de `"youtube"`, que acepta el enlace normal, el de `youtu.be`, el de shorts o solo el ID). Mientras el vídeo está abierto, el carrusel se pausa. El botón tiene el mismo estilo y tamaño que el chip del hero; su texto se oscurece solo a partir de `color`. La sección y la página de detalle se generan solas a partir del manifest.

El `text` de cada proyecto es un único texto en los JSON de idioma; los párrafos se separan con una línea en blanco (`\n\n`). Cada párrafo es una columna (máximo `PROJECT_TEXT.maxColumns`, en `src/config/sections.ts`): con 3 párrafos ocupa 3 columnas y con 2, dos. Para que queden equilibradas, escribe párrafos de largo parecido (~130-160 caracteres). Las negritas se marcan con `**texto**`. En ordenador la info se organiza en 4 columnas (logo + 3 de texto) y el texto queda centrado dentro de las 3; el hueco del texto y el banner miden lo mismo en todos los proyectos (se reserva el del texto más alto). La fila de logo + texto ocupa todo el ancho de la pantalla; su margen lateral es `--projects-info-inline` (`tokens.scss`). Al cambiar de proyecto, el logo y el texto se intercambian con la misma animación vertical que el chip del hero (`VerticalSwap`), sin rebote.

En la home, el banner ocupa todo el ancho y se pasa arrastrando (ratón o dedo), con las flechas del teclado o con los puntos; el punto actual se llena durante `TIMINGS.projectAutoplay` (`src/config/sections.ts`) y al llenarse pasa al siguiente proyecto. La sección hace de imán al acercarse con el scroll (`useScrollMagnet`, rango del 30 % de la pantalla).

### Diseño

Todos los tamaños de letra, espaciados, radios, colores, blur, sombras, tiempos y el tamaño del píxel del fondo están en `src/styles/tokens.scss`. Los breakpoints y mixins (`from(md)`, `glass`, `eyebrow`…) están en `src/styles/_mixins.scss`, que se inyecta en todos los componentes.

Las curvas de animación son `--ease-out` y `--ease-in-out` (sin rebote). La única animación con rebote es el cambio de cargo del chip del hero, con `--ease-bounce` (el 4º valor del `cubic-bezier` controla cuánto se pasa: `1` = sin rebote, `1.25` ≈ 9%).

El cursor en ordenador (ratón) se define con `--cursor` (por defecto `crosshair`); enlaces y botones mantienen la mano y los campos de texto el cursor de texto. La barra de secciones de la derecha solo aparece a partir de tablet (`md`). El selector de idioma muestra banderas (`src/assets/flags/<idioma>.webp`, una por cada código de `LOCALES`): la seleccionada en color y el resto en blanco y negro; usa `--color-track` para el fondo y `--color-paper` para la opción activa.

Fondo pixelado (también en `tokens.scss`, se aplica al recargar):

| Variable                 | Qué controla                                                  |
| ------------------------ | ------------------------------------------------------------- |
| `--pixel-trail-radius`   | Tamaño del rastro del cursor (en casillas)                    |
| `--pixel-trail-lifetime` | Lo que tarda el rastro en desaparecer                         |
| `--pixel-noise-density`  | % de casillas del fondo que tienen tramado                    |
| `--pixel-drift-amount`   | % del fondo que cambia de tramado cada segundo (`0%` lo para) |
| `--pixel-drift-fade`     | Duración del fundido de cada cambio (`ms` o `s`)              |

## Formulario de contacto (Resend)

La API key de Resend **no puede ir en el navegador** (quedaría pública y Resend bloquea las llamadas desde el cliente), así que el formulario envía a un endpoint de servidor:

- **En local** (`npm run dev` / `npm run preview`): Vite expone `/api/contact`. Sin key, el envío se **simula** y se muestra en la terminal. Para enviar correos reales copia `.env.example` a `.env.local` y rellena `RESEND_API_KEY`.
- **En producción**: GitHub Pages solo sirve ficheros estáticos, así que el endpoint vive en un **Cloudflare Worker** (`worker/`, plan gratuito) que despliega la misma pipeline.

Los correos llegan a `josep.arbona@gmail.com` con `reply_to` del visitante. Por defecto se envían desde `onboarding@resend.dev`, que Resend solo permite hacia el email de tu cuenta de Resend; si verificas un dominio, cambia `CONTACT_FROM` en `worker/wrangler.toml`.

## Deploy a GitHub Pages

`.github/workflows/deploy.yml` se ejecuta en cada push a `main`: lint, build (con check de idiomas y tipos) y deploy a Pages.

Configuración única en GitHub:

1. **Settings → Pages → Source: GitHub Actions**.
2. **Settings → Secrets and variables → Actions**:
   - Secrets: `RESEND_API_KEY`, `CLOUDFLARE_API_TOKEN` (permiso _Edit Cloudflare Workers_), `CLOUDFLARE_ACCOUNT_ID`.
   - Variable: `CONTACT_ENDPOINT` = URL del Worker (p. ej. `https://portfolio-contact.<tu-subdominio>.workers.dev`), que se ve en el log del job _Deploy contact API_ tras el primer deploy.

Si faltan los secrets de Cloudflare/Resend, el job del Worker se salta con un aviso y la web se publica igualmente.
