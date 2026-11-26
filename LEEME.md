# LEEME · Cómo subir la web

Esta carpeta tiene **60 archivos de la web**, más este LEEME. Todos van **sueltos**, sin carpetas y sin cambiarles el nombre.

> Este LEEME es solo una guía: la web no lo necesita. Si lo subes, cualquiera podrá abrirlo en `tu-direccion/LEEME.md`. Para que no quede público, selecciona todo (Ctrl + A) y quítalo de la selección con Ctrl + clic antes de arrastrar.

## Si lo sube otra consola

Entrégale esta instrucción:

> Sube estos archivos tal cual a la raíz, sin crear carpetas y sin renombrarlos. No rediseñes ni cambies textos. No agregues modo oscuro: la web va siempre en fondo claro.

## 1. Crear el repositorio en GitHub

1. En github.com: **+ → New repository**.
2. **Repository name:** `portafolio-web` (si ya existe, otro nombre).
3. Elige **Private** y activa **Add a README file**.
4. **Create repository**.
5. **Add file → Upload files**.
6. Arrastra los 60 archivos de la web.
7. Espera a que carguen todos y haz clic en **Commit changes**.

`index.html` debe verse suelto, no dentro de una carpeta.

## 2. Conectarlo en Vercel

**No crees otro proyecto ni borres el actual.** Así conservas tu dirección.

1. En vercel.com, abre tu proyecto actual.
2. **Settings → Git**.
3. Si aparece el repositorio viejo: **Disconnect** y confirma.
4. Elige **GitHub**, busca el repositorio nuevo y haz clic en **Connect**.
5. Si no aparece, configura los permisos de GitHub (**Adjust GitHub App Permissions** o **Configure GitHub App**) y dale acceso a ese repositorio.

## 3. Publicar

1. En el repositorio nuevo abre `README.md`, haz clic en el lápiz, escribe cualquier palabra y haz clic en **Commit changes**.
2. En Vercel, **Deployments**: espera a que el nuevo diga **Ready** y **Production**.
3. Abre tu página y oprime **Ctrl + F5**.

Si sale un error, revisa en **Settings**, en la sección **Build**: **Framework Preset** en **Other**, sin comando de compilación y sin subcarpeta en **Root Directory**.

## 4. Comprobar

- `/` abre el portafolio y `/cv` abre la hoja de vida. «Atrás» regresa.
- El probador gira solo, se deja arrastrar y marca las 6 cotas.
- «ES / EN» cambia el idioma.
- «Descargar CV (PDF)» baja el PDF.
- Las fotos cargan y se amplían al tocarlas.
- El fondo es claro, aunque el equipo esté en modo oscuro.
- En celular la página no se mueve hacia los lados.

## 5. Borrar el repositorio viejo

Solo cuando la página nueva funcione: repositorio **viejo** → **Settings** → **Danger Zone** → **Delete this repository**. Borra de una vez todos sus archivos. Revisa que sea el viejo y que no tenga nada que quieras guardar; no cuentes con recuperarlo.

## Qué es cada archivo

| Archivo | Qué es |
|---|---|
| `index.html` | Portafolio |
| `cv.html` | Hoja de vida |
| `estilos.css` | Diseño |
| `sitio.js` | Idioma, ampliar fotos y probador |
| `idioma.js` | Textos en inglés. La llave es el texto en español exacto: si cambias el español, cambia también la llave |
| `probador-vistas.js` y `probador-cotas.js` | Imágenes del probador 3D |
| `vercel.json` | Direcciones sin `.html` |
| `CV-Simon-Jaramillo-Cerra.pdf` | PDF del botón de descarga |
| Los `.jpg` y `.webp` | Fotos |

*Los nombres de los botones de GitHub y Vercel no se comprobaron hoy en la documentación de cambio de repositorio. Si alguno no coincide, no borres nada y toma una captura de la pantalla.*
