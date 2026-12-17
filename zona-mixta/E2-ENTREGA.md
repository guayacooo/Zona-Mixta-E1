# Zona Mixta — E2

Se conservan los componentes y scripts E1. SEO individual, canonical, 404, cabeceras, robots y sitemap XML de respaldo incluidos. URL tomada de astro.config.mjs original: https://zona-mixta-final.pages.dev. Confirmar que sea el dominio real.

## En el repositorio local existente
Copiar el contenido de zona-mixta sobre el repositorio, conservando .git. En PowerShell:

```powershell
npm ci
npx astro add sitemap --yes
```

Si el comando instala correctamente la integración oficial, eliminar los XML de respaldo para que Astro los genere:

```powershell
Remove-Item public/sitemap-index.xml, public/sitemap-0.xml
npm run verificar
git add .
git commit -m "E2: SEO, sitemap, robots, 404 y cabeceras"
git push
```

Si la instalación de sitemap falla, conservar los XML de respaldo y revisar el error antes de continuar. En este entorno no hay acceso al registro npm y no se pudo ejecutar la compilación.

## Cloudflare y Search Console
Esperar Success en el proyecto existente (build npm run build, salida dist). Comprobar sitemap-index.xml, sitemap-0.xml, robots.txt, una ruta inexistente, canonical y descripción de cada página. Comprobar nota A en securityheaders.com.
En Search Console agregar propiedad Prefijo de URL, copiar etiqueta HTML y pegarla antes de title en src/layouts/Layout.astro. Verificar, commit y push; esperar Success. Capturar propiedad verificada, sitemap-index.xml enviado y solicitud de indexación (o cuota superada). Entregar e2.pdf con URL y las tres capturas reales.
