# Vidéo de l'album : « Notre mariage » (juillet 2034)

Même style que les vidéos de Tenerife et de Paris : chaque étape en dessin animé (vos visages sur des personnages entiers, des bulles, un titre en haut), environ 1 min 23.

Étapes : les préparatifs (écran coupé), l'église et ses cloches, l'entrée de la mariée, les vœux et les alliances, « Je vous déclare mari et femme », le baiser, la sortie sous les pétales, les photos, le vin d'honneur, la première danse, la pièce montée, le lancer du bouquet, la fête, le feu d'artifice avec la vraie photo de l'album (`media/album/f_mariage.jpg`).

Musique : « Perfect » d'Ed Sheeran, choisie par Valentin. Le fichier n'est pas dans le dépôt : pour refaire la vidéo, il faut le remettre en `musique.mp3` dans ce dossier. Par-dessus, des bruitages synthétisés (`bruitages.py`).

## Fichiers

- `mariage-bd.html` : tout le dessin animé (personnage `person()` avec ses options, bulles, décors, étapes `b…()`, liste des étapes `SC_BD` à la fin).
- `render.py` : rend les images (`frames/`) et `plan.json` ; `bruitages.py` : les bruitages (`etape()` = les sons de chaque étape).

## Refaire la vidéo

```
PAGE=mariage-bd.html python3 render.py frames
python3 bruitages.py
ffmpeg -y -ss 0 -i musique.mp3 -i bruitages.wav -filter_complex "[0:a]atrim=0:83,asetpts=PTS-STARTPTS,afade=t=in:d=0.5,afade=t=out:st=79.0:d=4,volume=0.8,aresample=44100,aformat=channel_layouts=mono[m];[1:a]volume=1.0[b];[m][b]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -ac 1 -ar 44100 son.wav
ffmpeg -y -framerate 30 -i frames/f%04d.png -i son.wav -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 1 -ar 44100 -shortest -movflags +faststart ../../../2026/videos/3-mariage.mp4
ffmpeg -y -ss 35 -i ../../../2026/videos/3-mariage.mp4 -frames:v 1 -vf scale=640:427 -q:v 3 ../../../2026/videos/3-mariage.jpg
```

- **Musique calée sur les scènes** : La basse de la chanson entre à 34 s du fichier, pile au moment du baiser (étape `bBaiser`) : garder ce calage si les durées changent.
- Si la durée change (affichée par `render.py`), adapte `atrim` et le fondu (`afade=…:st=`).
