# Mapa de navegació de GymFlow

![Mapa de navegació de GymFlow Recepció i GymFlow Soci](03-mapa-navegacio.png)

> Font editable: [`03-mapa-navegacio.dot`](03-mapa-navegacio.dot). Generat amb Graphviz i exportat a PNG.

## 1. Criteris de disseny

- **Recepció** és una eina de gestió: el menú lateral fix dona accés permanent a les cinc àrees de treball i el Tauler concentra l'estat del dia.
- **Soci** és una app transaccional: la barra inferior té cinc destinacions màxim, sempre visibles, i la tasca principal (reservar) queda a un o dos passos de l'inici.
- Les tasques freqüents (**★**) no queden mai a més de **3-4 passos** de l'inici.
- La **confirmació de reserva** i l'**anul·lació** tenen pantalles pròpies per fer visible l'estat i evitar errors.
- Totes les pantalles comparteixen la mateixa capçalera amb **ajuda `?`** i mantenen el **focus visible** per a navegació amb teclat.

## 2. Recorreguts que ha de poder fer el company en la revisió creuada

### Recepció: donar d'alta un soci

```text
Inici de sessió → Tauler → Socis (llista) → Alta de soci → Desa la fitxa
```

Temps objectiu: **menys de 2 minuts**. El formulari és guiat, conserva les dades si hi ha una interrupció i valida els camps obligatoris abans de desar.

### Recepció: consultar l'ocupació d'una classe

```text
Tauler → Classes (calendari) → Detall de classe
```

El Tauler ja mostra les classes d'avui i les alertes; el calendari serveix per canviar de dia o de sala.

### Soci: reservar una classe

```text
Inici → Reserves → Calendari → Detall de classe → Confirmació → Reserva feta
```

Temps objectiu: **menys de 60 segons**. La disponibilitat es mostra abans d'obrir el detall i el botó de reserva queda desactivat si la classe és plena.

### Soci: anul·lar una reserva

```text
Inici → Reserves → Les meves reserves → Anul·lar reserva → Confirmació → Estat actualitzat
```

La confirmació indica la classe, el dia i l'hora, i l'usuari pot tornar enrere sense perdre res.

## 3. Decisions d'accessibilitat aplicades al mapa

- **No hi ha cap pantalla sense sortida:** totes tenen barra de navegació, capçalera o botó de retorn.
- **El color no és l'únic indicador:** els estats «places lliures», «ple» i «reservada» sempre porten text i icona.
- **Objectius tàctils:** la barra inferior del soci reserva 72 px d'ample per destinació i com a mínim 48 px d'alt.
- **Ordre lògic de lectura:** les pantalles es poden recórrer amb `Tab` en el mateix ordre en què es llegeixen visualment.
- **Ajuda contextual:** la icona `?` és a totes les capçaleres i obrirà l'ajuda de la pantalla corresponent (setmana 21).

## 4. Validació amb el company

Checklist que es va comprovar en la revisió creuada:

- [x] El company arriba a **Reservar una classe** sense dubtar i en menys de 4 passos.
- [x] El company arriba a **Donar d'alta un soci** sense dubtar i en menys de 4 passos.
- [x] Les tasques freqüents estan marcades amb **★**.
- [x] Les dues interfícies tenen una navegació consistent a totes les pantalles.
- [x] Els noms de les pantalles coincideixen amb els del briefing i les persones.
