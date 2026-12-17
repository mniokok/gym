# GymFlow

Plataforma digital del Club Esportiu Turó per gestionar socis, quotes, classes i reserves des de Recepció i des del mòbil del soci.

## Estat del projecte

Projecte del mòdul **M0488 · Desenvolupament d'interfícies · 2n DAM · Curs 2026-2027**.

- [x] **Setmana 09** — Planificació, usabilitat, accessibilitat, briefing, personas, mapa de navegació i esbossos.
- [x] **Setmana 10** — Wireframes, guia d'estil i design tokens.
- [x] **Setmana 11** — Mockups, prototip navegable i prova d'usabilitat.
- [x] **Setmana 12** — Projecte Angular, Tailwind, tokens i component botó.
- [ ] **Setmanes 13-20** — Més components, rutes i front-end (Angular, TypeScript i Tailwind CSS).
- [ ] **Setmanes 21-23** — Informes, ajuda contextual i documentació.
- [ ] **Setmanes 24-27** — Proves, rendiment i seguretat.
- [ ] **Setmanes 29-30** — Aplicació d'escriptori i distribució.
- [ ] **Setmanes 31-35** — Interfícies naturals: veu, càmera i realitat augmentada.

## Les dues interfícies

| Interfície | Dispositiu | Usuari principal | Objectiu |
| --- | --- | --- | --- |
| **GymFlow Recepció** | Escriptori | Personal del club | Gestionar socis, quotes, classes, ocupació i accessos amb eficiència. |
| **GymFlow Soci** | Web responsive / mòbil | Socis del club | Reservar classes, consultar la rutina i seguir el progrés en pocs passos. |

## Estructura del repositori

```text
gym/
├── app/                      # projecte Angular 22 (setmana 12)
│   └── src/
│       ├── tokens.css        # generat des de docs/disseny/tokens.json
│       └── app/              # pàgina d'Inici i component botó
├── docs/
│   └── disseny/              # briefing, personas, wireframes, mockups, prototip i tokens
├── scripts/                  # generate-tokens.js
├── tests/                    # tests de contrast i validesa dels tokens (Jest)
├── package.json
└── README.md
```

## Documentació de disseny

- [Anàlisi d'una app real i entrevista](docs/disseny/00-analisi.md)
- [Briefing de GymFlow](docs/disseny/01-briefing.md)
- [Persones](docs/disseny/02-personas.md)
- [Mapa de navegació](docs/disseny/03-mapa-navegacio.md)
- [Esbossos de la setmana 09](docs/disseny/esbossos/README.md)
- [Revisió creuada](docs/disseny/04-revisio-creuada.md)
- [Guia d'estil](docs/disseny/05-guia-estil.md)
- [Wireframes](docs/disseny/wireframes/README.md)
- [Design tokens](docs/disseny/tokens.json)
- [Mockups d'Inici i Calendari](docs/disseny/mockups/README.md) (setmana 11)
- [Prototip navegable «Reservar una classe»](docs/disseny/prototip/README.md) · [Obre el pas 1](docs/disseny/prototip/index.html) (setmana 11)
- [Prova d'usabilitat i SUS](docs/disseny/04-prova.md) (setmana 11)
- [Implementació Angular i Tailwind](docs/disseny/06-implementacio.md) (setmana 12)
- [README del projecte Angular](app/README.md) (setmana 12)

## Comprovacions

```bash
# Arrel: documentació, tokens i test de contrast
npm install
npm run tokens    # regenera app/src/tokens.css des de docs/disseny/tokens.json
npm test          # contrast WCAG 2.2 AA i validesa dels tokens (16 tests)

# app/: projecte Angular
cd app
npm install
npm start         # http://localhost:4200
npm test -- --watch=false
npm run build
```

## Enllaços

- Repositori: <https://github.com/mniokok/gym>
- Prototip de Figma: **pendent de publicar**; mentrestant, els wireframes editables són a `docs/disseny/wireframes/`, els mockups a `docs/disseny/mockups/` i el prototip navegable a `docs/disseny/prototip/`.
