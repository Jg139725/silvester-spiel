/* Kartenstapel. Zeilen je Stufe: 0 Familie, 1 Party, 2 Frech. „|“ trennt Teile einer Karte. */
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
