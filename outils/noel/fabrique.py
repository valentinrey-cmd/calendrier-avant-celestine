# Fabrique les têtes « tenue de fête » du 24 décembre : la vraie tête de chaque personnage + un bonnet de Noël
# (bois de renne pour Célestine), dans le même cadre que l'original (mêmes dimensions) -> 2026/media/noel/*.webp
# Réglages par tête : cx, cy = milieu du bord du bonnet (fraction de l'image), w = largeur du bord (fraction), a = inclinaison (degrés)
# Lancer : python3 outils/noel/fabrique.py (depuis la racine du dépôt), il faut Chrome + playwright.
import asyncio, base64, io, json, pathlib, sys
from PIL import Image
from playwright.async_api import async_playwright
R = pathlib.Path(__file__).resolve().parents[2]
P = R / '2026/media/persos'
O = R / '2026/media/noel'
O.mkdir(exist_ok=True)
BON = (pathlib.Path(__file__).parent / 'bonnet.svg').read_text()
BOI = (pathlib.Path(__file__).parent / 'bois.svg').read_text()
T = {
  # nom : (fichier source, déco, cx, cy, w, a)
  'celestine': ('celestine.webp', 'bois', .5, .2, .58, 0),
  'edgar': ('edgar.webp', 'bonnet', .46, .21, .48, -4),
  'emma': ('emma.webp', 'bonnet', .53, .23, .56, 14),
  'erika': ('erika.webp', 'bonnet', .47, .24, .74, 0),
  'eya': ('eya.webp', 'bonnet', .48, .21, .6, 0),
  'noemie': ('noemie.webp', 'bonnet', .46, .21, .7, 0),
  'nora': ('nora.webp', 'bonnet', .4, .25, .56, -10),
  'sandrine': ('sandrine.webp', 'bonnet', .48, .19, .5, 0),
  'valentin': ('valentin.webp', 'bonnet', .46, .2, .72, -3),
  'valerie': ('valerie.webp', 'bonnet', .53, .26, .58, 5),
}
if len(sys.argv) > 1:
  T = {k: v for k, v in T.items() if k in sys.argv[1:]}
HTML = '<canvas id=c></canvas>'
JS = '''async ([src, svg, cx, cy, w, a]) => {
  const im = new Image(); im.src = src; await im.decode();
  const c = document.getElementById('c'); c.width = im.width; c.height = im.height;
  const x = c.getContext('2d'); x.drawImage(im, 0, 0);
  const W = im.width, s = (w * W) / 100;
  const doc = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${im.height}"><g transform="translate(${cx * W} ${cy * im.height}) rotate(${a}) scale(${s}) translate(-50 0)">${svg}</g></svg>`;
  const h = new Image(); h.src = 'data:image/svg+xml,' + encodeURIComponent(doc); await h.decode();
  x.drawImage(h, 0, 0);
  return c.toDataURL('image/png');
}'''
async def main():
  async with async_playwright() as p:
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg = await b.new_page()
    await pg.set_content(HTML)
    for k, (f, d, cx, cy, w, a) in T.items():
      src = 'data:image/webp;base64,' + base64.b64encode((P / f).read_bytes()).decode()
      u = await pg.evaluate(JS, [src, BON if d == 'bonnet' else BOI, cx, cy, w, a])
      im = Image.open(io.BytesIO(base64.b64decode(u.split(',')[1])))
      src_im = Image.open(P / f)
      if 'A' not in src_im.mode: im = im.convert('RGB')
      im.save(O / (k + '.webp'), quality=88, method=6)
      print(k, im.size)
    await b.close()
asyncio.run(main())
