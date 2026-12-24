# Journal des modifications

> **Règle :** toute IA (Claude ou autre) qui modifie le site **ajoute une entrée tout en haut** de ce journal à chaque demande de Valentin : la date, ce qui a changé en français simple, le numéro de version et les fichiers touchés. Elle supprime aussi l'ancienne version de ce qui est modifié et range le code au bon endroit (voir les 3 règles d'or dans `CLAUDE.md`). Lis d'abord `CLAUDE.md`, qui contient la carte du code.

---

## 24/12/2026 — Puzzle final : l'œuf avec la pièce du milieu

- L'œuf du jour 24 (faire faire un tour complet à « la pièce du cœur ») ne marchait qu'avec une des 4 pièces du milieu de la **photo**, où qu'elle soit : Célestine tournait la pièce posée au milieu de la grille et rien ne se passait. Maintenant, ça marche aussi avec n'importe quelle pièce posée dans une des 4 cases du milieu (la grille fait 6 × 6, il n'y a pas une seule case au centre).
- Version 1798113444. Fichier : `2026/js/jeux/j24-puzzle-final.js`.

## 22/12/2026 (matin) — Récap : « Golden Hour » sans coupure, la photo de la plante

- **Musique des messages continue** : plus aucun passage rejoué ni raccord. « Golden Hour » est jouée d'un seul tenant depuis le début (refaite depuis la chanson entière envoyée par Valentin), jusqu'à la fin d'une phrase à ≈ 101 s, avec un fondu. Ce sont les pages qui se calent sur ses temps (premier échange et roue des « je t'aime » 15 s, les autres ≈ 10 s). Les autres chansons du récap (Levitating, sa chanson n°1, « Those Eyes ») n'ont aucune coupure à l'intérieur.
- **Premier échange** : entre « c'est quoi cette plante » et la réponse de Célestine, la photo de la plante arrive dans une bulle (`media/recap/plante.jpg`, recadrée depuis la photo « Mon premier message » de l'album).
- Fichier renommé `media/recap/golden-hour.mp3` (l'ancien nom ne doit plus servir : un appareil qui l'aurait gardé en cache rejouerait la version avec les coupures).
- Version 1797921565. Fichiers : `2026/js/recap-messages.js`, `2026/js/medias.js`, `2026/js/fichiers.js`, `2026/css/14-recap.css`, `2026/media/recap/golden-hour.mp3`, `2026/media/recap/plante.jpg`, `outils/recap/messages.py`, `outils/recap/video.py`, `outils/recap/LISEZMOI.md`.

## 22/12/2026 (nuit) — Récap : la roue des « je t'aime », transitions plus propres

- **Nouvelle page dans « Nos messages »** (juste après MOI ♥ TOI) : « La question qui fâche : qui aime le plus l'autre ? ». Une roue à 8 cases avec nos têtes tourne 5 tours, ralentit, s'arrête presque sur Célestine… puis passe d'un cran sur Valentin (celui qui a dit le plus de « je t'aime »). Ensuite les deux compteurs « Moi 205 / Toi 115 » et « Mais c'est toi qui l'as dit en premier 💘 · le 3 août 2025 à 23 h 19 ». Le bloc « je t'aime » de la page MOI ♥ TOI est retiré (il a sa page).
- « Golden Hour » rallongée d'un 3e passage de 4 mesures rejoué (104 s au lieu de 94) pour faire de la place à cette page, toujours calée sur les temps.
- **Transitions** : les volets « en carrés » et « en stores » (trop hachés, avec des bouts blancs qui restaient) sont retirés, remplacés par les rayures et le losange ; les titres en écho (EXPLOITS, SUSPECTS, ton titre officiel) ne laissent plus leurs contours affichés au-dessus du titre (on aurait dit un titre en double) : ils montent puis s'effacent ; les photos des suspects apparaissent sur place au lieu de tomber par-dessus le titre.
- Version 1797895572. Fichiers : `2026/js/recap.js`, `2026/js/recap-messages.js`, `2026/css/14-recap.css`, `2026/media/recap/messages-golden-hour.mp3`, `outils/recap/messages.py`, `outils/recap/LISEZMOI.md`.

## 22/12/2026 — Récap : scellé, tapissage et carte d'aura refaits ; messages plus lents

- **Ouverture refaite** : un vrai dossier de police en kraft sur un bureau sous la lampe (onglet « N° 24 », étiquette tapée à la machine, Polaroïd du bracelet avec trombone, tache de café, tampon CONFIDENTIEL), fermé par une bande de scellé blanche et rouge et un cachet de cire « C ♥ V ». Elle glisse le doigt : le cachet se fissure ; au lâcher il éclate, la bande s'envole, la couverture s'ouvre sur une lumière (`recapScelle()`, styles `.rs-…`).
- **Tapissage refait** (page des suspects) : salle de tapissage (mur gris-bleu, toise de 1 m à 2,20 m), 6 photos devant leur toise avec une pancarte noire « N°1… » ; puis la salle s'éteint, le projecteur grésille, flash d'appareil photo : la photo d'identité judiciaire de Valentin avec son ardoise « Police judiciaire · Lyon · VALENTIN », tampon COUPABLE, clin d'œil, et les menottes en dessous (plus rien ne se chevauche).
- **Carte d'aura refaite** : une vraie carte à collectionner dorée et holographique qui se retourne (dos « N°24 »), son nom et « PV 24 ♥ », sa tête dans une fenêtre où tournent ses deux couleurs, ses deux qualités les plus fortes avec leur score, le nom de l'aura, « ULTRA RARE · 024/024 » (`D.aura.ax`, emoji `e` dans `RECAPAU`).
- **Temps de jeu** : en heures (12 h 32), le chiffre est plus petit pour tenir dans l'écran et a un contour blanc (on ne le voyait plus sur le fond bleu) ; minutes sur 2 chiffres.
- **Messages plus lents** : « Golden Hour » rallongée de 20 s (deux passages de 4 mesures rejoués, raccordés sur un temps) : le chapitre dure 94 s au lieu de 74 ; les pages avec beaucoup de texte durent plus longtemps (premier échange 18 s, MOI ♥ TOI et « Ce qu'on se dit » 12,5 s, les autres ≈ 10 s), bulles espacées de 2,6 s ; les longues bulles ne se chevauchent plus. Fichier renommé `media/recap/messages-golden-hour.mp3` (l'ancien `musique-messages.mp3` est supprimé, pour qu'aucun appareil ne garde l'ancienne version en cache).
- Version 1797894733. Fichiers : `2026/js/recap.js`, `2026/js/recap-messages.js`, `2026/css/14-recap.css`, `2026/js/medias.js`, `2026/js/fichiers.js`, `2026/media/recap/messages-golden-hour.mp3`, `outils/recap/messages.py`, `outils/recap/video.py`, `outils/recap/LISEZMOI.md`.

## 21/12/2026 (soir) — Récap : les vrais premiers messages, Lupin

- Chapitre « Nos messages », page « Tout a commencé par un message » : les 4 vrais premiers messages du 1er mai 2025 (Valentin : le merci pour le retour à Écully, les plantes, le « contrôle surprise » ; Célestine : « elle ne me dit rien 🤣 ») au lieu d'une bulle générique (`NMCHAT`).
- Page « MOI ♥ TOI » : le tout premier « je t'aime » (elle, le 3 août 2025 à 23 h 19) et le compte (lui 205, elle 115) (`NMD.jtm`).
- Page « Ce qu'on se dit le plus » : 4e carte « nn » (lui 667, elle 0) (`NMD.nn`).
- Temps de jeu : « épisodes de Lupin » au lieu de « notre série » (`RECAPEQ`).
- Version 1797893087. Fichiers : `2026/js/recap-messages.js`, `2026/js/recap.js`.

## 21/12/2026 · Récap : 10 améliorations des diapositives, barre en 3 chapitres, un peu plus léger (v1797892836)
- Ouverture : un dossier « CONFIDENTIEL » fermé par une bande de scellé rouge ; elle tire dessus avec le doigt, elle se déchire en deux, le dossier s'ouvre et la musique démarre pile à ce moment-là
- Barre du haut : 3 morceaux (un par chapitre) et le nom du chapitre en cours en haut à gauche
- Les 24 jours : de vraies portes de calendrier de l'Avent qui s'ouvrent une à une sur la musique, avec derrière l'icône du mini-jeu et ★ / ✓ / ♥
- Temps de jeu : en allers-retours Écully ⇄ Trévoux, films de Noël et épisodes de notre série
- Étoiles : elles tombent du ciel et s'empilent jour par jour, puis la boutique aspire dans un sac 🛍️ celles qu'elle a dépensées
- Ticket de caisse : un mot écrit à la main en bas, « 1 × câlin illimité · OFFERT · valable à vie ♥ V. »
- Le vrai coupable : la lumière grésille, Valentin fait un clin d'œil 😉, les menottes claquent
- Son aura : une carte holographique « ULTRA RARE » avec sa tête, qui ondule et change de reflets (et suit l'inclinaison de la tablette ou le doigt)
- Sa chanson n°1 : un égaliseur autour du vinyle qui danse sur l'énergie de sa vraie chanson (aussi dans la vidéo)
- Nos messages : le premier échange rejoué bulle par bulle (prêt pour plusieurs messages, en attendant les vrais)
- Nos premières fois : chaque photo se révèle comme un Polaroïd, légende et date écrites à la main
- Plus léger sans rien changer : toutes les photos JPEG optimisées sans perte (−134 Ko) et les sons nettoyés de leurs étiquettes
- Fichiers : `2026/js/recap.js`, `2026/js/recap-messages.js`, `2026/css/14-recap.css`, photos `.jpg` de `2026/media/` et `2026/videos/`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 21/12/2026 · L'audition de Valentin revient au 22, sauf si elle l'a déjà commencée (v1797838857)
- Valentin préfère finalement garder le boss du 22 pour le 22. L'audition n'est donc avancée au 21 que si Célestine l'a déjà commencée (scène vue, combat tenté ou gagné) ; sinon la case 22 reste cadenassée jusqu'à demain, comme prévu au départ
- `bossTot()` dans `js/boss/boss.js`
- Fichiers : `2026/js/boss/boss.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · L'audition de Valentin (boss du 22) avancée au 21 décembre (v1797800455)
- Dès le lundi 21, la case 22 s'affiche (👹) : la toucher montre seulement l'audition de Valentin, avec « 🔒 Le mini-jeu de ce jour s'ouvre le 22 décembre. Mais l'audition est avancée : elle t'attend dès maintenant ! ». La case ne s'ouvre pas (pas de morceau de puzzle) et le mini-jeu « Sauve Célestine » reste pour le 22. Le 22, tout redevient normal, avec le boss déjà accessible
- `BOSSTOT` / `bossTot()` dans `js/boss/boss.js` (jour du boss → jour où il s'ouvre), utilisés par `tapDay()` et la grille (`js/calendrier.js`) et par `startBox()` (`js/jeu-du-jour.js`)
- Fichiers : `2026/js/boss/boss.js`, `2026/js/calendrier.js`, `2026/js/jeu-du-jour.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Attaques et suivi : sa vieille tablette passait pour un ordinateur (v1797797310)
- `appareil()` reconnaissait un iPad seulement par son écran tactile (`maxTouchPoints`), qui n'existe pas sur les vieux iPad (iOS 12 et avant) : sa tablette passait pour « PC », donc depuis ce matin (« seulement ses appareils Apple ») elle n'envoyait plus rien au suivi et ne prenait plus les attaques ni les cadeaux. Maintenant « iPad » dans le nom de l'appareil suffit. Les envois en attente lui arrivent à sa prochaine ouverture
- Fichiers : `2026/js/records-missions-transfert.js`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Plus d'appli qui « se ferme » en pleine partie à cause de la partie en ligne (v1797792192)
- Cause trouvée : à chaque sauvegarde (tour de roue, décoration des guirlandes…), l'appli relisait la partie en ligne ; si l'autre appareil de Célestine avait avancé (ou si l'appareil n'arrivait plus à noter où il en était), elle reprenait cette partie et **rechargeait l'appli d'un coup**, ce qui ressemble à un plantage, et pouvait recommencer
- Maintenant la partie de l'autre appareil n'est reprise qu'à l'ouverture de l'appli (dans les 20 premières secondes, pas pendant un jeu), jamais en pleine partie ; sinon elle attend la prochaine ouverture. Une même version n'est jamais reprise deux fois (notée dans l'adresse, ça marche même stockage plein). Rien n'est perdu : chaque appareil continue d'envoyer sa partie
- Fichiers : `2026/js/etat.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Suivi : ses compteurs restent visibles hors ligne, et les envois attendent son retour (v1797758859)
- En quittant l'appli (ou en la mettant de côté), sa tablette envoie tout de suite ses compteurs : le suivi garde ce qu'elle avait en partant, avec « Mis à jour il y a … (heure) » sous « Ses compteurs »
- Attaques, cadeaux et boss se lancent aussi quand elle est hors ligne : le formulaire le dit (« 📴 ça lui arrivera dès qu'elle rouvrira l'appli ») et compte les envois en attente
- Fichiers : `suivi/index.html`, `2026/js/etat.js`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Suivi : la page se met à jour toute seule (v1797758190)
- L'appli de suivi gardait l'ancienne page en mémoire (« Hors ligne · Vue il y a… · Android »). Maintenant, à l'ouverture, au retour dans l'appli et toutes les 2 min, elle regarde le numéro de version du site et se recharge sur la nouvelle page si besoin (adresse avec `v=…`, jamais depuis le cache)
- Fichiers : `suivi/index.html`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Suivi : seulement Célestine, « en ligne » ou « hors ligne · en ligne il y a … » (v1797758011)
- En haut du suivi : « Célestine · en ligne » (sur quel écran, quel jeu), « Célestine · appli en arrière-plan » ou « Célestine · hors ligne » avec « En ligne il y a 5 min / 20 min / 2 h… » et l'appareil (📱 iPad …)
- Le suivi n'affiche plus jamais un autre appareil que son iPad / iPhone, ni un appareil en jour simulé : ni en haut, ni dans les chiffres, ni dans le bilan (la partie envoyée dit maintenant de quel appareil elle vient). Les infos de l'Android de ce matin sont cachées ; ses vraies infos arrivent dès qu'elle rouvre l'appli
- Fichiers : `suivi/index.html`, `2026/js/etat.js`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Suivi : seulement la tablette (et l'iPhone) de Célestine (v1797757700)
- Le suivi affichait un téléphone Android en « mode test jour 25 » à la place de Célestine. Maintenant seuls ses appareils Apple (iPad, iPhone) envoient au suivi et reçoivent les attaques et les cadeaux : plus jamais un Android, un ordinateur, un appareil en jour simulé (mode admin) ou un appareil marqué « à Valentin ». La version de test garde son salon « t » pour tous les appareils
- Fichiers : `2026/js/etat.js`, `2026/js/pickpocket.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Récap « de notre relation » en 3 chapitres, avec diapositives de liaison ; le suivi ne montre plus que les appareils de Célestine (v1797757369)
- Le récap s'ouvre sur « Le récap de notre relation » avec son sommaire : 1 Le calendrier, 2 Nos messages, 3 Nos premières fois. Chaque chapitre a sa diapositive (« Chapitre » + grand numéro) : le 1 arrive quand la batterie de Levitating entre, avec le bracelet et le tampon CLASSÉ (à la place de l'ancienne ouverture « Commissariat… »)
- Vraies diapositives de liaison : « ✓ Fin du chapitre 1 · 24 jours d'enquête… mais notre histoire, elle, s'écrit tous les jours → Chapitre 2 · Nos messages » (7 s, sa chanson n°1 continue dessous, puis l'écran verrouillé) ; « ✓ Fin du chapitre 2 · 34 587 messages… mais certains moments ne s'écrivent pas : ils se vivent → Chapitre 3 · Nos premières fois » (« Those Eyes » se lève dessous), puis « Et pour finir… »
- Photos des premières fois un peu plus rapprochées (une tous les 8 temps au lieu de 9) pour garder la fin calée sur la chanson
- Carte finale (et image enregistrée) : « Le récap de notre relation · Célestine & Valentin », puis une partie par chapitre : les chiffres du calendrier, ceux de nos messages (messages, par jour, record en un jour, vocaux, emoji n°1, jours sans silence), et nos premières fois (15, jours ensemble)
- Suivi : nouveau bouton du mode admin « 📵 Cet appareil est à Valentin » : cet appareil n'envoie plus rien au suivi et ne prend plus les attaques ni les cadeaux (avant, ton appli Android écrasait sa partie dans le suivi et pouvait « manger » les malus). Le suivi affiche aussi l'appareil sur lequel elle joue
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `2026/js/etat.js`, `2026/js/pickpocket.js`, `2026/js/admin.js`, `suivi/index.html`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Récap : on entend enfin les bruitages (v1797751251)
- Les bruitages se jouaient bien mais étaient beaucoup trop bas : le kit libre de droits est enregistré très bas (≈ 14 dB sous la musique, puis encore baissés) et on ne les entendait pas sous la musique, surtout sur un haut-parleur de téléphone. Tous les fichiers sont remontés (pic à -2 dB, environ +9 dB) et le volume général des bruitages passe de 0,45 à 0,7 ; `outils/recap/sons.py` le fait maintenant tout seul
- Ils sont aussi décodés par un moteur hors ligne, comme la musique de l'appli Android (qui marche), au lieu du moteur de la page
- Fichiers : `2026/js/recap.js`, `2026/media/recap/sons/*.mp3`, `outils/recap/sons.py`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Récap : les bruitages reviennent (v1797724205)
- Les bruitages ne marchaient plus : ils étaient chargés strictement l'un après l'autre, et un seul fichier bloqué au décodage empêchait tous les suivants. Maintenant 3 à la fois, et un fichier qui ne se décode pas en 4 s est laissé de côté (les autres versions du même bruitage prennent le relais)
- La ligne « 🔊 Récap » du suivi dit aussi combien de bruitages sont prêts (sur 32)
- Fichiers : `2026/js/recap.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Bilan de fin d'aventure retiré (le récap le remplace) ; récap Android : musique et images partent ensemble (v1797723931)
- Le « 📊 Bilan de l'aventure » est retiré (fenêtre après l'épilogue de Pépin et carte des Trésors) : le récap « Notre année » le remplace. Supprimés : `js/enquete/bilan.js` et ses styles `.bl-…` ; la feuille de styles `css/10-arene-plan-bilan.css` devient `css/10-arene-plan.css`
- Récap dans l'appli Android : encore 3-4 s d'attente avant la musique. Le début de Levitating est plus court (12 s, deux fois plus léger), les bruitages ne se chargent qu'après la musique, et tout au début le récap attend sa musique (3,5 s au plus) : la musique et les images partent ensemble, la chanson commence au début
- Fichiers : `2026/js/recap.js`, `2026/js/medias.js`, `2026/js/fichiers.js`, `2026/js/menu-demarrer.js`, `2026/js/tresors.js`, `2026/js/enquete/bilan.js` (supprimé), `2026/css/10-arene-plan.css` (renommé), `2026/media/recap/musique-debut.mp3`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Récap Android : la musique part en moins d'une seconde (v1797723559)
- Les lecteurs audio restent vraiment muets dans le récap de l'appli Android (essai de la v précédente : plus de son, ou 20 s après) : retour au moteur son de la page sur Android
- Son retard de 4-5 s venait du décodage de Levitating en entier : il décode d'abord ses 20 premières secondes (nouveau petit fichier `media/recap/musique-debut.mp3`), la musique part tout de suite, puis il passe sans coupure sur la chanson entière ; les autres morceaux sont décodés l'un après l'autre avec une pause (récap plus fluide)
- Les musiques du récap n'ont plus leur image de pochette cachée dans le fichier (Levitating : 350 Ko de moins)
- Fichiers : `2026/js/recap.js`, `2026/js/medias.js`, `2026/js/fichiers.js`, `2026/media/recap/musique-debut.mp3` (nouveau), `2026/media/recap/musique.mp3`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Récap : musique dès la première seconde, plus de saccades au début (v1797723154)
- La musique arrivait 4-5 s en retard sur Android et le récap saccadait : c'était le moteur « décodé en mémoire » que j'avais mis pour Android. Retour aux lecteurs audio partout (ils démarrent tout de suite) ; l'autre moteur reste seulement en secours
- Plus de petite coupure de la musique quelques secondes après le début (le morceau ne change plus de fichier en pleine lecture)
- Les 32 bruitages sont chargés un par un, et la recherche du meilleur passage de sa chanson n°1 attend 2 s : le début du récap ne saccade plus
- Fichiers : `2026/js/recap.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Récap : la musique n'est plus coupée par les réglages du calendrier (v1797722391)
- Trouvé : si la musique (ou les sons) du calendrier était coupée dans les réglages, le récap démarrait muet du début à la fin (ni musique, ni bruitages). Maintenant le récap a toujours sa musique au départ ; seul son bouton 🔊 la coupe
- Musiques et bruitages du récap lus aussi depuis la copie hors-ligne de l'appli Android (`recapLit()` : XMLHttpRequest si fetch ne peut pas)
- 8 s après l'ouverture du récap, le suivi reçoit « 🔊 Récap (version, appareil) : … » avec l'état du son (moteur, son oui/non, ce qui joue), pour comprendre tout de suite si ça recommence
- Fichiers : `2026/js/recap.js`, `2026/index.html`, `2026/version.json`

## 20/12/2026 · Grande mise à jour : musique du récap sur Android, plantages de l'iPad, appli plus légère (v1797721659)
- Musique du récap muette dans l'appli Android (encore) : sur Android, la musique du récap passe maintenant par le moteur son de la page (le même que les bruitages, qui marchaient), morceaux décodés en mémoire l'un après l'autre. Partout ailleurs, si la musique devrait jouer mais que rien ne bouge pendant 5 s, le récap bascule tout seul sur ce moteur (et le suivi le dit)
- iPad qui se ferme : toutes les musiques du fichier mystère étaient chargées en mémoire à chaque lancement (≈ 150 Mo) ; maintenant chacune est lue seulement au moment de la jouer (comme sur Android). La 3D du toit est rendue à l'appareil en quittant le toit, et les objets 3D des Trésors ne restent plus en mémoire
- Le jeu du toit (≈ 340 Ko de code) n'est plus chargé au démarrage : seulement quand on monte sur le toit (nouveau fichier `js/toit.js`, liste « demande » de `js/fichiers.js`)
- Anglais et braille retirés (dictionnaire de 240 Ko) : les boutons restent et affichent un petit message rigolo
- Nouveau : si l'appli se ferme toute seule, le suivi reçoit « 💥 L'appli s'est fermée toute seule (pendant : …) » au lancement suivant, avec l'écran où c'est arrivé
- Fichiers : `2026/js/recap.js`, `2026/js/musiques-jeux.js`, `2026/js/toit.js` (nouveau), `2026/js/toit-figurines-3d.js`, `2026/js/vue-3d.js`, `2026/js/fichiers.js`, `2026/js/langue.js`, `2026/js/langue-anglais.js` (supprimé), `2026/js/parametres.js`, `2026/js/menu-demarrer.js`, `2026/js/calendrier.js`, `2026/js/enquete/bilan.js`, `2026/js/demarrage.js`, `2026/css/07-boss-final.css`, `2026/sw.js`, `outils/verifier.py`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 19/12/2026 · Récap : « 🎬 Enregistrer la vidéo » dans sa galerie (v1797699167)
- Nouveau bouton « 🎬 Enregistrer la vidéo » sur la carte finale du récap (et dans les Trésors, sous la carte du récap) : tout son récap en vidéo (≈ 5 min 40, avec les musiques, sa chanson n°1 et les bruitages), identique à ce qu'elle a vu, avec ses vrais chiffres, dans sa galerie. L'ancien bouton d'image devient « 🖼️ Enregistrer l’image »
- Comment : à la fin du récap, son appareil envoie sa partie et le passage de sa chanson n°1 ; un robot GitHub (toutes les 15 min) rejoue le récap image par image dans un navigateur, refait la bande-son et publie la vidéo sur le site (≈ 1 h après) ; tant qu'elle n'est pas prête, le bouton dit qu'elle est en fabrication. Seulement pour sa vraie partie (jeu fini, pas de date simulée) ; en version de test, n'importe quel récap (même simulé) fait aussi sa vidéo, pour essayer
- Les fenêtres passent bien au-dessus du récap même quand le menu de démarrer est ouvert
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `outils/recap/video.py` (nouveau), `.github/workflows/video-recap.yml` (nouveau), `outils/recap/LISEZMOI.md`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 19/12/2026 · Récap : « Nos messages » sur « Golden Hour », raconté comme une histoire, passages en douceur et vrais bruitages (v1797695064)
- Musique du chapitre : « Golden Hour » (JVKE), envoyée par Valentin, à la place de « Call Me Maybe » (supprimée) : le début de la chanson, du piano jusqu'au premier grand moment (≈ 74 s)
- Le chapitre raconte une histoire, une idée par page (≈ 9 s chacune, le temps de lire) : l'écran verrouillé, « Tout a commencé par un message » (jeudi 1er mai 2025 · 10:11), « Depuis… 34 587 messages », « Elle écrit / Il parle », notre jour record (9 juillet 2025), MOI ♥ TOI, « Et la nuit… », ce qu'on se dit le plus, « 54 jours d'affilée sans un seul silence… À suivre ❤️ »
- Plus jamais deux chansons en même temps, et la lumière suit la musique : sa chanson s'éteint sur l'écran verrouillé et l'écran s'assombrit avec elle ; dans le silence, seul le téléphone s'allume et vibre ; « Golden Hour » démarre au déverrouillage et les couleurs reviennent ; à la fin l'écran s'endort avec la chanson, puis « Those Eyes » rallume la nuit d'« Et pour finir… » (l'ancien « écran qui s'éteint » d'un coup est retiré)
- Bruitages de tout le récap : de vrais sons doux et discrets (libres de droits), plusieurs versions de chaque bruitage tirées au hasard, à la place des bips synthétisés (supprimés)
- Fichiers : `2026/js/recap-messages.js`, `2026/js/recap.js`, `2026/js/medias.js`, `2026/js/fichiers.js`, `2026/css/14-recap.css`, `2026/media/recap/musique-messages.mp3`, `2026/media/recap/sons/` (nouveau), `outils/recap/messages.py`, `outils/recap/sons.py` (nouveau), `outils/recap/LISEZMOI.md`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 19/12/2026 · Récap : « Nos messages » refait façon Wrapped, dans la continuité, sur « Call Me Maybe » (v1797693939)
- Le chapitre « 💬 Nos messages » n'est plus derrière un bouton de la carte finale : il s'enchaîne tout seul juste après sa chanson préférée, avant « Et pour finir… nos premières fois ».
- Changement de musique façon téléphone : sa chanson baisse quand le téléphone vibre, l'écran verrouillé s'affiche (l'heure, la date, la notification « valentin · 34 587 messages non lus 😳 », « glisse pour déverrouiller »), puis l'écran se déverrouille (la page monte par le bas) et « Call Me Maybe » démarre pile à ce moment. À la fin, clic : l'écran du téléphone s'éteint comme une vieille télé, la chanson se coupe net, puis le noir s'efface doucement sur « Et pour finir… ».
- Même DA que le récap (aplats de couleur, typographie géante, volets, compteurs qui roulent, tampons, bruitages), avec des décors à lui : bulles de conversation qui montent (certaines avec les trois points « en train d'écrire »), ondes de message vocal, clavier qui s'allume comme si on tapait, cœurs de story, pluie d'emojis, écran verrouillé ; deux nouveaux volets (une bulle qui grandit, l'écran qui monte) ; bruitages du téléphone (vibration, notification, déverrouillage, touches, clic).
- 11 pages calées sur les temps de la chanson : l'écran verrouillé ; « NOS MESSAGES » et 34 587 dans une grosse bulle (+ le tout premier message) ; qui écrit le plus (jauges) puis les vocaux (« Elle écrit. Il parle. ») ; le jour le plus bavard (feuille de calendrier, 1 505 messages : le refrain éclate ici) ; MOI ♥ TOI ; le podium des emojis ; « Désolé » et LE point d'exclamation de Valentin ; la nuit (23 h, 2 h-5 h, le dernier message du soir) ; les records ; 4 duels express en cartes qui se retournent ; le total dans un grand cœur, « Alors… call me, maybe ? 📞 ».
- Musique : « Call Me Maybe » envoyée par Valentin, montée sur les temps (l'intro aux cordes, puis le 2e pré-refrain, les refrains, le pont, le dernier refrain : 85 s), au même volume que Levitating.
- L'ancien chapitre (lecteur à part, musique synthétisée, bouton « 💬 Nos messages », styles `.nm-…`) est supprimé.
- Fichiers : `2026/js/recap-messages.js` (refait), `2026/js/recap.js`, `2026/css/14-recap.css`, `2026/js/medias.js`, `2026/js/fichiers.js` (le chapitre est chargé avant le récap), `2026/media/recap/musique-messages.mp3` (nouveau), `outils/recap/messages.py` (nouveau), `outils/recap/LISEZMOI.md`, `CLAUDE.md`, `JOURNAL.md`, `2026/index.html`, `2026/version.json`.

## 19/12/2026 · Récap sur Android : musique et photos qui ne marchaient pas après le jour 25 simulé (v1797692001)
- Le problème : dans l'appli Android, en simulant le 25 puis en lançant le récap (annonce ou Trésors), les bruitages marchaient mais ni la musique ni les photos. Avec le menu triche, tout marchait.
- La cause probable : à chaque lancement, l'appli Android chargeait **toutes** les musiques du fichier mystère en mémoire. Simuler le 25 relance l'appli, et le récap s'ouvrait pendant ce chargement : le téléphone n'avait plus assez de mémoire pour la musique et les photos du récap. Par le menu triche, l'appli était lancée depuis longtemps et le chargement était fini.
- La correction : dans l'appli Android, le lecteur ne garde plus que l'adresse de chaque musique ; la chanson est demandée à l'appli seulement au moment de la jouer, et une seule est gardée en mémoire (on peut toujours avancer et reculer dedans). Une chanson encore en chargement ne démarre pas par-dessus le récap ou une vidéo. Rien ne change sur iPhone, iPad et ordinateur.
- Diagnostic : si une musique ou une photo du récap ne se charge pas, le suivi reçoit « ⚠️ Récap : … ne marche pas » avec l'erreur et l'appareil.
- Testé en local (appli Android simulée) : plus aucune musique lue au démarrage, la chanson du jour se lance, avance à 1:00 quand on la déplace, et le récap ouvert pendant son chargement garde sa propre musique ; récap sur ordinateur inchangé.
- Fichiers : `2026/js/musiques-jeux.js` (`MDB.liens()`, `refresh()`, `go()` / `joue()`, `hold()`, `unhold()`, `stop()`, pochette), `2026/js/recap.js` (`recapDiag()`), `CLAUDE.md`, `JOURNAL.md`, `2026/index.html`, `2026/version.json`.

## 19/12/2026 · Récap : crash corrigé + nouveau chapitre « 💬 Nos messages » (v1797638725)
- Crash : le récap (et l'album, et le boss final) chargeait **toutes** les musiques de l'appareil en mémoire à chaque ouverture, ce qui pouvait faire planter une tablette ou un téléphone chargé. Maintenant on lit seulement la chanson dont on a besoin (`MDB.one()`) et on demande seulement la liste des numéros (`MDB.keys()`).
- Nouveau : depuis la carte finale du récap, le bouton « 💬 Nos messages » ouvre un chapitre de 16 pages sur notre conversation Instagram (34 587 messages, qui écrit le plus, premier message, jour le plus bavard, heure des confidences, mots et emojis préférés, excuses, ponctuation, vocaux, noctambules, rire, MAJUSCULES, dernier mot, records). Animations (compteurs, barres, mots qui sautent, cartes) et musique dédiée synthétisée dans le navigateur (aucun fichier, aucun message gardé).
- Fichiers : `2026/js/recap-messages.js` (nouveau), `2026/js/recap.js`, `2026/js/musiques-jeux.js` (`MDB.one`, `MDB.keys`), `2026/js/album.js`, `2026/js/boss/boss-final.js`, `2026/css/14-recap.css`, `2026/js/fichiers.js`, `CLAUDE.md`, `JOURNAL.md`, `2026/index.html`, `2026/version.json`.

## 18/12/2026 · Récap : plus de petits bruits aigus quand ça scintille (v1797600634)
- Le bruitage des éclats (cœurs et paillettes, dont celui du cœur en photos) faisait plein de petits « ding » très aigus : il est remplacé par un souffle doux et un accord grave qui monte puis s'éteint.
- Fichiers : `2026/js/recap.js`, `JOURNAL.md`, `2026/index.html`, `2026/version.json`.

## 18/12/2026 · Récap : le cœur en photos arrive autrement, sans bruit + « le dessin devient réel » (v1797600052)
- Le cœur en photos : les photos ne volent plus de partout ; elles se retournent une à une comme des cartes (avec un petit éclat de lumière) et remplissent le cœur depuis sa pointe jusqu'en haut. Le bruitage à chaque photo est supprimé (il était trop fort).
- Nouveau « le dessin devient réel » pendant « Et pour finir… » : notre selfie de Tenerife face à la mer se dessine au trait, se colorie, puis devient la vraie photo ; puis « voici toutes nos premières fois ❤️ ».
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `2026/js/medias.js`, `2026/js/fichiers.js`, `2026/media/recap/dessin-trait.jpg`, `dessin-couleur.jpg`, `dessin-photo.jpg` (nouveaux), `outils/recap/dessin.py` + `outils/recap/dessin/photo.jpg` (nouveaux), `outils/recap/LISEZMOI.md`, `CLAUDE.md`, `JOURNAL.md`, `2026/index.html`, `2026/version.json`.

## 18/12/2026 · Récap : nos photos forment un cœur avant « Je t'aime » (v1797599098)
- À la fin du dernier chiffre (le temps passé ensemble), les chiffres s'effacent, la photo de Tenerife s'assombrit, et les 42 photos envoyées par Valentin arrivent une à une de partout pour former un grand cœur ; le cœur bat, puis « Je t'aime, mon cœur ❤️ » apparaît en dessous avec des cœurs.
- Les photos sont recadrées autour des visages et réunies dans une seule petite image (~160 Ko) ; doublons retirés (miroir de la salle de bain envoyé deux fois, capture de l'écran verrouillé, fond d'écran en cœur).
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `2026/js/medias.js`, `2026/js/fichiers.js`, `2026/media/recap/mosaique.jpg` (nouveau), `outils/recap/mosaique.py` + `outils/recap/mosaique/` (nouveaux), `outils/recap/LISEZMOI.md`, `CLAUDE.md`, `JOURNAL.md`, `2026/index.html`, `2026/version.json`.

## 18/12/2026 · Récap : « Ton aura de l'année » et « Devine ta chanson n°1 » (v1797598370)
- Deux nouvelles pages dans le récap, juste avant sa chanson préférée (18 pages au lieu de 16) :
  - **Ton aura de l'année** : une boule de deux couleurs qui tourne, nées de ses deux qualités les plus fortes du profil (ex. « Corail mystique, née de ta persévérance et de ton sens de l'observation »). L'aura est aussi en pastille sur la carte finale.
  - **Devine ta chanson n°1** : 3 pochettes à toucher (sa n°1 + 2 autres). Bonne réponse = 🎯 + confettis ; mauvaise = la pochette tremble en rouge ; sans réponse, la bonne est révélée toute seule. Sa chanson préférée démarre pile au moment de la réponse. Le résultat arrive dans le suivi.
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `CLAUDE.md`, `JOURNAL.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-18 · Plus de fenêtre par-dessus le récap (version 1797580356)
- L'annonce « 🎁 Un colis est arrivé au commissariat ! » pouvait s'afficher devant le récap et cacher tout. Maintenant, pendant le récap (et pendant une vidéo en plein écran), aucune annonce d'événement, scène, gag ni attaque du pickpocket ne s'ouvre : elles attendent la fin. Une fenêtre déjà ouverte se ferme quand le récap commence.
- Fichiers : `2026/js/recap.js`, `2026/js/evenements.js` (`evLibre()`), `2026/js/cinematiques.js` (`storyBusy()`), `2026/js/pickpocket.js`.

## 2026-12-18 · Récap : partie simulée pour le tester, photos un peu plus rapides (version 1797578897)
- Menu triche : nouveau bouton « 🎬 Voir le récap avec une partie complète simulée » : le récap d'une partie entière inventée (24 jours, tous les boss, des heures de jeu, des secrets, des bons…), avec une chanson préférée au hasard parmi celles de l'appareil. La vraie partie n'est pas touchée (rien n'est enregistré ni envoyé au suivi).
- Les photos des premières fois passent un peu plus vite (une toutes les 4,6 s au lieu de 5,1). Le dernier chiffre commence au passage calme de « Those Eyes », « Je t'aime, mon cœur » arrive plus tard sur cette page, et la carte finale tombe toujours sur le grand refrain.
- Fichiers : `2026/js/recap.js`, `2026/js/admin.js`, `CLAUDE.md`.

## 2026-12-18 · Grosse mise à jour de fond : appli plus légère et plus fluide (version 1797577668)
Rien ne change dans ce que Célestine voit (mêmes contenus), tout est allégé :
- **Stockage de l'appareil** (la place où l'iPhone n'arrivait plus à écrire) : la photo choisie pour le puzzle était gardée en très grand (1200 × 1800, qualité 0,92) ; elle est maintenant gardée en 1000 × 1500, qualité 0,82, environ 2 fois plus léger ; une photo déjà choisie est réenregistrée automatiquement au démarrage (`imgAllege()`).
- **Démarrage plus rapide** : le dictionnaire anglais (240 Ko, presque 10 % de tout le code) n'est plus chargé quand la partie est en français ; s'il est chargé, ses mots ne sont triés qu'au premier besoin. La date du jour, demandée des dizaines de fois par seconde, ne recrée plus un outil de date à chaque fois.
- **Moins de travail en continu** : le petit réglage d'orientation, relancé toutes les 0,7 s, ne réécrit plus la page quand rien n'a changé (ça forçait le navigateur à tout recalculer). Le minuteur des soldes, qui tournait toutes les secondes depuis le 8 décembre, est supprimé.
- **Code mort supprimé** : tout le code des soldes de Noël (finies le 10 décembre) : boutique, pastille de l'onglet, styles, traductions, cases 8-10 du calendrier triche. Les bons achetés pendant les soldes restent.
- **Mises à jour plus légères** : le mode hors-ligne ne télécharge plus les grosses musiques (récap, radio de Pépin, 5 Mo) à chaque mise à jour ; elles sont gardées la première fois qu'on les écoute. Musiques du récap réencodées en 96 kb/s (-1,2 Mo, même calage).
- **Toit (fichier mystère) plus fluide** : les 12 objets 3D du toit ont des textures 512 px au lieu de 1024 (4 fois moins de mémoire graphique chacun, environ 50 Mo de moins quand le toit est ouvert, ce qui fait souvent ramer ou planter Safari) ; les figurines de Célestine et Valentin gardent leur qualité.
- Testé : tous les onglets avec sa vraie partie en français et en anglais, la boutique, l'allègement de la photo, la partie partagée entre deux appareils.
- Fichiers : `2026/js/etat.js`, `fichiers.js`, `langue.js`, `langue-anglais.js`, `puzzle.js`, `demarrage.js`, `boutique.js`, `interface.js`, `evenements.js`, `jeux/j22-sauve-celestine-moteur.js`, `2026/css/01-base.css`, `02-mini-jeux.css`, `2026/index.html`, `2026/sw.js`, `2026/3d/toit-*.glb` (12 objets), `2026/media/recap/musique*.mp3`, `outils/recap/fabrique.py`, `CLAUDE.md`.

## 2026-12-18 · Partie partagée iPhone ↔ tablette : elle marche même si le stockage de l'iPhone est plein (version 1797576931)
- Si l'appareil n'arrive plus à écrire sa sauvegarde (stockage plein), la partie est gardée dans une réserve de la session (`sessionStorage`, clé `avent_secours_<clé de sauvegarde>`), lue au rechargement, et elle part quand même en ligne. Une partie reprise depuis l'autre appareil passe aussi par cette réserve : la progression suit dans les deux sens.
- Le garde-fou n'est plus « 3 minutes » (il pouvait empêcher la tablette de reprendre la partie si on changeait vite d'appareil) : il bloque seulement la reprise de la même version en ligne deux fois de suite, ce qui serait une boucle.
- Testé en local avec deux appareils simulés (un iPhone au stockage plein et une tablette) : les points gagnés sur l'un se retrouvent sur l'autre à chaque ouverture, sans boucle. Alerte au suivi avec la place prise par chaque donnée, pour trouver ce qui remplit l'iPhone.
- Fichiers : `2026/js/etat.js`.

## 2026-12-18 · Correctif : la vraie cause de la boucle (version 1797576205)
- Cause trouvée (reproduite en local) : sur l'iPhone, l'appli n'arrive plus à écrire certaines petites infos dans le stockage de l'appareil (probablement plein). Elle oubliait donc qu'elle venait elle-même d'envoyer sa partie en ligne, croyait qu'un autre appareil avait joué, la « reprenait » et se rechargeait, à chaque lancement.
- Maintenant, cette info est aussi gardée en mémoire pendant la session : plus aucune reprise de sa propre partie, plus de rechargement (testé avec un stockage plein simulé). Le garde-fou de 3 minutes reste, et le suivi reçoit une seule alerte avec la place prise par chaque donnée sur l'appareil.
- Fichiers : `2026/js/etat.js`.

## 2026-12-18 · Correctif urgent : l'appli se rechargeait en boucle (version 1797575726)
- Sur l'iPhone de Célestine, la partie en ligne était « reprise » à chaque lancement, l'appli se rechargeait et revenait à l'écran titre (on aurait dit qu'elle se refermait). Le suivi montrait « Partie reprise depuis un autre appareil · iPhone » en boucle juste après l'annonce du colis.
- Garde-fou : jamais deux reprises de la partie en ligne en moins de 3 minutes (sinon c'est la partie de l'appareil qui fait foi et elle repart en ligne). La partie reprise est relue avant de recharger : si elle n'a pas pu être écrite sur l'appareil, pas de rechargement. Messages de diagnostic envoyés au suivi (heures des versions, stockage plein).
- Fichiers : `2026/js/etat.js`.

## 2026-12-18 · Récap : « Those Eyes » remplace « Yellow » pour la fin (version 1797549325)
- La musique de la fin du récap est maintenant « Those Eyes » (New West), envoyée par Valentin (les 2 premières minutes). Elle commence tout doucement par sa guitare pendant « Et pour finir… voici toutes nos premières fois ».
- Calage sur la chanson (117,5 battements par minute, passages mesurés) : les 15 photos défilent du moment où la voix entre (8 s) jusqu'à la fin du 1er refrain, une toutes les 5 secondes environ (encore un peu plus lent) ; le dernier chiffre et « Je t'aime, mon cœur » tombent sur le passage calme ; la carte finale arrive quand le grand refrain explose, puis la chanson s'éteint en douceur.
- « Yellow » est retirée du projet (remplacée dans `musique-calme.mp3`).
- Fichiers : `2026/media/recap/musique-calme.mp3`, `2026/js/recap.js` (`RECAPBY`, `RECAPCALME`, `RECAPPHB`, `RECAPT`, `RECAPFIN`), `2026/js/medias.js`, `outils/recap/fabrique.py`, `outils/recap/LISEZMOI.md`, `CLAUDE.md`.

## 2026-12-18 · Récap : 24 jours plus lents, interlude « Et pour finir… », photos plus douces (version 1797548514)
- La page « 24 jours. 24 défis. » dure presque deux fois plus longtemps (environ 12 s au lieu de 7) : les cases arrivent plus lentement, puis le nombre de défis réussis du premier coup et le jour le plus coriace. Pour ça, la page du titre est un peu plus courte et le temps de jeu commence une mesure plus tard (sa révélation tombe toujours sur le refrain).
- Nouvelle page entre sa chanson préférée et les photos : sur un ciel étoilé, « Et pour finir… voici toutes nos premières fois ❤️ ». Pendant cette page, sa chanson s'éteint doucement (3 s) et Yellow commence tout doucement depuis son tout début (plus d'effet « disque qui s'arrête »).
- Les photos passent plus lentement : une toutes les 4 secondes environ (au lieu de 2,8).
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `CLAUDE.md`.

## 2026-12-17 · Récap : toutes nos premières fois (version 1797547780)
- La page des photos s'appelle maintenant « Toutes nos premières fois… » et passe 15 photos, une par mesure de Yellow, dans l'ordre : la première fois qu'on s'est vus, mon premier message, notre premier date, premier double date, premier voyage ensemble (Paris), **premier appartement**, premier gala, premier Halloween, **premier escape game**, **premier Nouvel An**, **son premier anniversaire fêté ensemble**, **premier voyage en voiture**, première Saint-Valentin, première cousinade, **premier grand voyage (Tenerife)**. Les 5 nouvelles photos (envoyées par Valentin) sont recadrées en carré et ne sont pas ajoutées à l'album.
- Yellow commence toujours sur son riff ; le dernier chiffre (« Je t'aime, mon cœur ») et la carte finale se placent tout seuls après la dernière photo.
- Fichiers : `2026/js/recap.js` (`RECAPPH`, `RECAPCALME`, `RECAPT`), `2026/js/medias.js` (`RECAP.premieres`), `2026/js/fichiers.js`, `2026/media/recap/premieres/` (5 photos), `outils/recap/LISEZMOI.md`, `CLAUDE.md`.

## 2026-12-17 · Récap plus punchy, bruitages plus forts, « Je t'aime, mon cœur » (version 1797547045)
- Plus rapide : les pages sont réordonnées et raccourcies (titre, les 24 jours, temps de jeu, étoiles, ticket de caisse, jeu préféré, exploits, suspects, trouvailles, profil, sa chanson, photos, dernier chiffre, carte finale) et toutes les animations arrivent plus tôt, sur les temps de la musique.
- Bruitages bien plus forts (volume général ×2,4 et chaque son remonté).
- Bugs : changer de page pendant un volet ne fait plus de saut ni de flash (l'image du moment est figée et le nouveau volet part de là). Le récap entier a été filmé image par image : aucun clignotement trouvé.
- Musique : Levitating se coupe d'un coup avec un scratch de DJ et sa chanson préférée tombe direct sur son refrain ; à la fin de sa chanson, effet « disque qui s'arrête » (elle ralentit et descend), puis Yellow commence seule, proprement, sur les photos (plus de chansons qui se mélangent).
- Photos : seulement nos « premières fois » (la première fois qu'on s'est vus, mon premier message, notre premier vrai date, premier double date, premier voyage, premier gala, premier Halloween, première Saint-Valentin, première cousinade). Yellow se cale tout seul sur leur nombre.
- Tout à la fin, après la date et « Prochain épisode : 2027 » : « Je t'aime, mon cœur ❤️ » écrit à la main, avec des cœurs.
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `CLAUDE.md`.

## 2026-12-17 · Menu triche : la surprise du 25 dans le calendrier des événements (version 1797545227)
- Dans le menu triche → « 🎉 Événements spéciaux », une nouvelle case **25 📼 « Le récap Notre année (la surprise du 25) »** : touchée, l'appli redémarre comme le 25, l'annonce « 🎁 La surprise est arrivée ! » s'affiche (même sans avoir fini le jeu), puis le récap est dans les Trésors. « ↩️ Revenir à la date réelle » remet tout comme avant.
- Fichiers : `2026/js/evenements.js` (`EVCAL`, `evForce()`), `2026/js/recap.js` (`recapDispo()`), `2026/js/menu-demarrer.js` (`storyCheck()`), `CLAUDE.md`.

## 2026-12-17 · Le récap devient la surprise du 25 décembre (version 1797544981)
- Après le générique, l'épilogue de Pépin est réécrit : il conclut l'enquête (« le coupable, c'était Valentin depuis le début »), espère qu'elle lui a plu, parle d'une nouvelle édition l'année prochaine, puis annonce : « reviens demain, une surprise t'attend » (ou « tout de suite » si elle termine le jeu le 25 ou après).
- Le récap n'apparaît plus juste après le générique : il est disponible à partir du 25 décembre. Ce jour-là, à l'ouverture du calendrier, une fenêtre « 🎁 La surprise est arrivée ! » le propose (une seule fois), puis il reste à revoir dans les Trésors. Valentin peut toujours le voir à tout moment par le mode admin ; la version de test l'a tout de suite.
- Fichiers : `2026/js/histoire.js` (épilogue), `2026/js/recap.js` (`recapDispo()`, annonce, carte), `2026/js/menu-demarrer.js` (annonce du 25 dans `storyCheck()`), `2026/js/boss/boss-final.js` (plus d'invitation après le générique), `CLAUDE.md`.

## 2026-12-17 · Récap : bruitages, fondus enchaînés, photos plus douces (version 1797544840)
- Bruitages sur toutes les animations, calés sur le moment où elles arrivent et discrets sous la musique : souffle des volets, « boum » des blocs qui s'écrasent, tampons qui claquent, petits « pop » des bulles, glissés, tic des 24 cases, compteurs qui défilent, imprimante du ticket de caisse, roulement de tambour pendant le suspense puis cymbale à la révélation, paillettes des éclats, vinyle de la chanson préférée, photos qui se posent. Fabriqués par le moteur son de la page (aucun fichier à charger).
- Fondus enchaînés entre les musiques : sa chanson préférée monte doucement pendant que Levitating s'éteint, puis Yellow arrive en douceur pendant que sa chanson s'éteint (deux pistes qui se relaient, au lieu d'une coupure).
- Photos : 12 photos au lieu de 5, dans l'ordre de notre histoire (la première soirée, le premier message, le bar, le premier date… jusqu'à nos 1 an), une par mesure (environ 2,8 s chacune au lieu d'un défilé rapide), avec leur légende et leur date ; chacune se pose doucement, la précédente glisse derrière en s'assombrissant ; décor chaud de lumières floues (« Et surtout… nous »). Yellow commence maintenant à son intro à la guitare (douce), et « Look at the stars… » tombe toujours sur le dernier chiffre.
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `2026/media/recap/musique-calme.mp3`, `outils/recap/fabrique.py`, `outils/recap/LISEZMOI.md`, `CLAUDE.md`.

## 2026-12-17 · Récap : bande-son en 3 chansons (Levitating, sa chanson préférée, Yellow) et nouvelle fin (version 1797543354)
- La bande-son du récap est maintenant en trois morceaux qui s'enchaînent : « Levitating » pour toutes les pages de chiffres (même calage qu'avant), puis **sa vraie chanson préférée** (sa plus écoutée du calendrier, lue dans ses musiques sur l'appareil) pile sur la page « Ta bande-son », à partir de son passage le plus fort (cherché tout seul dans le fichier), puis « Yellow » (Coldplay, envoyée par Valentin) pour la fin : le riff sur les photos, « Look at the stars… » pile sur la photo de Tenerife sous les étoiles, la carte finale jusqu'à la fin du premier refrain. Si sa chanson préférée n'est pas sur l'appareil, Levitating continue.
- Le profil de détective passe avant la musique ; la page musique affiche « En écoute : ta chanson n°1 » pendant qu'elle passe.
- Le mot de la fin est supprimé (il faisait doublon avec les remerciements du générique) : à la place, « Et un dernier chiffre… » : les jours passés ensemble depuis le 3 juin 2025 (la date gravée sur le bracelet), puis les heures, les minutes et les secondes qui tournent en direct, et « Prochain épisode : 2027 ».
- Levitating est coupée à 2:42 (la suite ne sert plus) ; Yellow est gardée de 0:20 à 1:51.
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `2026/js/contenu.js` (texte du mot retiré), `2026/js/medias.js`, `2026/js/fichiers.js`, `2026/media/recap/musique.mp3`, `2026/media/recap/musique-calme.mp3` (nouveau), `outils/recap/fabrique.py`, `outils/recap/LISEZMOI.md`, `CLAUDE.md`.

## 2026-12-17 · Récap sur « Levitating », mot de la fin plus drôle, générique sans statistiques (version 1797541776)
- Nouvelle musique du récap : « Levitating » (Dua Lipa, envoyée par Valentin), en entier (3 min 22), à la place de « I Feel It Coming » (supprimée).
- Tout le récap est recalé sur la structure de la chanson, mesurée temps par temps : le tampon « CLASSÉ » tombe quand la batterie entre (9,85 s), « Au total, tu as passé ? » pendant la montée puis le temps de jeu explose sur le refrain, « Ton jeu préféré… » + 🥁 pendant la cassure puis révélation quand la musique repart, les étoiles sur le 2e refrain, un suspect par mesure (tampon « AVOUÉ » sur le 3e temps), le coupable sur la fin du refrain, les photos sur la cassure, le mot sur le dernier refrain, la carte finale jusqu'à la fin. Chaque animation est placée sur un vrai temps de la chanson (et plus sur un tempo moyen), et le volet de chaque page part un peu avant pour que la page arrive pile sur la mesure. Vérifié en mesurant : moins de 0,2 s d'écart.
- Mot de la fin réécrit, plus drôle et moins « cucu » (« Rapport final : le coupable, c’était moi… »).
- Générique de fin : les statistiques du début (temps de jeu, défis, œufs, boss, étoiles, succès) sont retirées, puisqu'elles sont dans le récap (code, style `p.vc-s`, traductions et `tjTexte()` supprimés).
- Fichiers : `2026/media/recap/musique.mp3`, `2026/js/recap.js`, `2026/css/14-recap.css`, `2026/js/contenu.js`, `2026/js/boss/boss-final.js`, `2026/js/succes.js`, `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`, `outils/recap/fabrique.py`, `outils/recap/LISEZMOI.md`, `CLAUDE.md`.

## 2026-12-17 · Le récap « Notre année » refait façon Wrapped (version 1797540266)
- Valentin trouvait le récap trop plat : tout le visuel est refait, en gardant la musique, le calage sur les mesures et les chiffres.
- Chaque page a son propre décor géométrique animé qui pulse sur la musique (anneaux, rayons, soleil, grille de points, blobs, rayures, confettis d'étoiles, losanges, toise de police avec projecteurs, ciel étoilé avec étoiles filantes, égaliseur, vagues, pois, fleurs), dans des couleurs franches (rose, jaune, bleu électrique, vert sapin, citron vert…).
- Nouvelles transitions : un volet en deux couleurs fait entrer chaque page (cercle qui part de l'endroit touché, rayures, pastilles, stores, losange, balayage).
- Nouvelle typographie : titres géants (police Unbounded), mots doux en italique élégante (Instrument Serif), mots qui montent derrière un cache, titres en écho, chiffres qui roulent comme un compteur, bandeaux qui défilent, formes qui tournent, éléments qui battent la mesure, écran qui tremble quand un tampon tombe.
- Pages repensées : temps de jeu dans une grosse fleur, « Ton jeu préféré… » puis le top 5, exploits en bandes colorées, colonnes d'étoiles qui dansent, vrai ticket de caisse qui s'imprime, suspects sur la toise de police puis « Et le vrai coupable… » en gros plan, trouvailles en bulles, pochette + vinyle qui sort, carte finale façon Wrapped.
- L'image à garder et la carte des Trésors suivent le nouveau style. Vérifié en images sur téléphone et iPad (portrait et paysage), gestes testés, 60 images/s.
- Fichiers : `2026/js/recap.js`, `2026/css/14-recap.css`, `2026/media/polices/recap-titres-unbounded.woff2` et `recap-italique-instrument.woff2` (nouveaux, licence libre OFL), `2026/js/fichiers.js`, `CLAUDE.md`.

## 2026-12-17 · Le récap « Notre année » (version 1797537150)
- Nouveau : une rétrospective en musique de l'aventure de Célestine, façon « récap de l'année », sur « I Feel It Coming » (The Weeknd ft. Daft Punk, envoyée par Valentin, montée à 3 min 07 avec un raccord inaudible sur le refrain).
- 15 pages qui défilent toutes seules, chacune commence sur une mesure de la chanson : ouverture (le vrai bracelet 3D + tampon « CLASSÉ »), titre « Ton année d'enquêtrice », temps de jeu (cadran), les 24 jours (grille), jeux préférés (barres), exploits (la plus acharnée, sans faute, l'éclair), étoiles (colonnes dorées), boutique (bons en tickets), suspects (tampons « AVOUÉ », Valentin coupable), trouvailles (constellation), sa chanson la plus écoutée (vinyle), profil de détective (radar + titre officiel), 5 photos de l'album en polaroïds (une par mesure), le mot de Valentin écrit à la main sur la photo de Tenerife sous les étoiles (filigrane retiré), carte finale « Commissaire Célestine » à enregistrer en image dans Photos.
- Fond animé qui change de couleur à chaque page et pulse sur les temps, paillettes, éclats, flash de lumière à chaque page.
- Toucher à droite / à gauche pour avancer / reculer, appui long = pause, bouton son, ✕ ; la musique du jeu se tait puis revient.
- Débloqué après le boss final : invitation après le générique, carte « 📼 Notre année » dans les Trésors, et triche « 📼 Voir le récap » dans le mode admin pour Valentin.
- Ne fait que lire la partie (nouveau champ S.recapVu : vu en entier). Le mot de la fin est dans CONTENU.recapMot (js/contenu.js), à changer si Valentin veut.
- Vérifié en image sur téléphone, iPad portrait et paysage, avec la vraie partie de Célestine (lecture seule) et une partie terminée.
- Fichiers : 2026/js/recap.js (nouveau), 2026/css/14-recap.css (nouveau), 2026/media/recap/ (musique.mp3, bracelet.webp, mot.jpg), outils/recap/ (photo.html, fabrique.py, LISEZMOI.md), 2026/js/fichiers.js, 2026/js/medias.js, 2026/js/contenu.js, 2026/js/tresors.js, 2026/js/admin.js, 2026/js/boss/boss-final.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-17 · La partie qui suit d'un appareil à l'autre : réparée (version 1797512980)
- Le problème (vu dans le suivi) : le 16 au soir, l'iPhone a été relié à l'iPad, mais le 17 la case 17 a été ouverte à 12 h 32 sur un appareil puis rouverte à 13 h 37 sur l'autre, et les guirlandes du 16 au soir avaient disparu. Cause : le compteur de temps de jeu (ajouté le 15) modifie la partie toutes les 10 s ; un appareil resté ouvert se croyait donc toujours « le plus récent », ne reprenait pas la partie de l'autre et renvoyait la sienne par-dessus.
- La correction :
  - le temps de jeu ne compte plus comme une modification ;
  - chaque appareil retient la version qu'il a échangée en dernier avec le serveur (sa « base ») : si la partie en ligne a changé depuis, c'est que l'autre appareil a joué → il la reprend ; si les deux ont joué chacun de leur côté (par exemple sans Internet), la plus avancée gagne ; on ne dépend plus de l'heure des appareils ;
  - avant d'envoyer sa partie, un appareil relit celle en ligne : il n'écrase jamais celle de l'autre ;
  - un envoi n'est compté qu'une fois vraiment reçu par le serveur ;
  - en reprenant la partie de l'autre appareil, les guirlandes de Noël allumées sur celui-ci sont gardées ;
  - le code de 6 lettres tapé par erreur dans « 📥 Coller un code » (17 fois le 16 au soir) relie quand même les appareils ;
  - le suivi indique le type d'appareil sur « Partie reprise depuis un autre appareil ».
- Pour Célestine : rien à refaire, ses appareils restent reliés. À la première ouverture avec cette version, l'appareil en retard reprend la partie la plus avancée (17 cases).
- Testé en local avec deux appareils simulés et un faux serveur (rien envoyé au vrai) : appareil resté ouvert, appareil rouvert, sans Internet de chaque côté, code tapé au mauvais endroit, première ouverture après la mise à jour.
- Fichiers : 2026/js/etat.js, 2026/js/records-missions-transfert.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-16 · Réveillon du 24 : la barbe de Valentin sur mesure, et un graphisme propre partout (version 1797445557)
- La fausse barbe de Valentin au boss final est refaite. Avant, elle était posée à côté de la photo et apparaissait en dessous ou sur le côté. Maintenant :
  - elle est dessinée sur mesure à partir des mesures de sa photo (contour du visage, nez, coins de la bouche, lèvre, menton) : la moustache sous le nez, le sourire visible entre la moustache et la barbe, la barbe qui suit la mâchoire ;
  - elle est recollée sur la photo à chaque image : elle suit le rebond, le clignotement quand il est touché et les couleurs de chaque partie, sur iPad comme sur téléphone (le combat est agrandi en entier sur tablette : c'était la cause du décalage) ;
  - style dessin comme le bonnet : bord festonné, ombre douce, mèches ondulées, tenue par deux élastiques sous le bonnet ;
  - au 1er coup, l'élastique droit lâche ; à chaque coup elle pivote un peu plus autour de l'élastique gauche, avec un ressort ; au 5e coup (ou quand Valentin est vaincu), elle tombe en tournoyant.
- Barre du bas : plus de rubans dorés par-dessus les icônes et les textes. Une guirlande lumineuse court le long du bord ; l'onglet ouvert devient un paquet cadeau rouge avec un nœud doré dessiné au-dessus.
- Compteurs (œufs, étoiles) : vraies boules de Noël brillantes, avec leur attache dorée et un reflet.
- Compte à rebours « Noël dans… » : sous le titre du calendrier (il ne chevauche plus le titre).
- Gui : il pend à gauche du titre sans le toucher, plus petit sur téléphone.
- Papier cadeau des fenêtres : un seul ruban doré en croix, un nœud doré dessiné, une étiquette « Déchire le papier ! » en haut de la fenêtre (elle était hors de l'écran sur les longues fenêtres), papier rouge à flocons discrets.
- Pépin : son bonnet ne s'affichait pas (corrigé), il est bien sur sa tête.
- Le chat : son bonnet est posé sur sa tête (il flottait au-dessus).
- Minuit : vrai feu d'artifice (fusées qui montent, étincelles lumineuses qui scintillent, éclats en forme de cœur, bouquet final), plus de traînées grises, et la silhouette de Lyon (Fourvière, tour métallique) en bas.
- Fichiers : 2026/js/evenements-noel.js, 2026/css/12-gags.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-16 · Plus de jour au hasard où Gérald remplace Pépin (version 1797406846)
- Retiré le gag « Pépin en arrêt maladie » : un jour tiré au hasard (entre le 7 et le 16), un certificat médical s'affichait et Gérald remplaçait Pépin dans les scènes en bafouillant. Il ne reste que les événements datés (Gérald à la boutique le 17, quand Valentin est en vacances, ne change pas).
- Retirés avec lui : son certificat, ses styles, le nom « Gérald 🤧 », les répliques bafouillées, le chapeau de lutin de Gérald du réveillon (il ne servait que dans ces scènes) et leurs traductions.
- Fichiers : 2026/js/gags.js, 2026/js/cinematiques.js, 2026/js/evenements-noel.js, 2026/js/langue-anglais.js, 2026/css/12-gags.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-16 · Le réveillon du 24 : le calendrier met sa tenue de fête (version 1797376526)
- Nouvel événement le jeudi 24 décembre (idées cochées par Valentin), tout s'ajoute aux décos existantes (Tenerife, plante, chaussettes, Mario, guirlandes… restent) :
  - une scène d'ouverture « Le réveillon au commissariat » : Pépin en pull de Noël annonce la tenue de fête ;
  - des bonnets de Noël bien posés sur toutes les têtes (suspects, Valentin, Valérie…) et des bois de renne pour Célestine, partout où elles apparaissent ;
  - Pépin en pull moche qui clignote, avec un bonnet (Gérald : chapeau de lutin) ;
  - au boss final, Valentin en Père Noël raté : une fausse barbe en coton qui se décolle à chaque coup et tombe au 5e ;
  - du gui au-dessus du titre : bisou « smack » et pluie de cœurs ;
  - le chat en bonnet ; le pickpocket déguisé en lutin, qui ne vole que des chocolats de l'Avent ce jour-là ;
  - les onglets du bas en paquets cadeaux (le nœud saute quand on touche) ; les compteurs en boules de Noël qui se balancent ;
  - des grelots de traîneau sur la musique du calendrier ;
  - la première fois de chaque fenêtre, un papier cadeau à déchirer ;
  - toucher Pépin dans une scène le fait chanter (faux) « Vive le vent » ;
  - un compte à rebours « Noël dans hh:mm:ss » sous la barre du haut, puis à minuit pile un feu d'artifice « Joyeux Noël Célestine ».
- Pour tester : menu triche → Événements spéciaux → 24, puis « 🎆 Tester minuit ».
- Fichiers : 2026/js/evenements-noel.js (nouveau), 2026/media/noel/ (10 têtes), outils/noel/ (fabrique des têtes), 2026/js/evenements.js, 2026/js/histoire.js, 2026/js/menu-demarrer.js, 2026/js/cinematiques.js, 2026/js/boss/boss-final.js, 2026/js/musique.js, 2026/js/pickpocket.js, 2026/js/gags.js, 2026/js/fichiers.js, 2026/css/12-gags.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Succès : plus aucun succès impossible (version 1797374995)
- Vérification de tous les succès, un par un (ce qui les déclenche existe-t-il encore ?). Deux étaient impossibles :
  - « L'élève dépasse le maître » (bats un record de Valentin) : aucun record de Valentin n'est enregistré dans le jeu, donc impossible à battre. Succès retiré (avec sa récompense de 3 💎 et sa traduction).
  - « Sauce fromagère » (sers 6 tacos parfaits à Edgar) : il attendait une victoire contre un boss du jour 11, alors qu'Edgar est le boss du jour 10. Corrigé : il se débloque en battant Edgar, et tout seul si elle l'a déjà battu.
- Tous les autres succès ont bien quelque chose qui les déclenche.
- Fichiers : 2026/js/succes.js, 2026/js/records-missions-transfert.js, 2026/js/langue-anglais.js, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Boutique de Gérald : prix choisis par Valentin, définitifs (version 1797372655)
- Chaque bon a maintenant son étiquette de Gérald écrite en dur (plus aucun hasard, ne plus y toucher) : massage 150 → 15, vaisselle 150 → 75, resto 450 → 225 (les 3 bonnes affaires), goûter 120 → 90, repas 250 → 225, Lego 350 (inchangé), série 150 → 300, ciné 250 → 375, escape game 450 → 675, Écosse 500 → 5 000. Le ticket -50 % de la roue s'applique toujours en plus.
- Fichiers : 2026/js/evenements.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Boutique de Gérald : vaisselle -50 %, massage à 15 ⭐ (version 1797372077)
- Les étiquettes de Gérald (Valentin en vacances, le 17) ne changent plus selon le jour : chaque bon a toujours la même, donc ce que Valentin voit en test est ce que Célestine verra. Imposées : la vaisselle à -50 % (150 → 75 ⭐) et le massage avec un zéro oublié (150 → 15 ⭐).
- Ticket -50 % de la roue : il s'applique bien après le prix de Gérald, sur tous les bons, y compris ceux où « Gérald laisse le prix » (vérifié sur les 10 bons). L'étiquette de Gérald le dit maintenant (« · 🎟️ puis ton ticket -50 % »), pour qu'on ne croie plus que le prix est bloqué.
- Fichiers : 2026/js/evenements.js, 2026/js/boutique.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Temps de jeu : dans le générique au lieu des succès (version 1797371399)
- Le temps de jeu total n'est plus affiché en haut des succès : il est maintenant dans le générique de fin, en tête des statistiques (« ⏱️ Temps de jeu : X h YY »). Toujours l'estimation d'avant le 15 décembre (environ 9 h 08) + le temps compté exactement à partir de maintenant.
- Fichiers : 2026/js/succes.js, 2026/js/boss/boss-final.js, 2026/js/langue-anglais.js, 2026/css/04-oeufs-casino-succes.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Temps de jeu total dans les succès (version 1797371184)
- En haut des succès (Trésors) : « ⏱️ Temps passé sur le calendrier : X h YY ». Il est maintenant compté pour de vrai (appli ouverte et visible, compté toutes les 10 s, gardé dans la partie et partagé entre ses appareils reliés).
- Le temps d'avant n'était enregistré nulle part : il a été estimé une fois à partir du suivi (tous ses événements depuis sa nouvelle partie du 1er décembre, regroupés en séances, 15 min sans rien = fin de séance ; les tests de Valentin, avec date simulée ou sur d'autres emplacements, sont exclus) : environ 9 h 08, ajoutées une seule fois à sa vraie partie.
- Fichiers : 2026/js/succes.js, 2026/css/04-oeufs-casino-succes.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Générique de fin calé sur la chanson (version 1797370256)
- Le générique défile toujours à la même vitesse, mais cette vitesse est maintenant calculée pour que la chanson du générique se termine pile à la fin : durée du défilement = ce qui reste de la chanson − la vidéo du bisou (durée lue dans le fichier) − le passage au rond − le « Fin » (5,5 s). La chanson ne repart plus au début, et le « Fin » reste affiché jusqu'à sa toute dernière note, puis tout se ferme. Avec une chanson plus courte que l'ancien défilement (au moins 130 s), ça va donc plus vite.
- Sans chanson (ou s'il resterait moins de 45 s), durée calculée sur le nombre de lignes (au moins 80 s).
- Fichiers : 2026/js/boss/boss-final.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Boss final : Patrick bien détouré, et la voix de Valentin qui sort enfin (version 1797369131)
- Le son : la voix de Valentin ne sortait pas (les lecteurs audio de la page étaient refusés). Elle est maintenant décodée dès le début du boss final et jouée par le même moteur son que les bruitages : chaque « Patrick » / « Kapouchouchka » sort bien.
- Patrick : plus d'autocollant ovale (c'était la bulle noire vide). C'est le vrai lièvre de la vidéo, bien détouré (oreilles comprises), en 7 images : il mâche, arrive en sautant à côté de Valentin, reste devant les bulles, et repart en sautant quand la chaussette arrive.
- Retiré : media/boss-final/patrick-sticker.webp ; ajouté : media/boss-final/patrick.webp.
- Fichiers : 2026/js/boss/boss-final.js, 2026/js/medias.js, 2026/js/fichiers.js, 2026/css/07-boss-final.css, 2026/media/boss-final/, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Boss final : Patrick devient « le disque rayé », avec la voix de Valentin (version 1797367998)
- L'attaque Patrick est refaite : plus de balle ni de vidéo. « VALENTIN fait son disque rayé… 🐇 » : un autocollant de Patrick (image ovale découpée dans la vidéo, qui mâche) se colle à côté de Valentin, et Valentin répète « PATRICK ! » / « KAPOUCHOUCHKA ! » avec sa vraie voix (son enregistrement découpé : 10 « Patrick » et 6 « Kapouchouchka », tous différents), de plus en plus vite, les mots finissent par se chevaucher. Chaque mot laisse une bulle, jusqu'à remplir l'écran. Célestine se bouche les oreilles 🙉, puis lui lance une chaussette dans la bouche 🧦 : silence d'un coup, toutes les bulles éclatent. Puis : « « Patrick ! Kapouchouchka ! »… ça ne s'arrête JAMAIS. 🥬 » et « CÉLESTINE lui colle une chaussette dans la bouche 🧦… mais « Kapouchouchka » reste coincé dans sa tête. 💥 ». Environ 8 secondes, dans le combat, musique juste baissée. Toujours la première attaque de Valentin.
- Retirés : la vidéo patrick.mp4 et son image, la balle, l'ancien son du petit garçon ; ajoutés : media/boss-final/patrick-voix.mp3 et patrick-sticker.webp.
- Fichiers : 2026/js/boss/boss-final.js, 2026/js/medias.js, 2026/js/fichiers.js, 2026/js/langue-anglais.js, 2026/css/07-boss-final.css, 2026/media/boss-final/, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Boss final : Patrick sort de la balle (version 1797367194)
- L'attaque Patrick est refaite, dans le combat lui-même (plus d'écran à part, plus de téléphone, la musique n'est plus coupée, juste baissée) : « VALENTIN lance sa balle… PATRICK, je te choisis ! 🐇 ». La balle (rose et or, un cœur au milieu) vole, s'ouvre sur un flash, et Patrick apparaît sur une petite plateforme à côté de Valentin (la vraie vidéo, sans le son). Valentin se met à répéter « PATRICK ! », « KAPOUCHOUCHKA ! » de plus en plus vite, dans des bulles, avec la vraie voix du petit garçon de la vidéo. Célestine en a marre (elle tremble, 😤) et renvoie Patrick dans sa balle : « Il ne s'arrête plus : « Patrick ! Kapouchouchka ! » 🥬 », puis « CÉLESTINE renvoie Patrick dans sa balle… mais « Kapouchouchka » reste coincé dans sa tête. 💥 ». Environ 10 secondes en tout. Toujours la première attaque de Valentin.
- L'ancienne mise en scène (Valentin sur le canapé avec le téléphone) est retirée, avec ses styles et ses textes.
- Fichiers : 2026/js/boss/boss-final.js, 2026/css/07-boss-final.css, 2026/js/langue-anglais.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Menu triche : guirlandes presque finies (version 1797366739)
- Nouveau bouton du menu triche « ✨ Guirlandes : les 11 premières décorations faites » : il débloque le jeu des guirlandes et marque les 11 premières décorations comme illuminées (dans la vraie partie de l'appareil), puis ouvre le menu du jeu. Il ne reste qu'à faire « Notre sapin » pour gagner la déco des guirlandes lumineuses.
- Fichiers : 2026/js/admin.js, 2026/js/jeux/bonus-guirlandes.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Boss final : une boîte de plus, les quais de Trévoux, générique plus lent (version 1797366643)
- Les boîtes à pizza : une étape de plus (6 au lieu de 5). Après le mélange à 4 boîtes, un ultime mélange à 5 boîtes, un peu plus long et plus rapide (11 échanges, parfois deux en même temps).
- Le décor n'est plus un restaurant : c'est les quais de Trévoux le soir, assis sur les marches de pierre au bord de la Saône, face à la passerelle (pont suspendu à trois piles de pierre, câbles et lampions), la colline de Trévoux avec sa tour et ses maisons, les reflets dans l'eau, un réverbère, les boîtes Pizza Mario et un verre sur les marches. Textes de la scène adaptés (« vous voilà sur les marches des quais de Trévoux… », « Nos marches… nos pizzas… comme ce soir-là. 🥹 », « le bracelet brille sur la marche »).
- Le générique de fin (remerciements) défile 1,6 fois plus lentement pour avoir le temps de lire.
- Fichiers : 2026/js/boss/boss-final.js, 2026/js/cinematiques.js, 2026/js/langue-anglais.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Boss final : l'attaque s'appelle PATRICK, Valentin en entier (version 1797366473)
- Le lièvre s'appelle Patrick : l'attaque devient « VALENTIN utilise PATRICK ! 🐇 » (fichiers renommés patrick.mp4 / patrick.jpg, traduction mise à jour).
- Nouvelle mise en scène : on voit Valentin en entier (sa vraie tête sur un corps dessiné), avachi dans le canapé, le téléphone dans les deux mains qui lui éclaire le visage ; il rigole, puis on zoome dans l'écran de son téléphone et la vidéo de Patrick passe en grand. À la fin, on dézoome et il rit tout seul.
- Corrigé : la classe utilisée pour l'attaque (.vbpk) était déjà celle des titres du menu triche, ça les cassait ; tout est maintenant en .vbpa-…, rangé dans css/07-boss-final.css.
- Fichiers : 2026/js/boss/boss-final.js, 2026/js/medias.js, 2026/js/fichiers.js, 2026/js/langue-anglais.js, 2026/css/07-boss-final.css, 2026/css/11-menu-demarrer.css, 2026/media/boss-final/patrick.mp4, 2026/media/boss-final/patrick.jpg, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Guirlandes : déco gagnée à la fin + avancer dans la chanson (version 1797366278)
- Quand les 12 décorations sont illuminées, elle gagne une décoration : « Les guirlandes lumineuses », deux festons de fil vert torsadé au-dessus du titre du calendrier, accrochés par des nœuds rouges et du houx, avec des ampoules de verre colorées qui scintillent doucement. Elle est annoncée par-dessus le jeu et s'active / se désactive dans Trésors → Mes décorations comme les autres.
- Musique du jeu : dans le panneau 🎵, toucher le titre de la chanson ouvre une ligne du temps pour aller à n'importe quel moment (curseur + boutons −10 s, +10 s, +30 s).
- Fichiers : 2026/js/jeux/bonus-guirlandes.js, 2026/js/musiques-jeux.js, 2026/js/tresors.js, 2026/js/evenements.js, 2026/css/02-mini-jeux.css, 2026/css/12-gags.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Boss final : l'attaque PETRYK de Valentin (version 1797365551)
- Nouvelle attaque de Valentin dans le combat façon Pokémon, qui tombe toujours en premier : « VALENTIN utilise PETRYK ! 🐇 ». On voit sa tête éclairée par son téléphone, puis on zoome dans l'écran et la vraie vidéo du lièvre Petryk passe dedans, avec le son (la musique du combat se met en pause). À la fin, on dézoome, il rit tout seul (😂🤣🐇🥬), puis : « Il regarde le lièvre qui mâche sa salade… pour la 847e fois. 🥬 » et « Il rit tout seul depuis dix minutes. Les nerfs de Célestine lâchent ! 💥 » (12 à 15 dégâts). Elle peut passer la vidéo en touchant l'écran après 2 secondes ; si l'appareil refuse le son, un bouton « 🔊 Touche pour le son » apparaît.
- Vidéo ajoutée dans media/boss-final/ (petryk.mp4 + son image petryk.jpg), traductions anglaises ajoutées.
- Fichiers : 2026/js/boss/boss-final.js, 2026/js/medias.js, 2026/js/fichiers.js, 2026/js/langue-anglais.js, 2026/css/11-menu-demarrer.css, 2026/media/boss-final/petryk.mp4, 2026/media/boss-final/petryk.jpg, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Boss final : la photo gênante commentée par Valérie et Marie-Jo (version 1797364949)
- Attaque « 📸 Photo gênante » du combat façon Pokémon : « Les tantes commentent déjà » devient « Marie-Jo et Valérie commentent déjà ❤️❤️❤️ ». Dans la conversation du groupe famille, les commentaires sont maintenant de Valérie (sa mère) et Marie-Jo (sa grand-mère) au lieu de « Tata Sophie », « Mamie » et « Tonton Gérard ». Traduction anglaise mise à jour (les anciens noms retirés du dictionnaire).
- Fichiers : 2026/js/boss/boss-final.js, 2026/js/langue-anglais.js, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Guirlandes : elle choisit sa musique, sans lecteur qui gêne (version 1797364765)
- Le lecteur de musique n'apparaît plus pendant le jeu (il cachait les guirlandes et les boutons) : la musique joue en discret.
- Petit bouton 🎵 en haut à gauche (un égaliseur danse quand ça joue, barré sans musique) et carte « Ta musique » en haut du menu : ils ouvrent un panneau en bas de l'écran avec lecture / pause, chanson suivante, 3 façons d'écouter (toute ma playlist mélangée, une seule en boucle, sans musique) et la liste de sa playlist (chansons débloquées et présentes sur l'appareil).
- Au tout premier lancement : « Last Nite » démarre, puis toute la playlist s'enchaîne, et le panneau s'ouvre tout seul pour lui montrer qu'elle peut choisir (« C'est parti ✨ »). Son choix est gardé.
- Quand une chanson commence, une petite bulle « ♪ titre » apparaît 3 secondes sans bloquer les touchers.
- Fichiers : 2026/js/jeux/bonus-guirlandes.js, 2026/js/musiques-jeux.js, 2026/css/02-mini-jeux.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Guirlandes : les décorations fermées restent une surprise (version 1797350936)
- Dans le menu, une décoration pas encore ouverte ne montre plus ni son dessin ni son nom : juste un cadenas, « ??? » et « Surprise… ». Elle la découvre en ouvrant le niveau.
- Fichiers : 2026/js/jeux/bonus-guirlandes.js, 2026/css/02-mini-jeux.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Guirlandes : les décorations dans l'ordre (version 1797350692)
- Les décorations se font dans l'ordre : la suivante s'ouvre seulement quand la précédente est illuminée. Dans le menu, celles qui sont fermées sont grisées avec un cadenas et « Après la n°… ». Le mode test du menu triche garde tout ouvert.
- Fichiers : 2026/js/jeux/bonus-guirlandes.js, 2026/css/02-mini-jeux.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Guirlandes : tour Eiffel et Fourvière redessinées (version 1797350475)
- Tour Eiffel : vraie silhouette fine aux courbes creusées (antenne, sommet, 2e et 1er étage avec ses petites arcades, quatre pieds, grande arche), treillis de fer plus léger ; illuminée, elle devient dorée et scintille. Les faisceaux du sommet sont retirés.
- Basilique de Fourvière : redessinée avec ses tours crénelées, le fronton, la grande baie, le portique à quatre colonnes, le parvis et le clocher avec la Vierge dorée ; illuminée, elle prend une lumière dorée au lieu d'un blanc trop pâle.
- Fichiers : 2026/js/jeux/bonus-guirlandes.js, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Guirlandes : 12 décorations différentes à illuminer (version 1797350120)
- Chaque niveau est maintenant une décoration différente, avec sa forme et son dessin : le petit sapin du bureau, la bougie de l'Avent, le cadeau de Célestine, la boule du sapin, l'étoile du berger, le bonhomme de neige, le cœur du bracelet, le chocolat chaud, notre petite maison, la tour Eiffel, la basilique de Fourvière, notre sapin.
- Quand tout est branché, la décoration elle-même s'illumine (la flamme s'allume, les fenêtres s'éclairent, la tour Eiffel scintille…) et rayonne.
- Le menu montre chaque décoration avec ses vrais câbles par-dessus, illuminée si elle est réussie.
- L'ancien avancement (les sapins) repart de zéro une fois, car les niveaux ont changé.
- Fichiers : 2026/js/jeux/bonus-guirlandes.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Guirlandes : aperçu du vrai niveau, avancement gardé, musique qui marche (version 1797349087)
- Le menu montre maintenant un aperçu du vrai niveau (les morceaux de câble tels qu'ils sont, les câbles branchés en couleur, les ampoules allumées si elles sont branchées), et plus un dessin de sapin.
- L'avancement de chaque sapin est gardé (S.guirl.rc) : on retrouve les câbles là où on les a laissés, et un sapin réussi se rouvre réussi, tout allumé (« Ce sapin brille déjà ✨ »).
- Musique : nouvelle place « ✨ Jeu bonus · Les guirlandes de Noël » (b32) dans 🎵 du mode admin ; sinon le jeu cherche « Last Nite » par son nom dans le fichier mystère, et sinon il joue une autre chanson du fichier mystère, pour qu'il y ait toujours de la musique.
- Fichiers : 2026/js/jeux/bonus-guirlandes.js, 2026/js/musiques-jeux.js, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Guirlandes : rotation plus douce, plus de cadre bleu, bonne chanson (version 1797348271)
- Les morceaux de câble tournent plus doucement, et le courant ne passe qu'une fois le morceau tourné (avant, tout s'allumait d'un coup au toucher).
- Plus de cadre bleu qui clignote au toucher (surbrillance du navigateur retirée sur tout le jeu).
- Musique : le jour 14 du fichier mystère n'est pas « Last Nite ». Le jeu cherche maintenant la chanson par son nom de fichier (« Last Nite ») dans le fichier mystère ; si elle n'y est pas, le jeu reste sans musique.
- Fichiers : 2026/js/jeux/bonus-guirlandes.js, 2026/css/02-mini-jeux.css, CLAUDE.md, 2026/index.html, 2026/version.json

---

## 2026-12-15 · Les guirlandes de Noël : nouveau jeu sur le thème du sapin à décorer, avec « Last Nite » (version 1797346361)

- Le mini-jeu est entièrement refait sur le thème choisi par Valentin, « le sapin à décorer » :
  - **Les niveaux** : chaque niveau est un sapin (du petit sapin du bureau à « Notre sapin », 12 sapins de 5×4 à 9×11). Les morceaux de câble suivent la forme du sapin, et la prise est au pied.
  - **Le décor** : aiguilles, neige sur les branches, tronc, tapis rouge et cadeaux, dans un salon la nuit avec des lumières floues et de la neige qui tombe.
  - **Les câbles** : quand le courant passe, une couleur arc-en-ciel défile dans les câbles, de la prise jusqu'aux ampoules (choix de Valentin : « couleur qui défile »).
  - **Les ampoules** : de vraies ampoules de Noël en verre, avec reflet et culot, qui s'allument avec un halo de leur couleur. Un petit son retentit quand une ampoule s'allume.
  - **Les animations** : les pièces tournent avec un petit rebond. À la fin, une vague de lumière parcourt le sapin, l'étoile du sommet s'allume et rayonne, et des paillettes tombent.
  - **Le menu** : un aperçu de chaque sapin, avec ses ampoules en couleur une fois réussi, et la barre « sapins illuminés ».
  - **La fluidité** : tout le sapin est dessiné dans une seule image, comme la roue.
- **Musique** : « Last Nite » (The Strokes), envoyée par Valentin. C'est déjà la chanson du jour 14 du fichier mystère, donc le jeu la joue depuis là (petite barre de lecture par-dessus le jeu). Le morceau n'est pas ajouté au site, et Célestine n'a rien à réimporter. Si la chanson n'est pas sur l'appareil, le jeu reste sans musique.
- L'ancien jeu (grille carrée, pièces en SVG, collines) et ses styles sont supprimés.
- Fichiers : `2026/js/jeux/bonus-guirlandes.js`, `2026/css/02-mini-jeux.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-15 · Mario : la bulle n'est plus cachée par la barre du haut (version 1797345834)

- Quand on touche le titre « Calendrier de Mario », la bulle s'affichait au-dessus du titre et passait derrière la barre du haut (photo, Test, œufs, étoiles) : on ne pouvait pas lire le texte. Elle s'affiche maintenant juste sous le titre, avec sa pointe vers Mario, et passe devant tout le reste.
- Fichiers : `2026/css/12-gags.css` (`.mc-bul`, `h1.calh .mc-mt`), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-15 · Roue de la chance : plus de clignotement (dessinée dans une image) (version 1797344606)

- La roue clignotait quand elle tournait : le fond de l'écran disparaissait puis réapparaissait sur la tablette. La cause : c'était un élément de la page, avec ses étiquettes et ses emojis, qui tournait, et l'appareil redessinait tout l'écran à chaque image.
- La roue est maintenant dessinée une seule fois dans une image (cases et étiquettes, ou la pizza de la déco), puis cette image est simplement tournée à chaque image d'animation. Le reste de la page ne bouge plus du tout. La vitesse et le ralentissement sont les mêmes qu'avant.
- À l'arrêt, la case gagnée sort un peu de la roue avec une ombre, sur la roue normale comme sur la pizza. Elle rentre quand on relance.
- L'ancienne roue (élément qui tourne, étiquettes posées par-dessus, part de pizza soulevée par `mcRoueGagne()`) et ses styles (`.wheel`, `.wheel span`, `.wheel.am`, `.wheel.mcpz`) sont supprimés.
- Fichiers : `2026/js/roue-casino.js` (`roueImage()`, `roueTrace()`, `roueAnime()`, `roueFin()`, `wheel()`, `spin()`, `roueEncore()`), `2026/js/evenements.js`, `2026/css/01-base.css`, `2026/css/12-gags.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-15 · Roue de la chance : plus de flash au relancer (version 1797289783)

- « Relancer » (avec des gemmes) et « Retourner la roue » (tour gratuit) ne rouvrent plus toute la fenêtre. Avant, la roue revenait d'un coup à sa position de départ, ce qui faisait un flash. Maintenant, seul le bouton change, et la roue repart de là où elle s'est arrêtée, toujours vers l'avant. Avec la déco pizza, la part soulevée se remet en place.
- Un deuxième toucher pendant que la roue tourne est ignoré (avant, il pouvait faire planter le tirage).
- La lueur dorée de la roue améliorée, qui tournait avec elle et faisait clignoter certains écrans, est retirée. Il reste le bord doré. La roue est préparée pour la carte graphique (`will-change`) pour tourner sans scintiller sur iPad et Android.
- Fichiers : `2026/js/roue-casino.js` (`roueBouton()`, `roueEncore()`, `ROUEROT`, `ROUETOURNE`), `2026/css/01-base.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-15 · Menu triche : tester les guirlandes de Noël (version 1797289416)

- Le menu triche a une nouvelle ligne « 🧪 Tester un jeu bonus (rien n'est enregistré) → ✨ Les guirlandes de Noël ». Elle ouvre le jeu en mode test, avec tous les niveaux jouables et la mention « 🧪 Mode test » en haut. Les niveaux réussis ne sont gardés que pendant le test : rien n'est enregistré dans la partie, rien n'est envoyé au suivi, et le jeu n'est pas débloqué pour de vrai.
- L'ancien bouton « ✨ Ouvrir les guirlandes », qui débloquait le jeu dans la partie, est supprimé.
- Fichiers : `2026/js/admin.js`, `2026/js/jeux/bonus-guirlandes.js` (`GTEST`, `gNiv()`, `guirMenu(test)`), `2026/css/02-mini-jeux.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-14 · Les guirlandes de Noël : nouveau graphisme (version 1797286432)

- Le mini-jeu a été entièrement redessiné :
  - **Décor** : nuit d'hiver avec ciel étoilé, lune, neige qui tombe, et collines enneigées avec des maisons éclairées.
  - **Plateau** : encadré d'un cadre doré comme une fenêtre décorée.
  - **Pièces** : de vraies ampoules de Noël (verre coloré avec reflet, culot métallique) tournées vers leur câble, et une prise murale au départ. Le fil est vert torsadé quand il est éteint et devient doré quand le courant passe.
  - **Animations** : rotation avec un petit rebond, barre de progression des ampoules. À la victoire, une vague de lumière part de la prise, puis la guirlande scintille.
- **Menu** : un aperçu par niveau. Le tracé allumé n'apparaît qu'une fois le niveau réussi ; avant, on voit seulement la prise et les ampoules, pour ne pas donner la solution. Une barre montre combien de guirlandes sont allumées.
- L'ancien dessin (traits plats, ampoules rondes) est supprimé.
- Fichiers : `2026/js/jeux/bonus-guirlandes.js`, `2026/css/02-mini-jeux.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-14 · Roue améliorée, relancers en gemmes et mini-jeu « Les guirlandes de Noël » (version 1797286178)

- **Améliorer la roue de la chance** (à partir du 15 décembre) : un bouton sous la roue l'envoie à l'atelier pour 60 🔩. Elle revient au bout de 10 h, avec une annonce. La roue améliorée garde 11 cases : 10, 20, 35 et 60 ⭐, 2 💎, indice + joker, un lancer du dé du destin gratuit, un ticket -50 % sur le prochain bon, un tour gratuit, le trèfle (le prochain lancer du dé tombe forcément sur un porte-bonheur) et une case dorée légendaire (1 chance sur 11). Les petits lots (2, 5, 8 ⭐ et les 🔩) disparaissent. La déco pizza suit la nouvelle roue, avec une part dorée pour la case légendaire.
- **Relancer la roue avec des gemmes** : une fois le tour gratuit du jour pris, elle peut relancer pour 1 💎, puis 2, puis 3… Le prix revient à 1 💎 chaque jour.
- **Nouveau mini-jeu légendaire « Les guirlandes de Noël »**, gagné sur la case dorée. Il faut tourner les morceaux de câble pour relier toutes les ampoules à la prise ; ce qui est branché s'allume, et la guirlande scintille quand tout brille. Il y a 12 niveaux, du petit sapin à « Notre maison », de 4×4 à 8×8, tous vérifiés solubles. C'est pour le plaisir, sans étoiles. On le rejoue depuis le bouton « ✨ Les guirlandes de Noël » sous la roue.
- Menu triche : « ⚙️ Roue améliorée tout de suite » et « ✨ Ouvrir les guirlandes ».
- Fichiers : `2026/js/roue-casino.js`, `2026/js/jours.js` (`WHEEL2`, `wLab`), `2026/js/calendrier.js`, `2026/js/boutique.js`, `2026/js/evenements.js`, `2026/js/admin.js`, nouveau `2026/js/jeux/bonus-guirlandes.js` (+ `2026/js/fichiers.js`), `2026/css/01-base.css`, `2026/css/02-mini-jeux.css`, `2026/css/12-gags.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-14 · Dé du destin : de nouveau un seul lancer par jour (version 1797282183)

- Comme demandé par Valentin, on revient à **un seul lancer par jour** : le lancer gratuit le jour du dé, puis un lancer acheté à la boutique (30 ⭐) les autres jours. Après un lancer, la boutique affiche « Déjà lancé aujourd'hui · Demain », et le bouton « Relancer » est retiré. Les effets d'une même journée ne peuvent donc plus s'additionner.
- Ce qui ne change pas : la file d'attente des effets de la boutique (-30 %, +30 %, inversée). Ils se suivent d'un jour à l'autre, avec l'encart « C'est bien noté ! » et la fenêtre « Au tour de… » après l'achat d'un bon.
- Fichiers : `2026/js/evenements.js` (`evDeAuj()`, `evDePeut()`, `evDeShopItem()`, `evDeShop()`, `evDeLance()`, `evDeForce()`), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-14 · Dé du destin : lancers illimités, effets qui se cumulent et se suivent (version 1797281953)

- Plus de limite d'un lancer par jour : elle peut acheter autant de lancers qu'elle veut (30 ⭐ chacun). Après chaque lancer, un bouton « 🎲 Relancer » apparaît s'il lui reste un lancer ou assez d'étoiles.
- Les effets se cumulent au lieu de se remplacer :
  - Ceux de la journée (×3, ÷2, kazoo, Valentin, pickpocket, labo turbo) valent tous ensemble pour le jour du lancer. ×3 et ÷2 ensemble donnent ×1,5.
  - Ceux de la boutique « jusqu'à ton prochain achat » (-30 %, +30 %, boutique inversée) ne peuvent pas aller ensemble, donc ils **se suivent**. Le premier est en cours. Le suivant commence après l'achat d'un bon, avec une fenêtre « Au tour de : … ». Quand un effet doit attendre, un joli encart « ⏳ C'est bien noté ! » le dit sous le résultat du dé. Le bandeau de la boutique affiche aussi ce qui vient ensuite.
  - Le bon offert ne se perd plus : s'il n'est pas choisi tout de suite, il attend dans la ligne du dé de la boutique. Le retour à l'envoyeur attend toujours son prochain bon.
- Menu triche : une face testée s'ajoute à celles en cours, et « Annuler » remet tout à neuf.
- Fichiers : `2026/js/evenements.js`, `2026/js/boutique.js`, `2026/css/12-gags.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-14 · Dé du destin le 15 et rejouable, Marché de Noël pendant 3 jours (version 1797281642)

- Le dé du destin et le Marché de Noël échangent leurs dates. Le dé passe au mardi 15 décembre. Le marché commence le mercredi 16 et dure maintenant **72 h**, jusqu'au vendredi 18 au soir (`n: 3` dans `EVTS`). Son annonce ne s'affiche qu'une fois, et ses textes disent « jusqu'au 18 au soir ».
- Le dé se rejoue. Le jour du dé, le lancer est gratuit. Ensuite, la boutique a une ligne « 🎲 Le dé du destin » pour acheter un lancer à 30 ⭐, avec un lancer par jour au maximum. Un lancer acheté et pas encore lancé reste en réserve.
- Une face qui est tombée est barrée dans la liste et ne peut plus tomber. Quand les 20 faces sont tombées, le dé est fini : la boutique affiche « Fini ». Les effets « de la journée » (×3, kazoo…) valent pour le jour du lancer, même si ce n'est pas le jour du dé.
- Menu triche : « Annuler les effets du dé » remet aussi le dé à neuf (aucune face barrée).
- Fichiers : `2026/js/evenements.js`, `2026/js/boutique.js`, `2026/css/12-gags.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Le dé du destin passe du 19 au 16 décembre (version 1797171851)

- L'événement du dé du destin à 20 faces a lieu le mercredi 16 décembre au lieu du samedi 19. Le petit calendrier du menu triche est mis à jour aussi.
- Fichiers : `2026/js/evenements.js` (`EVTS.de`, `EVCAL`, commentaire du haut), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Pizza des 1 an : confettis en garniture, prix baissé à 50 ⭐ (version 1797171291)

- Avec la déco, les confettis de victoire deviennent de la garniture qui retombe (pepperoni, basilic, fromage râpé, olives) et un petit nuage de farine qui flotte puis s'efface. Chaque garniture est dessinée une seule fois.
- Le prix passe de 75 à 50 ⭐, comme demandé : c'est une petite déco. La description de la boutique parle maintenant des confettis.
- Fichiers : `2026/js/neige-confettis.js` (`CFPZ`, `confetti()`, `loop()`), `2026/js/jours.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Pizza des 1 an : la roue devient notre pizza, les flammes deviennent le four (version 1797171142)

- La scène de la pizza qui s'affichait à chaque case est supprimée, avec son code, ses styles et ses appels dans le calendrier. La déco transforme maintenant ce qui existe déjà :
  - **La roue de la chance devient notre pizza.** Chaque case de la roue est une part avec sa garniture : pepperoni, champignons, olives, basilic, jambon-ananas. Les gains sont écrits sur des étiquettes foncées lisibles. L'aiguille devient une roulette à pizza. Quand la roue s'arrête, la part gagnée se soulève de la pizza.
  - **Les flammes deviennent le four à pizza.** À la place de « 🔥 n flammes », un petit four en briques affiche sa température : 60 °C + 30 °C par jour d'affilée, jusqu'à 450 °C, et ses flammes grandissent avec la série. Sans série, on lit « Four éteint ». Un toucher dit combien de jours d'affilée.
- Description de l'article mise à jour dans la boutique. Attention : la classe `pz` était déjà prise par les pièces du puzzle, donc la roue utilise `mcpz`.
- Fichiers : `2026/js/evenements.js` (`mcRouePizza`, `MCROULETTE`, `mcRoueGagne`, `mcFour`), `2026/js/roue-casino.js` (`wheel`, `spin`), `2026/js/calendrier.js` (`calView`, `tapDay`), `2026/js/admin.js`, `2026/js/jours.js`, `2026/css/12-gags.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · « Notre pizza des 1 an » remplace la pluie de pizzas (version 1797170299)

- La bibliothèque des 7 spectacles (pluie, tornade, roue…) est supprimée. À la place, à chaque case ouverte, une petite scène d'environ 7 s s'affiche au milieu de l'écran assombri, dans un cadre « notre cuisine » : carrelage crème, plan de travail en bois, planche farinée. On y prépare notre pizza des 1 an, une étape par case et dans l'ordre :
  1. la pâte (le rouleau l'étale, nuages de farine) ;
  2. la sauce tomate (la louche tourne en spirale) ;
  3. la mozzarella (les morceaux tombent et s'écrasent) ;
  4. un cœur de pepperoni, plus le basilic ;
  5. au four (four à pizza en briques, flammes ; la pizza ressort dorée et fumante) ;
  6. la première part (elle se soulève avec ses fils de fromage) ;
  7. le toast des 1 an (deux parts trinquent, des cœurs s'envolent, « Buon anniversario, amore ❤️ »).
- Ensuite, on recommence. La légende du cadre est en lettres foncées sur fond crème, donc bien lisible. Tout va lentement, et un toucher ferme la scène. L'étape suivante est gardée dans `S.mcPzE`. L'aperçu du menu triche fait défiler les étapes sans rien enregistrer.
- L'article de la boutique s'appelle maintenant « Notre pizza des 1 an », avec une nouvelle description.
- Fichiers : `2026/js/evenements.js` (`MCPZD`, `MCPZE`, `MCPZSC`, `mcPizzaEtat`, `mcCouche`, `mcAnim`, `mcPizza`), `2026/css/12-gags.css` (`.mc-pz…`), `2026/js/jours.js`, `2026/js/calendrier.js`, `2026/js/admin.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · La pluie de pizzas devient une bibliothèque de 7 spectacles (version 1797169934)

- Déco « La pluie de pizzas (nos 1 an) » refaite entièrement. L'ancienne pluie et la pizza « SPLAT ! » sont supprimées, avec leur code et leurs styles. À chaque case ouverte, un spectacle est tiré au hasard, jamais deux fois le même de suite :
  - 🌧️ pluie de pizzas et de parts qui tournent, se balancent et rebondissent (« Pioggia di pizza ! ») ;
  - 👨‍🍳 le pizzaiolo : la pâte est lancée en l'air, les garnitures tombent dessus, de la vapeur monte (« Bellissima ! ») ;
  - 🛵 la livraison : le scooter traverse, le carton tombe, rebondit, et la pizza sort (« Consegna speciale ! ») ;
  - 🌪️ la tornade : 8 parts tournent, se rejoignent en une pizza entière, puis tout éclate (« Mamma mia ! ») ;
  - 🛞 la roue : une pizza géante traverse l'écran en roulant et sème ses garnitures (« Che rotolo ! ») ;
  - ❤️ nos 1 an : des parts dessinent un grand cœur autour d'une pizza en forme de cœur (« Buon anniversario ❤️ ») ;
  - ⛲ la fontaine : des parts jaillissent du bas et explosent comme des feux d'artifice (« Fuochi di pizza ! »).
- Il y a 6 sortes de pizzas (margherita, pepperoni, 4 fromages, végétarienne, hawaïenne, en cœur) et leurs parts. Seuls la position et la transparence s'animent, pour rester fluide sur l'iPad.
- Fichiers : `2026/js/evenements.js` (`MCPZSC`, `mcPz`, `mcPart`, `mcGarni`, `mcPizza`…), `2026/css/12-gags.css` (`.mc-pz`), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Voix de Mario sur iPad (version 1797169364)

- Sur iPad / iPhone (Safari et appli de l'écran d'accueil), un bug connu de Safari rend la voix muette quand on coupe la phrase précédente juste avant d'en dire une nouvelle. Maintenant, on ne coupe que si Mario parle encore, et on attend un instant avant la phrase suivante. Les voix de l'appareil sont aussi chargées dès le lancement, pour que la voix italienne soit prête au premier toucher.
- Fichiers : `2026/js/evenements.js` (`mcMarioVoix`), `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Voix de Mario sur Android, et « Mes décorations » dans les Trésors (version 1797169147)

- Voix de Mario : dans l'appli Android, on n'entendait rien, parce que la WebView d'Android n'a pas de synthèse vocale. L'appli parle maintenant elle-même avec la voix italienne d'Android (pont `AventAndroid.parle`, TextToSpeech dans `MainActivity.java`). Il faut la nouvelle APK, refaite automatiquement après ce push. Sur iPad / iPhone et dans un navigateur, ça ne change pas.
- Trésors : nouvelle partie « 🎨 Mes décorations », qui liste toutes les décos achetées (fond rose, cœurs, écriture dorée, décos du marché…) avec un bouton Activé / Désactivé. On peut toujours aussi le faire dans la boutique.
- Fichiers : `android/app/src/main/java/io/github/valentinrey/avent/MainActivity.java`, `2026/js/evenements.js` (`mcMarioVoix`), `2026/js/tresors.js` (`decosHTML`), `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Mario parle à voix haute (version 1797168804)

- Déco « Paris avec Mario » : quand on touche le titre, Mario dit sa phrase à voix haute. C'est la voix italienne de l'appareil (synthèse vocale, italien) qui lit du français écrit « à l'italienne », pour un accent cliché (« Jamé vou, jé té jourré ! »). La bulle garde le texte normal. Le petit bruit qu'on entendait avant est retiré. Si le son est coupé dans les paramètres, Mario ne parle pas.
- Fichiers : `2026/js/evenements.js` (`MCMOTS` = [bulle, prononcé], `mcMarioVoix()`), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Menu triche : revoir l'ouverture des cases (version 1797168753)

- Nouveau bouton du menu triche, « 🎬 Revoir l'ouverture des cases (sans rien changer) ». Quand il est sur ON, les 24 cases s'affichent fermées. Toucher une case rejoue son animation d'ouverture, la pluie de pizzas si la déco est achetée, puis la fenêtre « Jour X ». Ça ne compte pas comme une ouverture : pas de case ouverte, pas d'étoiles, rien dans le suivi. Le réglage est gardé sur l'appareil seulement, hors de la sauvegarde. Le bouton « Toutes les cases ouvertes » ne change pas.
- Fichiers : `2026/js/admin.js` (`casesAnim()`, `casesAnimToggle()`), `2026/js/calendrier.js` (`calView`, `tapDay`), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Kazoo : la radio de Pépin aussi (version 1797168284)

- Le jour du kazoo, la radio du bureau de Pépin (« Dance Dance ») passe aussi au kazoo. C'était la seule musique qui n'y passait pas encore. Toutes les autres y passaient déjà : musiques synthétisées, chansons importées des jours et des boss, musique de l'album.
- Fichiers : `2026/js/cinematiques.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Menu triche : tester chaque face du dé (version 1797168200)

- Dans le menu triche, sous « 🎉 Événements spéciaux », nouvelle partie « 🎲 Tester une face du dé » : un bouton pour chacune des 20 faces (malus en rouge). L'appli redémarre sur le jour du dé, et l'effet s'applique comme si le dé était tombé dessus. Un bouton « 🧹 Annuler les effets du dé » efface le tirage et débloque le cadenas et les pieds. Ça ne change que l'appareil qui l'utilise.
- Fichiers : `2026/js/evenements.js` (`evAdmin()`, `evDeForce()`, `evDeTic()`), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Mario parle avec l'accent italien (version 1797168076)

- Déco « Paris avec Mario » : à la place des SMS, quand Célestine touche le titre « Calendrier de Mario », une bulle apparaît avec une phrase de Mario à l'accent italien (10 phrases, « Mamma mia ! », « Valentino ? Jamais vu, je te jourre ! »…), la moustache frétille et un petit bruit se joue. La description de l'article dans la boutique le dit.
- Fichiers : `2026/js/evenements.js` (`MCMOTS`, `mcMarioParle()`), `2026/css/12-gags.css` (`.mc-bul`), `2026/js/jours.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Mario sans SMS, et tout au kazoo (version 1797166680)

- Déco « Paris avec Mario » : les faux SMS de la maman de Valentin sont supprimés, avec leur code, leurs styles et le texte de l'article dans la boutique. Il reste le titre « Calendrier de Mario » avec le béret, la moustache et la tour Eiffel. Le champ `S.mcSms` reste dans les sauvegardes, mais il ne sert plus.
- Malus du kazoo (dé du destin) : la chanson « Vive le vent » est supprimée. Ce jour-là, **toutes** les musiques passent au kazoo :
  - les musiques synthétisées (calendrier, jeux, thèmes : `MUS`) et la boîte à musique de l'album, en notes nasillardes qui tremblent ;
  - les chansons importées (musiques des jours et des boss dans le lecteur `YTM`, musique de l'album), qui passent dans un filtre kazoo.
- Sur iPad / iPhone, ce jour-là seulement, les chansons importées passent par le moteur audio pour pouvoir être mises au kazoo : écran verrouillé, elles peuvent se couper. Tout redevient normal au prochain lancement de l'appli après ce jour.
- Fichiers : `2026/js/evenements.js`, `2026/js/jours.js`, `2026/css/12-gags.css`, `2026/js/musique.js`, `2026/js/album.js`, `2026/js/musiques-jeux.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Dé du destin à 20 faces : 10 bonus, 10 malus (version 1797165738)

- Le dé du 19 a maintenant 20 faces. Avant de lancer, Célestine voit la liste complète (bonus en vert, pièges en rouge). Elle n'a qu'un lancer : la lumière saute de ligne en ligne, ralentit, puis s'arrête sur la face tirée.
- 🍀 Bonus :
  - pack Picross : 10 nouveaux niveaux bonus dans la case du 10 (dé, chaussette, flocon, pingouin, couronne, papillon, tortue, parapente, fourmi, escargot), tous vérifiés résolubles sans deviner ;
  - pack Colony Flow : 10 nouveaux niveaux de fourmis dans la case du 2, du plus facile au plus dur (un cœur, le chocolat chaud, le cadeau, la pizza, le bonhomme de neige, le chat, la tour Eiffel, le Teide, la couronne de l'Avent, la fourmi), tous vérifiés résolubles ;
  - boutique -30 % jusqu'au prochain achat ;
  - un bon gratuit au choix ;
  - points ×3 ;
  - jackpot +100 ⭐ ;
  - +10 💎 ;
  - labo en turbo (tout ce qui tourne est fini, réparations gratuites dans la journée) ;
  - 5 tours de roue gratuits ;
  - bon « J'ai raison ».
- 💀 Malus :
  - boutique +30 % jusqu'au prochain achat ;
  - amende -50 ⭐ (on ne descend jamais sous 0) ;
  - boutique inversée (le prochain bon acheté devient « Célestine doit à Valentin : … ») ;
  - boutique cadenassée (code à 4 chiffres, un chiffre caché en tout petit dans chacun des onglets Calendrier, Labo, Album et Trésors, avec 1 à 4 points en dessous pour l'ordre) ;
  - pickpocket enragé (3 attaques dans la journée, sans passer par le suivi) ;
  - étoiles gagnées divisées par 2 ;
  - « Valentin doit te sucer les pieds » (bandeau jusqu'à « C'est fait », visible dans le suivi) ;
  - kazoo (« Vive le vent » au kazoo toute la journée) ;
  - Valentin prend le contrôle 1 h (titre, têtes qui flottent, blagues nulles) ;
  - retour à l'envoyeur (le dernier bon repart, remboursé à moitié ; sans bon, c'est le prochain acheté ce jour-là).
- Supprimé : les 6 anciennes faces, le dé à points et l'écran à l'envers (`evFlip`, `EVPIP`, `evPips`), ainsi que leurs styles et traductions.
- Fichiers : `2026/js/evenements.js`, `2026/js/boutique.js`, `2026/js/tresors.js`, `2026/js/labo.js`, `2026/js/roue-casino.js`, `2026/js/calendrier.js`, `2026/js/pickpocket.js`, `2026/js/musique.js`, `2026/js/jeu-du-jour.js`, `2026/js/jeux/j10-picross.js`, `2026/js/jeux/j02-colony-flow.js`, `2026/js/jours.js`, `2026/js/langue-anglais.js`, `2026/css/12-gags.css`, `2026/css/02-mini-jeux.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Dé du destin : -30 % / +30 % jusqu'au prochain achat (version 1797153314)

- Correction de la version précédente, à la demande de Valentin :
  - face bonus 🛍️ = la boutique à **-30 % jusqu'au prochain achat** (avant : -50 % toute la journée) ;
  - face piège 💸 = la boutique à **+30 % jusqu'au prochain achat** (avant : +40 %).
- Le premier bon acheté arrête la réduction comme la hausse (`S.evDe.paye`). Sans achat, l'effet s'arrête de toute façon à la fin du 19.
- Fichiers : `2026/js/evenements.js` (`EVDE`, `evDePrix`, bandeaux), `2026/js/boutique.js` (`buy`), `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Dé du destin : -50 % et +40 % (version 1797152163)

- Face bonus 🛍️ : la boutique passe de -30 % à **-50 %** (toujours toute la journée du 19).
- Face piège 💸 : les prix ne sont plus doublés mais **augmentent de 40 %** (toujours jusqu'au prochain achat).
- Textes du dé, bandeaux et traduction anglaise mis à jour.
- Fichiers : `2026/js/evenements.js` (`EVDE`, `evDePrix`, bandeaux), `2026/js/boutique.js` (commentaires), `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Labo : les machines avaient disparu (version 1797146634)

- Bug : depuis les décos du Marché de Noël, le style des décos (classe `.mc`, cachée par défaut) avait le même nom que les machines du labo. Résultat : toutes les machines du labo étaient invisibles. Les décos utilisent maintenant leur propre classe `.mcdeco`, et les machines réapparaissent.
- Fichiers : `2026/js/evenements.js` (`evDeco`), `2026/css/12-gags.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Panne de courant : plus d'étoiles (version 1797146454)

- L'escape game de la panne (jeu des fusibles, le 22) ne donne plus d'étoiles : avant, c'était 60 ⭐, plus 20 si le monstre n'avait volé aucune pile. Le bilan de fin (temps, piles volées, donuts, mots doux) reste, sans le « +… ⭐ ».
- Fichiers : `2026/js/evenements-panne.js` (`evPanneLumiere`), `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Marché de Noël : graphismes des 5 décos refaits (version 1797146185)

- 🌋 Tenerife : Teide en relief (côté soleil / côté ombre, coulées de neige), soleil couchant avec rayons, vraie mer de nuages en boules (dessus rose, dessous violet), parapente à caissons, colline au premier plan avec nous deux qui regardons le coucher de soleil (petit cœur). Cases fermées en roche noire avec une vraie fissure de lave qui brille ; cases réussies = plage (sable doré, écume, mer turquoise) ; tampons devenus de vrais timbres dentelés.
- 🪴 Plante : feuilles dessinées (nervures, deux verts), pot en terre cuite avec rebord, terre et étiquette cœur, bouton de fleur puis vraie fleur rose qui s'ouvre le 24.
- 🧦 Chaussettes : tricot en mailles, revers en laine bouclée, rayures, flocon brodé, grelots dorés.
- 🍕 Pizzas : croûte dorée, fromage fondu, pepperoni brillants, olives, basilic ; tache de sauce derrière la pizza géante, « SPLAT ! » sur une ligne.
- 👨 Mario : béret sur « Mario », moustache à guidon (dégradé, reflets), petite tour Eiffel dorée.
- Fichiers : `2026/js/evenements.js` (`MCTEN`, `mcChaus`/`MCCHAUS`, `mcPizzaSvg`, `mcPizza`, `MCMOUST`, `MCBERET`, `MCTOUR`, `mcMarioTitre`, `mcPlante`), `2026/css/12-gags.css`, `2026/index.html`, `2026/version.json`.

---

## 2026-12-13 · Marché de Noël : 5 décos-souvenirs choisies par Valentin (version 1797118999)

- Les décos d'avant (gui, chat, boule à neige, Lyon, petits mots des chaussettes) sont supprimées. Les 5 nouvelles (50 à 100 ⭐, sans étoiles) ont chacune leur place, pour pouvoir toutes les activer ensemble :
  - 🌋 Tenerife (100 ⭐) : fond coucher de soleil sur le Teide au-dessus de la mer de nuages, ciel étoilé avec étoiles filantes, parapente qui passe ; cases en roche volcanique (lave dans les fissures), case du jour en mer turquoise, tampons des activités du voyage (plage, tortues, Teide, étoiles, Siam Park, canyoning, Anaga, Santiago, Masca, parapente) sur les cases ouvertes.
  - 🪴 La plante du premier message (75 ⭐) : grimpe autour de la grille, 2 feuilles par jour réussi, une fleur le 24.
  - 🧦 Nos chaussettes brodées (50 ⭐) : en haut à droite, sans les petits mots.
  - 🍕 La pluie de pizzas des 1 an (75 ⭐) : quand une case s'ouvre, il pleut des pizzas et une géante fait « SPLAT ! ».
  - 👨 Paris avec « Mario » (60 ⭐) : le titre devient « Calendrier de Mario » avec une moustache, et 2 fois par jour au plus un faux SMS de la maman de Valentin (« Alors, c'est bien Paris avec Mario ? ») avec des réponses drôles.
- Fichiers : `2026/js/evenements.js`, `2026/js/calendrier.js` (pluie de pizzas à l'ouverture), `2026/js/jours.js` (`SHOP`), `2026/js/langue-anglais.js`, `2026/css/12-gags.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-13 · Panne sans aide, calendrier dans le noir, cadeau de Noël le 18 (version 1797117878)

- Panne de courant : plus aucune aide. Pépin ne dit plus où chercher ni quoi faire (seulement de l'ambiance), plus d'indices automatiques, le bandeau ne donne plus de consigne (juste la progression), l'horloge et les tasses ne donnent plus les chiffres (il faut regarder et compter), la porte du tableau ne dit plus « encre invisible ».
- Pendant la panne (22 déc., 21 h → minuit), tant que le courant n'est pas rallumé, tout le calendrier est noir (on ne peut rien faire d'autre) avec seulement le bouton « 🔦 Rallumer la lumière ».
- Nouvel événement le vendredi 18 décembre (jour sans événement) : « Un colis est arrivé au commissariat ! » ; le cadeau de Noël de Valentin apparaît dans la boutique comme bon à 400 ⭐ et y reste ensuite.
- Fichiers : `2026/js/evenements-panne.js`, `2026/js/evenements.js`, `2026/js/boutique.js`, `2026/css/12-gags.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-13 · Nouvelles décos du Marché de Noël + panne plus fluide (version 1797117188)

- Marché de Noël (15 déc.) : les 5 anciennes décos (village, sapin, traîneau, aurore, guirlande) sont supprimées (code, styles, traductions). À la place, 5 décos qui ont du sens pour eux, moins chères (25 à 60 ⭐) et qui réagissent au toucher : 🌿 branche de gui (bisou compté), 🐈 le chat du commissariat qui dort sur les onglets (ronronne ou boude), 🧦 nos chaussettes brodées C et V (un petit mot de Valentin par jour), 🔮 boule à neige avec notre photo (on la secoue), 🕯️ Lyon illuminé pour la Fête des Lumières (Fourvière qui change de couleur, tour métallique, Vieux Lyon, lumignons). Aucune ne donne d'étoiles.
- Panne de courant : beaucoup plus fluide (image du noir plus légère, plus d'animations dans le grand décor, éclair sans calque de fusion, lampe qui suit le doigt en douceur) ; vraies animations : le tiroir s'ouvre et les objets sautent dehors, l'anse du cadenas se lève puis le cadenas tombe du tableau, les piles du classeur s'envolent ; tiroir fermé = il se coince et cliquette.
- Fichiers : `2026/js/evenements.js`, `2026/js/evenements-panne.js`, `2026/js/jours.js` (`SHOP`), `2026/js/boutique.js`, `2026/js/langue-anglais.js`, `2026/css/12-gags.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-13 · Happy Hour du casino : bonus plafonné à 100 ⭐ (version 1797116423)

- Avec des gains ×2 sans limite, miser sur rouge/noir rapportait à coup sûr (l'économie du jeu explosait). Maintenant les gains sont toujours doublés, mais le bonus total de la journée est plafonné à 100 ⭐ (`EVCASMAX`, compté dans `S.evCas`). Une fois les 100 ⭐ de bonus atteints, le casino redevient normal ; le bandeau montre le bonus restant, l'annonce le dit.
- `evCasinoX()` supprimé, remplacé par `evCasinoBonus()` / `evCasinoReste()`.
- Fichiers : `2026/js/evenements.js`, `2026/js/roue-casino.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-12 · Panne de courant : l'escape game refait en beaucoup mieux (version 1797115718)

- Graphismes : bureau de Pépin redessiné (dégradés, lambris, parquet en perspective, rideaux, neige qui tombe derrière la fenêtre, plafonnier qui se balance, machine à café, sapin), nouveau monstre tout poilu (yeux qui clignent et suivent la lampe, pattes qui marchent), lumière de la lampe chaude avec rayon de lune, pièce qui remplit tout l'écran (la caméra suit la lampe sur téléphone).
- Nouveautés : éclairs avec tonnerre qui illuminent la pièce, bouton 📸 Flash (fait fuir le monstre, coûte des piles), lampe UV 🟣 trouvée dans le tiroir qui révèle l'encre invisible (l'ordre des disjoncteurs, tiré au hasard à chaque partie, et 3 mots doux), 5 donuts de Pépin cachés dans le noir (pour le plaisir), le monstre accélère avec le temps et peut surgir de derrière le bureau, bords rouges + cœur qui bat quand il est tout près, sons (vent, tic-tac, pas, grognements, tonnerre), cadenas avec molettes, 5 étapes dans le bandeau, fin avec les lumières qui se rallument une à une et un bilan (temps, piles volées, donuts, mots doux). Récompense inchangée (60 ⭐, +20 sans pile volée).
- Fichiers : `2026/js/evenements-panne.js`, `2026/css/12-gags.css` (anciens styles de la panne retirés), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-12 · Picross bonus : reprise des étoiles encore plus sûre (version 1797114298)

- `pcRetire()` ne reprend QUE les 15 ⭐ de chaque niveau bonus payé par l'ancienne version (une seule fois par niveau, liste `S.pcRep`), même si un appareil pas encore à jour remarque un niveau déjà fait. Rien d'autre n'est touché : étoiles des jours, boss, casino, œufs… restent. Le suivi reçoit la liste exacte des niveaux repris.
- Fichiers : `2026/js/jeux/j10-picross.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-12 · Picross bonus : plus d'étoiles, et celles gagnées sont reprises (version 1797114194)

- Les niveaux bonus du Picross ne rapportent plus rien (« pour le plaisir » dans le menu et à la fin d'un niveau).
- Les étoiles déjà gagnées avec eux sont reprises une seule fois au démarrage de l'appli (`pcRetire()`) : 15 ⭐ par niveau marqué par l'ancienne version (`S.pcBon[k] = 1`, passé à 2). D'après le suivi, Célestine en avait réussi 16 (sapin → bague) : −240 ⭐. Le suivi reçoit une ligne « Étoiles des niveaux bonus du Picross reprises ».
- Fichiers : `2026/js/jeux/j10-picross.js`, `2026/js/demarrage.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-11 · Rejouer les auditions déjà réussies (version 1797015701)

- Dans la case d'un boss déjà battu, nouveau bouton « 🔁 Rejouer l’audition de … (pour le plaisir, sans conséquence) ». Gagner ou perdre ne change rien à la partie : pas d'essai compté, pas de vidéo, pas d'aveu, pas de succès. Si elle perd, elle peut recommencer tout de suite. Ton suivi reçoit « rejoué pour le plaisir » et le résultat.
- Fichiers : `2026/js/boss/boss.js` (`bossBtn`), `2026/js/boss/lancement.js` (`launchBoss(d, 2)`, `bossResult`, `bossRetry`), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-11 · Picross : 12 niveaux bonus de plus, plus durs (version 1797006357)

- 12 nouveaux niveaux (32 en tout), sur leurs souvenirs à eux deux, et plus grands : 20×20 (part de pizza, vernis à ongles, brique de Lego, gélule, crêpe dans la poêle) puis 25×25 (volcan de Tenerife, skis, guitare de rock, métro de Lyon, monstre du Loch Ness, notre tour du monde, cœur « C V »). Toutes vérifiées résolubles sans deviner.
- Grilles 25×25 : cases plus serrées (classe `.big`) pour tenir sur un téléphone, et grille plus grande (jusqu'à 640 px) sur l'iPad.
- Fichiers : `2026/js/jours.js` (`LVD.pics`), `2026/js/jeux/j10-picross.js` (`PCBON`, `PCNOMS`, taille des cases), `2026/css/02-mini-jeux.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-11 · Picross : 20 niveaux bonus (version 1797004605)

- Une fois le jour 10 réussi, un bouton « 🧩 Niveaux bonus (x / 20) » ouvre une grille de 20 niveaux, du 10×10 au 20×20 : les 9 dessins déjà prêts mais jamais joués (sapin, cadeau, cœur, cloche, étoile, bonhomme, renne, chalet, bonnet) + 11 nouveaux (tasse, lunettes, croix de pharmacie, avion, cadenas, chat, bague, bracelet au cœur rose, montagne au soleil, appareil photo, tour Eiffel). Chaque grille a été vérifiée : elle se résout avec les nombres seuls, sans deviner.
- Un niveau réussi montre son dessin dans le menu ; +15 ⭐ la première fois (gardé dans `S.pcBon`). 3 validations fausses permises par niveau, comme le jeu du jour.
- Fichiers : `2026/js/jours.js` (`LVD.pics`), `2026/js/jeux/j10-picross.js`, `2026/js/jeu-du-jour.js` (bouton, message de fin), `2026/css/02-mini-jeux.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-09 · Le boss Edgar passe du 11 au 10 décembre (version 1796856244)

- L'audition d'Edgar (tacos express) arrive maintenant le jour 10, après le Picross ; le jour 11 (Simontagne) n'a plus de boss.
- Changé partout : `BRULES`, `BOSSD`, `bossCfg`, `BTAUNT` (boss.js), musique du boss (la chanson « b11 » du fichier mystère reste utilisée), scènes `b10`/`w10` (« Jour 10. »), `AUD` et la pièce du ticket de tacos (arrive le 10), aveu `a11` (lié au jour 10), vitrine (tacos gagnés au 10), succès « Sauce fromagère », suivi de Valentin. Fichier renommé `js/boss/j10-edgar-tacos.js`.
- Fichiers : `2026/js/boss/boss.js`, `lancement.js`, `boss-final.js`, `j10-edgar-tacos.js`, `2026/js/histoire.js`, `2026/js/enquete/suspects-pieces.js`, `2026/js/tresors.js`, `2026/js/succes.js`, `2026/js/musiques-jeux.js`, `2026/js/fichiers.js`, `suivi/index.html`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-12-09 · Flèches en fuite sans chrono (version 1796810261)

- Le jour 9 n'a plus de limite de temps : plus de chrono par niveau, plus de « ⏱️ … s » sur la bannière des niveaux, règle mise à jour (« sans limite de temps »). Les 3 cœurs restent.
- Fichiers : `2026/js/jeux/j09-fleches-en-fuite.js`, `2026/js/jours.js`, `2026/index.html`, `2026/version.json`.
## 9 décembre 2026 · version 1796809014
- **Correction urgente : le calendrier n'affichait plus rien.** Le fichier de l'escape game (`js/evenements-panne.js`) déclarait un nom global `PH` (taille de la pièce) déjà utilisé par les dessins des photos du dossier (`PH` dans `js/enquete/suspects-pieces.js`) : le navigateur refusait le fichier et l'appli ne se lançait plus. Noms renommés `EPW`, `EPH`, `EPQ`.
- `outils/verifier.py` vérifie maintenant aussi tous les fichiers JS chargés ensemble (point 5) : un nom en double déclaré sur une ligne de suite (« const A = 1,\n  B = 2 ») est désormais repéré avant de pousser.
- Fichiers : `2026/js/evenements-panne.js`, `outils/verifier.py`, `2026/index.html`, `2026/version.json`.

## 9 décembre 2026 · version 1796808222
- **Mini-jeux de la neige et de la panne : visuel et animations améliorés.**
  - Voiture de Pépin : ciel étoilé avec lune, cône de lumière du réverbère (neige sur sa tête), reflets sur la carrosserie et sur les vitres, jantes à rayons ; l'outil (🧹 ⛏️ 🪟 🔥) suit le doigt et frotte quand on appuie ; la neige vole en arc (mottes pour la pelle, copeaux de glace pour le grattoir) ; une zone finie fait jaillir des étoiles et sa pastille saute ; deux couches de flocons (petits au loin, gros et flous devant) ; finale : phares qui s'allument avec leur faisceau, gros « VROUM ! » / « VROOOUUUM !! » façon BD, la voiture tremble et fume, « POF », puis elle s'affaisse (calée).
  - Escape game : faisceau de lampe en cône qui part de la main de Célestine (main + lampe dessinées, qui visent le doigt), poussière qui flotte dans la lumière, vignette sombre, onde à chaque toucher ; le monstre a une ombre, respire quand il est immobile, se tord de rire quand il vole les piles, soulève un nuage de poussière quand il fuit ; les molettes du cadenas défilent, le tableau fait des étincelles quand ça disjoncte, la batterie clignote quand elle est faible ; à la fin, les lumières se rallument une à une en grésillant (plafonnier, lampe de bureau, machine à café) et des cœurs entourent Valentin démasqué.
- Fichiers : `2026/js/evenements-neige.js`, `2026/js/evenements-panne.js`, `2026/css/12-gags.css`, `2026/index.html`, `2026/version.json`.

## 9 décembre 2026 · version 1796807905
- **Tempête de neige et panne de courant refaites en vrais mini-jeux** (Valentin trouvait les versions d'avant trop simples, et l'écran bougeait en grattant). Les deux s'ouvrent en plein écran (plus rien ne bouge derrière), depuis l'annonce ou un bouton flottant (« ❄️ Libérer Pépin de sa voiture », « 🔦 Rallumer la lumière ») tant qu'ils ne sont pas finis.
  - **❄️ Déneige la voiture de Pépin** (`js/evenements-neige.js`, nouveau) : Pépin est coincé dans sa petite voiture bleue ensevelie (nuit, immeubles, réverbère, neige qui tombe). 4 outils : 🧹 balai (toit, capot, coffre), ⛏️ pelle (congères des roues), 🪟 grattoir (givre des vitres), 🔥 dégivrant (rester appuyé sur la serrure gelée). Le mauvais outil fait réagir Pépin (« PAS LA PELLE SUR MA CARROSSERIE ! »). La neige retombe si on traîne. Sous la neige : les clés (obligatoires), le chat de Pépin et un mot de Valentin. Une fois la vitre grattée, on voit Pépin dedans. À la fin, il démarre… et cale. 40 ⭐ + 10 ⭐ par surprise. Fait : `S.evNg`.
  - **⚡ Escape game dans le noir** (`js/evenements-panne.js`, nouveau) : le bureau de Pépin dessiné (fenêtre, horloge arrêtée, tableau en liège, affiche « Employé du mois », tableau électrique cadenassé, classeur, plante, bureau avec tasses, machine à café). Lampe torche aux piles qui s'usent. Énigmes : post-it du code (heure de l'horloge, nombre de tasses, nombre de pattes du monstre), cadenas à 3 molettes, clé cachée dans la plante (on la secoue), tiroir (fusible + piles), puis 3 disjoncteurs dans l'ordre 💡 → 🎄 → ☕. Pépin, coincé dans l'ascenseur, parle au talkie-walkie (indices si on bloque 40 s). Un vrai monstre poilu violet (corps entier, pattes, cornes, pupilles qui suivent la lampe) avance dans le noir ; éclairé, il fige puis s'enfuit ; s'il atteint Célestine, il vole des piles. À la fin, la lumière revient et le monstre enlève sa tête : c'était Valentin. 60 ⭐ (+20 si aucune pile volée). Sur téléphone, la pièce est zoomée et la caméra suit la lampe.
  - Supprimés : les cases enneigées, le givre à gratter, l'ancienne panne (bougie, piles, chat, interrupteur) et leurs styles et traductions ; `S.evNz` n'est plus utilisé.
- Fichiers : `2026/js/evenements-neige.js` et `2026/js/evenements-panne.js` (nouveaux), `2026/js/evenements.js`, `2026/js/fichiers.js`, `2026/js/calendrier.js`, `2026/css/12-gags.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 9 décembre 2026 · version 1796773044
- **Événements spéciaux, suite des retours de Valentin :**
  - **Casino (Happy Hour) : le coffre de Pépin est supprimé** (plus que les gains ×2). Code, styles et traductions retirés ; le champ `S.evJack` n'est plus utilisé.
  - **Dates échangées : Marché de Noël le mar. 15, panne de courant le mar. 22 (21 h → minuit).**
  - **Tempête de neige : givre à gratter.** L'écran gèle petit à petit (fougères de givre qui partent des bords, paillettes de glace), on le gratte au doigt ou à la souris, il repousse doucement ; écran gratté presque en entier une première fois = « pare-brise impeccable » (+15 ⭐). Les cases à déneiger et le cadeau restent.
  - **Panne de courant refaite (la lampe buggait sur iPad) :** le noir est dessiné dans un canvas qui prend le toucher, la lampe suit bien le doigt. Dans le noir : une bougie (allumée, elle éclaire son coin et vacille), des piles (lampe plus grande), le chat de Pépin (yeux qui brillent et clignent ; touché 3 fois, il va s'asseoir à côté du tableau électrique) et le tableau électrique avec 3 disjoncteurs (Lumières, Sapin, Café de Pépin, qui saute tant que les autres ne sont pas relevés). Bandeau d'objectif + objets trouvés, bouton « Plus tard » (10 min de répit). Récompense : 40 ⭐ + 10 ⭐ par objet trouvé, dans une belle fenêtre.
  - **Marché de Noël : 5 décorations rares, dessinées et animées** : 🏘️ Village de Noël en bas de l'écran (fenêtres allumées, cheminées qui fument, réverbère) 180 ⭐, 🎄 Grand sapin illuminé (boules qui scintillent, étoile, cadeaux) 150 ⭐, 🛷 Traîneau du Père Noël doré avec ses rennes et une traînée d'étoiles 140 ⭐, 🌌 Aurore boréale (4 voiles striés) 120 ⭐, 💡 Guirlande d'ampoules suspendue 90 ⭐. Elles se cachent pendant les jeux.
- Fichiers : `2026/js/evenements.js`, `2026/js/jours.js` (`SHOP`), `2026/css/12-gags.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 9 décembre 2026 · version 1796772043
- **Menu triche : « 🎉 Événements spéciaux »** avec un petit calendrier (7 → 27 décembre) qui montre d'un coup d'œil tous les événements (soldes, neige, Happy Hour, panne, vacances, dé, bébé, marché) et le jour d'aujourd'hui. Toucher un jour (ou un bouton de la liste) force l'événement **sur cet appareil seulement** (clé `avent_evt` du localStorage), le remet à zéro pour pouvoir le revoir, puis l'appli redémarre ; « ↩️ Revenir à la date réelle » annule. Les soldes peuvent aussi être forcées.
- Fichiers : `2026/js/evenements.js` (`evAdmin()`, `evForce()`, `EVCAL`, `EVF` lit aussi `avent_evt`), `2026/js/admin.js`, `2026/js/boutique.js` (`soldes()`), `2026/js/langue.js` (mode bébé forcé), `2026/css/12-gags.css` (`.evadm`), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 9 décembre 2026 · version 1796771848
- **Soldes : le bon surprise devient 🥞 « Une soirée crêpes faites par Valentin » (100 ⭐)**, à la place du petit-déjeuner au lit (demande de Valentin).
- Fichiers : `2026/js/boutique.js` (`SOLDES.extra`), `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 9 décembre 2026 · version 1796771764
- **Événements spéciaux : tout le graphisme refait, plus professionnel.**
  - Fenêtres d'événement (`evCarte()`) : en-tête en dégradé aux couleurs de l'événement (`EVTH`), petit bandeau « Événement spécial · aujourd'hui seulement », étoiles qui scintillent, grand pictogramme dans un médaillon, titre en serif, gains dans une pastille dorée (`.evgain`).
  - Bandeaux des écrans (`evBandeau()`) : pictogramme rond, titre, sous-titre, bouton intégré (Happy Hour, Valentin en vacances, dé du destin).
  - Réponse automatique de Valentin présentée comme un vrai mail (De / Objet).
  - Dé du destin : vrai dé à points qui roule, les 6 faces affichées (3 vertes, 3 rouges), la face tirée mise en avant et une carte « Porte-bonheur » / « Piège ».
  - Coffre de Pépin : coffre-fort dessiné, la molette tourne puis la porte s'ouvre sur le sac d'or.
  - Tempête de neige : neige plus réaliste sur les cases (relief, grains), petite gerbe de neige à chaque coup de pelle.
  - Panne de courant : lampe torche à lumière chaude, interrupteur avec vis, aide « Promène ta lampe… » en bas de l'écran.
  - Marché de Noël : chalet avec toit en bois enneigé et guirlande, articles marqués « Édition limitée ».
  - Boutique de Gérald : étiquette « ✍️ Étiquette de Gérald » et prix réécrits à la main.
- **Soldes : le bon « Une soirée où Valentin dit oui à tout » est remplacé par 🥐 « Un petit-déjeuner au lit » (90 ⭐)** (demande de Valentin).
- Fichiers : `2026/js/evenements.js`, `2026/js/boutique.js`, `2026/css/12-gags.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796770261
- **Dé du destin : le piège « prix doublés » dure jusqu'au prochain achat** (et plus 1 heure, qu'il suffisait d'attendre). Le premier bon acheté au prix double arrête le piège (`S.evDe.paye`).
- Fichiers : `2026/js/evenements.js`, `2026/js/boutique.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796770224
- **Événements spéciaux automatiques** (validés par Valentin), nouveau fichier `js/evenements.js`. Chacun se lance tout seul à sa date (heure de Paris), avec une annonce une fois (`S.evVu`) et un message dans le suivi :
  - **Ven. 11 · ❄️ Tempête de neige** : grosse neige qui tombe, toutes les cases du calendrier sont sous la neige ; toucher une case la déneige (3 coups, ou la frotter à la souris) avant qu'elle s'ouvre ; une case au hasard cache un cadeau de 30 ⭐ (`S.evNz`).
  - **Dim. 13 · 🍸 Happy Hour au casino** : le casino ouvre en avant-première ce jour-là, gains ×2 (roulette, machine à sous, roue de la chance), et le coffre de Pépin s'ouvre une fois gratuitement (60 à 150 ⭐, `S.evJack`).
  - **Mar. 15, 21 h → minuit · ⚡ Panne de courant** : l'appli est dans le noir, une lampe torche suit le doigt / la souris, il faut trouver l'interrupteur caché (+25 ⭐, `S.evPanne`). Pas pendant un jeu, une scène ou une fenêtre.
  - **Jeu. 17 · 🏖️ Valentin en vacances** : réponse automatique « Valentin est absent », la boutique est tenue par le brigadier Gérald qui se trompe dans les prix (-50 %, oubli d'un zéro, prix en francs, +1 zéro, « c'est la TVA »…).
  - **Sam. 19 · 🎲 Le dé du destin** : un seul lancer ; 3 faces bonnes (points ×3 toute la journée, boutique -30 %, +40 ⭐) et 3 pièges (le chat de Pépin vole 15 ⭐, prix des bons doublés jusqu'à son prochain achat, écran à l'envers 5 min) (`S.evDe`).
  - **Lun. 21 · 👶 Mode bébé** : scène « Imprévu au commissariat » : Pépin a une « réunion » (serviette de plage sous le bras), son fils Pépin junior (3 ans et demi, tout petit) le remplace ; puis tout le calendrier parle comme un bébé (« Calendwier », « Bons à ésanzer »…), sauf dans les jeux et les scènes (`js/langue.js`, `STORY.bebe`).
  - **Mar. 22 · 🎄 Marché de Noël** : un chalet dans la boutique vend 3 décos rares ce jour-là seulement (🌌 aurore boréale 120 ⭐, 💡 guirlande lumineuse 90 ⭐, 🛷 traîneau du Père Noël 150 ⭐) ; achetées, elles restent et s'allument/s'éteignent comme les autres décos.
  - Version de test : ajouter `&evt=neige` (ou casino, panne, vacances, de, bebe, marche) à l'adresse pour forcer un événement.
- Fichiers : `2026/js/evenements.js` (nouveau), `2026/js/fichiers.js`, `2026/js/langue.js`, `2026/js/histoire.js`, `2026/js/cinematiques.js` (effets `eout`, `fils`), `2026/js/menu-demarrer.js`, `2026/js/interface.js`, `2026/js/calendrier.js`, `2026/js/boutique.js`, `2026/js/roue-casino.js`, `2026/js/jours.js` (3 décos du marché dans `SHOP`), `2026/css/12-gags.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796769239
- **Soldes de Noël ouvertes dès maintenant** (demande de Valentin) : elles commencent ce soir, le 8, au lieu du 9, et finissent toujours le 11 à minuit. L'annonce s'affiche dès ce soir (puis une fois le 9 et une fois le 10), le goûter est en rupture le 8 et le 9, la vaisselle « 3e offert » compte les achats depuis le 8. Plus de cas à part pour la version de test.
- Fichiers : `2026/js/boutique.js` (`SOLDES.du`, `soldes()`), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796769036
- **Soldes de Noël : Célestine est prévenue.**
  - Pastille rouge et dorée « SOLDES » (penchée, qui palpite) sur l'onglet 🛍️ Boutique pendant les soldes.
  - Une fois par jour de soldes (le 9, puis le 10), une fenêtre les annonce dès que rien d'autre n'est ouvert (pas de scène, de fenêtre, de menu ni de jeu, et pas si elle est déjà dans la boutique) : mini-banderole « SOLDES DE NOËL » avec le compte à rebours, « Massage à -50 %, ciné à -30 %… et un bon surprise », « Le patron est devenu fou. Ne lui dis pas. », boutons « 🛍️ Voir les soldes » et « Plus tard ». Les jours déjà annoncés sont gardés dans le nouveau champ `S.solVu`. Le suivi reçoit « Voit l'annonce des soldes de Noël ».
- Fichiers : `2026/js/boutique.js` (`solOnglet()`), `2026/js/interface.js` (appel dans `render()`), `2026/index.html` (pastille `#sbdg`), `2026/css/01-base.css`, `2026/css/02-mini-jeux.css`, `2026/js/langue-anglais.js`, `2026/version.json`.

## 8 décembre 2026 · version 1796768703
- **Soldes de Noël : nouvelle banderole et prix fou pour l'Écosse.**
  - Banderole refaite : bords en sucre d'orge, cadre doré, « Opération spéciale », grand titre doré « SOLDES DE NOËL », « Jusqu'à -50 % · 48 h seulement », petites étoiles qui scintillent, compte à rebours en cases blanches (heures, minutes, secondes, à la seconde près) et ruban qui défile en bas (« Le patron est devenu fou · Tout doit disparaître · Valentin n'a pas été consulté · Stocks très limités »).
  - « Bon pour : Valentin ne part pas en Écosse » pendant les soldes : 9 999 € barré → **999 999 €**, étiquette dorée « +9 900 % », « Prix spécial soldes » (la page de paiement affiche aussi 999 999,00 €). Revient à 9 999 € après les soldes.
- Fichiers : `2026/js/boutique.js` (`SOLDES.ecosse`, `ecoPrix()`, `solCases()`), `2026/css/01-base.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796768610
- **Boutique : soldes de Noël pendant 2 jours (mercredi 9 et jeudi 10 décembre).** Validé par Valentin. Tout s'arrête tout seul le 11 à minuit (heure de Paris) ; les bons achetés restent. Dans la version de test, les soldes sont déjà visibles.
  - Bandeau rouge qui défile « 🎄 SOLDES DE NOËL · 48 H SEULEMENT · Le patron est devenu fou 🎄 » + compte à rebours.
  - Prix barrés : massage -50 % (75 ⭐, « Offre limitée : les mains de Valentin fatiguent vite »), ciné -30 % (175), escape game -25 % (340), Lego mystère -20 % (280, « Plus que 1 en stock ! 🔥 N personnes regardent cet article », le nombre bouge), repas -10 % (225), série -5 % (142), Écosse -1 % (495, « On ne pourra pas dire qu'on n'a pas fait d'effort »).
  - Vaisselle : 2 achetés = le 3e offert (« Valentin n'a pas été consulté »). Resto : « Prix négocié par Pépin », 450 barré réécrit 450 (« Il a essayé »).
  - Goûter surprise en rupture le 9 (« Valentin a tout mangé 🧁 »), un seul en stock le 10.
  - Bon en plus seulement pendant les soldes : 🙋 « Une soirée où Valentin dit oui à tout » (120 ⭐).
  - Les achats pendant les soldes arrivent dans le suivi avec « pendant les soldes 🏷️ ».
- Fichiers : `2026/js/boutique.js` (`SOLDES`), `2026/css/01-base.css` (`.solban`, `.soltag`…), `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796766535
- **Flèches en fuite (jour 9) : tout l'aspect graphique refait, plus propre.**
  - Plateau : un vrai quadrillage de cases arrondies (au lieu des petits points), fond dégradé et bord plus net.
  - Flèches : corps plus fin, pointe en triangle arrondi qui rejoint bien le corps, petite queue dans la dernière case (fini les flèches d'une case réduites à un point + un triangle). Plus d'ombre floue sur chaque flèche (c'était lourd sur iPad).
  - Couleurs : nouvelle palette plus vive, et deux flèches qui se touchent n'ont plus jamais la même couleur ; deux flèches à cadenas n'ont jamais la même couleur.
  - **Bug corrigé :** un bout de la flèche apparaissait à la sortie d'un portail (le tracé repartait de zéro après le portail). Le tracé est maintenant coupé en morceaux, chacun avec son propre décalage.
  - Portails dessinés (anneaux de couleur qui tournent) au lieu de l'émoji 🌀, miroirs plus nets, bombes / clés / cadenas plus petits, chiffre du gel discret dans le coin sur une flèche d'une seule case.
- Fichiers : `2026/js/jeux/j09-fleches-en-fuite.js`, `2026/css/02-mini-jeux.css`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796763556
- **Flèches en fuite (jour 9) : la glace refaite en vrai tube de glace.** Une flèche gelée n'est plus couverte de carrés : elle est prise dans un tube de glace qui suit tout son corps, avec un bord blanc brillant, du givre sur le pourtour intérieur, des éclats de givre et de petites étoiles qui scintillent. La glace est translucide : on voit la couleur et la pointe de la flèche dessous. Le chiffre du gel est maintenant au bout de la queue, pour ne plus cacher la pointe. Les anciens glaçons carrés sont supprimés.
- Fichiers : `2026/js/jeux/j09-fleches-en-fuite.js` (`glace()`, motif `agelP`), `2026/css/02-mini-jeux.css`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796763398
- **Flèches en fuite (jour 9) : nouvelle texture de glace.** Chaque case d'une flèche gelée est un vrai bloc de glace : dégradé givré blanc-bleu, petites fissures, reflet en haut à gauche, léger halo bleu et un petit éclat qui scintille. Plus le gel est fort, plus la glace est opaque.
- Fichiers : `2026/js/jeux/j09-fleches-en-fuite.js` (`glacon()`, dégradés `agelG`), `2026/css/02-mini-jeux.css`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796761515
- **Flèches en fuite (jour 9), suite des réglages de Valentin :**
  - **Un chrono par niveau :** 75 s, 110 s, puis 150 s. Il repart de zéro au début de chaque niveau.
  - **La grille s'affiche tout de suite.** La bannière du niveau passe par-dessus (« Touche pour commencer »), au lieu d'un petit bout d'écran puis de la grille 5 s plus tard.
  - **Glace à plusieurs niveaux :** chaque flèche gelée a son propre chiffre (de 1 à 6 selon le niveau). Il baisse d'un cran à chaque flèche qui part, et la flèche ne peut partir qu'une fois dégelée. Toucher une flèche gelée rappelle combien il en faut encore, sans compter d'erreur.
  - **Portails et miroirs obligatoires :** avant de remplir la grille, des flèches sont posées exprès devant les portails et les miroirs, pour qu'elles doivent passer par eux. D'autres flèches viennent ensuite bloquer leur sortie. Au niveau 2, de 4 à 9 flèches passent par un portail.
  - Le niveau 2 a maintenant 2 bombes.
- Fichiers : `2026/js/jeux/j09-fleches-en-fuite.js`, `2026/js/jours.js`, `2026/css/02-mini-jeux.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796760683
- **Jeu du jour 9 « Flèches en fuite » refait en 3 niveaux à réussir à la suite** (5 minutes et 3 cœurs pour toute la partie). Chaque niveau a son thème et commence par une bannière « Nouveau : … » :
  1. **❄️ Le dégel** (8 × 8) : des flèches gelées. Un 1er toucher casse la glace, un 2e fait partir la flèche.
  2. **🌀 Les portails** (10 × 10, la grille tourne doucement) : une flèche qui entre dans un portail ressort par celui de la même couleur et continue tout droit. Il y a aussi de la glace, des flèches tournantes et 1 bombe.
  3. **🪞 Les miroirs** (11 × 11, la grille tourne plus vite) : des miroirs qui font tourner les flèches d'un quart de tour, et des cadenas 🔒 qui attendent que la flèche 🔑 de leur couleur parte. Il y a aussi un portail, de la glace, des flèches tournantes et 2 bombes. L'œuf est dans ce niveau, sous la flèche du milieu qui part en dernier.
  - **Pour le fun :** des combos (« COMBO ×3 🔥 ») quand on enchaîne vite, une petite explosion de couleur à la sortie de chaque flèche, et la grille qui tremble sur une erreur.
  - Chaque grille est tirée au hasard, et le jeu vérifie qu'elle a une solution. Le bouton indice marche toujours.
  - Les règles affichées sont mises à jour, avec les traductions anglaises. Les styles du cadenas, qui ne servaient plus, sont réutilisés.
- Fichiers : `2026/js/jeux/j09-fleches-en-fuite.js` (réécrit), `2026/js/jours.js` (réglages des 3 niveaux, règles), `2026/css/02-mini-jeux.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796753695
- **Jeu du jour 8 (Bulles d'indices) : la bulle dorée de l'œuf se voit enfin.** Elle avait presque la même couleur que les bulles jaunes, avec juste une petite étincelle, donc on ne la remarquait pas.
  - Elle a maintenant un œuf 🥚 dessiné dedans, un anneau doré et un halo qui pulse.
- Fichiers : `2026/js/jeux/j08-bulles-indices.js`, `2026/index.html`, `2026/version.json`.

## 8 décembre 2026 · version 1796753053
- **Jeu du jour 8 (Bulles d'indices) : l'œuf est enfin attrapable.** Avant, il fallait toucher pile la bulle dorée tout en haut. Elle était entourée de bulles et le jeu se finissait souvent avant qu'on y arrive, donc c'était presque impossible.
  - Maintenant, la bulle dorée éclate (et l'œuf est trouvé) dès qu'une bulle tirée vient se coller juste à côté d'elle, ou que des bulles qui la touchent éclatent.
  - Le reste du jeu ne change pas, et l'indice de l'œuf reste le même.
- Fichiers : `2026/js/jeux/j08-bulles-indices.js`, `2026/index.html`, `2026/version.json`.

## 7 décembre 2026 · version 1796668548
- **Album : la date de « Notre escapade à Paris » est maintenant « Août 2025 »** (au lieu de « 12 et 13 août 2025 »), avec sa traduction anglaise.
- Fichiers : `2026/js/contenu.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`, `outils/videos/7-paris/LISEZMOI.md`.

## 7 décembre 2026 · version 1796662245
- **Fin du boss final : retour à l'ancienne fin, sans la petite boîte.** Valentin ne peut pas faire graver le vrai bracelet à temps. La dernière scène s'arrête donc comme avant : il révèle qu'il a fait graver le bracelet à Bellecour, on voit la gravure « 03.06.2025 » sur le bracelet en 3D, puis « Joyeux Noël, Célestine. Je t'aime. 💘 ».
  - Les 4 répliques sur la petite boîte à ouvrir en vrai sont retirées, avec leurs traductions et l'effet 🎁.
  - Le bouton « Passer » revient sur cette dernière scène.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 7 décembre 2026 · version 1796638031
- **Vidéos de l'album : Tenerife redevient la 1re débloquée.** Célestine l'avait déjà gagnée avec le 1er boss, avant l'ajout de Paris. Depuis que Paris était passée en tête de liste, c'est Paris qui s'affichait à la place.
  - Ordre de déblocage : Tenerife (déjà gagnée), puis Paris au prochain boss, puis l'ordre chronologique (ski, mariage, tour du monde, Papy).
  - Dans le livre, Paris reste rangée avant Tenerife dans « Nos voyages ».
- **Panier des œufs sur iPad** : les œufs de la colonne de droite sortaient du cadre. Les dessins d'œufs n'avaient pas de taille, et Safari les prenait trop larges, ce qui élargissait la grille.
  - Les œufs ont maintenant une taille, et la grille ne peut plus déborder (6 colonnes qui tiennent toujours dans la fenêtre).
  - Les règles de style du panier, qui étaient en double dans deux fichiers, sont réunies en un seul endroit.
- Fichiers : `2026/js/contenu.js`, `2026/js/album.js` (commentaire), `2026/js/oeufs.js`, `2026/css/04-oeufs-casino-succes.css`, `2026/css/05-album.css`, `2026/index.html`, `2026/version.json`, `outils/videos/7-paris/LISEZMOI.md`, `CLAUDE.md`.

## 6 décembre 2026 · version 1796549253
- **« Notre escapade à Paris » (1 min 58)** : après l'appart' de la Bastille et avant le car pour le parc Astérix, on visite Paris en touristes.
  - Les Champs-Élysées avec l'Arc de Triomphe au bout (« Aux Champs-Élysées… 🎶 ») ;
  - puis un selfie avec le flash au Louvre (la pyramide), à Notre-Dame (au bord de la Seine) et au Sacré-Cœur.
  - La suite ne change pas. La musique dure plus longtemps et baisse toujours pendant la vraie vidéo du bowling.
- **Leçon de ski** : « pizza » est remplacé partout par « chasse-neige » (« Fais le chasse-neige !! », « Le chasse-neige pour freiner… », « CHASSE-NEIIIGE !!! »), et le titre « La leçon » n'a plus l'emoji pizza.
- Nouveaux noms de fichiers, pour ne pas garder les anciennes vidéos en cache. Les anciennes sont supprimées.
- Fichiers : `2026/videos/7-paris-monuments.mp4` et `.jpg` (remplacent `7-paris-escapade`), `2026/videos/2-ski-chasse-neige.mp4` et `.jpg` (remplacent `2-ski-vue-de-dos`), `2026/js/contenu.js`, `2026/index.html`, `2026/version.json`, `outils/videos/7-paris/` (`paris-bd.html`, `decors.js`, `bruitages.py`, `LISEZMOI.md`), `outils/videos/2-ski/` (`ski-bd.html`, `LISEZMOI.md`).

## 6 décembre 2026 · version 1796512428
- **« Notre escapade à Paris » : les arbres ne changent plus de forme.** Pendant le train et la balade dans Paris, le feuillage des arbres qui défilent se redessinait autrement à chaque image (on aurait dit qu'ils tournaient). Chaque arbre garde maintenant toujours la même forme. Nouveau nom de fichier, pour ne pas garder l'ancienne vidéo en cache.
- Fichiers : `2026/videos/7-paris-escapade.mp4` et `.jpg` (remplacent `7-paris-voyage`), `2026/js/contenu.js`, `2026/index.html`, `2026/version.json`, `outils/videos/7-paris/` (`decors.js`, `LISEZMOI.md`), `CLAUDE.md`.

## 6 décembre 2026 · version 1796511860
- **« Notre mariage » refait en comédie (1 min 40)** :
  - Valentin en retard traverse Lyon en courant (« T'es en retard !!! ») ;
  - la longue entrée de Célestine, vue de dos : il pleure, Edgar filme, elle pleure aussi ;
  - les invités bien assis derrière les bancs, et les alliances en gros plan, passées au doigt par le prêtre ;
  - la crème sur le nez puis la part de gâteau en pleine figure (« VENGEANCE ! ») ;
  - un buffet où tout le monde finit pompette, puis la chenille d'un coup, et le curé qui attrape le bouquet.
  - Têtes d'Edgar, Emma et Noémie détourées. Nouveau décor : vraie église (clocher, rosace, vitraux, tapis rouge) et soirée de nuit avec guirlandes.
  - **4 musiques qui s'enchaînent sur le rythme** : « Mission: Impossible », Alex Warren « Ordinary » depuis le début pour l'entrée (le refrain tombe sur le baiser), « Marry You » (sortie, gâteau, buffet), « La Chenille », puis le dernier refrain d'« Ordinary » pour la fin.
- **Leçon de ski** :
  - la descente de la piste rouge est vue de dos (pente penchée, vallée tout en bas, elle en pizza, lui en virages) ;
  - une vraie bosse-tremplin, avec un salto et une vrille avant de se planter dans la neige ;
  - les bonnets sont enfoncés sur vos têtes.
- **Tour du monde** : la surprise est une carte postale que Valentin sort de sa poche et ouvre, puis un gros plan sur la carte avec son petit mot (plus de billet qui vole). Les vols sur la carte du monde restent.
- **Papy fait le show** : vos vrais cheveux deviennent blancs sur vos photos (Papy courts, Mamie longs sur les épaules), sans contour par-dessus.
- **Album** : « Notre escapade à Paris » (août 2025) passe avant « Notre voyage à Tenerife » (août 2026), dans l'ordre des dates. C'est donc Paris que débloque le 1er boss battu. Toujours 6 vidéos, une par boss.
- Les anciennes vidéos (ski, mariage, tour du monde, papy) sont supprimées. Les nouvelles ont de nouveaux noms, pour ne pas rester en cache.
- Fichiers : `2026/videos/` (2-ski-vue-de-dos, 3-mariage-comedie, 5-tour-du-monde-carte-postale, 6-papy-cheveux-blancs ; anciennes supprimées), `2026/js/contenu.js`, `2026/index.html`, `2026/version.json`, `outils/videos/2-ski/`, `3-mariage/` (`mixe.sh`, `edgar-detoure.webp` nouveaux), `5-tour-du-monde/`, `6-papy/` (`tete-papy.webp`, `tete-mamie.webp` nouveaux), `CLAUDE.md`.

## 5 décembre 2026 · version 1796504096
- **« Papy fait le show » refait en mieux** : vrai salon (papier peint, lambris, parquet, bibliothèque, lampe, cheminée, photos de famille), ombres au sol, plus d'action (la crêpe collée au plafond, BOUH derrière le rideau, DJ Papy et la boule à facettes, l'évacuation de Papy, Mamie B-girl en toupie), la poêle bien tenue dans la main de Papy, et pas de chien.
- **Bande-son qui suit l'histoire** : « Happy » au début, l'aiguille sur le vinyle lance « Stayin' Alive », coupée net par un scratch au CRAC du grand écart, « Jump Around » qui tombe pile sur la toupie de Mamie, puis « We Are the Champions » pour la médaille et la fin.
- La vidéo test « Le Noël de Papy et Mamie » n'a pas été retenue : rien d'ajouté au projet.
- Fichiers : `2026/videos/6-papy-show.mp4` et `.jpg`, `outils/videos/6-papy/` (`papy-bd.html`, `bruitages.py`, `mixe.sh` nouveau, `LISEZMOI.md`, `.gitignore`), `CLAUDE.md`.

## 5 décembre 2026 · version 1796500078
- **Tour du monde** : le gondolier n'a plus de rayures qui débordent et son canotier est posé sur sa tête ; à Rio, un vrai Christ Rédempteur (bras ouverts, robe, socle) sur le Corcovado ; le voyage part de Lyon et y revient ; **nouvelle fin** : à Venise, Valentin offre « une petite cerise sur le gâteau » (un billet Venise → Tenerife), l'avion file à Tenerife, on refait le parapente au-dessus des nuages comme la première fois, puis retour à Lyon (« 9 pays, 1 seul amour »). 1 min 21.
- Fichiers : `2026/videos/5-tour-du-monde-2035.mp4` et `.jpg`, `outils/videos/5-tour-du-monde/` (`monde-bd.html`, `bruitages.py`, `LISEZMOI.md`).

## 5 décembre 2026 · version 1796499748
- **Tour du monde : tous les dessins revus** : vraie carte du monde (contours des continents en vraies coordonnées, le vol Bora Bora → Sydney passe par le bord de la carte), départ dans le terminal avec la baie vitrée (l'avion ne passe plus sur vous), New York depuis la promenade au bord de l'eau avec une vraie statue de la Liberté sur son île (plus de route qui défile sous vos pieds), Rio avec le Christ posé sur le Corcovado et le téléphérique du Pain de Sucre, Sydney avec un vrai Opéra, le Harbour Bridge et un kangourou propre, Venise avec une vraie gondole (proue, liseré doré, gondolier en marinière et canotier).
- Fichiers : `2026/videos/5-tour-du-monde-2035.mp4` et `.jpg`, `outils/videos/5-tour-du-monde/monde-bd.html`.

## 5 décembre 2026 · version 1796498652
- **Leçon de ski** : la station s'appelle **La Clusaz** (panneau, titre « Arrivée à La Clusaz », sous-titre du début), et la « pizza » est enfin dans le bon sens : un chasse-neige avec les spatules en pointe devant (avant, les skis étaient ouverts).
- Fichiers : `2026/videos/2-ski-piste-rouge.mp4` et `.jpg`, `outils/videos/2-ski/` (`ski-bd.html`, `LISEZMOI.md`).

## 5 décembre 2026 · version 1796483854
- **Leçon de ski : c'est notre première fois au ski ensemble** : titre « Notre première fois au ski · hiver 2028 », Célestine dit « J'ai skié une fois… toute petite 😬 », et la fin devient « Notre première fois au ski ❤ · tous les deux ».
- Fichiers : `2026/videos/2-ski-piste-rouge.mp4` et `.jpg`, `outils/videos/2-ski/` (`ski-bd.html`, `LISEZMOI.md`).

## 5 décembre 2026 · version 1796483338
- **Leçon de ski : nouveau scénario** : plus de « l'élève devient la prof ». Sur la piste rouge, c'est Célestine qui se gamelle sur une bosse (BADABOUM), Valentin se moque d'elle, elle prend sa revanche en boules de neige, et on finit en soirée raclette et chocolat chaud au chalet (« Notre première piste rouge ❤ »).
- **Musiques calées sur les moments forts** : la batterie de « Don't Stop Me Now » entre pile au début de la piste rouge, la basse de « Perfect » arrive pile au baiser, le gros rythme de Coldplay arrive pile au décollage de l'avion ; « Stayin' Alive » démarre sans blanc.
- Fichiers : `2026/videos/` (les 4 vidéos et leurs miniatures refaites), `outils/videos/2-ski/` (`ski-bd.html`, `bruitages.py`), `LISEZMOI.md` des 4 dossiers.

## 5 décembre 2026 · version 1796482168
- **4 vidéos de l'album refaites en version longue (~1 min 15), dans le style de Paris, avec une vraie musique choisie par Valentin** :
  - « Leçon de ski sur la piste rouge » (« Don't Stop Me Now », Queen) ;
  - **« Notre mariage »** (« Perfect », Ed Sheeran), qui **remplace « Notre slow sous les étoiles »** : église, vœux, baiser, sortie, photos, buffet, première danse, pièce montée, bouquet, fête ; rangée dans « Le grand oui » après la photo du mariage ;
  - « Notre tour du monde » (« Adventure of a Lifetime », Coldplay) : 8 étapes ;
  - « Papy fait le show » (« Stayin' Alive », Bee Gees).
- Les anciennes vidéos (ski, slow, tour du monde, papy) et l'ancienne source du ski sont supprimées ; les nouvelles ont de nouveaux noms de fichiers (pour ne pas garder l'ancienne en cache).
- Fichiers : `2026/videos/` (2-ski-piste-rouge, 3-mariage, 5-tour-du-monde-2035, 6-papy-show ; anciens supprimés), `2026/js/contenu.js`, `2026/js/langue-anglais.js`, `outils/videos/2-ski/`, `outils/videos/3-mariage/`, `outils/videos/5-tour-du-monde/`, `outils/videos/6-papy/` (nouveaux), `CLAUDE.md`.

## 5 décembre 2026 · version 1796479014
- **Album : la vidéo « Chef Valentin et la crêpe volante » est supprimée, « Notre escapade à Paris » prend sa place** (2e vidéo, juste après Tenerife, chapitre « Nos voyages »).
- Fichiers : `2026/videos/1-crepe.mp4` et `.jpg` (supprimés), `2026/videos/7-paris-voyage.mp4` et `.jpg`, `2026/js/contenu.js`, `2026/js/langue-anglais.js`, `outils/videos/7-paris/LISEZMOI.md`, `CLAUDE.md`.

## 5 décembre 2026 · version 1796461373
- **Vidéo de Paris complétée (toujours pas dans l'album)** : carte Lyon → Paris, l'aller en train, l'appart' place de la Bastille (colonne de Juillet), puis le car vers le parc Astérix ; la photo du manège dit maintenant « Installés dans le wagon… ça va partir ! » (ce n'était pas la file d'attente) ; le retour en train le lendemain avant le collage de fin. 1 min 45.
- Fichiers : `outils/videos/7-paris/` (`decors.js`, `paris-bd.html`, `bruitages.py`, `LISEZMOI.md`).

## 5 décembre 2026 · version 1796460861
- **La vidéo de Paris est retirée de l'album pour l'instant**, à la demande de Valentin (il dira quand l'ajouter). Sa fabrication reste dans `outils/videos/7-paris/` (son `LISEZMOI.md` explique comment la refaire et l'ajouter).
- Fichiers : `2026/videos/7-paris-voyage.mp4` et `.jpg` (retirés), `2026/js/contenu.js`, `2026/js/langue-anglais.js`, `outils/videos/7-paris/LISEZMOI.md`, `CLAUDE.md`.

## 5 décembre 2026 · version 1796460807
- **Nouvelle vidéo dans l'album : « Notre escapade à Paris »** (12 et 13 août 2025, 1 min 31), dans le style de la vidéo de Tenerife : le car, le parc Astérix, le BlaBlaCar raté et l'Uber, le bowling avec les copains, le basket, La Galerie Dior, la balade, la tour Eiffel qui scintille, avec les vraies photos et vidéos. Musique : « Les Champs-Élysées » de Joe Dassin. Elle vient juste après Tenerife dans la liste (débloquée par le boss suivant), pour ne rien retirer de ce que Célestine a déjà débloqué.
- Fichiers : `2026/videos/7-paris-voyage.mp4`, `2026/videos/7-paris-voyage.jpg`, `2026/js/contenu.js`, `2026/js/langue-anglais.js`, `outils/videos/7-paris/` (nouveau), `CLAUDE.md`.

## 5 décembre 2026 · version 1796427309
- **Jour 5 (La hutte de Panoramix) : plus de bouton « ↩️ Annuler »**, à la demande de Valentin. La partie n'est perdue que quand il n'y a **vraiment plus aucun versement possible** (ou plus de coups / plus de temps), et plus dès qu'on entre dans une impasse : si on peut encore verser, même si ça ne mène à rien, on continue jusqu'au vrai blocage.
- Fichiers : `2026/js/jeux/j05-la-hutte-de-panoramix.js`, `2026/js/jours.js`, `2026/css/02-mini-jeux.css`, `2026/js/langue-anglais.js`.

## 5 décembre 2026 · version 1796426536
- **Jour 5 (La hutte de Panoramix) : le jeu ne se coupe plus.** Avant, dès qu'il n'y avait plus de solution possible (très souvent avec 7 couleurs et une seule fiole vide), la partie s'arrêtait toute seule au bout de quelques secondes et on revenait à l'écran des règles (essai perdu). Maintenant la partie continue : un message dit qu'elle est bloquée et un bouton **↩️ Annuler** (toujours là) défait le dernier versement et rend le coup. L'indice 💡 dit aussi d'annuler.
- **Jeux jamais coupés par la synchro** : la reprise de la partie en ligne (qui recharge l'appli) attend la fin du jeu.
- **Relier ses appareils, refait pour que ça marche** : l'appareil qui affiche le code envoie sa partie avec le code ; celui qui tape le code la reprend tout de suite (même emplacement). Si la sienne est plus avancée, on lui demande laquelle garder. Marche aussi sur les vieux iPad (décompression de secours). Chaque échec est envoyé au suivi avec le type d'appareil.
- **Copier / coller un code** : bouton « 📋 Copier le code » (le copier automatique ne marche pas toujours sur iPad), et la partie collée ne peut plus être écrasée juste avant le redémarrage.
- Fichiers : `2026/js/jeux/j05-la-hutte-de-panoramix.js`, `2026/js/jours.js`, `2026/css/02-mini-jeux.css`, `2026/js/etat.js`, `2026/js/records-missions-transfert.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`.


## 04/12/2026 · Partie en ligne : on propose de relier les appareils, et la partie la plus avancée est gardée (version 1796383576)
- Constat : Célestine n'avait jamais relié sa tablette et son téléphone (aucun code de liaison ni aucune partie en ligne, deux parties séparées : le jour 3 fait sur chaque appareil). Le texte « ta partie te suit toute seule » laissait croire que c'était automatique. La liaison elle-même marche (testée entre un « iPad » et un « téléphone »).
- **Rappel au lancement** : sur un appareil pas encore relié, après « partie lancée », une fenêtre « 📲 Tu joues sur plusieurs appareils ? » explique les 2 étapes, avec les boutons « 🔗 Afficher mon code » / « ⌨️ Entrer un code », « Plus tard » (redemande au prochain lancement) et « Je joue sur un seul appareil » (ne redemande plus, `avent_lienno`). Elle attend qu'aucune scène ni fenêtre ne soit ouverte (`lienRappel()` dans `js/records-missions-transfert.js`, appelée par `js/menu-demarrer.js`). Le suivi reçoit « Proposition de relier ses appareils affichée ».
- **À la liaison, la partie la plus avancée des deux est gardée**, quel que soit l'appareil qui affiche le code (avant : celle de l'appareil qui affichait le code écrasait l'autre ; `nuaPrend` supprimé). L'autre appareil la reprend tout seul.
- Traductions anglaises ajoutées.
- Fichiers : `2026/js/etat.js`, `2026/js/records-missions-transfert.js`, `2026/js/menu-demarrer.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 03/12/2026 · iPad / iPhone : la musique garde le son écran verrouillé (version 1796330486)
- Sur la tablette de Célestine, une chanson lancée continuait d'avancer quand on verrouillait l'écran, mais sans son. Cause : le lecteur (`YTM`, `js/musiques-jeux.js`) branchait la musique sur le moteur audio de la page (`route()` → AudioContext) pour régler son volume, et iOS coupe ce moteur écran verrouillé.
- Sur iPhone / iPad (`IOS`), la musique n'est plus branchée sur ce moteur : c'est une musique « normale » qui continue écran verrouillé. En plus, la session audio est mise en mode lecture (`navigator.audioSession.type = 'playback'`, quand l'appareil le permet).
- Conséquences sur iOS seulement : le curseur de volume du lecteur est retiré (iOS ignore le volume d'une page : ce sont les boutons de l'appareil) ; pendant une vidéo de l'album, la musique se met en pause puis reprend (`duck()`, `duckP`) au lieu d'être baissée. Rien ne change sur Android et PC.
- Fichiers : `2026/js/musiques-jeux.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 03/12/2026 · Partie en ligne entre les appareils reliés de Célestine seulement (version 1796282465)
- La partie en ligne revient, mais **seulement entre les appareils reliés**. Sur la tablette : ⚙️ Paramètres → « 🔗 Afficher mon code » (6 lettres, valable 15 min). Sur le téléphone : « ⌨️ Entrer un code ». C'est à faire une seule fois par appareil.
- **L'appareil qui affiche le code est la référence** : sa partie va sur l'appareil qui tape le code, dont la partie est remplacée (jamais l'inverse). Ensuite, ils restent synchronisés tout seuls (la partie la plus récente est reprise).
- Un appareil non relié (ceux de Valentin quand il teste) n'envoie et ne reprend **jamais** rien : sa partie reste à part. Les parties envoyées pendant les quelques minutes de la première version (`c-partie/s1`) ne sont plus lues.
- Le code à copier reste possible sans Internet. Traductions anglaises ajoutées.
- Fichiers : `2026/js/etat.js` (`LIEN`, `nuaP()`, `nuaRelie()`), `2026/js/records-missions-transfert.js` (`syncHTML()`, `lienCode()`, `lienEntre()`, `lienDo()`), `2026/css/04-oeufs-casino-succes.css` (`.lienc`, `.lieni`), `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 03/12/2026 · Partie en ligne coupée en urgence (version 1796282183)
- La synchro en ligne mettait la même partie sur **tous** les appareils qui ouvrent le vrai site, y compris ceux de Valentin quand il teste : Célestine aurait pu récupérer sa partie plus avancée. `nuaVerifie()` ne fait plus rien (donc plus rien n'est ni repris ni envoyé), le temps de la refaire avec des appareils reliés.
- Fichiers : `2026/js/etat.js`, `2026/index.html`, `2026/version.json`.

## 03/12/2026 · La partie suit Célestine sur tous ses appareils (version 1796282080)
- Fini les codes à copier : la progression est aussi **gardée en ligne** (Firebase, comme le suivi). Dès qu'elle joue, l'appareil envoie sa partie. Quand elle ouvre le jeu sur un autre appareil (ou y revient), il **reprend la partie la plus récente** et affiche « 🔄 Partie reprise là où tu l'avais laissée sur ton autre appareil ». Le suivi reçoit « Partie reprise depuis un autre appareil ».
- Sécurités : un appareil neuf ou vide n'écrase jamais la vraie partie. Au tout premier passage, si ses deux appareils ont chacun une partie, c'est **la plus avancée** qui est gardée. Une partie d'avant la remise à zéro générale est ignorée. Effacer un emplacement l'efface aussi sur les autres appareils. Chaque emplacement (1, 2, 3) a sa propre partie en ligne, et la version de test reste séparée.
- Les parties sont rangées à côté du salon du suivi (`c-partie`), pour que l'appli de suivi ne les télécharge pas.
- Paramètres → « Jouer sur un autre appareil » explique que c'est automatique. Le code à copier reste possible sans Internet.
- Fichiers : `2026/js/etat.js` (`nuaVerifie()`, `nuaPousse()`, `nuaEfface()`, `save()`), `2026/js/menu-demarrer.js`, `2026/js/records-missions-transfert.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 02/12/2026 · Jour 2 « Colony Flow » : look et animations du vrai jeu (version 1796203427)
- Comme dans le vrai Colony Flow : la boîte touchée **glisse jusqu'à son emplacement**, puis **les fourmis sortent de la boîte** en file. Elles montent jusqu'au dessin par le sentier, attrapent un bloc de leur couleur (petits éclats) et le rapportent dans la **fourmilière**. Une boîte vide referme son couvercle et s'envole, et la colonne des boîtes remonte d'un cran.
- Nouveau décor : **terre de fourmilière**, emplacements creusés dans la terre, boîtes de fourmis avec couvercle et petite fourmi dessinée, cadre en bois, fourmilière en tas de terre, ombre sous les fourmis. Les emplacements ne se décalent plus quand une boîte part.
- À la fin, **le dessin se reconstruit de bas en haut** avec un reflet et « ✨ Dessin terminé ! ✨ », puis la récompense habituelle. Le compteur suit maintenant les blocs encore visibles.
- Les règles ne changent pas : 3 emplacements, chrono, mêmes dessins et mêmes boîtes.
- Les styles du jeu sont regroupés dans `css/04-oeufs-casino-succes.css` (retirés de `css/03-labo.css`). Les boîtes du dessous ne sont plus retournées par la classe `bk` des cartes. Traductions anglaises mises à jour.
- Fichiers : `2026/js/jeux/j02-colony-flow.js`, `2026/css/04-oeufs-casino-succes.css`, `2026/css/03-labo.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Premier message le 1er mai, Noémie remise avec Jean-Baptiste (version 1796160957)
- Le premier message de Valentin date du **1er mai 2025** (et non du 1er avril) : la photo « Mon premier message » de l'album et l'agenda du bureau de Pépin (la page d'avril devient une page de mai, avec le 1er entouré).
- Fiche de Noémie : « 💔 Ex de Jean-Baptiste » devient « 💑 Remise avec Jean-Baptiste » (traduction anglaise mise à jour).
- Fichiers : `2026/js/contenu.js`, `2026/js/cinematiques.js` (`AGENDA`), `2026/js/enquete/suspects-pieces.js` (`SUSP`), `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · iPad en paysage : les scènes de l'histoire aussi (version 1796159783)
- Correction : le réglage « paysage » ne touchait que le cadre du boss final (`#vbo`), pas celui des scènes de l'histoire (`#storyo` : Pépin, œufs du brigadier, rapports…). Sur l'iPad couché, le haut de ces scènes était encore coupé. Maintenant, elles gardent aussi les proportions d'un téléphone : sapin, liège, calendrier mural et fenêtre sont visibles, même dans Safari avec sa barre d'onglets.
- Fichiers : `2026/css/13-tablettes.css`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · iPad en paysage : tout est visible (version 1796152212)
- Sur une tablette tenue en paysage (iPad couché), le **calendrier tient entièrement dans l'écran** : les 24 cases (6 × 4) sont calculées pour rentrer entre le haut et la barre d'onglets, plus rien n'est caché dessous.
- Les **scènes** (Pépin, auditions, boss final…) gardent les proportions d'un téléphone : la colonne est un peu moins large et le décor n'est plus rogné sur les côtés, donc **le haut des scènes se voit** (sapin, liège, calendrier mural, fenêtre…).
- Nouvelle classe `tabl` posée par `js/ecran.js` (écran en paysage d'au moins 600 px de haut) ; les jeux ne changent pas.
- Fichiers : `2026/js/ecran.js`, `2026/js/calendrier.js` (`calFit()` compte les colonnes), `2026/css/13-tablettes.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Premier message : le 1er avril 2025 (version 1796151355)
- Dans l'agenda du bureau de Pépin, le premier message n'est plus le 31 mars : il est le **1er avril 2025**, comme dans l'album. L'agenda a maintenant une page d'avril (le 1er entouré) entre mars (le 10) et juin (le 3).
- Fichiers : `2026/js/cinematiques.js` (`AGENDA`), `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Date du couple : le 3 juin 2025 (et plus le 3 juillet) (version 1796151169)
- Valentin et Célestine sont ensemble depuis le **3 juin 2025**. Partout où le 3 juillet apparaissait, c'est corrigé :
  - **Boss final** : la gravure « 03.06.2025 » (texte de la scène et carte du bracelet), le **code du cadenas** devient `03062025`, et le mot qui s'affiche à la fin « 03.06.2025 💖 ».
  - **Bracelet 3D gravé** refait avec « ♥ 03.06.2025 ♥ » (`outils/3d-plaque/plaque.py`), sous un nouveau nom `2026/3d/bracelet-grave-3juin.glb` (pour que les appareils ne gardent pas l'ancien en mémoire) ; l'ancien `bracelet-grave.glb` est supprimé.
  - **Mot fléché (jour 16)** : « Le mois de notre début » = **JUIN** (au lieu de JUILLET ; le reste de la grille ne change pas).
  - **Bureau de Pépin** : le calendrier mural montre la page de **juin 2025** (le 3 entouré, 6 lignes de semaines), l'agenda s'ouvre sur juin pour « le jour où tout a vraiment commencé », le dossier « Le cœur volé » et le ticket TCL disent « 3 juin 2025 ».
- L'album (« Nos 6 mois · 3 décembre 2025 ») était déjà juste.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/jours.js`, `2026/js/cinematiques.js`, `2026/js/vue-3d.js`, `2026/js/fichiers.js`, `2026/js/langue-anglais.js`, `2026/3d/bracelet-grave-3juin.glb` (nouveau), `2026/3d/bracelet-grave.glb` (supprimé), `outils/3d-plaque/plaque.py`, `outils/3d-plaque/LISEZMOI.md`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Vrais bruitages pour tous les objets des scènes (version 1796128483)
- Les bruitages des objets des scènes (secrets et objets qui réagissent) ne sont plus des « bips » synthétisés à la volée : ce sont de vrais sons, un fichier par bruit dans `2026/media/sons-scenes/` (35 sons, 450 Ko, chargés à l'ouverture d'une scène).
  - Vrais enregistrements libres (CC0) : mug qui tinte et se casse sur le bureau (céramique), touches et « ding » de la machine à écrire, porte du placard, grincements (lampe, grille), coups à la porte (bois), métal (plaques, tiroirs), ailes du pigeon, gravure, buée, caméra, détecteur de mensonge, bulles, « pouf », produit qui sautille, goutte dans la flaque.
  - Sons fabriqués avec soin quand rien de libre n'existait : **machine à café** (pompe qui vibre, glouglous, vapeur, filet de café), café renversé et gouttes, pigeon qui roucoule, hibou, chat qui miaule, feu qui crépite, grelots, cloche de l'horloge, sifflet, lampadaire qui grésille, stores, retour chariot, craie, porte de garage, tiroir qui glisse.
- Supprimé : l'ancienne synthèse des bruitages des secrets dans `cinematiques.js`.
- Nouveau : `outils/sons-scenes/` (`fabrique.py` + `LISEZMOI.md` : d'où viennent les sons et comment les refaire).
- Fichiers : `2026/js/cinematiques.js` (`bruit()`, `SONS_SCENES`, `SONVOL`, `sonCharge()`), `2026/js/medias.js` (`SONSCENE`), `2026/js/fichiers.js`, nouveaux `2026/media/sons-scenes/*.mp3`, `outils/sons-scenes/`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · 3 secrets dans la salle d'audition, succès « tous les secrets » (version 1796126729)
- Trois nouveaux secrets dans la salle d'audition (`EGGS.audit`), qui comptent dans « Secret des scènes trouvé (n/12) » et dans le suivi :
  - **Valentin derrière le miroir** : une trace de main dans le coin en bas à droite du miroir ; touchée, la silhouette de Valentin apparaît derrière la vitre, fait coucou, envoie un cœur, puis disparaît.
  - **Le chat de la grille d'aération** : deux yeux brillent de temps en temps dans la grille ; touchée, la grille s'ouvre et un chat roux sort la tête en miaulant (« Le témoin clé 🐈 »).
  - **La photo de fichage de Pépin** : une petite photo punaisée au mur ; en grand, Pépin à 22 ans (mulet, moustache) avec sa fiche (« a mangé le dernier croissant de la brigade », « réhabilité, devenu lieutenant »).
- La grille d'aération du décor est déplacée dans le secret (un peu plus à gauche, pour être visible).
- Succès « Œil de détective » : « Trouve tous les secrets cachés dans les décors de toutes les scènes » (il compte tous les secrets de `EGGN`, 12 maintenant).
- Fichiers : `2026/js/cinematiques.js` (`EGGN`, `EGGS.audit`, `eggTap()`, `SC.audit`), `2026/css/09-cinematiques.css`, `2026/js/succes.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Gros plan du tableau en liège : plus de photos de l'album (version 1796126325)
- Quand on touche le tableau en liège du bureau de Pépin, le gros plan ne montre plus les photos de l'album : il montre les mêmes notes d'enquête que dans le décor, en grand (plan de Lyon, croquis du bracelet, fiche « suspect ? », post-it « Qui ?? », page « 24 DÉC. »), reliées par le fil rouge qui se dessine. Légende : « Le mur des preuves de Pépin… l'enquête avance 🕵️ ».
- Supprimés : la lecture des photos de l'album (`photosAlbum()`), les polaroïds (`.eg-pol`, `.eg-pun`) et leurs traductions.
- Fichiers : `2026/js/cinematiques.js` (`ACT.liege`), `2026/css/09-cinematiques.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Salle d'audition redessinée, nouvelles notes sur le liège de Pépin (version 1796126208)
- **Salle d'audition** redessinée : mur avec panneaux et soubassement, miroir sans tain dans un cadre métallique vissé (reflets), caméra plus détaillée, grille d'aération, vraie plaque « SALLE D'AUDITION N°2 », sol carrelé en perspective, chaise du suspect derrière la table, lampe avec un cône de lumière dégradé, table en métal avec un dessus en perspective, une flaque de lumière et l'anneau pour les menottes, dossier avec tampon « URGENT », gobelet ombré. La photo du dossier est bien cachée dedans jusqu'au toucher. Tous les objets réagissent comme avant.
- **Bureau de Pépin** : sur le tableau en liège du décor, les rectangles gris (fausses photos) sont remplacés par des notes d'enquête : un plan de Lyon avec une croix rouge, un croquis du bracelet au cœur rose, une fiche « suspect ? », un post-it « Qui ?? » et une page de calendrier « 24 DÉC. » (`noteLiege()`). Le gros plan du tableau (vos photos de l'album) ne change pas.
- Fichiers : `2026/js/cinematiques.js` (`SC.audit`, `SC.pole`, `noteLiege()`), `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Boîte de Valentinol : texte du côté bien posé (version 1796120746)
- Sur la boîte de Valentinol en grand, le texte du côté (« Valentin Labs ») suit maintenant la face de la boîte (même pente, plus petit, centré sous la bande rose), avec « Lyon · France » en dessous. Avant, il était tourné de travers et dépassait.
- Fichiers : `2026/js/cinematiques.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Maison de Reyrieux redessinée, produits de la pharmacie tous différents (version 1796120116)
- **Maison de Reyrieux** redessinée : murs en crépi avec pierres d'angle, toit en tuiles avec neige épaisse et petits glaçons, cheminée qui fume, œil-de-bœuf allumé sous le toit, volets bleus et rideaux à la fenêtre (le pigeon reste sur son rebord), porte en bois à panneaux avec une couronne de Noël, lampe à droite de la porte, encadrement du garage, arbre avec plus de branches enneigées (le hibou est toujours là), collines au loin avec un village allumé, halo de lune ; devant : chemin avec des traces de pas, paillasson, buissons enneigés et boîte aux lettres rouge.
- **Pharmacie** : chacun des 26 produits de la vitrine a maintenant son propre nom (plus de répétition), et aucun ne reprend ce que dit la notice du Valentinol (câlins, partiels, pieds froids… retirés des étiquettes).
- Fichiers : `2026/js/cinematiques.js` (`SC.ecully`, `PROD`), `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Toutes les scènes : les objets du décor réagissent au toucher (version 1796119382)
- **Salle d'audition** : buée sur le miroir sans tain et un cœur « C + V » qui se dessine au doigt ; la lampe se balance (la lumière bouge) ; la caméra zoome et affiche « REC ● » (descendue pour être visible) ; une photo de vous deux glisse du dossier ; le gobelet tremble au son d'un détecteur de mensonge (« Bip bip… mensonge détecté ! »).
- **Fac** : il neige derrière la fenêtre touchée (fenêtres descendues pour être visibles) ; le panneau devient un tableau où s'écrit à la craie « Célestine + Valentin = ❤️ » ; chaque tube fait des bulles et change de couleur ; l'erlenmeyer (avec un liquide violet) fume et fait « pouf » avec un petit nuage en cœur.
- **Pharmacie** : la croix verte (maintenant accrochée dans la vitrine, l'ancienne était hors de l'écran) affiche l'heure, la température puis des cœurs ; chaque produit sautille et montre une étiquette drôle (« Sirop anti-lundi », « Gélules de câlins »…).
- **Reyrieux** : on frappe à la porte et la lumière s'allume ; le garage s'ouvre sur une voiture rouge avec un gros nœud ; un hibou ouvre les yeux dans l'arbre.
- **Rue de nuit** : le lampadaire grésille, s'éteint et se rallume ; une flaque fait des ronds et reflète un cœur.
- **Salon** : le feu crépite avec des étincelles ; chaque chaussette se balance et laisse dépasser sa surprise (sucre d'orge, mot doux, petit cadeau) ; jeu de lumières dans le sapin (étoile dessinée au lieu de l'emoji ⭐) ; l'horloge (descendue pour être visible) sonne minuit ; un traîneau passe derrière la fenêtre ; une bosse se promène sous le tapis et un chat sort la tête. Rien ne réagit pendant le boss final (`.cn-arena .cn-egg`).
- Supprimé : l'aiguille qui tournait toute seule (`.cn-hand`).
- Fichiers : `2026/js/cinematiques.js` (`SC.audit`, `SC.fac`, `SC.pharma`, `SC.ecully`, `SC.night`, `SC.salon`, `prodDessin()`, `ACT`, `etiq()`, `rejoue()`, `PROD`, `CHAUS`, nouveaux bruitages), `2026/css/09-cinematiques.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Bureau de Pépin : un ticket de métro dans le 3e tiroir (version 1796118426)
- Le 3e tiroir du classeur ne montre plus la photo du premier message : il contient un **ticket de métro TCL** « Aller simple · valable pour une vie à deux · Départ : Célestine → Arrivée : Valentin · composté le 3 juillet 2025 ». Un bout du ticket dépasse quand le tiroir s'ouvre.
- Supprimés : l'ancien souvenir (photo imprimée, enveloppe « s'ouvre avec l'album »), ses styles `.eg-imp…` / `.eg-env…` et leurs traductions.
- Fichiers : `2026/js/cinematiques.js` (`SOUVENIR.tir3`, `tirC()`), `2026/css/09-cinematiques.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Bureau de Pépin : le décor ne bouge plus, et chaque objet réagit (version 1796117777)
- **Le décor ne glisse plus** quand quelqu'un parle ou entre : le mouvement de caméra des couches (`--cam`) et leur lente dérive (`cnDrift`) sont supprimés ; les objets restent posés.
- **Chaque objet du bureau réagit au toucher** (`ACT` dans `js/cinematiques.js`) :
  - **Machine à café** : la tasse est vide au départ ; chaque toucher fait couler du café et la remplit un peu ; à partir du 5e, ça déborde (le long de la tasse, sur la grille, puis par terre).
  - **3 tiroirs du classeur** : ils s'ouvrent, avec un souvenir chacun : la carte postale du coucher de soleil (premier rendez-vous, qu'on peut retourner), l'invitation du gala de pharma, et le premier message (la vraie photo de l'album, une fois débloquée).
  - **Machine à écrire** : les touches s'enfoncent et elle tape un mot doux sur la feuille (clac, ding), puis la feuille s'affiche en grand (5 mots, à tour de rôle).
  - **Tableau en liège** (rapetissé et descendu pour être visible) : gros plan avec les photos de l'album déjà débloquées, punaisées et reliées par le fil rouge (« à découvrir » pour les autres).
  - **2 tiroirs du bureau** : bazar de flic : menottes en peluche rose et badge en chocolat ; sifflet (qui fait pouet) et donut.
  - **Sapin** : il tremble, ses boules clignotent, il perd des aiguilles qui restent sur le classeur.
  - **Fenêtre** : les stores remontent sur Fourvière illuminée (basilique et tour métallique ajoutées dans la ville), puis redescendent.
  - **Dossiers « CLASSÉ »** : une affaire s'ouvre (le pull volé, la dernière part de pizza, la couette volée, le cœur volé).
  - **Plaque « Lt PÉPIN »** : elle tombe, Pépin râle, puis la redresse.
  - **Plaque COMMISSARIAT** : elle penche, puis se redresse au toucher suivant.
  - **Porte du placard** sous la machine à café : elle s'ouvre sur la réserve de capsules (deux tombent).
- Le calendrier mural est décalé à côté de la fenêtre. Le néon et la guirlande du haut restent hors de l'écran, sans réaction.
- Fichiers : `2026/js/cinematiques.js` (`SC.pole`, `tirC()`, `tirB()`, `capsule()`, `ACT`, `cafeTap()`, `tirSouv()`, `tirBaz()`, `bulle()`, `SOUVENIR`, `MOTS`, `AFF`, nouveaux bruitages), `2026/css/09-cinematiques.css`, `2026/css/10-arene-plan-bilan.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Décors des scènes redessinés : chaque objet posé à sa place (version 1796116444)
- **Commissariat** (`pole`) redessiné : un vrai dessus de bureau en bois (veinures, rebord, tiroirs devant), et tout ce qui est dessus y est posé avec son ombre (machine à écrire, cadre, dossiers « CLASSÉ », mug, plaque « Lt PÉPIN ») : plus rien ne flotte. Le sapin est posé sur le classeur (pot rouge, étoile dessinée) au lieu de le traverser. Machine à café dessinée (boutons, bec, tasse) sur un petit meuble, avec la radio dessus, au lieu de l'emoji ☕. Le texte « COMMISSARIAT · LYON 8e » qui flottait sur le mur devient une plaque émaillée bleue avec le drapeau. Rebord de fenêtre, soubassement du mur, étiquettes des tiroirs.
- **Pharmacie** : les triangles marron de la vitrine sont remplacés par deux étagères de vrais produits (boîtes, flacons, pots) ; la boîte de Valentinol est rangée parmi eux. La devanture descend jusqu'au trottoir sur un soubassement en bois (plaque « Reyrieux »).
- **Reyrieux** (maison de Valérie) : la maison, la porte, le garage et l'arbre descendent dans la neige au lieu de flotter au-dessus.
- **Salon** : la cheminée est posée sur le parquet, avec un âtre.
- Fichiers : `2026/js/cinematiques.js` (`SC.pole`, `SC.pharma`, `SC.ecully`, `SC.salon`, nouveau `pharmaRayon()`), `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Secrets des scènes : refaits, mieux intégrés et animés (version 1796115357)
- Les objets sont maintenant dessinés **dans les couches du décor** (même profondeur, mêmes couleurs, ombres portées), au lieu d'une couche posée par-dessus. Le mug d'origine de Pépin et sa fumée sont remplacés par le nouveau mug (retirés du décor `pole`).
- **Calendrier mural** : vrai calendrier accroché à un clou (image de Fourvière la nuit, page de juillet 2025, le 3 entouré). Le toucher ouvre un **agenda 2025** : la couverture se soulève, puis on tourne les pages (flèches, glisser ou toucher la page) : mars (10 : anniversaire d'Emma et Antoine, la première fois qu'on se voit ; **31 : ton premier message**), juillet (3 : **le jour où tout a vraiment commencé**), décembre (24 : le bracelet). Les dates s'entourent au feutre rouge, les notes s'écrivent à la main.
- **Mug « N°1 »** : il vacille de plus en plus à chaque toucher (le café éclabousse), et au 5e il bascule, le café coule, s'étale sur le bureau et goutte par le bord (bruitages).
- **Radio** (posée sur la machine à café) : jolie radio ancienne ; elle joue « Dance Dance », le cadran s'allume, des notes s'envolent tant qu'elle joue, avec le titre affiché.
- **Cadre** : cadre en bois avec passe-partout et reflet ; il s'agrandit depuis le bureau, un reflet passe sur la vitre.
- **Post-it en cœur** (déplacé sur le classeur, bien visible) : il s'ouvre en grand cœur avec le mot du jour écrit à la main.
- **« C + V »** gravé à la fac : en gros plan, la gravure se dessine trait par trait (avec la flèche de Cupidon), puis devient rose.
- **Valentinol** : vraie petite boîte en 3D sur l'étagère ; en gros, la boîte tombe puis la notice se déplie (notice façon pharmacie).
- **Fenêtre** de la rue : une silhouette se balance ; au toucher, lumières de fête, une 2e silhouette arrive, ils dansent puis se font un bisou (cœur).
- **Pigeon à bonnet** sur un rebord enneigé : il picore la tête, roucoule, s'envole (une plume tombe) puis revient se poser.
- Nouvelle écriture manuscrite (police Caveat, `media/polices/ecriture-caveat.woff2`, nom `EgMain`) pour les mots écrits à la main.
- Fichiers : `2026/js/cinematiques.js`, `2026/css/09-cinematiques.css`, `2026/js/fichiers.js`, `2026/js/langue-anglais.js`, nouveau `2026/media/polices/ecriture-caveat.woff2`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Scènes : 9 secrets cachés dans les décors (version 1796113869)
- Dans les scènes de l'histoire, des objets du décor se touchent (toucher ne fait pas avancer la scène) :
  - **Commissariat** : le petit cadre sur le bureau de Pépin (votre selfie dans le métro), le calendrier mural avec vos dates entourées (10 mars, 1er avril, 3 juillet, 24 décembre 2025), le post-it en cœur sur le classeur (un mot doux différent chaque jour, 24 en tout), le mug « N°1 » de Pépin (5 touchers : le café se renverse), la radio qui joue « Dance Dance » de Cage The Elephant (un extrait de 40 s).
  - **Fac** : « C + V » gravé dans un cœur sur la paillasse, qui s'allume.
  - **Pharmacie** : une boîte de « Valentinol » dans la vitrine, avec sa notice drôle.
  - **Rue de nuit** : une fenêtre allumée où une silhouette se met à danser.
  - **Écully** : un pigeon à bonnet de Noël sur le rebord de la fenêtre, qui roucoule et s'envole.
- Chaque secret trouvé : petit message « Secret des scènes trouvé ! (n/9) », note dans le suivi, champ `S.sEggs`. Nouveau succès « Œil de détective » (les 9 trouvés).
- Les personnages des scènes laissent passer le toucher (pour toucher un secret derrière eux). Les secrets ne s'affichent pas dans l'arène du boss final.
- Fichiers : `2026/js/cinematiques.js` (`EGGS`, `eggs()`, `eggTap()`, `eggFound()`, `POSTITS`), `2026/css/09-cinematiques.css`, `2026/js/succes.js`, `2026/js/medias.js` (`SCENEMED`), `2026/js/fichiers.js`, `2026/js/langue-anglais.js`, nouveaux `2026/media/scenes/cadre.webp` et `2026/media/scenes/radio-dance-dance.mp3`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Boss final, cadenas : zone comme avant, plus d'indice après une erreur (version 1796112432)
- La zone pour valider un chiffre reprend sa taille d'avant (de 12,5° à 8°) ; la vitesse plus rapide est gardée.
- Une erreur (ou « Trop lent ! ») ne montre plus le bon chiffre : plus de chiffre barré sur la plaque ni de chiffre surligné en doré sur le cadran. La réplique « Je t'ai mis un indice sur la plaque. » devient « Concentre-toi… 🤭 ». Le style du chiffre barré (`.vb-lkplate b s`) est retiré.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/css/07-boss-final.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Boss final : une manche de plus aux pizzas, cadenas un peu plus dur (version 1796112181)
- **Boîtes de Pizza Mario (partie 3)** : 5 boîtes à trouver au lieu de 4 (4 manches, puis toujours le dernier mélange plus dur).
- **Cadenas (partie 4)** : un tout petit peu plus difficile : le cadran tourne un peu plus vite (98°/s au départ au lieu de 92, +13°/s par chiffre au lieu de +12), et la zone pour valider se resserre un peu plus (de 12° à 7,5° au lieu de 12,5° à 8°).
- Fichiers : `2026/js/boss/boss-final.js`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Album : vidéos et photos en plein écran (version 1796111171)
- **Vidéos** : la vidéo prend tout l'écran (fond noir). Plus de barre « Enregistrer / Fermer » en dessous : juste une petite croix ronde, discrète, en haut à droite, et le titre en haut à gauche qui s'efface au bout de 3 s.
- **Photos (zoom)** : la photo prend tout l'écran, sans cadre. Sa légende (titre, date, texte, chapitre) est posée en bas de la photo et s'efface au bout de 4 s ; toucher la photo la fait revenir. Petite croix discrète en haut à droite, flèches ‹ › plus discrètes, toucher à côté de la photo la ferme.
- Les boutons « Enregistrer » du lecteur vidéo et du zoom sont retirés : on enregistre avec le bouton « 📥 Enregistrer dans la galerie » de l'album.
- Fichiers : `2026/js/album.js`, `2026/js/album-videos.js`, `2026/css/05-album.css`, `2026/css/06-boss-playlist.css`, `2026/index.html`, `2026/version.json`.

## 01/12/2026 · Sauvegardes : plus jamais effacées toutes seules (version 1796110862)
- **Bug grave** : une ancienne règle (`staleSave()` dans `js/etat.js`) effaçait au lancement, à partir du 1er décembre, toute partie jugée « de test » : une partie où le mode admin avait été ouvert en novembre (marque `S.tst`), où un jour était simulé, où des cases avaient été ouvertes avant leur date, ou où la fin était déjà jouée. Le 1er décembre au matin, la partie de Valentin a été effacée.
- La règle est supprimée, avec la marque `S.tst` posée par le mode admin. Une sauvegarde n'est plus effacée que si Célestine efface elle-même un emplacement (avec confirmation), par le bouton « Tout effacer » du mode admin, ou par la remise à zéro générale (`REMISE_A_ZERO`, seulement si Valentin la change).
- En plus, l'appli demande au navigateur de ne jamais vider son stockage (`navigator.storage.persist()`).
- Vérifié : une nouvelle partie ne se crée que dans un emplacement vide, et aucune mise à jour n'efface la sauvegarde.
- Fichiers : `2026/js/etat.js`, `2026/js/admin.js`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Jeu terminé : une musique de fond festive (version 1796056340)
- Une fois le boss final battu (`S.vbDone`), la musique de fond du calendrier n'est plus le thème « noir » mais **« fete »** : la même mélodie, passée en majeur, plus vive (126 au lieu de 96), avec des clochettes deux octaves plus haut. Elle démarre dès la fermeture du générique.
- `MUS.fond()` (`js/musique.js`) choisit le thème du calendrier ; `bgm()` ne relance plus la musique si le bon thème joue déjà ; l'interrupteur Musique du menu utilise aussi `MUS.fond()`.
- Fichiers : `2026/js/musique.js`, `2026/js/records-missions-transfert.js`, `2026/js/menu-demarrer.js`, `2026/js/boss/boss-final.js`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Album : enregistrer les photos et les vidéos dans la galerie (version 1796055005)
- Dans l'album ouvert, nouveau bouton **« 📥 Enregistrer dans la galerie »** : on choisit les photos ou les vidéos (seulement celles déjà débloquées). Dans le zoom d'une photo, « 📥 Enregistrer la photo » ; dans le lecteur vidéo, « 📥 Enregistrer ».
- **iPad / iPhone** : un 2e bouton « 📲 Enregistrer dans Photos » ouvre le menu de partage d'Apple → « Enregistrer l'image / la vidéo / N éléments » → app Photos.
- **Appli Android** : directement dans la galerie, album « Dossier 24 » (nouveau pont `galEnd` dans `MainActivity.java`, il faut la nouvelle appli ; l'ancienne les met dans Téléchargements).
- **Ordinateur** : les fichiers sont téléchargés.
- Les fichiers sont nommés `dossier24-01-titre-de-la-photo.jpg`, etc. Le suivi note « 📥 Enregistre … dans sa galerie ».
- Fichiers : `2026/js/album.js`, `2026/js/album-videos.js`, `2026/css/05-album.css`, `2026/js/langue-anglais.js`, `android/app/src/main/java/io/github/valentinrey/avent/MainActivity.java`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Vidéo de Tenerife : le parapente à la fin (version 1796053711)
- Le parapente (le dessin puis la vraie vidéo) passe à la fin du voyage, après Masca et juste avant le collage final. Musique et bruitages recalés.
- Nouveau nom `4-tenerife-voyage.mp4` / `.jpg` (pour que les appareils ne gardent pas la version d'avant) ; `4-tenerife-souvenirs.*` supprimés.
- Fichiers : `2026/videos/4-tenerife-voyage.mp4` et `.jpg`, `2026/js/contenu.js`, `outils/videos/4-tenerife/tenerife-bd.html`, `outils/videos/4-tenerife/LISEZMOI.md`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Vidéo de Tenerife : dessin animé + vraies photos + vraie vidéo, musique « Riptide » (version 1796053322)
- La vidéo n°4 de l'album mélange maintenant le dessin animé et le réel (1 min 39). Chaque étape commence dessinée, puis les vraies photos arrivent en polaroïds, et vos personnages animés passent la tête en bas avec une bulle : la crique, les combinaisons pour aller voir les tortues, le selfie au coucher de soleil, la photo stargazing, le plan de Siam Park, Célestine sur la corde du rappel et le groupe du canyoning, Valentin dans l'arbre et le selfie d'Anaga, l'église de Santiago del Teide. Le parapente montre 12 s de la vraie vidéo, avec son vrai son de vent. La fin est un collage de trois vrais polaroïds.
- La plage et le snorkeling avec les tortues sont deux étapes séparées.
- Musique : « Riptide » de Vance Joy (fichier envoyé par Valentin, gardé hors du dépôt), avec des bruitages synthétisés par-dessus (vagues, mouettes, plongeon et bulles, grillons, toboggan et splash, corde, oiseaux, cloches, déclic des polaroïds…).
- La vidéo s'appelle maintenant `4-tenerife-souvenirs.mp4` (nouveau nom pour que les appareils ne gardent pas l'ancienne) ; l'ancienne `4-tenerife.mp4` et sa miniature sont supprimées, ainsi que l'ancienne musique au piano (`outils/videos/musique-nostalgique.py`).
- Fichiers : `2026/videos/4-tenerife-souvenirs.mp4` et `.jpg`, `2026/js/contenu.js`, `outils/videos/4-tenerife/` (`tenerife-bd.html`, `decors.js`, `render.py`, `bruitages.py`, `photos/`, `parapente.mp4`, `parapente-son.wav`, `LISEZMOI.md`), `outils/videos/musique-nostalgique.py` (supprimé), `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Playlist : message de l'aléatoire raccourci (version 1796037702)
- En mettant l'aléatoire, le message dit simplement « 🔀 Lecture aléatoire » (plus « jamais deux fois la même avant d'avoir tout écouté »). Traduction anglaise ajoutée.
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Playlist : l'ordre aléatoire est tiré une fois, comme sur Spotify (version 1796037562)
- Avant, en aléatoire, chaque « Suivant » tirait une musique au hasard parmi celles qui restaient, et « Précédent » ne la remettait pas dans l'ordre : en avançant, reculant puis ré-avançant, on n'avait pas les mêmes musiques.
- Maintenant, mettre l'aléatoire (ou toucher « 🔀 Aléatoire ») tire **un ordre complet une seule fois**. Suivant / Précédent avancent et reculent dans cet ordre : deux en avant puis deux en arrière redonnent les mêmes musiques. Choisir une musique à la main se place dessus sans changer l'ordre. En boucle, on recommence le même ordre. Seul le fait de décocher puis remettre l'aléatoire tire un nouvel ordre. La file « À suivre » ajoutée à la main passe avant, puis on reprend l'ordre là où on était.
- Le bouton « 🔀 Aléatoire » de l'onglet playlist met bien l'aléatoire (avant, si l'aléatoire était coupé, il lisait dans l'ordre).
- L'ordre est gardé dans la partie (`S.mseq`, nouveau champ ; `S.mord` n'est plus utilisé).
- Fichiers : `2026/js/musiques-jeux.js` (`SEQ`, `pos`, `seqNeuve()`, `seqMaj()`, `voisine()`, `next()`, `playCtx()`), `2026/js/playlist-voix.js`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Appli Android : plus de mode hors-ligne du site dans l'appli (musiques « 0/24 ») (version 1796036906)
- Le suivi affichait « Musiques de l'appli Android : 0/24 relues » : les 24 musiques sont rangées dans l'appli, mais l'ancien mode hors-ligne du site (`sw.js`) était encore actif et bloquait leur relecture.
- Dans l'appli Android, le mode hors-ligne du site n'est plus installé (l'appli a déjà sa propre copie du site pour le hors-ligne). S'il était déjà là, il est retiré et la page se recharge une fois toute seule (`js/installation.js`). Sur le site et sur iPad, rien ne change.
- Le message du suivi dit maintenant pourquoi une musique n'a pas pu être relue (statut, mode hors-ligne encore actif ou non).
- Fichiers : `2026/js/installation.js`, `2026/js/musiques-jeux.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Appli Android : les musiques du fichier mystère sont bien retrouvées (version 1796036747)
- Après l'ouverture du fichier mystère dans l'appli Android, la playlist disait « Cette chanson n'est pas encore sur cet appareil ». Les musiques étaient bien rangées dans les fichiers de l'appli, mais la page les redemande par l'adresse `…/__mus/<clé>`, et le mode hors-ligne (`sw.js`) attrapait cette demande et la renvoyait sur Internet (où elles n'existent pas) : l'appli ne la voyait jamais. Le mode hors-ligne laisse maintenant passer ces adresses jusqu'à l'appli.
- Si certaines musiques ne peuvent pas être relues, le suivi reçoit « ⚠️ Musiques de l'appli Android : x/y relues ».
- Pas besoin de réinstaller l'appli ni de rouvrir le fichier : fermer et rouvrir l'appli (deux fois si besoin, le temps que le mode hors-ligne se mette à jour).
- Fichiers : `2026/sw.js`, `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Page de téléchargement : la nouvelle icône s'affiche vraiment (version 1796036197)
- Sur la page de téléchargement (et les écrans du code et de l'installation), les téléphones gardaient l'ancienne image en mémoire sous son nom. Le fichier s'appelle maintenant `icone-bracelet.svg` (nom jamais vu, donc forcément téléchargé) ; `icon-anim.svg` n'existe plus.
- Fichiers : `2026/icone-bracelet.svg` (renommé), `2026/app.html`, `2026/js/installation.js`, `2026/sw.js`, `outils/icone/`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Nouvelle icône : le vrai bracelet, sur fond rose (version 1796036113)
- L'ancienne icône (dossier en kraft, nuit bleu-noir, bracelet à plusieurs cœurs) est remplacée partout. La nouvelle montre **le vrai bracelet** en gros plan : son cœur rose taillé, serti dans ses griffes, et la maille forçat dorée, sur un fond rose framboise lumineux (plus de fond sombre), avec « N°24 » en doré et quelques étoiles. Elle est photographiée à partir du modèle 3D du bracelet (fait avec les photos du vrai).
- Partout : écran d'accueil iPad/iPhone (profil `avent.mobileconfig` refait), appli Android, icône du site, écran du code et de l'installation (version animée : les étoiles scintillent), fausse mise à jour.
- Nouvel outil `outils/icone/` pour la refaire (voir son `LISEZMOI.md`).
- Fichiers : `2026/icon-512.png`, `icon-192.png`, `icon-180.png`, `icon.svg`, `icon-anim.svg`, `2026/avent.mobileconfig`, `android/app/src/main/res/mipmap-*/ic_launcher.png`, `outils/icone/` (nouveau), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · iPad : passage en revue et corrections préventives (version 1796035923)
- Vérifié pour la tablette Apple de Célestine : la syntaxe du code passe jusqu'à Safari 12, et le vibreur, le plein écran, le son, le partage et la sélection du fichier mystère sont bien protégés. Aucune date lue d'une façon que Safari refuse.
- **Boîtes à pizza (boss final)** : même piège que pour Valentin (une animation pouvait empêcher la boîte de se soulever sur iPad, et donc cacher où est le bracelet). Corrigé.
- **Panneaux flous** (tuto, nouvelles photos de l'album, zoom de l'album, joie du toit, CGU) : le flou n'existait pas sur les iPad avant iPadOS 18, il est ajouté pour eux.
- **Tailles d'écran** : 6 jeux (et le labo) calculaient leur taille avec une unité inconnue des iPad avant iPadOS 15.4 ; ils ont maintenant une taille de secours.
- **Appui long** : dans les jeux et les scènes, un appui long ne sélectionne plus le texte et n'ouvre plus le menu « Enregistrer l'image » (on peut toujours écrire dans les champs). **Double toucher** : il ne zoome plus la page (on peut toujours pincer pour zoomer).
- `CLAUDE.md` : nouvelle règle « iPad (Safari) » pour ne plus refaire ces erreurs.
- Rien ne change à l'écran sur ordinateur.
- Fichiers : `2026/css/01-base.css`, `2026/css/02-mini-jeux.css`, `2026/css/03-labo.css`, `2026/css/04-oeufs-casino-succes.css`, `2026/css/05-album.css`, `2026/css/06-boss-playlist.css`, `2026/css/07-boss-final.css`, `2026/css/11-menu-demarrer.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 30/11/2026 · Installation iPad/iPhone : la bonne icône ; plus de Valentin qui traîne dans les scènes (version 1796035048)
- **Installation iPad/iPhone** (« ⚡ Installer l'appli » sur la page de téléchargement) : le profil `avent.mobileconfig` contenait encore l'ancienne icône (le sapin avec la photo de Célestine). Il a maintenant l'icône actuelle (le dossier n°24), et de nouveaux identifiants internes pour que l'iPad le reprenne bien. Le nom et l'adresse ne changent pas. L'appli Android avait déjà le bon visuel.
- **Scènes de l'histoire** (prologue où Célestine présente les suspects à Pépin, etc.) : Valentin, caché hors de l'image tant qu'il n'entre pas, pouvait apparaître et glisser de gauche à droite sur certains appareils (une animation passait par-dessus sa position « hors de l'image »). Un personnage pas encore entré est maintenant aussi invisible et sans animation (même chose pour Célestine avant son entrée).
- Fichiers : `2026/avent.mobileconfig`, `2026/css/07-boss-final.css`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Dossier : l'agrandissement du selfie s'ouvre directement en 3D (version 1795971221)
- La pièce « Agrandissement du selfie » (jour 20) n'affiche plus le dessin rond du labo : elle ouvre directement le cœur en 3D (avec la trace de colle), titre « Agrandissement du selfie », sous-titre « Le vide-poche de 7 h 51, agrandi par le Dr Rodolphe. Fais-le tourner. ». Nouveau type de pièce `k: 'v3'` (`obj:` = l'objet de `OBJ3D`), ouvert par `pieceOpen()` ; retour au dossier par « Retour ». Le dessin `PH.zoom` et son bouton 3D sont supprimés, traductions mises à jour.
- Fichiers : `2026/js/enquete/dossier-accusation.js`, `2026/js/enquete/suspects-pieces.js`, `2026/js/vue-3d.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Cœur 3D : trace de colle plus petite et rose (version 1795971008)
- La pellicule de colle est deux fois plus petite (rayon 2,2 cm du modèle au lieu de 4) et teintée rose, proche de la couleur du cœur. Toujours intégrée à la surface, brillante et translucide.
- Fichier renommé `coeur-trace.glb` pour que les applis téléchargent la nouvelle version.
- Fichiers : `2026/3d/coeur-trace.glb`, `2026/js/vue-3d.js`, `2026/js/fichiers.js`, `outils/3d-colle/`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Cœur 3D : la colle refaite, intégrée à la surface (version 1795970872)
- Les gouttes blanches posées sur le cœur faisaient « du blanco » qui flottait : retirées. La colle est maintenant une fine pellicule qui épouse la surface du modèle (la griffe arrière droite et le bord de la pierre), en vernis miel translucide et brillant, au bord irrégulier. Visible en faisant tourner le cœur, sans être criarde.
- Fichier renommé `coeur-recolle.glb` (les appareils gardaient `coeur-colle.glb` en mémoire). Script : `outils/3d-colle/colle.mjs` (nouvelle méthode, voir son `LISEZMOI.md`).
- Fichiers : `2026/3d/coeur-recolle.glb`, `2026/js/vue-3d.js`, `2026/js/fichiers.js`, `outils/3d-colle/`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Cœur 3D : nouveau nom de fichier (version 1795970609)
- `2026/3d/coeur.glb` s'appelle maintenant `coeur-colle.glb`, pour que les applis (qui gardent les fichiers 3D en mémoire sous leur nom) téléchargent forcément la version avec la colle.
- Fichiers : `2026/3d/coeur-colle.glb` (renommé), `2026/js/vue-3d.js`, `2026/js/fichiers.js`, `outils/3d-colle/`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Cœur 3D : la trace de colle se voit (version 1795970590)
- Sur le cœur en 3D (« Voir l'objet en 3D » sous l'agrandissement du selfie), la colle de Noémie est maintenant visible : des gouttes blanc nacré, translucides et brillantes, posées sur la pierre au pied de la griffe arrière droite, avec une petite coulure sur la griffe. Visible sans être éclatante.
- Fabriqué par `outils/3d-colle/colle.mjs` (relançable, voir son `LISEZMOI.md`).
- Fichiers : `2026/3d/coeur.glb`, `outils/3d-colle/` (nouveau), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Agrandissement du selfie : plus d'étiquette « trace de colle ? » (version 1795970278)
- Sur la photo agrandie par le Dr Rodolphe (jour 20), la flèche et l'étiquette « trace de colle ? » sont retirées : c'est à Célestine de voir la colle sur le cœur.
- (La colle en 3D a été faite juste après : voir l'entrée au-dessus.)
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Puzzle : le nouveau formulaire s'affiche vraiment (version 1795969862)
- Sur les appareils, l'ancien formulaire (5 cœurs) restait affiché : l'appli garde les images en mémoire sous leur nom et l'appli Android en a une copie intégrée. Le fichier s'appelle maintenant `formulaire-un-coeur.webp` (nom jamais vu par l'appli, donc forcément téléchargé) ; `formulaire-accusation.webp` n'existe plus.
- Fichiers : `2026/media/puzzle/formulaire-un-coeur.webp` (renommé), `2026/js/medias.js`, `2026/js/fichiers.js`, `outils/formulaire/`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Puzzle : formulaire d'accusation refait, cohérent avec l'enquête (version 1795969388)
- L'image du formulaire (celle qu'on découvre morceau par morceau derrière les cases) disait « Le bracelet aux cœurs roses », montrait un bracelet à 5 cœurs, « petits cœurs roses », « offert le 24 décembre 2024 », « disparu vendredi 28 novembre » et « Fabien et Valérie ». Refaite à l'identique (même mise en page, 1200 × 1800) avec : « Le bracelet au cœur rose », **un seul cœur rose serti** dans la chaîne, « un cœur rose serti », offert le 24 décembre 2025, « Constaté le : dimanche 29 novembre », et « Valérie ». L'ancienne image est remplacée (même fichier).
- Source pour la refaire : `outils/formulaire/` (`formulaire.html`, `fabrique.mjs`, `LISEZMOI.md`).
- Fichiers : `2026/media/puzzle/formulaire-accusation.webp`, `outils/formulaire/` (nouveau), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Enquête : nouvelle timeline, chaque suspect reste crédible jusqu'au jour 20 (version 1795969184)
- Idée : Célestine ne sait plus quand elle a eu le bracelet au poignet pour la dernière fois. Chaque suspect reste crédible jusqu'à ce qu'une pièce plus tardive l'innocente ; tout se resserre du jour 20 au jour 22.
- **Prologue et déclaration** : « Je l'enlève tout le temps : pour la douche, les TP, les ongles… », « je pense l'avoir rangé dans ma trousse » (plus de contradiction).
- **Noémie** : photo des ongles finis (jour 4) avec le **poignet nu** ; ses aveux : elle a recollé le cœur et **glissé le bracelet dans la poche du manteau**. Accusation et fiche mises à jour (le bracelet est de retour jeudi soir).
- **Emma** : photo du resto (jour 6) : Célestine **enlève son bracelet** (« il accroche mon pull »), il pend de sa main ; puis Emma a le sac ouvert (jour 7). Ses aveux : elle n'a touché qu'aux lunettes. Son accusation : Pépin rappelle que vendredi à 7 h 51 le bracelet était à la maison.
- **Pièces déplacées** : badges de la BU jour 19 → 17, clés de l'appart 17 → 18, agrandissement du selfie 18 → 20, lettre de Valérie 21 → 20, message d'Eya 20 → 21 (daté « Lun. 21 déc. »). Rapports : la lettre de Valérie au jour 20, le message d'Eya au jour 21.
- **Accusation de Valentin** : le raisonnement complet (selfie + agrandissement avec la colle de Noémie, il part après elle et ferme à clé, seuls à avoir la clé, Eya à Bellecour).
- Traductions anglaises mises à jour, anciennes retirées.
- Fichiers : `2026/js/histoire.js`, `2026/js/enquete/suspects-pieces.js`, `2026/js/menu-demarrer.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Triche « Toutes les cases ouvertes » : vraiment ouvertes (version 1795968932)
- Sur ON, les 24 cases sont maintenant réellement ouvertes, comme si elle les avait touchées : on voit les morceaux du puzzle derrière, le labo, la roue et le casino sont débloqués, les pièces du dossier arrivent. Sur OFF, on remet exactement les cases ouvertes d'avant la triche (gardées dans `S.casesAvant`).
- Fichiers : `2026/js/admin.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Mode admin : triche « Toutes les cases ouvertes » (version 1795968807)
- Nouveau bouton dans le mode admin : « 📅 Toutes les cases ouvertes (triche) : ON/OFF ». Sur ON, les 24 cases sont ouvertes tout de suite, sans changer la date (`S.casesTout`, lu par `unl()` dans `js/etat.js`). Sur OFF, elles redeviennent ouvertes selon la date. Le suivi reçoit un message à chaque changement.
- Fichiers : `2026/js/admin.js`, `2026/js/etat.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Resto de jeudi : plus de bras en trop, et plus de bracelet « vu mercredi » (version 1795967809)
- Photo du resto (jour 6) : le bras de Célestine qui levait son verre faisait un 3e bras. Maintenant ses deux avant-bras sortent de son corps et sont posés sur la table, de chaque côté de la pizza ; le bracelet (un seul cœur) est à son poignet.
- Le selfie de la BU ne montre plus le bracelet, donc on ne dit plus qu'on le voit mercredi : accusation de Noémie (« Jeudi au resto, il est encore à votre poignet. Deux jours après… »), accusation d'Erika (« Mercredi, nous quatre à la BU »), fiche de Noémie (« encore au poignet de Célestine le jeudi soir »). Traductions mises à jour.
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/js/histoire.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Enquête : on ne dit plus nulle part qu'Eya est partie tôt du TP (version 1795967707)
- Seuls les badges de la BU (jour 19) doivent montrer qu'Eya ment : elle dit avoir révisé à la BU vendredi, et elle n'y a jamais badgé.
- Règlement des TP (jour 10) : « Présents : Célestine, Nora, Erika, Eya » (plus de « partie à 11 h 30 »).
- Fiche d'Eya : trait « 🧪 Au TP vendredi matin », description « Elle était aussi au TP du vendredi matin », déposition « Vendredi après le TP ? J'étais à la BU, à réviser. »
- Audition de Nora : « Eya est partie avant la fin, vers 11 h 30 » remplacé par « On a fini la manip pile à 12 h 30, comme d'hab. »
- Accusation d'Eya : Célestine lui oppose les badges (« Les badges disent que tu n'y as jamais mis les pieds. Tu étais où ? ») au lieu de son départ à 11 h 30.
- Traductions anglaises mises à jour.
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/js/histoire.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Selfie de la BU : plus de bras en trop (version 1795967651)
- Le bras posé sur l'épaule d'Eya faisait un 3e bras (son corps dessiné a déjà ses deux bras) : retiré, avec le bracelet qu'il portait. Le selfie montre simplement les quatre filles.
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Selfie de la BU : plus de bras en « boudin » (version 1795967410)
- Les deux bras de Célestine (celui qui tient le téléphone en bas à gauche et celui levé en V) faisaient deux tubes de peau bizarres : retirés. Elle a maintenant le bras autour d'Eya, la main sur son épaule, et le bracelet (un seul cœur) se voit à son poignet.
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Dossier : selfie de la BU et resto de jeudi refaits, un seul cœur partout, plus de « touche pour repérer » (version 1795967250)
- **Selfie de la BU (jour 5)** refait : les quatre filles côte à côte (Célestine devant, qui tient le téléphone), un V avec la main, le bracelet à son poignet avec **un seul cœur** et sans gros reflet blanc, le visage d'Eya moins rouge, carrures plus larges sous les visages.
- **Resto de jeudi (jour 6)** refait de la même façon : Noémie, Célestine et Emma alignées, Célestine qui lève son verre, bracelet à **un seul cœur**, lumière chaude du resto.
- **Les cous sont sous les visages** dans toutes les photos : chaque vraie tête a son décalage de menton (`mx` dans `PHQUI`), le corps est placé dessous.
- **Selfie de 7 h 51 (jour 16)** : le bracelet dans le vide-poche avait aussi 3 cœurs, il n'en a plus qu'un. Le dessin du bracelet (`phBracelet`) ne peut plus faire qu'un seul cœur.
- **Plus de « 🔍 Touche la photo pour repérer un détail »** : les photos du dossier ne sont plus interactives (zones `PHZ`, `phTap`, liste des détails trouvés et leurs styles supprimés, traductions retirées). C'est à Célestine d'observer seule. Les détails à toucher sur les objets 3D de la vitrine restent.
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/js/enquete/dossier-accusation.js`, `2026/css/08-dossier.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Menu et CGU : plus aucune mention des mini-jeux (version 1795966529)
- Célestine reçoit le calendrier avant le 1er décembre, cases fermées : elle ne doit pas savoir qu'il y a un mini-jeu derrière chaque case.
- CGU : article 1 « … une enquête pendant 24 jours, une case par jour » (plus « un jeu par jour ») ; article 4 « Mauvaise foi » remplacé par « Curiosité » : « Se demander ce qui se cache derrière chaque case est autorisé. Le demander à Valentin est inutile : il ne dira rien. »
- Options du menu et Paramètres : « Sons des mini-jeux » → « Bruitages », « Musique des mini-jeux » → « Musiques ».
- Emplacements de sauvegarde : la ligne « Mini-jeux réussis · Boss battus » n'apparaît plus tant qu'aucune case n'est ouverte ; ensuite « Cases réussies », et les boss seulement quand un boss est battu.
- Écran du fichier mystère : « pour pouvoir lancer le jeu » → « pour pouvoir commencer ».
- Fichiers : `2026/js/menu-demarrer.js`, `2026/js/parametres.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Options : le bouton « Installer l'appli » marche (version 1795966467)
- Dans ⚙️ Options du menu de démarrage, « 📲 Installer l'appli » ouvrait bien l'écran d'installation, mais **derrière** le menu : on ne voyait rien. Ouvert depuis le menu, il passe maintenant devant (et « Continuer dans le navigateur » ramène au menu).
- Fichiers : `2026/js/installation.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Conditions générales : plus un mot sur le bracelet (version 1795966357)
- Les CGU se lisent tout au début : elles ne parlent plus du bracelet, pour ne rien dévoiler.
- Article 1 (Objet) : « Le présent calendrier a pour objet de te faire mener une enquête pendant 24 jours, une case et un jeu par jour. Toute tentative de deviner le coupable avant le 24 reste formellement encouragée. »
- Article 4 : « Bijoux » (bracelet perdu, volé…) est remplacé par « Mauvaise foi » : « En cas de défaite à un mini-jeu, la mauvaise foi est autorisée, et même conseillée : le jeu avait forcément un bug. »
- Traductions anglaises ajoutées.
- Fichiers : `2026/js/menu-demarrer.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Fluidité : le calendrier ne travaille plus pour rien (version 1795963511)
- Rien ne change à l'écran (captures avant/après identiques au pixel près), mais l'appli travaille beaucoup moins quand on ne fait rien. Mesuré sur un ordinateur ralenti 4 fois pour imiter une tablette : écran titre 85 % → 2 % d'occupation, calendrier 48 % → 1 %, calendrier avec les 24 cases qui brillent 2 %, et tous les onglets et pages des jours autour de 1 %.
- **Effets (neige, cœurs, confettis, paillettes)** : la grande couche de dessin par-dessus l'appli était redessinée 60 fois par seconde même vide. Elle s'endort maintenant quand il n'y a rien à dessiner, et se réveille toute seule (confettis, toucher, cœurs activés, retour d'un jeu ou de l'appli). Quand seuls les cœurs tombent, elle est redessinée 30 fois par seconde au lieu de 60 (ou 120 sur iPad récent) : ils avancent deux fois plus à chaque image, donc même vitesse. Les cœurs sont dessinés une fois dans une petite image puis recopiés.
- **Écran titre** : le halo des 12 ampoules de la guirlande était recalculé à chaque image ; c'est maintenant une couche fixe qui pâlit avec l'ampoule.
- **Fond de l'appli** : le dégradé (vert ou Boudoir rose) n'est plus un « fond fixe » que la tablette repeignait à chaque défilement, c'est une couche fixe à part (`body::after`).
- **Cases à ouvrir** : leur halo doré qui pulse n'est plus une ombre recalculée, c'est une couche dont seule la transparence change (`.day.ok::before`).
- **Candy Noël** : le damier du plateau est dessiné une seule fois puis recopié, au lieu de 81 petits carrés à chaque image.
- Fichiers : `2026/js/neige-confettis.js`, `2026/css/01-base.css`, `2026/css/11-menu-demarrer.css`, `2026/js/jeux/j18-candy-noel.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Vitrine : la tablette de révision, souvenir du boss Nora (version 1795961815)
- Nouveau souvenir 3D gagné en battant Nora (jour 15, les fiches) : la tablette de Célestine (format iPad Air 11 pouces, aluminium, bords arrondis, verre noir, bloc photo au dos) avec son stylet blanc aimanté sur le bord du haut. Sur l'écran, sa vraie fiche « Traitement chez la femme enceinte » (photo envoyée par Valentin, redressée), bien lisible et un peu lumineuse. Un détail à toucher sur la fiche.
- Tout est fabriqué par programme (pas de crédits Meshy) : `outils/3d-tablette/` (`ecran.py`, `ecran.jpg`, `fabrique.mjs`, `LISEZMOI.md`).
- Fichiers : `2026/3d/tablette.glb` (nouveau), `outils/3d-tablette/` (nouveau), `2026/js/vue-3d.js`, `2026/js/tresors.js`, `2026/js/fichiers.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Plan de Lyon : Bellecour ne trahit plus l'enquête (version 1795961476)
- L'épingle « Place Bellecour » du plan disait dès le début « Valentin y change toujours de métro. Eya y faisait du shopping vendredi midi. » : ça contredisait tout de suite Eya (qui dit être à la BU) et ça faisait du passage de Valentin à Bellecour un indice énorme. Elle dit maintenant simplement « La grande place du centre, avec sa station de métro : tout Lyon y passe. », sans aucun suspect accroché. Le mensonge d'Eya et le passage de Valentin se découvrent par les pièces du dossier, comme prévu.
- Fichiers : `2026/js/enquete/plan-liege-notes.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Déco rose : plus de petit gel au toucher, et le coffret qui s'ouvre devient rose (version 1795961169)
- Toucher l'écran avec la déco des cœurs faisait geler l'appli une demi-seconde : les petits cœurs des paillettes étaient dessinés comme des émojis à chaque image. Ils sont maintenant dessinés une seule fois puis recopiés (`SPKH`), il y en a un peu moins (10 par toucher, 60 au plus), le fond aux lumières flottantes est préparé une fois pour la carte graphique (`will-change`) et le flou derrière les panneaux roses (coûteux sur tablette) est retiré. Mesuré : les images restent à 60 par seconde pendant les touchers.
- Avec le Fond rose, l'animation d'ouverture d'une case (le gros coffret qui s'ouvre) n'est plus rouge : portes roses comme les cases, fond framboise.
- Fichiers : `2026/js/neige-confettis.js`, `2026/css/01-base.css`, `2026/css/09-cinematiques.css`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Atelier déco : des décos rose et or bien plus belles, et le thème « Rose & Or » (version 1795960930)
- **🌸 Fond rose → Boudoir rose :** vrai dégradé rose (poudré → framboise), lumières floues roses et dorées qui flottent lentement derrière l'appli, panneaux en verre rose nacré, barres du haut et du bas rosées, et les cases à ouvrir deviennent de petits coffrets roses avec un ruban doré et un nœud 🎀 qui bouge (il s'envole quand on touche la case).
- **✨ Écriture dorée → Or véritable :** titres dorés avec un halo et un reflet de lumière qui passe sur le grand titre, liserés et lueur dorés autour des boutons et des panneaux, chiffres des cases en or, barres de progression dorées.
- **💗 Tempête de cœurs → Pluie de cœurs et paillettes :** cœurs de tailles différentes, un sur quatre doré, qui scintillent ; des paillettes dorées et des petits cœurs jaillissent sous le doigt quand elle touche l'écran (pas pendant les mini-jeux, le toit, les objets 3D ni le boss final).
- **💗✨ Bonus Rose & Or :** quand les trois décos sont réunies (et activées), une vague dorée traverse l'écran une fois avec des confettis et le message « Thème Rose & Or débloqué ! » (`S.roseOr`, suivi : « 💗 Débloque le thème Rose & Or »), et les confettis des victoires deviennent roses et dorés.
- Mêmes prix qu'avant. Descriptions de la boutique et de l'atelier mises à jour (+ anglais).
- Fichiers : `2026/css/01-base.css`, `2026/js/neige-confettis.js` (`ROSEOR`, `roseOrVague()`, paillettes `SPK`), `2026/js/interface.js`, `2026/js/jours.js`, `2026/js/labo.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Générique de fin : les testeurs à leur place (version 1795960038)
- Justine, Luc et Tiffany sont ajoutés à la ligne existante « TESTEURS DU SITE » du générique de fin : « Gaspard, Alexandre, Victor, Justine, Luc et Tiffany ».
- La partie « TESTEURS DU JEU » ajoutée juste avant (générique) et la ligne « Testeurs du jeu » des 🎬 Crédits du menu sont retirées, avec leurs traductions : les testeurs ne sont qu'à un seul endroit.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/menu-demarrer.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Toit : un bouton ✕ pour quitter (version 1795960014)
- Sur le toit (« Livraison spéciale »), un bouton rond ✕ sous le 🏆 permet de quitter la partie à tout moment, sans rien livrer : le toit se ferme et on revient là où on était, sans essayer d'ouvrir un fichier. Le suivi note « 🚪 Quitte le toit ». Sur ordinateur, appuyer d'abord sur Échap pour libérer la souris.
- Fichiers : `2026/js/musiques-jeux.js` (`.mysl-quit`, `quitte` dans `mysLancer()`), `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Carnet d'enquête : Jean-Baptiste devient l'ex de Noémie (version 1795959502)
- Sur la fiche de Noémie, « 💑 En couple avec Jean-Baptiste » devient « 💔 Ex de Jean-Baptiste ». C'était la seule mention de lui comme son copain (le générique dit seulement « Jean-Baptiste — cité dans le dossier »).
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Crédits : les testeurs du jeu (version 1795959479)
- Justine, Luc et Tiffany, qui ont testé le jeu, sont ajoutés : dans le générique de fin du boss final (« TESTEURS DU JEU · Justine, Luc et Tiffany · merci d'avoir tout essayé avant elle », juste avant les remerciements) et dans 🎬 Crédits du menu de démarrage (« Testeurs du jeu »).
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/menu-demarrer.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Fin du boss final : le moment d'ouvrir la vraie petite boîte (version 1795959305)
- Valentin offre en vrai une petite boîte avec le calendrier (« ne l'ouvre pas tant que le calendrier ne te le dit pas »). Dans la dernière scène, après la révélation de la gravure « 03.07.2025 », Valentin dit : « Et maintenant… tu te souviens de la petite boîte que je t'ai donnée avec le calendrier ? », « Celle que tu ne devais SURTOUT PAS ouvrir avant que le calendrier te le dise… 🤫 », « C'est le moment. Tu peux l'ouvrir. 🎁 », puis la narration : « Prends la petite boîte, ouvre-la… et regarde ce qu'il y a dedans. 💝 » (avec des 🎁 qui s'envolent), avant « Joyeux Noël, Célestine. Je t'aime. 💘 ».
- Cette dernière scène n'a plus de bouton « Passer », pour que Célestine ne rate pas ce moment.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final, le cadenas : un peu plus difficile (version 1795959221)
- Le cadran tourne plus vite (92°/s au départ au lieu de 78, +12°/s à chaque chiffre au lieu de +9) et la zone pour valider un chiffre est plus étroite (de 12,5° à 8° au lieu de 15° à 10,5°).
- Fichiers : `2026/js/boss/boss-final.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final, duel de rock : moins de pas (version 1795959164)
- Il faut maintenant 22 bons pas (au lieu de 30) pour vider la barre de vie de Valentin pendant le duel de rock. Un pas raté ne compte toujours pas.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final, duel de rock : un pas raté ne fait plus de dégâts à Valentin (version 1795959110)
- Avant, la partie 2 s'arrêtait après 30 pas quoi qu'il arrive, et Valentin perdait toute sa vie à la fin même si Célestine s'était trompée. Maintenant, seuls les bons pas le touchent (un raté coûte 8 PV à Célestine et rien à Valentin), et la danse continue jusqu'à ce que sa barre de vie soit vide : 30 bons pas en tout.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · « Continuer dans le navigateur » ouvre directement l'écran de démarrage (version 1795958859)
- Après « Continuer dans le navigateur » (ou après le code d'accès dans l'appli), on voyait quelques secondes la grille du calendrier avant l'écran « Le bracelet au cœur rose ». Maintenant l'écran de démarrage s'ouvre tout de suite (`menuDirect()` dans `js/installation.js`).
- Fichiers : `2026/js/installation.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final (combat Pokémon) : 4 attaques prioritaires pour Célestine (version 1795955378)
- En plus de « 📺 Spoiler » et « 🧹 Ménage surprise », « 📸 Photo gênante » et « 🧊 Pieds gelés » passent aussi en priorité : le premier menu « Attaque » de Célestine propose exactement ces 4 attaques (dans un ordre au hasard). Toujours sans répétition avant d'avoir tout vu.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final (combat Pokémon) : les attaques personnalisées passent en premier (version 1795955245)
- Les attaques réécrites par Valentin sortent en priorité : pour Célestine, « 📺 Spoiler » (Lupin) et « 🧹 Ménage surprise » (les habits) sont proposées dans le premier menu ; pour Valentin, la poignée de la casserole, le dos pour dormir, les épices et les chaussons d'escalade passent avant les autres (dans un ordre au hasard entre elles).
- Toujours aucune répétition : une attaque ne revient qu'une fois que toutes les autres sont passées, puis le cycle recommence (de nouveau avec les personnalisées en tête). Ces attaques portent la marque `pr: 1` dans `ATKP` / `VMP`, triées par `prio()`.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final (combat Pokémon) : trois attaques en moins, Valentin se soigne sur TikTok (version 1795955134)
- Attaques de Valentin supprimées : le rêve raconté pendant 20 minutes, le chauffage à 16 °C et « J'arrive dans 5 min ».
- Quand Valentin se soigne (une fois, +15 PV), il « scrolle sur TikTok des vidéos de fruits faites par IA… 🍓📱 » au lieu de regarder une série sous un plaid.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final (combat Pokémon) : plus de console, et les épices dans le désordre (version 1795955045)
- L'attaque V6 de Valentin (« Encore 5 minutes… » à la console) est supprimée.
- L'attaque V15 (le pot de Nutella vide) est remplacée : « VALENTIN ne remet pas les épices dans le bon ordre… » puis « Pour lui, ce n'est rien. Pour Célestine, c'est un COUP CRITIQUE ! 💥 ». Mêmes dégâts (12 à 15 PV).
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final (combat Pokémon) : Valentin tourne le dos pour dormir (version 1795954917)
- L'attaque V5 de Valentin (« RONFLEMENT SONIQUE ») est remplacée : « VALENTIN tourne le dos à Célestine pour dormir ! » puis « Célestine met 40 minutes de plus à trouver le sommeil. 😴 ». Mêmes dégâts (11 à 14 PV).
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final (combat Pokémon) : Valentin cherche la poignée de la casserole (version 1795954857)
- L'attaque V4 de Valentin (« On mange quoi ce soir ? ») est remplacée : « VALENTIN demande : « Elle est où, la poignée de la casserole ? » » puis « Ça fait plus d'un an que vous habitez ensemble… et elle est TOUJOURS rangée dans le même tiroir. 🙄 ». Mêmes dégâts (7 à 9 PV).
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final (combat Pokémon) : le ménage surprise range ses habits (version 1795954676)
- L'attaque « 🧹 Ménage surprise » de Célestine dit maintenant « CÉLESTINE range ses habits qui traînent ! » puis « Valentin ne les retrouvera jamais 👕💀 » (avant : elle rangeait sa console).
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final (combat Pokémon) : le spoiler, c'est LUPIN (version 1795954624)
- L'attaque « 📺 Spoiler » de Célestine dit maintenant « CÉLESTINE spoile la fin de LUPIN ! » au lieu de « …la fin de sa série ! ».
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Boss final, combat façon Pokémon : nouvelle attaque « chaussons d'escalade » (version 1795953897)
- Valentin a une nouvelle attaque dans la partie 1 du boss final : « VALENTIN utilise CHAUSSONS D'ESCALADE ! », « Il te fait sentir ses chaussons d'escalade… ils puent vraiment. 🤢 », « Célestine s'évanouit ! 😵 ». Elle perd 13 à 16 PV (un peu plus que les autres attaques).
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Suivi : Valentin peut ouvrir un boss à distance (version 1795953869)
- Nouveau bouton « 🎙️ Ouvrir un boss » dans les actions du site/appli de suivi : on choisit un des 6 boss (avec son état : fermé, déjà accessible, déjà ouvert, battu) et un petit mot facultatif.
- Côté calendrier, la commande arrive comme les cadeaux (dès qu'elle est libre, pas pendant un jeu) : « 📨 Convocation spéciale ! » avec « 🎙️ Y aller » (ouvre la case du jour) ou « Plus tard ». Le bouton « Auditionner » apparaît alors dans la case même si le mini-jeu n'est pas réussi. C'est gardé dans la partie (`S.bossOk`) et envoyé au suivi ; le journal du suivi note « 🎙️ Valentin ouvre l'audition de … ».
- Fichiers : `suivi/index.html`, `2026/js/pickpocket.js`, `2026/js/jeu-du-jour.js`, `2026/js/etat.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Œuf caché du jour 24 : c'est bien la pièce du cœur de l'image (version 1795953641)
- Bug trouvé par Valentin : l'indice dit « La pièce du cœur aime faire un tour de plus que les autres », mais l'œuf sortait en faisant tourner la 3e pièce du bord gauche en partant du bas. Le calcul du « centre » ne marchait que pour une grille impaire ; le puzzle fait 6 × 6, il prenait donc une pièce du bord.
- Maintenant, l'œuf sort en touchant 4 fois de suite (un tour complet) une des pièces du centre de l'image : les 4 du milieu pour une grille paire, celle du milieu pour une grille impaire.
- Fichiers : `2026/js/jeux/j24-puzzle-final.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Quiz du jour 23 : nouvelle question sur l'oncle (version 1795953591)
- « Pierre qui roule n'amasse pas… » (réponse Mousse) est remplacée par « Comment s'appelle le frère de mon père ? » (réponse : Julien). L'ancienne question et ses traductions sont supprimées.
- Fichiers : `2026/js/contenu.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Notre mot fléché (jour 16) : trois nouveaux indices (version 1795953485)
- MESSAGES : « Ils parlaient de fleur ». SOIREE : « Lieu de notre première rencontre ». FLEURS : « T'as dû en apprendre une infinité ». Les anciens indices et leurs traductions sont remplacés.
- Fichiers : `2026/js/jours.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Code d'accès 1601 au démarrage, et le fichier mystère sur la page de téléchargement (version 1795952890)
- **Code d'accès :** au tout premier lancement, un écran rose demande le code secret **1601** avant d'ouvrir le calendrier (sur le site, dans l'appli Android et sur iPad/iPhone). Un mauvais code fait trembler l'écran (« Mauvais code, réessaie 🙈 »). Le bon code est retenu sur l'appareil : il n'est demandé qu'une fois. Le suivi reçoit « 🔑 Code d'accès entré ». Le code se change dans `CODE_ACCES` (`js/config.js`).
- **Page de téléchargement :** juste après le code, en ouvrant le lien du site dans le navigateur, on arrive sur la page « Installe ton appli » (téléchargement de l'appli, ou « Continuer dans le navigateur »). Elle propose maintenant aussi le bouton **« Télécharger le fichier mystère »**. La page `app.html` propose en plus « Ou continuer dans le navigateur » sur téléphone et tablette.
- **Nouveau lien SwissTransfer** pour le fichier mystère (l'ancien expirait) : il sert partout (jeu, page de téléchargement, `app.html`).
- Fichiers : `2026/js/config.js`, `2026/js/installation.js`, `2026/js/etat.js`, `2026/js/contenu.js`, `2026/css/05-album.css`, `2026/app.html`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Mode admin : triche « Toute la vitrine 3D » (version 1795909829)
- Nouveau bouton ON/OFF dans le mode admin : « 🧊 Toute la vitrine 3D (triche) ». Sur ON, tous les souvenirs de la vitrine des Trésors sont ouverts, même ceux des boss pas encore battus. Sur OFF, ils se débloquent de nouveau selon les boss battus. Le réglage est gardé dans la partie (`S.vitTout`) et le suivi le note.
- Fichiers : `2026/js/admin.js`, `2026/js/tresors.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 29/11/2026 · Vitrine : la blouse de la pharmacie, souvenir du boss Sandrine (version 1795909501)
- Nouveau souvenir 3D dans la vitrine des Trésors, gagné en battant Sandrine (jour 19, la pharmacie) : la blouse de Célestine. C'est une tunique blanche à manches courtes, col en V, fermeture verte et poches à rabats verts. Elle a été faite avec Meshy à partir de sa photo : d'abord une image de référence validée par Valentin, puis la 3D (39 crédits Meshy en tout).
- Son badge, épinglé côté cœur, est fabriqué par programme pour que le texte soit net : fond blanc, croix de pharmacie verte, « Célestine NOËL », « Étudiante en pharmacie ». Le logo de l'enseigne n'est pas reproduit. Un détail à toucher sur le badge.
- Fichiers : `2026/3d/blouse.glb` (nouveau), `outils/3d-badge/` (nouveau : `badge.py`, `ajoute-badge.mjs`, `LISEZMOI.md`), `2026/js/vue-3d.js`, `2026/js/tresors.js`, `2026/js/fichiers.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Toit : la luge ne traverse plus les immeubles (version 1795896179)
- En fonçant dans la ruelle sans passer par le trampoline, la luge et Célestine traversaient l'immeuble de Valentin : les murs des immeubles n'étaient pas pris en compte pour la luge.
- Maintenant, sous le niveau d'un toit, la luge bute contre les murs. Lancée assez vite (environ 6 m/s), elle franchit la ruelle et passe le rebord d'en face. Sinon, elle tape dans le mur (bruit de choc, gerbe de neige, « Aïe ! 😵 »), s'arrête net, et Célestine tombe dans la ruelle puis remonte par l'échelle. La luge revient à sa place.
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Toit : un vrai monde solide (immeubles, objets, collisions communes), la luge s'envole sur le trampoline (version 1795895828)
- **Le fichier qui flottait au-dessus de la ruelle :** chaque morceau du jeu avait sa propre limite de toit (8,88 m pour Célestine, 9 m pour le fichier). Dans ces 12 cm, le fichier se croyait sur le toit et restait suspendu dans le vide. Il n'y a plus qu'une seule description du monde.
- **Monde solide :** les immeubles sont des blocs pleins, du trottoir jusqu'au toit, avec de vrais murs. Chaque objet du toit a sa boîte de collision (cheminées, cadeaux, boîte aux lettres, trampoline, caisse de feux, luge) ou son cylindre (bonhomme, sapin, antenne). Le fichier, les boules de neige lancées, les boules du bonhomme et le ballon s'y cognent tous avec les mêmes règles : arêtes arrondies, rebonds, objets qui se posent ou glissent.
- Conséquences : une boule trop grosse pour la ruelle reste coincée entre les deux immeubles. Un fichier sans rien dessous tombe le long du mur, puis retombe du ciel. Une boule de neige s'écrase contre un mur.
- **La luge prend le trampoline :** lancée dessus, elle s'envole avec son élan (jusqu'à environ 4 m, assez pour traverser la ruelle jusqu'au toit de Valentin) et retombe sans traverser les toits. Elle rebondit encore si elle retombe sur le trampoline, et part dans le vide au bord d'un toit.
- Célestine ne ramasse plus le fichier en marchant dessus quand elle porte déjà une boule.
- Fichiers : `2026/js/musiques-jeux.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Toit : plus de fichiers volants, et tout rebondit sur le trampoline (version 1795894452)
- **Fichiers volants corrigés :**
  - Quand Valentin tenait le fichier sans être dans l'image, sa main était mal calculée : il renvoyait le fichier depuis un point en l'air. La main est maintenant retenue par rapport à son corps, pour lui comme pour Célestine.
  - Une boule portée par Célestine poussait le fichier en l'air (il restait perché dessus) : elle ne le touche plus.
  - Le vent faisait glisser un fichier posé sur un objet : il ne pousse plus qu'un fichier en l'air.
- **Trampoline :** le fichier, les boules de neige lancées, les boules du bonhomme et le ballon rebondissent dessus, de moins en moins haut, puis s'y posent, avec le bruit de ressort.
- **Luge et caisse de feux d'artifice :** le fichier ne passe plus au travers. Il se pose dessus ou rebondit contre leurs côtés.
- Fichiers : `2026/js/musiques-jeux.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Toit : bruitages du bac à sable, boules de neige énormes, le bonhomme revient (version 1795867032)
- **Bruitages** (tout est synthétisé) :
  - « boïng » du trampoline ;
  - barreaux en métal de l'échelle de secours ;
  - mains qui attrapent un rebord, puis effort pour se hisser ;
  - réception plus ou moins sourde selon la hauteur ;
  - boule de neige façonnée puis lancée, « pof » quand elle s'écrase ;
  - « bong » du ballon ;
  - frottement de la luge et d'une boule qui roule, qui suivent leur vitesse ;
  - sifflement des fusées, explosion et crépitement des étincelles ;
  - « pouf » magique quand le bonhomme revient.
- **Boules de neige énormes :** une boule qui roule dans la neige grossit vraiment (environ 5 cm de rayon par mètre de roulade), jusqu'à 2,6 m de haut. Plus elle est grosse, plus elle est lourde à pousser. Une boule qui roule ne passe plus à travers Célestine. Un bonhomme refait avec d'énormes boules se casse en énormes boules.
- **Le bonhomme revient :** quand toutes ses boules de neige sont tombées du toit, il réapparaît à sa place après un « pouf » magique (et peut se recasser).
- Fichiers : `2026/js/musiques-jeux.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Toit : la luge a une vraie collision et glisse dans le bon sens (version 1795865867)
- **Collision :** on ne traverse plus la luge en marchant. Elle a sa vraie forme (0,61 × 0,97 m), tournée selon son cap, et elle arrête Célestine par le côté, par l'avant ou en biais. On peut sauter dessus (assise à 32 cm). Les boules et le ballon rebondissent dessus.
- **Dans le bon sens :** le modèle 3D était tourné à l'envers (Célestine glissait dossier devant) et pivotait à l'inverse dans les virages. Maintenant l'avant de la luge est devant, Célestine est assise les pieds devant et le dos vers le dossier. Quand elle monte, c'est elle qui prend le cap de la luge (la luge ne pivote plus d'un coup).
- Fichiers : `2026/js/musiques-jeux.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Toit : Célestine saute, monte sur les objets et en redescend de façon réaliste (version 1795864063)
- **Nouveau saut :** une vraie animation de saut (Meshy « Regular Jump ») remplace l'ancienne, qui était un petit élan suivi de pas. Elle plie les jambes, s'élance bras levés, replie les jambes en l'air, les déplie en approchant du sol et amortit à la réception. L'animation suit la vraie trajectoire du saut.
- **Monter sur un objet :** sur un objet bas (cadeaux, ballon, boules), elle saute et se pose dessus, jambes repliées, sans saut d'image. Sur un objet haut (boîte aux lettres, cheminée, conduit de Valentin), elle s'accroche au rebord, mains posées dessus, puis se hisse et se relève debout dessus. Avant, elle était téléportée en haut, les pieds dans le vide.
- **Redescendre :** une marche de moins de 30 cm se descend en marchant, en douceur. D'un objet plus haut, elle s'écarte du bord, tombe avec son élan et amortit, au lieu de tomber tout droit ou d'être repoussée d'un coup sur le côté.
- **Collisions refaites :** un vrai corps (22 cm de rayon) qui touche les objets tant que ses pieds sont plus bas que leur dessus. Ce qu'elle touche la repousse en douceur (plus de saut d'image). Arrêtée avec les pieds à moitié dans le vide, elle revient doucement sur le dessus ; sur une boule, elle ne tient que sur le haut. Chez Valentin, on peut enfin monter sur son conduit de cheminée (un ancien bloc l'en repoussait).
- Fichiers : `2026/js/musiques-jeux.js`, `2026/3d/toit-celestine.glb` (nouveau geste « saut »), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Toit : un vrai bac à sable (boules de neige, bonhomme à refaire, trampoline, luge, feux d'artifice, ballon) (version 1795862741)
- **Le bouton d'action change selon l'endroit**, quand elle n'a pas le fichier en main : « Boule ❄️ », « Ramasser », « Poser », « Luge 🛷 », « Descendre », « Allumer 🎆 » (même bouton, touche E ou clic gauche). Avec le fichier en main, il reste « Lancer ».
- **Boules de neige :** elle en lance où elle regarde. Elles cassent le bonhomme, font réagir les décors (sapin, antenne, cadeaux…), poussent les boules et le ballon. Si elle touche Valentin, il crie « Aïe ! » et réplique vite.
- **Refaire le bonhomme :** une boule de neige qui roule grossit. On ramasse la moyenne ou la tête, on la pose sur une plus grosse ; tête sur moyenne sur grande, le bonhomme revient (nouveau secret, et il peut se recasser).
- **Trampoline :** elle rebondit dessus, de plus en plus haut, en gardant son élan.
- **Luge :** elle s'allonge dessus et file ; on tourne au joystick, on pousse ou on freine. Elle rebondit sur les décors ; au bord du toit, elle s'envole et tombe dans la rue.
- **Feux d'artifice :** une caisse de fusées ; trois fusées montent et éclatent en gerbes de couleurs (nouveau secret).
- **Gros ballon de plage :** il rebondit, roule loin, décolle quand on court dedans, et revient à sa place s'il tombe du toit.
- Il y a maintenant **12 secrets** sur le toit (le succès est mis à jour). Le bouton n'est plus grisé quand elle n'a pas le fichier.
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/toit-figurines-3d.js`, `2026/js/fichiers.js`, `2026/js/succes.js`, `2026/js/langue-anglais.js`, `2026/css/06-boss-playlist.css`, `2026/3d/toit-trampoline.glb`, `toit-luge.glb`, `toit-feux.glb`, `toit-ballon.glb` (nouveaux), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Toit : tous les objets en vraie 3D, on monte dessus, le bonhomme se casse en boules qui roulent (version 1795861624)
- **Objets en 3D (Meshy) :** la cheminée (et le conduit de Valentin), le bonhomme de neige, la pile de cadeaux, le sapin, l'antenne et la boîte aux lettres. Leurs effets restent (lueur du feu, fumée, chat du cadeau, anneau de la boîte aux lettres).
- **On peut monter dessus :** cheminée, cadeaux, boîte aux lettres et boules. Une petite boule se monte en marchant ; plus haut, on saute et elle s'agrippe au rebord pour se hisser. Elle retombe quand elle en descend, et la caméra monte avec elle.
- **Le bonhomme de neige :** touché (en lui rentrant dedans ou avec le fichier), il se casse pour de bon : sa grande boule, sa moyenne et sa tête tombent et restent sur le toit. On les pousse en courant dedans (elles roulent en tournant, la petite plus vite), on peut monter dessus ; elles rebondissent sur la cheminée et entre elles, et peuvent tomber dans la rue par les bords. Le fichier rebondit dessus.
- **Fluidité :** tout ce qui est en 3D est calculé d'un coup par image ; les objets sont allégés (le sapin passe de 7,8 millions à 10 700 triangles).
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/toit-figurines-3d.js`, `2026/js/fichiers.js`, `2026/3d/moteur-3d.min.js`, `2026/3d/toit-cheminee.glb`, `toit-bonhomme.glb`, `toit-boule.glb`, `toit-tete.glb`, `toit-cadeaux.glb`, `toit-sapin.glb`, `toit-antenne.glb`, `toit-boite.glb` (nouveaux), `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Vitrine 3D : les lunettes après Emma (version 1795822838)
- Les lunettes de Célestine se gagnent en battant Emma (jour 8, le test de vue), et plus Nora. Rien pour Nora et Sandrine pour l'instant.
- Fichiers : `2026/js/tresors.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Vitrine 3D : de vrais souvenirs de Célestine, un par boss (version 1795822594)
- Chaque souvenir est maintenant lié à un boss précis (avant : au nombre de boss battus). Les cases fermées disent quel boss battre.
- **Noémie (jour 4) :** sa main avec ses ongles amande nude, petites étoiles noires et points blancs (faite avec Meshy d'après la photo).
- **Edgar (jour 11) :** une galette de tacos bien grillée, avec frites et sauce fromagère.
- **Nora (jour 15) :** ses grandes lunettes écaille (verres transparents).
- **Valentin (métro, jour 22) :** la figurine de Valentin. **Boss final :** la figurine de Célestine (inchangé).
- Rien pour Emma et la pharmacie de Sandrine pour l'instant.
- Supprimés : le bonhomme de neige, le traîneau, les boîtes à pizza et le cadenas en 3D (fichiers, textes, traductions).
- Fichiers : `2026/3d/ongles.glb`, `2026/3d/lunettes.glb`, `2026/3d/tacos.glb` (nouveaux), `2026/3d/bonhomme.glb`, `traineau.glb`, `pizza.glb`, `cadenas.glb` (supprimés), `2026/js/vue-3d.js`, `2026/js/tresors.js`, `2026/js/fichiers.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 28/11/2026 · Pharmacie de Sandrine : phrase du client plus claire (version 1795820951)
- Le client qui disait « 😷 Ça gratte ici » dit maintenant « 😷 J’ai la gorge qui gratte » (on comprend tout de suite qu'il faut le produit pour la gorge). Traduction anglaise ajoutée.
- Fichiers : `2026/js/boss/j19-sandrine-comptoir.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 27/11/2026 · Boss final : cadenas un peu plus dur, dernier mélange des pizzas (version 1795808326)
- **Cadenas (partie 4) :** réglage moyen, entre l'ancienne version et la version simplifiée : le cadran accélère un peu à chaque chiffre (toujours sans à-coups), la zone du bon chiffre se resserre doucement, 12 s par chiffre, une erreur coûte un peu plus de vie.
- **Boîtes à pizza (partie 3) :** une 4e étape à la fin : « Dernier mélange ! », 4 boîtes, 9 échanges un peu plus rapides, et de temps en temps deux échanges en même temps.
- Fichiers : `2026/js/boss/boss-final.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`.

## 27/11/2026 · Toit : beaucoup plus fluide, regard haut/bas plus doux (version 1795806271)
- **Regarder en haut / en bas :** fini l'image qui se déforme : la caméra monte ou descend doucement autour d'elle, en s'inclinant à peine.
- **Fluidité (rien ne change à l'écran) :** les deux figurines 3D sont calculées ensemble dans une seule image de travail, juste assez grande, puis collées (une seule recopie par image au lieu de deux, sur une image 1024 × 1024) ; plus d'anticrénelage matériel (l'image 3D est déjà calculée plus fine que l'écran) ; figurines allégées (31 000 → 14 000 triangles, même squelette, mêmes animations, même aspect) ; image du jeu à 1,5 × la finesse de l'écran au lieu de 2. Mesuré : environ 3 fois plus d'images par seconde.
- Fichiers : `2026/js/toit-figurines-3d.js`, `2026/js/musiques-jeux.js`, `2026/3d/toit-celestine.glb`, `2026/3d/toit-valentin.glb`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 27/11/2026 · Toit : regarder en haut et en bas, échelles de la ruelle ; boss final et métro simplifiés (version 1795805562)
- **Toit :** on peut regarder en haut et en bas (glisser le doigt ou bouger la souris de haut en bas).
- **Échelles de la ruelle :** quand elle remonte entre les deux immeubles, la caméra reste dans la ruelle et la filme de biais : on voit l'échelle (avant, la caméra était dans le mur d'en face et l'échelle cachée).
- **Boss final, le cadenas :** le cadran tourne beaucoup plus doucement (sans accélérations), la zone du bon chiffre est plus large, 15 s par chiffre au lieu de 9, et une erreur coûte moins de vie.
- **Boss du métro (jour 22) :** un peu plus facile : 5 vies, plus lent, plus d'espace entre les obstacles, on rattrape Valentin plus vite et une collision fait moins reculer.
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/boss/boss-final.js`, `2026/js/boss/boss.js`, `2026/js/boss/j22-valentin-metro.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 27/11/2026 · Toit : échelles, Valentin qui suit, K.O. et ruelle corrigés (version 1795804226)
- **Échelles :** on ne les voit plus à travers les immeubles (en entier seulement depuis la rue ou la ruelle devant elles, sinon juste le haut qui dépasse des toits), reflet plus discret.
- **Montée :** elle est bien sur l'échelle (plus devant, à côté) ; nouvelle animation Meshy plus lente aux grands gestes, avec un plan coupé : à peu près la même durée.
- **Valentin :** sur son toit, il la suit partout en courant (plus de retour à sa place, plus de glissade) et lui rend le fichier directement ; quand elle repart, il retourne à sa place et relance comme avant. Ses jambes marchent ou courent dès qu'il bouge.
- **Patate :** après le K.O., plus de glissade sur un pied (la glissade, le lancer ou le geste en cours sont annulés) ; on ne peut plus armer ni faire de geste pendant le K.O.
- **Ruelle :** l'immeuble collé au bout de celui de Valentin est déplacé : une ruelle de 1,6 m, et la chute ne traverse plus son mur.
- Fichiers : `2026/js/musiques-jeux.js`, `2026/3d/toit-celestine.glb`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 27/11/2026 · Toit : incohérences corrigées, échelle de secours, souris sur PC (version 1795795154)
- **Empreintes :** plus de traces de pas en l'air (saut, vide) ni de bruit de pas en l'air ; les traces de chaque toit sont dessinées juste après lui, donc on ne les voit plus à travers les cheminées.
- **Valentin :** ses pieds avancent à sa vitesse (il ne glisse plus) et il laisse des empreintes sur son toit.
- **Immeuble de Valentin :** façade du bout (et l'arrière des deux immeubles) dessinée.
- **Ombre :** plus d'ombre en l'air au-dessus de la ruelle. **Boules de neige :** elles s'écrasent sur les cheminées, le bonhomme, le sapin…
- **Après une chute :** plus de fondu magique : elle se relève, marche jusqu'à l'échelle de secours la plus proche (10 échelles sur les façades), grimpe (plan coupé pendant la montée) et enjambe le rebord. Nouvelles animations Meshy « échelle » et « fin d'échelle ».
- **PC :** souris bloquée après un clic ; clic gauche maintenu puis relâché pour lancer, clic droit maintenu pour viser (caméra rapprochée et pointillés de la trajectoire, avec le vent et l'effet).
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/langue-anglais.js`, `2026/3d/toit-celestine.glb`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 27/11/2026 · Toit : déplacement comme Fortnite, souris bloquée sur PC, chutes selon la façon de tomber (version 1795793579)
- **Comme Fortnite :** elle regarde toujours dans le sens de la caméra (on voit son dos), mais quand elle court, elle se tourne vers là où elle court.
- **Sur ordinateur :** un clic sur le jeu bloque la souris, et la bouger tourne la vue sans cliquer (Échap la libère). Texte d'aide ordinateur mis à jour (Maj pour courir).
- **Chutes :** plus de retour au bord quand on saute hors du toit. Trois chutes différentes : en marchant, elle mouline des bras au bord puis tombe ; en courant, elle trébuche et part dans le vide avec son élan ; en sautant, elle continue son saut puis tombe. Dans la ruelle, elle ne traverse plus le mur d'en face.
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 27/11/2026 · Toit : sauter, touche E, visite chez Valentin, caméra toujours dans son dos (version 1795792697)
- **Sauter :** barre d'espace sur ordinateur, nouveau bouton bleu « Sauter » au-dessus de « Lancer » sur téléphone et tablette. Nouvelle animation 3D de saut faite avec Meshy. Elle garde son élan en l'air.
- **Lancer :** sur ordinateur, c'est maintenant la touche **E** (maintenir puis relâcher), plus Espace.
- **Toit de Valentin :** en courant, un saut franchit la ruelle. Elle peut marcher sur son toit (et tomber de ses bords). Valentin l'accueille, ne lui lance plus de boules de neige, danse avec elle si elle fait bisou ou danse, et lui rend le fichier en main au lieu de la patate. Le suivi reçoit « 🏠 rend visite à Valentin ».
- **Caméra :** on voit toujours son dos. Tourner la vue (doigt, souris, ou flèches gauche/droite) la fait tourner aussi ; le joystick / ZQSD la fait avancer, reculer (marche à l'envers) ou faire des pas de côté.
- Textes d'aide (version ordinateur à part) et traductions anglaises.
- Fichiers : `2026/js/musiques-jeux.js`, `2026/css/06-boss-playlist.css`, `2026/3d/toit-celestine.glb`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`.

## 2026-11-27 · Toit : caméra à la Fortnite, vrai fichier 3D dans la main, chutes plus naturelles
- **Caméra** : elle suit Célestine de dos, à hauteur d'épaule et décalée sur sa droite (Célestine un peu à gauche de l'image), plus près qu'avant. Quand elle avance, la vue se replace toute seule derrière elle (sauf pendant qu'on tourne la vue au doigt, et pas quand elle revient vers nous). En visant (bouton « Lancer » maintenu), la caméra se rapproche de son épaule. Les plans de cinéma (chute du toit, patate, replay) ne changent pas.
- **Fichier en main** : ce n'est plus une image plate collée sur la main, mais un vrai objet 3D avec de l'épaisseur (paquet cadeau « .AVENT », tirage photo ou document, avec exactement le même dessin qu'avant), serré dans la moufle droite, qui suit les mouvements du bras et que la main ou le corps peuvent cacher. Pareil pour Valentin quand il tient le fichier.
- **Chute du toit** : au bord, Célestine mouline des bras pour garder l'équilibre (vraie animation), puis dans le vide elle bat des bras et des jambes en continu, avant de s'étaler dans la neige. Avant : des poses figées qui tremblaient.
- Coût Meshy : 9 crédits (3 animations essayées ; « vide 2 », figée, n'est pas gardée). Reste : 720.
- Version : 1795791926
- Fichiers : `2026/js/toit-figurines-3d.js`, `2026/js/musiques-jeux.js`, `2026/3d/moteur-3d.min.js`, `2026/3d/toit-celestine.glb`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Fichier mystère, le toit : Célestine et Valentin deviennent leurs figurines 3D
- Dans le jeu « Livraison spéciale » sur le toit, Célestine et Valentin ne sont plus dessinés à la main : ce sont leurs figurines 3D faites avec Meshy, animées, dessinées avec exactement la caméra du jeu, à la bonne place et à la bonne taille. Elles passent devant ou derrière la cheminée, les cadeaux, etc. comme avant.
- **Gestes de Célestine** : debout, marche, course, glissade, ramasser le fichier, viser (bras armé) puis lancer, salut, bisou, bouder, danse de la victoire puis saut de joie, vaciller au bord et tomber du toit, la « patate » de Valentin (projetée en arrière, étalée dans la neige, elle se relève), l'ange dans la neige.
- **Gestes de Valentin** : debout, marche, course, ramasser, coucou, lancer une boule de neige, charger sa patate puis la tirer, tomber sur les fesses quand le fichier le touche, rigoler quand Célestine est K.O.
- Le fichier tenu en main suit la vraie main de la figurine, et part de là au lancer.
- Les personnages dessinés restent dans le code comme secours : ils réapparaissent tout seuls si la 3D ne peut pas se charger (par exemple sans connexion la première fois).
- Nouveaux fichiers (chargés seulement à l'ouverture du toit) : `2026/3d/moteur-3d.min.js` (three.js, 575 Ko), `2026/3d/toit-celestine.glb` et `2026/3d/toit-valentin.glb` (2,4 Mo chacun). Version de test : `window.__toit` pour tester les gestes.
- Coût Meshy : 45 crédits (15 animations ; la marche et la course étaient offertes avec les squelettes). Reste : 729.
- Version : 1795791175
- Fichiers : `2026/js/toit-figurines-3d.js` (nouveau), `2026/js/musiques-jeux.js`, `2026/js/fichiers.js`, `2026/3d/` (3 nouveaux fichiers), `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Fichier mystère gardé pour de bon, musique des dialogues du boss final audible
- **Constat (suivi)** : depuis hier soir, le fichier mystère a été redemandé 8 fois, à chaque fois dans la minute qui suit une nouvelle version du site, au moment où l'appli se recharge. La partie sauvegardée restait, seules les musiques disparaissaient. Dans un navigateur normal, le rangement des musiques résiste aux rechargements : c'est le stockage de la page dans l'appli Android qui se vidait.
- **Correction 1, partout** : une fois le fichier mystère ouvert sur un appareil, il n'est plus jamais redemandé (marque `avent_mysok`). Si les musiques ont quand même disparu, le jeu ne bloque pas : il le note dans le suivi (« ⚠️ Musiques du fichier mystère disparues… », avec l'état du stockage) et on peut les remettre par Paramètres → Fichier mystère.
- **Correction 2, appli Android** : les musiques sont rangées dans les fichiers de l'appli elle-même (plus dans le stockage de la page), qui ne s'effacent qu'en désinstallant l'appli. Les musiques déjà rangées sont déplacées toutes seules. Il faut installer une fois la nouvelle appli (par-dessus l'ancienne, sans la désinstaller).
- **Boss final, musique des dialogues** (emplacement « Combat final · dialogues » du fichier mystère, à remplir avec la musique de 007) : volume monté de 0,02 à 0,11, donc bien audible mais toujours sous les voix. Elle reprend toujours où elle s'était arrêtée d'un dialogue à l'autre. S'il n'y a pas de musique dans cet emplacement, un fond « filature » discret remplace la musique de l'album, trop forte.
- Version : 1795789820
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/menu-demarrer.js`, `2026/js/boss/boss-final.js`, `android/app/src/main/java/io/github/valentinrey/avent/MainActivity.java`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Fin du jeu : le bracelet 3D a sa petite plaque gravée « 03.07.2025 »
- Nouveau modèle `2026/3d/bracelet-grave.glb` : le bracelet 3D avec une petite plaque dorée accrochée à la chaîne par un anneau, près du fermoir, où « ♥ 03.07.2025 ♥ » est vraiment gravé en creux (lisible de près, avec reflets). La plaque est fabriquée par programme (Meshy ne sait pas graver un texte) : script dans `outils/3d-plaque/`.
- **Cinématique de fin** : dans la carte de la gravure, la caméra fait le tour du bracelet, s'approche de la plaque, fait un gros plan sur la date gravée (flash, paillettes), puis recule. L'ancienne étiquette « ✨ gravé ici » flottante est supprimée (styles et traduction compris), puisque la date se lit sur la plaque.
- **Vitrine des Trésors** : après le boss final, le bracelet montré est la version avec la plaque. Pendant l'enquête (dossier, vitrine), c'est toujours le bracelet sans plaque.
- On peut maintenant zoomer de plus près sur tous les objets 3D.
- Coût Meshy : 0 crédit.
- Version : 1795788950
- Fichiers : `2026/3d/bracelet-grave.glb` (nouveau), `outils/3d-plaque/` (nouveau), `2026/js/vue-3d.js`, `2026/js/fichiers.js`, `2026/js/langue-anglais.js`, `2026/css/08-dossier.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Playlist Android : vraie cause trouvée (le focus audio)
- **Constat** : certaines musiques (ex. « Loser ») se coupaient tout de suite dans la playlist mais jouaient en entier dans leur mini-jeu. Le suivi montrait « Pause du téléphone ignorée » puis « Musique coupée juste après le lancement ».
- **Cause** : en mode playlist (et seulement là), la page prévient le lecteur « système » de l'appli Android que la musique joue (notification). Ce lecteur demandait alors le focus audio du téléphone et le volait à la WebView, qui gère déjà le sien : la WebView mettait la musique en pause. Les mini-jeux ne préviennent pas ce lecteur, d'où la différence.
- **Correction de l'appli Android** (`MusicService.java`) : le service ne demande plus du tout le focus audio, c'est la WebView qui s'en charge. Le bricolage de la version précédente (délai de 3 s, focus une fois par écoute) est retiré. L'appli s'annonce avec `AventFocus/0` (`MainActivity.java`).
- **En attendant la réinstallation** (`msync`, `js/musiques-jeux.js`) : avec l'ancienne appli (sans `AventFocus/0`), la page ne lui dit plus jamais « ça joue ». La playlist marche, mais la musique s'arrête quand on quitte l'appli, jusqu'à la réinstallation de l'APK.
- Version **1795788165**. Fichiers : `2026/js/musiques-jeux.js`, `android/…/MusicService.java`, `android/…/MainActivity.java`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`.

## 2026-11-27 · Playlist sur Android : la musique ne se coupe plus toute seule au lancement
- **Problème** : sur l'appli Android, en touchant ▶ dans la playlist, la musique se mettait tout de suite en pause (0:00, bouton revenu sur ▶).
- **Cause probable** : le lecteur « système » de l'appli Android (notification, écran verrouillé) redemandait le focus audio du téléphone à chaque mise à jour. Il le volait ainsi à la page qui joue la musique, puis renvoyait un ordre « pause » à la page.
- **Correction dans la page** (`js/musiques-jeux.js`) : un ordre « pause » venu du téléphone dans les 3 secondes qui suivent un lancement est ignoré. Une coupure inexpliquée juste après le lancement relance la musique une fois. Chaque cas est noté dans le suivi de Valentin (« Pause du téléphone ignorée… », « Musique coupée juste après le lancement… ») pour savoir ce qui se passe vraiment.
- **Correction dans l'appli Android** (`MusicService.java`) : le focus audio n'est demandé qu'une fois par écoute, et une perte de focus juste après la demande est ignorée. Elle ne s'applique qu'après réinstallation de l'APK.
- Version **1795787682**. Fichiers : `2026/js/musiques-jeux.js`, `android/app/src/main/java/io/github/valentinrey/avent/MusicService.java`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`.

## 2026-11-27 · Playlist : le bouton ▶ relance bien la musique
- **Problème** : dans la playlist, en appuyant sur ▶, le bouton passait tout de suite sur ⏸ mais la musique ne démarrait pas.
- **Cause probable** : les musiques redevenues des fichiers audio à chaque lancement (correction précédente) pouvaient ne pas avoir de type de son. Safari refuse alors de les lire. En plus, toutes les musiques étaient chargées deux fois dans la mémoire au démarrage.
- **Correction** (`MDB`, `js/musiques-jeux.js`) : le type du son (mp3, m4a, wav…) est lu dans les premiers octets du fichier, sinon d'après son nom. Les musiques sont lues une seule fois et gardées en cache, et le contrôle du fichier mystère au démarrage se contente de les compter (`MDB.count()`, `mysGate` dans `js/menu-demarrer.js`).
- **Bouton honnête** : le bouton affiche ⏸ seulement quand la musique joue vraiment. Si l'appareil refuse ou n'arrive pas à lire la musique, il repasse sur ▶ (un nouveau toucher relance), un petit message s'affiche, et la raison est envoyée dans le suivi de Valentin (« Musique refusée… » ou « Musique illisible… »).
- Version **1795787337**. Fichiers : `2026/js/musiques-jeux.js`, `2026/js/menu-demarrer.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`.

## 2026-11-27 · Fichier mystère : les musiques restent sur l'appareil, même après avoir fermé l'appli
- **Problème** : après avoir ouvert le fichier mystère, les musiques marchaient. Mais une fois l'appli fermée puis rouverte, le jeu ne redemandait pas le fichier et les musiques ne se lançaient plus. Cause : sur iPad et iPhone, Safari n'arrive plus à relire un fichier audio rangé tel quel dans le stockage de l'appareil (IndexedDB) après une relance (bug connu de WebKit).
- **Correction du rangement** (`MDB`, `js/musiques-jeux.js`) : les musiques sont maintenant rangées en données brutes et redeviennent des fichiers audio à chaque lancement. Les musiques déjà rangées à l'ancienne sont converties automatiquement si elles se lisent encore, sinon elles sont retirées.
- **Correction de la demande du fichier** (`mysGate`, `js/menu-demarrer.js`) : au lieu d'une marque « déjà ouvert », le jeu vérifie à chaque lancement que les musiques sont vraiment sur l'appareil. Le fichier n'est donc demandé qu'une fois, au premier lancement sur un nouvel appareil, et redemandé seulement si l'appareil a perdu les musiques. L'ancienne marque (`…_mys` dans le localStorage) n'est plus utilisée et son code est supprimé.
- Sur un iPad ou un iPhone où le fichier avait déjà été ouvert avec l'ancienne version, il sera sans doute redemandé une dernière fois. Ensuite, il ne le sera plus.
- Version : 1795786846
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/menu-demarrer.js`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Fichier mystère demandé une seule fois, boîtes à pizza plus faciles
- **Fichier mystère** : il n'est plus demandé qu'une seule fois par appareil. Dès qu'il est ouvert, une marque est gardée (`avent_v5_mys`, ou `avent_test_mys` pour la version de test). Ensuite on peut relancer l'appli ou commencer une nouvelle partie sans lui, même si l'iPad a vidé la mémoire des chansons. Avant, le jeu ne savait qu'il avait été ouvert qu'en retrouvant ses chansons. Une remise à zéro générale (`REMISE_A_ZERO`) le redemande, comme le reste.
- **Boss final, les boîtes à pizza** plus faciles : 3 bonnes boîtes à trouver au lieu de 5, jamais plus de 4 boîtes (au lieu de 5), moins de mélanges (4 à 7 au lieu de 5 à 13), plus lents, et plus jamais deux échanges en même temps.
- Version : 1795775384
- Fichiers : `2026/js/menu-demarrer.js`, `2026/js/musiques-jeux.js`, `2026/js/boss/boss-final.js`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Animations 3D : film de la gravure, souvenirs qui tombent du ciel, figurines qui dansent
- **Boss final, la gravure en film** : dans la carte de la gravure, le bracelet 3D arrive de côté, la caméra en fait le tour au ralenti, plonge sur l'endroit gravé (flash, paillettes dorées, étiquette « ✨ gravé ici »), puis recule. Si Célestine touche le bracelet, le film s'arrête et elle le tourne elle-même. Le toucher ne fait toujours pas avancer la scène.
- **Vitrine des Trésors, nouveaux souvenirs** : un souvenir débloqué mais pas encore ouvert saute et brille dans la vitrine (« ✨ Nouveau ! »). À l'ouverture, il tombe du ciel en tournant, rebondit, puis un halo doré, des paillettes et la bannière « ✨ Nouveau souvenir ! » apparaissent. Les souvenirs déjà vus sont gardés dans `S.v3Vus`.
- **Figurines animées** de Célestine et de Valentin, faites avec Meshy à partir de leurs photos (doudoune rose et lunettes écaille pour elle, doudoune verte pour lui), avec un squelette :
  - Valentin arrive dans la vitrine après 2 boss vaincus : il danse le hip-hop, ou fait coucou ;
  - Célestine arrive après le boss final : elle danse, saute de joie, ou fait coucou.
  - Des boutons sous la figurine changent d'animation.
- Nouvel ordre de la vitrine : bracelet (dès le début), bonhomme de neige (1 boss), Valentin (2), traîneau (3), pizzas (4), cadenas (5), Célestine (après le boss final). Les cases fermées disent ce qu'il faut faire.
- Coût Meshy : 116 crédits (dessins des figurines, passage en 3D, simplification, squelettes, 6 animations). Reste : 774.
- Version : 1795775067
- Fichiers : `2026/3d/fig-valentin.glb` et `2026/3d/fig-celestine.glb` (nouveaux), `2026/js/vue-3d.js`, `2026/js/tresors.js`, `2026/js/fichiers.js`, `2026/js/langue-anglais.js`, `2026/css/08-dossier.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Objets 3D : on les fait tourner du doigt sans à-coups
- Glisser le doigt vers le haut ou le bas ne faisait pas basculer l'objet (sur iPad, la fenêtre défilait à la place), et un petit glissement faisait faire un tiers de tour. Maintenant l'objet suit le doigt dans tous les sens, deux fois plus doucement, sans pouvoir passer complètement dessous.
- L'objet arrête de tourner tout seul dès qu'on le touche (avant, la rotation automatique repartait et « luttait » contre le doigt).
- Les cœurs et cadeaux qui tombent en fond se mettent en pause tant qu'un objet 3D est ouvert, pour que la tablette reste fluide.
- Version : 1795773809
- Fichiers : `2026/js/vue-3d.js`, `2026/js/neige-confettis.js`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Objets en 3D (Meshy) et le vrai bracelet à un seul cœur
- **Le bracelet est maintenant le vrai** (Histoire d'Or, « Carpantus ») : plaqué or, maille forçat, **un seul cœur rose** taillé et serti griffes. L'histoire est adaptée partout :
  - le titre devient « Dossier n°24 · Le bracelet au cœur rose » (écran de démarrage, logo, onglet du navigateur, appli installée, CGU, Paramètres, dossier) ;
  - les logos et tous les dessins du dossier n'ont plus qu'un cœur, serti dans la chaîne ;
  - la main courante, le prologue et Pépin parlent d'« un petit cœur rose serti » ;
  - le faux bracelet Vinted se trahit autrement : un cœur plat et lisse (pas taillé) qui pend à un gros anneau. L'annonce dit « cœur rose » ;
  - Noémie avoue que le cœur est sorti de ses griffes et qu'elle l'a recollé ; l'agrandissement du Dr Rodolphe montre une trace de colle sur les griffes ;
  - les détails à repérer sur les photos (bracelet, Vinted, agrandissement) sont réécrits. Traductions anglaises mises à jour.
- **Objets en vraie 3D**, faits avec Meshy (à partir des photos du vrai bracelet et de descriptions), à faire tourner du doigt et à zoomer :
  - **Dossier** : sous les photos du bracelet, de l'annonce Vinted et de l'agrandissement, un bouton « 🧊 Voir l'objet en 3D ». On y trouve des détails en touchant le modèle (le cœur taillé, le fermoir ; le cœur plat, le gros anneau ; la trace de colle sur une griffe). Ils sont entourés, notés et gardés dans `S.det` (clés `v3_…`).
  - **Trésors** : nouvelle « 🧊 Ma vitrine 3D ». Le bracelet est là dès le début, puis un souvenir de plus à chaque boss vaincu : bonhomme de neige, traîneau, boîtes de Pizza Mario, cadenas à code. Après le boss final, le bracelet montre où il est gravé (« ✨ 03.07.2025 ») et le cadenas donne son code.
  - **Boss final** : dans la carte de la gravure, le dessin du bracelet est remplacé par le vrai bracelet en 3D qui tourne (« ✨ gravé ici »). Le toucher ne fait pas avancer la scène. Sans connexion la première fois, le dessin reste.
- Les modèles (7 fichiers, 12,7 Mo en tout) et l'afficheur model-viewer (1 Mo) sont dans `2026/3d/` et ne sont chargés qu'à la première ouverture d'un objet, puis gardés en cache. `outils/verifier.py` vérifie aussi ce dossier.
- Coût Meshy : 210 crédits.
- Version : 1795773331
- Fichiers : `2026/3d/` (8 nouveaux fichiers), `2026/js/vue-3d.js` (nouveau), `2026/js/fichiers.js`, `2026/js/tresors.js`, `2026/js/enquete/suspects-pieces.js`, `2026/js/enquete/dossier-accusation.js`, `2026/js/boss/boss-final.js`, `2026/js/histoire.js`, `2026/js/menu-demarrer.js`, `2026/js/parametres.js`, `2026/js/gags.js`, `2026/js/langue-anglais.js`, `2026/css/08-dossier.css`, `2026/manifest.webmanifest`, `outils/verifier.py`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Page d'installation : bouton pour télécharger le fichier mystère
- La page de téléchargement de l'appli (`2026/app.html`, celle du QR code) affiche maintenant, sous les instructions, un encadré « 🎁 Le fichier mystère ». Il explique qu'il faut aussi le télécharger pour la boîte aux lettres du toit, avec un bouton doré « 📥 Télécharger le fichier mystère » (lien SwissTransfer, ouvert dans un nouvel onglet). C'est pareil sur iPhone, iPad, Android et ordinateur.
- Le lien n'est pas recopié : la page le lit dans `CONTENU.mysLien` (`js/contenu.js`), le même que dans le jeu. Quand le lien SwissTransfer change (il expire au bout de 15 jours), il suffit de le changer à cet endroit.
- Version : 1795771072
- Fichiers : `2026/app.html`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Fichier mystère : tout le toit refait graphiquement (neige, traces, ciel, lumière, ambiance)
- **La neige au sol**, sur notre toit et sur celui de Valentin. L'ancienne couche blanche unie avec ses lignes de tuiles est supprimée et remplacée par :
  - un dégradé de profondeur : bleuté et voilé au loin, blanc presque chaud tout près ;
  - un grand reflet de lune sur la neige, dans la direction de la lune ;
  - des congères sculptées par le vent, claires côté lune et ombrées bleu de l'autre côté ;
  - des tuiles qu'on devine sous la neige (petites écailles, discrètes de près et de loin) ;
  - les ombres portées de la cheminée, du bonhomme, du sapin, des cadeaux, de l'antenne et de la boîte aux lettres, toutes du côté opposé à la lune ;
  - la lueur orange du feu qui vacille sur la neige autour de la cheminée, et une flaque de couleur sous chaque ampoule de la guirlande ;
  - des paillettes de glace qui scintillent quand on marche ou qu'on tourne la vue.
- **Les bords du toit** : un bourrelet de neige arrondi qui déborde, et des stalactites de glace sous la gouttière, les côtés et les bords du toit de Valentin.
- **Les traces dans la neige**, toutes refaites en creux, avec une ombre intérieure du côté de la lune et un liseré clair sur le bord :
  - de vraies empreintes de bottes (semelle et talon, crans visibles de près), qui s'effacent en 24 s ;
  - les glissades, en léger voile ;
  - un vrai ange dans la neige : deux ailes en éventail avec les stries laissées par les bras, la robe des jambes, le corps et la tête ;
  - après la patate, un cratère avec son bourrelet et des mottes de neige, et une seule rigole de glissade aux bords irréguliers (au lieu de dizaines de rectangles superposés).
- **La neige qui tombe** : trois profondeurs (petits points lents au loin, flocons lumineux tout près, avec un halo), quelques gros flocons flous comme hors mise au point, et la neige qui glisse sur le côté quand on tourne la vue.
- **Le ciel** : dégradé plus profond, lueur orangée de la ville à l'horizon, halo de glace autour de la lune et nuages fins qui passent lentement. Sous l'horizon, le vide entre les immeubles s'assombrit vers le bas, avec les halos des lampadaires de la rue tout en bas.
- **L'ambiance** : brume légère sur l'horizon, bords de l'image assombris comme une photo de nuit, braises qui montent du feu, buée de la respiration de Célestine et de Valentin toutes les 2 à 3 s, et neige poudreuse qui file au ras du toit quand le vent souffle fort.
- Optimisation : les halos de lumière sont créés une fois puis réutilisés, et toutes les rangées de tuiles sont tracées en deux traits.
- Version : 1795737260
- Fichiers : `2026/js/musiques-jeux.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Fichier mystère : la « patate » de Valentin, Célestine s'envole et s'écrase façon manga
- **Valentin charge sa patate** pendant 1,1 s : une aura orange pulse autour de lui, des étincelles montent, un grondement monte, et il dit « Attention… 😈 » ou « Ça va chauffer… 🔥 ». Puis il crie « PATAAATE !!! 💥 » (ou « PRENDS ÇA !!! ☄️ », « TIR DE LA MORT !!! 💥 ») et tire à 28 m/s. Le fichier laisse une traînée de feu orange et jaune. Le message en haut dit « 😈 Valentin prépare une patate… esquive ! ».
- **Si elle est touchée, c'est fait façon manga** :
  1. Arrêt sur image : l'image passe en négatif, des lignes de vitesse noires convergent vers elle, une onomatopée géante apparaît (« DOOM !! », « BAAAM !! » ou « PAF !!! »), il y a une grosse secousse et un coup de zoom.
  2. Elle s'envole en arrière (« AAAAH !! 😱 »), bras et jambes qui moulinent, en vrillant, avec des lignes de vitesse.
  3. Elle s'écrase sur le dos : « CRAAASH ! », énorme gerbe de neige, secousse, cratère dans la neige.
  4. Elle glisse sur le dos, bras traînant au-dessus de la tête, en creusant un sillon.
  5. Elle reste sonnée avec des étoiles ⭐💫 (« J’ai vu des étoiles… ✨ »), se relève, s'époussette et lance « Tu vas me le payer ! 😤 » pendant que Valentin rigole (« HAHAHA ! 😂 », « STRIKE ! 🎳 »).
- La distance du vol (jusqu'à 3,8 m) et de la glissade (jusqu'à 1,8 m) est calculée pour qu'elle ne tombe jamais du toit et ne traverse ni la cheminée ni un obstacle. La caméra la suit de côté en restant au-dessus du toit.
- L'ancienne version (chute sur place en 2,9 s, tir à 17 m/s) est remplacée. Nouveaux bruitages : charge et impact de la patate.
- Version : 1795736130
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-27 · Fichier mystère : tir canon de Valentin, Célestine tombe à la renverse, succès « Reine des toits »
- **Nouveau succès** « 🏠 Reine des toits » (difficile, catégorie Secrets) : trouver les 10 secrets du toit dans la scène du fichier mystère. Il se débloque au moment où le 10e secret est trouvé (ou au prochain contrôle des succès si le trophée était déjà gagné). Fichier : `succes.js`.
- **Plus de passes** : le compteur « 🤝 passes », son record et Célestine qui attrape le fichier au vol sont supprimés (code, style, traduction). L'ancien record des passes reste dans la sauvegarde mais n'est plus affiché.
- **Tir canon de Valentin** :
  - Quand le fichier arrive chez lui (attrapé au vol ou ramassé sur son toit), Valentin ne fait plus de passe. Il le renvoie presque à plat, à 17 m/s, droit sur la poitrine de Célestine, en le faisant tourner à toute vitesse, avec des traits de vitesse derrière.
  - Il prévient : « Attention ! 😈 », « Tir canon ! 💥 » ou « Prends ça ! 😆 ». Le message en haut dit « 😈 Valentin prépare un tir canon… esquive ! ». Si elle s'est écartée : « Esquivé ! 😎 Va ramasser le fichier ».
- **Célestine tombe à la renverse** si elle est touchée :
  - « Ouf ! 😵 » et Valentin rigole (« Hahaha ! 😂 », « Strike ! 🎳 »…). Elle bascule en arrière en reculant sur la neige, rebondit (bruit, gerbe de neige), puis reste étalée bras en croix avec des étoiles ⭐💫 qui tournent au-dessus de sa tête (« Aïe… 😵‍💫 »).
  - Elle se relève en poussant sur ses mains, s'époussette et lance « Tu vas voir ! 😤 » (ou « Même pas mal ! 😝 », « Revanche ! 💪 »).
  - Pendant ces 2,9 s, la caméra se met de côté pour bien la voir tomber, et on ne la dirige plus. Le fichier rebondit sur elle et retombe à ses pieds, et ça ne compte pas comme un raté.
- Version : 1795735686
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/succes.js`, `2026/js/langue-anglais.js`, `2026/css/06-boss-playlist.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-26 · Fichier mystère : on monte sur le toit les mains vides, pigeons et replay refaits, record du plus long lancer réussi
- **Ouvrir le fichier mystère** (menu de démarrage, Paramètres, Trésors) n'ouvre plus le sélecteur de fichiers : on arrive directement sur le toit, les mains vides. Un message dit « 📮 Va prendre le fichier dans la boîte aux lettres ! » et une flèche rose rebondit au-dessus de la boîte jusqu'à ce qu'un fichier soit pris. Le texte de l'écran « Avant de commencer… » l'explique aussi. L'ancien `mysOpen()` et les champs de fichier cachés sont supprimés.
- **Pigeons refaits** :
  - Posés, ce sont de vrais pigeons vus de profil, de face ou de dos selon la caméra : corps dodu, cou irisé vert-violet, deux barres noires sur l'aile, queue à bout noir, œil orange, pattes roses.
  - Ils picorent, se retournent et marchent en hochant la tête.
  - Quand on les dérange, toute la bande décolle d'un coup (bond et battements rapides). Elle tourne en rond au-dessus des toits en alternant battements et vol plané, puis chacun revient en planant et se cabre pour se poser.
  - En vol, ils sont dessinés en vraie 3D : ailes déployées qui battent, bouts d'ailes sombres. Ils sont justes sous tous les angles.
- **Replay refait, façon retransmission sportive** :
  - Un volet rose, or et nuit balaie l'écran avec « REPLAY », puis l'action est rejouée en trois plans :
    1. Célestine qui arme et lâche le fichier (contre-plongée de trois quarts face, elle est rejouée avec ses vrais gestes) ;
    2. une caméra qui poursuit le fichier en vol, avec une traînée lumineuse et un bandeau « CÉLESTINE · Livraison spéciale · 4,4 m » ;
    3. un gros plan au ras de la cheminée quand il tombe dedans.
  - Le ralenti varie : plus lent au lâcher et à l'arrivée.
  - Flash blanc à chaque coupe, logo « ⏪ REPLAY » et « RALENTI ×0,17 » en haut, vignette et bandes noires.
  - À l'arrivée : grand flash, secousse et gerbe d'étincelles dorées, puis un volet de sortie, la fête et la danse.
  - Les boutons et les messages sont cachés pendant le replay. Nouveau bruitage « whoosh » pour les volets.
- **Records** : nouveau record « Plus long lancer réussi », la plus longue distance d'un lancer qui entre dans la cheminée. Quand plusieurs records tombent en même temps, ils s'annoncent l'un après l'autre.
- Version : 1795722628
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/menu-demarrer.js`, `2026/js/puzzle.js`, `2026/js/langue-anglais.js`, `2026/css/06-boss-playlist.css`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-26 · Fichier mystère : boîte aux lettres, fichier noirci, passes, chat, pigeons, records, replay
- **Boîte aux lettres 📮** : une boîte jaune sur un poteau, à gauche sur le toit. Quand Célestine s'en approche, un anneau brille dans la neige, le drapeau se lève et un bouton « 📮 Choisir un fichier » apparaît. Il ouvre le sélecteur du téléphone (Photos, Fichiers, Téléchargements, appareil photo…). Le fichier choisi apparaît dans sa main avec son vrai aspect.
- **Mauvais fichier recraché** : seul le vrai fichier mystère (vérifié par son contenu, pas seulement son nom) s'ouvre dans la cheminée. Un autre fichier est recraché vers Célestine, noirci de suie, avec des bords qui rougeoient et une fumée noire (« Ho ho… ce n’est pas le bon fichier ! 🎅 Choisis-en un autre dans la boîte aux lettres 📮 »). Ça ne compte pas comme un raté. Avant, un mauvais fichier finissait en erreur après le lancer.
- **Passes avec Valentin** : si le fichier arrive à hauteur de ses mains, Valentin l'attrape au vol et le renvoie tout de suite. Un compteur « 🤝 3 passes » s'affiche en haut et repart à zéro dès que le fichier touche la neige. Pas de secret ni de récompense, juste un record. En pleine tête ou dans les jambes, il tombe toujours sur les fesses.
- **Chat sur la cheminée** : de temps en temps (toutes les 24 à 40 s environ), un chat roux traverse le toit, saute sur la cheminée et s'assoit sur l'ouverture pendant 7 s (il remue la queue, se lèche la patte, cligne des yeux). La cheminée est alors bouchée : un fichier rebondit sur lui et il s'enfuit (« Mraaou ! »).
- **Pigeons** : 5 pigeons sur le faîtage et 3 sur la gouttière. Ils picorent et se retournent. Quand le fichier, Célestine ou une boule de neige passe trop près, ils s'envolent (avec leurs voisins), puis reviennent se poser en planant 10 à 18 s plus tard.
- **Records 🏆** : un bouton 🏆 sous « Livré » ouvre le tableau des records : livré en le moins de lancers, plus long lancer (en mètres), plus de passes avec Valentin. Un nouveau record est annoncé en haut (« 🏆 Nouveau record ! »). Les records sont gardés dans `S.mysRec` et envoyés au suivi.
- **Replay du tir gagnant** : quand le fichier entre dans la cheminée, les 1,6 dernières secondes du vol sont rejouées au ralenti (× 0,3). La caméra est sur le côté, avec des bandes noires et un badge « ● REPLAY », et les boutons sont cachés. Ensuite viennent la fête, les records, la danse puis l'ouverture du fichier.
- Nouveaux bruitages synthétisés : miaulement seul, cheminée qui recrache, envol de pigeons. Traductions anglaises ajoutées.
- Version : 1795721045
- Fichiers : `2026/js/musiques-jeux.js`, `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-26 · Fichier mystère : le toit de Valentin est solide, il renvoie le fichier
- **Toit de Valentin solide** : un fichier lancé sur son toit y atterrit, rebondit et glisse sur la neige comme sur le nôtre (avant, il passait à travers et retombait du ciel). Son petit conduit de cheminée bloque aussi le fichier. S'il glisse jusqu'au bord (ruelle, faîtage, côté), il tombe comme avant.
- **Valentin renvoie le fichier** : dès que le fichier touche son toit, il dit « Oh ! Pour moi ? 😏 » (ou une autre réplique), court le chercher (en contournant sa cheminée), se baisse pour le ramasser, revient au bord de son toit, se tourne vers Célestine et le lui relance en cloche (« Attrape ! 😘 »). Le message en haut dit « Valentin va te le renvoyer… attrape-le ! 🙌 ».
- **Célestine l'attrape au vol** s'il arrive sur elle (« Attrapé ! 🙌 »). Si elle s'est déplacée, il tombe sur notre toit et elle va le ramasser (« Raté la réception ! Va le ramasser 😉 »). Valentin attend qu'elle soit debout (pas pendant une chute ou un ange dans la neige). Le renvoi de Valentin n'est pas poussé par le vent, ne le fait pas tomber sur les fesses et ne peut pas entrer dans la cheminée à la place de Célestine. Un fichier sur son toit ne compte pas comme un raté. Traductions anglaises des deux nouveaux messages ajoutées.
- Version : 1795719914
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/langue-anglais.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-26 · CLAUDE.md : repères de la scène « Lancer » du fichier mystère
- Ajout d'une ligne dans le tableau « Où mettre le code » qui indique où se trouve chaque partie de la scène (caméra, personnage, bras, poses, chute, ville, Valentin, secrets…). Rien ne change pour Célestine.
- Version : 1795719354
- Fichiers : `CLAUDE.md`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-26 · Fichier mystère : vrais bras articulés, poses refaites, chute en vraie 3D dans la rue
- **Bras articulés** : chaque bras a maintenant une épaule fixe, un bras et un avant-bras de longueur fixe. Le coude est calculé automatiquement (comme dans les jeux vidéo), et la main et le coude sont repoussés hors du buste et de la tête. Les bras ne traversent plus le corps. Le haut du bras, l'avant-bras et la main sont dessinés chacun à sa profondeur : un bras derrière le dos est caché par le corps, un bras devant passe par-dessus.
- **Poses refaites avec ce squelette** : marche (balancier opposé aux jambes), course (coude plié, grand balancier de l'épaule, plus de « T-rex »), respiration à l'arrêt, tir façon basket (fichier au-dessus du front, bras qui se tend), ramassage, glissade bras écartés, emotes (salut de l'avant-bras, bisou, disco, bras croisés), danse de victoire (toprock, moonwalk, bras en croix au sol, mains au sol tête en bas, freeze main sur la hanche, salto bras repliés, bras en V), ange dans la neige, et les gestes de Valentin.
- **Chute en vraie 3D** : au bord, la caméra passe sur le côté pendant que Célestine vacille. Quand elle tombe, la caméra la suit dans sa chute, entre les immeubles. En bas, il y a une vraie ville en 3D : immeubles en face avec fenêtres allumées et vitrines, réverbères qui éclairent, voitures garées sous la neige, chaussées avec traces de pneus, trottoirs, et la rue de gauche. Elle bat des bras et des jambes, s'écrase dans la neige (secousse, gerbe de neige, empreinte) et reste étalée. Puis fondu au noir et retour au milieu du toit. Quand la caméra passe sous les toits, ce qui est sur les toits n'est plus dessiné.
- Version : 1795714607
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-26 · Fichier mystère : animations plus fluides, toit de Valentin refait, chute du toit
- **Animations** : les gestes de Célestine passent en douceur d'une pose à l'autre (plus de bras qui « sautent »). Marche et course plus détaillées (coudes, balancement des bras, respiration à l'arrêt). Quand elle court, tout son corps se penche en avant (et en arrière quand elle glisse) : la tête, les lunettes et le buste restent bien ensemble. Emotes refaites : salut de l'avant-bras, bisou envoyé de la main, danse disco, bouderie bras croisés en tapant du pied.
- **Toit de Valentin** : c'est maintenant un vrai toit enneigé à la même hauteur que le nôtre (tuiles, bords enneigés, petite cheminée en briques), de l'autre côté d'une ruelle. Les façades des deux immeubles descendent dans la nuit avec des fenêtres allumées. Valentin ne fait plus de « marche sur place » : il reste debout, bien posé sur son toit. Les boules de neige s'écrasent aussi sur son toit.
- **Chute du toit** : il n'y a plus de barrière invisible sur la gouttière et les côtés (le faîtage reste bloquant). Au bord, Célestine se penche en moulinant des bras (« Oh oh… 😱 »), bascule et tombe. La caméra monte au-dessus du vide et regarde vers le bas : on la voit longer la façade et s'écraser dans la neige de la rue ou de la ruelle (« Aïe aïe aïe… »). Puis elle réapparaît au milieu du toit, caméra remise derrière elle (« Plus de peur que de mal ! 😅 »).
- Version : 1795713488
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`, `JOURNAL.md`

## 2026-11-26 · Fichier mystère : vent, tir à effet, course et glissade, emotes, ange, Valentin, étoile filante, 10 secrets
- **Vent** : il change de sens et de force toutes les 9 à 14 s (parfois presque calme). Il dévie le fichier en vol et pousse la neige et la fumée. Une flèche avec la vitesse en km/h s'affiche sous le titre (tournée selon la vue), et une girouette dorée tourne en haut de l'antenne.
- **Tir à effet** : en relâchant « Lancer », glisser le doigt sur le côté fait partir le fichier en courbe de ce côté (↶ / ↷ s'affichent sur le bouton). Au clavier, on garde une flèche gauche/droite en relâchant l'espace.
- **Course et glissade** : le joystick poussé à fond un moment (ou Maj) la fait courir. Si on lâche en pleine course, elle glisse sur la neige, bras écartés, avec des traces. À chaque pas, une empreinte de botte reste dans la neige un moment.
- **Emotes** : un bouton 😊 ouvre 👋 salut, 😘 bisou (cœurs), 💃 danse, 😤 bouder (dos tourné, bras croisés), avec une bulle. Au clavier : touches 1 à 4.
- **Ange dans la neige** : si on ne touche à rien pendant 6 s, elle s'allonge et fait l'ange. La silhouette (tête, ailes, robe) reste dessinée sur le toit.
- **Valentin sur le toit voisin** : un bâtiment voisin à droite, de l'autre côté du vide. Valentin (même personnage en volume, doudoune verte, cheveux courts, sans lunettes) la regarde, lui fait coucou avec une bulle (« Coucou ! 👋 »…) et lui lance parfois une boule de neige (« Hé ! 😆 » si elle est touchée). Si le fichier le touche, il tombe sur les fesses (« Aïe ! 😵 »).
- **Étoile filante** : elle traverse le ciel de temps en temps. La toucher du doigt fait un vœu.
- **10 secrets et trophée** : en plus des 5 anciens, il y a Valentin touché, la boule de neige reçue, l'étoile filante, l'ange et une grande glissade. Le compteur passe à /10. Quand les 10 sont trouvés, un trophée doré s'affiche (enregistré dans `S.mysTrophee`, envoyé au suivi) et 🏆 reste à côté de « Livré ».
- Les couleurs et la coiffure du personnage sont maintenant réglables (`TENUE` : Célestine, Valentin).
- Version 1795712424
- Fichiers : `2026/js/musiques-jeux.js`, `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : traîneau du Père Noël refait en vraie 3D
- L'ancien traîneau (un dessin plat aplati selon l'angle) est supprimé. Le nouveau est un vrai modèle 3D, vu correctement sous tous les angles : traîneau rouge à deux flancs et liserés dorés, patins dorés recourbés, hotte de cadeaux, Père Noël (barbe, ceinture, bonnet à pompon), quatre rennes en deux paires (corps, pattes au galop, cou, tête, bois, queue, harnais), Rudolph au nez rouge qui brille, et rênes dorées.
- Nouvelle trajectoire : il arrive de loin derrière le toit (on le voit petit dans le ciel), plonge vers nous en rasant le toit en suivant la pente, puis remonte et repart au loin. Un passage dure 11 s, toutes les 17 s.
- Le contact se fait dans le repère du traîneau (des rennes jusqu'à l'arrière du traîneau). Un lancer fort au bon moment le touche. Il tournoie, tombe vraiment là où il était et s'écrase sur le toit.
- Version 1795711744
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : on ramasse le fichier raté, il retombe du ciel s'il sort du toit
- Après un lancer raté, le fichier ne revient plus tout seul dans sa main : il reste là où il s'est arrêté, avec une flèche rose qui rebondit au-dessus. Célestine doit marcher dessus pour le ramasser (elle se baisse, petit bruit). Le bouton « Lancer » est grisé tant qu'elle n'a pas de fichier en main.
- S'il sort du toit (derrière le faîtage ou sur les côtés), il disparaît puis retombe du ciel à un endroit libre du toit (loin de la cheminée, des obstacles et de Célestine).
- Bords du toit : la surface grisâtre (l'autre pan du toit) et le fond sombre sous les maisons sont supprimés. Au bord, on ne voit plus que le ciel.
- Version 1795711313
- Fichiers : `2026/js/musiques-jeux.js`, `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : vraie chorégraphie de breakdance et tir façon basket
- Danse de la victoire refaite (8 s) : toprock (pas croisés, bras qui balancent, buste qui se balance), moonwalk (de profil, elle « marche » mais glisse en arrière), descente au sol, windmill (elle tourne sur le dos, jambes en V, bras écartés), headspin qui accélère, baby freeze (pose figée penchée, une main au sol), saut périlleux pour se relever, puis bras en l'air avec des cœurs qui s'envolent. Un projecteur éclaire la piste, le rythme dure toute la danse, et le fichier s'ouvre juste après.
- Tir façon basket : en maintenant « Lancer », elle fléchit les genoux et tient le fichier à deux mains au-dessus du front, coudes pliés. En relâchant, elle saute, tend le bras vers le haut et l'avant (coup de poignet) et lâche le fichier en haut du saut. L'autre main se retire, et elle amortit en retombant. Les coudes sont maintenant placés en 3D.
- Force recalibrée pour ce nouveau tir (de 2,6 à 9,5 m/s) : depuis le départ, la bonne force tient toujours sur environ 0,3 s de la jauge.
- Version 1795710079
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Ménage : capture d'écran de test retirée
- Suppression de `integ0.png` à la racine du projet : une capture d'écran de test ajoutée par erreur. Rien ne change pour Célestine.
- Version 1795709747
- Fichiers : `integ0.png` (supprimé), `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : Célestine fait du breakdance quand elle réussit
- Quand le fichier tombe dans la cheminée, Célestine se tourne vers nous et danse, sur un petit rythme de breakdance (la boîte à musique se tait). La chorégraphie : pas de danse debout avec les poings qui alternent, descente au sol, rotation sur la tête jambes écartées en V et mains au sol, pose figée, puis elle se relève d'un saut et lève les bras.
- Le fichier s'ouvre après la danse (5,6 s au lieu de 2 s). Pendant la danse, on ne la dirige plus.
- Version 1795709542
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : Célestine ne se « dédouble » plus quand on tourne la vue
- Quand on tournait la vue, la tête (queue-de-cheval) suivait la caméra, alors que le buste, le visage et la frange restaient calés sur le monde. On voyait par exemple le devant de la doudoune avec l'arrière de la tête. Toutes les parties utilisent maintenant sa direction par rapport à la caméra.
- Version 1795709269
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : commandes de jeu (joystick, vue au doigt, jauge de lancer)
- Un seul mode, avec des commandes de jeu classiques. Les boutons « Y aller à pied » / « Revenir au lancer », le geste de glisser vers le haut, la marche au toucher (et son calcul de chemin), la marque dans la neige et la main qui montrait le geste sont supprimés.
  - Célestine est toujours là, le fichier à la main, et la caméra la suit 2,6 m derrière elle.
  - Joystick en bas à gauche pour la faire marcher : vers le haut = droit devant, par rapport à la vue.
  - Glisser le doigt (ou la souris) ailleurs sur l'écran fait tourner la vue autour d'elle.
  - Bouton rond « Lancer » en bas à droite : on le maintient, elle arme le bras au-dessus de l'épaule en se tournant dans le sens de la vue, et la jauge de force (anneau vert → jaune → rouge) monte puis redescend. On relâche pour lancer droit devant.
  - Sur ordinateur : flèches ou ZQSD / WASD pour marcher, souris pour la vue, barre d'espace maintenue pour lancer.
- Réglages : jauge remplie en 2,4 s, force de 3,6 à 8 m/s, lancer à 48°. Depuis le départ, la bonne force tient sur environ 0,3 s de la jauge.
- Après un lancer raté, un nouveau fichier revient dans sa main.
- Version 1795708892
- Fichiers : `2026/js/musiques-jeux.js`, `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : objets en vrai volume, la caméra garde l'angle à pied
- Les objets du toit ne se tournent plus vers la caméra :
  - le bonhomme de neige a un devant et un dos (yeux, nez en carotte, boutons et pan d'écharpe seulement du côté visage ; chapeau haut-de-forme en vrai cylindre ; bras orientés) ;
  - les cadeaux sont de vraies boîtes (dessus et côtés visibles, rubans sur chaque face, nœuds) ;
  - la guirlande dorée et les ampoules du sapin sont posées autour du cône (celles de derrière sont cachées) ;
  - les barres de l'antenne ont un vrai sens (vues de biais quand on tourne) ;
  - le traîneau paraît plus court vu de face, et il est retourné vu de l'autre côté. Il est caché quand il passe trop près de la caméra.
  Les surprises (bonhomme qui s'écroule, chat dans le cadeau, étoile du sapin, antenne tordue) fonctionnent toujours.
- À pied, la caméra ne revient plus à la vue de départ : elle garde l'angle actuel (par exemple depuis derrière la cheminée) et suit Célestine à 2,6 m.
- Ajout de l'autre pan du toit derrière le faîtage, pour ne plus voir de vide quand la caméra est tout en haut. Rangées de tuiles plus fines.
- Version 1795708385
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : on lance depuis l'endroit où Célestine a marché
- Le saut et le bouton « Sauter » sont supprimés (code, styles, bruit, traductions). À pied, on ne fait que marcher.
- « 🎯 Revenir au lancer » place la caméra un peu derrière Célestine, à l'endroit où elle s'est arrêtée, et dans la direction où elle regarde. On lance droit devant soi : si elle ne regarde pas la cheminée, on ne peut pas la mettre dedans. On peut aussi aller derrière la cheminée et lancer de là, ou lancer dans n'importe quelle autre direction.
- Toute la scène s'affiche maintenant depuis n'importe quel point du toit et dans n'importe quelle direction : le ciel, la lune, la ville et les maisons voisines forment un panorama sur 360°, le toit (tuiles, faîtage, gouttière, côtés) et la cheminée sont dessinés en vrai volume (on voit les côtés tournés vers nous), et les objets derrière la caméra sont cachés. La caméra se déplace en douceur entre la vue d'ensemble (à pied) et la vue derrière Célestine.
- La précision demandée s'adapte à la distance (plus on est près, plus il faut être précis), pour que la difficulté reste la même partout.
- Le fichier qui sort par la gouttière (en bas du toit) tombe du toit au lieu de rebondir.
- Version 1795707790
- Fichiers : `2026/js/musiques-jeux.js`, `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Célestine à pied : vrai personnage en volume, elle pivote sans effet « feuille de papier »
- Les trois dessins séparés (dos, face, profil) et leur demi-tour « aplati » sont supprimés. Célestine est maintenant un personnage en volume : chaque partie (tête, visage, lunettes, nez, oreilles, queue-de-cheval, écharpe, bras, moufles, jambes, bottes, doudoune, capuche, fermeture éclair) a sa vraie place autour d'elle. Elle pivote en continu vers l'endroit où elle va, avec toutes les positions intermédiaires (trois-quarts dos, profil, trois-quarts face).
- Style revu : fins contours, ombres sur le côté loin de nous, reflet dans les cheveux, bottes qui pointent vers l'avant. Elle marche avec de vraies enjambées sous tous les angles, et elle se tourne vers nous pour fêter la réussite.
- Le fichier suit toujours sa main droite (même calcul pour le dessin et pour le fichier).
- Version 1795704866
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Célestine à pied : elle se tourne dans le bon sens et contourne les obstacles
- Elle a maintenant trois vues et se tourne vers l'endroit où elle va :
  - de dos quand elle s'éloigne ;
  - de face quand elle revient : son visage avec ses grandes lunettes écaille, ses yeux qui clignent, ses taches de rousseur, ses joues roses, son sourire, l'écharpe nouée devant et la fermeture éclair de la doudoune ;
  - de profil quand elle va à gauche ou à droite : vraies enjambées (genoux qui plient, bottes vues de côté), bras qui balancent, écharpe et queue-de-cheval qui volent derrière elle.
- Quand elle change de direction, elle pivote (petit demi-tour animé) au lieu de marcher en arrière.
- Elle calcule un chemin (grille de 20 cm) pour contourner la cheminée, le bonhomme, les cadeaux, le sapin et l'antenne, et va tout droit quand rien ne gêne. Si on touche un obstacle, elle s'arrête à l'endroit libre le plus proche.
- La main qui tient le fichier est la même pour le dessin et pour le fichier dans les trois vues.
- Version 1795703422
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : Célestine y va à pied
- Le bouton « Le déposer à la main » (qui n'apparaissait qu'après 6 ratés et déposait directement le fichier) est remplacé par « 🚶 Y aller à pied », toujours visible.
- À pied, une petite Célestine dessinée apparaît, vue de dos : cheveux châtains en queue-de-cheval avec un chouchou rose, branches des lunettes, doudoune rose matelassée avec capuche fourrée, écharpe crème à rayures, jean, bottes fourrées, moufles. Elle tient le fichier choisi à la main (la photo, le document…).
- On touche le toit pour la faire marcher jusque-là (une petite marque apparaît dans la neige). Elle marche avec les bras, la queue-de-cheval, l'écharpe et le fichier qui se balancent, et on entend ses pas. Toucher la cheminée l'emmène juste devant. Elle s'arrête contre la cheminée et les obstacles, et les touche (le bonhomme s'écroule, etc.).
- Le bouton rond « Sauter » brille quand elle est bien en face de la cheminée. En haut du saut, elle lâche le fichier : bien en face, il tombe dedans et elle lève les bras ; mal placée, il tape le bord ou passe à côté, puis un nouveau fichier revient dans sa main. Loin de la cheminée, elle fait juste un petit saut.
- « 🎯 Revenir au lancer » permet de retrouver le lancer au doigt.
- Version 1795702772
- Fichiers : `2026/js/musiques-jeux.js`, `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Lien pour télécharger le fichier mystère, le toit ne se traverse plus
- Dans la fenêtre « Avant de commencer… » de l'écran de démarrage, un bouton « 📥 Télécharger le fichier mystère » ouvre le lien SwissTransfer de Valentin (dans le navigateur, aussi depuis l'appli Android). Les explications disent de télécharger d'abord, puis d'ouvrir le fichier. Le lien est dans `CONTENU.mysLien` (`js/contenu.js`). Attention : un lien SwissTransfer expire au bout de 15 jours.
- Lancer du fichier dans la cheminée : le sol couvre maintenant toute la largeur du toit dessiné (avant, il s'arrêtait à 4,2 m du centre et le fichier traversait la neige sur les côtés). Partout sur le toit, le fichier atterrit et glisse. S'il passe le faîtage, il tombe de l'autre côté et disparaît derrière la ligne du toit, au lieu de passer à travers la neige.
- Version 1795701078
- Fichiers : `2026/js/contenu.js`, `2026/js/menu-demarrer.js`, `2026/css/12-gags.css`, `2026/js/langue-anglais.js`, `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Remise à zéro de la progression sur tous les appareils
- Au prochain lancement, chaque appareil (téléphone, tablette, PC, appli Android, vraie version et version de test) efface une seule fois toute la progression : les 3 sauvegardes, la signature des CGU (à refaire), la photo, les musiques importées et les secrets trouvés. Ensuite, plus rien n'est effacé.
- Pour refaire une remise à zéro plus tard, il suffit de changer la date `REMISE_A_ZERO` dans `js/config.js` (noté dans CLAUDE.md).
- Version 1795699892
- Fichiers : `2026/js/config.js`, `CLAUDE.md`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : traîneau plus facile à toucher, compteur de secrets corrigé
- Le compteur de secrets ne compte plus que les secrets qui existent encore (il affichait « 6/5 » à cause de l'ancienne surprise de la lune, gardée dans la sauvegarde de test).
- Le traîneau était presque impossible à toucher : il demandait la même précision que la cheminée en plus du bon moment. Il vole maintenant plus bas, plus lentement (toutes les 13 s) et il est plus grand. Sa zone de contact correspond à sa vraie taille, rennes compris. Un lancer fort au bon moment le touche, mais un lancer trop fort passe au-dessus.
- Les rennes sont marron (ils se perdaient dans la nuit), avec une tête, et le premier a un nez rouge.
- Version 1795693145
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : les surprises demandent un vrai contact
- Avant, une surprise se déclenchait si le fichier passait seulement « devant » un élément à l'écran ou à côté. Maintenant il faut vraiment le toucher en 3D, avec sa vraie forme : le sapin est un cône, le bonhomme trois boules, l'antenne a ses barres en haut.
- Le traîneau ne passe plus dans le ciel devant la lune : il survole le toit (toutes les 11 s), juste devant les maisons, à une vraie position dans la scène. Il faut un lancer très fort au bon moment pour le toucher. Le fichier rebondit dessus, le traîneau tournoie et s'écrase sur le toit dans un nuage de neige, et les jambes du Père Noël gigotent dans la neige.
- La surprise de la lune est supprimée, car on ne peut pas vraiment la toucher : il reste 5 secrets.
- Version 1795692698
- Fichiers : `2026/js/musiques-jeux.js`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : 6 surprises cachées quand on rate
- Quand on rate le lancer, toucher certains éléments déclenche une surprise drôle, avec son bruit, puis tout se remet en place :
  - le bonhomme de neige s'écroule (les boules roulent, la tête tourne, le chapeau s'envole) puis se reconstruit ;
  - le sapin tremble, perd ses aiguilles et son étoile tombe, puis elle remonte ;
  - la petite boîte de la pile de cadeaux valdingue et un chat monté sur ressort sort du gros cadeau rouge (« Miaou ! ») ;
  - l'antenne se tord avec des étincelles et la télé du voisin grésille ;
  - en lançant très haut quand le traîneau passe (toutes les 10 s), le Père Noël tombe en tournoyant derrière les toits, et seules ses jambes dépassent de la neige ;
  - en lançant très haut à droite, la lune fait un clin d'œil.
- Un petit message s'affiche en haut (« 🥚 Nouveau secret ! », avec un compteur sur 6). Les secrets trouvés sont gardés dans `S.mysSec` et envoyés au suivi.
- Le bonhomme, les cadeaux, le sapin et l'antenne ont été un peu rapprochés du centre pour que les surprises soient faciles à découvrir.
- Version 1795692165
- Fichiers : `2026/js/musiques-jeux.js`, `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : bruitages et petite musique
- Le lancer du fichier dans la cheminée a maintenant du son, entièrement synthétisé : le feu qui crépite et le vent en fond, un « ffuit » au lancer, un bruit feutré quand le fichier tombe dans la neige, un frottement quand il glisse, un « toc » sur les briques, un bruit différent pour chaque obstacle (bonhomme, cadeaux, sapin avec grelots, antenne qui tinte), un sifflement quand il tombe du toit, et quand il entre dans la cheminée, une dégringolade, le feu qui s'emballe et des clochettes.
- Une petite musique de fond en boîte à musique (« Douce nuit », avec des grelots) joue pendant le lancer. La musique d'ambiance du site s'arrête pendant le lancer puis reprend après.
- Le son respecte les paramètres : rien si les sons sont coupés, pas de musique si la musique est coupée ou si une chanson du lecteur joue.
- Version 1795691359
- Fichiers : `2026/js/musiques-jeux.js` (nouvelle fonction `mysSons`), `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : le fichier lancé ressemble au vrai fichier, lancer plus dur
- Le fichier qu'on lance prend l'apparence du fichier choisi : une photo s'affiche en vrai tirage, une vidéo montre une image de la vidéo, et un PDF, une musique, un document Word ou Excel, une archive ou un autre fichier prennent une icône et une couleur selon leur type, avec leur extension. Le fichier .avent garde son paquet cadeau.
- Le lancer est plus dur : l'aide qui ramenait le tir vers la cheminée est supprimée. Il faut doser la force (environ ±6 %) : un peu trop faible, le fichier tape contre la cheminée et retombe ; un peu trop fort, il passe derrière. Il faut aussi viser plus droit.
- Version 1795691001
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`

## 2026-11-26 · Fichier mystère : vraie physique quand on rate, décors en plus
- Quand le fichier rate la cheminée, il atterrit, glisse sur la neige avec du frottement, bute contre les obstacles (bonhomme de neige, pile de cadeaux, sapin, antenne) et s'arrête, sans saccade ni téléportation. S'il passe le faîtage ou le bord du toit, il tombe. Ensuite il s'efface doucement et un nouveau fichier glisse à sa place.
- Décors ajoutés : au fond, des toits voisins enneigés avec des fenêtres allumées, une guirlande sur le faîtage et le traîneau du Père Noël qui passe devant la lune ; au premier plan, une guirlande lumineuse qui clignote et des branches de sapin avec des boules.
- Version 1795690044
- Fichiers : `2026/js/musiques-jeux.js`, `2026/index.html`, `2026/version.json`


## 26 novembre 2026 (11 h 45) : lancer du fichier mystère entièrement refait (version 1795687876)

- La première version (lancer de côté, collisions sur deux points, dessin plat) est remplacée.
- **Nouveau lancer en profondeur, façon « paper toss » :** on glisse le doigt vers le haut et le fichier part au loin vers la cheminée, en 3D, avec une perspective et une ombre sur le toit. Le lancer est en cloche, à angle fixe : la force du geste règle la distance, le côté du geste règle la direction. Un geste à peu près juste est guidé discrètement vers le centre. Trop faible, trop fort ou trop de travers, ça rate pour de vrai.
- **Vraies collisions,** calculées en 8 petits pas par image : mur de devant (le fichier rebondit et retombe), mur de derrière, côtés, rebord de la cheminée (rebond), toit (rebonds puis glissade). On entre seulement en passant par l'ouverture.
- **Nouveaux décors :** ciel de nuit avec étoiles qui scintillent, lune et halo, colline de Fourvière avec la basilique, toits de Lyon avec des fenêtres allumées, pan de toit enneigé en perspective avec ses tuiles, cheminée en briques en volume avec la neige sur le rebord et une lueur de feu dans l'ouverture, fumée, neige à deux profondeurs. Le fichier est emballé comme un cadeau (ruban rouge, nœud, étiquette « .AVENT »). Au départ, une petite main montre le geste.
- Réussite : fumée, étincelles, « Ho ho ho ! 🎅 Bien reçu ! », confettis, puis le fichier s'ouvre. Les aides après 1, 3 et 6 ratés sont conservées, avec le bouton « Le déposer à la main ».
- Fichiers : `2026/js/musiques-jeux.js` (`mysLancer`), `2026/css/06-boss-playlist.css` (`.mysl*`), `2026/js/langue-anglais.js`.

## 26 novembre 2026 (11 h 30) : le fichier mystère se lance dans la cheminée (version 1795687162)

- Quand Célestine choisit le fichier mystère, il ne s'ouvre plus tout de suite. Un écran « Livraison spéciale » apparaît : un toit enneigé la nuit, la lune, la neige qui tombe et une cheminée en briques. Elle attrape le fichier (emballé d'un ruban vert) et le lance d'une pichenette dans la cheminée.
- S'il tombe dedans : fumée, « Ho ho ho ! 🎅 », confettis, le compteur « Livré » passe à 1, puis le fichier s'ouvre comme avant.
- S'il rate, le fichier revient. Après 3 ratés, une aide s'affiche (« Lance plus fort, vers le haut… »). Après 6, un bouton « Le déposer à la main » apparaît.
- Une version « panier de basket » a aussi été faite pour comparer. Valentin a choisi la cheminée, donc la version basket n'est pas gardée.
- Code : `mysLancer()` dans `js/musiques-jeux.js`. `mysOpen()` lance le jeu, puis `mysLire()` ouvre le fichier (c'est l'ancien contenu de `mysOpen`). Styles `.mysl*` dans `css/06-boss-playlist.css`. Traductions anglaises ajoutées.
- Fichiers : `2026/js/musiques-jeux.js`, `2026/css/06-boss-playlist.css`, `2026/js/langue-anglais.js`.

## 26 novembre 2026 (11 h 15) : une enquête où il faut réfléchir (version 1795682360)

Le scénario ne change pas. C'est la façon de découvrir les choses qui change : Célestine doit déduire elle-même.

- **Pièces brutes :**
  - les légendes des photos ne disent plus ce qu'il faut voir (« le bracelet au poignet »), seulement l'heure, le lieu et qui a pris la photo ;
  - la frise chronologique ne conclut plus (« Photo au resto » au lieu de « Bracelet au poignet au resto ») ;
  - le zoom du Dr Rodolphe n'affiche plus « FERMOIR » ni « 5 CŒURS ROSES », et sa légende ne dit plus « C'est le bracelet ». L'éclat dans le vide-poche du selfie de 7 h 51 est beaucoup plus discret ;
  - les résumés `sum` de toutes les pièces (jamais affichés) sont supprimés.
- **Pépin ne conclut plus :**
  - après chaque aveu, « Noté : le bracelet était… » devient « Je note sa déposition. À vous de voir ce qu'elle vaut. » ;
  - au jour 17, il ne dit plus « Regardez derrière vous. Sur l'étagère » ;
  - au jour 20, il dit seulement « Lisez. » ;
  - au jour 22, il ne dit plus « Dix minutes seul dans l'appartement ».
- **Détails à repérer soi-même :** sur les photos du dossier, Célestine touche l'endroit qui l'intrigue. Si c'est un vrai détail, il est entouré en pointillés jaunes et noté sous la photo (« Je compte les cœurs : 5 », « Sur ses genoux : mon sac »…). Sinon, un petit rond s'efface. Les zones sont dans `PHZ` (`js/enquete/suspects-pieces.js`) et le toucher dans `phFig()` / `phTap()` (`js/enquete/dossier-accusation.js`). Les détails trouvés sont gardés dans `S.det` et envoyés au suivi (🔎).
- **Fausse piste (jour 15) :** une annonce Vinted d'« erika_lyo » (Lyon 7e, samedi 16 h 12) pour un « bracelet doré cœurs roses » à 12 €. En comptant les cœurs (4 au lieu de 5) et en regardant le gros anneau, on voit que ce n'est pas le sien.
- **Recoupement (jour 19) :** le relevé des badges de la BU du vendredi, avec beaucoup d'étudiants inconnus. Eya n'y apparaît jamais, alors que sa première déclaration dit maintenant « Je suis partie un peu plus tôt pour réviser à la BU ». Elle a menti, et le jour 20 explique pourquoi (Bellecour).
- Traductions anglaises ajoutées pour tous les nouveaux textes, et les anciennes inutiles supprimées.
- Fichiers : `2026/js/enquete/suspects-pieces.js` (`PHZ`, `PH.vinted`, `p_vinted`, `p_badges`, légendes, frise, Eya), `2026/js/enquete/dossier-accusation.js`, `2026/js/histoire.js`, `2026/css/08-dossier.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`.

## 26 novembre 2026 (10 h 50) : agenda du jour 2, semaine de cours bien remplie (version 1795681818)

- Du lundi au vendredi, Célestine a **cours de 8 h à 18 h** (pharmacologie, biochimie, physiologie, chimie analytique, immunologie, microbiologie, pharmacie clinique, galénique, statistiques, toxicologie, TP), et **la BU** dans tous les trous. Nouvelle couleur grise « BU » dans la légende.
- Les moments utiles à l'enquête gardent leur horaire : ongles mardi 18 h, pause à la BU mercredi 13 h, resto jeudi 20 h, TP vendredi 8 h 30, Reyrieux, pharmacie samedi.
- Retirés (plus de place en journée) : « Révisions à l'appart », « Lessive et ménage », « Sieste ». L'appel à maman passe le mercredi à 18 h 15, la poste le jeudi à 18 h 15.
- Fichiers : `2026/js/enquete/suspects-pieces.js` (`p_agenda.ag`), `2026/js/enquete/dossier-accusation.js` (légende), `2026/css/08-dossier.css` (`.ag-bu`), `2026/js/langue-anglais.js`.

## 26 novembre 2026 (10 h 40) : l'agenda du jour 2 devient un vrai agenda de semaine (version 1795681686)

- L'indice du jour 2 n'est plus un tableau en liste : c'est un **agenda de semaine**, avec les 7 jours en colonnes (lun. 23 → dim. 29) et les heures sur le côté (7 h → minuit).
- Chaque créneau est un bloc coloré à sa place et à sa durée : bleu cours, rose amis, orange famille, violet travail, vert perso. Le week-end à Reyrieux est en fond hachuré. Toucher un créneau affiche son détail (heures, avec qui).
- Le contenu reste le même : toute la semaine, avec beaucoup d'infos inutiles. Les créneaux « Route pour Reyrieux » et « Route pour Lyon » sont ajoutés.
- Nouveau type de pièce `agd` : les données sont dans `p_agenda.ag` (`js/enquete/suspects-pieces.js`), l'affichage dans `agdHTML()` et `agTap()` (`js/enquete/dossier-accusation.js`), les styles `.ag-*` dans `css/08-dossier.css`. L'ancien tableau (`cols`, `rows`) et ses traductions inutilisées sont supprimés.
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/js/enquete/dossier-accusation.js`, `2026/css/08-dossier.css`, `2026/js/langue-anglais.js`.

## 26 novembre 2026 (10 h 20) : agenda du jour 2 détaillé, avec des infos inutiles (version 1795681438)

- L'indice du jour 2 (« Agenda de Célestine · Sa semaine ») montre maintenant **toute sa semaine**, du lundi 23 au dimanche 29, en 27 lignes : cours, resto U, courses, lessive, pilates, soirées série et film, poste, sieste, raclette, balade…
- Les moments importants (ongles, BU, resto, TP, Reyrieux, pharmacie) sont mélangés au reste : c'est à Célestine de trier.
- La phrase de résumé ne dit plus « les moments où quelqu'un a pu approcher le bracelet ». Elle dit seulement « Toute sa semaine, du lundi au dimanche. »
- La frise chronologique (`ev`) ne change pas.
- Traductions anglaises des nouvelles lignes ajoutées.
- Fichiers : `2026/js/enquete/suspects-pieces.js` (`p_agenda`), `2026/js/langue-anglais.js`.

## 26 novembre 2026 (10 h) : carte de l'enquête refaite, façon appli de cartes (version 1795681318)

- **Problème :** les 6 lieux de Lyon (appart, fac, commissariat, Bellecour, resto, chez Noémie) sont à moins de 3 km les uns des autres alors que la carte va jusqu'à Reyrieux (25 km). Ils étaient empilés et illisibles.
- **Épingles à taille fixe :** elles gardent la même taille quand on zoome, donc elles s'écartent au lieu de grossir. Elles sont dessinées hors du zoom et placées par `mapLay()`.
- **Bulle « Lyon · 6 lieux » :** de loin, les lieux de Lyon sont regroupés en une bulle rouge. En la touchant, on zoome en douceur sur Lyon, et les 6 épingles apparaissent (à partir du zoom `MPZL` = 5). Sur la petite carte du dossier, la bulle ouvre directement la carte en plein écran zoomée sur Lyon.
- **Zoom beaucoup plus profond :** jusqu'à ×30 au lieu de ×6. Nouveau bouton 🏙️ pour aller sur Lyon.
- **Détails qui apparaissent au zoom :** rues principales, ponts, place Bellecour, et noms de quartiers (Presqu'île, Vieux Lyon, Croix-Rousse, Part-Dieu, Guillotière, Lyon 8e, Gerland, Confluence, parc de la Tête d'Or). Les rivières et autoroutes prennent leur vraie largeur, et les textes gardent une taille lisible.
- **Plein écran :** l'échelle (5 km → 500 m → 100 m…) et le nord sont fixés à l'écran, et la vue de départ est centrée sur les lieux de l'enquête.
- Supprimé : l'ancien tracé de trajet désactivé (code mort), et les épingles dessinées en coordonnées absolues.
- Fichiers : `2026/js/enquete/plan-liege-notes.js` (`mapSVG`, `mpPin`, `mapLay`, `mapBig`, `mapLyon`), `2026/css/10-arene-plan-bilan.css`, `2026/js/langue-anglais.js`.

## 26 novembre 2026 (9 h 30) : fiches des suspects cohérentes, plus de « témoin » (version 1795680570)

- **« Témoin » retiré** partout pour Valentin (liste des auditions, nom du boss du jour 22, titre de la scène, source de la pièce). Il est traité comme les autres suspects.
- **Photo de Valérie :** le cadre rond blanc sur fond doré est enlevé. C'est maintenant une photo pleine avec un fond flou, comme les autres (`media/persos/valerie.webp` remplacée).
- **Fiches des suspects :** la description ne dit plus d'avance ce qu'on découvrira (« Mardi, le bracelet est resté une heure sur sa table », « Elle a ouvert le casier »…). Elle dit seulement qui est la personne et quand Célestine l'a vue.
- **Premières déclarations :** tout le monde ne ment plus.
  - Seul Edgar ment franchement (« Ton sac ? Je n'y ai pas touché »).
  - Noémie, Emma, Nora, Eya et Sandrine disent des choses vraies mais incomplètes : elles taisent ce qu'elles avoueront plus tard.
  - Erika, Valérie et Valentin disent la vérité.
- **Liste des auditions :** le prénom est sur sa propre ligne (il était collé au texte « Pas encore convoqué·e »).
- Traductions anglaises des nouveaux textes ajoutées, et l'ancienne de Valérie retirée.
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/js/enquete/dossier-accusation.js`, `2026/js/boss/boss.js`, `2026/js/histoire.js`, `2026/js/langue-anglais.js`, `2026/css/08-dossier.css`, `2026/media/persos/valerie.webp`, `CLAUDE.md`.

## 25 novembre 2026 (16 h 30) : histoire plus naturelle, moins d'indices trop directs (version 1795615188)

- **Prologue :** Pépin prend une déposition normale (« Je prends votre déclaration. Vous l'avez depuis quand ? ») au lieu de « Je ne sais rien de vous, rien de ce bracelet… ». Célestine cite elle-même Valentin parmi les gens vus dans la semaine : Pépin ne demande plus « quelqu'un qui a les clés de chez vous ? ». « Noté quand même… c'est ce qui m'intrigue » devient « Je note tout le monde, c'est la procédure. »
- **Retiré parce que ça désignait trop Valentin :**
  - sa fiche ne dit plus « Il vit avec elle, donc forcément… » ;
  - jour 17 : « J'ai demandé à Gérald qui pouvait entrer chez vous » ;
  - la veille : « Êtes-vous vraiment sûre de l'avoir mis dans votre trousse ? » et « quelqu'un regarde l'heure… et sourit » ;
  - le fax du 24 : la silhouette « Elle ne va quand même pas… » et « Si. » ;
  - la scène du SMS masqué du jour 13 (« Il est entre de bonnes mains ») ;
  - jour 22 : « Il me regarde à peine… » et « Un truc pour moi. Je note. » ;
  - l'accusation d'Eya : « quelqu'un soupire de soulagement… ».
- **Retiré parce que trop « too much » :** les répliques de Pépin au casino (« je ne suis pas là, en civil et en pause ») et « Surtout ce qui a l'air bête ».
- Gardé à la demande de Valentin : « Votre mère aussi, donc », « Officieusement… je m'ennuie », la pause pub du prologue et « Gardez-le en tête » au labo.
- Fichiers : `2026/js/histoire.js`, `2026/js/menu-demarrer.js` (scène `mid` retirée de `storyCheck`), `2026/js/enquete/suspects-pieces.js`, `2026/js/langue-anglais.js`.

## 25 novembre 2026 (16 h 15) : fausses mises à jour réalistes au lancement (version 1795614665)

- Nouvelle **fausse mise à jour**, sérieuse cette fois (pas de blague). Elle doit faire croire que Valentin travaille toujours sur l'appli.
- **Quand :** seulement quand Célestine reprend une partie en cours depuis le menu (« Continuer »), jamais pendant le jeu ni pour une nouvelle partie. Une chance sur trois environ, et au plus une fois toutes les 18 h.
- **Ce qu'elle montre :** une fenêtre façon iPhone avec l'icône de l'appli, « Mise à jour disponible », « Dossier n°24 · version 2.4.x · 2 à 5 Mo », 3 nouveautés crédibles tirées au hasard, une barre de téléchargement en Mo, puis « Installation… » et « Redémarrage… ». Ensuite la partie s'ouvre normalement. Le numéro de version augmente à chaque fois.
- **Suivi :** chaque fausse mise à jour est notée dans le suivi (🎭).
- Nouveaux champs de sauvegarde : `S.majT` (date de la dernière) et `S.majV` (compteur de versions).
- Fichiers : `2026/js/gags.js` (`majFausse`, liste `MAJN`), `2026/js/menu-demarrer.js` (branchement au lancement), `2026/css/12-gags.css`, `2026/js/langue-anglais.js`.

## 25 novembre 2026 (16 h) : 4 gags supprimés (version 1795614413)

- Supprimés complètement, à la demande de Valentin :
  - la **fausse mise à jour** « Célestine 2.0 » ;
  - les **commentaires** de Pépin pendant les mini-jeux ;
  - le **mode pitié** avec le lutin au pansement 🩹 après 3 échecs ;
  - le **lutin qui tombe** quand on secoue le téléphone pendant un jeu.
- Leur code (`js/gags.js`), leurs styles (`css/12-gags.css`, 31 règles) et leurs 28 traductions anglaises (`js/langue-anglais.js`) sont retirés. Les gags restants sont renumérotés de 1 à 8. Le champ `S.funD` de la sauvegarde est gardé.
- Fichiers : `2026/js/gags.js`, `2026/css/12-gags.css`, `2026/js/langue-anglais.js`, `CLAUDE.md`.

## 25 novembre 2026 (15 h 45) : main des « ongles finis » retouchée (version 1795614008)

- Main de Célestine : la bosse à gauche de l'index est enlevée, les doigts sont moins écartés (ils se rejoignent à la base, plus de vide entre eux) et environ 15 % plus courts.
- Fichiers : `2026/js/enquete/suspects-pieces.js`.

## 25 novembre 2026 (15 h 30) : jonction main-doigts refaite (version 1795613874)

- Main des « ongles finis » : les doigts sont dessinés d'abord, puis la paume par-dessus. Elle remonte entre les doigts avec des creux arrondis et marque les jointures, au lieu de doigts posés sur une paume plate. Le pouce part aussi de l'intérieur de la paume.
- Fichiers : `2026/js/enquete/suspects-pieces.js`.

## 25 novembre 2026 (15 h 15) : main des « ongles finis » redessinée (version 1795613762)

- La main de Célestine sur la photo « Les ongles finis » est refaite avec des proportions naturelles : doigts longs et fins qui s'affinent vers le bout, légèrement écartés, phalanges, pouce bien attaché, paume plus étroite. Le poignet et le bracelet ne changent pas.
- Fichiers : `2026/js/enquete/suspects-pieces.js`.

## 25 novembre 2026 (15 h) : vraies têtes sur les photos-indices, nouvelle main au bracelet (version 1795613672)

- Les personnes des photos-indices (BU, resto, Emma au resto, TP, selfie de 7 h 51) ont maintenant leur **vraie tête**, au lieu d'un visage dessiné. Les têtes sont détourées (fond retiré), redressées (Emma, Nora, Erika et Eya penchaient), les yeux sont alignés au même endroit, et le cou dessiné prend la couleur de leur vraie peau. Le fondu ne reste que sous le menton.
- Les 6 têtes détourées sont de nouveaux fichiers : `media/persos/detoures/<prénom>.webp` (chemins dans `PHTETE`, `js/medias.js`). Elles ont été faites à partir des photos de `media/persos/` avec l'outil de détourage `rembg`, puis nettoyées à la main (zone autour de la tête, redressement selon les yeux).
- La main de la photo « Les ongles finis » est redessinée : poignet fin, main séparée du poignet, pouce, phalanges, ongles baby pink brillants, et le bracelet qui fait le tour du poignet.
- L'ancien code des visages dessinés (coiffures, yeux, lunettes…) est supprimé. `phPerso` ne dessine plus que le corps et pose la vraie tête.
- Fichiers : `2026/js/enquete/suspects-pieces.js`, `2026/js/medias.js`, `2026/js/fichiers.js`, `2026/media/persos/detoures/` (6 fichiers).

## 25 novembre 2026 (14 h 30) : nouveaux dessins pour toutes les photos-indices (version 1795612358)

- Les 11 dessins des pièces du dossier sont refaits, plus détaillés et plus jolis : lumière, ombres, vrais visages dessinés (yeux, cheveux, vêtements), décors complets (bibliothèque de la BU, resto en briques avec guirlande, labo de TP, salle de bain carrelée), interface façon Instagram ou Snapchat, horodatages.
- Concernés : le bracelet dans son écrin, le sac vidé, le vide-poche, la story de Noémie, les ongles finis, le selfie de la BU, le resto, Emma avec le sac, la photo de TP, le selfie de 7 h 51 et l'agrandissement du Dr Rodolphe (qui montre maintenant aussi la trace de colle du cœur recollé par Noémie).
- Les anciens dessins (`HEARTS`, `CHAIN` et l'ancien `PH`) sont supprimés. Les nouvelles petites fonctions de dessin s'appellent `phPerso`, `phBracelet`, `phCoeur`…
- Fichiers : `2026/js/enquete/suspects-pieces.js`.

## 25 novembre 2026 (11 h 20) : les 3 règles d'or dans CLAUDE.md (version 1795601827)

- `CLAUDE.md` : ajout en tête des règles des « 3 règles d'or » à appliquer à chaque demande : supprimer l'ancienne version, noter la modification en haut de ce journal avec le numéro de version, ranger le code au bon endroit.
- En-tête de ce journal mis à jour dans le même sens. Rien ne change dans le calendrier.
- Fichiers : `CLAUDE.md`, `JOURNAL.md`.

## 25 novembre 2026 (fin de matinée) : ménage des anciennes vidéos

- Supprimé des sources : l'ancienne version « illustrée » de Tenerife (`outils/videos/4-tenerife/tenerife.html`) et le dossier `versions/` (deux copies .mp4). Seule la version BD, celle de l'album, reste. Rien ne change dans le calendrier.
- Vérifié : plus aucune trace des vidéos « boules de neige » et « bouquet » dans le site.
- `CLAUDE.md` : nouvelle règle n°9, « quand une vidéo est remplacée, supprimer l'ancienne partout ».
- Fichiers : `outils/videos/4-tenerife/` (render.py, decors.js, LISEZMOI.md), `CLAUDE.md`.

## 25 novembre 2026 (après-midi) : tout se débloque dans l'ordre chronologique

- **Vidéos :** elles ne sont plus liées à un boss précis. Le 1er boss vaincu, quel qu'il soit (boss final compris), débloque la 1re vidéo, le 2e boss la 2e, et ainsi de suite. Liste remise dans l'ordre chronologique : Tenerife, crêpe, ski, slow, tour du monde, papy. Le boss final compte comme un boss et affiche la nouvelle vidéo s'il en débloque une.
- **Photos :** rien à changer, elles se révélaient déjà dans l'ordre de l'album (chaque jour réussi révèle la photo suivante).
- Fichiers : `js/contenu.js`, `js/album.js`, `js/boss/boss-final.js`, `CLAUDE.md`.

## 25 novembre 2026 (matin) : Tenerife dans l'album, en version BD, au 29 août

- Valentin a choisi la **version « comme les autres vidéos »** (vos visages en photo, des bulles). Elle remplace la version illustrée dans `2026/videos/4-tenerife.mp4`, avec une nouvelle miniature `.jpg` (le coucher de soleil). La version illustrée est gardée dans `outils/videos/4-tenerife/versions/4-tenerife-style-illustre.mp4`.
- Date de la vidéo : **29 août 2026** (`2026/js/contenu.js`), avec sa traduction anglaise.
- Pour rappel, déjà en place : la vidéo du ski remplace la bataille de boules de neige, et le lancer du bouquet n'est plus dans l'album.

---

## 25 novembre 2026 : Tenerife, nouvelle musique et 2ᵉ version « comme les autres vidéos »

- **Nouvelle musique** (dans les deux versions) : une composition nostalgique originale au piano, aux cordes et au violoncelle, jouée avec de vrais sons d'instruments enregistrés (banque MusyngKite). Le script `outils/videos/musique-nostalgique.py` est réutilisable pour d'autres vidéos.
- La vidéo de l'album (`2026/videos/4-tenerife.mp4`, version illustrée) a maintenant cette musique.
- **2ᵉ version** dans le style des autres vidéos de l'album : vos visages en photo sur des corps entiers, des bulles de dialogue et un titre en italique en haut. Elle utilise les mêmes décors et le même ordre. Elle est gardée dans `outils/videos/4-tenerife/versions/4-tenerife-style-bd.mp4` et **n'est pas encore dans l'album** : Valentin doit choisir.
- Les décors communs aux deux versions sont dans `outils/videos/4-tenerife/decors.js`.

---

## 24 novembre 2026 (nuit) : vidéo de Tenerife entièrement refaite

- **Nouvel ordre**, celui du vrai voyage :
  1. la plage (avec le snorkeling et la tortue) ;
  2. le coucher de soleil sur le Teide ;
  3. les étoiles ;
  4. Siam Park ;
  5. la descente en rappel ;
  6. Anaga ;
  7. le parapente ;
  8. **Santiago del Teide** (nouveau) ;
  9. **Masca** (nouveau).
- **Nouveau style graphique**, façon carnet de voyage illustré :
  - de vrais paysages en couches, avec lumière, brume et reflets ;
  - le couple en petites silhouettes dessinées, au lieu des têtes en photo ;
  - des fondus enchaînés et une carte de lieu élégante pour chaque étape ;
  - une carte de l'itinéraire au début ;
  - la vraie photo « stargazing » en polaroïd à la fin.
- **Nouvelle musique** : piano et cordes, lente et émouvante.
- Durée : 52 s. Fichiers : `2026/videos/4-tenerife.mp4` et `.jpg`, source dans `outils/videos/4-tenerife/` (`tenerife.html`, `son.py`, `LISEZMOI.md`).

---

## 24 novembre 2026 (nuit) : vidéo « Notre voyage à Tenerife » à la place du bouquet

- **Album, vidéo n°4** (débloquée par le boss de Nora) : « Le lancer du bouquet » est remplacée par **« Notre voyage à Tenerife »** (août 2026, 47 s). Elle se range maintenant dans le chapitre « Nos voyages », juste après la photo « Tenerife ».
- C'est un timelapse du voyage, avec une carte de l'île entre chaque étape :
  1. la plage ;
  2. le snorkeling avec les tortues ;
  3. Siam Park et la Tower of Power ;
  4. le canyoning en rappel ;
  5. le parapente depuis le Teide (2 200 m, mer de nuages) ;
  6. la forêt d'Anaga ;
  7. le coucher de soleil sur le Teide (ombre en triangle), puis la Voie lactée et les constellations.
- Fichiers : `2026/videos/4-tenerife.mp4` et `.jpg` (les fichiers `4-bouquet.*` sont supprimés), `2026/js/contenu.js`, `2026/js/langue-anglais.js`.
- Source de l'animation : `outils/videos/4-tenerife/` (avec `LISEZMOI.md`). Ajout de `outils/videos/.gitignore` (images de travail).

---

## 24 novembre 2026 (nuit) : le suspect n°7 devient seulement Valérie

- Le suspect « Fabien et Valérie » devient **« Valérie », la mère de Célestine**. Fabien n'apparaît plus nulle part : fiche, prologue (« Votre mère aussi, donc. »), agenda, main courante, plan, générique, menu, scène d'accusation réécrite.
- **Nouvelle photo :** seulement Valérie, découpée de l'ancienne photo des parents (`media/persos/valerie.webp`, `parents.webp` supprimé). L'identifiant interne reste `parents`, pour ne pas casser les sauvegardes.
- Sa voix « charabia » est maintenant une voix de femme.
- Fichiers : `js/enquete/suspects-pieces.js`, `js/enquete/plan-liege-notes.js`, `js/histoire.js`, `js/menu-demarrer.js`, `js/boss/boss-final.js`, `js/cinematiques.js`, `js/medias.js`, `js/fichiers.js`, `js/langue-anglais.js`.

---

## 24 novembre 2026 (nuit) : vidéo du ski et vraies scènes de mauvaises accusations

- **Album, vidéo n°2 :** « Notre bataille de boules de neige » est remplacée par **« Leçon de ski sur la piste rouge »** (13,5 s). Valentin explique la « pizza » à Célestine. Elle part trop vite, s'envole sur une bosse et finit tête la première dans la neige (« POUF ! »). Valentin est mort de rire (« C'était une calzone ça ! 😂 »), puis elle se venge avec une boule de neige.
  - Fichiers : `2026/videos/2-ski.mp4` et `2-ski.jpg` (les fichiers `2-neige.*` sont supprimés), `2026/js/contenu.js` (titre et chemins).
  - Source de l'animation : `outils/videos/2-ski/` (`ski.html`, `son.py`, `render.py`, `LISEZMOI.md`).
- **Mauvaises accusations :** les 8 scènes (Noémie, Emma, Nora, Erika, Eya, Edgar, Fabien et Valérie, Sandrine) sont maintenant de vraies petites scènes drôles d'une douzaine de répliques. Le suspect se défend, avoue sa petite bêtise, Pépin vérifie avec une pièce du dossier, puis vient le tampon « INNOCENT·E » et une chute. Fichier : `2026/js/histoire.js` (clés `acc_…`).
- Traductions anglaises ajoutées pour ces scènes et le titre de la vidéo : `2026/js/langue-anglais.js`.
- `CLAUDE.md` : nouvelle section « Où mettre le code pour chaque type de modification (recettes) ».

---

## 24 novembre 2026 (soir) : grand rangement du code (rien ne change à l'écran)

Le site tenait dans un seul fichier de 5,3 Mo, copié en double pour la version de test. Il a été réorganisé pour que chaque modification future soit rapide.

- **Découpé en ~95 fichiers rangés par thème** : `2026/js/` (un fichier par partie du site), `2026/js/jeux/` (un fichier par mini-jeu, nommé par jour), `2026/js/boss/`, `2026/js/enquete/` et `2026/css/`. La carte complète est dans `CLAUDE.md`.
- **Photos, images et voix sorties du code** : 85 vrais fichiers dans `2026/media/`, au lieu de texte « base64 » collé dans le code.
- **Une seule source pour la vraie version et le test** : `test/` redirige vers `2026/?test`. Les seules différences (cases ouvertes, bouton 🧪, sauvegarde `avent_test`, salon de suivi « t ») sont dans `js/config.js`. `test/version.json` est supprimé.
- **Code formaté** avec Prettier, pour qu'il soit lisible ligne par ligne.
- **Code mort supprimé** :
  - 223 règles CSS qui ne servaient plus (anciens boss : polochons, tir à la corde, cache-cache, lumignons…).
  - 478 traductions anglaises de textes qui n'existent plus.
  - Les listes de mots de l'ancien Wordle.
  - Le niveau « tango » et les images de Picross inutilisées.
  - Une trentaine de variables et petites fonctions jamais appelées.
- **Nouveau `js/fichiers.js`** : la liste et l'ordre des fichiers. `index.html` les charge avec `?v=version`, pour toujours avoir la dernière version.
- **`sw.js`** (hors-ligne) lit cette liste : le code est pris sur le réseau d'abord, les médias dans le cache d'abord.
- **Android** : la construction de l'APK copie tout le dossier `2026/` (sauf les vidéos et l'APK). L'appli autorise les fichiers locaux entre eux, pour que tout marche aussi hors connexion.
- **Nouveaux fichiers** : `outils/verifier.py` (vérifications avant commit, `--nouvelle-version` pour changer de version), `CLAUDE.md` (carte du code et règles), `AGENTS.md` et ce journal.
- **Vérifié** avec un banc de test automatique (navigateur sans écran, hasard et horloge figés). Sur 108 scénarios (les 24 cases, chaque jeu, chaque boss, le boss final, le générique, toute l'histoire, chaque accusation, chaque onglet, les gags, l'anglais et le braille), la page affichée est identique avant et après le rangement.

---

## Historique d'avant le rangement (résumé de l'historique Git)

### 24 novembre 2026
- Boss final retravaillé autour de 4 souvenirs :
  - un combat ;
  - un duel de rock, où c'est Valentin qui la fait tourner ;
  - les boîtes de Pizza Mario (souvenir de Trévoux) ;
  - le cadenas, avec le code 03.07.2025.
  
  Fin simplifiée : la révélation de la gravure du bracelet, et le départ de Valentin à 8 h 05 rendu cohérent.
- Aveux affichés directement après chaque boss. Accusation sans verrou : un mauvais nom renvoie au dossier.
- Jour 6 : air hockey contre Valentin (5 buts gagnants, nouvelle physique, bruitages). Jour 8 : bulles d'indices, avec leurs œufs.
- Boss de Nora : 18 fiches. Métro : plus doux et plus fluide (Célestine aux cheveux longs et bruns). Edgar : le kebab devient un tacos, et il est plus dur.
- Musiques d'enquête originales à la place des chants de Noël. Sous chaque musique, une ligne dit à quoi elle sert.
- Nouvelle image du puzzle : le formulaire d'accusation du dossier n°24.
- Cohérence de toute l'histoire : plus de « cette nuit-là », modes, pubs, carte, générique (9 suspects, apparitions spéciales allégées).
- Photos de Nora, Eya, Erika, Fabien et Valérie, et visage de Sandrine.
- Grand nettoyage : suppression de l'ancienne version et nouveaux noms partout (appli de suivi, installation iOS/Android).
- Appli Android : charge toujours la dernière version, avec un écran de chargement au nouveau style.

### 23 novembre 2026
- **Refonte polar complète.** Nouvelle enquête « Dossier n°24 · Le bracelet aux cœurs roses » :
  - un dossier de vraies pièces (photos, SMS, tickets) ;
  - des auditions-boss et une accusation unique le 24 ;
  - des décors et personnages réalistes, sans plus rien de féerique.
- Prologue réécrit : Célestine raconte au commissariat, le lieutenant Pépin enquête. Écran d'accueil de Lyon sous la pluie, nouveau logo (le bracelet).
- Nouveaux boss : test de vue (Emma), tacos express (Edgar), fiches de révision (Nora), comptoir de pharmacie (Sandrine), métro Bellecour (Valentin).

### 21 novembre 2026
- Ancienne enquête « la Veillée du Grand Chocolat », remplacée depuis.
- Vraie appli de musique : aléatoire sans répétition, file d'attente, favoris, recherche, minuteur, notification. Sur Android, lecteur système (écran verrouillé, casque).

### 20 novembre 2026
- Adaptation complète des tablettes en portrait (plein écran, cases plus grandes).
- Jour 8 « Relie les points » au niveau adulte, puis renommé.
- Les boss se retentent gratuitement à l'infini. Les voix des dialogues ont leur propre canal audio. Générique avec les vrais rôles.
- Gags :
  - fausse mise à jour ;
  - chat ;
  - Pépin qui dort ;
  - lettre recommandée ;
  - commentateur ;
  - parodies de pubs ;
  - mode pitié ;
  - carte de détective ;
  - arrêt maladie ;
  - avis de recherche ;
  - photobomb.
- Fichier mystère obligatoire pour lancer le jeu. Nom de l'appli de l'époque : « Opération Chocolat ».

### 19 novembre 2026
- Menu démarrer :
  - CGU troll, avec le bouton « Je refuse » qui fuit ;
  - 3 emplacements de sauvegarde ;
  - options ;
  - difficulté : Facile, Experte, Célestine, chacune avec sa fin rigolote.
- Cinématiques façon film d'animation (décors en profondeur, personnages animés, sous-titres) et voix « charabia » façon Animal Crossing.
- Carnet d'enquête : plan de Lyon (vraie géographie, zoom), tableau en liège, notes. Bilan de fin d'aventure.
- Mode admin : tester chaque boss et débloquer l'accusation.

### 18 novembre 2026
- Première histoire globale et carnet d'enquête avec 9 suspects.
- Onglet Paramètres : luminosité, taille du texte, vibrations, langue FR/EN, et la blague du Braille.
- Boutique : bon « Valentin ne part pas en Écosse », avec faux paiement.
- Boss final en 4 parties, chacune avec sa musique.

### 17 novembre 2026
- 6 boss (jours 4, 8, 11, 15, 19, 22) qui gardent les 6 vidéos de l'album.
- Boss final contre Valentin (la machine secrète du 24), générique de fin, mode « jeu terminé » (menus dorés).
- Sauvegarde des parties en cours. Mise à jour forcée de l'appli quand une nouvelle version est en ligne.
- Appli Android du suivi (« Suivi Célestine ») et pages d'installation.

### 16 novembre 2026
- Nouvelle version du calendrier : points revus, bons, règles ⓘ, essais, puzzle, suivi en direct.
- Une chanson par mini-jeu (24 titres). Musiques importées sur l'appareil grâce au « fichier mystère » créé par Valentin.
- Coffre à souvenirs : musiques, album, pack de voix. Attaques et cadeaux à distance depuis le site de suivi.

### 14 novembre 2026
- Appli installable :
  - icônes et mode hors-ligne ;
  - écran d'installation et lien unique ;
  - raccourci iPad (profil web clip) ;
  - APK Android construit par GitHub Actions.

### 10 → 13 novembre 2026
- Création du calendrier 2026 (dossier `2026/`) avec ses 24 mini-jeux et leurs indices 💡 personnalisés.
- Gros travail sur « Sauve Célestine » (niveaux, hotte, lave), la tour de cadeaux, les flèches en fuite, le quiz et Colony Flow (qui a remplacé Wordle au jour 2).
- Ajout de Candy Noël, des succès, des missions, des coffres, de l'album, des records et du transfert de progression.

### Novembre 2025
- Premier calendrier (2025), le fichier `index.html` à la racine. Gardé tel quel.
