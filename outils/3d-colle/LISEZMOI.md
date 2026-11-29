# La trace de colle sur le cœur 3D

`colle.mjs` ajoute la colle à ongles de Noémie sur le cœur en 3D (`2026/3d/coeur-recolle.glb`, ouvert par « Voir l'objet en 3D » sous l'agrandissement du selfie).

Ce n'est pas un objet posé dessus : le script recopie les triangles du modèle autour du pied de la griffe arrière droite (la griffe et le bord de la pierre), les décolle à peine de la surface et les recouvre d'un vernis miel translucide et brillant (avec un vernis « clearcoat »). Le bord est irrégulier, comme une colle qui a coulé puis séché.

Réglages en haut du script : `CENTRE`, `RAYON`, `DECOLLE` (épaisseur), `TEINTE` (couleur + opacité). Relançable sans risque : l'ancienne colle (matériau « colle ») est retirée avant d'en remettre.

```
node colle.mjs
```

Il faut `@gltf-transform/core` et `@gltf-transform/extensions` installés à côté (hors dépôt). Après une modification, changer le nom du fichier `.glb` (et ses mentions dans `js/vue-3d.js` et `js/fichiers.js`) pour que les applis téléchargent bien la nouvelle version.
