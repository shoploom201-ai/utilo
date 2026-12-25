---
slug: how-long-should-a-password-be
title: "How Long Should a Password Be? Why Length Beats Symbols"
description: "NIST's current guidance sets 15 characters as the minimum for single-factor passwords. See how length and character types change strength, with numbers you can check."
date: 2026-12-25
cover: ./images/cover.jpg
coverAlt: "Bar chart comparing password strength from 8 lowercase letters at 37.6 bits to 16 characters with symbols at 103.1 bits"
tags: [passwords, security, accounts, year-end cleanup]
---

For a randomly generated password, **adding characters raises strength far more than adding symbols does.** NIST's current guidelines (SP 800-63B-4) require at least 15 characters when a password is the only login factor, and allow 8 only when it is used together with multi-factor authentication. This post works out how much length and character types each add.

> 💡 **Try it** The [Password Generator](/en/password-generator/) builds a random password in your browser from the length and character types you pick. Nothing is stored.

## 1. What NIST actually says

The key points for passwords:

1. A password used as the **only** authentication factor must be at least 15 characters.
2. If it is only one part of multi-factor authentication, the minimum is 8.
3. Services should accept passwords of at least 64 characters.
4. Services must not impose composition rules, such as requiring a mix of character types.
5. Services must not force periodic changes. A change is required only on evidence of compromise.
6. New passwords must be checked against a blocklist of common or compromised values.

These rules are written for the services that check passwords, not for you. They are still a useful yardstick when you choose your own.

## 2. Length vs character types

For a randomly drawn password, strength is roughly **length × log₂(number of possible characters)** bits.

| Password | Pool size | Strength (bits) |
|---|---|---|
| 8 lowercase letters | 26 | 37.6 |
| 15 lowercase letters | 26 | 70.5 |
| 12 letters + digits (upper/lower) | 62 | 71.5 |
| 16 letters + digits (upper/lower) | 62 | 95.3 |
| Same, plus 25 symbols, 16 chars | 87 | 103.1 |

Fifteen lowercase letters are about as strong as twelve mixed letters and digits. Adding symbols moves 95.3 to 103.1, while eight more characters add far more.

> ⚠️ **Warning** The numbers hold only if characters are chosen **at random**. Birthdays, names and patterns like `Password1!` are guessed much faster.

## 3. A year-end account cleanup

1. Start with accounts where a break-in hurts most: email, banking, cloud storage.
2. If you reuse a password, give each site its own.
3. Let a password manager remember long values; memorize only its master password.
4. Turn on multi-factor authentication where offered.
5. Change a password when you hear of a leak or suspect one, rather than on a fixed calendar.

## FAQ

### Do I still need symbols?
If a site demands them, add them. When choosing your own, lengthen first.

### How can I remember a long one?
A password manager is best. If you must memorize, join several unrelated words, and avoid famous quotes or lyrics.

### Is a generated password safe?
This site's generator runs only in your browser and sends or stores nothing. Move the result into your manager right away.

*Checked 25 December 2026. Source: [NIST SP 800-63B-4 – Authenticators](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/) (15/8/64 characters, composition rules, no periodic changes, blocklist). The site was not directly reachable from my environment, so I confirmed the wording through search results. The strength table is my own calculation with the formula above.*
