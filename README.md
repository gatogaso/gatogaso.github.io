# Web de Bulsara – The Queen Experience

Web oficial de **www.bulsaratributo.com**.

Está hecha con [Hugo](https://gohugo.io) (el mismo sistema que la web anterior): los textos viven en
archivos de texto sencillos y, cada vez que se guarda un cambio en GitHub, la web se publica sola en
1–2 minutos. **No hace falta saber programar ni instalar nada** para el día a día.

---

## Qué archivo tocar para cada cosa

| Quiero cambiar…                              | Archivo                                   |
|----------------------------------------------|-------------------------------------------|
| Añadir o quitar un concierto (con enlace de entradas e Instagram) | `data/conciertos.yaml` |
| Anuncio "Próximamente" (gira Argentina/Chile) | `content/_index.es.md`, apartado `proximamente` |
| Portada (frase, datos, texto de resumen) | `content/_index.es.md` (inglés: `_index.en.md`) |
| Quiénes somos (texto y músicos)              | `content/quienes-somos.es.md`             |
| Más que un tributo (texto, puntos, comentarios del público) | `content/mas-que-un-tributo.es.md` |
| Contacto (texto)                             | `content/contacto.es.md`                  |
| Resumen y foto de cada tarjeta de la portada | campos `resumen` y `foto` arriba de cada archivo de `content/` |
| Orden de las secciones en el menú            | campo `weight` de cada archivo de `content/` (1 = primero) |
| Email, teléfonos, redes, nombre de la banda  | `hugo.toml` (apartado `[params]`)         |
| Textos fijos de botones y etiquetas ("Siguiente", "Menú", "Cerrar", asunto del email…) | `i18n/es.yaml` (inglés: `i18n/en.yaml`) |
| Vídeos de YouTube y vídeo vertical           | `data/videos.yaml` (archivos en `static/video/`) |
| Lista de salas donde hemos tocado            | `data/escenarios.yaml`                    |
| Fotos de la galería                          | carpeta `assets/fotos/galeria/`           |
| Fotos de los músicos                         | carpeta `assets/fotos/musicos/`           |
| Vídeo de fondo de la portada                 | `static/video/portada.mp4` (+ `portada.jpg` de reserva) |
| Fondo de la sección Contacto                 | `assets/fotos/portada/publico.jpg`        |
| Logo blanco y emblema del pie                | carpeta `assets/img/` (la web genera versiones ligeras) |
| Favicon, imagen para redes sociales (`og.jpg`) | carpeta `static/img/`                   |
| Colores y tipografías                        | `assets/css/estilos.css` (arriba del todo) |

## Contenido separado de la maqueta

Regla de oro: **para el día a día solo se tocan `content/`, `data/`, `i18n/`, `hugo.toml` y las carpetas de fotos.**

- `content/` → textos de cada página.
- `data/` → listas: conciertos, salas, vídeos.
- `i18n/` → textos fijos de la interfaz en cada idioma.
- `hugo.toml` → datos de contacto y redes.
- `layouts/` (plantillas HTML), `assets/css/` (diseño) y `assets/js/` → **solo para cambios de diseño o estructura**, mejor en una rama.

## Cómo está organizada

La portada es un **resumen**: el cartel con el vídeo y una tarjeta por sección. Cada tarjeta abre su propia
página (Quiénes somos, Más que un tributo, Fotos, Vídeos, Contacto), y al final de cada página hay un
enlace a la siguiente. Cada página tiene su archivo en `content/` (`.es.md` en español, `.en.md` en inglés).
Para añadir una sección nueva: copia uno de esos archivos, cámbiale el nombre, el título y el `weight`.

## Cómo hacer un cambio desde el navegador (lo más fácil)

1. Entra en el repositorio en GitHub y abre el archivo (por ejemplo `data/conciertos.yaml`).
2. Pulsa el **lápiz** ✏️ (arriba a la derecha) para editar.
3. Cambia el texto. Respeta las comillas `"…"` y los espacios de la izquierda.
4. Pulsa **Commit changes…**, escribe una frase corta de lo que has hecho
   (ej. *"Añado concierto en Girona 12/3"*) y confirma.
5. En la pestaña **Actions** verás una bolita amarilla (publicando) que pasa a verde ✅ (publicado).
   Si sale roja ❌, algo del archivo está mal escrito: ábrelo, revisa comillas y espacios, o deshaz el cambio
   (ver más abajo).

### Ejemplo: añadir un concierto

En `data/conciertos.yaml` copia un bloque y cámbialo:

```yaml
- fecha: "2027-03-12"
  ciudad: "Girona"
  lugar: "Auditori de Girona"
  entradas: "https://enlace-a-la-venta-de-entradas"
  instagram: "https://www.instagram.com/p/codigo-del-post/"
```

- La fecha siempre en formato `AAAA-MM-DD` y entre comillas.
- `entradas` e `instagram` son opcionales: si no hay enlace, deja `""`.
- Copia los enlaces **sin** la parte final `?utm_…` o `?igsh=…`.
- Los conciertos pasados se ocultan solos (la web se reconstruye cada lunes).
- **Quitar un concierto:** borra su bloque entero (las 5 líneas).
- **Cambiar el enlace de entradas:** edita solo la línea `entradas:` de ese concierto.

### Anuncio "Próximamente" (gira)

En `content/_index.es.md` (y `_index.en.md`), dentro de `fechas:`, está el bloque `proximamente:` con
`etiqueta`, `titulo` y `texto`. Cambia el texto, o borra esas 4 líneas para quitar el anuncio.

### Añadir o quitar fotos de la galería

En GitHub entra en `assets/fotos/galeria/` → **Add file → Upload files** y arrastra las fotos (JPG).
Para quitar una, ábrela y pulsa los tres puntos → **Delete file**.
Las fotos se muestran por orden alfabético del nombre (por eso empiezan por `01-`, `02-`…).
La web genera sola las versiones ligeras (webp, varios tamaños para móvil y ordenador).
Recomendación al subir: **JPG de 2.000–2.400 px por el lado largo y menos de 1 MB** (exporta con calidad 85).
Fotos más grandes no se ven mejor y hacen el repositorio más pesado.
Si cambias el nombre de una foto que usa una tarjeta de la portada (campo `foto:` de un archivo de `content/`),
actualiza también ese campo.

## Deshacer un cambio

Todo queda guardado en el historial (eso es lo bueno de *git*). En GitHub:
pestaña **Commits** → abre el cambio que quieres deshacer → copia el texto antiguo y vuelve a guardarlo.
Si alguien con más experiencia ayuda: `git revert <código-del-commit>`.

## Trabajar con cambios grandes (ramas y revisión)

Para cambios de diseño o secciones nuevas, lo ordenado es:

1. Crear una **rama** nueva (ej. `nueva-seccion-prensa`).
2. Hacer los cambios ahí.
3. Abrir un **Pull Request** para revisarlo entre todos.
4. Al fusionarlo con `main`, la web se publica.

Los cambios pequeños (un concierto, una foto) se pueden hacer directamente en `main`.

## Ver la web en tu ordenador antes de publicar (opcional)

1. Instala Hugo **extended** (versión 0.152.2 o superior): https://gohugo.io/installation/
2. Descarga el repositorio (`git clone …`) y, dentro de la carpeta, ejecuta:

   ```
   hugo server
   ```
3. Abre http://localhost:1313 — cada cambio que guardes se ve al instante.

## Cómo está publicada

- **Alojamiento:** GitHub Pages (gratis). El archivo `.github/workflows/publicar.yml` hace la publicación
  automática en cada cambio y además cada lunes.
- **Dominio:** `www.bulsaratributo.com` (archivo `static/CNAME`). Los registros DNS del dominio apuntan a GitHub Pages.
  Para el paso a producción, ver `PUBLICAR.md`.
- **Estética:** cartel de concierto grunge. Las fotos se ven en "duotono" (blanco y negro teñido de amarillo,
  naranja, azul o verde, como los flyers) gracias al CSS: no hace falta editarlas, basta con subir la foto normal.
  Las texturas de rayones y el recorte naranja de la banda salen del dossier (`static/img/`).
- **Tipografías:** Anton (títulos, parecida a la Impact del dossier) y Montserrat (texto), ambas libres
  y alojadas en la propia web (`static/fonts/`).
- Los logos con la tipografía Trajan son imágenes PNG; la fuente Trajan Pro **no** se usa como fuente web
  porque es una fuente comercial de Adobe y su licencia de escritorio normalmente no cubre el uso web.

## Estructura de carpetas

```
content/        Textos de la página (ES y EN)
data/           Conciertos, salas y vídeos
i18n/           Textos fijos de botones y etiquetas (ES y EN)
assets/img/     Logo y emblema (la web los optimiza)
assets/fotos/   Fotos (la web genera versiones ligeras automáticamente)
assets/css/     Diseño (colores, tamaños)
assets/js/      Menú móvil, vídeo y visor de fotos
layouts/        Plantillas HTML (solo para cambios de estructura)
static/         Archivos que se publican tal cual (iconos, fuentes, vídeos, texturas, CNAME)
CLAUDE.md       Guía técnica para asistentes de IA (Claude Code)
PUBLICAR.md     Paso a paso para publicar la web en el dominio
```

## Seguridad (revisada el 12/12/2026)

- Web 100 % estática: sin servidor propio, base de datos, formularios, cookies, `localStorage` ni dependencias npm.
- Sin `innerHTML`, `eval` ni `document.write`: el vídeo de YouTube se crea con nodos del DOM y solo acepta códigos válidos.
- Todos los enlaces externos llevan `rel="noopener noreferrer"`.
- Política de seguridad de contenido (CSP) en `layouts/_default/baseof.html`: solo se permiten recursos propios,
  miniaturas de YouTube y el reproductor `youtube-nocookie.com`. **Si añades un recurso externo nuevo
  (un widget, una fuente de Google, un formulario), hay que añadir su dominio a esa línea o no cargará.**
- Fuentes y vídeos alojados en la propia web: sin CDNs ni analítica de terceros.
- GitHub Pages ya sirve HTTPS y HSTS; no permite cabeceras propias (X-Frame-Options, etc.). Si algún día hacen falta,
  habría que pasar a Cloudflare Pages o Netlify y usar un archivo `_headers`.
- Los datos de contacto que aparecen (email y móviles) son los de contratación, publicados a propósito.
- **El repositorio de publicación es público**: todo lo que se suba se puede leer. Nunca subas contraseñas, tokens,
  claves, enlaces privados de Drive, riders ni contratos. La publicación no necesita ningún secreto
  (GitHub Actions usa su propio permiso temporal).
- El vídeo de fondo de la portada se queda quieto si el sistema tiene activado "reducir movimiento".
- Revisión de secretos del 16/12/2026: ningún secreto en el código ni en el historial.
