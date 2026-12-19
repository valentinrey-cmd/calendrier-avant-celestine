#!/usr/bin/env python3
"""Fabrique la musique du chapitre « Nos messages » du récap : 2026/media/recap/musique-messages.mp3
(« Call Me Maybe », Carly Rae Jepsen), et écrit ses temps pour NMBT (2026/js/recap-messages.js).

Le montage, coupé sur les temps (mesurés avec librosa) :
  - l'intro aux cordes pincées (temps 0 à 8) : l'écran se déverrouille, le titre ;
  - puis, sans transition audible, le 2e pré-refrain (temps 172) → les deux refrains → le pont (« Before you came into
    my life… ») → le dernier refrain, jusqu'au temps 332 (+ 1 s) : l'écran du téléphone s'éteint juste avant la fin.
  Soit 168 temps (≈ 86 s) : pré-refrain = pages 1-2, refrain = pages 3-6, pont = pages 7-8, dernier refrain = pages 9-10.
Le volume est réglé sur celui de « Levitating » (musique.mp3), pour que les chansons du récap s'enchaînent au même niveau.
Lancer depuis la racine du dépôt :  python3 outils/recap/messages.py <call-me-maybe.mp3>   (ffmpeg, librosa, numpy)
"""
import sys, subprocess, json
import numpy as np
import librosa

src = sys.argv[1]
y, sr = librosa.load(src, sr=22050, mono=True)
_, bt = librosa.beat.beat_track(y=y, sr=sr, units='time', tightness=400)
A0, A1, B0, B1 = 0, 8, 172, 332  # les temps gardés : [A0, A1[ puis [B0, B1]
P = 0.03  # on coupe un tout petit peu avant chaque temps (l'attaque reste entière)
a0, a1, b0, b1 = bt[A0] - P, bt[A1] - P, bt[B0] - P, bt[B1] + 1.0
LA = a1 - a0

# volume : celui de Levitating
def rms(f):
    z, _ = librosa.load(f, sr=22050, mono=True, duration=150)
    return float(np.sqrt(np.mean(z**2)))
seg = np.concatenate([y[int(a0 * sr):int(a1 * sr)], y[int(b0 * sr):int(b1 * sr)]])
gain = rms('2026/media/recap/musique.mp3') / float(np.sqrt(np.mean(seg**2)))

f = (f"[0:a]atrim={a0:.4f}:{a1:.4f},asetpts=PTS-STARTPTS,afade=t=out:st={LA - 0.012:.4f}:d=0.012[a];"
     f"[0:a]atrim={b0:.4f}:{b1:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b1 - b0 - 0.3:.4f}:d=0.3[b];"
     f"[a][b]concat=n=2:v=0:a=1,volume={gain:.3f}[o]")
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex', f, '-map', '[o]', '-ar', '44100', '-b:a', '96k',
                '2026/media/recap/musique-messages.mp3'], check=True)

# les temps du montage (en secondes depuis le début du fichier) : à recopier dans NMBT
T = [bt[j] - a0 for j in range(A0, A1)] + [LA + bt[j] - b0 for j in range(B0, B1 + 1)]
print('gain', round(gain, 3), 'durée', round(LA + b1 - b0, 2))
print('NMBT =', json.dumps([round(t, 3) for t in T]))
