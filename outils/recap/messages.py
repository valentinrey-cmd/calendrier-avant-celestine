#!/usr/bin/env python3
"""Fabrique la musique du chapitre « Nos messages » du récap : 2026/media/recap/musique-messages.mp3
(« Golden Hour », JVKE), et écrit ses temps pour 2026/js/recap-messages.js (NMBT, NMDEB, NMFIN).

On garde le début de la chanson : l'intro au piano (le téléphone vient d'être déverrouillé), le couplet, puis la montée
jusqu'au premier grand passage, et on s'arrête là où la chanson retombe d'elle-même (≈ 76 s), avec un fondu.
Les 8 pages du chapitre commencent chacune sur un temps de la chanson, à intervalles réguliers (≈ 9 s : le temps de lire).
Le volume est réglé sur celui de « Levitating » (musique.mp3), pour que les chansons du récap aient le même niveau.
Lancer depuis la racine du dépôt :  python3 outils/recap/messages.py <golden-hour.mp3>   (ffmpeg, librosa, numpy)
"""
import sys, subprocess, json
import numpy as np
import librosa

src = sys.argv[1]
y, sr = librosa.load(src, sr=22050, mono=True)
_, bt = librosa.beat.beat_track(y=y, sr=sr, units='time')
a0 = bt[0] - 0.25  # le début du fichier : juste avant la première note de piano
fin = bt[np.argmin(abs(bt - 76.0))]  # là où la chanson retombe : la fin du chapitre
NP = 8  # pages
i0, i1 = 0, int(np.argmin(abs(bt - fin)))
deb = [bt[round(i0 + k * (i1 - i0) / NP)] for k in range(NP)]


def rms(f):
    z, _ = librosa.load(f, sr=22050, mono=True, duration=150)
    return float(np.sqrt(np.mean(z**2)))


seg = y[int(a0 * sr):int((fin + 1) * sr)]
gain = rms('2026/media/recap/musique.mp3') / float(np.sqrt(np.mean(seg**2)))
dur = fin + 1.2 - a0
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a0:.3f}', '-i', src, '-t', f'{dur:.3f}',
                '-af', f'afade=t=out:st={dur - 3.5:.3f}:d=3.5,volume={gain:.3f}', '-ar', '44100', '-b:a', '96k',
                '2026/media/recap/musique-messages.mp3'], check=True)
r = lambda v: round(float(v - a0), 3)
print('gain', round(gain, 3), 'durée', round(dur, 2))
print('NMBT =', json.dumps([r(t) for t in bt if a0 <= t <= fin + 1]))
print('NMDEB =', json.dumps([r(t) for t in deb]))
print('NMFIN =', r(fin))
