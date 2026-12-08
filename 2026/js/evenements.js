/* ---------- Événements spéciaux (se lancent tout seuls à leur date, heure de Paris) ----------
   Validés par Valentin. Chaque événement : une annonce une fois (S.evVu), puis son effet.
   Pour essayer : menu triche (mode admin) → « 🎉 Événements spéciaux » (petit calendrier, gardé sur l'appareil dans
   avent_evt), ou dans la version de test &evt=<id> dans l'adresse (ex. 2026/?test&evt=neige).
   neige    ven. 11 : tempête de neige, cases à déneiger, une case cache un cadeau (S.evNz)
   casino   dim. 13 : Happy Hour, casino ouvert en avant-première, gains ×2, coffre de Pépin (S.evJack)
   panne    mar. 15, 21 h → minuit : panne de courant, lampe torche, interrupteur caché (S.evPanne)
   vacances jeu. 17 : Valentin en vacances, la boutique tenue par le brigadier Gérald (prix farfelus)
   de       sam. 19 : le dé du destin (3 bonnes faces, 3 pièges ; prix doublés jusqu'au prochain achat : S.evDe.paye) (S.evDe)
   bebe     lun. 21 : mode bébé : scène « Imprévu au commissariat » (STORY.bebe, le fils de Pépin remplace son papa),
            puis tout le calendrier parle comme un bébé (js/langue.js)
   marche   mar. 22 : Marché de Noël dans la boutique (3 décos rares : aurore, guirlande, traîneau, dans SHOP) */
const EVTS = {
  neige: { j: 20261211 },
  casino: { j: 20261213 },
  panne: { j: 20261215, h: [21, 24] },
  vacances: { j: 20261217 },
  de: { j: 20261219 },
  bebe: { j: 20261221 },
  marche: { j: 20261222 }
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
    document.querySelector('.mysl,#v3z') ||
    document.body.classList.contains('playing')
  );

/* ----- annonces (une fois par événement) ----- */
const EVIC = { neige: '❄️', casino: '🍸', vacances: '📧', marche: '🎄' };
const EVANN = {
  neige: [
    'Tempête de neige !',
    'Cette nuit, il a neigé sur le calendrier : toutes les cases sont sous la neige. <b>Touche une case pour la déneiger</b> (ou frotte-la avec la souris).<br>Une des cases cache un cadeau 🎁…',
    '❄️ Au boulot !'
  ],
  casino: [
    'Happy Hour au casino',
    'Aujourd’hui seulement, le casino ouvre en avant-première : <b>tous les gains sont doublés</b>, à la roulette, à la machine à sous et à la roue de la chance.<br>Et Pépin a perdu la clé de son coffre… <b>1 essai gratuit</b> 🔑',
    '🎰 J’y vais !',
    'casino'
  ],
  vacances: [
    'Réponse automatique',
    '<div class="evmail"><div class="evmail-h"><b>De :</b> Valentin<br><b>Objet :</b> Absent du bureau 🏖️</div>Bonjour,<br><br>Valentin est actuellement <b>absent</b> (vacances bien méritées) et reviendra demain.<br>Pour toute urgence, la boutique est tenue par le <b>brigadier Gérald</b>.<br><br><i>Attention : il ne connaît pas les prix.</i><br><br>Cordialement,<br>le répondeur</div>',
    '🛍️ Voir la boutique de Gérald',
    'shop'
  ],
  marche: [
    'Le Marché de Noël est arrivé !',
    'Pour une seule journée, un petit chalet s’installe dans la boutique avec <b>3 décorations rares</b> : une aurore boréale, une guirlande lumineuse et le traîneau du Père Noël.<br>Demain, le chalet repart…',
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
    if (!evLibre() || (EVANN[id][3] && view == EVANN[id][3])) return ++n < 200 ? setTimeout(essai, 3000) : (evAttend = 0);
    S.evVu = [...(S.evVu || []), id + evJour()];
    save();
    evAttend = 0;
    const [t, x, b, ou] = EVANN[id];
    popup(
      evCarte(
        id,
        EVIC[id],
        t,
        id == 'vacances' ? x : `<p>${x}</p>`,
        `<button onclick="${ou ? `go('${ou}')` : 'closePop()'}">${b}</button>${ou ? '<button class="alt" onclick="closePop()">Plus tard</button>' : ''}`
      )
    );
    try {
      SFX('perfect');
    } catch (_) {}
    slog('🎉', 'Événement spécial : ' + EVIC[id] + ' ' + t);
  };
  setTimeout(essai, 4500);
}

/* ----- ❄️ tempête de neige : les cases à déneiger ----- */
function evNz() {
  if (!S.evNz || S.evNz.k != evJour()) S.evNz = { k: evJour(), c: {}, b: 1 + Math.floor(Math.random() * 24), ok: 0 };
  return S.evNz;
}
const evNzNiv = d => {
  const v = evNz().c[d];
  return v == null ? 3 : v;
};
function evNeigeCal() {
  if (!evt('neige')) return;
  document.querySelectorAll('main .cal .day').forEach((b, i) => {
    const d = i + 1,
      v = evNzNiv(d);
    if (v > 0) b.insertAdjacentHTML('beforeend', `<span class="evnz" data-d="${d}" style="opacity:${v / 3}"><i class="evnz-b"></i><i class="evnz-p">❄</i></span>`);
  });
  const c = document.querySelector('main .cal');
  if (c && !c.dataset.nz) {
    c.dataset.nz = 1;
    let px = 0,
      py = 0,
      dist = 0;
    // à la souris : frotter la case en passant dessus
    c.addEventListener('pointermove', e => {
      if (e.pointerType != 'mouse') return;
      dist += Math.hypot(e.clientX - px, e.clientY - py);
      px = e.clientX;
      py = e.clientY;
      if (dist < 70) return;
      dist = 0;
      const b = e.target.closest('.day');
      if (b) evNzPelle([...c.children].indexOf(b) + 1);
    });
  }
}
function evNzPelle(d) {
  const z = evNz(),
    v = evNzNiv(d);
  if (v <= 0) return false;
  z.c[d] = v - 1;
  save();
  const el = document.querySelector(`.evnz[data-d="${d}"]`);
  try {
    SFX('tap');
  } catch (_) {}
  if (el) {
    // petite gerbe de neige qui s'envole du coup de pelle
    const b = el.parentNode;
    for (let q = 0; q < 7; q++) {
      const f = document.createElement('i');
      f.className = 'evpouf';
      f.style.left = 20 + Math.random() * 60 + '%';
      f.style.top = 20 + Math.random() * 50 + '%';
      f.style.setProperty('--dx', (Math.random() - 0.5) * 70 + 'px');
      f.style.setProperty('--dy', -20 - Math.random() * 45 + 'px');
      b.appendChild(f);
      setTimeout(() => f.remove(), 700);
    }
    el.style.opacity = (v - 1) / 3;
    el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 220 });
    if (v - 1 <= 0) setTimeout(() => el.remove(), 250);
  }
  if (v - 1 <= 0 && d == z.b && !z.ok) {
    z.ok = 1;
    save();
    setTimeout(() => {
      popup(
        evCarte(
          'neige',
          '🎁',
          'Un cadeau sous la neige !',
          `<p>Sous la case ${d}, tu trouves un petit paquet bien au chaud.</p><div class="evgain">+30 ⭐</div>`,
          '<button onclick="closePop()">Merci la neige ❄️</button>',
          'Tempête de neige'
        )
      );
      award(30, 'cadeau sous la neige');
      confetti();
    }, 300);
    slog('🎁', `Tempête de neige : trouve le cadeau sous la case ${d}`);
  }
  return true;
}
// appelé au début de tapDay() : une case encore sous la neige se déneige au lieu de s'ouvrir
const evNeigeTap = d => evt('neige') && evNzPelle(d);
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

/* ----- 🍸 casino : le coffre de Pépin (un essai gratuit) ----- */
const evCasinoX = () => (evt('casino') ? 2 : 1);
function evCasinoBan() {
  if (!evt('casino')) return '';
  return evBandeau(
    'casino',
    '🍸',
    'Happy Hour · gains ×2',
    'Aujourd’hui seulement · Pépin a perdu la clé de son coffre',
    S.evJack ? '<span class="evban-ok">Coffre ouvert ✓</span>' : `<button class="sm" onclick="evCoffre()">🔑 Coffre de Pépin</button>`
  );
}
function evCoffre() {
  if (S.evJack || !evt('casino')) return;
  S.evJack = evJour();
  const g = [60, 80, 100, 150][Math.floor(Math.random() * 4)];
  save();
  popup(
    evCarte(
      'casino',
      '🔐',
      'Le coffre de Pépin',
      `<div class="evsafe" id="evcof"><div class="evsafe-in">💰</div><div class="evsafe-door"><i class="evsafe-dial"></i><i class="evsafe-h"></i></div></div><p id="evcoft" class="muted">Ça force… ça force…</p>`,
      '',
      'Happy Hour'
    )
  );
  try {
    SFX('tap');
  } catch (_) {}
  setTimeout(() => {
    const c = document.getElementById('evcof');
    if (c) c.classList.add('ouvert');
    const t = document.getElementById('evcoft');
    if (t) t.outerHTML = `<div class="evgain">+${g} ⭐</div><p class="muted">Ne dis rien à Pépin.</p><div class="evc-bt"><button onclick="closePop();casinoView()">Merci Pépin 🤫</button></div>`;
    S.pts += g;
    save();
    hdr();
    confetti();
    try {
      SFX('win');
    } catch (_) {}
    slog('🔑', `Coffre de Pépin (Happy Hour) : +${g} ⭐`);
  }, 1600);
}

/* ----- ⚡ panne de courant (21 h → minuit) : lampe torche et interrupteur caché ----- */
let evTx = innerWidth / 2,
  evTy = innerHeight / 2;
function evPanneMaj() {
  let o = document.getElementById('evpanne');
  const on = evt('panne') && S.evPanne != evJour() && evLibre();
  if (!on) {
    if (o && !evt('panne')) o.remove();
    if (o) o.hidden = true;
    return;
  }
  if (!o) {
    o = document.createElement('div');
    o.id = 'evpanne';
    o.innerHTML =
      '<div class="evnoir"></div><button id="evsw" aria-label="Interrupteur"><b></b><b></b><i></i></button><div class="evpanne-aide">🔦 Promène ta lampe pour trouver l’interrupteur</div>';
    document.body.appendChild(o);
    // l'interrupteur se cache à un endroit différent chaque soir (ou presque)
    const sw = o.querySelector('#evsw'),
      r = (Math.random() * 1e9) | 0;
    sw.style.left = 8 + (r % 78) + 'vw';
    sw.style.top = 18 + ((r >> 8) % 62) + 'vh';
    sw.onclick = evLumiere;
    const bouge = e => {
      const p = e.touches ? e.touches[0] : e;
      if (!p) return;
      evTx = p.clientX;
      evTy = p.clientY;
      evTorche();
    };
    addEventListener('pointermove', bouge, { passive: true });
    addEventListener('pointerdown', bouge, { passive: true });
    addEventListener('touchmove', bouge, { passive: true });
    o.classList.add('flic');
    toast('⚡ Panne de courant ! Promène ta lampe torche 🔦 pour trouver l’interrupteur…');
    try {
      SFX('bad');
    } catch (_) {}
    if (!window.__evPanneLog) {
      window.__evPanneLog = 1;
      slog('⚡', 'Panne de courant : elle cherche l’interrupteur');
    }
  }
  o.hidden = false;
  evTorche();
}
function evTorche() {
  const o = document.getElementById('evpanne');
  if (!o) return;
  o.style.setProperty('--x', evTx + 'px');
  o.style.setProperty('--y', evTy + 'px');
  const s = o.querySelector('#evsw'),
    R = s.getBoundingClientRect(),
    d = Math.hypot(R.left + R.width / 2 - evTx, R.top + R.height / 2 - evTy);
  s.style.opacity = Math.max(0, Math.min(1, (150 - d) / 70));
}
function evLumiere() {
  S.evPanne = evJour();
  save();
  const o = document.getElementById('evpanne');
  if (o) {
    o.classList.add('fin');
    setTimeout(() => o.remove(), 700);
  }
  award(25, 'lumière rallumée 💡');
  confetti();
  try {
    SFX('win');
  } catch (_) {}
  toast('💡 Et la lumière fut !');
  slog('💡', 'Panne de courant : interrupteur trouvé (+25 ⭐)');
}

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

/* ----- 🎄 Marché de Noël : les 3 décos rares (achetées, elles restent) ----- */
const EVMAR = ['aurore', 'guirlande', 'traineau'];
const evMarcheItems = () => SHOP.filter(x => x.marche && (evt('marche') || S.own.includes(x.id)));
function evDeco() {
  const R = document.documentElement;
  EVMAR.forEach(id => {
    const on = S.own.includes(id) && S[id] !== false;
    R.classList.toggle('dk-' + id, on);
    if (on && !document.getElementById('dk-' + id)) {
      const e = document.createElement('div');
      e.id = 'dk-' + id;
      e.setAttribute('aria-hidden', 'true');
      e.innerHTML =
        id == 'aurore'
          ? '<i></i><i></i><i></i>'
          : id == 'guirlande'
            ? Array.from({ length: 22 }, (_, k) => `<i style="--k:${k}"></i>`).join('')
            : '<span>🦌🦌🛷</span>';
      document.body.appendChild(e);
    }
  });
}

/* ----- à chaque affichage (appelé par render()) et toutes les secondes pour la panne et l'écran à l'envers ----- */
function evRender() {
  try {
    evDeco();
    evFlocons();
    evFlip();
    evPanneMaj();
    evAnnonces();
    evDeOffre();
  } catch (_) {}
}
setInterval(() => {
  if (document.hidden) return;
  try {
    evFlip();
    evPanneMaj();
  } catch (_) {}
}, 1000);

/* ----- menu triche : petit calendrier des événements, et bouton pour en forcer un sur cet appareil ----- */
const EVCAL = [
  [8, 'soldes', '🏷️', 'Soldes de Noël (8 au 10)'],
  [9, 'soldes', '🏷️'],
  [10, 'soldes', '🏷️'],
  [11, 'neige', '❄️', 'Tempête de neige'],
  [13, 'casino', '🍸', 'Happy Hour au casino'],
  [15, 'panne', '⚡', 'Panne de courant (21 h → minuit)'],
  [17, 'vacances', '🏖️', 'Valentin en vacances'],
  [19, 'de', '🎲', 'Dé du destin'],
  [21, 'bebe', '👶', 'Mode bébé (Pépin junior)'],
  [22, 'marche', '🎄', 'Marché de Noël']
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
    if (id == 'neige') S.evNz = null;
    if (id == 'casino') S.evJack = 0;
    if (id == 'panne') S.evPanne = 0;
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
