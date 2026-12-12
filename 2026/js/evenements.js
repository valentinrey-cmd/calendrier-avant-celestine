/* ---------- Événements spéciaux (se lancent tout seuls à leur date, heure de Paris) ----------
   Validés par Valentin. Chaque événement : une annonce une fois (S.evVu), puis son effet.
   Pour essayer : menu triche (mode admin) → « 🎉 Événements spéciaux » (petit calendrier, gardé sur l'appareil dans
   avent_evt), ou dans la version de test &evt=<id> dans l'adresse (ex. 2026/?test&evt=neige).
   neige    ven. 11 : tempête de neige : mini-jeu « Déneige la voiture de Pépin » (js/evenements-neige.js, S.evNg)
   casino   dim. 13 : Happy Hour, casino ouvert en avant-première, gains doublés jusqu'à 100 ⭐ de bonus
   marche   mar. 15 : Marché de Noël dans la boutique (5 décos-souvenirs dans SHOP, marche: 1 : Tenerife, la plante, les chaussettes, la pluie de pizzas, Paris avec Mario)
   vacances jeu. 17 : Valentin en vacances, la boutique tenue par le brigadier Gérald (prix farfelus)
   de       sam. 19 : le dé du destin (3 bonnes faces, 3 pièges ; prix doublés jusqu'au prochain achat : S.evDe.paye) (S.evDe)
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
    ? evBandeau('de', '🎲', 'Dé du destin : -30 % sur les bons', 'Toute la journée')
    : evDePrix() > 1
      ? evBandeau('piege', '🎲', 'Dé du destin : prix doublés', 'Jusqu’à ton prochain achat… courage')
      : '');

/* ----- 🎲 le dé du destin ----- */
const EVDE = [
  ['⭐', 'Points ×3 toute la journée !', 1],
  ['🛍️', 'La boutique à -30 % toute la journée !', 1],
  ['🎁', 'Un cadeau : +40 ⭐ !', 1],
  ['😼', 'Le chat de Pépin te vole 15 ⭐…', 0],
  ['💸', 'Les prix de la boutique sont doublés jusqu’à ton prochain achat…', 0],
  ['🙃', 'L’écran est à l’envers pendant 5 minutes…', 0]
];
const evDeF = () => (evt('de') && S.evDe && S.evDe.k == evJour() ? S.evDe : null);
const evMult = () => {
  const D = evDeF();
  return D && D.f == 0 ? 3 : 1;
};
const evDePrix = () => {
  const D = evDeF();
  return !D ? 1 : D.f == 1 ? 0.7 : D.f == 4 && !D.paye ? 2 : 1;
};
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
        `<p>Aujourd’hui, c’est le dé qui décide de ta journée : 3 faces porte-bonheur… et 3 faces pièges.</p><div class="evde" id="evde">${evPips(5)}</div><div class="evdel">${EVDE.map(([ic, , b]) => `<span class="${b ? 'eok' : 'pg'}">${ic}</span>`).join('')}</div><p id="evdet" class="muted">Tu n’as droit qu’à un seul lancer.</p>`,
        '<button id="evdeb" onclick="evDeLance()">🎲 Lancer le dé</button>'
      )
    );
  };
  setTimeout(essai, 4500);
}
// une face de dé avec ses points (1 à 6)
const EVPIP = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const evPips = n => `<div class="evdf">${Array.from({ length: 9 }, (_, i) => `<i class="${EVPIP[n].includes(i) ? 'on' : ''}"></i>`).join('')}</div>`;
function evDeLance() {
  if (evDeF()) return;
  const f = Math.floor(Math.random() * 6);
  S.evDe = { k: evJour(), f, t: Date.now() };
  save();
  const b = document.getElementById('evdeb');
  if (b) b.disabled = true;
  const de = document.getElementById('evde');
  let i = 0;
  if (de) de.classList.add('roule');
  const tic = setInterval(() => {
    if (de) de.innerHTML = evPips((i++ % 6) + 1);
    try {
      SFX('tap');
    } catch (_) {}
  }, 110);
  setTimeout(() => {
    clearInterval(tic);
    const [ic, t, bon] = EVDE[f];
    if (de) {
      de.classList.remove('roule');
      de.innerHTML = evPips(f + 1);
      de.classList.add(bon ? 'eok' : 'piege');
    }
    document.querySelectorAll('.evdel span').forEach((e, k) => e.classList.toggle('sel', k == f));
    const p = document.getElementById('evdet');
    if (p) p.outerHTML = `<div class="evres ${bon ? 'eok' : 'piege'}"><span class="evres-ic">${ic}</span><div><small>${bon ? 'Porte-bonheur' : 'Piège'}</small><b>${t}</b></div></div>`;
    if (b) b.outerHTML = `<button onclick="closePop()">${bon ? 'Youpi 🎉' : 'Pfff… 😤'}</button>`;
    if (f == 2) award(40, 'dé du destin 🎁');
    if (f == 3) {
      S.pts = Math.max(0, S.pts - 15);
      save();
      hdr();
    }
    if (bon) confetti();
    try {
      SFX(bon ? 'win' : 'bad');
    } catch (_) {}
    slog('🎲', `Dé du destin : ${t}`);
    evRender();
  }, 1800);
}
function evFlip() {
  const D = evDeF(),
    on = !!(D && D.f == 5 && Date.now() - D.t < 300e3);
  document.documentElement.classList.toggle('evflip', on);
}

/* ----- 🎄 Marché de Noël : 5 décorations-souvenirs (en vente le jour du marché ; achetées, elles restent ; aucune étoile)
   Chacune a sa place, on peut toutes les activer en même temps :
   🌋 mcten   Tenerife : le fond (coucher de soleil sur le Teide au-dessus de la mer de nuages, étoiles, parapente, tortue)
              et l'aspect des cases (roche volcanique, mer turquoise, tampons des activités du voyage sur les cases ouvertes)
   🪴 mcplante la plante du premier message : grimpe autour de la grille, 2 feuilles par jour réussi, fleurit au 24e
   🧦 mcchaus nos chaussettes brodées C et V, accrochées en haut à droite
   🍕 mcpizza la pluie de pizzas (nos 1 an) : quand une case s'ouvre (mcPizza(), appelé par tapDay())
   👨 mcmario Paris avec « Mario » : le titre devient « Calendrier de Mario » avec une moustache, et de temps en temps
              un faux SMS de la maman de Valentin (MCSMS, au plus 2 par jour, S.mcSms) ----- */
const EVMAR = ['mcten', 'mcplante', 'mcchaus', 'mcpizza', 'mcmario'];
const evMarcheItems = () => SHOP.filter(x => x.marche && (evt('marche') || S.own.includes(x.id)));
const mcOn = id => S.own.includes(id) && S[id] !== false;
// 🌋 Tenerife : le décor de fond (une seule fois, en couche fixe derrière tout)
const MCTEN = `<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="mtC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1240"/><stop offset=".38" stop-color="#3a2a78"/><stop offset=".6" stop-color="#c2507a"/><stop offset=".74" stop-color="#ff8a4a"/><stop offset=".82" stop-color="#ffc46a"/></linearGradient><linearGradient id="mtT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2a4a"/><stop offset="1" stop-color="#2a1430"/></linearGradient><radialGradient id="mtS" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c2"/><stop offset=".4" stop-color="#ffc46a"/><stop offset="1" stop-color="#ff8a4a" stop-opacity="0"/></radialGradient><linearGradient id="mtM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a0b4"/><stop offset="1" stop-color="#a8648a"/></linearGradient></defs>
<rect width="400" height="800" fill="url(#mtC)"/><g class="mt-et">${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 67) % 400}" cy="${(i * 113) % 380}" r="${i % 7 ? 0.9 : 1.6}" fill="#fff" opacity="${0.4 + (i % 4) * 0.15}"/>`).join('')}</g><g class="mt-et mt-et2">${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 89 + 30) % 400}" cy="${(i * 71 + 20) % 340}" r="1.1" fill="#fff"/>`).join('')}</g><path class="mt-fil" d="M300 80 L250 115" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0"/>
<circle cx="285" cy="610" r="70" fill="url(#mtS)"/><path d="M40 640 L170 520 Q200 492 230 520 L360 640 Z" fill="url(#mtT)"/><path d="M182 528 Q200 506 218 528 L226 540 Q200 532 174 540 Z" fill="#fff3e6" opacity=".85"/><path d="M196 506 Q200 498 204 506" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>
<g class="mt-nu"><path d="M-60 640 Q-20 612 30 628 Q70 604 120 624 Q170 600 220 622 Q270 602 320 624 Q370 606 420 626 Q460 610 500 630 V700 H-60 Z" fill="url(#mtM)"/><path d="M-60 664 Q0 640 60 656 Q120 636 180 654 Q240 634 300 652 Q360 636 420 654 Q470 640 520 656 V720 H-60 Z" fill="#8a4a76"/></g>
<rect y="690" width="400" height="110" fill="#6a3a62"/>
<g class="mt-para"><path d="M-20 0 Q0 -16 20 0" fill="#ff5a7a" stroke="#c2304a" stroke-width="1.2"/><path d="M-18 1 L-2 18 M18 1 L2 18 M-6 -4 L-1 18 M6 -4 L1 18" stroke="#3a2a4a" stroke-width=".6"/><circle cx="0" cy="20" r="2.6" fill="#3a2a4a"/></g>
</svg>`;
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
      return `<i class="mc-f" style="left:${x}%;top:${y}%;--r:${r}deg;animation-delay:${(i % 6) * 0.08}s"></i>`;
    }).join(''),
    [bx, by] = pt(f * 0.999);
  p.innerHTML = `<span class="mc-tg mc-tg1" style="height:${Math.min(1, f * 2) * 100}%"></span><span class="mc-tg mc-tg2" style="width:${Math.max(0, f * 2 - 1) * 100}%"></span>${feuilles}${
    n >= 24 ? `<b class="mc-fleur" style="left:${bx}%;top:${by}%"></b>` : n ? `<b class="mc-bour" style="left:${bx}%;top:${by}%"></b>` : ''
  }<span class="mc-pot"></span>`;
}
// 🧦 nos chaussettes brodées
const mcChaus = (x, c1, c2, l, r) =>
  `<g transform="translate(${x} 0) rotate(${r} 18 6)"><rect x="14" y="0" width="8" height="9" rx="1.5" fill="#c9a227"/><path d="M6 14 H30 V48 Q30 54 36 58 Q42 62 40 70 Q38 76 28 74 L12 66 Q4 62 6 52 Z" fill="${c1}"/><path d="M6 14 H30 V48 Q30 54 36 58 Q42 62 40 70 Q38 76 28 74 L12 66 Q4 62 6 52 Z" fill="url(#mcTr)"/><path d="M28 74 Q38 76 40 70 Q41 64 36 60 Q30 66 28 74Z" fill="${c2}"/><rect x="3" y="8" width="30" height="13" rx="6" fill="#fdfbf5"/><text x="18" y="18.5" font-size="10" font-weight="900" fill="${c1}" text-anchor="middle" font-family="Georgia">${l}</text><path d="M14 36 c0 -3 4 -3 4 0 c0 -3 4 -3 4 0 c0 3 -4 6 -4 6 c0 0 -4 -3 -4 -6z" fill="#fdfbf5" opacity=".9"/></g>`;
const MCCHAUS = `<svg viewBox="0 0 96 82"><defs><pattern id="mcTr" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="none"/><rect width="3" height="8" fill="#fff" opacity=".12"/></pattern></defs><path d="M0 4 Q48 14 96 4" stroke="#8a6a3a" stroke-width="1.4" fill="none"/>${mcChaus(6, '#c8203a', '#2f7a3f', 'C', -4)}${mcChaus(50, '#2f7a3f', '#c8203a', 'V', 5)}</svg>`;
// 🍕 une pizza (garnitures au hasard)
const mcPizzaSvg = k =>
  `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#d9903a"/><circle cx="50" cy="50" r="42" fill="#e8b04a"/><circle cx="50" cy="50" r="38" fill="#d8402a"/><path d="M20 40 Q35 30 50 38 Q66 28 80 42 Q86 58 74 72 Q56 84 38 76 Q18 66 20 40Z" fill="#fff2b8" opacity=".9"/>${Array.from({ length: 7 }, (_, i) => {
    const a = i * 0.9 + k,
      r = 12 + ((i * 7) % 22),
      x = 50 + Math.cos(a) * r,
      y = 50 + Math.sin(a) * r;
    return k % 3 == 0
      ? `<circle cx="${x}" cy="${y}" r="6" fill="#b0302a"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.6" fill="#d8605a"/>`
      : k % 3 == 1
        ? `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.6" fill="#2a2a2a" transform="rotate(${i * 40} ${x} ${y})"/>`
        : `<path d="M${x} ${y} q4 -6 8 0 q-4 6 -8 0z" fill="#3a8a3a"/>`;
  }).join('')}</svg>`;
function mcPizza() {
  if (!mcOn('mcpizza') || document.querySelector('.mc-pz')) return;
  const L = document.createElement('div');
  L.className = 'mc-pz';
  L.setAttribute('aria-hidden', 'true');
  // une pluie de pizzas qui tombent en tournant
  L.innerHTML =
    Array.from(
      { length: 18 },
      (_, i) =>
        `<i style="left:${(i * 37 + 7) % 96}%;--d:${(i % 6) * 0.13}s;--s:${0.55 + ((i * 7) % 5) * 0.14};--r:${(i % 2 ? 1 : -1) * (200 + i * 30)}deg;--t:${1.3 + (i % 4) * 0.22}s">${mcPizzaSvg(i)}</i>`
    ).join('') + `<b>${mcPizzaSvg(0)}<em>SPLAT !</em></b>`;
  document.body.appendChild(L);
  try {
    SFX('drop');
  } catch (_) {}
  setTimeout(() => {
    try {
      SFX('perfect');
    } catch (_) {}
  }, 1500);
  setTimeout(() => L.remove(), 3600);
}
// 👨 Paris avec « Mario » : le titre du calendrier, et les faux SMS de la maman de Valentin
const MCSMS = [
  ['Alors, c’est bien Paris avec Mario ? 😊', ['Trop bien, Mario est adorable 👨', 'Mario ronfle un peu…', 'Quel Mario ? 😳']],
  ['Dis à Mario qu’il peut venir manger à la maison un de ces jours !', ['Il est très occupé…', 'Mario est au régime', 'Promis, je lui dis 🤞']],
  ['Mario a l’air très gentil sur ta story. Il a les cheveux longs maintenant ?', ['C’est… un nouveau look', 'Il a beaucoup changé 😅', 'Ce n’est pas Mario sur la photo']],
  ['Tu remercieras Mario pour le petit mot. Il a une très jolie écriture !', ['Oui, très féminine… euh', 'Il prend des cours', 'Je transmets 💌']],
  ['Vous avez fait quoi avec Mario aujourd’hui ?', ['Tour Eiffel, bisous… euh, BISON', 'Musée, très viril', 'Mario a acheté une robe. Pour sa sœur.']],
  ['Mario fête Noël avec qui cette année ?', ['Avec nous, comme d’hab', 'Mario est très demandé', 'On en reparle 😬']]
];
function mcMarioTitre() {
  const h = document.querySelector('#app h1.calh');
  if (!h) return;
  const on = mcOn('mcmario');
  if (on == !!h.querySelector('.mc-mo')) return;
  const t = h.firstChild;
  if (on && t && t.nodeType == 3) {
    t.textContent = 'Calendrier de Mario';
    h.insertAdjacentHTML('afterbegin', '<span class="mc-mo" aria-hidden="true"><svg viewBox="0 0 120 34"><path d="M60 10 C48 -2 30 2 20 12 C12 20 4 22 0 18 C4 30 22 34 38 28 C48 24 56 18 60 14 C64 18 72 24 82 28 C98 34 116 30 120 18 C116 22 108 20 100 12 C90 2 72 -2 60 10Z" fill="#3a2414"/></svg></span>');
  }
}
function mcMarioSms() {
  if (!mcOn('mcmario') || view != 'cal' || document.querySelector('.mc-sms') || !evLibre()) return;
  const j = evJour();
  if (!S.mcSms || S.mcSms.j != j) S.mcSms = { j, n: 0, k: (S.mcSms && S.mcSms.k) || 0 };
  if (S.mcSms.n >= 2 || Date.now() - (window.mcSmsT || 0) < 40000) return;
  if (!window.mcSmsT) return (window.mcSmsT = Date.now()); // pas dès l'ouverture : on laisse passer un moment
  const [msg, rep] = MCSMS[S.mcSms.k % MCSMS.length];
  S.mcSms.n++;
  S.mcSms.k++;
  save();
  window.mcSmsT = Date.now();
  const b = document.createElement('div');
  b.className = 'mc-sms';
  b.innerHTML = `<div class="mc-smsh"><span class="mc-smsav">👩‍🦳</span><b>Maman de Valentin ❤️</b><small>maintenant</small></div><p>${esc(msg)}</p><div class="mc-smsr">${rep.map(r => `<button>${esc(r)}</button>`).join('')}</div>`;
  b.querySelectorAll('button').forEach(
    x =>
      (x.onclick = () => {
        b.classList.add('part');
        toast(`📱 Envoyé : « ${x.textContent} »`);
        setTimeout(() => b.remove(), 400);
        try {
          slog('📱', `Répond à la maman de Valentin : « ${x.textContent} »`);
        } catch (_) {}
      })
  );
  document.body.appendChild(b);
  try {
    SFX('pin');
  } catch (_) {}
  setTimeout(() => b.isConnected && (b.classList.add('part'), setTimeout(() => b.remove(), 400)), 15000);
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
    e.className = 'mc';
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
setInterval(() => {
  if (!document.hidden)
    try {
      mcMarioSms();
    } catch (_) {}
}, 5000);

/* ----- à chaque affichage (appelé par render()) et toutes les secondes pour la panne et l'écran à l'envers ----- */
function evRender() {
  try {
    evNoir();
    evDeco();
    evFlocons();
    evFlip();
    evBoutonJeu();
    evAnnonces();
    evDeOffre();
  } catch (_) {}
}
setInterval(() => {
  if (document.hidden) return;
  try {
    evFlip();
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
    .join('')}</div>${EVF ? `<button onclick="evForce('')">↩️ Revenir à la date réelle</button>` : ''}<p class="muted" style="font-size:.78rem;margin:6px 0 0">Touche un jour pour lancer l’événement sur cet appareil (l’appli redémarre). Il est remis à zéro pour pouvoir le revoir.</p></div>`;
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
