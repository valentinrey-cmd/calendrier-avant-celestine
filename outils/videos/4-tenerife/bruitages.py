"""Les bruitages de la vidéo de Tenerife, synthétisés (aucun fichier son à télécharger).

Lit plan.json (écrit par render.py : les étapes et leurs heures) et écrit bruitages.wav.
Le vent de la vraie vidéo du parapente est pris dans parapente-son.wav (son d'origine de la vidéo).
Usage : python3 bruitages.py
"""
import json, wave
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
P = json.load(open('plan.json'))
DUR, PLAN = P['dur'], P['plan']
XF = 0.9
rng = np.random.default_rng(24)
out = np.zeros(int((DUR + 1) * SR))


def bruit(d, kind='white'):
    n = int(d * SR)
    w = rng.standard_normal(n)
    if kind == 'brown':
        w = np.cumsum(w)
        w -= np.convolve(w, np.ones(4410) / 4410, 'same')
        w /= np.abs(w).max() + 1e-9
    return w


def filtre(s, lo=None, hi=None, o=2):
    if lo and hi:
        sos = butter(o, [lo, hi], 'bandpass', fs=SR, output='sos')
    elif lo:
        sos = butter(o, lo, 'highpass', fs=SR, output='sos')
    else:
        sos = butter(o, hi, 'lowpass', fs=SR, output='sos')
    return sosfilt(sos, s)


def t_(d):
    return np.arange(int(d * SR)) / SR


def env(n, a=0.005, r=0.1):
    e = np.ones(n)
    na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


def pose(buf, s, t, g=1.0):
    i = int(t * SR)
    if i >= len(buf):
        return
    s = s[: len(buf) - i]
    buf[i : i + len(s)] += s * g


def norm(s, g):
    return s / (np.abs(s).max() + 1e-9) * g


# ---------- les sons ----------
def vagues(d, rythme=0.45):
    t = t_(d)
    houle = 0.35 + 0.65 * (0.5 - 0.5 * np.cos(2 * np.pi * rythme * t)) ** 1.5
    return norm(filtre(bruit(d), 200, 2500) * houle + 0.6 * filtre(bruit(d, 'brown'), hi=400), 0.5)


def mouette(d=0.5):
    t = t_(d)
    f = 1500 + 700 * np.sin(np.pi * t / d) - 600 * t / d
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return s * np.sin(np.pi * t / d) ** 2 * 0.25


def vent(d, lo=150, hi=1200, g=0.4, vit=0.25):
    t = t_(d)
    m = 0.55 + 0.45 * np.sin(2 * np.pi * vit * t + rng.random() * 6) * np.sin(2 * np.pi * vit * 0.37 * t + 1)
    return norm(filtre(bruit(d), lo, hi) * m, g)


def sousleau(d):
    return norm(filtre(bruit(d, 'brown'), hi=300) + 0.2 * filtre(bruit(d), hi=500), 0.45)


def bulle(f0=600):
    d = 0.08
    t = t_(d)
    f = f0 * (1 + 3 * t / d)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 40) * 0.25


def plouf(g=0.8):
    d = 0.9
    s = filtre(bruit(d), 300, 4000) * np.exp(-t_(d) * 6) + filtre(bruit(d), hi=250) * np.exp(-t_(d) * 4) * 1.5
    return norm(s, g)


def grillons(d):
    t = t_(d)
    s = np.zeros(len(t))
    for f, rate, ph in ((4400, 16, 0), (4700, 14, 1.3), (4100, 17, 2.1)):
        puls = (np.sin(2 * np.pi * rate * t + ph) > 0.4) * (np.sin(2 * np.pi * 0.7 * t + ph) > -0.2)
        s += np.sin(2 * np.pi * f * t) * filtre(puls.astype(float), hi=200)
    return norm(s, 0.12)


def oiseau():
    d = 0.18 + rng.random() * 0.15
    t = t_(d)
    f0 = 2500 + rng.random() * 2000
    f = f0 + 900 * np.sin(2 * np.pi * (6 + rng.random() * 8) * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 2 * 0.12


def toboggan(d):
    t = t_(d)
    return norm(filtre(bruit(d), 300, 3000) * (t / d) ** 1.5, 0.45)


def splash():
    d = 1.4
    s = filtre(bruit(d), 400, 6000) * np.exp(-t_(d) * 3.5) + filtre(bruit(d), hi=300) * np.exp(-t_(d) * 3) * 1.2
    return norm(s, 0.9)


def foule(d):
    return norm(filtre(bruit(d), 300, 2500) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.3 * t_(d))), 0.12)


def corde(d):
    t = t_(d)
    gr = (np.sin(2 * np.pi * 1.2 * t) > 0) * 1.0  # par à-coups
    return norm(filtre(bruit(d), 800, 3500) * filtre(gr, hi=10), 0.25)


def mousqueton():
    d = 0.25
    t = t_(d)
    s = sum(np.sin(2 * np.pi * f * t) for f in (2900, 4300, 6100)) * np.exp(-t * 30)
    return s * 0.12


def pas(d, rythme=1.8):
    s = np.zeros(int(d * SR))
    k = 0.2
    while k < d - 0.2:
        c = filtre(bruit(0.12), 200, 1800) * np.exp(-t_(0.12) * 35)
        pose(s, c, k, 0.25)
        k += 1 / rythme
    return s


def cloche(g=0.5):
    d = 3.5
    t = t_(d)
    s = sum(a * np.sin(2 * np.pi * 330 * r * t) * np.exp(-t * dec) for r, a, dec in ((0.5, 1, 0.8), (1, 0.8, 1.1), (1.19, 0.5, 1.6), (1.5, 0.4, 1.8), (2, 0.3, 2.5), (2.74, 0.2, 3.5)))
    return norm(s, g)


def declic():  # l'appareil photo, quand un polaroïd se pose
    d = 0.18
    t = t_(d)
    s = filtre(bruit(d), 1500, 9000) * (np.exp(-t * 120) + 0.6 * np.exp(-np.maximum(t - 0.07, 0) * 120) * (t > 0.07))
    return norm(s, 0.35)


def froissement():  # le papier du polaroïd qui glisse et se pose
    d = 0.5
    t = t_(d)
    return norm(filtre(bruit(d), 1500, 7000) * np.sin(np.pi * t / d) ** 2, 0.12)


def scintille(d=1.2):
    t = t_(d)
    s = np.zeros(len(t))
    for i, f in enumerate((1568, 2093, 2637, 3136)):
        dt = i * 0.12
        tt = np.maximum(t - dt, 0)
        s += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 5) * (t > dt)
    return s * 0.06


def whoosh(d=0.7, g=0.25):
    t = t_(d)
    return norm(filtre(bruit(d), 500, 4000) * np.sin(np.pi * t / d) ** 2, g)


def son_parapente(d):
    try:
        with wave.open('parapente-son.wav') as w:
            a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
        a = a[: int(d * SR)]
        return norm(filtre(a, 60, 6000), 0.45)
    except FileNotFoundError:
        return vent(d, 100, 2500, 0.45, 0.6)


# ---------- les étapes ----------
reels = []  # heures des photos (pour le déclic)


def etape(nom, d):
    s = np.zeros(int(d * SR))
    if nom == 'sIntro':
        s += vagues(d) * 0.35
        pose(s, whoosh(1.0, 0.2), 0.8)
    elif nom == 'bPlage':
        s += vagues(d)
        for k in (0.6, 1.9, 3.4):
            pose(s, mouette(0.45 + rng.random() * 0.2), k)
    elif nom == 'bTortues':
        pose(s, plouf(0.7), 0.0)
        s += sousleau(d) * np.clip(t_(d) / 0.6, 0, 1)
        for k in np.arange(0.5, d, 0.18):
            pose(s, bulle(400 + rng.random() * 600), k + rng.random() * 0.1)
    elif nom == 'bCoucher':
        s += vent(d, 120, 900, 0.3, 0.15)
    elif nom == 'bEtoiles':
        s += grillons(d) + vent(d, 100, 600, 0.12, 0.1)
    elif nom == 'bSiam':
        s += foule(d)
        pose(s, toboggan(0.8), 1.4)
        pose(s, splash(), 2.2)
    elif nom == 'bRappel':
        s += vent(d, 200, 1500, 0.15, 0.2)
        pose(s, mousqueton(), 0.3)
        s += corde(d) * np.clip(t_(d) - 0.4, 0, 1)
        pose(s, mousqueton(), d - 1.2)
    elif nom == 'bAnaga':
        s += vent(d, 300, 2500, 0.08, 0.3) + pas(d)
        for k in np.arange(0.2, d, 0.7):
            pose(s, oiseau(), k + rng.random() * 0.4)
    elif nom == 'bParapente':
        s += vent(d, 100, 2000, 0.4, 0.5)
    elif nom == 'rParapente':
        s += son_parapente(d)
    elif nom == 'bSantiago':
        for k in (0.3, 1.5, 2.7):
            pose(s, cloche(0.35), k)
        pose(s, declic(), 2.4, 1.6)  # la photo devant l'église (le flash)
        for k in np.arange(0.4, d, 1.1):
            pose(s, oiseau(), k)
    elif nom == 'bMasca':
        s += vent(d, 150, 1500, 0.25, 0.2)
        for k in (1.0, 3.2):
            pose(s, oiseau(), k)
    elif nom == 'sOutro':
        for k in (0.1, 0.5, 0.9):
            pose(s, froissement(), k + 0.2)
            pose(s, declic(), k + 0.7)
        pose(s, scintille(1.5), 2.0)
    elif nom.startswith('reel'):
        n = int(nom[4:])
        per = d / n
        for i in range(n):
            pose(s, froissement(), i * per + 0.1)
            pose(s, declic(), i * per + 0.85)
        pose(s, whoosh(0.6, 0.12), 0.6)  # vous deux qui arrivez en bas
    return s


# l'ambiance de l'étape dessinée continue doucement sous ses vraies photos (sans les bruits ponctuels)
def ambiance(nom, d):
    if nom == 'bPlage':
        return vagues(d)
    if nom == 'bTortues':
        return sousleau(d)
    if nom == 'bCoucher':
        return vent(d, 120, 900, 0.3, 0.15)
    if nom == 'bEtoiles':
        return grillons(d)
    if nom == 'bSiam':
        return foule(d) * 2
    if nom in ('bRappel', 'bMasca'):
        return vent(d, 200, 1500, 0.2, 0.2)
    if nom in ('bAnaga', 'bSantiago'):
        s = np.zeros(int(d * SR))
        for k in np.arange(0.3, d, 0.9):
            pose(s, oiseau(), k)
        return s
    return np.zeros(int(d * SR))


prec = None
for nom, t0, t1 in PLAN:
    d = t1 - t0
    s = etape(nom, d)
    if nom.startswith('reel') and prec:
        s = s + ambiance(prec, d)[: len(s)] * 0.4
    elif not nom.startswith('reel'):
        prec = nom
    s *= env(len(s), XF, XF)
    pose(out, s, t0)

out *= np.clip((DUR - np.arange(len(out)) / SR) / 1.0, 0, 1)  # fondu final
out = np.tanh(out * 1.1) * 0.9
out = out[: int(DUR * SR)]
with wave.open('bruitages.wav', 'w') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((out * 32767).astype(np.int16).tobytes())
print('bruitages.wav', round(DUR, 1), 's')
