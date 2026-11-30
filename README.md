# Landing JP Solutions — proyecto listo para Vercel

Carpeta lista para desplegar en Vercel. Contenido:

- `index.html`: la landing completa en un solo archivo (exportada desde Muse el 2026-11-30, versión con formulario verificado por correo y anexos).
- `llms.txt` y `llms-full.txt`: resumen y contenido completo de la página para motores generativos (capa GEO).
- `README.md`: este archivo.

## Desplegar — opción rápida (Vercel CLI)

1. Instala Node.js y la CLI: `npm i -g vercel`
2. En esta carpeta, entra con la cuenta de JP: `vercel login`
3. Despliega: `vercel --prod`
4. Vercel entrega una URL `*.vercel.app`.

## Desplegar — opción GitHub

1. Sube esta carpeta a un repositorio en GitHub.
2. En vercel.com → Add New → Project → importa el repositorio. No hay framework ni build: es una carpeta estática.
3. Deploy.

## Dominio propio (jpsolutions.online)

En el proyecto de Vercel → Settings → Domains → agrega `www.jpsolutions.online`
(y `jpsolutions.online`) y aplica en Cloudflare el DNS que Vercel indique
(registro CNAME o A). Vercel emite el certificado HTTPS solo.

## El formulario (importante)

El formulario llama al Cloudflare Worker
`https://jp-landing-verify.email-jpsolutions.workers.dev` (código de
verificación + envío al correo). El Worker ya acepta peticiones desde
cualquier origen, así que funciona en la URL de Vercel y en el dominio
propio sin tocar nada del Worker.

Tras desplegar, prueba el flujo completo: nombre + correo → código
(llega a ese correo, vence en 10 minutos) → formulario con un anexo →
deben llegar dos correos: uno a info@jpsolutions.online con la solicitud
y los anexos, y otro de confirmación al correo verificado.

## Si la landing cambia en Muse

Hay que volver a exportar y sustituir `index.html` en esta carpeta (y
regenerar `llms.txt` / `llms-full.txt` si cambió el texto). Esta carpeta
es una copia de despliegue; el original vive en Muse.
