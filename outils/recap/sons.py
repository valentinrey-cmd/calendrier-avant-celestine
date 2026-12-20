#!/usr/bin/env python3
"""Les bruitages du récap « Notre année » (2026/media/recap/sons/) : de vrais sons, tous sous licence CC0, pris dans
« SFX Kit » (wyzowl, https://github.com/wyzowl/sfx-kit), versions douces. Chaque bruitage du récap a plusieurs versions,
tirées au hasard (recapSfx() dans 2026/js/recap.js, liste RECAPSONS) : ça ne sonne jamais deux fois pareil.
Lancer depuis la racine du dépôt :
  git clone --depth 1 https://github.com/wyzowl/sfx-kit.git /tmp/sfx-kit
  python3 outils/recap/sons.py /tmp/sfx-kit                               (ffmpeg)
"""
import sys, subprocess, json
from pathlib import Path

KIT = Path(sys.argv[1])


def gain(f):
    r = subprocess.run(['ffmpeg', '-i', str(f), '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    pic = float(r.split('max_volume:')[1].split('dB')[0])
    return round(-2 - pic, 2)


OUT = Path('2026/media/recap/sons')
OUT.mkdir(parents=True, exist_ok=True)
# nom du bruitage dans le récap → les sons du kit (un fichier par version)
SONS = {
    'boum': ['impact-medium-soft', 'impact-heavy-soft', 'boom-hit-soft'],  # un gros chiffre qui tombe
    'tampon': ['impact-heavy-firm', 'impact-medium-firm'],  # tampon CLASSÉ, AVOUÉ
    'pop': ['pop-medium-bubble', 'pop-small-bubble', 'pop-large-bubble'],  # une bulle, une pastille qui apparaît
    'swish': ['whoosh-fast-soft', 'swish-soft', 'swipe-medium-soft'],  # un texte qui glisse
    'whoosh': ['whoosh-medium-soft', 'whoosh-slow-soft'],  # le volet entre deux pages
    'tic': ['click-tap-soft', 'keyboard-letter-soft'],  # les 24 cases
    'roule': ['data-countup-medium'],  # un compteur qui défile
    'imprime': ['money-register'],  # le ticket de caisse
    'tambour': ['riser-2s-soft', 'riser-4s-soft'],  # le suspense avant une révélation
    'crash': ['appear-burst'],  # la révélation
    'paillettes': ['shimmer-short-soft', 'shimmer-medium-soft'],  # les éclats de cœurs et de paillettes
    'photo': ['foley-paper-slide', 'foley-card-slide'],  # une photo qui se pose
    'scratch': ['reverse-whoosh-short-soft'],  # Levitating → sa chanson préférée
    'vinyle': ['mechanical-slider-light'],  # le vinyle qui sort de la pochette
    'buzz': ['phone-vibrate-table'],  # « Nos messages » : le téléphone vibre
    'ding': ['notification-message-in-soft'],  # la notification
    'deverr': ['swipe-slow-soft'],  # on déverrouille
    'tape': ['keyboard-typing-steady-medium'],  # quelqu'un écrit
    'envoye': ['notification-message-out-soft'],  # un message envoyé
    'eteint': ['mechanical-lock-light'],  # l'écran du téléphone s'éteint
}
L = {}
for nom, ids in SONS.items():
    L[nom] = []
    for i, k in enumerate(ids):
        src = next(KIT.glob(f'sounds/*/{k}.wav'))
        f = f'{nom}-{i + 1}.mp3'
        # (le pic est remonté à -2 dB : le kit est enregistré très bas, on ne les entendait pas sous la musique)
        g = gain(src)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-af', f'volume={g}dB', '-ac', '1', '-ar', '44100', '-b:a', '64k', str(OUT / f)], check=True)
        L[nom].append(f)
print('RECAPSONS =', json.dumps({k: len(v) for k, v in L.items()}))
