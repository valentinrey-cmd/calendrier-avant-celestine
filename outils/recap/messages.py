#!/usr/bin/env python3
"""Fabrique la musique du chapitre « Nos messages » du récap : 2026/media/recap/messages-golden-hour.mp3
(« Golden Hour », JVKE), et écrit ses temps pour 2026/js/recap-messages.js (NMBT, NMDEB, NMFIN).

La chanson est jouée d'un seul tenant, sans aucune coupure ni passage rejoué (22/12 : Valentin veut une musique continue,
c'est l'animation qui se cale sur elle) : du début (l'intro au piano, le téléphone vient d'être déverrouillé) jusqu'au
temps FIN (160 temps ≈ 101 s, la fin d'une phrase de 16 temps), avec un fondu de sortie de 3,5 s.
Chaque page commence sur une mesure ; elle dure plus ou moins longtemps selon ce qu'il y a à lire (PAGES, en temps).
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
FIN = 160  # le temps où le chapitre se termine (fin d'une phrase)
PAGES = [24, 16, 16, 16, 16, 24, 16, 16]  # durée des 8 premières pages en temps (la dernière va jusqu'à FIN)
B = [round(float(t - a0), 3) for t in bt[: FIN + 1]]  # les temps, depuis le début du fichier
fin = B[FIN]
seg = y[int(a0 * sr):int((a0 + fin) * sr)]
z, _ = librosa.load('2026/media/recap/musique.mp3', sr=22050, mono=True, duration=150)
gain = float(np.sqrt(np.mean(z**2))) / float(np.sqrt(np.mean(seg**2)))
dur = fin + 0.4
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a0:.3f}', '-i', src, '-t', f'{dur:.3f}',
                '-af', f'afade=t=out:st={dur - 3.9:.3f}:d=3.5,volume={gain:.3f}', '-ar', '44100', '-b:a', '96k',
                '2026/media/recap/messages-golden-hour.mp3'], check=True)
deb = [B[sum(PAGES[:k])] for k in range(len(PAGES) + 1)]
print('gain', round(gain, 3), 'durée', round(dur, 2))
print('NMBT =', json.dumps(B))
print('NMDEB =', json.dumps(deb))
print('NMFIN =', fin)
