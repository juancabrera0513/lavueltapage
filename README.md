# La Vuelta Labs

Sitio del estudio: DiskoVolt (juego principal, en desarrollo), STOP y ¿Quién Soy? Biblia, más las políticas de privacidad y términos que enlazan las fichas de Google Play.

React 19 + Vite + React Router. Sin librerías de UI: CSS propio y una fuente variable auto-hospedada.

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

## Dónde está cada cosa

| Qué | Dónde |
| --- | --- |
| Textos del sitio (inicio, menú, contacto, pie) | `src/content/site.js` |
| Textos y datos de DiskoVolt (slammers, sedes, series) | `src/content/diskovolt.js` |
| STOP y ¿Quién Soy? Biblia | `src/content/games.js` |
| Políticas y términos (texto legal) | `src/content/legal.js` |
| Correo, enlaces de Google Play y de DiskoVolt | `src/content/links.js` |
| Imágenes y video | `public/media/` |

Todo el texto existe en español (`es`) y en inglés (`en`). El idioma se detecta del navegador y se guarda al cambiarlo.

**Enlaces de DiskoVolt:** cuando tengas la página de Steam, el Discord o el Kickstarter, pon la URL en `DISKOVOLT_LINKS` (`src/content/links.js`) y el botón aparece solo.

## Rutas

`/`, `/diskovolt`, `/stop`, `/quien-soy-biblia`, `/contact`, `/support/stop`, `/privacy/stop`, `/terms/stop`, `/privacy/quien-soy-biblia` (alias: `/privacy/bible-game`, `/privacidad/juego-biblia`).

Las URLs de políticas no deben cambiar: están registradas en Google Play.
