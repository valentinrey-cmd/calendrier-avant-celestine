"""Les bruitages de la vidéo de Paris, synthétisés (sauf le son de la vraie vidéo du bowling).

Lit plan.json (écrit par render.py : les étapes et leurs heures) et écrit bruitages.wav.
Usage : python3 bruitages.py
"""
import json, wave
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
P = json.load(open('plan.json'))
DUR, PLAN = P['dur'], P['plan']
XF = 0.9
rng = np.random.default_rng(25)
out = np.zeros(int((DUR + 1) * SR))


def bruit(d, kind='white'):
    w = rng.standard_normal(int(d * SR))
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
    if i >= len(buf) or i < 0:
        return
    s = s[: len(buf) - i]
    buf[i : i + len(s)] += s * g


def norm(s, g):
    return s / (np.abs(s).max() + 1e-9) * g


# ---------- les sons ----------
def ville(d, g=0.18):  # rumeur de la ville
    return norm(filtre(bruit(d, 'brown'), hi=500) + 0.3 * filtre(bruit(d), 200, 1500), g)


def moteur(d, f=38, g=0.35, monte=0.0):
    t = t_(d)
    ff = f * (1 + monte * t / d)
    ph = 2 * np.pi * np.cumsum(ff) / SR
    s = np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * filtre(bruit(d), 60, 400)
    return norm(s, g)


def klaxon():
    t = t_(0.35)
    return norm(np.sign(np.sin(2 * np.pi * 420 * t)) * 0.5 + np.sign(np.sin(2 * np.pi * 520 * t)) * 0.5, 0.12) * env(len(t), 0.01, 0.05)


def foule(d, g=0.12):
    return norm(filtre(bruit(d), 300, 2500) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.3 * t_(d))), g)


def cris(d=1.4, g=0.2):  # « Aaaah ! » des wagons (bruit filtré qui monte puis redescend)
    t = t_(d)
    f = 700 + 500 * np.sin(np.pi * t / d)
    s = filtre(bruit(d), 500, 2500) * 0.4 + np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.2
    return norm(s * np.sin(np.pi * t / d) ** 2, g)


def roulement(d, g=0.3):  # le wagon sur les rails en bois (clac-clac)
    t = t_(d)
    clac = (np.sin(2 * np.pi * 7 * t) > 0.95) * 1.0
    return norm(filtre(bruit(d, 'brown'), hi=300) + filtre(clac, 800, 3000) * 2, g)


def oiseau():
    d = 0.18 + rng.random() * 0.15
    t = t_(d)
    f = 2500 + rng.random() * 2000 + 900 * np.sin(2 * np.pi * (6 + rng.random() * 8) * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 2 * 0.1


def pas_course(d, rythme=4.0):
    s = np.zeros(int(d * SR))
    k = 0.1
    while k < d - 0.1:
        pose(s, filtre(bruit(0.1), 200, 1800) * np.exp(-t_(0.1) * 40), k, 0.3)
        k += 1 / rythme
    return s


def boule_qui_roule(d=1.6):
    t = t_(d)
    return norm(filtre(bruit(d, 'brown'), hi=180) * (0.4 + t / d), 0.5)


def strike():
    d = 1.2
    s = np.zeros(int(d * SR))
    for k in range(10):  # les quilles qui s'entrechoquent
        tt = t_(0.25)
        c = sum(np.sin(2 * np.pi * f * tt) for f in (900 + rng.random() * 600, 2100 + rng.random() * 900)) * np.exp(-tt * 25)
        pose(s, c + filtre(bruit(0.25), 1000, 6000) * np.exp(-tt * 40), rng.random() * 0.35, 0.3)
    pose(s, filtre(bruit(0.4), hi=300) * np.exp(-t_(0.4) * 10), 0, 1.0)
    return norm(s, 0.7)


def rebond():
    t = t_(0.2)
    return norm(np.sin(2 * np.pi * 110 * t) * np.exp(-t * 25) + filtre(bruit(0.2), hi=500) * np.exp(-t * 40), 0.4)


def filet():
    d = 0.5
    return norm(filtre(bruit(d), 2000, 8000) * np.exp(-t_(d) * 8), 0.2)


def bip_arcade():
    t = t_(0.5)
    f = np.where(t < 0.12, 880, np.where(t < 0.24, 1175, 1568))
    return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.05 * env(len(t), 0.005, 0.05)


def ambiance_musee(d):
    return norm(filtre(bruit(d), 200, 900), 0.05)


def ooh():  # un « ohhh » d'émerveillement (voix douce)
    d = 1.2
    t = t_(d)
    f = 260 - 40 * t / d
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return norm(filtre(s, hi=1200) * np.sin(np.pi * t / d) ** 2, 0.12)


def scintille(d=1.2, g=0.06):
    t = t_(d)
    s = np.zeros(len(t))
    for i, f in enumerate((1568, 2093, 2637, 3136)):
        tt = np.maximum(t - i * 0.12, 0)
        s += np.sin(2 * np.pi * f * tt) * np.exp(-tt * 5) * (t > i * 0.12)
    return s * g


def paillettes(d):  # le scintillement de la tour : plein de petites notes claires
    s = np.zeros(int(d * SR))
    for k in np.arange(0, d, 0.04):
        tt = t_(0.3)
        f = 2500 + rng.random() * 3000
        pose(s, np.sin(2 * np.pi * f * tt) * np.exp(-tt * 18), k + rng.random() * 0.03, 0.03 + rng.random() * 0.03)
    return s


def declic():
    d = 0.18
    t = t_(d)
    s = filtre(bruit(d), 1500, 9000) * (np.exp(-t * 120) + 0.6 * np.exp(-np.maximum(t - 0.07, 0) * 120) * (t > 0.07))
    return norm(s, 0.35)


def froissement():
    d = 0.5
    t = t_(d)
    return norm(filtre(bruit(d), 1500, 7000) * np.sin(np.pi * t / d) ** 2, 0.12)


def whoosh(d=0.7, g=0.25):
    t = t_(d)
    return norm(filtre(bruit(d), 500, 4000) * np.sin(np.pi * t / d) ** 2, g)


def son_bowling(d):  # le vrai son de la vidéo du bowling
    with wave.open('bowling-son.wav') as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
    a = a[: int(d * SR)]
    return norm(filtre(a, 60, 8000), 0.7)


# ---------- les étapes ----------
def etape(nom, d):
    s = np.zeros(int(d * SR))
    if nom == 'sIntro':
        s += ville(d, 0.08)
        pose(s, whoosh(1.0, 0.2), 0.8)
    elif nom == 'bChamps':
        s += ville(d, 0.12)
    elif nom == 'bMonuments':
        s += ville(d, 0.08)
        for k in range(3):
            pose(s, declic(), k * d / 3 + 1.2)
            if k:
                pose(s, whoosh(0.4, 0.15), k * d / 3 - 0.1)
    elif nom == 'bGare':
        s += ville(d) + moteur(d, 32, 0.15)
        pose(s, klaxon(), 0.6)
        pose(s, moteur(2.2, 36, 0.4, 0.8), d - 2.2)  # le car démarre
    elif nom == 'bAsterix':
        s += foule(d) + roulement(d, 0.18)
        pose(s, cris(1.6, 0.22), 1.2)
        pose(s, cris(1.4, 0.18), 3.4)
        for k in (0.4, 2.5):
            pose(s, oiseau(), k)
    elif nom == 'bRate':
        s += ville(d, 0.1)
        pose(s, pas_course(2.4), 0)
        pose(s, moteur(2.0, 45, 0.25, 0.6) * np.linspace(1, 0, int(2.0 * SR)), 0)  # le BlaBlaCar s'en va
        pose(s, moteur(2.0, 40, 0.25) * np.linspace(0, 1, int(2.0 * SR)), d * 0.55)  # l'Uber arrive
    elif nom == 'bBowling':
        s += foule(d, 0.1)
        pose(s, boule_qui_roule(1.6), 0.8)
        pose(s, strike(), 2.4)
    elif nom == 'vid_bowling':
        pose(s, son_bowling(d), 0)
    elif nom == 'bBasket':
        s += foule(d, 0.06)
        for k in (0.4, 1.8, 3.2):
            pose(s, filet(), k + 1.0)
            pose(s, rebond(), k + 1.5)
        pose(s, bip_arcade(), 1.5)
        pose(s, bip_arcade(), 2.9)
    elif nom == 'bDior':
        s += ambiance_musee(d)
        pose(s, ooh(), 0.5)
        pose(s, scintille(1.2, 0.05), 0.2)
    elif nom == 'vid_dior':
        s += ambiance_musee(d)
    elif nom == 'bRue':
        s += ville(d, 0.14)
        for k in np.arange(0.3, d, 0.9):
            pose(s, oiseau(), k + rng.random() * 0.3)
    elif nom == 'bEiffel':
        s += foule(d, 0.07)
        pose(s, scintille(1.2, 0.05), 0.2)
        pose(s, paillettes(3.2), 3.0)
        pose(s, ooh(), 3.3)
    elif nom == 'vid_scintille':
        s += foule(d, 0.05) + paillettes(d) * 0.8
    elif nom == 'bTrain':
        s += moteur(d, 55, 0.12) + filtre(bruit(d), 300, 2000) * 0.03
    elif nom == 'bBastille':
        s += ville(d, 0.14)
        for k in np.arange(0.4, d, 1.0):
            pose(s, oiseau(), k + rng.random() * 0.3)
    elif nom == 'bRetour':
        s += moteur(d, 55, 0.12) + filtre(bruit(d), 300, 2000) * 0.03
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
        pose(s, whoosh(0.6, 0.12), 0.6)
    return s


for nom, t0, t1 in PLAN:
    d = t1 - t0
    s = etape(nom, d)
    s *= env(len(s), XF, XF)
    pose(out, s, t0)

out *= np.clip((DUR - np.arange(len(out)) / SR) / 1.0, 0, 1)
out = np.tanh(out * 1.1) * 0.9
out = out[: int(DUR * SR)]
with wave.open('bruitages.wav', 'w') as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((out * 32767).astype(np.int16).tobytes())
print('bruitages.wav', round(DUR, 1), 's')
