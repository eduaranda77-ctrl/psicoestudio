# Psicoestudio

App web para estudiar Psicología con **mapas mentales desplegables** y **líneas de tiempo interactivas** y **resúmenes** por tema.

- Asignatura disponible: Fundamentos de Psicobiología (temas 1 a 7).
- Funciona sin conexión e instalable en Android (Chrome → ⋮ → «Instalar aplicación»).

## Estructura

- `index.html`: estilos y estructura de la app.
- `app.js`: navegación, mapa mental y línea de tiempo.
- `data/<asignatura>.js`: mapas mentales y líneas de tiempo.
- `data/<asignatura>-resumenes.js`: resúmenes de cada tema, enlazados a las ramas del mapa.
- `manifest.json`, `sw.js`, `icons/`: lo necesario para instalarla y usarla sin conexión.

Al cambiar el contenido, sube la versión de `CACHE` en `sw.js` para que la app instalada se actualice.
