# Le récap « Notre année » : ses médias

Le récap (`2026/js/recap.js`, styles `2026/css/14-recap.css`) se débloque après le boss final. Ses trois médias sont dans `2026/media/recap/` :

- La bande-son est en **trois morceaux à la suite**, sur la même horloge, avec des fondus enchaînés (deux pistes audio qui se relaient, toutes deux lancées par le toucher qui ouvre le récap, car sur iPad seule une piste lancée par un toucher a le droit de jouer) :
  1. `musique.mp3` : « Levitating » (Dua Lipa), envoyée par Valentin, de 0 à 2:42 (103 battements par minute, une mesure = 2,33 s) : toutes les pages de chiffres. Calage sur sa structure (mesurée avec librosa : temps, basses, changements de passage) : la batterie entre à 9,85 s (tampon « CLASSÉ »), montée à 28,49 s puis refrain à 35,48 s (révélation du temps de jeu), cassure sans basse à 56,47 s (roulement de tambour) puis reprise à 61,11 s (révélation du jeu préféré), 2e refrain à 86,75 s (les étoiles), refrain prolongé à 105,37 s (un suspect par mesure), pont à 126,36 s (trouvailles, profil).
  2. **Sa chanson préférée** (sa plus écoutée du calendrier), lue dans ses musiques sur l'appareil (`MDB`), pendant 16 s à partir de 144,99 s : la page « Ta bande-son » ; elle monte doucement pendant que Levitating s'éteint, puis s'éteint (3 s) pendant l'interlude « Et pour finir… », pendant que « Those Eyes » commence tout doucement. Son meilleur passage est cherché dans le fichier au moment où le récap s'ouvre (`recapFav()` : le passage le plus fort, puis l'endroit où le son monte d'un coup, puis ses temps). Si elle n'est pas sur l'appareil, Levitating continue.
  2 bis. `messages-golden-hour.mp3` : « Golden Hour » (JVKE), envoyée par Valentin, pour le chapitre « 💬 Nos messages » (`2026/js/recap-messages.js`), juste après sa chanson préférée. Sa chanson s'éteint sur l'écran verrouillé (l'écran s'assombrit avec elle, le téléphone vibre dans le silence), puis « Golden Hour » démarre au piano pile au déverrouillage. C'est le début de la chanson, coupé où elle retombe d'elle-même, avec trois passages de 4 mesures joués deux fois pour laisser le temps de lire (≈ 104 s, 95,7 battements par minute), fait par `python3 outils/recap/messages.py <golden-hour.mp3>` (librosa, ffmpeg, soundfile ; volume réglé sur celui de Levitating, fondu de sortie 3,5 s). Le script écrit `NMBT` (ses temps), `NMDEB` (le début des 9 pages, sur une mesure, durée de chaque page dans `PAGES`) et `NMFIN`, à recopier dans `recap-messages.js`.
  2 ter. `sons/<nom>-<n>.mp3` : les bruitages du récap, de vrais sons doux (CC0, kit wyzowl/sfx-kit, cloné hors dépôt), plusieurs variantes par bruitage. Faits par `python3 outils/recap/sons.py <dossier du kit>` (la liste nom → sons du kit est dans le script).
  3. `musique-calme.mp3` : « Those Eyes » (New West), envoyée par Valentin, les 2:00 du début de la chanson (117,5 battements par minute, mesurés avec librosa ; passages repérés par les changements de son) : l'intro à la guitare pendant l'interlude, les 15 photos des premières fois de 8,03 s (la voix entre) à 83,1 s, une tous les 10 temps (≈ 5,1 s), le dernier chiffre et « Je t'aime, mon cœur » sur le passage calme (83,1 → 98 s), puis la carte finale quand le grand refrain explose (98 s), et la chanson s'éteint à 1:56.
  Les temps sont dans `RECAPBL` (Levitating) et `RECAPBY` (« Those Eyes »), réunis dans `RECAPB` par `recapTemps()` ; le début des pages est dans `RECAPT` ; chaque animation d'une page est placée sur un temps de la chanson (`rb(n)` = le n-ième temps depuis le début de la page, `rh(n)` = pour un élément qui doit frapper pile sur ce temps).
- `bracelet.webp` : le vrai bracelet en 3D (`2026/3d/bracelet.glb`), pris en photo sur fond transparent par `photo.html`.
- `mot.jpg` : la photo de Tenerife sous les étoiles (album), sans le filigrane « stargazing tenerife ». Elle est derrière le dernier chiffre.

Pour tout refaire : `python3 outils/recap/fabrique.py <levitating.mp3> <those-eyes.mp3>` depuis la racine du dépôt (ffmpeg, Pillow, numpy, Google Chrome + playwright). Les chansons originales ne sont pas gardées dans le dépôt.

Si on change de chanson : mesurer ses temps (librosa `beat_track`) pour remplacer `RECAPB`, repérer ses passages (refrains, cassures), recaler `RECAPT` (début des pages, sur des mesures) et `RECAPFIN`, puis revoir les `rb()` / `rh()` de chaque page dans `recap.js`.


- **Les bruitages** ne sont pas des fichiers : ils sont fabriqués par le moteur son de la page (`recapSfx()` dans `recap.js`) et déclenchés au moment où chaque animation arrive (`recapSfxPage()` : la classe de l'animation donne le bruitage, voir `RECAPSFXCL`).

## Les photos des « premières fois » (`2026/media/recap/premieres/`)

Cinq photos envoyées par Valentin qui ne sont pas dans l'album (premier appartement, premier escape game, premier Nouvel An,
son premier anniversaire fêté ensemble, premier voyage en voiture). Chacune est recadrée à la main en carré (le cadre des
polaroïds du récap) autour des visages, puis réduite en 900 × 900 px (JPEG qualité 82), avec Pillow :
`ImageOps.exif_transpose(im).crop((x, y, x + côté, y + côté)).resize((900, 900))`. La liste, les légendes et les dates sont
dans `RECAPPH` (`2026/js/recap.js`).

## La mosaïque en cœur (`2026/media/recap/mosaique.jpg`)

À la fin du dernier chiffre, les chiffres s'effacent et nos photos se retournent une à une comme des cartes, en remplissant un cœur depuis sa pointe (sans bruitage), puis « Je t'aime, mon cœur ».
Les 42 photos envoyées par Valentin (doublons retirés) sont dans `outils/recap/mosaique/photo-XX.jpg` (réduites à 640 px).
`python3 outils/recap/mosaique.py [haarcascade_frontalface_default.xml]` les recadre en carré autour des visages (détecteur de
visages d'OpenCV, fichier du dépôt opencv/opencv `data/haarcascades/`), en 128 × 128 px, et les range 7 par ligne dans une seule
image (`mosaique.jpg`, ~160 Ko). Dans le récap, `recapMosa()` les place dans une grille de 9 × 8 cases en forme de cœur
(51 cases : quelques photos reviennent, au hasard). Si on ajoute ou retire des photos : relancer le script et changer `RECAPMN`.

## « Le dessin devient réel » (interlude, `2026/media/recap/dessin-*.jpg`)

Pendant « Et pour finir… », notre selfie de Tenerife (face à la mer, `outils/recap/dessin/photo.jpg`, choisi parmi les photos
envoyées par Valentin) se dessine au trait sur du papier crème, se colorie en aplats, puis devient la vraie photo.
`python3 outils/recap/dessin.py` fabrique les trois images (720 × 720, même cadrage) : `dessin-trait.jpg` (traits trouvés par une
différence de flous sur la photo lissée, petits points retirés), `dessin-couleur.jpg` (couleurs lissées puis réduites à 16 teintes)
et `dessin-photo.jpg`. Les étapes sont des animations CSS (`.rk-dess-t`, `.rk-dess-c`, `.rk-dess-p` dans `14-recap.css`).

## 🎬 La vidéo du récap (`video.py`)

Le récap est fait d'animations de page : un téléphone ne sait pas le filmer. À la fin de son récap, l'appareil de Célestine envoie dans Firebase (`<salon>-film/<id>`) sa partie, l'heure et le passage de sa chanson n°1 (`recapVidEnvoie()` dans `2026/js/recap.js`). Le robot `.github/workflows/video-recap.yml` (toutes les 15 min, du 19 décembre au 15 janvier) lance `python outils/recap/video.py --robot` : pour chaque paquet nouveau, le site est ouvert dans un navigateur sans écran (Playwright, 390 × 844, net ×2), le récap est rejoué avec sa partie (`recapFilm()`) sur une horloge arrêtée qu'on avance de 1/30 s par image (les animations CSS sont placées à leur temps exact), chaque image est photographiée, la bande-son est refaite à part (mêmes morceaux, mêmes fondus, sa chanson, chaque bruitage à son heure), et ffmpeg assemble `video-recap/<id>.mp4` (H.264 720 px + AAC, ≈ 5 min 40, ≈ 45 min de fabrication). Le bouton « 🎬 Enregistrer la vidéo » la met dans sa galerie.

Pour essayer à la main : `python3 outils/recap/video.py paquet.json sortie.mp4 [--jusqua 20] [--chrome /usr/bin/google-chrome]` (il faut `pip install playwright numpy`, `python -m playwright install chromium` et ffmpeg).
