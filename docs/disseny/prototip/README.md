# Prototip · Flux «Reservar una classe» · Setmana 11

Prototip navegable de baixa complexitat del flux principal del soci: **Inici → Calendari → Diàleg de confirmació → Reserva feta**. Els enllaços s'han posat directament als SVG amb `<a xlink:href>` sobre les zones interactives, de manera que es pot provar obrin qualsevol fitxer en un navegador (no cal servidor ni Figma).

## Obre el prototip

[**Obre el pas 1 · Inici (`01-inici.svg`)**](01-inici.svg)

Si el navegador no obre els enllaços `xlink:href` des d'un fitxer local, obre la vista prèvia [`index.html`](index.html), que mostra els quatre passos i permet navegar-hi amb clics.

## Les 4 passes

| Pas | Fitxer | Què fa l'usuari | Què passa |
| --- | --- | --- | --- |
| 1 · Inici | [`01-inici.svg`](01-inici.svg) · [PNG](01-inici.png) | Premium «Reservar classe» (o «Veure calendari →») des de la targeta d'Accions ràpides. | Navega al calendari. La pantalla ja mostra el missatge «Reserva feta: Spinning, dimarts 19:00» i l'estat «Classe plena · espera» a l'Ioga per contextualitzar. |
| 2 · Calendari | [`02-calendari.svg`](02-calendari.svg) · [PNG](02-calendari.png) | Tria el dia (dimarts 17), veu les places i prem «Reserva» a la targeta d'Ioga. | S'obre el diàleg de confirmació. La targeta de l'Spinning mostra «Classe plena · llista d'espera» amb l'acció «Apunta'm a l'espera»; la de CrossFit mostra «Reserva feta». El botó «←» torna a l'Inici. |
| 3 · Confirmació | [`03-confirmacio.svg`](03-confirmacio.svg) · [PNG](03-confirmacio.png) | Llegeix «Confirmes la reserva? Ioga · Dimarts 17, 18:00» i prem «Confirma reserva» o «Cancel·la». | «Confirma reserva» porta a la confirmació; «Cancel·la» torna al calendari sense canviar res. El diàleg és l'únic lloc on es demana confirmació, segons la guia d'estil. |
| 4 · Reserva feta | [`04-reserva-feta.svg`](04-reserva-feta.svg) · [PNG](04-reserva-feta.png) | Rep el missatge «Reserva feta: Ioga, dimarts 18:00» amb icona de verificació i veu la targeta marcada com a «Reserva feta». | Pot tornar a l'Inici des de l'àrea «Tanca», a la dreta del missatge. També pot anul·lar la reserva des d'aquesta pantalla. |

## Mapa de navegació del prototip

```text
01-inici.svg  ──[Reservar classe / Veure calendari]──▶  02-calendari.svg
02-calendari.svg ──[Reserva (Ioga)]────────────────────▶ 03-confirmacio.svg
02-calendari.svg ──[←]──────────────────────────────────▶ 01-inici.svg
03-confirmacio.svg ─[Confirma reserva]──────────────────▶ 04-reserva-feta.svg
03-confirmacio.svg ─[Cancel·la]─────────────────────────▶ 02-calendari.svg
04-reserva-feta.svg ─[Tanca / torna a l'inici]──────────▶ 01-inici.svg
```

## Fitxers addicionals de la prova

El prototip també inclou dues vistes de calendari usades a la [prova d'usabilitat](../04-prova.md):

- [`prova-abans.svg`](prova-abans.svg) · [PNG](prova-abans.png): versió amb els problemes detectats (etiqueta «Ple» i botó «Llista d'espera» sense explicar què fa).
- [`prova-despres.svg`](prova-despres.svg) · [PNG](prova-despres.png): versió corregida amb «Classe plena · llista d'espera» i l'acció «Apunta'm a l'espera».

## Decisions

- S'han reutilitzat els mockups de `docs/disseny/mockups/` per mantenir paleta, tipografia i estats idèntics al llarg de les quatre passes.
- Els enllaços són zones transparents amb `<title>` descriptiu, per sobre dels botons dibuixats; això facilita la navegació sense alterar l'aparença.
- Els missatges segueixen les recomanacions de la setmana 11: una sola idea, en llenguatge del soci i amb acció quand cal. S'evita «Error 409», «Operació realitzada correctament» o «Segur?» sense context.
- Els fitxers s'han validat amb `rsvg-convert` i s'han exportat a PNG amb les mides originals de 360 × 800 px.
