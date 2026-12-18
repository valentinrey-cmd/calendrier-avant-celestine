"""La mosaïque en cœur du récap : toutes nos photos (outils/recap/mosaique/photo-XX.jpg) dans une seule image.

Chaque photo est recadrée en carré autour des visages (détecteur de visages d'OpenCV ; sinon le centre), réduite
en 128 × 128 px, et rangée en grille de 7 colonnes dans 2026/media/recap/mosaique.jpg (une seule image à charger).
Le récap (recapMosa() dans 2026/js/recap.js) découpe ensuite chaque case avec background-position.
Il faut mettre à jour RECAPMN (le nombre de photos) dans recap.js si on en ajoute ou en retire.

Lancer depuis la racine du dépôt : python3 outils/recap/mosaique.py [haarcascade_frontalface_default.xml]
"""

import glob
import math
import sys
from pathlib import Path

import cv2
from PIL import Image

T, COL = 128, 7
SRC = sorted(glob.glob('outils/recap/mosaique/photo-*.jpg'))
# détecteur de visages d'OpenCV : le fichier haarcascade_frontalface_default.xml (dépôt opencv/opencv, data/haarcascades),
# donné en 1er argument s'il n'est pas fourni avec OpenCV
HAAR = sys.argv[1] if len(sys.argv) > 1 else cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
casc = cv2.CascadeClassifier(HAAR)


def carre(p):
    im = Image.open(p).convert('RGB')
    w, h = im.size
    g = cv2.cvtColor(cv2.imread(p), cv2.COLOR_BGR2GRAY)
    f = casc.detectMultiScale(g, 1.1, 6, minSize=(w // 14, w // 14))
    c = min(w, h)
    if len(f):
        x0, y0 = min(a for a, b, l, k in f), min(b for a, b, l, k in f)
        x1, y1 = max(a + l for a, b, l, k in f), max(b + k for a, b, l, k in f)
        # le carré entoure les visages avec de la marge, sans dépasser la photo
        c = min(c, max(int((x1 - x0) * 1.6), int((y1 - y0) * 2.0), int(c * 0.72)))
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2 + (y1 - y0) * 0.12
    else:
        cx, cy = w / 2, h * 0.45
    x = int(min(max(cx - c / 2, 0), w - c))
    y = int(min(max(cy - c / 2, 0), h - c))
    return im.crop((x, y, x + c, y + c)).resize((T, T), Image.LANCZOS)


lig = math.ceil(len(SRC) / COL)
out = Image.new('RGB', (COL * T, lig * T), (20, 12, 30))
for i, p in enumerate(SRC):
    out.paste(carre(p), ((i % COL) * T, (i // COL) * T))
Path('2026/media/recap').mkdir(parents=True, exist_ok=True)
out.save('2026/media/recap/mosaique.jpg', quality=80, optimize=True, progressive=True)
print(len(SRC), 'photos ->', out.size)
