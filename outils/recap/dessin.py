"""« Le dessin devient réel » (interlude du récap) : notre photo de Tenerife (outils/recap/dessin/photo.jpg) en trois images.

  - 2026/media/recap/dessin-trait.jpg   : le croquis à l'encre sur du papier crème (traits trouvés par une « différence de flous »)
  - 2026/media/recap/dessin-couleur.jpg : le même croquis colorié en aplats (couleurs lissées puis réduites à quelques teintes)
  - 2026/media/recap/dessin-photo.jpg   : la vraie photo, au même cadrage

Le récap les superpose (page de l'interlude, classes .rk-dess-…) : le trait se dessine, la couleur arrive, puis la photo.
Lancer depuis la racine du dépôt : python3 outils/recap/dessin.py
"""

import cv2
import numpy as np

T = 720
im = cv2.imread('outils/recap/dessin/photo.jpg')
im = cv2.resize(im[40:1140, 300:1400], (T, T), interpolation=cv2.INTER_AREA)

# les traits : différence de deux flous sur l'image lissée (garde les contours, pas le grain de la peau)
lis = im.copy()
for _ in range(4):
    lis = cv2.bilateralFilter(lis, 9, 50, 9)
g = cv2.cvtColor(lis, cv2.COLOR_BGR2GRAY).astype(np.float32) / 255
d = cv2.GaussianBlur(g, (0, 0), 1.2) - 0.99 * cv2.GaussianBlur(g, (0, 0), 2.4)
trait = np.clip(1 + np.tanh(55 * (d - 0.004)), 0, 1)  # 1 = papier, 0 = encre
# on retire les petits points isolés (grain de la mer, du ciel)
enc = (trait < 0.5).astype(np.uint8)
n, et, st, _ = cv2.connectedComponentsWithStats(enc, 8)
petit = np.isin(et, np.where(st[:, cv2.CC_STAT_AREA] < 14)[0]) & (et > 0)
trait[petit] = 1
trait = cv2.GaussianBlur(trait, (0, 0), 0.6)

# le papier crème, avec un léger grain
rng = np.random.default_rng(3)
papier = np.full((T, T, 3), (226, 239, 247), np.float32) / 255  # BGR crème
papier *= (1 - 0.035 * cv2.GaussianBlur(rng.random((T, T)).astype(np.float32), (0, 0), 1.2))[..., None]
encre = np.array((60, 40, 40), np.float32) / 255  # brun-violet très foncé
croquis = papier * trait[..., None] + encre * (1 - trait[..., None])
cv2.imwrite('2026/media/recap/dessin-trait.jpg', (croquis * 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 82])

# la couleur : lissages successifs, puis 16 teintes (k-moyennes en couleurs Lab), un peu plus vives, et les traits par-dessus
c = im.copy()
for _ in range(5):
    c = cv2.bilateralFilter(c, 9, 40, 7)
c = cv2.cvtColor(c, cv2.COLOR_BGR2LAB)
Z = c.reshape(-1, 3).astype(np.float32)
_, lab, cen = cv2.kmeans(Z, 16, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0), 3, cv2.KMEANS_PP_CENTERS)
c = cv2.cvtColor(cen[lab.flatten()].reshape(c.shape).astype(np.uint8), cv2.COLOR_LAB2BGR)
c = cv2.medianBlur(c, 5)
hsv = cv2.cvtColor(c, cv2.COLOR_BGR2HSV).astype(np.float32)
hsv[..., 1] = np.clip(hsv[..., 1] * 1.25, 0, 255)
hsv[..., 2] = np.clip(hsv[..., 2] * 1.1 + 8, 0, 255)
c = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR).astype(np.float32) / 255
couleur = c * trait[..., None] + encre * (1 - trait[..., None])
cv2.imwrite('2026/media/recap/dessin-couleur.jpg', (np.clip(couleur, 0, 1) * 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 82])

cv2.imwrite('2026/media/recap/dessin-photo.jpg', im, [cv2.IMWRITE_JPEG_QUALITY, 84])
print('ok')
