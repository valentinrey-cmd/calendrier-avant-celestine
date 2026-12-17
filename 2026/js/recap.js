/* ================= 📼 « Notre année » : le récap de l'aventure de Célestine =================
   Une rétrospective façon « récap de l'année » : 15 pages qui défilent toutes seules, calées sur la chanson
   (RECAP.mus = « I Feel It Coming », The Weeknd ft. Daft Punk, montée à 3 min 07 : voir outils/recap/LISEZMOI.md).
   - Débloqué après le boss final (S.vbDone) : invitation après le générique (recapInvite(), appelée par vCredits()),
     carte dans les Trésors (recapCarte(), dans meView()), et triche « 📼 Voir le récap » du mode admin.
   - Ne fait que LIRE la partie (S) : rien n'est modifié, sauf S.recapVu (heure de la 1re fois qu'il a été vu en entier).
   - recapDonnees() calcule tous les chiffres ; RECAPPAGES = les 15 pages (html + animations) ;
     recapOuvre() = le lecteur plein écran (#recap) : horloge = la musique, page = RECAPT, temps = RECAPB.
   - Décor : recapScene() dessine dans un canvas le motif géométrique de chaque page (RECAPSC : anneaux, rayons,
     rayures, blobs, confettis, toise…, motifs dans RECAPM), qui pulse sur chaque temps de la chanson ; le passage
     d'une page à l'autre est un volet en deux couleurs (RECAPTR : cercle, rayures, pastilles, stores, losange, balayage).
   - Mise en scène du texte : rkMots() (mots qui montent derrière un cache), rkEcho() (titre en écho), rkRoll()
     (chiffres qui roulent comme un compteur), rkBande() (bandeau qui défile), rkForme() (formes : étoile, fleur, blob).
   - Polices : RkTitre (Unbounded) et RkSerif (Instrument Serif italique), dans media/polices/.
   - Toucher à droite = page suivante, à gauche = précédente, appui long = pause, ✕ = fermer.
   - Styles .ra-… et .rk-… dans css/14-recap.css. */

// les temps de la chanson montée (en secondes), mesurés sur le fichier
const RECAPB = [
  0.97, 1.65, 2.28, 2.93, 3.55, 4.23, 4.85, 5.53, 6.13, 6.8, 7.43, 8.1, 8.73, 9.4, 10.01, 10.68, 11.31, 11.98, 12.61, 13.26, 13.89, 14.56,
  15.16, 15.84, 16.46, 17.14, 17.76, 18.41, 19.04, 19.69, 20.34, 20.99, 21.62, 22.29, 22.92, 23.57, 24.2, 24.87, 25.5, 26.17, 26.8, 27.45,
  28.1, 28.75, 29.35, 30.02, 30.65, 31.32, 31.95, 32.6, 33.25, 33.9, 34.53, 35.18, 35.8, 36.48, 37.1, 37.78, 38.41, 39.06, 39.71, 40.36,
  40.98, 41.63, 42.28, 42.93, 43.56, 44.21, 44.84, 45.51, 46.14, 46.79, 47.44, 48.09, 48.74, 49.39, 50.02, 50.67, 51.29, 51.97, 52.59,
  53.22, 53.87, 54.52, 55.17, 55.82, 56.45, 57.12, 57.75, 58.42, 59.05, 59.7, 60.35, 61, 61.63, 62.28, 62.93, 63.58, 64.23, 64.88, 65.5,
  66.15, 66.78, 67.45, 68.08, 68.73, 69.38, 70.03, 70.66, 71.31, 71.94, 72.61, 73.24, 73.89, 74.54, 75.19, 75.81, 76.49, 77.11, 77.76,
  78.39, 79.06, 79.71, 80.36, 80.99, 81.64, 82.27, 82.94, 83.57, 84.22, 84.85, 85.52, 86.15, 86.8, 87.42, 88.1, 88.75, 89.4, 90.02, 90.67,
  91.3, 91.95, 92.58, 93.25, 93.88, 94.55, 95.18, 95.83, 96.46, 97.13, 97.76, 98.41, 99.06, 99.71, 100.33, 100.98, 101.61, 102.28, 102.91,
  103.58, 104.21, 104.86, 105.51, 106.16, 106.79, 107.44, 108.07, 108.74, 109.37, 110.02, 110.67, 111.32, 111.94, 112.59, 113.22, 113.89,
  114.52, 115.17, 115.82, 116.47, 117.1, 117.77, 118.4, 119.05, 119.7, 120.35, 121, 121.63, 122.28, 122.93, 123.58, 124.23, 124.85, 125.5,
  126.15, 126.8, 127.43, 128.08, 128.73, 129.38, 130.01, 130.68, 131.33, 131.96, 132.61, 133.26, 133.89, 134.54, 135.19, 135.84, 136.49,
  137.14, 137.76, 138.41, 139.04, 139.71, 140.34, 140.99, 141.64, 142.29, 142.92, 143.57, 144.2, 144.87, 145.5, 146.17, 146.8, 147.45,
  148.07, 148.75, 149.37, 150.02, 150.65, 151.32, 151.97, 152.6, 153.25, 153.9, 154.53, 155.18, 155.83, 156.48, 157.11, 157.76, 158.39,
  159.04, 159.69, 160.34, 160.96, 161.64, 162.29, 162.91, 163.56, 164.22, 164.84, 165.49, 166.14, 166.79, 167.44, 168.09, 168.72, 169.37,
  170, 170.67, 171.3, 171.95, 172.6, 173.25, 173.87, 174.53, 175.15, 175.82, 176.47, 177.12, 177.75, 178.4
];
// début de chaque page (en secondes), toujours sur une mesure de la chanson
const RECAPT = [0, 16.46, 26.8, 37.1, 52.59, 62.93, 73.24, 83.57, 93.88, 109.37, 119.7, 130.01, 142.92, 155.83, 176.47];
const RECAPFIN = 187; // fin de la chanson
const RECAPTB = 0.6452; // durée d'un temps
// couleurs du fond de chaque page : [fond, aurore 1, aurore 2, lumière]
// le décor de chaque page : motif (RECAPM) et couleurs [fond, 1, 2, 3], tx = couleur du texte (clair ou foncé)
const RECAPSC = [
  { m: 'rayons', c: ['#0d0614', '#22102a', '#5e1a4a', '#ffcf6b'], tx: '#fff2e0' },
  { m: 'anneaux', c: ['#ff3d7f', '#ff8a3d', '#7a1fa2', '#ffd23f'], tx: '#fff' },
  { m: 'soleil', c: ['#1e2bd6', '#2f43ff', '#ff5ca8', '#c6ff3d'], tx: '#fff' },
  { m: 'grille', c: ['#0d5c44', '#1f8f63', '#f6e7c1', '#ffd23f'], tx: '#f8f1de' },
  { m: 'blobs', c: ['#ffd23f', '#ff8a3d', '#ff3d7f', '#fff1a8'], tx: '#1b1035' },
  { m: 'rayures', c: ['#1b1035', '#251747', '#ff3d7f', '#3dd6ff'], tx: '#fff' },
  { m: 'confettis', c: ['#241300', '#f0a020', '#ffd23f', '#fff1b8'], tx: '#fff3d6' },
  { m: 'losanges', c: ['#ff8fb8', '#ff74a6', '#ffb3cf', '#7a1fa2'], tx: '#3a0a26' },
  { m: 'toise', c: ['#b3122e', '#8f0d24', '#ff5a6e', '#ffe3e8'], tx: '#fff' },
  { m: 'nuit', c: ['#070b2a', '#1a2a7a', '#6f5bff', '#ffe07a'], tx: '#eef0ff' },
  { m: 'egaliseur', c: ['#c6ff3d', '#1b1035', '#a6e22a', '#ff3d7f'], tx: '#12081f' },
  { m: 'vagues', c: ['#4e1380', '#7a1fa2', '#b44dff', '#ff8a3d'], tx: '#fff' },
  { m: 'points', c: ['#fff1e3', '#ffd9c2', '#ffb3cf', '#ffd23f'], tx: '#3a0a26' },
  { m: 'nuit', c: ['#05040c', '#1a0f2e', '#3a1a40', '#ffd76a'], tx: '#fff4e6' },
  { m: 'fleurs', c: ['#ff3d7f', '#ff6f9c', '#7a1fa2', '#ffd23f'], tx: '#fff' }
];
// le volet qui fait entrer chaque page (dans l'ordre des pages)
const RECAPTR = [
  'cercle',
  'cercle',
  'rayures',
  'pastilles',
  'stores',
  'losange',
  'balayage',
  'rayures',
  'stores',
  'pastilles',
  'cercle',
  'balayage',
  'losange',
  'cercle',
  'pastilles'
];
const RECAPJEU = {
  memory: '🧠',
  colony: '🐜',
  melee: '🌶️',
  flappy: '🐦',
  balls: '🏺',
  hockey: '🏒',
  zip: '⚡',
  bubble: '🫧',
  arrows: '🏹',
  picross: '🧩',
  simon: '🏔️',
  sudoku: '🔢',
  photo: '👁️',
  stack: '🎁',
  blocks: '🧱',
  fleche: '✏️',
  rush: '🚗',
  candy: '🍬',
  g2048: '🔢',
  spot: '🔍',
  relier: '✍️',
  pins: '📌',
  quiz: '💞',
  jigsaw: '🧩'
};
// les photos du diaporama (une par mesure) ; celle du mot de la fin est RECAP.mot (Tenerife sous les étoiles)
const RECAPPH = ['eiffel', 'neige', 'halloween', 'gala', 'bisou'];

const recapNb = n => Math.round(n).toLocaleString('fr-FR');
const recapPl = (n, s, p) => n + ' ' + (n > 1 ? p || s + 's' : s);
function recapNomJeu(g) {
  for (const d in DAYS) if (DAYS[d].g == g) return { n: DAYS[d].t.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '').trim(), d: +d };
  return { n: g, d: 0 };
}
// tous les chiffres du récap, lus dans la partie (rien n'est modifié)
function recapDonnees() {
  const st = S.st || {},
    days = S.days || {},
    op = S.opened || [];
  // les 24 jours
  const J = [];
  for (let d = 1; d <= 24; d++) {
    const x = days[d] || {};
    J.push({
      d,
      k: x.done && !x.lost ? (x.fails ? 'ok' : 'top') : x.lost ? 'perdu' : op.includes(d) ? 'cours' : 'ferme',
      f: x.fails || 0,
      sc: x.score || 0
    });
  }
  const top = J.filter(x => x.k == 'top').length,
    reussis = J.filter(x => x.k == 'top' || x.k == 'ok').length,
    essais = J.reduce((a, x) => a + x.f, 0),
    dur = J.filter(x => x.f).sort((a, b) => b.f - a.f || (b.k == 'perdu') - (a.k == 'perdu') || b.d - a.d)[0];
  // les jeux
  const G = Object.entries(st)
    .map(([g, v]) => ({ g, ...recapNomJeu(g), ic: RECAPJEU[g] || '🎮', p: v.p || 0, w: v.w || 0, tt: v.tt || 0, bt: v.bt }))
    .filter(x => x.p);
  const parTemps = G.slice().sort((a, b) => b.tt - a.tt),
    parties = G.reduce((a, x) => a + x.p, 0),
    acharne = G.filter(x => x.p >= 6 && x.w / x.p < 0.5).sort((a, b) => b.p - a.p)[0] || G.slice().sort((a, b) => b.p - a.p)[0],
    parfait = G.filter(x => x.p >= 3 && x.w == x.p && x != acharne).sort((a, b) => b.p - a.p)[0],
    eclair = G.filter(x => x.bt && x.w && x != acharne && x != parfait).sort((a, b) => a.bt - b.bt)[0];
  // les boss
  const BO = BOSSD.map(d => {
    const c = bossCfg(d) || {};
    return {
      d,
      n: c.n,
      ic: c.ic,
      img: c.who == 'valentin' ? VIMG.v : SIMG[c.who] || '',
      ok: !!(S.boss || {})[d],
      e: (S.bossTry || {})[d] || 0
    };
  });
  // les bons achetés (les mêmes regroupés)
  const bons = [];
  (S.bons || []).forEach(b => {
    const m = bons.find(x => x.n == b.n);
    m ? m.x++ : bons.push({ ic: b.ic, n: b.n, x: 1, u: !!b.used });
  });
  // les trouvailles
  const nk = o => Object.keys(o || {}).length;
  let oeufs = 0,
    succes = 0;
  try {
    oeufs = achEggs();
  } catch (_) {}
  try {
    succes = ACHS.filter(a => achS()[a.id]).length;
  } catch (_) {}
  const TR = [
    { ic: '🥚', n: 'Œufs cachés', v: oeufs, m: 24 },
    { ic: '🔍', n: 'Secrets des scènes', v: Math.min(12, nk(S.sEggs)), m: 12 },
    { ic: '🏆', n: 'Succès', v: succes, m: typeof ACHS != 'undefined' ? ACHS.length : 0 },
    { ic: '🧩', n: 'Picross bonus', v: nk(S.pcBon), m: typeof PCBON != 'undefined' ? PCBON.length : 32 },
    { ic: '✨', n: 'Guirlandes allumées', v: nk((S.guirl || {}).niv), m: 12, si: !!S.guirl },
    { ic: '❄️', n: 'Secrets du toit', v: nk(S.mysSec), m: 12 }
  ].filter(x => x.si !== false && x.m);
  // la musique
  const PL = (CONTENU.playlist || []).map((c, i) => ({ ...c, j: i + 1, x: (S.mplays || {})[i + 1] || 0 })).filter(x => x.x);
  PL.sort((a, b) => b.x - a.x);
  // le profil de détective (de 0 à 1)
  const dFaits = J.filter(x => x.k != 'ferme' && x.k != 'cours').length || 1,
    de = S.evDeFaits || [],
    deBon = (() => {
      try {
        return de.filter(id => (EVDE.find(f => f[0] == id) || [])[1]).length;
      } catch (_) {
        return 0;
      }
    })();
  const AX = [
    {
      k: 'pers',
      n: 'Persévérance',
      v: Math.min(1, parties / 180),
      t: 'L’Infatigable',
      x: 'Tu ne lâches jamais rien : une partie de plus, toujours une de plus.'
    },
    {
      k: 'prec',
      n: 'Précision',
      v: top / dFaits,
      t: 'La Tireuse d’élite',
      x: 'Du premier coup, la plupart du temps. Les suspects n’avaient aucune chance.'
    },
    {
      k: 'obs',
      n: 'Observation',
      v: Math.min(1, (oeufs + nk(S.sEggs)) / 30),
      t: 'L’Œil de lynx',
      x: 'Rien ne t’échappe : œufs, secrets, détails cachés… tu as tout vu.'
    },
    {
      k: 'cur',
      n: 'Curiosité',
      v: Math.min(1, (succes / (typeof ACHS != 'undefined' ? ACHS.length : 40) + nk(S.pcBon) / 32) / 1.4),
      t: 'La Fouineuse',
      x: 'Tu as tout essayé, tout ouvert, tout testé. Pépin est impressionné.'
    },
    {
      k: 'ch',
      n: 'Chance',
      v: Math.min(1, 0.35 + deBon * 0.15 + (S.gem || 0) / 80),
      t: 'La Bonne Étoile',
      x: 'Le dé, la roue, le casino… la chance t’a souri plus d’une fois.'
    },
    {
      k: 'sh',
      n: 'Shopping',
      v: Math.min(1, (S.bons || []).length / 6),
      t: 'La Reine du shopping',
      x: 'Tes étoiles ne sont jamais restées longtemps dans ta poche.'
    }
  ];
  const domi = AX.slice().sort((a, b) => b.v - a.v)[0];
  // les photos et leurs légendes (celles de l'album)
  const leg = k => {
    for (const c of (CONTENU.album || {}).chapitres || []) for (const p of c.photos || []) if (p.src == ALIMG[k]) return p;
    return {};
  };
  const PH = RECAPPH.filter(k => ALIMG[k]).map(k => ({
    src: ALIMG[k],
    t: leg(k).titre || '',
    dt: leg(k).date || '',
    pos: leg(k).pos || 'center'
  }));
  const tj = +S.tj || 0;
  return {
    J,
    top,
    reussis,
    essais,
    dur,
    G,
    parTemps,
    parties,
    acharne,
    parfait,
    eclair,
    BO,
    fin: !!S.vbDone,
    bons,
    TR,
    PL,
    AX,
    domi,
    PH,
    tj,
    earned: S.earned || 0,
    gem: S.gem || 0,
    de: de.length,
    deBon,
    lock: S.lockTaps || 0,
    chat: S.funCatN || 0,
    deco: (S.own || []).length
  };
}

/* ---------- la mise en scène ---------- */
// un élément qui entre en scène après d secondes (cl = façon d'entrer : ra-up, ra-pop, ra-left, ra-right, ra-slam, ra-blur…)
const ra = (cl, d, h, st) => `<div class="ra-a ${cl}" style="--d:${(+d).toFixed(2)}s${st ? ';' + st : ''}">${h}</div>`;
const rb = n => n * RECAPTB; // n temps de la chanson, en secondes
// des mots qui montent un par un derrière un cache (txt déjà échappé)
const rkMots = (txt, d, cl, pas) =>
  `<p class="rk-mots ${cl || ''}">${txt
    .split(' ')
    .map((w, i) => `<span class="rk-w"><span style="--d:${(d + i * (pas || 0.09)).toFixed(2)}s">${w}</span></span>`)
    .join(' ')}</p>`;
// un titre en écho : trois contours qui s'empilent derrière le texte plein
const rkEcho = (txt, d, cl) =>
  `<div class="rk-echo ${cl || ''}" style="--d:${(+d).toFixed(2)}s">${[3, 2, 1].map(i => `<span class="rk-e rk-e${i}" aria-hidden="true">${txt}</span>`).join('')}<span class="rk-e0">${txt}</span></div>`;
// un nombre dont les chiffres roulent (lancé par le lecteur à data-at secondes)
const rkRoll = (n, at, cl) =>
  `<span class="rk-roll ${cl || ''}" data-at="${(+at).toFixed(2)}">${[...recapNb(n)]
    .map(ch =>
      /\d/.test(ch)
        ? `<span class="rk-dg"><span class="rk-col" data-v="${ch}">${'01234567890123456789'
            .split('')
            .map(k => `<i>${k}</i>`)
            .join('')}</span></span>`
        : `<span class="rk-sep">${ch == ' ' || ch == '\u202f' || ch == '\u00a0' ? '\u2009' : ch}</span>`
    )
    .join('')}</span>`;
// un bandeau de texte qui défile en boucle
const rkBande = (txt, cl, d) =>
  `<div class="rk-bande ${cl || ''}" style="--d:${(+(d || 0)).toFixed(2)}s"><div>${`<span>${txt}</span>`.repeat(6)}</div></div>`;
// des formes (svg, viewBox -50..50) : étoile à pointes, fleur festonnée, blob, cœur
function rkForme(k, c, cl) {
  let p = '';
  if (k == 'etoile' || k == 'eclat') {
    const n = k == 'etoile' ? 12 : 20,
      ri = k == 'etoile' ? 36 : 40;
    for (let i = 0; i < n * 2; i++) {
      const a = (i * Math.PI) / n - Math.PI / 2,
        r = i % 2 ? ri : 50;
      p += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1);
    }
    p = `<path d="${p}Z"/>`;
  } else if (k == 'fleur') {
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2,
        r = 42 + Math.abs(Math.sin(a * 4)) * 8;
      p += (i ? 'L' : 'M') + (Math.cos(a) * r).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1);
    }
    p = `<path d="${p}Z"/>`;
  } else if (k == 'blob') p = '<path d="M38 -22C50 2 40 34 12 44C-16 54 -46 36 -48 6C-50 -24 -30 -46 -4 -46C18 -46 30 -38 38 -22Z"/>';
  else if (k == 'coeur')
    p = '<path d="M0 44C-30 22-48 6-48-14-48-32-34-44-20-44-10-44-3-38 0-30 3-38 10-44 20-44 34-44 48-32 48-14 48 6 30 22 0 44Z"/>';
  return `<svg class="rk-f ${cl || ''}" viewBox="-50 -50 100 100" fill="${c}">${p}</svg>`;
}
function recapDuree(s) {
  const m = Math.floor(s / 60),
    h = Math.floor(m / 60);
  return h ? { h, m: m % 60 } : { h: 0, m };
}
const recapDureeT = s => (recapDuree(s).h ? recapDuree(s).h + ' h ' + String(recapDuree(s).m).padStart(2, '0') : recapDuree(s).m + ' min');

/* ---------- les pages ---------- */
const RECAPPAGES = [
  // 0 · ouverture : le dossier classé
  {
    h: D => `<div class="ra-c">
      ${ra('ra-blur', 0.5, '<p class="rk-k">Commissariat du lieutenant Pépin · Lyon</p>')}
      ${ra('ra-br', 1.2, `<div class="rk-brac"><img src="${RECAP.bracelet}" alt=""><i class="rk-brille"></i></div>`)}
      ${rkEcho('DOSSIER', rb(5), 'rk-h1 rk-or')}
      ${ra('ra-slam', rb(6.5), '<p class="rk-n24 rk-bat">N°24</p>')}
      ${ra('ra-up', rb(8.5), '<p class="rk-it rk-it-l">Le bracelet au cœur rose</p>')}
      ${ra('ra-tampon', rb(12.4), '<b>CLASSÉ</b>')}
      ${rkMots('L’enquête est terminée.', rb(16.5), 'rk-lead')}
      ${ra('ra-up', rb(19.5), '<p class="rk-it">Mais avant de refermer le dossier…</p>')}
    </div>`,
    go: (el, f, D, P, E) => P.push(setTimeout(() => (E.secoue(), f.eclat(0.5, 0.52, 70)), rb(12.4) * 1000 + 120))
  },
  // 1 · le titre
  {
    h: D => `${rkBande('CÉLESTINE ✦ DOSSIER N°24 ✦ RÉCAP 2026 ✦ ', 'rk-b1', 0.2)}${rkBande('ENQUÊTRICE ♥ LYON ♥ DÉCEMBRE ♥ ', 'rk-b2', 0.45)}
    <div class="ra-c">
      ${ra('ra-pop', 0.45, '<p class="rk-pill">Récap · Décembre 2026</p>')}
      ${ra('ra-left', 0.6, '<p class="rk-geant">TON</p>')}
      ${ra('ra-right', 0.6 + rb(1), '<p class="rk-geant rk-jaune rk-bat">ANNÉE</p>')}
      ${ra('ra-up', 0.6 + rb(2.5), '<p class="rk-it rk-it-xl">d’enquêtrice</p>')}
      ${ra('ra-sign', rb(5), '<p class="rk-main">Célestine</p><svg class="rk-trait" viewBox="0 0 300 30"><path d="M6 20C70 4 150 30 294 10" pathLength="1"/></svg>')}
      <div class="rk-puces">${[
        [D.reussis, 'défis', '#ffd23f'],
        [D.earned, 'étoiles', '#fff'],
        [D.BO.filter(b => b.ok).length + (D.fin ? 1 : 0), 'suspects', '#ff8a3d']
      ]
        .map((x, i) =>
          ra('ra-slam', rb(9) + i * rb(1), `<div class="rk-puce" style="--c:${x[2]}"><b>${recapNb(x[0])}</b><small>${x[1]}</small></div>`)
        )
        .join('')}</div>
    </div>`,
    go: (el, f) => f.eclat(0.5, 0.4, 80)
  },
  // 2 · le temps de jeu
  {
    h: D => {
      const t = recapDuree(D.tj),
        films = Math.max(1, Math.round(D.tj / 6600)),
        tgv = Math.max(1, Math.round(D.tj / 7200 / 2));
      return `<div class="ra-c">
      ${rkMots('Au total, tu as passé', 0.45, 'rk-lead')}
      <div class="rk-temps ra-a ra-pop" style="--d:.7s">${rkForme('fleur', '#c6ff3d', 'rk-tourne rk-fond-f')}
        <div class="rk-tn rk-bat">${t.h ? `${rkRoll(t.h, 0.9)}<small>h</small>${rkRoll(t.m, 1.2)}` : `${rkRoll(t.m, 0.9)}<small>min</small>`}</div></div>
      ${ra('ra-up', rb(6), '<p class="rk-it rk-it-l">à mener l’enquête</p>')}
      ${ra('ra-slam', rb(9), `<p class="rk-bloc" style="--c:#ff5ca8;--r:-3deg">🎬 Soit <b>${recapPl(films, 'film')}</b> de Noël d’affilée</p>`)}
      ${ra('ra-slam', rb(10.5), `<p class="rk-bloc rk-fonce" style="--c:#c6ff3d;--r:2deg">🚄 Ou <b>${recapPl(tgv, 'aller-retour', 'allers-retours')}</b> Lyon ⇄ Paris</p>`)}
    </div>`;
    }
  },
  // 3 · les 24 jours
  {
    h: D => `<div class="ra-c">
      <div class="rk-ligne2">${rkMots('24 jours.', 0.45, 'rk-h2')}${rkMots('24 défis.', 0.45 + rb(1.5), 'rk-h2 rk-or')}</div>
      <div class="rk-jours">${D.J.map(
        (x, i) =>
          `<i class="rk-j rk-${x.k}" style="--d:${(0.9 + i * rb(1 / 3)).toFixed(2)}s"><b>${x.d}</b><em>${{ top: '★', ok: '✓', perdu: '♥', cours: '…', ferme: '🔒' }[x.k]}</em></i>`
      ).join('')}</div>
      ${ra('ra-pop', rb(12), `<p class="rk-gros rk-bat">${rkRoll(D.top, rb(12) + 0.15)}</p><p class="rk-it rk-it-l">défis réussis du premier coup</p>`)}
      ${D.dur ? ra('ra-slam', rb(15.5), `<p class="rk-bloc" style="--c:#ff4f5e;--r:-2deg">😤 Le plus coriace : <b>jour ${D.dur.d} · ${esc(recapNomJeu(DAYS[D.dur.d].g).n)}</b> (${recapPl(D.dur.f + (D.dur.k == 'perdu' ? 0 : 1), 'essai')})</p>`) : ''}
      ${ra('ra-up', rb(17.5), '<p class="rk-leg"><span><i class="rk-top"></i>du premier coup</span><span><i class="rk-ok"></i>réussi</span><span><i class="rk-perdu"></i>perdu</span></p>')}
    </div>`
  },
  // 4 · le jeu préféré, puis le top
  {
    h: D => {
      const L = D.parTemps.slice(0, 5),
        mx = (L[0] || {}).tt || 1,
        f = L[0];
      return `<div class="ra-c">
      ${rkMots('Ton jeu préféré…', 0.45, 'rk-lead')}
      ${f ? ra('ra-slam', rb(2), `<div class="rk-un">${rkForme('blob', '#ff3d7f', 'rk-tourne-l')}<span class="rk-bat">${f.ic}</span></div>`) : ''}
      ${f ? ra('ra-up', rb(3), `<p class="rk-h2">${esc(f.n)}</p><p class="rk-pill rk-pill-f">${recapDureeT(f.tt)} · ${recapPl(f.p, 'partie')}</p>`) : ''}
      <div class="rk-top5">${L.slice(1)
        .map(
          (x, i) =>
            `<div class="rk-rang ra-a ra-left" style="--d:${(rb(7) + i * rb(1)).toFixed(2)}s"><span class="rk-num">${i + 2}</span><div><b>${x.ic} ${esc(x.n)}</b><i><u data-w="${(x.tt / mx).toFixed(3)}" data-at="${(rb(7) + i * rb(1) + 0.25).toFixed(2)}"></u></i></div><small>${Math.max(1, Math.round(x.tt / 60))} min</small></div>`
        )
        .join('')}</div>
      ${ra('ra-pop', rb(12), `<p class="rk-pill rk-pill-f">🎮 ${recapNb(D.parties)} parties jouées en tout</p>`)}
    </div>`;
    },
    go: (el, f, D, P) => P.push(setTimeout(() => f.eclat(0.5, 0.36, 60), rb(2) * 1000 + 200))
  },
  // 5 · les exploits
  {
    h: D => {
      const C = [];
      if (D.acharne)
        C.push([
          '🔥',
          'La plus acharnée',
          `${D.acharne.ic} ${esc(D.acharne.n)}`,
          `${D.acharne.p} parties pour ${recapPl(D.acharne.w, 'victoire')}. Respect.`
        ]);
      if (D.parfait)
        C.push(['💯', 'Sans faute', `${D.parfait.ic} ${esc(D.parfait.n)}`, `${D.parfait.w} sur ${D.parfait.p}. Rien à redire.`]);
      if (D.eclair)
        C.push([
          '⚡',
          'L’éclair',
          `${D.eclair.ic} ${esc(D.eclair.n)}`,
          `Bouclé en ${D.eclair.bt.toFixed(1).replace('.', ',')} s. Pépin n’a rien vu passer.`
        ]);
      const coul = ['#ff3d7f', '#3dd6ff', '#ffd23f'];
      return `<div class="ra-c">
      ${rkEcho('EXPLOITS', 0.45, 'rk-h1')}
      <div class="rk-exploits">${C.map((c, i) =>
        ra(
          i % 2 ? 'ra-right' : 'ra-left',
          0.9 + i * rb(4),
          `<div class="rk-ex" style="--c:${coul[i]};--r:${[-3, 2.5, -1.5][i]}deg"><div class="rk-exi">${rkForme('etoile', '#1b1035', 'rk-tourne')}<span>${c[0]}</span></div><div><small>${c[1]}</small><b>${c[2]}</b><p>${c[3]}</p></div></div>`
        )
      ).join('')}</div>
    </div>`;
    }
  },
  // 6 · les étoiles
  {
    h: D => {
      const mx = Math.max(40, ...D.J.map(x => x.sc));
      return `<div class="ra-c">
      ${rkMots('Ta fortune', 0.45, 'rk-lead')}
      ${ra('ra-pop', 0.6, `<p class="rk-geant rk-or rk-etoiles">${rkRoll(D.earned, 0.75)}</p><p class="rk-it rk-it-l">étoiles gagnées</p>`)}
      <div class="rk-cols">${D.J.map((x, i) => `<i style="--h:${Math.max(0.04, x.sc / mx).toFixed(3)};--d:${(rb(5) + i * 0.08).toFixed(2)}s;--k:${i}" class="${x.sc ? '' : 'vide'}"><u></u></i>`).join('')}</div>
      ${ra('ra-up', rb(5), '<p class="rk-leg"><span>Les étoiles de chaque jour, du 1er au 24</span></p>')}
      <div class="rk-puces">${ra('ra-slam', rb(11), `<div class="rk-puce" style="--c:#7ae8ff"><b>${D.gem}</b><small>💎 ${D.gem > 1 ? 'gemmes' : 'gemme'}</small></div>`)}${D.de ? ra('ra-slam', rb(12), `<div class="rk-puce" style="--c:#ffd23f"><b>${D.de}</b><small>🎲 ${D.de > 1 ? 'lancers de dé' : 'lancer de dé'}</small></div>`) : ''}</div>
    </div>`;
    }
  },
  // 7 · la boutique : le ticket de caisse
  {
    h: D => {
      const n = (S.bons || []).length,
        dt = b => {
          const d = new Date(b.at || Date.now());
          return String(d.getDate()).padStart(2, '0') + '/12';
        };
      return `<div class="ra-c">
      ${rkMots('Ton ticket de caisse', 0.45, 'rk-lead')}
      <div class="rk-caisse ra-a ra-pop" style="--d:.7s"><i class="rk-fente"></i><div class="rk-tk"><div class="rk-tki">
        <p class="rk-tkh">★ BOUTIQUE DE VALENTIN ★</p><p class="rk-tks">Lyon · Décembre 2026 · Caisse n°24</p><hr>
        ${
          (S.bons || [])
            .slice(0, 7)
            .map(
              b =>
                `<p class="rk-tkl"><span>${dt(b)}</span><b>${b.ic} ${esc(b.n)}</b><em>${b.used ? 'UTILISÉ' : b.offert ? 'OFFERT' : 'À RÉCLAMER'}</em></p>`
            )
            .join('') || '<p class="rk-tkl"><b>Rien pour l’instant… des économies ?</b></p>'
        }
        ${n > 7 ? `<p class="rk-tkl"><b>… et ${n - 7} de plus</b></p>` : ''}<hr>
        <p class="rk-tkt"><span>TOTAL</span><b>${recapPl(n, 'bon')}</b></p>
        <p class="rk-tks">Payé en étoiles ⭐ · aucun remboursement</p><i class="rk-code"></i><p class="rk-tks">Merci de votre visite 💘</p>
      </div></div></div>
      ${D.deco ? ra('ra-slam', rb(13), `<p class="rk-bloc" style="--c:#7a1fa2;--r:-2deg">🎨 Et <b>${recapPl(D.deco, 'trésor')}</b> pour décorer ton calendrier</p>`) : ''}
    </div>`;
    }
  },
  // 8 · les suspects
  {
    h: D => `<div class="ra-c">
      ${rkEcho('SUSPECTS', 0.45, 'rk-h1')}
      ${rkMots(D.BO.every(b => b.ok) ? 'Tu les as tous fait craquer' : 'Tes auditions, une par une', 0.8, 'rk-it rk-it-l')}
      <div class="rk-sus">${D.BO.map(
        (b, i) =>
          `<div class="rk-s1 ra-a ra-drop" style="--d:${(rb(3) + i * rb(2)).toFixed(2)}s"><span class="rk-ph" style="background-image:url(${b.img})"></span><p class="rk-plaque"><b>${esc(b.n)}</b><small>${b.ok ? (b.e > 1 ? recapPl(b.e, 'essai') : 'du 1er coup') : 'pas encore…'}</small></p>${b.ok ? `<i class="rk-st" style="--d:${(rb(3) + i * rb(2) + rb(1)).toFixed(2)}s">AVOUÉ</i>` : ''}</div>`
      ).join('')}</div>
      <div class="rk-coup ra-a ra-fondu" style="--d:${rb(16).toFixed(2)}s">
        ${rkMots('Et le vrai coupable…', rb(16) + 0.2, 'rk-lead')}
        ${ra('ra-slam', rb(18), `<div class="rk-val">${rkForme('eclat', '#ffd23f', 'rk-tourne')}<span style="background-image:url(${VIMG.v})"></span><i class="rk-st rk-st2">${D.fin ? 'COUPABLE' : 'EN FUITE'}</i></div>`)}
        ${ra('ra-up', rb(19.5), `<p class="rk-h2">Valentin</p><p class="rk-it">${D.fin ? 'vaincu le 24 décembre, et pardonné 💘' : 'court toujours… 👀'}</p>`)}
      </div>
    </div>`,
    go: (el, f, D, P, E) => {
      D.BO.forEach((b, i) => b.ok && P.push(setTimeout(() => E.secoue(1), (rb(3) + i * rb(2) + rb(1)) * 1000 + 160)));
      P.push(setTimeout(() => el.classList.add('coup'), rb(16) * 1000));
      P.push(setTimeout(() => (E.secoue(), f.eclat(0.5, 0.5, 110, 'coeur')), rb(18) * 1000 + 200));
    }
  },
  // 9 · les trouvailles
  {
    h: D => {
      const P = [
          [27, 11],
          [73, 24],
          [30, 43],
          [72, 58],
          [28, 76],
          [72, 90]
        ],
        coul = ['#ffe07a', '#ff8fb8', '#7ae8ff', '#b9a6ff', '#a6ff7a', '#ffb36b'];
      return `<div class="ra-c">
      ${rkMots('Ce que tu as déniché', 0.45, 'rk-lead')}
      <div class="rk-const"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${P.slice(0, D.TR.length - 1)
        .map(
          (p, i) =>
            `<line x1="${p[0]}" y1="${p[1]}" x2="${P[i + 1][0]}" y2="${P[i + 1][1]}" pathLength="1" style="--d:${(1 + (i + 1) * rb(2)).toFixed(2)}s"/>`
        )
        .join('')}</svg>
      ${D.TR.map((t, i) => {
        const z = (0.62 + 0.38 * Math.sqrt(Math.min(1, t.v / (t.m || 1)))).toFixed(2);
        return `<div class="rk-bul ra-a ra-pop" style="left:${P[i][0]}%;top:${P[i][1]}%;--d:${(0.8 + i * rb(2)).toFixed(2)}s;--c:${coul[i]};--z:${z}"><div><span>${t.ic}</span><b>${rkRoll(t.v, 1 + i * rb(2))}<small>/${t.m}</small></b></div><em>${t.n}</em></div>`;
      }).join('')}</div>
      ${D.lock > 5 ? ra('ra-slam', rb(13.5), `<p class="rk-bloc" style="--c:#6f5bff;--r:-2deg">🔒 Tu as touché <b>${D.lock} fois</b> des cases encore fermées. On t’a vue 😏</p>`) : ''}
    </div>`;
    }
  },
  // 10 · la musique
  {
    h: D => {
      const f = D.PL[0];
      return `${f ? rkBande(esc(f.titre).toUpperCase() + ' ● ', 'rk-b3', rb(4)) : ''}<div class="ra-c">
      ${rkMots('Ta bande-son', 0.45, 'rk-lead')}
      <div class="rk-vinyle ra-a ra-pop" style="--d:.7s"><div class="rk-pochette rk-bat">${rkForme('fleur', '#ff3d7f', 'rk-tourne-l')}<b>24</b><small>chansons</small></div><div class="rk-disque"><i></i></div></div>
      ${f ? ra('ra-up', rb(4), `<p class="rk-k">Ta chanson la plus écoutée</p><p class="rk-h2">${esc(f.titre)}</p><p class="rk-it rk-it-l">${esc(f.artiste)}</p>`) : ra('ra-up', rb(4), '<p class="rk-h2">24 chansons, une par jour</p>')}
      ${f ? ra('ra-slam', rb(7), `<p class="rk-pill rk-pill-f">🎧 ${recapPl(f.x, 'écoute')} · chanson du jour ${f.j}</p>`) : ''}
      ${
        D.PL.length > 1
          ? `<div class="rk-top5 rk-top3">${D.PL.slice(1, 4)
              .map(
                (c, i) =>
                  `<div class="rk-rang ra-a ra-left" style="--d:${(rb(9.5) + i * rb(1)).toFixed(2)}s"><span class="rk-num">${i + 2}</span><div><b>${esc(c.titre)}</b><small>${esc(c.artiste)}</small></div><small>${c.x}×</small></div>`
              )
              .join('')}</div>`
          : ''
      }
    </div>`;
    }
  },
  // 11 · le profil de détective
  {
    h: D => `<div class="ra-c">
      ${rkMots('Ton profil de détective', 0.45, 'rk-lead')}
      <div class="rk-radar ra-a ra-pop" style="--d:.6s"><svg viewBox="-135 -122 270 244"><defs><linearGradient id="rkrg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ff3d7f"/></linearGradient></defs>
        ${[0.33, 0.66, 1].map(r => `<polygon class="rk-rg" points="${D.AX.map((a, i) => recapPt(i, D.AX.length, r * 88).join(',')).join(' ')}"/>`).join('')}
        ${D.AX.map((a, i) => `<line class="rk-rg" x1="0" y1="0" x2="${recapPt(i, D.AX.length, 88)[0]}" y2="${recapPt(i, D.AX.length, 88)[1]}"/><text x="${recapPt(i, D.AX.length, 110)[0]}" y="${recapPt(i, D.AX.length, 110)[1] + 4}">${a.n}</text>`).join('')}
        <polygon class="rk-rv" points="0,0"/>${D.AX.map(() => '<circle class="rk-rp" r="4.5" cx="0" cy="0"/>').join('')}</svg></div>
      ${ra('ra-up', rb(8), '<p class="rk-k">Ton titre officiel</p>')}
      ${rkEcho(D.domi.t, rb(10), 'rk-h2 rk-titre')}
      ${ra('ra-up', rb(13), `<p class="rk-it">${D.domi.x}</p>`)}
    </div>`,
    go: (el, f, D, P) => {
      const pg = el.querySelector('.rk-rv'),
        pts = [...el.querySelectorAll('.rk-rp')];
      if (!pg) return;
      const t0 = performance.now() + 1100;
      const pas = t => {
        if (!el.isConnected) return;
        const k = Math.max(0, Math.min(1, (t - t0) / 1700)),
          e = 1 - Math.pow(1 - k, 3) + Math.sin(k * Math.PI) * 0.1;
        const Q = D.AX.map((a, i) => recapPt(i, D.AX.length, Math.max(0.08, a.v) * 88 * e));
        pg.setAttribute('points', Q.map(q => q.join(',')).join(' '));
        pts.forEach((c, i) => (c.setAttribute('cx', Q[i][0]), c.setAttribute('cy', Q[i][1])));
        if (k < 1) requestAnimationFrame(pas);
      };
      requestAnimationFrame(pas);
      P.push(setTimeout(() => f.eclat(0.5, 0.66, 80), rb(10) * 1000 + 300));
    }
  },
  // 12 · les photos (une par mesure)
  {
    h: D => `${rkBande('NOTRE ANNÉE ♥ NOTRE ANNÉE ♥ ', 'rk-b4', 0.3)}<div class="ra-c">
      ${ra('ra-up', 0.45, '<p class="rk-it rk-it-xl">Et surtout…</p>')}
      <div class="rk-polas">${D.PH.map(
        (p, i) =>
          `<figure class="rk-pola" style="--d:${(0.7 + i * rb(4)).toFixed(2)}s;--r:${[-6, 5, -3, 7, -2][i % 5]}deg;--x:${[-14, 12, -8, 10, 0][i % 5]}px"><span style="background-image:url(${p.src});background-position:${p.pos}"></span><figcaption>${esc(p.t)}</figcaption></figure>`
      ).join('')}</div>
    </div>`
  },
  // 13 · le mot de Valentin
  {
    h: D => {
      const M = String(CONTENU.recapMot || '').split('\n');
      let k = 0;
      return `<div class="rk-mot" style="background-image:url(${RECAP.mot})"></div><div class="ra-c rk-lettre">
      ${M.map((l, j) =>
        l.trim()
          ? `<p class="${j ? '' : 'rk-cher'}">${l
              .split(' ')
              .map(w => `<span style="--d:${(0.9 + k++ * 0.17).toFixed(2)}s">${esc(w)}</span>`)
              .join(' ')}</p>`
          : '<p class="rk-vide"></p>'
      ).join('')}
    </div>`;
    }
  },
  // 14 · la carte finale
  {
    h: D => `<div class="ra-c">
      <div class="rk-fin ra-a ra-flipin" style="--d:.5s">
        <div class="rk-finh">${rkForme('eclat', '#ffd23f', 'rk-tourne rk-fh1')}${rkForme('fleur', '#7a1fa2', 'rk-tourne-l rk-fh2')}${rkForme('coeur', '#ff3d7f', 'rk-fh3')}<img src="${RECAP.bracelet}" alt=""></div>
        <p class="rk-k">Récap · Décembre 2026</p>
        <p class="rk-h2">Commissaire<br>Célestine</p>
        <p class="rk-it">${D.domi.t}</p>
        <div class="rk-grille">
          <div><b>${recapDureeT(D.tj)}</b><small>de jeu</small></div>
          <div><b>${D.reussis}/24</b><small>défis</small></div>
          <div><b>${recapNb(D.earned)}</b><small>étoiles</small></div>
          <div><b>${D.BO.filter(b => b.ok).length + (D.fin ? 1 : 0)}/7</b><small>suspects</small></div>
          <div><b>${(D.TR[0] || {}).v || 0}/24</b><small>œufs</small></div>
          <div><b>${recapNb(D.parties)}</b><small>parties</small></div>
        </div>
        ${D.PL[0] ? `<p class="rk-finc">🎧 ${esc(D.PL[0].titre)} · ${esc(D.PL[0].artiste)}</p>` : ''}
        <p class="rk-main rk-main-p">Dossier classé · avec amour, Valentin</p>
      </div>
      <div class="rk-btns ra-a ra-up" style="--d:1.8s"><button class="rk-btn" data-f="enreg">📲 Enregistrer mon récap</button><button class="rk-btn alt" data-f="revoir">🔁 Revoir</button><button class="rk-btn alt" data-f="fermer">Fermer</button></div>
    </div>`,
    go: (el, f, D, P) => P.push(setTimeout(() => f.eclat(0.5, 0.35, 140), 900))
  }
];
// un point du radar (axe i sur n, à la distance r)
function recapPt(i, n, r) {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return [+(Math.cos(a) * r).toFixed(1), +(Math.sin(a) * r).toFixed(1)];
}

/* ---------- le décor : un motif géométrique par page, qui pulse sur la musique ---------- */
const recapHx = {};
function recapRgba(h, a) {
  const c = recapHx[h] || (recapHx[h] = [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16)));
  return `rgba(${c[0]},${c[1]},${c[2]},${a})`;
}
function recapEtoile(x, cx, cy, ro, ri, n, rot) {
  x.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i * Math.PI) / n,
      r = i % 2 ? ri : ro;
    x.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  x.closePath();
}
// les motifs : (contexte, largeur, hauteur, secondes depuis l'arrivée de la page, pulsation 0 → 1, couleurs, mémoire, image)
const RECAPM = {
  rayons(x, W, H, s, p, C) {
    const cx = W / 2,
      cy = H * 0.3,
      R = Math.hypot(W, H),
      n = 18;
    x.fillStyle = C[1];
    for (let i = 0; i < n; i++) {
      const a = s * 0.05 + (i * 2 * Math.PI) / n;
      x.beginPath();
      x.moveTo(cx, cy);
      x.arc(cx, cy, R, a, a + Math.PI / n);
      x.fill();
    }
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * 0.75);
    g.addColorStop(0, recapRgba(C[2], 0.75 + p * 0.25));
    g.addColorStop(0.45, recapRgba(C[2], 0.22));
    g.addColorStop(1, recapRgba(C[2], 0));
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
  },
  anneaux(x, W, H, s, p, C) {
    const cx = W / 2,
      cy = H * 0.56,
      sp = Math.max(46, Math.min(W, H) * 0.11),
      off = s * 26,
      base = Math.floor(off / sp),
      fr = off - base * sp,
      N = Math.ceil(Math.hypot(W, H) / sp) + 1,
      cols = [C[1], C[2], C[3]];
    x.lineWidth = sp * 0.34;
    for (let j = 0; j <= N; j++) {
      const r = j * sp + fr;
      if (r < 4) continue;
      x.strokeStyle = cols[(((j - base) % 3) + 3) % 3];
      x.beginPath();
      x.arc(cx, cy, r * (1 + p * 0.035), 0, 7);
      x.stroke();
    }
  },
  soleil(x, W, H, s, p, C) {
    const m = Math.min(W, H);
    x.fillStyle = C[1];
    recapEtoile(x, W * 0.5, H * 0.4, Math.hypot(W, H), m * 0.2, 16, s * 0.07);
    x.fill();
    x.fillStyle = C[2];
    recapEtoile(x, W * 0.92, H * 0.95, m * (0.42 + p * 0.03), m * 0.32, 14, -s * 0.25);
    x.fill();
    x.fillStyle = C[3];
    recapEtoile(x, W * 0.06, H * 0.08, m * (0.24 + p * 0.03), m * 0.18, 10, s * 0.3);
    x.fill();
  },
  grille(x, W, H, s, p, C) {
    const g = 34,
      cx = W / 2,
      cy = H * 0.45;
    for (let yy = g / 2; yy < H; yy += g)
      for (let xx = g / 2; xx < W; xx += g) {
        const d = Math.hypot(xx - cx, yy - cy),
          r = 1.5 + 5.5 * (0.5 + 0.5 * Math.sin(d * 0.022 - s * 2.4)) + p * 2.5,
          k = Math.round(xx / g + yy / g) % 9 == 0;
        x.fillStyle = k ? recapRgba(C[3], 0.85) : C[1];
        x.beginPath();
        x.arc(xx, yy, r, 0, 7);
        x.fill();
      }
  },
  blobs(x, W, H, s, p, C) {
    const m = Math.min(W, H) * 0.6;
    [
      [0.08 + Math.sin(s * 0.3) * 0.05, 0.1 + Math.cos(s * 0.25) * 0.04, 0.85, C[1], 0],
      [0.98 + Math.cos(s * 0.22) * 0.05, 0.55 + Math.sin(s * 0.27) * 0.05, 0.7, C[2], 2],
      [0.12 + Math.sin(s * 0.2 + 1) * 0.05, 1.02 + Math.cos(s * 0.3) * 0.03, 0.8, C[3], 4]
    ].forEach(([bx, by, br, c, ph]) => {
      x.fillStyle = c;
      x.beginPath();
      for (let i = 0; i <= 60; i++) {
        const a = (i / 60) * Math.PI * 2,
          r = br * m * (1 + p * 0.05 + 0.09 * Math.sin(3 * a + s * 0.9 + ph) + 0.05 * Math.sin(5 * a - s * 1.3 + ph));
        x.lineTo(bx * W + Math.cos(a) * r, by * H + Math.sin(a) * r);
      }
      x.fill();
    });
  },
  rayures(x, W, H, s, p, C) {
    x.save();
    x.translate(W / 2, H / 2);
    x.rotate(-0.42);
    const L = Math.hypot(W, H),
      w = 38,
      o = (s * 34) % (w * 2);
    x.fillStyle = C[1];
    for (let k = -L - o; k < L; k += w * 2) x.fillRect(k, -L, w, L * 2);
    x.restore();
    const m = Math.min(W, H);
    x.fillStyle = C[2];
    x.beginPath();
    x.arc(W * 0.95, H * 0.08, m * (0.3 + p * 0.025), 0, 7);
    x.fill();
    x.fillStyle = C[3];
    x.save();
    x.translate(W * 0.08, H * 0.94);
    x.rotate(s * 0.4);
    x.beginPath();
    x.moveTo(0, -m * 0.26);
    x.lineTo(m * 0.23, m * 0.13);
    x.lineTo(-m * 0.23, m * 0.13);
    x.fill();
    x.restore();
  },
  confettis(x, W, H, s, p, C, M, dt) {
    if (!M.P)
      M.P = Array.from({ length: 64 }, (_, i) => ({
        x: Math.random(),
        y: Math.random() * 1.2 - 0.2,
        v: 0.05 + Math.random() * 0.08,
        r: 5 + Math.random() * 9,
        a: Math.random() * 7,
        va: (Math.random() - 0.5) * 3,
        k: i % 3,
        c: C[1 + (i % 3)]
      }));
    const g = x.createRadialGradient(W / 2, H * 0.32, 0, W / 2, H * 0.32, Math.max(W, H) * 0.7);
    g.addColorStop(0, recapRgba(C[1], 0.5 + p * 0.2));
    g.addColorStop(1, recapRgba(C[1], 0));
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    for (const q of M.P) {
      q.y += q.v * dt * (1 + p * 1.6);
      q.a += q.va * dt;
      if (q.y > 1.08) ((q.y = -0.08), (q.x = Math.random()));
      x.save();
      x.translate(q.x * W + Math.sin(s + q.a) * 10, q.y * H);
      x.rotate(q.a);
      x.fillStyle = q.c;
      if (q.k == 0) (recapEtoile(x, 0, 0, q.r, q.r * 0.45, 5, 0), x.fill());
      else if (q.k == 1) x.fillRect(-q.r * 0.4, -q.r, q.r * 0.8, q.r * 2);
      else (x.beginPath(), x.arc(0, 0, q.r * 0.6, 0, 7), x.fill());
      x.restore();
    }
  },
  losanges(x, W, H, s, p, C) {
    const g = 64;
    for (let yy = 0, j = 0; yy < H + g; yy += g, j++)
      for (let xx = (j % 2) * (g / 2), i = 0; xx < W + g; xx += g, i++) {
        const z = (14 + 10 * Math.sin(s * 1.6 + i * 0.5 + j * 0.7)) * (1 + p * 0.15);
        x.save();
        x.translate(xx, yy);
        x.rotate(Math.PI / 4 + Math.sin(s * 0.8 + j) * 0.5);
        x.fillStyle = (i + j) % 2 ? C[1] : C[2];
        x.fillRect(-z / 2, -z / 2, z, z);
        x.restore();
      }
  },
  toise(x, W, H, s, p, C) {
    // le mur des photos de police : lignes de hauteur et projecteurs
    x.strokeStyle = recapRgba(C[3], 0.22);
    x.fillStyle = recapRgba(C[3], 0.35);
    x.font = '700 11px system-ui, sans-serif';
    x.lineWidth = 2;
    for (let yy = H, k = 0; yy > 0; yy -= 30, k++) {
      x.beginPath();
      x.moveTo(0, yy);
      x.lineTo(W, yy);
      x.stroke();
      if (k % 3 == 0) (x.fillText(String(120 + k * 10), 8, yy - 6), x.fillText(String(120 + k * 10), W - 34, yy - 6));
    }
    [
      [0.22, 0.4],
      [0.78, -0.45]
    ].forEach(([px, ph]) => {
      const a = Math.sin(s * 0.6 + ph * 3) * 0.28,
        L = H * 1.3;
      x.save();
      x.translate(W * px, -10);
      x.rotate(a);
      const g = x.createLinearGradient(0, 0, 0, L);
      g.addColorStop(0, recapRgba('#ffffff', 0.32 + p * 0.1));
      g.addColorStop(1, recapRgba('#ffffff', 0));
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(-8, 0);
      x.lineTo(8, 0);
      x.lineTo(L * 0.32, L);
      x.lineTo(-L * 0.32, L);
      x.fill();
      x.restore();
    });
  },
  nuit(x, W, H, s, p, C, M, dt) {
    if (!M.E)
      ((M.E = Array.from({ length: 170 }, () => [Math.random(), Math.random(), Math.random() * 1.6 + 0.4, Math.random() * 7])),
        (M.f = null));
    [
      [0.2, 0.25, C[1]],
      [0.85, 0.7, C[2]]
    ].forEach(([bx, by, c]) => {
      const g = x.createRadialGradient(bx * W, by * H, 0, bx * W, by * H, Math.max(W, H) * 0.6);
      g.addColorStop(0, recapRgba(c, 0.55));
      g.addColorStop(1, recapRgba(c, 0));
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
    });
    for (const e of M.E) {
      x.fillStyle = recapRgba(C[3], Math.max(0, 0.25 + 0.55 * Math.sin(s * 1.5 + e[3])) * (0.7 + p * 0.5));
      x.beginPath();
      x.arc(e[0] * W, e[1] * H, e[2], 0, 7);
      x.fill();
    }
    // une étoile filante de temps en temps
    if (!M.f && Math.random() < dt * 0.35) M.f = { x: Math.random() * W * 0.7, y: Math.random() * H * 0.4, l: 1 };
    if (M.f) {
      const f = M.f,
        g = x.createLinearGradient(f.x - 90, f.y - 40, f.x, f.y);
      g.addColorStop(0, recapRgba('#ffffff', 0));
      g.addColorStop(1, recapRgba('#ffffff', f.l));
      x.strokeStyle = g;
      x.lineWidth = 2;
      x.beginPath();
      x.moveTo(f.x - 90, f.y - 40);
      x.lineTo(f.x, f.y);
      x.stroke();
      f.x += 520 * dt;
      f.y += 230 * dt;
      f.l -= dt * 1.4;
      if (f.l <= 0) M.f = null;
    }
  },
  egaliseur(x, W, H, s, p, C) {
    const n = Math.max(12, Math.floor(W / 24)),
      w = W / n;
    for (let i = 0; i < n; i++) {
      const v = 0.5 + 0.5 * Math.sin(i * 0.7 + s * 3.1) * Math.sin(i * 0.31 - s * 1.7),
        h = H * (0.06 + 0.16 * v) * (1 + p * 0.7);
      x.fillStyle = i % 5 == 2 ? C[3] : C[2];
      x.beginPath();
      x.roundRect ? x.roundRect(i * w + 3, H - h, w - 6, h + 20, 8) : x.rect(i * w + 3, H - h, w - 6, h);
      x.fill();
      const h2 = h * 0.45;
      x.beginPath();
      x.roundRect ? x.roundRect(i * w + 3, -20, w - 6, h2 + 20, 8) : x.rect(i * w + 3, 0, w - 6, h2);
      x.fill();
    }
  },
  vagues(x, W, H, s, p, C) {
    [C[1], C[2], C[3], C[1]].forEach((c, k) => {
      const y0 = H * (0.58 + k * 0.1),
        A = 22 + k * 6 + p * 10;
      x.fillStyle = k == 3 ? recapRgba(c, 0.9) : c;
      x.beginPath();
      x.moveTo(0, H);
      for (let xx = 0; xx <= W + 10; xx += 10) x.lineTo(xx, y0 + Math.sin(xx * 0.012 + s * (1 + k * 0.3) + k * 1.7) * A);
      x.lineTo(W, H);
      x.fill();
    });
    x.fillStyle = C[3];
    recapEtoile(x, W * 0.88, H * 0.12, 46 + p * 6, 20, 8, s * 0.5);
    x.fill();
  },
  points(x, W, H, s, p, C) {
    const g = 38,
      o = (s * 14) % g;
    for (let yy = -g; yy < H + g; yy += g)
      for (let xx = -g; xx < W + g; xx += g) {
        const r = (2 + 10 * Math.max(0, (yy + o) / H - 0.15)) * (1 + p * 0.2);
        x.fillStyle = C[2];
        x.beginPath();
        x.arc(xx + o, yy + o, r, 0, 7);
        x.fill();
      }
    x.fillStyle = C[3];
    x.beginPath();
    x.arc(W * 0.04, H * 0.05, Math.min(W, H) * (0.28 + p * 0.02), 0, 7);
    x.fill();
  },
  fleurs(x, W, H, s, p, C) {
    RECAPM.anneaux(x, W, H, s * 0.6, p * 0.6, [C[0], C[1], C[0], C[1]]);
    const m = Math.min(W, H);
    [
      [0.02, 0.04, 0.42, C[3], 1],
      [1, 0.5, 0.36, C[2], -1],
      [0.05, 0.98, 0.34, C[3], -1]
    ].forEach(([fx, fy, fr, c, sg]) => {
      x.fillStyle = c;
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const a = (i / 80) * Math.PI * 2,
          r = fr * m * (0.82 + 0.18 * Math.abs(Math.sin(a * 4 + s * 0.6 * sg))) * (1 + p * 0.04);
        x.lineTo(fx * W + Math.cos(a) * r, fy * H + Math.sin(a) * r);
      }
      x.fill();
    });
  }
};
// la forme du volet qui fait entrer la page suivante (k = avancement 0 → 1)
function recapMasque(x, ty, k, W, H, ox, oy) {
  x.beginPath();
  const L = Math.hypot(W, H);
  if (k >= 1) return x.rect(0, 0, W, H);
  if (k <= 0) return;
  if (ty == 'cercle') x.arc(ox, oy, k * Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) * 1.02, 0, 7);
  else if (ty == 'losange') {
    const r = k * (W + H);
    x.moveTo(W / 2, H / 2 - r);
    x.lineTo(W / 2 + r, H / 2);
    x.lineTo(W / 2, H / 2 + r);
    x.lineTo(W / 2 - r, H / 2);
  } else if (ty == 'rayures') {
    x.save();
    x.translate(W / 2, H / 2);
    x.rotate(-0.42);
    const n = 7,
      w = (L * 1.1) / n;
    for (let i = 0; i < n; i++) {
      const ki = Math.max(0, Math.min(1, k * 1.6 - i * 0.1));
      if (ki > 0) x.rect(-L * 0.55 + i * w - 1, -L / 2, w + 2, L * ki);
    }
    x.restore();
  } else if (ty == 'stores') {
    const n = 9,
      h = H / n;
    for (let i = 0; i < n; i++) {
      const ki = Math.max(0, Math.min(1, k * 1.5 - (i % 2 ? 0.25 : 0) - i * 0.02));
      if (ki > 0) x.rect(i % 2 ? W * (1 - ki) : 0, i * h - 0.5, W * ki, h + 1);
    }
  } else if (ty == 'pastilles') {
    const g = 64,
      D = Math.hypot(W, H);
    for (let yy = 0; yy < H + g; yy += g)
      for (let xx = 0; xx < W + g; xx += g) {
        const d = Math.hypot(xx - ox, yy - oy) / D,
          r = Math.max(0, Math.min(1, k * 1.7 - d * 0.7)) * g * 0.75;
        if (r > 0.5) (x.moveTo(xx + r, yy), x.arc(xx, yy, r, 0, 7));
      }
  } else if (ty == 'balayage') {
    x.moveTo(W / 2, H / 2);
    x.arc(W / 2, H / 2, L, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2);
    x.closePath();
  }
}
function recapScene(cv) {
  const x = cv.getContext('2d');
  let W = 0,
    H = 0,
    dpr = 1,
    pul = 0,
    fin = 0,
    cur = null,
    old = null,
    tr = null;
  const taille = () => {
    dpr = Math.min(1.5, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  };
  taille();
  addEventListener('resize', taille);
  const E = []; // éclats
  const dessine = (sc, s, dt) => {
    x.fillStyle = sc.c.c[0];
    x.fillRect(0, 0, W, H);
    RECAPM[sc.c.m](x, W, H, s - sc.t0, pul, sc.c.c, sc.M, dt);
  };
  const ease = k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
  let tp = performance.now();
  const boucle = t => {
    if (fin) return;
    const dt = Math.min(0.05, (t - tp) / 1000),
      s = t / 1000;
    tp = t;
    pul *= Math.pow(0.03, dt);
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    // (une erreur de dessin ne doit jamais arrêter le décor)
    try {
      dessin(t, s, dt);
    } catch (_) {
      tr = old = null;
      for (let i = 0; i < 4; i++) x.restore();
    }
    requestAnimationFrame(boucle);
  };
  const dessin = (t, s, dt) => {
    if (cur) {
      if (tr && old) {
        const k = Math.max(0, (t - tr.t0) / 950); // (l'heure de l'image peut être un peu avant celle du changement)
        if (k >= 1) ((tr = null), (old = null), dessine(cur, s, dt));
        else {
          dessine(old, s, dt);
          // le volet : d'abord une bande de couleur, puis la nouvelle page
          x.save();
          recapMasque(x, tr.ty, ease(Math.min(1, k * 1.15)), W, H, tr.ox, tr.oy);
          x.clip();
          x.fillStyle = cur.c.c[3];
          x.fillRect(0, 0, W, H);
          x.restore();
          x.save();
          recapMasque(x, tr.ty, ease(Math.max(0, k * 1.15 - 0.17)), W, H, tr.ox, tr.oy);
          x.clip();
          dessine(cur, s, dt);
          x.restore();
        }
      } else dessine(cur, s, dt);
    }
    // éclats
    for (let i = E.length - 1; i >= 0; i--) {
      const e = E[i];
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.vy += 300 * dt;
      e.vx *= Math.pow(0.4, dt);
      e.a += e.va * dt;
      e.l -= dt * e.k;
      if (e.l <= 0) {
        E.splice(i, 1);
        continue;
      }
      x.save();
      x.globalAlpha = Math.min(1, e.l * 1.4);
      x.translate(e.x, e.y);
      x.rotate(e.a);
      x.fillStyle = e.c;
      const r = e.r * (0.5 + e.l * 0.5);
      if (e.f == 'coeur') {
        x.beginPath();
        x.moveTo(0, r);
        x.bezierCurveTo(-r * 1.6, -r * 0.2, -r * 0.6, -r * 1.4, 0, -r * 0.45);
        x.bezierCurveTo(r * 0.6, -r * 1.4, r * 1.6, -r * 0.2, 0, r);
        x.fill();
      } else if (e.f == 2) (recapEtoile(x, 0, 0, r * 1.3, r * 0.55, 5, 0), x.fill());
      else if (e.f == 1) x.fillRect(-r * 0.5, -r, r, r * 2);
      else (x.beginPath(), x.arc(0, 0, r * 0.8, 0, 7), x.fill());
      x.restore();
    }
  };
  requestAnimationFrame(boucle);
  return {
    // nouvelle page : le volet part du point touché (ox, oy en fraction de l'écran)
    page(i, ox, oy) {
      const n = { c: RECAPSC[i % RECAPSC.length], M: {}, t0: performance.now() / 1000 };
      if (!cur) cur = n;
      else {
        old = cur;
        cur = n;
        tr = { t0: performance.now(), ty: RECAPTR[i % RECAPTR.length], ox: (ox == null ? 0.5 : ox) * W, oy: (oy == null ? 0.5 : oy) * H };
      }
    },
    temps() {
      pul = Math.min(1, pul + 0.8);
    },
    eclat(fx, fy, n, forme) {
      const C = cur ? [cur.c.c[1], cur.c.c[2], cur.c.c[3], '#ffffff'] : ['#fff'];
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2,
          v = 140 + Math.random() * 460;
        E.push({
          x: fx * W,
          y: fy * H,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 160,
          r: 3 + Math.random() * 5,
          a: Math.random() * 7,
          va: (Math.random() - 0.5) * 12,
          l: 1,
          k: 0.45 + Math.random() * 0.5,
          c: forme == 'coeur' ? ['#ff3d7f', '#ff8fb8', '#ffd23f', '#fff'][i % 4] : C[i % C.length],
          f: forme || i % 3
        });
      }
    },
    stop() {
      fin = 1;
      removeEventListener('resize', taille);
    }
  };
}
/* ---------- le lecteur ---------- */
let RECAPON = null;
function recapOuvre() {
  if (RECAPON || document.getElementById('recap')) return;
  const D = recapDonnees();
  // la musique du jeu se tait pendant le récap (comme pour les vidéos de l'album)
  const was = { ytm: 0 };
  try {
    was.ytm = YTM.hold();
  } catch (_) {}
  window.__vidOn = 1;
  try {
    ALBM.stop(0.15, 1);
  } catch (_) {}
  try {
    MUS.stop();
    MUS._bg = 0;
  } catch (_) {}
  const o = document.createElement('div');
  o.id = 'recap';
  o.innerHTML = `<canvas class="ra-fond"></canvas><div class="ra-grain"></div><div class="ra-pages"></div>
    <div class="ra-barres-h">${RECAPT.slice(0, -1)
      .map(() => '<i><b></b></i>')
      .join('')}</div>
    <div class="ra-haut"><span>📼 Notre année</span><button class="ra-son" aria-label="Son">🔊</button><button class="ra-x" aria-label="Fermer">✕</button></div>
    <div class="ra-pause">❚❚</div><div class="ra-aide">Touche à droite pour avancer ›</div>`;
  document.body.appendChild(o);
  document.documentElement.classList.add('recap-on');
  const f = recapScene(o.querySelector('.ra-fond')),
    PG = o.querySelector('.ra-pages'),
    BH = [...o.querySelectorAll('.ra-barres-h b')];
  // la chanson démarre tout de suite (sur le toucher qui a ouvert le récap, sinon iPhone / iPad refusent le son),
  // puis elle est chargée en entier en mémoire : on peut alors avancer / reculer partout, même hors ligne
  const A = new Audio(RECAP.mus);
  A.preload = 'auto';
  fetch(RECAP.mus)
    .then(r => (r.ok ? r.blob() : null))
    .then(b => {
      if (!b || E.fin) return;
      const u = URL.createObjectURL(b),
        t = E.t;
      E.blob = u;
      A.src = u;
      A.addEventListener(
        'loadedmetadata',
        () => {
          try {
            A.currentTime = E.t;
          } catch (_) {}
          if (E.son && E.jeu) A.play().catch(() => {});
        },
        { once: true }
      );
    })
    .catch(() => {});
  const E = { t: 0, last: performance.now(), jeu: 1, son: !(S.sound === false || S.music === false), i: -1, bi: 0, P: [], fin: 0, vu: 0 };
  RECAPON = E;
  E.va = t => va(t); // (pour les tests : aller à un moment précis)
  E.tapT = 0;
  // l'écran tremble (tampon, aveu…) ; petit = 1 pour une petite secousse
  E.secoue = petit => {
    o.classList.remove('secoue', 'secoue2');
    o.offsetWidth;
    o.classList.add(petit ? 'secoue2' : 'secoue');
  };
  const jouer = () => {
    if (!E.son || !E.jeu) return;
    try {
      if (Math.abs(A.currentTime - E.t) > 0.25) A.currentTime = E.t;
    } catch (_) {}
    const p = A.play();
    // (une lecture interrompue par un changement de fichier n'est pas un refus : seul « NotAllowed » coupe le son)
    if (p && p.catch) p.catch(e => e && e.name == 'NotAllowedError' && ((E.son = 0), majSon(), o.classList.add('muet')));
  };
  const majSon = () => (o.querySelector('.ra-son').textContent = E.son ? '🔊' : '🔇');
  A.addEventListener('error', () => !E.blob && ((E.son = 0), majSon()));
  majSon();
  jouer();
  // l'heure du récap : celle de la musique quand elle joue, sinon une horloge à nous
  const heure = now => {
    if (E.son && E.jeu && !A.paused && A.readyState >= 2 && !A.seeking) E.t = A.currentTime;
    else if (E.jeu) E.t += (now - E.last) / 1000;
    E.last = now;
    if (E.t > RECAPFIN) E.t = RECAPFIN;
    return E.t;
  };
  const va = t => {
    E.t = Math.max(0, Math.min(RECAPFIN, t));
    E.bi = RECAPB.findIndex(b => b > E.t);
    if (E.bi < 0) E.bi = RECAPB.length;
    try {
      A.currentTime = E.t;
    } catch (_) {}
    if (E.son && E.jeu && A.paused) jouer();
  };
  const montre = i => {
    E.P.forEach(clearTimeout);
    E.P = [];
    // l'ancienne page s'efface (elle garde son état final), la nouvelle entre
    PG.querySelectorAll('.ra-p:not(.out)').forEach(old => {
      old.classList.add('out');
      setTimeout(() => old.remove(), 700);
    });
    const el = document.createElement('section');
    el.className = 'ra-p ra-p' + i;
    el.innerHTML = RECAPPAGES[i].h(D);
    PG.appendChild(el);
    el.offsetWidth;
    el.classList.add('on');
    // le décor change par un volet, depuis l'endroit touché (s'il vient d'être touché)
    const tap = performance.now() - E.tapT < 500;
    f.page(i, tap ? E.tapX : null, tap ? E.tapY : null);
    o.style.setProperty('--tx', RECAPSC[i].tx);
    o.style.setProperty('--bg', RECAPSC[i].c[0]);
    o.classList.toggle('clair', parseInt(RECAPSC[i].tx[1], 16) < 8); // texte foncé sur fond clair
    // les chiffres qui roulent
    el.querySelectorAll('.rk-roll').forEach(r =>
      E.P.push(
        setTimeout(
          () =>
            r
              .querySelectorAll('.rk-col')
              .forEach(
                (c, k) => ((c.style.transitionDelay = k * 0.09 + 's'), (c.style.transform = `translateY(${-(10 + +c.dataset.v) * 1.08}em)`))
              ),
          (+r.dataset.at || 0) * 1000
        )
      )
    );
    // les compteurs
    el.querySelectorAll('[data-n]').forEach(c => {
      const n = +c.dataset.n || 0,
        at = (+c.dataset.at || 0) * 1000,
        du = (+c.dataset.dur || 1.4) * 1000;
      E.P.push(
        setTimeout(() => {
          const t0 = performance.now();
          const pas = t => {
            if (!c.isConnected) return;
            const k = Math.min(1, (t - t0) / du);
            c.textContent = recapNb(n * (1 - Math.pow(1 - k, 4)));
            if (k < 1) requestAnimationFrame(pas);
          };
          requestAnimationFrame(pas);
        }, at)
      );
    });
    // les barres
    el.querySelectorAll('[data-w]').forEach(u =>
      E.P.push(setTimeout(() => (u.style.transform = `scaleX(${Math.max(0.03, +u.dataset.w)})`), (+u.dataset.at || 0) * 1000))
    );
    // les photos, une par mesure
    if (i == 12)
      el.querySelectorAll('.rk-pola').forEach((p, k, L) =>
        E.P.push(
          setTimeout(() => (L.forEach((q, j) => q.classList.toggle('loin', j < k)), p.classList.add('vu')), (0.3 + k * rb(4)) * 1000)
        )
      );
    if (RECAPPAGES[i].go) RECAPPAGES[i].go(el, f, D, E.P, E);
    el.querySelectorAll('.rk-btn').forEach(b => (b.onclick = e => (e.stopPropagation(), recapBouton(b.dataset.f, D, va, ferme))));
    if (i >= 1) o.querySelector('.ra-aide').classList.add('va');
    try {
      if (i == RECAPPAGES.length - 1 && !E.vu) {
        E.vu = 1;
        if (!S.recapVu) ((S.recapVu = Date.now()), save());
        slog('📼', 'A regardé son récap « Notre année » jusqu’au bout');
      }
    } catch (_) {}
  };
  const boucle = now => {
    if (E.fin) return;
    const t = heure(now);
    let i = 0;
    while (i + 1 < RECAPT.length && t >= RECAPT[i + 1]) i++;
    if (i != E.i) ((E.i = i), montre(i), BH.forEach((b, k) => (b.style.transform = `scaleX(${k < i ? 1 : 0})`)));
    if (i < BH.length) BH[i].style.transform = `scaleX(${Math.min(1, (t - RECAPT[i]) / (RECAPT[i + 1] - RECAPT[i])).toFixed(4)})`;
    // chaque temps de la chanson : le décor pulse, et les éléments .rk-bat battent la mesure
    while (E.bi < RECAPB.length && RECAPB[E.bi] <= t) (E.bi++, f.temps(), (o.dataset.b = E.bi % 2 ? 'a' : 'b'));
    requestAnimationFrame(boucle);
  };
  requestAnimationFrame(boucle);
  // gestes : toucher à droite / à gauche, appui long = pause
  let tAp = 0,
    long = 0,
    tl = 0;
  const pause = on => {
    E.jeu = on ? 0 : 1;
    o.classList.toggle('pause', on);
    if (on) A.pause();
    else ((E.last = performance.now()), jouer());
  };
  o.addEventListener('pointerdown', e => {
    if (e.target.closest('button')) return;
    tAp = performance.now();
    long = 0;
    clearTimeout(tl);
    tl = setTimeout(() => ((long = 1), pause(1)), 280);
  });
  o.addEventListener('pointerup', e => {
    if (e.target.closest('button')) return;
    E.tapX = e.clientX / innerWidth;
    E.tapY = e.clientY / innerHeight;
    E.tapT = performance.now();
    clearTimeout(tl);
    if (long) return pause(0);
    if (performance.now() - tAp > 600) return;
    const g = e.clientX < innerWidth * 0.3;
    if (E.i >= RECAPPAGES.length - 1 && !g) return;
    va(g ? (E.t - RECAPT[E.i] > 1.5 ? RECAPT[E.i] : RECAPT[Math.max(0, E.i - 1)]) : RECAPT[Math.min(RECAPT.length - 1, E.i + 1)]);
  });
  o.addEventListener('pointercancel', () => (clearTimeout(tl), long && pause(0)));
  const clav = e => {
    if (e.key == 'ArrowRight') va(RECAPT[Math.min(RECAPT.length - 1, E.i + 1)]);
    else if (e.key == 'ArrowLeft') va(RECAPT[Math.max(0, E.i - 1)]);
    else if (e.key == ' ') pause(E.jeu);
    else if (e.key == 'Escape') ferme();
  };
  addEventListener('keydown', clav);
  o.querySelector('.ra-son').onclick = e => {
    e.stopPropagation();
    E.son = !E.son;
    majSon();
    o.classList.remove('muet');
    if (E.son) jouer();
    else A.pause();
  };
  const ferme = () => {
    if (E.fin) return;
    E.fin = 1;
    RECAPON = null;
    E.P.forEach(clearTimeout);
    removeEventListener('keydown', clav);
    // la musique s'éteint en douceur
    let v = A.volume;
    const fd = setInterval(() => {
      v -= 0.08;
      if (v <= 0) (clearInterval(fd), A.pause());
      else A.volume = v;
    }, 50);
    o.classList.add('out');
    setTimeout(() => {
      f.stop();
      o.remove();
      if (E.blob) URL.revokeObjectURL(E.blob);
      document.documentElement.classList.remove('recap-on');
      window.__vidOn = 0;
      if (was.ytm) {
        try {
          YTM.unhold();
        } catch (_) {}
      } else
        try {
          bgm();
        } catch (_) {}
    }, 650);
  };
  o.querySelector('.ra-x').onclick = e => (e.stopPropagation(), ferme());
  try {
    slog('📼', 'Ouvre son récap « Notre année »');
  } catch (_) {}
  return E;
}
function recapBouton(k, D, va, ferme) {
  if (k == 'revoir') return va(0);
  if (k == 'fermer') return ferme();
  if (k == 'enreg') recapAffiche(D).then(b => b && galEnreg([{ url: URL.createObjectURL(b), nom: 'Notre-annee-Celestine.png' }]));
}

/* ---------- l'image à garder (format story 1080 × 1920), dans le style du récap ---------- */
async function recapAffiche(D) {
  try {
    try {
      await Promise.all(['800 90px RkTitre', 'italic 400 60px RkSerif', '600 60px EgMain'].map(f => document.fonts.load(f)));
    } catch (_) {}
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1920;
    const x = c.getContext('2d'),
      W = 1080,
      H = 1920;
    // le fond : rose, anneaux, fleurs (comme la dernière page)
    x.fillStyle = '#ff3d7f';
    x.fillRect(0, 0, W, H);
    RECAPM.fleurs(x, W, H, 2.2, 0, RECAPSC[14].c);
    const img = await new Promise(r => {
      const i = new Image();
      i.onload = () => r(i);
      i.onerror = () => r(null);
      i.src = RECAP.bracelet;
    });
    // la carte
    const rr = (X, Y, w, h, r) => (x.beginPath(), x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h));
    x.save();
    x.translate(540, 1010);
    x.rotate(-0.025);
    x.fillStyle = 'rgba(40,6,40,.35)';
    rr(-430, -770, 880, 1560, 56);
    x.fill();
    x.fillStyle = '#1b1035';
    rr(-450, -790, 880, 1560, 56);
    x.fill();
    x.restore();
    x.save();
    x.translate(540, 1000);
    x.rotate(-0.025);
    x.translate(-540, -1000);
    // l'en-tête de la carte
    x.save();
    rr(110, 230, 860, 520, 40);
    x.clip();
    x.fillStyle = '#ffd23f';
    x.fillRect(110, 230, 860, 520);
    x.fillStyle = '#ff8a3d';
    recapEtoile(x, 260, 330, 300, 210, 14, 0.2);
    x.fill();
    x.fillStyle = '#7a1fa2';
    x.beginPath();
    x.arc(900, 700, 230, 0, 7);
    x.fill();
    x.fillStyle = '#ff3d7f';
    x.beginPath();
    x.arc(980, 300, 120, 0, 7);
    x.fill();
    if (img) x.drawImage(img, 170, 300, 740, (740 * img.height) / img.width);
    x.restore();
    x.textAlign = 'center';
    x.fillStyle = '#ffd23f';
    x.font = '800 30px RkTitre, system-ui, sans-serif';
    x.fillText('RÉCAP · DÉCEMBRE 2026', 540, 830);
    x.fillStyle = '#fff';
    x.font = '800 84px RkTitre, system-ui, sans-serif';
    x.fillText('COMMISSAIRE', 540, 940);
    x.fillText('CÉLESTINE', 540, 1035);
    x.fillStyle = '#ff8fb8';
    x.font = 'italic 64px RkSerif, Georgia, serif';
    x.fillText(D.domi.t, 540, 1115);
    const L = [
      [recapDureeT(D.tj), 'de jeu', '#ffd23f'],
      [D.reussis + '/24', 'défis', '#ff8fb8'],
      [recapNb(D.earned), 'étoiles', '#ffd23f'],
      [D.BO.filter(b => b.ok).length + (D.fin ? 1 : 0) + '/7', 'suspects', '#ff8fb8'],
      [((D.TR[0] || {}).v || 0) + '/24', 'œufs', '#ffd23f'],
      [recapNb(D.parties), 'parties', '#ff8fb8']
    ];
    L.forEach(([v, l, cc], i) => {
      const cx = 330 + (i % 2) * 420,
        cy = 1240 + Math.floor(i / 2) * 150;
      x.fillStyle = cc;
      x.font = '800 62px RkTitre, system-ui, sans-serif';
      x.fillText(v, cx, cy);
      x.fillStyle = 'rgba(255,255,255,.75)';
      x.font = '600 30px system-ui, sans-serif';
      x.fillText(l, cx, cy + 46);
    });
    const ch = D.PL[0];
    if (ch) {
      x.fillStyle = 'rgba(255,255,255,.1)';
      rr(170, 1610, 740, 80, 40);
      x.fill();
      x.fillStyle = '#fff';
      x.font = '600 32px system-ui, sans-serif';
      x.fillText('🎧 ' + ch.titre + ' · ' + ch.artiste, 540, 1662);
    }
    x.fillStyle = '#ffe0ec';
    x.font = '600 50px EgMain, cursive';
    x.fillText('Dossier classé · avec amour, Valentin 💘', 540, 1760);
    x.restore();
    return await new Promise(r => c.toBlob(r, 'image/png'));
  } catch (_) {
    return null;
  }
}

/* ---------- les entrées ---------- */
// l'invitation, après le générique de fin (elle attend qu'aucune autre fenêtre ne soit ouverte)
function recapInvite(n) {
  if (!S.vbDone || RECAPON) return;
  n = n || 0;
  if ((document.getElementById('pop') || {}).innerHTML || document.getElementById('vidov') || document.getElementById('vcr')) {
    if (n < 90) setTimeout(() => recapInvite(n + 1), 1000);
    return;
  }
  popup(
    `<div class="ra-inv"><img src="${RECAP.bracelet}" alt=""><h2>📼 Ton récap est prêt</h2><p class="center">Ton année d’enquêtrice, en musique : tes chiffres, tes exploits, tes suspects… et un petit mot à la fin. Monte le son 🔊</p><button onclick="closePop();recapOuvre()">▶️ Le regarder</button><button class="alt" onclick="closePop()">Plus tard (il t’attend dans tes Trésors)</button></div>`
  );
}
// la carte des Trésors
function recapCarte() {
  if (!S.vbDone) return '';
  return `<div class="ra-carte-t" onclick="recapOuvre()"><img src="${RECAP.bracelet}" alt=""><div><b>📼 Notre année</b><small>Ton récap d’enquêtrice, en musique${S.recapVu ? '' : ' · nouveau ✨'}</small></div><span>▶</span></div>`;
}
