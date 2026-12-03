# Esbossos de la setmana 09

Aquests són els quatre esbossos a mà que corresponen a les pantalles demanades:

| Fitxer | Interfície | Pantalla | Format |
| --- | --- | --- | --- |
| [`01-recepcio-tauler.png`](01-recepcio-tauler.png) | Recepció | Tauler | Escriptori 1440 × 900 |
| [`02-recepcio-fitxa-soci.png`](02-recepcio-fitxa-soci.png) | Recepció | Fitxa de soci | Escriptori 1440 × 900 |
| [`03-soci-inici.png`](03-soci-inici.png) | Soci | Inici | Mòbil 360 × 800 |
| [`04-soci-calendari.png`](04-soci-calendari.png) | Soci | Calendari de reserves | Mòbil 360 × 800 |

Els esbossos estan fets **primer en paper** i després passats a net per poder-los lliurar al repositori. Les anotacions grogues expliquen les decisions de disseny que no es veuen a simple vista.

## 1. Tauler de Recepció

- Mètriques grans a la part superior perquè **l'estat del dia es vegi en 5 segons**.
- Botó principal **Alta de soci** sempre al mateix lloc, amb drecera de teclat.
- Taula de properes classes amb ocupació i estat textual (no només color).
- Columna d'alertes i tasques per no haver de buscar incidències en altres pantalles.
- Icona d'ajuda `?` a la capçalera i espai reservat per a l'exportació de PDF a la fitxa.

## 2. Fitxa de soci

- Capçalera amb nom, estat de la quota i accions principals (editar, exportar PDF, donar de baixa).
- Dades personals agrupades en dues columnes per reduir l'altura i evitar scroll.
- Quota, pagaments i reserves visibles en una sola pantalla.
- **Exporta PDF** ja reservat com a funcionalitat futura (setmana 21).
- «Donar de baixa» separat de les accions habituals i amb confirmació prèvia.

## 3. Inici del soci (mòbil)

- **Mobile first:** una sola columna, targetes grans i text llegible a 360 px.
- La propera classe reservada apareix la primera, amb estat **Reserva feta** persistent.
- Accions ràpides a 2 × 2 per reservar, veure la rutina, consultar el progrés o el perfil.
- Barra de navegació inferior amb cinc destinacions i etiquetes sempre visibles.
- Botó de micròfon reservat per al **mode entrenament amb veu** (setmanes 31-35).
- Tots els controls tenen una àrea tàctil de 48 × 48 px o més.

## 4. Calendari de reserves (mòbil)

- Selector de setmana i filtres horitzontals per dia, sala i franja horària.
- Cada classe mostra hora, nom, sala, monitor i disponibilitat.
- Tres estats diferenciats amb **text + icona + color**: disponible, ple i reservat.
- Si la classe és plena, el botó de reserva queda desactivat i s'ofereix la llista d'espera.
- Anul·lar una reserva demana confirmació i es pot cancel·lar l'acció.
- Icona d'ajuda `?` a la capçalera.

## 5. Funcionalitats futures reservades

- [x] Exportació PDF a la fitxa de soci.
- [x] Ajuda contextual `?` a totes les pantalles.
- [x] Botó de micròfon al mode entrenament.
- [x] Espai per a la llista d'espera i les notificacions.
- [ ] Mode fosc (es definirà amb els tokens de la setmana 10).

## 6. Validació dels esbossos

- [x] Les 4 pantalles demanades estan dibuixades.
- [x] Les 2 pantalles del soci estan en format vertical (360 × 800).
- [x] Les mides i separacions principals segueixen l'escala de 8 px.
- [x] Els objectius tàctils del mòbil fan com a mínim 48 × 48 px.
- [x] Els estats no depenen només del color.
- [x] Hi ha espai reservat per a les funcionalitats futures.
- [x] La navegació és coherent amb el mapa de `03-mapa-navegacio.png`.
