# L'icône de l'appli

L'icône montre **le vrai bracelet** (son modèle 3D `2026/3d/bracelet.glb`, fait à partir des photos du vrai) : gros plan sur le cœur rose serti griffes et la maille forçat, sur un fond rose framboise, avec « N°24 » en doré.

- `photo.html` : la prise de vue du bracelet (model-viewer, angle et cadrage).
- `fabrique.py` : prend la photo, compose l'icône et écrit tout d'un coup :
  `2026/icon-512.png`, `icon-192.png`, `icon-180.png`, `icon.svg`, `icone-bracelet.svg` (étoiles qui scintillent, écran du code et de l'installation) et les icônes Android (`android/app/src/main/res/mipmap-*/ic_launcher.png`).

Lancer depuis la racine du dépôt : `python3 outils/icone/fabrique.py` (Google Chrome, playwright, Pillow).

Ensuite, remettre l'icône dans le profil iPad/iPhone `2026/avent.mobileconfig` (clé `Icon` = `icon-512.png`, et de nouveaux `PayloadUUID`), sinon l'iPad garde l'ancienne.

L'icône doit rester **sans transparence** : l'iPad remplit le transparent en noir.
