# Guia d'estil de GymFlow · Setmana 10

Aquesta guia recull totes les decisions visuals de GymFlow. Les decisions estan desades com a **design tokens** a [`tokens.json`](tokens.json) perquè el codi les pugui llegir directament (setmana 12).

## 1. Logotip

- Principal: [`logo-gymflow.svg`](logo-gymflow.svg).
- Versió compacta: la icona de la mancuerna (32 × 32 px), per a l'app i la barra del navegador.
- Mida mínima: 24 px d'alt a pantalla i 16 px en imprès.
- Variacions: color sobre fons clar i versió monocroma blanca per a fons fosc.
- Prohibicions: no deformar, no girar, no canviar els colors, no afegir ombres.
- El logotip institucional del curs és [`logo-dam.svg`](logo-dam.svg); s'usa només a la documentació, no a la interfície.

## 2. Mood board i personalitat

GymFlow és un gimnàs de barri: proper, net i enèrgic però sense agressivitat. Es fa servir el **verd** per a l'acció principal i el **taronja** per als elements secundaris. Les superfícies són clares i càlides, amb cantoneres arrodonides. Les icones són de contorn, coherents amb Material Symbols.

## 3. Paleta de color (per rols)

| Rol | Hex | Ús | Contrast |
| --- | --- | --- | --- |
| `primary` | `#0B6E4F` | Botó principal «Reserva», enllaços actius | 6,25:1 enfront de `surface` |
| `onPrimary` | `#FFFFFF` | Text sobre `primary` | 6,25:1 |
| `secondary` | `#FF7A3D` | Xips de filtre, acció secundària | 6,61:1 amb `onSecondary` |
| `onSecondary` | `#1C1B1F` | Text sobre `secondary` | 6,61:1 |
| `surface` | `#FAFAF7` | Fons de pantalles i targetes | — |
| `onSurface` | `#1C1B1F` | Text normal | 16,38:1 |
| `outline` | `#74777F` | Vores de camps i separadors | 4,28:1 |
| `error` | `#B3261E` | Errors i missatges d'error | 6,54:1 amb `onError` |
| `onError` | `#FFFFFF` | Text sobre `error` | 6,54:1 |
| `success` | `#0B6E4F` | Estats «Reserva feta», «Actiu» | 6,25:1 |
| `info` | `#1565C0` | Missatges informatius | — |

S'evita l'ús directe de vermell amb verd o blau amb groc en contacte. El color **mai** és l'únic indicador d'estat: sempre s'acompanya de text i icona (WCAG 1.4.1).

### Mode fosc

Els mateixos rols tenen valors a `color.dark` dins de `tokens.json`: `primary #7BD3B0`, `surface #121513`, `onSurface #F2F4F0`, i així successivament. El test de contrast comprova també aquestes parelles.

## 4. Tipografia

- **Família:** Inter (cos i interfície), amb `system-ui` com a respatller. Una sola família per evitar barreja.
- **Interlineat:** 1,5 × la mida del cos.
- **Alineació:** a l'esquerra; amplada de línia de 45 a 75 caràcters.
- **Mida mínima:** 12 px per a textos secundaris; 16 px per al cos.

| Nivell | Mida | Pes | Ús |
| --- | --- | --- | --- |
| Display | 36 px | 700 | Títols d'una sola pantalla |
| Headline | 28 px | 700 | «Bon dia, Rosa», nom del soci |
| Title | 22 px | 700 | «Hola, Jordi», títols de targeta |
| Body | 16 px | 400 | Textos i formularis |
| Button | 14 px | 700 | Botons i accions |
| Caption | 12 px | 400 | Etiquetes i metadades |

## 5. Estructura i espaiat

- **Base de 8 px:** totes les mides són múltiples de 8 (4 per a detalls petits).
- **Escala:** 4 · 8 · 16 · 24 · 32 · 48.
- **Mòbil:** frame 360 px, 4 columnes, marge 16 px, gutter 8 px.
- **Escriptori:** frame 1440 px, 12 columnes, marge 24 px, gutter 16 px.
- **Proporció àuria:** a la fitxa de soci, contingut principal ≈ 593 px i lateral ≈ 367 px sobre 960 px útils.
- **Regla dels terços:** la propera classe de l'inici se situa al primer terç superior.

## 6. Icones i imatges

- **Llibreria:** Material Symbols (contorn per defecte, 24 px).
- **Mides:** 20 px (etiquetes), 24 px (accions), 40 px (capçaleres).
- Tota icona que representi una acció important porta **etiqueta textual**.
- Les imatges de perfil són cercles amb les inicials fins que hi hagi foto real.

## 7. Components i estats

### Botons

| Variant | Classes Tailwind | Ús |
| --- | --- | --- |
| `primary` | `bg-primary text-on-primary` | «Reserva», «Entrar», «Alta de soci» |
| `secondary` | `bg-secondary text-on-secondary` | «Veure calendari» |
| `disabled` | `disabled:opacity-40 disabled:cursor-not-allowed` | «Classe plena» |

Estats obligatoris: **normal, hover, focus, premut i desactivat**. L'estat focus és visible amb un contorn de 3 px (`focus-visible:outline-3 focus-visible:outline-primary`) segons WCAG 2.4.7.

### Targetes, camps i xips

- Targetes: fons `surface`, vora `outline`, radi 12 px, espaiat intern 16 px.
- Camps de text: alçada 48 px, vora 1 px `outline`, etiqueta sempre visible.
- Xips: alçada 32 px, radi complet, text de 12 px.
- Diàlegs: només per a confirmacions, amb botons «Cancel·la» i l'acció principal.
- Snackbar: missatge breu amb icona i text, no només color.

## 8. Accessibilitat visual

- 1.4.1 · El color no és l'únic indicador.
- 1.4.3 · Text normal ≥ 4,5:1; text gran ≥ 3:1.
- 1.4.11 · Vores, icones i estats ≥ 3:1.
- 2.4.7 · Focus visible a tots els controls.
- 2.5.8 · Objectius tàctils ≥ 24 × 24 px; GymFlow fa servir 48 × 48 px.

## 9. Design tokens

Els tokens s'organitzen en `color`, `font`, `space`, `radius`, `grid`, `target` i `border` dins de [`tokens.json`](tokens.json). A Figma són variables locals amb els mateixos noms per rol. A la setmana 12, un script genera `tokens.css` a partir d'aquest fitxer; **el CSS generat no s'edita mai a mà**.

Comprovació automàtica:

```bash
npm test        # a l'arrel: contrast WCAG + validesa dels tokens
```

## 10. Lliurable

- Pàgina **Guia d'estil** a Figma amb tot els apartats anteriors.
- Variables de Figma amb noms per rol (`primary`, `onPrimary`, `surface`, …).
- Aquest fitxer i `tokens.json` al repositori, a la branca `setmana-10`.
