# Le récap « Notre année » : ses médias

Le récap (`2026/js/recap.js`, styles `2026/css/14-recap.css`) se débloque après le boss final. Ses trois médias sont dans `2026/media/recap/` :

- `musique.mp3` : « I Feel It Coming » (The Weeknd ft. Daft Punk), envoyée par Valentin, **montée à 3 min 07** : du début jusqu'à 2:35, puis raccord sur 3:57 (le même passage du refrain, 32 mesures plus loin, trouvé en comparant le son mesure par mesure : 97 % de ressemblance, raccord inaudible) jusqu'à la fin douce de la chanson. La chanson est à 92 battements par minute (une mesure = 2,58 s) : chaque page du récap commence sur une mesure (`RECAPT`), et le fond pulse sur chaque temps (`RECAPB`, mesurés avec librosa).
- `bracelet.webp` : le vrai bracelet en 3D (`2026/3d/bracelet.glb`), pris en photo sur fond transparent par `photo.html`.
- `mot.jpg` : la photo de Tenerife sous les étoiles (album), sans le filigrane « stargazing tenerife ». Elle est derrière le mot de la fin.

Pour tout refaire : `python3 outils/recap/fabrique.py <chanson-originale.mp3>` depuis la racine du dépôt (ffmpeg, Pillow, numpy, Google Chrome + playwright). La chanson originale n'est pas gardée dans le dépôt.

Si on change de chanson : refaire le montage, puis mesurer ses temps (librosa `beat_track`) pour remplacer `RECAPB`, et recaler `RECAPT` (début des pages) et `RECAPFIN` dans `recap.js`.

Le texte du mot de la fin est dans `2026/js/contenu.js` (`CONTENU.recapMot`).
