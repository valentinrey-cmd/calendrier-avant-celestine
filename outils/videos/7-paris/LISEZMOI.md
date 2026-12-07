# Vidéo n°7 : « Notre escapade à Paris » (12 et 13 août 2025)

Même style que la vidéo de Tenerife (`../4-tenerife/`) : chaque étape en dessin animé (vos visages sur des personnages, des bulles), puis les vraies photos en polaroïds et les vraies vidéos.

Étapes : carte Lyon → Paris, le train, l'appart' place de la Bastille, la visite de Paris en touristes (les Champs-Élysées avec l'Arc de Triomphe, puis un selfie au Louvre, à Notre-Dame et au Sacré-Cœur), le car vers le parc Astérix (gare routière de Bercy), parc Astérix, BlaBlaCar raté puis Uber, bowling avec les copains (+ vraie vidéo, son d'origine), basket d'arcade, La Galerie Dior (+ vraie vidéo de la robe), balade dans Paris, tour Eiffel qui scintille (+ vraie vidéo de 23 h), le retour en train le lendemain, collage de fin.

Dans l'album : 2e vidéo de `CONTENU.videos` (`2026/js/contenu.js`), donc débloquée par le 2e boss, juste après Tenerife (que Célestine avait déjà gagnée) ; dans le livre, elle est rangée au début du chapitre « Nos voyages », avant Tenerife (`apres: ''`).

Musique : « Les Champs-Élysées » de Joe Dassin, choisie par Valentin. Le fichier n'est pas dans le dépôt : pour refaire la vidéo, il faut le remettre en `champs-elysees.mp3` dans ce dossier. Par-dessus, des bruitages synthétisés (`bruitages.py`) et le vrai son de la vidéo du bowling (`bowling-son.wav`, pendant lequel la musique baisse).

## Fichiers

- `paris-bd.html` : le montage (personnages, bulles, polaroïds, vraies vidéos, liste des étapes `SC_BD`).
- `decors.js` : les décors dessinés (`sIntro`, `sTrain` + le TGV `tgv()`, `sBastille`, `sChamps`, `sLouvre`, `sNotreDame`, `sSacreCoeur`, `sGare`, `sAsterix`, `sRate`, `sBowling`, `sBasket`, `sDior`, `sRue`, `sEiffel`, la tour Eiffel `tour()`, les immeubles `haussmann()`, les arbres `arbre()` : un arbre qui défile reçoit une graine fixe, sinon son feuillage change de forme à chaque image).
- `photos/` : les vraies photos (réduites à 1600 px).
- `bowling.mp4`, `dior.mp4`, `scintille.mp4` : les extraits des vraies vidéos (portrait, 960 px de haut).
- `render.py` : rend les images (`frames/`) et `plan.json` ; `bruitages.py` : les bruitages.

## Refaire la vidéo

```
python3 render.py frames
python3 bruitages.py
ffmpeg -y -i champs-elysees.mp3 -i bruitages.wav -filter_complex "[0:a]atrim=0:117.8,asetpts=PTS-STARTPTS,afade=t=in:d=0.4,afade=t=out:st=113.8:d=4,volume='if(between(t,51.2,61.2),0.25,0.8)':eval=frame,aresample=44100,aformat=channel_layouts=mono[m];[1:a]volume=1.0[b];[m][b]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -ac 1 -ar 44100 son.wav
ffmpeg -y -framerate 30 -i frames/f%04d.png -i son.wav -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 1 -ar 44100 -shortest -movflags +faststart ../../../2026/videos/7-paris-monuments.mp4
ffmpeg -y -ss 90 -i ../../../2026/videos/7-paris-monuments.mp4 -frames:v 1 -vf scale=640:427 -q:v 3 ../../../2026/videos/7-paris-monuments.jpg
```

- Si la durée change (affichée par `render.py`), adapte `atrim`, le fondu et le moment où la musique baisse (début et fin de `vid_bowling` dans `plan.json`).
