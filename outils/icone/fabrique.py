"""Fabrique l'icône de l'appli à partir du vrai bracelet en 3D (2026/3d/bracelet.glb).

Lancer depuis la racine du dépôt :  python3 outils/icone/fabrique.py
(il faut Google Chrome, playwright et Pillow ; un petit serveur local est lancé tout seul)
"""
import asyncio, base64, io, math, os, subprocess, sys, time
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(os.path.dirname(ICI))
APP = os.path.join(RACINE, '2026')
N = 1024


async def photo():
    from playwright.async_api import async_playwright
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8799'], cwd=RACINE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
            pg = await b.new_page(viewport={'width': 1024, 'height': 1024}, device_scale_factor=2)
            await pg.goto('http://localhost:8799/outils/icone/photo.html')
            await pg.wait_for_function("document.getElementById('m').loaded", timeout=90000)
            await pg.wait_for_timeout(2500)
            png = await pg.screenshot(omit_background=True)
            await b.close()
    finally:
        srv.terminate()
    return Image.open(io.BytesIO(png)).convert('RGBA').resize((N, N), Image.LANCZOS)


def fond():
    # velours rose framboise, plus clair au centre (lumière de vitrine)
    im = Image.new('RGB', (N, N))
    px = im.load()
    for y in range(N):
        for x in range(N):
            d = math.hypot((x - N * 0.5) / N, (y - N * 0.47) / N) / 0.72
            d = min(1, d)
            c0, c1 = (246, 120, 164), (128, 16, 62)
            px[x, y] = tuple(int(c0[i] + (c1[i] - c0[i]) * d ** 1.3) for i in range(3))
    return im.convert('RGBA')


def etoile(dr, x, y, r, a=255):
    pts = []
    for k in range(8):
        rr = r if k % 2 == 0 else r * 0.22
        t = k * math.pi / 4 - math.pi / 2
        pts.append((x + rr * math.cos(t), y + rr * math.sin(t)))
    dr.polygon(pts, fill=(255, 246, 214, a))


def icone(br, etoiles=True):
    im = fond()
    # halo doré doux derrière le cœur
    h = Image.new('RGBA', (N, N), (0, 0, 0, 0))
    ImageDraw.Draw(h).ellipse((N * 0.3, N * 0.32, N * 0.7, N * 0.72), fill=(255, 214, 150, 90))
    im.alpha_composite(h.filter(ImageFilter.GaussianBlur(70)))
    # ombre portée du bracelet
    a = br.split()[3]
    om = Image.new('RGBA', (N, N), (60, 0, 25, 0))
    om.putalpha(a.point(lambda v: int(v * 0.55)))
    om = om.filter(ImageFilter.GaussianBlur(10))
    im.alpha_composite(om, (0, 22))
    im.alpha_composite(br)
    dr = ImageDraw.Draw(im)
    if etoiles:
        for x, y, r in ((0.66, 0.36, 34), (0.33, 0.62, 20), (0.74, 0.6, 16), (0.24, 0.3, 14)):
            etoile(dr, x * N, y * N, r)
    # « N°24 » en lettres dorées
    try:
        f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf', 120)
    except OSError:
        f = ImageFont.load_default()
    t = 'N°24'
    w = dr.textlength(t, font=f)
    x, y = (N - w) / 2, N * 0.12
    dr.text((x + 4, y + 6), t, font=f, fill=(90, 0, 35, 140))
    dr.text((x, y), t, font=f, fill=(255, 226, 150, 255))
    return im.convert('RGB')


def main():
    br = asyncio.run(photo())
    im = icone(br)
    for s in (512, 192, 180):
        im.resize((s, s), Image.LANCZOS).save(os.path.join(APP, f'icon-{s}.png'), optimize=True)
    # Android
    for d, s in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)):
        im.resize((s, s), Image.LANCZOS).save(os.path.join(RACINE, 'android/app/src/main/res', f'mipmap-{d}', 'ic_launcher.png'), optimize=True)
    # SVG (icône du manifeste) : l'image dedans
    b = io.BytesIO()
    im.resize((512, 512), Image.LANCZOS).save(b, 'JPEG', quality=90)
    j = base64.b64encode(b.getvalue()).decode()
    open(os.path.join(APP, 'icon.svg'), 'w').write(
        f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" width="512" height="512"><image width="512" height="512" href="data:image/jpeg;base64,{j}" xlink:href="data:image/jpeg;base64,{j}"/></svg>\n'
    )
    # SVG animé (écran du code et de l'installation) : même image, coins arrondis, étoiles qui scintillent
    sans = icone(br, etoiles=False)
    b = io.BytesIO()
    sans.resize((512, 512), Image.LANCZOS).save(b, 'JPEG', quality=90)
    j = base64.b64encode(b.getvalue()).decode()
    star = lambda x, y, r, dl: (
        f'<path transform="translate({x} {y}) scale({r})" d="M0-1L.22-.22 1 0 .22.22 0 1-.22.22-1 0-.22-.22Z" fill="#fff6d6">'
        f'<animate attributeName="opacity" values="0;1;0" dur="2.4s" begin="{dl}s" repeatCount="indefinite"/>'
        f'<animateTransform attributeName="transform" type="scale" additive="sum" values=".4;1;.4" dur="2.4s" begin="{dl}s" repeatCount="indefinite"/></path>'
    )
    stars = ''.join(star(x * 512, y * 512, r / 2, dl) for x, y, r, dl in ((0.66, 0.36, 34, 0), (0.33, 0.62, 20, 0.8), (0.74, 0.6, 16, 1.5), (0.24, 0.3, 14, 1.1)))
    open(os.path.join(APP, 'icone-bracelet.svg'), 'w').write(
        '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" width="512" height="512">'
        '<defs><clipPath id="r"><rect width="512" height="512" rx="112"/></clipPath></defs>'
        f'<g clip-path="url(#r)"><image width="512" height="512" href="data:image/jpeg;base64,{j}" xlink:href="data:image/jpeg;base64,{j}"/>{stars}</g></svg>\n'
    )
    print('Icônes refaites.')


if __name__ == '__main__':
    main()
