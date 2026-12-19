---
slug: wlan-qr-code-fuer-gaeste
title: "Gästen ständig das WLAN-Passwort diktieren? Ein QR-Code erledigt das"
description: "WLAN-Name, Passwort und Verschlüsselung als QR-Code: Gäste scannen mit der Kamera und verbinden sich. Anleitung, Sonderzeichen und Tipps zum Aufhängen."
date: 2026-12-19
cover: ./images/cover.jpg
coverAlt: "Schaubild: WLAN-Name, Passwort und Verschlüsselung werden zur Zeichenfolge 'WIFI:T:WPA;S:Home;P:...;;' und dann zum QR-Code"
tags: [QR-Code, WLAN, Gäste, Weihnachten]
---

Wenn du WLAN-Name, Passwort und Verschlüsselung in einen QR-Code packst, der **eine Zeile wie `WIFI:T:WPA;S:Name;P:Passwort;;`** enthält, können Gäste mit der Kamera die Verbindung versuchen. Über die Feiertage, wenn Besuch kommt, musst du das Passwort nicht mehr Zeichen für Zeichen vorlesen. Hier steht, wie du den Code erstellst und was du prüfst, wenn es nicht klappt.

> 💡 **Gleich erstellen** Im [QR-Code-Generator](/de/qr-code-erstellen/) „WLAN“ wählen, Name und Passwort eintragen, als PNG oder SVG speichern. Alles wird im Browser verarbeitet.

## 1. Das brauchst du

Diese drei Angaben findest du in der Router-Oberfläche oder auf dem Aufkleber am Gerät.

| Angabe | Worauf achten |
|---|---|
| Netzwerkname (SSID) | Groß-/Kleinschreibung und Leerzeichen genau |
| Passwort | Verwechselbare Zeichen wie `0`/`O`, `l`/`1` |
| Verschlüsselung | Wie im Router (WPA-Familie, WEP oder ohne Passwort) |

Schon ein falsches Zeichen verhindert die Verbindung. Besser **kopieren und einfügen** als abtippen.

## 2. So geht's

1. Im QR-Tool den Typ **WLAN** wählen.
2. Name, Passwort und Verschlüsselung eintragen. Bei einem versteckten Netzwerk das Kästchen anhaken.
3. Den Code **zuerst mit dem eigenen Handy scannen** und prüfen, ob die Verbindung klappt.
4. Dann als PNG zum Drucken speichern oder den Bildschirm dem Gast zeigen.

## 3. Was steckt im Code?

Ein QR-Code enthält **eine Textzeile**, kein Bild. Das Format für WLAN:

```
WIFI:T:WPA;S:mynetwork;P:mypass;;
```

| Feld | Bedeutung |
|---|---|
| `T` | Verschlüsselung: `WPA`, `WEP` oder `nopass` ohne Passwort |
| `S` | Netzwerkname (Pflicht) |
| `P` | Passwort (bei `nopass` weglassbar) |
| `H` | `true` bei verstecktem Netzwerk |

### Sonderzeichen bekommen einen Backslash

Enthalten Name oder Passwort `\` `;` `,` `"` oder `:`, steht davor jeweils ein Backslash. Für ein Netzwerk `Cafe;Lee` mit dem Passwort `abc123`:

```
WIFI:T:WPA;S:Cafe\;Lee;P:abc123;;
```

Das Tool übernimmt das automatisch; nur beim Selbstbauen der Zeichenfolge musst du daran denken.

## 4. Bevor du ihn aufhängst

> ⚠️ **Achtung** Wer den ausgedruckten Code sieht, kann an das Passwort kommen. Häng ihn nur dort auf, wo nur Leute vorbeikommen, denen du das Passwort ohnehin geben würdest.

- **Gäste-WLAN nutzen**, wenn dein Router eines anbietet – dann öffnet der Code nicht dein Hauptnetz. Nach dem Besuch das Passwort ändern.
- **Nach einer Passwortänderung neu erzeugen.** Der alte Code verbindet mit dem neuen Passwort nicht.
- **Sauber drucken.** Verschwommene oder geknickte Codes lassen sich schlecht lesen; den Ausdruck mit dem Handy testen.
- **Name und Passwort klein daneben schreiben** für Geräte, die den Code nicht lesen.

## 5. Wenn das Scannen nicht klappt

1. Die Kamera-App benutzen und prüfen, ob das QR-Scannen aktiviert ist.
2. Name, Passwort und Verschlüsselung mit dem Router vergleichen.
3. Prüfen, ob Sonderzeichen richtig eingegeben wurden.
4. Hilft alles nichts: Name und Passwort **von Hand eingeben**.

## Häufige Fragen

### Verbinden sich alle Handys per QR-Code mit dem WLAN?

Das hängt von Gerät und App ab. Oft erscheint vor dem Verbinden eine Rückfrage; kann ein Gerät den Code nicht lesen, tippst du das Passwort ein. Die offizielle Dokumentation der Hersteller wurde für diesen Artikel nicht geprüft.

### Wird mein Passwort auf einem Server gespeichert?

Das QR-Tool erzeugt den Code im Browser, deine Eingaben werden nicht an einen Server gesendet.

### Geht das auch für ein offenes WLAN?

Ja, wähle „Ohne Passwort“. Bedenke, dass sich bei einem offenen Netz jeder verbinden kann.

*Stand: 19. Dezember 2026. Quelle: [ZXing-Wiki – Barcode Contents (Wi-Fi Network config)](https://github.com/zxing/zxing/wiki/Barcode-Contents). Die Support-Seiten der Handyhersteller konnten nicht geprüft werden; Menünamen und Unterstützung unterscheiden sich je nach Gerät und Version.*
