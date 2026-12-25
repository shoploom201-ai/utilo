---
slug: passwort-laenge-wie-lang
title: "Wie lang sollte ein Passwort sein? Warum Länge mehr bringt als Sonderzeichen"
description: "Die aktuelle NIST-Richtlinie verlangt mindestens 15 Zeichen, wenn das Passwort der einzige Faktor ist. Rechenbeispiele zeigen, wie Länge und Zeichenarten die Stärke verändern."
date: 2026-12-25
cover: ./images/cover.jpg
coverAlt: "Balkendiagramm zur Passwortstärke: von 8 Kleinbuchstaben mit 37,6 Bit bis 16 Zeichen mit Symbolen mit 103,1 Bit"
tags: [Passwort, Sicherheit, Konten, Jahresende]
---

Bei zufällig erzeugten Passwörtern **erhöht jedes zusätzliche Zeichen die Stärke deutlich mehr als zusätzliche Sonderzeichen.** Die aktuelle Richtlinie des US-Instituts NIST (SP 800-63B-4) verlangt mindestens 15 Zeichen, wenn das Passwort der einzige Faktor ist, und lässt 8 nur zu, wenn es mit Mehrfaktor-Authentifizierung kombiniert wird. Hier rechnen wir nach, wie viel Länge und Zeichenarten jeweils bringen.

> 💡 **Gleich ausprobieren** Der [Passwort-Generator](/de/passwort-generator/) erzeugt im Browser ein Zufallspasswort mit der gewählten Länge und Zeichenarten. Es wird nichts gespeichert.

## 1. Was das NIST vorgibt

1. Ist das Passwort der **einzige Faktor**: mindestens 15 Zeichen.
2. Nur als Teil einer Mehrfaktor-Anmeldung: mindestens 8.
3. Dienste sollten mindestens 64 Zeichen zulassen.
4. Keine Kompositionsregeln, etwa Pflicht zur Mischung von Zeichenarten.
5. Kein erzwungener regelmäßiger Wechsel, nur bei Hinweis auf Kompromittierung.
6. Neue Passwörter werden mit Sperrlisten häufiger oder geleakter Werte abgeglichen.

Das richtet sich an Betreiber, taugt aber als Maßstab für die eigene Wahl.

## 2. Länge gegen Zeichenarten

Bei Zufallsauswahl gilt als Faustformel: **Länge × log₂(Anzahl möglicher Zeichen)** Bit.

| Passwort | Zeichenvorrat | Stärke (Bit) |
|---|---|---|
| 8 Kleinbuchstaben | 26 | 37,6 |
| 15 Kleinbuchstaben | 26 | 70,5 |
| 12 Zeichen: Groß-/Kleinbuchstaben + Ziffern | 62 | 71,5 |
| 16 Zeichen: Groß-/Kleinbuchstaben + Ziffern | 62 | 95,3 |
| wie oben plus 25 Symbole, 16 Zeichen | 87 | 103,1 |

15 Kleinbuchstaben sind etwa so stark wie 12 gemischte Zeichen. Symbole heben 95,3 nur auf 103,1; acht Zeichen mehr bringen deutlich mehr.

> ⚠️ **Achtung** Die Werte gelten nur bei **zufälliger** Wahl. Geburtstage, Namen oder Muster wie `Password1!` werden viel schneller erraten.

## 3. Konten zum Jahresende aufräumen

1. Zuerst E-Mail, Banking und Cloud-Speicher prüfen.
2. Mehrfach genutzte Passwörter durch je ein eigenes ersetzen.
3. Lange Werte dem Passwortmanager überlassen, nur das Master-Passwort merken.
4. Zwei-Faktor-Anmeldung aktivieren, wo möglich.
5. Bei Leak-Meldung oder Verdacht ändern, nicht nach Kalender.

## Häufige Fragen

### Brauche ich keine Sonderzeichen mehr?
Verlangt der Dienst sie, nimm sie. Bei eigener Wahl zuerst die Länge erhöhen.

### Wie merke ich mir ein langes?
Am besten mit Manager. Sonst mehrere unverbundene Wörter aneinanderreihen, keine bekannten Zitate oder Liedtexte.

### Ist ein generiertes Passwort sicher?
Der Generator hier läuft nur im Browser und speichert oder sendet nichts. Danach sofort in den Manager übernehmen.

*Geprüft am 25. Dezember 2026. Quelle: [NIST SP 800-63B-4 – Authenticators](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/) (15/8/64 Zeichen, Kompositionsregeln, kein periodischer Wechsel, Sperrliste). Die Seite war aus meiner Umgebung nicht direkt erreichbar; den Wortlaut habe ich über Suchergebnisse bestätigt. Die Tabelle ist eine eigene Berechnung mit der genannten Formel.*
