# Mockups · Setmana 11

Aquesta carpeta conté els **mockups d'alta fidelitat** de les dues pantalles del soci definides com a lliurables de la setmana 11: **Inici** i **Calendari**. Són la versió pintada dels wireframes [`05-inici-soci.svg`](../wireframes/05-inici-soci.svg) i [`06-calendari-soci.svg`](../wireframes/06-calendari-soci.svg), i mantenen la seva estructura, contingut i jerarquia.

| Mockup editable | Vista prèvia | Pantalla | Mida | Basat en |
| --- | --- | --- | --- | --- |
| [`05-inici-soci-mockup.svg`](05-inici-soci-mockup.svg) | [PNG](05-inici-soci-mockup.png) | Inici del soci | 360 × 800 | `05-inici-soci` |
| [`06-calendari-soci-mockup.svg`](06-calendari-soci-mockup.svg) | [PNG](06-calendari-soci-mockup.png) | Calendari de reserves | 360 × 800 | `06-calendari-soci` |
| [`00-estats-components.svg`](00-estats-components.svg) | [PNG](00-estats-components.png) | Estats de botons, xips i missatges | 960 × 560 | Guia d'estil § 7 |

## Decisions de disseny

- **Paleta:** tots els colors provenen de [`tokens.json`](../tokens.json); no s'han escrit codisHex a mà dins dels components de les pantalles. Els únics tons derivats són tints molt clars per a superfícies de targeta i xips (`#F3F8F6`, `#E7F3EE`, `#FDECEA`, `#FFF1EB`, `#EAF2FB`), calculats a partir dels rols `primary`, `error`, `secondary` i `info`. El fons és `surface (#FAFAF7)`, el text `onSurface (#1C1B1F)`, l'acció principal `primary (#0B6E4F)` i l'estat d'error `error (#B3261E)`.
- **Tipografia:** Inter amb respatller `system-ui`, segons la guia d'estil. S'usen els nivells Headline (28 px) per a «Hola, Jordi» i «Reserves», Title (22 px) per al nom de la classe, Body (16 px) per a dades i Caption (10–12 px) per a metadades i xips. Interlineat 1,5 ×.
- **Espaiat i graella:** mòbil de 360 px, marge de 16 px, gutter de 8 px i base de 8 px. Targetes amb radi 12 px, xips amb radi complet i botons de 40–48 px d'alçada (objectiu tàctil recomanat).
- **Estats:** la fitxa [`00-estats-components.svg`](00-estats-components.svg) mostra normal, hover, focus (contorn de 3 px), premut i desactivat del botó primari, a més del botó secundari, la targeta de classe plena i els snackbars. A les pantalles, la classe de l'Ioga està en estat **Reservar** disponible, l'Spinning en estat **plena** amb acció, i el CrossFit en estat **Reserva feta**.
- **Icones:** dibuixades com a formes SVG de contorn, coherents amb la llibreria Material Symbols de la guia. Les accions importants porten sempre etiqueta textual, no només icona.
- **Missatges clars (CA 4.8):** s'han substituït els codis i les etiquetes ambigus per frases curtes que diuen què ha passat i què pot fer l'usuari:
  - Confirmació: **«Reserva feta: Spinning, dimarts 19:00.»** a l'Inici i **«Reserva feta: CrossFit, dimarts 20:00.»** al Calendari, amb icona de verificació i opció de tancar.
  - Classe plena: **«Classe plena · llista d'espera»** amb icona d'advertiment i l'acció explícita **«Apunta'm a l'espera»**. El color no és l'únic indicador (WCAG 1.4.1).
- **Neutralitat professional:** sense imatges decoratives, sense ombres, sense degradats i sense colors fora de la paleta; només informació útil, alineació a l'esquerra i línies curtes.

## Format i ús

Els `.svg` són la font editable (es poden obrir amb Figma, Inkscape o un editor de text). Els `.png` s'han generat amb `rsvg-convert` a 360 × 800 px (i 960 × 560 px a la fitxa d'estats) per a la vista prèvia ràpida. Tots els SVG s'han validat amb `rsvg-convert` abans de desar-los.

## Enllaços relacionats

- [Guia d'estil](../05-guia-estil.md) · [Design tokens](../tokens.json) · [Wireframes](../wireframes/README.md)
- [Prototip navegable del flux Reservar classe](../prototip/README.md)
- [Prova d'usabilitat i SUS](../04-prova.md)
