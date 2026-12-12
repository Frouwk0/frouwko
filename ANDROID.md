# Pencil Prix op Google Play — stappenplan

De Android-app is een kleine schil (`android/`) om hetzelfde spel als op iPhone (`www/`).
Offline, geen internet-toestemming, trillen via Android zelf, geluid via de webweergave,
en het spel blijft binnen de veilige zone (statusbalk, navigatiebalk, camera-uitsparing).
Package name: **`com.frouwko.pencilprix`** (na de eerste upload nooit meer te wijzigen).

Bouwen gebeurt in de cloud met GitHub Actions. Je hebt geen Android Studio nodig.

## 1. Google Play-ontwikkelaarsaccount (persoonlijk)
1. Ga naar **play.google.com/console/signup** en log in met het Google-account dat je wilt gebruiken.
2. Kies **"Voor mezelf"** (persoonlijk account).
3. Betaal eenmalig **$25**.
4. Rond de **identiteitsverificatie** af (identiteitsbewijs, adres, telefoonnummer). Dit duurt soms een paar dagen.
5. Bevestig dat je een Android-apparaat hebt (via de Play Console-app op een Android-telefoon). Heb je er geen, leen er dan één.

## 2. Upload-sleutel in GitHub zetten (eenmalig)
De sleutel is al voor je gemaakt en staat in de projectbestanden onder
`racespel/android/GEHEIM-upload-sleutel/` (niet in deze openbare repo).
1. Open `LEESMIJ-geheimen.txt` in die map.
2. GitHub → deze repo → **Settings → Secrets and variables → Actions → New repository secret**.
3. Maak de vier geheimen aan precies zoals in `LEESMIJ-geheimen.txt` staat.
4. Bewaar de map ook buiten de projectbestanden (wachtwoordmanager of USB-stick).

Raak je de sleutel kwijt: geen ramp. Google Play beheert de echte app-sleutel ("Play App Signing");
een nieuwe upload-sleutel vraag je aan in de Play Console.

## 3. App bouwen
1. GitHub → **Actions → Android → Run workflow**.
2. Na ±5 minuten: open de run, onderaan bij **Artifacts** download je de zip.
3. Daarin: `.aab` (voor Google Play) en `.apk` (direct op een Android-telefoon te installeren om te testen).

De versie komt uit het bestand `VERSION` (zelfde nummer als op iPhone en web, bijv. `0.1.6`).
Google Play accepteert elke versie maar één keer: hoog `VERSION` op voor je een nieuwe build uploadt.

## 4. App aanmaken in de Play Console
1. **App maken**: naam *Pencil Prix*, taal Nederlands, type *Game*, gratis.
2. **Store-vermelding**: korte en volledige beschrijving (NL + EN, zelfde tekst als App Store),
   app-icoon 512×512 en feature graphic 1024×500 (staan in `racespel/android/` in de projectbestanden),
   minimaal 2 telefoon-screenshots.
3. **App-inhoud** invullen: privacybeleid `https://frouwk0.github.io/frouwko/privacy.html`,
   geen advertenties, gegevensveiligheid: *geen gegevens verzameld of gedeeld*,
   doelgroep (bijv. 13+, of ook jonger als je dat wilt; dan gelden extra Families-regels),
   leeftijdsclassificatie-vragenlijst (alles "nee").

## 5. Verplichte gesloten test (14 dagen, 12 testers)
Nieuwe persoonlijke accounts mogen pas live na een gesloten test met **minstens 12 testers
die 14 dagen achter elkaar ingeschreven blijven**.
1. **Testen → Gesloten testen → Track maken**, testers toevoegen als e-maillijst (Gmail-adressen).
   Neem er 15–20 voor de zekerheid; iemand die zich uitschrijft telt niet meer mee.
2. Upload het `.aab`, sla op en stuur de release ter beoordeling.
3. Na goedkeuring: deel de **aanmeldlink** met je testers. Ze moeten op die link "Word tester" kiezen en de app installeren.
4. Vraag ze de app echt te spelen. Zet tussendoor gerust een update (nieuwe build) neer; dat helpt.
5. Na 14 dagen: **Dashboard → Productietoegang aanvragen**, vragen over de test beantwoorden. Google beslist meestal binnen ±7 dagen.

## 6. Lancering
Na productietoegang: **Productie → Nieuwe release** met (dezelfde of nieuwere) `.aab`, uitrol naar alle landen.
Gelijk met de App Store lanceren? Gebruik **Beheerde publicatie** (Publicatieoverzicht), dan gaat de app pas live als jij op de knop drukt.

**Planning:** account + verificatie (±1 week) → gesloten test (14 dagen) → productietoegang (±1 week)
→ review (1–3 dagen). Reken op **ongeveer 4–5 weken**; begin dus nu.

## Na een wijziging in het spel
Pas `www/` aan en merge naar `main`; de Android-build draait dan vanzelf. Upload de nieuwe `.aab` in de Play Console.
