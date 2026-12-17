# Revisió creuada de la setmana 09

**Data:** 12 de novembre de 2026 · **Revisor:** company de classe · **Durada:** 15 minuts

## 1. Prova de comprensió del briefing

El company va llegir el briefing i va explicar en 30 segons:

> «GymFlow és la plataforma del Club Esportiu Turó. Té una part d'escriptori per a recepció, per gestionar socis, quotes, classes i accessos, i una app mòbil per als socis, per reservar classes, veure la rutina i el progrés. El problema és que ara tot es fa per telèfon i full de càlcul, i hi ha places buides perquè la gent no cancella.»

**Resultat:** correcte. No calgué canviar l'objectiu general.

## 2. Checklist de validació

| Punt a comprovar | Resultat | Observació |
| --- | --- | --- |
| Cada objectiu del briefing es pot mesurar | ✅ | Els quatre objectius tenen número, percentatge o temps. |
| Cada persona té 3 objectius i 3 frustracions concrets | ✅ | Les dues persones en tenen 4 de cada. |
| La persona de soci recull respostes de l'entrevista | ✅ | Recull la incertesa de la reserva, la cancel·lació i l'ús amb una mà. |
| El mapa arriba a «Reservar una classe» sense dubtar | ⚠️ → ✅ | Al primer mapa faltava la pantalla de confirmació; es va afegir. |
| El mapa arriba a «Donar d'alta un soci» sense dubtar | ✅ | Tauler → Socis → Alta de soci. |
| Les pantalles del soci estan en format mòbil | ✅ | Inici i calendari a 360 × 800. |
| Els esbossos reserven espai per a funcionalitats futures | ⚠️ → ✅ | Es va afegir l'exportació PDF a la fitxa i el micròfon a l'inici. |
| El color no és l'únic indicador d'estat | ✅ | Tots els estats porten text i icona. |

## 3. Correccions aplicades

1. **Mapa de navegació:** s'afegiren les pantalles `Detall de classe → Confirmació → Reserva feta` i el retorn des de `Anul·lar reserva`, perquè el company no sabia on acabava el flux de reserva.
2. **Fitxa de soci:** es reservà el botó **Exporta PDF** a la capçalera, tal com demana el briefing com a funcionalitat futura.
3. **Inici del soci:** es va fer més visible l'estat **Reserva feta** i es va reservar el **botó de micròfon** del mode entrenament.
4. **Briefing:** es va concretar el objectiu de recepció amb una mètrica de temps (de 4 a 2 minuts) en lloc d'una frase genèrica.
5. **Accessibilitat:** es va reforçar que «ple», «disponible» i «reservat» sempre portin text i icona, no només color, per cobrir el daltonisme de la persona Jordi.

## 4. Conclusions

El company va marcar tots els punts com a correctes després de les correccions. El flux de reserva i el d'alta de soci es poden explicar sense dubtar i en menys de quatre passos. La setmana 10 es pot començar a partir d'aquests documents.
