// Unter jedem Tool: „So funktioniert es · Rechenbeispiel · Häufige Fehler“ (Deutsch). Zahlen mit der Rechnerlogik geprüft.
import type { ToolNotes } from './types';

const de: ToolNotes = {
  labels: { how: 'So funktioniert es', example: 'Rechenbeispiel', mistakes: 'Häufige Fehler' },
  notes: {
    'text-compare': {
      how: ["Der Text wird in Stücke zerlegt: Zeilen, Wörter oder einzelne sichtbare Zeichen (ein Emoji oder ein Buchstabe mit Akzent zählt als eins). Windows-Zeilenumbrüche (CRLF) und Mac-/Linux-Umbrüche gelten als gleich.", "Eine Tabelle der längsten gemeinsamen Folge wird gefüllt und vom Anfang an abgelaufen, daraus entsteht eine Liste aus unveränderten, entfernten und hinzugefügten Stücken. Identische Teile ganz am Anfang und Ende werden vorher übersprungen, um Arbeit zu sparen."],
      example: "Originalzeilen „rot“, „grün“, „blau“ und geänderte Zeilen „rot“, „gelb“, „blau“: Das Ergebnis behält 2 Zeilen, entfernt „grün“ und fügt „gelb“ hinzu. Vergleichst du „Ich mag Katzen“ mit „Ich liebe Katzen“ nach Wörtern, wird „mag“ entfernt und „liebe“ hinzugefügt.",
      mistakes: ["Lange Dokumente zeichenweise vergleichen: Das Ergebnis ist schwer lesbar. Beginne mit Zeilen oder Wörtern.", "Leerzeichen am Zeilenende oder andere Zeilenumbrüche übersehen. Schalte „Überzählige Leerzeichen ignorieren“ ein, wenn sich nur der Abstand geändert hat.", "Das Ergebnis für die einzig mögliche Darstellung halten. Bei einem umgeschriebenen Absatz markiert ein anderes Tool eventuell etwas anders."],
    },
    'fuel-economy': {
      how: ["Der Verbrauch wird zuerst in Liter pro 100 km umgerechnet und dann in die gewünschte Einheit: km/l = 100 ÷ (l/100 km), US-mpg = 235,2146 ÷ (l/100 km), UK-mpg = 282,4809 ÷ (l/100 km).","Kraftstoff = Strecke in km × l/100 km ÷ 100. Kosten = Kraftstoff ÷ (Liter der Preiseinheit) × Preis. Meilen werden mit 1,609344 km umgerechnet."],
      example: "8 l/100 km entsprechen 12,5 km/l, rund 29,4 US-mpg und 35,3 UK-mpg. Eine Fahrt von 500 km braucht 500 × 8 ÷ 100 = 40 l; bei 1,50 pro Liter kostet sie 60. Wer 500 km gefahren ist und 35 l nachgetankt hat, liegt bei 35 ÷ 500 × 100 = 7 l/100 km.",
      mistakes: ["US-mpg und UK-mpg miteinander vergleichen: Dasselbe Auto weicht um etwa 20 % ab.","l/100 km und km/l gleich lesen: Bei der einen Angabe ist niedrig gut, bei der anderen hoch.","Die Preiseinheit falsch wählen (pro Liter oder pro Gallone). Prüfe „Der Preis gilt“."],
    },
    'time-zone-converter': {
      how: ["Mit den Zeitzonendaten Ihres Browsers ermittelt das Tool den UTC-Versatz der Ausgangsstadt zum eingegebenen Datum und rechnet die Zeit in UTC um. Danach wird der jeweilige Versatz jeder Stadt angewendet.", "Der Unterschied zwischen zwei Städten ist die Differenz ihrer UTC-Versätze. Da sich der Versatz mit dem Datum ändern kann, wird er für das gewählte Datum neu berechnet."],
      example: "9:00 Uhr in Seoul am 24. Dezember 2026 sind in London 0:00 Uhr am selben Tag, in New York 19:00 Uhr am Vortag (Mittwoch, 23. Dezember), in Kolkata 5:30 Uhr und in Sydney 11:00 Uhr. Dieselben 9:00 Uhr in Seoul am 1. Juli 2026 sind in New York 20:00 Uhr am 30. Juni – 13 statt der 14 Stunden im Winter.",
      mistakes: ["Die Zeitverschiebung als feste Zahl im Kopf behalten. Wo Sommerzeit gilt, kann sie sich je nach Jahreszeit um eine Stunde ändern – rechnen Sie für das echte Datum.", "Das Datum übersehen. Eine passende Uhrzeit kann in der anderen Stadt auf den Vor- oder Folgetag fallen.", "Nur die Arbeitszeit der anderen Person beachten. Suchen Sie Zeiten, bei denen beide Städte „Arbeitszeit“ anzeigen."],
    },
    'date-calculator': {
      how: ["Jedes Datum wird in eine fortlaufende Tagesnummer ab einem festen Startpunkt umgewandelt, daher verschieben Sommerzeit und Zeitzonen das Ergebnis nicht. Die Tage zwischen zwei Daten sind die Differenz der Nummern.","Jahre, Monate und Tage werden im Kalender bestimmt: Zum Startdatum werden ganze Monate addiert, solange das Enddatum nicht überschritten wird, die übrigen Tage werden gezählt. Arbeitstage zählen ohne Samstage und Sonntage."],
      example: "Startet man am 17. Dezember 2026 (Donnerstag) und addiert 100 Tage, ergibt das den 27. März 2027, einen Samstag. Der Abstand beträgt 14 Wochen und 2 Tage, im Kalender 3 Monate und 10 Tage, und enthält 72 Arbeitstage, weil Feiertage nicht abgezogen werden. Vom 17. bis 24. Dezember 2026 sind es 7 Tage, mit Endtag 8.",
      mistakes: ["Ersten und letzten Tag von Hand mitzählen und einen Tag mehr erhalten als der Rechner. Erst klären, ob der Endtag zählt, dann das Kontrollkästchen nutzen.","30 Tage als einen Monat behandeln. Monate haben 28 bis 31 Tage, „einen Monat später“ und „30 Tage später“ sind oft verschiedene Tage.","Die Zahl der Arbeitstage als Werktage im Betrieb lesen. Feiertage und betriebsfreie Tage sind nicht abgezogen."],
    },
    'qr-code': {
      how: ["Der Text wird in Bytes umgewandelt (UTF-8, daher gehen Umlaute, Koreanisch, Japanisch und Emojis) und in ein quadratisches Raster gesetzt, dazu kommen Daten zur Fehlerkorrektur. Es wird das kleinste passende Raster verwendet – je länger der Inhalt, desto dichter der Code.", "Für WLAN wird das gängige Format WIFI:T:…;S:…;P:…;; geschrieben. Backslash, Semikolon, Komma, doppelte Anführungszeichen und Doppelpunkt in Name oder Passwort bekommen einen Backslash davor. Eine Visitenkarte wird als vCard-3.0-Text geschrieben."],
      example: "„https://example.com“ (19 Zeichen) passt bei Stufe M in ein Raster von 25 × 25 Feldern. Mit 4 Feldern weißem Rand und 512 px Zielgröße ist jedes Feld 15 px groß, das PNG also (25 + 8) × 15 = 495 px breit. Bei Stufe H wächst das Raster auf 29 × 29 und das Bild auf 481 px. Ein WLAN-Code für das Netz Home mit dem Passwort abc123 enthält den Text WIFI:T:WPA;S:Home;P:abc123;;",
      mistakes: ["Den Code sehr klein oder hell auf hellem Grund drucken. Teste ihn aus der Entfernung, aus der er gelesen wird.", "Den weißen Rand abschneiden. Dieser leere Rand gehört zu dem, was Scanner brauchen.", "Einen Link einsetzen, den du später löschen oder ändern könntest. Der Code enthält den Text unverändert und lässt sich nicht nachträglich bearbeiten – erstelle dann einen neuen."],
    },
    'password-generator': {
      how: ["Der Zeichenvorrat ist die Summe der gewählten Arten: 26 Klein- + 26 Großbuchstaben + 10 Ziffern = 62, mit 25 Sonderzeichen sind es 87.", "Die geschätzte Stärke ist Länge × log2(Vorratsgröße) Bit. Sie setzt zufällige Zeichenwahl voraus; da jede gewählte Art mindestens einmal vorkommt, liegt der echte Wert minimal darunter."],
      example: "Ein 16-stelliges Passwort aus Klein-, Großbuchstaben und Zahlen hat einen Vorrat von 62, also 16 × log2(62) ≈ 95,3 Bit. Mit Sonderzeichen wächst der Vorrat auf 87 und ergibt ≈ 103,1 Bit, 8 Kleinbuchstaben nur 8 × log2(26) ≈ 37,6 Bit. Mehr Länge bringt deshalb mehr als zusätzliche Zeichenarten.",
      mistakes: ["Dasselbe Passwort auf mehreren Seiten verwenden. So lang und zufällig es ist: Ein einziges Datenleck gefährdet alle. Legen Sie pro Seite ein neues an.", "Die Seite schließen, ohne das Passwort zu sichern. Das Tool führt keinen Verlauf – legen Sie es sofort im Passwort-Manager ab.", "Passwörter aus Geburtstagen oder Namen bilden. Ein zufällig erzeugter Wert ist viel schwerer zu erraten."],
    },
    'spin-wheel': {
      how: ["Der Gewinner wird bestimmt, bevor sich das Rad bewegt. Alle Gewichte werden addiert, eine sichere Zufallszahl zwischen 0 und dieser Summe gezogen, und der Eintrag, in den sie fällt, gewinnt.", "Das Rad dreht sich dann fünf- bis siebenmal und bremst ab, bis es mitten im Gewinnerfeld steht statt am Rand, damit der Zeiger nie zweideutig ist."],
      example: "Bei „Pizza *3, Döner, Sushi, Pasta“ ergeben die Gewichte 3 + 1 + 1 + 1 = 6. Pizza gewinnt also in 3/6 = 50 % der Fälle, die anderen je in 1/6, etwa 16,7 %.",
      mistakes: ["Denselben Eintrag zweimal schreiben, um ihn zu bevorzugen – dann gibt es zwei getrennte Felder. Mit „*2“ entsteht ein breiteres Feld.", "Eine Verlosung ohne „Gewinner entfernen“ durchführen, sodass dieselbe Person zweimal gewinnt.", "Einen Link mit echten Namen in einer öffentlichen Gruppe teilen. Jeder mit dem Link sieht die Liste."],
    },
    'char-count': {
      how: ["Zeichen werden so gezählt, wie man sie sieht, ein Emoji wie 👍🏽 zählt also als eins. „Mit Leerzeichen“ enthält Leerzeichen und Zeilenumbrüche, „ohne Leerzeichen“ nicht.", "Ein Wort ist alles zwischen Leerzeichen oder Zeilenumbrüchen mit mindestens einem Buchstaben oder einer Ziffer. Die Lesezeit rechnet mit etwa 179 Wörtern pro Minute, einem Durchschnitt für Deutsch."],
      example: "„Ich habe Programmieren gelernt, indem ich Dinge kaputt gemacht habe.“ hat 10 Wörter, 68 Zeichen mit und 59 Zeichen ohne Leerzeichen.",
      mistakes: ["Die Normseite mit „1.800 Zeichen ohne Leerzeichen“ verwechseln. Gemeint sind meist 1.800 Zeichen mit Leerzeichen.", "Bei Bewerbungsportalen nicht prüfen, ob mit oder ohne Leerzeichen gezählt wird.", "Überschrift und Literaturverzeichnis mitzählen, wenn die Grenze nur für den Haupttext gilt."],
    },
    'image-compressor': {
      how: [
        'Der Browser öffnet das Bild, zeichnet es in der gewählten Breite auf eine Leinwand (Canvas) und speichert es im neuen Format neu. Der Qualitätsregler bestimmt, wie viele Details JPEG oder WebP weglassen dürfen; PNG ist verlustfrei, dort bewirkt der Regler nichts.',
        'Beim Neuspeichern über die Leinwand fallen auch versteckte Metadaten wie Kameramodell und GPS-Standort weg.',
      ],
      example: 'Ein Handyfoto mit 4000 × 3000 Pixeln wird bei maximal 1600 px Breite zu 1600 × 1200. Das sind nur 16 % der ursprünglichen Pixel – die Datei schrumpft viel stärker als nur über die Qualität.',
      mistakes: [
        'Fotos als PNG speichern. PNG passt für Screenshots und Grafiken; bei Fotos wird die Datei oft größer als das JPEG-Original.',
        'Ein transparentes PNG in JPEG umwandeln. JPEG kennt keine Transparenz, der Hintergrund wird weiß.',
        'Dieselbe Datei mehrmals komprimieren. Jeder verlustbehaftete Durchgang kostet Details; starte immer vom Original.',
      ],
    },
    'image-to-pdf': {
      how: [
        'Jedes Bild wird eine Seite. Bei „Wie das Bild“ übernimmt die Seite die Bildgröße; bei A4 (210 × 297 mm) oder US Letter wird das Bild ohne Verzerren oder Abschneiden in den Rand eingepasst.',
        'Das PDF entsteht in deinem Browser, es wird nichts hochgeladen.',
      ],
      example: 'Drei Handyfotos von Kassenbons, auf A4 mit kleinem Rand, ergeben ein dreiseitiges PDF mit je einem aufrechten Beleg pro Seite – fertig für die Reisekostenabrechnung.',
      mistakes: [
        'Die Reihenfolge vergessen. Die Seiten folgen der Liste; sortiere vorher mit den Pfeilen.',
        'Fotos in voller Größe verwenden, obwohl ein Portal eine Dateigrößengrenze hat. Verkleinere sie zuerst mit dem Bildkompressor.',
        'Hoch- und Querformat auf A4 mischen. Es passt, aber Querformate wirken klein; „Wie das Bild“ behält die Form jedes Fotos.',
      ],
    },
    tuner: {
      how: [
        'Das Stimmgerät hört über das Mikrofon, bestimmt die Grundfrequenz des Tons und vergleicht sie mit dem nächsten Zielton. Die Abweichung wird in Cent angezeigt: Cent = 1200 × log2(gemessene ÷ Zielfrequenz).',
        'Die Zieltöne werden aus dem Kammerton A4 berechnet, standardmäßig 440 Hz. Ändere ihn nur, wenn deine Band oder dein Orchester z. B. auf 442 Hz stimmt.',
      ],
      example: 'Die A-Saite der Gitarre (A2) soll 110 Hz haben. Hört das Stimmgerät 108 Hz, sind das etwa −32 Cent – Saite spannen. Bei 111 Hz sind es etwa +16 Cent, also leicht zu hoch.',
      mistakes: [
        'Mehrere Saiten gleichzeitig klingen lassen. Dämpfe die anderen, damit nur ein Ton zu hören ist.',
        'Von oben herunterstimmen. Stimm von etwas unterhalb nach oben, dann sitzt die Saite und hält die Stimmung.',
        'In lauter Umgebung stimmen oder erwarten, dass neue Saiten sofort stabil sind. Sie dehnen sich noch ein, zwei Tage.',
      ],
    },
    'typing-practice': {
      how: [
        'Das Tempo wird in Wörtern pro Minute (WPM) gemessen: Je fünf richtig getippte Zeichen inklusive Leerzeichen zählen als ein Wort. Es zählt nur der richtig getippte Teil des Satzes, und die Zeit läuft ab dem ersten Tastendruck.',
        'Die Genauigkeit zählt jedes falsch getippte Zeichen, auch wenn du es mit der Rücktaste korrigierst. Eine neue Bestleistung wird nur ab 90 % Genauigkeit gespeichert.',
      ],
      example: 'Tippst du in 2 Minuten 30 Sekunden 600 richtige Zeichen, sind das 600 ÷ 5 = 120 Wörter in 2,5 Minuten, also 48 WPM (etwa 240 Anschläge pro Minute).',
      mistakes: [
        'Auf Tempo gehen, während die Genauigkeit sinkt. Fehler kosten mehr Zeit, und die Bestleistung wird nicht gespeichert.',
        'Auf die Tastatur schauen. Anfangs wirkt es schneller, später bremst es.',
        'Einmal pro Woche eine Stunde üben statt täglich zehn Minuten. Kurze tägliche Einheiten prägen sich schneller ein.',
      ],
    },
    metronome: {
      how: [
        'BPM bedeutet Schläge pro Minute, ein Schlag dauert also 60 ÷ BPM Sekunden. Unterteilungen fügen gleichmäßige Klicks innerhalb jedes Schlags hinzu, und die Taktart bestimmt, welcher Klick betont wird.',
        'Die Klicks werden im Voraus auf der Audio-Uhr des Browsers geplant statt mit normalen Timern, deshalb bleibt der Takt stabil, auch wenn die Seite beschäftigt ist.',
      ],
      example: 'Bei 120 BPM dauert ein Schlag 0,5 Sekunden. Mit Achteln hörst du 240 Klicks pro Minute, und im 3/4-Takt dauert ein Takt 1,5 Sekunden.',
      mistakes: [
        'Gleich im Zieltempo üben. Starte 20–30 % langsamer und erhöhe erst nach einigen sauberen Durchgängen.',
        'Die Unterteilung zu früh abschalten. Achtelklicks zeigen, ob du zwischen den Schlägen eilst.',
        'Das Tempo nur zweimal antippen. Tippe vier- oder mehrmals, damit der Durchschnitt stimmt.',
      ],
    },
    'compound-interest-calculator': {
      how: [
        'Jeden Monat bekommt das Guthaben Zinsen, danach wird am Monatsende die Sparrate addiert. Der Jahreszins wird für die gewählte Verzinsung in einen gleichwertigen Monatszins umgerechnet, deshalb unterscheiden sich jährlich, monatlich und täglich leicht.',
        'Zinsertrag = Endguthaben − Startbetrag − alle Einzahlungen.',
      ],
      example: 'Start mit 10.000 €, monatlich 200 € über 10 Jahre bei 5 % mit monatlicher Verzinsung: Eingezahlt sind 34.000 €, am Ende stehen etwa 47.527 € – rund 13.527 € sind Zinsen.',
      mistakes: [
        'Den beworbenen Zins eingeben, obwohl Abgeltungsteuer und Gebühren einen Teil nehmen. Rechne mit dem, was dir wirklich bleibt.',
        'Die Inflation vergessen. 47.527 € in zehn Jahren kaufen weniger als heute.',
        'Erwarten, dass eine Geldanlage jedes Jahr gleich viel bringt. Das Ergebnis ist ein Durchschnitt, kein Versprechen.',
      ],
    },
    'vat-calculator': {
      how: [
        'Steuer aufschlagen: Brutto = Netto × (1 + Steuersatz). Steuer herausrechnen: Netto = Brutto ÷ (1 + Steuersatz); die Differenz ist die Steuer.',
        'Nicht einfach den Prozentsatz abziehen: 19 % von 119 € abgezogen ergibt 96,39 €, richtig sind 100 €.',
      ],
      example: 'Eine Rechnung über 59,50 € inklusive 19 % Umsatzsteuer: 59,50 ÷ 1,19 = 50,00 € netto, die Steuer beträgt 9,50 €. Bei Lebensmitteln mit 7 % sind 10,70 € brutto genau 10,00 € netto.',
      mistakes: [
        'Den Regelsatz auf Waren mit ermäßigtem Satz anwenden, etwa viele Lebensmittel oder Bücher.',
        'Netto- und Bruttopreise in Angeboten verwechseln. Prüfe vor dem Vergleich, was gemeint ist.',
        'Bei langen Rechnungen jede Zeile einzeln runden. Kleine Unterschiede summieren sich.',
      ],
    },
    sudoku: {
      how: [
        'Jede Zeile, jede Spalte und jeder 3 × 3-Block muss die Zahlen 1 bis 9 genau einmal enthalten. Jedes Rätsel hier hat genau eine Lösung und lässt sich ohne Raten logisch lösen.',
        'Das Tagesrätsel wird aus dem Datum erzeugt, deshalb spielen alle am selben Tag pro Schwierigkeit dasselbe Rätsel.',
      ],
      example: 'Enthält eine Zeile schon 1, 2, 4, 5, 6, 7, 8 und 9, muss ins leere Feld die 3. Können in einem Block alle Felder bis auf eines keine 7 aufnehmen, weil ihre Zeile oder Spalte schon eine 7 hat, gehört die 7 in dieses Feld.',
      mistakes: [
        'Raten, wenn es hakt. Geh vorher jede Zahl von 1 bis 9 durch alle Blöcke durch.',
        'Bei Mittel und Schwer keine Notizen nutzen. Kandidaten zeigen Paare und versteckte Einer, die man sonst übersieht.',
        'Notizen nach dem Setzen einer Zahl nicht aufräumen. Dann bleiben Kandidaten stehen, die gar nicht mehr möglich sind.',
      ],
    },
    'loan-calculator': {
      how: [
        'Beim Annuitätendarlehen zahlst du monatlich P × r ÷ (1 − (1 + r)^−n), wobei P der Kreditbetrag, r der Monatszins und n die Zahl der Monate ist. Beim Tilgungsdarlehen zahlst du jeden Monat P ÷ n Tilgung plus Zinsen auf die Restschuld, die Rate sinkt also.',
        'Beim endfälligen Darlehen zahlst du nur Zinsen (P × r pro Monat) und tilgst alles am Ende.',
      ],
      example: '10.000 € zu 5 % über 3 Jahre: Die Annuität beträgt 299,71 € im Monat, insgesamt 789,52 € Zinsen. Das Tilgungsdarlehen beginnt bei 319,44 € und kostet 770,83 € Zinsen, endfällig sind es 1.500 €.',
      mistakes: [
        'Nur die Monatsrate vergleichen. Eine längere Laufzeit senkt die Rate, erhöht aber die Gesamtzinsen.',
        'Gebühren und Versicherungen vergessen. Vergleiche Angebote über den effektiven Jahreszins.',
        'Einen variablen Zins wie einen festen behandeln. Rechne mit 1–2 Prozentpunkten mehr und prüfe, ob du es dir dann noch leisten kannst.',
      ],
    },
    'jp-takehome': {
      how: [
        'Vom Bruttogehalt werden zuerst die Sozialversicherungen abgezogen: Krankenversicherung nach dem Satz der Präfektur (in Tokio 9,85 %, Arbeitnehmeranteil die Hälfte), Rentenversicherung (Arbeitnehmeranteil 9,15 %) und Arbeitslosenversicherung (0,5 %). Ab 40 kommt die Pflegeversicherung dazu.',
        'Danach werden Einkommensteuer (mit Wiederaufbau-Zuschlag) und die Einwohnersteuer (rund 10 %) berechnet. Die Beiträge folgen festen Gehaltsstufen, deshalb können kleine Gehaltsunterschiede gleich hohe Abzüge ergeben.',
      ],
      example: '300.000 Yen brutto im Monat in Tokio, ohne Bonus, unter 40: Krankenversicherung 15.120 Yen, Rente 27.450 Yen und Arbeitslosenversicherung 1.500 Yen pro Monat; im Jahr 44.400 Yen Einkommensteuer und 150.600 Yen Einwohnersteuer. Netto bleiben etwa 2,88 Mio. Yen im Jahr, rund 239.700 Yen im Monat – etwa 80 % des Bruttos.',
      mistakes: [
        'Im ersten Jahr in Japan mit Einwohnersteuer rechnen. Sie richtet sich nach dem Vorjahreseinkommen in Japan; Neuankömmlinge zahlen im ersten Jahr meist keine.',
        'Den Wohnort statt des Arbeitsorts als Präfektur wählen. Für die Kyokai-Kenpo-Krankenversicherung zählt der Sitz des Arbeitgebers.',
        'Die Pflegeversicherung ab 40 vergessen. Sie erhöht den Krankenversicherungsbeitrag spürbar.',
      ],
    },
    'saas-cost': {
      how: [
        'Für jedes Abo gilt: Monatskosten = Listenpreis × Nutzer (bei Preisen pro Nutzer) bzw. der Pauschalpreis. Bei jährlicher Zahlung wird der Jahresrabatt abgezogen. Die Jahreskosten sind Monatskosten × 12.',
        'Abgewählte Abos zählen als Kündigungskandidaten; ihre Jahreskosten sind die mögliche Ersparnis. Für die übrigen Abos zeigt der Rechner, was ein Wechsel auf jährliche Zahlung spart.',
      ],
      example: 'Ein CRM für 30 € pro Nutzer und Monat mit 10 Nutzern kostet 300 € im Monat, also 3.600 € im Jahr. Gibt der Anbieter 20 % Rabatt bei Jahreszahlung, spart der Wechsel 720 € pro Jahr.',
      mistakes: [
        'Lizenzen für Personen weiterzahlen, die das Tool seit Wochen nicht mehr nutzen. Prüfe die Admin-Ansicht auf inaktive Konten.',
        'Auf Jahreszahlung umstellen, bevor feststeht, dass das Tool bleibt. Der Rabatt nützt nichts, wenn du ein Jahr gebunden bist.',
        'Mehrwertsteuer und nutzungsabhängige Gebühren (z. B. KI-Credits) vergessen. Sie stehen oft nicht im Listenpreis.',
      ],
    },
    'focus-timer': {
      how: [
        'Der Timer wechselt Fokusphasen (standardmäßig 25 Minuten) mit kurzen Pausen (5 Minuten) ab; nach jeder vierten Fokusphase folgt eine lange Pause (15 Minuten). Alle drei Zeiten lassen sich ändern.',
        'Die Hintergrundgeräusche werden live im Browser erzeugt – nichts wird heruntergeladen oder aufgenommen.',
      ],
      example: 'Ein vollständiger Zyklus aus vier 25-Minuten-Phasen dauert 4 × 25 + 3 × 5 + 15 = 130 Minuten, davon 100 Minuten konzentrierte Arbeit.',
      mistakes: [
        'In den Pausen aufs Handy schauen. Steh lieber auf, trink etwas oder schau vom Bildschirm weg.',
        'Pausen auslassen, wenn es gut läuft. Das rächt sich meist später am Tag.',
        'Mit einer zu vagen Aufgabe starten. Lege vor dem Start fest, was du in dieser Phase fertig machst.',
      ],
    },
  },
};

export default de;
