# Implementació · Setmana 12 · Angular + Tailwind CSS

Aquest document explica què s'ha creat, per què i com comprovar-ho. Tanca el pas del bloc de disseny (setmanes 9–11) al bloc de front-end (setmanes 12+), i respon les preguntes del tiquet de sortida del dossier.

## 1. Dues carpetes, dues feines

| Carpeta | Conté | Ordres que s'hi executen |
| --- | --- | --- |
| **Arrel `gymflow/`** | Git, `docs/`, `tests/`, `scripts/generate-tokens.js`, el test de contrast (Jest) | `git`, `npm run tokens`, `npm test` |
| **`app/`** | Projecte Angular generat per la CLI | `npm start`, `npx ng generate`, `npm test -- --watch=false`, `npm run build` |

No s'ha creat un projecte Angular a l'arrel perquè allà ja hi ha la documentació i el test de contrast de les setmanes 9–11. Això compleix el criteri de separar eines i responsabilitats.

## 2. Eines analitzades (criteri 1.1)

| Eina | Versió comprovada | Paper | Comprovació |
| --- | --- | --- | --- |
| Node.js | 26.14.0 (supera el mínim 22.12) | Motor que executa les eines | `node -v` |
| npm | 12.2.3 | Magatzem i gestor de paquets | `npm -v` |
| Angular CLI | 22.3.2 | Crea el projecte, genera components i arrenca el servidor | `npx ng version` (o `cd app && npx ng version`) |
| Tailwind CSS | 4.x amb `@tailwindcss/postcss` | Estils amb utilitats (`bg-primary`, `min-h-12`) | CSS compilat: `.bg-primary{background-color:var(--color-primary)}` |
| Vitest | 5.1.2 | Tests del projecte Angular (ve amb Angular 22) | `cd app && npm test -- --watch=false` |
| Jest | 30.x | Test de contrast i validesa de tokens, a l'arrel | `npm test` |

**Diferència entre Node.js, npm i Angular CLI:** Node.js és l'entorn d'execució (el motor); npm és el gestor de dependències (el magatzem de peces); l'Angular CLI és una eina concretada sobre Node que genera, compila i serveix el projecte (l'encarregat d'obra). npm instal·la l'Angular CLI, i l'Angular CLI s'executa amb Node.

## 3. SPA i codi generat (criteris 1.5 i 1.6)

Una web tradicional carrega un HTML nou a cada clic. Una **SPA** carrega `index.html` una sola vegada i Angular substitueix només els components que calen. Al prototip de la setmana 11 això correspondria al pas Inici → Calendari sense «parpalleig» de pàgina.

`ng new gymflow --directory app --style css --ssr false --skip-git --defaults` ha generat, entre d'altres:

| Fitxer generat | Què fa | Canvi aplicat |
| --- | --- | --- |
| `app/package.json` | Dependències i scripts (`start`, `build`, `test`) | S'han afegit `tailwindcss`, `@tailwindcss/postcss` i `postcss`. |
| `app/angular.json` | Configuració de la CLI | No cal modificar-lo: detecta `.postcssrc.json`. |
| `app/.postcssrc.json` | **Afegit avui** per connectar Tailwind | Conté el plugin `@tailwindcss/postcss`. |
| `app/src/index.html` | L'única pàgina HTML | No s'ha tocat. |
| `app/src/main.ts` | Arrenca Angular | No s'ha tocat. |
| `app/src/styles.css` | Estils globals | Importa `tailwindcss` i `./tokens.css`; defineix cos de `Inter` i fons `surface`. |
| `app/src/app/app.ts` · `app.html` | Component principal | S'ha substituït la plantilla per la pàgina d'Inici del soci. |
| `app/src/app/app.spec.ts` | Test generat | El test de «Hello, gymflow» s'ha canviat per un que busca **GymFlow** i la classe Spinning. |
| `app/tsconfig*.json` | Configuració de TypeScript | No s'han tocat. |

**On aniries a...** canviar el text d'un botó → `app.html` (o el contingut projectat a `<app-boto>`); afegir un color global al cos → `styles.css` mitjançant un token; veure la versió d'Angular → `app/package.json`; escriure el test del component principal → `app/src/app/app.spec.ts`.

## 4. Del `tokens.json` a Tailwind (criteri 1.6)

```text
Variables de Figma → docs/disseny/tokens.json → scripts/generate-tokens.js
                   → app/src/tokens.css (@theme) → bg-primary / text-on-primary → <app-boto>
```

- El script converteix `onPrimary` a `--color-on-primary`, perquè Tailwind crea `text-on-primary`, `bg-on-primary` i `border-on-primary` a partir de cada `--color-*`.
- S'han generat **12 tokens de color** (els 12 rols clars de `tokens.json`).
- **`tokens.css` no s'edita mai a mà**: per canviar un color cal editar `tokens.json` i executar `npm run tokens` a l'arrel. El test de contrast avisa si la parella deixa de complir WCAG 2.2 AA.
- Comprovació real al CSS compilat: `.bg-primary{background-color:var(--color-primary)}` i `--color-primary: #0B6E4F`.

**Per què generem `tokens.css` i no escrivim els colors a mà?** Perquè així hi ha una sola font de veritat. Si el club decideix canviar el verd per un blau, es canvia un valor al JSON i es torna a generar: no cal tocar les 6 pantalles on apareix «Reserva». És la resposta a l'activitat inicial de la setmana 12.

## 5. El component botó (criteris 3.2 i 3.3)

Tres fitxers a `app/src/app/boto/`:

- `boto.ts` — classe amb `variant = input<'primary' | 'secondary'>('primary')`, `disabled = input(false)` i `type = input<'button' | 'submit'>('button')`.
- `boto.html` — `<button [type] [disabled] [class]><ng-content /></button>`.
- `boto.css` — buit a propòsit: els estils són utilitats de Tailwind.

`computed()` recalcula les classes de color quan canvia `variant`. El valor per defecte fa que `<app-boto>Reserva</app-boto>` sigui primary sense escriure res més: **si escrius `<app-boto>` sense `variant`, surt primary** perquè així ho declara l'input.

Ús a la pàgina d'Inici:

```html
<app-boto>Reserva</app-boto>
<app-boto variant="secondary">Veure calendari</app-boto>
<app-boto [disabled]="true">Classe plena</app-boto>
```

Els tres estats exigits apareixen a la pàgina: **primary amb focus visible** en arribar-hi amb Tab (`focus-visible:outline-3 focus-visible:outline-primary`), **secondary** i **desactivat** (`disabled:opacity-40 disabled:cursor-not-allowed`, no rep el focus). L'alçada `min-h-12` (48 px) compleix l'objectiu tàctil recomanat de la guia d'estil.

## 6. Proves i comprovacions

| Què comprova | Eina · carpeta | Ordre | Resultat |
| --- | --- | --- | --- |
| Contrast WCAG i validesa dels tokens | Jest · arrel | `npm test` | **16 passed** (12 parelles de contrast + 4 de tokens) |
| Components Angular | Vitest · `app/` | `cd app && npm test -- --watch=false` | **3 passed** (App + 2 del botó) |
| Compilació i CSS de Tailwind | Angular CLI · `app/` | `cd app && npm run build` | `Application bundle generation complete` |
| Arrencada de l'SPA | Angular CLI · `app/` | `cd app && npm start` | `http://localhost:4200/` serveix `<app-root>` |

**Prova de teclat manual recomanada:** obrir `http://localhost:4200/`, prémer Tab fins a «Reserva» i comprovar que apareix el contorn de 3 px en color primary; prémer Tab al botó desactivat «Classe plena» i veure que el focus no s'hi atura. El test automatitzat ja comprova que la classe de focus i la de desactivat són presents al DOM.

Si un test de contrast falla, **no es canvia el test**: es corregeix el color a `docs/disseny/tokens.json` i es torna a generar `tokens.css`.

## 7. Tiquet de sortida (respostes)

1. **Node.js, npm i Angular CLI:** motor, magatzem de paquets i eina de generació/compilació, respectivament. Vegeu § 2.
2. **Per què generar `tokens.css`:** per tenir una única font de veritat i propagar automàticament els colors a tots els components; escriure'ls a mà obligaria a tocar cada pantalla i podria trencar el contrast. Vegeu § 4.
3. **`<app-boto>` sense `variant`:** es mostra com a primary, perquè `input<'primary' | 'secondary'>('primary')` defineix `primary` com a valor per defecte. Vegeu § 5.

## 8. Lliurable

- Branca `setmana-12` amb aquests fitxers i el projecte Angular dins de `app/`.
- `npm start` mostra l'Inici amb els colors de GymFlow i el botó en 3 estats.
- `npm test` a l'arrel i `npm test -- --watch=false` a `app/` en verd.
- Setmana 13: targeta de classe, barra de navegació i rutes entre Inici i Calendari.
