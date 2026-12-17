/* ---------- Événements spéciaux (se lancent tout seuls à leur date, heure de Paris) ----------
   Validés par Valentin. Chaque événement : une annonce une fois (S.evVu), puis son effet.
   Pour essayer : menu triche (mode admin) → « 🎉 Événements spéciaux » (petit calendrier, gardé sur l'appareil dans
   avent_evt), ou dans la version de test &evt=<id> dans l'adresse (ex. 2026/?test&evt=neige).
   neige    ven. 11 : tempête de neige : mini-jeu « Déneige la voiture de Pépin » (js/evenements-neige.js, S.evNg)
   casino   dim. 13 : Happy Hour, casino ouvert en avant-première, gains doublés jusqu'à 100 ⭐ de bonus
   de       mar. 15 : le dé du destin à 20 faces (10 bonus, 10 malus : EVDE) : un lancer gratuit ce jour-là, puis autant de
            un lancer par jour à acheter à la boutique (EVDEPX) ; une face tombée est barrée (S.evDeFaits), après 20 le dé est fini
   marche   mer. 16 → ven. 18 (72 h, n: 3) : Marché de Noël dans la boutique (5 décos-souvenirs dans SHOP, marche: 1 : Tenerife, la plante, les chaussettes, la pizza des 1 an, Paris avec Mario)
   vacances jeu. 17 : Valentin en vacances, la boutique tenue par le brigadier Gérald (prix farfelus)
   bebe     lun. 21 : mode bébé : scène « Imprévu au commissariat » (STORY.bebe, le fils de Pépin remplace son papa),
            puis tout le calendrier parle comme un bébé (js/langue.js)
   cadeau   ven. 18 : le cadeau de Noël de Valentin arrive dans la boutique (bon EVCADEAU, 400 ⭐, reste ensuite)
   panne    mar. 22, 21 h → minuit : panne de courant : escape game dans le bureau de Pépin avec un monstre
            (js/evenements-panne.js, S.evPanne)
   reveillon jeu. 24 : le réveillon, le calendrier met sa tenue de fête (bonnets, pull de Pépin, gui, grelots, minuit…) :
            tout est dans js/evenements-noel.js */
const EVTS = {
  neige: { j: 20261211 },
  casino: { j: 20261213 },
  marche: { j: 20261216, n: 3 },
  vacances: { j: 20261217 },
  cadeau: { j: 20261218 },
  de: { j: 20261215 },
  bebe: { j: 20261221 },
  panne: { j: 20261222, h: [21, 24] },
  reveillon: { j: 20261224 }
};
const EVF = (() => {
  try {
    return (VERSION_TEST && new URLSearchParams(location.search).get('evt')) || localStorage.getItem('avent_evt') || null;
  } catch (_) {
    return null;
  }
})();
const evHeure = () => +new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', hour: 'numeric', hourCycle: 'h23' }).format(new Date());
function evt(id) {
  if (EVF) return EVF == id;
  const E = EVTS[id];
  if (!E || solDate() < E.j || solDate() >= E.j + (E.n || 1)) return false; // n : nombre de jours (1 par défaut)
  return !E.h || (evHeure() >= E.h[0] && evHeure() < E.h[1]);
}
const evJour = () => today().join('-');
// la clé d'une annonce : un événement de plusieurs jours n'est annoncé qu'une fois
const evCle = k => k + (EVTS[k] && EVTS[k].n ? EVTS[k].j : evJour());
// couleurs de chaque événement (dégradé de l'en-tête des fenêtres et des bandeaux)
const EVTH = {
  neige: ['#0d3b66', '#5fb6e6', '#e8f6ff'],
  casino: ['#3a1260', '#c27a1e', '#ffe3a3'],
  cadeau: ['#7a1022', '#d4a24a', '#fff3d6'],
  vacances: ['#0b4f7c', '#2bb5d6', '#fff1c2'],
  marche: ['#123d2e', '#a3182c', '#ffe3a3'],
  de: ['#1d1450', '#4a7dff', '#e3e9ff'],
  piege: ['#4a0a16', '#d1364a', '#ffd9de'],
  panne: ['#0b0b12', '#3a3550', '#ffe9a0']
};
const evTh = k => `--ea:${EVTH[k][0]};--eb:${EVTH[k][1]};--ec:${EVTH[k][2]}`;
// une fenêtre d'événement : en-tête en dégradé avec un grand pictogramme, petit bandeau « événement spécial », titre, texte, boutons
const evCarte = (k, ic, t, x, bt, kick) =>
  `<div class="evc" style="${evTh(k)}"><div class="evc-hd"><span class="evc-k">${kick || 'Événement spécial · aujourd’hui seulement'}</span><i class="evc-st s1">✦</i><i class="evc-st s2">✦</i><i class="evc-st s3">✦</i><span class="evc-ic">${ic}</span></div><div class="evc-bd"><h2 class="evc-t">${t}</h2><div class="evc-x">${x}</div><div class="evc-bt">${bt}</div></div></div>`;
// un bandeau en haut d'un écran (boutique, casino)
const evBandeau = (k, ic, t, x, plus) =>
  `<div class="evban" style="${evTh(k)}"><span class="evban-ic">${ic}</span><div class="evban-tx"><b>${t}</b><small>${x}</small></div>${plus || ''}</div>`;
const evLibre = () =>
  !(
    document.getElementById('storyo') ||
    $('#pop').innerHTML ||
    document.getElementById('smo') ||
    document.getElementById('vbo') ||
    document.querySelector('.mysl,#v3z,#evng,#evp2,#guir') ||
    document.body.classList.contains('playing')
  );

/* ----- annonces (une fois par événement) ----- */
const EVIC = { neige: '❄️', casino: '🍸', vacances: '📧', marche: '🎄', panne: '⚡', cadeau: '🎁' };
const EVANN = {
  cadeau: [
    'Un colis est arrivé au commissariat !',
    'Le facteur a déposé un gros paquet au nom de <b>Célestine</b>, avec un nœud rouge et une étiquette : « Ne pas ouvrir avant Noël. Signé : V. ♥ »<br>Il est maintenant dans la boutique : <b>ton cadeau de Noël</b>, à échanger contre 400 ⭐.',
    '🎁 Aller le voir',
    'shop'
  ],
  neige: [
    'Tempête de neige !',
    'Cette nuit, il est tombé 40 cm de neige sur Lyon… et <b>Pépin est coincé dans sa voiture</b> ! Balai, pelle, grattoir, dégivrant : à toi de le libérer.<br>Il paraît que des choses se cachent sous la neige… 🎁',
    '❄️ Aller libérer Pépin',
    '!evNeigeJeu'
  ],
  casino: [
    'Happy Hour au casino',
    'Aujourd’hui seulement, le casino ouvre en avant-première : <b>tes gains sont doublés</b> à la roulette, à la machine à sous et à la roue de la chance, jusqu’à <b>100 ⭐ de bonus</b> sur la journée. 🎰',
    '🎰 J’y vais !',
    'casino'
  ],
  vacances: [
    'Réponse automatique',
    '<div class="evmail"><div class="evmail-h"><b>De :</b> Valentin<br><b>Objet :</b> Absent du bureau 🏖️</div>Bonjour,<br><br>Valentin est actuellement <b>absent</b> (vacances bien méritées) et reviendra demain.<br>Pour toute urgence, la boutique est tenue par le <b>brigadier Gérald</b>.<br><br><i>Attention : il ne connaît pas les prix.</i><br><br>Cordialement,<br>le répondeur</div>',
    '🛍️ Voir la boutique de Gérald',
    'shop'
  ],
  panne: [
    'Panne de courant !',
    'Tout le commissariat vient de plonger dans le noir. <b>Pépin est coincé dans l’ascenseur</b> et te guide au talkie-walkie.<br>Prends la lampe torche, trouve comment rallumer le courant… et méfie-toi de ce qui bouge dans le noir. 👀',
    '🔦 Prendre la lampe',
    '!evPanneJeu'
  ],
  marche: [
    'Le Marché de Noël est arrivé !',
    'Pendant <b>3 jours</b> (jusqu’au vendredi 18 au soir), un chalet s’installe dans la boutique avec <b>5 décorations-souvenirs</b> : Tenerife, la plante de notre premier message, nos chaussettes brodées, notre pizza des 1 an et Paris avec « Mario ». Elles transforment ton calendrier, et tu peux toutes les mettre en même temps.<br>Achetées, elles restent à toi. Samedi, le chalet repart…',
    '🛍️ Aller au marché',
    'shop'
  ]
};
let evAttend = 0;
function evAnnonces() {
  if (evAttend) return;
  const id = Object.keys(EVANN).find(k => evt(k) && !(S.evVu || []).includes(evCle(k)));
  if (!id) return;
  evAttend = 1;
  let n = 0;
  const essai = () => {
    if (!evt(id)) return (evAttend = 0);
    const ou = EVANN[id][3];
    if (!evLibre() || (ou && ou[0] != '!' && view == ou)) return ++n < 200 ? setTimeout(essai, 3000) : (evAttend = 0);
    S.evVu = [...(S.evVu || []), evCle(id)];
    save();
    evAttend = 0;
    const [t, x, b] = EVANN[id];
    popup(
      evCarte(
        id,
        EVIC[id],
        t,
        id == 'vacances' ? x : `<p>${x}</p>`,
        `<button onclick="${!ou ? 'closePop()' : ou[0] == '!' ? ou.slice(1) + '()' : `go('${ou}')`}">${b}</button>${ou ? '<button class="alt" onclick="closePop()">Plus tard</button>' : ''}`,
        id == 'cadeau' ? 'Événement spécial · une livraison pour toi' : id == 'marche' ? 'Événement spécial · pendant 3 jours' : ''
      )
    );
    try {
      SFX('perfect');
    } catch (_) {}
    slog('🎉', 'Événement spécial : ' + EVIC[id] + ' ' + t);
  };
  setTimeout(essai, 4500);
}

/* ----- ❄️ tempête de neige : flocons sur le calendrier (le mini-jeu est dans js/evenements-neige.js) ----- */
function evFlocons() {
  let f = document.getElementById('evflk');
  if (!evt('neige')) return f && f.remove();
  if (f) return;
  f = document.createElement('div');
  f.id = 'evflk';
  f.setAttribute('aria-hidden', 'true');
  f.innerHTML = Array.from(
    { length: 46 },
    (_, i) =>
      `<i style="left:${(i * 37) % 100}%;font-size:${0.5 + ((i * 7) % 10) / 9}rem;animation-duration:${4 + ((i * 13) % 9)}s;animation-delay:${-((i * 17) % 11)}s;opacity:${0.5 + ((i * 3) % 5) / 10}">❄</i>`
  ).join('');
  document.body.appendChild(f);
}
/* ----- 🎁 le cadeau de Noël de Valentin : un bon de la boutique (400 ⭐), en vente à partir du vendredi 18 (annonce ce jour-là) ----- */
const EVCADEAU = { id: 'cadeau', ic: '🎁', n: 'Ton cadeau de Noël (de la part de Valentin)', p: 400 };
const evCadeauDispo = () => (EVF ? EVF == 'cadeau' : solDate() >= EVTS.cadeau.j);
/* ----- 🍸 casino : Happy Hour, gains doublés mais bonus plafonné à EVCASMAX ⭐ pour la journée
   (sinon, en misant tout sur rouge/noir avec gains ×2, on gagnerait à coup sûr : ça casserait l'économie du jeu).
   evCasinoBonus(g) = le bonus à ajouter à un gain g (le double, dans la limite de ce qui reste), compté dans S.evCas. ----- */
const EVCASMAX = 100;
function evCasinoReste() {
  if (!evt('casino')) return 0;
  if (!S.evCas || S.evCas.j != evJour()) S.evCas = { j: evJour(), b: 0 };
  return Math.max(0, EVCASMAX - S.evCas.b);
}
function evCasinoBonus(g) {
  const x = Math.min(Math.max(0, g), evCasinoReste());
  if (x > 0) {
    S.evCas.b += x;
    save();
  }
  return x;
}
const evCasinoBan = () =>
  evt('casino')
    ? evBandeau(
        'casino',
        '🍸',
        evCasinoReste() ? `Happy Hour · gains doublés · encore ${evCasinoReste()} ⭐ de bonus` : 'Happy Hour · bonus épuisé 🍸',
        `Aujourd’hui seulement : tes gains sont doublés à la roulette, à la machine à sous et à la roue de la chance, jusqu’à ${EVCASMAX} ⭐ de bonus en tout`
      )
    : '';

/* ----- 🏖️ Valentin en vacances : le brigadier Gérald tient la boutique ----- */
const EVGER = [
  [0.5, 'Gérald a fait -50 % sans faire exprès'],
  [1, 'Gérald n’a pas trouvé l’étiquette, il laisse le prix'],
  [2, 'Gérald a mis le prix en francs'],
  [0.1, 'Gérald a oublié un zéro (chut 🤫)'],
  [10, 'Gérald a ajouté un zéro'],
  [0.75, 'Gérald a négocié avec lui-même'],
  [1.5, '« C’est la TVA » (Gérald)'],
  [0.9, 'Gérald a arrondi « à peu près »']
];
// l'étiquette de Gérald de chaque bon, choisie par Valentin (numéro dans EVGER), toujours la même, jamais au hasard :
// massage 150 → 15, vaisselle et resto -50 % (les 3 bonnes affaires), goûter -25 %, repas -10 %, Lego inchangé,
// série ×2, ciné et escape game +50 %, Écosse ×10 ; un bon absent de la liste garde son prix
const EVGERFIX = { massage: 3, vaisselle: 0, resto: 0, gouter: 5, repas: 7, lego: 1, serie: 2, cine: 6, escape: 6, ecosse: 4 };
function evGerald(x) {
  const [m, t] = EVGER[EVGERFIX[x.id] != null ? EVGERFIX[x.id] : 1];
  return { p: Math.max(1, Math.round(x.p * m)), note: t };
}
const evBoutiqueBan = () =>
  (evt('vacances')
    ? evBandeau(
        'vacances',
        '🏖️',
        'Valentin est en vacances',
        'Aujourd’hui, la boutique est tenue par le brigadier Gérald. Il ne connaît pas les prix.'
      )
    : '') +
  (evDePrix() < 1
    ? evBandeau('de', '🎲', 'Dé du destin : -30 % sur les bons', 'Jusqu’à ton prochain achat' + evDeSuite())
    : evDePrix() > 1
      ? evBandeau('piege', '🎲', 'Dé du destin : prix +30 %', 'Jusqu’à ton prochain achat… courage' + evDeSuite())
      : evInverse()
        ? evBandeau(
            'piege',
            '🔄',
            'Dé du destin : boutique inversée',
            'Ton prochain bon, c’est toi qui le dois à Valentin 😈' + evDeSuite()
          )
        : '');
// ce qui attend son tour dans la file de la boutique
const evDeSuite = () => {
  const F = evDeFile().slice(1);
  return F.length
    ? ' · ensuite : ' + F.map(id => ({ moins30: '-30 %', plus30: '+30 %', inverse: 'boutique inversée' })[id]).join(', puis ')
    : '';
};

/* ----- 🎲 le dé du destin : un dé à 20 faces, 10 bonus et 10 malus, tous affichés avant le lancer
   Un seul lancer par jour (S.evDe = le dernier lancer { k: jour, id, t }, evDeAuj()) : gratuit le jour du dé (S.evDeGr = jour où
   il a été pris), ensuite il s'achète à la boutique (EVDEPX ⭐ : evDeShop()), gardé dans S.evDeJeton tant qu'il n'est pas lancé.
   Une face tombée est barrée et ne peut plus tomber (S.evDeFaits) ; quand les 20 sont tombées, le dé est fini.
   Les effets :
   - ceux de la journée (EVDEJOUR : ×3, ÷2, kazoo, Valentin, pickpocket, turbo) valent pour le jour du lancer :
     S.evDeJ = { k: jour, ids, t: { face: heure }, pk: heures des attaques, pkd } ;
   - ceux de la boutique « jusqu'à ton prochain achat » (EVDEBOUT : -30 %, +30 %, inversée) ne vont pas ensemble : ils se
     suivent dans S.evDeFile, le premier est en cours, le suivant commence après l'achat d'un bon (evDeAchat()) ;
   - le reste est tout de suite ou reste ensuite : S.deGain (packs), S.roueBonus, S.evCad, S.evPieds, S.evDeBon (bon offert à
     choisir), S.evDeRet (retour à l'envoyeur en attente d'un bon), les bons (« J'ai raison », bons inversés). ----- */
const EVDE = [
  ['picross', 1, '🧩', 'Pack Picross', '10 nouveaux niveaux bonus dans la case du 10 (pour le plaisir)'],
  ['colony', 1, '🐜', 'Pack Colony Flow', '10 nouveaux niveaux de fourmis dans la case du 2 (pour le plaisir)'],
  ['moins30', 1, '🛍️', 'La boutique à -30 %', 'jusqu’à ton prochain achat'],
  ['bon', 1, '🎟️', 'Un bon gratuit', 'choisis n’importe quel bon de la boutique, offert'],
  ['x3', 1, '⭐', 'Points ×3', 'toute la journée'],
  ['jackpot', 1, '💰', 'Le jackpot', '+100 ⭐ tout de suite'],
  ['gemmes', 1, '💎', 'La valise de gemmes', '+10 💎'],
  ['turbo', 1, '🔧', 'Le labo en turbo', 'tout ce qui tourne est fini, et les réparations sont gratuites aujourd’hui'],
  ['roue', 1, '🎡', '5 tours de roue gratuits', 'à la roue de la chance, quand tu veux'],
  ['raison', 1, '🏆', 'Le bon « J’ai raison »', 'tu gagnes automatiquement notre prochaine dispute'],
  ['plus30', 0, '💸', 'La boutique à +30 %', 'jusqu’à ton prochain achat'],
  ['amende', 0, '🧾', 'L’amende de Pépin', '-50 ⭐ pour excès de beauté sur la voie publique'],
  ['inverse', 0, '🔄', 'La boutique inversée', 'jusqu’à ton prochain achat, c’est toi qui dois le bon à Valentin'],
  ['cadenas', 0, '🔐', 'La boutique cadenassée', 'le code est caché dans l’appli : à toi de le trouver'],
  ['pickpocket', 0, '🦹', 'Le pickpocket enragé', 'il t’attaque 3 fois aujourd’hui'],
  ['moitie', 0, '✂️', 'Les étoiles coupées en deux', 'tout ce que tu gagnes aujourd’hui est divisé par 2'],
  ['pieds', 0, '🦶', 'Les pieds', 'Valentin doit te sucer les pieds'],
  ['kazoo', 0, '🎺', 'Le kazoo', 'la musique du calendrier au kazoo toute la journée'],
  ['valentin', 0, '🤡', 'Valentin prend le contrôle', 'son thème pendant 1 heure'],
  ['retour', 0, '📦', 'Retour à l’envoyeur', 'ton dernier bon repart à la boutique, remboursé à moitié']
];
const EVDEPX = 30; // prix d'un lancer à la boutique
const EVDEJOUR = ['x3', 'moitie', 'kazoo', 'valentin', 'pickpocket', 'turbo'];
const EVDEBOUT = ['moins30', 'plus30', 'inverse'];
const evDeFaits = () => S.evDeFaits || [];
const evDeReste = () => EVDE.filter(x => !evDeFaits().includes(x[0]));
const evDeOuvert = () => EVF == 'de' || solDate() >= EVTS.de.j; // le dé existe à partir de son jour
const evDeGratuit = () => evt('de') && S.evDeGr != evJour();
const evDeAuj = () => !!(S.evDe && S.evDe.k == evJour()); // déjà lancé aujourd'hui
// peut-elle lancer maintenant ? (pas encore lancé aujourd'hui, il reste des faces, et c'est le lancer gratuit ou un lancer acheté)
const evDePeut = () => !evDeAuj() && evDeReste().length > 0 && (evDeGratuit() || (S.evDeJeton || 0) > 0);
const evDeJ = () => (S.evDeJ && S.evDeJ.k == evJour() ? S.evDeJ : null);
const evDeA = id => !!(evDeJ() && evDeJ().ids.includes(id));
const evDeFile = () => S.evDeFile || [];
const evDeTete = () => evDeFile()[0] || '';
// tout ce qui est en cours (pour le menu triche)
const evDeEnCours = () => [...((evDeJ() || {}).ids || []), ...evDeFile()];
const evMult = () => (evDeA('x3') ? 3 : 1) * (evDeA('moitie') ? 0.5 : 1);
const evDePrix = () => (evDeTete() == 'moins30' ? 0.7 : evDeTete() == 'plus30' ? 1.3 : 1);
const evInverse = () => evDeTete() == 'inverse';
const evTurbo = () => evDeA('turbo');
const evKazoo = () => evDeA('kazoo');
const evValOn = () => evDeA('valentin') && Date.now() - evDeJ().t.valentin < 3600e3;
// un bon vient d'être acheté (buyOk() de js/boutique.js) : l'effet de la boutique en cours s'arrête, le suivant commence
function evDeAchat() {
  if (S.evDeRet) evRetour();
  if (!evDeFile().length) return;
  S.evDeFile = evDeFile().slice(1);
  const n = evDeTete();
  if (!n) return;
  const [, bon, ic, t, x] = EVDE.find(e => e[0] == n);
  slog('🎲', `Dé du destin : au tour de ${ic} ${t}`);
  setTimeout(
    () =>
      popup(
        evCarte(
          bon ? 'de' : 'piege',
          ic,
          `Au tour de : ${t}`,
          `<p>L’effet du dé qui attendait son tour commence maintenant : <b>${x}</b>.</p>`,
          `<button onclick="closePop()">${bon ? 'Youpi 🎉' : 'Pfff… 😤'}</button>`,
          'Dé du destin · effet suivant'
        )
      ),
    900
  );
}
const evCadOn = () => !!(S.evCad && S.evCad.code && !S.evCad.ok);
const evPiedsOn = () => !!(S.evPieds && !S.evPieds.ok);
// une ligne de la liste ; une face déjà tombée est barrée
const evDeLigne = ([id, b, ic, t, x]) =>
  `<div class="evdl ${b ? 'eok' : 'pg'}${evDeFaits().includes(id) ? ' barre' : ''}" data-id="${id}"><span>${ic}</span><div><b>${t}</b><small>${x}</small></div></div>`;
// la carte du dé (le jour du dé pour le lancer gratuit, ou après l'achat d'un lancer à la boutique)
function evDeCarte() {
  const n = evDeReste().length,
    gr = evDeGratuit();
  popup(
    evCarte(
      'de',
      '🎲',
      'Le dé du destin',
      `<p>${gr ? 'Aujourd’hui, c’est le dé qui décide de ta journée. ' : ''}Il a <b>20 faces</b> : 10 porte-bonheur… et 10 pièges. Une face déjà tombée est barrée : elle ne peut plus tomber. Si un effet de la boutique est déjà en cours, le nouveau attend son tour.</p><div class="evd20" id="evde"><b>${n}</b></div><div class="evdls"><h4 class="eok">🍀 Porte-bonheur</h4>${EVDE.filter(
        x => x[1]
      )
        .map(evDeLigne)
        .join('')}<h4 class="pg">💀 Pièges</h4>${EVDE.filter(x => !x[1])
        .map(evDeLigne)
        .join(
          ''
        )}</div><p id="evdet" class="muted">${n < 20 ? `Il reste <b>${n} face${n > 1 ? 's' : ''}</b> sur 20. ` : ''}${gr ? `Ce lancer est offert. Ensuite, un lancer par jour s’achète à la boutique (${EVDEPX} ⭐).` : 'Un lancer par jour.'}${S.evTrefle ? ' <b>🍀 Trèfle : ce lancer tombera sur un porte-bonheur !</b>' : ''}</p>`,
      '<button id="evdeb" onclick="evDeLance()">🎲 Lancer le dé</button>',
      gr ? '' : 'Lancer en réserve'
    )
  );
}
function evDeOffre() {
  if (!evDeGratuit() || !evDePeut() || window.__evDe) return;
  window.__evDe = 1;
  let n = 0;
  const essai = () => {
    if (!evDeGratuit() || !evDePeut()) return (window.__evDe = 0);
    if (!evLibre()) return ++n < 200 ? setTimeout(essai, 3000) : (window.__evDe = 0);
    window.__evDe = 0;
    evDeCarte();
  };
  setTimeout(essai, 4500);
}
// 🛍️ la ligne du dé dans la boutique (à partir du jour du dé)
function evDeShopItem() {
  if (!evDeOuvert()) return '';
  const n = evDeReste().length,
    j = S.evDeJeton || 0;
  const [sous, bt] = !n
    ? ['Le dé est fini : ses 20 faces sont toutes tombées.', '<button class="alt sm" disabled>Fini</button>']
    : evDeAuj()
      ? ['Déjà lancé aujourd’hui. Un lancer par jour : reviens demain.', '<button class="alt sm" disabled>Demain</button>']
      : evDeGratuit() || j
        ? [
            `Ton lancer ${evDeGratuit() ? 'gratuit' : 'en réserve'} t’attend. Il reste ${n} face${n > 1 ? 's' : ''} sur 20.`,
            '<button class="sm" onclick="evDeCarte()">🎲 Lancer</button>'
          ]
        : [
            `Un lancer : porte-bonheur… ou piège. Les faces déjà tombées sont barrées : il en reste ${n} sur 20.`,
            `<button class="sm" ${S.pts < EVDEPX ? 'disabled' : ''} onclick="evDeShop()">${EVDEPX} ⭐</button>`
          ];
  const bon = S.evDeBon
    ? `<div class="item"><div class="ic">🎟️</div><div class="tx"><b>Ton bon offert par le dé</b><small>Choisis n’importe quel bon, il est gratuit.</small></div><button class="sm" onclick="evBonChoix()">Choisir</button></div>`
    : '';
  return `<h2>🎲 Le dé du destin</h2><div class="shop"><div class="item"><div class="ic">🎲</div><div class="tx"><b>Un lancer du dé du destin</b><small>${sous}</small></div>${bt}</div>${bon}</div>`;
}
function evDeShop() {
  if (!evDeOuvert() || evDeAuj() || S.evDeJeton || !evDeReste().length || S.pts < EVDEPX) return;
  popup(
    `<h2>🎲 Un lancer du dé</h2><p>Échanger <b>${EVDEPX} ⭐</b> contre un lancer ?</p><p class="muted">Attention : il reste ${evDeReste().filter(x => !x[1]).length} piège${evDeReste().filter(x => !x[1]).length > 1 ? 's' : ''} et ${evDeReste().filter(x => x[1]).length} porte-bonheur dans le dé.</p><button onclick="evDeShopOk()">Oui, je tente ma chance</button><button class="alt" onclick="closePop()">Annuler</button>`
  );
}
function evDeShopOk() {
  if (!evDeOuvert() || evDeAuj() || S.evDeJeton || !evDeReste().length || S.pts < EVDEPX) return closePop();
  S.pts -= EVDEPX;
  S.evDeJeton = (S.evDeJeton || 0) + 1;
  save();
  slog('🛍️', `Achète 🎲 un lancer du dé du destin (${EVDEPX} ⭐)`);
  hdr();
  evDeCarte();
}
function evDeLance() {
  if (!evDePeut()) return;
  // 🍀 trèfle de la roue améliorée (js/roue-casino.js) : ce lancer tombe sur un porte-bonheur, s'il en reste
  const tr = S.evTrefle && evDeReste().some(e => e[1]),
    R = tr ? evDeReste().filter(e => e[1]) : evDeReste(),
    [id, bon, ic, t, x] = R[Math.floor(Math.random() * R.length)],
    f = EVDE.findIndex(e => e[0] == id);
  if (tr) S.evTrefle = 0;
  if (evDeGratuit()) S.evDeGr = evJour();
  else S.evDeJeton = Math.max(0, (S.evDeJeton || 0) - 1);
  S.evDeFaits = [...evDeFaits(), id];
  S.evDe = { k: evJour(), id, t: Date.now() };
  save();
  const b = document.getElementById('evdeb');
  if (b) b.disabled = true;
  const de = document.getElementById('evde'),
    L = [...document.querySelectorAll('.evdl')],
    LR = L.filter(e => !e.classList.contains('barre') && (!tr || e.classList.contains('eok')));
  if (de) de.classList.add('roule');
  // le dé roule : la lumière saute d'une ligne à l'autre de plus en plus lentement, puis s'arrête sur la face tirée
  let d = 60,
    pas = 0;
  const N = 26 + Math.floor(Math.random() * 6);
  const saute = () => {
    // la lumière ne passe que sur les faces encore possibles
    const k = pas < N ? LR[Math.floor(Math.random() * LR.length)] : L.find(e => e.dataset.id == id);
    L.forEach(e => e.classList.toggle('lum', e == k));
    if (de) de.innerHTML = `<b>${pas < N ? 1 + Math.floor(Math.random() * 20) : f + 1}</b>`;
    try {
      SFX('tap');
    } catch (_) {}
    if (pas++ < N) return setTimeout(saute, (d *= 1.075));
    setTimeout(fin, 350);
  };
  // les lignes sont dans l'ordre de EVDE (les 10 bonus puis les 10 malus)
  const fin = () => {
    if (de) {
      de.classList.remove('roule');
      de.classList.add(bon ? 'eok' : 'piege');
    }
    L.forEach(e => (e.classList.remove('lum'), e.classList.toggle('sel', e.dataset.id == id)));
    const s = L.find(e => e.dataset.id == id);
    if (s) s.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const p = document.getElementById('evdet');
    if (p)
      p.outerHTML = `<div class="evres ${bon ? 'eok' : 'piege'}"><span class="evres-ic">${ic}</span><div><small>${bon ? 'Porte-bonheur' : 'Piège'}</small><b>${t}</b><em>${x}</em></div></div><p class="muted">${evDeReste().length ? `Cette face est maintenant barrée. Il en reste ${evDeReste().length} dans le dé.` : 'C’était la dernière face : le dé est fini.'}</p>`;
    // un effet de la boutique alors qu'un autre est en cours : il attend son tour (on le dit joliment)
    const att = EVDEBOUT.includes(id) ? evDeFile().length : 0;
    const suite = evDeApplique(id);
    if (att) {
      const R = document.querySelector('#pop .evres');
      if (R)
        R.insertAdjacentHTML(
          'afterend',
          `<div class="evfile"><span>⏳</span><div><b>C’est bien noté !</b><small>La boutique ne peut pas changer deux fois en même temps. En ce moment : <b>${EVDE.find(e => e[0] == evDeTete())[3]}</b>. « ${t} » commencera après ${att == 1 ? 'ton prochain achat' : `tes ${att} prochains achats`}.</small></div></div>`
        );
    }
    if (b) b.outerHTML = suite || `<button onclick="closePop()">${bon ? 'Youpi 🎉' : 'Pfff… 😤'}</button>`;
    if (bon) confetti();
    try {
      SFX(bon ? 'win' : 'bad');
    } catch (_) {}
    slog('🎲', `Dé du destin : ${ic} ${t} (${x}) · ${evDeReste().length} face(s) restante(s)`);
    evRender();
  };
  saute();
}
// l'effet de la face tirée ; peut renvoyer le bouton du bas de la carte
function evDeApplique(id) {
  const t = Date.now();
  if (EVDEBOUT.includes(id)) S.evDeFile = [...evDeFile(), id];
  if (EVDEJOUR.includes(id)) {
    if (!evDeJ()) S.evDeJ = { k: evJour(), ids: [], t: {} };
    if (!S.evDeJ.ids.includes(id)) S.evDeJ.ids.push(id);
    S.evDeJ.t[id] = t;
  }
  if (id == 'bon') S.evDeBon = 1;
  if (id == 'picross' || id == 'colony') (S.deGain = S.deGain || {})[id] = t;
  if (id == 'jackpot') award(100, 'jackpot du dé 💰');
  if (id == 'gemmes') S.gem = (S.gem || 0) + 10;
  if (id == 'roue') S.roueBonus = (S.roueBonus || 0) + 5;
  if (id == 'turbo')
    for (const k in S.lab || {}) {
      const m = S.lab[k];
      if (m.rep > t) m.rep = t;
      if (m.job && m.job.end > t) m.job.end = t;
    }
  if (id == 'raison')
    S.bons.push({
      id: 'jairaison',
      ic: '🏆',
      n: 'Bon « J’ai raison » : tu gagnes automatiquement notre prochaine dispute',
      used: false,
      at: t
    });
  if (id == 'amende') S.pts = Math.max(0, S.pts - 50);
  if (id == 'cadenas') S.evCad = { code: String(1000 + Math.floor(Math.random() * 9000)), ok: 0, t };
  if (id == 'pieds') S.evPieds = { t, ok: 0 };
  if (id == 'pickpocket') {
    // 3 attaques réparties dans le reste de la journée (au plus tard vers 23 h)
    const fin = new Date().setHours(23, 0, 0, 0),
      reste = Math.max(30 * 60e3, fin - t);
    S.evDeJ.pk = [0.08, 0.45, 0.85].map(r => t + reste * (r + Math.random() * 0.1));
    S.evDeJ.pkd = 0;
  }
  if (id == 'retour' && !evRetour()) S.evDeRet = 1;
  save();
  hdr();
  if (id == 'kazoo')
    try {
      MUS.stop();
      bgm();
    } catch (_) {}
  if (id == 'bon') return '<button onclick="evBonChoix()">🎟️ Choisir mon bon</button>';
  if (id == 'picross')
    return `<button onclick="closePop();go('day',10)">🧩 Voir les niveaux</button><button class="alt" onclick="closePop()">Plus tard</button>`;
  if (id == 'colony')
    return `<button onclick="closePop();go('day',2)">🐜 Voir les niveaux</button><button class="alt" onclick="closePop()">Plus tard</button>`;
  return '';
}
// 🎟️ le bon gratuit : n'importe quel bon de la boutique (sauf le cadeau de Noël), une seule fois
const evBonsOffrables = () => CONTENU.bons;
function evBonChoix() {
  if (!S.evDeBon) return closePop();
  popup(
    `<h2>🎟️ Choisis ton bon offert</h2><div class="evbons">${evBonsOffrables()
      .map(x => `<button onclick="evBonPris('${x.id}')"><span>${x.ic}</span>${esc(x.n)}</button>`)
      .join('')}</div><button class="alt" onclick="closePop()">Plus tard</button>`
  );
}
function evBonPris(k) {
  const x = CONTENU.bons.find(s => s.id == k);
  if (!x || !S.evDeBon) return closePop();
  S.evDeBon = 0;
  S.bons.push({ id: k, ic: x.ic, n: x.n, used: false, at: Date.now(), offert: true });
  save();
  closePop();
  confetti();
  toast('Bon offert ajouté dans tes Trésors 💌');
  slog('🎟️', `Dé du destin : bon offert « ${x.n} »`);
  render();
}
// 📦 retour à l'envoyeur : le dernier bon pas encore utilisé repart, remboursé à moitié (faux si elle n'en a pas)
function evRetour() {
  let i = -1;
  for (let j = S.bons.length - 1; j >= 0; j--) {
    const b = S.bons[j];
    if (!b.used && CONTENU.bons.some(x => x.id == b.id)) {
      i = j;
      break;
    }
  }
  if (i < 0) return false;
  const b = S.bons.splice(i, 1)[0],
    x = CONTENU.bons.find(s => s.id == b.id),
    r = b.offert ? 0 : Math.round(x.p / 2);
  S.pts += r;
  S.evDeRet = 0;
  save();
  setTimeout(() => toast(`📦 « ${b.n} » repart à la boutique${r ? ` · +${r} ⭐ remboursées` : ''}`), 600);
  slog('📦', `Dé du destin : bon « ${b.n} » renvoyé à la boutique (+${r} ⭐)`);
  return true;
}
// 🔐 la boutique cadenassée : 4 chiffres, un caché dans chaque onglet (avec 1 à 4 petits points sous le chiffre pour l'ordre)
const EVCADV = ['cal', 'lab', 'book', 'me'];
function evCadChiffre() {
  document.querySelectorAll('.evcad-d').forEach(e => e.remove());
  if (!evCadOn()) return;
  const i = EVCADV.indexOf(view);
  if (i < 0) return;
  const a = document.getElementById('app');
  if (!a) return;
  let h = 7;
  for (const c of S.evCad.code + i) h = (h * 31 + c.charCodeAt(0)) % 9973;
  const e = document.createElement('i');
  e.className = 'evcad-d';
  e.style.left = 6 + (h % 84) + '%';
  e.style.top = 30 + ((h * 7) % 62) + '%';
  e.innerHTML = `${S.evCad.code[i]}<small>${'•'.repeat(i + 1)}</small>`;
  e.onclick = () => e.classList.add('vu');
  if (getComputedStyle(a).position == 'static') a.style.position = 'relative';
  a.appendChild(e);
}
const evCadEcran = () =>
  `<h1>Boutique</h1><div class="panel center evcad"><div class="evcad-cad">🔐</div><h3>Fermé par le brigadier Gérald</h3><p>« J’ai mis un cadenas, par sécurité. Le code ? Je l’ai noté quelque part dans l’appli… en tout petit. Un chiffre par endroit. »</p><div class="evcad-in">${[
    0, 1, 2, 3
  ]
    .map(
      i =>
        `<input inputmode="numeric" maxlength="1" id="evc${i}" oninput="this.value=this.value.replace(/\\D/g,'');if(this.value&&this.nextElementSibling)this.nextElementSibling.focus()">`
    )
    .join('')}</div><button onclick="evCadEssai()">🔓 Ouvrir</button></div>`;
function evCadEssai() {
  const v = [0, 1, 2, 3].map(i => (document.getElementById('evc' + i) || {}).value || '').join('');
  if (v.length < 4) return;
  if (v != S.evCad.code) {
    const c = document.querySelector('.evcad');
    if (c) {
      c.classList.remove('non');
      void c.offsetWidth;
      c.classList.add('non');
    }
    try {
      SFX('bad');
    } catch (_) {}
    return;
  }
  S.evCad.ok = Date.now();
  save();
  confetti();
  try {
    SFX('win');
  } catch (_) {}
  toast('🔓 Cadenas ouvert : la boutique est à toi');
  slog('🔓', 'Dé du destin : code du cadenas trouvé, boutique rouverte');
  render();
}
// 🦶 les pieds : un bandeau reste tant qu'elle n'a pas confirmé
function evPiedsBan() {
  let n = document.getElementById('evpieds');
  if (!evPiedsOn() || view != 'cal') return n && n.remove();
  if (n) return;
  n = document.createElement('div');
  n.id = 'evpieds';
  n.innerHTML = '<span>🦶</span><b>Valentin doit te sucer les pieds</b><button class="sm" onclick="evPiedsFait()">C’est fait</button>';
  document.getElementById('app').prepend(n);
}
function evPiedsFait() {
  S.evPieds.ok = Date.now();
  save();
  slog('🦶', 'Dé du destin : les pieds, c’est fait');
  toast('🦶 Gage accompli');
  render();
}
// 🤡 Valentin prend le contrôle : sa tête qui flotte partout, son titre, ses blagues nulles (pendant 1 h)
const EVBLAG = [
  'Pourquoi les plongeurs plongent-ils en arrière ? Parce que sinon, ils tombent dans le bateau. 😎',
  'Que dit un escargot sur le dos d’une tortue ? « Wouhouuu ! » 🐌',
  'Quel est le comble pour un électricien ? De ne pas être au courant. ⚡',
  'Pourquoi le livre de maths est triste ? Il a trop de problèmes. 📕',
  'Que fait une fraise sur un cheval ? Tagada tagada. 🍓',
  'C’est l’histoire d’un pingouin qui respire par les fesses. Il s’assoit et il meurt. 🐧',
  'Comment appelle-t-on un chat tombé dans un pot de peinture le jour de Noël ? Un chat-peint de Noël. 🎄',
  'Qu’est-ce qui est jaune et qui attend ? Jonathan. 🟡'
];
function evValTic() {
  const on = evValOn(),
    H = document.documentElement;
  H.classList.toggle('evval', on);
  let f = document.getElementById('evvalf');
  if (!on) {
    if (f) f.remove();
    const h = document.querySelector('#app h1.calh[data-val]');
    if (h) render();
    return;
  }
  if (!f) {
    f = document.createElement('div');
    f.id = 'evvalf';
    f.innerHTML = Array.from({ length: 6 }, (_, i) => `<img src="${VIMG.v}" alt="" style="--i:${i}">`).join('');
    document.body.appendChild(f);
  }
  const h = document.querySelector('#app h1.calh');
  if (h && !h.dataset.val) {
    h.dataset.val = 1;
    const m = h.querySelector('.mc-mt');
    if (m) m.remove();
    else if (h.firstChild && h.firstChild.nodeType == 3) h.firstChild.remove();
    h.insertAdjacentHTML('afterbegin', '<span class="evvalt">Le calendrier de Valentin 😎</span>');
  }
  const n = Math.floor((Date.now() - evDeJ().t.valentin) / 150e3);
  if (n != window.__evBlag && evLibre()) {
    window.__evBlag = n;
    toast('🤡 ' + EVBLAG[n % EVBLAG.length]);
  }
}
// 🦹 le pickpocket enragé : les attaques arrivent à l'heure prévue (dans la file des attaques, sans passer par le suivi)
function evPkTic() {
  const D = evDeJ();
  if (!D || !D.ids.includes('pickpocket') || !D.pk || typeof RCQ == 'undefined') return;
  const i = D.pkd || 0;
  if (i >= 3 || Date.now() < D.pk[i]) return;
  D.pkd = i + 1;
  save();
  RCQ.push({ k: 'de-pk-' + D.k + '-' + i, type: 'attack', local: 1, at: Date.now(), items: { pts: 20, scr: 15, gem: 1 } });
}
function evDeTic() {
  // face forcée depuis le menu triche : son effet s'applique une fois, après le redémarrage
  const id = S.evDeAFaire;
  if (id) {
    S.evDeAFaire = '';
    save();
    const r = evDeApplique(id);
    if (r) popup(`<h2>🎲 ${EVDE.find(x => x[0] == id)[3]}</h2>${r}`);
    else toast('🎲 Face du dé : ' + EVDE.find(x => x[0] == id)[3]);
  }
  evValTic();
  evPkTic();
  evPiedsBan();
}

/* ----- 🎄 Marché de Noël : 5 décorations-souvenirs (en vente pendant les 3 jours du marché ; achetées, elles restent ; aucune étoile)
   Chacune a sa place, on peut toutes les activer en même temps :
   🌋 mcten   Tenerife : le fond (coucher de soleil sur le Teide au-dessus de la mer de nuages, étoiles, parapente, tortue)
              et l'aspect des cases (roche volcanique, mer turquoise, tampons des activités du voyage sur les cases ouvertes)
   🪴 mcplante la plante du premier message : grimpe autour de la grille, 2 feuilles par jour réussi, fleurit au 24e
   🧦 mcchaus nos chaussettes brodées C et V, accrochées en haut à droite
   🍕 mcpizza notre pizza des 1 an : la roue de la chance devient notre pizza, et les flammes deviennent le four à pizza
   👨 mcmario Paris avec « Mario » : le titre devient « Calendrier de Mario » avec un béret, une moustache et une tour Eiffel ----- */
const EVMAR = ['mcten', 'mcplante', 'mcchaus', 'mcpizza', 'mcmario'];
const evMarcheItems = () => SHOP.filter(x => x.marche && (evt('marche') || S.own.includes(x.id)));
const mcOn = id => S.own.includes(id) && S[id] !== false;
// 🌋 Tenerife : le décor de fond (une seule fois, en couche fixe derrière tout)
const MCTEN = (() => {
  // un nuage tout rond : des boules avec le dessus éclairé (rose) et le dessous dans l'ombre (violet)
  const nuage = (x, y, s, c1, c2) =>
      `<g transform="translate(${x} ${y}) scale(${s})">${[
        [-46, 6, 20],
        [-22, -6, 26],
        [6, -12, 30],
        [34, -4, 24],
        [56, 6, 18],
        [-6, 8, 26],
        [26, 10, 22]
      ]
        .map(
          ([a, b, r]) =>
            `<circle cx="${a}" cy="${b}" r="${r}" fill="${c2}"/><circle cx="${a - r * 0.12}" cy="${b - r * 0.16}" r="${r * 0.86}" fill="${c1}"/>`
        )
        .join('')}</g>`,
    etoiles = Array.from(
      { length: 70 },
      (_, i) =>
        `<circle cx="${(i * 67 + 13) % 400}" cy="${(i * 113 + 7) % 360}" r="${i % 9 ? 0.8 : 1.7}" fill="#fff" opacity="${0.35 + (i % 4) * 0.17}"/>`
    ).join(''),
    scin = Array.from(
      { length: 14 },
      (_, i) => `<path d="M${(i * 97 + 40) % 400} ${(i * 61 + 30) % 300} m-4 0 h8 m-4 -4 v8" stroke="#fff" stroke-width=".9" opacity=".8"/>`
    ).join('');
  return `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice"><defs>
<linearGradient id="mtC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0f36"/><stop offset=".32" stop-color="#2c2470"/><stop offset=".52" stop-color="#8a3c8a"/><stop offset=".64" stop-color="#e2607a"/><stop offset=".72" stop-color="#ff9a52"/><stop offset=".78" stop-color="#ffd27a"/></linearGradient>
<radialGradient id="mtS" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe8"/><stop offset=".18" stop-color="#ffe7a0"/><stop offset=".45" stop-color="#ffb060" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a4a" stop-opacity="0"/></radialGradient>
<linearGradient id="mtL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d2607a"/><stop offset=".45" stop-color="#9a4070"/><stop offset=".55" stop-color="#5a2a58"/><stop offset="1" stop-color="#3a1a44"/></linearGradient>
<linearGradient id="mtV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a3a"/><stop offset="1" stop-color="#140818"/></linearGradient>
<linearGradient id="mtP" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5a7a"/><stop offset=".25" stop-color="#ffd23f"/><stop offset=".5" stop-color="#ff5a7a"/><stop offset=".75" stop-color="#3fd0e0"/><stop offset="1" stop-color="#ff5a7a"/></linearGradient>
</defs>
<rect width="400" height="800" fill="url(#mtC)"/><g class="mt-et">${etoiles}</g><g class="mt-et mt-et2">${scin}</g><path class="mt-fil" d="M320 70 L262 108" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity="0"/>
<circle cx="292" cy="596" r="120" fill="url(#mtS)"/><circle cx="292" cy="600" r="17" fill="#fff6d0"/>
${[0, 1, 2, 3, 4, 5].map(i => `<path d="M292 600 L${292 + Math.cos(-0.4 - i * 0.48) * 260} ${600 + Math.sin(-0.4 - i * 0.48) * 260}" stroke="#ffe2a0" stroke-width="10" opacity=".06"/>`).join('')}
<path d="M-20 632 Q30 600 70 612 Q100 604 120 620 L120 650 H-20Z" fill="#6a3a6a" opacity=".55"/>
<path d="M60 640 L176 506 Q186 494 196 496 L206 494 Q214 492 222 502 L262 548 Q282 552 300 572 L362 640 Z" fill="url(#mtL)"/>
<path d="M176 506 Q186 494 196 496 L206 494 Q214 492 222 502 L230 512 Q214 504 206 510 Q196 502 186 510 Q180 508 172 512Z" fill="#fff4ea" opacity=".9"/>
<path d="M186 512 L174 540 M200 510 L196 548 M214 512 L222 538" stroke="#fff4ea" stroke-width="2.4" opacity=".5" stroke-linecap="round"/>
<path d="M262 548 Q282 552 300 572 L292 566 Q280 556 266 556Z" fill="#fff4ea" opacity=".5"/>
<g class="mt-nu">${nuage(30, 632, 1.1, '#f6b4c4', '#b8709a')}${nuage(170, 640, 1.3, '#ffc2c8', '#c27a9a')}${nuage(330, 628, 1.15, '#ffd0c0', '#c2809a')}${nuage(470, 636, 1.2, '#f6b4c4', '#b8709a')}</g>
<g class="mt-nu mt-nu2">${nuage(-10, 676, 1.45, '#e09ab4', '#9a5a86')}${nuage(140, 684, 1.6, '#e8a6b8', '#a2628c')}${nuage(300, 676, 1.5, '#e09ab4', '#9a5a86')}${nuage(450, 684, 1.5, '#e8a6b8', '#a2628c')}</g>
<rect y="700" width="400" height="100" fill="#8a4a7a"/>
<path d="M-10 800 L-10 724 Q40 708 90 716 Q140 700 190 712 L230 722 Q300 708 410 730 V800Z" fill="url(#mtV)"/>
<g fill="#140818"><path d="M42 718 l3 -26 l3 26z M47 718 l2 -18 l2 18z M38 718 l2 -14 l2 14z"/><path d="M352 726 l3 -30 l3 30z M358 726 l2 -20 l2 20z"/></g>
<g transform="translate(206 708)"><ellipse cx="0" cy="8" rx="16" ry="3" fill="#0a0410" opacity=".7"/><circle cx="-6" cy="-9" r="3.4" fill="#140818"/><path d="M-10 6 Q-10 -6 -6 -5 Q-2 -6 -2 6Z" fill="#140818"/><path d="M-8.5 -11 Q-4 -15 -2 -9 Q-1 -4 -2 0" stroke="#140818" stroke-width="2.4" fill="none"/><circle cx="5" cy="-10" r="3.6" fill="#140818"/><path d="M1 6 Q1 -7 5 -6 Q9 -7 9 6Z" fill="#140818"/><path d="M-3 -2 Q0 -4 2 -2" stroke="#140818" stroke-width="2.2" fill="none"/><path class="mt-coeur" d="M0 -22 c-2 -3 -6 -1 -4 2 l4 4 l4 -4 c2 -3 -2 -5 -4 -2z" fill="#ff5a7a"/></g>
<g class="mt-para"><path d="M-24 0 Q0 -18 24 0 Q0 -8 -24 0Z" fill="url(#mtP)"/><path d="M-24 0 Q0 -18 24 0" stroke="#7a2040" stroke-width="1" fill="none"/>${[-16, -8, 0, 8, 16].map(x => `<path d="M${x} ${-Math.sqrt(Math.max(0, 1 - (x / 24) ** 2)) * 9 - 1} L${x * 0.08} 20" stroke="#2a1430" stroke-width=".45"/>`).join('')}<circle cx="0" cy="21" r="2.4" fill="#2a1430"/><path d="M-2 23 L0 28 L2 23" stroke="#2a1430" stroke-width="1.4" fill="none"/></g>
</svg>`;
})();
// petits tampons des activités du voyage (sur les cases ouvertes) : plage, tortue, Teide, étoiles, Siam Park, canyoning, Anaga, Santiago, Masca, parapente
const MTIC = [
  `<path d="M2 22 Q12 14 22 22 V30 H2Z" fill="#f2d28a"/><path d="M2 20 Q7 16 12 20 T22 20" stroke="#2bb5c8" stroke-width="3" fill="none"/><circle cx="22" cy="8" r="5" fill="#ffb347"/>`,
  `<ellipse cx="14" cy="16" rx="9" ry="6.5" fill="#3a8a5a"/><path d="M8 14 L20 14 M10 19 L18 19 M14 10 V22" stroke="#2a6a42" stroke-width="1.2"/><circle cx="25" cy="14" r="3.2" fill="#5aa878"/><path d="M8 21 L4 25 M20 21 L24 25 M8 11 L4 8 M20 11 L24 8" stroke="#5aa878" stroke-width="2.4" stroke-linecap="round"/>`,
  `<path d="M2 26 L12 10 Q14 7 16 10 L26 26Z" fill="#6a3a4a"/><path d="M11 12 Q14 8 17 12 L18 14 Q14 12 10 14Z" fill="#fff"/><path d="M0 26 Q7 22 14 25 Q21 21 28 25 V30 H0Z" fill="#f3b0b8"/>`,
  `<path d="M14 3 L16 10 L23 10 L17.5 14 L19.5 21 L14 17 L8.5 21 L10.5 14 L5 10 L12 10Z" fill="#ffd23f"/><circle cx="4" cy="24" r="1.4" fill="#fff"/><circle cx="24" cy="26" r="1.2" fill="#fff"/><circle cx="25" cy="4" r="1" fill="#fff"/>`,
  `<path d="M3 4 Q22 8 14 16 Q6 24 25 27" stroke="#2bb5c8" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M3 4 Q22 8 14 16 Q6 24 25 27" stroke="#bdf3ff" stroke-width="1.5" fill="none" stroke-dasharray="2 3"/>`,
  `<path d="M4 2 V28 M24 2 V28" stroke="#8a5a3a" stroke-width="4"/><path d="M14 2 V20" stroke="#ffcf3a" stroke-width="1.6"/><circle cx="14" cy="22" r="3.5" fill="#ff5a7a"/><path d="M12 26 L14 30 L16 26" stroke="#3a2a4a" stroke-width="1.5" fill="none"/>`,
  `<path d="M14 2 L24 14 H19 L26 24 H2 L9 14 H4Z" fill="#2f7a3f"/><rect x="12" y="24" width="4" height="5" fill="#6b4527"/><path d="M5 6 Q9 4 12 6" stroke="#cfeedd" stroke-width="1.4" fill="none"/>`,
  `<rect x="7" y="12" width="14" height="16" fill="#f4efe3"/><path d="M5 12 L14 4 L23 12Z" fill="#c2507a"/><rect x="12" y="20" width="4" height="8" rx="2" fill="#6b4527"/><path d="M14 1 V5 M12 2.5 H16" stroke="#3a2a4a" stroke-width="1.2"/>`,
  `<path d="M0 28 L6 8 L11 18 L16 4 L22 16 L28 10 V28Z" fill="#8a5a4a"/><path d="M0 28 L6 8 L11 18 L16 4" stroke="#c2884a" stroke-width="1.2" fill="none"/><path d="M14 28 Q15 20 13 14" stroke="#2bb5c8" stroke-width="1.6" fill="none"/>`,
  `<path d="M2 10 Q14 -2 26 10" fill="#ff5a7a" stroke="#c2304a" stroke-width="1.2"/><path d="M3 11 L13 22 M25 11 L15 22" stroke="#3a2a4a" stroke-width=".8"/><circle cx="14" cy="24" r="3" fill="#3a2a4a"/>`
].map(
  p =>
    `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 30'>${p.replace(/"/g, "'")}</svg>`)}")`
);
// 🪴 la plante : un pot en bas à gauche de la grille, une tige qui monte puis longe le haut, 2 feuilles par jour réussi
function mcPlante(cal) {
  let p = cal.querySelector('.mc-pl');
  const n = Object.values(S.days || {}).filter(x => x && x.done).length,
    cle = n + '';
  if (p && p.dataset.n == cle) return;
  if (!p) {
    p = document.createElement('div');
    p.className = 'mc-pl';
    cal.appendChild(p);
  }
  p.dataset.n = cle;
  // le chemin (en % de la grille) : côté gauche de bas en haut, puis le haut de gauche à droite
  const pt = t => (t < 0.5 ? [0, 100 - t * 200] : [(t - 0.5) * 200, 0]),
    f = Math.min(1, n / 24),
    feuilles = Array.from({ length: Math.min(48, n * 2) }, (_, i) => {
      const t = (i + 0.5) / 48,
        [x, y] = pt(t),
        cote = i % 2 ? 1 : -1,
        r = t < 0.5 ? (cote > 0 ? 40 : 140) : cote > 0 ? 130 : 230;
      return `<i class="mc-f${i % 3 ? '' : ' cl'}" style="left:${x}%;top:${y}%;--r:${r}deg;animation-delay:${(i % 6) * 0.08}s"></i>`;
    }).join(''),
    [bx, by] = pt(f * 0.999);
  p.innerHTML = `<span class="mc-tg mc-tg1" style="height:${Math.min(1, f * 2) * 100}%"></span><span class="mc-tg mc-tg2" style="width:${Math.max(0, f * 2 - 1) * 100}%"></span>${feuilles}${
    n >= 24 ? `<b class="mc-fleur" style="left:${bx}%;top:${by}%"></b>` : n ? `<b class="mc-bour" style="left:${bx}%;top:${by}%"></b>` : ''
  }<span class="mc-pot"></span>`;
}
// 🧦 nos chaussettes brodées
const mcChaus = (x, c1, c2, c3, l, r) =>
  `<g transform="translate(${x} 0) rotate(${r} 18 6)"><path d="M18 0 V10" stroke="#c9a227" stroke-width="1.6"/><path d="M14 2 Q18 -2 22 2 L21 8 H15Z" fill="#e3c14a"/><path d="M6 16 H30 V48 Q30 55 37 59 Q44 63 42 71 Q40 78 29 76 L12 68 Q3 64 5 52 Z" fill="${c1}"/><path d="M6 16 H30 V48 Q30 55 37 59 Q44 63 42 71 Q40 78 29 76 L12 68 Q3 64 5 52 Z" fill="url(#mcK)"/><path d="M29 76 Q40 78 42 71 Q43 64 37 60 Q30 67 29 76Z" fill="${c2}"/><path d="M5 54 Q3 64 12 68 L15 69 Q8 63 9 54Z" fill="${c2}"/><path d="M6 34 H30 M6 40 H30" stroke="${c3}" stroke-width="2.4"/><path d="M18 46 l0 -7 M15 44 l6 -3 M21 44 l-6 -3" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><rect x="2" y="8" width="32" height="13" rx="6.5" fill="#fffdf8"/>${[5, 10, 15, 20, 25, 30].map(c => `<circle cx="${c}" cy="${8 + (c % 2)}" r="2.6" fill="#fffdf8"/><circle cx="${c}" cy="${21 - (c % 2)}" r="2.4" fill="#f1ece2"/>`).join('')}<text x="18" y="18.4" font-size="10" font-weight="900" fill="${c1}" text-anchor="middle" font-family="Georgia">${l}</text><circle cx="36" cy="14" r="3.6" fill="#ffd23f"/><circle cx="35" cy="13" r="1.2" fill="#fff6c8"/><path d="M34 15.5 H38" stroke="#a07a10" stroke-width=".8"/></g>`;
const MCCHAUS = `<svg viewBox="0 0 100 84"><defs><pattern id="mcK" width="6" height="5" patternUnits="userSpaceOnUse"><path d="M0 0 L3 4 L6 0" stroke="#000" stroke-opacity=".16" stroke-width="1" fill="none"/><path d="M0 1 L3 5 L6 1" stroke="#fff" stroke-opacity=".12" stroke-width=".7" fill="none"/></pattern></defs><path d="M0 2 Q50 12 100 2" stroke="#8a6a3a" stroke-width="1.6" fill="none"/>${mcChaus(6, '#c8203a', '#2f7a3f', '#fff2c4', 'C', -5)}${mcChaus(52, '#2f7a3f', '#c8203a', '#fff2c4', 'V', 6)}</svg>`;
/* 🍕 Notre pizza des 1 an : la déco transforme deux choses du calendrier, sans rien ajouter à regarder en plus :
   - la roue de la chance devient notre pizza (une part par case de la roue, chacune sa garniture, aiguille = roulette ;
     la part gagnée se soulève) : mcRouePizza(A, W) (dessinée une fois dans l'image de la roue par roueImage()), MCROULETTE, appelés par wheel() (js/roue-casino.js) ;
   - les flammes (jours d'affilée) deviennent le four à pizza, qui chauffe avec la série : mcFour(f), appelé par calView(). */
function mcRouePizza(A, W) {
  const P = (r, a) => [130 + r * Math.sin(a), 130 - r * Math.cos(a)],
    G = ['pep', 'champ', 'oli', 'bas', 'haw'];
  let h = `<svg class="mc-roue" viewBox="0 0 260 260"><defs><radialGradient id="mcrC" cx=".5" cy=".5" r=".5"><stop offset=".86" stop-color="#e9a752"/><stop offset=".95" stop-color="#c47a2c"/><stop offset="1" stop-color="#8a4a1a"/></radialGradient></defs><circle cx="130" cy="130" r="130" fill="url(#mcrC)"/>`;
  for (let i = 0; i < A.length; i++) {
    const a0 = (A[i][0] / 360) * 6.2832,
      a1 = (A[i][1] / 360) * 6.2832,
      lg = W[i] == 'legende',
      am = (a0 + a1) / 2,
      [x0, y0] = P(112, a0),
      [x1, y1] = P(112, a1),
      g = G[i % G.length];
    let top = '';
    [
      [50, -0.18],
      [78, 0.2],
      [96, -0.12]
    ].forEach(([r, d], j) => {
      const [x, y] = P(r, am + d * (a1 - a0) * 1.6);
      top +=
        g == 'pep'
          ? `<circle cx="${x}" cy="${y}" r="7" fill="#a3241a"/><circle cx="${x}" cy="${y}" r="5.6" fill="#c53a2a"/><circle cx="${x - 2}" cy="${y - 2}" r="1.6" fill="#ff9a86" opacity=".7"/>`
          : g == 'champ'
            ? `<path d="M${x - 6} ${y + 1} Q${x - 6} ${y - 6} ${x} ${y - 6} Q${x + 6} ${y - 6} ${x + 6} ${y + 1}Z" fill="#d6c2a2"/><rect x="${x - 1.6}" y="${y}" width="3.2" height="4" fill="#b8a07e"/>`
            : g == 'oli'
              ? `<circle cx="${x}" cy="${y}" r="4.4" fill="#1e1e22"/><circle cx="${x}" cy="${y}" r="1.7" fill="#ffe6a0"/>`
              : g == 'bas'
                ? `<path d="M${x - 7} ${y} Q${x} ${y - 7} ${x + 7} ${y} Q${x} ${y + 5} ${x - 7} ${y}Z" fill="#2f8a3a" transform="rotate(${(am * 180) / Math.PI + j * 40} ${x} ${y})"/>`
                : j % 2
                  ? `<rect x="${x - 6}" y="${y - 5}" width="12" height="10" rx="2" fill="#f2a0a8"/>`
                  : `<path d="M${x - 6} ${y + 4} L${x} ${y - 6} L${x + 6} ${y + 4}Z" fill="#ffd83a"/>`;
    });
    h += `<g class="mc-part" data-i="${i}"><path d="M130 130 L${x0} ${y0} A112 112 0 0 1 ${x1} ${y1}Z" fill="${lg ? '#e0a21a' : '#c8361f'}"/><path d="M130 130 L${P(104, a0 + 0.02).join(' ')} A104 104 0 0 1 ${P(104, a1 - 0.02).join(' ')}Z" fill="${lg ? '#ffd24a' : '#ffe4a0'}"/>${lg ? '' : top}<path d="M130 130 L${x0} ${y0}" stroke="#7a3a14" stroke-width="2.2" opacity=".55"/></g>`;
  }
  return h + `<circle cx="130" cy="130" r="9" fill="#ffe4a0"/></svg>`;
}
const MCROULETTE = `<svg viewBox="0 0 40 70"><rect x="16" y="0" width="8" height="34" rx="4" fill="#7a4a2a"/><rect x="16" y="4" width="8" height="3" fill="#5a321a"/><rect x="16" y="12" width="8" height="3" fill="#5a321a"/><path d="M18 32 H22 V42 H18Z" fill="#9aa3ad"/><circle cx="20" cy="52" r="16" fill="#d8dee5" stroke="#8a939d" stroke-width="2"/><circle cx="20" cy="52" r="4" fill="#8a939d"/><path d="M8 46 Q14 40 22 40" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/></svg>`;
// le four à pizza à la place des flammes : il chauffe avec les jours d'affilée (éteint à 0)
function mcFour(f) {
  const t = f ? Math.min(450, 60 + f * 30) : 0,
    k = !f ? 0 : f < 3 ? 1 : f < 7 ? 2 : 3,
    fl = [
      '',
      'M14 20 Q11 16 13 13 Q15 15 15 12 Q18 15 16 20Z',
      'M12 21 Q7 16 11 11 Q13 14 14 9 Q19 13 18 21Z',
      'M11 21 Q4 15 9 8 Q11 12 13 6 Q16 10 17 6 Q23 13 19 21Z'
    ][k];
  return `<span class="mc-four" title="${f} jour${f > 1 ? 's' : ''} d’affilée" onclick="toast('🍕 ${f ? `${f} jour${f > 1 ? 's' : ''} d’affilée : le four à pizza est à ${t} °C` : 'Le four est éteint : ouvre une case chaque jour pour le rallumer'}')"><svg viewBox="0 0 30 24"><path d="M2 23 V12 Q2 2 15 2 Q28 2 28 12 V23Z" fill="#a85a3a"/><path d="M7 23 V15 Q7 9 15 9 Q23 9 23 15 V23Z" fill="${k ? '#3a0e06' : '#2a2a2a'}"/>${k ? `<path d="${fl}" fill="#ffb02a"/><path d="${fl}" fill="#ffe27a" transform="translate(15 23) scale(.55) translate(-15 -23)"/>` : ''}<rect x="1" y="22" width="28" height="2" fill="#6e3a22"/></svg>${f ? `${t} °C` : 'Four éteint'}</span>`;
}
// 👨 Paris avec « Mario » : le titre du calendrier
const MCMOUST = `<svg viewBox="0 0 140 40"><defs><linearGradient id="mmG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a22"/><stop offset="1" stop-color="#2a1608"/></linearGradient></defs><path d="M70 12 C58 0 40 2 30 12 C22 20 14 22 8 16 C4 12 6 6 11 7 C6 2 -2 8 2 18 C8 32 32 34 46 28 C56 24 64 18 70 15 C76 18 84 24 94 28 C108 34 132 32 138 18 C142 8 134 2 129 7 C134 6 136 12 132 16 C126 22 118 20 110 12 C100 2 82 0 70 12Z" fill="url(#mmG)"/><path d="M40 12 Q52 8 64 14 M100 12 Q88 8 76 14" stroke="#8a6a4a" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;
const MCBERET = `<svg viewBox="0 0 60 30"><ellipse cx="30" cy="20" rx="28" ry="9" fill="#2a2a3a"/><path d="M3 18 Q8 4 30 4 Q52 4 57 18 Q40 12 30 12 Q20 12 3 18Z" fill="#3a3a52"/><path d="M28 4 Q30 -3 33 4" stroke="#2a2a3a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 14 Q22 8 34 9" stroke="#5a5a7a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`;
const MCTOUR = `<svg viewBox="0 0 30 60"><path d="M15 0 V6 M13 6 H17 L18 20 H12Z M11 20 H19 L22 34 H8Z M7 34 H23 L28 58 H20 Q15 44 10 58 H2Z" fill="#c9a227" stroke="#8a6a10" stroke-width=".8"/><path d="M9 40 H21 M12 26 H18" stroke="#8a6a10" stroke-width=".8"/></svg>`;
function mcMarioTitre() {
  const h = document.querySelector('#app h1.calh');
  if (!h) return;
  const on = mcOn('mcmario');
  if (on == !!h.querySelector('.mc-mt')) return;
  const t = h.firstChild;
  if (on && t && t.nodeType == 3) {
    const sp = document.createElement('span');
    sp.className = 'mc-mt';
    sp.innerHTML = `<i class="mc-be" aria-hidden="true">${MCBERET}</i>Calendrier de Mario<i class="mc-to" aria-hidden="true">${MCTOUR}</i><i class="mc-mo" aria-hidden="true">${MCMOUST}</i>`;
    sp.onclick = mcMarioParle;
    h.replaceChild(sp, t);
  }
}
// quand elle touche le titre, Mario parle avec son accent italien : une bulle, la moustache qui frétille, et sa voix
// [texte de la bulle, texte prononcé] : la voix est une voix italienne de l'appareil (synthèse vocale, it-IT) qui lit
// du français écrit « à l'italienne », pour l'accent cliché
const MCMOTS = [
  ['Mamma mia !', 'Mamma miiiia !'],
  ['Bellissima, la Célestine !', 'Bellissima, la Célestina !'],
  ['Ma qué Paris, c’est magnifico !', 'Ma qué Parigi, cé magnifico !'],
  ['Una pizza, per favore ! 🍕', 'Ouna pizza, per favore !'],
  ['Valentino ? Jamais vu, je te jourre !', 'Valentino ? Jamé vou, jé té jourré !'],
  ['Andiamo à la tour Eiffel !', 'Andiamo a la tour Eiffèl !'],
  ['Molto bene, il calendario !', 'Molto bene, il calendario !'],
  ['Moi et Valentino, on a dormi… à l’hôtel… séparés, eh !', 'Moi é Valentino, on a dormi… a lotel… séparé, eh !'],
  ['Prego, prego !', 'Prego, prego, prego !'],
  ['Ma ché, tou as ouvert ta case aujourd’hui ?', 'Ma ché, tou a ouvèr ta casa ojourdoui ?']
];
function mcMarioVoix(t) {
  if (S.sound === false) return;
  // appli Android : la WebView n'a pas de synthèse vocale, c'est l'appli qui parle (AventAndroid.parle dans MainActivity.java)
  if (window.AventAndroid && AventAndroid.parle)
    try {
      return AventAndroid.parle(t, 0.92, 0.85);
    } catch (_) {}
  if (!window.speechSynthesis) return;
  try {
    const v = speechSynthesis.getVoices(),
      it = v.find(x => /^it/i.test(x.lang) && /luca|paola|cosimo|diego|male|homme/i.test(x.name)) || v.find(x => /^it/i.test(x.lang)),
      u = new SpeechSynthesisUtterance(t);
    u.lang = 'it-IT';
    if (it) u.voice = it;
    u.rate = 0.92;
    u.pitch = 0.85;
    // Safari (iPad / iPhone) : un speak() juste après cancel() reste muet ; on ne coupe que s'il parle déjà, et on attend un peu
    if (speechSynthesis.speaking || speechSynthesis.pending) {
      speechSynthesis.cancel();
      setTimeout(() => speechSynthesis.speak(u), 150);
    } else speechSynthesis.speak(u);
  } catch (_) {}
}
// Safari charge ses voix en retard : on les demande dès le début pour que la voix italienne soit prête au premier toucher
try {
  if (window.speechSynthesis) {
    speechSynthesis.getVoices();
    speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
  }
} catch (_) {}
function mcMarioParle(e) {
  e.stopPropagation();
  const sp = e.currentTarget;
  sp.querySelectorAll('.mc-bul').forEach(b => b.remove());
  window.__mcMot = ((window.__mcMot || 0) + 1 + Math.floor(Math.random() * (MCMOTS.length - 1))) % MCMOTS.length;
  const b = document.createElement('i');
  b.className = 'mc-bul';
  b.textContent = MCMOTS[window.__mcMot][0];
  mcMarioVoix(MCMOTS[window.__mcMot][1]);
  sp.appendChild(b);
  sp.classList.remove('parle');
  void sp.offsetWidth;
  sp.classList.add('parle');
  setTimeout(() => b.remove(), 2600);
}
function evDeco() {
  const R = document.documentElement;
  EVMAR.forEach(id => R.classList.toggle(id, mcOn(id)));
  // le fond de Tenerife et les chaussettes : des couches fixes, créées une seule fois
  [
    ['mcten', MCTEN],
    ['mcchaus', MCCHAUS]
  ].forEach(([id, h]) => {
    if (!mcOn(id) || document.getElementById(id)) return;
    const e = document.createElement('div');
    e.id = id;
    e.className = 'mcdeco';
    e.innerHTML = h;
    if (id == 'mcchaus')
      e.onclick = () => {
        e.classList.remove('mc-bal');
        void e.offsetWidth;
        e.classList.add('mc-bal');
        try {
          SFX('tap');
        } catch (_) {}
      };
    else e.setAttribute('aria-hidden', 'true');
    document.body.appendChild(e);
  });
  // les tampons des activités de Tenerife sur les cases ouvertes
  const cal = document.querySelector('#app .cal');
  if (cal) {
    if (mcOn('mcten'))
      cal.querySelectorAll('.day').forEach((d, i) => {
        if (!d.style.getPropertyValue('--mt')) d.style.setProperty('--mt', MTIC[i % MTIC.length]);
      });
    if (mcOn('mcplante')) mcPlante(cal);
  }
  mcMarioTitre();
  if (typeof guirDeco == 'function') guirDeco(); // les guirlandes lumineuses gagnées au jeu des guirlandes
}

/* ----- à chaque affichage (appelé par render()) et toutes les secondes pour la panne et le dé du destin ----- */
function evRender() {
  try {
    evNoir();
    evDeco();
    evFlocons();
    evDeTic();
    evCadChiffre();
    evBoutonJeu();
    evAnnonces();
    evDeOffre();
    if (typeof noelRender == 'function') noelRender();
  } catch (_) {}
}
setInterval(() => {
  if (document.hidden) return;
  try {
    evDeTic();
    evNoir();
    evDeco();
    evBoutonJeu();
  } catch (_) {}
}, 1000);
// ⚡ pendant la panne (pas encore réparée), tout le calendrier est dans le noir : il faut rallumer pour jouer
function evNoir() {
  const on = evPanneAFaire();
  let n = document.getElementById('evnoir');
  if (!on) return n && n.remove();
  if (n) return;
  n = document.createElement('div');
  n.id = 'evnoir';
  n.innerHTML = '<div class="evnoir-t"><b>⚡</b><span>Plus de courant au commissariat…</span></div>';
  document.body.appendChild(n);
}
// le bouton flottant qui lance (ou reprend) le mini-jeu de l'événement du jour, tant qu'il n'est pas fini ;
// à la première ouverture de la panne, le jeu se lance tout seul (après l'annonce)
function evBoutonJeu() {
  let b = document.getElementById('evgo');
  const k = evNeigeAFaire() ? 'neige' : evPanneAFaire() ? 'panne' : '',
    on = k && evLibre() && !document.getElementById('evng') && !document.getElementById('evp2');
  if (!on) return b && b.remove();
  if (b && b.dataset.k == k) return;
  if (b) b.remove();
  b = document.createElement('button');
  b.id = 'evgo';
  b.className = 'evgo';
  b.dataset.k = k;
  b.textContent = k == 'neige' ? '❄️ Libérer Pépin de sa voiture' : '🔦 Rallumer la lumière';
  b.onclick = () => (k == 'neige' ? evNeigeJeu() : evPanneJeu());
  document.body.appendChild(b);
}

/* ----- menu triche : petit calendrier des événements, et bouton pour en forcer un sur cet appareil ----- */
const EVCAL = [
  [8, 'soldes', '🏷️', 'Soldes de Noël (8 au 10)'],
  [9, 'soldes', '🏷️'],
  [10, 'soldes', '🏷️'],
  [11, 'neige', '❄️', 'Tempête de neige'],
  [13, 'casino', '🍸', 'Happy Hour au casino'],
  [15, 'de', '🎲', 'Dé du destin'],
  [16, 'marche', '🎄', 'Marché de Noël (16 au 18)'],
  [17, 'vacances', '🏖️', 'Valentin en vacances'],
  [18, 'cadeau', '🎁', 'Le cadeau de Noël arrive dans la boutique'],
  [21, 'bebe', '👶', 'Mode bébé (Pépin junior)'],
  [22, 'panne', '⚡', 'Panne de courant (21 h → minuit)'],
  [24, 'reveillon', '🎅', 'Le réveillon (tenue de fête)'],
  [25, 'recap', '📼', 'Le récap « Notre année » (la surprise du 25)'] // annoncé puis visible même sans avoir fini le jeu (recapDispo(), js/recap.js)
];
function evAdmin() {
  const [, , j] = today(),
    ev = d => EVCAL.find(x => x[0] == d);
  return `<div class="evadm"><div class="evadm-h"><b>🎉 Événements spéciaux</b><small>${EVF ? `Forcé sur cet appareil : <b>${EVF}</b>` : 'Date réelle'}</small></div><div class="evadm-cal">${[
    'L',
    'M',
    'M',
    'J',
    'V',
    'S',
    'D'
  ]
    .map(x => `<span class="evadm-j">${x}</span>`)
    .join('')}${Array.from({ length: 21 }, (_, i) => {
    const d = 7 + i,
      e = ev(d);
    return `<button class="evadm-c${e ? ' ev' : ''}${d == j ? ' auj' : ''}${e && EVF == e[1] ? ' on' : ''}" ${e ? `onclick="evForce('${e[1]}')"` : 'disabled'}><small>${d}</small>${e ? `<i>${e[2]}</i>` : ''}</button>`;
  }).join('')}</div><div class="evadm-l">${EVCAL.filter(x => x[3])
    .map(([d, id, ic, n]) => `<button class="sm ${EVF == id ? '' : 'alt'}" onclick="evForce('${id}')">${ic} ${n}</button>`)
    .join(
      ''
    )}</div>${EVF == 'reveillon' ? `<button onclick="closePop();noelMinuit(1)">🎆 Tester minuit (le feu d’artifice)</button>` : ''}${EVF ? `<button onclick="evForce('')">↩️ Revenir à la date réelle</button>` : ''}<p class="muted" style="font-size:.78rem;margin:6px 0 0">Touche un jour pour lancer l’événement sur cet appareil (l’appli redémarre). Il est remis à zéro pour pouvoir le revoir.</p><div class="evadm-h" style="margin-top:12px"><b>🎲 Tester une face du dé</b><small>${evDeEnCours().length ? `En cours : <b>${evDeEnCours().join(', ')}</b>` : 'Aucune'}</small></div><div class="evadm-l">${EVDE.map(
    ([id, b, ic, t]) =>
      `<button class="sm ${evDeEnCours().includes(id) ? '' : 'alt'}" style="${b ? '' : 'color:#c8203a'}" onclick="evDeForce('${id}')">${ic} ${t}</button>`
  ).join(
    ''
  )}</div><button onclick="evDeForce('')">🧹 Annuler les effets du dé (cadenas, pieds…) et le remettre à neuf</button><p class="muted" style="font-size:.78rem;margin:6px 0 0">Sur cet appareil seulement : l’appli redémarre sur le jour du dé avec la face choisie, comme si le dé était tombé dessus (elle s’ajoute à celles en cours). Les packs de niveaux gagnés restent débloqués.</p></div>`;
}
// menu triche : appliquer une face précise du dé (l'effet est appliqué au redémarrage, par evDeTic()), ou tout annuler
function evDeForce(id) {
  if (!id) {
    S.evDe = null;
    S.evDeJ = null;
    S.evDeFile = [];
    S.evDeRet = 0;
    S.evDeBon = 0;
    S.evDeGr = '';
    S.evDeFaits = [];
    S.evDeJeton = 0;
    if (S.evCad) S.evCad.ok = S.evCad.ok || Date.now();
    if (S.evPieds) S.evPieds.ok = S.evPieds.ok || Date.now();
    save();
    try {
      slog('🎲', 'Triche : effets du dé annulés');
    } catch (_) {}
    return location.reload();
  }
  try {
    localStorage.setItem('avent_evt', 'de');
  } catch (_) {}
  S.evVu = [...(S.evVu || []).filter(k => !k.startsWith('de')), 'de' + evJour()];
  S.evDeGr = evJour(); // pas de lancer gratuit par-dessus le test
  S.evDe = { k: evJour(), id, t: Date.now() };
  S.evDeAFaire = id;
  save();
  try {
    slog('🎲', 'Triche : face du dé forcée « ' + id + ' »');
  } catch (_) {}
  location.reload();
}
function evForce(id) {
  try {
    if (id) localStorage.setItem('avent_evt', id);
    else localStorage.removeItem('avent_evt');
  } catch (_) {}
  // remise à zéro de l'événement pour pouvoir le revoir (on ne supprime aucun champ, on le remet à vide)
  if (id) {
    S.evVu = (S.evVu || []).filter(k => !k.startsWith(id));
    if (id == 'neige') S.evNg = 0;
    if (id == 'panne') ((S.evPanne = 0), (EVPJ = null));
    if (id == 'de') ((S.evDe = null), (S.evDeGr = ''));
    if (id == 'bebe' && S.story) S.story.bebe = 0;
    if (id == 'reveillon') (S.story && (S.story.reveillon = 0), (S.noelPap = []), (S.noelMin = 0));
    if (id == 'soldes') S.solVu = [];
    if (id == 'recap') S.recapAnn = 0;
  }
  save();
  try {
    slog('🎉', id ? 'Triche : événement forcé « ' + id + ' »' : 'Triche : événements à la date réelle');
  } catch (_) {}
  location.reload();
}
