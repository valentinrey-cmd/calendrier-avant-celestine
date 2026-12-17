# Le récap « Notre année » : ses médias

Le récap (`2026/js/recap.js`, styles `2026/css/14-recap.css`) se débloque après le boss final. Ses trois médias sont dans `2026/media/recap/` :

- `musique.mp3` : « Levitating » (Dua Lipa), envoyée par Valentin, **en entier (3 min 22)**, avec juste un fondu sur la dernière seconde. Elle est à 103 battements par minute (une mesure = 2,33 s). Tout le récap est calé sur sa structure (mesurée avec librosa : temps, énergie des basses, changements de passage) : intro douce, la batterie entre à 9,85 s (le tampon « CLASSÉ » tombe dessus), montée à 28,49 s puis refrain à 35,48 s (révélation du temps de jeu), cassure sans basse à 56,47 s (roulement de tambour) puis reprise à 61,11 s (révélation du jeu préféré), 2e refrain à 86,75 s (les étoiles), refrain prolongé à 105,37 s (un suspect par mesure), pont à 126,36 s, cassure à 154,32 s (les photos), dernier refrain à 163,65 s (le mot), carte finale à 182,28 s jusqu'à la fin. Les temps sont dans `RECAPB`, le début des pages dans `RECAPT`, et chaque animation d'une page est placée sur un temps de la chanson (`rb(n)` = le n-ième temps depuis le début de la page, `rh(n)` = pour un élément qui doit frapper pile sur ce temps).
- `bracelet.webp` : le vrai bracelet en 3D (`2026/3d/bracelet.glb`), pris en photo sur fond transparent par `photo.html`.
- `mot.jpg` : la photo de Tenerife sous les étoiles (album), sans le filigrane « stargazing tenerife ». Elle est derrière le mot de la fin.

Pour tout refaire : `python3 outils/recap/fabrique.py <chanson-originale.mp3>` depuis la racine du dépôt (ffmpeg, Pillow, numpy, Google Chrome + playwright). La chanson originale n'est pas gardée dans le dépôt.

Si on change de chanson : mesurer ses temps (librosa `beat_track`) pour remplacer `RECAPB`, repérer ses passages (refrains, cassures), recaler `RECAPT` (début des pages, sur des mesures) et `RECAPFIN`, puis revoir les `rb()` / `rh()` de chaque page dans `recap.js`.

Le texte du mot de la fin est dans `2026/js/contenu.js` (`CONTENU.recapMot`).
