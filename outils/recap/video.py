#!/usr/bin/env python3
"""🎬 La vidéo du récap « Notre année », fabriquée à l'identique à partir de ce que l'appareil de Célestine a envoyé.

À la fin de son récap, son appareil envoie dans Firebase <salon>-film/<id> : sa partie (code de transfert), l'heure où
elle l'a regardé et le passage de sa chanson n°1 (recapVidEnvoie() dans 2026/js/recap.js). Ce script :
  1. ouvre le site dans un navigateur sans écran (Playwright), à la taille d'un téléphone (390 × 844, net ×2) ;
  2. rejoue le récap avec sa partie (recapFilm()), sur une horloge arrêtée qu'on avance image par image (30 images/s) :
     minuteurs, dessins du décor et animations CSS avancent exactement d'1/30 s entre deux photos de l'écran ;
  3. refait la bande-son : les morceaux aux mêmes moments et avec les mêmes fondus (A.segs() du récap), sa chanson n°1
     (le passage reçu) et chaque bruitage noté pendant le film, à son heure ;
  4. assemble le tout en MP4 (H.264 + AAC, 720 px de large) avec ffmpeg.

Deux façons de l'utiliser :
  python3 outils/recap/video.py paquet.json sortie.mp4       une vidéo à partir d'un paquet (fichier JSON)
  python3 outils/recap/video.py --robot                      (GitHub Actions) regarde Firebase et fabrique les vidéos
                                                             nouvelles dans video-recap/<id>.mp4 (+ <id>.json)
Options : --jusqua S (s'arrêter à S secondes) et --depuis S (commencer à S secondes, image seulement), pour essayer, --chrome CHEMIN (navigateur à utiliser).
Il faut : pip install playwright numpy ; python -m playwright install chromium ; ffmpeg.
"""
import argparse
import base64
import functools
import http.server
import json
import os
import random
import re
import subprocess
import sys
import tempfile
import threading
import time
import urllib.request

import numpy as np

RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FB = 'https://calendrier-celestine-default-rtdb.europe-west1.firebasedatabase.app/avent-c7v4k9q2/'
SALONS = ['c', 't']  # la vraie partie, la version de test
FPS = 30
SR = 44100
MUS = {'lev': 'musique.mp3', 'msg': 'messages-golden-hour.mp3', 'calme': 'musique-calme.mp3'}


def serveur():
    class Calme(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass

    h = functools.partial(Calme, directory=RACINE)
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return s.server_address[1]


def lit(f):
    """un fichier son → tableau (n, 2) en 44 100 Hz"""
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).reshape(-1, 2)


def ajoute(piste, son, t0, g=1.0):
    i = int(round(t0 * SR))
    if i < 0:
        son, i = son[-i:], 0
    n = min(len(son), len(piste) - i)
    if n > 0:
        piste[i:i + n] += son[:n] * g


# ---------------------------------------------------------------- le film
def filme(pk, sortie_video, jusqua=None, chrome=None, depuis=0):
    from playwright.sync_api import sync_playwright

    port = serveur()
    with sync_playwright() as p:
        nav = p.chromium.launch(executable_path=chrome or None, args=['--autoplay-policy=no-user-gesture-required', '--disable-gpu-vsync'])
        ctx = nav.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        # rien ne sort vers Internet (ni suivi, ni partie en ligne) : seul le site local répond
        ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://127.0.0.1') else r.abort())
        cfg = open(os.path.join(RACINE, '2026', 'js', 'config.js')).read()
        raz = re.search(r"REMISE_A_ZERO = '([^']+)'", cfg).group(1)
        code = re.search(r"CODE_ACCES = '([^']+)'", cfg).group(1)
        ctx.add_init_script(f"""try{{localStorage.setItem('avent_raz','{raz}');localStorage.setItem('avent_code','{code}');localStorage.setItem('avent_mysok','1');
            localStorage.setItem('avent_lienno','1');sessionStorage.setItem('instSkip','1')}}catch(e){{}}""")
        pg = ctx.new_page()
        pg.goto(f'http://127.0.0.1:{port}/2026/?test', wait_until='load')
        pg.wait_for_timeout(2500)
        # sa partie, et tout ce que le récap va afficher, chargé d'avance (photos, polices)
        pg.evaluate(
            """async pk => {
            try { closePop() } catch (e) {}
            const r = await unpackCode(pk.code), vrai = S;
            S = r.data;
            const D = recapDonnees(), U = new Set();
            for (const P of RECAPPAGES) {
              let h = '';
              try { h = P.h(D) } catch (e) {}
              for (const m of h.matchAll(/url\\(["']?([^"')]+)|src="([^"]+)"/g)) U.add(m[1] || m[2]);
            }
            Object.values(RECAP).flat().forEach(v => typeof v == 'string' && /\\.(jpe?g|png|webp)$/.test(v) && U.add(v));
            S = vrai;
            await Promise.all([...U].map(u => new Promise(ok => { const i = new Image(); i.onload = i.onerror = () => (i.decode ? i.decode().catch(() => {}).then(ok) : ok()); i.src = u })));
            await Promise.all(['800 90px RkTitre', 'italic 400 60px RkSerif', '600 60px EgMain'].map(f => document.fonts.load(f).catch(() => {})));
          }""",
            pk,
        )
        # l'horloge : celle du moment où elle a regardé son récap, arrêtée
        pg.clock.install(time=pk['at'] / 1000)  # (Playwright en Python : en secondes)
        pg.clock.pause_at(pk['at'] / 1000 + 1)
        pg.evaluate('pk => recapFilm(pk).then(() => 1)', pk)
        if depuis:  # (pour essayer un passage : l'image seulement, le son n'est plus calé)
            pg.clock.run_for(100)
            pg.evaluate(f'RECAPON.va({depuis})')
        # les animations CSS suivent la même horloge : mises en pause, puis placées à leur temps exact à chaque image
        pg.evaluate("""() => window.__pas = () => { const n = performance.now();
            for (const a of document.getAnimations()) { if (a.__s == null) { a.__s = n; a.pause() } a.currentTime = n - a.__s } }""")
        fin = pg.evaluate('RECAPFIN') + 1.5
        if jusqua:
            fin = min(fin, jusqua)
        fin -= depuis
        n = int(fin * FPS)
        ff = subprocess.Popen(
            ['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf',
             'scale=720:-2:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23',
             '-maxrate', '2M', '-bufsize', '4M', '-r', str(FPS), sortie_video],
            stdin=subprocess.PIPE,
        )
        t0, fait = time.time(), 0
        for i in range(n):
            ms = round((i + 1) * 1000 / FPS) - fait
            fait += ms
            pg.clock.run_for(ms)
            pg.evaluate('__pas()')
            ff.stdin.write(pg.screenshot(type='jpeg', quality=90, caret='initial'))
            if i % (FPS * 10) == 0:
                print(f'  image {i}/{n} ({i / FPS:.0f} s du récap, {time.time() - t0:.0f} s de travail)', flush=True)
        ff.stdin.close()
        ff.wait()
        info = pg.evaluate("""() => ({ segs: RECAPON.A.segs(), log: RECAPON.film.log, fin: RECAPFIN, vol: RECAPSONV,
            sons: RECAPSONS, dossier: RECAP.sons })""")
        nav.close()
    info['duree'] = fin
    return info


# ---------------------------------------------------------------- la bande-son
def bande(pk, info, sortie_wav):
    L = int(info['duree'] * SR) + SR
    piste = np.zeros((L, 2), np.float32)
    src = {k: lit(os.path.join(RACINE, '2026', 'media', 'recap', f)) for k, f in MUS.items()}
    fav = pk.get('fav') or None
    if fav and fav.get('pcm'):
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as w:
            pcm = base64.b64decode(fav['pcm'])
            import wave

            with wave.open(w.name, 'wb') as v:
                v.setnchannels(1)
                v.setsampwidth(2)
                v.setframerate(fav.get('sr', 32000))
                v.writeframes(pcm)
            src['fav'] = lit(w.name)
        os.unlink(w.name)
    for sg in info['segs']:
        if sg['k'] not in src:
            continue
        a, b = max(sg['w0'], 0), min(sg['w1'], info['fin'], info['duree'])
        if b <= a:
            continue
        t = np.arange(int(a * SR), int(b * SR)) / SR
        g = np.minimum((t - sg['w0']) / sg['fi'] if sg['fi'] else 1.0, (sg['w1'] - t) / sg['fo'])
        g = np.clip(g, 0, 1).astype(np.float32)
        x = t - sg['de']  # le temps dans le morceau
        if sg['k'] == 'fav':
            x = x - fav['de']  # le passage reçu commence à fav.de secondes de sa chanson
        j = np.round(x * SR).astype(np.int64)
        s = src[sg['k']]
        ok = (j >= 0) & (j < len(s))
        piste[np.arange(int(a * SR), int(b * SR))[ok]] += s[j[ok]] * g[ok, None]
    # les bruitages, à l'heure où ils sont arrivés dans le film (une des versions de chaque, comme sur l'appareil)
    B = {}
    for k, nb in info['sons'].items():
        B[k] = [lit(os.path.join(RACINE, '2026', info['dossier'], f'{k}-{i}.mp3')) for i in range(1, nb + 1)]
    rnd = random.Random(pk['at'])
    for t, nom, k, du in info['log']:
        L2 = B.get(nom)
        if not L2:
            continue
        if nom == 'tambour' and du:
            s = min(L2, key=lambda b: abs(len(b) / SR - du))
            t = t + max(0, du - len(s) / SR)
        else:
            s = rnd.choice(L2)
        ajoute(piste, s, t + 0.005, info['vol'] * k)
    m = np.abs(piste).max()
    if m > 0.98:  # (jamais de saturation)
        piste *= 0.98 / m
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', sortie_wav], input=piste.tobytes(), check=True)


def fabrique(pk, sortie, jusqua=None, chrome=None, depuis=0):
    with tempfile.TemporaryDirectory() as d:
        v, w = os.path.join(d, 'v.mp4'), os.path.join(d, 'a.wav')
        print('🎞️  le film…', flush=True)
        info = filme(pk, v, jusqua, chrome, depuis)
        print('🎵 la bande-son…', flush=True)
        bande(pk, info, w)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', v, '-i', w, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-shortest',
                        '-movflags', '+faststart', sortie], check=True)
    print(f'✅ {sortie} ({os.path.getsize(sortie) / 1e6:.1f} Mo)', flush=True)


# ---------------------------------------------------------------- le robot (GitHub Actions)
def get(u):
    with urllib.request.urlopen(u, timeout=60) as r:
        return json.loads(r.read() or 'null')


def robot(chrome=None):
    dos = os.path.join(RACINE, 'video-recap')
    os.makedirs(dos, exist_ok=True)
    faits = 0
    for salon in SALONS:
        ids = get(f'{FB}{salon}-film.json?shallow=true') or {}
        for vid in sorted(ids):
            if not vid.isalnum():
                continue
            meta = os.path.join(dos, vid + '.json')
            deja = json.load(open(meta)) if os.path.exists(meta) else {}
            at = get(f'{FB}{salon}-film/{vid}/at.json')
            if not at or deja.get('at') == at:
                continue
            print(f'🎬 {salon} / {vid} : nouvelle vidéo à fabriquer', flush=True)
            pk = get(f'{FB}{salon}-film/{vid}.json')
            try:
                fabrique(pk, os.path.join(dos, vid + '.mp4'), chrome=chrome)
            except Exception as e:
                print('⚠️ raté :', e, flush=True)
                continue
            json.dump({'at': at, 'fait': int(time.time() * 1000), 'app': pk.get('app', '')}, open(meta, 'w'))
            faits += 1
    print(f'{faits} vidéo(s) fabriquée(s)')


if __name__ == '__main__':
    a = argparse.ArgumentParser()
    a.add_argument('paquet', nargs='?')
    a.add_argument('sortie', nargs='?')
    a.add_argument('--robot', action='store_true')
    a.add_argument('--jusqua', type=float)
    a.add_argument('--depuis', type=float, default=0)
    a.add_argument('--chrome')
    o = a.parse_args()
    if o.robot:
        robot(o.chrome)
    elif o.paquet and o.sortie:
        fabrique(json.load(open(o.paquet)), o.sortie, o.jusqua, o.chrome, o.depuis)
    else:
        a.print_help()
        sys.exit(1)
