# CAMBIOS

Registro de los cambios del sitio Zona Mixta, del más reciente al más antiguo.

## 2026-11-12 · Identidad Zona Mixta e Inicio completo

### Pack

- Se borró todo el material de la plantilla anterior (fotos de maquillaje y manicura, logo floral, brief y prompts de otra marca).
- `pack/logos/logo-zona-mixta.png`: logo recortado y con el azul cambiado a verde #16A34A. El original queda como `logo-zona-mixta-original.png`.
- `pack/imagenes/portada-deportes.jpg`: foto de implementos deportivos (antes `images (1).jpg`).
- `pack/fuentes/`: Playfair Display y Lato en peso normal (400) y negrita (700). Antes solo estaba Lato en negrita itálica, por eso todo el texto se veía inclinado.
- `pack/brief.md` y `pack/prompts.md` reescritos para Zona Mixta.

### Identidad (prompt 01)

- Paleta en `src/styles/global.css`: `blanco` #FFFFFF (fondo), `negro` #111111 (texto), `verde` #16A34A (botones), `verde-oscuro` #15803D, `gris-claro` #F4F4F2, `gris` #55555A y `borde` #E2E2DE.
- Tipografías: Playfair Display (títulos) y Lato (párrafos, menú y botones).
- `Boton.astro`: primario verde con letras blancas; secundario blanco con borde negro.
- `Contenedor.astro`: tarjeta blanca con línea verde arriba.
- Nuevo favicon con la Z en verde.
- Se borraron de `public/fonts/` las fuentes que ya no se usan.

### Marco (prompt 02)

- `sitio.ts`: descripción, eslogan y pie actualizados; menú Inicio, Fútbol, Basket, Ecuavolley y Contacto.
- `Encabezado.astro`: logo nuevo y botón “Escríbenos”.
- `PiePagina.astro`: fondo negro con línea verde arriba.
- Páginas nuevas: `futbol.astro`, `basket.astro`, `ecuavolley.astro`; `contacto.astro` rehecha.
- Páginas borradas: `maquillaje.astro`, `manicure.astro` y `servicios.astro`.
- Nuevo componente `ui/CabeceraPagina.astro` para el h1 de las páginas internas.

### Inicio (prompts 03 a 05)

- Secciones en `src/components/inicio/`: `Portada`, `Deportes`, `LoQueEncontraras` y `Siguenos`.
- La foto de portada lleva un `alt` que describe lo que muestra (antes describía maquillaje).

### Páginas internas (prompt 06)

- `deportes/CoberturaDeporte.astro` reutilizado en Fútbol, Basket y Ecuavolley; `contacto/DatosContacto.astro` en Contacto.

### Verificación

- `npm run verificar` sin errores. Sin scroll horizontal a 360, 768 y 1280 px.

## E1 — Zona Mixta
- Barra superior de resultados con desplazamiento y detalle por encuentro.
- Nuevas páginas de resultados, disciplinas y análisis; comparador de perfiles.
- Ajustes de portada, jerarquía, navegación y tarjetas.
- Contactos configurables sin datos inventados. Formulario opcional.
- Pendientes y pasos de verificación en E1-ENTREGA.md.
