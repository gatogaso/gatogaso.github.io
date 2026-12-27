# CLAUDE.md — Web de Bulsara (www.bulsaratributo.com)

Guía para asistentes de IA (Claude Code u otros) que trabajen en este repositorio. La guía para personas es `README.md`.

## Reglas que no se negocian

- **Arquitectura fija:** Hugo extended + GitHub Actions (`.github/workflows/publicar.yml`) → GitHub Pages.
  - No convertir el sitio a HTML suelto.
  - No desplegar `public/` a mano ni desde una rama sin pasar por el build.
  - No añadir npm, frameworks ni temas externos.
- **Contenido fuera de las plantillas:** todo texto, fecha, enlace o recurso editable va en `content/`, `data/`, `i18n/` o `hugo.toml`, nunca escrito en `layouts/`.
- **Repositorio público:** nunca añadir contraseñas, tokens, claves, enlaces privados (Drive), riders ni contratos. La publicación no necesita secretos.
- **Decisiones del cliente:**
  - Sin analítica, sin cookies y sin scripts de terceros.
  - No escribir "sin relación oficial con Queen".
  - Tono sobrio y profesional (nada de circo).
  - No publicar flyers ni riders.
  - No hay sección "Redes" (esa información va en Contacto).
  - Francesc es "compositor" (sin mencionar el conservatorio).
  - Frase principal: "El tributo a Queen más alabado por sus fans".
- **Datos:** nunca inventar fechas, salas, cifras, teléfonos ni enlaces. Si falta un dato, preguntar.
- **Seguridad:**
  - Mantener la CSP de `layouts/_default/baseof.html`. Si se añade un recurso externo, añadir su dominio ahí y justificarlo.
  - Enlaces externos con `target="_blank" rel="noopener noreferrer"`.
  - Nada de `innerHTML` ni `eval`.
- **Idiomas:** cada cambio de texto se hace en ES y EN.
  - ES va en la raíz (`.es.md`); EN va en `/en/` (`.en.md`, con `slug` en inglés).
  - Español de España.

## Comandos

```bash
hugo server                   # vista local en http://localhost:1313
hugo --gc --minify            # build igual que en producción (genera public/, que no se versiona)
```

Versión fijada: Hugo **0.152.2 extended**. Si se cambia, cambiarla también en `publicar.yml`.

## Estructura

```
hugo.toml                 Config + [params]: nombre, email, usuario, instagram, youtube, facebook, telefonos
content/_index.{es,en}.md Portada: portada.*, intro, intro_sub, ver_mas, fechas.* (incl. proximamente)
content/<seccion>.{es,en}.md  Una página por sección: title, layout, weight (orden), resumen, color, foto
data/conciertos.yaml      Lista de shows: fecha "AAAA-MM-DD", ciudad, lugar, entradas, instagram
data/escenarios.yaml      Salas donde han tocado (lista simple)
data/videos.yaml          youtube: [{codigo, titulo}], vertical: {archivo, portada}
i18n/{es,en}.yaml         Textos fijos de la interfaz (Siguiente, Menú, Cerrar, alt, asunto del email…)
layouts/_default/         baseof + un layout por sección: quienes, tributo, fotos, videos, contacto
layouts/partials/         cabecera, pie, fechas, siguiente, titulo-pagina, video-youtube
assets/css/estilos.css    Todo el diseño; variables de color y tipografía arriba del todo
assets/js/web.js          Menú móvil, cabecera al hacer scroll, YouTube al hacer clic, visor de fotos, reduced-motion
assets/fotos/             galeria/ (orden alfabético NN-…), musicos/, portada/, collage/
assets/img/               logo-blanco.png, emblema-claro.png (Hugo genera webp)
static/                   fonts/, img/ (favicon, og.jpg, silueta, texturas), video/, CNAME
```

## Identidad visual

| Token | Valor | Uso |
|---|---|---|
| `--amarillo` | `#f4c02c` | Acento principal, sellos, botón de contratación, fechas |
| `--naranja` | `#e5522a` | Entradas, ciudades, cinta |
| `--rojo` | `#d33b2c` | Sección Vídeos, "Siguiente" |
| `--azul` | `#2c55b4` | Quiénes somos |
| `--verde` | `#3a9a48` | Detalles, comentarios |
| `--negro` | `#121110` | Fondo |
| `--gris` | `#1d1b1a` | Fondos secundarios |
| `--crema` | `#efe8da` | Texto, papel |

- **Tipografías:**
  - Títulos: **Anton**, mayúsculas.
  - Texto: **Montserrat**.
  - Ambas autoalojadas en `static/fonts/` (woff2 latin).
  - Trajan Pro (la del logo) **no** se usa como fuente web por su licencia de Adobe; el logo va como imagen.
- **Estética:** cartel de concierto grunge.
  - Textura de rayones (`--rayones`) y fotos en duotono por color de sección (`.duotono--<color>`).
  - Siluetas multicolor con `mask` (`.siluetas`).
  - Sellos inclinados (`.sello`) y "chips" de color.

## Tareas frecuentes

- **Añadir un concierto:** nuevo bloque en `data/conciertos.yaml`, con la fecha entre comillas.
  - Las fechas pasadas se ocultan en el build (el workflow reconstruye cada lunes y usa `TZ=Europe/Madrid`).
  - No tocar `partials/fechas.html`.
- **Quitar un concierto o cambiar su enlace de entradas:** editar o borrar el bloque en `data/conciertos.yaml`.
  - Quitar `?utm_…` e `?igsh=…` de los enlaces.
- **Anuncio "Próximamente":** `fechas.proximamente` en `content/_index.*.md`. Borrarlo lo oculta.
- **Fotos de la galería:** añadir o borrar JPG en `assets/fotos/galeria/`.
  - Se ordenan por nombre.
  - Al subir: 2000–2400 px, menos de 1 MB.
  - Si se renombra una foto usada en `foto:` del front matter, actualizar esa referencia.
- **Nuevo vídeo de YouTube:** añadir `codigo` (11 caracteres) en `data/videos.yaml`.
- **Nueva sección:** copiar un `content/<x>.es.md` y su `.en.md`, y ajustar `title`, `slug` (EN), `weight`, `color` y `foto`. Si necesita otra maquetación, crear un layout nuevo.
- **Nuevo artículo del blog:** copiar un archivo de `content/blog/` (`.es.md` y `.en.md`, con `slug` en inglés) y ajustar `title`, `weight` (orden), `resumen`, `seo_titulo`, `seo_descripcion`, `color` y `foto` (una foto propia de `assets/fotos/`, nunca fotos de Queen ni de terceros).
- **Título y descripción para Google:** `seo_titulo` y `seo_descripcion` en el front matter de cada página (140–160 caracteres).
- **Nuevo texto fijo de interfaz:** añadir la clave en `i18n/es.yaml` y `i18n/en.yaml` y usar `{{ i18n "clave" }}`.

## Imágenes y rendimiento

- Las fotos de `assets/` se procesan con Hugo a webp (`.Fill` / `.Resize`) con `srcset` para móvil.
- Mantener `width`/`height` en cada `<img>` para evitar saltos de maquetación.
- Usar `loading="lazy"` fuera de la primera pantalla.
- **Vídeo de portada:**
  - Escritorio: `static/video/portada.mp4` (1280×720).
  - Móvil (≤700 px): `portada-movil.mp4`, vertical 432×768 y ligero.
  - Si se cambia uno, regenerar también el otro y sus `.jpg` de póster.
- **Vídeo de "Después de cada show" (Fotos):** `static/video/saludo.mp4` (1280×720) y `saludo-movil.mp4` (640×640, ≤700 px), con sus `.jpg`. Sin sonido.
- **Fotos de grupo:** solo los cuatro titulares (Gastón, Nicolás, Agustín y Francesc).
- **Comprobar siempre en móvil (390 px):** que no haya scroll horizontal, que el menú se abra y cierre, que la fila de fechas se lea, y que los toques del menú tengan al menos unos 44 px.

## Publicación

- Ver `PUBLICAR.md`.
- **No publicar sin el visto bueno explícito del cliente.**
- `static/CNAME` debe contener siempre `www.bulsaratributo.com`.

## Git

- Commits pequeños, con el mensaje en español y en presente ("Añade concierto en Girona").
- Cambios de diseño o estructura: rama nueva y Pull Request. Contenido (fechas, fotos): directo a `main`.
