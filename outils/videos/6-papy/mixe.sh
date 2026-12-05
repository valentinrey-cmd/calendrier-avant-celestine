#!/bin/sh
# La bande-son : 4 chansons qui changent avec l'histoire, + les bruitages (bruitages.wav). Voir LISEZMOI.md.
ffmpeg -v error -y -i m1-happy.mp3 -i m2-stayin-alive.mp3 -i m3-jump-around.mp3 -i m4-champions.mp3 -i bruitages.wav -filter_complex "\
[0:a]atrim=5.3:30.5,asetpts=PTS-STARTPTS,afade=t=in:d=0.4,afade=t=out:st=24.6:d=0.5,volume=0.7,adelay=0|0[a];\
[1:a]atrim=1.0:13.85,asetpts=PTS-STARTPTS,afade=t=in:d=0.2,afade=t=out:st=12.75:d=0.1,volume=0.75,adelay=25250|25250[b];\
[2:a]atrim=0.5:12.3,asetpts=PTS-STARTPTS,afade=t=in:d=0.4,afade=t=out:st=11.0:d=0.8,volume=0.6,adelay=44300|44300[c];\
[3:a]atrim=104.8:124,asetpts=PTS-STARTPTS,afade=t=in:d=0.8,afade=t=out:st=15.1:d=4,volume=0.55,adelay=56100|56100[d];\
[a][b][c][d]amix=inputs=4:normalize=0:duration=longest,aresample=44100,aformat=channel_layouts=mono[m];\
[m][4:a]amix=inputs=2:normalize=0:duration=longest,atrim=0:75.2,alimiter=limit=0.95[o]" -map "[o]" -ac 1 -ar 44100 son.wav
