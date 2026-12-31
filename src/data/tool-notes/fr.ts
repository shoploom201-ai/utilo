// Sous chaque outil : « Comment ça marche · Exemple chiffré · Erreurs fréquentes » (français). Chiffres vérifiés avec la logique du calculateur.
import type { ToolNotes } from './types';

const fr: ToolNotes = {
  labels: { how: 'Comment ça marche', example: 'Exemple chiffré', mistakes: 'Erreurs fréquentes' },
  notes: {
    'text-compare': {
      how: ["Le texte est découpé en éléments : lignes, mots ou caractères visibles (un emoji ou une lettre accentuée compte pour un). Les sauts de ligne Windows (CRLF) et Mac/Linux sont traités de la même façon.", "Un tableau de la plus longue suite commune est rempli puis parcouru depuis le début pour obtenir une liste d’éléments inchangés, supprimés et ajoutés. Les parties identiques au tout début et à la toute fin sont écartées d’abord pour gagner du temps."],
      example: "Avec les lignes d’origine « rouge », « vert », « bleu » et les lignes modifiées « rouge », « jaune », « bleu », le résultat garde 2 lignes, supprime « vert » et ajoute « jaune ». En comparant par mots « J’aime les chats » et « J’adore les chats », « J’aime » est supprimé et « J’adore » est ajouté.",
      mistakes: ["Comparer de longs documents caractère par caractère : le résultat devient illisible. Commencez par les lignes ou les mots.", "Oublier les espaces en fin de ligne ou des fins de ligne différentes. Activez « Ignorer les espaces en trop » si seul l’espacement a changé.", "Croire que le résultat est la seule présentation possible. Si un paragraphe a été réécrit, un autre outil peut le marquer un peu autrement."],
    },
    'fuel-economy': {
      how: ["La consommation est d'abord convertie en litres aux 100 km, puis dans l'unité voulue : km/L = 100 ÷ (L/100 km), mpg US = 235,2146 ÷ (L/100 km), mpg UK = 282,4809 ÷ (L/100 km).","Carburant = distance en km × L/100 km ÷ 100. Coût = carburant ÷ (litres de l'unité de prix) × prix. Les miles sont convertis à 1,609344 km."],
      example: "8 L/100 km valent 12,5 km/L, environ 29,4 mpg US et 35,3 mpg UK. Un trajet de 500 km demande 500 × 8 ÷ 100 = 40 L ; à 1,50 le litre, il coûte 60. Si vous avez roulé 500 km et ajouté 35 L au plein, la consommation est 35 ÷ 500 × 100 = 7 L/100 km.",
      mistakes: ["Comparer des mpg US et des mpg UK : la même voiture diffère d'environ 20 %.","Lire L/100 km et km/L de la même façon : pour l'un, plus bas est mieux ; pour l'autre, plus haut.","Se tromper d'unité de prix (au litre ou au gallon). Vérifiez « Le prix est »."],
    },
    'time-zone-converter': {
      how: ["Avec les données de fuseaux horaires du navigateur, l’outil calcule le décalage UTC de la ville de départ à la date saisie et convertit l’heure en UTC. Il applique ensuite le décalage de chaque ville pour obtenir son heure locale.", "L’écart entre deux villes est la différence de leurs décalages UTC. Le décalage pouvant changer selon la date, il est recalculé pour la date choisie."],
      example: "9 h à Séoul le 24 décembre 2026, c’est minuit le même jour à Londres, 19 h la veille (mercredi 23 décembre) à New York, 5 h 30 à Calcutta et 11 h à Sydney. Ces mêmes 9 h à Séoul le 1er juillet 2026 donnent 20 h le 30 juin à New York : 13 heures d’écart au lieu de 14 en hiver.",
      mistakes: ["Retenir le décalage comme un nombre fixe. Là où l’heure d’été existe, il peut varier d’une heure selon la saison : calculez pour la date réelle.", "Oublier la date. Une heure qui semble convenir peut tomber la veille ou le lendemain dans l’autre ville.", "Ne regarder que les heures de bureau de l’autre personne. Cherchez les heures où les deux villes affichent « Heures de bureau »."],
    },
    'date-calculator': {
      how: ["Chaque date est convertie en un numéro de jour compté depuis un point fixe : l’heure d’été et les fuseaux horaires ne changent donc pas le résultat. Les jours entre deux dates sont la différence des deux numéros.","Les années, mois et jours se calculent sur le calendrier : on ajoute des mois entiers à la date de début tant qu’on ne dépasse pas la date de fin, puis on compte les jours restants. Les jours ouvrés se comptent en sautant samedis et dimanches."],
      example: "En partant du 17 décembre 2026 (un jeudi) et en ajoutant 100 jours, on arrive au 27 mars 2027, un samedi. L’écart est de 14 semaines et 2 jours, soit 3 mois et 10 jours au calendrier, et il contient 72 jours ouvrés car les jours fériés ne sont pas retirés. Du 17 au 24 décembre 2026, il y a 7 jours, ou 8 en comptant aussi le jour de fin.",
      mistakes: ["Compter à la main le premier et le dernier jour et trouver un jour de plus que l’outil. Décidez d’abord si le jour de fin compte, puis utilisez la case à cocher.","Prendre 30 jours pour un mois. Les mois ont de 28 à 31 jours : « un mois plus tard » et « 30 jours plus tard » sont souvent deux dates différentes.","Lire le nombre de jours ouvrés comme des jours travaillés. Les jours fériés et les congés de l’entreprise ne sont pas retirés."],
    },
    'qr-code': {
      how: ["Le texte est converti en octets (UTF-8, donc les accents, le coréen, le japonais et les emojis fonctionnent) puis placé dans une grille carrée, avec des données supplémentaires de correction d’erreurs. La plus petite grille possible est utilisée : plus le contenu est long, plus le code est dense.", "Pour le Wi-Fi, l’outil écrit le format courant WIFI:T:…;S:…;P:…;;. Dans un nom ou un mot de passe, l’antislash, le point-virgule, la virgule, les guillemets doubles et les deux-points sont précédés d’un antislash. Une fiche contact est écrite en texte vCard 3.0."],
      example: "« https://example.com » (19 caractères) au niveau M tient dans une grille de 25 × 25. Avec une bordure blanche de 4 modules et une cible de 512 px, chaque module fait 15 px : le PNG mesure (25 + 8) × 15 = 495 px de large. Au niveau H, la grille passe à 29 × 29 et l’image à 481 px. Un code Wi-Fi pour le réseau Home avec le mot de passe abc123 contient le texte WIFI:T:WPA;S:Home;P:abc123;;",
      mistakes: ["Imprimer le code très petit, ou clair sur fond clair. Testez-le à la distance où il sera lu.", "Rogner la bordure blanche. Cette marge vide fait partie de ce dont les lecteurs ont besoin.", "Y mettre un lien que vous pourriez supprimer ou modifier. Le code contient le texte tel quel et ne peut pas être modifié ensuite : il faut en créer un nouveau."],
    },
    'password-generator': {
      how: ["Le jeu de caractères est la somme des types choisis : 26 minuscules + 26 majuscules + 10 chiffres = 62, et avec 25 symboles on atteint 87.", "La robustesse estimée est longueur × log2(taille du jeu) bits. Elle suppose chaque caractère tiré au hasard ; comme chaque type choisi apparaît au moins une fois, la valeur réelle est très légèrement inférieure."],
      example: "Un mot de passe de 16 caractères avec minuscules, majuscules et chiffres a un jeu de 62, soit 16 × log2(62) ≈ 95,3 bits. Avec les symboles, le jeu passe à 87 et donne ≈ 103,1 bits, tandis que 8 minuscules ne donnent que 8 × log2(26) ≈ 37,6 bits. Allonger rapporte donc plus qu'ajouter des types de caractères.",
      mistakes: ["Réutiliser le même mot de passe sur plusieurs sites. Même long et aléatoire, une seule fuite expose tous les autres. Créez-en un nouveau par site.", "Fermer la page sans enregistrer le mot de passe. L'outil ne garde aucun historique : placez-le tout de suite dans un gestionnaire.", "Construire un mot de passe avec des dates de naissance ou des prénoms. Une valeur générée au hasard est bien plus difficile à deviner."],
    },
    'spin-wheel': {
      how: ["Le gagnant est tiré avant que la roue ne bouge. On additionne tous les poids, on tire un nombre aléatoire sécurisé entre 0 et ce total, et le choix dans lequel il tombe gagne.", "La roue fait ensuite cinq à sept tours et ralentit pour s’arrêter bien à l’intérieur de la case gagnante, jamais sur un bord, pour que la flèche ne soit jamais ambiguë."],
      example: "Avec « Pizza *3, Crêpes, Sushi, Raclette », les poids font 3 + 1 + 1 + 1 = 6 : Pizza gagne 3/6 = 50 % du temps, et chacun des autres 1/6, environ 16,7 %.",
      mistakes: ["Écrire deux fois le même choix pour le favoriser : il est coupé en deux cases. Utilisez « *2 » pour une seule case plus large.", "Faire un tirage au sort sans « Retirer le gagnant », si bien que la même personne gagne deux fois.", "Partager dans un groupe public un lien contenant de vrais prénoms. Toute personne qui a le lien voit la liste."],
    },
    'char-count': {
      how: ["Les caractères sont comptés tels qu’on les voit, un emoji comme 👍🏽 compte donc pour un. « Espaces compris » inclut les espaces et retours à la ligne, « sans espaces » les retire.", "Un mot est un groupe de texte entre deux espaces ou retours à la ligne qui contient une lettre ou un chiffre. Le temps de lecture se base sur environ 195 mots par minute en français."],
      example: "« J’ai appris à coder en cassant des choses. » compte 8 mots, 42 caractères espaces compris et 35 sans espaces.",
      mistakes: ["Confondre signes et mots : un feuillet de 1 500 signes fait environ 250 mots.", "Oublier les espaces insécables avant « : ; ! ? », qui comptent aussi comme des caractères.", "Laisser le titre ou la bibliographie dans le cadre quand la limite ne vise que le corps du texte."],
    },
    'image-compressor': {
      how: [
        'Le navigateur ouvre l’image, la redessine sur un canevas à la largeur choisie, puis l’enregistre à nouveau dans le nouveau format. Le curseur de qualité fixe la part de détails que JPEG ou WebP peuvent abandonner ; PNG est sans perte, le curseur n’y change donc rien.',
        'Ce nouvel enregistrement supprime aussi les métadonnées cachées des photos, comme le modèle d’appareil et la position GPS.',
      ],
      example: 'Une photo de téléphone de 4000 × 3000 réduite à 1600 px de large devient 1600 × 1200 : seulement 16 % des pixels d’origine, d’où un fichier bien plus léger qu’en baissant seulement la qualité.',
      mistakes: [
        'Enregistrer des photos en PNG. Le PNG convient aux captures d’écran et aux graphiques ; pour une photo, il donne souvent un fichier plus lourd que le JPEG d’origine.',
        'Convertir un PNG transparent en JPEG. Le JPEG n’a pas de transparence : le fond devient blanc.',
        'Compresser plusieurs fois le même fichier. Chaque passage avec perte enlève un peu de détail ; repartez toujours de l’original.',
      ],
    },
    'image-to-pdf': {
      how: [
        'Chaque image devient une page. Avec « Comme l’image », la page prend la taille de la photo ; en A4 (210 × 297 mm) ou US Letter, l’image est ajustée dans la marge sans être déformée ni rognée.',
        'Le PDF est créé dans votre navigateur : rien n’est envoyé.',
      ],
      example: 'Trois photos de tickets prises au téléphone, en A4 avec une petite marge, donnent un PDF de trois pages avec un ticket droit par page, prêt pour une note de frais.',
      mistakes: [
        'Oublier l’ordre. Les pages suivent la liste : réordonnez avec les flèches avant de créer le PDF.',
        'Utiliser des photos en pleine taille alors que le formulaire limite le poids. Réduisez-les d’abord avec le compresseur d’images.',
        'Mélanger portrait et paysage en A4. Tout rentre, mais les photos en paysage paraissent petites ; « Comme l’image » garde la forme de chaque photo.',
      ],
    },
    tuner: {
      how: [
        'L’accordeur écoute par le micro, trouve la fréquence fondamentale de la note et la compare à la note cible la plus proche. L’écart s’affiche en cents : cents = 1200 × log2(fréquence mesurée ÷ fréquence cible).',
        'Les notes cibles sont calculées à partir du La4 de référence, 440 Hz par défaut. Ne le changez que si votre groupe ou orchestre s’accorde à une autre hauteur, comme 442 Hz.',
      ],
      example: 'La corde de La de la guitare (La2) doit sonner à 110 Hz. Si l’accordeur entend 108 Hz, c’est environ −32 cents : tendez la corde. À 111 Hz, c’est environ +16 cents, un peu trop haut.',
      mistakes: [
        'Laisser sonner plusieurs cordes. Étouffez les autres pour que l’accordeur n’entende qu’une note.',
        'Accorder en descendant vers la note. Partez un peu en dessous et remontez : la corde se stabilise et tient mieux.',
        'Accorder dans le bruit, ou croire que des cordes neuves tiendront tout de suite. Elles se détendent encore un jour ou deux.',
      ],
    },
    'typing-practice': {
      how: [
        'La vitesse se mesure en mots par minute (MPM) : cinq caractères corrects, espaces compris, comptent pour un mot. Seule la partie correctement tapée de la phrase compte, et le chrono démarre à la première touche.',
        'La précision compte chaque caractère erroné, même corrigé ensuite avec la touche d’effacement. Un nouveau record n’est enregistré qu’avec au moins 90 % de précision.',
      ],
      example: 'Si vous tapez 600 caractères corrects en 2 minutes 30, cela fait 600 ÷ 5 = 120 mots en 2,5 minutes, soit 48 MPM.',
      mistakes: [
        'Chercher la vitesse quand la précision baisse. Les erreurs coûtent plus de temps qu’elles n’en font gagner, et le record n’est pas enregistré.',
        'Regarder le clavier. Cela semble plus rapide au début, puis freine vos progrès.',
        'S’entraîner une heure par semaine plutôt que dix minutes par jour. Les séances courtes et quotidiennes s’ancrent plus vite.',
      ],
    },
    metronome: {
      how: [
        'BPM signifie battements par minute : un temps dure 60 ÷ BPM secondes. Les subdivisions ajoutent des clics réguliers dans chaque temps, et la mesure décide quel clic est accentué.',
        'Les clics sont programmés à l’avance sur l’horloge audio du navigateur, pas avec des minuteurs ordinaires : le tempo reste stable même si la page est occupée.',
      ],
      example: 'À 120 BPM, un temps dure 0,5 seconde. En croches, vous entendez 240 clics par minute, et une mesure à 3/4 dure 1,5 seconde.',
      mistakes: [
        'Commencer directement au tempo visé. Partez 20 à 30 % plus lentement et accélérez après quelques passages propres.',
        'Couper la subdivision trop tôt. Les clics de croches révèlent si vous pressez entre les temps.',
        'Taper le tempo seulement deux fois. Tapez au moins quatre fois pour une moyenne fiable.',
      ],
    },
    'compound-interest-calculator': {
      how: [
        'Chaque mois, le solde produit des intérêts, puis le versement mensuel est ajouté en fin de mois. Le taux annuel est converti en taux mensuel équivalent selon la capitalisation choisie ; annuelle, mensuelle et quotidienne donnent donc des résultats un peu différents.',
        'Intérêts = solde final − capital de départ − tous les versements.',
      ],
      example: 'Départ avec 10 000 €, 200 € par mois pendant 10 ans à 5 % capitalisés chaque mois : vous versez 34 000 € au total et finissez avec environ 47 527 €, dont environ 13 527 € d’intérêts.',
      mistakes: [
        'Saisir le taux affiché alors que frais et prélèvements en prennent une partie. Utilisez le rendement qui vous reste vraiment.',
        'Oublier l’inflation. Dans dix ans, 47 527 € achèteront moins qu’aujourd’hui.',
        'Croire qu’un placement rapporte le même taux chaque année. Le résultat est une moyenne indicative, pas une promesse.',
      ],
    },
    'vat-calculator': {
      how: [
        'Ajouter la taxe : TTC = HT × (1 + taux). Retirer la taxe d’un prix TTC : HT = TTC ÷ (1 + taux) ; la différence est la TVA.',
        'Ne retirez pas simplement le pourcentage : enlever 20 % à 120 € donne 96 €, alors que le bon HT est 100 €.',
      ],
      example: 'Une facture de 120 € TTC avec 20 % de TVA : 120 ÷ 1,20 = 100 € HT et 20 € de TVA. Pour un produit alimentaire à 5,5 %, 10,55 € TTC font 10,00 € HT.',
      mistakes: [
        'Appliquer le taux normal à des produits à taux réduit, comme beaucoup d’aliments ou les livres.',
        'Confondre prix HT et TTC dans les devis. Vérifiez avant de comparer.',
        'Arrondir chaque ligne séparément sur une longue facture. Les écarts s’additionnent.',
      ],
    },
    sudoku: {
      how: [
        'Chaque ligne, chaque colonne et chaque carré de 3 × 3 doit contenir les chiffres de 1 à 9 une seule fois. Chaque grille ici a une solution unique : elle se résout par la logique, sans deviner.',
        'La grille du jour est créée à partir de la date : tout le monde joue la même grille pour chaque niveau le même jour.',
      ],
      example: 'Si une ligne contient déjà 1, 2, 4, 5, 6, 7, 8 et 9, sa case vide est forcément 3. Si, dans un carré, toutes les cases sauf une sont exclues pour le 7 parce que leur ligne ou leur colonne a déjà un 7, le 7 va dans la case restante.',
      mistakes: [
        'Deviner quand on bloque. Passez d’abord chaque chiffre de 1 à 9 dans tous les carrés.',
        'Ne pas prendre de notes en moyen et difficile. Les candidats font apparaître des paires et des singletons cachés.',
        'Oublier de nettoyer les notes après avoir placé un chiffre, ce qui laisse des candidats devenus impossibles.',
      ],
    },
    'loan-calculator': {
      how: [
        'Avec des mensualités constantes, vous payez chaque mois P × r ÷ (1 − (1 + r)^−n), où P est le montant emprunté, r le taux mensuel et n le nombre de mois. Avec un amortissement constant, vous remboursez P ÷ n de capital plus les intérêts du capital restant : la mensualité baisse avec le temps.',
        'Avec un prêt in fine, vous payez seulement les intérêts (P × r par mois) et remboursez tout le capital à la fin.',
      ],
      example: 'Un prêt de 10 000 € à 5 % sur 3 ans : la mensualité constante est de 299,71 €, pour 789,52 € d’intérêts au total. L’amortissement constant commence à 319,44 € et coûte 770,83 € d’intérêts ; le prêt in fine coûte 1 500 €.',
      mistakes: [
        'Comparer seulement la mensualité. Une durée plus longue la réduit mais augmente le coût total des intérêts.',
        'Oublier frais et assurance. Comparez les offres avec le TAEG, qui inclut la plupart des frais.',
        'Considérer un taux variable comme fixe. Testez un taux supérieur de 1 à 2 points pour voir si vous pourriez encore payer.',
      ],
    },
    'focus-timer': {
      how: [
        'Le minuteur alterne des séances de concentration (25 minutes par défaut) et de courtes pauses (5 minutes), avec une longue pause (15 minutes) après chaque quatrième séance. Les trois durées sont réglables.',
        'Les sons d’ambiance sont générés en direct dans votre navigateur : rien n’est téléchargé ni enregistré.',
      ],
      example: 'Un cycle complet de quatre séances de 25 minutes dure 4 × 25 + 3 × 5 + 15 = 130 minutes, dont 100 minutes de travail concentré.',
      mistakes: [
        'Regarder son téléphone pendant les pauses. Levez-vous, buvez de l’eau ou quittez l’écran des yeux.',
        'Sauter les pauses quand tout va bien. On le paie souvent plus tard dans la journée.',
        'Commencer avec une tâche floue. Décidez avant de démarrer ce que vous finirez pendant cette séance.',
      ],
    },
  },
};

export default fr;
