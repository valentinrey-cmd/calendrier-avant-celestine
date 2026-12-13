/* ---------- Événements spéciaux (se lancent tout seuls à leur date, heure de Paris) ----------
   Validés par Valentin. Chaque événement : une annonce une fois (S.evVu), puis son effet.
   Pour essayer : menu triche (mode admin) → « 🎉 Événements spéciaux » (petit calendrier, gardé sur l'appareil dans
   avent_evt), ou dans la version de test &evt=<id> dans l'adresse (ex. 2026/?test&evt=neige).
   neige    ven. 11 : tempête de neige : mini-jeu « Déneige la voiture de Pépin » (js/evenements-neige.js, S.evNg)
   casino   dim. 13 : Happy Hour, casino ouvert en avant-première, gains doublés jusqu'à 100 ⭐ de bonus
   marche   mar. 15 : Marché de Noël dans la boutique (5 décos-souvenirs dans SHOP, marche: 1 : Tenerife, la plante, les chaussettes, la pizza des 1 an, Paris avec Mario)
   vacances jeu. 17 : Valentin en vacances, la boutique tenue par le brigadier Gérald (prix farfelus)
   de       sam. 19 : le dé du destin à 20 faces (10 bonus, 10 malus : EVDE, S.evDe)
   bebe     lun. 21 : mode bébé : scène « Imprévu au commissariat » (STORY.bebe, le fils de Pépin remplace son papa),
            puis tout le calendrier parle comme un bébé (js/langue.js)
   cadeau   ven. 18 : le cadeau de Noël de Valentin arrive dans la boutique (bon EVCADEAU, 400 ⭐, reste ensuite)
   panne    mar. 22, 21 h → minuit : panne de courant : escape game dans le bureau de Pépin avec un monstre
            (js/evenements-panne.js, S.evPanne) */
const EVTS = {
  neige: { j: 20261211 },
  casino: { j: 20261213 },
  marche: { j: 20261215 },
  vacances: { j: 20261217 },
  cadeau: { j: 20261218 },
  de: { j: 20261219 },
  bebe: { j: 20261221 },
  panne: { j: 20261222, h: [21, 24] }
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
  if (!E || solDate() != E.j) return false;
  return !E.h || (evHeure() >= E.h[0] && evHeure() < E.h[1]);
}
const evJour = () => today().join('-');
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
    document.querySelector('.mysl,#v3z,#evng,#evp2') ||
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
    'Pour une seule journée, un chalet s’installe dans la boutique avec <b>5 décorations-souvenirs</b> : Tenerife, la plante de notre premier message, nos chaussettes brodées, notre pizza des 1 an et Paris avec « Mario ». Elles transforment ton calendrier, et tu peux toutes les mettre en même temps.<br>Achetées, elles restent à toi. Demain, le chalet repart…',
    '🛍️ Aller au marché',
    'shop'
  ]
};
let evAttend = 0;
function evAnnonces() {
  if (evAttend) return;
  const id = Object.keys(EVANN).find(k => evt(k) && !(S.evVu || []).includes(k + evJour()));
  if (!id) return;
  evAttend = 1;
  let n = 0;
  const essai = () => {
    if (!evt(id)) return (evAttend = 0);
    const ou = EVANN[id][3];
    if (!evLibre() || (ou && ou[0] != '!' && view == ou)) return ++n < 200 ? setTimeout(essai, 3000) : (evAttend = 0);
    S.evVu = [...(S.evVu || []), id + evJour()];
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
        id == 'cadeau' ? 'Événement spécial · une livraison pour toi' : ''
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
function evGerald(x) {
  let h = 0;
  for (const c of x.id + evJour()) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const [m, t] = EVGER[h % EVGER.length];
  return { p: Math.max(1, Math.round(x.p * m)), note: t };
}
const evBoutiqueBan = () =>
  (evt('vacances')
    ? evBandeau('vacances', '🏖️', 'Valentin est en vacances', 'Aujourd’hui, la boutique est tenue par le brigadier Gérald. Il ne connaît pas les prix.')
    : '') +
  (evDePrix() < 1
    ? evBandeau('de', '🎲', 'Dé du destin : -30 % sur les bons', 'Jusqu’à ton prochain achat')
    : evDePrix() > 1
      ? evBandeau('piege', '🎲', 'Dé du destin : prix +30 %', 'Jusqu’à ton prochain achat… courage')
      : evInverse()
        ? evBandeau('piege', '🔄', 'Dé du destin : boutique inversée', 'Ton prochain bon, c’est toi qui le dois à Valentin 😈')
        : '');

/* ----- 🎲 le dé du destin : un dé à 20 faces, 10 bonus et 10 malus, tous affichés avant le lancer (un seul lancer)
   S.evDe = { k: jour, id: face, t: heure du lancer, paye: 1 après le 1er achat d'un bon, pk: heures des attaques, pkd, ret }
   Ce qui reste après la journée : S.deGain (packs de niveaux), S.roueBonus (tours de roue), S.evCad (cadenas), S.evPieds,
   et les bons (« J'ai raison », bon offert, bons inversés). ----- */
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
const evDeF = () => (evt('de') && S.evDe && S.evDe.k == evJour() && S.evDe.id ? S.evDe : null);
const evDeId = () => (evDeF() || {}).id || '';
const evMult = () => ({ x3: 3, moitie: 0.5 })[evDeId()] || 1;
const evDePrix = () => {
  const D = evDeF();
  return !D || D.paye ? 1 : D.id == 'moins30' ? 0.7 : D.id == 'plus30' ? 1.3 : 1;
};
const evInverse = () => evDeId() == 'inverse' && !S.evDe.paye;
const evTurbo = () => evDeId() == 'turbo';
const evKazoo = () => evDeId() == 'kazoo';
const evValOn = () => evDeId() == 'valentin' && Date.now() - S.evDe.t < 3600e3;
const evCadOn = () => !!(S.evCad && S.evCad.code && !S.evCad.ok);
const evPiedsOn = () => !!(S.evPieds && !S.evPieds.ok);
const evDeLigne = ([id, b, ic, t, x]) =>
  `<div class="evdl ${b ? 'eok' : 'pg'}" data-id="${id}"><span>${ic}</span><div><b>${t}</b><small>${x}</small></div></div>`;
function evDeOffre() {
  if (!evt('de') || evDeF() || window.__evDe) return;
  window.__evDe = 1;
  let n = 0;
  const essai = () => {
    if (!evt('de') || evDeF()) return (window.__evDe = 0);
    if (!evLibre()) return ++n < 200 ? setTimeout(essai, 3000) : (window.__evDe = 0);
    window.__evDe = 0;
    popup(
      evCarte(
        'de',
        '🎲',
        'Le dé du destin',
        `<p>Aujourd’hui, c’est le dé qui décide de ta journée. Il a <b>20 faces</b> : 10 porte-bonheur… et 10 pièges. Voilà tout ce qui peut tomber :</p><div class="evd20" id="evde"><b>20</b></div><div class="evdls"><h4 class="eok">🍀 Porte-bonheur</h4>${EVDE.filter(x => x[1])
          .map(evDeLigne)
          .join('')}<h4 class="pg">💀 Pièges</h4>${EVDE.filter(x => !x[1])
          .map(evDeLigne)
          .join('')}</div><p id="evdet" class="muted">Tu n’as droit qu’à un seul lancer.</p>`,
        '<button id="evdeb" onclick="evDeLance()">🎲 Lancer le dé</button>'
      )
    );
  };
  setTimeout(essai, 4500);
}
function evDeLance() {
  if (evDeF()) return;
  const f = Math.floor(Math.random() * EVDE.length),
    [id, bon, ic, t, x] = EVDE[f];
  S.evDe = { k: evJour(), id, t: Date.now() };
  save();
  const b = document.getElementById('evdeb');
  if (b) b.disabled = true;
  const de = document.getElementById('evde'),
    L = [...document.querySelectorAll('.evdl')];
  if (de) de.classList.add('roule');
  // le dé roule : la lumière saute d'une ligne à l'autre de plus en plus lentement, puis s'arrête sur la face tirée
  let d = 60,
    pas = 0;
  const N = 26 + Math.floor(Math.random() * 6);
  const saute = () => {
    const k = pas < N ? Math.floor(Math.random() * EVDE.length) : f;
    L.forEach((e, j) => e.classList.toggle('lum', j == k));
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
      p.outerHTML = `<div class="evres ${bon ? 'eok' : 'piege'}"><span class="evres-ic">${ic}</span><div><small>${bon ? 'Porte-bonheur' : 'Piège'}</small><b>${t}</b><em>${x}</em></div></div>`;
    const suite = evDeApplique(id);
    if (b) b.outerHTML = suite || `<button onclick="closePop()">${bon ? 'Youpi 🎉' : 'Pfff… 😤'}</button>`;
    if (bon) confetti();
    try {
      SFX(bon ? 'win' : 'bad');
    } catch (_) {}
    slog('🎲', `Dé du destin : ${ic} ${t} (${x})`);
    evRender();
  };
  saute();
}
// l'effet de la face tirée ; peut renvoyer le bouton du bas de la carte
function evDeApplique(id) {
  const t = Date.now();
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
    S.bons.push({ id: 'jairaison', ic: '🏆', n: 'Bon « J’ai raison » : tu gagnes automatiquement notre prochaine dispute', used: false, at: t });
  if (id == 'amende') S.pts = Math.max(0, S.pts - 50);
  if (id == 'cadenas') S.evCad = { code: String(1000 + Math.floor(Math.random() * 9000)), ok: 0, t };
  if (id == 'pieds') S.evPieds = { t, ok: 0 };
  if (id == 'pickpocket') {
    // 3 attaques réparties dans le reste de la journée (au plus tard vers 23 h)
    const fin = new Date().setHours(23, 0, 0, 0),
      reste = Math.max(30 * 60e3, fin - t);
    S.evDe.pk = [0.08, 0.45, 0.85].map(r => t + reste * (r + Math.random() * 0.1));
    S.evDe.pkd = 0;
  }
  if (id == 'retour' && !evRetour()) S.evDe.ret = 1;
  save();
  hdr();
  if (id == 'kazoo')
    try {
      MUS.stop();
      bgm();
    } catch (_) {}
  if (id == 'bon') return '<button onclick="evBonChoix()">🎟️ Choisir mon bon</button>';
  if (id == 'picross') return `<button onclick="closePop();go('day',10)">🧩 Voir les niveaux</button><button class="alt" onclick="closePop()">Plus tard</button>`;
  if (id == 'colony') return `<button onclick="closePop();go('day',2)">🐜 Voir les niveaux</button><button class="alt" onclick="closePop()">Plus tard</button>`;
  return '';
}
// 🎟️ le bon gratuit : n'importe quel bon de la boutique (sauf le cadeau de Noël), une seule fois
const evBonsOffrables = () => CONTENU.bons;
function evBonChoix() {
  if (evDeId() != 'bon' || S.evDe.pris) return closePop();
  popup(
    `<h2>🎟️ Choisis ton bon offert</h2><div class="evbons">${evBonsOffrables()
      .map(x => `<button onclick="evBonPris('${x.id}')"><span>${x.ic}</span>${esc(x.n)}</button>`)
      .join('')}</div><button class="alt" onclick="closePop()">Plus tard</button>`
  );
}
function evBonPris(k) {
  const x = CONTENU.bons.find(s => s.id == k);
  if (!x || evDeId() != 'bon' || S.evDe.pris) return closePop();
  S.evDe.pris = k;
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
  S.evDe.ret = 0;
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
  `<h1>Boutique</h1><div class="panel center evcad"><div class="evcad-cad">🔐</div><h3>Fermé par le brigadier Gérald</h3><p>« J’ai mis un cadenas, par sécurité. Le code ? Je l’ai noté quelque part dans l’appli… en tout petit. Un chiffre par endroit. »</p><div class="evcad-in">${[0, 1, 2, 3]
    .map(i => `<input inputmode="numeric" maxlength="1" id="evc${i}" oninput="this.value=this.value.replace(/\\D/g,'');if(this.value&&this.nextElementSibling)this.nextElementSibling.focus()">`)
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
  const n = Math.floor((Date.now() - S.evDe.t) / 150e3);
  if (n != window.__evBlag && evLibre()) {
    window.__evBlag = n;
    toast('🤡 ' + EVBLAG[n % EVBLAG.length]);
  }
}
// 🦹 le pickpocket enragé : les attaques arrivent à l'heure prévue (dans la file des attaques, sans passer par le suivi)
function evPkTic() {
  const D = evDeF();
  if (!D || D.id != 'pickpocket' || !D.pk || typeof RCQ == 'undefined') return;
  const i = D.pkd || 0;
  if (i >= 3 || Date.now() < D.pk[i]) return;
  D.pkd = i + 1;
  save();
  RCQ.push({ k: 'de-pk-' + D.k + '-' + i, type: 'attack', local: 1, at: Date.now(), items: { pts: 20, scr: 15, gem: 1 } });
}
function evDeTic() {
  // face forcée depuis le menu triche : son effet s'applique une fois, après le redémarrage
  const D = evDeF();
  if (D && D.aFaire) {
    delete D.aFaire;
    save();
    const r = evDeApplique(D.id);
    if (r) popup(`<h2>🎲 ${EVDE.find(x => x[0] == D.id)[3]}</h2>${r}`);
    else toast('🎲 Face du dé : ' + EVDE.find(x => x[0] == D.id)[3]);
  }
  evValTic();
  evPkTic();
  evPiedsBan();
}

/* ----- 🎄 Marché de Noël : 5 décorations-souvenirs (en vente le jour du marché ; achetées, elles restent ; aucune étoile)
   Chacune a sa place, on peut toutes les activer en même temps :
   🌋 mcten   Tenerife : le fond (coucher de soleil sur le Teide au-dessus de la mer de nuages, étoiles, parapente, tortue)
              et l'aspect des cases (roche volcanique, mer turquoise, tampons des activités du voyage sur les cases ouvertes)
   🪴 mcplante la plante du premier message : grimpe autour de la grille, 2 feuilles par jour réussi, fleurit au 24e
   🧦 mcchaus nos chaussettes brodées C et V, accrochées en haut à droite
   🍕 mcpizza notre pizza des 1 an : quand une case s'ouvre, une étape de la pizza dans notre cuisine (mcPizza(), appelé par tapDay())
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
        .map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${c2}"/><circle cx="${a - r * 0.12}" cy="${b - r * 0.16}" r="${r * 0.86}" fill="${c1}"/>`)
        .join('')}</g>`,
    etoiles = Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 67 + 13) % 400}" cy="${(i * 113 + 7) % 360}" r="${i % 9 ? 0.8 : 1.7}" fill="#fff" opacity="${0.35 + (i % 4) * 0.17}"/>`).join(''),
    scin = Array.from({ length: 14 }, (_, i) => `<path d="M${(i * 97 + 40) % 400} ${(i * 61 + 30) % 300} m-4 0 h8 m-4 -4 v8" stroke="#fff" stroke-width=".9" opacity=".8"/>`).join('');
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
].map(p => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 30'>${p.replace(/"/g, "'")}</svg>`)}")`);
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
/* 🍕 Notre pizza des 1 an : à chaque case ouverte, une petite scène dans notre cuisine (un cadre au milieu de l'écran,
   fond assombri), une étape de la pizza à la fois, dans l'ordre : la pâte, la sauce, la mozzarella, le cœur de pepperoni,
   le four, la première part, le toast des 1 an (MCPZE ; l'étape suivante est gardée dans S.mcPzE). Environ 7 s, lentement ;
   un toucher ferme la scène. Les dessins sont des couches SVG (MCPZD) posées dans .mc-pz-sc et animées par element.animate
   (seulement transform et opacity). */
const MCPZD = {
  // le décor : carrelage crème en haut, plan de travail en bois en bas, planche ronde farinée
  fond: `<svg viewBox="0 0 320 320" preserveAspectRatio="none"><defs><pattern id="mzc" width="32" height="32" patternUnits="userSpaceOnUse"><rect width="32" height="32" fill="#f6ecd9"/><path d="M0 .5H32M.5 0V32" stroke="#e2d2b4" stroke-width="1.2"/></pattern><linearGradient id="mzb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9824e"/><stop offset="1" stop-color="#8a5a32"/></linearGradient><radialGradient id="mzl" cx=".5" cy=".2" r=".8"><stop offset="0" stop-color="#fff6d8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient></defs><rect width="320" height="150" fill="url(#mzc)"/><rect y="138" width="320" height="182" fill="url(#mzb)"/><rect y="136" width="320" height="8" fill="#6e4424"/>${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${160 + i * 18} Q160 ${154 + i * 18 + (i % 2) * 8} 320 ${162 + i * 18}" stroke="#7a4c28" stroke-width="1" fill="none" opacity=".35"/>`).join('')}<rect width="320" height="320" fill="url(#mzl)"/><g opacity=".85"><path d="M24 40 h34 v50 h-34z" fill="#fff" stroke="#c9b48c"/><text x="41" y="70" font-size="9" text-anchor="middle" fill="#a0522d" font-family="Georgia">FARINA</text><circle cx="290" cy="60" r="14" fill="#c23a22"/><path d="M290 46 q4 -8 10 -6" stroke="#2f7a3a" stroke-width="3" fill="none"/><circle cx="270" cy="74" r="10" fill="#d8452e"/></g></svg>`,
  planche: `<svg viewBox="0 0 220 220"><ellipse cx="110" cy="118" rx="106" ry="100" fill="#000" opacity=".22"/><circle cx="110" cy="110" r="104" fill="#d9a466"/><circle cx="110" cy="110" r="104" fill="none" stroke="#a8743c" stroke-width="6"/>${[30, 55, 80].map(r => `<circle cx="110" cy="110" r="${r}" fill="none" stroke="#c48c4e" stroke-width="1" opacity=".5"/>`).join('')}${Array.from({ length: 30 }, (_, i) => `<circle cx="${30 + ((i * 53) % 160)}" cy="${30 + ((i * 97) % 160)}" r="${1 + (i % 3)}" fill="#fff" opacity=".7"/>`).join('')}</svg>`,
  boule: `<svg viewBox="0 0 120 120"><ellipse cx="60" cy="96" rx="44" ry="10" fill="#000" opacity=".15"/><path d="M14 80 Q14 30 60 28 Q106 30 106 80 Q106 98 60 98 Q14 98 14 80Z" fill="#f4e2c0"/><ellipse cx="44" cy="50" rx="16" ry="9" fill="#fff" opacity=".55"/></svg>`,
  pate: `<svg viewBox="0 0 200 200"><circle cx="100" cy="102" r="92" fill="#000" opacity=".12"/><circle cx="100" cy="100" r="92" fill="#e9cf9e"/><circle cx="100" cy="100" r="80" fill="#f4e2c0"/><ellipse cx="70" cy="60" rx="30" ry="12" fill="#fff" opacity=".35" transform="rotate(-25 70 60)"/></svg>`,
  sauce: `<svg viewBox="0 0 200 200"><path d="M100 24 C140 22 176 52 177 98 C179 142 146 176 100 177 C54 178 22 146 23 100 C22 56 58 26 100 24Z" fill="#b8301e"/><path d="M100 34 C134 33 166 60 166 98 C167 138 138 166 100 167 C62 168 34 140 34 100 C33 62 64 35 100 34Z" fill="#d2412a"/>${[[70, 70], [130, 80], [90, 130], [140, 130], [60, 115]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#e8634a" opacity=".6"/>`).join('')}</svg>`,
  fromage: Array.from({ length: 9 }, (_, i) => {
    const a = i * 0.7 + 0.3,
      d = i ? 22 + (i % 3) * 18 : 0;
    return [100 + Math.cos(a) * d, 100 + Math.sin(a) * d];
  }),
  blob: `<svg viewBox="0 0 60 50"><path d="M6 26 Q4 8 26 6 Q48 2 54 20 Q60 40 36 44 Q10 48 6 26Z" fill="#fffaf0"/><path d="M14 22 Q14 12 26 12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M8 30 Q20 42 40 40" stroke="#f0e2c0" stroke-width="2" fill="none"/></svg>`,
  pep: `<svg viewBox="0 0 40 40"><circle cx="20" cy="21" r="17" fill="#6e1410" opacity=".35"/><circle cx="20" cy="20" r="16" fill="#a3241a"/><circle cx="20" cy="20" r="13" fill="#c53a2a"/>${[[14, 15], [25, 13], [17, 26], [27, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#7e1810"/>`).join('')}<ellipse cx="14" cy="13" rx="5" ry="2.6" fill="#ff9a86" opacity=".6"/></svg>`,
  basilic: `<svg viewBox="0 0 40 30"><path d="M2 15 Q18 -2 38 15 Q18 30 2 15Z" fill="#2f8a3a"/><path d="M4 15 H36" stroke="#7acb6a" stroke-width="1.4"/><path d="M12 15 L16 9 M20 15 L24 9 M12 15 L16 21 M20 15 L24 21" stroke="#7acb6a" stroke-width=".8"/></svg>`,
  cuit: `<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="92" fill="none" stroke="#b06a2a" stroke-width="12"/><circle cx="100" cy="100" r="96" fill="none" stroke="#8a4a1a" stroke-width="4" opacity=".6"/>${Array.from({ length: 14 }, (_, i) => {
    const a = i * 0.45,
      d = 30 + (i % 4) * 14;
    return `<ellipse cx="${100 + Math.cos(a) * d}" cy="${100 + Math.sin(a) * d}" rx="${4 + (i % 3) * 2}" ry="${3 + (i % 2) * 2}" fill="#c98a3a" opacity=".55"/>`;
  }).join('')}${Array.from({ length: 8 }, (_, i) => `<circle cx="${100 + Math.cos(i * 0.8) * 88}" cy="${100 + Math.sin(i * 0.8) * 88}" r="3" fill="#5a2a0a" opacity=".5"/>`).join('')}</svg>`,
  rouleau: `<svg viewBox="0 0 200 40"><rect x="0" y="14" width="30" height="12" rx="6" fill="#9a6a3a"/><rect x="170" y="14" width="30" height="12" rx="6" fill="#9a6a3a"/><rect x="26" y="4" width="148" height="32" rx="14" fill="#e0b47a"/><rect x="26" y="8" width="148" height="8" rx="4" fill="#f4d2a0"/><rect x="26" y="28" width="148" height="6" rx="3" fill="#b8844a" opacity=".6"/></svg>`,
  louche: `<svg viewBox="0 0 120 80"><path d="M10 10 L70 42" stroke="#9aa3ad" stroke-width="7" stroke-linecap="round"/><path d="M58 36 Q60 70 88 72 Q116 72 116 46 Z" fill="#b7c0c9"/><path d="M60 38 Q90 44 116 46" stroke="#e8edf2" stroke-width="3"/><path d="M70 44 Q92 50 112 50 Q108 64 90 66 Q74 64 70 44Z" fill="#c23a22"/></svg>`,
  farine: `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#fff" opacity=".8"/><circle cx="18" cy="22" r="14" fill="#fff" opacity=".7"/><circle cx="42" cy="36" r="16" fill="#fff" opacity=".6"/></svg>`,
  four: `<svg viewBox="0 0 320 260"><defs><radialGradient id="mzf" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#ffd27a"/><stop offset=".4" stop-color="#ff7a2a"/><stop offset="1" stop-color="#3a0e06"/></radialGradient></defs><path d="M10 260 V120 Q10 10 160 10 Q310 10 310 120 V260Z" fill="#a85a3a"/>${Array.from({ length: 6 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<rect x="${12 + c * 30 + (r % 2) * 15}" y="${30 + r * 36}" width="28" height="16" rx="2" fill="#b86a48" opacity=".7"/>`).join('')).join('')}<path d="M70 230 V150 Q70 90 160 90 Q250 90 250 150 V230Z" fill="#1a0a06"/><path d="M80 230 V152 Q80 100 160 100 Q240 100 240 152 V230Z" fill="url(#mzf)"/><rect x="40" y="226" width="240" height="20" rx="4" fill="#7a3a22"/></svg>`,
  flamme: `<svg viewBox="0 0 40 60"><path d="M20 58 Q2 46 10 28 Q14 18 12 6 Q26 16 28 28 Q32 20 30 12 Q42 30 34 46 Q30 56 20 58Z" fill="#ffb02a"/><path d="M20 56 Q10 48 15 36 Q18 30 17 22 Q26 32 25 42 Q28 38 27 32 Q34 44 28 52 Q25 56 20 56Z" fill="#ffe27a"/></svg>`,
  vapeur: `<svg viewBox="0 0 30 90"><path d="M15 88 Q4 70 15 52 Q26 34 15 16 Q10 8 14 2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/></svg>`,
  // une part de la pizza cuite (pointe en bas) avec sa garniture
  part: `<svg viewBox="0 0 100 110"><path d="M6 16 Q50 -6 94 16 L50 104Z" fill="#000" opacity=".15" transform="translate(2 4)"/><path d="M6 16 Q50 -6 94 16 L50 104Z" fill="#d2412a"/><path d="M12 20 Q50 4 88 20 L50 96Z" fill="#fff3d0"/><path d="M4 14 Q50 -8 96 14 L94 24 Q50 4 6 24Z" fill="#c07a34"/><circle cx="40" cy="36" r="9" fill="#c53a2a"/><circle cx="62" cy="44" r="8" fill="#c53a2a"/><circle cx="50" cy="66" r="7" fill="#c53a2a"/><path d="M58 28 Q64 22 70 28 Q64 32 58 28Z" fill="#2f8a3a"/><path d="M46 96 Q48 106 50 110 Q52 106 54 96" fill="#fff3d0"/></svg>`,
  fil: `<svg viewBox="0 0 20 100" preserveAspectRatio="none"><path d="M4 0 Q10 50 8 100 H12 Q10 50 16 0Z" fill="#fff6dc"/></svg>`,
  coeur: `<svg viewBox="0 0 40 36"><path d="M20 34 C-6 16 4 -4 20 8 C36 -4 46 16 20 34Z" fill="#e8405a"/><path d="M10 10 Q12 6 16 8" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/></svg>`
};
// les 7 étapes : [titre de l'étape, nom de la scène]
const MCPZE = [
  ['La pâte', 'pate'],
  ['La sauce tomate', 'sauce'],
  ['La mozzarella', 'fromage'],
  ['Un cœur de pepperoni', 'coeur'],
  ['Au four', 'four'],
  ['La première part', 'part'],
  ['Le toast des 1 an', 'trinque']
];
// une couche de la scène : un dessin posé en (x, y, largeur) en % du cadre, centré
function mcCouche(sc, svg, x, y, w, h) {
  const e = document.createElement('i');
  e.style.left = x - w / 2 + '%';
  e.style.top = y - (h || w) / 2 + '%';
  e.style.width = w + '%';
  e.style.height = (h || w) + '%';
  e.innerHTML = svg;
  sc.appendChild(e);
  return e;
}
// animation douce par images clés {x, y, r, s, sx, sy, o, t (0..1)} ; x, y en % de la taille de la couche
const mcAnim = (e, K, dur, delay = 0, ease = 'cubic-bezier(.45,.05,.35,1)') =>
  e.animate(
    K.map(k => ({
      transform: `translate(${k.x || 0}%,${k.y || 0}%) rotate(${k.r || 0}deg) scale(${(k.s ?? 1) * (k.sx ?? 1)},${(k.s ?? 1) * (k.sy ?? 1)})`,
      opacity: k.o ?? 1,
      ...(k.t != null ? { offset: k.t } : {})
    })),
    { duration: dur, delay, easing: ease, fill: 'both' }
  );
// la pizza dans l'état d'une étape (n = nombre d'étapes déjà faites), au centre de la planche
function mcPizzaEtat(sc, n) {
  const P = {};
  if (n >= 1) P.pate = mcCouche(sc, MCPZD.pate, 50, 64, 56);
  if (n >= 2) P.sauce = mcCouche(sc, MCPZD.sauce, 50, 64, 56);
  if (n >= 3) P.fromage = MCPZD.fromage.map(([x, y]) => mcCouche(sc, MCPZD.blob, 50 + ((x - 100) / 200) * 56, 64 + ((y - 100) / 200) * 56, 12, 10));
  if (n >= 4) P.pep = mcCoeurPep().map(([x, y]) => mcCouche(sc, MCPZD.pep, x, y, 7.5));
  if (n >= 5) P.cuit = mcCouche(sc, MCPZD.cuit, 50, 64, 56);
  return P;
}
// les places des pepperoni, en forme de cœur au milieu de la pizza
const mcCoeurPep = () =>
  Array.from({ length: 12 }, (_, i) => {
    const u = (i / 12) * 6.283;
    return [50 + 16 * Math.sin(u) ** 3 * 1.05, 62 - (13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)) * 1.05];
  });
const MCPZSC = {
  pate(sc) {
    const b = mcCouche(sc, MCPZD.boule, 50, 60, 30);
    mcAnim(b, [{ y: -60, o: 0 }, { y: 0, t: 0.12 }, { sy: 0.8, sx: 1.15, t: 0.18 }, { t: 0.24 }, { sx: 1.7, sy: 0.55, t: 0.55 }, { sx: 1.9, sy: 0.4, o: 0, t: 0.62 }, { sx: 1.9, sy: 0.4, o: 0 }], 7000);
    const p = mcCouche(sc, MCPZD.pate, 50, 64, 56);
    mcAnim(p, [{ s: 0.5, o: 0 }, { s: 0.5, o: 0, t: 0.5 }, { s: 0.8, t: 0.62 }, { s: 1, t: 0.85 }, { s: 1 }], 7000);
    const r = mcCouche(sc, MCPZD.rouleau, 50, 64, 70, 14);
    mcAnim(r, [{ y: -400, o: 0 }, { y: -400, o: 0, t: 0.2 }, { y: -60, t: 0.3 }, { y: 80, r: 3, t: 0.42 }, { y: -80, r: -3, t: 0.54 }, { y: 90, r: 3, t: 0.66 }, { y: -70, t: 0.78 }, { y: -500, o: 0, t: 0.9 }, { y: -500, o: 0 }], 7000);
    [20, 80, 35, 65].forEach((x, i) => {
      const f = mcCouche(sc, MCPZD.farine, x, 70, 16);
      mcAnim(f, [{ s: 0.2, o: 0 }, { s: 0.2, o: 0, t: 0.15 + i * 0.12 }, { s: 1, o: 0.9, t: 0.22 + i * 0.12 }, { s: 1.6, y: -40, o: 0, t: 0.4 + i * 0.12 }, { o: 0 }], 7000);
    });
  },
  sauce(sc) {
    mcPizzaEtat(sc, 1);
    const s = mcCouche(sc, MCPZD.sauce, 50, 64, 56);
    mcAnim(s, [{ s: 0, r: -200, o: 0 }, { s: 0, r: -200, o: 0, t: 0.15 }, { s: 0.35, r: -120, t: 0.3 }, { s: 0.7, r: -40, t: 0.55 }, { s: 1, r: 0, t: 0.75 }, { s: 1 }], 7000);
    const l = mcCouche(sc, MCPZD.louche, 58, 52, 34, 23);
    const K = [{ x: 80, y: -200, o: 0 }, { x: 0, y: 0, t: 0.15 }];
    for (let i = 1; i <= 10; i++) {
      const a = i * 1.5,
        r = 10 + i * 9;
      K.push({ x: Math.cos(a) * r * 0.9, y: Math.sin(a) * r * 1.3, r: Math.sin(a) * 8, t: 0.15 + i * 0.06 });
    }
    K.push({ x: 120, y: -260, o: 0, t: 0.85 }, { x: 120, y: -260, o: 0 });
    mcAnim(l, K, 7000);
  },
  fromage(sc) {
    mcPizzaEtat(sc, 2);
    MCPZD.fromage.forEach(([x, y], i) => {
      const e = mcCouche(sc, MCPZD.blob, 50 + ((x - 100) / 200) * 56, 64 + ((y - 100) / 200) * 56, 12, 10),
        t0 = 0.1 + i * 0.075;
      mcAnim(e, [{ y: -500, r: -30, o: 0 }, { y: -500, r: -30, o: 0, t: t0 }, { y: 0, r: 0, sy: 1.1, sx: 0.9, t: t0 + 0.1 }, { sy: 0.7, sx: 1.25, t: t0 + 0.13 }, { sy: 1, sx: 1.1, t: t0 + 0.18 }, { sx: 1.15, sy: 1.05 }], 7000);
    });
  },
  coeur(sc) {
    mcPizzaEtat(sc, 3);
    mcCoeurPep().forEach(([x, y], i) => {
      const e = mcCouche(sc, MCPZD.pep, x, y, 7.5),
        t0 = 0.1 + i * 0.05,
        a = i * 0.52;
      mcAnim(e, [{ x: Math.cos(a) * 600, y: Math.sin(a) * 600 - 300, r: 360, o: 0 }, { x: Math.cos(a) * 600, y: Math.sin(a) * 600 - 300, r: 360, o: 0, t: t0 }, { r: 0, s: 1.2, t: t0 + 0.14 }, { s: 1, t: t0 + 0.2 }, { s: 1 }], 7000);
    });
    [[40, 50], [62, 76], [66, 52]].forEach(([x, y], i) => {
      const e = mcCouche(sc, MCPZD.basilic, x, y, 9, 7);
      mcAnim(e, [{ y: -700, r: -200, o: 0 }, { y: -700, r: -200, o: 0, t: 0.72 + i * 0.05 }, { y: 0, r: 20 + i * 30, t: 0.86 + i * 0.04 }, { r: 20 + i * 30 }], 7000);
    });
    const c = mcCouche(sc, MCPZD.coeur, 50, 30, 14, 12);
    mcAnim(c, [{ s: 0, o: 0 }, { s: 0, o: 0, t: 0.75 }, { s: 1.3, t: 0.82 }, { s: 1, y: -30, t: 0.9 }, { s: 1, y: -60, o: 0 }], 7000);
  },
  four(sc) {
    const f = mcCouche(sc, MCPZD.four, 50, 44, 92, 75);
    mcAnim(f, [{ o: 0, y: -10 }, { o: 1, y: 0, t: 0.1 }, { t: 0.85 }, { o: 0 }], 7000);
    [40, 50, 60].forEach((x, i) => {
      const e = mcCouche(sc, MCPZD.flamme, x, 66, 9, 13);
      mcAnim(e, [{ o: 0, s: 0.6 }, { o: 0, t: 0.1 }, { o: 1, s: 1, t: 0.15 }, { sy: 1.2, t: 0.3 + i * 0.02 }, { sy: 0.9, t: 0.45 }, { sy: 1.25, t: 0.6 }, { sy: 1, t: 0.75 }, { o: 0, t: 0.85 }, { o: 0 }], 7000);
    });
    const g = document.createElement('div');
    g.className = 'mc-pz-pz';
    sc.appendChild(g);
    const P = mcPizzaEtat(g, 4),
      cuit = mcCouche(g, MCPZD.cuit, 50, 64, 56);
    mcAnim(cuit, [{ o: 0 }, { o: 0, t: 0.55 }, { o: 1, t: 0.65 }, { o: 1 }], 7000);
    mcAnim(g, [{ y: 0 }, { y: 0, t: 0.15 }, { y: -6, s: 0.55, o: 0.6, t: 0.32 }, { y: -6, s: 0.55, o: 0.15, t: 0.42 }, { y: -6, s: 0.55, o: 0.15, t: 0.55 }, { y: 0, s: 1, o: 1, t: 0.72 }, { y: 0, s: 1 }], 7000);
    [40, 52, 62].forEach((x, i) => {
      const v = mcCouche(sc, MCPZD.vapeur, x, 44, 6, 20);
      mcAnim(v, [{ o: 0 }, { o: 0, t: 0.72 + i * 0.03 }, { o: 0.9, y: 0, t: 0.8 + i * 0.03 }, { o: 0, y: -40, sx: 1.4 }], 7000);
    });
  },
  part(sc) {
    const P = mcPizzaEtat(sc, 5);
    // le trou laissé par la part
    const trou = mcCouche(sc, `<svg viewBox="0 0 200 200"><path d="M100 100 L110.1 3.5 L116.8 4.5 L123.5 5.9 L130.0 7.7 L136.3 10.1 L142.5 12.8 L148.5 16.0 L154.2 19.6 L159.7 23.6 L164.9 27.9 L169.8 32.6 L174.3 37.6 L178.5 43.0Z" fill="#d9a466"/><path d="M100 100 L110.1 3.5 L116.8 4.5 L123.5 5.9 L130.0 7.7 L136.3 10.1 L142.5 12.8 L148.5 16.0 L154.2 19.6 L159.7 23.6 L164.9 27.9 L169.8 32.6 L174.3 37.6 L178.5 43.0Z" fill="#000" opacity=".12"/></svg>`, 50, 64, 56);
    mcAnim(trou, [{ o: 0 }, { o: 0, t: 0.28 }, { o: 1, t: 0.34 }, { o: 1 }], 7000);
    // la part se soulève avec ses fils de fromage
    const pp = mcCouche(sc, MCPZD.part, 61, 52, 26, 29);
    mcAnim(pp, [{ r: 30, o: 0 }, { r: 30, o: 0, t: 0.12 }, { r: 30, o: 1, t: 0.15 }, { r: 30, t: 0.3 }, { x: 20, y: -60, r: 22, t: 0.62 }, { x: 30, y: -70, r: 18, t: 0.8 }, { x: 30, y: -70, r: 18 }], 7000);
    [0, 1, 2].forEach(i => {
      const f = mcCouche(sc, MCPZD.fil, 57 + i * 3, 58, 2.5, 10);
      f.style.transformOrigin = '50% 100%';
      mcAnim(f, [{ o: 0 }, { o: 0, t: 0.3 }, { o: 1, sy: 0.2, t: 0.33 }, { sy: 2.6 + i * 0.3, t: 0.62 }, { sy: 3.4, o: 1, t: 0.74 + i * 0.02 }, { sy: 0.1, y: -300, o: 0, t: 0.82 }, { o: 0 }], 7000);
    });
    [44, 56].forEach((x, i) => {
      const v = mcCouche(sc, MCPZD.vapeur, x, 44, 6, 20);
      mcAnim(v, [{ o: 0 }, { o: 0, t: 0.2 + i * 0.1 }, { o: 0.8, t: 0.35 + i * 0.1 }, { o: 0, y: -40, sx: 1.3, t: 0.7 + i * 0.1 }, { o: 0 }], 7000);
    });
  },
  trinque(sc) {
    mcPizzaEtat(sc, 5);
    const g = mcCouche(sc, MCPZD.part, 38, 46, 24, 27),
      d = mcCouche(sc, MCPZD.part, 62, 46, 24, 27);
    mcAnim(g, [{ x: -200, y: 30, r: -60, o: 0 }, { x: -200, y: 30, r: -60, o: 0, t: 0.1 }, { x: 0, y: 0, r: 20, t: 0.4 }, { x: 20, r: 32, t: 0.48 }, { x: 0, r: 20, t: 0.56 }, { x: 18, r: 30, t: 0.64 }, { x: 0, r: 20, t: 0.72 }, { r: 20 }], 7000);
    mcAnim(d, [{ x: 200, y: 30, r: 60, o: 0 }, { x: 200, y: 30, r: 60, o: 0, t: 0.1 }, { x: 0, y: 0, r: -20, t: 0.4 }, { x: -20, r: -32, t: 0.48 }, { x: 0, r: -20, t: 0.56 }, { x: -18, r: -30, t: 0.64 }, { x: 0, r: -20, t: 0.72 }, { r: -20 }], 7000);
    for (let i = 0; i < 9; i++) {
      const a = -1.57 + (i - 4) * 0.35,
        c = mcCouche(sc, MCPZD.coeur, 50, 34, 7 + (i % 3) * 2, 6 + (i % 3) * 2);
      mcAnim(c, [{ s: 0, o: 0 }, { s: 0, o: 0, t: 0.47 + (i % 3) * 0.02 }, { s: 1, o: 1, t: 0.55 }, { x: Math.cos(a) * 260, y: Math.sin(a) * 300, s: 0.8, o: 0, t: 0.95 }, { o: 0 }], 7000);
    }
  }
};
// apercu = triche « revoir l'ouverture des cases » : les étapes défilent sans toucher à la partie
function mcPizza(apercu) {
  if (!mcOn('mcpizza') || document.querySelector('.mc-pz')) return;
  const c = apercu ? (window.__mcPzA = (window.__mcPzA || 0) + 1) - 1 : S.mcPzE || 0,
    n = c % MCPZE.length,
    [titre, k] = MCPZE[n];
  if (!apercu) {
    S.mcPzE = c + 1;
    save();
  }
  const L = document.createElement('div');
  L.className = 'mc-pz';
  L.innerHTML = `<div class="mc-pz-cadre"><div class="mc-pz-sc">${`<i class="mc-pz-fond" style="left:0;top:0;width:100%;height:100%">${MCPZD.fond}</i>`}</div><div class="mc-pz-leg"><small>🍕 Notre pizza des 1 an · étape ${n + 1} / ${MCPZE.length}</small><b>${titre}</b>${n == MCPZE.length - 1 ? '<em>Buon anniversario, amore ❤️</em>' : ''}</div></div>`;
  const sc = L.querySelector('.mc-pz-sc');
  if (k != 'four') mcCouche(sc, MCPZD.planche, 50, 64, 70);
  try {
    MCPZSC[k](sc);
  } catch (_) {}
  const fin = () => {
    if (!L.isConnected) return;
    L.classList.add('part');
    setTimeout(() => L.remove(), 600);
  };
  L.onclick = fin;
  document.body.appendChild(L);
  try {
    SFX('open');
  } catch (_) {}
  setTimeout(() => {
    try {
      SFX('perfect');
    } catch (_) {}
  }, 4800);
  setTimeout(fin, 7600);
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
  [15, 'marche', '🎄', 'Marché de Noël'],
  [17, 'vacances', '🏖️', 'Valentin en vacances'],
  [18, 'cadeau', '🎁', 'Le cadeau de Noël arrive dans la boutique'],
  [19, 'de', '🎲', 'Dé du destin'],
  [21, 'bebe', '👶', 'Mode bébé (Pépin junior)'],
  [22, 'panne', '⚡', 'Panne de courant (21 h → minuit)']
];
function evAdmin() {
  const [, , j] = today(),
    ev = d => EVCAL.find(x => x[0] == d);
  return `<div class="evadm"><div class="evadm-h"><b>🎉 Événements spéciaux</b><small>${EVF ? `Forcé sur cet appareil : <b>${EVF}</b>` : 'Date réelle'}</small></div><div class="evadm-cal">${['L', 'M', 'M', 'J', 'V', 'S', 'D']
    .map(x => `<span class="evadm-j">${x}</span>`)
    .join('')}${Array.from({ length: 21 }, (_, i) => {
    const d = 7 + i,
      e = ev(d);
    return `<button class="evadm-c${e ? ' ev' : ''}${d == j ? ' auj' : ''}${e && EVF == e[1] ? ' on' : ''}" ${e ? `onclick="evForce('${e[1]}')"` : 'disabled'}><small>${d}</small>${e ? `<i>${e[2]}</i>` : ''}</button>`;
  }).join('')}</div><div class="evadm-l">${EVCAL.filter(x => x[3])
    .map(([d, id, ic, n]) => `<button class="sm ${EVF == id ? '' : 'alt'}" onclick="evForce('${id}')">${ic} ${n}</button>`)
    .join('')}</div>${EVF ? `<button onclick="evForce('')">↩️ Revenir à la date réelle</button>` : ''}<p class="muted" style="font-size:.78rem;margin:6px 0 0">Touche un jour pour lancer l’événement sur cet appareil (l’appli redémarre). Il est remis à zéro pour pouvoir le revoir.</p><div class="evadm-h" style="margin-top:12px"><b>🎲 Tester une face du dé</b><small>${evDeId() ? `En cours : <b>${evDeId()}</b>` : 'Aucune'}</small></div><div class="evadm-l">${EVDE.map(
    ([id, b, ic, t]) => `<button class="sm ${evDeId() == id ? '' : 'alt'}" style="${b ? '' : 'color:#c8203a'}" onclick="evDeForce('${id}')">${ic} ${t}</button>`
  ).join('')}</div><button onclick="evDeForce('')">🧹 Annuler les effets du dé (cadenas, pieds…)</button><p class="muted" style="font-size:.78rem;margin:6px 0 0">Sur cet appareil seulement : l’appli redémarre sur le jour du dé avec la face choisie, comme si le dé était tombé dessus. Les packs de niveaux gagnés restent débloqués.</p></div>`;
}
// menu triche : appliquer une face précise du dé (l'effet est appliqué au redémarrage, par evDeTic()), ou tout annuler
function evDeForce(id) {
  if (!id) {
    S.evDe = null;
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
  S.evDe = { k: evJour(), id, t: Date.now(), aFaire: 1 };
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
    if (id == 'panne') (S.evPanne = 0), (EVPJ = null);
    if (id == 'de') S.evDe = null;
    if (id == 'bebe' && S.story) S.story.bebe = 0;
    if (id == 'soldes') S.solVu = [];
  }
  save();
  try {
    slog('🎉', id ? 'Triche : événement forcé « ' + id + ' »' : 'Triche : événements à la date réelle');
  } catch (_) {}
  location.reload();
}
