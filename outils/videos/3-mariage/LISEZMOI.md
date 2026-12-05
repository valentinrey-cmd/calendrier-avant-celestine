# Vidéo de l'album : « Notre mariage » (juillet 2034)

Même style que les vidéos de Tenerife et de Paris : chaque étape en dessin animé (vos visages sur des personnages entiers, les copains avec leurs vraies têtes détourées, des bulles, un titre en haut), version comédie, 1 min 40.

Étapes (`SC_BD`) : le titre « Le grand oui », les préparatifs (écran coupé : Emma coiffe Célestine, Valentin ajuste sa cravate), Valentin en retard qui traverse Lyon en courant (horloge 14 h 59), l'arrivée devant l'église (« T'es en retard !!! »), la longue entrée de la mariée vue de dos (22 s : les invités assis derrière les dossiers des bancs, `banc()` / `assis()` ; il pleure, Edgar filme, elle pleure aussi), les alliances en gros plan sur les mains (le prêtre les passe au doigt, `main3()`, `alliance()`), les vœux, le baiser, la sortie sous le riz d'Edgar, la pièce montée (la crème sur le nez, puis la part de gâteau en pleine figure : « VENGEANCE ! »), le buffet (« TCHIN ! », tout le monde finit pompette, `flute()`), la chenille (même le curé), le bouquet attrapé par le curé, le feu d'artifice avec la vraie photo de l'album (`media/album/f_mariage.jpg`).

La tête d'Edgar est détourée dans `edgar-detoure.webp` (faite depuis `2026/media/persos/edgar.webp`) ; les autres copains viennent de `2026/media/persos/detoures/`.

## Fichiers

- `mariage-bd.html` : tout le dessin animé (personnage `person()` avec ses options, dont `dos` pour la mariée vue de dos ; décors `egliseDehors()`, `egliseDedans()`, `reception()` ; étapes `b…()` ; liste `SC_BD` à la fin).
- `render.py` : rend les images (`frames/`) et `plan.json` ; `bruitages.py` : les bruitages (`etape()` = les sons de chaque étape).
- `mixe.sh` : la bande-son, qui change avec l'histoire.

## La bande-son (calée sur les scènes)

Les 4 chansons, choisies par Valentin, ne sont pas dans le dépôt : pour refaire la vidéo, les remettre dans ce dossier sous ces noms. Elles s'enchaînent en fondu, sur un temps fort.

| Moment | Fichier | Où dans la chanson |
|---|---|---|
| 0 → 19,6 s : préparatifs, course, arrivée (doucement, sous les bruitages) | `m1-mission-impossible.mp3` (« Mission: Impossible ») | dès le début |
| 19,6 → 62,4 s : l'entrée de la mariée, les alliances, les vœux, le baiser | `m2-ordinary.mp3` (Alex Warren, « Ordinary ») | depuis le tout début ; le refrain (38,9 s du fichier) tombe pile sur le baiser (58,5 s) |
| 61,2 → 81,3 s : la sortie, la pièce montée, le buffet | `m3-marry-you.mp3` (Bruno Mars, « Marry You ») | depuis le début (les cloches) ; sa phrase finit pile au début de la chenille |
| 81,3 → 93,9 s : la chenille, le bouquet | `m4-chenille.mp3` (« La Chenille », La Bande à Basile) | 23,94 s : lancée d'un coup sur « LA CHENILLE ! » |
| 92,1 s → fin : la photo, le feu d'artifice | `m2-ordinary.mp3` | 163,3 s : le dernier refrain |

## Refaire la vidéo

```
PAGE=mariage-bd.html python3 render.py frames
python3 bruitages.py
./mixe.sh
ffmpeg -y -framerate 30 -i frames/f%04d.png -i son.wav -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 1 -ar 44100 -shortest -movflags +faststart ../../../2026/videos/3-mariage-comedie.mp4
ffmpeg -y -ss 58.6 -i ../../../2026/videos/3-mariage-comedie.mp4 -frames:v 1 -vf scale=640:427 -q:v 3 ../../../2026/videos/3-mariage-comedie.jpg
```

- Si les durées des étapes changent, recaler les moments de `mixe.sh` (`adelay` = début en millisecondes) sur les nouveaux temps de `plan.json`.
