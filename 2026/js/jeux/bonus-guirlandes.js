/* ✨ Les guirlandes de Noël : le mini-jeu légendaire de la roue améliorée (js/roue-casino.js, case 'legende').
   Débloqué dans S.guirl = { ok: heure, niv: { numéro: 1 } }. Pour le plaisir : aucune étoile.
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
const GCOL = ['#ff4f6b', '#ffd24a', '#5cd68a', '#6ab8ff', '#ff9ec4', '#b48cff', '#ff9a3a'];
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
let GJ = null; // la partie en cours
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
// le dessin d'une pièce (dans sa position de solution : c'est la case entière qui tourne)
function gPiece(i) {
  const m = GJ.sol[i],
    feuille = gBits(m) == 1 && i != GJ.src,
    bras = { 1: 'M50 50V0', 2: 'M50 50H100', 4: 'M50 50V100', 8: 'M50 50H0' },
    d = Object.keys(bras)
      .filter(b => m & b)
      .map(b => bras[b])
      .join(''),
    c = GCOL[i % GCOL.length];
  return `<svg viewBox="0 0 100 100"><path class="gl-h" d="${d}"/><path class="gl-f" d="${d}"/>${
    i == GJ.src
      ? '<rect x="30" y="30" width="40" height="40" rx="9" class="gl-pr"/><circle cx="43" cy="50" r="4" fill="#2b2b2b"/><circle cx="57" cy="50" r="4" fill="#2b2b2b"/>'
      : feuille
        ? `<g transform="rotate(${{ 1: 0, 2: 90, 4: 180, 8: 270 }[m]} 50 50)"><circle class="gl-halo" cx="50" cy="54" r="30" fill="${c}"/><path d="M42 30 h16 v10 h-16z" fill="#8a8f96"/><path class="gl-amp" d="M50 40 C68 42 70 64 50 76 C30 64 32 42 50 40Z" fill="${c}"/></g>`
        : gBits(m) > 1
          ? '<circle cx="50" cy="50" r="6" class="gl-n"/>'
          : ''
  }</svg>`;
}
function guirMenu() {
  if (!S.guirl) return;
  GJ = null;
  const fait = S.guirl.niv || {};
  guirCadre(
    `<p class="gl-int">Tourne les morceaux de câble pour relier toutes les ampoules à la prise 🔌. Pour le plaisir, à ton rythme.</p><div class="gl-niv">${GUIRN.map(
      ([N, t, c], n) =>
        `<button style="--gc:${c}" class="${fait[n + 1] ? 'ok' : ''}" onclick="guirJoue(${n})"><b>${n + 1}</b><small>${esc(t)}</small><i>${fait[n + 1] ? '✨' : N + '×' + N}</i></button>`
    ).join('')}</div>`
  );
}
// la fenêtre plein écran (une seule)
function guirCadre(h, sous) {
  let o = document.getElementById('guir');
  if (!o) {
    o = document.createElement('div');
    o.id = 'guir';
    document.body.appendChild(o);
  }
  o.innerHTML = `<div class="gl-hd"><b>✨ Les guirlandes de Noël</b>${sous ? `<small>${sous}</small>` : ''}<button class="gl-x" onclick="guirFerme()" aria-label="Fermer">✕</button></div><div class="gl-bd">${h}</div>`;
}
function guirFerme() {
  const o = document.getElementById('guir');
  if (o) o.remove();
  GJ = null;
  try {
    render();
  } catch (_) {}
}
function guirJoue(n) {
  const F = guirFab(n);
  GJ = { ...F, n, rc: F.rot.slice(), fini: 0 };
  const [N, t, c] = GUIRN[n];
  guirCadre(
    `<div class="gl-jeu" style="--gc:${c}"><div class="gl-cpt" id="glcpt"></div><div class="gl-g" id="glg" style="--n:${N}">${GJ.sol
      .map((_, i) => `<div class="gl-c" data-i="${i}" onclick="guirTourne(${i})" style="transform:rotate(${GJ.rc[i] * 90}deg)">${gPiece(i)}</div>`)
      .join('')}</div><div class="gl-pied" id="glpied"><button class="alt sm" onclick="guirMenu()">☰ Les niveaux</button></div></div>`,
    `Niveau ${n + 1} · ${esc(t)}`
  );
  guirMaj();
}
function guirTourne(i) {
  if (!GJ || GJ.fini) return;
  GJ.rc[i]++;
  const e = document.querySelector(`#glg .gl-c[data-i="${i}"]`);
  if (e) e.style.transform = `rotate(${GJ.rc[i] * 90}deg)`;
  try {
    SFX('tap');
  } catch (_) {}
  guirMaj();
}
function guirMaj() {
  const on = gCourant(),
    nb = GJ.sol.filter((m, i) => gBits(m) == 1 && i != GJ.src),
    amp = GJ.sol.reduce((a, m, i) => a + (gBits(m) == 1 && i != GJ.src && on.has(i) ? 1 : 0), 0);
  document.querySelectorAll('#glg .gl-c').forEach(e => e.classList.toggle('on', on.has(+e.dataset.i)));
  const k = document.getElementById('glcpt');
  if (k) k.textContent = `💡 ${amp} / ${nb.length} ampoules allumées`;
  if (!gFini(on)) return;
  GJ.fini = 1;
  const n = GJ.n;
  S.guirl.niv = S.guirl.niv || {};
  const deja = S.guirl.niv[n + 1];
  S.guirl.niv[n + 1] = 1;
  save();
  if (!deja) slog('✨', `Guirlandes de Noël : niveau ${n + 1} réussi (${Object.keys(S.guirl.niv).length}/12)`);
  setTimeout(() => {
    const g = document.getElementById('glg');
    if (g) g.classList.add('fini');
    try {
      SFX('win');
      confetti();
    } catch (_) {}
    const p = document.getElementById('glpied');
    if (p)
      p.innerHTML = `<p class="gl-bravo">${n == GUIRN.length - 1 ? 'Tout Lyon brille grâce à toi ✨ Joyeux Noël !' : 'Tout brille ✨'}</p>${
        n < GUIRN.length - 1 ? `<button onclick="guirJoue(${n + 1})">Niveau suivant →</button>` : ''
      }<button class="alt sm" onclick="guirMenu()">☰ Les niveaux</button>`;
  }, 350);
}
