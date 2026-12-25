---
slug: longueur-mot-de-passe-combien-de-caracteres
title: "Combien de caractères pour un mot de passe ? La longueur compte plus que les symboles"
description: "Les recommandations actuelles du NIST fixent 15 caractères minimum quand le mot de passe est le seul facteur. Calculs à l'appui, comparez l'effet de la longueur et des types de caractères."
date: 2026-12-25
cover: ./images/cover.jpg
coverAlt: "Graphique à barres comparant la force des mots de passe, de 8 minuscules à 37,6 bits à 16 caractères avec symboles à 103,1 bits"
tags: [mot de passe, sécurité, comptes, ménage de fin d'année]
---

Pour un mot de passe tiré au hasard, **ajouter des caractères renforce bien plus que d'ajouter des symboles.** Les recommandations actuelles du NIST américain (SP 800-63B-4) exigent au moins 15 caractères quand le mot de passe est le seul facteur, et n'autorisent 8 que s'il est associé à une authentification multifacteur. Voici le calcul de ce qu'apportent la longueur et les types de caractères.

> 💡 **À essayer** Le [générateur de mot de passe](/fr/generateur-de-mot-de-passe/) crée dans votre navigateur un mot de passe aléatoire selon la longueur et les types choisis. Rien n'est enregistré.

## 1. Ce que dit le NIST

1. Mot de passe **seul facteur** : 15 caractères minimum.
2. Simple élément d'une authentification multifacteur : 8 minimum.
3. Les services devraient accepter au moins 64 caractères.
4. Pas de règles de composition imposées (mélange obligatoire de types).
5. Pas de changement périodique imposé, sauf indice de compromission.
6. Comparaison avec des listes de mots de passe courants ou compromis.

Ces règles visent les exploitants de services, mais servent de repère pour choisir le vôtre.

## 2. Longueur ou types de caractères

Pour un tirage aléatoire, la force s'estime à **longueur × log₂(nombre de caractères possibles)** bits.

| Mot de passe | Caractères possibles | Force (bits) |
|---|---|---|
| 8 minuscules | 26 | 37,6 |
| 15 minuscules | 26 | 70,5 |
| 12 lettres (maj./min.) et chiffres | 62 | 71,5 |
| 16 lettres (maj./min.) et chiffres | 62 | 95,3 |
| idem + 25 symboles, 16 caractères | 87 | 103,1 |

Quinze minuscules valent presque douze caractères variés. Les symboles font passer de 95,3 à 103,1 ; huit caractères de plus apportent nettement davantage.

> ⚠️ **Attention** Ces chiffres ne valent que pour des caractères **tirés au hasard**. Dates de naissance, prénoms ou schémas comme `Password1!` sont devinés bien plus vite.

## 3. Faire le ménage dans ses comptes

1. Commencez par la messagerie, la banque et le stockage en ligne.
2. Un mot de passe réutilisé ? Un différent par site.
3. Confiez les longues valeurs à un gestionnaire et ne retenez que le mot de passe maître.
4. Activez la double authentification quand elle existe.
5. Changez en cas de fuite ou de doute, pas selon un calendrier.

## Questions fréquentes

### Les symboles ne servent plus ?
Si le site les exige, mettez-en. Quand vous choisissez, allongez d'abord.

### Comment retenir un long mot de passe ?
Avec un gestionnaire. Sinon, enchaînez plusieurs mots sans lien, sans citation ni paroles connues.

### Un mot de passe généré est-il sûr ?
Le générateur du site fonctionne uniquement dans le navigateur, sans envoi ni stockage. Copiez-le aussitôt dans votre gestionnaire.

*Vérifié le 25 décembre 2026. Source : [NIST SP 800-63B-4 – Authenticators](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/) (15/8/64 caractères, règles de composition, pas de changement périodique, liste de blocage). Le site n'était pas accessible directement depuis mon environnement ; j'ai confirmé le texte via des résultats de recherche. Le tableau est un calcul personnel avec la formule ci-dessus.*
