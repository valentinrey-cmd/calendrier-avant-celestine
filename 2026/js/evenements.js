/* ---------- Événements spéciaux (se lancent tout seuls à leur date, heure de Paris) ----------
   Validés par Valentin. Chaque événement : une annonce une fois (S.evVu), puis son effet.
   Pour essayer : menu triche (mode admin) → « 🎉 Événements spéciaux » (petit calendrier, gardé sur l'appareil dans
   avent_evt), ou dans la version de test &evt=<id> dans l'adresse (ex. 2026/?test&evt=neige).
   neige    ven. 11 : tempête de neige : mini-jeu « Déneige la voiture de Pépin » (js/evenements-neige.js, S.evNg)
   casino   dim. 13 : Happy Hour, casino ouvert en avant-première, gains doublés jusqu'à 100 ⭐ de bonus
   marche   mar. 15 : Marché de Noël dans la boutique (5 décos dans SHOP, marche: 1 : gui, chat, chaussettes, boule à neige, Lyon illuminé)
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
    'Pour une seule journée, un chalet s’installe dans la boutique avec <b>5 décorations à notre image</b> : une branche de gui, le chat du commissariat, nos chaussettes brodées, une boule à neige avec notre photo et Lyon illuminé pour la Fête des Lumières.<br>Achetées, elles restent à toi. Demain, le chalet repart…',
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

/* ----- 🎄 Marché de Noël : 5 décorations « à notre image » (en vente le jour du marché ; achetées, elles restent) -----
   Dessinées en SVG, cachées pendant les jeux, chacune réagit quand on la touche (sans étoiles, pour le plaisir) :
   🌿 branche de gui (bisou compté dans S.mcBisou), 🐈 chat du commissariat qui dort sur les onglets (ronronne ou boude),
   🧦 nos chaussettes brodées (un petit mot de Valentin par jour, MCMOTS, lu dans S.mcMot), 🔮 boule à neige avec notre
   photo (on la secoue), 🕯️ Lyon illuminé pour la Fête des Lumières (Fourvière, tour métallique, quais, lumignons). */
const EVMAR = ['mcgui', 'mcchat', 'mcchaus', 'mcglobe', 'mclyon'];
const evMarcheItems = () => SHOP.filter(x => x.marche && (evt('marche') || S.own.includes(x.id)));
const MCMOTS = [
  'Tu es ma détective préférée. (Tu es aussi la seule que je connaisse, mais quand même.)',
  'Je pense à toi. Là. Maintenant. Et aussi dans 5 minutes.',
  'Ton sourire, c’est mon endroit préféré.',
  'Promis, ce soir c’est moi qui fais la vaisselle. (Peut-être.)',
  'Je t’aime plus que Pépin aime les donuts. Et c’est beaucoup.',
  'Ton bracelet te va trop bien. Toi aussi d’ailleurs.',
  'Même quand tu me mets une raclée au casino, je suis fier de toi.',
  'Tu es la plus belle chose qui me soit arrivée.',
  'Un câlin t’attend. Il n’expire jamais.',
  'Si tu lis ça, c’est que tu as fouillé dans ma chaussette. Coquine.',
  'Tu me fais rire comme personne.',
  'J’ai hâte de te voir. Tout le temps, en fait.',
  'Tu es plus forte que tous les boss de ce calendrier réunis.',
  'Merci d’être toi. Je ne changerais rien. Sauf peut-être ta playlist.',
  'Le 3 juin 2025, j’ai gagné à la loterie.',
  'Tu ronfles un tout petit peu. C’est mignon. Ne le dis à personne.',
  'Je veux plein d’autres Noëls avec toi.',
  'Ma future pharmacienne préférée ❤️',
  'Tu as le droit à un bisou gratuit. À réclamer en vrai.',
  'Tu es mon Lyon illuminé à moi.',
  'Je t’aime. Voilà, c’est dit. Encore.',
  'Ce calendrier, c’est 24 façons de te dire que je t’aime.',
  'Tu es ma personne préférée dans tout l’univers (Pépin est deuxième).',
  'Joyeux Noël, mon amour. Tu es mon plus beau cadeau.'
];
// 🌿 le gui
const MCGUI = `<svg viewBox="0 0 64 92"><defs><linearGradient id="mcF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fc46a"/><stop offset="1" stop-color="#2f6e3a"/></linearGradient><radialGradient id="mcB" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9e4dc"/></radialGradient></defs><path d="M32 0 V18" stroke="#c9a227" stroke-width="2"/><g class="mc-gb">${[
  [-38, 18, 44],
  [-8, 22, 50],
  [22, 46, 44],
  [52, 42, 52],
  [-62, 14, 52],
  [78, 50, 52]
]
  .map(([a, x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="5.5" transform="rotate(${a} ${x} ${y})" fill="url(#mcF)"/><path d="M${x - 10 * Math.cos((a * Math.PI) / 180)} ${y - 10 * Math.sin((a * Math.PI) / 180)} L${x + 10 * Math.cos((a * Math.PI) / 180)} ${y + 10 * Math.sin((a * Math.PI) / 180)}" stroke="#2a5a30" stroke-width=".8" opacity=".6"/>`)
  .join('')}${[
  [28, 48],
  [35, 50],
  [31, 55],
  [24, 54],
  [38, 56]
]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="url(#mcB)"/><circle cx="${x - 1}" cy="${y - 1.2}" r=".9" fill="#fff"/>`)
  .join('')}</g><path d="M32 22 Q16 10 13 21 Q16 32 32 24 Q48 32 51 21 Q48 10 32 22Z" fill="#c8203a"/><path d="M32 22 Q20 14 17 21" stroke="#ff6b7d" stroke-width="1.5" fill="none"/><circle cx="32" cy="23" r="4.2" fill="#a3182c"/><path d="M30 26 L24 40 L28.5 37.5 L31 42 Z M34 26 L40 40 L35.5 37.5 L33 42 Z" fill="#a3182c"/></svg>`;
// 🐈 le chat du commissariat, endormi en boule, avec son bonnet
const MCCHAT = `<svg viewBox="0 0 110 64"><defs><radialGradient id="mcC" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#9aa3ad"/><stop offset="1" stop-color="#5d6670"/></radialGradient></defs><ellipse cx="55" cy="60" rx="44" ry="4" fill="#000" opacity=".25"/><path class="mc-q" d="M20 52 Q4 48 8 34 Q12 26 18 32" stroke="#5d6670" stroke-width="7" fill="none" stroke-linecap="round"/><g class="mc-co"><ellipse cx="55" cy="44" rx="38" ry="17" fill="url(#mcC)"/><path d="M30 36 Q36 32 42 36 M58 30 Q64 27 70 31 M44 50 Q52 47 60 51" stroke="#4d555e" stroke-width="2.4" fill="none" stroke-linecap="round"/><g class="mc-tete"><circle cx="84" cy="40" r="15" fill="url(#mcC)"/><path d="M73 30 L72 18 L81 27 Z M90 27 L99 19 L97 31 Z" fill="#7d8690"/><path d="M75 27 L75 22 L79 26Z M92 26 L96 22 L95 28Z" fill="#f2a6b8"/><path class="mc-yx" d="M77 41 Q80 43 83 41 M87 41 Q90 43 93 41" stroke="#2a2f35" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M84 46 l-2 -2 h4 z" fill="#f28aa0"/><path d="M84 46 q-2 3 -5 2 M84 46 q2 3 5 2" stroke="#2a2f35" stroke-width="1" fill="none"/><path d="M70 46 H62 M70 49 H63 M98 46 H106 M98 49 H105" stroke="#e8edf2" stroke-width=".8"/><path d="M71 30 Q82 8 100 20 L96 30 Z" fill="#c8203a"/><path d="M70 30 Q84 25 97 31" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="101" cy="19" r="4.5" fill="#fff"/></g></g><g class="mc-z"><text x="96" y="10" font-size="9" font-weight="900" fill="#cfe0ff">z</text><text x="103" y="4" font-size="7" font-weight="900" fill="#cfe0ff">z</text></g></svg>`;
// 🧦 nos chaussettes brodées
const mcChaus = (x, c1, c2, l, r) =>
  `<g transform="translate(${x} 0) rotate(${r} 18 6)"><rect x="14" y="0" width="8" height="9" rx="1.5" fill="#c9a227"/><path d="M6 14 H30 V48 Q30 54 36 58 Q42 62 40 70 Q38 76 28 74 L12 66 Q4 62 6 52 Z" fill="${c1}"/><path d="M6 14 H30 V48 Q30 54 36 58 Q42 62 40 70 Q38 76 28 74 L12 66 Q4 62 6 52 Z" fill="url(#mcTr)"/><path d="M28 74 Q38 76 40 70 Q41 64 36 60 Q30 66 28 74Z" fill="${c2}"/><rect x="3" y="8" width="30" height="13" rx="6" fill="#fdfbf5"/><text x="18" y="18.5" font-size="10" font-weight="900" fill="${c1}" text-anchor="middle" font-family="Georgia">${l}</text><path d="M14 36 c0 -3 4 -3 4 0 c0 -3 4 -3 4 0 c0 3 -4 6 -4 6 c0 0 -4 -3 -4 -6z" fill="#fdfbf5" opacity=".9"/></g>`;
const MCCHAUS = `<svg viewBox="0 0 96 82"><defs><pattern id="mcTr" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="none"/><rect width="3" height="8" fill="#fff" opacity=".12"/></pattern></defs><path d="M0 4 Q48 14 96 4" stroke="#8a6a3a" stroke-width="1.4" fill="none"/>${mcChaus(6, '#c8203a', '#2f7a3f', 'C', -4)}${mcChaus(50, '#2f7a3f', '#c8203a', 'V', 5)}</svg>`;
// 🔮 la boule à neige avec notre photo
const mcGlobe = () =>
  `<svg viewBox="0 0 90 108"><defs><clipPath id="mcGc"><circle cx="45" cy="42" r="34"/></clipPath><radialGradient id="mcGv" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#bfe3ff" stop-opacity=".35"/></radialGradient><linearGradient id="mcGb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a33"/><stop offset="1" stop-color="#4a2e18"/></linearGradient></defs><ellipse cx="45" cy="104" rx="36" ry="4" fill="#000" opacity=".3"/><g clip-path="url(#mcGc)"><rect x="8" y="6" width="74" height="74" fill="#1d3a66"/><image href="${COUPLE}" x="11" y="8" width="68" height="68" preserveAspectRatio="xMidYMid slice"/><path d="M8 66 Q30 58 45 64 Q62 58 82 66 V80 H8Z" fill="#f4f8ff"/><g class="mc-fl">${Array.from({ length: 26 }, (_, i) => `<circle cx="${12 + ((i * 29) % 68)}" cy="${8 + ((i * 41) % 60)}" r="${1 + (i % 3) * 0.6}" fill="#fff"/>`).join('')}</g></g><circle cx="45" cy="42" r="34" fill="url(#mcGv)" stroke="#d8ecff" stroke-width="1.5"/><path d="M24 24 Q30 14 42 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M14 76 H76 L82 100 H8 Z" fill="url(#mcGb)"/><rect x="10" y="74" width="70" height="6" rx="3" fill="#a06a3c"/><rect x="28" y="84" width="34" height="11" rx="2" fill="#e3c14a"/><text x="45" y="92.5" font-size="8" font-weight="900" fill="#5a4310" text-anchor="middle" font-family="Georgia">C ♥ V</text></svg>`;
// 🕯️ Lyon pour la Fête des Lumières : Fourvière (basilique + tour métallique), le Vieux Lyon, la Saône
const MCLYON = (() => {
  const facades = Array.from({ length: 17 }, (_, i) => {
      const x = i * 25 - 6,
        h = 20 + ((i * 7) % 5) * 4,
        c = ['#d9a066', '#e6b07a', '#c97a56', '#e8c27e', '#d48a6a', '#b8704e'][i % 6],
        y = 88 - h;
      return `<rect x="${x}" y="${y}" width="24" height="${h}" fill="${c}"/><rect x="${x}" y="${y - 3}" width="24" height="4" fill="#7a3a2a"/>${Array.from({ length: Math.floor(h / 11) }, (_, r) =>
        [0, 1, 2]
          .map(
            col =>
              `<rect class="mc-lum" style="animation-delay:${-((i * 5 + r * 3 + col) % 9) * 0.41}s" x="${x + 3 + col * 7}" y="${y + 4 + r * 10}" width="4" height="6" rx=".8" fill="${(i + r + col) % 4 ? '#ffd27a' : '#3a2a3a'}"/>`
          )
          .join('')
      ).join('')}`;
    }).join(''),
    reflets = Array.from({ length: 24 }, (_, i) => `<rect x="${i * 18 + (i % 2) * 6}" y="${93 + (i % 3) * 3.4}" width="${6 + (i % 4) * 3}" height="1.4" rx=".7" fill="#ffcf6a" opacity=".4"/>`).join(''),
    // la basilique de Fourvière : 4 tours crénelées, le corps, la chapelle avec la Vierge dorée à côté
    basil = `<path d="M-34 40 V14 H-26 V10 H-24 V12 H-22 V10 H-20 V14 H-16 V22 L0 12 L16 22 V14 H20 V10 H22 V12 H24 V10 H26 V14 H34 V40 Z"/>`;
  return `<svg viewBox="0 0 410 104" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="mcLc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1430" stop-opacity="0"/><stop offset="1" stop-color="#16204a" stop-opacity=".9"/></linearGradient><linearGradient id="mcLe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a5a"/><stop offset="1" stop-color="#0a1230"/></linearGradient><linearGradient id="mcLb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8cfb8"/><stop offset=".5" stop-color="#f4eedd"/><stop offset="1" stop-color="#cfc4aa"/></linearGradient><clipPath id="mcLk">${basil}</clipPath></defs>
  <rect width="410" height="104" fill="url(#mcLc)"/><path d="M60 72 Q150 30 230 34 Q300 38 370 72 Z" fill="#14231c"/><path d="M60 72 Q150 30 230 34 Q300 38 370 72" stroke="#2a4a38" stroke-width="1.5" fill="none"/>
  <g transform="translate(205 22)"><g fill="url(#mcLb)">${basil}</g><path d="M-12 40 V28 Q-6 22 0 28 V40 M0 40 V28 Q6 22 12 28 V40" fill="#b8ad92"/><circle cx="0" cy="22" r="3" fill="#ffcf6a"/><g clip-path="url(#mcLk)"><rect class="mc-p mc-p1" x="-36" y="8" width="72" height="34" fill="#ff4fa3"/><rect class="mc-p mc-p2" x="-36" y="8" width="72" height="34" fill="#4fb7ff"/><rect class="mc-p mc-p3" x="-36" y="8" width="72" height="34" fill="#ffd23f"/></g><g transform="translate(44 6)"><rect x="-4" y="6" width="8" height="28" fill="#e8e0cc"/><path d="M-5 6 H5 L0 -2 Z" fill="#d8cfb8"/><path d="M-1.6 -2 H1.6 V-8 H-1.6 Z M0 -8 L2.4 -11 L0 -14 L-2.4 -11 Z" fill="#ffd23f"/></g></g>
  <g transform="translate(296 10)"><path d="M0 42 L7 4 L14 42 Z M2.5 30 H11.5 M3.6 22 H10.4 M4.8 14 H9.2" stroke="#b0b6bc" stroke-width="1.6" fill="none"/><circle class="mc-lum" cx="7" cy="3" r="2.2" fill="#ff4d6a"/></g>
  ${facades}<rect y="88" width="410" height="16" fill="url(#mcLe)"/>${reflets}<path d="M0 88 H410" stroke="#3a2a1a" stroke-width="1.6"/></svg>`;
})();
function evDeco() {
  const R = document.documentElement;
  EVMAR.forEach(id => {
    const on = S.own.includes(id) && S[id] !== false;
    R.classList.toggle(id, on);
    if (!on || document.getElementById(id)) return;
    const e = document.createElement('div');
    e.id = id;
    e.className = 'mc';
    if (id == 'mcgui') e.innerHTML = MCGUI;
    if (id == 'mcchat') e.innerHTML = MCCHAT;
    if (id == 'mcchaus') e.innerHTML = MCCHAUS;
    if (id == 'mcglobe') e.innerHTML = mcGlobe();
    if (id == 'mclyon') e.innerHTML = MCLYON;
    if (id != 'mclyon') e.onclick = () => mcTouche(id, e);
    else e.setAttribute('aria-hidden', 'true');
    document.body.appendChild(e);
  });
}
// une petite pluie d'émojis qui part d'un élément
function mcPluie(e, ic, n) {
  const r = e.getBoundingClientRect();
  for (let i = 0; i < n; i++) {
    const f = document.createElement('i');
    f.className = 'mc-pl';
    f.textContent = ic;
    f.style.left = r.left + r.width / 2 + 'px';
    f.style.top = r.top + r.height / 2 + 'px';
    f.style.setProperty('--dx', (Math.random() - 0.5) * 160 + 'px');
    f.style.setProperty('--dy', -40 - Math.random() * 110 + 'px');
    f.style.animationDelay = i * 0.05 + 's';
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 1600);
  }
}
function mcAnim(e, c, ms) {
  e.classList.remove(c);
  void e.offsetWidth;
  e.classList.add(c);
  setTimeout(() => e.classList.remove(c), ms);
}
function mcTouche(id, e) {
  try {
    SFX('tap');
  } catch (_) {}
  if (id == 'mcgui') {
    S.mcBisou = (S.mcBisou || 0) + 1;
    save();
    mcAnim(e, 'mc-bal', 900);
    mcPluie(e, '💋', 7);
    toast(`💋 Sous le gui, bisou obligatoire ! (bisou n°${S.mcBisou}, à réclamer en vrai)`);
  }
  if (id == 'mcchat') {
    const boude = Math.random() < 0.25;
    mcAnim(e, boude ? 'mc-boude' : 'mc-ron', 1600);
    if (boude) toast('😾 Le chat boude. Il voulait dormir.');
    else {
      mcPluie(e, '💕', 4);
      toast(['🐈 Rrrrrrr… Il ronronne.', '🐈 Il s’étire et se rendort sur tes onglets.', '🐈 Il te fait un petit clignement d’yeux. C’est un « je t’aime » de chat.'][Math.floor(Math.random() * 3)]);
    }
  }
  if (id == 'mcchaus') {
    mcAnim(e, 'mc-bal', 900);
    const j = evJour();
    if (S.mcMot == j) return toast('🧦 Les chaussettes sont vides… Reviens demain, j’y glisse un nouveau mot.');
    S.mcMot = j;
    save();
    const n = (today()[2] - 1) % MCMOTS.length;
    mcPluie(e, '✨', 6);
    popup(`<div class="mc-mot"><div class="mc-motic">🧦</div><p class="mc-motx">${esc(MCMOTS[n])}</p><p class="mc-motsg">— Valentin ♥</p></div><button onclick="closePop()">Trop mignon</button>`);
    try {
      slog('🧦', 'Lit le petit mot de la chaussette');
    } catch (_) {}
  }
  if (id == 'mcglobe') {
    mcAnim(e, 'mc-sec', 2600);
  }
}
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
