#!/usr/bin/env python3
"""Fabrique les bruitages des objets des scènes : 2026/media/sons-scenes/<nom>.mp3

Deux sortes de sons :
- de vrais enregistrements CC0 (domaine public), pris dans trois paquets publiés sur GitHub :
    Kenney « RPG Audio »      : git clone --depth 1 https://github.com/Boyquotes/kenney-rpg-audio-for-godot.git rpg
    Kenney « Impact Sounds »  : dossier sample/assets/audio/impact de https://github.com/iree-gd/iree.gd (sparse checkout)
    Soundza « SoundKit »      : git clone --depth 1 https://github.com/soundza/soundkit.git sk (sons en base64 dans registry/soundza/sounds/*.ts)
  (mettre les trois dossiers dans SRC ci-dessous) ;
- des sons fabriqués ici (machine à café, café qui coule, hibou, chat, feu, grelots…), quand aucun enregistrement libre n'existe.

Utilisation : python3 outils/sons-scenes/fabrique.py /chemin/vers/les/sources
"""
import base64, os, re, subprocess, sys, tempfile
import numpy as np
from scipy import signal

SR = 44100
SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/sfx'
OUT = os.path.join(os.path.dirname(__file__), '..', '..', '2026', 'media', 'sons-scenes')
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(24)


def lis(chemin):
    """Lit un fichier son (ogg, mp3, wav) en mono 44,1 kHz."""
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', chemin, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).astype(np.float64)


def soundkit(nom):
    t = open(os.path.join(SRC, 'sk', 'registry', 'soundza', 'sounds', nom + '.ts')).read()
    b = re.search(r'data:audio/mpeg;base64,([^"]+)"', t).group(1)
    with tempfile.NamedTemporaryFile(suffix='.mp3', delete=False) as f:
        f.write(base64.b64decode(b))
    x = lis(f.name)
    os.unlink(f.name)
    return x


kenney = lambda n: lis(os.path.join(SRC, 'rpg', 'addons', 'kenney_rpg_audio', n + '.ogg')) if os.path.exists(os.path.join(SRC, 'rpg', 'addons', 'kenney_rpg_audio', n + '.ogg')) else lis(next(os.path.join(d, f) for d, _, fs in os.walk(os.path.join(SRC, 'rpg')) for f in fs if f == n + '.ogg'))
impact = lambda n: lis(os.path.join(SRC, 'imp', 'sample', 'assets', 'audio', 'impact', n + '.ogg'))


def t_(d):
    return np.arange(int(d * SR)) / SR


def env(n, a, r):
    """Enveloppe : montée en a secondes, descente exponentielle de constante r."""
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)


def bruit(n):
    return rng.standard_normal(n)


def bande(x, f1, f2, o=2):
    return signal.sosfilt(signal.butter(o, [f1, f2], 'bandpass', fs=SR, output='sos'), x)


def bas(x, f, o=2):
    return signal.sosfilt(signal.butter(o, f, 'lowpass', fs=SR, output='sos'), x)


def haut(x, f, o=2):
    return signal.sosfilt(signal.butter(o, f, 'highpass', fs=SR, output='sos'), x)


def mix(d, *pistes):
    """Mélange des pistes [(décalage en s, son, volume)] dans un son de d secondes."""
    o = np.zeros(int(d * SR))
    for dec, x, v in pistes:
        i = int(dec * SR)
        n = min(len(x), len(o) - i)
        if n > 0:
            o[i : i + n] += x[:n] * v
    return o


def reverb(x, piece=0.25, mouille=0.18):
    """Petite pièce : quelques échos amortis (sonne moins « sec »)."""
    x = np.concatenate([x, np.zeros(int(0.35 * SR * (piece / 0.25)))])
    o = x.copy()
    b = bas(x, 3000)
    for d, g in [(0.023, 0.5), (0.037, 0.4), (0.051, 0.33), (0.073, 0.25), (0.097, 0.2), (0.131, 0.14)]:
        i = int(d * SR * (piece / 0.25))
        o[i:] += b[: len(x) - i] * g * mouille * 2
    return o


def ecris(nom, x, gain_db=-3):
    x = np.asarray(x, np.float64)
    x = x - np.mean(x)
    p = np.max(np.abs(x)) or 1
    x = x / p * 10 ** (gain_db / 20)
    # petit fondu au début et à la fin (pas de clic)
    f = min(len(x) // 4, int(0.004 * SR))
    x[:f] *= np.linspace(0, 1, f)
    f = min(len(x) // 4, int(0.02 * SR))
    x[-f:] *= np.linspace(1, 0, f)
    w = os.path.join(tempfile.gettempdir(), nom + '.f32')
    x.astype(np.float32).tofile(w)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', w, '-b:a', '64k', os.path.join(OUT, nom + '.mp3')], check=True)
    os.unlink(w)


# ---------- sons fabriqués ----------
def machine_cafe():
    d = 2.4
    t = t_(d)
    # pompe vibrante (50 Hz très riche) qui démarre et s'arrête
    pompe = signal.sawtooth(2 * np.pi * 50 * t) * 0.6 + np.sin(2 * np.pi * 100 * t) * 0.4
    pompe = bande(pompe, 60, 1800) * np.clip(np.minimum(t / 0.08, (d - 0.35 - t) / 0.2), 0, 1)
    # le café coule : glouglous (bulles qui montent dans le tuyau)
    glou = np.zeros_like(t)
    for _ in range(60):
        c = rng.uniform(0.35, d - 0.4)
        f0 = rng.uniform(300, 900)
        dd = rng.uniform(0.02, 0.05)
        tt = t_(dd)
        b = np.sin(2 * np.pi * np.cumsum(f0 * (1 + tt / dd * rng.uniform(0.4, 1.2))) / SR) * env(len(tt), 0.002, dd / 3)
        i = int(c * SR)
        glou[i : i + len(b)] += b * rng.uniform(0.2, 0.6)
    # vapeur / sifflement
    vap = haut(bruit(len(t)), 4000) * np.clip((t - 0.6) / 0.4, 0, 1) * np.clip((d - 0.3 - t) / 0.3, 0, 1) * 0.12
    # filet de café dans la tasse
    filet = bande(bruit(len(t)), 900, 3200) * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * t)) * np.clip(np.minimum((t - 0.4) / 0.15, (d - 0.5 - t) / 0.2), 0, 1) * 0.25
    return reverb(pompe * 0.55 + glou * 0.5 + vap + filet)


def verse():
    d = 1.6
    t = t_(d)
    o = bande(bruit(len(t)), 500, 2600) * (0.55 + 0.45 * np.sin(2 * np.pi * rng.uniform(5, 9) * t + 2 * np.sin(2 * np.pi * 3 * t)))
    for _ in range(40):
        c = rng.uniform(0.05, d - 0.2)
        f0 = rng.uniform(500, 1500)
        tt = t_(0.03)
        b = np.sin(2 * np.pi * np.cumsum(f0 * (1 + tt * 25)) / SR) * env(len(tt), 0.001, 0.01)
        i = int(c * SR)
        o[i : i + len(b)] += b * 0.5
    return o * np.clip(np.minimum(t / 0.05, (d - t) / 0.5), 0, 1)


def goutte():
    tt = t_(0.18)
    f = 900 * (1 + 2.2 * np.exp(-tt / 0.012))
    return reverb(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.0015, 0.03), 0.4, 0.3)


def roucoule():
    o = []
    for f0, dd in [(290, 0.28), (330, 0.42), (280, 0.5)]:
        tt = t_(dd)
        f = f0 * (1 + 0.12 * np.sin(np.pi * tt / dd)) * (1 + 0.04 * np.sin(2 * np.pi * 28 * tt))
        ph = 2 * np.pi * np.cumsum(f) / SR
        v = np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
        v = bas(v, 900) * np.sin(np.pi * tt / dd) ** 0.8
        o += [v, np.zeros(int(0.07 * SR))]
    return reverb(np.concatenate(o) + bas(bruit(sum(len(a) for a in o)), 500) * 0.03, 0.2, 0.15)


def hibou():
    o = []
    for f0, dd in [(380, 0.32), (0, 0.18), (360, 0.22), (340, 0.75)]:
        tt = t_(dd)
        if not f0:
            o.append(np.zeros_like(tt))
            continue
        f = f0 * (1 - 0.06 * tt / dd) * (1 + 0.01 * np.sin(2 * np.pi * 6 * tt))
        ph = 2 * np.pi * np.cumsum(f) / SR
        v = np.sin(ph) + 0.15 * np.sin(2 * ph)
        souffle = bas(bruit(len(tt)), 1400) * 0.08
        o.append((v + souffle) * np.sin(np.pi * np.minimum(tt / dd, 1)) ** 0.6)
    return reverb(np.concatenate(o), 1.2, 0.35)


def miaou():
    dd = 0.75
    tt = t_(dd)
    k = tt / dd
    f0 = 520 + 380 * np.sin(np.pi * np.minimum(k * 1.15, 1)) - 120 * k
    ph = 2 * np.pi * np.cumsum(f0 * (1 + 0.015 * np.sin(2 * np.pi * 9 * tt))) / SR
    src = sum(np.sin(h * ph) / h ** 1.1 for h in range(1, 14))
    # « mi-a-ou » : formants qui glissent (i → a → ou)
    o = np.zeros_like(tt)
    for (a1, a2, a3), g in [((700, 1100, 400), 1.0), ((1800, 1500, 900), 0.6), ((2800, 2600, 2300), 0.3)]:
        fc = np.interp(k, [0, 0.45, 1], [a1, a2, a3])
        seg = 512
        for i in range(0, len(src), seg):
            c = fc[i]
            sos = signal.butter(2, [c * 0.8, c * 1.25], 'bandpass', fs=SR, output='sos')
            o[i : i + seg] += signal.sosfilt(sos, src[max(0, i - 256) : i + seg])[-len(src[i : i + seg]) :] * g
    return reverb(o * np.sin(np.pi * np.minimum(k * 1.05, 1)) ** 0.5, 0.3, 0.2)


def crepite():
    d = 1.6
    o = bas(bruit(int(d * SR)), 300) * 0.25 * np.clip(t_(d) / 0.1, 0, 1)
    for _ in range(55):
        c = rng.uniform(0, d - 0.05)
        n = int(rng.uniform(0.002, 0.012) * SR)
        b = bande(bruit(n), rng.uniform(1500, 3500), 9000) * env(n, 0.0003, n / SR / 4) * rng.uniform(0.3, 1.4)
        i = int(c * SR)
        o[i : i + n] += b
    return reverb(o, 0.3, 0.12)


def grelots():
    d = 1.4
    o = np.zeros(int(d * SR))
    for k in range(18):
        c = k * 0.065 + rng.uniform(0, 0.02)
        dd = 0.5
        tt = t_(dd)
        cloche = sum(np.sin(2 * np.pi * f * tt) * a for f, a in [(2600, 1), (3700, 0.6), (5300, 0.45), (6900, 0.25)])
        cloche *= env(len(tt), 0.001, 0.09) * rng.uniform(0.4, 1)
        i = int(c * SR)
        n = min(len(tt), len(o) - i)
        o[i : i + n] += cloche[:n] * (1 - k / 22)
    return reverb(o + haut(bruit(len(o)), 5000) * 0.02, 0.3, 0.2)


def tintement_sapin():
    return grelots()[: int(0.9 * SR)] * 0.6 + mix(0.9, (0, kenney('cloth_3'), 0.8))


def cloche_horloge():
    dd = 3.2
    tt = t_(dd)
    # cloche tubulaire : partiels inharmoniques
    o = sum(np.sin(2 * np.pi * f * tt) * a * np.exp(-tt / r) for f, a, r in [(392, 1, 1.4), (392 * 2.76, 0.6, 0.9), (392 * 5.4, 0.35, 0.5), (392 * 8.9, 0.2, 0.3), (196, 0.3, 1.8)])
    return reverb(o * np.minimum(1, tt / 0.003), 0.8, 0.3)


def sifflet():
    d = 0.85
    tt = t_(d)
    f = np.interp(tt, [0, 0.35, 0.45, 0.85], [650, 1700, 1700, 420])
    ph = 2 * np.pi * np.cumsum(f * (1 + 0.012 * np.sin(2 * np.pi * 14 * tt))) / SR
    return (np.sin(ph) + 0.1 * np.sin(2 * ph) + haut(bruit(len(tt)), 3000) * 0.04) * np.clip(np.minimum(tt / 0.03, (d - tt) / 0.08), 0, 1)


def gresil():
    d = 0.7
    tt = t_(d)
    buzz = sum(np.sin(2 * np.pi * 100 * h * tt) / h for h in range(1, 20)) * (rng.random(len(tt)) > 0.3)
    buzz = bande(buzz, 80, 5000) * (0.5 + 0.5 * (np.sin(2 * np.pi * 13 * tt) > 0))
    for _ in range(12):
        i = int(rng.uniform(0, d - 0.02) * SR)
        n = int(0.006 * SR)
        buzz[i : i + n] += haut(bruit(n), 2000) * 2
    return buzz


def stores():
    d = 0.9
    o = np.zeros(int(d * SR))
    for k in range(22):
        i = int((k * 0.035 + rng.uniform(0, 0.01)) * SR)
        n = int(0.025 * SR)
        o[i : i + n] += bande(bruit(n), 2000, 7000) * env(n, 0.0005, 0.005) * rng.uniform(0.5, 1)
    return o + bas(bruit(len(o)), 600) * 0.05


def retour():
    d = 0.42
    o = np.zeros(int(d * SR))
    for k in range(16):
        i = int(k * 0.018 * SR)
        n = int(0.012 * SR)
        o[i : i + n] += bande(bruit(n), 1500, 6000) * env(n, 0.0003, 0.003)
    return o + bas(bruit(len(o)), 800) * 0.15 * np.linspace(1, 0, len(o))


def craie():
    o = np.zeros(int(0.3 * SR))
    tt = t_(0.3)
    sq = np.sin(2 * np.pi * np.cumsum(2400 + 300 * np.sin(2 * np.pi * 9 * tt)) / SR) * 0.15
    return (bande(bruit(len(o)), 2500, 9000) * 0.6 + sq) * np.sin(np.pi * tt / 0.3) ** 0.5


def garage():
    d = 1.6
    tt = t_(d)
    roule = bas(bruit(len(tt)), 260, 4) * (1 + 0.5 * np.sin(2 * np.pi * 11 * tt))
    for k in range(int(d / 0.09)):
        i = int(k * 0.09 * SR)
        n = int(0.03 * SR)
        roule[i : i + n] += bande(bruit(n), 300, 2500) * env(n, 0.001, 0.008) * 0.6
    roule *= np.clip(np.minimum(tt / 0.1, (d - tt) / 0.2), 0, 1)
    return reverb(roule + mix(d, (d - 0.35, impact('impactMetal_heavy_001'), 0.5)), 0.6, 0.2)


def tiroir():
    d = 0.55
    tt = t_(d)
    glisse = bande(bruit(len(tt)), 400, 3000) * (0.6 + 0.4 * np.sin(2 * np.pi * 40 * tt)) * np.clip(np.minimum(tt / 0.04, (0.42 - tt) / 0.05), 0, 1) * 0.35
    return reverb(mix(d, (0, glisse, 1), (0.36, impact('impactMetal_light_002'), 0.9)), 0.3, 0.15)


def toc():
    k = impact('impactWood_heavy_000')
    return reverb(mix(1.1, (0, k, 1), (0.26, impact('impactWood_heavy_001'), 0.9), (0.52, impact('impactWood_heavy_002'), 1)), 0.5, 0.25)


def ailes():
    return mix(0.75, *[(i * 0.085, kenney(['cloth_1', 'cloth_2', 'cloth_4'][i % 3]), 0.9 - i * 0.08) for i in range(7)])


SONS = {
    # vrais enregistrements CC0
    'tinte': lambda: impact('impactPlate_light_001'),
    'choc': lambda: mix(0.9, (0, impact('impactPlate_heavy_000'), 1), (0.03, impact('impactWood_light_001'), 0.5)),
    'clac': lambda: soundkit('mechanical-keyboard-keystroke'),
    'ding': lambda: soundkit('typewriter-ding'),
    'clink': lambda: impact('impactMetal_light_000'),
    'clonk': lambda: impact('impactWood_medium_001'),
    'porte': lambda: kenney('door_open_1'),
    'buee': lambda: soundkit('breath-whoosh'),
    'rec': lambda: mix(0.6, (0, soundkit('camera-shutter-click'), 1)),
    'grince': lambda: kenney('creak_1'),
    'bip': lambda: soundkit('quick-wrong-buzzer'),
    'bulles': lambda: soundkit('bubble-1'),
    'pouf': lambda: soundkit('magical-appearance-poof')[: int(1.4 * SR)],
    'hop': lambda: soundkit('cartoon-pop')[: int(0.45 * SR)],
    'ploc': lambda: soundkit('waterdrop-ui-click'),
    'grav': lambda: kenney('knife_slice_2'),
    'cloche': lambda: cloche_horloge(),
    'toc': toc,
    'ailes': ailes,
    'tiroir': tiroir,
    'garage': garage,
    # sons fabriqués
    'machine': machine_cafe,
    'verse': verse,
    'goutte': goutte,
    'rou': roucoule,
    'hibou': hibou,
    'miaou': miaou,
    'crepite': crepite,
    'grelots': grelots,
    'sapin': tintement_sapin,
    'sifflet': sifflet,
    'gresil': gresil,
    'stores': stores,
    'retour': retour,
    'craie': craie,
}

if __name__ == '__main__':
    for nom, f in SONS.items():
        ecris(nom, f())
        print('✓', nom)
