# MenúFácil IA — despliegue en Vercel

Este proyecto es la versión "backend propio" de la app. El frontend (`index.html`)
es el mismo diseño y lógica que la versión en Claude Artifacts, pero en vez de pedir
las cosas a la IA directamente desde el navegador, se las pide a tres pequeñas
funciones del servidor (`/api/generar-menu`, `/api/cambiar-plato`, `/api/receta`),
que son las únicas que conocen tu clave de Anthropic.

Nadie más que tú puede ver esa clave: vive solo en la configuración de Vercel,
nunca en el código ni en el navegador de quien use la web.

## Lo que tienes que hacer tú (son pasos de cuenta personal, nadie puede hacerlos por ti)

### 1. Crea una cuenta de GitHub (si no tienes)
Ve a https://github.com y regístrate gratis.

### 2. Sube esta carpeta a un repositorio nuevo
- Entra en GitHub, pulsa el "+" de arriba a la derecha → "New repository".
- Ponle un nombre, por ejemplo `menufacil-ia`, y créalo (puede ser privado).
- Sube el contenido de esta carpeta a ese repositorio. Si nunca has usado git,
  la forma más fácil es arrastrar los archivos desde la propia web de GitHub
  usando el botón "Add file" → "Upload files" (sube todo excepto `node_modules`,
  que no existe todavía, y `.env.local`, que no debe subirse nunca).

### 3. Crea una cuenta en Vercel
Ve a https://vercel.com y pulsa "Sign Up" → elige "Continue with GitHub" para
que quede conectado directamente con tu cuenta de GitHub.

### 4. Importa el proyecto
- En el panel de Vercel, pulsa "Add New..." → "Project".
- Busca y selecciona el repositorio `menufacil-ia` que acabas de subir.
- Vercel detectará que no hay framework (es HTML + funciones `/api`) y eso está
  bien, no cambies nada en "Build and Output Settings".

### 5. Añade tu clave de Anthropic como variable de entorno
- Antes de pulsar "Deploy", despliega la sección "Environment Variables".
- En "Key" escribe `ANTHROPIC_API_KEY` y en "Value" pega tu clave
  (la consigues en https://console.anthropic.com/settings/keys, creando una
  nueva si no tienes ninguna).
- Pulsa "Add" y luego "Deploy".

### 6. Prueba tu web
Cuando termine el despliegue (1-2 minutos), Vercel te da una URL como
`https://menufacil-ia-tuusuario.vercel.app`. Ábrela, pulsa "Generar Menú
Semanal con IA" y debería funcionar.

## Si algo falla

- **"No se pudo generar el menú"**: casi siempre significa que la variable
  `ANTHROPIC_API_KEY` no está bien configurada. Revisa en Vercel: Settings →
  Environment Variables, y vuelve a desplegar (Deployments → el último →
  "Redeploy") después de corregirla.
- **Tarda mucho y da error de tiempo**: el plan gratuito de Vercel corta las
  funciones a los 10 segundos; genera menos días de golpe o pasa al plan Pro
  (60 segundos) si lo necesitas a menudo.
- **Quieres probarlo en tu ordenador antes de subirlo**: instala la CLI con
  `npm install -g vercel`, copia `.env.local.example` como `.env.local` con tu
  clave real, y ejecuta `vercel dev` dentro de la carpeta del proyecto.

## Archivos del proyecto

- `index.html` — toda la interfaz (React + Tailwind cargados desde CDN, sin paso de build).
- `api/generar-menu.js` — genera el menú semanal completo y la lista de la compra.
- `api/cambiar-plato.js` — regenera un único plato manteniendo coherencia con el resto de la semana.
- `api/receta.js` — genera la receta detallada de un plato bajo demanda.
- `lib/prompts.js` — los textos de instrucciones que se envían a la IA, compartidos por los tres endpoints anteriores.
