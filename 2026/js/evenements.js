/* ---------- Événements spéciaux (se lancent tout seuls à leur date, heure de Paris) ----------
   Validés par Valentin. Chaque événement : une annonce une fois (S.evVu), puis son effet.
   Pour essayer : menu triche (mode admin) → « 🎉 Événements spéciaux » (petit calendrier, gardé sur l'appareil dans
   avent_evt), ou dans la version de test &evt=<id> dans l'adresse (ex. 2026/?test&evt=neige).
   neige    ven. 11 : tempête de neige : mini-jeu « Déneige la voiture de Pépin » (js/evenements-neige.js, S.evNg)
   casino   dim. 13 : Happy Hour, casino ouvert en avant-première, gains doublés jusqu'à 100 ⭐ de bonus
   marche   mar. 15 : Marché de Noël dans la boutique (5 décos-souvenirs dans SHOP, marche: 1 : Tenerife, la plante, les chaussettes, la pluie de pizzas, Paris avec Mario)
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
    'Pour une seule journée, un chalet s’installe dans la boutique avec <b>5 décorations-souvenirs</b> : Tenerife, la plante de notre premier message, nos chaussettes brodées, la pluie de pizzas de nos 1 an et Paris avec « Mario ». Elles transforment ton calendrier, et tu peux toutes les mettre en même temps.<br>Achetées, elles restent à toi. Demain, le chalet repart…',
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
   🍕 mcpizza la pluie de pizzas (nos 1 an) : quand une case s'ouvre (mcPizza(), appelé par tapDay())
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
/* 🍕 La pluie de pizzas (nos 1 an) : à chaque case ouverte, un spectacle tiré au hasard dans une bibliothèque de 7
   (MCPZSC : pluie, pizzaiolo, livraison, tornade, roue géante, cœur des 1 an, fontaine), jamais deux fois le même de suite.
   Les pizzas viennent de mcPz(type) (margherita, pepperoni, 4 fromages, végétarienne, hawaïenne, en cœur) et les parts de
   mcPart(type). Tout bouge par element.animate (seulement transform et opacity), dans une couche .mc-pz retirée à la fin. */
const MCPZT = ['marg', 'pep', 'fro', 'veg', 'haw'];
let mcPzN = 0;
// les garnitures d'une pizza, dans un disque de rayon r centré en (50, 50) ; s = graine pour varier les positions
function mcGarni(t, r, s) {
  const pts = Array.from({ length: 9 }, (_, i) => {
    const a = i * 2.4 + s,
      d = r * (0.25 + ((i * 37 + s * 13) % 70) / 100);
    return [50 + Math.cos(a) * d, 50 + Math.sin(a) * d, i];
  });
  return pts
    .map(([x, y, i]) => {
      const rot = `transform="rotate(${i * 47 + s * 30} ${x} ${y})"`;
      if (t == 'pep')
        return `<circle cx="${x}" cy="${y}" r="6.2" fill="#8e1d16"/><circle cx="${x}" cy="${y}" r="5" fill="#c2352a"/><circle cx="${x - 1.8}" cy="${y - 1.8}" r="1.4" fill="#ff8f7f" opacity=".8"/>${i % 3 ? '' : `<circle cx="${x + 2}" cy="${y + 1}" r=".8" fill="#5a0d08"/>`}`;
      if (t == 'marg')
        return i % 3 == 2
          ? `<path d="M${x - 5} ${y} Q${x} ${y - 6} ${x + 5} ${y} Q${x} ${y + 4} ${x - 5} ${y}Z" fill="#2f8a3a" ${rot}/><path d="M${x - 4} ${y} H${x + 4}" stroke="#7acb6a" stroke-width=".7" ${rot}/>`
          : `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="5" fill="#fff9ea" ${rot}/><ellipse cx="${x - 1.5}" cy="${y - 1.5}" rx="2.5" ry="1.6" fill="#fff" ${rot}/>`;
      if (t == 'fro')
        return `<path d="M${x - 6} ${y - 2} Q${x - 2} ${y - 7} ${x + 5} ${y - 3} Q${x + 7} ${y + 4} ${x} ${y + 5} Q${x - 7} ${y + 4} ${x - 6} ${y - 2}Z" fill="${['#fff6d8', '#ffe08a', '#e8eef5', '#f5d06a'][i % 4]}" ${rot}/>${i % 4 == 2 ? `<circle cx="${x + 1}" cy="${y}" r="1.2" fill="#6a8aa8"/><circle cx="${x - 2}" cy="${y + 2}" r=".9" fill="#6a8aa8"/>` : ''}`;
      if (t == 'veg')
        return i % 3 == 0
          ? `<path d="M${x - 6} ${y} Q${x} ${y - 5} ${x + 6} ${y}" stroke="${i % 2 ? '#2f9a3a' : '#e03a2a'}" stroke-width="2.6" fill="none" stroke-linecap="round" ${rot}/>`
          : i % 3 == 1
            ? `<path d="M${x - 4} ${y + 1} Q${x - 4} ${y - 5} ${x} ${y - 5} Q${x + 4} ${y - 5} ${x + 4} ${y + 1}Z" fill="#c8b49a" ${rot}/><rect x="${x - 1.2}" y="${y}" width="2.4" height="3" fill="#b09a7a" ${rot}/>`
            : `<circle cx="${x}" cy="${y}" r="3.4" fill="#1e1e22"/><circle cx="${x}" cy="${y}" r="1.3" fill="#ffe6a0"/>`;
      // hawaïenne : jambon et ananas
      return i % 2
        ? `<rect x="${x - 5}" y="${y - 4}" width="10" height="8" rx="2" fill="#f2a0a8" ${rot}/><rect x="${x - 3.5}" y="${y - 2.5}" width="4" height="2" rx="1" fill="#f8c4c8" ${rot}/>`
        : `<path d="M${x - 5} ${y + 3} L${x} ${y - 5} L${x + 5} ${y + 3}Z" fill="#ffd83a" ${rot}/><path d="M${x - 2} ${y} H${x + 2}" stroke="#e0a810" stroke-width=".8" ${rot}/>`;
    })
    .join('');
}
// une pizza entière (ou en cœur pour 'coeur')
function mcPz(t) {
  const k = ++mcPzN,
    coeur = t == 'coeur',
    tt = coeur ? 'pep' : t,
    sauce = tt == 'fro' ? '#ffe9b0' : '#c23a22',
    forme = coeur
      ? d => `<path d="M50 ${90 - d} C${50 - 46 + d} ${68 - d * 0.4} ${4 + d} ${36} ${27} ${12 + d * 0.6} C${38} ${4 + d} ${48} ${12 + d} 50 ${22 + d * 0.5} C52 ${12 + d} ${62} ${4 + d} ${73} ${12 + d * 0.6} C${96 - d} 36 ${96 - d} ${68 - d * 0.4} 50 ${90 - d}Z"`
      : d => `<circle cx="50" cy="50" r="${48 - d}"`;
  return `<svg viewBox="0 0 100 100"><defs><radialGradient id="mpz${k}" cx=".45" cy=".4" r=".6"><stop offset=".7" stop-color="#eaa64e"/><stop offset=".9" stop-color="#c9782a"/><stop offset="1" stop-color="#8a4a1a"/></radialGradient></defs>${forme(0)} fill="#000" opacity=".2" transform="translate(1.5 2.5)"/>${forme(0)} fill="url(#mpz${k})"/>${forme(7)} fill="${sauce}"/>${
    tt == 'fro' ? '' : `${forme(10)} fill="#ffe6a0" opacity=".92"/>`
  }${mcGarni(tt, coeur ? 22 : 30, k % 7)}<ellipse cx="34" cy="28" rx="12" ry="5" fill="#fff" opacity=".18" transform="rotate(-30 34 28)"/></svg>`;
}
// une part de pizza (pointe en bas), avec un fil de fromage qui pend
function mcPart(t) {
  const k = ++mcPzN;
  return `<svg viewBox="0 0 100 110"><defs><linearGradient id="mpp${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d98a3a"/><stop offset="1" stop-color="#9a5420"/></linearGradient></defs><path d="M8 18 Q50 0 92 18 L50 100Z" fill="#000" opacity=".18" transform="translate(2 3)"/><path d="M8 18 Q50 0 92 18 L50 100Z" fill="${t == 'fro' ? '#ffe9b0' : '#c23a22'}"/><path d="M14 22 Q50 8 86 22 L50 92Z" fill="#ffe6a0"/><path d="M6 16 Q50 -4 94 16 L92 24 Q50 6 8 24Z" fill="url(#mpp${k})"/><clipPath id="mpc${k}"><path d="M14 22 Q50 8 86 22 L50 92Z"/></clipPath><g clip-path="url(#mpc${k})"><g transform="translate(50 44) scale(.75) translate(-50 -50)">${mcGarni(t, 30, k % 5)}</g></g><path d="M46 94 Q48 104 50 108 Q52 104 54 94" fill="#ffe6a0"/></svg>`;
}
const MCBOITE = `<svg viewBox="0 0 120 70"><path d="M4 30 L60 14 L116 30 L60 46Z" fill="#e9d3a8"/><path d="M4 30 V48 L60 64 V46Z" fill="#c9a874"/><path d="M116 30 V48 L60 64 V46Z" fill="#b8955e"/><path d="M38 28 Q60 20 82 28 Q60 36 38 28Z" fill="#c23a22" opacity=".85"/><text x="60" y="31.5" font-size="7" font-weight="900" fill="#fff" text-anchor="middle" font-family="Georgia" transform="skewX(-12) translate(6 0)">PIZZA</text></svg>`;
const MCSCOOT = `<svg viewBox="0 0 140 90"><circle cx="30" cy="72" r="14" fill="#222"/><circle cx="30" cy="72" r="6" fill="#999"/><circle cx="110" cy="72" r="14" fill="#222"/><circle cx="110" cy="72" r="6" fill="#999"/><path d="M18 60 Q30 40 60 46 L92 46 Q104 30 112 34 L120 58 Q100 64 80 62 L40 64Z" fill="#c8203a"/><path d="M106 34 L114 14 L124 14" stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="20" y="26" width="34" height="22" rx="3" fill="#e9d3a8" stroke="#b8955e" stroke-width="2"/><text x="37" y="41" font-size="8" font-weight="900" fill="#c23a22" text-anchor="middle">PIZZA</text><circle cx="78" cy="18" r="9" fill="#f2c8a0"/><path d="M68 16 Q78 4 88 16Z" fill="#2a8a3a"/><path d="M72 22 Q78 26 84 22" stroke="#4a2a1a" stroke-width="2" fill="none"/><path d="M70 28 L66 48 L90 48 L86 28Z" fill="#fff"/><path d="M80 34 L96 38" stroke="#f2c8a0" stroke-width="5" stroke-linecap="round"/></svg>`;
// un élément dans la couche, avec sa taille (px) et son contenu ; centré sur (x, y)
function mcPzEl(L, html, w, x, y, cls) {
  const e = document.createElement('i');
  e.className = cls || '';
  e.style.width = w + 'px';
  e.style.height = w + 'px';
  e.style.left = x - w / 2 + 'px';
  e.style.top = y - w / 2 + 'px';
  e.innerHTML = html;
  L.appendChild(e);
  return e;
}
// une animation par images clés [x, y, rotation, échelle, opacité] (x, y = déplacement en px)
const mcAn = (e, K, dur, delay = 0, ease = 'linear') =>
  e.animate(
    K.map(([x, y, r, s, o, off]) => ({
      transform: `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`,
      opacity: o,
      ...(off != null ? { offset: off } : {})
    })),
    { duration: dur, delay, easing: ease, fill: 'both' }
  );
const mcPzTxt = (L, t, y, delay, coul) => {
  const e = document.createElement('em');
  e.textContent = t;
  e.style.top = y + 'px';
  if (coul) e.style.setProperty('--c', coul);
  L.appendChild(e);
  e.animate(
    [
      { transform: 'translate(-50%,-50%) scale(0) rotate(-20deg)', opacity: 0 },
      { transform: 'translate(-50%,-50%) scale(1.25) rotate(-6deg)', opacity: 1, offset: 0.25 },
      { transform: 'translate(-50%,-50%) scale(1) rotate(-8deg)', opacity: 1, offset: 0.4 },
      { transform: 'translate(-50%,-50%) scale(1) rotate(-8deg)', opacity: 1, offset: 0.85 },
      { transform: 'translate(-50%,-50%) scale(1.1) rotate(-8deg)', opacity: 0 }
    ],
    { duration: 2200, delay, fill: 'both', easing: 'ease-out' }
  );
};
// des petits morceaux (garnitures, fromage) qui éclatent depuis (x, y)
function mcEclats(L, x, y, n, delay, force = 160) {
  const C = ['#c2352a', '#fff9ea', '#2f8a3a', '#ffd83a', '#eaa64e', '#f2a0a8'];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + Math.random() * 0.4,
      d = force * (0.5 + Math.random() * 0.7),
      e = mcPzEl(L, `<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="${3 + (i % 3)}" fill="${C[i % C.length]}"/></svg>`, 10 + (i % 3) * 4, x, y);
    mcAn(
      e,
      [
        [0, 0, 0, 0.4, 1],
        [Math.cos(a) * d * 0.7, Math.sin(a) * d * 0.7 - 40, 180, 1, 1, 0.5],
        [Math.cos(a) * d, Math.sin(a) * d + 120, 360, 0.8, 0]
      ],
      1100,
      delay,
      'cubic-bezier(.2,.7,.4,1)'
    );
  }
}
const MCPZSC = {
  // 🌧️ la pluie : pizzas et parts de toutes sortes, qui tournent, se balancent et rebondissent en bas
  pluie(L, W, H) {
    for (let i = 0; i < 24; i++) {
      const t = MCPZT[i % 5],
        part = i % 3 == 1,
        w = part ? 56 + (i % 4) * 10 : 70 + (i % 5) * 14,
        x = ((i * 137) % 100) / 100 * W,
        sw = (i % 2 ? 1 : -1) * (20 + (i % 4) * 12),
        e = mcPzEl(L, part ? mcPart(t) : mcPz(t), w, x, -w);
      mcAn(
        e,
        [
          [0, 0, 0, 1, 1],
          [sw, H * 0.45, (i % 2 ? 1 : -1) * 160, 1, 1, 0.45],
          [-sw * 0.5, H + 30, (i % 2 ? 1 : -1) * 300, 1, 1, 0.8],
          [-sw * 0.3, H - 10, (i % 2 ? 1 : -1) * 320, 1, 1, 0.88],
          [-sw * 0.2, H + w, (i % 2 ? 1 : -1) * 340, 1, 0]
        ],
        2000 + (i % 4) * 300,
        (i % 8) * 140,
        'ease-in'
      );
    }
    mcPzTxt(L, 'Pioggia di pizza !', H * 0.42, 900);
    return 3600;
  },
  // 👨‍🍳 le pizzaiolo : la pâte est lancée en l'air en tournant, les garnitures tombent dessus, et c'est prêt
  pizzaiolo(L, W, H) {
    const cx = W / 2,
      cy = H * 0.58,
      p = mcPzEl(L, `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#f2dcb0"/><circle cx="50" cy="50" r="38" fill="#f8e8c8"/><ellipse cx="38" cy="34" rx="12" ry="5" fill="#fff" opacity=".4"/></svg>`, 180, cx, cy);
    mcAn(
      p,
      [
        [0, 160, 0, 0.3, 0],
        [0, 0, 0, 0.6, 1, 0.1],
        [0, -H * 0.3, 360, 0.8, 1, 0.25],
        [0, 0, 720, 0.9, 1, 0.4],
        [0, -H * 0.25, 1080, 1, 1, 0.55],
        [0, 0, 1440, 1.1, 1, 0.7],
        [0, 0, 1440, 1.1, 1, 0.88],
        [0, 0, 1440, 1.1, 0]
      ],
      3400,
      0,
      'ease-in-out'
    );
    const fin = mcPzEl(L, mcPz('marg'), 200, cx, cy);
    mcAn(fin, [[0, 0, 0, 0.9, 0], [0, 0, 0, 1.1, 0, 0.62], [0, 0, 0, 1.15, 1, 0.7], [0, 0, 8, 1.15, 1, 0.92], [0, 0, 8, 1.2, 0]], 3400);
    // les garnitures tombent du ciel sur la pâte
    for (let i = 0; i < 10; i++) {
      const a = i * 0.9,
        e = mcPzEl(L, `<svg viewBox="0 0 20 20">${i % 3 == 0 ? '<path d="M3 10 Q10 2 17 10 Q10 15 3 10Z" fill="#2f8a3a"/>' : i % 3 == 1 ? '<circle cx="10" cy="10" r="8" fill="#c2352a"/>' : '<ellipse cx="10" cy="10" rx="9" ry="7" fill="#fff9ea"/>'}</svg>`, 26, cx + Math.cos(a) * 50, cy + Math.sin(a) * 40);
      mcAn(e, [[0, -H, 0, 1, 1], [0, 0, 200, 1, 1, 0.9], [0, 0, 200, 1, 0]], 900, 1500 + i * 70, 'cubic-bezier(.5,0,.9,.6)');
    }
    for (let i = 0; i < 3; i++) {
      const v = mcPzEl(L, '<svg viewBox="0 0 20 60"><path d="M10 58 Q2 44 10 30 Q18 16 10 2" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/></svg>', 50, cx - 40 + i * 40, cy - 110);
      mcAn(v, [[0, 30, 0, 0.6, 0], [0, 0, 0, 1, 0.8, 0.4], [0, -50, 0, 1.2, 0]], 1300, 2300 + i * 150);
    }
    mcPzTxt(L, 'Bellissima !', H * 0.24, 2300);
    return 3800;
  },
  // 🛵 la livraison : le scooter traverse, le carton tombe, s'ouvre, et la pizza fumante sort
  livraison(L, W, H) {
    const y = H * 0.78,
      s = mcPzEl(L, MCSCOOT, 150, -100, y);
    mcAn(s, [[0, 0, 0, 1, 1], [W * 0.55, -6, -4, 1, 1, 0.45], [W * 0.6, 0, 0, 1, 1, 0.5], [W + 220, -10, -6, 1, 1]], 2600, 0, 'ease-in-out');
    const b = mcPzEl(L, MCBOITE, 150, W / 2, y);
    mcAn(b, [[-60, -30, -30, 0.6, 0], [-60, -30, -30, 0.6, 0, 0.42], [-10, -120, 20, 1, 1, 0.55], [0, 0, 0, 1, 1, 0.7], [0, -8, 0, 1.05, 1, 0.75], [0, 0, 0, 1, 1, 0.8], [0, 0, 0, 1, 0]], 3400);
    const p = mcPzEl(L, mcPz(MCPZT[Math.floor(Math.random() * 5)]), 170, W / 2, y - 20);
    mcAn(p, [[0, 0, 0, 0.3, 0], [0, 0, 0, 0.3, 0, 0.72], [0, -H * 0.3, 360, 1.2, 1, 0.85], [0, -H * 0.3, 380, 1.25, 1, 0.97], [0, -H * 0.3, 380, 1.3, 0]], 4200);
    mcPzTxt(L, 'Consegna speciale !', H * 0.22, 3100);
    return 4400;
  },
  // 🌪️ la tornade : 8 parts tournent autour du centre, se rejoignent en une pizza entière, puis tout éclate
  tornade(L, W, H) {
    const cx = W / 2,
      cy = H * 0.48,
      t = MCPZT[Math.floor(Math.random() * 5)];
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * 6.283,
        R = Math.max(W, H) * 0.55,
        e = mcPzEl(L, mcPart(t), 90, cx, cy),
        K = [];
      for (let k = 0; k <= 10; k++) {
        const f = k / 10,
          a = a0 + f * 9,
          r = R * (1 - f) + 46 * f;
        K.push([Math.cos(a) * r, Math.sin(a) * r, (a * 180) / Math.PI + 90, 1, k == 10 ? 1 : 0.95, f * 0.55]);
      }
      // à la fin, chaque part est à sa place dans la pizza, pointe vers le centre
      const af = (i / 8) * 360;
      K[10] = [Math.cos(((af - 90) * Math.PI) / 180) * 30, Math.sin(((af - 90) * Math.PI) / 180) * 30, af, 0.82, 1, 0.55];
      K.push([K[10][0] * 1.06, K[10][1] * 1.06, af, 0.86, 1, 0.68], [K[10][0], K[10][1], af, 0.82, 1, 0.84], [K[10][0] * 4, K[10][1] * 4, K[10][2] + 130, 0.5, 0]);
      mcAn(e, K, 3200, 0, 'linear');
    }
    mcEclats(L, cx, cy, 26, 2800, 220);
    mcPzTxt(L, 'Mamma mia !', H * 0.2, 2500);
    return 4200;
  },
  // 🛞 la roue : une pizza géante traverse l'écran en roulant, et sème ses garnitures
  roue(L, W, H) {
    const D = Math.min(W, H) * 0.55,
      y = H - D / 2 - 30,
      t = MCPZT[Math.floor(Math.random() * 5)],
      e = mcPzEl(L, mcPz(t), D, -D / 2, y),
      dist = W + D,
      tours = (dist / (Math.PI * D)) * 360;
    mcAn(e, [[0, 0, 0, 1, 1], [dist * 0.5, -40, tours * 0.5, 1, 1, 0.45], [dist * 0.55, 0, tours * 0.55, 1, 1, 0.5], [dist, 0, tours, 1, 1]], 3000, 0, 'ease-in-out');
    for (let i = 0; i < 14; i++) {
      const x = (i / 14) * W,
        g = mcPzEl(L, `<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="${i % 2 ? '#c2352a' : '#fff9ea'}"/></svg>`, 22, x, y + D * 0.3);
      mcAn(g, [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0.1], [0, 30, 90, 1, 1, 0.3], [0, 40, 90, 1, 0]], 2600, (i / 14) * 2600);
    }
    mcPzTxt(L, 'Che rotolo !', H * 0.25, 1200);
    return 3600;
  },
  // ❤️ le cœur de nos 1 an : des parts arrivent de partout et dessinent un grand cœur, avec une pizza en cœur au milieu
  coeur(L, W, H) {
    const cx = W / 2,
      cy = H * 0.47,
      S = Math.min(W, H) / 34,
      n = 16;
    for (let i = 0; i < n; i++) {
      const u = (i / n) * 6.283,
        hx = 16 * Math.sin(u) ** 3,
        hy = -(13 * Math.cos(u) - 5 * Math.cos(2 * u) - 2 * Math.cos(3 * u) - Math.cos(4 * u)),
        a = Math.random() * 6.283,
        e = mcPzEl(L, mcPart(MCPZT[i % 5]), 56, cx, cy);
      mcAn(
        e,
        [
          [Math.cos(a) * W, Math.sin(a) * H, 400, 1, 0],
          [hx * S, hy * S, (u * 180) / Math.PI, 1, 1, 0.45],
          [hx * S, hy * S, (u * 180) / Math.PI, 1.1, 1, 0.55],
          [hx * S, hy * S, (u * 180) / Math.PI, 1, 1, 0.9],
          [hx * S * 1.6, hy * S * 1.6, (u * 180) / Math.PI, 0.6, 0]
        ],
        3600,
        i * 40,
        'ease-out'
      );
    }
    const p = mcPzEl(L, mcPz('coeur'), Math.min(W, H) * 0.34, cx, cy);
    mcAn(p, [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0.4], [0, 0, 0, 1.2, 1, 0.5], [0, 0, 0, 1, 1, 0.58], [0, 0, 0, 1.08, 1, 0.68], [0, 0, 0, 1, 1, 0.78], [0, 0, 0, 1, 1, 0.9], [0, 0, 0, 1.1, 0]], 3800);
    mcPzTxt(L, 'Buon anniversario ❤️', H * 0.16, 1700, '#e0457f');
    return 4000;
  },
  // ⛲ la fontaine : les parts jaillissent du bas comme des feux d'artifice et éclatent en garnitures
  fontaine(L, W, H) {
    for (let i = 0; i < 9; i++) {
      const x0 = W * (0.3 + (i % 3) * 0.2),
        x1 = W * (0.1 + ((i * 37) % 80) / 100),
        y1 = H * (0.15 + (i % 3) * 0.1),
        d = i * 260,
        e = mcPzEl(L, mcPart(MCPZT[i % 5]), 64, x0, H + 40),
        K = [];
      for (let k = 0; k <= 8; k++) {
        const f = k / 8;
        K.push([(x1 - x0) * f, (y1 - H - 40) * (1 - (1 - f) * (1 - f)), f * 540, 1, 1, f]);
      }
      K[8][4] = 0;
      mcAn(e, K, 900, d, 'linear');
      mcEclats(L, x1, y1, 12, d + 850, 120);
    }
    mcPzTxt(L, 'Fuochi di pizza !', H * 0.5, 2600);
    return 4200;
  }
};
function mcPizza() {
  if (!mcOn('mcpizza') || document.querySelector('.mc-pz')) return;
  const L = document.createElement('div');
  L.className = 'mc-pz';
  L.setAttribute('aria-hidden', 'true');
  document.body.appendChild(L);
  const ks = Object.keys(MCPZSC).filter(k => k != window.__mcPzDer),
    k = ks[Math.floor(Math.random() * ks.length)];
  window.__mcPzDer = k;
  let dur = 4000;
  try {
    dur = MCPZSC[k](L, innerWidth, innerHeight);
  } catch (_) {}
  try {
    SFX(k == 'livraison' ? 'open' : 'drop');
  } catch (_) {}
  setTimeout(() => {
    try {
      SFX('perfect');
    } catch (_) {}
  }, dur * 0.6);
  setTimeout(() => L.remove(), dur + 200);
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
