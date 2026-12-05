#!/bin/sh
# La bande-son : 4 chansons qui s'enchaînent sur le rythme, + les bruitages (bruitages.wav). Voir LISEZMOI.md.
#  0 → 19,6 s   Mission: Impossible (préparatifs, course en retard), doucement sous les bruitages ; s'efface pendant l'arrivée
# 19,6 → 62,4  Alex Warren « Ordinary » depuis le tout début, quand la mariée entre ; le refrain tombe pile sur le baiser (58,5 s)
# 61,2 → 81,3  Bruno Mars « Marry You » depuis le début (les cloches) : sortie de l'église, pièce montée, buffet ; sa phrase finit pile au début de la chenille
# 81,3 → 93,9  « La Chenille », lancée d'un coup sur un temps fort, pile sur « LA CHENILLE ! »
# 92,1 → 100,1 « Ordinary », le dernier refrain (la photo), qui s'éteint doucement
ffmpeg -v error -y -i m1-mission-impossible.mp3 -i m2-ordinary.mp3 -i m3-marry-you.mp3 -i m4-chenille.mp3 -i bruitages.wav -filter_complex "\
[0:a]atrim=0:19.6,asetpts=PTS-STARTPTS,afade=t=out:st=17:d=2.6,volume=0.35,adelay=0|0[a];\
[1:a]atrim=0:42.8,asetpts=PTS-STARTPTS,volume='if(lt(t,7),1,if(lt(t,10),1-(t-7)*0.15,if(lt(t,34),0.55-(t-10)*0.00625,0.4)))':eval=frame,afade=t=in:d=0.3,afade=t=out:st=41.1:d=1.7,adelay=19600|19600[b];\
[2:a]atrim=0.16:20.4,asetpts=PTS-STARTPTS,afade=t=in:d=0.8,afade=t=out:st=19.9:d=0.4,volume=0.4,adelay=61220|61220[c];\
[3:a]atrim=23.94:36.6,asetpts=PTS-STARTPTS,afade=t=in:d=0.08,afade=t=out:st=10.8:d=1.8,volume=0.45,adelay=81280|81280[d];\
[1:a]atrim=163.29:171.4,asetpts=PTS-STARTPTS,afade=t=in:d=2,afade=t=out:st=5:d=3,volume=0.3,adelay=92060|92060[e];\
[a][b][c][d][e]amix=inputs=5:normalize=0:duration=longest,aresample=44100,aformat=channel_layouts=mono[m];\
[m][4:a]amix=inputs=2:normalize=0:duration=longest,atrim=0:100.1,alimiter=limit=0.95[o]" -map "[o]" -ac 1 -ar 44100 son.wav
