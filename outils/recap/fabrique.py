#!/usr/bin/env python3
"""Fabrique les médias du récap « Notre année » (2026/media/recap/) :
  - musique.mp3 : « Levitating » (Dua Lipa), de 0 à 2:42,5 (fondu sur la dernière seconde) ;
  - musique-calme.mp3 : « Those Eyes » (New West), de 0:00 à 2:00 (fondu final de 3,5 s) ;
  - bracelet.webp : le vrai bracelet 3D (2026/3d/bracelet.glb) pris en photo sur fond transparent (photo.html) ;
  - mot.jpg : la photo de Tenerife de l'album, sans le filigrane « stargazing tenerife » (en bas à gauche).
Lancer depuis la racine du dépôt :
  python3 outils/recap/fabrique.py <levitating.mp3> <those-eyes.mp3>   (ffmpeg, Pillow, numpy ; Google Chrome + playwright pour le bracelet)
Si la chanson change, il faut aussi refaire RECAPB (ses temps, mesurés avec librosa) et RECAPT (début des pages) dans 2026/js/recap.js.
"""
import sys, subprocess, asyncio
from pathlib import Path
from PIL import Image, ImageFilter, ImageDraw
import numpy as np

R = Path('2026/media/recap')
R.mkdir(parents=True, exist_ok=True)
if len(sys.argv) > 2:
    # sys.argv[1] = « Levitating » (Dua Lipa), sys.argv[2] = « Those Eyes » (New West)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[1], '-t', '162.5', '-af', 'afade=t=out:st=161.3:d=1.2',
                    '-ar', '44100', '-b:a', '128k', str(R / 'musique.mp3')], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sys.argv[2], '-vn', '-t', '120', '-af', 'afade=t=out:st=116.5:d=3.5',
                    '-ar', '44100', '-b:a', '128k', str(R / 'musique-calme.mp3')], check=True)

# la photo du mot, sans le filigrane
im = Image.open('2026/media/album/tenerife.jpg').convert('RGB')
m = Image.new('L', im.size, 0)
ImageDraw.Draw(m).rectangle((30, 622, 330, 733), fill=255)
m = m.filter(ImageFilter.GaussianBlur(7)).point(lambda v: min(255, int(v * 1.6)))
fond = np.full((im.size[1], im.size[0], 3), 2.0) + np.random.default_rng(1).normal(0, 1.2, (im.size[1], im.size[0], 1)).repeat(3, 2)
Image.composite(Image.fromarray(np.clip(fond, 0, 255).astype('uint8')), im, m).save(R / 'mot.jpg', quality=86)

# le bracelet détouré (serveur local sur le port 8799 lancé ici)
async def photo():
    from playwright.async_api import async_playwright
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8799'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
            pg = await b.new_page(viewport={'width': 1200, 'height': 1200})
            await asyncio.sleep(1)
            await pg.goto('http://localhost:8799/outils/recap/photo.html')
            await pg.wait_for_function("document.getElementById('m').loaded", timeout=60000)
            await pg.wait_for_timeout(2500)
            await pg.screenshot(path='/tmp/recap-bracelet.png', omit_background=True)
            await b.close()
    finally:
        srv.terminate()
    b = Image.open('/tmp/recap-bracelet.png')
    x0, y0, x1, y1 = b.split()[3].getbbox()
    b = b.crop((x0 - 12, y0 - 12, x1 + 12, y1 + 12))
    b.thumbnail((900, 900))
    b.save(R / 'bracelet.webp', 'WEBP', quality=88, method=6)
asyncio.run(photo())
print('✅ médias du récap refaits dans', R)
