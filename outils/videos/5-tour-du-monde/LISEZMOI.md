# Vidéo de l'album : « Notre tour du monde » (2035, nos 30 ans)

Même style que les vidéos de Tenerife et de Paris : chaque étape en dessin animé (vos visages sur des personnages entiers, des bulles, un titre en haut), environ 1 min 21.

Étapes : départ de Lyon (terminal et baie vitrée), l'avion sur la carte, New York (statue de la Liberté), Rio (le Christ Rédempteur), Bora Bora (le crabe), Sydney (le kangourou), le Japon, l'Égypte, Venise en gondole, la surprise de Valentin (« une petite cerise sur le gâteau » : il sort de sa poche une carte postale pliée, l'ouvre, puis gros plan sur la carte dans ses mains avec son petit mot, `cartePostale()` ; attention, `carte()` est la carte du monde des vols), le parapente au-dessus des nuages comme la première fois (repris de la vidéo de Tenerife), et le retour à Lyon « 9 pays, 1 seul amour ».

Musique : « Adventure of a Lifetime » de Coldplay, choisie par Valentin. Le fichier n'est pas dans le dépôt : pour refaire la vidéo, il faut le remettre en `musique.mp3` dans ce dossier. Par-dessus, des bruitages synthétisés (`bruitages.py`).

## Fichiers

- `monde-bd.html` : tout le dessin animé (personnage `person()` avec ses options, bulles, décors, étapes `b…()`, liste des étapes `SC_BD` à la fin).
- `render.py` : rend les images (`frames/`) et `plan.json` ; `bruitages.py` : les bruitages (`etape()` = les sons de chaque étape).

## Refaire la vidéo

```
PAGE=monde-bd.html python3 render.py frames
python3 bruitages.py
ffmpeg -y -ss 9.5 -i musique.mp3 -i bruitages.wav -filter_complex "[0:a]atrim=0:81.4,asetpts=PTS-STARTPTS,afade=t=in:d=0.5,afade=t=out:st=77.4:d=4,volume=0.6,aresample=44100,aformat=channel_layouts=mono[m];[1:a]volume=1.0[b];[m][b]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -ac 1 -ar 44100 son.wav
ffmpeg -y -framerate 30 -i frames/f%04d.png -i son.wav -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 1 -ar 44100 -shortest -movflags +faststart ../../../2026/videos/5-tour-du-monde-carte-postale.mp4
ffmpeg -y -ss 30 -i ../../../2026/videos/5-tour-du-monde-carte-postale.mp4 -frames:v 1 -vf scale=640:427 -q:v 3 ../../../2026/videos/5-tour-du-monde-carte-postale.jpg
```

- **Musique calée sur les scènes** : Le gros rythme de la chanson (16,5 s du fichier) arrive pile quand l'avion décolle (étape `bDepart`).
- Si la durée change (affichée par `render.py`), adapte `atrim` et le fondu (`afade=…:st=`).
