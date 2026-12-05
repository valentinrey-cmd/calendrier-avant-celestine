# Vidéo de l'album : « Notre tour du monde » (2035, nos 30 ans)

Même style que les vidéos de Tenerife et de Paris : chaque étape en dessin animé (vos visages sur des personnages entiers, des bulles, un titre en haut), environ 1 min 12.

Étapes : le décollage, l'avion sur la carte, New York, Rio, Bora Bora (le crabe), Sydney (le kangourou), le Japon, l'Égypte, Venise, le retour « 8 pays, 1 seul amour ».

Musique : « Adventure of a Lifetime » de Coldplay, choisie par Valentin. Le fichier n'est pas dans le dépôt : pour refaire la vidéo, il faut le remettre en `musique.mp3` dans ce dossier. Par-dessus, des bruitages synthétisés (`bruitages.py`).

## Fichiers

- `monde-bd.html` : tout le dessin animé (personnage `person()` avec ses options, bulles, décors, étapes `b…()`, liste des étapes `SC_BD` à la fin).
- `render.py` : rend les images (`frames/`) et `plan.json` ; `bruitages.py` : les bruitages (`etape()` = les sons de chaque étape).

## Refaire la vidéo

```
PAGE=monde-bd.html python3 render.py frames
python3 bruitages.py
ffmpeg -y -ss 9.5 -i musique.mp3 -i bruitages.wav -filter_complex "[0:a]atrim=0:72.3,asetpts=PTS-STARTPTS,afade=t=in:d=0.5,afade=t=out:st=68.3:d=4,volume=0.6,aresample=44100,aformat=channel_layouts=mono[m];[1:a]volume=1.0[b];[m][b]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -ac 1 -ar 44100 son.wav
ffmpeg -y -framerate 30 -i frames/f%04d.png -i son.wav -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 1 -ar 44100 -shortest -movflags +faststart ../../../2026/videos/5-tour-du-monde-2035.mp4
ffmpeg -y -ss 31 -i ../../../2026/videos/5-tour-du-monde-2035.mp4 -frames:v 1 -vf scale=640:427 -q:v 3 ../../../2026/videos/5-tour-du-monde-2035.jpg
```

- **Musique calée sur les scènes** : Le gros rythme de la chanson (16,5 s du fichier) arrive pile quand l'avion décolle (étape `bDepart`).
- Si la durée change (affichée par `render.py`), adapte `atrim` et le fondu (`afade=…:st=`).
