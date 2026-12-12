/* ---------- Événements spéciaux (se lancent tout seuls à leur date, heure de Paris) ----------
   Validés par Valentin. Chaque événement : une annonce une fois (S.evVu), puis son effet.
   Pour essayer : menu triche (mode admin) → « 🎉 Événements spéciaux » (petit calendrier, gardé sur l'appareil dans
   avent_evt), ou dans la version de test &evt=<id> dans l'adresse (ex. 2026/?test&evt=neige).
   neige    ven. 11 : tempête de neige : mini-jeu « Déneige la voiture de Pépin » (js/evenements-neige.js, S.evNg)
   casino   dim. 13 : Happy Hour, casino ouvert en avant-première, gains doublés jusqu'à 100 ⭐ de bonus
   marche   mar. 15 : Marché de Noël dans la boutique (5 décos rares dans SHOP, marche: 1)
   vacances jeu. 17 : Valentin en vacances, la boutique tenue par le brigadier Gérald (prix farfelus)
   de       sam. 19 : le dé du destin (3 bonnes faces, 3 pièges ; prix doublés jusqu'au prochain achat : S.evDe.paye) (S.evDe)
   bebe     lun. 21 : mode bébé : scène « Imprévu au commissariat » (STORY.bebe, le fils de Pépin remplace son papa),
            puis tout le calendrier parle comme un bébé (js/langue.js)
   panne    mar. 22, 21 h → minuit : panne de courant : escape game dans le bureau de Pépin avec un monstre
            (js/evenements-panne.js, S.evPanne) */
const EVTS = {
  neige: { j: 20261211 },
  casino: { j: 20261213 },
  marche: { j: 20261215 },
  vacances: { j: 20261217 },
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
const EVIC = { neige: '❄️', casino: '🍸', vacances: '📧', marche: '🎄', panne: '⚡' };
const EVANN = {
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
    'Pour une seule journée, un chalet s’installe dans la boutique avec <b>5 décorations de Noël rares</b> : un village enneigé, un grand sapin illuminé, le traîneau du Père Noël, une aurore boréale et une guirlande d’ampoules.<br>Achetées, elles restent à toi. Demain, le chalet repart…',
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
        `<button onclick="${!ou ? 'closePop()' : ou[0] == '!' ? ou.slice(1) + '()' : `go('${ou}')`}">${b}</button>${ou ? '<button class="alt" onclick="closePop()">Plus tard</button>' : ''}`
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

/* ----- 🎄 Marché de Noël : 5 décorations rares (en vente le jour du marché ; achetées, elles restent) -----
   dessinées en SVG : village de Noël en bas de l'écran, grand sapin illuminé, traîneau doré qui traverse le ciel,
   aurore boréale, guirlande d'ampoules. Elles se cachent pendant les jeux. */
const EVMAR = ['village', 'sapin', 'traineau', 'aurore', 'guirlande'];
const evMarcheItems = () => SHOP.filter(x => x.marche && (evt('marche') || S.own.includes(x.id)));
// une maison du village (x = gauche, l = largeur, h = hauteur des murs)
const dkMaison = (x, l, h, mur, toit, k) => {
  const y = 64 - h,
    f = (fx, fy) => `<rect class="dkf" style="animation-delay:${-(k * 1.7 + fx) % 5}s" x="${x + fx}" y="${y + fy}" width="7" height="8" rx="1"/>`;
  return `<g><rect x="${x}" y="${y}" width="${l}" height="${h}" fill="${mur}"/><rect x="${x + l * 0.68}" y="${y - 16}" width="6" height="14" fill="#5a3a2a"/><g class="dkfum" style="animation-delay:${-k * 1.3}s"><circle cx="${x + l * 0.68 + 3}" cy="${y - 20}" r="3"/><circle cx="${x + l * 0.68 + 6}" cy="${y - 27}" r="4"/><circle cx="${x + l * 0.68 + 3}" cy="${y - 35}" r="5"/></g><path d="M${x - 4} ${y + 1} L${x + l / 2} ${y - 18} L${x + l + 4} ${y + 1}Z" fill="${toit}"/><path d="M${x - 5} ${y + 2} L${x + l / 2} ${y - 19} L${x + l + 5} ${y + 2} L${x + l + 2} ${y + 4} Q${x + l * 0.75} ${y + 1} ${x + l / 2} ${y - 13} Q${x + l * 0.25} ${y + 1} ${x - 2} ${y + 4}Z" fill="#fff"/>${f(5, 8)}${l > 34 ? f(l - 12, 8) : ''}<rect x="${x + l / 2 - 4}" y="${y + h - 13}" width="8" height="13" rx="4" fill="#3a2418"/><circle cx="${x + l / 2 + 2}" cy="${y + h - 6}" r=".9" fill="#ffd76a"/></g>`;
};
const dkArbre = (x, s) =>
  `<g transform="translate(${x} 64) scale(${s})"><path d="M0 -40 L11 -18 L5 -18 L14 0 L-14 0 L-5 -18 L-11 -18Z" fill="#1f5a3a"/><path d="M0 -40 L5 -30 L0 -32 L-5 -30Z M-5 -18 L0 -22 L5 -18 L2 -17 L0 -19 L-2 -17Z M-14 0 L-6 -6 L0 -3 L6 -6 L14 0Z" fill="#fff"/><rect x="-2" y="0" width="4" height="4" fill="#5a3a2a"/></g>`;
const DKVILLAGE = `<svg viewBox="0 0 400 70" preserveAspectRatio="xMinYMax meet"><path d="M0 52 Q60 36 120 48 T240 46 T400 44 V70 H0Z" fill="#dbeaf6" opacity=".55"/>${dkArbre(14, 0.9)}${dkMaison(30, 40, 30, '#b5473a', '#7a2a22', 0)}${dkArbre(84, 0.7)}${dkMaison(98, 32, 24, '#e2c48a', '#5a3a2a', 1)}${dkMaison(146, 46, 34, '#3f6f8f', '#24435a', 2)}<g><rect x="202" y="30" width="3" height="34" fill="#2a2a32"/><circle class="dklp" cx="203.5" cy="29" r="4" fill="#ffe39a"/></g>${dkArbre(222, 1)}${dkMaison(240, 36, 26, '#7a9a5a', '#3e5a2a', 3)}${dkMaison(290, 44, 32, '#c98a4a', '#7a4a22', 4)}${dkArbre(348, 0.8)}${dkMaison(362, 30, 22, '#9a5a8a', '#5a2a4a', 5)}<path d="M0 62 Q100 56 200 61 T400 60 V70 H0Z" fill="#fff"/></svg>`;
const DKSAPIN = `<svg viewBox="0 0 120 170"><defs><linearGradient id="dkSv" x1="0" x2="1"><stop offset="0" stop-color="#1d5a38"/><stop offset=".5" stop-color="#2d7a4c"/><stop offset="1" stop-color="#174a2e"/></linearGradient></defs><path d="M60 14 L84 52 L74 52 L94 86 L82 86 L106 124 L14 124 L38 86 L26 86 L46 52 L36 52Z" fill="url(#dkSv)"/><path d="M36 52 Q60 60 84 52 M26 86 Q60 96 94 86 M14 124 Q60 134 106 124" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/><path d="M44 46 Q62 58 78 44 M34 80 Q60 92 88 78 M24 116 Q60 128 98 114" stroke="#ffd76a" stroke-width="1.6" fill="none" stroke-dasharray="2 3"/>${[
  [52, 40, '#e8344a'],
  [70, 46, '#ffd23f'],
  [44, 66, '#4a8dff'],
  [62, 72, '#ff7ab6'],
  [80, 64, '#e8344a'],
  [38, 100, '#ffd23f'],
  [56, 108, '#e8344a'],
  [74, 104, '#4a8dff'],
  [90, 110, '#ff7ab6'],
  [28, 116, '#4a8dff']
]
  .map(([x, y, c], i) => `<circle class="dkb" style="animation-delay:${-i * 0.37}s" cx="${x}" cy="${y}" r="4.2" fill="${c}"/><circle cx="${x - 1.3}" cy="${y - 1.4}" r="1.2" fill="#fff" opacity=".8"/>`)
  .join(
    ''
  )}<g class="dkst"><path d="M60 0 L64 10 L75 10 L66 16 L69 27 L60 20 L51 27 L54 16 L45 10 L56 10Z" fill="#ffd23f"/></g><rect x="52" y="124" width="16" height="14" fill="#5a3a2a"/><rect x="22" y="132" width="26" height="22" rx="2" fill="#e8344a"/><rect x="33" y="132" width="4" height="22" fill="#ffd76a"/><rect x="70" y="136" width="30" height="18" rx="2" fill="#2f7ad6"/><rect x="83" y="136" width="4" height="18" fill="#fff"/><rect x="50" y="140" width="20" height="14" rx="2" fill="#ffd23f"/><rect x="58" y="140" width="4" height="14" fill="#e8344a"/></svg>`;
const dkRenne = x =>
  `<g transform="translate(${x} 0)"><ellipse cx="0" cy="30" rx="15" ry="6.5"/><path d="M11 27 L19 16 L23 17 L16 29Z"/><ellipse cx="22" cy="15" rx="6" ry="3.6"/><path d="M20 12 L17 3 M17 6 L13 4 M19 8 L22 2 M24 12 L27 4 M26 7 L30 5" stroke-width="1.6" fill="none"/><path class="dkpa" d="M-10 34 L-16 44 M-6 34 L-3 45 M8 34 L14 43 M11 33 L19 40" stroke-width="2.4" fill="none"/></g>`;
const DKTRAINEAU = `<svg viewBox="0 0 260 60"><g fill="#ffd76a" stroke="#ffd76a">${dkRenne(30)}${dkRenne(78)}<path d="M50 28 L110 34 M98 28 L118 34" stroke-width="1" opacity=".8" fill="none"/><path d="M120 44 Q150 50 190 44 L196 38 Q200 34 204 36 L200 44 Q160 58 118 50Z"/><path d="M126 42 L128 26 Q150 20 176 24 L186 42Z"/><circle cx="160" cy="16" r="7" fill="#fff" stroke="none"/><path d="M152 26 Q160 8 170 24Z" fill="#e8344a" stroke="none"/><rect x="164" y="14" width="18" height="12" rx="2" fill="#e8344a" stroke="none"/></g>${Array.from({ length: 14 }, (_, i) => `<circle class="dktr" style="animation-delay:${-i * 0.09}s" cx="${210 + i * 4}" cy="${44 + Math.sin(i) * 3}" r="${1.8 - i * 0.1}" fill="#fff6cf"/>`).join('')}</svg>`;
function evDeco() {
  const R = document.documentElement;
  EVMAR.forEach(id => {
    const on = S.own.includes(id) && S[id] !== false;
    R.classList.toggle('dk-' + id, on);
    if (!on || document.getElementById('dk-' + id)) return;
    const e = document.createElement('div');
    e.id = 'dk-' + id;
    e.setAttribute('aria-hidden', 'true');
    if (id == 'village') e.innerHTML = DKVILLAGE.repeat(5);
    if (id == 'sapin') e.innerHTML = DKSAPIN;
    if (id == 'traineau') e.innerHTML = DKTRAINEAU;
    if (id == 'aurore') e.innerHTML = '<i></i><i></i><i></i><i></i>';
    if (id == 'guirlande')
      e.innerHTML = Array.from(
        { length: 40 },
        (_, k) =>
          `<svg viewBox="0 0 40 34"><path d="M0 4 Q20 16 40 4" stroke="#1c2a22" stroke-width="1.6" fill="none"/><rect x="17" y="8" width="6" height="5" rx="1" fill="#3a3a3a"/><path class="dkg" style="animation-delay:${-(k % 5) * 0.4}s" d="M20 12 C26 14 26 26 20 30 C14 26 14 14 20 12Z" fill="${['#ff3b5c', '#ffd23f', '#3fd77d', '#4a8dff', '#ff7ab6'][k % 5]}"/></svg>`
      ).join('');
    document.body.appendChild(e);
  });
}

/* ----- à chaque affichage (appelé par render()) et toutes les secondes pour la panne et l'écran à l'envers ----- */
function evRender() {
  try {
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
    evBoutonJeu();
  } catch (_) {}
}, 1000);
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
