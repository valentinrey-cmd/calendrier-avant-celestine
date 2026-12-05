# Vidéo de l'album : « Papy fait le show » (un dimanche de 2072)

Même style que les vidéos de Tenerife et de Paris : chaque étape en dessin animé (vos visages sur des personnages entiers, des bulles, un titre en haut), environ 1 min 13.

Étapes : les petits-enfants qui arrivent, le goûter, cache-cache (les pieds de Papy), les vinyles, le disco, le grand écart (CRAC, le dos), Mamie qui prend le relais, la médaille, la photo de famille, la fin avec les vraies photos de l'album (`f_papi.jpg`, `f_vieux.jpg`).

Musique : « Stayin' Alive » des Bee Gees, choisie par Valentin. Le fichier n'est pas dans le dépôt : pour refaire la vidéo, il faut le remettre en `musique.mp3` dans ce dossier. Par-dessus, des bruitages synthétisés (`bruitages.py`).

## Fichiers

- `papy-bd.html` : tout le dessin animé (personnage `person()` avec ses options, bulles, décors, étapes `b…()`, liste des étapes `SC_BD` à la fin).
- `render.py` : rend les images (`frames/`) et `plan.json` ; `bruitages.py` : les bruitages (`etape()` = les sons de chaque étape).

## Refaire la vidéo

```
PAGE=papy-bd.html python3 render.py frames
python3 bruitages.py
ffmpeg -y -ss 1.0 -i musique.mp3 -i bruitages.wav -filter_complex "[0:a]atrim=0:73,asetpts=PTS-STARTPTS,afade=t=in:d=0.5,afade=t=out:st=69.0:d=4,volume=0.75,aresample=44100,aformat=channel_layouts=mono[m];[1:a]volume=1.0[b];[m][b]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -ac 1 -ar 44100 son.wav
ffmpeg -y -framerate 30 -i frames/f%04d.png -i son.wav -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 1 -ar 44100 -shortest -movflags +faststart ../../../2026/videos/6-papy-show.mp4
ffmpeg -y -ss 37 -i ../../../2026/videos/6-papy-show.mp4 -frames:v 1 -vf scale=640:427 -q:v 3 ../../../2026/videos/6-papy-show.jpg
```

- **Musique calée sur les scènes** : La musique commence directement (la seconde de silence du fichier est coupée).
- Si la durée change (affichée par `render.py`), adapte `atrim` et le fondu (`afade=…:st=`).
