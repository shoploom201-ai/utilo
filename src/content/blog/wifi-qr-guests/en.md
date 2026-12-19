---
slug: wifi-qr-code-for-guests
title: "Tired of Reading Out Your Wi-Fi Password? Make a Guest Wi-Fi QR Code Instead"
description: "Turn your Wi-Fi name, password and security type into a QR code so guests can join by scanning with their camera. Steps, special characters and printing tips."
date: 2026-12-19
cover: ./images/cover.jpg
coverAlt: "Diagram: Wi-Fi name, password and security type become the string 'WIFI:T:WPA;S:Home;P:...;;', which is then turned into a QR code"
tags: [QR code, Wi-Fi, guests, holiday hosting]
---

If you turn your Wi-Fi name, password and security type into a QR code that holds **a line like `WIFI:T:WPA;S:name;P:password;;`**, guests can try to join just by pointing their camera at it. With visitors over the holidays, that beats spelling the password out letter by letter. Below: how to make the code, what is actually inside it, and what to check when it does not connect.

> 💡 **Make one now** Choose "Wi-Fi" in the [QR code generator](/en/qr-code-generator/), enter the name and password, and save a PNG or SVG. Everything is processed in your browser.

## 1. What you need

Check these three things on your router's admin page or the sticker on the router.

| Item | What to check |
|---|---|
| Network name (SSID) | Exact capitals and spaces |
| Password | Look-alikes such as `0`/`O` and `l`/`1` |
| Security type | Same as the router setting (WPA family, WEP, or none) |

One wrong character and the join fails, so **copy and paste** rather than retyping.

## 2. Steps

1. Pick **Wi-Fi** as the type in the QR tool.
2. Enter the name, password and security type. Tick the box if the network is hidden.
3. **Scan the result with your own phone first** and make sure it connects.
4. Then save the PNG to print, or show the screen to your guest.

## 3. What is inside the code

A QR code holds **a line of text**, not a picture. Wi-Fi codes use this format:

```
WIFI:T:WPA;S:mynetwork;P:mypass;;
```

| Field | Meaning |
|---|---|
| `T` | Security: `WPA`, `WEP`, or `nopass` for an open network |
| `S` | Network name (required) |
| `P` | Password (can be left out for `nopass`) |
| `H` | `true` if the network is hidden |

### Special characters get a backslash

If the name or password contains `\` `;` `,` `"` or `:`, each one needs a backslash in front. For a network called `Cafe;Lee` with the password `abc123`:

```
WIFI:T:WPA;S:Cafe\;Lee;P:abc123;;
```

The tool does this for you; it only matters if you build the string by hand.

## 4. Before you stick it on the wall

> ⚠️ **Warning** Anyone who can see the printed code can get the password. Put it only where the people you would trust with the password will see it.

- **Use a guest network** if your router offers one, so the code does not open your main network. Change that password after the visit.
- **Regenerate after a password change.** An old code will not join with the new password.
- **Print it clean.** Blurry or creased codes scan badly. Test the printout with a phone.
- **Write the name and password beside it** in small type for devices that cannot read the code.

## 5. If scanning does not work

1. Use the phone's camera app, and check that QR scanning is turned on.
2. Compare name, password and security type with the router settings.
3. Check that special characters were entered correctly.
4. Still stuck? Read the name and password from your notes and **type them in**.

## FAQ

### Do all phones join Wi-Fi from a QR code?

It depends on the device and app. Many show a confirmation before joining, and a device that cannot read the code can still be connected by typing the password. This article did not check manufacturers' official documentation.

### Is my password stored on a server?

The QR tool here builds the code in your browser, so what you type is not sent to a server.

### Can I make a code for an open network?

Yes, choose "No password". Remember that anyone can join an open network.

*Checked 19 December 2026. Source: [ZXing wiki – Barcode Contents (Wi-Fi Network config)](https://github.com/zxing/zxing/wiki/Barcode-Contents). Phone makers' own support pages could not be checked; menu names and support vary by device and version.*
