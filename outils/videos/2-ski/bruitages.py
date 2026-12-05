"""Les bruitages de la vidéo, synthétisés.

Lit plan.json (écrit par render.py : les étapes et leurs heures) et écrit bruitages.wav.
Usage : python3 bruitages.py (après render.py)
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


def vent(d, g=0.12):
    t = t_(d)
    return norm(filtre(bruit(d), 200, 1200) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * t)), g)


def pas_neige(d, rythme=2.2, g=0.25):
    s = np.zeros(int(d * SR))
    k = 0.15
    while k < d - 0.2:
        pose(s, filtre(bruit(0.16), 1500, 6000) * np.exp(-t_(0.16) * 18), k, g)
        k += 1 / rythme
    return s


def glisse(d, g=0.25):  # les skis sur la neige
    t = t_(d)
    return norm(filtre(bruit(d), 2000, 9000) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * t) ** 2), g)


def pof(g=0.5):  # chute dans la neige / boule de neige
    d = 0.35
    return norm(filtre(bruit(d), hi=900) * np.exp(-t_(d) * 14), g)


def clac(g=0.3):  # un choc métallique (télésiège, pinces)
    t = t_(0.3)
    return norm(sum(np.sin(2 * np.pi * f * t) for f in (620, 1480, 2300)) * np.exp(-t * 22), g)


def rires(d=1.6, g=0.15):  # « hahaha » (bouffées de voix)
    s = np.zeros(int(d * SR))
    for i, k in enumerate(np.arange(0, d - 0.2, 0.18)):
        tt = t_(0.14)
        f = 320 - i * 6
        pose(s, (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(4 * np.pi * f * tt)) * np.sin(np.pi * tt / 0.14) ** 2 + filtre(bruit(0.14), 800, 3000) * 0.3 * np.sin(np.pi * tt / 0.14), k, 1)
    return norm(s, g)


def cloches(d, g=0.2):
    s = np.zeros(int(d * SR))
    for k in np.arange(0, d - 0.5, 0.75):
        tt = t_(1.6)
        f = 392 if int(k / 0.75) % 2 else 523
        pose(s, sum(a * np.sin(2 * np.pi * f * m * tt) for m, a in ((1, 1), (2.4, 0.5), (3.9, 0.25))) * np.exp(-tt * 2.5), k, 1)
    return norm(s, g)


def applaudissements(d, g=0.2):
    s = np.zeros(int(d * SR))
    for k in np.arange(0, d, 0.012):
        pose(s, filtre(bruit(0.03), 800, 5000) * np.exp(-t_(0.03) * 120), k + rng.random() * 0.01, 0.2 + rng.random() * 0.3)
    return norm(s * np.minimum(1, np.linspace(0, 3, len(s))) * np.minimum(1, np.linspace(3, 0, len(s))), g)


def flash():
    t = t_(0.5)
    return norm(np.sin(2 * np.pi * (2000 + 3000 * t) * t) * np.exp(-t * 6) * 0.3, 0.08) + np.concatenate([declic(), np.zeros(len(t) - len(declic()))])


def crac(g=0.5):
    d = 0.25
    return norm(filtre(bruit(d), 800, 5000) * np.exp(-t_(d) * 30) * (np.sin(2 * np.pi * 40 * t_(d)) > 0), g)


def vagues(d, g=0.18):
    t = t_(d)
    return norm(filtre(bruit(d, 'brown'), hi=700) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.18 * t) ** 2), g)


def avion(d, g=0.35):
    t = t_(d)
    return norm(filtre(bruit(d), 300, 3000) * np.minimum(1, t / (d * 0.6)), g)


def porte():
    t = t_(0.6)
    return norm(np.sin(2 * np.pi * (300 + 200 * t) * t) * np.exp(-t * 5) * 0.2 + filtre(bruit(0.6), hi=400) * np.exp(-t * 8), 0.2)


def ding():
    return scintille(0.8, 0.06)


# ---------- les étapes ----------
def etape(nom, d):
    s = np.zeros(int(d * SR))
    if nom == 'sIntro':
        s += vent(d, 0.1)
        pose(s, scintille(1.4, 0.05), 1.0)
    elif nom == 'bStation':
        s += vent(d, 0.06)
        pose(s, pas_neige(d - 0.4), 0.2)
    elif nom == 'bTelecabine':
        s += vent(d, 0.08) + moteur(d, 60, 0.06)
        for k in np.arange(0.5, d, 2.4):
            pose(s, clac(0.15), k)
    elif nom == 'bChausser':
        s += vent(d, 0.06)
        pose(s, clac(0.25), 0.6)
        pose(s, clac(0.25), 1.0)
        pose(s, glisse(2.4, 0.15), 2.0)
    elif nom == 'bLecon':
        s += vent(d, 0.05)
        pose(s, glisse(2.0, 0.12), 0.4)
        pose(s, glisse(1.6, 0.12), 3.0)
        pose(s, applaudissements(1.6, 0.12), 4.4)
    elif nom == 'bTelesiege':
        s += vent(d, 0.1)
        for k in np.arange(0.3, d, 1.8):
            pose(s, clac(0.12), k)
        pose(s, whoosh(0.8, 0.15), 2.7)
    elif nom == 'bPanneau':
        s += vent(d, 0.1)
        pose(s, ooh(), 2.8)
    elif nom == 'bDescente':
        s += vent(d, 0.25) + glisse(d, 0.35)
    elif nom == 'bChute':
        s += vent(d, 0.08)
        pose(s, glisse(1.8, 0.25), 0.4)
        pose(s, whoosh(0.6, 0.25), 1.6)
        pose(s, pof(0.7), 2.4)
        pose(s, rires(2.0, 0.18), 2.8)
    elif nom == 'bSauvetage':
        s += vent(d, 0.06)
        pose(s, pof(0.35), 2.4)
    elif nom == 'bBoules':
        s += vent(d, 0.05)
        for i in range(8):
            pose(s, whoosh(0.4, 0.1), i * 0.62)
            pose(s, pof(0.25), i * 0.62 + 0.65)
        pose(s, pof(0.5), 4.2)
        pose(s, rires(1.2, 0.12), 4.5)
    elif nom == 'bChalet':
        s += filtre(bruit(d), 200, 3000) * 0.02
        pose(s, clac(0.1), 1.0)
    elif nom == 'bFin':
        s += vent(d, 0.05)
        pose(s, scintille(1.5), 1.2)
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
