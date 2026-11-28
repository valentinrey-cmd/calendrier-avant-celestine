# Le badge de la blouse 3D

`2026/3d/blouse.glb` = la blouse de Célestine faite avec Meshy (à partir de sa photo à la pharmacie) + son badge,
épinglé côté gauche de la poitrine. Meshy ne sait pas écrire un texte lisible : le badge est fabriqué ici, par programme.

1. `python3 badge.py` : dessine le badge (`couleur.png`) : fond blanc, croix de pharmacie verte, « Célestine NOËL »,
   « Étudiante en pharmacie ».
2. `node ajoute-badge.mjs blouse-meshy.glb ../../2026/3d/blouse.glb` : cherche la surface de la blouse à hauteur de
   poitrine et y pose le badge, à plat contre le tissu. Il faut `@gltf-transform/core`, `@gltf-transform/extensions`,
   `@gltf-transform/functions` et `sharp` (npm). Il affiche le centre du badge : c'est le détail `badge` de `OBJ3D.blouse`
   (`2026/js/vue-3d.js`).

Pour changer le texte : les deux lignes `txt(...)` dans `badge.py`.
Le fichier créé (`couleur.png`) n'est pas gardé : voir `.gitignore`.
