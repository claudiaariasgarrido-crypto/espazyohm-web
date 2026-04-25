# EsPaz&Ohm Web

Proyecto listo para subir a GitHub y desplegar en Vercel.

## 1. Probar en tu computador

Requisitos:
- Node.js 18 o superior
- npm

Instalación:

```bash
npm install
npm run dev
```

Luego abre:

```bash
http://localhost:3000
```

## 2. Subir a GitHub

1. Crea un repositorio nuevo en GitHub, por ejemplo: `espazyohm-web`
2. Sube el contenido de esta carpeta al repositorio
3. Haz commit y push

Ejemplo por terminal:

```bash
git init
git add .
git commit -m "Primer sitio EsPaz&Ohm"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/espazyohm-web.git
git push -u origin main
```

## 3. Desplegar en Vercel

1. Entra a Vercel
2. Haz clic en **Add New > Project**
3. Selecciona el repositorio `espazyohm-web`
4. Haz clic en **Import**
5. Vercel detectará Next.js automáticamente
6. Haz clic en **Deploy**

## 4. Qué deberías personalizar antes de publicar

### Contacto
Edita estos datos en `app/page.js`:
- WhatsApp: reemplaza `56900000000`
- correo: reemplaza `espazyohm@gmail.com`
- ubicación si quieres una más específica

### Botones principales
Actualmente los botones principales llevan al bloque de contacto.
Puedes reemplazarlos por:
- WhatsApp directo
- formulario
- Calendly
- Typeform

### Textos y marca
Puedes editar:
- títulos
- subtítulos
- textos de cada sección
- nombre del sitio en `app/layout.js`

### Colores
Toda la paleta está en:

```bash
app/globals.css
```

Busca el bloque `:root` y cambia los valores de color.

## 5. Dominio propio
Una vez desplegado en Vercel:
1. entra al proyecto
2. ve a **Settings > Domains**
3. agrega tu dominio
4. sigue las instrucciones DNS de Vercel

## 6. Estructura del proyecto

- `app/layout.js`: layout principal y metadata
- `app/page.js`: página principal del sitio
- `app/globals.css`: estilos globales
- `package.json`: dependencias y scripts

## 7. Siguiente mejora recomendada

Antes de publicarlo definitivamente conviene agregar:
- logo real
- fotos reales o renders
- WhatsApp real
- Instagram
- una página o formulario de contacto más completo
