# Zona Mixta — E1

## Lista del plan
- Portada: titular de siete palabras y nuevo encuadre de la fotografía original (no se incorporó una fotografía distinta).
- Jerarquía: noticia principal, recientes y destacado separados. Las tarjetas recientes son guías editoriales, no cobertura de eventos verificados.
- Navegación: Inicio, Fútbol, Otras disciplinas, Resultados y Análisis; contacto accesible desde el encabezado.
- Noticias: tarjetas con imagen, categoría, titular y fecha.
- Resultados: barra horizontal con controles y enlaces a detalles; cinco disciplinas. Marcadores explícitamente ficticios, no servicio en vivo.
- Análisis: comparador interactivo de tres perfiles ficticios, con goles, asistencias y precisión de pases.
- Móvil y legibilidad: diseño adaptable y desplazamiento contenido dentro de la barra; falta comprobar en navegador a 360 px.
- WhatsApp, correo y redes: preparados en `src/datos/sitio.ts`. No se proporcionaron datos reales. Introducir número internacional sin +, correo oficial y enlaces de perfiles; se ocultan los enlaces hasta que se configuren.
- Formulario: pasa a opcional (no se incluye, según instrucciones E1).

## Verificación y publicación
El ZIP original no contiene .git. Copia los archivos de esta carpeta sobre tu repositorio local TC1 sin borrar .git. Usa Node 22.19 o superior compatible con las dependencias originales. Ejecuta:

```sh
npm ci
npm run verificar
npm run dev
```

Comprueba inicio, desplazamiento de resultados, detalles, selector de jugadores, contacto y menú a 360 px. Después detén el servidor con Ctrl+C y ejecuta:

```sh
git remote -v
git add src public E1-ENTREGA.md CAMBIOS.md
git commit -m "E1: barra de resultados, análisis y ajustes Zona Mixta"
git push
```

Entrega el enlace del mismo repositorio TC1 en Canvas. No se pudo instalar dependencias en el entorno de preparación por falta de acceso DNS al registro npm; `npm run verificar` se detuvo porque Prettier no estaba instalado. No se afirma que compile ni que esté publicado.
