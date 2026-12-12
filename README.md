# Pencil Prix

(Werktitel was Ruitjesrace.)

Een racespel op ruitjespapier, gebaseerd op het klassieke spel dat je met pen en papier speelt.
Alles zit in één bestand: `index.html`. Open het in een browser (ook op iPhone of iPad) en je kunt spelen.

## Spelvormen
- **Tegen de computer**: jij tegen 1 tot 5 computerauto's (makkelijk, normaal, moeilijk).
- **Samen op dit apparaat**: 1 tot 6 spelers om de beurt op één telefoon of tablet.

## Spelregels
- Je hebt 6 versnellingen.
- De versnelling bepaalt hoeveel hokjes je per beurt mag opschuiven.
- Je mag per beurt maximaal 1 versnelling omhoog of 2 omlaag.
- Je kunt niet tegelijk sturen en versnellen of remmen.
- Bij sturen mag je maximaal 1 hokje afwijken van je huidige koers.
- Raak je de rand van het parcours of een andere speler, dan crash je: je slaat een beurt over en begint daarna op snelheid 0.
- De volgorde van auto's plaatsen wordt willekeurig bepaald.
- De startspeler is degene die als laatste zijn auto plaatst.
- Wie na één rondje met de minste beurten over de finish komt, wint. Score `33:00` = beurten:crashes; bij gelijk aantal beurten wint wie de minste crashes heeft.

## Spelvormen (v13)
- **Losse race**: kies een baan, daarna de deelnemers (spelers en computers, max. 6).
- **Campagne**: 30 missies alleen tegen de computer (`www/missions.js`), oplopend van ~5 tot ~60 zetten, met open banen (start ≠ finish), banen met meerdere rondjes, thema's (weiland, woestijn, sneeuw, stad), kombochten en ijs. Missie gehaald als je eerste wordt.

## Extra's
- Rode pijl bij de start toont de rijrichting; rij je de verkeerde kant op, dan krijg je een melding.
- Geluid (zelf opgewekt, geen bestanden) en trillen op iPhone; aan/uit met 🔊.
- Persoonlijk baanrecord per vaste baan (alleen op het eigen toestel). Races met "zet terug" tellen niet mee.
- "Zet terug" (↶) alleen tegen de computer.
- Alleen een tik op een rondje telt als zet.

## Opbouw van de code
In `index.html` staan twee delen:
- **Spelmotor** (`options`, `applyMove`, `placeCar`, `aiMove`): de regels, los van het scherm. Die kan later ook op een server draaien voor online spelen.
- **Scherm en bediening**: tekenen op het ruitjespapier, zoomen, animaties en menu's.


## Mapstructuur (v10)
- `www/` — het spel (index.html, i18n.js met NL/EN/DE/FR/ES, lettertypes, iconen). Open `www/index.html` in een browser om te spelen.
- `assets/` — bronbeelden voor app-icoon en opstartscherm.
- `capacitor.config.json`, `package.json` — verpakking als iOS-app met Capacitor.
- `docs/` — privacybeleid en supportpagina (voor GitHub Pages).
- `APPSTORE.md` — stappenplan naar de App Store en advies voor online spelen.
- `android/` en `ANDROID.md` — Android-app voor Google Play (gebouwd door GitHub Actions, `.github/workflows/android.yml`).

Taal volgt het apparaat; testen kan met `#lang-en` (of de, fr, es, nl) achter de URL.

## Versies

Het huidige versienummer staat in `VERSION` en onderaan in het menu van het spel.
Bij elke nieuwe build verhoog je het op vier plekken, steeds naar hetzelfde nummer:

- `VERSION`
- `www/index.html` (`const VERSION`)
- `ios-playgrounds/PencilPrix.swiftpm/Package.swift`: zet `displayVersion` op het versienummer en verhoog `bundleVersion` met 1
- `package.json`

Voor Android zet je `versionName` op hetzelfde nummer en verhoog je `versionCode` met 1.

| Versie | Wat |
|---|---|
| 0.1.6 | Botsing precies op de vector, auto een half hokje breed, beeld blijft staan bij zetten van de computer |
| 0.1.7 | "Campagne" heet in het Nederlands nu "Campaign" |
| 0.1.8 | Protest bij de stewards tegen pestgedrag (losse race, en in de campaign vanaf missie 11) |
| 0.1.9 | Plaatje bij een toegewezen protest: rood = de foul, groen = de betere zet (wegtikken) |
