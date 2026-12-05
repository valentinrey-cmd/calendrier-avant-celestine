# Vidéo de l'album : « Papy fait le show » (un dimanche de 2072)

Même style que les vidéos de Tenerife et de Paris : chaque étape en dessin animé (vos visages sur des personnages entiers, des bulles, un titre en haut), 1 min 15. Pas de chien (Célestine n'aime pas les chiens).

Cheveux blancs : ce sont vos vraies photos dont les cheveux ont été blanchis (`tete-papy.webp` : cheveux courts, `tete-mamie.webp`), pas un contour par-dessus ; Mamie a en plus de longs cheveux blancs qui tombent sur ses épaules (option `vieux: 'long'` du personnage). Les têtes sont faites depuis `2026/media/persos/valentin.webp` et `celestine.webp` : la zone des cheveux (au-dessus de la ligne du front, tracée à la main) est passée en blanc en gardant le relief et des mèches.

Étapes : l'arrivée des petits-enfants, les crêpes de Papy (la crêpe se colle au plafond), cache-cache (les pieds sous le rideau, BOUH !), DJ Papy et la boule à facettes, le show disco, le grand écart (CRAC), l'évacuation de Papy par les petits, Mamie en B-girl (toupie sur la tête), la médaille, la photo de famille, la fin avec les vraies photos de l'album (`f_papi.jpg`, `f_vieux.jpg`).

## Fichiers

- `papy-bd.html` : tout le dessin animé (salon commun de la maison de Papy et Mamie : `salon()`, `cheminee()`, `canape()`… ; personnage `person()` avec ses options, dont `poele` ; étapes `b…()` ; liste `SC_BD` à la fin).
- `render.py` : rend les images (`frames/`) et `plan.json` ; `bruitages.py` : les bruitages (dont l'aiguille sur le vinyle et le « scratch » du grand écart).
- `mixe.sh` : la bande-son, qui change avec l'histoire.

## La bande-son (calée sur les scènes)

Les 4 chansons, choisies par Valentin, ne sont pas dans le dépôt : pour refaire la vidéo, les remettre dans ce dossier sous ces noms.

| Moment | Fichier | Où dans la chanson |
|---|---|---|
| 0 → 25 s : arrivée, crêpes, cache-cache | `m1-happy.mp3` (« Happy », Pharrell Williams) | dès le début (5,3 s du fichier) |
| 25,2 s : Papy pose l'aiguille sur le vinyle → 38,1 s : coupé net au CRAC (scratch) | `m2-stayin-alive.mp3` (« Stayin' Alive », Bee Gees) | dès le début (1 s) |
| 44,3 s : l'intro démarre pendant l'évacuation, le gros son tombe pile quand Mamie lance sa toupie (~51 s) | `m3-jump-around.mp3` (« Jump Around », House of Pain) | 0,5 s (le beat tombe à 7 s du fichier) |
| 56,1 s → fin : la médaille, la photo, la fin | `m4-champions.mp3` (« We Are the Champions », Queen) | 104,8 s : le refrain tombe sur la médaille |

## Refaire la vidéo

```
PAGE=papy-bd.html python3 render.py frames
python3 bruitages.py
./mixe.sh
ffmpeg -y -framerate 30 -i frames/f%04d.png -i son.wav -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 1 -ar 44100 -shortest -movflags +faststart ../../../2026/videos/6-papy-cheveux-blancs.mp4
ffmpeg -y -ss 33 -i ../../../2026/videos/6-papy-cheveux-blancs.mp4 -frames:v 1 -vf scale=640:427 -q:v 3 ../../../2026/videos/6-papy-cheveux-blancs.jpg
```

- Si les durées des étapes changent, recaler les moments de `mixe.sh` (`adelay` = début en millisecondes) sur les nouveaux temps de `plan.json`.
