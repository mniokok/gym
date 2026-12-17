# Wireframes · Setmana 10

Aquesta carpeta conté els **wireframes de baixa fidelitat** de GymFlow, en escala de grisos i sobre les graelles definides a la guia d'estil.

| Fitxer | Interfície | Mida | Graella | Notes |
| --- | --- | --- | --- | --- |
| [`01-login-recepcio.svg`](01-login-recepcio.svg) · [PNG](01-login-recepcio.png) | Recepció | 1440 × 900 | 12 columnes · marge 24 | Patró en Z: acció «Entrar» a baix a la dreta. |
| [`02-tauler-recepcio.svg`](02-tauler-recepcio.svg) · [PNG](02-tauler-recepcio.png) | Recepció | 1440 × 900 | 12 columnes · marge 24 | Patró en F: mètriques dalt i lectura per l'esquerra. |
| [`03-llista-socis.svg`](03-llista-socis.svg) · [PNG](03-llista-socis.png) | Recepció | 1440 × 900 | 12 columnes · marge 24 | Cerca, filtres, taula i estat de focus visible. |
| [`04-fitxa-soci.svg`](04-fitxa-soci.svg) · [PNG](04-fitxa-soci.png) | Recepció | 1440 × 900 | 12 columnes · marge 24 | Inclou «Exporta PDF» com a funcionalitat futura. |
| [`05-inici-soci.svg`](05-inici-soci.svg) · [PNG](05-inici-soci.png) | Soci | 360 × 800 | 4 columnes · marge 16 | Mobile first; propera classe i botó de micròfon. |
| [`06-calendari-soci.svg`](06-calendari-soci.svg) · [PNG](06-calendari-soci.png) | Soci | 360 × 800 | 4 columnes · marge 16 | Filtres, estats textuals i acció d'anul·lació. |

## Equivalència amb Figma

A Figma, aquests fitxers corresponen a la pàgina **Wireframes**:

- `Wireframes / Recepció`: frames de 1440 × 900 amb la graella de 12 columnes.
- `Wireframes / Soci`: frames de 360 × 800 amb la graella de 4 columnes.
- `Guia d'estil`: vegeu [`05-guia-estil.md`](../05-guia-estil.md).
- `Mockups`: es publicaran a la setmana 11.

> L'enllaç de Figma s'afegeix al README quan el fitxer sigui compartit. Mentrestant, aquests SVG/PNG són la font editable i la vista prèvia del mateix contingut.

## Pautes aplicades

- **Sense color, sense imatges:** només caixes, línies i text en grisos.
- **Escala de 8 px:** mides i separacions de 4, 8, 16, 24, 32 i 48.
- **Jerarquia visual:** la propera classe i les mètriques són els elements més grans.
- **Navegació consistent:** menú lateral a Recepció i barra inferior a Soci.
- **Diàlegs:** només per a accions que demanen confirmació (anul·lar una reserva).
- **Funcionalitats futures reservades:** botó «Exporta PDF», icona `?` d'ajuda i micròfon del mode entrenament.
- **Accessibilitat:** estat de focus dibuixat a la llista de socis, Objectius tàctils de 48 px al mòbil i estats descrits amb text.

## Comprovació

- [x] 6 pantalles en escala de grisos.
- [x] Frames de 1440 px i 360 px amb les columnes correctes.
- [x] Totes les separacions són múltiples de 4 o 8.
- [x] Hi ha un element principal clarament destacat a cada pantalla.
- [x] La navegació és idèntica a totes les pantalles de cada interfície.
- [x] El test de contrast del `tokens.json` passa (vegeu `npm test` a l'arrel).
