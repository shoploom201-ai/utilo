---
slug: qr-code-wifi-invites
title: "Marre de dicter le mot de passe Wi-Fi à chaque invité ? Un QR code le fait pour vous"
description: "Transformez le nom, le mot de passe et le type de sécurité de votre Wi-Fi en QR code : vos invités le scannent pour se connecter. Étapes, caractères spéciaux et conseils."
date: 2026-12-19
cover: ./images/cover.jpg
coverAlt: "Schéma : nom du réseau, mot de passe et type de sécurité deviennent la chaîne « WIFI:T:WPA;S:Home;P:...;; » puis un QR code"
tags: [QR code, Wi-Fi, invités, fêtes de fin d'année]
---

Si vous transformez le nom, le mot de passe et le type de sécurité de votre Wi-Fi en un QR code qui contient **une ligne comme `WIFI:T:WPA;S:nom;P:motdepasse;;`**, vos invités peuvent tenter de se connecter en pointant simplement l'appareil photo. Pour les repas de fêtes, plus besoin d'épeler le mot de passe caractère par caractère. Voici comment le créer et quoi vérifier si la connexion échoue.

> 💡 **À faire maintenant** Dans le [générateur de QR code](/fr/generateur-qr-code/), choisissez « Wi-Fi », saisissez le nom et le mot de passe, puis enregistrez en PNG ou SVG. Tout est traité dans votre navigateur.

## 1. Ce qu'il vous faut

Retrouvez ces trois informations dans l'interface de la box ou sur l'étiquette de l'appareil.

| Information | À vérifier |
|---|---|
| Nom du réseau (SSID) | Majuscules, minuscules et espaces à l'identique |
| Mot de passe | Caractères ressemblants : `0`/`O`, `l`/`1` |
| Type de sécurité | Le même que dans la box (famille WPA, WEP ou sans mot de passe) |

Un seul caractère faux et la connexion échoue : **copiez-collez** plutôt que de retaper.

## 2. Les étapes

1. Dans l'outil, choisissez le type **Wi-Fi**.
2. Saisissez nom, mot de passe et sécurité. Cochez la case si le réseau est masqué.
3. **Scannez d'abord le résultat avec votre téléphone** pour vérifier que ça se connecte.
4. Enregistrez ensuite le PNG pour l'imprimer, ou montrez l'écran à votre invité.

## 3. Ce que contient le code

Un QR code contient **une ligne de texte**, pas une image. Le format pour le Wi-Fi :

```
WIFI:T:WPA;S:mynetwork;P:mypass;;
```

| Champ | Signification |
|---|---|
| `T` | Sécurité : `WPA`, `WEP`, ou `nopass` sans mot de passe |
| `S` | Nom du réseau (obligatoire) |
| `P` | Mot de passe (facultatif avec `nopass`) |
| `H` | `true` si le réseau est masqué |

### Les caractères spéciaux prennent une barre oblique inverse

Si le nom ou le mot de passe contient `\` `;` `,` `"` ou `:`, chacun doit être précédé d'une barre oblique inverse. Pour un réseau `Cafe;Lee` avec le mot de passe `abc123` :

```
WIFI:T:WPA;S:Cafe\;Lee;P:abc123;;
```

L'outil le fait automatiquement ; cela ne compte que si vous écrivez la chaîne à la main.

## 4. Avant de l'afficher

> ⚠️ **Attention** Toute personne qui voit le code imprimé peut obtenir le mot de passe. Placez-le seulement là où passent des gens à qui vous donneriez ce mot de passe.

- **Utilisez un réseau invité** si votre box en propose un, afin que le code n'ouvre pas votre réseau principal. Changez ce mot de passe après la visite.
- **Régénérez le code après un changement de mot de passe.** L'ancien ne se connectera pas avec le nouveau.
- **Imprimez proprement.** Un code flou ou froissé se lit mal ; testez l'impression avec un téléphone.
- **Écrivez le nom et le mot de passe à côté**, en petit, pour les appareils qui ne lisent pas le code.

## 5. Si le scan ne fonctionne pas

1. Utilisez l'application appareil photo et vérifiez que la lecture des QR codes est activée.
2. Comparez nom, mot de passe et sécurité avec ceux de la box.
3. Vérifiez que les caractères spéciaux ont été saisis correctement.
4. En dernier recours, **saisissez à la main** le nom et le mot de passe notés.

## Questions fréquentes

### Tous les téléphones se connectent-ils au Wi-Fi avec un QR code ?

Cela dépend de l'appareil et de l'application. Beaucoup demandent une confirmation avant de se connecter, et un appareil qui ne lit pas le code peut toujours saisir le mot de passe. Cet article n'a pas vérifié la documentation officielle des fabricants.

### Mon mot de passe est-il enregistré sur un serveur ?

L'outil crée le code dans votre navigateur : ce que vous saisissez n'est pas envoyé à un serveur.

### Peut-on faire un code pour un réseau ouvert ?

Oui, choisissez « Sans mot de passe ». N'oubliez pas que n'importe qui peut rejoindre un réseau ouvert.

*Vérifié le 19 décembre 2026. Source : [wiki ZXing – Barcode Contents (Wi-Fi Network config)](https://github.com/zxing/zxing/wiki/Barcode-Contents). Les pages d'assistance officielles des fabricants n'ont pas pu être consultées ; les noms de menus et la compatibilité varient selon l'appareil et la version.*
