# Briefing de GymFlow

## Client

Club Esportiu Turó, gimnàs de barri amb 1.200 socis, 3 sales i 40 classes dirigides setmanals.

## Problema actual

Les reserves es fan per telèfon i en un full de càlcul. Hi ha classes plenes amb gent que no es presenta. A recepció, les altes i els canvis de quota es fan manualment i el personal no té una visió única de l'ocupació del dia. Els socis no saben amb certesa si la seva reserva ha quedat registrada i han de trucar per anul·lar.

## Objectius del producte

1. **Reduir un 30% les places buides per no-presentació** en les classes dirigides durant els tres primers mesos, amb recordatoris i una cancel·lació fàcil.
2. **Fer que el 80% de les reserves dels socis es facin sense trucar ni passar per recepció**, en menys de 60 segons per reserva.
3. **Reduir un 50% el temps mitjà d'alta d'un soci i de check-in a recepció**, passant de 4 minuts a 2 minuts o menys.
4. **Assolir una puntuació SUS igual o superior a 75** en la prova d'usabilitat del prototip amb almenys 5 usuaris.

## Públic objectiu

- **GymFlow Recepció:** personal de recepció i administració del club (2-3 persones per torn). Perfil amb habilitats digitals mitjanes-altes, ús intensiu durant 8 hores, sovint amb diverses tasques simultànies i interrupcions.
- **GymFlow Soci:** socis del club d'entre 16 i 75 anys, amb habilitats digitals diverses. La majoria reservaran des del mòbil, en moviment, amb una sola mà. Cal preveure persones amb daltonisme, baixa visió, limitacions motrius temporals o permanents i connexions lentes.

## Requisits funcionals

### Recepció (4 requisits)

1. **Inici de sessió i rols:** accés amb usuari i contrasenya, amb permisos diferenciats per a recepció, administració i direcció.
2. **Gestió de socis:** llistar, cercar, crear, editar i donar de baixa socis; consultar fitxa, quotes, pagaments i historial d'assistència.
3. **Calendari i ocupació:** veure les classes per dia, sala i monitor; consultar places ocupades, llista d'espera i estat de cada classe.
4. **Control d'accés i configuració:** registrar entrades i sortides, detectar quotes vençudes o accessos denegats i configurar sales, horaris i tipus de quota.

### Soci (4 requisits)

1. **Accés i perfil:** inici de sessió, consulta i edició de dades personals, preferències de notificació i gestió de la privacitat.
2. **Reserves:** consultar el calendari, veure disponibilitat, reservar, entrar a la llista d'espera i anul·lar una reserva amb confirmació prèvia.
3. **La meva rutina:** consultar la rutina del dia, els exercicis assignats i l'historial de classes assistides.
4. **Progrés:** veure assistència, ratxa setmanal, minuts d'activitat i evolució personal, amb dades exportables en el futur.

## Restriccions

- Accessibilitat **WCAG 2.2 nivell AA** des del primer disseny.
- Funcionament en mòbil i escriptori; disseny **mobile first** per a l'app del soci.
- Idioma **català**, amb previsió per al castellà i l'anglès.
- Navegació amb teclat, focus visible i objectius tàctils d'almenys 24 × 24 px (recomanat 48 × 48 px).
- El color no pot ser l'únic indicador d'estat: sempre acompanyat de text o icona.
- Protecció de dades personals d'acord amb el RGPD i la LOPDGDD.
- El prototip de la setmana 11 s'ha de poder recórrer en mode Present.

## Funcionalitats futures

- Exportar informes i fitxes de soci en PDF.
- Ajuda contextual amb una icona `?` a cada pantalla.
- Mode entrenament amb ordres de veu, comptador de repeticions per càmera i exercicis en 3D/realitat augmentada.
- Llista d'espera amb notificació automàtica quan s'allibera una plaça.
- Mode fosc amb els mateixos rols de color.

## Criteris d'èxit

- El company pot explicar què és GymFlow i per a qui és en 30 segons llegint aquest briefing.
- Cada objectiu del producte té una mètrica i un termini.
- Les dues interfícies tenen requisits diferenciats i traçables.
- La persona de soci recull com a mínim una necessitat d'accessibilitat real i les respostes de l'entrevista.
