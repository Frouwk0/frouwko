# Ruitjesrace in de App Store — stappenplan

## Route A (zonder Mac): Swift Playgrounds op iPad
1. Installeer **Swift Playgrounds** (App Store) en log in met je developer-Apple-ID.
2. Download `Ruitjesrace.swiftpm.zip`, open in Bestanden, tik erop om uit te pakken, tik op `Ruitjesrace.swiftpm`.
3. Druk op ▶ om te testen.
4. App-instellingen (tandwiel): controleer naam, icoon, Bundle ID `com.frouwko.ruitjesrace`, kies je Team.
5. *App Store Connect → Upload*. Daarna verder bij "Indienen" hieronder.

In deze repo is `ios-playgrounds/Ruitjesrace.swiftpm/www` een verwijzing naar `www/`; bij het zippen wordt de echte map meegenomen.

## Route B: met een Mac (Capacitor)

Het spel is één webpagina (`www/`). Met **Capacitor** wordt die verpakt als echte iPhone/iPad-app. Alles werkt offline; er wordt geen data verzameld.

## Wat je nodig hebt
1. **Apple Developer Program** — €99 per jaar (developer.apple.com/programs). Op eigen naam of als bedrijf (bedrijf vereist een D-U-N-S-nummer).
2. **Een Mac** met **Xcode** (gratis in de Mac App Store).
3. **Node.js** (nodejs.org, LTS-versie).

## Eenmalig: app-project maken
In Terminal, in deze map:
```
npm install
npx cap add ios
npm run assets        # maakt alle icoon- en splashformaten uit assets/
npm run ios           # opent het project in Xcode
```
In Xcode: kies bij *Signing & Capabilities* je team (je Apple-account). Zet *Bundle Identifier* op `com.frouwko.ruitjesrace` (staat al in `capacitor.config.json`; mag je wijzigen, maar daarna nooit meer).

## Testen
- Sluit je iPhone aan, kies hem bovenin Xcode en druk op ▶.
- Of: *Product → Archive → Distribute → TestFlight* en nodig vrienden uit via de TestFlight-app.

## Indienen
1. Maak in **App Store Connect** een nieuwe app (zelfde Bundle ID).
2. Vul in: naam, ondertitel, beschrijving (NL + EN), categorie *Games → Racing / Board*, leeftijd 4+.
3. **Privacy**: "Data Not Collected".
4. Screenshots: 6,9" iPhone en 13" iPad (maak ze in de simulator).
5. Archive in Xcode → upload → kies de build → *Submit for Review*. Review duurt meestal 1–3 dagen.

## Na een wijziging in het spel
Pas `www/` aan, dan `npm run ios`, ophogen van versienummer in Xcode, opnieuw Archive.

## Later: online spelen (advies)
Gebruik **Game Center turn-based matches** (GameKit):
- Inloggen gaat automatisch via het Apple-account van de iPhone; geen eigen accounts, wachtwoorden of server nodig.
- Apple regelt uitnodigen, beurtwissel en pushmeldingen ("jij bent aan de beurt").
- Past perfect bij een beurtenspel: de spelstatus (`state`) wordt na elke zet doorgegeven.
- Nadeel: alleen Apple-apparaten. Voor Android later Google Play Games, of dan pas een eigen server (bijv. Firebase).
- Eigen accounts laten maken is af te raden: meer werk, privacyverplichtingen (AVG), wachtwoord-resets, en Apple eist dan ook "Sign in with Apple" en een optie om je account te verwijderen.

De spelregels (engine) zijn al los van de weergave opgebouwd, zodat een online-laag er later tussen kan.
