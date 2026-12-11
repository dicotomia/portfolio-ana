# PRD — Portfolio profesional

> **Fase BMAD 2 · Product Manager (John)**
> Basado en `project-brief.md`. Estado: implementado y pendiente de validación.
> Fecha: 2026-12-11

---

## 1. Objetivo del producto

Una web estática que convierta a un hiring manager técnico en una conversación, demostrando criterio de ingeniería en dos proyectos reales. No es un escaparate de tecnologías ni un CV extendido.

**Métrica principal:** ≥ 3 primeras entrevistas en 8 semanas.
**Métrica de conversión:** ≥ 40 % de visitantes que abren un caso de estudio.

---

## 2. Usuarios

| Usuario | Qué busca | Qué le convence |
|---|---|---|
| Hiring manager técnico | Ver si sabe construir y justificar | Decisiones, métricas, límites reconocidos |
| Reclutador técnico | Encaje rápido de rol y nivel | Titular claro, stack, disponibilidad, CV |
| Equipo de datos/IA | Profundidad en NLP clínico | Pipeline, evaluación, MLOps |

---

## 3. Alcance del MVP

### Dentro

- Página principal: hero, dos proyectos, sobre mí, contacto.
- Dos casos de estudio: RADIANT y Catfeina.
- Demo interactiva de RADIANT con datos sintéticos.
- CV imprimible en A4 desde el navegador.
- Versiones Markdown del CV para tres tipos de oferta.
- Metadatos de compartición y datos estructurados.

### Fuera

- Blog, newsletter, formulario de contacto con backend.
- Modo oscuro, multiidioma, buscador.
- Panel de administración o CMS.
- Analítica con cookies (se puede añadir sin banner si es sin cookies).

---

## 4. Requisitos funcionales

**RF-01 · Hero.** Debe comunicar rol, especialidad, disponibilidad y ubicación en menos de 10 segundos de lectura.

**RF-02 · Proyectos.** Dos entradas, orden fijo (RADIANT primero). Cada una con problema, restricción, entrega y una cifra verificable.

**RF-03 · Caso de estudio.** Estructura fija: problema → restricciones → arquitectura → decisiones → resultados medidos → lo que no funciona → siguiente paso.

**RF-04 · Demo.** Selección de paciente sintético, resaltado de evidencias, puntuación, borrador de derivación y aviso explícito de que no es producto clínico.

**RF-05 · Sobre mí.** Relato en primera persona que explique el paso de lo clínico a lo técnico sin autocompasión ni épica.

**RF-06 · Contacto.** Email, LinkedIn, GitHub y CV. Sin formulario.

**RF-07 · CV.** Una página A4 imprimible, tres variantes en Markdown.

**RF-08 · Navegación.** Anclas internas, retorno a proyectos desde cada caso, enlace entre casos.

---

## 5. Requisitos no funcionales

| Requisito | Criterio |
|---|---|
| Rendimiento | Carga < 1 s en 3G rápida; sin dependencias JS salvo las propias |
| Accesibilidad | Lighthouse ≥ 95; HTML semántico; foco visible; contraste AA |
| Legibilidad | Ancho de línea ≤ 70 caracteres en prosa |
| Privacidad | Sin cookies, sin trackers de terceros |
| Mantenibilidad | Un proyecto nuevo = un HTML + una entrada en la portada |
| SEO | Metadatos, Open Graph, datos estructurados de persona |
| Honestidad | Toda cifra debe ser rastreable a un documento del repositorio |

---

## 6. Criterios de aceptación

- [x] La portada se entiende sin hacer scroll más allá del hero.
- [x] Cada proyecto declara su estado real, incluido lo que no funciona.
- [x] La demo funciona sin backend y sin datos reales.
- [x] El CV cabe en una página A4.
- [x] Todo enlace externo abre en pestaña nueva con `rel="noopener"`.
- [x] El contenido se ve con JavaScript desactivado.
- [ ] Revisión en móvil real.
- [ ] Enlace a demo desplegada desde el caso de estudio.

---

## 7. Narrativa de cada proyecto

### RADIANT

> Un pediatra tiene cinco minutos y el diagnóstico está en texto libre. Construí un sistema que lee la historia, encuentra las señales y propone derivar. No diagnostica: explica por qué levanta la mano.

Tono: sobrio, clínico, sin épica. La cifra que abre es el fallo (56,5 % frente a 95 %), no el acierto.

### Catfeina

> Un negocio real con cinco áreas y tres tipos de usuario. La parte interesante no es la tienda: es que los permisos viven en el servidor, no en la interfaz.

Tono: pragmático. Es el proyecto que demuestra que sabe llevar algo a producción y mantenerlo.

---

## 8. Métricas

| Métrica | Herramienta | Objetivo |
|---|---|---|
| Visitas | Analítica sin cookies (Plausible/Umami) | 100/mes |
| Apertura de caso | Evento de clic | ≥ 40 % |
| Descarga de CV | Evento de clic | ≥ 15 % |
| Contacto | Email recibido | ≥ 1/semana en campaña activa |

---

## 9. Riesgos

| Riesgo | Mitigación |
|---|---|
| Que la demo parezca un producto clínico | Aviso visible en cabecera y pie |
| Que el tono suene a venta | Lenguaje de ingeniero, no de agencia |
| Que el portfolio sustituya la búsqueda activa | Candidaturas en paralelo, no después |
| Que RADIANT parezca marketing | Métricas reales y sección de fallos |

---

## 10. Roadmap

1. **Ahora:** revisión visual, demo publicada, CV en PDF.
2. **Enero:** abrir repos, perfil de GitHub, candidaturas segmentadas.
3. **Después:** tercer proyecto solo si aporta una capacidad nueva.
