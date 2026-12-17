# GymFlow · projecte Angular

Aplicació d'una sola pàgina (SPA) generada amb **Angular CLI 22** i estilada amb **Tailwind CSS 4**. Forma part del projecte GymFlow; la documentació de disseny i el test de contrast són a l'arrel del repositori (`../docs/disseny/` i `../tests/`).

## Ordres

```bash
npm install        # un cop, dins d'app/
npm start          # servidor de desenvolupament a http://localhost:4200
npm test -- --watch=false
npm run build
```

## Estructura rellevant

| Fitxer | Què conté |
| --- | --- |
| `src/styles.css` | Importa Tailwind i `tokens.css`; estils globals. |
| `src/tokens.css` | **Generat** per `npm run tokens` des de l'arrel. No editar a mà. |
| `.postcssrc.json` | Connecta el plugin `@tailwindcss/postcss`. |
| `src/app/app.ts` · `app.html` | Pàgina d'Inici del soci. |
| `src/app/boto/` | Component botó amb `variant` i `disabled` com a inputs amb valor per defecte. |
| `src/app/boto/boto.spec.ts` · `src/app/app.spec.ts` | Tests de Vitest. |

## Com canviar un color

No es toca cap component: s'edita `../docs/disseny/tokens.json`, s'executa `npm run tokens` a l'arrel i el canvi es propaga a `bg-primary`, `text-on-primary`, etc. El test de contrast de l'arrel avisa si la nova parella no arriba a WCAG AA.
