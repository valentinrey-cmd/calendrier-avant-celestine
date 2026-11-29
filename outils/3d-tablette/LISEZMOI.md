# La tablette de révision 3D (souvenir du boss Nora, jour 15)

`2026/3d/tablette.glb` = une tablette (format iPad Air 11 pouces) et son stylet aimanté sur le bord du haut, **fabriqués par programme** (pas de Meshy : formes simples, et l'écran doit rester lisible).
L'écran affiche la vraie fiche de cours de Célestine (« Traitement chez la femme enceinte »).

1. `ecran.jpg` : la photo de l'écran, redressée par `ecran.py` (les 4 coins de l'écran ont été repérés à la main sur la photo d'origine, qui n'est pas gardée ici). Pour changer de fiche : mettre la nouvelle photo en `photo.jpg`, ajuster les coins `src` dans `ecran.py`, lancer `python3 ecran.py`.
2. `node fabrique.mjs ecran.jpg ../../2026/3d/tablette.glb` (il faut `@gltf-transform/core` dans npm) : corps en aluminium aux bords arrondis, verre noir, écran (la fiche, un peu lumineuse), bloc photo au dos, stylet blanc à pointe grise.

Dans le jeu : `OBJ3D.tablette` (`js/vue-3d.js`, détail à toucher sur la fiche) et `VITRINE` (`js/tresors.js`, gagnée contre Nora, jour 15).
