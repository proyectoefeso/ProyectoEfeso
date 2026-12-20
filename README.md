# Proyecto Éfeso: sitio web

Sitio de [Proyecto Éfeso](https://www.instagram.com/proyectoefeso/), comunidad de jóvenes del Convento Santo Domingo (Av. Belgrano 380, CABA).

Hecho con [Astro](https://astro.build) y Bootstrap 5.3. El contenido se carga desde [Pages CMS](https://pagescms.org), sin tocar código.

## Cargar contenido (para editores)

1. Entrar a **https://app.pagescms.org** con la invitación que llega por email (o con GitHub).
2. Elegir el proyecto `ProyectoEfeso`.
3. En el menú de la izquierda:
   - **Actividades (agenda):** "Nueva actividad", completar fecha, título, lugar y subir el flyer (vertical, 1080 × 1350 px). Las actividades vencidas desaparecen solas de la web.
   - **Artículos:** título, fecha, imagen, resumen y texto. Si se marca "Borrador", no se publica.
   - **Grupos**, **Música**, **Qué es Éfeso e historia**, **Actividades anuales**, **Templo vivo** y **Portada, contacto y donaciones**.
4. Guardar. El sitio se actualiza solo en uno o dos minutos.

Todo lo que dice "Contenido de ejemplo" en la web es de relleno. Para sacar la etiqueta, reemplazar el contenido y destildar **Es contenido de ejemplo**.

## Para desarrolladores

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

- `src/pages/index.astro`: la página (una sola, con secciones). `src/pages/articulos/`: página de cada artículo y listado.
- `src/components/`: una sección por archivo.
- `src/content/`: actividades, artículos, grupos y música (Markdown). Esquemas en `src/content.config.ts`.
- `src/data/`: textos fijos (JSON).
- `public/uploads/`: imágenes que se suben desde el panel.
- `src/styles/estilos.css`: colores, tipografías (Marcellus y Hanken Grotesk) y tamaños, con variables al principio.
- `.pages.yml`: qué se puede editar desde Pages CMS.

### Publicación

`.github/workflows/publicar.yml` publica en GitHub Pages en cada cambio en `main`.
En el repo: **Settings > Pages > Source: GitHub Actions**. Con dominio propio, la ruta base se ajusta sola.

### Menús

- Computadora (≥ 992 px): botón hamburguesa arriba a la izquierda, que abre un menú lateral.
- Celular y tablet: barra flotante abajo (Éfeso · Agenda · Templo vivo · Música · Más).

## Pendientes

- Reemplazar el contenido de ejemplo: historia, grupos, calendario anual, Templo vivo, artículos, alias y titular, y los flyers de muestra.
- Confirmar que «El Espíritu del Señor» es de Proyecto Éfeso.
- Imágenes de portada y de «Qué es»: pinturas de dominio público (Honthorst, Fra Angelico).
