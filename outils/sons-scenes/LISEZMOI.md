# Bruitages des objets des scènes

`fabrique.py` fabrique tous les sons de `2026/media/sons-scenes/` (un fichier `.mp3` par son, joués par `bruit()` dans `2026/js/cinematiques.js`).

- **Vrais enregistrements**, tous sous licence **CC0** (domaine public, aucune mention obligatoire) :
  - Kenney « RPG Audio » (porte, grincement, tissu pour les ailes, couteau pour la gravure) ;
  - Kenney « Impact Sounds » (céramique du mug, bois pour toquer, métal) ;
  - Soundza « SoundKit » (touche de machine à écrire, « ding », bulles, souffle, appareil photo, buzzer…).
- **Sons fabriqués** par le script (aucun enregistrement libre ne convenait) : machine à café (pompe, glouglous, vapeur, filet de café), café renversé, gouttes, pigeon, hibou, chat, feu qui crépite, grelots, cloche d'horloge, sifflet, lampadaire qui grésille, stores, retour chariot, craie, porte de garage, tiroir.

Pour refaire les sons :

```sh
mkdir -p /tmp/sfx && cd /tmp/sfx
git clone --depth 1 https://github.com/Boyquotes/kenney-rpg-audio-for-godot.git rpg
git clone --depth 1 https://github.com/soundza/soundkit.git sk
git clone --depth 1 --filter=blob:none --sparse https://github.com/iree-gd/iree.gd.git imp && (cd imp && git sparse-checkout set sample/assets/audio/impact)
cd - && python3 outils/sons-scenes/fabrique.py /tmp/sfx
```

Pour ajouter un son : une ligne dans `SONS` (ici), son nom dans `SONS_SCENES` (et son volume dans `SONVOL` si besoin) dans `cinematiques.js`, et le fichier dans la liste `medias` de `2026/js/fichiers.js`.
