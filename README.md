# Psicoestudio

App web para estudiar Psicología con **mapas mentales desplegables** y **líneas de tiempo interactivas** por tema.

- Asignatura disponible: Fundamentos de Psicobiología (temas 1 y 2).
- Funciona sin conexión e instalable en Android (Chrome → ⋮ → «Instalar aplicación»).

## Estructura

- `index.html`: estilos y estructura de la app.
- `app.js`: navegación, mapa mental y línea de tiempo.
- `data/*.js`: contenido de cada asignatura (un archivo por asignatura).
- `manifest.json`, `sw.js`, `icons/`: lo necesario para instalarla y usarla sin conexión.

Al cambiar el contenido, sube la versión de `CACHE` en `sw.js` para que la app instalada se actualice.
