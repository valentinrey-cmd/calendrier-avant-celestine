# Le récap « Notre année » : ses médias

Le récap (`2026/js/recap.js`, styles `2026/css/14-recap.css`) se débloque après le boss final. Ses trois médias sont dans `2026/media/recap/` :

- La bande-son est en **trois morceaux à la suite**, sur la même horloge (une seule piste audio qui change de fichier : sur iPad, seule une piste lancée par un toucher a le droit de jouer) :
  1. `musique.mp3` : « Levitating » (Dua Lipa), envoyée par Valentin, de 0 à 2:42 (103 battements par minute, une mesure = 2,33 s) : toutes les pages de chiffres. Calage sur sa structure (mesurée avec librosa : temps, basses, changements de passage) : la batterie entre à 9,85 s (tampon « CLASSÉ »), montée à 28,49 s puis refrain à 35,48 s (révélation du temps de jeu), cassure sans basse à 56,47 s (roulement de tambour) puis reprise à 61,11 s (révélation du jeu préféré), 2e refrain à 86,75 s (les étoiles), refrain prolongé à 105,37 s (un suspect par mesure), pont à 126,36 s (trouvailles, profil).
  2. **Sa chanson préférée** (sa plus écoutée du calendrier), lue dans ses musiques sur l'appareil (`MDB`), pendant 16 s à partir de 144,99 s : la page « Ta bande-son ». Son meilleur passage est cherché dans le fichier au moment où le récap s'ouvre (`recapFav()` : le passage le plus fort, puis l'endroit où le son monte d'un coup, puis ses temps). Si elle n'est pas sur l'appareil, Levitating continue.
  3. `musique-calme.mp3` : « Yellow » (Coldplay), envoyée par Valentin, de 0:20 à 1:51 de la chanson (86 battements par minute), à partir de 160,99 s : le riff pour les photos, « Look at the stars… » pile sur le dernier chiffre (le temps passé ensemble, sur la photo de Tenerife sous les étoiles), puis la carte finale jusqu'à la fin du premier refrain.
  Les temps sont dans `RECAPBL` (Levitating) et `RECAPBY` (Yellow), réunis dans `RECAPB` par `recapTemps()` ; le début des pages est dans `RECAPT` ; chaque animation d'une page est placée sur un temps de la chanson (`rb(n)` = le n-ième temps depuis le début de la page, `rh(n)` = pour un élément qui doit frapper pile sur ce temps).
- `bracelet.webp` : le vrai bracelet en 3D (`2026/3d/bracelet.glb`), pris en photo sur fond transparent par `photo.html`.
- `mot.jpg` : la photo de Tenerife sous les étoiles (album), sans le filigrane « stargazing tenerife ». Elle est derrière le dernier chiffre.

Pour tout refaire : `python3 outils/recap/fabrique.py <levitating.mp3> <yellow.mp3>` depuis la racine du dépôt (ffmpeg, Pillow, numpy, Google Chrome + playwright). Les chansons originales ne sont pas gardées dans le dépôt.

Si on change de chanson : mesurer ses temps (librosa `beat_track`) pour remplacer `RECAPB`, repérer ses passages (refrains, cassures), recaler `RECAPT` (début des pages, sur des mesures) et `RECAPFIN`, puis revoir les `rb()` / `rh()` de chaque page dans `recap.js`.

