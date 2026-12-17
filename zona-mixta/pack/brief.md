# Brief del proyecto: ZONA MIXTA

## 1. La marca

- **Nombre:** Zona Mixta
- **Tipo:** medio digital ficticio de periodismo deportivo.
- **Enfoque:** fútbol, basket y ecuavolley.
- **Público:** personas de 15 a 45 años que siguen el deporte ecuatoriano e internacional.
- **Formato:** sitio web adaptable a celular y computadora.
- **Objetivo del proyecto:** presentar los deportes que cubre Zona Mixta, explicar qué tipo de contenido publica y llevar a la persona a seguirla en redes o escribirle.
- **Qué hace y para quién:** reúne resultados, análisis y entrevistas para quien quiere estar al día sin perderse nada.
- **Personalidad:** apasionada, confiable y elegante.
- **Eslogan:** “El deporte, sin perderte nada”.
- **Descripción para Google (máx. 155 caracteres):** Zona Mixta: resultados, análisis y entrevistas de fútbol, basket y ecuavolley, contados con calma y desde la cancha.
- **Por qué el nombre:** la zona mixta es el pasillo del estadio donde jugadores y periodistas se cruzan al terminar el partido.

## 2. Referencias

- **1a (ESPN):** menú organizado por deporte. Se aplica en: menú y páginas Fútbol, Basket y Ecuavolley.
- **1b (ESPN):** foto grande en la portada que comunica de qué trata el sitio. Se aplica en: portada del Inicio.
- **2a (The Athletic):** diseño limpio con títulos en serifa y mucho espacio en blanco, que se siente elegante. Se aplica en: tipografías y paleta.
- **2b (The Athletic):** el análisis como valor diferencial. Se aplica en: sección “Lo que encontrarás”.

## 3. Paleta de color

| Color        | Token          | Código  | Uso                                                       |
| ------------ | -------------- | ------- | --------------------------------------------------------- |
| Fondo        | `blanco`       | #FFFFFF | Fondo general                                             |
| Texto        | `negro`        | #111111 | Títulos, párrafos, pie de página y bloques oscuros        |
| Marca        | `verde`        | #16A34A | Botones, líneas y resaltados                              |
| Marca oscura | `verde-oscuro` | #15803D | Hover del botón y texto verde pequeño (mejor contraste)   |
| Superficie   | `gris-claro`   | #F4F4F2 | Secciones alternas                                        |
| Texto suave  | `gris`         | #55555A | Textos secundarios                                        |
| Borde        | `borde`        | #E2E2DE | Líneas y separadores                                      |

## 4. Tipografías

| Uso                                  | Familia          | Pesos    | Archivo local                                       |
| ------------------------------------ | ---------------- | -------- | --------------------------------------------------- |
| Títulos y frases destacadas          | Playfair Display | 400–900  | `pack/fuentes/playfair-display-variable.ttf`        |
| Párrafos, menú, etiquetas y botones  | Lato             | 400, 700 | `pack/fuentes/lato-regular.woff2`, `lato-bold.woff2` |

## 5. Forma, menú y animación

| Decisión            | Elección                              | Motivo                                            |
| ------------------- | ------------------------------------- | ------------------------------------------------- |
| Esquinas            | 12 px                                 | Moderno sin perder seriedad.                      |
| Bordes              | 1 px, con línea verde de 4 px arriba en las tarjetas | Orden y un toque de marca.         |
| Sombra              | Suave                                 | Profundidad sin recargar.                         |
| Ancho del contenido | Amplio (1152 px)                      | Espacio para tarjetas en fila.                    |
| Menú                | Barra visible; desplegable en celular | Acceso rápido a cada deporte.                     |
| Encabezado fijo     | Sí                                    | Menú y botón “Escríbenos” siempre visibles.       |
| Animación           | Sutil                                 | Aparición al hacer scroll; se desactiva con “reducir movimiento”. |

## 6. Mapa del sitio

| Página     | Menú       | Título de pestaña                          | Secciones en orden                                             | Ruta          | Archivo de página            |
| ---------- | ---------- | ------------------------------------------ | -------------------------------------------------------------- | ------------- | ---------------------------- |
| Inicio     | Inicio     | Zona Mixta \| El deporte, sin perderte nada | 1) Portada; 2) Nuestros deportes; 3) Lo que encontrarás; 4) Síguenos. | `/`           | `src/pages/index.astro`      |
| Fútbol     | Fútbol     | Fútbol \| Zona Mixta                       | 1) Cabecera; 2) Qué cubrimos; 3) Síguenos.                     | `/futbol`     | `src/pages/futbol.astro`     |
| Basket     | Basket     | Basket \| Zona Mixta                       | 1) Cabecera; 2) Qué cubrimos; 3) Síguenos.                     | `/basket`     | `src/pages/basket.astro`     |
| Ecuavolley | Ecuavolley | Ecuavolley \| Zona Mixta                   | 1) Cabecera; 2) Qué cubrimos; 3) Síguenos.                     | `/ecuavolley` | `src/pages/ecuavolley.astro` |
| Contacto   | Contacto   | Contacto \| Zona Mixta                     | 1) Cabecera; 2) Correo y redes.                                | `/contacto`   | `src/pages/contacto.astro`   |

## 7. Bocetos

- **Computadora:**
  - Encabezado: logo a la izquierda, menú “Inicio · Fútbol · Basket · Ecuavolley · Contacto” al centro y botón verde “Escríbenos” a la derecha.
  - Portada: 2 columnas 50/50; texto y botones a la izquierda, foto de implementos deportivos a la derecha.
  - Nuestros deportes: 3 tarjetas en fila con enlace a cada página.
  - Lo que encontrarás: fondo gris claro, 3 bloques numerados en fila.
  - Síguenos: bloque negro centrado con un botón por red social.
  - Pie: fondo negro con línea verde arriba; créditos a la izquierda y redes a la derecha.
- **Celular:**
  - Encabezado: logo a la izquierda y botón “Menú” desplegable a la derecha.
  - Portada: foto arriba; título, texto y botones abajo.
  - Todas las secciones apiladas en una columna.

## 8. Marco general

- **Logo:** `pack/logos/logo-zona-mixta.png` (versión con “MIXTA” y las líneas en verde #16A34A; el original azul es `logo-zona-mixta-original.png`).
- **Menú:** Inicio · Fútbol · Basket · Ecuavolley · Contacto
- **Botón en encabezado:** “Escríbenos” → Contacto
- **Encabezado fijo:** Sí
- **Correo provisional:** hola@zonamixta.example (reemplazar por un correo real)
- **Redes sociales:** Instagram, TikTok y Pinterest (enlaces a la página principal de cada red hasta tener perfiles oficiales).
- **Pie de página:** “© 2026 Zona Mixta. El deporte, sin perderte nada.”

## 9. Contenido de las páginas

### Página: Inicio

#### Sección: Portada

- **Componente:** `src/components/inicio/Portada.astro`
- **Etiqueta:** Periodismo deportivo
- **Título (h1):** “El deporte, sin perderte nada.”
- **Texto:** “Resultados, análisis y entrevistas de fútbol, basket y ecuavolley, contados con calma y desde la cancha.”
- **Botones:** “Ver deportes” → `#deportes`; “Escríbenos” → `/contacto`.
- **Imagen:** `pack/imagenes/portada-deportes.jpg` — implementos de varios deportes sobre césped artificial.
- **Referencia:** 1b.

#### Sección: Nuestros deportes

- **Componente:** `src/components/inicio/Deportes.astro`
- **Texto:** “Tres deportes, una misma forma de contarlos: con datos claros y la voz de quienes los juegan.”
- **Tarjetas:** Fútbol, Basket y Ecuavolley, cada una con su descripción y enlace a su página.
- **Referencia:** 1a.

#### Sección: Lo que encontrarás

- **Componente:** `src/components/inicio/LoQueEncontraras.astro`
- **Texto:** explica el origen del nombre Zona Mixta.
- **Bloques:** 01 Resultados · 02 Análisis · 03 Entrevistas.
- **Referencia:** 2b.

#### Sección: Síguenos

- **Componente:** `src/components/inicio/Siguenos.astro`
- **Título:** “Que no se te pase ningún partido.”
- **Botones:** uno por cada red social.

### Páginas de cada deporte

Usan `src/components/ui/CabeceraPagina.astro` (con su único h1), `src/components/deportes/CoberturaDeporte.astro` (3 tarjetas “Qué cubrimos”, con los datos que pasa cada página) y `Siguenos`.

- **Fútbol:** LigaPro · La Tri · Ligas del mundo.
- **Basket:** Liga nacional · NBA · Estadísticas.
- **Ecuavolley:** Campeonatos · Protagonistas · Reglas y cultura.

### Página: Contacto

- **Componente:** `src/components/contacto/DatosContacto.astro`
- **Título (h1):** “Hablemos de deporte”.
- **Bloques:** correo con botón “Enviar correo” y botones a las redes sociales.

### Pendiente

- Fotos propias para Fútbol, Basket y Ecuavolley (por ahora las tarjetas no llevan foto).
