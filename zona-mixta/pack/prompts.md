# Prompts

## Prompt 01 · Identidad · Paleta, tipografías, forma y animación

**Tarea:** Configurar los tokens de Zona Mixta: fondo blanco, texto negro y verde #16A34A en botones; Playfair Display y Lato locales desde `pack/fuentes/`; esquinas de 12 px, bordes de 1 px, sombra suave y transiciones sutiles.
**Datos:** brief, secciones 3, 4 y 5.
**Pega estos archivos:** `src/styles/global.css`, `src/components/ui/Contenedor.astro`, `src/components/ui/Boton.astro`, `src/datos/sitio.ts`
**Devuélveme completos:** los mismos cuatro archivos (REEMPLAZA).
**Borrar:** fuentes que ya no se usan en `public/fonts/` (Lato BoldItalic, JetBrains Mono, Space Grotesk).
**Terminado cuando:**

- Existen los tokens `blanco`, `negro`, `verde`, `verde-oscuro`, `gris-claro`, `gris` y `borde` con los códigos del brief.
- Los títulos usan Playfair Display y los párrafos Lato normal (no itálica).
- Se ve bien a 360, 768 y 1280 px, sin scroll horizontal.
- `npm run verificar` termina sin errores.

## Prompt 02 · Marco · Encabezado, pie de página y páginas base

**Tarea:** Configurar el menú, el encabezado fijo con `logo-zona-mixta.png` y el botón “Escríbenos”, el pie negro con línea verde, y crear las páginas Fútbol, Basket, Ecuavolley y Contacto. Borrar las páginas de la plantilla anterior.
**Datos:** brief, secciones 6 y 8.
**Pega estos archivos:** `src/datos/sitio.ts`, `src/components/Encabezado.astro`, `src/components/PiePagina.astro`, `src/layouts/Layout.astro`
**Devuélveme completos:** esos cuatro (REEMPLAZA), `src/components/ui/CabeceraPagina.astro` (NUEVO) y `src/pages/futbol.astro`, `basket.astro`, `ecuavolley.astro`, `contacto.astro` (NUEVO).
**Borrar:** `src/pages/maquillaje.astro`, `src/pages/manicure.astro`, `src/pages/servicios.astro`.
**Terminado cuando:**

- El encabezado muestra el logo, los 5 enlaces y el botón “Escríbenos”; en celular el menú se despliega.
- El pie muestra “© 2026 Zona Mixta. El deporte, sin perderte nada.” y las redes.
- Las 5 páginas cargan con el título de pestaña exacto del brief.
- `npm run verificar` termina sin errores.

## Prompt 03 · Inicio · Portada

**Tarea:** Crear `src/components/inicio/Portada.astro` con el h1, el texto, los botones y la foto `portada-deportes.jpg`, e importarla en `index.astro`.
**Disposición:** celular: foto arriba; computadora: 50/50 con el texto a la izquierda.
**Terminado cuando:** se ven el h1 “El deporte, sin perderte nada.”, los botones hacia `#deportes` y `/contacto` y la foto con su `alt`; `npm run verificar` sin errores.

## Prompt 04 · Inicio · Nuestros deportes

**Tarea:** Crear `Deportes.astro` con 3 tarjetas (`Contenedor`) recorridas con `map()`, cada una con enlace a su página.
**Disposición:** celular apilado; computadora 3 en fila.
**Terminado cuando:** las tarjetas Fútbol, Basket y Ecuavolley llevan a `/futbol`, `/basket` y `/ecuavolley`; `npm run verificar` sin errores.

## Prompt 05 · Inicio · Lo que encontrarás y Síguenos

**Tarea:** Crear `LoQueEncontraras.astro` (fondo gris claro, 3 bloques numerados y el origen del nombre) y `Siguenos.astro` (bloque negro con un botón por red), e importarlas en `index.astro`.
**Terminado cuando:** el Inicio muestra las 4 secciones en el orden del brief; `npm run verificar` sin errores.

## Prompt 06 · Páginas de cada deporte y Contacto

**Tarea:** Crear `src/components/deportes/CoberturaDeporte.astro` (recibe `deporte` y `puntos` como props) y usarlo en Fútbol, Basket y Ecuavolley; crear `src/components/contacto/DatosContacto.astro` para Contacto.
**Datos:** brief, sección 9.
**Terminado cuando:** cada página tiene un solo h1 y su contenido; `npm run verificar` sin errores.
