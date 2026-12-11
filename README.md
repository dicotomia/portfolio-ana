# portfolio-ana

> **Archivado.** El sitio vive ahora en el repositorio `anavarro`, que es el que despliega en
> [anavarro.de](https://anavarro.de). Este repositorio se conserva como histórico del taller:
> no hacer cambios aquí.

Portfolio profesional de Ana Isabel Navarro Jiménez.
Estático, sin framework ni build. HTML, CSS y 40 líneas de JavaScript.

## Estructura

```
index.html              Página principal: hero, proyectos, experimentos, sobre mí, contacto
cv.html                 CV imprimible (A4, una página)
v0/                     Archivo del portfolio anterior (Windows XP). Servir en /v0
work/
  radiant.html          Caso de estudio: RADIANT
  radiant-demo.html     Demo interactiva con datos sintéticos
  catfeina.html         Caso de estudio: Catfeina
assets/
  styles.css            Sistema visual completo
  main.js               Año del footer y animación de entrada
  radiant-demo.js       Datos sintéticos y motor de la demo
docs/                   Documentación de proyecto (BMAD)
  project-brief.md      Fase 1 · posicionamiento y diagnóstico
  prd.md                Fase 2 · producto
  ui-ux-spec.md         Fase 3 · sistema visual
  architecture.md       Fase 4 · stack y decisiones
  cv/                   CV en Markdown, tres versiones
```

## Ver en local

```
python -m http.server 8111
```

Abre `http://127.0.0.1:8111/`.

> No abras `index.html` con doble clic: los enlaces relativos a `assets/` y `work/`
> fallan con el protocolo `file://` en algunos visores.

## Decisiones de diseño

- **Dirección:** editorial clínico. Fraunces (serif) para titulares, IBM Plex Sans para
  texto, IBM Plex Mono para metadatos, fechas y cifras.
- **Paleta:** papel cálido `#F6F4EF`, tinta `#17181A`, verde clínico `#1E4B3F` como único
  acento. Sin gradientes, sin sombras, sin tarjetas.
- **Sin imágenes:** los proyectos se explican con tipografía y datos, no con mockups
  falsos. Cuando existan capturas reales, se añadirán.
- **Mejora progresiva:** el contenido se ve sin JavaScript; la animación de entrada solo
  se aplica si hay JS.
- **Accesibilidad:** HTML semántico, enlace para saltar al contenido, foco visible,
  contraste alto y respeto a `prefers-reduced-motion`.

## Pendiente antes de publicar

- [ ] Sustituir `[NOMBRE EXACTO]` del certificado AWS en `cv.html`.
- [ ] Foto profesional en el hero (opcional, decisión pendiente).
- [ ] Métricas reales de Catfeina.
- [ ] Demo pública de RADIANT y enlace desde el caso de estudio.
- [ ] Abrir repos `derma` y `catfeina` en GitHub y enlazarlos.
- [ ] Dominio propio.
- [ ] Generar el PDF del CV: abrir `cv.html` → botón "Imprimir / PDF" → Guardar como PDF.
- [ ] Comprobar el resultado en móvil real.

## Despliegue

Cualquier hosting estático sirve. Netlify o Vercel: arrastrar la carpeta, sin configuración.
GitHub Pages: publicar desde la rama principal, raíz del repositorio. No hay build.

**Importante:** `v0/` usa rutas absolutas con prefijo `/v0/`, así que solo funciona
servido en esa ruta (dominio raíz). Si el sitio se publica en un subdirectorio distinto,
hay que reescribir esas rutas.

## Documentación

Las decisiones de producto, el posicionamiento y el diagnóstico de la búsqueda de empleo
están en `docs/project-brief.md`.
