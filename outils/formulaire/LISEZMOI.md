# Le formulaire d'accusation (image du puzzle)

`formulaire.html` dessine le formulaire d'accusation que Célestine reconstitue morceau par morceau derrière les 24 cases (`2026/media/puzzle/formulaire-accusation.webp`, 1200 × 1800, chemin `DEF_IMG` dans `2026/js/medias.js`).

Ce qu'il doit dire (cohérent avec l'enquête) : « Le bracelet au cœur rose », **un seul cœur rose serti** dans la chaîne, offert le 24 décembre 2025, disparition constatée le dimanche 29 novembre, et les 9 personnes entendues : Noémie, Emma, Nora, Erika, Eya, Edgar, Valérie, Sandrine, Valentin.

Pour refaire l'image après une modification de `formulaire.html` :

```
node fabrique.mjs /chemin/vers/chrome
```

Il faut `puppeteer-core` installé à côté (hors dépôt) et les polices Archivo Black, Comic Relief et Liberation Serif sur la machine.
