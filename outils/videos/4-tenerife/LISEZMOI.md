# Vidéo n°4 de l'album : « Notre voyage à Tenerife » (août 2026)

Souvenir de 1 min 39 (960×640, 30 images/s) qui **mélange le dessin animé et le réel**. Chaque étape commence en dessin animé, dans le style des autres vidéos de l'album : vos visages en photo sur des corps entiers, des bulles, des paysages illustrés. Ensuite, les vraies photos du voyage arrivent en polaroïds, pendant que les personnages animés passent la tête en bas de l'écran avec une bulle. Le parapente montre aussi un extrait de la vraie vidéo.

Musique : « Riptide » de Vance Joy, choisie par Valentin. Le fichier n'est pas dans le dépôt : pour refaire la vidéo, il faut le remettre en `riptide.mp3` dans ce dossier. Par-dessus, des bruitages synthétisés (`bruitages.py`).

Ordre du voyage :

1. Carte de l'île.
2. La plage (dessin), puis la vraie photo de la crique.
3. Snorkeling avec les tortues (dessin sous l'eau), puis la vraie photo en combinaisons (Playa de Las Vistas).
4. Coucher de soleil sur le Teide, puis le vrai selfie au-dessus de la mer de nuages.
5. Les étoiles, puis la vraie photo « stargazing ».
6. Siam Park, puis le vrai plan du parc.
7. La descente en rappel, puis Célestine sur la corde et le groupe du canyoning sous l'arche.
8. La forêt d'Anaga, puis Valentin accroché à l'arbre et le selfie sur les crêtes.
9. Santiago del Teide, puis la vraie photo de l'église.
10. Masca (dessin seulement).
11. Le parapente (dessin), puis 12 s de la vraie vidéo (`parapente.mp4`, son d'origine dans `parapente-son.wav`) : le final.
12. Fin : collage de trois vrais polaroïds, « Notre plus beau voyage ».

Fichiers :

- `tenerife-bd.html` : le montage (`SC_BD`), les étapes dessinées (`bPlage`, `bTortues`, `bCoucher`…), les vraies photos (`reel()`, `polaroid()`) et la vraie vidéo (`rParapente`).
- `decors.js` : les paysages (`sPlage(u, D, 'plage' | 'mer')`, …) et la fin (`sOutro`, le collage).
- `photos/` : les vraies photos (1600 px au plus).
- `parapente.mp4` + `parapente-son.wav` : l'extrait de la vraie vidéo du parapente (37 s → 44,5 s, puis 95 s → 99,5 s de la vidéo d'origine).
- `render.py` : dessine les images (et extrait celles de la vraie vidéo dans `vframes/`), écrit `plan.json` (les heures des étapes).
- `bruitages.py` : les bruitages, d'après `plan.json` : vagues et mouettes, plongeon et bulles, grillons, toboggan et « splash », corde et mousqueton, oiseaux et pas, cloches, déclic des polaroïds, et le vrai vent du parapente.

Pour la refaire :

```bash
cd outils/videos/4-tenerife
python3 render.py frames          # les images + plan.json
python3 bruitages.py              # bruitages.wav
ffmpeg -y -i riptide.mp3 -i bruitages.wav -filter_complex "[0:a]atrim=0:99.1,asetpts=PTS-STARTPTS,afade=t=in:d=0.4,afade=t=out:st=95.6:d=3.5,volume=0.8,aresample=44100,aformat=channel_layouts=mono[m];[1:a]volume=1.0[b];[m][b]amix=inputs=2:normalize=0,alimiter=limit=0.95[o]" -map "[o]" -ac 1 -ar 44100 son.wav
ffmpeg -y -framerate 30 -i frames/f%04d.png -i son.wav -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -ac 1 -ar 44100 -shortest -movflags +faststart ../../../2026/videos/4-tenerife-voyage.mp4
ffmpeg -y -ss 95 -i ../../../2026/videos/4-tenerife-voyage.mp4 -frames:v 1 -vf scale=640:427 -q:v 3 ../../../2026/videos/4-tenerife-voyage.jpg
```

- Si la durée change (affichée par `render.py`), adapte `atrim` et le fondu (`afade=…:st=`) de la musique.
- Les polices utilisées sont Crimson Text et Inter. Elles doivent être installées sur la machine qui fait le rendu.
- Si la vidéo est refaite, donne-lui un **nouveau nom** (et change `CONTENU.videos` dans `2026/js/contenu.js`) : les appareils gardent l'ancienne en mémoire sous son nom.
