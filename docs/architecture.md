# Architecture — Portfolio estático

> **Fase BMAD 4 · System Architect (Winston)**
> Fecha: 2026-12-11 · Estado: implementada

---

## 1. Decisión de stack

**HTML, CSS y JavaScript sin framework ni build.**

| Opción | Descartada por |
|---|---|
| Next.js / Astro | 40 MB de dependencias y una cadena de build para tres páginas estáticas |
| React + Vite | Repetir el stack de RADIANT no aporta señal; el portfolio demuestra criterio, no adhesión a framework |
| Generador de sitios | La plantilla impone estructura y estilo: justo lo que se quiere evitar |
| Webflow / Framer | Coste mensual, HTML sucio, dependencia de plataforma |

**Consecuencias:** cero dependencias en producción (salvo fuentes), despliegue inmediato, mantenimiento manual aceptable para tres páginas. Si el sitio crece a más de 6 proyectos, se evalúa un generador.

---

## 2. Estructura

```
/
├── index.html
├── cv.html                      CV imprimible, estilos propios embebidos
├── work/
│   ├── radiant.html
│   ├── radiant-demo.html
│   └── catfeina.html
├── assets/
│   ├── styles.css               Sistema visual único
│   ├── main.js                  Año + revelado al scroll (40 líneas)
│   └── radiant-demo.js          Datos sintéticos y motor de la demo
├── docs/                        Artefactos BMAD
└── README.md
```

Rutas relativas en todo el sitio. Sin rutas absolutas para que funcione en cualquier subcarpeta.

---

## 3. Modelo de datos de proyectos

Hoy: contenido en HTML. Mañana, si supera los seis proyectos:

```js
{
  slug: "radiant",
  title: "RADIANT",
  subtitle: "Soporte a la decisión en dermatitis atópica pediátrica",
  year: "2026",
  role: "Autora única",
  stack: ["Python", "FastAPI", "React", "AWS"],
  problem: "…",
  constraint: "…",
  delivery: "…",
  metrics: [
    { value: "32", label: "pruebas automatizadas en CI" },
    { value: "56,5%", label: "recall medido", note: "criterio: 95%" }
  ],
  status: "demo",
  caseStudy: "work/radiant.html",
  demo: "work/radiant-demo.html"
}
```

La portada se genera desde ese array. Los casos de estudio siguen siendo HTML escrito a mano: son el producto, no la plantilla.

---

## 4. Demo de RADIANT

**Problema:** el sistema real necesita Python, dependencias y datos. Publicar un backend para una demo es caro y frágil.

**Solución:** demo estática con cinco casos sintéticos y un léxico ponderado en cliente.

```
nota sintética → categorías (escalado, sueño, marcha atópica,
refractariedad, extensión) → puntuación 0-100 → nivel de sospecha
→ borrador de derivación
```

- Determinista: mismo caso, mismo resultado.
- Sin red: no envía nada a ningún sitio.
- Etiquetada como simplificación en cabecera y en el texto inferior.
- El motor real está descrito en el caso de estudio; la demo no pretende medirlo.

**Riesgo asumido:** un lector puede confundir la demo con el producto. Se mitiga con avisos visibles y una sección "Cómo funciona esta demo".

---

## 5. Despliegue

| Opción | Configuración |
|---|---|
| Netlify | Arrastrar carpeta o conectar repo. Sin build. |
| Vercel | Framework preset: "Other". Sin build. |
| GitHub Pages | Rama `main`, raíz. |

Dominio: pendiente. Un `.dev` o `.com` propio; el nombre completo es largo como para usarlo como dominio.

HTTPS obligatorio: las fuentes de Google y los enlaces externos lo asumen.

---

## 6. Rendimiento

- Sin JS bloqueante: `defer` en los dos scripts.
- Sin imágenes en el MVP: la carga es esencialmente HTML y CSS.
- Fuentes con `display=swap` y `preconnect`.
- Presupuesto: < 120 KB de primera carga, sin contar fuentes.

---

## 7. SEO y compartición

- `title` y `description` únicos por página.
- Open Graph básico (sin imagen: se añadirá cuando exista una).
- JSON-LD `Person` en la portada.
- `lang="es"`.
- URLs limpias por archivo; sin parámetros.

---

## 8. Accesibilidad técnica

- `prefers-reduced-motion` desactiva animaciones.
- El revelado se aplica solo con la clase `.js`, así el contenido es visible sin JavaScript.
- `aria-live="polite"` en el panel de la demo.
- Foco visible global.
- Contraste verificado: Lighthouse 100.

---

## 9. Mantenimiento

**Añadir un proyecto:** copiar un caso, escribir, añadir la ficha en `index.html`, añadir el enlace en la navegación.

**Cambiar el diseño:** un solo archivo, `assets/styles.css`, con tokens en `:root`.

**Publicar el CV:** abrir `cv.html` → Imprimir → Guardar como PDF. El PDF se guarda en `assets/` si se quiere enlazar directamente.

---

## 10. Riesgos técnicos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Fuentes externas caídas | Medio | Fallback a Georgia / system-ui |
| Enlaces relativos rotos al mover carpetas | Medio | Mantener estructura; probar antes de publicar |
| Demo malinterpretada como producto | Alto | Avisos y lenguaje explícito |
| Contenido desactualizado (README de RADIANT) | Medio | Revisar cifras cada vez que cambie el proyecto |

---

## 11. Deuda técnica aceptada

- Sin sistema de plantillas: duplicación de cabecera y pie en tres páginas.
- Sin tests: el coste de automatizar tres páginas estáticas supera el beneficio.
- Sin imágenes optimizadas: no hay imágenes todavía.
- Sin CMS: el contenido cambia pocas veces al año.

Se revisará si el sitio supera seis proyectos o si el contenido pasa a actualizarse mensualmente.
