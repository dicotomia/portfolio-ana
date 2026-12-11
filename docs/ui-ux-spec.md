# UI/UX Spec — Editorial clínico

> **Fase BMAD 3 · UX Designer (Sally)**
> Dirección aplicada en el MVP. Estado: implementada.
> Fecha: 2026-12-11

---

## 1. Principio

**Parecer una publicación técnica, no una landing de SaaS.**

La referencia mental no es un portfolio de diseño: es un informe clínico bien maquetado o una revista de divulgación científica. Papel, tinta, reglas finas, jerarquía tipográfica. Ningún elemento existe para decorar.

---

## 2. Reglas anti-IA (vinculantes)

Prohibido:

- Gradientes, neones, glassmorphism, sombras difusas.
- Tarjetas idénticas en cuadrícula con icono genérico.
- Texto de relleno: "apasionada por la tecnología", "soluciones innovadoras".
- Ilustraciones de stock o avatares generados.
- Animaciones que llaman la atención sobre sí mismas.
- Emojis en la interfaz.

Obligatorio:

- Una idea por sección.
- Cifras verificables en lugar de adjetivos.
- Espacio en blanco como material de diseño.
- Tipografía con carácter, no la fuente por defecto del framework.

---

## 3. Tipografía

| Rol | Fuente | Uso |
|---|---|---|
| Display | Fraunces (300–400) | Titulares, cifras, nombre |
| Texto | IBM Plex Sans (300–600) | Párrafos, navegación |
| Datos | IBM Plex Mono (400–500) | Fechas, etiquetas, stack, metadatos |

Escala fluida con `clamp()`:

- Hero: 2,9–7,5 rem, interlineado 0,94, tracking −0,035 em.
- Título de sección: 1,75–2,75 rem.
- Cuerpo: 1–1,06 rem, interlineado 1,65.
- Metadatos: 0,62–0,75 rem, mayúsculas, tracking +0,06 em.

Máximo dos pesos por familia. La jerarquía se construye con tamaño y espacio, no con negritas.

---

## 4. Color

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#F6F4EF` | Fondo |
| `--paper-sunk` | `#EFEBE2` | Bloques de datos, fichas |
| `--ink` | `#17181A` | Texto principal |
| `--ink-soft` | `#3F4144` | Párrafos |
| `--muted` | `#6A6A63` | Etiquetas (contraste AA verificado) |
| `--line` | `#D6D1C4` | Reglas |
| `--accent` | `#1E4B3F` | Único acento: enlaces, cifras, foco |

Tres colores semánticos solo en la demo (alta/moderada/baja): `#8C2F1F`, `#7A5A16`, `--accent`. Nunca en la web pública.

Sin modo oscuro en el MVP. Si se añade, se rediseña la paleta completa, no se invierte.

---

## 5. Retícula y composición

- Contenedor 1320 px, gutter fluido `clamp(1.25rem, 5vw, 5rem)`.
- Proyecto a dos columnas: ficha (0,9 fr) + contenido (1,6 fr). Una columna por debajo de 900 px.
- Prosa a 62–68 ch.
- Secciones separadas por reglas de 1 px, nunca por cajas.
- Numeración de secciones en monoespaciada: 01, 02, 03.

---

## 6. Componentes

**Ficha de proyecto:** índice, título, subtítulo, metadatos, descripción, tres filas de especificación (problema / restricción / entrega), bloque de cifras, cita y acciones.

**Bloque de cifras:** tres columnas sobre fondo hundido, número en serif grande con acento, etiqueta pequeña. La tercera cifra debe ser incómoda (el fallo), no decorativa.

**Diagrama:** filas numeradas con etiqueta y descripción. Sin imágenes, sin cajas con sombra.

**Tabla de datos:** cabecera en mono, filas con regla inferior, total en negrita.

**Botón/enlace:** texto en mono mayúsculas con subrayado de 1 px y desplazamiento de flecha al pasar.

---

## 7. Iconografía

SVG en línea, monocromo, 14 px, trazo relleno, sin librería. Solo donde aporta orientación: LinkedIn, GitHub, CV. Nunca como decoración de sección.

---

## 8. Movimiento

| Interacción | Duración | Curva |
|---|---|---|
| Entrada del hero | 700 ms, escalonada 40/120/220/320 ms | `cubic-bezier(.2,.7,.2,1)` |
| Aparición de proyecto al hacer scroll | 600 ms, desplazamiento 12 px | `ease` |
| Subrayado de navegación | 240 ms, ancho 0→100 % | `cubic-bezier(.2,.7,.2,1)` |
| Icono en hover | 180 ms, −1 px | `ease` |

Reglas: nada rebota, nada gira, nada parpadea. Todo se desactiva con `prefers-reduced-motion`.

---

## 9. Accesibilidad

- Contraste mínimo AA en todo el texto (verificado con Lighthouse: 100).
- Foco visible de 2 px con offset de 3 px.
- Enlace "saltar al contenido".
- Un solo `h1` por página; jerarquía sin saltos.
- `aria-live` en la demo para anunciar el resultado.
- Contenido visible sin JavaScript.
- Texto ampliable al 200 % sin pérdida de contenido.

---

## 10. Tono de voz

**Sí:** frases cortas, primera persona, verbos concretos, cifras, límites reconocidos.

**No:** "apasionada", "soluciones innovadoras", "transformar el futuro", "sinergias".

Ejemplo correcto:

> Construí un pipeline que lee notas clínicas y propone derivar. No diagnostica. Mide su propio fallo y lo documenta.

Ejemplo incorrecto:

> Apasionada de la IA aplicada a la salud, creando soluciones innovadoras que transforman la vida de las personas.

---

## 11. Pendiente de diseño

- [ ] Marca gráfica definitiva (monograma o símbolo). Hoy solo hay favicon tipográfico.
- [ ] Imagen de proyecto: captura real de la interfaz cuando exista demo desplegada.
- [ ] Revisión de la ficha de proyecto en pantallas de 900–1100 px.
