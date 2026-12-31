/* Kartenstapel. Zeilen je Stufe: 0 Familie, 1 Party, 2 Frech, 3 Spicy (ab 18). „|“ trennt Teile einer Karte. */
const zeilen = (stufe, text) => text.trim().split('\n').map(z => [stufe, ...z.trim().split('|')]);
window.KARTEN = {
nie: [
...zeilen(0, `
ein Geschenk weiterverschenkt.
an Silvester vor Mitternacht geschlafen.
einen guten Vorsatz schon am 2. Januar gebrochen.
so getan, als hätte mir das Essen geschmeckt.
heimlich vom Nachtisch genascht, bevor er auf dem Tisch stand.
jemandem zurückgewunken, der gar nicht mich gemeint hat.
im Kino geweint.
eine Nachricht an die völlig falsche Person geschickt.
einen ganzen Tag im Schlafanzug verbracht.
beim Spieleabend geschummelt.
einen Anruf klingeln lassen und danach behauptet, ich hätte nichts gehört.
mit einem Haustier ein ernstes Gespräch geführt.
mir selbst die Haare geschnitten und es bereut.
den Namen von jemandem vergessen, mit dem ich gerade geredet habe.
etwas kaputt gemacht und niemandem davon erzählt.
eine ganze Serie an einem Wochenende durchgeschaut.
im falschen Zug gesessen.
ein Lied jahrelang mit falschem Text gesungen.
Raclettekäse direkt aus der Packung gegessen.
mein Handy gesucht, während ich damit telefoniert habe.
beim Videoanruf unten herum eine Jogginghose getragen.
einen Vokabeltest mit Spickzettel geschrieben.
eine Pflanze sterben lassen, die als unzerstörbar galt.
im Supermarkt etwas gegessen, bevor ich es bezahlt habe.
an einer Tür gezogen, auf der groß „Drücken“ stand.
mich in der eigenen Stadt verlaufen, trotz Navi.
ein Buch gelobt, das ich gar nicht gelesen habe.
beim Wandern so getan, als bräuchte ich eine Fotopause.
einen Kuchen gekauft und als selbst gebacken ausgegeben.
meinen Einkaufszettel geschrieben und dann zu Hause vergessen.
im Hotel alle kleinen Shampoos mitgenommen.
über meinen eigenen Witz am lautesten gelacht.
einen Wecker so oft weggedrückt, dass ich etwas Wichtiges verpasst habe.
ein Möbelstück aufgebaut und Schrauben übrig gehabt.
Angst vor einem Film gehabt, der ab 12 war.
im Urlaub nur beim Italiener um die Ecke gegessen.
heimlich die Heizung hochgedreht.
eine Sprachnachricht verschickt, die länger als fünf Minuten war.`),
...zeilen(1, `
auf einer Party so getan, als würde ich jemanden kennen.
mich krankgemeldet, obwohl ich topfit war.
eine Party verlassen, ohne mich zu verabschieden.
aus Versehen ein uraltes Foto von jemandem gelikt.
nachts um drei noch Döner gegessen und es am Morgen vergessen.
auf einer Hochzeit gedacht: Das hält nicht lange.
meinen Chef nachgemacht, während er hinter mir stand.
im Taxi oder Bus eingeschlafen und viel zu weit gefahren.
über jemanden gelästert und die Nachricht an genau diese Person geschickt.
am nächsten Morgen Fotos gelöscht, bevor sie jemand sehen konnte.
nachts betrunken etwas völlig Unnötiges bestellt.
auf einer Feier das Klo verstopft und geschwiegen.
mich in den Social-Media-Profilen einer Person um Jahre zurückgescrollt.
eine Verabredung abgesagt, weil das Sofa zu gemütlich war.
bei der Arbeit auf dem Klo ein Nickerchen gemacht.
jemandem ein Geschenk gemacht, das eigentlich ich haben wollte.
Karaoke gesungen und dabei den Saal geleert.
den Verkaterten gespielt, um nicht helfen zu müssen.`),
...zeilen(2, `
an Mitternacht jemanden geküsst, dessen Namen ich nicht wusste.
meinem Ex nach Mitternacht „Frohes Neues“ geschrieben und auf mehr gehofft.
zwei Dates an einem Wochenende gehabt.
mich aus einer fremden Wohnung geschlichen.
jemanden an diesem Tisch heimlich attraktiv gefunden.
ein Date mit einem erfundenen Notfall beendet.
beim Flirten den falschen Namen gesagt.
mich in die beste Freundin oder den besten Freund verliebt.
etwas mit jemandem von der Arbeit gehabt.
eine Dating-App nur aus Langeweile durchgewischt, obwohl ich vergeben war.
ein pikantes Foto verschickt und sofort bereut.
mich wieder mit dem Ex eingelassen, obwohl alle gewarnt haben.
geflirtet, nur um etwas umsonst zu bekommen.
einen Knutschfleck mit Schal oder Schminke versteckt.
beim Date heimlich Freunden live berichtet.`)],
wer: [
...zeilen(0, `
Wer schläft heute als Erstes auf dem Sofa ein?
Wer würde im Supermarkt mit einer Durchsage gesucht werden?
Wer bricht seinen Neujahrsvorsatz als Erstes?
Wer würde bei einer Zombie-Apokalypse zuerst das Falsche tun?
Wer hat die meisten ungelesenen Nachrichten auf dem Handy?
Wer würde im Lotto gewinnen und den Schein verlieren?
Wer kommt sogar zur eigenen Hochzeit zu spät?
Wer würde auf einer einsamen Insel am längsten überleben?
Wer nimmt für zwei Tage Urlaub drei Koffer mit?
Wer googelt eine Erkältung und hält sich danach für todkrank?
Wer würde ein geheimes Geheimnis am schnellsten ausplaudern?
Wer isst heute noch den letzten Rest aus allen Schüsseln?
Wer wird irgendwann berühmt, und zwar für etwas Peinliches?
Wer diskutiert mit einem Navi?
Wer hätte im Mittelalter keine Woche überlebt?
Wer würde beim Versteckspiel vergessen werden?
Wer lacht im unpassendsten Moment?
Wer hat zu Hause eine Schublade voller Kabel, die niemand braucht?`),
...zeilen(1, `
Wer tanzt heute noch auf einem Möbelstück?
Wer würde in einer Reality-Show für das meiste Drama sorgen?
Wer kommt mit der wildesten Ausrede durch?
Wer wacht morgen mit den meisten blauen Flecken auf?
Wer verschickt heute Nacht die peinlichste Sprachnachricht?
Wer würde als Erstes aus einem Club fliegen?
Wer verschwindet auf Partys spurlos und taucht mit Pommes wieder auf?
Wer hat schon mal gelogen, seit wir am Tisch sitzen?
Wer würde für tausend Euro alles auf eine Karte setzen?
Wer singt nach Mitternacht am lautesten und am schiefsten?`),
...zeilen(2, `
Wer hat das bestgehütete Dating-Geheimnis?
Wer meldet sich heute Nacht noch beim Ex?
Wer flirtet, ohne es selbst zu merken?
Wer hat den fragwürdigsten Männer- oder Frauengeschmack?
Wer hätte die unterhaltsamste Dating-Show?
Wer knutscht um Mitternacht mit der überraschendsten Person?
Wer hat die Nummer vom Ex unter falschem Namen gespeichert?
Wer verliebt sich am schnellsten?`)],
eod: [
...zeilen(0, `
Nie wieder Käse|Nie wieder Schokolade
Immer zehn Minuten zu spät|Immer eine Stunde zu früh
Ein Jahr ohne Handy|Ein Jahr ohne Musik
Mit Tieren sprechen|Alle Sprachen der Welt sprechen
In die Vergangenheit reisen|In die Zukunft reisen
Immer singen statt sprechen|Immer tanzen statt gehen
Nur noch Sommer|Nur noch Winter
Unsichtbar sein|Fliegen können
Jeden Tag Raclette|Nie wieder Raclette
Einen persönlichen Koch|Eine persönliche Putzkraft
Für immer 20 Jahre alt|Für immer reich
Nie wieder Stau|Nie wieder Warteschlange
Auf dem Mond wohnen|Auf dem Meeresgrund wohnen
Jeden Tag denselben Film|Jeden Tag dasselbe Essen
Immer nasse Socken|Immer ein Steinchen im Schuh
Gedanken lesen|Zehn Sekunden in die Zukunft sehen
Berühmt sein|Unbekannt und steinreich sein
Nie wieder Kaffee oder Tee|Nie wieder warm duschen
Einen Drachen als Haustier|Selbst ein Drache sein
Jeder Montag frei|Jeder Freitag frei
Nur noch flüstern|Nur noch schreien
Weihnachten zweimal im Jahr|Geburtstag zweimal im Jahr`),
...zeilen(1, `
Alle lesen deine Chats|Alle sehen deinen Suchverlauf
Mit dem Chef in den Urlaub|Mit den Schwiegereltern in eine WG
Nüchtern auf jede Party|Verkatert zu jedem Arbeitstag
Deine Eltern lesen dein Tagebuch|Du liest das Tagebuch deiner Eltern
Ein peinliches Tattoo im Gesicht|Ein peinlicher Spitzname für immer
Jeder Gedanke wird laut gesagt|Nie wieder etwas sagen dürfen
Auf der eigenen Hochzeit stürzen|Auf der eigenen Hochzeit den Namen verwechseln
Ein Jahr kein Alkohol|Ein Jahr kein Zucker
Handy entsperrt im Zug vergessen|Geldbeutel im Zug vergessen
Karaoke vor tausend Leuten|Stand-up-Comedy vor der Familie`),
...zeilen(2, `
Erstes Date mit deiner Mutter am Nebentisch|Erstes Date mit deinem Ex als Kellner
Nie wieder küssen|Nie wieder ausschlafen
Partner mit perfektem Aussehen|Partner mit perfektem Humor
Alle Ex-Partner auf einer Party|Alle Ex-Partner in einer Chatgruppe
Blind Date, vom Tisch hier ausgesucht|Blind Date, von deinen Eltern ausgesucht
Jeder hört deine Flirtsprüche|Jeder liest deine Dating-Chats
Ein Jahr Single|Ein Jahr Fernbeziehung
Zu früh „Ich liebe dich“ sagen|„Danke“ als Antwort bekommen`)],
imp: zeilen(0, `
Raclette|Essen
Feuerwerk|Silvester
Schneemann|Winter
Fahrstuhl|Gebäude
Zahnarzt|Beruf
Achterbahn|Freizeit
Pinguin|Tier
Flughafen|Reisen
Geburtstag|Feier
Schwimmbad|Freizeit
Pizza|Essen
Regenschirm|Gegenstand
Wecker|Gegenstand
Hochzeit|Feier
Supermarkt|Ort
Gitarre|Musik
Camping|Urlaub
Friseur|Beruf
Sauna|Freizeit
Kühlschrank|Haushalt
Oktoberfest|Feier
Skilift|Winter
Popcorn|Essen
Führerschein|Dokument
Sonnenbrand|Urlaub
Adventskalender|Weihnachten
Tankstelle|Ort
Kaugummi|Süßes
Tattoo|Körper
Karaoke|Party
Muskelkater|Körper
Fernbedienung|Gegenstand
Vulkan|Natur
Döner|Essen
Krankenhaus|Ort
Lagerfeuer|Natur
Detektiv|Beruf
Konfetti|Party
Umzug|Ereignis
Sandburg|Urlaub
Spaghetti|Essen
Sushi|Essen
Käsefondue|Essen
Bratwurst|Essen
Pfannkuchen|Essen
Brezel|Essen
Pommes|Essen
Spiegelei|Essen
Lasagne|Essen
Schokobrunnen|Süßes
Zuckerwatte|Süßes
Gummibärchen|Süßes
Eisbecher|Süßes
Lebkuchen|Süßes
Kaffee|Getränk
Glühwein|Getränk
Sekt|Getränk
Kakao|Getränk
Tomatensaft|Getränk
Cocktail|Getränk
Giraffe|Tier
Faultier|Tier
Igel|Tier
Krokodil|Tier
Papagei|Tier
Känguru|Tier
Qualle|Tier
Eichhörnchen|Tier
Chamäleon|Tier
Hamster|Tier
Pilot|Beruf
Feuerwehrmann|Beruf
Clown|Beruf
Bäcker|Beruf
Lehrer|Beruf
Astronaut|Beruf
Kellner|Beruf
Polizist|Beruf
Gärtner|Beruf
Zauberer|Beruf
Museum|Ort
Friedhof|Ort
Bibliothek|Ort
Zoo|Ort
Kino|Ort
Gefängnis|Ort
Baumarkt|Ort
Fitnessstudio|Ort
Bahnhof|Ort
Spielplatz|Ort
Kirche|Ort
Disco|Ort
Waschmaschine|Haushalt
Staubsauger|Haushalt
Bügeleisen|Haushalt
Toaster|Haushalt
Mülleimer|Haushalt
Badewanne|Haushalt
Klobürste|Haushalt
Koffer|Gegenstand
Taschenlampe|Gegenstand
Spiegel|Gegenstand
Sonnenbrille|Gegenstand
Zahnbürste|Gegenstand
Kerze|Gegenstand
Schlüssel|Gegenstand
Geldbeutel|Gegenstand
Luftballon|Party
Discokugel|Party
Kater|Party
Polonaise|Party
Türsteher|Party
Bleigießen|Silvester
Neujahrsvorsatz|Silvester
Mitternachtskuss|Silvester
Countdown|Silvester
Weihnachtsmarkt|Weihnachten
Christbaum|Weihnachten
Wichteln|Weihnachten
Schlitten|Winter
Eiszapfen|Winter
Schlittschuhe|Winter
Wärmflasche|Winter
Fußball|Sport
Boxen|Sport
Bowling|Sport
Yoga|Sport
Marathon|Sport
Tischtennis|Sport
Elfmeter|Sport
Schlagzeug|Musik
Kopfhörer|Musik
Ohrwurm|Musik
Kreuzfahrt|Urlaub
Hängematte|Urlaub
Liegestuhl|Urlaub
Reisepass|Dokument
Strafzettel|Dokument
Zeugnis|Dokument
Regenbogen|Natur
Gewitter|Natur
Wasserfall|Natur
Wüste|Natur
Schnarchen|Körper
Schluckauf|Körper
Gänsehaut|Körper
Stau|Verkehr
Kreisverkehr|Verkehr
Blitzer|Verkehr
Fahrrad|Verkehr`),
bombe: zeilen(0, `
Käsesorten
Dinge, die man an Silvester braucht
Städte in Deutschland
Ausreden fürs Zuspätkommen
Dinge im Kühlschrank
Tiere mit vier Beinen
Pizzabeläge
Gute Vorsätze
Automarken
Dinge, die rot sind
Weihnachtslieder
Serien
Sportarten mit Ball
Dinge, die in jeder Handtasche liegen
Berufe mit Uniform
Was man im Flugzeug nicht tun sollte
Länder in Europa
Süßigkeiten
Dinge, die man verliert
Kosenamen
Schimpfwörter, die Oma benutzt
Superhelden
Dinge, die quietschen
Gemüsesorten
Gründe, heute nicht abzuwaschen
Getränke
Musikinstrumente
Dinge, die man nicht googeln sollte
Märchenfiguren
Urlaubsländer
Dinge, die schlecht riechen
Vornamen mit M
Dinge aus dem Baumarkt
Tanzstile
Was man auf dem ersten Date nicht sagt`),
stirn: zeilen(0, `
Pinguin
Raclette
Feuerwerk
Zahnarzt
Schneeballschlacht
Staubsauger
Superman
Giraffe
Dinner for One
Karaoke
Oma
Achterbahn
Weihnachtsmann
Selfie
Känguru
Angela Merkel
Seiltänzer
Popcorn
Skifahren
Harry Potter
Föhn
Bademeister
Krokodil
Yoga
Sektkorken
Titanic
Hexe
Fußballtrainer
Schlagzeug
Kaktus
Muskelkater
Vampir
Einkaufswagen
Tango
Mücke
Bleigießen
Faultier
Bohrmaschine
Micky Maus
Zahnbürste
Elvis Presley
Kettensäge
Luftballon
Oktopus
Bügeleisen
Astronaut
Spaghetti
Darth Vader
Zauberer
Trampolin
Schlafwandler
Döner
James Bond
Wackelpudding
Rasenmäher
Papagei
Polizist
Surfen
Schnuller
Dracula
Gartenzwerg
Kaugummi
Heiratsantrag
Schluckauf
Roboter
Elefant
Tauziehen
Pippi Langstrumpf
Toilettenpapier
Schaukelstuhl
Boxkampf
Gummibärchen
Frankenstein
Regenwurm
Friseur
Spongebob
Fahrradpumpe
Kuckucksuhr
Sonnenbrand
Breakdance
Hamster
Schwiegermutter
Fahrprüfung
Mundharmonika
Eiskunstlauf
Schnarchen
Asterix
Lagerfeuer
Zwiebel schneiden
Pantoffeln
Flamingo
Parkplatzsuche
Glühwein
Schneeschippen
Taucher
Wecker
Michael Jackson
Hängematte
Biene
Stau`),
wahrheit: [
...zeilen(0, `
Was war dein schönster Moment in diesem Jahr?
Welchen Vorsatz hast du dieses Jahr am schnellsten aufgegeben?
Welches Geschenk hat dir insgeheim gar nicht gefallen?
Was googelst du öfter, als du zugeben würdest?
Mit wem am Tisch würdest du für einen Tag das Leben tauschen?
Welche Angewohnheit von dir nervt andere am meisten?
Wann hast du zuletzt richtig geweint?
Was war der peinlichste Moment deiner Schulzeit?
Worin bist du heimlich richtig schlecht?
Was hast du als Kind angestellt und nie gebeichtet?
Welches Lied ist dir peinlich, obwohl du es liebst?
Was wünschst du dir vom neuen Jahr wirklich?`),
...zeilen(1, `
Was war deine letzte richtig dreiste Notlüge?
Welche Nachricht hättest du dieses Jahr lieber nie verschickt?
Wofür hast du dieses Jahr das meiste Geld verschwendet?
Wen an diesem Tisch würdest du niemals dein Handy durchsuchen lassen?
Was ist das Peinlichste, das dir auf einer Party passiert ist?
Über wen am Tisch hast du dich dieses Jahr mal geärgert?`),
...zeilen(2, `
Was war dein schlimmstes Date?
Wen aus deinem Umfeld fandest du schon mal heimlich attraktiv?
Woran merkt man, dass du flirtest?
Was war deine peinlichste Abfuhr?
Mit welchem Promi würdest du sofort durchbrennen?
Was war der schlechteste Anmachspruch, der bei dir funktioniert hat?`)],
pflicht: [
...zeilen(0, `
Sprich bis zu deinem nächsten Zug wie ein Nachrichtensprecher.
Führe 20 Sekunden lang einen Freudentanz auf.
Lass dir von {B} ein Lied nennen und sing den Refrain.
Stell ein Tier dar, bis es jemand errät.
Halte eine Dankesrede, als hättest du gerade einen Oscar gewonnen.
Mach {B} drei ehrliche Komplimente.
Erkläre einem Kind aus dem Mittelalter, was WLAN ist.
Mach {B} nach, bis alle lachen.
Verkaufe {B} den nächstbesten Gegenstand wie im Teleshopping.
Halte eine Neujahrsansprache wie die Bundesregierung. 30 Sekunden.
Kommentiere das Essen auf dem Tisch wie ein Fußballspiel.
Sag das Alphabet rückwärts auf, so weit du kommst.`),
...zeilen(1, `
Lass {B} dein nächstes Selfie arrangieren.
Lies deine letzte Suchanfrage laut vor.
Schick jemandem, der nicht hier ist, nur ein Kartoffel-Emoji.
Zeig das zehnte Foto in deiner Galerie und erzähl die Geschichte dazu.
Lies die letzte Nachricht vor, die du verschickt hast.
Sprich bis zu deinem nächsten Zug von dir nur in der dritten Person.`),
...zeilen(2, `
Zeig {B} deinen besten Flirtblick, ohne zu lachen.
Lies {B} die Speisen auf dem Tisch so verführerisch wie möglich vor.
Mach {B} einen Heiratsantrag mit einem Gegenstand vom Tisch.
Beschreibe dein Traumdate, ohne den Buchstaben E zu benutzen.
Denk dir für {B} ein Dating-Profil aus.
Sag deinen besten Anmachspruch, als wäre es eine Wettervorhersage.`)]
};
window.KARTEN.nie = window.KARTEN.nie.map(([s, t]) => [s, 'Ich hab noch nie ' + t]);

/* ---------- Nachschub. Stufe 3 = Spicy, ab 18 ---------- */
{
const plus = (k, stufe, text) => (KARTEN[k] ??= []).push(...zeilen(stufe, text).map(z => k === 'nie' ? [z[0], 'Ich hab noch nie ' + z[1]] : z));
/* Welche Karten zu einer Stufe gehören. Spicy lässt die harmlosen weg. */
window.PASSEND = (liste, lv) => { const a = liste.filter(c => c[0] <= lv && (lv < 3 || c[0] > 1)); return a.length ? a : liste.filter(c => c[0] < 3); };

plus('nie', 0, `
mich im Spiegel eines fremden Autos betrachtet, während jemand drinsaß.
eine Pfandflasche weggeworfen, weil ich zu faul war.
mit vollem Mund ans Telefon gegangen.
im Restaurant das Falsche bekommen und trotzdem aufgegessen.
so getan, als würde ich schlafen, um nicht aufstehen zu müssen.
ein Geschenk erst am selben Tag gekauft.
mich vor einer Spinne auf einen Stuhl gerettet.
beim Singen unter der Dusche erwischt worden.
zwei verschiedene Socken getragen und es erst abends gemerkt.
mein Passwort dreimal hintereinander falsch eingegeben.
einen Regenschirm irgendwo liegen lassen.
beim Kochen den Rauchmelder ausgelöst.
eine Fremdsprache gesprochen und etwas völlig Falsches gesagt.
im falschen Klassenzimmer oder Besprechungsraum gesessen.
eine Glastür übersehen.
an der Kasse gemerkt, dass ich kein Geld dabeihabe.
einem Kind beim Brettspiel absichtlich nicht den Sieg gegönnt.
mich im Freizeitpark vor einer Achterbahn gedrückt.
ein Haustier heimlich am Tisch gefüttert.
eine Bastelei als Kunst ausgegeben.
Schnee gegessen.
den Geburtstag eines guten Freundes vergessen.
mit einem Einkaufswagen eine Runde gedreht.
ein Buch nach zehn Seiten für immer weggelegt.
eine Mail ohne den angekündigten Anhang verschickt.
im Bus jemandem beim Telefonieren zugehört und mitgefiebert.
etwas im Internet bestellt und vergessen, dass es kommt.
beim Fotografieren aus Versehen die Selfie-Kamera angehabt und mich erschreckt.
ein Bett im Möbelhaus zu lange getestet.
eine Tasse Tee gemacht und kalt stehen lassen.
mich am Buffet dreimal angestellt.
ein Puzzle angefangen und nie beendet.
beim Kartenspielen heimlich in fremde Karten geschaut.
Zahnpasta auf dem Oberteil gehabt und bin trotzdem losgegangen.
einem Navi laut widersprochen.
mich beim Friseur gefreut und zu Hause geweint.
eine Hose getragen, die beim Bücken gerissen ist.
an Weihnachten vor der Bescherung ein Geschenk ertastet.
ein Rezept befolgt und etwas völlig anderes herausbekommen.
„Gleichfalls“ gesagt, als mir der Kellner guten Appetit gewünscht hat.`);
plus('nie', 1, `
auf einer Party in der Küche gestanden, bis alle anderen auch dort waren.
an einem Türsteher gescheitert.
meine Jacke im Club vergessen und nie zurückbekommen.
verkatert so getan, als hätte ich einen Magen-Darm-Infekt.
in einer Bar auf dem Tisch getanzt.
nachts jemanden angerufen und am Morgen gehofft, dass keiner drangegangen ist.
mich auf einer Feier im Bad versteckt, um kurz Ruhe zu haben.
eine Geschichte zum dritten Mal erzählt und sie jedes Mal größer gemacht.
mit fremden Leuten Brüderschaft getrunken.
aus einem Glas getrunken, das nicht meins war.
im Homeoffice eine Besprechung vom Bett aus gemacht.
beim Vorstellungsgespräch eine Fähigkeit erfunden.
mir ein Taxi geleistet, obwohl es nur zehn Minuten zu Fuß waren.
auf einem Firmenfest etwas gesagt, das am Montag alle wussten.
mit Straßenschuhen im Bett aufgewacht.
einen Strafzettel vor meiner Familie verheimlicht.
eine Freundschaftsanfrage zurückgezogen, weil sie peinlich war.
in einer fremden Wohnung den Badezimmerschrank geöffnet.
einen Streit gewonnen und danach gemerkt, dass ich falschlag.
im Urlaub Geld für etwas ausgegeben, das nie benutzt wurde.
bei einer Beerdigung lachen müssen.
ein Trinkspiel erfunden, das niemand verstanden hat.
auf einem Konzert den Text nur gemurmelt.
mich verkleidet und war als Einziger verkleidet.
nach einer Party fremde Sachen in meiner Tasche gefunden.
einen Kollegen gegrüßt und den ganzen Tag nach seinem Namen gesucht.
eine Ausrede benutzt, in der ein Haustier vorkam.
nachts den Kühlschrank leer gegessen und es jemand anderem zugeschoben.
mich vor dem Abwasch auf die Toilette gerettet.
eine Gruppe stummgeschaltet, in der jemand von hier ist.`);
plus('nie', 2, `
jemanden nur geküsst, um jemand anderen eifersüchtig zu machen.
auf einer Hochzeit mit jemandem von der Gästeliste geflirtet.
beim ersten Date schon an das letzte gedacht.
einen Korb bekommen und so getan, als wäre es ein Witz gewesen.
mich für ein Date dreimal umgezogen.
jemandem eine falsche Telefonnummer gegeben.
im Kino vom Film nichts mitbekommen, weil wir geknutscht haben.
mit jemandem etwas gehabt, den meine Freunde nicht leiden konnten.
eine Liebesnachricht mit Freunden zusammen formuliert.
beim Dating mein Alter geschummelt.
zwei Leute mit demselben Vornamen gedatet.
in jemanden aus dem Fitnessstudio verknallt gewesen.
nach einer Trennung sofort die Haare verändert.
eine Urlaubsliebe gehabt.
das Handy von einem Partner kontrolliert.
mit jemandem Schluss gemacht, ohne dabei zu sein.
auf ein Profilbild hereingefallen.
beim Kuss lachen müssen.
jemandem heimlich hinterhergeschaut und wurde dabei erwischt.
mich bei einem Date durchgefuttert und dann nicht mehr gemeldet.`);
plus('nie', 3, `
Sex im Auto gehabt.
beim Sex an jemand anderen gedacht.
einen One-Night-Stand gehabt.
Sex im Freien gehabt.
beim Sex erwischt worden.
einen Höhepunkt vorgetäuscht.
ein Nacktfoto verschickt.
Sextoys benutzt.
nackt gebadet, wo man es nicht durfte.
mit jemandem geschlafen, dessen Nachnamen ich bis heute nicht kenne.
Sex mit dem Ex gehabt.
auf einer Party Sex gehabt, während nebenan gefeiert wurde.
Handschellen oder Fesseln ausprobiert.
von jemandem an diesem Tisch heiß geträumt.
beim Sex so laut gewesen, dass sich Nachbarn beschwert haben.
Sex unter der Dusche versucht und es schnell bereut.
ein Rollenspiel im Schlafzimmer ausprobiert.
am Telefon oder per Chat Sex gehabt.
einen Dreier gehabt.
über einen Dreier ernsthaft nachgedacht.
Freundschaft Plus gehabt.
Unterwäsche irgendwo vergessen und nie zurückgeholt.
beim Sex aus dem Bett gefallen.
Sex im Büro oder am Arbeitsplatz gehabt.
Strip-Poker gespielt.
jemandem einen Striptease gezeigt.
in einem Stripclub gewesen.
Sex im Hotel gehabt und danach dem Zimmernachbarn begegnet.
einen Porno zu zweit geschaut.
Sex im Zelt gehabt und gehofft, dass die Wände dicker sind.
ohne Unterwäsche aus dem Haus gegangen.
an einem Strand mehr gemacht als nur gesonnt.
Sex im Gästezimmer von Freunden gehabt.
Essen mit ins Liebesspiel genommen.
beim Sex einen falschen Namen gesagt.
beim Sex ans Handy gegangen.
am Morgen danach das Frühstück ausgelassen, um schnell zu verschwinden.
am selben Tag zwei verschiedene Leute geküsst.
mir ein Outfit nur zum Ausziehen gekauft.
beim Sex einen Lachkrampf bekommen.`);

plus('wer', 0, `
Wer redet mit Pflanzen?
Wer hat den vollsten Kühlschrank und bestellt trotzdem?
Wer würde bei einer Quizshow an der ersten Frage scheitern?
Wer verläuft sich in einem Möbelhaus?
Wer weint bei Tierfilmen zuerst?
Wer macht aus einem Schnupfen ein Drama?
Wer würde aus Versehen eine Reise ins falsche Land buchen?
Wer hat als Kind am meisten Ärger gemacht?
Wer schneidet auf jedem Gruppenfoto eine Grimasse?
Wer braucht im Bad am längsten?
Wer würde einen Schatz finden und ihn versehentlich wegwerfen?
Wer kann kein Geheimnis über ein Geschenk für sich behalten?
Wer würde beim Camping als Erstes ins Hotel flüchten?
Wer spielt bei Brettspielen am ehrgeizigsten?
Wer hat die schrägsten Träume?
Wer würde sich mit einem Bären anfreunden wollen?
Wer schreibt „Bin gleich da“ und liegt noch im Bett?
Wer würde als Erstes auf einen Betrugsanruf hereinfallen?
Wer kocht so, dass danach die ganze Küche renoviert werden muss?
Wer hätte in der Schule die besten Spickzettel gebaut?
Wer rettet jeden Käfer?
Wer würde bei „Wer wird Millionär?“ den Telefonjoker anschreien?
Wer nimmt vom letzten Stück immer nur die Hälfte?
Wer kauft im Schlussverkauf Dinge, die niemand braucht?
Wer würde als König oder Königin das seltsamste Gesetz erlassen?
Wer schläft auch im Stehen ein?
Wer erzählt Witze und vergisst die Pointe?
Wer lebt in zehn Jahren auf einem Bauernhof?
Wer würde sich vor einer Taube erschrecken?
Wer sagt „nur eine Folge“ und schaut die ganze Staffel?`);
plus('wer', 1, `
Wer gibt als Erstes eine Runde für alle aus und bereut es morgen?
Wer schließt heute noch Freundschaft mit wildfremden Leuten?
Wer landet nach einer Feier in der falschen Stadt?
Wer postet heute etwas, das morgen gelöscht wird?
Wer würde sich mit einem Türsteher anlegen?
Wer verliert heute Nacht irgendetwas Wichtiges?
Wer würde sich spontan ein Tattoo stechen lassen?
Wer redet mit zwei Gläsern plötzlich perfekt Englisch?
Wer würde für Geld bei einer peinlichen Fernsehshow mitmachen?
Wer lästert am elegantesten?
Wer hat die besten Ausreden für den Chef?
Wer ist morgen am schlimmsten verkatert?
Wer bestellt nachts um drei noch Essen für zehn Personen?
Wer wird auf Partys immer zum DJ und hört nicht mehr auf?
Wer hält heute noch eine rührselige Rede?
Wer hätte am ehesten ein geheimes Doppelleben?
Wer würde bei einem Polizeiverhör als Erstes alles gestehen?
Wer kann heute Nacht nicht mehr geradeaus laufen?
Wer sagt „ein letztes Glas“ und meint es nie?
Wer würde den eigenen Junggesellenabschied verschlafen?`);
plus('wer', 2, `
Wer hatte die meisten Dates in diesem Jahr?
Wer bekommt am schnellsten die Nummer einer fremden Person?
Wer würde in Las Vegas spontan heiraten?
Wer verguckt sich immer in die Falschen?
Wer hat am längsten für jemanden geschwärmt, ohne etwas zu sagen?
Wer küsst vermutlich am besten?
Wer schreibt die längsten Nachrichten nach einem Date?
Wer war schon mal in jemanden an diesem Tisch verknallt?
Wer wird am schnellsten eifersüchtig?
Wer würde beim Speed-Dating die schrägste Frage stellen?
Wer hat die dramatischste Trennung hinter sich?
Wer würde den eigenen Partner in einer Kuppelshow suchen?`);
plus('wer', 3, `
Wer hat die schmutzigste Fantasie?
Wer hatte schon an den ungewöhnlichsten Orten Sex?
Wer ist im Bett am lautesten?
Wer hat die größte Spielzeugsammlung im Nachttisch?
Wer würde als Erstes bei einem Dreier zusagen?
Wer hat die heißesten Fotos auf dem Handy?
Wer übernimmt im Bett am liebsten das Kommando?
Wer lässt sich am liebsten verführen?
Wer hätte den besten Striptease drauf?
Wer hat heute noch Sex?
Wer hatte die meisten One-Night-Stands?
Wer würde am ehesten nackt baden gehen?
Wer kann am besten verführerisch schauen?
Wer trägt heute die heißeste Unterwäsche?
Wer schreibt die versautesten Nachrichten?
Wer würde sich am ehesten beim Sex erwischen lassen?
Wer hat am ehesten einen geheimen Fetisch?
Wer würde sich für ein Aktbild malen lassen?
Wer hat die beste Ausdauer?
Wer ist brav im Alltag und wild im Schlafzimmer?
Wer würde an einem Strand der Versuchung nicht widerstehen?
Wer verführt mit nur einem einzigen Satz?
Wer hat am ehesten schon mal Freundschaft Plus gehabt?
Wer würde bei Strip-Poker absichtlich verlieren?
Wer würde sich am ehesten fesseln lassen?
Wer kennt die meisten Stellungen mit Namen?
Wer würde am ehesten ein Swinger-Hotel buchen, aus Versehen oder nicht?
Wer hält es am längsten ohne Sex aus?
Wer hatte das heißeste Jahr?
Wer flüstert die besten Sachen ins Ohr?`);

plus('eod', 0, `
Immer zu warm angezogen|Immer zu kalt angezogen
Ein Pinguin als Mitbewohner|Ein Papagei, der alles nachplappert
Nur noch mit den Händen essen|Nur noch mit Stäbchen essen
Nie wieder Pommes|Nie wieder Pizza
Jeden Morgen um fünf aufstehen|Nie vor drei Uhr nachts schlafen
Ein Haus am Meer|Eine Hütte in den Bergen
Ein Leben ohne Internet|Ein Leben ohne warmes Essen
Zehn Geschwister|Gar keine Verwandten
Immer die Wahrheit sagen|Immer lügen müssen
Haare wie Pumuckl|Schuhe wie ein Clown
Einen Tag lang ein Hund sein|Einen Tag lang ein Adler sein
Alles süß essen|Alles salzig essen
Zeit anhalten|Zeit zurückdrehen
Nur Rückwärtsgehen|Nur Hüpfen
Jeden Tag Regen|Jeden Tag 40 Grad
Ein Schloss ohne Heizung|Eine kleine Wohnung mit Whirlpool
Nie wieder Zähne putzen müssen|Nie wieder Haare waschen müssen
Immer der Kleinste im Raum|Immer der Größte im Raum
Fünf Minuten berühmt|Fünf Tage unsichtbar
Silvester im Schnee|Silvester am Strand
Alle Bücher der Welt gelesen|Alle Filme der Welt gesehen
Ein Roboter, der kocht|Ein Roboter, der aufräumt
Nie wieder Hausarbeit|Nie wieder Papierkram
Eine Stimme wie Micky Maus|Eine Stimme wie Darth Vader
Reise in den Weltraum|Reise zum tiefsten Punkt im Meer
Ständig Schluckauf|Ständig niesen müssen
Jeden Freitag Karaoke|Jeden Sonntag Marathon
Nur noch Briefe schreiben|Nur noch Sprachnachrichten schicken
Mit einem Dino frühstücken|Mit Napoleon zu Abend essen
Das Ende jedes Films kennen|Nie das Ende eines Films sehen`);
plus('eod', 1, `
Nie wieder Bier|Nie wieder Wein
Deine Playlist läuft auf jeder Party|Du darfst nie die Musik aussuchen
Kater ohne Party|Party ohne Schlaf danach
Alle wissen dein Gehalt|Alle wissen dein Gewicht
Ein Monat ohne Handy|Ein Monat ohne Freunde
Dein Chef folgt dir überall|Deine Mutter kommentiert alles
Im Schlafanzug zur Arbeit|Im Anzug ins Bett
Eine Nacht im Gefängnis|Eine Nacht im Spukhaus
Aus dem Club fliegen|Gar nicht erst reinkommen
Immer fahren müssen|Immer die Rechnung zahlen
Mit dem Ex im Aufzug feststecken|Mit dem Chef in der Sauna sitzen
Alle Nachrichten mit Tippfehlern|Jede Nachricht geht zuerst an die falsche Person
Betrunken bei der eigenen Rede|Nüchtern beim Junggesellenabschied
Peinliches Video geht viral|Niemand kennt je deinen Namen
Jeden Tag Montag|Jeden Samstag arbeiten
Beste Party verpassen|Auf der schlechtesten festsitzen
Nie wieder feiern|Nie wieder verreisen
Beim Lästern erwischt werden|Beim Schummeln erwischt werden`);
plus('eod', 2, `
Große Liebe ohne Geld|Viel Geld ohne Liebe
Nie wieder flirten|Nie wieder tanzen
Partner, der schnarcht|Partner, der nachts redet
Der Ex kommt zur Hochzeit|Der Ex hält die Rede
Einen Kuss vor allen|Ein Geständnis vor allen
Alle Dates im Fitnessstudio|Alle Dates bei deinen Eltern
Zusammenziehen nach einem Monat|Getrennte Wohnungen für immer
Liebesbrief laut vorlesen|Liebeslied laut vorsingen
Fernbeziehung mit dem Traumtyp oder der Traumfrau|Alltag mit jemand Nettem
Beim ersten Date bekleckern|Beim ersten Date einschlafen
Dein Partner liest deine Gedanken|Du liest die Gedanken deines Partners
Vom Schwarm ignoriert werden|Vom Schwarm „Kumpel“ genannt werden
Eine Affäre beichten|Eine Affäre herausfinden
Nur noch Dating-Apps|Nur noch Ansprechen auf der Straße`);
plus('eod', 3, `
Licht an|Licht aus
Morgensex|Nachtsex
Oben|Unten
Langsam und lange|Schnell und wild
Ein Jahr ohne Sex|Ein Jahr ohne Handy
Sex im Auto|Sex im Freien
Fesseln|Gefesselt werden
Dirty Talk|Kein einziges Wort
Dessous|Gar nichts
Dreier|Partnertausch
Erwischt werden|Jemanden erwischen
Nie wieder küssen beim Sex|Nie wieder Vorspiel
Striptease geben|Striptease bekommen
Heiße Fotos schicken|Heiße Fotos bekommen
Beste Nacht deines Lebens, einmalig|Zehn Jahre ganz guter Sex
Unter der Dusche|Auf dem Küchentisch
Augenbinde|Handschellen
Freundschaft Plus|One-Night-Stand
Führen|Führen lassen
Massage mit Happy End|Romantisches Essen mit Happy End
Deine Eltern hören dich|Du hörst deine Eltern
Falschen Namen stöhnen|Falschen Namen hören
Sexchat an die Chefin geschickt|Sexchat in die Familiengruppe geschickt
Immer nur im Bett|Nie wieder im Bett
Rollenspiel mit Uniform|Rollenspiel als Fremde an der Bar
Sex am Strand|Sex im Whirlpool
Zu laut|Zu leise
Kussspuren am Hals|Kratzspuren am Rücken
Spielzeug aussuchen|Spielzeug überraschend bekommen
Mit dem heißesten Ex noch eine Nacht|Mit deinem Promi-Schwarm nur ein Kuss`);

plus('bombe', 0, `
Dinge, die man im Bad findet
Obstsorten
Hauptstädte
Vornamen mit A
Vornamen mit S
Tiere im Wasser
Vögel
Dinge, die man im Schnee machen kann
Brettspiele
Kinderserien
Disneyfilme
Eissorten
Dinge, die blau sind
Dinge, die rund sind
Schulfächer
Körperteile
Kleidungsstücke
Dinge, die fliegen
Brotbeläge
Gewürze
Flüsse
Blumen
Hunderassen
Dinge, die man im Koffer vergisst
Fußballvereine
Bands
Dinge im Klassenzimmer
Berufe im Krankenhaus
Dinge, die man auf dem Weihnachtsmarkt kauft
Filme mit einer Zahl im Titel
Dinge, die laut sind
Dinge, die weich sind
Dinge, die Kinder sammeln
Suppen
Kuchen und Torten
Nudelsorten
Werkzeuge
Möbelstücke
Möglichkeiten, sich fortzubewegen
Dinge, die man nicht waschen sollte
Dinge, die nach Urlaub riechen
Bundesländer
Inseln
Dinge am Strand
Sätze, die Lehrer sagen
Sätze, die Eltern sagen
Dinge, die man heimlich isst
Dinge, vor denen man Angst hat
Gründe, zu spät ins Bett zu gehen
Dinge, die man Nachbarn leiht
Dinge, die man zu Hause nie findet
Schlechte Geschenke
Wörter mit „Schnee“
Wörter mit „Haus“
Dinge, die im Dunkeln leuchten
Dinge, die kleben
Dinge, die man auf Raclette legen kann
Cocktails
Apps auf deinem Handy
Farben
Olympische Sportarten
Fast-Food-Ketten
Dinge, die weniger als einen Euro kosten
Ausreden, nicht zum Sport zu gehen
Dinge, die man bei einem Stromausfall braucht`);
plus('bombe', 3, `
Orte, an denen man Sex haben kann
Kosenamen im Bett
Dinge, die man beim Sex nicht sagen sollte
Dinge im Nachttisch
Körperstellen, an denen man gern geküsst wird
Stellungen
Gründe, das Licht auszulassen
Dinge aus dem Erotikshop
Schlechte Anmachsprüche
Wörter für Sex
Wörter für Busen
Wörter für das beste Stück
Essen, das sich fürs Schlafzimmer eignet
Rollenspiel-Rollen
Filme mit heißen Szenen
Was man nach einem One-Night-Stand sagt
Ausreden, um kein zweites Mal zu treffen
Promis, die man nicht von der Bettkante stoßen würde
Lieder für heiße Stunden
Dinge, die die Stimmung sofort ruinieren
Kleidungsstücke, die man gern auszieht
Orte, an denen man auf keinen Fall Sex haben sollte
Geräusche aus dem Schlafzimmer
Dinge, die man auf einem heißen Foto tragen kann
Eigenschaften, die sexy sind
Berufe, die sexy sind
Dinge, mit denen man jemanden verführt
Gründe, warum das Bett quietscht
Was man in der Hochzeitsnacht nicht tun sollte
Dinge, die man mit Schlagsahne machen kann`);

plus('stirn', 0, `
Pommes
Regenschirm
Schneemann
Adventskalender
Feuerwehrmann
Meerjungfrau
Dinosaurier
Vogelscheuche
Kopfstand
Luftgitarre
Kreuzfahrt
Zuckerwatte
Kamel
Pizzabote
Sandburg
Wasserrutsche
Hochzeitstorte
Dirigent
Pirat
Nikolaus
Batman
Pumuckl
Biene Maja
Schneewittchen
Der Grinch
Shrek
Mona Lisa
Albert Einstein
Heidi Klum
Helene Fischer
Thomas Gottschalk
Charlie Chaplin
Obelix
Tarzan
Zorro
Marilyn Monroe
Freiheitsstatue
Eiffelturm
Oktoberfest
Weihnachtsmarkt
Kopfkissen
Waschmaschine
Klobürste
Taschenlampe
Wäscheklammer
Rolltreppe
Kaffeemaschine
Navigationsgerät
Fahrkartenkontrolleur
Schwimmflügel
Seifenblasen
Hula-Hoop-Reifen
Schneckenhaus
Stinktier
Ameisenbär
Waschbär
Eisbär
Hummer
Storch
Zebra
Maulwurf
Tennis
Bogenschießen
Judo
Gewichtheben
Ballett
Angeln
Bungee-Sprung
Limbo
Geburt
Junggesellenabschied
Sonnenaufgang
Wahrsagerin
Zahnfee
Osterhase
Sushi
Knoblauch
Brezel
Tannenbaum
Erkältung`);
plus('stirn', 3, `
Handschellen
Striptease
Kondom
Quickie
Dirty Talk
Augenbinde
Vibrator
Nacktbaden
Knutschfleck
Vorspiel
One-Night-Stand
Dreier
Strip-Poker
Dessous
Stringtanga
Pole Dance
FKK-Strand
Zungenkuss
Schlagsahne
Kamasutra
Peitsche
Lapdance
Orgasmus
Swingerclub
Seitensprung
Sexting
Freundschaft Plus
Löffelchen
Reizwäsche
Blind Date
Erotikshop
Massageöl
Playboy
Latex
Strapse
Rote Rosen
Whirlpool
Dekolleté
Walk of Shame
Hochzeitsnacht`);
plus('imp', 3, `
Handschellen|Schlafzimmer
Augenbinde|Schlafzimmer
Kondom|Schlafzimmer
Vibrator|Schlafzimmer
Massageöl|Schlafzimmer
Matratze|Schlafzimmer
Nachttisch|Schlafzimmer
Gleitgel|Schlafzimmer
Striptease|Verführung
Dirty Talk|Verführung
Zungenkuss|Verführung
Knutschfleck|Verführung
Lapdance|Verführung
Vorspiel|Verführung
Kerzenlicht|Verführung
Nacktfoto|Verführung
Dessous|Kleidung
Strapse|Kleidung
Stringtanga|Kleidung
Latex|Kleidung
Boxershorts|Kleidung
Bademantel|Kleidung
FKK-Strand|Ort
Erotikshop|Ort
Stundenhotel|Ort
Swingerclub|Ort
Whirlpool|Ort
Rücksitz|Ort
Umkleidekabine|Ort
Stripclub|Ort
Quickie|Abenteuer
One-Night-Stand|Abenteuer
Dreier|Abenteuer
Seitensprung|Abenteuer
Nacktbaden|Abenteuer
Strip-Poker|Abenteuer
Rollenspiel|Abenteuer
Orgasmus|Höhepunkt
Schlagsahne|Essen
Erdbeeren|Essen`);

plus('wahrheit', 0, `
Welchen Berufswunsch hattest du als Kind?
Was kannst du, das hier niemand weiß?
Welches Essen hast du nur aus Höflichkeit aufgegessen?
Wovor hast du Angst, obwohl es albern ist?
Was war dein schlechtester Haarschnitt?
Welche Regel aus deiner Kindheit fandest du völlig ungerecht?
Was würdest du mit einer Million als Erstes tun?
Welchen Film kannst du fast auswendig?
Was hast du zuletzt kaputt gemacht?
Wem am Tisch würdest du deinen Hausschlüssel geben?
Was war dein schönster Urlaub?
Welche App raubt dir die meiste Zeit?
Worauf bist du dieses Jahr stolz?
Was hast du zuletzt heimlich gegessen?
Welche Eigenschaft von {B} hättest du gern?
Was war das Mutigste, das du je gemacht hast?
Was würdest du deinem jüngeren Ich raten?
Wann hast du dich zuletzt so richtig blamiert?
Welchen Spitznamen hattest du und warum?
Was ist dein seltsamstes Einschlafritual?
Was war dein erster Eindruck von {B}?
Welches Tier wärst du und warum?
Was schiebst du seit Monaten vor dir her?
Welcher Moment mit jemandem hier bleibt dir für immer?`);
plus('wahrheit', 1, `
Was war dein schlimmster Kater?
Wann warst du zuletzt krankgemeldet, ohne krank zu sein?
Wer hier wäre dein Notfallkontakt nach einer wilden Nacht?
Was steht in deinem peinlichsten Chatverlauf?
Welche Lüge über dich glauben die meisten?
Was hast du schon mal mitgehen lassen?
Wofür würdest du dich bei jemandem hier gern entschuldigen?
Welche Party hättest du lieber verpasst?
Was hast du über einen Chef gedacht, aber nie gesagt?
Welches Geheimnis hast du schon mal aus Versehen verraten?
Was war deine teuerste dumme Idee?
Wen hier würdest du im Zombiefilm zuerst opfern?
Was würdest du sofort von deinem Handy löschen, wenn es alle sehen könnten?
Welche Ausrede benutzt du am häufigsten?
Wen hast du dieses Jahr heimlich stummgeschaltet?
Was war das Verrückteste, das du nach Mitternacht getan hast?`);
plus('wahrheit', 2, `
Wie viele Leute hast du schon geküsst?
Was war dein romantischster Moment?
Was ist für dich beim Daten ein sofortiges Nein?
Hast du noch Gefühle für jemanden, von dem du es nicht sagen würdest?
Was war dein peinlichster Kuss?
Wen hast du zuletzt online heimlich angeschaut?
Hattest du schon mal zwei Schwärme gleichzeitig?
Was ist deine Masche, wenn dir jemand gefällt?
Wer hat dir zuletzt Herzklopfen gemacht?
Warum ging deine letzte Beziehung oder Liebelei zu Ende?
Was findest du an anderen sofort anziehend?
Welche Nachricht von einem Ex hast du noch gespeichert?`);
plus('wahrheit', 3, `
Was war der verrückteste Ort, an dem du Sex hattest?
Welche Fantasie hast du noch niemandem erzählt?
Was macht dich sofort an?
Was war dein peinlichster Moment im Bett?
Oben oder unten, und warum?
Wovon war dein letzter heißer Traum?
Was würdest du im Bett gern einmal ausprobieren?
Was war dein bester One-Night-Stand?
Hast du schon mal etwas vorgetäuscht?
Mit wie vielen Leuten hast du geschlafen? Schätzen zählt.
Was ist an dir laut anderen besonders gut im Bett?
Welches Spielzeug hast du schon benutzt?
Wo wirst du am liebsten geküsst?
Was geht für dich im Bett gar nicht?
Wann hattest du zuletzt Sex?
Bist du eher laut oder eher leise?
Würdest du bei einem Dreier mitmachen, und wenn ja, unter welcher Bedingung?
Welches Kompliment im Bett hast du nie vergessen?
Hast du schon mal Nacktfotos verschickt, und wie kamen sie an?
Welcher Promi dürfte eine Nacht bei dir bleiben?
Wann wurdest du schon mal beim Sex erwischt?
Was ziehst du an, wenn du jemanden verführen willst?
Was war das Heißeste, das dir je jemand geschrieben hat?
Bei welchem Lied wird dir sofort heiß?`);

plus('pflicht', 0, `
Balanciere einen Löffel auf der Nase, zehn Sekunden lang.
Sprich eine Minute lang nur in Reimen.
Sing „Stille Nacht“ wie ein Rockstar.
Lauf wie ein Model einmal um den Tisch.
Erzähl einen Witz. Lacht niemand, machst du noch einen.
Mach die Geräusche eines Flughafens nach.
Zeichne {B} in 20 Sekunden mit geschlossenen Augen.
Sprich bis zu deinem nächsten Zug mit einem Akzent deiner Wahl.
Iss einen Bissen, ohne deine Hände zu benutzen.
Mach zehn Kniebeugen und zähl auf einer Fremdsprache mit.
Tausch bis zu deinem nächsten Zug den Platz mit {B}.
Erfinde einen Werbespruch für {B}.
Stell pantomimisch dar, was du heute gemacht hast.
Sag einen Zungenbrecher dreimal fehlerfrei auf.
Mach eine Statue nach, bis du wieder dran bist oder lachst.
Halte eine Lobrede auf den Kartoffelsalat.
Sprich 30 Sekunden ohne „und“ über deinen Tag.
Erfinde mit {B} einen geheimen Handschlag.
Moonwalke einmal durch den Raum.
Lass die anderen dir ein Wort geben und bau es unauffällig in jeden Satz ein.
Sing deinen nächsten Satz wie in einer Oper.
Mach ein Selfie mit dem verrücktesten Gesicht, das du kannst.
Erzähl die Handlung deines Lieblingsfilms in 15 Sekunden.
Bring auf alle am Tisch einen Toast in Reimform aus.`);
plus('pflicht', 1, `
Lass {B} eine harmlose Nachricht an einen Kontakt deiner Wahl diktieren.
Zeig den letzten Screenshot auf deinem Handy.
Ruf jemanden an und wünsch ihm singend ein frohes neues Jahr.
Tanz 20 Sekunden ohne Musik, als wärst du allein im Club.
Lies deine letzten drei Suchanfragen vor.
Trag bis zu deinem nächsten Zug ein Kleidungsstück verkehrt herum.
Erzähl deine peinlichste Partygeschichte.
Verteil an alle am Tisch einen Titel, zum Beispiel „Königin der Ausreden“.
Stell dein Handy laut, bis du wieder dran bist. Jede Nachricht wird vorgelesen.
Lass {B} entscheiden, was du als Nächstes trinkst.
Mach die Partybewegungen von {B} nach.
Verrate deine Bildschirmzeit von heute.
Sprich wie ein Türsteher, bis jemand mit dir diskutiert.
Halte die Rede, die du auf der Hochzeit von {B} halten würdest.
Spiel nach, wie du nachts betrunken nach Hause kommst.
Lass den Tisch dein neues Profilbild für eine Stunde aussuchen.`);
plus('pflicht', 2, `
Flirte 30 Sekunden lang mit einer Flasche.
Sag {B}, was dir an ihm oder ihr am besten gefällt.
Lies deine letzte Nachricht mit erotischer Stimme vor.
Spiel mit {B} das schlimmste erste Date der Welt.
Schau {B} 20 Sekunden in die Augen, ohne wegzuschauen.
Sing {B} eine Zeile aus einem Liebeslied vor.
Erkläre, warum du ein guter Fang bist. 30 Sekunden.
Zeig allen, wie du dich an der Bar anschleichst.
Frag {B} nach der Nummer, so charmant du kannst.
Tanz mit {B} einen langsamen Tanz, wenn {B} mag.
Erfinde einen Kosenamen für jede Person am Tisch.
Spiel eine Telenovela-Trennung mit {B}.`);
plus('pflicht', 3, `
Stöhn ein Weihnachtslied deiner Wahl. Eine Strophe reicht.
Lies die Zutaten von irgendetwas auf dem Tisch so vor, dass es allen heiß wird.
Zieh ein Kleidungsstück aus, das du gern loswerden willst. Eine Socke zählt.
Flüstere {B} deine heißeste Fantasie ins Ohr, wenn {B} sie hören will.
Zeig deinen besten Hüftschwung, 15 Sekunden lang.
Gib {B} eine Nackenmassage bis zum nächsten Zug, wenn {B} mag.
Beschreib deine Lieblingsstellung, ohne ein einziges Körperteil zu nennen.
Spiel den Anfang einer Striptease-Nummer, ohne etwas auszuziehen.
Küss {B} auf die Wange oder den Hals, wenn {B} einverstanden ist.
Iss etwas so verführerisch wie möglich.
Sag {B} den schmutzigsten Satz, der dir einfällt, mit ernster Miene.
Spiel mit einem Gegenstand vom Tisch einen erotischen Werbespot.
Verrate die Farbe deiner Unterwäsche.
Mach das Geräusch, das deine Nachbarn von dir kennen.
Stell mit Händen und Füßen eine Stellung dar, bis jemand sie errät.
Setz dich bis zum nächsten Zug auf den Schoß von {B}, wenn {B} mag.
Erfinde den Titel eines Erotikfilms über diesen Abend.
Lass den Tisch raten, was dich anmacht. Bei der richtigen Antwort trinken alle.
Lies die letzte Nachricht deines Schwarms oder Partners erotisch vor.
Tanz {B} 20 Sekunden an, wenn {B} mag.
Beichte deine wildeste Nacht in genau drei Sätzen.
Sprich bis zu deinem nächsten Zug wie eine Erotik-Hotline.
Gib deiner besten Nacht eine Bewertung wie im Internet, mit Sternen.
Bewerte dich selbst als Liebhaber oder Liebhaberin und lass {B} widersprechen.`);

/* Zusatzkarten, die nur im Modus mit einem Handy bei „Ich hab noch nie“ vorkommen */
const Z = window.EXTRA = {aufgabe: [], duell: [], regel: [], leer: []};
const extra = (k, stufe, text) => Z[k].push(...zeilen(stufe, text));
extra('aufgabe', 0, `
{A}, balanciere etwas auf dem Kopf, bis die nächste Karte vorbei ist.
{A}, erfinde einen Trinkspruch, in dem {B} vorkommt.
{A}, mach ein Geräusch. Die anderen raten, was es ist.
{A}, erklär {B} in 20 Sekunden ein Spiel, das es nicht gibt.
{A}, zähl zehn Dinge auf, die man in {B}s Kühlschrank findet.
{A}, sprich eine Runde lang wie ein Roboter.`);
extra('aufgabe', 1, `
{A}, lies deine letzte Nachricht vor, als wäre sie eine Eilmeldung.
{A}, zeig dein bestes Tanz-Solo. Zehn Sekunden.
{A}, verrate, wen du hier als Erstes anrufen würdest, wenn du im Gefängnis sitzt.
{A}, erfinde ein Gerücht über {B}, das niemand glaubt.`);
extra('aufgabe', 2, `
{A}, schreib laut ein Dating-Profil für {B}.
{A}, mach {B} das schönste Kompliment des Abends.
{A}, verrate deinen schlechtesten Anmachspruch.`);
extra('aufgabe', 3, `
{A}, verrate den heißesten Ort auf deiner Wunschliste.
{A}, stöhn den Namen eines Käses. Der Tisch vergibt Punkte.
{A}, erzähl deine peinlichste Bettgeschichte in drei Sätzen.
{A}, flüstere {B} etwas Unanständiges zu. {B} darf entscheiden, ob es alle hören.
{A}, sag, was du an {B} am heißesten findest.
{A}, beschreib eine perfekte Nacht mit nur fünf Wörtern.
{A}, zeig deinen Schlafzimmerblick. Lacht jemand, trinkst du.
{A}, erfinde einen Künstlernamen für {B} als Stripperin oder Stripper.`);
extra('duell', 0, `
{A} gegen {B}: Wer summt länger, ohne Luft zu holen?
{A} gegen {B}: Daumenringen, eine Runde.
{A} gegen {B}: Nennt abwechselnd Tiere. Wer zögert, verliert.
{A} gegen {B}: Wer macht das lustigere Gesicht? Der Tisch entscheidet.
{A} gegen {B}: Wer schätzt genauer, wie viele Sekunden 20 sind?`);
extra('duell', 1, `
{A} gegen {B}: Wer hat mehr ungelesene Nachrichten?
{A} gegen {B}: Wer kennt mehr Schnäpse? Abwechselnd nennen.
{A} gegen {B}: Wer hat die peinlichere Partygeschichte?`);
extra('duell', 3, `
{A} gegen {B}: Wer hat den heißeren Blick? Der Tisch entscheidet.
{A} gegen {B}: Nennt abwechselnd Stellungen. Wer zögert, verliert.
{A} gegen {B}: Wer stöhnt überzeugender? Der Tisch entscheidet.
{A} gegen {B}: Nennt abwechselnd Orte für Sex. Wer zögert, verliert.
{A} gegen {B}: Wer sagt den schmutzigsten Satz, ohne zu lachen?`);
extra('regel', 0, `
Niemand darf mehr „nein“ sagen.
Getrunken wird nur noch mit der linken Hand.
Namen sind verboten. Alle brauchen Spitznamen.
Wer lacht, muss sich verbeugen.
Vor jeder Frage muss „Mit Verlaub“ gesagt werden.`);
extra('regel', 1, `
Das Wort „trinken“ ist verboten.
Wer flucht, macht {A} ein Kompliment.`);
extra('regel', 3, `
Jeder Satz an {A} endet mit „du heißes Stück“.
Vor jedem Schluck wird jemandem verführerisch zugezwinkert.
Das Wort „Sex“ ist verboten. Findet Umschreibungen.`);
extra('leer', 0, `
{A}, erzähl, was du nächstes Jahr unbedingt erleben willst.
{A}, verrate ein Talent, das niemand erwartet.
{A}, nenn drei Dinge, für die du heute dankbar bist.`);
}
