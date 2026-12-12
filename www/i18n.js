/* Pencil Prix: alle teksten per taal. De taal volgt automatisch het apparaat; onbekende talen worden Engels. */
(function(){
const L = {};

L.nl = {
  lead:'Racen op ruitjespapier.', resume:'Verder met de huidige race',
  modeAI:'Tegen de computer', modeAIsub:"Jij tegen 1 tot 5 computerauto's",
  modeLocal:'Samen op dit apparaat', modeLocalSub:'Om de beurt op één telefoon of tablet',
  modeOnline:'Online spelen', soon:'Binnenkort',
  track:'Parcours', players:'Spelers', aiLevel:'Niveau computer', start:'Start de race',
  rules:'Spelregels', rulesBtn:'Regels', menu:'Menu', back:'Terug', all:'Alles', zoomIn:'Inzoomen', zoomOut:'Uitzoomen',
  r:['Je hebt 6 versnellingen.','De versnelling bepaalt hoeveel hokjes je per beurt mag opschuiven.','Je mag per beurt maximaal 1 versnelling omhoog of 2 omlaag.','Je kunt niet tegelijk sturen en versnellen of remmen.','Bij sturen mag je maximaal 1 hokje afwijken van je huidige koers.','Raak je de rand van het parcours of een andere speler, dan crash je: je slaat een beurt over en begint daarna op snelheid 0.',"De volgorde van auto's plaatsen wordt willekeurig bepaald.",'De startspeler is degene die als laatste zijn auto plaatst.','Wie na één rondje met de minste beurten over de finish komt, wint. Score 33:00 = beurten:crashes. Bij gelijke beurten wint wie het minst crasht.'],
  legend:'Waar je heen kunt, zie je als markeerstift-rondjes: in de kleur van je auto = zelfde snelheid, groen = gas, oranje = 1 remmen, rood-oranje = 2 remmen. Tik erop en je rijdt.',
  howTitle:'Zo werkt het', howLead:'Gestippeld grijs is je vorige beurt. Het lichte stippellijntje is je huidige koers: zo ga je verder als je niets verandert.',
  diag:[['Versnellen','Goed: vorige beurt 2 hokjes, nu 3 (1 omhoog).','Fout: van 2 naar 4 hokjes. Meer dan 1 omhoog mag niet.'],['Remmen','Goed: van 4 naar 2 hokjes (2 omlaag).','Fout: van 4 naar 1 hokje. Meer dan 2 omlaag mag niet.'],['Sturen','Goed: zelfde snelheid (3), 1 hokje naast je koers.','Fout: 2 hokjes naast je koers.'],['Sturen en gas tegelijk','Goed: alleen gas (4), rechtdoor op je koers.','Fout: gas (4) én 1 hokje opzij tegelijk.'],['De rand raken','Goed: 1 hokje opzij en je blijft binnen de rand.','Fout: de zet mag, maar gaat over de rand. Je crasht, slaat een beurt over en start op 0.']],
  finish:'Finish!', newRace:'Nieuwe race', lookBoard:'Bekijk het bord',
  rollTitle:'Wie mag eerst?', rollLead:'De dobbelsteen is gegooid. De hoogste worp zet als eerste zijn auto neer. Wie als laatste zijn auto neerzet, mag als eerste rijden.', placeCars:"Auto's neerzetten",
  placeFirst:'Zet als eerste neer', placeLast:'Zet als laatste neer en rijdt als eerste', placeNth:'Zet als {n}e neer',
  speed:'Snelheid {n}', lap:'Rondje {n}%', raceOver:'Race voorbij', allIn:'Iedereen is binnen.',
  hintPlaceLast:'Zet je auto achter de start/finish. Jij mag straks als eerste rijden.', hintPlace:'Tik een gekleurd vakje achter de start/finish om je auto neer te zetten.',
  tracks:['Krabbel','Slinger','Verrassing'], practice:'1 (oefenen)', computers:n => n === 1 ? '1 computer' : n + ' computers',
  player:'Speler {n}', levels:['Makkelijk','Normaal','Moeilijk'], aiTag:'(computer)', nameLabel:'Naam speler {n}',
  noteFinish:'{a} is over de finish! ({s})', noteCrashCar:'{a} crasht tegen {b} en slaat een beurt over.', noteCrashOut:'{a} crasht uit de baan en slaat een beurt over.', noteSkip:'{a} slaat deze beurt over.',
  foulBad:'Foul', foulGood:'Beter', protest:'Protest', protestWho:'Protest tegen wie?', cancel:'Annuleer', protestOk:'Protest toegewezen: {b} slaat een beurt over.', protestNo:'Protest afgekeurd.', wrongWay:'Verkeerde kant op! Rij in de richting van de pijl bij de start.', undo:'Zet terug', addAI:'Computers erbij', none:'Geen', yourTurn:'{a}, jij bent!', saveTrack:'Bewaar deze baan', trackSaved:'Baan bewaard! Je vindt hem in het menu.', myTrack:'Eigen baan {n}', delTrack:'Verwijder baan', delConfirm:'Wissen?', newEveryTime:'Elke keer nieuw', tooMany:'Je kunt maximaal {n} banen bewaren. Wis eerst een baan in het menu.', modeSingle:'Losse race', modeSingleSub:'Kies een baan, spelers en computers', modeCamp:'Campaign', modeCampSub:'Missies alleen tegen de computer, steeds moeilijker', chooseTrack:'Kies een baan', participants:'Deelnemers', addPlayer:'+ Speler', addBot:'+ Computer', remove:'Verwijder', noteHeavy:'Heavy crash! {a} vliegt in de zesde versnelling uit de baan en slaat 2 beurten over.', lapsN:'{n} rondjes', lapOf:'Rondje {a}/{b}', dist:'Afstand {n}%', noteSpin:'{a} spint op het ijs en slaat een beurt over.', opt_stay:'', opt_go:'+1', opt_keep:'=', opt_left:'L', opt_right:'R', opt_up:'+1', opt_down:'−1', opt_down2:'−2', tutBox:'+1  gas: 1 hokje sneller\n=  zelfde snelheid, rechtdoor\nL / R  zelfde snelheid, 1 hokje opzij\n−1 / −2  remmen', tutStart:'Tik een rondje om weg te rijden. Je mag alleen vooruit.', tutHint:'Groen = gas (1 sneller). Oranje = remmen. Jouw kleur = zelfde snelheid: rechtdoor of 1 hokje opzij.', stickIce:'IJS!\nNiet sturen, gas geven of remmen,\nanders spin je.', stickBank:'KOMBOCHT\nJe schuift vanzelf 1 hokje\nnaar de binnenkant.', missionN:'Missie {n}', beFirst:'Word eerste!', missionWon:'Missie gehaald!', missionLost:'Net niet. Word eerste om verder te gaan.', nextMission:'Volgende missie', retry:'Opnieuw', toCampaign:'Naar Campaign', you:'Jij', chMeadow:'Weiland', chDesert:'Woestijn', chSnow:'Sneeuw', chCity:'Stad', soundOn:'Geluid aan', soundOff:'Geluid uit', record:'Record {s} · {a}', noRecord:'Nog geen record', newRecord:'Nieuw baanrecord!', recordHolder:'Baanrecord: {s} van {a}',
  about:'Over dit spel', aboutText:['Ik hoop dat je plezier beleeft aan dit spelletje.','Het is bedoeld om samen te spelen. Daag je vrienden uit, en pak ook eens een ruitjesschrift om je meest spannende parcours te tekenen.'],
  names:['Emma','Sem','Noor','Daan','Lisa','Finn','Julia','Luuk','Saar','Milan','Tess','Bram','Fleur','Jesse','Zoë','Thijs'],
  doodles:['mama bellen!','gymspullen mee','huiswerk Frans!!','toets donderdag','saaaaai…','om 4 uur bij Noor'],
  topics:[
    ['Wiskunde B · H3','Stelling van Pythagoras','a² + b² = c²','tri','3² + 4² = 9 + 16 = 25 → c = 5','afstand AB = √((Δx)² + (Δy)²)','5² + 12² = 13²'],
    ['Wiskunde B · H6','Goniometrie','sin α = o / s','soh','cos α = a / s','tan α = o / a','sin² α + cos² α = 1','sin 30° = ½'],
    ['Wiskunde B · H2','Kwadratische vergelijkingen','ax² + bx + c = 0','D = b² − 4ac','x = (−b ± √D) / 2a','x² − 5x + 6 = 0 → x = 2 ∨ x = 3','D < 0 → geen oplossing','graph'],
    ['Wiskunde B · H1','Kwadraten en merkwaardige producten','(a + b)² = a² + 2ab + b²','square','(a − b)² = a² − 2ab + b²','(a + b)(a − b) = a² − b²','13² = (10 + 3)² = 169'],
    ['Wiskunde B · H8','Cirkels','(x − a)² + (y − b)² = r²','circle','omtrek = 2πr','oppervlakte = πr²','r = 3 → opp ≈ 28,3'],
    ['Wiskunde B · H5','Machten en wortels','a² · a³ = a⁵','(a²)³ = a⁶','√81 = 9 en ∛8 = 2','2¹⁰ = 1024','√2 ≈ 1,414'],
    ['Wiskunde A · H4','Lineaire verbanden','y = ax + b','graph','a = Δy / Δx (richtingscoëfficiënt)','b = snijpunt met de y-as','y = ½x + 1'],
    ['Wiskunde A · H7','Procenten en exponentiële groei','N = b · gᵗ','g = 1 + p/100','+20% per jaar → g = 1,2','graph','1,03¹⁰ ≈ 1,34 (34% groei)'],
    ['Wiskunde C · H3','Kansrekening','P(6) = 1/6','dice','P(twee keer 6) = 1/36','P(minstens één 6 in 2 worpen) = 11/36','6 spelers: 6! = 720 volgordes'],
    ['Wiskunde D · H1','Vectoren','v = (3, −1)','vector','|v| = √(3² + 1²) = √10','u + v = (u₁ + v₁, u₂ + v₂)','u · v = u₁v₁ + u₂v₂'],
    ['Natuurkunde · H2','Beweging','v = s / t','a = Δv / Δt','s = ½ · a · t²','graph','0 → 100 km/u in 4 s: a ≈ 6,9 m/s²','72 km/u ÷ 3,6 = 20 m/s'],
    ['Natuurkunde · H4','Kracht en energie','F = m · a','Ek = ½ · m · v²','Fz = m · g (g = 9,81 m/s²)','graph','2× zo snel → 4× zoveel Ek']
  ],
  fig:{a:'a', b:'b', c:'c', o:'o', s:'s', adj:'a'}
};

L.en = {
  lead:'Racing on graph paper.', resume:'Continue current race',
  modeAI:'Play the computer', modeAIsub:'You against 1 to 5 computer cars',
  modeLocal:'Play together on this device', modeLocalSub:'Take turns on one phone or tablet',
  modeOnline:'Play online', soon:'Coming soon',
  track:'Track', players:'Players', aiLevel:'Computer level', start:'Start the race',
  rules:'Rules', rulesBtn:'Rules', menu:'Menu', back:'Back', all:'Fit', zoomIn:'Zoom in', zoomOut:'Zoom out',
  r:['You have 6 gears.','Your gear is the number of squares you move each turn.','Each turn you may shift up at most 1 gear, or down at most 2.','You cannot steer and speed up or brake in the same turn.','When steering, you may move at most 1 square away from your current course.','If you hit the edge of the track or another player, you crash: you miss a turn and then start again at speed 0.','The order for placing cars is decided at random.','The player who places their car last starts the race.','Whoever crosses the finish after one lap in the fewest turns wins. Score 33:00 = turns:crashes. With equal turns, the fewest crashes wins.'],
  legend:'Where you can go is shown with highlighter circles: your car colour = same speed, green = accelerate, orange = brake 1, red-orange = brake 2. Tap one to drive.',
  howTitle:'How it works', howLead:'Dotted grey is your previous turn. The light dotted line is your current course: where you go if you change nothing.',
  diag:[['Speeding up','Right: 2 squares last turn, now 3 (1 up).','Wrong: from 2 to 4 squares. More than 1 up is not allowed.'],['Braking','Right: from 4 to 2 squares (2 down).','Wrong: from 4 to 1 square. More than 2 down is not allowed.'],['Steering','Right: same speed (3), 1 square off your course.','Wrong: 2 squares off your course.'],['Steering and speeding up','Right: only speeding up (4), straight on your course.','Wrong: speeding up (4) and moving 1 square sideways.'],['Hitting the edge','Right: 1 square sideways and you stay inside the edge.','Wrong: the move is allowed but crosses the edge. You crash, miss a turn and restart at 0.']],
  finish:'Finish!', newRace:'New race', lookBoard:'View the board',
  rollTitle:'Who goes first?', rollLead:'The dice have been rolled. The highest roll places their car first. Whoever places their car last gets to drive first.', placeCars:'Place the cars',
  placeFirst:'Places first', placeLast:'Places last and drives first', placeNth:'Places {n}th',
  speed:'Speed {n}', lap:'Lap {n}%', raceOver:'Race over', allIn:'Everyone has finished.',
  hintPlaceLast:'Place your car behind the start/finish. You will drive first.', hintPlace:'Tap a coloured square behind the start/finish to place your car.',
  tracks:['Scribble','Wiggle','Surprise'], practice:'1 (practice)', computers:n => n === 1 ? '1 computer' : n + ' computers',
  player:'Player {n}', levels:['Easy','Normal','Hard'], aiTag:'(computer)', nameLabel:'Name of player {n}',
  noteFinish:'{a} crosses the finish! ({s})', noteCrashCar:'{a} crashes into {b} and misses a turn.', noteCrashOut:'{a} crashes off the track and misses a turn.', noteSkip:'{a} misses this turn.',
  foulBad:'Foul', foulGood:'Better', protest:'Protest', protestWho:'Protest against whom?', cancel:'Cancel', protestOk:'Protest upheld: {b} misses a turn.', protestNo:'Protest rejected.', wrongWay:'Wrong way! Drive in the direction of the arrow at the start.', undo:'Undo move', addAI:'Add computers', none:'None', yourTurn:'{a}, your turn!', saveTrack:'Save this track', trackSaved:'Track saved! You will find it in the menu.', myTrack:'My track {n}', delTrack:'Delete track', delConfirm:'Delete?', newEveryTime:'New every time', tooMany:'You can save up to {n} tracks. Delete one in the menu first.', modeSingle:'Single race', modeSingleSub:'Pick a track, players and computers', modeCamp:'Campaign', modeCampSub:'Missions against the computer, getting harder', chooseTrack:'Pick a track', participants:'Players', addPlayer:'+ Player', addBot:'+ Computer', remove:'Remove', noteHeavy:'Heavy crash! {a} flies off the track in sixth gear and misses 2 turns.', lapsN:'{n} laps', lapOf:'Lap {a}/{b}', dist:'Distance {n}%', noteSpin:'{a} spins on the ice and misses a turn.', opt_stay:'', opt_go:'+1', opt_keep:'=', opt_left:'L', opt_right:'R', opt_up:'+1', opt_down:'−1', opt_down2:'−2', tutBox:'+1  gas: 1 square faster\n=  same speed, straight on\nL / R  same speed, 1 square sideways\n−1 / −2  brake', tutStart:'Tap a circle to drive off. You can only go forward.', tutHint:'Green = gas (1 faster). Orange = brake. Your colour = same speed: straight or 1 square sideways.', stickIce:'ICE!\nDon’t steer, speed up or brake,\nor you will spin.', stickBank:'BANKED CURVE\nYou slide 1 square\nto the inside.', missionN:'Mission {n}', beFirst:'Finish first!', missionWon:'Mission complete!', missionLost:'So close. Finish first to move on.', nextMission:'Next mission', retry:'Try again', toCampaign:'Back to campaign', you:'You', chMeadow:'Meadow', chDesert:'Desert', chSnow:'Snow', chCity:'City', soundOn:'Sound on', soundOff:'Sound off', record:'Record {s} · {a}', noRecord:'No record yet', newRecord:'New track record!', recordHolder:'Track record: {s} by {a}',
  about:'About this game', aboutText:['I hope you enjoy this little game.','It is meant to be played together. Challenge your friends, and grab a squared notebook to draw your most exciting track.'],
  names:['Emma','Liam','Olivia','Noah','Ava','Jack','Mia','Leo','Lily','Oscar','Grace','Harry','Chloe','Ethan','Zoe','Sam'],
  doodles:['call mum!','bring PE kit','French homework!!','test on Thursday','soooo boring…','meet Sam at 4'],
  topics:[
    ['Maths · Ch. 3','Pythagoras’ theorem','a² + b² = c²','tri','3² + 4² = 9 + 16 = 25 → c = 5','distance AB = √((Δx)² + (Δy)²)','5² + 12² = 13²'],
    ['Maths · Ch. 6','Trigonometry','sin α = opp / hyp','soh','cos α = adj / hyp','tan α = opp / adj','sin² α + cos² α = 1','sin 30° = ½'],
    ['Maths · Ch. 2','Quadratic equations','ax² + bx + c = 0','D = b² − 4ac','x = (−b ± √D) / 2a','x² − 5x + 6 = 0 → x = 2 or x = 3','D < 0 → no real roots','graph'],
    ['Maths · Ch. 1','Squares and expanding brackets','(a + b)² = a² + 2ab + b²','square','(a − b)² = a² − 2ab + b²','(a + b)(a − b) = a² − b²','13² = (10 + 3)² = 169'],
    ['Maths · Ch. 8','Circles','(x − a)² + (y − b)² = r²','circle','circumference = 2πr','area = πr²','r = 3 → area ≈ 28.3'],
    ['Maths · Ch. 5','Powers and roots','a² · a³ = a⁵','(a²)³ = a⁶','√81 = 9 and ∛8 = 2','2¹⁰ = 1024','√2 ≈ 1.414'],
    ['Maths · Ch. 4','Straight-line graphs','y = mx + c','graph','m = Δy / Δx (gradient)','c = y-intercept','y = ½x + 1'],
    ['Maths · Ch. 7','Percentages and exponential growth','N = b · gᵗ','g = 1 + p/100','+20% per year → g = 1.2','graph','1.03¹⁰ ≈ 1.34 (34% growth)'],
    ['Statistics · Ch. 3','Probability','P(6) = 1/6','dice','P(two sixes) = 1/36','P(at least one 6 in 2 rolls) = 11/36','6 players: 6! = 720 orders'],
    ['Further maths · Ch. 1','Vectors','v = (3, −1)','vector','|v| = √(3² + 1²) = √10','u + v = (u₁ + v₁, u₂ + v₂)','u · v = u₁v₁ + u₂v₂'],
    ['Physics · Ch. 2','Motion','v = s / t','a = Δv / Δt','s = ½ · a · t²','graph','0 → 60 mph in 4 s: a ≈ 6.7 m/s²','72 km/h ÷ 3.6 = 20 m/s'],
    ['Physics · Ch. 4','Force and energy','F = m · a','Ek = ½ · m · v²','W = m · g (g = 9.81 m/s²)','graph','2× as fast → 4× the Ek']
  ],
  fig:{a:'a', b:'b', c:'c', o:'opp', s:'hyp', adj:'adj'}
};

L.de = {
  lead:'Rennen auf Karopapier.', resume:'Aktuelles Rennen fortsetzen',
  modeAI:'Gegen den Computer', modeAIsub:'Du gegen 1 bis 5 Computerautos',
  modeLocal:'Zusammen auf diesem Gerät', modeLocalSub:'Abwechselnd auf einem Handy oder Tablet',
  modeOnline:'Online spielen', soon:'Demnächst',
  track:'Strecke', players:'Spieler', aiLevel:'Computerstärke', start:'Rennen starten',
  rules:'Spielregeln', rulesBtn:'Regeln', menu:'Menü', back:'Zurück', all:'Alles', zoomIn:'Vergrößern', zoomOut:'Verkleinern',
  r:['Du hast 6 Gänge.','Der Gang bestimmt, wie viele Kästchen du pro Zug fährst.','Pro Zug darfst du höchstens 1 Gang hoch- oder 2 Gänge runterschalten.','Du kannst nicht gleichzeitig lenken und beschleunigen oder bremsen.','Beim Lenken darfst du höchstens 1 Kästchen von deinem Kurs abweichen.','Berührst du den Streckenrand oder einen anderen Spieler, crashst du: Du setzt eine Runde aus und startest danach mit Tempo 0.','Die Reihenfolge beim Aufstellen der Autos wird ausgelost.','Wer sein Auto als Letzter aufstellt, beginnt das Rennen.','Wer nach einer Runde mit den wenigsten Zügen ins Ziel kommt, gewinnt. Punktzahl 33:00 = Züge:Crashs. Bei gleich vielen Zügen gewinnt, wer weniger gecrasht ist.'],
  legend:'Wohin du fahren kannst, zeigen Textmarker-Kreise: Farbe deines Autos = gleiches Tempo, grün = Gas, orange = 1 bremsen, rotorange = 2 bremsen. Tippe darauf, um zu fahren.',
  howTitle:'So geht’s', howLead:'Grau gestrichelt ist dein letzter Zug. Die helle gepunktete Linie ist dein aktueller Kurs: So fährst du weiter, wenn du nichts änderst.',
  diag:[['Beschleunigen','Richtig: letzter Zug 2 Kästchen, jetzt 3 (1 hoch).','Falsch: von 2 auf 4 Kästchen. Mehr als 1 hoch ist nicht erlaubt.'],['Bremsen','Richtig: von 4 auf 2 Kästchen (2 runter).','Falsch: von 4 auf 1 Kästchen. Mehr als 2 runter ist nicht erlaubt.'],['Lenken','Richtig: gleiches Tempo (3), 1 Kästchen neben deinem Kurs.','Falsch: 2 Kästchen neben deinem Kurs.'],['Lenken und Gas zugleich','Richtig: nur Gas (4), geradeaus auf deinem Kurs.','Falsch: Gas (4) und zugleich 1 Kästchen zur Seite.'],['Den Rand berühren','Richtig: 1 Kästchen zur Seite, und du bleibst im Rand.','Falsch: Der Zug ist erlaubt, geht aber über den Rand. Du crashst, setzt aus und startest bei 0.']],
  finish:'Ziel!', newRace:'Neues Rennen', lookBoard:'Spielfeld ansehen',
  rollTitle:'Wer fängt an?', rollLead:'Es wurde gewürfelt. Wer am höchsten würfelt, stellt sein Auto zuerst auf. Wer sein Auto als Letzter aufstellt, fährt als Erster.', placeCars:'Autos aufstellen',
  placeFirst:'Stellt als Erster auf', placeLast:'Stellt als Letzter auf und fährt als Erster', placeNth:'Stellt als {n}. auf',
  speed:'Tempo {n}', lap:'Runde {n}%', raceOver:'Rennen vorbei', allIn:'Alle sind im Ziel.',
  hintPlaceLast:'Stell dein Auto hinter Start/Ziel. Du fährst gleich als Erster.', hintPlace:'Tippe auf ein farbiges Kästchen hinter Start/Ziel, um dein Auto aufzustellen.',
  tracks:['Kritzel','Schlange','Überraschung'], practice:'1 (Übung)', computers:n => n === 1 ? '1 Computer' : n + ' Computer',
  player:'Spieler {n}', levels:['Leicht','Normal','Schwer'], aiTag:'(Computer)', nameLabel:'Name Spieler {n}',
  noteFinish:'{a} ist im Ziel! ({s})', noteCrashCar:'{a} crasht in {b} und setzt eine Runde aus.', noteCrashOut:'{a} fliegt aus der Strecke und setzt eine Runde aus.', noteSkip:'{a} setzt diese Runde aus.',
  foulBad:'Foul', foulGood:'Besser', protest:'Protest', protestWho:'Protest gegen wen?', cancel:'Abbrechen', protestOk:'Protest angenommen: {b} setzt eine Runde aus.', protestNo:'Protest abgelehnt.', wrongWay:'Falsche Richtung! Fahr in Pfeilrichtung am Start.', undo:'Zug zurück', addAI:'Computer dazu', none:'Keine', yourTurn:'{a}, du bist dran!', saveTrack:'Strecke speichern', trackSaved:'Strecke gespeichert! Du findest sie im Menü.', myTrack:'Eigene Strecke {n}', delTrack:'Strecke löschen', delConfirm:'Löschen?', newEveryTime:'Jedes Mal neu', tooMany:'Du kannst höchstens {n} Strecken speichern. Lösche zuerst eine im Menü.', modeSingle:'Einzelrennen', modeSingleSub:'Wähle Strecke, Spieler und Computer', modeCamp:'Kampagne', modeCampSub:'Missionen gegen den Computer, immer schwieriger', chooseTrack:'Wähle eine Strecke', participants:'Teilnehmer', addPlayer:'+ Spieler', addBot:'+ Computer', remove:'Entfernen', noteHeavy:'Heavy Crash! {a} fliegt im sechsten Gang von der Strecke und setzt 2 Runden aus.', lapsN:'{n} Runden', lapOf:'Runde {a}/{b}', dist:'Strecke {n}%', noteSpin:'{a} dreht sich auf dem Eis und setzt eine Runde aus.', opt_stay:'', opt_go:'+1', opt_keep:'=', opt_left:'L', opt_right:'R', opt_up:'+1', opt_down:'−1', opt_down2:'−2', tutBox:'+1  Gas: 1 Kästchen schneller\n=  gleiches Tempo, geradeaus\nL / R  gleiches Tempo, 1 Kästchen zur Seite\n−1 / −2  bremsen', tutStart:'Tippe auf einen Kreis, um loszufahren. Nur vorwärts.', tutHint:'Grün = Gas (1 schneller). Orange = bremsen. Deine Farbe = gleiches Tempo: geradeaus oder 1 Kästchen zur Seite.', stickIce:'EIS!\nNicht lenken, Gas geben oder bremsen,\nsonst drehst du dich.', stickBank:'STEILKURVE\nDu rutschst 1 Kästchen\nnach innen.', missionN:'Mission {n}', beFirst:'Werde Erster!', missionWon:'Mission geschafft!', missionLost:'Knapp. Werde Erster, um weiterzukommen.', nextMission:'Nächste Mission', retry:'Nochmal', toCampaign:'Zur Kampagne', you:'Du', chMeadow:'Wiese', chDesert:'Wüste', chSnow:'Schnee', chCity:'Stadt', soundOn:'Ton an', soundOff:'Ton aus', record:'Rekord {s} · {a}', noRecord:'Noch kein Rekord', newRecord:'Neuer Streckenrekord!', recordHolder:'Streckenrekord: {s} von {a}',
  about:'Über dieses Spiel', aboutText:['Ich hoffe, du hast Spaß an diesem kleinen Spiel.','Es ist zum gemeinsamen Spielen gedacht. Fordere deine Freunde heraus und nimm auch mal ein Karoheft, um deine spannendste Strecke zu zeichnen.'],
  names:['Mia','Ben','Emma','Paul','Hanna','Leon','Lea','Finn','Lina','Jonas','Marie','Felix','Lena','Noah','Sophie','Luis'],
  doodles:['Mama anrufen!','Sportsachen mitnehmen','Französisch-Hausaufgaben!!','Test am Donnerstag','sooo langweilig…','um 4 bei Lena'],
  topics:[
    ['Mathe · Kap. 3','Satz des Pythagoras','a² + b² = c²','tri','3² + 4² = 9 + 16 = 25 → c = 5','Abstand AB = √((Δx)² + (Δy)²)','5² + 12² = 13²'],
    ['Mathe · Kap. 6','Trigonometrie','sin α = G / H','soh','cos α = A / H','tan α = G / A','sin² α + cos² α = 1','sin 30° = ½'],
    ['Mathe · Kap. 2','Quadratische Gleichungen','ax² + bx + c = 0','D = b² − 4ac','x = (−b ± √D) / 2a','x² − 5x + 6 = 0 → x = 2 ∨ x = 3','D < 0 → keine Lösung','graph'],
    ['Mathe · Kap. 1','Binomische Formeln','(a + b)² = a² + 2ab + b²','square','(a − b)² = a² − 2ab + b²','(a + b)(a − b) = a² − b²','13² = (10 + 3)² = 169'],
    ['Mathe · Kap. 8','Kreise','(x − a)² + (y − b)² = r²','circle','Umfang = 2πr','Fläche = πr²','r = 3 → A ≈ 28,3'],
    ['Mathe · Kap. 5','Potenzen und Wurzeln','a² · a³ = a⁵','(a²)³ = a⁶','√81 = 9 und ∛8 = 2','2¹⁰ = 1024','√2 ≈ 1,414'],
    ['Mathe · Kap. 4','Lineare Funktionen','y = mx + b','graph','m = Δy / Δx (Steigung)','b = y-Achsenabschnitt','y = ½x + 1'],
    ['Mathe · Kap. 7','Prozente und exponentielles Wachstum','N = b · qᵗ','q = 1 + p/100','+20% pro Jahr → q = 1,2','graph','1,03¹⁰ ≈ 1,34 (34% Wachstum)'],
    ['Stochastik · Kap. 3','Wahrscheinlichkeit','P(6) = 1/6','dice','P(zweimal 6) = 1/36','P(mind. eine 6 in 2 Würfen) = 11/36','6 Spieler: 6! = 720 Reihenfolgen'],
    ['Mathe · Kap. 9','Vektoren','v = (3, −1)','vector','|v| = √(3² + 1²) = √10','u + v = (u₁ + v₁, u₂ + v₂)','u · v = u₁v₁ + u₂v₂'],
    ['Physik · Kap. 2','Bewegung','v = s / t','a = Δv / Δt','s = ½ · a · t²','graph','0 → 100 km/h in 4 s: a ≈ 6,9 m/s²','72 km/h ÷ 3,6 = 20 m/s'],
    ['Physik · Kap. 4','Kraft und Energie','F = m · a','Ekin = ½ · m · v²','FG = m · g (g = 9,81 m/s²)','graph','2× so schnell → 4× so viel Ekin']
  ],
  fig:{a:'a', b:'b', c:'c', o:'G', s:'H', adj:'A'}
};

L.fr = {
  lead:'Des courses sur papier quadrillé.', resume:'Reprendre la course',
  modeAI:'Contre l’ordinateur', modeAIsub:'Toi contre 1 à 5 voitures de l’ordinateur',
  modeLocal:'Ensemble sur cet appareil', modeLocalSub:'Chacun son tour sur un téléphone ou une tablette',
  modeOnline:'Jouer en ligne', soon:'Bientôt',
  track:'Circuit', players:'Joueurs', aiLevel:'Niveau de l’ordinateur', start:'Lancer la course',
  rules:'Règles du jeu', rulesBtn:'Règles', menu:'Menu', back:'Retour', all:'Tout', zoomIn:'Zoomer', zoomOut:'Dézoomer',
  r:['Tu as 6 vitesses.','Ta vitesse indique de combien de cases tu avances à chaque tour.','À chaque tour, tu peux monter d’1 vitesse au plus ou descendre de 2 au plus.','Tu ne peux pas tourner et accélérer ou freiner en même temps.','En tournant, tu peux t’écarter d’1 case au plus de ta trajectoire.','Si tu touches le bord du circuit ou un autre joueur, tu as un accident : tu passes un tour puis tu repars à la vitesse 0.','L’ordre pour placer les voitures est tiré au sort.','Le joueur qui place sa voiture en dernier commence la course.','Celui qui franchit l’arrivée après un tour avec le moins de coups gagne. Score 33:00 = coups:accidents. À égalité de coups, le moins d’accidents gagne.'],
  legend:'Les cases où tu peux aller sont entourées au surligneur : couleur de ta voiture = même vitesse, vert = accélérer, orange = freiner de 1, rouge-orange = freiner de 2. Touche-en une pour rouler.',
  howTitle:'Comment ça marche', howLead:'Le pointillé gris est ton tour précédent. La fine ligne pointillée est ta trajectoire : là où tu vas si tu ne changes rien.',
  diag:[['Accélérer','Correct : 2 cases au tour précédent, maintenant 3 (+1).','Faux : de 2 à 4 cases. Plus de +1 est interdit.'],['Freiner','Correct : de 4 à 2 cases (−2).','Faux : de 4 à 1 case. Plus de −2 est interdit.'],['Tourner','Correct : même vitesse (3), 1 case à côté de ta trajectoire.','Faux : 2 cases à côté de ta trajectoire.'],['Tourner et accélérer','Correct : seulement accélérer (4), tout droit.','Faux : accélérer (4) et 1 case de côté en même temps.'],['Toucher le bord','Correct : 1 case de côté et tu restes dans le circuit.','Faux : le coup est permis mais passe le bord. Accident : tu passes un tour et repars à 0.']],
  finish:'Arrivée !', newRace:'Nouvelle course', lookBoard:'Voir le circuit',
  rollTitle:'Qui commence ?', rollLead:'Les dés sont jetés. Le plus gros score place sa voiture en premier. Celui qui place sa voiture en dernier roule en premier.', placeCars:'Placer les voitures',
  placeFirst:'Place en premier', placeLast:'Place en dernier et roule en premier', placeNth:'Place en {n}e',
  speed:'Vitesse {n}', lap:'Tour {n} %', raceOver:'Course terminée', allIn:'Tout le monde est arrivé.',
  hintPlaceLast:'Place ta voiture derrière le départ/l’arrivée. Tu rouleras en premier.', hintPlace:'Touche une case colorée derrière le départ/l’arrivée pour placer ta voiture.',
  tracks:['Gribouillis','Serpent','Surprise'], practice:'1 (entraînement)', computers:n => n === 1 ? '1 ordinateur' : n + ' ordinateurs',
  player:'Joueur {n}', levels:['Facile','Normal','Difficile'], aiTag:'(ordinateur)', nameLabel:'Nom du joueur {n}',
  noteFinish:'{a} franchit l’arrivée ! ({s})', noteCrashCar:'{a} percute {b} et passe un tour.', noteCrashOut:'{a} sort du circuit et passe un tour.', noteSkip:'{a} passe ce tour.',
  foulBad:'Faute', foulGood:'Mieux', protest:'Réclamation', protestWho:'Réclamation contre qui ?', cancel:'Annuler', protestOk:'Réclamation acceptée : {b} passe un tour.', protestNo:'Réclamation rejetée.', wrongWay:'Mauvais sens ! Roule dans le sens de la flèche au départ.', undo:'Annuler le coup', addAI:'Ajouter des ordinateurs', none:'Aucun', yourTurn:'{a}, à toi !', saveTrack:'Garder ce circuit', trackSaved:'Circuit gardé ! Tu le trouveras dans le menu.', myTrack:'Mon circuit {n}', delTrack:'Supprimer le circuit', delConfirm:'Supprimer ?', newEveryTime:'Nouveau à chaque fois', tooMany:'Tu peux garder {n} circuits au maximum. Supprime d’abord un circuit dans le menu.', modeSingle:'Course simple', modeSingleSub:'Choisis un circuit, des joueurs et des ordinateurs', modeCamp:'Campagne', modeCampSub:'Des missions contre l’ordinateur, de plus en plus dures', chooseTrack:'Choisis un circuit', participants:'Participants', addPlayer:'+ Joueur', addBot:'+ Ordinateur', remove:'Retirer', noteHeavy:'Heavy crash ! {a} sort de la piste en sixième et passe 2 tours.', lapsN:'{n} tours', lapOf:'Tour {a}/{b}', dist:'Distance {n} %', noteSpin:'{a} part en tête-à-queue sur la glace et passe un tour.', opt_stay:'', opt_go:'+1', opt_keep:'=', opt_left:'G', opt_right:'D', opt_up:'+1', opt_down:'−1', opt_down2:'−2', tutBox:'+1  gaz : 1 case plus vite\n=  même vitesse, tout droit\nG / D  même vitesse, 1 case de côté\n−1 / −2  freiner', tutStart:'Touche un cercle pour partir. Seulement en avant.', tutHint:'Vert = gaz (1 plus vite). Orange = freiner. Ta couleur = même vitesse : tout droit ou 1 case de côté.', stickIce:'GLACE !\nNe tourne pas, n’accélère pas, ne freine pas,\nsinon tu pars en tête-à-queue.', stickBank:'VIRAGE RELEVÉ\nTu glisses d’1 case\nvers l’intérieur.', missionN:'Mission {n}', beFirst:'Arrive premier !', missionWon:'Mission réussie !', missionLost:'Presque. Arrive premier pour continuer.', nextMission:'Mission suivante', retry:'Réessayer', toCampaign:'Vers la campagne', you:'Toi', chMeadow:'Prairie', chDesert:'Désert', chSnow:'Neige', chCity:'Ville', soundOn:'Son activé', soundOff:'Son coupé', record:'Record {s} · {a}', noRecord:'Pas encore de record', newRecord:'Nouveau record du circuit !', recordHolder:'Record du circuit : {s} par {a}',
  about:'À propos de ce jeu', aboutText:['J’espère que ce petit jeu te plaira.','Il est fait pour jouer ensemble. Défie tes amis, et prends aussi un cahier à carreaux pour dessiner ton circuit le plus palpitant.'],
  names:['Léa','Hugo','Chloé','Louis','Jade','Gabriel','Emma','Lucas','Inès','Arthur','Manon','Jules','Zoé','Nathan','Lina','Tom'],
  doodles:['appeler maman !','affaires de sport','devoirs d’anglais !!','contrôle jeudi','trop nul…','16 h chez Léa'],
  topics:[
    ['Maths · Chap. 3','Théorème de Pythagore','a² + b² = c²','tri','3² + 4² = 9 + 16 = 25 → c = 5','distance AB = √((Δx)² + (Δy)²)','5² + 12² = 13²'],
    ['Maths · Chap. 6','Trigonométrie','sin α = opp / hyp','soh','cos α = adj / hyp','tan α = opp / adj','sin² α + cos² α = 1','sin 30° = ½'],
    ['Maths · Chap. 2','Équations du second degré','ax² + bx + c = 0','Δ = b² − 4ac','x = (−b ± √Δ) / 2a','x² − 5x + 6 = 0 → x = 2 ou x = 3','Δ < 0 → pas de solution','graph'],
    ['Maths · Chap. 1','Identités remarquables','(a + b)² = a² + 2ab + b²','square','(a − b)² = a² − 2ab + b²','(a + b)(a − b) = a² − b²','13² = (10 + 3)² = 169'],
    ['Maths · Chap. 8','Cercles','(x − a)² + (y − b)² = r²','circle','périmètre = 2πr','aire = πr²','r = 3 → aire ≈ 28,3'],
    ['Maths · Chap. 5','Puissances et racines','a² · a³ = a⁵','(a²)³ = a⁶','√81 = 9 et ∛8 = 2','2¹⁰ = 1024','√2 ≈ 1,414'],
    ['Maths · Chap. 4','Fonctions affines','y = ax + b','graph','a = Δy / Δx (coefficient directeur)','b = ordonnée à l’origine','y = ½x + 1'],
    ['Maths · Chap. 7','Pourcentages et croissance exponentielle','N = b · qᵗ','q = 1 + p/100','+20 % par an → q = 1,2','graph','1,03¹⁰ ≈ 1,34 (34 % de hausse)'],
    ['Maths · Chap. 10','Probabilités','P(6) = 1/6','dice','P(deux 6) = 1/36','P(au moins un 6 en 2 lancers) = 11/36','6 joueurs : 6! = 720 ordres'],
    ['Maths · Chap. 9','Vecteurs','v = (3, −1)','vector','‖v‖ = √(3² + 1²) = √10','u + v = (u₁ + v₁, u₂ + v₂)','u · v = u₁v₁ + u₂v₂'],
    ['Physique · Chap. 2','Mouvement','v = d / t','a = Δv / Δt','d = ½ · a · t²','graph','0 → 100 km/h en 4 s : a ≈ 6,9 m/s²','72 km/h ÷ 3,6 = 20 m/s'],
    ['Physique · Chap. 4','Force et énergie','F = m · a','Ec = ½ · m · v²','P = m · g (g = 9,81 m/s²)','graph','2× plus vite → 4× plus d’Ec']
  ],
  fig:{a:'a', b:'b', c:'c', o:'opp', s:'hyp', adj:'adj'}
};

L.es = {
  lead:'Carreras en papel cuadriculado.', resume:'Seguir con la carrera',
  modeAI:'Contra el ordenador', modeAIsub:'Tú contra 1 a 5 coches del ordenador',
  modeLocal:'Juntos en este dispositivo', modeLocalSub:'Por turnos en un móvil o tableta',
  modeOnline:'Jugar en línea', soon:'Próximamente',
  track:'Circuito', players:'Jugadores', aiLevel:'Nivel del ordenador', start:'Empezar la carrera',
  rules:'Reglas del juego', rulesBtn:'Reglas', menu:'Menú', back:'Volver', all:'Todo', zoomIn:'Acercar', zoomOut:'Alejar',
  r:['Tienes 6 marchas.','La marcha indica cuántas casillas avanzas en cada turno.','En cada turno puedes subir como mucho 1 marcha o bajar como mucho 2.','No puedes girar y acelerar o frenar a la vez.','Al girar, puedes desviarte como mucho 1 casilla de tu rumbo actual.','Si tocas el borde del circuito o a otro jugador, chocas: pierdes un turno y luego empiezas a velocidad 0.','El orden para colocar los coches se sortea.','Empieza la carrera quien coloca su coche en último lugar.','Gana quien cruza la meta tras una vuelta con menos turnos. Puntuación 33:00 = turnos:choques. Con los mismos turnos, gana quien menos choca.'],
  legend:'Las casillas a las que puedes ir aparecen marcadas con rotulador: color de tu coche = misma velocidad, verde = acelerar, naranja = frenar 1, rojo-naranja = frenar 2. Tócala para avanzar.',
  howTitle:'Cómo funciona', howLead:'La línea gris discontinua es tu turno anterior. La línea punteada clara es tu rumbo actual: por donde sigues si no cambias nada.',
  diag:[['Acelerar','Bien: 2 casillas en el turno anterior, ahora 3 (+1).','Mal: de 2 a 4 casillas. Más de +1 no está permitido.'],['Frenar','Bien: de 4 a 2 casillas (−2).','Mal: de 4 a 1 casilla. Más de −2 no está permitido.'],['Girar','Bien: misma velocidad (3), 1 casilla al lado de tu rumbo.','Mal: 2 casillas al lado de tu rumbo.'],['Girar y acelerar a la vez','Bien: solo acelerar (4), recto por tu rumbo.','Mal: acelerar (4) y 1 casilla de lado a la vez.'],['Tocar el borde','Bien: 1 casilla de lado y sigues dentro del borde.','Mal: el movimiento vale, pero cruza el borde. Chocas, pierdes un turno y vuelves a 0.']],
  finish:'¡Meta!', newRace:'Nueva carrera', lookBoard:'Ver el circuito',
  rollTitle:'¿Quién empieza?', rollLead:'Se han tirado los dados. Quien saca más coloca su coche primero. Quien coloca su coche el último sale primero.', placeCars:'Colocar los coches',
  placeFirst:'Coloca primero', placeLast:'Coloca el último y sale primero', placeNth:'Coloca en {n}.º lugar',
  speed:'Velocidad {n}', lap:'Vuelta {n} %', raceOver:'Carrera terminada', allIn:'Todos han llegado.',
  hintPlaceLast:'Coloca tu coche detrás de la salida/meta. Tú sales primero.', hintPlace:'Toca una casilla de color detrás de la salida/meta para colocar tu coche.',
  tracks:['Garabato','Serpiente','Sorpresa'], practice:'1 (práctica)', computers:n => n === 1 ? '1 ordenador' : n + ' ordenadores',
  player:'Jugador {n}', levels:['Fácil','Normal','Difícil'], aiTag:'(ordenador)', nameLabel:'Nombre del jugador {n}',
  noteFinish:'¡{a} cruza la meta! ({s})', noteCrashCar:'{a} choca contra {b} y pierde un turno.', noteCrashOut:'{a} se sale del circuito y pierde un turno.', noteSkip:'{a} pierde este turno.',
  foulBad:'Falta', foulGood:'Mejor', protest:'Protesta', protestWho:'¿Protesta contra quién?', cancel:'Cancelar', protestOk:'Protesta aceptada: {b} pierde un turno.', protestNo:'Protesta rechazada.', wrongWay:'¡Sentido contrario! Conduce en la dirección de la flecha de la salida.', undo:'Deshacer jugada', addAI:'Añadir ordenadores', none:'Ninguno', yourTurn:'{a}, ¡te toca!', saveTrack:'Guardar este circuito', trackSaved:'¡Circuito guardado! Lo encontrarás en el menú.', myTrack:'Mi circuito {n}', delTrack:'Borrar circuito', delConfirm:'¿Borrar?', newEveryTime:'Nuevo cada vez', tooMany:'Puedes guardar {n} circuitos como máximo. Borra uno en el menú primero.', modeSingle:'Carrera suelta', modeSingleSub:'Elige circuito, jugadores y ordenadores', modeCamp:'Campaña', modeCampSub:'Misiones contra el ordenador, cada vez más difíciles', chooseTrack:'Elige un circuito', participants:'Participantes', addPlayer:'+ Jugador', addBot:'+ Ordenador', remove:'Quitar', noteHeavy:'¡Heavy crash! {a} se sale en sexta y pierde 2 turnos.', lapsN:'{n} vueltas', lapOf:'Vuelta {a}/{b}', dist:'Distancia {n} %', noteSpin:'{a} trompea en el hielo y pierde un turno.', opt_stay:'', opt_go:'+1', opt_keep:'=', opt_left:'I', opt_right:'D', opt_up:'+1', opt_down:'−1', opt_down2:'−2', tutBox:'+1  gas: 1 casilla más rápido\n=  misma velocidad, recto\nI / D  misma velocidad, 1 casilla al lado\n−1 / −2  frenar', tutStart:'Toca un círculo para arrancar. Solo hacia delante.', tutHint:'Verde = gas (1 más rápido). Naranja = frenar. Tu color = misma velocidad: recto o 1 casilla al lado.', stickIce:'¡HIELO!\nNo gires, aceleres ni frenes,\no trompearás.', stickBank:'CURVA PERALTADA\nTe deslizas 1 casilla\nhacia dentro.', missionN:'Misión {n}', beFirst:'¡Llega primero!', missionWon:'¡Misión cumplida!', missionLost:'Casi. Llega primero para seguir.', nextMission:'Siguiente misión', retry:'Otra vez', toCampaign:'A la campaña', you:'Tú', chMeadow:'Prado', chDesert:'Desierto', chSnow:'Nieve', chCity:'Ciudad', soundOn:'Sonido activado', soundOff:'Sonido desactivado', record:'Récord {s} · {a}', noRecord:'Aún sin récord', newRecord:'¡Nuevo récord del circuito!', recordHolder:'Récord del circuito: {s} de {a}',
  about:'Sobre este juego', aboutText:['Espero que disfrutes de este pequeño juego.','Está pensado para jugar juntos. Reta a tus amigos y coge también un cuaderno de cuadros para dibujar tu circuito más emocionante.'],
  names:['Lucía','Hugo','Sofía','Mateo','Martina','Leo','Valeria','Pablo','Daniela','Álvaro','Julia','Diego','Carla','Marcos','Paula','Adrián'],
  doodles:['¡llamar a mamá!','ropa de gimnasia','¡¡deberes de inglés!!','examen el jueves','qué aburrimiento…','a las 4 con Lucía'],
  topics:[
    ['Mates · Tema 3','Teorema de Pitágoras','a² + b² = c²','tri','3² + 4² = 9 + 16 = 25 → c = 5','distancia AB = √((Δx)² + (Δy)²)','5² + 12² = 13²'],
    ['Mates · Tema 6','Trigonometría','sen α = op / hip','soh','cos α = cont / hip','tg α = op / cont','sen² α + cos² α = 1','sen 30° = ½'],
    ['Mates · Tema 2','Ecuaciones de segundo grado','ax² + bx + c = 0','Δ = b² − 4ac','x = (−b ± √Δ) / 2a','x² − 5x + 6 = 0 → x = 2 o x = 3','Δ < 0 → sin solución','graph'],
    ['Mates · Tema 1','Identidades notables','(a + b)² = a² + 2ab + b²','square','(a − b)² = a² − 2ab + b²','(a + b)(a − b) = a² − b²','13² = (10 + 3)² = 169'],
    ['Mates · Tema 8','Circunferencias','(x − a)² + (y − b)² = r²','circle','longitud = 2πr','área = πr²','r = 3 → área ≈ 28,3'],
    ['Mates · Tema 5','Potencias y raíces','a² · a³ = a⁵','(a²)³ = a⁶','√81 = 9 y ∛8 = 2','2¹⁰ = 1024','√2 ≈ 1,414'],
    ['Mates · Tema 4','Funciones lineales','y = mx + n','graph','m = Δy / Δx (pendiente)','n = ordenada en el origen','y = ½x + 1'],
    ['Mates · Tema 7','Porcentajes y crecimiento exponencial','N = b · qᵗ','q = 1 + p/100','+20 % al año → q = 1,2','graph','1,03¹⁰ ≈ 1,34 (34 % más)'],
    ['Mates · Tema 10','Probabilidad','P(6) = 1/6','dice','P(dos seises) = 1/36','P(al menos un 6 en 2 tiradas) = 11/36','6 jugadores: 6! = 720 órdenes'],
    ['Mates · Tema 9','Vectores','v = (3, −1)','vector','|v| = √(3² + 1²) = √10','u + v = (u₁ + v₁, u₂ + v₂)','u · v = u₁v₁ + u₂v₂'],
    ['Física · Tema 2','Movimiento','v = s / t','a = Δv / Δt','s = ½ · a · t²','graph','0 → 100 km/h en 4 s: a ≈ 6,9 m/s²','72 km/h ÷ 3,6 = 20 m/s'],
    ['Física · Tema 4','Fuerza y energía','F = m · a','Ec = ½ · m · v²','P = m · g (g = 9,81 m/s²)','graph','2× más rápido → 4× más Ec']
  ],
  fig:{a:'a', b:'b', c:'c', o:'op', s:'hip', adj:'cont'}
};

// taal van het apparaat kiezen; ?lang=xx in de adresbalk of #lang-xx kan het overschrijven (handig om te testen)
const want = ((location.hash.match(/lang-([a-z]{2})/) || [])[1]) ||
  [...(navigator.languages || []), navigator.language || 'en'].map(l => String(l).slice(0,2).toLowerCase()).find(l => L[l]) || 'en';
const lang = L[want] ? want : 'en';
window.LANG = lang;
window.STR = L[lang];
window.t = (k, v = {}) => String(L[lang][k] ?? L.en[k] ?? k).replace(/\{(\w+)\}/g, (_, n) => v[n] ?? '');
document.documentElement.lang = lang;
})();
