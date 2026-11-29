# redresse l'écran de la tablette photographiée (coins repérés à la main) → ecran.jpg, 1430 x 1000
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
im = Image.open('photo.jpg').convert('RGB')
W, H = 1430, 1000
# coins de l'écran dans la photo, dans l'ordre : haut-gauche, haut-droit, bas-droit, bas-gauche (sens de la tablette)
src = [(889, 455), (886, 1441), (185, 1471), (181, 420)]
dst = [(0, 0), (W, 0), (W, H), (0, H)]
A = []; B = []
for (x, y), (u, v) in zip(src, dst):
    A += [[u, v, 1, 0, 0, 0, -x * u, -x * v], [0, 0, 0, u, v, 1, -y * u, -y * v]]
    B += [x, y]
co = np.linalg.solve(np.array(A, float), np.array(B, float))
out = im.transform((W, H), Image.PERSPECTIVE, tuple(co), Image.BICUBIC)
out = ImageEnhance.Contrast(out).enhance(1.15)
out = ImageEnhance.Brightness(out).enhance(1.06)
out = out.filter(ImageFilter.UnsharpMask(2, 80, 2))
out.save('ecran.jpg', quality=90)
