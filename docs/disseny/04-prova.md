# Prova d'usabilitat · Flux «Reservar una classe» · Setmana 11

> **Important:** aquesta sessió és una **prova simulada / plantilla per omplir amb el company real**. No s'han inventat dades d'una persona real: el nom, el temps i les respostes del qüestionari són un exemple didàctic per deixar documentat el mètode i el càlcul del SUS. Substitueix aquests valors pels observats a la sessió presencial abans de presentar la feina com a resultat real.

## 1. Objectiu i abast

Comprovar si un soci pot completar el flux **Inici → Calendari → Diàleg → Reserva feta** sense ajuda, entendre els estats de les classes (places lliures, classe plena i reserva confirmada) i valorar la interfície amb el qüestionari SUS. La prova tanca el bloc de disseny de la setmana 11 (criteris 4.5–4.9 del dossier).

## 2. Qui la fa i què fa

| Rol | Dades de la sessió simulada | Funció |
| --- | --- | --- |
| **Moderador / observador** | Jo (equip de disseny de GymFlow) | Dona la tasca, observa en silenci, cronometra, pren notes i aplica el qüestionari. No ajuda ni corregeix durant la prova. |
| **Participant** | Company/a de 2n DAM, usuari ocasional de gimnàs (exemple: «Company A», soci des del 2025) | Pensa en veu alta, fa la tasca i respon el SUS. **Dades simulades**: no existeix cap registre real associat a aquest nom. |
| **Material** | Prototip SVG del flux i fitxers de prova | [`01-inici.svg`](prototip/01-inici.svg), [`02-calendari.svg`](prototip/02-calendari.svg), [`03-confirmacio.svg`](prototip/03-confirmacio.svg), [`04-reserva-feta.svg`](prototip/04-reserva-feta.svg), [`index.html`](prototip/index.html). |

**Tasca donada (objectiu, no camí):** «Apunta't a la classe d'Ioga de dimarts a les 18:00 i assegura't que la reserva queda confirmada.»

> No se li diu quina pestanya cal prémer ni on és el botó. Això és el que permet detectar on es perd l'usuari.

## 3. Procediment

1. Introducció breu: «És un prototip, no una prova del teu coneixement. Diu què penses mentre ho fas.»
2. Lectura de la tasca en veu alta per part del moderador.
3. Observació sense intervenir; només es responen preguntes generals amb «Què faries tu?».
4. Registre d'encerts, temps, dubtes i comentaris en veu alta.
5. Qüestionari SUS de 10 afirmacions (escala 1 = gens d'acord, 5 = totalment d'acord).
6. Revisió de les incidències i aplicació de canvis al prototip i als mockups.

## 4. Observacions (exemple simulada)

| Moment | Observació | Heurística de Nielsen relacionada |
| --- | --- | --- |
| Inici | Troba «Reservar classe» a la primera mirada gràcies a la icona de calendari i l'etiqueta. No dubta. | — (encert) |
| Calendari | Identifica l'Ioga de les 18:00 i les «5 places lliures». | — (encert) |
| Calendari (classe plena) | Llegeix «Ple» a l'Spinning i prem el botó «Llista d'espera» pensant que ja tenia una plaça. Es perd uns segons i torna enrere. | **Visibilitat de l'estat del sistema** (no s'explica què vol dir «Ple» ni què farà el botó); també **Ajuda a reconèixer, diagnosticar i recuperar-se dels errors**. |
| Diàleg | Llegeix «Confirmes la reserva? Ioga · Dimarts 17, 18:00» i confirma sense dubtar. | — (encert) |
| Reserva feta | Diu en veu alta «Ja està, m'ho diu aquí», assenyalant el missatge «Reserva feta: Ioga, dimarts 18:00». | **Visibilitat de l'estat del sistema** (ara complerta). |

**Resultat de la tasca (simulat):** completada, amb 1 dubte a la targeta plena i **1 min 35 s** des de l'inici fins a veure la confirmació. Aquest valor és il·lustratiu i s'ha de substituir pel cronòmetre real.

## 5. Incidències trobades i canvis aplicats

| # | Incidència observada | Severitat | Canvi aplicat | On | Heurística |
| --- | --- | --- | --- | --- | --- |
| 1 | No hi havia cap missatge explícit després de confirmar; l'usuari tornava a mirar el botó per si havia fallat. | Alta | Snackbar amb icona i text: **«Reserva feta: Ioga, dimarts 18:00. Pots anul·lar-la des d'aquesta pantalla.»** i xip «Reserva feta» a la targeta. | [`04-reserva-feta.svg`](prototip/04-reserva-feta.svg), mockups d'Inici i Calendari. | Visibilitat de l'estat del sistema |
| 2 | La classe plena es senyalava només amb «Ple» i un botó «Llista d'espera» que no deia què feia. | Alta | Missatge **«Classe plena · llista d'espera»** amb icona d'advertiment i acció **«Apunta'm a l'espera»**, més el text «T'avisarem si s'allibera una plaça.». | [`06-calendari-soci-mockup.svg`](mockups/06-calendari-soci-mockup.svg), [`02-calendari.svg`](prototip/02-calendari.svg) i vistes [`prova-abans.svg`](prototip/prova-abans.svg) / [`prova-despres.svg`](prototip/prova-despres.svg). | Visibilitat de l'estat del sistema; Ajuda a recuperar-se dels errors |
| 3 | El botó del prototip de treball deia «Enviar» i feia pensar en un formulari. | Mitjana | Substituït per **«Reserva»** a les targetes disponibles i **«Confirma reserva»** al diàleg. | [`03-confirmacio.svg`](prototip/03-confirmacio.svg). | Correspondència entre el sistema i el món real |
| 4 | No era evident que es podia anul·lar una reserva feta per error. | Mitjana | Botó «Anul·la» a la targeta ja reservada i recordatori dins del missatge de confirmació. | [`04-reserva-feta.svg`](prototip/04-reserva-feta.svg). | Control i llibertat de l'usuari |

Comparativa ràpida: [abans de la prova](prototip/prova-abans.svg) · [després dels canvis](prototip/prova-despres.svg).

## 6. Qüestionari SUS i càlcul

Respostes d'una persona companya (**exemple simulades**, escala 1–5). Les afirmacions senars són positives; les parells, negatives.

| # | Afirmació | Resposta |
| --- | --- | --- |
| 1 | Crec que faria servir aquesta app sovint. | 4 |
| 2 | La trobo innecessàriament complexa. | 2 |
| 3 | La trobo fàcil de fer servir. | 4 |
| 4 | Crec que necessitaria ajuda d'una persona tècnica per fer-la servir. | 1 |
| 5 | Les funcions estan ben integrades. | 5 |
| 6 | La trobo massa inconsistent. | 2 |
| 7 | La majoria de la gent podria aprendre a fer-la servir ràpidament. | 4 |
| 8 | La trobo incòmoda de fer servir. | 1 |
| 9 | Em sento segur/a fent servir l'app. | 5 |
| 10 | He de aprendre moltes coses abans de poder-la fer servir. | 2 |

### Càlcul explodejat

1. **Afirmacions senars (1, 3, 5, 7, 9):** `resposta − 1`

   | # | Resposta | Contribució |
   | --- | --- | --- |
   | 1 | 4 | 3 |
   | 3 | 4 | 3 |
   | 5 | 5 | 4 |
   | 7 | 4 | 3 |
   | 9 | 5 | 4 |
   | **Subtotal** | | **17** |

2. **Afirmacions parells (2, 4, 6, 8, 10):** `5 − resposta`

   | # | Resposta | Contribució |
   | --- | --- | --- |
   | 2 | 2 | 3 |
   | 4 | 1 | 4 |
   | 6 | 2 | 3 |
   | 8 | 1 | 4 |
   | 10 | 2 | 3 |
   | **Subtotal** | | **17** |

3. **Suma total:** `17 + 17 = 34`
4. **Puntuació SUS:** `34 × 2,5 = 85`

   **SUS = 85** (escriu `85,0` si es vol amb un decimal).

### Interpretació

Segons la taula de la setmana 11, una puntuació **> 80** és **Excel·lent**. El valor 85 vol dir que la interfície agrada i és fàcil d'usar, **no** que «el 85 % dels usuaris estiguin satisfets». La puntuació mitjana de referència del SUS és ≈ 68; per això 85 queda per sobre d'aquesta línia.

> Recordatori per a la sessió real: torna a fer els tres passos del càlcul amb les respostes reals i actualitza aquest apartat. Si el resultat final és, per exemple, 77,5, la interpretació és «per sobre de la mitjana» (68–80).

## 7. Conclusions

- El flux es completa sense ajuda i el punt de partida (Inici) és clar.
- El problema principal no era el nombre de passos, sinó la **manca de feedback** i un **estat de classe plena mal descrit**.
- Els canvis aplicats redueixen la ambigüitat: tot estat important porta **icona + text + acció**, i el color mai actua sol.
- Queden per validar en sessions futures: l'anul·lació d'una reserva, el mode entrenament amb veu (setmanes 31–35) i la versió real publicada a Figma.

## 8. Enllaços

- [Mockups](mockups/README.md) · [Prototip navegable](prototip/README.md) · [Obre el prototip](prototip/index.html)
- [Guia d'estil](05-guia-estil.md) · [Tokens](tokens.json) · [README del projecte](../../README.md)
