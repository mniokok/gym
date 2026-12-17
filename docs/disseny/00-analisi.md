# Anàlisi d'una app real i entrevista

**Data:** 12 de novembre de 2026 · **Equip:** treball individual (anàlisi i entrevista en parelles)

## 1. App analitzada

- **Aplicació:** Basic-Fit (app oficial per a Android).
- **Context de l'anàlisi:** flux de consulta i reserva d'una classe dirigida des del mòbil.
- **Dispositiu:** Android, pantalla de 6,1 polzades, usada amb una sola mà.

### 1.1 Dos encerts

| Encert | Per què funciona | Heurística de Nielsen |
| --- | --- | --- |
| **La disponibilitat es mostra abans d'entrar al detall:** el calendari indica les places que queden i el botó de reserva queda desactivat quan la classe és plena. | L'usuari sap si pot reservar sense fer clics innecessaris i no arriba a un error evitable. | Prevenció d'errors (5) i reconèixer abans que recordar (6). |
| **La reserva es fa en pocs passos:** des de la pantalla d'inici es pot arribar a una classe i confirmar-la en tres tocaments. | Redueix el temps i l'esforç de la tasca principal, especialment en mobilitat. | Flexibilitat i eficiència d'ús (7). |

### 1.2 Dos problemes

| Problema | Efecte sobre l'usuari | Heurística incomplerta |
| --- | --- | --- |
| **La confirmació de la reserva apareix com un missatge temporal que desapareix i no queda un resum persistent a la pantalla d'inici.** | L'usuari dubta si la reserva s'ha completat i pot tornar a intentar-la o trucar al gimnàs. | Visibilitat de l'estat del sistema (1). |
| **Per anul·lar una reserva cal entrar al perfil, obrir «Les meves reserves» i buscar una acció dins d'un menú secundari; no hi ha desfer immediat.** | La cancel·lació és lenta i es fa difícil de recordar, sobretot si es reserva des del transport públic. | Control i llibertat de l'usuari (3) i reconèixer abans que recordar (6). |

**Conclusió de l'anàlisi:** GymFlow ha de fer visible l'estat de la reserva de manera persistent, ha de permetre anul·lar en un màxim de dos passos i ha de mostrar la disponibilitat abans de demanar cap confirmació.

## 2. Entrevista a un company

**Persona entrevistada:** company de classe (perfil de soci habitual d'un gimnàs de barri).
**Durada:** 5 minuts · **Format:** entrevista presencial amb notes.

### Pregunta 1. Com reserves (o reservaries) una classe o una pista?

> «Normalment ho faig des del mòbil. Obro l'app, miro el calendari de la setmana i busco una classe que encaixi amb l'horari. Primer miro si queden places; si la classe està plena, miro una altra hora o truco al gimnàs. Quan trobo lloc, reservo i intento confirmar que ha quedat bé.»

### Pregunta 2. Què et fa perdre temps o t'empipa quan ho fas?

> «El que més m'empipa és no saber si la reserva ha quedat feta. De vegades surt un missatge molt ràpid i després no el trobo enlloc. També em costa cancel·lar: ho he de buscar al perfil i no sempre recordo on és. I si la classe és plena quan arribo, encara és pitjor.»

### Pregunta 3. Amb quin dispositiu i en quin moment del dia ho fas?

> «Amb el mòbil Android, sobretot al metro o al vespre, quan sóc a casa. De vegades ho faig amb una sola mà i amb presses.»

### 2.1 Síntesi de la investigació

- La tasca principal és **reservar en menys d'un minut**, sovint amb una sola mà i amb poca atenció.
- La **confirmació persistent** és tan important com la reserva: l'usuari necessita saber que l'acció ha funcionat.
- **Anul·lar** ha de ser fàcil i reversible; ara mateix és l'acció que genera més fricció.
- La disponibilitat i l'estat de la classe s'han de veure **abans** de demanar la confirmació.
- L'experiència mòbil ha de preveure **text i icones**, no només colors, perquè hi ha usuaris amb daltonisme.

Aquestes conclusions alimenten directament les persones de `02-personas.md` i els requisits funcionals de `01-briefing.md`.
