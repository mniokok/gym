# Persones de GymFlow

> Les persones són usuaris ficticis construïts a partir de l'entrevista de `00-analisi.md` i del context del Club Esportiu Turó. Serveixen per prendre decisions: davant d'un dubte, preguntem «què en pensaria aquesta persona?».

## Persona 1 · Soci

### Jordi Mas, 46 anys

**Rol:** soci del Club Esportiu Turó des de fa 4 anys.

**Context:** professor d'institut amb horari partit. Reserva les classes des del mòbil Android de 6,1 polzades, sovint al metro o al vespre, amb una sola mà. Té daltonisme vermell-verd (deuteranopia) i, per tant, confon el vermell i el verd dels semàfors i dels indicadors d'estat.

**Objectius**

1. Reservar una classe en menys d'un minut, sense haver de trucar al gimnàs.
2. Saber amb certesa que la reserva ha quedat feta abans de sortir de casa.
3. Anul·lar una reserva en dos passos com a màxim si li canvia el torn.
4. Veure d'un cop d'ull quina és la seva propera classe i què ha de fer aquell dia.

**Frustracions**

1. Els missatges de confirmació desapareixen i no queda cap resum persistent de la reserva.
2. Per anul·lar ha de buscar l'opció dins del perfil i no sempre recorda on és.
3. Els estats de «lliure», «ple» i «reservat» es distingeixen només pel color verd o vermell, que ell no pot diferenciar.
4. Arriba al gimnàs i descobreix que la classe era plena o que la reserva no s'havia registrat.

**Habilitats digitals:** mitjanes. Fa servir apps de missatgeria, banca i transport cada dia, però no li agraden els formularis llargs.

**Necessitats d'accessibilitat**

- **Daltonisme vermell-verd:** necessita text i icones a més del color per entendre l'estat d'una classe.
- Contrast mínim de 4,5:1 en text i de 3:1 en icones i vores.
- Objectius tàctils grans (mínim 48 × 48 px) perquè reserva amb una sola mà i en moviment.
- Confirmacions persistents i missatges que diguin què ha passat i què pot fer a continuació.

**Dispositiu i moment del dia:** mòbil Android, al metro (8:00) i a casa (21:30).

**Cita:** «Si no sé del cert que la reserva ha quedat feta, truco al gimnàs i llavors ja no sé si val la pena.»

---

## Persona 2 · Recepció

### Rosa Martínez, 38 anys

**Rol:** recepcionista i administrativa del Club Esportiu Turó.

**Context:** treballa 8 hores al dia a recepció, amb un ordinador d'escriptori, telèfon i atenció presencial al públic. Comparteix el torn amb una companya i ha de fer front a cues, interrupcions i canvis d'última hora. Té miopia lleu i vista cansada al final del dia; treballa amb ulleres i prefereix textos clars i botons grans.

**Objectius**

1. Donar d'alta un soci en 2 minuts o menys, sense repetir dades que ja té el club.
2. Veure en una sola pantalla l'ocupació del dia, les quotes vençudes i les incidències d'accés.
3. Trobar la fitxa d'un soci en menys de 10 segons, encara que no recordi el cognom exacte.
4. Tancar el torn sabent que no queda cap cobrament ni reserva pendent de revisar.

**Frustracions**

1. Ha de canviar entre el full de càlcul, el programa de quotes i el telèfon per fer una sola gestió.
2. Els formularis d'alta són llargs i perden les dades si hi ha una interrupció.
3. No té una visió clara de quines classes estan plenes i quines tenen places lliures.
4. Els avisos d'error són tècnics («Error 409») i no li diuen què ha de fer.

**Habilitats digitals:** altes. Fa servir fulls de càlcul, programari de gestió i eines de missatgeria amb soltesa.

**Necessitats d'accessibilitat**

- **Vista cansada i miopia lleu:** necessita mides de text llegibles, contrast alt i focus visible per no perdre's amb el teclat.
- Navegació amb teclat i dreceres per a les tasques repetitives (alta, cerca, check-in).
- Missatges d'error clars, amb una acció concreta per resoldre el problema.
- Estats consistents: el mateix botó i el mateix color per a la mateixa acció a totes les pantalles.

**Dispositiu i moment del dia:** ordinador d'escriptori de 1440 px, durant tot el torn (matí o tarda).

**Cita:** «Si per fer una alta he d'obrir tres programes, acabo demanant al soci que torni demà.»

---

## Com s'apliquen a les decisions de disseny

| Decisió | Jordi (Soci) | Rosa (Recepció) |
| --- | --- | --- |
| Barra de navegació | Barra inferior fixa amb 5 destinacions | Menú lateral amb l'opció activa destacada |
| Estat d'una classe | Text + icona + color (no només color) | Taula amb text, color i icona |
| Confirmació | Targeta persistent «Reserva feta» a l'inici | Missatge i registre a la fitxa del soci |
| Cancel·lació | Botó visible a «Les meves reserves», amb confirmació | Acció a la fitxa, amb historial |
| Mida dels controls | Mínim 48 × 48 px, ús amb una mà | Botons grans i focus visible per a teclat |
| Ajuda | Icona `?` a la capçalera | Icona `?` i dreceres de teclat |

Aquestes decisions es traslladen al mapa de navegació i als esbossos de `03-mapa-navegacio.md` i `esbossos/`.
