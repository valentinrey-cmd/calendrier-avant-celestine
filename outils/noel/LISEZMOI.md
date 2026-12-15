# Têtes « tenue de fête » du 24 décembre

`fabrique.py` prend les vraies têtes de `2026/media/persos/` et y pose un bonnet de Noël (`bonnet.svg`), ou un serre-tête bois de renne pour Célestine (`bois.svg`), dans le même cadre que l'original (mêmes dimensions). Les images vont dans `2026/media/noel/`, utilisées le 24 par `noelTetes()` (`2026/js/evenements-noel.js`).

- Réglages de chaque tête dans `T` : `cx`, `cy` = milieu du bord du bonnet (fraction de l'image), `w` = largeur du bord, `a` = inclinaison en degrés.
- Lancer depuis la racine du dépôt : `python3 outils/noel/fabrique.py` (ou avec des noms : `python3 outils/noel/fabrique.py emma nora`). Il faut Chrome et playwright.
