/* ---------- 🎅 Le réveillon (jeu. 24 décembre) : le calendrier met sa tenue de fête ----------
   Choisi par Valentin. Tout s'ajoute par-dessus ce qui existe (fond, décos du marché, guirlandes…), rien n'est enlevé.
   - scène d'ouverture STORY.reveillon (Pépin en pull de Noël), lancée par storyCheck() ;
   - bonnets sur toutes les têtes : VIMG / SIMG pointent vers media/noel/ (têtes avec bonnet, bois de renne pour Célestine,
     fabriquées par outils/noel/fabrique.py) : noelTetes() ;
   - Pépin en pull moche qui clignote + bonnet, dessiné dans son SVG : noelElf() ;
   - Valentin en Père Noël raté au boss final : fausse barbe dessinée sur mesure pour sa photo, recollée à chaque image : noelBarbe() (appelée par hurt()) ;
   - gui au-dessus du titre (bisou « smack » + cœurs) : noelGui() ;
   - le chat en bonnet (funCat()) et le pickpocket déguisé en lutin qui vole des chocolats (rcRun()) : noelPk() ;
   - guirlande lumineuse sur la barre du bas, onglet ouvert en paquet cadeau, compteurs en boules de Noël : classe html.reveillon (styles en fin de css/12-gags.css) ;
   - grelots dans la musique du calendrier (MUS.play()) : noelGrelot() ;
   - fenêtres emballées : la 1re fois de chaque fenêtre (titre), papier cadeau à déchirer : noelPapier() (S.noelPap) ;
   - Pépin qui chante quand on le touche dans une scène : noelScene() / noelChante() ;
   - minuit en direct : compte à rebours sous le titre, puis feu d'artifice « Joyeux Noël Célestine » : noelMinuit() (S.noelMin). */
const noelOn = () => typeof evt == 'function' && evt('reveillon');
// les têtes avec bonnet (même cadre que les originales)
const NOELIMG = {
  v: 'media/noel/valentin.webp',
  c: 'media/noel/celestine.webp',
  edgar: 'media/noel/edgar.webp',
  emma: 'media/noel/emma.webp',
  noemie: 'media/noel/noemie.webp',
  nora: 'media/noel/nora.webp',
  eya: 'media/noel/eya.webp',
  erika: 'media/noel/erika.webp',
  parents: 'media/noel/valerie.webp',
  sandrine: 'media/noel/sandrine.webp'
};
let NOELT = 0;
function noelTetes() {
  if (NOELT || !noelOn()) return;
  NOELT = 1;
  VIMG.v = NOELIMG.v;
  VIMG.c = NOELIMG.c;
  Object.keys(SIMG).forEach(k => NOELIMG[k] && (SIMG[k] = NOELIMG[k]));
}
noelTetes();
// un petit bonnet en SVG (sans dégradés : il est répété dans la page), bord de 0 à 100 sur y = 0
const NBON = `<path d="M3 -4 C 5 -30, 28 -46, 55 -45 C 80 -44, 100 -32, 107 -14 C 111 -4, 112 6, 110 14 C 104 8, 101 0, 96 -5 Z" fill="#d4141f"/><path d="M22 -26 C 34 -38, 52 -41, 70 -38" stroke="#ff8f8f" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/><circle cx="109" cy="17" r="10" fill="#f6f6f6"/><rect x="-4" y="-9" width="108" height="19" rx="9.5" fill="#f6f6f6"/><path d="M2 6 H98" stroke="#d6dce3" stroke-width="3" stroke-linecap="round"/>`;
// 🎄 Pépin en pull moche (qui clignote) + bonnet
function noelElf(s) {
  return s
    .replace(/#c9a66b/g, '#c3202b')
    .replace(/#a8874f/g, '#8d141c')
    .replace(
      '<path d="M28 136 L35 96 Q60 87 85 96 L92 136Z" fill="#c3202b"/>',
      `<path d="M28 136 L35 96 Q60 87 85 96 L92 136Z" fill="#c3202b"/><path d="M33 110 l4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M31 126 l4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5" stroke="#1e8f3e" stroke-width="2.2" fill="none"/><g fill="#fff"><circle cx="44" cy="99" r="1.6"/><circle cx="77" cy="101" r="1.6"/><circle cx="60" cy="129" r="1.6"/><circle cx="40" cy="131" r="1.4"/><circle cx="82" cy="130" r="1.4"/></g><g class="nl-lum"><circle class="a" cx="38" cy="117" r="2.6" fill="#ffd23f"/><circle class="b" cx="49" cy="119" r="2.6" fill="#3ec5ff"/><circle class="a" cx="72" cy="119" r="2.6" fill="#7dff8a"/><circle class="b" cx="83" cy="117" r="2.6" fill="#ff7ac0"/></g>`
    )
    .replace(
      /<\/g><\/svg>(<\/i>)?$/,
      (m, i) => `<g class="nl-pb" transform="translate(36 47.5) rotate(-7) scale(.48)">${NBON}</g></g></svg>${i || ''}`
    );
}
{
  const elf0 = CINE.elf;
  CINE.elf = () => (noelOn() ? noelElf(elf0()) : elf0());
}
// 🎅 la fausse barbe de Valentin au boss final, dessinée sur mesure pour sa photo (media/noel/valentin.webp, 199 × 260 unités) :
// mesures prises sur la photo : contour du visage (bords à x 10 / 188 vers y 130, menton à y 252), bas du nez y 168,
// coins de la bouche (47, 187) et (142, 187), bas de la lèvre inférieure y 217 (la bouche reste visible entre moustache et barbe).
// Elle est dessinée dans un canvas (.nl-barbe) recollé sur la photo à CHAQUE image (nbSuit : position, taille, rebond,
// clignotement, filtres de la partie) : elle ne peut plus se décaler. Accrochée par deux élastiques sous le bonnet ;
// à chaque coup, l'élastique droit lâche et elle pivote un peu plus autour de l'élastique gauche (NBANG), avec un ressort ;
// au 5e coup (ou quand Valentin est vaincu), elle tombe.
const NBH = 260; // hauteur de la photo, en unités
const NBP = [13, 133]; // l'accroche de l'élastique gauche : le pivot
const NBANG = [0, 0.09, 0.2, 0.34, 0.52]; // inclinaison (radians) après 0, 1, 2, 3, 4 coups
const NBDY = [0, 0.5, 2, 4.5, 8]; // et elle glisse un peu
const NBO = { x: -70, y: 60, w: 300, h: 300 }; // la zone du canvas autour de la photo, en unités
// contour de la barbe : point de départ, puis des courbes [c1x, c1y, c2x, c2y, x, y]
const NBC = [
  [13, 132],
  [15, 158, 30, 176, 47, 186],
  [58, 212, 78, 223, 95, 223],
  [112, 223, 133, 212, 143, 186],
  [160, 176, 176, 158, 184, 132],
  [196, 190, 188, 244, 160, 272],
  [140, 292, 118, 300, 95, 303],
  [72, 300, 50, 292, 32, 272],
  [4, 244, 0, 190, 13, 132]
];
// la moustache (moitié gauche, du milieu sous le nez jusqu'à la pointe relevée, puis retour par le dessous) ; la droite en miroir
const NBMX = 94;
const NBM = [
  [94, 171],
  [82, 163, 60, 163, 47, 172],
  [42, 175, 38, 172, 36, 167],
  [34, 177, 41, 187, 53, 189],
  [67, 192, 84, 190, 94, 183]
];
const NBMC = (() => {
  // moitié droite : les mêmes courbes, parcourues à l'envers et retournées
  const R = [];
  for (let i = NBM.length - 1; i > 0; i--) {
    const p0 = NBM[i - 1].slice(-2),
      [c1x, c1y, c2x, c2y] = NBM[i],
      m = x => 2 * NBMX - x;
    R.push([m(c2x), c2y, m(c1x), c1y, m(p0[0]), p0[1]]);
  }
  return NBM.concat(R);
})();
const nbChemin = C => {
  const p = new Path2D();
  p.moveTo(C[0][0], C[0][1]);
  for (let i = 1; i < C.length; i++) p.bezierCurveTo(...C[i]);
  p.closePath();
  return p;
};
// des points tous les « pas » unités le long du contour
const nbBord = (C, pas) => {
  const P = [];
  for (let i = 1; i < C.length; i++) {
    const [x0, y0] = C[i - 1].slice(-2),
      [a, b, c, d, e, f] = C[i],
      n = Math.max(2, Math.round(Math.hypot(e - x0, f - y0) / pas));
    for (let k = 0; k < n; k++) {
      const t = k / n,
        u = 1 - t;
      P.push([
        u * u * u * x0 + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * e,
        u * u * u * y0 + 3 * u * u * t * b + 3 * u * t * t * d + t * t * t * f
      ]);
    }
  }
  return P;
};
const nbAlea = g => () => ((g = (g * 1664525 + 1013904223) >>> 0), g / 4294967296); // toujours la même barbe
// un contour festonné : le bord est découpé en petits arcs qui bombent vers l'extérieur (une seule ligne nette, sans perles)
function nbFeston(C, bosse, al) {
  const Q = nbBord(C, bosse * 2.2),
    n = Q.length;
  let A = 0;
  for (let i = 0; i < n; i++) A += Q[i][0] * Q[(i + 1) % n][1] - Q[(i + 1) % n][0] * Q[i][1];
  const sg = A > 0 ? 1 : -1, // sens du contour, pour bomber vers l'extérieur
    p = new Path2D();
  p.moveTo(Q[0][0], Q[0][1]);
  for (let i = 0; i < n; i++) {
    const [ax, ay] = Q[i],
      [bx, by] = Q[(i + 1) % n],
      dx = bx - ax,
      dy = by - ay,
      l = Math.hypot(dx, dy) || 1,
      b = bosse * (0.75 + al() * 0.5);
    p.quadraticCurveTo((ax + bx) / 2 - (sg * dy * b) / l, (ay + by) / 2 + (sg * dx * b) / l, bx, by);
  }
  p.closePath();
  return p;
}
// remplit une forme façon dessin (comme le bonnet) : bord festonné, dégradé doux, volume sur les côtés, liseré d'ombre
// à l'intérieur du bord, et des mèches ondulées (M = liste de mèches [x0, y0, x1, y1])
function nbLisse(x, C, bosse, M, ep, al) {
  const S = nbFeston(C, bosse, al);
  let y0 = 1e9,
    y1 = -1e9,
    x0 = 1e9,
    x1 = -1e9;
  C.forEach(c => {
    for (let i = 0; i < c.length; i += 2)
      ((x0 = Math.min(x0, c[i])), (x1 = Math.max(x1, c[i])), (y0 = Math.min(y0, c[i + 1])), (y1 = Math.max(y1, c[i + 1])));
  });
  const g = x.createLinearGradient(0, y0, 0, y1 + bosse);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.5, '#f8f9fb');
  g.addColorStop(1, '#e3e8ef');
  x.fillStyle = g;
  x.fill(S);
  x.save();
  x.clip(S);
  const cx = (x0 + x1) / 2,
    h = x.createRadialGradient(cx, y0 + (y1 - y0) * 0.3, (x1 - x0) * 0.18, cx, y0 + (y1 - y0) * 0.45, (x1 - x0) * 0.62);
  h.addColorStop(0, 'rgba(255,255,255,0)');
  h.addColorStop(1, 'rgba(158,170,190,.3)');
  x.fillStyle = h;
  x.fillRect(x0 - 20, y0 - 20, x1 - x0 + 40, y1 - y0 + 40);
  // les mèches : une ligne grise ondulée, avec un reflet blanc à côté, et une petite boucle au bout
  x.lineCap = 'round';
  M.forEach(([ax, ay, bx, by]) => {
    const o = (al() - 0.5) * 2,
      w = (bx - ax) * 0.2 + ep * 3 * (o > 0 ? 1 : -1),
      tr = (dx, c, l) => {
        x.strokeStyle = c;
        x.lineWidth = l;
        x.beginPath();
        x.moveTo(ax + dx, ay);
        x.bezierCurveTo(ax + dx + w, ay + (by - ay) * 0.35, bx + dx - w, by - (by - ay) * 0.35, bx + dx, by);
        x.stroke();
      };
    tr(ep * 0.9, 'rgba(255,255,255,.95)', ep * 0.8);
    tr(0, 'rgba(165,177,196,.6)', ep * 0.55);
    // la boucle du bout
    x.strokeStyle = 'rgba(165,177,196,.6)';
    x.lineWidth = ep * 0.55;
    x.beginPath();
    x.arc(bx + ep * 1.4 * (o > 0 ? 1 : -1), by, ep * 1.4, o > 0 ? Math.PI : 0, o > 0 ? Math.PI * 0.25 : Math.PI * 0.75, o > 0);
    x.stroke();
  });
  // liseré d'ombre juste à l'intérieur du bord
  x.strokeStyle = 'rgba(160,172,192,.55)';
  x.lineWidth = bosse * 0.7;
  x.stroke(S);
  x.restore();
  // et un fin trait de contour, très doux
  x.strokeStyle = 'rgba(140,152,172,.45)';
  x.lineWidth = Math.max(0.5, bosse * 0.12);
  x.stroke(S);
}
// les mèches de la barbe : elles partent du haut (joues, dessous de la bouche) et descendent en se rapprochant de la pointe
const NBMECH = [
  [26, 176, 46, 262],
  [44, 200, 60, 280],
  [64, 226, 76, 292],
  [95, 236, 95, 296],
  [126, 226, 114, 292],
  [146, 200, 130, 280],
  [166, 176, 146, 262],
  [36, 232, 50, 270],
  [154, 232, 140, 270],
  [80, 252, 86, 288],
  [110, 252, 104, 288]
];
// celles de la moustache : du milieu vers chaque pointe
const NBMMECH = [
  [88, 176, 56, 180],
  [86, 182, 60, 186],
  [100, 176, 132, 180],
  [102, 182, 128, 186]
];
// le calque de la barbe (moustache comprise), dessiné une seule fois à l'échelle s (pixels par unité)
function nbCalque(s) {
  const B = { x: -16, y: 112, w: 232, h: 204 },
    c = document.createElement('canvas');
  c.width = Math.ceil(B.w * s);
  c.height = Math.ceil(B.h * s);
  const x = c.getContext('2d'),
    al = nbAlea(24122026);
  x.scale(s, s);
  x.translate(-B.x, -B.y);
  nbLisse(x, NBC, 6.5, NBMECH, 1.6, al);
  // la moustache, avec son ombre portée sur la barbe et la lèvre
  x.save();
  x.shadowColor = 'rgba(60,30,25,.32)';
  x.shadowBlur = 3 * s;
  x.shadowOffsetY = 1.8 * s;
  x.fillStyle = '#eef1f5';
  x.fill(nbChemin(NBMC));
  x.restore();
  nbLisse(x, NBMC, 3.2, NBMMECH, 1, al);
  // le pli au milieu, sous le nez
  x.strokeStyle = 'rgba(150,160,176,.7)';
  x.lineWidth = 0.9;
  x.beginPath();
  x.moveTo(NBMX, 172);
  x.quadraticCurveTo(NBMX + 0.8, 178, NBMX, 183);
  x.stroke();
  c.__b = B;
  return c;
}
// un élastique (blanc cassé, bordé de gris)
function nbElastique(x, pts) {
  x.lineCap = 'round';
  x.lineJoin = 'round';
  [
    ['rgba(40,20,10,.28)', 3.2],
    ['#f3f1ea', 1.8]
  ].forEach(([c, l]) => {
    x.strokeStyle = c;
    x.lineWidth = l;
    x.beginPath();
    x.moveTo(pts[0], pts[1]);
    if (pts.length == 4) x.lineTo(pts[2], pts[3]);
    else x.bezierCurveTo(...pts.slice(2));
    x.stroke();
  });
}
// dessine l'état de la barbe : a = inclinaison, dy = glissement, n = nombre de coups (l'élastique droit a lâché dès le 1er)
function nbDessine(N, a, dy) {
  const { c, x, s, cal } = N,
    B = cal.__b;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, c.width, c.height);
  x.setTransform(s, 0, 0, s, -NBO.x * s, -NBO.y * s);
  const tr = (px, py) => {
    const cx = px - NBP[0],
      cy = py + dy - NBP[1];
    return [NBP[0] + cx * Math.cos(a) - cy * Math.sin(a), NBP[1] + cx * Math.sin(a) + cy * Math.cos(a)];
  };
  const [lx, ly] = tr(13, 132),
    [rx, ry] = tr(184, 132);
  if (N.fin) {
    // elle tombe : les deux bouts d'élastique partent avec elle
    nbElastique(x, [lx, ly, lx - 4, ly - 8, lx + 3, ly - 14, lx - 1, ly - 22]);
    nbElastique(x, [rx, ry, rx + 4, ry - 8, rx - 3, ry - 14, rx + 1, ry - 22]);
  } else if (!N.n) {
    nbElastique(x, [15, 72, 11, 92, 11, 116, lx, ly]); // élastique gauche : du dessous du bonnet jusqu'à l'accroche
    nbElastique(x, [184, 72, 188, 92, 188, 116, rx, ry]);
  } else {
    nbElastique(x, [15, 72, 11, 92, 11, 116, lx, ly]);
    // le droit a lâché : un bout pend sous le bonnet, l'autre pend de la barbe
    nbElastique(x, [184, 72, 187, 78, 183, 84, 186, 90]);
    nbElastique(x, [rx, ry, rx + 4, ry + 8, rx - 3, ry + 14, rx + 2, ry + 22]);
  }
  x.save();
  x.translate(NBP[0], NBP[1]);
  x.rotate(a);
  x.translate(-NBP[0], -NBP[1] + dy);
  x.shadowColor = 'rgba(60,25,15,.4)';
  x.shadowBlur = 5 * s;
  x.shadowOffsetY = 2.5 * s;
  x.drawImage(cal, B.x, B.y, B.w, B.h);
  x.restore();
}
function noelBarbe(sp, coup) {
  if (!noelOn() || !sp) return;
  const im = sp.querySelector('img');
  if (!im) return;
  let N = sp.__barbe;
  if (!N) {
    if (coup) return;
    const c = document.createElement('canvas');
    c.className = 'nl-barbe';
    sp.appendChild(c);
    N = sp.__barbe = { c, x: c.getContext('2d'), n: 0, a: 0, dy: 0, u0: 0, s: 0, cal: null, anim: 0, fin: 0, vu: {} };
    nbSuit(sp, im, N);
  }
  if (!coup || N.fin) return;
  N.n++;
  if (N.n >= 5) return nbTombe(sp, im, N);
  // le ressort : elle part plus loin que sa nouvelle place, puis s'y pose
  const a0 = N.a,
    a1 = NBANG[N.n],
    d0 = N.dy,
    d1 = NBDY[N.n],
    t0 = performance.now();
  N.anim = t => {
    const k = Math.min(1, (t - t0) / 900),
      r = Math.exp(-5.5 * k) * Math.cos(13 * k);
    N.a = a1 + (a0 - a1) * r - Math.sin(Math.PI * Math.min(1, k * 3)) * 0.05 * (1 - k);
    N.dy = d1 + (d0 - d1) * r;
    if (k >= 1) ((N.a = a1), (N.dy = d1), (N.anim = 0));
    return 1;
  };
}
// à chaque image : le canvas reprend exactement la place, la taille, la transparence et le filtre de la photo
function nbSuit(sp, im, N) {
  const pas = t => {
    if (!N.c.isConnected || N.fin) return;
    const r = im.getBoundingClientRect(),
      R = sp.getBoundingClientRect();
    if (r.height > 4 && im.complete && sp.offsetWidth) {
      // le combat peut être agrandi en entier (tablette) : on repasse des mesures de l'écran à celles de la page
      const Z = R.width / sp.offsetWidth || 1,
        u = r.height / Z / NBH;
      if (!N.u0 || (!N.anim && Math.abs(u / N.u0 - 1) > 0.2)) {
        // (re)dessin à la bonne finesse : au début, ou si l'écran a changé de taille
        N.u0 = u;
        N.s = Math.min(4, u * Z * Math.min(2, devicePixelRatio || 1)); // finesse de l'écran
        N.cal = nbCalque(N.s);
        N.c.width = Math.ceil(NBO.w * N.s);
        N.c.height = Math.ceil(NBO.h * N.s);
        N.c.style.width = NBO.w * u + 'px';
        N.c.style.height = NBO.h * u + 'px';
        N.sale = 1;
      }
      if (N.anim) N.anim(t) && (N.sale = 1);
      if (N.sale) (nbDessine(N, N.a, N.dy), (N.sale = 0));
      const k = u / N.u0,
        tf = `translate(${((r.left - R.left) / Z + NBO.x * u).toFixed(2)}px,${((r.top - R.top) / Z + NBO.y * u).toFixed(2)}px) scale(${k.toFixed(4)})`;
      const cs = getComputedStyle(im),
        v = { tf, op: cs.opacity, fl: cs.filter == 'none' ? '' : cs.filter, vis: im.style.visibility == 'hidden' ? 'hidden' : '' };
      if (v.vis && !N.fin) return nbTombe(sp, im, N); // Valentin est vaincu : la barbe tombe
      if (v.tf != N.vu.tf) N.c.style.transform = v.tf;
      if (v.op != N.vu.op) N.c.style.opacity = v.op;
      if (v.fl != N.vu.fl) N.c.style.filter = v.fl;
      N.vu = v;
      N.c.style.display = '';
    } else N.c.style.display = 'none';
    requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}
// la chute : elle se décroche de l'élastique gauche, tombe en tournoyant autour de son centre et disparaît
function nbTombe(sp, im, N) {
  if (N.fin) return;
  N.fin = 1;
  N.n = 5;
  const c = N.c,
    u = N.u0 || 1,
    [cx, cy] = [95, 236], // le centre de la barbe, en unités (avant son inclinaison)
    px = (NBP[0] + (cx - NBP[0]) * Math.cos(N.a) - (cy + N.dy - NBP[1]) * Math.sin(N.a) - NBO.x) * u,
    py = (NBP[1] + (cx - NBP[0]) * Math.sin(N.a) + (cy + N.dy - NBP[1]) * Math.cos(N.a) - NBO.y) * u,
    base = c.style.transform || '',
    t0 = performance.now();
  nbDessine(N, N.a, N.dy);
  try {
    toast('🎅 Sa fausse barbe est tombée. Valentin n’est pas le vrai Père Noël !');
  } catch (_) {}
  const f = t => {
    const k = (t - t0) / 1000;
    if (k > 1.9 || !c.isConnected) return c.remove();
    const y = (-18 * Math.sin(Math.min(1, k / 0.25) * Math.PI) * (k < 0.25 ? 1 : 0) + 260 * k * k) * u, // un petit sursaut, puis elle tombe
      x = -26 * k * u,
      a = 0.5 * k + 0.55 * k * k;
    c.style.transform = `${base} translate(${(px + x).toFixed(1)}px,${(py + y).toFixed(1)}px) rotate(${a.toFixed(3)}rad) translate(${-px.toFixed(1)}px,${-py.toFixed(1)}px)`;
    c.style.opacity = Math.max(0, 1 - Math.max(0, k - 1.3) / 0.6);
    requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}
// 🌿 le gui au-dessus du titre : un bisou « smack » et une pluie de cœurs
const NGUI = `<svg viewBox="0 0 64 60" xmlns="http://www.w3.org/2000/svg"><path d="M32 0 V14" stroke="#c0182a" stroke-width="3"/><path d="M26 6 q6 6 12 0 q-6 -6 -12 0z" fill="#c0182a"/><g fill="#3f9a3a" stroke="#256b24" stroke-width="1.2"><path d="M32 16 C 18 12, 6 18, 4 30 C 16 32, 26 26, 32 16Z"/><path d="M32 16 C 46 12, 58 18, 60 30 C 48 32, 38 26, 32 16Z"/><path d="M32 18 C 24 26, 20 38, 24 50 C 32 44, 36 32, 32 18Z"/><path d="M32 18 C 40 26, 44 38, 40 50 C 32 44, 28 32, 32 18Z"/></g><g fill="#fffaf0" stroke="#d8cfbd" stroke-width=".8"><circle cx="28" cy="22" r="4"/><circle cx="36" cy="22" r="4"/><circle cx="32" cy="27" r="4"/></g></svg>`;
function noelGui() {
  const h = document.querySelector('h1.calh');
  if (!h || h.querySelector('.nl-gui')) return;
  const g = document.createElement('button');
  g.className = 'nl-gui';
  g.setAttribute('aria-label', 'Le gui');
  g.innerHTML = NGUI;
  g.onclick = e => {
    e.stopPropagation();
    g.classList.remove('smack');
    void g.offsetWidth;
    g.classList.add('smack');
    noelSmack();
    const r = g.getBoundingClientRect();
    for (let i = 0; i < 12; i++) {
      const c = document.createElement('i');
      c.className = 'nl-coeur';
      c.textContent = ['💋', '💗', '💖', '❤️'][i % 4];
      c.style.left = r.left + r.width / 2 + 'px';
      c.style.top = r.top + r.height / 2 + 'px';
      c.style.setProperty('--x', (Math.random() * 220 - 110).toFixed(0) + 'px');
      c.style.setProperty('--y', (-60 - Math.random() * 160).toFixed(0) + 'px');
      c.style.animationDelay = i * 0.04 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 1700);
    }
    try {
      slog('💋', 'Réveillon : bisou sous le gui');
    } catch (_) {}
  };
  h.appendChild(g);
}
// un bruit de bisou synthétisé (deux petits « smack »)
function noelSmack() {
  if (S.sound === false) return;
  const A = eggAC();
  if (!A) return;
  [0, 0.16].forEach(d => {
    const t = A.currentTime + d,
      n = A.createBufferSource(),
      f = A.createBiquadFilter(),
      g = A.createGain(),
      L = Math.floor(A.sampleRate * 0.06),
      b = A.createBuffer(1, L, A.sampleRate),
      x = b.getChannelData(0);
    for (let i = 0; i < L; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 3);
    n.buffer = b;
    f.type = 'bandpass';
    f.frequency.setValueAtTime(2400, t);
    f.frequency.exponentialRampToValueAtTime(700, t + 0.05);
    f.Q.value = 2;
    g.gain.value = d ? 0.5 : 0.8;
    n.connect(f).connect(g).connect(A.destination);
    n.start(t);
  });
}
// 🔔 les grelots : un petit secouement de clochettes (bruit filtré très aigu), appelé par MUS.play() sur chaque demi-temps
let NGB = null;
function noelGrelot(A, out, t, fort) {
  if (!NGB || NGB.sampleRate != A.sampleRate) {
    const L = Math.floor(A.sampleRate * 0.25);
    NGB = A.createBuffer(1, L, A.sampleRate);
    const x = NGB.getChannelData(0);
    for (let i = 0; i < L; i++) x[i] = (Math.random() * 2 - 1) * Math.exp(-i / (A.sampleRate * 0.035)) * (1 + 0.6 * Math.sin(i / 9));
  }
  const n = A.createBufferSource(),
    f = A.createBiquadFilter(),
    g = A.createGain();
  n.buffer = NGB;
  f.type = 'highpass';
  f.frequency.value = 6500;
  g.gain.value = fort ? 0.34 : 0.18;
  n.connect(f).connect(g).connect(out);
  n.start(t);
}
// 🦹 le pickpocket déguisé en lutin : il ne vole que des chocolats de l'Avent
const noelPk = h =>
  h.replace(/🦹/g, '🧝').replace(/💰/g, '🍫').replace('piller <b>tout ton trésor</b> !', 'piller <b>tous tes chocolats de l’Avent</b> !');
// 🎁 les fenêtres emballées : la 1re fois de chaque fenêtre (reconnue par son titre), elle déchire le papier cadeau
function noelPapier() {
  if (!noelOn()) return;
  const card = document.querySelector('#pop .modal .card');
  if (!card || card.querySelector('.nl-pap')) return;
  const h = card.querySelector('h2,h3');
  const k = h ? h.textContent.replace(/\s+/g, ' ').trim().slice(0, 60) : '';
  if (!k) return;
  S.noelPap = S.noelPap || [];
  if (S.noelPap.includes(k)) return;
  const p = document.createElement('div');
  p.className = 'nl-pap';
  p.innerHTML = '<i class="g"></i><i class="d"></i><b class="nl-noeud"></b><span>Déchire le papier !</span>';
  card.appendChild(p);
  // le ruban et le nœud dans le haut de la fenêtre (une longue fenêtre garde son nœud visible)
  p.style.setProperty('--ny', Math.round(Math.min(card.offsetHeight * 0.4, 210, innerHeight * 0.3)) + 'px');
  p.onclick = e => {
    e.stopPropagation();
    if (p.classList.contains('ouvre')) return;
    p.classList.add('ouvre');
    S.noelPap.push(k);
    save();
    try {
      SFX('tap');
    } catch (_) {}
    noelDechire();
    setTimeout(() => p.remove(), 700);
  };
}
// le bruit du papier qu'on déchire
function noelDechire() {
  if (S.sound === false) return;
  const A = eggAC();
  if (!A) return;
  const t = A.currentTime,
    L = Math.floor(A.sampleRate * 0.4),
    b = A.createBuffer(1, L, A.sampleRate),
    x = b.getChannelData(0);
  for (let i = 0; i < L; i++) x[i] = (Math.random() * 2 - 1) * (Math.random() < 0.3 ? 1 : 0.25) * (1 - i / L);
  const n = A.createBufferSource(),
    f = A.createBiquadFilter(),
    g = A.createGain();
  n.buffer = b;
  f.type = 'bandpass';
  f.frequency.value = 3200;
  f.Q.value = 0.7;
  g.gain.value = 0.5;
  n.connect(f).connect(g).connect(A.destination);
  n.start(t);
}
// 🎶 dans une scène, toucher Pépin le fait chanter (faux) « Vive le vent »
function noelScene(c) {
  if (!noelOn() || !c) return;
  const e = c.querySelector('.st-elf');
  if (!e) return;
  e.classList.add('nl-chanteur');
  e.addEventListener(
    'pointerdown',
    ev => {
      if (e.classList.contains('off-b')) return;
      ev.stopPropagation();
      ev.preventDefault();
      noelChante(e);
    },
    true
  );
  e.addEventListener('click', ev => ev.stopPropagation(), true);
}
let NCH = 0;
function noelChante(e) {
  if (Date.now() - NCH < 2600) return;
  NCH = Date.now();
  const b = document.createElement('i');
  b.className = 'nl-bulle';
  b.textContent = ['🎶 Vive le vent, vive le vent…', '🎶 Vive le vent d’hiveeer…', '🎶 Jingle bells, jingle… euh…'][
    Math.floor(Math.random() * 3)
  ];
  e.appendChild(b);
  setTimeout(() => b.remove(), 2600);
  for (let i = 0; i < 5; i++) {
    const n = document.createElement('i');
    n.className = 'nl-note';
    n.textContent = ['♪', '♫', '♬'][i % 3];
    n.style.left = 30 + Math.random() * 40 + '%';
    n.style.animationDelay = i * 0.35 + 's';
    e.appendChild(n);
    setTimeout(() => n.remove(), 3000);
  }
  if (S.sound === false) return;
  const A = eggAC();
  if (!A) return;
  // « Vive le vent » (mélodie traditionnelle) : mi mi mi, mi mi mi, mi sol do ré mi — chanté faux (notes un peu à côté)
  const M = [
    [659, 0.22],
    [659, 0.22],
    [659, 0.4],
    [659, 0.22],
    [659, 0.22],
    [659, 0.4],
    [659, 0.22],
    [784, 0.22],
    [523, 0.3],
    [587, 0.14],
    [659, 0.6]
  ];
  let t = A.currentTime + 0.05;
  M.forEach(([f, d]) => {
    const o = A.createOscillator(),
      v = A.createOscillator(),
      w = A.createGain(),
      g = A.createGain();
    o.type = 'sawtooth';
    o.frequency.value = f * (1 + (Math.random() * 0.09 - 0.045)) * 0.5; // faux, et une octave plus bas : c'est Pépin
    v.frequency.value = 6;
    w.gain.value = 7;
    v.connect(w).connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d * 0.95);
    const fl = A.createBiquadFilter();
    fl.type = 'lowpass';
    fl.frequency.value = 1500;
    o.connect(fl).connect(g).connect(A.destination);
    o.start(t);
    v.start(t);
    o.stop(t + d);
    v.stop(t + d);
    t += d;
  });
  try {
    slog('🎶', 'Réveillon : fait chanter Pépin');
  } catch (_) {}
}
// 🎆 minuit en direct : compte à rebours en haut de l'écran, puis à minuit pile, feu d'artifice « Joyeux Noël Célestine »
const noelMinuitMs = () => {
  const p = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hourCycle: 'h23'
  })
    .formatToParts(new Date())
    .reduce((o, x) => ((o[x.type] = +x.value), o), {});
  return (24 * 3600 - (p.hour * 3600 + p.minute * 60 + p.second)) * 1000;
};
function noelCompte() {
  // juste sous le titre du calendrier (dans la page, il ne passe plus par-dessus rien)
  const h = noelOn() && document.querySelector('#app h1.calh');
  let e = document.getElementById('nlcpt');
  if (!h) return e && e.remove();
  if (!e) {
    e = document.createElement('div');
    e.id = 'nlcpt';
  }
  if (h.nextElementSibling != e) h.after(e);
  const s = Math.max(0, Math.floor(noelMinuitMs() / 1000)),
    z = x => String(x).padStart(2, '0');
  e.innerHTML = `🎅 Noël dans <b>${z(Math.floor(s / 3600))}:${z(Math.floor((s % 3600) / 60))}:${z(s % 60)}</b>`;
}
// lancé chaque seconde : à minuit pile (ou à la 1re ouverture du 25 avant 1 h du matin), le feu d'artifice
function noelVeille() {
  if (S.noelMin) return;
  const d = typeof solDate == 'function' ? solDate() : 0;
  if (d == 20261225 && !EVF && evHeure() < 1) noelMinuit();
}
// la silhouette de Lyon au bas de l'écran de minuit : la colline de Fourvière, sa basilique (4 tours) et la tour métallique
const NLYON = `<svg class="nlm-ville" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><path d="M0 120 V78 C 40 70, 80 52, 130 48 C 180 44, 230 58, 270 70 C 310 82, 360 84, 400 80 V120Z" fill="#0d1030"/><g fill="#0d1030"><rect x="120" y="30" width="44" height="20"/><rect x="118" y="20" width="9" height="16"/><rect x="157" y="20" width="9" height="16"/><rect x="118" y="38" width="9" height="12"/><rect x="157" y="38" width="9" height="12"/><path d="M118 20 l4.5 -6 l4.5 6z M157 20 l4.5 -6 l4.5 6z"/><path d="M134 30 q8 -12 16 0z"/><rect x="141" y="10" width="2" height="9"/><path d="M226 56 L230 14 L232 14 L236 56Z"/><rect x="228" y="22" width="6" height="3"/></g><g fill="#ffd76a" opacity=".55"><rect x="128" y="36" width="2" height="4"/><rect x="138" y="36" width="2" height="4"/><rect x="146" y="36" width="2" height="4"/><rect x="154" y="36" width="2" height="4"/><circle cx="231" cy="13" r="1.4"/></g><path d="M0 120 V100 C 60 94, 120 104, 200 98 C 280 92, 340 100, 400 96 V120Z" fill="#070920"/><g fill="#ffd76a" opacity=".5"><rect x="30" y="104" width="2" height="2"/><rect x="62" y="102" width="2" height="2"/><rect x="96" y="106" width="2" height="2"/><rect x="180" y="103" width="2" height="2"/><rect x="250" y="99" width="2" height="2"/><rect x="300" y="104" width="2" height="2"/><rect x="352" y="101" width="2" height="2"/></g></svg>`;
function noelMinuit(test) {
  if (document.getElementById('nlmin')) return;
  if (!test) {
    S.noelMin = Date.now();
    save();
    try {
      slog('🎆', 'Minuit : Joyeux Noël !');
    } catch (_) {}
  }
  const o = document.createElement('div');
  o.id = 'nlmin';
  o.innerHTML = `<canvas></canvas>${NLYON}<div class="nlm-t"><small>Minuit · 25 décembre</small><b>Joyeux Noël</b><em>Célestine</em><span>🎄❤️🎄</span></div><button class="nlm-x alt sm">Fermer</button>`;
  document.body.appendChild(o);
  const cv = o.querySelector('canvas'),
    x = cv.getContext('2d'),
    dpr = Math.min(2, devicePixelRatio || 1);
  let W = 0,
    H = 0;
  const taille = () => ((W = cv.width = innerWidth * dpr), (H = cv.height = innerHeight * dpr));
  taille();
  addEventListener('resize', taille);
  // couleurs de Noël : or, rouge, rose, blanc, vert, bleu glacier
  const COUL = [
    [48, 100, 62],
    [354, 90, 60],
    [330, 95, 72],
    [45, 30, 92],
    [135, 70, 55],
    [195, 90, 68]
  ];
  const F = [], // les fusées qui montent
    P = []; // les étincelles
  const fusee = (forme, fx, fy) => {
    const tx = (fx ?? 0.15 + Math.random() * 0.7) * W,
      ty = (fy ?? 0.14 + Math.random() * 0.3) * H;
    F.push({
      x: tx + (Math.random() - 0.5) * 0.1 * W,
      y: H * 0.98,
      tx,
      ty,
      forme: forme || (Math.random() < 0.22 ? 'coeur' : Math.random() < 0.3 ? 'anneau' : 'boule'),
      c: COUL[Math.floor(Math.random() * COUL.length)],
      t: 0
    });
  };
  const eclate = f => {
    const [h, sa, l] = f.c,
      v0 = (H / 900) * (f.forme == 'coeur' ? 1.25 : 1),
      n = f.forme == 'coeur' ? 90 : f.forme == 'anneau' ? 70 : 110,
      bi = Math.random() < 0.5 ? COUL[Math.floor(Math.random() * COUL.length)] : null; // parfois deux couleurs
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      let vx, vy;
      if (f.forme == 'coeur') {
        // la courbe du cœur
        vx = 16 * Math.pow(Math.sin(a), 3) * 0.32;
        vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.32;
      } else if (f.forme == 'anneau') ((vx = Math.cos(a) * 5), (vy = Math.sin(a) * 5));
      else {
        const r = Math.sqrt(Math.random()) * 6;
        ((vx = Math.cos(a) * r), (vy = Math.sin(a) * r));
      }
      const cc = bi && i % 2 ? bi : f.c;
      P.push({
        x: f.x,
        y: f.y,
        vx: vx * v0 * dpr * 0.62,
        vy: vy * v0 * dpr * 0.62,
        l: 1,
        d: 0.0085 + Math.random() * 0.006,
        h: cc[0],
        s: cc[1],
        li: cc[2],
        sc: Math.random() < 0.35
      });
    }
    noelBoum();
  };
  let fin = 0,
    n = 0;
  const T = setInterval(() => {
    if (++n > 22) return clearInterval(T);
    if (n == 22) {
      // le bouquet final : un grand cœur au milieu, entouré
      fusee('coeur', 0.5, 0.24);
      [0.2, 0.8, 0.35, 0.65].forEach((p, i) => setTimeout(() => fusee('boule', p, 0.18 + (i % 2) * 0.1), 120 * i));
    } else fusee();
  }, 700);
  fusee('coeur', 0.5, 0.22);
  const boucle = () => {
    if (fin) return;
    x.globalCompositeOperation = 'source-over';
    x.clearRect(0, 0, W, H);
    x.globalCompositeOperation = 'lighter';
    x.lineCap = 'round';
    // les fusées : une petite traînée dorée qui monte en ralentissant
    for (let i = F.length - 1; i >= 0; i--) {
      const f = F[i],
        py = f.y;
      f.y += (f.ty - f.y) * 0.045 - 1.2 * dpr;
      f.x += (f.tx - f.x) * 0.04;
      f.t++;
      x.strokeStyle = 'hsla(40,100%,75%,.9)';
      x.lineWidth = 2.2 * dpr;
      x.beginPath();
      x.moveTo(f.x, py + 14 * dpr);
      x.lineTo(f.x, f.y);
      x.stroke();
      if (f.y <= f.ty + 6 * dpr || f.t > 140) (eclate(f), F.splice(i, 1));
    }
    // les étincelles : un trait de leur dernière position à la nouvelle (pas de traînée grise)
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.035 * dpr;
      p.vx *= 0.975;
      p.vy *= 0.975;
      p.l -= p.d;
      if (p.l <= 0) {
        P.splice(i, 1);
        continue;
      }
      const al = p.sc && p.l < 0.6 ? (Math.random() < 0.5 ? p.l : 0.1) : p.l; // les scintillantes clignotent en s'éteignant
      // une traînée qui s'efface vers l'arrière, et une tête plus claire
      const g = x.createLinearGradient(p.x - p.vx * 5, p.y - p.vy * 5, p.x, p.y);
      g.addColorStop(0, `hsla(${p.h},${p.s}%,${p.li}%,0)`);
      g.addColorStop(1, `hsla(${p.h},${p.s}%,${p.li}%,${al})`);
      x.strokeStyle = g;
      x.lineWidth = (1 + 1.4 * p.l) * dpr;
      x.beginPath();
      x.moveTo(p.x - p.vx * 5, p.y - p.vy * 5);
      x.lineTo(p.x, p.y);
      x.stroke();
      x.fillStyle = `hsla(${p.h},${p.s}%,${Math.min(95, p.li + 22)}%,${al})`;
      x.beginPath();
      x.arc(p.x, p.y, (0.9 + 1.2 * p.l) * dpr, 0, 7);
      x.fill();
    }
    requestAnimationFrame(boucle);
  };
  boucle();
  const ferme = () => {
    fin = 1;
    clearInterval(T);
    removeEventListener('resize', taille);
    o.classList.add('out');
    setTimeout(() => o.remove(), 600);
  };
  o.querySelector('.nlm-x').onclick = ferme;
  setTimeout(() => o.classList.add('on'), 30);
  try {
    confetti();
  } catch (_) {}
}
function noelBoum() {
  if (S.sound === false) return;
  const A = eggAC();
  if (!A) return;
  const t = A.currentTime,
    L = Math.floor(A.sampleRate * 0.9),
    b = A.createBuffer(1, L, A.sampleRate),
    d = b.getChannelData(0);
  for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (A.sampleRate * 0.12)) * (Math.random() < 0.08 ? 2 : 0.6);
  const n = A.createBufferSource(),
    f = A.createBiquadFilter(),
    g = A.createGain();
  n.buffer = b;
  f.type = 'lowpass';
  f.frequency.value = 1400;
  g.gain.value = 0.35;
  n.connect(f).connect(g).connect(A.destination);
  n.start(t);
}
// 🎁 les onglets du bas : le paquet se secoue et le nœud saute quand on le touche
document.querySelectorAll('#tabs button').forEach(b =>
  b.addEventListener('pointerdown', () => {
    if (!noelOn()) return;
    b.classList.remove('nl-ouvre');
    void b.offsetWidth;
    b.classList.add('nl-ouvre');
    setTimeout(() => b.classList.remove('nl-ouvre'), 650);
  })
);
// tout ce qui dépend de la page, relancé par evRender() et chaque seconde
function noelRender() {
  noelTetes();
  const on = noelOn();
  document.documentElement.classList.toggle('reveillon', on);
  if (on) noelGui();
  noelCompte();
  noelVeille();
  noelPapier();
}
// les fenêtres : on regarde quand une s'ouvre
new MutationObserver(() => noelOn() && noelPapier()).observe(document.getElementById('pop'), { childList: true });
setInterval(() => {
  if (!document.hidden)
    try {
      noelRender();
    } catch (_) {}
}, 1000);
