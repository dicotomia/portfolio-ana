# Project Brief — Portfolio profesional de Ana Isabel Navarro Jiménez

> **Fase BMAD 1 · Business Analyst (Mary)**
> Estado: **borrador para validación**
> Fecha: 2026-12-11
> Entregable siguiente: `prd.md` (Fase 2, John/PM)

---

## 1. Resumen ejecutivo

Ana Isabel Navarro Jiménez es desarrolladora junior (~12 meses de experiencia real, incluyendo un programa de formación con reto empresarial) con una combinación poco frecuente: **dos títulos superiores sanitarios** (Laboratorio Clínico y Biomédico; Imagen para el Diagnóstico y Medicina Nuclear), **DAW**, **Máster en IA y Big Data en curso**, y un proyecto técnico de nivel superior al de su experiencia nominal (RADIANT, CDSS pediátrico con NLP, FHIR, API, portal y MLOps).

El problema no es la capacidad técnica ni la falta de proyectos. Es el **empaquetado y el foco**: un CV con cinco identidades y cero métricas, un GitHub público vacío, cinco repositorios de portfolio sin terminar y candidaturas enviadas a roles genéricos donde compite con cientos de candidatos y sin ventaja diferencial.

El portfolio debe resolver una sola cosa: **convertir a un hiring manager de healthtech en una conversación**, demostrando rigor de ingeniería sobre datos clínicos regulados.

---

## 2. Objetivo del producto

| Objetivo | Medida | Horizonte |
|---|---|---|
| Consegir entrevistas para roles de desarrollo en salud / fullstack | ≥ 3 primeras entrevistas | 8 semanas (enero–febrero 2027) |
| Corregir el embudo de candidaturas | Tasa de respuesta ≥ 10 % sobre candidaturas targeted | 6 semanas |
| Convertir el portfolio en prueba técnica viva | ≥ 1 entrevistador que cite un proyecto del portfolio | 3 meses |
| Salir del rol "junior genérica" | Posicionamiento único y consistente en CV, LinkedIn, GitHub y web | 2 semanas |

**Objetivo explícito que NO persigue:** ser un escaparate de todo lo que sabe hacer. Un portfolio que lo enseña todo no se recuerda.

---

## 3. Público objetivo

### Persona 1 — Hiring manager técnico de healthtech (prioridad 1)

- **Quién:** lead de equipo o CTO de producto sanitario (Savana, Quibim, Mediktor, Tucuvi, Idonia, Dedalus, Glintt, hospitales digitales).
- **Qué escanea:** 30-60 segundos. Busca evidencia de que sabe construir software que toca datos clínicos sin romper nada.
- **Qué le convence:** decisiones de arquitectura justificadas, tests, manejo de PII, FHIR, evaluación de modelos, capacidad de reconocer límites.
- **Qué le espanta:** "apasionada por la IA", listas de tecnologías, demos sin datos, proyectos de tutorial.

### Persona 2 — Reclutador técnico / RRHH (prioridad 2)

- **Qué escanea:** keywords, nivel, ubicación, disponibilidad, stack.
- **Qué necesita:** un titular claro, un CV de una página, un enlace que funcione y no obligue a interpretar.
- **Nota:** muchos filtros piden "Grado". Con FP Superior + Máster puede haber descarte automático en algunas vacantes; el portfolio y el referido son la vía para saltarlo.

### Persona 3 — Equipo de datos/IA de farma o investigación (prioridad 3, medio plazo)

- **Qué escanea:** capacidad de tratar texto clínico, métricas, MLOps, cumplimiento.
- **Conversion:** más lenta, menos plazas junior, mayor techo salarial.

**Conversión principal:** agendar una conversación o responder a un email. **Conversión secundaria:** descargar CV. No hay formulario de contacto largo, ni newsletter, ni blog en el MVP.

---

## 4. Propuesta de valor

> **"Desarrollo software para salud con IA dentro: del dato clínico al portal que usa el médico."**

> **Nota terminológica:** en España "producto sanitario" es un término regulado (Reglamento UE 2017/745, MDR) y designa un dispositivo médico, incluido el software (SaMD). En el portfolio se usa "software para salud" o "healthtech" para no atribuirse una categoría regulatoria que no corresponde. En una entrevista con una empresa del sector, esa distinción se nota.

Tres pruebas que la sostienen:

1. **Dominio real** — dos titulaciones sanitarias y experiencia en laboratorio y diagnóstico por imagen. No es empatía de diseño: es conocimiento de cómo se genera, se etiqueta y se rompe un dato clínico.
2. **Entrega end-to-end** — RADIANT: ingesta, anonimización, scoring, API, portal React, autenticación, MLOps, infraestructura como código.
3. **Rigor medible** — criterios de aceptación, tests, y un informe que **reconoce que un criterio no se cumple** (recall de PII 56,5 % frente al 95 % exigido) con análisis de causas y segunda iteración. Esto es más valioso que cualquier claim de "modelo con 99 % de accuracy".

**Anti-posicionamiento:** no es "AI researcher", no es "fullstack genérica", no es "data scientist". Es ingeniería de producto con criterio clínico.

---

## 5. Inventario de proyectos

### 5.1 RADIANT — proyecto estrella

| Campo | Detalle |
|---|---|
| **Qué es** | Sistema de soporte a la decisión (CDSS) que detecta señales de dermatitis atópica moderada-severa en historiales pediátricos y sugiere derivación al especialista. No diagnostica. |
| **Origen** | Reto de formación Sanofi × Saturno Academy. **No es un puesto de trabajo ni un cliente real.** Datos 100 % sintéticos. |
| **Problema** | Infradiagnóstico pediátrico: el pediatra tiene 5 minutos y el texto libre esconde la señal. |
| **Rol** | Autora única del código y la documentación (verificar alcance frente al equipo del programa). |
| **Evidencia técnica** | 41 ficheros Python, 92 TS/TSX, 32 tests, FastAPI, React 19 + TypeScript + TanStack Query + OIDC, Playwright + axe (accesibilidad), MLflow, Terraform, FHIR R4, Presidio/spaCy para PII, ADRs y PRD propios. |
| **Resultado medible** | Recall de PII 56,5 % global (PERSON 93,3 %, EMAIL 100 %, DNI 0 %) sobre 45 notas escritas a mano; el criterio exigía 95 % y **no se cumple**, con causas identificadas y segunda iteración documentada. |
| **Estado real** | Backend, portal y pipeline avanzados; demo pública aún no desplegada. |
| **Riesgo** | README desactualizado (dice "pendiente" en partes ya construidas) y acuerdo con Sanofi por verificar antes de publicar. |

**Por qué es el estrella:** es el único proyecto que demuestra simultáneamente dominio clínico, arquitectura, frontend, MLOps y honestidad intelectual. Ningún otro candidato junior tiene esto.

### 5.2 Catfeina — prueba de producto real

| Campo | Detalle |
|---|---|
| **Qué es** | Web fullstack para gestión integral de un centro (tienda, pagos, eventos, coworking, adopciones). |
| **Rol** | Autora. Proyecto final de DAW. |
| **Evidencia** | Node.js, Express, MySQL, RBAC, pasarela de pago, Docker, despliegue **live en https://catfeina.de/ (HTTP 200)**. |
| **Resultado** | Sistema en producción con usuarios reales; métricas de uso no instrumentadas todavía. |
| **Uso en portfolio** | Segundo proyecto. Demuestra que sabe llevar algo a producción y mantenerlo. **No presentar como trabajo de cliente.** |

### 5.3 Secundarios y descartes

| Proyecto | Decisión | Motivo |
|---|---|---|
| **gensys** (repo de equipo `NoeCB/gensys`) | **No mostrar** | Versión anterior del mismo RADIANT. Duplicar confunde y diluye. |
| **Encuentra2** (JavaFX + JS 3D) | Fuera del portfolio principal | Pulido, pero señal de contratación baja para el rol objetivo. |
| **CurritoEmpleo** | Privado o reencuadrado | Buen código (stdlib, scoring, dedupe, GitHub Actions), pero su lectura es "estoy buscando trabajo". Si se muestra, como herramienta de datos, nunca como proyecto personal de búsqueda. |
| **autojob** | Descartar | Plantilla Vite sin personalizar. |
| **anavarro** (portfolio Windows XP) | No reutilizar | Concepto creativo, pero el gimmick retro compite con la estética editorial y profesional que se busca. |
| **IA-BD / prácticas del máster** | Solo si aportan una pieza técnica | Evitar ruido. |

**Regla:** máximo 3 proyectos en el portfolio. Uno estrella, uno de producción, uno de apoyo.

---

## 6. Diferenciación competitiva

| Dimensión | Junior medio | Ana |
|---|---|---|
| Dominio | Genérico | Sanitario, con titulación y práctica real |
| Datos | CSV de Kaggle | Texto clínico, PII, FHIR, datos sintéticos con semilla |
| Entrega | Notebook o repo a medias | API + portal + auth + tests + CI + IaC |
| Rigor | "Funciona" | Criterios de aceptación, métricas, admisión de fallo |
| Relato | "Apasionada por la IA" | "Producto sanitario con IA dentro" |

**Ventaja defendible:** la combinación clínica + ingeniería. Un LLM no sustituye haber trabajado en un laboratorio y saber qué significa un NHC mal anonimizado.

---

## 7. Activos y carencias

**Activos**

- RADIANT con documentación y tests.
- Catfeina en producción.
- **AWS Certified AI Practitioner** (dic 2026 – dic 2029) y **AWS Cloud Practitioner** (may 2026). El "Generative AI Practitioner" es un badge de formación, no una certificación: no debe presentarse como tal.
- Un año completo en cada puesto clínico (Quirónsalud 2023, Virgen de Valme 2021), no prácticas puntuales.
- Presencia en comunidad: AWS Summit Madrid, programa Mujeres e IA, TAIGranada, BiznagaFest, DevFest y SalmorejoTech Córdoba. 555 seguidores en LinkedIn.
- Disponibilidad inmediata. Movilidad a Andalucía y disposición a desplazarse.
- Inglés B2.

**Carencias críticas**

1. **GitHub público vacío.** `github.com/dicotomia`: 2 repos públicos (uno vacío, uno de configuración), sin nombre, sin bio, sin ubicación, sin repos fijados. Para un perfil técnico es peor que no tener GitHub, porque el enlace existe y no lleva a nada.
2. **CV mal etiquetado.** El programa Sanofi figura bajo EXPERIENCIA con título de puesto. No fue empleo. Debe pasar a "Proyectos" o "Formación" con la etiqueta correcta; de lo contrario, en la entrevista se interpreta como inflado.
3. **CV sin métricas** y con cinco identidades en el titular.
4. **Cinco repos de portfolio** sin terminar: señal de dispersión.
5. **Sin red efectiva.** Referidos de Plexus sin resultado, ferias sin retorno.
6. **Sin demo pública** de RADIANT.

---

## 8. Diagnóstico del embudo de búsqueda

Síntoma: meses enviando CV, cero respuestas. Causas probables, por impacto:

1. **Candidaturas no segmentadas.** Aplicar a "junior fullstack" genérico compite contra 200-400 candidatos, muchos con Grado y experiencia equivalente. Sin ventaja, el CV se descarta por defecto.
2. **Prueba inexistente.** Sin GitHub ni portfolio, el reclutador no tiene nada que verificar. La carga de la prueba recae en un CV de una página.
3. **Filtro de titulación.** Muchas ofertas piden "Grado en Informática". La FP Superior y el Máster no siempre pasan el filtro automático.
4. **Timing.** Diciembre es el peor mes del año para contratar. Las vacantes de enero se publican en enero.
5. **Referidos débiles.** Un referido sin vacante abierta o de un perfil junior no mueve el proceso; un referido de un senior del equipo sí.
6. **Etiquetado engañoso.** Si el CV declara experiencia laboral que no lo es, el reclutador lo detecta en la primera llamada y descarta.

**Corrección de orden:** primero CV y GitHub (2-3 días), después candidaturas segmentadas (continuo), y el portfolio en paralelo como soporte, no como requisito previo.

---

## 9. Métricas de éxito

| Métrica | Línea base | Objetivo 8 semanas |
|---|---|---|
| Candidaturas targeted/semana | Desconocida | 10-15 |
| Tasa de respuesta | ~0 % | ≥ 10 % |
| Primeras entrevistas | 0 | ≥ 3 |
| Repos públicos presentables | 0 | 3 |
| Tiempo medio en el portfolio (analytics) | — | > 90 s |
| Clics a "Ver proyecto" desde el portfolio | — | > 40 % de visitantes |

---

## 10. Restricciones

- Sin presupuesto: dominio y hosting gratuitos o de bajo coste.
- Sin equipo: una sola persona, compaginando el Máster.
- Plazo de empleo: incorporación deseada enero 2027.
- Idioma: español nativo, inglés B2 (limita remoto UE).
- Ubicación: Córdoba; movilidad a Andalucía y disposición a mudarse.
- Salario objetivo: 24-28k en Madrid/remoto; 20-24k en Córdoba/Sevilla.

---

## 11. Riesgos

| Riesgo | Impacto | Mitigación |
|---|---|---|
| Publicar RADIANT incumpliendo el acuerdo con Sanofi | Alto (legal/reputación) | Confirmar por escrito qué se puede publicar; si hay duda, demo con datos sintéticos y sin nombres de la empresa |
| README de RADIANT desactualizado | Medio | Reescribir README antes de abrirlo |
| Portfolio inacabado otra vez | Alto | Alcance MVP cerrado en Fase 2, sin extras hasta publicar |
| Seguir aplicando en genérico | Alto | Dos CV (healthtech / fullstack) y candidaturas por lista, no por portal |
| Dependencia exclusiva del portfolio para encontrar trabajo | Medio | Tratar el portfolio como conversor, no como generador de leads |

---

## 12. Preguntas abiertas

- [x] ¿Idioma del portfolio: **español**.
- [x] ¿Foto profesional? **Sí, la de LinkedIn.**
- [x] ¿Publicar repos? **Más adelante. Primero el portfolio; los repos se abren al final, con README limpio.**
- [x] ¿Dominio propio? **Pendiente de comprar.**
- [x] ¿Confirmación por escrito del alcance publicable de RADIANT? **Código propio; el programa es una formación, no un cliente. Publicar sin logo ni nombre de Sanofi.**
- [x] ¿Denominación exacta del certificado AWS? **AWS Certified AI Practitioner (AIF-C01), dic 2026.**
- [x] ¿Cuántas candidaturas? **Cientos, vía LinkedIn y portales, sin respuesta.**
- [x] ¿Porcentaje de autoría en RADIANT? **Autora del código; el reto lo propuso el programa.**

---

## 13. Decisiones tomadas

1. **Foco:** software de producto sanitario; fullstack con dominio salud como entrada, IA clínica como techo.
2. **Proyecto estrella:** RADIANT. Catfeina segundo. Nada más en el MVP.
3. **Un solo portfolio.** Se archivan los otros repos.
4. **El portfolio no bloquea la búsqueda de empleo.** CV y GitHub primero.
5. **No freelance** en esta etapa.

6. **Sanofi se queda en EXPERIENCIA** por decisión de la autora, con etiqueta obligatoria: *"Programa de Especialización · Formación intensiva con reto empresarial, no remunerada"*. El diferencial es el trabajo, no el tipo de contrato; la etiqueta protege la credibilidad en la primera llamada.

7. **Tono corregido:** no se vende "software clínico a empresas". El posicionamiento público es **ingeniería de software e IA aplicada**, con el dominio sanitario como experiencia y criterio, no como producto que se ofrece. Desaparece el lenguaje de venta del hero y del contacto.
