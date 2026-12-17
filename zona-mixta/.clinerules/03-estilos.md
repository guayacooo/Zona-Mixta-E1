# Estilos

- Estiliza con clases de Tailwind en el HTML. No uses `style=""` ni bloques `<style>` en los componentes.
- Colores, tipografías y sombras salen **solo** de los tokens de `src/styles/global.css`.
  La paleta por defecto de Tailwind está desactivada: `bg-blue-500`, `text-red-600`, etc. **no existen**.
- Si hace falta un color nuevo, agrégalo en `@theme` de `global.css` con nombre en español y explica por qué.
- CSS escrito a mano solo en `global.css` y solo si Tailwind no puede hacerlo.

## Tokens disponibles (Zona Mixta)

| Token | Clases | Uso |
| --- | --- | --- |
| `blanco` | `bg-blanco` | Fondo principal |
| `negro` | `text-negro`, `bg-negro`, `border-negro` | Texto principal, pie y bloques oscuros |
| `verde` / `verde-oscuro` | `bg-verde`, `hover:bg-verde-oscuro`, `text-verde-oscuro` | Botones y resaltados |
| `gris-claro` | `bg-gris-claro` | Secciones alternas y hover |
| `gris` | `text-gris` | Texto secundario |
| `borde` | `border-borde` | Líneas y separadores |
| `font-serif` / `font-sans` | | Playfair Display (títulos) / Lato (párrafos, menú, botones) |
| `rounded-zm` | | Esquinas de 12 px |
| `shadow-suave` / `shadow-suave-lg` | | Sombra suave |

## Lenguaje visual: deportivo y elegante

- Fondo blanco y texto negro; el verde va en botones, líneas y detalles.
- Texto verde pequeño sobre blanco: usa `text-verde-oscuro` (el `verde` normal no se lee bien en letra chica).
- Sobre fondo negro: texto `blanco`, y el `verde` se puede usar en etiquetas y títulos.
- Tarjetas: fondo blanco, borde fino y línea verde arriba (`Contenedor`).
- Títulos en Playfair Display, semibold; etiquetas pequeñas en mayúsculas con espaciado.
- Diseña primero para celular y luego amplía con `sm:`, `md:`, `lg:`.

## Tipografías locales

Los archivos `.woff2` y `.ttf` están en `public/fonts/` (copiados de `pack/fuentes/`) y se declaran con `@font-face` en `global.css`.
Para usar otra fuente: copia el `.woff2` en `public/fonts/`, añade su `@font-face` y cambia `--font-sans` o `--font-mono`.
