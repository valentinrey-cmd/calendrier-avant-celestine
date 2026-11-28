# Le badge de la blouse de Célestine (textures) : un badge blanc en plastique, une petite croix de pharmacie verte,
# « Célestine NOËL » et « Étudiante en pharmacie ». Meshy ne sait pas écrire un texte lisible : il est dessiné ici.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
W, H = 1024, 340
F = '/usr/share/fonts/truetype/dejavu/'
img = Image.new('RGB', (W, H), (250, 250, 248))
d = ImageDraw.Draw(img)
# un léger reflet sur le plastique (plus clair en haut)
a = np.linspace(1.0, 0.94, H)[:, None, None] * np.ones((H, W, 3))
img = Image.fromarray((np.asarray(img, dtype=np.float32) * a).clip(0, 255).astype(np.uint8))
d = ImageDraw.Draw(img)
# un filet vert tout autour
d.rounded_rectangle((14, 14, W - 15, H - 15), radius=34, outline=(31, 122, 76), width=8)
# la croix de pharmacie (verte, à gauche)
cx, cy, s, e = 150, H / 2, 92, 34
for (x0, y0, x1, y1) in [(cx - e, cy - s, cx + e, cy + s), (cx - s, cy - e, cx + s, cy + e)]:
    d.rounded_rectangle((x0, y0, x1, y1), radius=10, fill=(31, 138, 80))
# le nom et le titre
def txt(t, f, y, col):
    bb = d.textbbox((0, 0), t, font=f)
    d.text((280 - bb[0], y - bb[1]), t, font=f, fill=col)
txt('Célestine NOËL', ImageFont.truetype(F + 'DejaVuSans-Bold.ttf', 84), 72, (34, 38, 42))
txt('Étudiante en pharmacie', ImageFont.truetype(F + 'DejaVuSans.ttf', 54), 192, (31, 110, 70))
img.save('couleur.png')
print('badge.png', W, H)
