# Vidéo de l'album : « Leçon de ski sur la piste rouge » (hiver 2028)

Même style que les vidéos de Tenerife et de Paris : chaque étape en dessin animé (vos visages sur des personnages entiers, des bulles, un titre en haut), environ 1 min 13.

Étapes : la station de La Clusaz, la télécabine, le sommet (elle recule toute seule), la leçon du chasse-neige sur la verte (vu de face, spatules en pointe : option `chasse` du personnage), le télésiège (le gant qui tombe), le panneau PISTE ROUGE, la descente vue de dos (on les suit dans la pente penchée, la vallée tout en bas ; lui fait des virages, elle file en chasse-neige et le dépasse : `sPente()`, `skisDos()`, personnage vu de dos avec l'option `dos`), la musique décolle à ce moment, Célestine qui prend le tremplin (`sBosse()`, `tremplin()`), fait un salto avec une vrille et se plante dans la neige (BADABOUM), Valentin qui se moque d'elle, sa revanche en boules de neige, la soirée raclette et chocolat chaud au chalet, la fin « Notre première fois au ski ❤ » (notre toute première fois au ski ensemble : Célestine n'avait skié qu'une fois, toute petite).

Musique : « Don't Stop Me Now » de Queen, choisie par Valentin. Le fichier n'est pas dans le dépôt : pour refaire la vidéo, il faut le remettre en `musique.mp3` dans ce dossier. Par-dessus, des bruitages synthétisés (`bruitages.py`).

## Fichiers

- `ski-bd.html` : tout le dessin animé (personnage `person()` avec ses options, bulles, décors, étapes `b…()`, liste des étapes `SC_BD` à la fin).
- `render.py` : rend les images (`frames/`) et `plan.json` ; `bruitages.py` : les bruitages (`etape()` = les sons de chaque étape).

## Refaire la vidéo

```
PAGE=ski-bd.html python3 render.py frames
python3 bruitages.py
ffmpeg -y -ss 5.0 -i musique.mp3 -i bruitages.wav -filter_complex "[0:a]atrim=0:73,asetpts=PTS-STARTPTS,afade=t=in:d=0.5,afade=t=out:st=69.0:d=4,volume=0.8,aresample=44100,aformat=channel_layouts=mono[m];[1:a]volume=1.0[b];[m][b]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -ac 1 -ar 44100 son.wav
ffmpeg -y -framerate 30 -i frames/f%04d.png -i son.wav -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 1 -ar 44100 -shortest -movflags +faststart ../../../2026/videos/2-ski-chasse-neige.mp4
ffmpeg -y -ss 42.3 -i ../../../2026/videos/2-ski-chasse-neige.mp4 -frames:v 1 -vf scale=640:427 -q:v 3 ../../../2026/videos/2-ski-chasse-neige.jpg
```

- **Musique calée sur les scènes** : Quand la piste rouge commence (étape `bDescente`), la batterie de la chanson entre pile à ce moment (vers 39,6 s du fichier) : garder `-ss` = 39,6 − (début de `bDescente` + 0,9) si les durées changent.
- Si la durée change (affichée par `render.py`), adapte `atrim` et le fondu (`afade=…:st=`).
