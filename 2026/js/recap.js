/* ================= 📼 « Notre année » : le récap de l'aventure de Célestine =================
   Une rétrospective façon « récap de l'année » : 15 pages qui défilent toutes seules, calées sur la chanson
   (RECAP.mus = « I Feel It Coming », The Weeknd ft. Daft Punk, montée à 3 min 07 : voir outils/recap/LISEZMOI.md).
   - Débloqué après le boss final (S.vbDone) : invitation après le générique (recapInvite(), appelée par vCredits()),
     carte dans les Trésors (recapCarte(), dans meView()), et triche « 📼 Voir le récap » du mode admin.
   - Ne fait que LIRE la partie (S) : rien n'est modifié, sauf S.recapVu (heure de la 1re fois qu'il a été vu en entier).
   - recapDonnees() calcule tous les chiffres ; RECAPPAGES = les 15 pages (html + animations d'entrée) ;
     recapOuvre() = le lecteur plein écran (#recap) : horloge = la musique (recapHeure()), page = RECAPT,
     temps forts = RECAPB (les temps de la chanson : le fond pulse dessus), fond animé recapFond() (aurores + paillettes).
   - Toucher à droite = page suivante, à gauche = précédente, appui long = pause, ✕ = fermer.
   - Styles .ra-… dans css/14-recap.css. */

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
const RECAPPAL = [
  ['#07061a', '#2b1b5e', '#5a2a7a', '#e8b84a'],
  ['#12051a', '#8a1650', '#d43d7a', '#ffc46b'],
  ['#041320', '#0f4c75', '#1f7fa8', '#8fe3ff'],
  ['#04150e', '#0f5c3a', '#2f8f5b', '#ffd76a'],
  ['#120a24', '#4b2a8a', '#c2457a', '#ffb36b'],
  ['#1a0710', '#7a1532', '#d6475e', '#ffd0a0'],
  ['#140d02', '#6b4a0a', '#c7901e', '#fff0a8'],
  ['#1a0614', '#9c1f5c', '#ff6f9c', '#ffe0ec'],
  ['#0d0408', '#5a0f22', '#a3162e', '#ff5a6e'],
  ['#03061a', '#101e5a', '#3a3f9e', '#b8c8ff'],
  ['#100519', '#5b1d8a', '#e0478a', '#ffd76a'],
  ['#05101c', '#1d3f7a', '#6a3fa0', '#7ef0e0'],
  ['#170809', '#7a2a1e', '#c2603a', '#ffd9a0'],
  ['#03040c', '#121a3c', '#2c2350', '#ffd76a'],
  ['#14060f', '#6e1640', '#c23a6a', '#ffd76a']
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

/* ---------- les pages ---------- */
// un élément qui entre en scène après d secondes (cl = façon d'entrer : ra-up, ra-pop, ra-left, ra-mask, ra-blur…)
const ra = (cl, d, h, st) => `<div class="ra-a ${cl}" style="--d:${(+d).toFixed(2)}s${st ? ';' + st : ''}">${h}</div>`;
const rb = n => n * RECAPTB; // n temps de la chanson, en secondes
function recapDuree(s) {
  const m = Math.floor(s / 60),
    h = Math.floor(m / 60);
  return h ? { h, m: m % 60 } : { h: 0, m };
}
const RECAPPAGES = [
  // 0 · ouverture : le dossier classé
  {
    h: D => `<div class="ra-c">
      ${ra('ra-blur', 0.4, '<p class="ra-sur">Commissariat du lieutenant Pépin · Lyon</p>')}
      ${ra('ra-br', 1.2, `<img class="ra-bracelet" src="${RECAP.bracelet}" alt="">`)}
      ${ra('ra-up', 3.2, '<p class="ra-dos">Dossier n°24</p>')}
      ${ra('ra-up', 4.4, '<p class="ra-dost">Le bracelet au cœur rose</p>')}
      ${ra('ra-tampon', rb(12.4), '<b>CLASSÉ</b>')}
      ${ra('ra-up', rb(17), '<p class="ra-lead">L’enquête est terminée.<br><span>Mais avant de refermer le dossier…</span></p>')}
    </div>`
  },
  // 1 · le titre
  {
    h: D => `<div class="ra-c">
      ${ra('ra-mask', 0, '<p class="ra-k">Récap · Décembre 2026</p>')}
      ${ra('ra-titre', 0.25, '<h1 class="ra-or">Ton année</h1>')}
      ${ra('ra-titre', 0.25 + rb(2), '<h1 class="ra-or">d’enquêtrice</h1>')}
      ${ra('ra-sign', rb(5), '<p class="ra-main">Célestine</p>')}
      ${ra('ra-up', rb(9), `<div class="ra-puces"><span>📅 ${D.reussis} défis</span><span>⭐ ${recapNb(D.earned)} étoiles</span><span>🕵️ ${D.BO.filter(b => b.ok).length + (D.fin ? 1 : 0)} suspects</span></div>`)}
    </div>`,
    go: (el, f) => f.eclat(0.5, 0.42, 90)
  },
  // 2 · le temps de jeu
  {
    h: D => {
      const t = recapDuree(D.tj),
        films = Math.max(1, Math.round(D.tj / 6600)),
        tgv = Math.max(1, Math.round(D.tj / 7200 / 2));
      return `<div class="ra-c">
      ${ra('ra-up', 0.1, '<p class="ra-k">Au total, tu as passé</p>')}
      <div class="ra-cadran ra-a ra-pop" style="--d:.5s"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" class="ra-cq"/><circle cx="100" cy="100" r="88" class="ra-cr" pathLength="100"/></svg>
        <div class="ra-cn">${t.h ? `<b data-n="${t.h}" data-at="0.7">0</b><small>h</small> <b data-n="${t.m}" data-at="1.2">0</b><small>min</small>` : `<b data-n="${t.m}" data-at="0.7">0</b><small>min</small>`}</div></div>
      ${ra('ra-up', rb(6), '<p class="ra-lead">à mener l’enquête 🕵️‍♀️</p>')}
      ${ra('ra-left', rb(9), `<p class="ra-ligne">🎬 Soit <b>${recapPl(films, 'film')}</b> de Noël d’affilée</p>`)}
      ${ra('ra-left', rb(10.5), `<p class="ra-ligne">🚄 Ou <b>${recapPl(tgv, 'aller-retour', 'allers-retours')}</b> Lyon ⇄ Paris en TGV</p>`)}
    </div>`;
    }
  },
  // 3 · les 24 jours
  {
    h: D => `<div class="ra-c">
      ${ra('ra-mask', 0, '<p class="ra-k">24 jours, 24 défis</p>')}
      <div class="ra-jours">${D.J.map((x, i) => `<i class="ra-j ra-${x.k}" style="--d:${(0.5 + i * rb(1 / 3)).toFixed(2)}s"><b>${x.d}</b><em>${{ top: '⭐', ok: '✓', perdu: '💔', cours: '…', ferme: '🔒' }[x.k]}</em></i>`).join('')}</div>
      ${ra('ra-pop', rb(12), `<p class="ra-big"><b data-n="${D.top}" data-at="${rb(12) + 0.2}">0</b> défis réussis <span class="ra-or">du premier coup</span></p>`)}
      ${D.dur ? ra('ra-up', rb(15.5), `<p class="ra-ligne">😤 Le plus coriace : <b>jour ${D.dur.d} · ${esc(recapNomJeu(DAYS[D.dur.d].g).n)}</b> (${recapPl(D.dur.f + (D.dur.k == 'perdu' ? 0 : 1), 'essai')})</p>`) : ''}
      ${ra('ra-up', rb(17.5), '<p class="ra-leg"><span>⭐ du premier coup</span><span>✓ réussi</span><span>💔 perdu</span></p>')}
    </div>`
  },
  // 4 · les jeux préférés
  {
    h: D => {
      const L = D.parTemps.slice(0, 5),
        mx = (L[0] || {}).tt || 1,
        f = L[0];
      return `<div class="ra-c">
      ${ra('ra-mask', 0, '<p class="ra-k">Tes jeux préférés</p>')}
      ${f ? ra('ra-pop', 0.4, `<div class="ra-un"><span>${f.ic}</span><div><b>${esc(f.n)}</b><small>${recapDuree(f.tt).h ? recapDuree(f.tt).h + ' h ' + String(recapDuree(f.tt).m).padStart(2, '0') : recapDuree(f.tt).m + ' min'} · ${recapPl(f.p, 'partie')}</small></div></div>`) : ''}
      <div class="ra-barres">${L.map((x, i) => `<div class="ra-bar ra-a ra-left" style="--d:${(rb(4) + i * rb(1)).toFixed(2)}s"><span class="ra-bn">${x.ic} ${esc(x.n)}</span><i><u data-w="${(x.tt / mx).toFixed(3)}" data-at="${(rb(4) + i * rb(1) + 0.2).toFixed(2)}"></u></i><small>${Math.max(1, Math.round(x.tt / 60))} min</small></div>`).join('')}</div>
      ${ra('ra-up', rb(11), `<p class="ra-ligne">🎮 <b>${recapNb(D.parties)} parties</b> jouées en tout</p>`)}
    </div>`;
    }
  },
  // 5 · les anecdotes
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
      return `<div class="ra-c">
      ${ra('ra-mask', 0, '<p class="ra-k">Tes exploits</p>')}
      <div class="ra-cartes">${C.map((c, i) => ra('ra-flip', 0.5 + i * rb(4), `<div class="ra-carte"><span class="ra-ci">${c[0]}</span><small>${c[1]}</small><b>${c[2]}</b><p>${c[3]}</p></div>`)).join('')}</div>
    </div>`;
    }
  },
  // 6 · les étoiles
  {
    h: D => {
      const mx = Math.max(40, ...D.J.map(x => x.sc));
      return `<div class="ra-c">
      ${ra('ra-mask', 0, '<p class="ra-k">Ta fortune</p>')}
      ${ra('ra-pop', 0.3, `<p class="ra-num ra-or"><b data-n="${D.earned}" data-at="0.5" data-dur="2.4">0</b></p><p class="ra-sous">étoiles gagnées ⭐</p>`)}
      <div class="ra-cols">${D.J.map((x, i) => `<i style="--h:${(x.sc / mx).toFixed(3)};--d:${(rb(5) + i * 0.09).toFixed(2)}s" class="ra-col ${x.sc ? '' : 'vide'}"></i>`).join('')}</div>
      ${ra('ra-up', rb(5), '<p class="ra-leg"><span>Les étoiles de chaque jour, du 1er au 24</span></p>')}
      ${ra('ra-up', rb(11), `<div class="ra-puces"><span>💎 ${recapPl(D.gem, 'gemme')}</span>${D.de ? `<span>🎲 ${recapPl(D.de, 'lancer')} du dé du destin</span>` : ''}</div>`)}
    </div>`;
    }
  },
  // 7 · la boutique
  {
    h: D => `<div class="ra-c">
      ${ra('ra-mask', 0, '<p class="ra-k">Ton shopping</p>')}
      ${ra('ra-up', 0.3, `<p class="ra-big"><b data-n="${(S.bons || []).length}" data-at="0.5">0</b> ${(S.bons || []).length > 1 ? 'bons achetés' : 'bon acheté'} 🛍️</p>`)}
      <div class="ra-bons">${
        D.bons
          .slice(0, 6)
          .map(
            (b, i) =>
              `<div class="ra-bon ra-a ra-ticket" style="--d:${(rb(3) + i * rb(1.5)).toFixed(2)}s;--r:${((i % 2 ? 1 : -1) * (2 + (i % 3))).toFixed(1)}deg"><span>${b.ic}</span><b>${esc(b.n)}${b.x > 1 ? ` <em>×${b.x}</em>` : ''}</b>${b.u ? '<small>✓ déjà utilisé</small>' : '<small>à réclamer à Valentin 😏</small>'}</div>`
          )
          .join('') || '<p class="ra-ligne">Pas encore de bon… tu fais des économies ?</p>'
      }</div>
      ${D.deco ? ra('ra-up', rb(13), `<p class="ra-ligne">🎨 Et <b>${recapPl(D.deco, 'trésor')}</b> pour décorer ton calendrier</p>`) : ''}
    </div>`
  },
  // 8 · les suspects
  {
    h: D => `<div class="ra-c">
      ${ra('ra-mask', 0, '<p class="ra-k">Les suspects</p>')}
      ${ra('ra-up', 0.3, `<p class="ra-lead">${D.BO.every(b => b.ok) ? 'Tu les as tous fait craquer en audition' : 'Tes auditions, une par une'}</p>`)}
      <div class="ra-sus">${D.BO.map((b, i) => `<div class="ra-s1 ra-a ra-pop" style="--d:${(rb(3) + i * rb(2)).toFixed(2)}s"><span class="ra-ph" style="background-image:url(${b.img})"></span><b>${b.ic} ${esc(b.n)}</b><small>${b.ok ? (b.e > 1 ? recapPl(b.e, 'essai') : 'du premier coup') : 'pas encore…'}</small>${b.ok ? `<i class="ra-st" style="--d:${(rb(3) + i * rb(2) + rb(1)).toFixed(2)}s">AVOUÉ</i>` : ''}</div>`).join('')}</div>
      ${ra('ra-pop', rb(16), D.fin ? '<p class="ra-coupable">Et le vrai coupable… <b>Valentin</b>, vaincu le 24 décembre 💘</p>' : '<p class="ra-coupable">Et le vrai coupable court toujours… 👀</p>')}
    </div>`
  },
  // 9 · les trouvailles
  {
    h: D => {
      const P = [
        [18, 22],
        [72, 16],
        [50, 40],
        [20, 62],
        [80, 58],
        [46, 80]
      ];
      return `<div class="ra-c ra-ciel">
      ${ra('ra-mask', 0, '<p class="ra-k">Ce que tu as déniché</p>')}
      <div class="ra-const"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${P.slice(0, D.TR.length - 1)
        .map(
          (p, i) =>
            `<line x1="${p[0]}" y1="${p[1]}" x2="${P[i + 1][0]}" y2="${P[i + 1][1]}" pathLength="1" style="--d:${(0.6 + (i + 1) * rb(2)).toFixed(2)}s"/>`
        )
        .join('')}</svg>
      ${D.TR.map((t, i) => `<div class="ra-et ra-a ra-pop" style="left:${P[i][0]}%;top:${P[i][1]}%;--d:${(0.4 + i * rb(2)).toFixed(2)}s"><i></i><b>${t.ic} <span data-n="${t.v}" data-at="${(0.6 + i * rb(2)).toFixed(2)}">0</span><small>/${t.m}</small></b><em>${t.n}</em></div>`).join('')}</div>
      ${D.lock > 5 ? ra('ra-up', rb(14), `<p class="ra-ligne">🔒 Et tu as touché <b>${D.lock} fois</b> des cases encore fermées. On t’a vue 😏</p>`) : ''}
    </div>`;
    }
  },
  // 10 · la musique
  {
    h: D => {
      const f = D.PL[0];
      return `<div class="ra-c">
      ${ra('ra-mask', 0, '<p class="ra-k">Ta bande-son</p>')}
      <div class="ra-vinyle ra-a ra-pop" style="--d:.4s"><div class="ra-disque"><i></i><span></span></div><svg class="ra-bras" viewBox="0 0 60 200"><circle cx="40" cy="22" r="17" fill="#2a2a33" stroke="#9a9aa6" stroke-width="3"/><circle cx="40" cy="22" r="6" fill="#d8d8e0"/><path d="M40 22 L40 140 L22 172" fill="none" stroke="#e4e4ea" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="8" y="166" width="22" height="30" rx="4" transform="rotate(35 19 181)" fill="#c9c9d2" stroke="#7a7a86" stroke-width="2"/></svg></div>
      ${f ? ra('ra-up', rb(4), `<p class="ra-lead">Ta chanson la plus écoutée</p><p class="ra-chanson"><b>${esc(f.titre)}</b><span>${esc(f.artiste)}</span></p><p class="ra-ligne">🎧 <b>${recapPl(f.x, 'écoute')}</b> · la chanson du jour ${f.j}</p>`) : ra('ra-up', rb(4), '<p class="ra-lead">24 chansons, une par jour 🎶</p>')}
      ${
        D.PL.length > 1
          ? `<div class="ra-top">${D.PL.slice(1, 4)
              .map((c, i) =>
                ra('ra-left', rb(9) + i * rb(1), `<span>${i + 2}</span><b>${esc(c.titre)}</b><small>${esc(c.artiste)} · ${c.x}×</small>`)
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
      ${ra('ra-mask', 0, '<p class="ra-k">Ton profil de détective</p>')}
      <div class="ra-radar ra-a ra-pop" style="--d:.3s"><svg viewBox="-130 -120 260 240">${[0.33, 0.66, 1].map(r => `<polygon class="ra-rg" points="${D.AX.map((a, i) => recapPt(i, D.AX.length, r * 90).join(',')).join(' ')}"/>`).join('')}${D.AX.map((a, i) => `<line class="ra-rg" x1="0" y1="0" x2="${recapPt(i, D.AX.length, 90)[0]}" y2="${recapPt(i, D.AX.length, 90)[1]}"/><text x="${recapPt(i, D.AX.length, 112)[0]}" y="${recapPt(i, D.AX.length, 112)[1] + 4}">${a.n}</text>`).join('')}<polygon class="ra-rv" points="0,0"/></svg></div>
      ${ra('ra-up', rb(8), '<p class="ra-lead">Ton titre officiel :</p>')}
      ${ra('ra-titre', rb(10), `<h2 class="ra-or ra-t2">${D.domi.t}</h2>`)}
      ${ra('ra-up', rb(13), `<p class="ra-ligne">${D.domi.x}</p>`)}
    </div>`,
    go: (el, f, D, P) => {
      const pg = el.querySelector('.ra-rv');
      if (!pg) return;
      const t0 = performance.now() + 900;
      const pas = t => {
        if (!el.isConnected) return;
        const k = Math.max(0, Math.min(1, (t - t0) / 1600)),
          e = 1 - Math.pow(1 - k, 3) + Math.sin(k * Math.PI) * 0.08;
        pg.setAttribute('points', D.AX.map((a, i) => recapPt(i, D.AX.length, Math.max(0.08, a.v) * 90 * e).join(',')).join(' '));
        if (k < 1) requestAnimationFrame(pas);
      };
      requestAnimationFrame(pas);
      P.push(setTimeout(() => f.eclat(0.5, 0.62, 60), rb(10) * 1000));
    }
  },
  // 12 · les photos (une par mesure)
  {
    h: D => `<div class="ra-c">
      ${ra('ra-mask', 0, '<p class="ra-k">Et surtout…</p>')}
      <div class="ra-polas">${D.PH.map((p, i) => `<figure class="ra-pola" style="--d:${(0.3 + i * rb(4)).toFixed(2)}s;--r:${[-6, 5, -3, 7, -2][i % 5]}deg;--x:${[-14, 12, -8, 10, 0][i % 5]}px"><span style="background-image:url(${p.src});background-position:${p.pos}"></span><figcaption>${esc(p.t)}</figcaption></figure>`).join('')}</div>
    </div>`
  },
  // 13 · le mot de Valentin
  {
    h: D => {
      const M = String(CONTENU.recapMot || '').split('\n');
      let k = 0;
      return `<div class="ra-mot" style="background-image:url(${RECAP.mot})"></div><div class="ra-c ra-lettre">
      ${M.map(l =>
        l.trim()
          ? `<p>${l
              .split(' ')
              .map(w => `<span style="--d:${(0.6 + k++ * 0.17).toFixed(2)}s">${esc(w)}</span>`)
              .join(' ')}</p>`
          : '<p class="ra-vide"></p>'
      ).join('')}
    </div>`;
    }
  },
  // 14 · la carte finale
  {
    h: D => `<div class="ra-c">
      <div class="ra-fin ra-a ra-pop" style="--d:.2s">
        <img class="ra-bracelet petit" src="${RECAP.bracelet}" alt="">
        <p class="ra-k">Récap · Décembre 2026</p>
        <h2 class="ra-or">Commissaire Célestine</h2>
        <p class="ra-titreo">${D.domi.t}</p>
        <div class="ra-grille">
          <div><b>${recapDuree(D.tj).h ? recapDuree(D.tj).h + ' h ' + String(recapDuree(D.tj).m).padStart(2, '0') : recapDuree(D.tj).m + ' min'}</b><small>de jeu</small></div>
          <div><b>${D.reussis}/24</b><small>défis</small></div>
          <div><b>${recapNb(D.earned)}</b><small>étoiles</small></div>
          <div><b>${D.BO.filter(b => b.ok).length + (D.fin ? 1 : 0)}/7</b><small>suspects</small></div>
          <div><b>${(D.TR[0] || {}).v || 0}/24</b><small>œufs</small></div>
          <div><b>${D.parties}</b><small>parties</small></div>
        </div>
        <p class="ra-main petit">Dossier classé · avec amour, Valentin</p>
      </div>
      <div class="ra-btns ra-a ra-up" style="--d:1.4s"><button class="ra-btn" data-f="enreg">📲 Enregistrer mon récap</button><button class="ra-btn alt" data-f="revoir">🔁 Revoir</button><button class="ra-btn alt" data-f="fermer">Fermer</button></div>
    </div>`,
    go: (el, f) => f.eclat(0.5, 0.35, 120)
  }
];
// un point du radar (axe i sur n, à la distance r)
function recapPt(i, n, r) {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return [+(Math.cos(a) * r).toFixed(1), +(Math.sin(a) * r).toFixed(1)];
}

/* ---------- le fond animé : aurores qui changent de couleur à chaque page, paillettes, éclats ---------- */
function recapFond(cv) {
  const x = cv.getContext('2d'),
    o = document.createElement('canvas'),
    ox = o.getContext('2d'),
    hx = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  let W = 0,
    H = 0,
    dpr = 1,
    pul = 0,
    fin = 0;
  const col = RECAPPAL[0].map(hx),
    cib = RECAPPAL[0].map(hx);
  const taille = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth;
    H = innerHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    o.width = Math.max(16, Math.round(W / 7));
    o.height = Math.max(16, Math.round(H / 7));
  };
  taille();
  addEventListener('resize', taille);
  // paillettes (bokeh) qui montent doucement
  const P = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 2.4,
    v: 0.008 + Math.random() * 0.025,
    ph: Math.random() * 7,
    d: Math.random()
  }));
  const E = []; // éclats
  const rgb = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
  let tp = performance.now();
  const boucle = t => {
    if (fin) return;
    const dt = Math.min(0.05, (t - tp) / 1000);
    tp = t;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) col[i][j] += (cib[i][j] - col[i][j]) * Math.min(1, dt * 1.8);
    pul *= Math.pow(0.02, dt);
    // les aurores, dessinées en tout petit puis agrandies (flou gratuit)
    const w = o.width,
      h = o.height,
      s = t / 1000;
    ox.fillStyle = rgb(col[0], 1);
    ox.fillRect(0, 0, w, h);
    ox.globalCompositeOperation = 'lighter';
    [
      [0.25 + Math.sin(s * 0.13) * 0.2, 0.28 + Math.cos(s * 0.11) * 0.18, 0.7, col[1], 0.62],
      [0.78 + Math.cos(s * 0.09) * 0.18, 0.58 + Math.sin(s * 0.12) * 0.2, 0.62, col[2], 0.48],
      [0.45 + Math.sin(s * 0.07 + 2) * 0.25, 0.92 + Math.sin(s * 0.1) * 0.08, 0.6, col[1], 0.42],
      [0.6 + Math.cos(s * 0.15 + 1) * 0.2, 0.15 + Math.sin(s * 0.08) * 0.1, 0.45, col[3], 0.16 + pul * 0.18]
    ].forEach(([bx, by, br, c, a]) => {
      const g = ox.createRadialGradient(bx * w, by * h, 0, bx * w, by * h, br * Math.max(w, h));
      g.addColorStop(0, rgb(c, a * (1 + pul * 0.35)));
      g.addColorStop(1, rgb(c, 0));
      ox.fillStyle = g;
      ox.fillRect(0, 0, w, h);
    });
    ox.globalCompositeOperation = 'source-over';
    x.imageSmoothingEnabled = true;
    x.drawImage(o, 0, 0, cv.width, cv.height);
    // paillettes
    x.globalCompositeOperation = 'lighter';
    const lu = col[3];
    for (const p of P) {
      p.y -= p.v * dt * (1 + pul * 2);
      if (p.y < -0.05) ((p.y = 1.05), (p.x = Math.random()));
      const a = (0.25 + 0.35 * Math.sin(s * 1.7 + p.ph)) * (0.6 + pul * 0.8) * (0.4 + p.d * 0.6);
      if (a <= 0) continue;
      x.fillStyle = rgb(lu, Math.min(1, a));
      x.beginPath();
      x.arc(p.x * cv.width + Math.sin(s * 0.5 + p.ph) * 12 * dpr, p.y * cv.height, p.r * dpr * (0.7 + p.d), 0, 7);
      x.fill();
    }
    // éclats
    for (let i = E.length - 1; i >= 0; i--) {
      const e = E[i];
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      e.vy += 260 * dt;
      e.vx *= Math.pow(0.4, dt);
      e.l -= dt * e.k;
      if (e.l <= 0) {
        E.splice(i, 1);
        continue;
      }
      x.fillStyle = rgb(e.c, Math.min(1, e.l * 1.4));
      x.beginPath();
      x.arc(e.x * dpr, e.y * dpr, e.r * dpr * (0.4 + e.l * 0.6), 0, 7);
      x.fill();
    }
    x.globalCompositeOperation = 'source-over';
    requestAnimationFrame(boucle);
  };
  requestAnimationFrame(boucle);
  return {
    page(i) {
      RECAPPAL[i % RECAPPAL.length].map(hx).forEach((c, k) => (cib[k] = c));
    },
    temps() {
      pul = Math.min(1, pul + 0.7);
    },
    eclat(fx, fy, n) {
      const C = [col[3], [255, 255, 255], [255, 111, 156], [255, 215, 106]];
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2,
          v = 120 + Math.random() * 420;
        E.push({
          x: fx * W,
          y: fy * H,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 140,
          r: 1.5 + Math.random() * 3,
          l: 1,
          k: 0.5 + Math.random() * 0.6,
          c: C[i % C.length]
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
  o.innerHTML = `<canvas class="ra-fond"></canvas><div class="ra-vig"></div><div class="ra-pages"></div>
    <div class="ra-barres-h">${RECAPT.slice(0, -1)
      .map(() => '<i><b></b></i>')
      .join('')}</div>
    <div class="ra-haut"><span>📼 Notre année</span><button class="ra-son" aria-label="Son">🔊</button><button class="ra-x" aria-label="Fermer">✕</button></div>
    <div class="ra-flash"></div><div class="ra-pause">❚❚</div><div class="ra-aide">Touche à droite pour avancer ›</div>`;
  document.body.appendChild(o);
  document.documentElement.classList.add('recap-on');
  const f = recapFond(o.querySelector('.ra-fond')),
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
    f.page(i);
    const fl = o.querySelector('.ra-flash');
    fl.classList.remove('go');
    fl.offsetWidth;
    fl.classList.add('go');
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
      el.querySelectorAll('.ra-pola').forEach((p, k, L) =>
        E.P.push(
          setTimeout(() => (L.forEach((q, j) => q.classList.toggle('loin', j < k)), p.classList.add('vu')), (0.3 + k * rb(4)) * 1000)
        )
      );
    if (RECAPPAGES[i].go) RECAPPAGES[i].go(el, f, D, E.P);
    el.querySelectorAll('.ra-btn').forEach(b => (b.onclick = e => (e.stopPropagation(), recapBouton(b.dataset.f, D, va, ferme))));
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
    while (E.bi < RECAPB.length && RECAPB[E.bi] <= t) (E.bi++, f.temps());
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

/* ---------- l'image à garder (format story 1080 × 1920) ---------- */
async function recapAffiche(D) {
  try {
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 1920;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 1920);
    g.addColorStop(0, '#2a0b22');
    g.addColorStop(0.5, '#5c1238');
    g.addColorStop(1, '#14060f');
    x.fillStyle = g;
    x.fillRect(0, 0, 1080, 1920);
    [
      [200, 380, 700, 'rgba(212,61,122,.45)'],
      [900, 1300, 760, 'rgba(255,196,107,.22)'],
      [500, 1800, 600, 'rgba(120,40,160,.35)']
    ].forEach(([cx, cy, r, cc]) => {
      const h = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      h.addColorStop(0, cc);
      h.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = h;
      x.fillRect(0, 0, 1080, 1920);
    });
    for (let i = 0; i < 140; i++) {
      x.fillStyle = `rgba(255,226,160,${(0.15 + Math.random() * 0.5).toFixed(2)})`;
      x.beginPath();
      x.arc(Math.random() * 1080, Math.random() * 1920, 0.8 + Math.random() * 2.6, 0, 7);
      x.fill();
    }
    const img = await new Promise(r => {
      const i = new Image();
      i.onload = () => r(i);
      i.onerror = () => r(null);
      i.src = RECAP.bracelet;
    });
    if (img) x.drawImage(img, 140, 150, 800, (800 * img.height) / img.width);
    const or = x.createLinearGradient(0, 640, 0, 760);
    or.addColorStop(0, '#fff3c4');
    or.addColorStop(1, '#e8a93a');
    x.textAlign = 'center';
    x.fillStyle = '#ffd9e6';
    x.font = '600 34px system-ui, sans-serif';
    x.fillText('RÉCAP · DÉCEMBRE 2026', 540, 640);
    x.fillStyle = or;
    x.font = 'italic 700 92px Georgia, serif';
    x.fillText('Commissaire', 540, 760);
    x.fillText('Célestine', 540, 860);
    x.fillStyle = '#fff';
    x.font = '600 40px system-ui, sans-serif';
    x.fillText(D.domi.t, 540, 940);
    const t = recapDuree(D.tj),
      L = [
        [t.h ? t.h + ' h ' + String(t.m).padStart(2, '0') : t.m + ' min', 'de jeu'],
        [D.reussis + '/24', 'défis réussis'],
        [recapNb(D.earned), 'étoiles'],
        [D.BO.filter(b => b.ok).length + (D.fin ? 1 : 0) + '/7', 'suspects'],
        [((D.TR[0] || {}).v || 0) + '/24', 'œufs trouvés'],
        [recapNb(D.parties), 'parties']
      ];
    L.forEach(([v, l], i) => {
      const cx = 270 + (i % 2) * 540,
        cy = 1080 + Math.floor(i / 2) * 230;
      x.fillStyle = 'rgba(255,255,255,.08)';
      x.strokeStyle = 'rgba(255,215,106,.45)';
      x.lineWidth = 2;
      x.beginPath();
      x.roundRect ? x.roundRect(cx - 230, cy - 90, 460, 190, 28) : x.rect(cx - 230, cy - 90, 460, 190);
      x.fill();
      x.stroke();
      x.fillStyle = or;
      x.font = '800 78px system-ui, sans-serif';
      x.fillText(v, cx, cy + 10);
      x.fillStyle = '#ffe6ef';
      x.font = '500 34px system-ui, sans-serif';
      x.fillText(l, cx, cy + 66);
    });
    const ch = D.PL[0];
    if (ch) {
      x.fillStyle = 'rgba(255,255,255,.08)';
      x.beginPath();
      x.roundRect ? x.roundRect(110, 1655, 860, 92, 46) : x.rect(110, 1655, 860, 92);
      x.fill();
      x.fillStyle = '#fff4e6';
      x.font = '600 36px system-ui, sans-serif';
      x.fillText('🎧 Ta chanson : ' + ch.titre + ' · ' + ch.artiste, 540, 1714);
    }
    x.fillStyle = '#ffd9e6';
    x.font = 'italic 40px Georgia, serif';
    x.fillText('Dossier n°24 classé · avec amour, Valentin 💘', 540, 1830);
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
