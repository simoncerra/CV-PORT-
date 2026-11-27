# LEEME · Portafolio, versión 7

Son **93 archivos de la web**, más este LEEME. Todos van **sueltos**, sin carpetas y sin cambiarles el nombre.

> Este LEEME es solo una guía: la web no lo necesita. Si lo subes, cualquiera podrá abrirlo en `tu-direccion/LEEME.md`. Para dejarlo fuera: Ctrl + A, luego Ctrl + clic sobre `LEEME.md`, y arrastra los demás.

## Cómo subirlo

En tu repositorio: **Add file → Upload files**, arrastra los 93 archivos **en una sola tanda** (GitHub admite hasta 100 por tanda) y haz clic en **Commit changes**.

Los archivos con el mismo nombre se reemplazan. Los de la versión anterior que sobren no los usa la web nueva.

Espera a que Vercel muestre el despliegue en **Ready**, abre tu página y oprime **Ctrl + F5**.

## Si lo sube otra consola

> Sube estos archivos tal cual a la raíz, sin crear carpetas y sin renombrarlos. No rediseñes ni cambies textos. No quites el degradé ni agregues fondo negro.

## Cómo comprobar

1. `/` abre el portafolio y `/cv` la hoja de vida. «Atrás» regresa.
2. Orden: Sobre mí, Proyectos, Kreatika (probador y moldería), The Assembly, The Dad's Archive, Gestión de producto, Sensual Flora e IA.
3. El fondo empieza crema y se oscurece al bajar, sin llegar a negro.
4. El probador gira y marca las cotas; al tocar un molde sale el hilo hasta la camisa.
5. En The Assembly funcionan la lupa, los mockups que giran y la tira de fotos.
6. «ES / EN» cambia el idioma en las dos páginas.
7. «Descargar CV (PDF)» baja el PDF.
8. En celular la página no se mueve hacia los lados.

## Qué es cada archivo

| Archivo | Qué es |
|---|---|
| `index.html` | Portafolio |
| `cv.html` | Hoja de vida |
| `estilos.css` | Diseño |
| `sitio.js` | Movimiento, idioma, probador, moldería y colecciones |
| `idioma.js` | Textos en inglés. La llave es el texto en español exacto: si cambias el español, cambia también la llave |
| `probador.js` | Vistas del probador 3D |
| `vercel.json` | Direcciones sin `.html` |
| `CV-Simon-Jaramillo-Cerra.pdf` | PDF del botón de descarga |
| `ta-…webp` | Fotos de The Assembly y mockups |
| Los demás `.jpg` y `.webp` | Fotos |

Los textos de la lupa, los procesos y la mesa de ingeniería también están al comienzo de `sitio.js`.
