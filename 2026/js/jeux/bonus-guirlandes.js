/* ✨ Les guirlandes de Noël : le mini-jeu légendaire de la roue améliorée (js/roue-casino.js, case 'legende').
   Débloqué dans S.guirl = { ok: heure, niv: { numéro: 1 } }. Pour le plaisir : aucune étoile.
   Menu triche (js/admin.js) : guirMenu(1) ouvre le jeu en test (GTEST : rien n'est enregistré ni envoyé au suivi).
   Tourner les morceaux de câble (toucher = un quart de tour) pour relier toutes les ampoules à la prise ; le courant
   allume ce qui est bien branché, et à la fin toute la guirlande scintille.
   12 niveaux fixes (GUIRN) : chacun est un arbre de câbles tiré avec une graine fixe (guirFab), puis chaque pièce est
   tournée au hasard. Une case = des bits de connexion (1 haut, 2 droite, 4 bas, 8 gauche). */
const GUIRN = [
  [4, 'Le petit sapin', '#1c5240'],
  [4, 'La fenêtre du salon', '#3a2a5a'],
  [5, 'La cheminée', '#5a2418'],
  [5, 'Le balcon', '#1d3557'],
  [5, 'La crèche', '#4a3520'],
  [6, 'Le grand sapin', '#16443a'],
  [6, 'La vitrine de la pharmacie', '#24435a'],
  [6, 'La place Bellecour', '#2c2a4a'],
  [7, 'La rue de la République', '#3a1f33'],
  [7, 'Le bureau de Pépin', '#33402a'],
  [8, 'La basilique de Fourvière', '#1a2a4a'],
  [8, 'Notre maison', '#4a1f2a']
];
// couleurs des ampoules : [verre allumé, cœur clair, verre éteint]
const GCOL = [
  ['#ff3048', '#ffd0d6', '#4a1820'],
  ['#ffb81c', '#fff4c8', '#4a3a14'],
  ['#2fd27a', '#d8ffe8', '#123d26'],
  ['#3a9cff', '#d6ecff', '#142a4a'],
  ['#ff6ab8', '#ffe0f0', '#4a1a36'],
  ['#a46cff', '#ece0ff', '#2a1a4a'],
  ['#ff7a1c', '#ffe2c8', '#4a2410']
];
const gRot = m => ((m << 1) | (m >> 3)) & 15; // un quart de tour dans le sens des aiguilles
const gBits = m => [1, 2, 4, 8].filter(b => m & b).length;
// fabrique le niveau n : la solution (bits de chaque case), la prise, et les tours de départ
function guirFab(n) {
  const N = GUIRN[n][0];
  let g = 1234567 + n * 7919;
  const rnd = () => ((g = (g * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const sol = new Array(N * N).fill(0),
    src = Math.floor(N / 2) * N + Math.floor((N - 1) / 2),
    vu = new Set([src]),
    D = [
      [1, 0, -1, 4],
      [2, 1, 0, 8],
      [4, 0, 1, 1],
      [8, -1, 0, 2]
    ];
  // arbre couvrant tiré au hasard, en évitant les croisements à 4 branches (moins jolis, et ils ne tournent pas)
  while (vu.size < N * N) {
    const F = [];
    for (const c of vu)
      for (const [b, dx, dy, ob] of D) {
        const x = (c % N) + dx,
          y = Math.floor(c / N) + dy,
          t = y * N + x;
        if (x >= 0 && y >= 0 && x < N && y < N && !vu.has(t)) F.push([c, t, b, ob]);
      }
    const ok = F.filter(([c]) => gBits(sol[c]) < 3),
      [c, t, b, ob] = (ok.length ? ok : F)[Math.floor(rnd() * (ok.length ? ok.length : F.length))];
    sol[c] |= b;
    sol[t] |= ob;
    vu.add(t);
  }
  // tours de départ : chaque pièce tournée au hasard, sans jamais commencer déjà résolu
  const rot = sol.map(() => Math.floor(rnd() * 4));
  if (rot.every(r => r == 0)) rot[0] = 1;
  return { N, sol, src, rot };
}
let GJ = null, // la partie en cours
  GTEST = null; // le mode test du menu triche : ses niveaux réussis, gardés seulement le temps du test
const gNiv = () => (GTEST ? GTEST.niv : (S.guirl && S.guirl.niv) || {});
const gMasque = i => {
  let m = GJ.sol[i];
  for (let k = 0; k < GJ.rc[i] % 4; k++) m = gRot(m);
  return m;
};
// les cases traversées par le courant depuis la prise (seulement par des câbles bien raccordés des deux côtés)
function gCourant() {
  const N = GJ.N,
    on = new Set([GJ.src]),
    f = [GJ.src];
  while (f.length) {
    const c = f.pop(),
      m = gMasque(c),
      x = c % N,
      y = Math.floor(c / N);
    [
      [1, 0, -1, 4],
      [2, 1, 0, 8],
      [4, 0, 1, 1],
      [8, -1, 0, 2]
    ].forEach(([b, dx, dy, ob]) => {
      const nx = x + dx,
        ny = y + dy,
        t = ny * N + nx;
      if (m & b && nx >= 0 && ny >= 0 && nx < N && ny < N && !on.has(t) && gMasque(t) & ob) on.add(t), f.push(t);
    });
  }
  return on;
}
// gagné : tout est allumé et aucun câble ne pend dans le vide
function gFini(on) {
  const N = GJ.N;
  if (on.size < N * N) return false;
  for (let c = 0; c < N * N; c++) {
    const m = gMasque(c),
      x = c % N,
      y = Math.floor(c / N);
    if ((m & 1 && (y == 0 || !(gMasque(c - N) & 4))) || (m & 2 && (x == N - 1 || !(gMasque(c + 1) & 8)))) return false;
    if ((m & 4 && (y == N - 1 || !(gMasque(c + N) & 1))) || (m & 8 && (x == 0 || !(gMasque(c - 1) & 2)))) return false;
  }
  return true;
}
// les dégradés communs (verre allumé / éteint, halo, culot métallique, prise) : une seule fois par fenêtre
function gDefs() {
  return `<svg class="gl-defs" aria-hidden="true"><defs>${GCOL.map(
    ([c, l, o], k) =>
      `<radialGradient id="glOn${k}" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="${l}"/><stop offset=".6" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".85"/></radialGradient><radialGradient id="glOff${k}" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="${c}" stop-opacity=".55"/><stop offset=".55" stop-color="${o}"/><stop offset="1" stop-color="#05070f"/></radialGradient><radialGradient id="glHa${k}"><stop offset="0" stop-color="${c}" stop-opacity=".85"/><stop offset=".35" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`
  ).join('')}<linearGradient id="glMet" x1="0" x2="1"><stop offset="0" stop-color="#6e7480"/><stop offset=".35" stop-color="#e4e8ee"/><stop offset=".6" stop-color="#9aa2ad"/><stop offset="1" stop-color="#4a505a"/></linearGradient><linearGradient id="glPr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#d8cfbf"/></linearGradient><radialGradient id="glPrH"><stop offset="0" stop-color="#ffd86a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd86a" stop-opacity="0"/></radialGradient></defs></svg>`;
}
// le dessin d'une pièce, dans sa position de solution (c'est la case entière qui tourne) :
// fil vert torsadé (éteint) ou doré (allumé), ampoule de Noël au bout d'une branche, prise murale au départ
function gPiece(i) {
  const m = GJ.sol[i],
    src = i == GJ.src,
    feuille = gBits(m) == 1 && !src,
    k = i % GCOL.length,
    bras = { 1: 'M50 50V-2', 2: 'M50 50H102', 4: 'M50 50V102', 8: 'M50 50H-2' },
    fil = d => `<path class="gc-o" d="${d}"/><path class="gc-t" d="${d}"/><path class="gc-on" d="${d}"/>`;
  if (feuille) {
    const a = { 1: 0, 2: 90, 4: 180, 8: 270 }[m];
    return `<svg viewBox="0 0 100 100"><g transform="rotate(${a} 50 50)">${fil('M50 -2V30')}<circle class="gb-ha" cx="50" cy="58" r="44" fill="url(#glHa${k})"/><rect x="41" y="24" width="18" height="15" rx="3" fill="url(#glMet)"/><path d="M41 28.5h18M41 33h18" stroke="#3a3f48" stroke-width="1.3" opacity=".6"/><path class="gb-off" d="M50 38C63 40 69 55 62 69C58 76 54 80 50 84C46 80 42 76 38 69C31 55 37 40 50 38Z" fill="url(#glOff${k})"/><path class="gb-on" d="M50 38C63 40 69 55 62 69C58 76 54 80 50 84C46 80 42 76 38 69C31 55 37 40 50 38Z" fill="url(#glOn${k})"/><path d="M43 47C40 53 40 60 42 66" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55"/></g></svg>`;
  }
  const d = Object.keys(bras)
    .filter(b => m & b)
    .map(b => bras[b])
    .join('');
  return `<svg viewBox="0 0 100 100">${fil(d)}${
    src
      ? '<circle cx="50" cy="50" r="40" fill="url(#glPrH)"/><rect x="27" y="27" width="46" height="46" rx="11" fill="url(#glPr)" stroke="#a89c86" stroke-width="2"/><rect x="33" y="33" width="34" height="34" rx="8" fill="none" stroke="#c9bfae" stroke-width="1.5"/><rect x="40" y="42" width="5" height="12" rx="2" fill="#3a332a"/><rect x="55" y="42" width="5" height="12" rx="2" fill="#3a332a"/><circle cx="50" cy="60" r="2.6" fill="#5cd68a"/>'
      : '<circle class="gn" cx="50" cy="50" r="7"/><circle class="gn-on" cx="50" cy="50" r="7"/>'
  }</svg>`;
}
// le décor de la fenêtre : ciel étoilé, neige qui tombe, collines enneigées avec des maisons éclairées
function gDecor() {
  let fl = '';
  for (let j = 0; j < 34; j++)
    fl += `<i style="left:${(j * 37) % 100}%;--t:${8 + (j % 7) * 1.6}s;--d:-${(j * 1.9) % 12}s;--s:${2 + (j % 4)}px;--o:${0.35 + (j % 5) * 0.12}"></i>`;
  return `<div class="gl-ciel" aria-hidden="true"></div><div class="gl-neige" aria-hidden="true">${fl}</div><svg class="gl-coll" viewBox="0 0 400 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 55 Q60 30 130 48 T260 40 T400 46 V90 H0Z" fill="#1b2846"/><path d="M0 70 Q90 50 180 64 T400 60 V90 H0Z" fill="#dfe8f5"/><g fill="#0f1830"><path d="M52 62 h22 v-12 l-11 -9 l-11 9z"/><path d="M300 57 h26 v-14 l-13 -10 l-13 10z"/></g><g fill="#ffd36a"><rect x="58" y="53" width="4" height="4"/><rect x="66" y="53" width="4" height="4"/><rect x="308" y="47" width="4" height="5"/><rect x="317" y="47" width="4" height="5"/></g></svg>`;
}
function guirMenu(test) {
  if (test) GTEST = GTEST || { niv: {} };
  if (!S.guirl && !GTEST) return;
  GJ = null;
  const fait = gNiv(),
    nb = Object.keys(fait).length;
  guirCadre(
    `<p class="gl-int">Tourne les morceaux de câble pour brancher toutes les ampoules sur la prise. Pour le plaisir, à ton rythme ✨</p><div class="gl-prog"><i style="width:${(nb / GUIRN.length) * 100}%"></i><span>${nb} / ${GUIRN.length} guirlandes allumées</span></div><div class="gl-niv">${GUIRN.map(
      ([N, t, c], n) =>
        `<button style="--gc:${c}" class="${fait[n + 1] ? 'ok' : ''}" onclick="guirJoue(${n})">${gApercu(n, !!fait[n + 1])}<span class="gl-nt"><b>${n + 1}</b><small>${esc(t)}</small></span><i>${fait[n + 1] ? '✨ Allumée' : N + ' × ' + N}</i></button>`
    ).join('')}</div>`
  );
}
// petit aperçu du niveau dans le menu : la guirlande allumée si le niveau est réussi ; sinon seulement la prise et
// les ampoules éteintes (le tracé donnerait la solution)
function gApercu(n, on) {
  const F = guirFab(n),
    N = F.N,
    t = 100 / N;
  let d = '',
    b = '';
  F.sol.forEach((m, c) => {
    const x = (c % N) * t + t / 2,
      y = Math.floor(c / N) * t + t / 2;
    if (on && m & 2) d += `M${x} ${y}h${t}`;
    if (on && m & 4) d += `M${x} ${y}v${t}`;
    if (gBits(m) == 1 && c != F.src) b += `<circle cx="${x}" cy="${y}" r="${t / 4.5}" fill="${on ? GCOL[c % GCOL.length][0] : '#ffffff26'}"/>`;
    if (c == F.src) b += `<rect x="${x - t / 4}" y="${y - t / 4}" width="${t / 2}" height="${t / 2}" rx="${t / 10}" fill="#f2ebdd"/>`;
  });
  return `<svg class="gl-ap" viewBox="-4 -4 108 108"><path d="${d}" fill="none" stroke="#ffd66b" stroke-width="${t / 9}" stroke-linecap="round"/>${b}</svg>`;
}
// la fenêtre plein écran (une seule)
function guirCadre(h, sous) {
  let o = document.getElementById('guir');
  if (!o) {
    o = document.createElement('div');
    o.id = 'guir';
    o.innerHTML = gDecor() + gDefs() + '<div class="gl-in"></div>';
    document.body.appendChild(o);
  }
  o.querySelector('.gl-in').innerHTML = `<div class="gl-hd"><div class="gl-tt"><b>Les guirlandes de Noël</b>${sous ? `<small>${sous}</small>` : ''}${GTEST ? '<small class="gl-test">🧪 Mode test · rien n’est enregistré</small>' : ''}</div><button class="gl-x" onclick="${sous ? 'guirMenu()' : 'guirFerme()'}" aria-label="${sous ? 'Les niveaux' : 'Fermer'}">${sous ? '☰' : '✕'}</button></div><div class="gl-bd">${h}</div>`;
}
function guirFerme() {
  const o = document.getElementById('guir');
  if (o) o.remove();
  GJ = null;
  GTEST = null;
  try {
    render();
  } catch (_) {}
}
function guirJoue(n) {
  const F = guirFab(n);
  GJ = { ...F, n, rc: F.rot.slice(), fini: 0 };
  const [N, t, c] = GUIRN[n];
  guirCadre(
    `<div class="gl-jeu" style="--gc:${c}"><div class="gl-cpt"><span class="gl-cpt-b"><i id="glbar"></i></span><span id="glcpt"></span></div><div class="gl-cadre"><div class="gl-g" id="glg" style="--n:${N}">${GJ.sol
      .map(
        (_, i) =>
          `<div class="gl-c" data-i="${i}" onclick="guirTourne(${i})"><div class="gl-r" style="transform:rotate(${GJ.rc[i] * 90}deg)">${gPiece(i)}</div></div>`
      )
      .join('')}</div></div><div class="gl-pied" id="glpied"><small class="gl-aide">Touche un morceau pour le tourner</small></div></div>`,
    `${n + 1}. ${esc(t)}`
  );
  guirMaj();
}
function guirTourne(i) {
  if (!GJ || GJ.fini) return;
  GJ.rc[i]++;
  const e = document.querySelector(`#glg .gl-c[data-i="${i}"]`);
  if (e) {
    e.firstChild.style.transform = `rotate(${GJ.rc[i] * 90}deg)`;
    e.classList.remove('tap');
    void e.offsetWidth;
    e.classList.add('tap');
  }
  try {
    SFX('tap');
  } catch (_) {}
  guirMaj();
}
// distance de chaque case à la prise (pour la vague de lumière de la victoire)
function gDist() {
  const N = GJ.N,
    D = { [GJ.src]: 0 },
    f = [GJ.src];
  while (f.length) {
    const c = f.shift(),
      m = gMasque(c);
    [
      [1, -N],
      [2, 1],
      [4, N],
      [8, -1]
    ].forEach(([b, o]) => {
      const t = c + o;
      if (m & b && D[t] == null && t >= 0 && t < N * N) (D[t] = D[c] + 1), f.push(t);
    });
  }
  return D;
}
function guirMaj() {
  const on = gCourant(),
    nb = GJ.sol.filter((m, i) => gBits(m) == 1 && i != GJ.src).length,
    amp = GJ.sol.reduce((a, m, i) => a + (gBits(m) == 1 && i != GJ.src && on.has(i) ? 1 : 0), 0);
  document.querySelectorAll('#glg .gl-c').forEach(e => e.classList.toggle('on', on.has(+e.dataset.i)));
  const k = document.getElementById('glcpt'),
    br = document.getElementById('glbar');
  if (k) k.textContent = `${amp} / ${nb} ampoules`;
  if (br) br.style.width = (amp / nb) * 100 + '%';
  if (!gFini(on)) return;
  GJ.fini = 1;
  const n = GJ.n,
    D = gDist();
  const NV = gNiv(),
    deja = NV[n + 1];
  NV[n + 1] = 1;
  if (!GTEST) (S.guirl.niv = NV), save();
  if (!deja && !GTEST) slog('✨', `Guirlandes de Noël : niveau ${n + 1} réussi (${Object.keys(NV).length}/12)`);
  // la vague : chaque case s'illumine à son tour, en partant de la prise, puis la guirlande scintille
  document.querySelectorAll('#glg .gl-c').forEach(e => e.style.setProperty('--d', (D[+e.dataset.i] || 0) * 70 + 'ms'));
  setTimeout(() => {
    const g = document.getElementById('glg');
    if (g) g.classList.add('fini');
    try {
      SFX('win');
    } catch (_) {}
    const p = document.getElementById('glpied');
    if (p)
      p.innerHTML = `<p class="gl-bravo">${n == GUIRN.length - 1 ? 'Tout Lyon brille grâce à toi ✨<br><small>Joyeux Noël 🎄</small>' : 'Tout brille ✨'}</p><div class="gl-bts">${
        n < GUIRN.length - 1 ? `<button onclick="guirJoue(${n + 1})">Guirlande suivante →</button>` : ''
      }<button class="alt sm" onclick="guirMenu()">☰ Les niveaux</button></div>`;
  }, 250);
}
