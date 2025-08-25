# Fun Facts about Animals 🐾
En applikation som visar roliga fakta om olika djur baserad på mockad data. Applikationen visar även djurets aktuella aktivitet beroende på tid på dagen (morgon, eftermiddag och kväll). 

## Projektstruktur
Applikationen är byggd med react och är uppdelad i tre huvudkomponenter:
- **Card**: Visar ett enskilt djurs titel, kort beskrivning och en knapp "Read More". Klickar man på knappen expanderar kortet och visar Fun Facts samt djurets aktuella aktivitet.
- **CardList**: Renderar en lista av Card-komponenter
- **getAnimalActivity**: En utility-funktion som returnerar djurets aktivitet baserat på aktuell tid på dagen.

Varje komponent har sina egna testfiler, skrivna med hjälp av **Vitest**, för att verifiera att både UI och funktionalitet fungerar och renderas korrekt. 

All data om djuren är mockad i en separat fil `data.ts`.

## Installation
1. Klona repot: ``bash
git clone <repo-url>

2. Kör `npm install` för att installera alla paket.

## Utveckling

Kör `npm run dev` för att starta utvecklingsservern.

## Testning

Kör `npm test` för att köra testerna. Kan köras utan att utvecklingsservern är igång.

## Coverage

Kör `npm run coverage` för att se hur stor del av kodbasen som testerna täcker.

Observera att det nu finns en mapp [coverage](./coverage) med en massa filer (en hemsida). Du kan starta [index.html](./coverage/index.html) filen med live server för att öppna hemsidan. Där ser du mer detaljer om vad dina tester faktiskt testar och inte.
