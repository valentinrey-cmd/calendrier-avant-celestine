#!/usr/bin/env python3
"""Fabrique la musique du chapitre « Nos messages » du récap : 2026/media/recap/messages-golden-hour.mp3
(« Golden Hour », JVKE), et écrit ses temps pour 2026/js/recap-messages.js (NMBT, NMDEB, NMFIN).

On garde le début de la chanson : l'intro au piano (le téléphone vient d'être déverrouillé), le couplet, puis la montée
jusqu'au premier grand passage, et on s'arrête là où la chanson retombe d'elle-même (≈ 76 s), avec un fondu.
Pour laisser le temps de lire (22/12), trois passages de 16 temps (4 mesures) sont joués deux fois, là où la chanson se
répète déjà (au temps 62 : 29,8 → 40,0 s, au temps 92 : 48,7 → 58,6 s et au temps 102 : 54,7 → 64,9 s), raccordés pile
sur un temps avec un fondu enchaîné de 60 ms : le chapitre dure ≈ 104 s au lieu de 74.
Chaque page commence sur une mesure ; elle dure plus ou moins longtemps selon ce qu'il y a à lire (PAGES, en temps).
Le volume est réglé sur celui de « Levitating » (musique.mp3), pour que les chansons du récap aient le même niveau.
Lancer depuis la racine du dépôt :  python3 outils/recap/messages.py <golden-hour.mp3>   (ffmpeg, librosa, numpy, soundfile)
"""
import sys, subprocess, json, os, tempfile
import numpy as np
import librosa
import soundfile as sf

src = sys.argv[1]
y, sr = librosa.load(src, sr=22050, mono=True)
_, bt = librosa.beat.beat_track(y=y, sr=sr, units='time')
a0 = bt[0] - 0.25  # le début du fichier : juste avant la première note de piano
fin = bt[np.argmin(abs(bt - 76.0))]  # là où la chanson retombe : la fin du chapitre
B = [t - a0 for t in bt if a0 <= t <= fin + 1]  # les temps, depuis le début du fichier
INS = [(62, 16), (92, 16), (102, 16)]  # (temps où l'on revient en arrière, nombre de temps rejoués)
PAGES = [24, 16, 16, 16, 16, 24, 16, 20]  # durée des 8 premières pages en temps (la dernière va jusqu'à la fin)


def rms(f):
    z, _ = librosa.load(f, sr=22050, mono=True, duration=150)
    return float(np.sqrt(np.mean(z**2)))


seg = y[int(a0 * sr):int((fin + 1) * sr)]
gain = rms('2026/media/recap/musique.mp3') / float(np.sqrt(np.mean(seg**2)))
dur = fin + 1.2 - a0
tmp = tempfile.mkdtemp()
cru, long_ = os.path.join(tmp, 'cru.wav'), os.path.join(tmp, 'long.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a0:.3f}', '-i', src, '-t', f'{dur:.3f}', '-ar', '44100', cru], check=True)
z, zr = sf.read(cru)
# les reprises : on coupe 20 ms avant le temps, des deux côtés, et on raccorde
pre, xf = 0.02, int(0.06 * zr)
segs, der = [], 0.0
for A, P in INS:
    segs.append((der, B[A] - pre))
    der = B[A - P] - pre
segs.append((der, len(z) / zr))
out = None
for s0, s1 in segs:
    p = z[int(round(s0 * zr)):int(round(s1 * zr))]
    if out is None:
        out = p.copy()
        continue
    r = np.linspace(0, 1, xf)[:, None]
    out = np.concatenate([out[:-xf], out[-xf:] * (1 - r) + p[:xf] * r, p[xf:]])
sf.write(long_, out, zr)
dl = len(out) / zr
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', long_, '-af', f'afade=t=out:st={dl - 3.5:.3f}:d=3.5,volume={gain:.3f}',
                '-ar', '44100', '-b:a', '96k', '2026/media/recap/messages-golden-hour.mp3'], check=True)


def place(t):  # un temps de la chanson → son heure dans le fichier rallongé
    off = 0.0
    for s0, s1 in segs:
        if s0 <= t - pre < s1:
            return round(t - s0 + off, 3)
        off += s1 - s0


NB = sorted({place(t) for s0, s1 in segs for t in B if s0 <= t - pre < s1})
nf = place(fin - a0)
deb = [NB[sum(PAGES[:k])] for k in range(len(PAGES) + 1)]
print('gain', round(gain, 3), 'durée', round(dl, 2))
print('NMBT =', json.dumps(NB))
print('NMDEB =', json.dumps(deb))
print('NMFIN =', nf)
