# La trace de colle sur le cœur 3D

`colle.mjs` ajoute la colle à ongles de Noémie sur le cœur en 3D (`2026/3d/coeur-colle.glb`, ouvert par « Voir l'objet en 3D » sous l'agrandissement du selfie) : des gouttes blanc nacré, translucides et brillantes, posées sur la pierre au pied de la griffe arrière droite, avec une petite coulure le long de la griffe.

Relançable sans risque : l'ancienne colle (nœud « colle ») est retirée avant d'en remettre. Pour changer la taille, la place ou la couleur, modifier la liste des gouttes `[x, y, z, rayon, aplatissement]` ou le matériau, puis :

```
node colle.mjs
```

Il faut `@gltf-transform/core` et `@gltf-transform/extensions` installés à côté (hors dépôt).
