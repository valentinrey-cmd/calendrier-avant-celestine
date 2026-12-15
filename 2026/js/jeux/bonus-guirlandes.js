/* ✨ Les guirlandes de Noël : le mini-jeu légendaire de la roue améliorée (js/roue-casino.js, case 'legende').
   Débloqué dans S.guirl = { ok: heure, niv: { numéro: 1 } }. Pour le plaisir : aucune étoile.
   Menu triche (js/admin.js) : guirMenu(1) ouvre le jeu en test (GTEST : rien n'est enregistré ni envoyé au suivi).
   Thème « le sapin à décorer » : chaque niveau est un sapin (GUIRN : [largeur, rangées, nom, teinte]). Les cases suivent
   la forme du sapin (gMasque : rangées de plus en plus larges vers le bas), la prise est au pied du sapin.
   On touche un morceau de câble pour le tourner d'un quart de tour ; le courant part de la prise et une couleur
   arc-en-ciel défile dans les câbles branchés (gTeinte), jusqu'aux ampoules. Quand tout est allumé : vague de lumière,
   l'étoile du sommet s'allume et rayonne, paillettes.
   Tout le sapin est dessiné dans un seul canvas, image par image (gDessin()) : le fond (sapin, aiguilles, neige, tronc,
   tapis, cadeaux) est préparé une fois par niveau (gFond()), les ampoules, leurs halos et la prise sont de petites images
   préparées une fois (gSprites()). Une case = des bits de connexion (1 haut, 2 droite, 4 bas, 8 gauche).
   Musique : la place b32 du fichier mystère, sinon « Last Nite » retrouvée par son nom (GUIRMUS, gMusKey), sinon une autre chanson, jouée par YTM.boss() si
   elle est sur l'appareil ; rien n'est ajouté au site.
   12 niveaux fixes : chacun est un arbre de câbles tiré avec une graine fixe (guirFab), puis chaque pièce est tournée au
   hasard. */
const GUIRN = [
  [5, 4, 'Le petit sapin du bureau', '#24304a'],
  [5, 5, 'Le sapin de la fenêtre', '#2a2440'],
  [5, 6, 'Le sapin de la pharmacie', '#1f3a40'],
  [7, 5, 'Le sapin du salon', '#3a2430'],
  [7, 6, 'Le sapin du commissariat', '#22304a'],
  [7, 7, 'Le sapin de la fac', '#2c2a44'],
  [7, 8, 'Le sapin de mamie', '#3a2a26'],
  [9, 7, 'Le sapin du marché de Noël', '#2a2a40'],
  [9, 8, 'Le sapin de la place Bellecour', '#1e2c44'],
  [9, 9, 'Le sapin de Fourvière', '#2a2044'],
  [9, 10, 'Le grand sapin des Terreaux', '#302438'],
  [9, 11, 'Notre sapin', '#3a2030']
];
// la chanson jouée pendant le jeu : « Last Nite », cherchée par son nom dans le fichier mystère (gMusKey)
const GUIRMUS = /last ?nite|last ?night/;
// couleurs des ampoules : [verre allumé, cœur clair, verre éteint]
const GCOL = [
  ['#ff3048', '#ffd0d6', '#5a1822'],
  ['#ffb81c', '#fff4c8', '#5a4214'],
  ['#2fd27a', '#d8ffe8', '#14452a'],
  ['#3a9cff', '#d6ecff', '#162e52'],
  ['#ff6ab8', '#ffe0f0', '#521a3c'],
  ['#a46cff', '#ece0ff', '#2e1c52'],
  ['#ff7a1c', '#ffe2c8', '#522610']
];
const gRot = m => ((m << 1) | (m >> 3)) & 15; // un quart de tour dans le sens des aiguilles
const gBits = m => [1, 2, 4, 8].filter(b => m & b).length;
const GDIR = [
  [1, 0, -1, 4],
  [2, 1, 0, 8],
  [4, 0, 1, 1],
  [8, -1, 0, 2]
];
// la forme du sapin : largeur de chaque rangée (impaire, centrée), de 1 en haut à M en bas
function gMasque(M, R) {
  const ok = new Array(M * R).fill(false);
  for (let r = 0; r < R; r++) {
    const w = Math.min(M, 1 + 2 * Math.round((r * (M - 1)) / 2 / Math.max(1, R - 1))),
      c0 = (M - w) / 2;
    for (let c = c0; c < c0 + w; c++) ok[r * M + c] = true;
  }
  return ok;
}
// fabrique le niveau n : la forme, la solution (bits de chaque case), la prise (en bas au milieu), les tours de départ
function guirFab(n) {
  const [M, R] = GUIRN[n],
    ok = gMasque(M, R);
  let g = 1234567 + n * 7919;
  const rnd = () => (g = (g * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const sol = new Array(M * R).fill(0),
    src = (R - 1) * M + (M - 1) / 2,
    vu = new Set([src]),
    nb = ok.filter(Boolean).length;
  // arbre couvrant tiré au hasard, en évitant les croisements à 4 branches (moins jolis, et ils ne tournent pas)
  while (vu.size < nb) {
    const F = [];
    for (const c of vu)
      for (const [b, dx, dy, ob] of GDIR) {
        const x = (c % M) + dx,
          y = Math.floor(c / M) + dy,
          t = y * M + x;
        if (x >= 0 && y >= 0 && x < M && y < R && ok[t] && !vu.has(t)) F.push([c, t, b, ob]);
      }
    const L = F.filter(([c]) => gBits(sol[c]) < 3),
      P = L.length ? L : F,
      [c, t, b, ob] = P[Math.floor(rnd() * P.length)];
    sol[c] |= b;
    sol[t] |= ob;
    vu.add(t);
  }
  // tours de départ : chaque pièce tournée au hasard, sans jamais commencer déjà résolu
  const rot = sol.map(() => Math.floor(rnd() * 4));
  if (rot.every((r, i) => !ok[i] || r % 4 == 0)) rot[src] = 1;
  return { M, R, ok, sol, src, rot };
}
let GJ = null, // la partie en cours
  GTEST = null, // le mode test du menu triche : ses niveaux réussis, gardés seulement le temps du test
  GMUS = 0; // la musique du jeu est lancée
const gNiv = () => (GTEST ? GTEST.niv : (S.guirl && S.guirl.niv) || {});
// l'avancement de chaque sapin (les tours de chaque morceau), gardé pour le retrouver tel quel en revenant
function gTours() {
  if (GTEST) return (GTEST.rc = GTEST.rc || {});
  return (S.guirl.rc = S.guirl.rc || {});
}
// les tours d'un sapin : réussi = la solution ; commencé = là où elle s'était arrêtée ; sinon le départ
function gToursDe(n, F) {
  if (gNiv()[n + 1]) return F.sol.map(() => 0);
  const t = gTours()[n];
  return t && t.length == F.rot.length ? t.slice() : F.rot.slice();
}
const gMasq = i => {
  let m = GJ.sol[i];
  for (let k = 0; k < GJ.rc[i] % 4; k++) m = gRot(m);
  return m;
};
const gFeuille = i => gBits(GJ.sol[i]) == 1 && i != GJ.src;
// les cases traversées par le courant depuis la prise, avec leur distance (pour la couleur qui défile)
function gCourant() {
  const { M, R, ok } = GJ,
    D = new Map([[GJ.src, 0]]),
    f = [GJ.src];
  while (f.length) {
    const c = f.shift(),
      m = gMasq(c);
    GDIR.forEach(([b, dx, dy, ob]) => {
      const x = (c % M) + dx,
        y = Math.floor(c / M) + dy,
        t = y * M + x;
      if (m & b && x >= 0 && y >= 0 && x < M && y < R && ok[t] && !D.has(t) && gMasq(t) & ob) D.set(t, D.get(c) + 1), f.push(t);
    });
  }
  return D;
}
// gagné : tout est allumé et aucun câble ne pend dans le vide
function gFini(D) {
  const { M, R, ok } = GJ;
  if (D.size < ok.filter(Boolean).length) return false;
  for (let c = 0; c < M * R; c++) {
    if (!ok[c]) continue;
    const m = gMasq(c);
    for (const [b, dx, dy, ob] of GDIR) {
      if (!(m & b)) continue;
      const x = (c % M) + dx,
        y = Math.floor(c / M) + dy,
        t = y * M + x;
      if (x < 0 || y < 0 || x >= M || y >= R || !ok[t] || !(gMasq(t) & ob)) return false;
    }
  }
  return true;
}

/* ---------- les petites images préparées une fois : ampoules (éteinte, allumée, halo) et prise ---------- */
let GSPR = null;
function gSprites() {
  if (GSPR) return GSPR;
  const mk = (w, h, f) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    f(c.getContext('2d'));
    return c;
  };
  const rr = (g, x, y, w, h, r) => {
    g.beginPath();
    if (g.roundRect) g.roundRect(x, y, w, h, r);
    else g.rect(x, y, w, h);
  };
  // une ampoule de Noël (culot en haut, verre en goutte), 120 × 160
  const verre = g => {
    g.beginPath();
    g.moveTo(60, 52);
    g.bezierCurveTo(96, 56, 104, 100, 86, 126);
    g.bezierCurveTo(78, 138, 68, 150, 60, 156);
    g.bezierCurveTo(52, 150, 42, 138, 34, 126);
    g.bezierCurveTo(16, 100, 24, 56, 60, 52);
    g.closePath();
  };
  const culot = g => {
    const m = g.createLinearGradient(40, 0, 80, 0);
    m.addColorStop(0, '#5e646e');
    m.addColorStop(0.35, '#f2f4f8');
    m.addColorStop(0.6, '#a4acb8');
    m.addColorStop(1, '#454b55');
    g.fillStyle = m;
    rr(g, 42, 18, 36, 38, 6);
    g.fill();
    g.strokeStyle = 'rgba(40,44,52,.55)';
    g.lineWidth = 3;
    [28, 37, 46].forEach(y => (g.beginPath(), g.moveTo(42, y), g.lineTo(78, y), g.stroke()));
  };
  const reflet = (g, a) => {
    g.strokeStyle = `rgba(255,255,255,${a})`;
    g.lineWidth = 7;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(46, 74);
    g.quadraticCurveTo(38, 96, 44, 116);
    g.stroke();
    g.fillStyle = `rgba(255,255,255,${a * 0.8})`;
    g.beginPath();
    g.arc(72, 70, 5, 0, 7);
    g.fill();
  };
  GSPR = {
    off: GCOL.map(([c, , o]) =>
      mk(120, 160, g => {
        verre(g);
        const d = g.createRadialGradient(50, 84, 4, 60, 100, 64);
        d.addColorStop(0, c + 'aa');
        d.addColorStop(0.5, o);
        d.addColorStop(1, '#07080f');
        g.fillStyle = d;
        g.fill();
        reflet(g, 0.35);
        culot(g);
      })
    ),
    on: GCOL.map(([c, l]) =>
      mk(120, 160, g => {
        verre(g);
        const d = g.createRadialGradient(54, 92, 2, 60, 100, 62);
        d.addColorStop(0, '#fff');
        d.addColorStop(0.28, l);
        d.addColorStop(0.7, c);
        d.addColorStop(1, c);
        g.fillStyle = d;
        g.fill();
        reflet(g, 0.75);
        culot(g);
      })
    ),
    halo: GCOL.map(([c]) =>
      mk(200, 200, g => {
        const d = g.createRadialGradient(100, 100, 0, 100, 100, 100);
        d.addColorStop(0, c + 'cc');
        d.addColorStop(0.3, c + '55');
        d.addColorStop(1, c + '00');
        g.fillStyle = d;
        g.fillRect(0, 0, 200, 200);
      })
    ),
    // la prise murale, crème, avec son voyant vert
    prise: mk(120, 120, g => {
      const d = g.createLinearGradient(0, 14, 0, 106);
      d.addColorStop(0, '#fffdf6');
      d.addColorStop(1, '#d8cdb8');
      g.fillStyle = 'rgba(0,0,0,.35)';
      rr(g, 18, 20, 88, 88, 20);
      g.fill();
      g.fillStyle = d;
      rr(g, 14, 14, 88, 88, 20);
      g.fill();
      g.strokeStyle = '#b9ad96';
      g.lineWidth = 3;
      g.stroke();
      g.beginPath();
      g.arc(58, 58, 30, 0, 7);
      g.strokeStyle = '#cfc4ae';
      g.stroke();
      g.fillStyle = '#3a332a';
      [44, 72].forEach(x => (g.beginPath(), g.arc(x, 58, 6, 0, 7), g.fill()));
      g.fillStyle = '#4ee08a';
      g.beginPath();
      g.arc(58, 84, 4, 0, 7);
      g.fill();
    })
  };
  return GSPR;
}

/* ---------- la taille et le fond du niveau, préparé une fois : sapin, aiguilles, neige, tronc, tapis, cadeaux ---------- */
function gGeo() {
  const cv = document.getElementById('glcv');
  if (!cv) return null;
  const { M, R } = GJ,
    W = Math.min(innerWidth * 0.94, 560),
    H = Math.max(260, Math.min(innerHeight - 220, 780)),
    s = Math.floor(Math.min(W / (M + 0.6), H / (R + 2.9))),
    w = s * (M + 0.6),
    h = s * (R + 2.9);
  return { cv, s, w, h, x0: 0.3 * s, y0: 1.25 * s };
}
const gCentre = (G, i) => [G.x0 + ((i % GJ.M) + 0.5) * G.s, G.y0 + (Math.floor(i / GJ.M) + 0.5) * G.s];
function gFond(G, dpr) {
  const { M, R, ok } = GJ,
    { s, w, h, y0 } = G,
    c = document.createElement('canvas');
  c.width = Math.round(w * dpr);
  c.height = Math.round(h * dpr);
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  let gr = 98765 + GJ.n * 131;
  const rnd = () => (gr = (gr * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const cx = w / 2,
    bas = y0 + R * s;
  // un étage du sapin : un triangle par rangée, un peu plus large que ses cases, bas en festons
  const etage = (r, coul) => {
    let n = 0;
    for (let c = 0; c < M; c++) if (ok[r * M + c]) n++;
    const yh = y0 + r * s - s * (r ? 0.55 : 0.75),
      yb = y0 + (r + 1) * s + s * 0.12,
      lb = (n / 2 + 0.42) * s;
    g.beginPath();
    g.moveTo(cx, yh);
    g.quadraticCurveTo(cx + lb * 0.35, yh + (yb - yh) * 0.5, cx + lb, yb);
    const k = Math.max(3, n + 1);
    for (let j = k - 1; j >= 0; j--) {
      const x = cx - lb + (2 * lb * j) / k;
      g.quadraticCurveTo(x + lb / k, yb + s * 0.16, x, yb);
    }
    g.quadraticCurveTo(cx - lb * 0.35, yh + (yb - yh) * 0.5, cx, yh);
    g.closePath();
    g.fillStyle = coul;
    g.fill();
    return [yh, yb, lb];
  };
  // le tapis, le tronc, les cadeaux
  const tapis = g.createRadialGradient(cx, bas + s * 0.85, 4, cx, bas + s * 0.85, w * 0.5);
  tapis.addColorStop(0, '#a3283c');
  tapis.addColorStop(1, '#5a1220');
  g.fillStyle = tapis;
  g.beginPath();
  g.ellipse(cx, bas + s * 0.95, Math.min(w * 0.47, s * (M * 0.58)), s * 0.34, 0, 0, 7);
  g.fill();
  g.fillStyle = '#5a3a22';
  g.fillRect(cx - s * 0.3, bas - s * 0.2, s * 0.6, s * 1.05);
  g.fillStyle = '#3e2716';
  g.fillRect(cx - s * 0.3, bas - s * 0.2, s * 0.13, s * 1.05);
  [
    [-2.3, 0.85, '#2f7a4a', '#ffd24a'],
    [-1.35, 0.62, '#c8283c', '#fff2c4'],
    [1.25, 0.75, '#3a6ac8', '#ffd24a'],
    [2.2, 0.55, '#ffd24a', '#c8283c']
  ].forEach(([dx, t, c1, c2]) => {
    const bw = s * t,
      bx = cx + dx * s * 0.62 - bw / 2,
      by = bas + s * 1.05 - bw * 0.85;
    g.fillStyle = 'rgba(0,0,0,.28)';
    g.fillRect(bx + 3, by + 3, bw, bw * 0.85);
    g.fillStyle = c1;
    g.fillRect(bx, by, bw, bw * 0.85);
    g.fillStyle = 'rgba(255,255,255,.14)';
    g.fillRect(bx, by, bw * 0.3, bw * 0.85);
    g.fillStyle = c2;
    g.fillRect(bx + bw * 0.42, by, bw * 0.16, bw * 0.85);
    g.fillRect(bx, by + bw * 0.3, bw, bw * 0.14);
    g.beginPath();
    g.ellipse(bx + bw * 0.38, by - 3, bw * 0.16, bw * 0.1, -0.5, 0, 7);
    g.ellipse(bx + bw * 0.62, by - 3, bw * 0.16, bw * 0.1, 0.5, 0, 7);
    g.fill();
  });
  // le sapin : ombre puis étages, du bas vers le haut, avec un dégradé de vert, des aiguilles et de la neige
  const vert = g.createLinearGradient(0, y0 - s, 0, bas);
  vert.addColorStop(0, '#3a9a5e');
  vert.addColorStop(1, '#135a30');
  for (let r = R - 1; r >= 0; r--) {
    g.save();
    g.translate(0, s * 0.08);
    etage(r, 'rgba(0,0,0,.3)');
    g.restore();
    const [yh, yb, lb] = etage(r, vert);
    for (let k = 0; k < 60 + M * 20; k++) {
      const t = rnd(),
        y = yh + (yb - yh) * Math.sqrt(t),
        half = lb * Math.sqrt(t) * 0.95,
        x = cx + (rnd() * 2 - 1) * half,
        a = Math.PI / 2 + (x < cx ? 0.6 : -0.6) + (rnd() - 0.5) * 0.6,
        l = s * (0.08 + rnd() * 0.1);
      g.strokeStyle = rnd() < 0.5 ? 'rgba(140,225,160,.26)' : 'rgba(4,40,20,.42)';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke();
    }
    g.fillStyle = 'rgba(240,248,255,.88)';
    for (let k = 0; k < 4 + r; k++) {
      const x = cx + (rnd() * 2 - 1) * lb * 0.85;
      g.beginPath();
      g.ellipse(x, yb - s * 0.02, s * (0.06 + rnd() * 0.06), s * 0.035, 0, 0, 7);
      g.fill();
    }
  }
  // une petite marque sous chaque case : on voit où sont les morceaux à tourner
  for (let i = 0; i < M * R; i++) {
    if (!ok[i]) continue;
    const [x, y] = gCentre(G, i);
    g.fillStyle = 'rgba(0,30,14,.3)';
    g.beginPath();
    g.arc(x, y, s * 0.4, 0, 7);
    g.fill();
  }
  return c;
}

/* ---------- le dessin, image par image ---------- */
const gTeinte = (d, t) => (((d * 38 - t * 0.09) % 360) + 360) % 360; // la couleur qui défile depuis la prise
const GANG = { 1: -Math.PI / 2, 2: 0, 4: Math.PI / 2, 8: Math.PI };
function gDessin(now) {
  const { G, M, R, ok, sol, src, D } = GJ,
    { s, w, h } = G,
    dpr = GJ.dpr,
    g = G.cv.getContext('2d'),
    SP = gSprites(),
    fin = GJ.fini ? (now - GJ.fini) / 1000 : -1;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  g.drawImage(GJ.fond, 0, 0, w, h);
  // 1. les câbles (sous les ampoules)
  for (let i = 0; i < M * R; i++) {
    if (!ok[i]) continue;
    // la rotation affichée rejoint la vraie, avec un petit rebond
    const cible = GJ.rc[i] * 90;
    GJ.v[i] = (GJ.v[i] + (cible - GJ.a[i]) * 0.09) * 0.74;
    GJ.a[i] += GJ.v[i];
    if (Math.abs(cible - GJ.a[i]) < 0.3 && Math.abs(GJ.v[i]) < 0.3) (GJ.a[i] = cible), (GJ.v[i] = 0);
    const [x, y] = gCentre(G, i),
      allume = D.has(i),
      d = D.get(i) || 0,
      feu = gFeuille(i),
      bras = [1, 2, 4, 8].filter(b => sol[i] & b),
      L = s * 0.52,
      L0 = feu ? s * 0.3 : 0;
    g.save();
    g.translate(x, y);
    g.rotate((GJ.a[i] * Math.PI) / 180);
    g.lineCap = 'butt';
    bras.forEach(b => {
      const ax = Math.cos(GANG[b]),
        ay = Math.sin(GANG[b]),
        trait = () => (g.beginPath(), g.moveTo(ax * L0, ay * L0), g.lineTo(ax * L, ay * L), g.stroke());
      // le fil : vert sombre torsadé quand il est éteint
      g.strokeStyle = '#0d2a18';
      g.lineWidth = s * 0.16;
      trait();
      if (!allume) {
        g.strokeStyle = '#2c6a42';
        g.lineWidth = s * 0.06;
        g.setLineDash([s * 0.07, s * 0.09]);
        trait();
        g.setLineDash([]);
        return;
      }
      // allumé : la couleur qui défile, du centre de la case (distance d) vers le bord (d + ½)
      const gr = g.createLinearGradient(ax * L0, ay * L0, ax * L, ay * L);
      gr.addColorStop(0, `hsl(${gTeinte(d + (L0 / L) * 0.5, now)},95%,62%)`);
      gr.addColorStop(1, `hsl(${gTeinte(d + 0.5, now)},95%,62%)`);
      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = 0.2;
      g.strokeStyle = gr;
      g.lineWidth = s * 0.34;
      g.lineCap = 'round';
      trait();
      g.lineCap = 'butt';
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
      g.lineWidth = s * 0.12;
      trait();
      g.strokeStyle = 'rgba(255,255,255,.55)';
      g.lineWidth = s * 0.035;
      trait();
    });
    // le nœud au centre d'une pièce à plusieurs branches
    if (!feu && i != src) {
      g.fillStyle = allume ? `hsl(${gTeinte(d, now)},95%,72%)` : '#0d2a18';
      g.beginPath();
      g.arc(0, 0, s * (bras.length > 1 ? 0.1 : 0.07), 0, 7);
      g.fill();
      if (!allume) (g.strokeStyle = '#2c6a42'), (g.lineWidth = 2), g.stroke();
    }
    g.restore();
  }
  // 2. les ampoules (au bout des branches) et la prise
  for (let i = 0; i < M * R; i++) {
    if (!ok[i]) continue;
    const [x, y] = gCentre(G, i);
    if (i == src) {
      const p = s * 0.8;
      g.drawImage(SP.prise, x - p / 2, y - p / 2, p, p);
      continue;
    }
    if (!gFeuille(i)) continue;
    const k = i % GCOL.length,
      allume = D.has(i),
      b = [1, 2, 4, 8].find(v => sol[i] & v),
      rot = ({ 1: 0, 2: 90, 4: 180, 8: 270 }[b] + GJ.a[i]) * (Math.PI / 180);
    // à la victoire : chaque ampoule saute à son tour (vague depuis la prise), puis scintille
    let z = 1,
      hz = 1;
    if (fin >= 0) {
      const u = fin - (D.get(i) || 0) * 0.07;
      z = u > 0 && u < 0.5 ? 1 + 0.28 * Math.sin((u / 0.5) * Math.PI) : 1;
      hz = 0.75 + 0.35 * Math.sin(now / 240 + i * 1.7);
    }
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    if (allume) {
      const hs = s * 1.5 * z;
      g.globalCompositeOperation = 'lighter';
      g.globalAlpha = Math.min(1, 0.85 * hz);
      g.drawImage(SP.halo[k], -hs / 2, s * 0.1 - hs / 2, hs, hs);
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'source-over';
    }
    const bw = s * 0.56 * z,
      bh = bw * (160 / 120);
    g.drawImage((allume ? SP.on : SP.off)[k], -bw / 2, -s * 0.36 * z, bw, bh);
    g.restore();
  }
  // 3. l'étoile du sommet : éteinte, puis allumée et rayonnante à la victoire
  {
    const sx = w / 2,
      sy = G.y0 - s * 0.78,
      r = s * 0.44,
      fe = fin >= 0 ? Math.min(1, Math.max(0, fin - GJ.dmax * 0.07 - 0.2) / 0.5) : 0;
    if (fe > 0) {
      g.save();
      g.translate(sx, sy);
      g.rotate(now / 2400);
      g.globalCompositeOperation = 'lighter';
      for (let k = 0; k < 12; k++) {
        g.rotate(Math.PI / 6);
        const gr = g.createLinearGradient(0, 0, 0, -s * 1.6);
        gr.addColorStop(0, `rgba(255,220,120,${0.45 * fe})`);
        gr.addColorStop(1, 'rgba(255,220,120,0)');
        g.fillStyle = gr;
        g.beginPath();
        g.moveTo(-s * 0.06, 0);
        g.lineTo(0, -s * (k % 2 ? 1.1 : 1.6));
        g.lineTo(s * 0.06, 0);
        g.fill();
      }
      g.restore();
    }
    g.save();
    g.translate(sx, sy);
    g.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + (k * Math.PI) / 5,
        rr = k % 2 ? r * 0.45 : r;
      g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    g.closePath();
    const sg = g.createLinearGradient(0, -r, 0, r);
    sg.addColorStop(0, fe > 0 ? '#fff6c8' : '#8a7a4a');
    sg.addColorStop(1, fe > 0 ? '#ffb81c' : '#5a4a26');
    g.fillStyle = sg;
    g.fill();
    g.strokeStyle = fe > 0 ? '#fff2b0' : '#3a3018';
    g.lineWidth = 2;
    g.stroke();
    g.restore();
  }
  // 4. les paillettes de la victoire
  if (GJ.pail.length) {
    GJ.pail = GJ.pail.filter(p => now - p.t0 < p.vie);
    GJ.pail.forEach(p => {
      const u = (now - p.t0) / p.vie;
      if (u < 0) return;
      g.globalAlpha = 1 - u;
      g.fillStyle = p.c;
      g.beginPath();
      g.arc(p.x + p.vx * u * 60, p.y + p.vy * u * 60 + 30 * u * u, p.r * (1 - u * 0.5), 0, 7);
      g.fill();
    });
    g.globalAlpha = 1;
  }
}
// la boucle d'animation : elle tourne tant que le jeu est ouvert (la couleur défile toujours dans les câbles)
function gBoucle(now) {
  if (!GJ || !GJ.G || !document.getElementById('glcv')) return;
  if (!document.hidden) gDessin(now);
  GJ.raf = requestAnimationFrame(gBoucle);
}

/* ---------- les écrans : menu des sapins, partie ---------- */
// aperçu du niveau dans le menu : les vrais morceaux de câble, tournés comme elle les a laissés,
// ceux où passe le courant en couleur, les ampoules (allumées si elles sont branchées) et la prise
function gApercu(n, on) {
  const F = guirFab(n),
    { M, R, ok, sol, src } = F,
    rc = gToursDe(n, F),
    sv = GJ;
  GJ = { ...F, rc };
  const D = gCourant(),
    q = (i, m) => {
      let x = sol[i];
      for (let k = 0; k < rc[i] % 4; k++) x = gRot(x);
      return x & m;
    };
  GJ = sv;
  const t = 100 / Math.max(M, R),
    x0 = (100 - M * t) / 2,
    y0 = (100 - R * t) / 2;
  let fils = '',
    allum = '',
    amp = '';
  ok.forEach((v, i) => {
    if (!v) return;
    const cx = x0 + ((i % M) + 0.5) * t,
      cy = y0 + (Math.floor(i / M) + 0.5) * t;
    let d = '';
    for (const [b, dx, dy] of GDIR) if (q(i, b)) d += `M${cx} ${cy}l${(dx * t) / 2} ${(dy * t) / 2}`;
    if (D.has(i)) allum += d;
    else fils += d;
    if (i == src) amp += `<rect x="${cx - t * 0.28}" y="${cy - t * 0.28}" width="${t * 0.56}" height="${t * 0.56}" rx="${t * 0.12}" fill="#e8e2d4"/>`;
    else if (gBits(sol[i]) == 1) {
      const c = GCOL[i % GCOL.length];
      amp += `<circle cx="${cx}" cy="${cy}" r="${t * 0.26}" fill="${D.has(i) ? c[0] : c[2]}"${D.has(i) ? ` stroke="${c[1]}" stroke-width="${t * 0.06}"` : ''}/>`;
    }
  });
  return `<svg class="gl-ap" viewBox="0 0 100 100"><path d="${fils}" stroke="#5d6f66" stroke-width="${t * 0.16}" stroke-linecap="round" fill="none"/><path d="${allum}" stroke="${on ? '#ffd86a' : '#ffb84a'}" stroke-width="${t * 0.2}" stroke-linecap="round" fill="none"/>${amp}</svg>`;
}
function guirMenu(test) {
  if (test) GTEST = GTEST || { niv: {} };
  if (!S.guirl && !GTEST) return;
  gStop();
  gMusique();
  const fait = gNiv(),
    nb = Object.keys(fait).length;
  guirCadre(
    `<p class="gl-int">Chaque sapin attend ses guirlandes. Tourne les morceaux de câble pour brancher toutes les ampoules sur la prise, au pied du sapin. Pour le plaisir, à ton rythme ✨</p><div class="gl-prog"><i style="width:${(nb / GUIRN.length) * 100}%"></i><span>${nb} / ${GUIRN.length} sapins illuminés</span></div><div class="gl-niv">${GUIRN.map((x, n) => {
      const F = guirFab(n),
        amp = F.sol.filter((m, i) => F.ok[i] && gBits(m) == 1 && i != F.src).length;
      return `<button style="--gc:${x[3]}" class="${fait[n + 1] ? 'ok' : ''}" onclick="guirJoue(${n})">${gApercu(n, !!fait[n + 1])}<span class="gl-nt"><b>${n + 1}</b><small>${esc(x[2])}</small></span><i>${fait[n + 1] ? '⭐ Illuminé' : amp + ' ampoules'}</i></button>`;
    }).join('')}</div>`
  );
}
// la musique du jeu : la place « Les guirlandes de Noël » (b32, importée dans 🎵 du mode admin), sinon « Last Nite »
// retrouvée par son nom de fichier, sinon une autre chanson du fichier mystère (pour qu'il y ait toujours de la musique)
function gMusKey() {
  if (YTM.has('b32')) return 'b32';
  const K = Object.keys(SONGS);
  for (const k of K) if (YTM.has(k) && GUIRMUS.test(nrm(YTM.name(k)))) return k;
  const J = K.filter(k => /^\d+$/.test(k) && YTM.has(k));
  return J.length ? J[Math.floor(Math.random() * J.length)] : '';
}
function gMusique() {
  if (GMUS) return;
  try {
    const k = gMusKey();
    GMUS = k && YTM.boss(k) ? 1 : 0;
  } catch (_) {}
}
// la fenêtre plein écran (une seule) : un salon la nuit, des lumières floues, la neige qui tombe derrière
function guirCadre(h, sous) {
  let o = document.getElementById('guir');
  if (!o) {
    o = document.createElement('div');
    o.id = 'guir';
    let fl = '';
    for (let j = 0; j < 30; j++)
      fl += `<i style="left:${(j * 37) % 100}%;--t:${9 + (j % 7) * 1.7}s;--d:-${(j * 1.9) % 12}s;--s:${2 + (j % 4)}px;--o:${0.25 + (j % 5) * 0.1}"></i>`;
    o.innerHTML = `<div class="gl-salon" aria-hidden="true"></div><div class="gl-neige" aria-hidden="true">${fl}</div><div class="gl-in"></div>`;
    document.body.appendChild(o);
  }
  o.querySelector('.gl-in').innerHTML = `<div class="gl-hd"><div class="gl-tt"><b>Les guirlandes de Noël</b>${sous ? `<small>${sous}</small>` : ''}${GTEST ? '<small class="gl-test">🧪 Mode test · rien n’est enregistré</small>' : ''}</div><button class="gl-x" onclick="${sous ? 'guirMenu()' : 'guirFerme()'}" aria-label="${sous ? 'Les sapins' : 'Fermer'}">${sous ? '☰' : '✕'}</button></div><div class="gl-bd">${h}</div>`;
}
function gStop() {
  if (GJ && GJ.raf) cancelAnimationFrame(GJ.raf);
  GJ = null;
}
function guirFerme() {
  gStop();
  const o = document.getElementById('guir');
  if (o) o.remove();
  GTEST = null;
  if (GMUS)
    try {
      YTM.stopGame();
    } catch (_) {}
  GMUS = 0;
  try {
    render();
  } catch (_) {}
}
function guirJoue(n) {
  gStop();
  gMusique();
  const F = guirFab(n),
    rc = gToursDe(n, F),
    deja = !!gNiv()[n + 1];
  GJ = { ...F, n, rc, a: rc.map(r => r * 90), v: rc.map(() => 0), fini: 0, deja, pail: [], D: new Map(), dmax: 0 };
  const [, , t, c] = GUIRN[n];
  guirCadre(
    `<div class="gl-jeu" style="--gc:${c}"><div class="gl-cpt"><span class="gl-cpt-b"><i id="glbar"></i></span><span id="glcpt"></span></div><canvas id="glcv" aria-label="Le sapin à décorer"></canvas><div class="gl-pied" id="glpied"><small class="gl-aide">Touche un morceau de câble pour le tourner</small></div></div>`,
    `${n + 1}. ${esc(t)}`
  );
  gTaille();
  document.getElementById('glcv').addEventListener('pointerdown', gToucher);
  guirMaj(true);
  GJ.raf = requestAnimationFrame(gBoucle);
}
// la taille du sapin selon l'écran (et quand l'écran tourne)
function gTaille() {
  const G = GJ && gGeo();
  if (!G) return;
  GJ.dpr = Math.min(2, window.devicePixelRatio || 1);
  G.cv.width = Math.round(G.w * GJ.dpr);
  G.cv.height = Math.round(G.h * GJ.dpr);
  G.cv.style.width = G.w + 'px';
  G.cv.style.height = G.h + 'px';
  GJ.G = G;
  GJ.fond = gFond(G, GJ.dpr);
}
addEventListener('resize', () => GJ && document.getElementById('glcv') && gTaille());
function gToucher(e) {
  if (!GJ || GJ.fini || !GJ.G) return;
  const r = GJ.G.cv.getBoundingClientRect(),
    c = Math.floor((e.clientX - r.left - GJ.G.x0) / GJ.G.s),
    l = Math.floor((e.clientY - r.top - GJ.G.y0) / GJ.G.s),
    i = l * GJ.M + c;
  if (c < 0 || l < 0 || c >= GJ.M || l >= GJ.R || !GJ.ok[i]) return;
  GJ.rc[i]++;
  try {
    SFX('tap');
  } catch (_) {}
  // le courant ne passe qu'une fois le morceau tourné (plus doux qu'un allumage tout de suite)
  clearTimeout(GJ.tm);
  GJ.tm = setTimeout(() => GJ && !GJ.fini && guirMaj(), 260);
  // l'avancement est gardé à chaque tour
  gTours()[GJ.n] = GJ.rc.slice();
  if (!GTEST) save();
}
function guirMaj(debut) {
  const avant = GJ.D,
    D = gCourant(),
    nb = GJ.sol.filter((m, i) => GJ.ok[i] && gFeuille(i)).length,
    amp = [...D.keys()].filter(gFeuille).length;
  // une ampoule vient de s'allumer : petit son
  if (!debut && [...D.keys()].some(i => gFeuille(i) && !avant.has(i)))
    try {
      SFX('pin');
    } catch (_) {}
  GJ.D = D;
  const k = document.getElementById('glcpt'),
    br = document.getElementById('glbar');
  if (k) k.textContent = `💡 ${amp} / ${nb} ampoules`;
  if (br) br.style.width = (amp / nb) * 100 + '%';
  if (!gFini(D)) return;
  if (GJ.deja) {
    GJ.dmax = Math.max(...D.values());
    GJ.fini = performance.now() - 60000;
    const p = document.getElementById('glpied');
    if (p)
      p.innerHTML = `<p class="gl-bravo">Ce sapin brille déjà ✨</p><div class="gl-bts">${
        GJ.n < GUIRN.length - 1 ? `<button onclick="guirJoue(${GJ.n + 1})">Sapin suivant →</button>` : ''
      }<button class="alt sm" onclick="guirMenu()">☰ Les sapins</button></div>`;
    return;
  }
  // gagné : la vague de lumière, l'étoile, les paillettes
  GJ.fini = performance.now();
  GJ.dmax = Math.max(...D.values());
  const n = GJ.n,
    NV = gNiv(),
    deja = NV[n + 1];
  NV[n + 1] = 1;
  if (!GTEST) (S.guirl.niv = NV), save();
  if (!deja && !GTEST) slog('✨', `Guirlandes de Noël : niveau ${n + 1} réussi (${Object.keys(NV).length}/12)`);
  const G = GJ.G,
    t0 = GJ.fini + GJ.dmax * 70 + 300;
  for (let j = 0; j < 70; j++) {
    const a = Math.random() * 7,
      v = 0.6 + Math.random() * 2.2;
    GJ.pail.push({
      x: G.w / 2,
      y: G.y0 - G.s * 0.78,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 0.6,
      r: 1.5 + Math.random() * 2.5,
      c: ['#fff6c8', '#ffd24a', '#ff8ac0', '#8ad8ff', '#a8ffb8'][j % 5],
      t0: t0 + Math.random() * 400,
      vie: 1400 + Math.random() * 900
    });
  }
  setTimeout(() => {
    try {
      SFX('win');
    } catch (_) {}
    const p = document.getElementById('glpied');
    if (p)
      p.innerHTML = `<p class="gl-bravo">${n == GUIRN.length - 1 ? 'Notre sapin brille ✨<br><small>Joyeux Noël 🎄</small>' : 'Le sapin brille ✨'}</p><div class="gl-bts">${
        n < GUIRN.length - 1 ? `<button onclick="guirJoue(${n + 1})">Sapin suivant →</button>` : ''
      }<button class="alt sm" onclick="guirMenu()">☰ Les sapins</button></div>`;
  }, GJ.dmax * 70 + 700);
}
