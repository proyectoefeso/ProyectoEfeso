# Proyecto Éfeso: página web (contexto para seguir el trabajo)

Este archivo resume dos conversaciones con Claude sobre la página web de **Proyecto Éfeso**. Está pensado para adjuntarlo al empezar una conversación nueva, junto con el repo https://github.com/proyectoefeso/ProyectoEfeso.

## Para empezar la conversación nueva

Adjuntá este zip y pegá algo así:

> Te paso el traspaso del sitio de Proyecto Éfeso. Leé `CONTEXTO.md` primero. La versión vigente está en el repo `proyectoefeso/ProyectoEfeso` (Astro + Pages CMS). No cambies el diseño salvo que lo pida.

**Pedido para Claude:** el repo `proyectoefeso/ProyectoEfeso` es la versión vigente y aprobada. No cambies el estilo, las imágenes ni la estructura salvo que se pida. Los cambios, puntuales.

---

## 1. Qué es Proyecto Éfeso

- Comunidad de jóvenes (de 18 a 35 años) del **Convento Santo Domingo**, Av. Belgrano 380, CABA (Buenos Aires), vinculada a los frailes dominicos.
- Bio oficial (del Linktree): *«Somos una comunidad de jóvenes que, desde la oración y el arte, quiere anunciar la belleza del Evangelio.»*
- Logo: estrella de ocho puntas con «PROYECTO ÉFESO» debajo (archivos en `logos/`).
- La música («Regina Caeli») la producen **los frailes dominicos en colaboración con Proyecto Éfeso**. Hay que decirlo así.
- El WhatsApp de consultas (+54 9 2944 28-4686) es **del encargado del grupo** y se muestra como «WhatsApp del encargado».

### Links oficiales
| Qué | Link |
|---|---|
| Instagram | https://www.instagram.com/proyectoefeso/ |
| Linktree | http://linktr.ee/proyectoefeso |
| Grupo de anuncios de WhatsApp | https://chat.whatsapp.com/DJdToXsaWbaCdvFtRvg6aL |
| WhatsApp del encargado | https://api.whatsapp.com/send?phone=5492944284686 |
| Spotify (artista) | https://open.spotify.com/intl-es/artist/3A3n13lt9CrLIYpaBUrSIz |
| «El Espíritu del Señor» | https://open.spotify.com/intl-es/track/1aaFBHCSinB0kRAbNFdu1b |
| Videoclip «Regina Caeli» | https://youtu.be/VBaqGmUofZY |
| Referencia de estilo | https://hemosvistosugloria.op.org.ar/ |

---

## 2. Decisiones tomadas

### Formato
- **Una sola página** con secciones (se comparó contra una versión de tres páginas y se eligió la de una).
- **No se publica para la charla del 23/12/2026.** La sección «Próxima charla» y la imagen «Mary and Eve» (con derechos, sin permiso) se sacaron.

### Secciones, en orden
1. **Portada:** «La adoración de los pastores» (Honthorst), título, bio, botones «Sumate por WhatsApp» y «Ver próximas actividades».
2. **Éfeso:** qué es, «La Anunciación» de Fra Angelico en blanco y negro (a color al pasar el mouse) e historia.
3. **Grupos:** tarjetas con ícono, descripción y cuándo se reúne.
4. **Actividades:** agenda de flyers (lo que se viene) + actividades anuales.
5. **Templo vivo:** sección propia (es actividad anual, pero tiene su lugar y su botón en el menú).
6. **Música:** videoclip destacado + lista de canciones.
7. **Artículos:** los últimos 3; cada artículo tiene su página (`/articulos/<nombre>/`) y hay un listado en `/articulos/`.
8. **Donar y contacto:** alias con botón «Copiar alias», WhatsApp del encargado, Instagram y dirección.

### Menús
- **Computadora (≥ 992 px):** botón hamburguesa arriba a la izquierda que abre un **menú lateral**; a la derecha, «Donar» y «Sumate».
- **Celular y tablet:** **barra flotante abajo**: Éfeso · Agenda · Templo vivo · Música · Más. «Más» abre una hoja desde abajo con todas las secciones. La barra marca la sección que se está viendo.

### Diseño (sin cambios respecto de lo aprobado antes)
- Oscuro y contemplativo, como *Hemos Visto Su Gloria*, pero más joven. Pinturas grandes. Títulos de tamaño moderado (no agrandarlos).
- «PROYECTO ÉFESO» en mayúsculas en el encabezado y el pie; dentro de frases, «Proyecto Éfeso».
- Tipografías: **Marcellus** (títulos) y **Hanken Grotesk** (texto), ahora servidas desde el propio sitio.
- Colores (variables al principio de `src/styles/estilos.css`): fondo `#0D0A08`, fondo 2 `#17110D`, crema `#F4EBDD`, crema suave `#C6B8A6`, dorado `#E9A55C`, brasa `#B23715`.

### Tecnología
- **Astro 7** (genera HTML estático) + **Bootstrap 5.3** (desde npm).
- **Pages CMS** (https://app.pagescms.org) como panel para cargar contenido sin tocar código. Se eligió porque los editores no necesitan cuenta de GitHub: se los invita por email y ven formularios. Se descartaron: HTML + planilla de Google (incómodo para artículos), Decap/Sveltia CMS (login más complicado), WordPress (mantenimiento y costo), Wix/Squarespace (se pierde el diseño).
- **Hosting:** GitHub Pages, con el workflow `.github/workflows/publicar.yml`, que publica en cada cambio en `main`. Si el repo es privado, GitHub Pages pide plan pago (alternativa gratis: Cloudflare Pages o Netlify).

### Qué se edita desde el panel (`.pages.yml`)
| En el panel | Archivos | Detalle |
|---|---|---|
| Actividades (agenda) | `src/content/actividades/*.md` | fecha, hasta, título, horario, lugar, descripción, flyer (4:5), botón y link. **Las vencidas se ocultan solas** en el navegador, sin volver a publicar. Si no queda ninguna, aparece «Pronto anunciamos…». |
| Artículos | `src/content/articulos/*.md` | con texto enriquecido; «Borrador» no se publica |
| Grupos | `src/content/grupos/*.md` | ícono a elegir, orden |
| Música | `src/content/musica/*.md` | el primero de YouTube marcado «destacado» va como video grande |
| Qué es Éfeso e historia | `src/data/efeso.json` | |
| Actividades anuales | `src/data/anuales.json` | |
| Templo vivo | `src/data/templo-vivo.json` | |
| Portada, contacto y donaciones | `src/data/sitio.json` | incluye alias, CBU y titular |

Las imágenes que se suben quedan en `public/uploads/`.

**Contenido de ejemplo:** todo lo que no se sabía (historia, grupos y horarios, calendario anual, texto de Templo vivo, artículos, alias y titular, y los 4 flyers) es de relleno. Cada cosa tiene la casilla **«Es contenido de ejemplo»**: mientras está tildada, la web muestra una etiqueta punteada que lo avisa. Al reemplazar el contenido, se destilda.

### Detalles técnicos que conviene saber
- Astro 7 usa otro procesador de Markdown por defecto; para el plugin que corrige las rutas de las imágenes dentro de los artículos se instaló `@astrojs/markdown-remark` y se usa `markdown.processor: unified({...})` en `astro.config.mjs`.
- La ruta base (`/ProyectoEfeso/` en GitHub Pages, `/` con dominio propio) la pasa el workflow con las variables `SITE` y `BASE`. Las rutas internas pasan por la función `u()` de `src/lib/util.ts`.
- Ya tiene `og:image` y demás datos para la vista previa al compartir el link.
- Verificado: compila sin errores ni advertencias, no se desborda hasta 320 px, y el ocultamiento de actividades vencidas se probó simulando fechas.
- `package-lock.json` apunta a registry.npmjs.org (sirve para `npm ci` en GitHub).

---

## 3. Imágenes y derechos

| Archivo (`public/uploads/`) | Obra | Derechos |
|---|---|---|
| `honthorst-pastores.jpg` | «La adoración de los pastores», Gerard van Honthorst, hacia 1622 | Dominio público |
| `fra-angelico-anunciacion.jpg` | «La Anunciación», Fra Angelico, siglo XV | Dominio público |
| `regina-caeli.jpg` | Portada del videoclip «Regina Caeli» | Del propio videoclip |
| `flyer-*.jpg` | Flyers de ejemplo armados con las pinturas de arriba | Reemplazar por los reales |

«Mary and Eve» (Hna. Grace Remington) **ya no se usa**.

---

## 4. Estado y próximos pasos

- [x] Sitio migrado a Astro + Pages CMS, una sola página. Primer commit hecho (`main`).
- [x] Subido a GitHub: https://github.com/proyectoefeso/ProyectoEfeso (rama `main`). Este archivo y los logos están en `docs/`.
- [ ] **Activar GitHub Pages:** en el repo, Settings > Pages > Source: **GitHub Actions**. El sitio queda en `https://proyectoefeso.github.io/ProyectoEfeso/`.
- [ ] **Conectar Pages CMS:** entrar a https://app.pagescms.org con la cuenta proyectoefeso, elegir el repo e invitar por email a los editores.
- [ ] **Reemplazar el contenido de ejemplo** (ver arriba) y destildar «Es contenido de ejemplo».
- [ ] **Confirmar** que «El Espíritu del Señor» es de Proyecto Éfeso.
- [ ] Más adelante: dominio propio (por ejemplo un `.com.ar` en NIC Argentina) y los ajustes menores que quedaron para después (fresco a color en celular, imagen de portada con `fetchpriority`, pasar imágenes a WebP).

---

## 5. Dónde está cada cosa

- `docs/CONTEXTO.md`: este resumen.
- `docs/logos/`: logo de Proyecto Éfeso en negro y en azul (PNG), y la estrella sola en dorado (PNG y SVG).
- El resto del repo es el proyecto Astro. Para correrlo: `npm install` y `npm run dev`. El `README.md` explica cómo cargar contenido, para pasárselo a los editores.
