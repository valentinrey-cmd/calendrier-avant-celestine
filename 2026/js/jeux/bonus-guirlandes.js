/* ✨ Les guirlandes de Noël : le mini-jeu légendaire de la roue améliorée (js/roue-casino.js, case 'legende').
   Débloqué dans S.guirl = { ok: heure, niv: { numéro: 1 } }. Pour le plaisir : aucune étoile.
   Menu triche (js/admin.js) : guirMenu(1) ouvre le jeu en test (GTEST : rien n'est enregistré ni envoyé au suivi).
   Chaque niveau est une décoration différente à illuminer (GUIRN : sapin, bougie, cadeau, boule, étoile, bonhomme de
   neige, cœur du bracelet, chocolat chaud, maison, tour Eiffel, Fourvière, notre sapin) : ses cases suivent sa forme
   (f, lue par gForme ; les sapins par gMasque), la prise est sa case P.
   On touche un morceau de câble pour le tourner d'un quart de tour ; le courant part de la prise et une couleur
   arc-en-ciel défile dans les câbles branchés (gTeinte), jusqu'aux ampoules. Quand tout est allumé : vague de lumière,
   la décoration s'illumine (son dessin allumé apparaît en fondu) et rayonne depuis son point pt, paillettes.
   Tout est dessiné dans un seul canvas, image par image (gDessin()) : le fond (la décoration, éteinte et allumée) est
   préparé une fois par niveau (gFond(), dessins d dans GUIRN, gSapin pour les sapins), les ampoules, leurs halos et la
   prise sont de petites images préparées une fois (gSprites()). Une case = des bits de connexion (1 haut, 2 droite,
   4 bas, 8 gauche). Le menu montre chaque décoration avec ses vrais câbles (gApercu, images en cache GAPC).
   Musique : choisie dans sa playlist, jouée en discret par YTM.discret() (sans le lecteur à l'écran), voir plus bas
   « la musique du jeu » ; rien n'est ajouté au site.
   12 niveaux fixes : chacun est un arbre de câbles tiré avec une graine fixe (guirFab), puis chaque pièce est tournée au
   hasard. */
// « Last Nite », cherchée par son nom : la première chanson jouée au tout premier lancement (gLastNite)
const GUIRMUS = /last ?nite|last ?night/;
// couleurs des ampoules : [verre allumé, cœur clair, verre éteint]
const GCOL = [
  ['#ff3048', '#ffd0d6', '#5a1822'],
  ['#ffb81c', '#fff4c8', '#5a4214'],
  ['#2fd27a', '#d8ffe8', '#14452a'],
  ['#3a9cff', '#d6ecff', '#162e52'],
  ['#ff6ab8', '#ffe0f0', '#521a3c'],
  ['#a46cff', '#ece0ff', '#2e1c52'],
  ['#ff7a1c', '#ffe2c8', '#522610'],
];
const gRot = (m) => ((m << 1) | (m >> 3)) & 15; // un quart de tour dans le sens des aiguilles
const gBits = (m) => [1, 2, 4, 8].filter((b) => m & b).length;
const GDIR = [
  [1, 0, -1, 4],
  [2, 1, 0, 8],
  [4, 0, 1, 1],
  [8, -1, 0, 2],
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
// les 12 décorations à illuminer, chacune sa forme : f = les rangées de cases (# = un morceau de câble, P = la prise,
// 'sapin' = la forme du sapin), pt = le point qui rayonne à la victoire (en cases), gl = la couleur de sa lumière,
// d = son dessin (g est déjà en unités de case : x de 0 à M, y de 0 à R ; on = illuminée ou pas)
const GUIRN = [
  { nom: 'Le petit sapin du bureau', t: '#24304a', M: 5, R: 4, f: 'sapin', gl: '#ffd86a' },
  {
    nom: 'La bougie de l’Avent',
    t: '#2e2238',
    f: ['..#..', '..#..', '.###.', '.###.', '.###.', '.###.', '##P##'],
    pt: [2.5, 0.7],
    gl: '#ffb84a',
    d: (g, on) => {
      // la coupelle dorée
      gEll(g, 2.5, 6.6, 2.9, 0.62, gLin(g, 0, 6, 0, 7.3, on ? ['#ffe08a', '#b07a1c'] : ['#6a5a3a', '#3a3020']));
      // la bougie et ses coulures de cire
      gRect(
        g,
        0.75,
        1.75,
        3.5,
        4.75,
        0.3,
        gLin(g, 0.75, 0, 4.25, 0, on ? ['#e03a50', '#ff6a7a', '#b0203a'] : ['#4a1a24', '#6a2a34', '#3a1420']),
      );
      g.fillStyle = on ? '#fff2e8' : '#8a7a80';
      g.beginPath();
      g.moveTo(0.75, 2.0);
      for (let k = 0; k <= 7; k++) g.lineTo(0.75 + k * 0.5, 2.0 + (k % 2 ? 0.25 + (k % 3) * 0.3 : 0.05));
      g.lineTo(4.25, 1.75);
      g.lineTo(0.75, 1.75);
      g.fill();
      g.strokeStyle = '#1a1210';
      g.lineWidth = 0.08;
      g.beginPath();
      g.moveTo(2.5, 1.75);
      g.lineTo(2.5, 1.35);
      g.stroke();
      // la flamme : allumée, ou juste un filet de fumée
      if (on) {
        gGlow(g, 2.5, 0.8, 1.8, '#ffb84a');
        g.beginPath();
        g.moveTo(2.5, -0.5);
        g.bezierCurveTo(3.3, 0.5, 3.1, 1.4, 2.5, 1.45);
        g.bezierCurveTo(1.9, 1.4, 1.7, 0.5, 2.5, -0.5);
        g.fillStyle = gRad(g, 2.5, 1.0, 0, 1.2, ['#fff', '#ffe27a', '#ff8a1c']);
        g.fill();
      } else {
        g.strokeStyle = 'rgba(200,210,230,.25)';
        g.lineWidth = 0.1;
        g.beginPath();
        g.moveTo(2.5, 1.3);
        g.bezierCurveTo(2.2, 0.8, 2.8, 0.4, 2.4, -0.3);
        g.stroke();
      }
    },
  },
  {
    nom: 'Le cadeau de Célestine',
    t: '#22304a',
    f: ['.#..#.', '######', '######', '######', '######', '##P###'],
    pt: [3, 0.9],
    gl: '#ffd24a',
    d: (g, on) => {
      gRect(g, 0.1, 1.6, 5.8, 4.55, 0.15, gLin(g, 0, 0, 6, 0, on ? ['#2e5ad0', '#4a7aff', '#2448b0'] : ['#16223e', '#1e2c4e', '#121a30']));
      gRect(g, -0.15, 0.95, 6.3, 0.95, 0.15, on ? '#3a6ae0' : '#1a2848');
      const rub = on ? '#ffd24a' : '#5a4e2a';
      g.fillStyle = rub;
      g.fillRect(2.62, 0.95, 0.76, 5.2);
      g.fillRect(-0.15, 3.3, 6.3, 0.6);
      // le nœud : deux boucles et deux pans
      g.lineWidth = 0.38;
      g.strokeStyle = rub;
      g.beginPath();
      g.ellipse(1.75, 0.45, 1.2, 0.6, -0.25, 0, 7);
      g.stroke();
      g.beginPath();
      g.ellipse(4.25, 0.45, 1.2, 0.6, 0.25, 0, 7);
      g.stroke();
      gEll(g, 3, 0.95, 0.45, 0.4, rub);
      if (on) ((g.fillStyle = 'rgba(255,255,255,.18)'), g.fillRect(0.1, 1.9, 1.2, 4.2));
    },
  },
  {
    nom: 'La boule du sapin',
    t: '#3a2236',
    f: ['...P...', '..###..', '.#####.', '#######', '#######', '.#####.', '..###..'],
    pt: [3.5, 4.1],
    gl: '#ff5a7a',
    d: (g, on) => {
      g.strokeStyle = on ? '#e8d6a0' : '#5a5040';
      g.lineWidth = 0.1;
      g.beginPath();
      g.arc(3.5, -0.15, 0.4, 0, 7);
      g.stroke();
      g.beginPath();
      g.arc(3.5, 4.05, 3.55, 0, 7);
      g.fillStyle = gRad(g, 2.4, 2.8, 0.3, 4.2, on ? ['#ffb0c0', '#e0284a', '#7a0c22'] : ['#4a2030', '#2e0e1a', '#16060c']);
      g.fill();
      // une frise dorée et des flocons
      g.save();
      g.clip();
      g.fillStyle = on ? '#ffd24a' : '#4a3e20';
      g.fillRect(-1, 3.6, 9, 0.35);
      g.fillRect(-1, 4.6, 9, 0.12);
      g.strokeStyle = on ? '#fff' : '#5a4050';
      g.lineWidth = 0.08;
      [
        [1.6, 2.4],
        [5.4, 2.6],
        [2.6, 6.0],
        [4.8, 6.1],
      ].forEach(([x, y]) => {
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI) / 3;
          g.beginPath();
          g.moveTo(x - Math.cos(a) * 0.35, y - Math.sin(a) * 0.35);
          g.lineTo(x + Math.cos(a) * 0.35, y + Math.sin(a) * 0.35);
          g.stroke();
        }
      });
      g.restore();
      gRect(
        g,
        2.4,
        0.25,
        2.2,
        1.0,
        0.15,
        gLin(g, 2.4, 0, 4.6, 0, on ? ['#8a8f9a', '#f4f6fa', '#7a808a'] : ['#3a3c42', '#5a5e66', '#2e3034']),
      );
    },
  },
  {
    nom: 'L’étoile du berger',
    t: '#1e2444',
    f: ['...#...', '...#...', '#######', '.##P##.', '..###..', '.##.##.', '.#...#.'],
    pt: [3.5, 3.4],
    gl: '#ffe27a',
    d: (g, on) => {
      g.beginPath();
      for (let k = 0; k < 10; k++) {
        const a = -Math.PI / 2 + (k * Math.PI) / 5,
          r = k % 2 ? 1.75 : 4.2;
        g.lineTo(3.5 + Math.cos(a) * r, 3.75 + Math.sin(a) * r);
      }
      g.closePath();
      g.fillStyle = gRad(g, 3.5, 3.6, 0.2, 4.2, on ? ['#fffbe0', '#ffd24a', '#c88a10'] : ['#5a5030', '#3a3218', '#22200e']);
      g.fill();
      g.strokeStyle = on ? '#fff4c0' : '#4a4020';
      g.lineWidth = 0.1;
      g.stroke();
      // les arêtes de l'étoile, comme taillée
      g.strokeStyle = on ? 'rgba(255,255,255,.5)' : 'rgba(0,0,0,.3)';
      g.lineWidth = 0.05;
      for (let k = 0; k < 10; k += 2) {
        const a = -Math.PI / 2 + (k * Math.PI) / 5;
        g.beginPath();
        g.moveTo(3.5, 3.75);
        g.lineTo(3.5 + Math.cos(a) * 4.2, 3.75 + Math.sin(a) * 4.2);
        g.stroke();
      }
    },
  },
  {
    nom: 'Le bonhomme de neige',
    t: '#1e3040',
    f: ['..###..', '.#####.', '.#####.', '..###..', '.#####.', '#######', '#######', '#######', '.##P##.'],
    pt: [3.5, 1.5],
    gl: '#bfe4ff',
    d: (g, on) => {
      const neige = (c) =>
        gRad(g, c[0] - 0.8, c[1] - 0.9, 0.2, c[2] * 1.3, on ? ['#ffffff', '#e8f2ff', '#a8bcd6'] : ['#5a6478', '#3a4458', '#1e2638']);
      g.beginPath();
      g.arc(3.5, 6.35, 3.3, 0, 7);
      g.fillStyle = neige([3.5, 6.35, 3.3]);
      g.fill();
      g.beginPath();
      g.arc(3.5, 1.65, 2.0, 0, 7);
      g.fillStyle = neige([3.5, 1.65, 2.0]);
      g.fill();
      // l'écharpe, le chapeau, les yeux, la carotte, les boutons
      const ech = on ? '#e0283c' : '#4a1a20';
      gRect(g, 1.6, 3.15, 3.8, 0.7, 0.3, ech);
      gRect(g, 4.3, 3.4, 0.7, 1.9, 0.25, ech);
      g.fillStyle = '#151518';
      g.fillRect(1.9, -0.05, 3.2, 0.32);
      g.fillRect(2.4, -1.15, 2.2, 1.2);
      g.fillStyle = ech;
      g.fillRect(2.4, -0.35, 2.2, 0.28);
      [
        [2.8, 1.35],
        [4.2, 1.35],
        [3.5, 5.0],
        [3.5, 6.1],
        [3.5, 7.2],
      ].forEach(([x, y]) => gEll(g, x, y, 0.2, 0.2, '#151518'));
      g.fillStyle = on ? '#ff8a1c' : '#5a3418';
      g.beginPath();
      g.moveTo(3.5, 1.75);
      g.lineTo(4.9, 2.05);
      g.lineTo(3.5, 2.25);
      g.fill();
    },
  },
  {
    nom: 'Le cœur du bracelet',
    t: '#3a1e34',
    f: ['.##...##.', '####.####', '#########', '#########', '.#######.', '..#####..', '...###...', '....P....'],
    pt: [4.5, 3.4],
    gl: '#ff6ab8',
    d: (g, on) => {
      g.beginPath();
      g.moveTo(4.5, 8.3);
      g.bezierCurveTo(0.6, 5.8, -0.9, 3.1, 0.0, 1.3);
      g.bezierCurveTo(0.9, -0.6, 3.7, -0.6, 4.5, 1.6);
      g.bezierCurveTo(5.3, -0.6, 8.1, -0.6, 9.0, 1.3);
      g.bezierCurveTo(9.9, 3.1, 8.4, 5.8, 4.5, 8.3);
      g.closePath();
      g.fillStyle = gRad(g, 3.0, 2.2, 0.2, 6.5, on ? ['#fff0f8', '#ff8ac8', '#d02a80'] : ['#4a2a3c', '#3a1a2c', '#1e0c18']);
      g.fill();
      g.strokeStyle = on ? '#ffd86a' : '#4a3a20';
      g.lineWidth = 0.18;
      g.stroke();
      // les facettes du cœur taillé, et les griffes dorées
      g.strokeStyle = on ? 'rgba(255,255,255,.45)' : 'rgba(0,0,0,.25)';
      g.lineWidth = 0.05;
      [
        [4.5, 1.6, 4.5, 8.3],
        [4.5, 3.6, 0.2, 1.6],
        [4.5, 3.6, 8.8, 1.6],
        [4.5, 3.6, 1.8, 5.6],
        [4.5, 3.6, 7.2, 5.6],
        [2.3, 0.3, 4.5, 3.6],
        [6.7, 0.3, 4.5, 3.6],
      ].forEach(([a, b, c, d]) => (g.beginPath(), g.moveTo(a, b), g.lineTo(c, d), g.stroke()));
      [
        [0.1, 1.3],
        [8.9, 1.3],
        [4.5, 8.2],
        [4.5, 1.65],
      ].forEach(([x, y]) => gEll(g, x, y, 0.28, 0.28, on ? '#ffd86a' : '#5a4a24'));
    },
  },
  {
    nom: 'Le chocolat chaud',
    t: '#3a2a26',
    f: ['.#.#.#.', '.#.#.#.', '######.', '#######', '#######', '######.', '.#####.', '###P###'],
    pt: [3, 1.0],
    gl: '#ffc48a',
    d: (g, on) => {
      gEll(g, 3.3, 7.55, 3.8, 0.65, gLin(g, 0, 7, 0, 8.2, on ? ['#ffffff', '#c8c0b8'] : ['#4a4a52', '#2a2a30']));
      // l'anse
      g.strokeStyle = on ? '#f2e6d0' : '#4a4448';
      g.lineWidth = 0.45;
      g.beginPath();
      g.ellipse(6.1, 4.2, 0.95, 1.2, 0, -1.4, 1.4);
      g.stroke();
      g.beginPath();
      g.moveTo(0, 2.1);
      g.lineTo(6.1, 2.1);
      g.lineTo(5.9, 6.0);
      g.quadraticCurveTo(5.8, 7.2, 4.6, 7.2);
      g.lineTo(1.4, 7.2);
      g.quadraticCurveTo(0.2, 7.2, 0.1, 6.0);
      g.closePath();
      g.fillStyle = gLin(g, 0, 0, 6.1, 0, on ? ['#e8d8c0', '#fff8ec', '#d0bea4'] : ['#3a3438', '#4a4448', '#2a2428']);
      g.fill();
      g.fillStyle = on ? '#d8283c' : '#3a1a20';
      g.fillRect(0.05, 3.4, 6.0, 0.5);
      gEll(g, 3.05, 2.15, 3.05, 0.42, on ? '#6a3416' : '#2a1a14');
      // la vapeur
      g.strokeStyle = on ? 'rgba(255,255,255,.65)' : 'rgba(200,200,220,.15)';
      g.lineWidth = 0.14;
      g.lineCap = 'round';
      [1.5, 3.5, 5.5].forEach((x) => {
        g.beginPath();
        g.moveTo(x, 1.8);
        g.bezierCurveTo(x - 0.5, 1.2, x + 0.5, 0.7, x, -0.2);
        g.stroke();
      });
    },
  },
  {
    nom: 'Notre petite maison',
    t: '#2a2440',
    f: ['....#....', '...###...', '..#####..', '.#######.', '#########', '.#######.', '.#######.', '.###P###.'],
    pt: [4.5, 6.4],
    gl: '#ffd27a',
    d: (g, on) => {
      gRect(g, 6.1, 0.6, 0.9, 2.4, 0.05, on ? '#8a4a3a' : '#2e2028');
      gRect(g, 0.55, 4.3, 7.9, 3.85, 0.1, gLin(g, 0, 4, 0, 8, on ? ['#d8a46a', '#a8743e'] : ['#3a2e30', '#261e22']));
      // les fenêtres et la porte
      const fen = on ? '#ffe08a' : '#141a2e';
      [
        [1.4, 5.0],
        [6.0, 5.0],
      ].forEach(([x, y]) => {
        if (on) gGlow(g, x + 0.8, y + 0.7, 1.6, '#ffc84a');
        gRect(g, x, y, 1.6, 1.4, 0.1, fen);
        g.strokeStyle = on ? '#8a4a2a' : '#2a2026';
        g.lineWidth = 0.1;
        g.strokeRect(x, y, 1.6, 1.4);
        g.beginPath();
        g.moveTo(x + 0.8, y);
        g.lineTo(x + 0.8, y + 1.4);
        g.moveTo(x, y + 0.7);
        g.lineTo(x + 1.6, y + 0.7);
        g.stroke();
      });
      gRect(g, 3.7, 6.0, 1.6, 2.15, 0.3, on ? '#7a2a1e' : '#2a1618');
      // le toit enneigé
      g.beginPath();
      g.moveTo(4.5, -0.4);
      g.lineTo(9.4, 4.9);
      g.lineTo(-0.4, 4.9);
      g.closePath();
      g.fillStyle = gLin(g, 0, 0, 0, 5, on ? ['#c84a3a', '#8a2a22'] : ['#3a2228', '#24141a']);
      g.fill();
      g.strokeStyle = on ? '#ffffff' : '#7a8498';
      g.lineWidth = 0.32;
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(-0.4, 4.9);
      g.lineTo(4.5, -0.4);
      g.lineTo(9.4, 4.9);
      g.stroke();
    },
  },
  {
    nom: 'La tour Eiffel',
    t: '#22263e',
    f: ['...#...', '...#...', '...#...', '..###..', '..###..', '.#####.', '.#####.', '.##.##.', '##...##', '#P...##'],
    pt: [3.5, -0.6],
    gl: '#ffc44a',
    d: (g, on) => {
      // la silhouette : antenne, sommet, 2e étage, 1er étage, les quatre pieds et la grande arche
      const tour = () => {
        const D = [
          ['l', 3.55, -0.3], ['l', 3.75, -0.3], ['l', 3.75, 0.1], ['l', 3.62, 0.1],
          ['q', 3.7, 2.0, 4.1, 3.0], ['l', 4.45, 3.0], ['l', 4.45, 3.3], ['l', 4.2, 3.3],
          ['q', 4.35, 4.8, 4.95, 5.6], ['l', 5.7, 5.6], ['l', 5.7, 6.1], ['l', 5.45, 6.1],
          ['q', 5.6, 8.6, 7.1, 10.0], ['l', 5.25, 10.0], ['q', 4.9, 7.5, 3.5, 7.35]
        ];
        g.beginPath();
        g.moveTo(3.5, -1.1);
        // le côté droit, puis le même en miroir pour le côté gauche
        D.forEach(([k, a, b, c, d]) => (k == 'l' ? g.lineTo(a, b) : g.quadraticCurveTo(a, b, c, d)));
        const m = x => 7 - x;
        [...D].reverse().forEach(([k, a, b], i, A) => {
          const prev = A[i + 1] ? (A[i + 1][0] == 'l' ? [A[i + 1][1], A[i + 1][2]] : [A[i + 1][3], A[i + 1][4]]) : [3.5, -1.1];
          if (k == 'l') g.lineTo(m(prev[0]), prev[1]);
          else g.quadraticCurveTo(m(a), b, m(prev[0]), prev[1]);
        });
        g.closePath();
      };
      tour();
      g.fillStyle = gLin(g, 0, -1, 0, 10, on ? ['#ffe9a8', '#f0b040', '#c27a18'] : ['#4a3c30', '#3a2e24', '#261c16']);
      g.fill();
      // le treillis de fer, dans la silhouette
      g.save();
      tour();
      g.clip();
      g.strokeStyle = on ? 'rgba(120,60,0,.5)' : 'rgba(10,6,4,.6)';
      g.lineWidth = 0.035;
      for (let k = -14; k < 14; k += 0.45) {
        g.beginPath();
        g.moveTo(3.5 + k, -1.2);
        g.lineTo(3.5 + k + 7, 10.2);
        g.moveTo(3.5 + k, -1.2);
        g.lineTo(3.5 + k - 7, 10.2);
        g.stroke();
      }
      // les montants des pieds, plus sombres au milieu
      g.fillStyle = on ? 'rgba(140,70,0,.18)' : 'rgba(0,0,0,.25)';
      g.fillRect(3.15, -1.2, 0.7, 11.4);
      g.restore();
      // les étages : barres pleines, avec la rambarde et les petites arcades sous le 1er
      const etage = (x, y, w, h) => {
        gRect(g, x, y, w, h, 0.04, on ? '#ffd56a' : '#5a4a3a');
        g.fillStyle = on ? '#fff3c4' : '#7a6650';
        g.fillRect(x, y, w, 0.07);
      };
      etage(3.25, -0.3, 0.5, 0.4);
      etage(2.55, 3.0, 1.9, 0.3);
      etage(1.3, 5.6, 4.4, 0.5);
      g.strokeStyle = on ? '#ffe9a8' : '#4a3c30';
      g.lineWidth = 0.06;
      for (let x = 1.45; x < 5.4; x += 0.5) {
        g.beginPath();
        g.arc(x + 0.25, 6.15, 0.22, 0, Math.PI);
        g.stroke();
      }
      g.lineWidth = 0.09;
      g.beginPath();
      g.moveTo(1.8, 9.95);
      g.quadraticCurveTo(2.1, 7.6, 3.5, 7.45);
      g.quadraticCurveTo(4.9, 7.6, 5.2, 9.95);
      g.stroke();
      // illuminée : elle scintille de petites lumières blanches
      if (on) {
        g.save();
        tour();
        g.clip();
        for (let k = 0; k < 90; k++) {
          const x = ((k * 61) % 89) / 10 - 0.9,
            y = ((k * 37) % 113) / 10 - 1;
          g.globalAlpha = 0.5 + ((k * 7) % 5) / 10;
          gEll(g, x, y, 0.055, 0.055, '#fff');
        }
        g.restore();
      }
    },
  },
  {
    nom: 'La basilique de Fourvière',
    t: '#2a2444',
    f: ['....#....', '#...#...#', '##.###.##', '##.###.##', '#########', '#########', '##.###.##', '##.###.##', '####P####'],
    pt: [4.5, -0.9],
    gl: '#ffd78a',
    d: (g, on) => {
      const pierre = (x0, x1) =>
          gLin(g, x0, 0, x1, 0, on ? ['#b88a4e', '#f0cf8e', '#dcb070', '#9a6e36'] : ['#2c3044', '#4a5068', '#3e4458', '#262a3a']),
        trait = on ? 'rgba(110,70,30,.6)' : 'rgba(10,12,20,.55)',
        fen = on ? '#ffd36a' : '#141826',
        lum = (x, y, w, h) => {
          if (on) gGlow(g, x + w / 2, y + h / 2, Math.max(w, h) * 0.7, '#ff9a2a');
          // une fenêtre haute, cintrée en haut
          g.beginPath();
          g.moveTo(x, y + h);
          g.lineTo(x, y + w / 2);
          g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
          g.lineTo(x + w, y + h);
          g.closePath();
          g.fillStyle = fen;
          g.fill();
        };
      // le clocher de la Vierge, derrière le fronton, avec son dôme et la statue dorée
      gRect(g, 4.12, -0.15, 0.76, 2.2, 0.03, pierre(4.12, 4.88));
      lum(4.33, 0.35, 0.34, 0.9);
      g.beginPath();
      g.arc(4.5, -0.15, 0.42, Math.PI, 0);
      g.fillStyle = on ? '#d8c08a' : '#3a3e52';
      g.fill();
      if (on) gGlow(g, 4.5, -0.95, 0.9, '#ffd24a');
      g.fillStyle = on ? '#ffd24a' : '#5a5030';
      g.beginPath();
      g.moveTo(4.5, -1.25);
      g.quadraticCurveTo(4.72, -0.85, 4.66, -0.5);
      g.lineTo(4.34, -0.5);
      g.quadraticCurveTo(4.28, -0.85, 4.5, -1.25);
      g.fill();
      gEll(g, 4.5, -1.3, 0.11, 0.11, g.fillStyle);
      // la nef au milieu, avec son fronton triangulaire et sa grande baie
      gRect(g, 1.9, 3.3, 5.2, 5.8, 0, pierre(1.9, 7.1));
      g.beginPath();
      g.moveTo(2.1, 3.4);
      g.lineTo(4.5, 1.55);
      g.lineTo(6.9, 3.4);
      g.closePath();
      g.fillStyle = pierre(2.1, 6.9);
      g.fill();
      g.strokeStyle = trait;
      g.lineWidth = 0.07;
      g.stroke();
      g.beginPath();
      g.moveTo(2.6, 3.15);
      g.lineTo(4.5, 1.9);
      g.lineTo(6.4, 3.15);
      g.stroke();
      gEll(g, 4.5, 2.75, 0.32, 0.32, fen);
      lum(3.55, 3.75, 1.9, 1.75);
      g.strokeStyle = on ? '#c89a50' : '#2a2e40';
      g.lineWidth = 0.06;
      for (let x = 3.93; x < 5.4; x += 0.38) (g.beginPath(), g.moveTo(x, 4.5), g.lineTo(x, 5.5), g.stroke());
      // le portique : quatre colonnes, trois arches, le toit du porche
      gRect(g, 1.95, 5.7, 5.1, 0.38, 0.03, on ? '#e8c890' : '#454b62');
      [2.35, 3.55, 5.05, 6.25].forEach((x) => {
        gRect(g, x, 6.08, 0.4, 2.92, 0.05, pierre(x, x + 0.4));
        g.fillStyle = trait;
        g.fillRect(x - 0.05, 6.08, 0.5, 0.12);
      });
      [
        [2.75, 0.8],
        [3.95, 1.1],
        [5.45, 0.8],
      ].forEach(([x, w]) => lum(x, 6.55, w, 2.45));
      // les quatre tours (deux de chaque côté, on en voit une devant) : pans éclairés, créneaux, fenêtres
      [
        [-0.15, 2.0],
        [7.0, 9.15],
      ].forEach(([a, b]) => {
        const w = b - a;
        gRect(g, a, 1.05, w, 8.0, 0.02, pierre(a, b));
        g.fillStyle = on ? 'rgba(140,90,30,.16)' : 'rgba(0,0,0,.28)';
        g.fillRect(a, 1.05, w * 0.22, 8.0);
        g.fillRect(b - w * 0.22, 1.05, w * 0.22, 8.0);
        // la corniche et les créneaux
        gRect(g, a - 0.1, 0.95, w + 0.2, 0.28, 0.02, on ? '#e8c890' : '#454b62');
        g.fillStyle = pierre(a, b);
        for (let k = 0; k < 5; k++) g.fillRect(a + k * (w / 4.5), 0.55, w / 9, 0.42);
        g.strokeStyle = trait;
        g.lineWidth = 0.05;
        [3.3, 5.6].forEach((y) => (g.beginPath(), g.moveTo(a, y), g.lineTo(b, y), g.stroke()));
        [
          [1.65, 1.35],
          [3.75, 1.5],
          [6.1, 2.2],
        ].forEach(([y, h]) => {
          lum(a + w * 0.28, y, w * 0.16, h);
          lum(a + w * 0.56, y, w * 0.16, h);
        });
      });
      // le parvis
      gRect(g, -0.4, 9.0, 9.8, 0.25, 0.02, on ? '#d0aa70' : '#30344a');
      gRect(g, -0.6, 9.22, 10.2, 0.25, 0.02, on ? '#b89058' : '#262a3c');
    },
  },
  { nom: 'Notre sapin', t: '#3a2030', M: 9, R: 11, f: 'sapin', gl: '#ffd86a' },
];
// petits outils de dessin (en unités de case)
const gLin = (g, x0, y0, x1, y1, C) => {
  const d = g.createLinearGradient(x0, y0, x1, y1);
  C.forEach((c, i) => d.addColorStop(i / (C.length - 1), c));
  return d;
};
const gRad = (g, x, y, r0, r1, C) => {
  const d = g.createRadialGradient(x, y, r0, x, y, r1);
  C.forEach((c, i) => d.addColorStop(i / (C.length - 1), c));
  return d;
};
function gRect(g, x, y, w, h, r, f) {
  g.beginPath();
  if (g.roundRect) g.roundRect(x, y, w, h, r);
  else g.rect(x, y, w, h);
  g.fillStyle = f;
  g.fill();
}
function gEll(g, x, y, rx, ry, f) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, 7);
  g.fillStyle = f;
  g.fill();
}
function gGlow(g, x, y, r, c) {
  g.save();
  g.globalCompositeOperation = 'lighter';
  g.fillStyle = gRad(g, x, y, 0, r, [c + 'aa', c + '33', c + '00']);
  g.fillRect(x - r, y - r, 2 * r, 2 * r);
  g.restore();
}
// la forme d'un niveau : taille, cases, prise
function gForme(n) {
  const T = GUIRN[n];
  if (T.f == 'sapin') {
    const ok = gMasque(T.M, T.R);
    return { M: T.M, R: T.R, ok, src: (T.R - 1) * T.M + (T.M - 1) / 2 };
  }
  const R = T.f.length,
    M = T.f[0].length,
    ok = [],
    L = T.f.join('');
  for (const ch of L) ok.push(ch != '.');
  return { M, R, ok, src: L.indexOf('P') };
}
const gPt = (n) => GUIRN[n].pt || [GUIRN[n].M / 2, -0.78];
// fabrique le niveau n : la forme, la solution (bits de chaque case), la prise (en bas au milieu), les tours de départ
function guirFab(n) {
  const { M, R, ok, src } = gForme(n);
  let g = 1234567 + n * 7919;
  const rnd = () => (g = (g * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const sol = new Array(M * R).fill(0),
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
  GTEST = null; // le mode test du menu triche : ses niveaux réussis, gardés seulement le temps du test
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
const gMasq = (i) => {
  let m = GJ.sol[i];
  for (let k = 0; k < GJ.rc[i] % 4; k++) m = gRot(m);
  return m;
};
const gFeuille = (i) => gBits(GJ.sol[i]) == 1 && i != GJ.src;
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
      if (m & b && x >= 0 && y >= 0 && x < M && y < R && ok[t] && !D.has(t) && gMasq(t) & ob) (D.set(t, D.get(c) + 1), f.push(t));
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
  const verre = (g) => {
    g.beginPath();
    g.moveTo(60, 52);
    g.bezierCurveTo(96, 56, 104, 100, 86, 126);
    g.bezierCurveTo(78, 138, 68, 150, 60, 156);
    g.bezierCurveTo(52, 150, 42, 138, 34, 126);
    g.bezierCurveTo(16, 100, 24, 56, 60, 52);
    g.closePath();
  };
  const culot = (g) => {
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
    [28, 37, 46].forEach((y) => (g.beginPath(), g.moveTo(42, y), g.lineTo(78, y), g.stroke()));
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
      mk(120, 160, (g) => {
        verre(g);
        const d = g.createRadialGradient(50, 84, 4, 60, 100, 64);
        d.addColorStop(0, c + 'aa');
        d.addColorStop(0.5, o);
        d.addColorStop(1, '#07080f');
        g.fillStyle = d;
        g.fill();
        reflet(g, 0.35);
        culot(g);
      }),
    ),
    on: GCOL.map(([c, l]) =>
      mk(120, 160, (g) => {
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
      }),
    ),
    halo: GCOL.map(([c]) =>
      mk(200, 200, (g) => {
        const d = g.createRadialGradient(100, 100, 0, 100, 100, 100);
        d.addColorStop(0, c + 'cc');
        d.addColorStop(0.3, c + '55');
        d.addColorStop(1, c + '00');
        g.fillStyle = d;
        g.fillRect(0, 0, 200, 200);
      }),
    ),
    // la prise murale, crème, avec son voyant vert
    prise: mk(120, 120, (g) => {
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
      [44, 72].forEach((x) => (g.beginPath(), g.arc(x, 58, 6, 0, 7), g.fill()));
      g.fillStyle = '#4ee08a';
      g.beginPath();
      g.arc(58, 84, 4, 0, 7);
      g.fill();
    }),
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
// le fond du niveau (on = la version illuminée, fondue par-dessus à la victoire), préparé une fois
function gFond(G, dpr, on, J = GJ) {
  const { M, R, ok, n } = J,
    { s, w, h, x0, y0 } = G,
    T = GUIRN[n],
    c = document.createElement('canvas');
  c.width = Math.round(w * dpr);
  c.height = Math.round(h * dpr);
  const g = c.getContext('2d');
  g.scale(dpr, dpr);
  if (T.f == 'sapin') gSapin(g, G, J, on);
  else {
    g.save();
    g.translate(x0, y0);
    g.scale(s, s);
    // la neige au sol, et à la victoire un grand halo de sa couleur derrière
    gEll(g, M / 2, R + 0.55, M / 2 + 0.6, 0.5, 'rgba(220,235,255,.13)');
    if (on) {
      // un halo ovale qui s'éteint avant les bords de l'image (sinon on voit son cadre)
      const W = M / 2 + 0.3,
        H = (R + 2.9) / 2;
      g.save();
      g.translate(M / 2, (R + 0.4) / 2);
      g.scale(1, H / W);
      gGlow(g, 0, 0, W, T.gl);
      g.restore();
    }
    T.d(g, on);
    g.restore();
  }
  // une petite marque sous chaque case : on voit où sont les morceaux à tourner
  for (let i = 0; i < M * R; i++) {
    if (!ok[i]) continue;
    g.fillStyle = on ? 'rgba(0,0,0,.14)' : 'rgba(0,0,0,.26)';
    g.beginPath();
    g.arc(x0 + ((i % M) + 0.5) * s, y0 + (Math.floor(i / M) + 0.5) * s, s * 0.4, 0, 7);
    g.fill();
  }
  return c;
}
// le sapin : tapis, tronc, cadeaux, étages avec aiguilles et neige, étoile au sommet (allumée si on)
function gSapin(g, G, J, on) {
  const { M, R, ok } = J,
    { s, w, y0 } = G;
  let gr = 98765 + J.n * 131;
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
    [2.2, 0.55, '#ffd24a', '#c8283c'],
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
  // l'étoile du sommet
  const sx = w / 2,
    sy = y0 - s * 0.78,
    r = s * 0.44;
  g.beginPath();
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5,
      rr = k % 2 ? r * 0.45 : r;
    g.lineTo(sx + Math.cos(a) * rr, sy + Math.sin(a) * rr);
  }
  g.closePath();
  const sg = g.createLinearGradient(0, sy - r, 0, sy + r);
  sg.addColorStop(0, on ? '#fff6c8' : '#8a7a4a');
  sg.addColorStop(1, on ? '#ffb81c' : '#5a4a26');
  g.fillStyle = sg;
  g.fill();
  g.strokeStyle = on ? '#fff2b0' : '#3a3018';
  g.lineWidth = 2;
  g.stroke();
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
  // à la victoire, la décoration illuminée apparaît en fondu (sous les câbles)
  if (fin >= 0) {
    g.globalAlpha = Math.min(1, Math.max(0, fin - GJ.dmax * 0.07 - 0.2) / 0.5);
    g.drawImage(GJ.fond1, 0, 0, w, h);
    g.globalAlpha = 1;
  }
  // 1. les câbles (sous les ampoules)
  for (let i = 0; i < M * R; i++) {
    if (!ok[i]) continue;
    // la rotation affichée rejoint la vraie, avec un petit rebond
    const cible = GJ.rc[i] * 90;
    GJ.v[i] = (GJ.v[i] + (cible - GJ.a[i]) * 0.09) * 0.74;
    GJ.a[i] += GJ.v[i];
    if (Math.abs(cible - GJ.a[i]) < 0.3 && Math.abs(GJ.v[i]) < 0.3) ((GJ.a[i] = cible), (GJ.v[i] = 0));
    const [x, y] = gCentre(G, i),
      allume = D.has(i),
      d = D.get(i) || 0,
      feu = gFeuille(i),
      bras = [1, 2, 4, 8].filter((b) => sol[i] & b),
      L = s * 0.52,
      L0 = feu ? s * 0.3 : 0;
    g.save();
    g.translate(x, y);
    g.rotate((GJ.a[i] * Math.PI) / 180);
    g.lineCap = 'butt';
    bras.forEach((b) => {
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
      if (!allume) ((g.strokeStyle = '#2c6a42'), (g.lineWidth = 2), g.stroke());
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
      b = [1, 2, 4, 8].find((v) => sol[i] & v),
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
  // 3. à la victoire : la décoration s'illumine (son fond allumé apparaît en fondu) et rayonne
  {
    const fe = fin >= 0 ? Math.min(1, Math.max(0, fin - GJ.dmax * 0.07 - 0.2) / 0.5) : 0;
    if (fe > 0) {
      const [px, py] = gPt(GJ.n),
        sx = G.x0 + px * s,
        sy = G.y0 + py * s;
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
  }
  // 4. les paillettes de la victoire
  if (GJ.pail.length) {
    GJ.pail = GJ.pail.filter((p) => now - p.t0 < p.vie);
    GJ.pail.forEach((p) => {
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
// aperçu du niveau dans le menu : la décoration elle-même (illuminée si elle est réussie), et par-dessus les vrais
// morceaux de câble tournés comme elle les a laissés, ceux où passe le courant en couleur, les ampoules et la prise
const GAPC = {};
function gApercu(n, on) {
  const F = guirFab(n),
    { M, R, ok, sol, src } = F,
    rc = gToursDe(n, F),
    sv = GJ,
    t = 22,
    G = { s: t, w: t * (M + 0.6), h: t * (R + 2.9), x0: 0.3 * t, y0: 1.25 * t };
  GJ = { ...F, n, rc };
  const D = gCourant(),
    q = (i, m) => {
      let x = sol[i];
      for (let k = 0; k < rc[i] % 4; k++) x = gRot(x);
      return x & m;
    };
  const ck = n + '_' + (on ? 1 : 0);
  if (!GAPC[ck])
    try {
      GAPC[ck] = gFond(G, 2, on ? 1 : 0, GJ).toDataURL();
    } catch (_) {
      GAPC[ck] = '';
    }
  GJ = sv;
  let fils = '',
    allum = '',
    amp = '';
  ok.forEach((v, i) => {
    if (!v) return;
    const cx = G.x0 + ((i % M) + 0.5) * t,
      cy = G.y0 + (Math.floor(i / M) + 0.5) * t;
    let d = '';
    for (const [b, dx, dy] of GDIR) if (q(i, b)) d += `M${cx} ${cy}l${(dx * t) / 2} ${(dy * t) / 2}`;
    if (D.has(i)) allum += d;
    else fils += d;
    if (i == src)
      amp += `<rect x="${cx - t * 0.3}" y="${cy - t * 0.3}" width="${t * 0.6}" height="${t * 0.6}" rx="${t * 0.14}" fill="#f4eee0"/>`;
    else if (gBits(sol[i]) == 1) {
      const c = GCOL[i % GCOL.length];
      amp += `<circle cx="${cx}" cy="${cy}" r="${t * 0.24}" fill="${D.has(i) ? c[0] : c[2]}" stroke="${D.has(i) ? c[1] : '#0008'}" stroke-width="${t * 0.06}"/>`;
    }
  });
  return `<svg class="gl-ap" viewBox="0 0 ${G.w} ${G.h}">${GAPC[ck] ? `<image href="${GAPC[ck]}" width="${G.w}" height="${G.h}"/>` : ''}<path d="${fils}" stroke="#0d2a18" stroke-width="${t * 0.2}" stroke-linecap="round" fill="none"/><path d="${fils}" stroke="#4a7a5a" stroke-width="${t * 0.08}" stroke-linecap="round" fill="none"/><path d="${allum}" stroke="#ffd86a" stroke-width="${t * 0.18}" stroke-linecap="round" fill="none"/>${amp}</svg>`;
}
function guirMenu(test) {
  if (test) GTEST = GTEST || { niv: {} };
  if (!S.guirl && !GTEST) return;
  // les niveaux ont changé (des décorations différentes, plus que des sapins) : l'ancien avancement repart de zéro
  if (S.guirl && S.guirl.v != 2) ((S.guirl.niv = {}), (S.guirl.rc = {}), (S.guirl.v = 2), save());
  gStop();
  // tout premier lancement : on lui propose de choisir sa musique (le panneau s'ouvre tout seul)
  const premier = !gMusChoix().m && gChansons().length > 0;
  gMusique();
  const fait = gNiv(),
    nb = Object.keys(fait).length;
  guirCadre(
    `<p class="gl-int">Chaque décoration attend sa guirlande. Tourne les morceaux de câble pour brancher toutes les ampoules sur la prise, et elle s'illumine. Pour le plaisir, à ton rythme ✨</p>${gMusCarte()}<div class="gl-prog"><i style="width:${(nb / GUIRN.length) * 100}%"></i><span>${nb} / ${GUIRN.length} décorations illuminées</span></div><div class="gl-niv">${GUIRN.map(
      (x, n) => {
        const F = guirFab(n),
          amp = F.sol.filter((m, i) => F.ok[i] && gBits(m) == 1 && i != F.src).length;
        if (!gOuvert(n))
          // fermée : on ne voit ni la décoration ni son nom, c'est la surprise
          return `<button class="lock" onclick="toast('🔒 Illumine d’abord la décoration n°${n}')"><span class="gl-ap gl-mys">🔒</span><span class="gl-nt"><b>${n + 1}</b><small>???</small></span><i>Surprise…</i></button>`;
        return `<button style="--gc:${x.t}" class="${fait[n + 1] ? 'ok' : ''}" onclick="guirJoue(${n})">${gApercu(n, !!fait[n + 1])}<span class="gl-nt"><b>${n + 1}</b><small>${esc(x.nom)}</small></span><i>${fait[n + 1] ? '⭐ Illuminé' : amp + ' ampoules'}</i></button>`;
      },
    ).join('')}</div>`,
  );
  if (premier) setTimeout(() => gMusPanneau(1), 350);
}
/* ---------- la musique du jeu : discrète, sans le lecteur à l'écran ----------
   Elle choisit dans sa playlist (les chansons débloquées et présentes sur l'appareil) : un petit bouton 🎵 en haut à
   gauche (avec un égaliseur qui danse quand ça joue) ouvre un panneau en bas de l'écran ; la carte « Ta musique » du
   menu fait pareil. Trois façons d'écouter (GMUS.m) : 'mix' = toute la playlist mélangée, chanson après chanson
   (par défaut, en commençant par « Last Nite ») ; 'un' = une seule chanson en boucle ; 'off' = sans musique.
   Le choix est gardé dans S.guirl.mus (en test : GTEST.mus). Au tout premier lancement, le panneau s'ouvre tout seul. */
const GMUS = { on: 0, k: '', file: [] }; // on = lancée par le jeu ; k = chanson en cours ; file = l'ordre mélangé à venir
// les chansons qu'elle peut choisir : sa playlist débloquée, seulement celles présentes sur l'appareil (+ b32 si importée)
function gChansons() {
  const u = unl(),
    L = (CONTENU.playlist || []).filter(x => x.jour && x.jour <= u && YTM.has(x.jour)).map(x => {
      const s = songOf(x.jour, { t: x.titre, a: x.artiste });
      return { k: String(x.jour), t: s.t, a: s.a };
    });
  if (YTM.has('b32')) L.unshift({ k: 'b32', ...songOf('b32', { t: 'Ma musique des guirlandes', a: '' }) });
  return L;
}
const gMusChoix = () => (GTEST ? (GTEST.mus = GTEST.mus || {}) : (S.guirl.mus = S.guirl.mus || {}));
// « Last Nite » d'abord, si elle est là (b32 en priorité, sinon retrouvée par son nom de fichier)
function gLastNite(L) {
  const x = L.find(x => x.k == 'b32') || L.find(x => GUIRMUS.test(nrm(x.t + ' ' + YTM.name(x.k))));
  return x ? x.k : '';
}
// lancer une chanson précise (k), ou la suivante de la file mélangée
function gJoue(k) {
  const C = gMusChoix(),
    L = gChansons();
  if (C.m == 'off' || !L.length || S.music === false) return gMusStop();
  if (!k) {
    if (C.m == 'un' && C.k && L.some(x => x.k == C.k)) k = C.k;
    else {
      if (!GMUS.file.length) GMUS.file = shuffle(L.map(x => x.k).filter(x => x != GMUS.k));
      k = GMUS.file.shift() || L[0].k;
    }
  }
  GMUS.file = GMUS.file.filter(x => x != k);
  const ok = YTM.discret(k, C.m == 'un' ? null : () => gJoue());
  GMUS.on = ok ? 1 : 0;
  GMUS.k = ok ? k : '';
  if (ok) gMusBulle(L.find(x => x.k == k));
  gMusMaj();
}
// au lancement du jeu : la musique choisie démarre (la toute première fois, « Last Nite » puis toute la playlist)
function gMusique() {
  if (GMUS.on && !YTM.paused) return;
  const C = gMusChoix(),
    L = gChansons();
  if (!C.m) {
    C.m = 'mix';
    if (!GTEST) save();
    const ln = gLastNite(L);
    if (ln) return gJoue(ln);
  }
  if (GMUS.on && YTM.gday == GMUS.k) return;
  gJoue(C.m == 'un' ? C.k : '');
}
function gMusStop() {
  if (GMUS.on)
    try {
      YTM.stopGame();
    } catch (_) {}
  GMUS.on = 0;
  GMUS.k = '';
  gMusMaj();
}
// le petit bouton 🎵 du haut : un égaliseur qui danse quand ça joue, barré sans musique
function gMusBouton() {
  return `<button class="gl-mu" id="glmu" onclick="gMusPanneau()" aria-label="Choisir la musique"><span class="gl-eq"><i></i><i></i><i></i></span><b>🎵</b></button>`;
}
function gMusMaj() {
  const b = document.getElementById('glmu'),
    joue = GMUS.on && !YTM.paused;
  if (b) b.classList.toggle('joue', !!joue), b.classList.toggle('off', gMusChoix().m == 'off' || !GMUS.on);
  const c = document.getElementById('glmc');
  if (c) c.innerHTML = gMusCarteIn();
  const p = document.getElementById('glmp');
  if (p) p.querySelector('.gl-mp-in').innerHTML = gMusPanneauIn();
}
// la carte « Ta musique » en haut du menu
function gMusCarteIn() {
  const L = gChansons(),
    C = gMusChoix(),
    x = L.find(x => x.k == GMUS.k);
  if (!L.length) return `<span class="gl-mc-ic">🎵</span><span class="gl-mc-t"><b>Pas de musique sur cet appareil</b><small>Le fichier mystère n'y est pas encore</small></span>`;
  const ligne = C.m == 'off' ? ['Sans musique', 'Touche pour en choisir une'] : x ? [x.t, (x.a ? x.a + ' · ' : '') + (C.m == 'un' ? 'en boucle' : 'puis toute ta playlist')] : ['Ta playlist', 'Touche pour choisir'];
  return `<span class="gl-mc-ic${GMUS.on && !YTM.paused ? ' joue' : ''}"><span class="gl-eq"><i></i><i></i><i></i></span></span><span class="gl-mc-t"><b>${esc(ligne[0])}</b><small>${esc(ligne[1])}</small></span><span class="gl-mc-ch">Changer</span>`;
}
function gMusCarte() {
  return `<button class="gl-mc" id="glmc" onclick="gMusPanneau()">${gMusCarteIn()}</button>`;
}
// le panneau du bas : lecture / pause / suivante, la façon d'écouter, et la liste des chansons
function gMusPanneauIn() {
  const L = gChansons(),
    C = gMusChoix(),
    joue = GMUS.on && !YTM.paused,
    x = L.find(x => x.k == GMUS.k);
  if (!L.length) return `<p class="gl-mp-vide">Les chansons arrivent avec le fichier mystère : dès qu'il est sur cet appareil, ta playlist apparaît ici 🎶</p>`;
  return `<div class="gl-mp-cour">${
    x && C.m != 'off'
      ? `<span class="gl-mc-ic${joue ? ' joue' : ''}"><span class="gl-eq"><i></i><i></i><i></i></span></span><button class="gl-mc-t gl-mp-tt" onclick="gMusLigne()" aria-label="Avancer ou reculer dans la chanson"><b>${esc(x.t)}</b><small>${esc(x.a || '')}${GMUS.tl ? '' : ' · ⏱ touche pour avancer'}</small></button><button class="gl-mp-b" onclick="gMusPause()" aria-label="${joue ? 'Pause' : 'Lecture'}">${joue ? '⏸' : '▶'}</button>${C.m != 'un' ? `<button class="gl-mp-b" onclick="gJoue()" aria-label="Chanson suivante">⏭</button>` : ''}`
      : `<span class="gl-mc-t"><b>${C.m == 'off' ? 'Sans musique' : 'Rien ne joue'}</b><small>Choisis une chanson ci-dessous</small></span>`
  }</div>${x && C.m != 'off' && GMUS.tl ? gMusLigneHTML() : ''}<div class="gl-mp-modes">${[
    ['mix', '🔀', 'Toute ma playlist'],
    ['un', '🔂', 'Une seule en boucle'],
    ['off', '🔇', 'Sans musique']
  ]
    .map(([m, e, t]) => `<button class="${C.m == m ? 'on' : ''}" onclick="gMusMode('${m}')">${e}<small>${t}</small></button>`)
    .join('')}</div><div class="gl-mp-l">${L.map(
    y => `<button class="${y.k == GMUS.k && C.m != 'off' ? 'on' : ''}" onclick="gMusPrend('${y.k}')"><span class="gl-mp-n">${y.k == GMUS.k && joue ? '<span class="gl-eq"><i></i><i></i><i></i></span>' : y.k == 'b32' ? '✨' : '♪'}</span><span class="gl-mc-t"><b>${esc(y.t)}</b><small>${esc(y.a || '')}</small></span></button>`
  ).join('')}</div>`;
}
function gMusPanneau(premier) {
  const o = document.getElementById('guir');
  if (!o || document.getElementById('glmp')) return;
  const p = document.createElement('div');
  p.id = 'glmp';
  p.innerHTML = `<div class="gl-mp-fd" onclick="gMusFerme()"></div><div class="gl-mp-pn"><div class="gl-mp-hd"><b>${premier ? 'Choisis ta musique 🎶' : 'Ta musique'}</b><button class="gl-x" onclick="gMusFerme()" aria-label="Fermer">✕</button></div>${
    premier ? '<p class="gl-mp-int">Le jeu est long : écoute toute ta playlist, ou ta chanson préférée. Tu pourras changer quand tu veux avec 🎵, en haut à gauche.</p>' : ''
  }<div class="gl-mp-in">${gMusPanneauIn()}</div>${premier ? '<button class="gl-mp-go" onclick="gMusFerme()">C’est parti ✨</button>' : ''}</div>`;
  o.appendChild(p);
  requestAnimationFrame(() => p.classList.add('ouvert'));
}
function gMusFerme() {
  const p = document.getElementById('glmp');
  if (!p) return;
  p.classList.remove('ouvert');
  setTimeout(() => p.remove(), 260);
}
function gMusMode(m) {
  const C = gMusChoix();
  C.m = m;
  if (m == 'un') C.k = GMUS.k || C.k || (gChansons()[0] || {}).k;
  if (!GTEST) save();
  if (m == 'off') gMusStop();
  else if (m == 'un') gJoue(C.k);
  else if (!GMUS.on) gJoue();
  else gJoue(GMUS.k); // la même chanson continue… mais enchaînera ensuite
  gMusMaj();
}
function gMusPrend(k) {
  const C = gMusChoix();
  if (C.m == 'off') C.m = 'mix';
  if (C.m == 'un') C.k = k;
  if (!GTEST) save();
  if (k == GMUS.k && GMUS.on) return gMusPause();
  gJoue(k);
}
function gMusPause() {
  if (!GMUS.on) return gJoue();
  if (YTM.paused) YTM.unhold();
  else YTM.hold();
  setTimeout(gMusMaj, 60);
}
// la ligne du temps de la chanson (touche le titre pour l'ouvrir) : glisser pour aller à n'importe quel moment
const gMm = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
function gMusLigneHTML() {
  const { t, d } = YTM.pos();
  return `<div class="gl-mp-tl"><span id="glmt">${gMm(t)}</span><input type="range" id="glmr" min="0" max="${Math.max(1, Math.floor(d))}" step="1" value="${Math.floor(t)}" oninput="gMusVa(this.value, 0)" onchange="gMusVa(this.value, 1)" aria-label="Moment de la chanson"><span id="glmd">${gMm(d)}</span></div><div class="gl-mp-saut">${[-10, 10, 30].map(k => `<button onclick="gMusSaut(${k})">${k > 0 ? '+' : '−'}${Math.abs(k)} s</button>`).join('')}</div>`;
}
function gMusLigne() {
  GMUS.tl = !GMUS.tl;
  gMusMaj();
}
// pendant qu'elle glisse, on affiche le moment ; au lâcher, la chanson y va
function gMusVa(v, fin) {
  GMUS.glisse = !fin;
  const e = document.getElementById('glmt');
  if (e) e.textContent = gMm(+v);
  if (fin) YTM.seek(+v);
}
function gMusSaut(k) {
  const { t, d } = YTM.pos();
  YTM.seek(Math.min(Math.max(0, t + k), Math.max(0, d - 1)));
  gMusTemps();
}
// mise à jour de la ligne du temps (appelée par la petite boucle de l'égaliseur)
function gMusTemps() {
  const r = document.getElementById('glmr');
  if (!r || GMUS.glisse) return;
  const { t, d } = YTM.pos();
  if (d) r.max = Math.floor(d);
  r.value = Math.floor(t);
  const a = document.getElementById('glmt'),
    b = document.getElementById('glmd');
  if (a) a.textContent = gMm(t);
  if (b) b.textContent = gMm(d);
}
// une petite bulle « ♪ titre » quand une chanson commence : elle ne prend aucun toucher et s'efface seule
function gMusBulle(x) {
  const o = document.getElementById('guir');
  if (!o || !x) return;
  let b = document.getElementById('glmb');
  if (b) b.remove();
  b = document.createElement('div');
  b.id = 'glmb';
  b.innerHTML = `♪ <b>${esc(x.t)}</b>${x.a ? ` · ${esc(x.a)}` : ''}`;
  o.appendChild(b);
  setTimeout(() => b.remove(), 3200);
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
  o.querySelector('.gl-in').innerHTML =
    `<div class="gl-hd">${gMusBouton()}<div class="gl-tt"><b>Les guirlandes de Noël</b>${sous ? `<small>${sous}</small>` : ''}${GTEST ? '<small class="gl-test">🧪 Mode test · rien n’est enregistré</small>' : ''}</div><button class="gl-x" onclick="${sous ? 'guirMenu()' : 'guirFerme()'}" aria-label="${sous ? 'Toutes les décorations' : 'Fermer'}">${sous ? '☰' : '✕'}</button></div><div class="gl-bd">${h}</div>`;
  gMusMaj();
  // l'égaliseur suit la musique (pause de l'appareil, fin de chanson…), sans rien redessiner d'autre
  if (!o._mt)
    o._mt = setInterval(() => {
      if (!document.getElementById('guir')) return;
      const j = GMUS.on && !YTM.paused;
      document.querySelectorAll('#guir .gl-mc-ic, #glmu').forEach(e => e.classList.toggle('joue', !!j));
      gMusTemps();
    }, 500);
}
function gStop() {
  if (GJ && GJ.raf) cancelAnimationFrame(GJ.raf);
  GJ = null;
}
function guirFerme() {
  gStop();
  const o = document.getElementById('guir');
  if (o) clearInterval(o._mt), o.remove();
  GTEST = null;
  gMusStop();
  try {
    render();
  } catch (_) {}
}
// les décorations se font dans l'ordre : la suivante s'ouvre quand la précédente est illuminée (en test, tout est ouvert)
const gOuvert = n => !!GTEST || n == 0 || !!gNiv()[n];
function guirJoue(n) {
  if (!gOuvert(n)) return guirMenu();
  gStop();
  gMusique();
  const F = guirFab(n),
    rc = gToursDe(n, F),
    deja = !!gNiv()[n + 1];
  GJ = { ...F, n, rc, a: rc.map((r) => r * 90), v: rc.map(() => 0), fini: 0, deja, pail: [], D: new Map(), dmax: 0 };
  const { nom: t, t: c } = GUIRN[n];
  guirCadre(
    `<div class="gl-jeu" style="--gc:${c}"><div class="gl-cpt"><span class="gl-cpt-b"><i id="glbar"></i></span><span id="glcpt"></span></div><canvas id="glcv" aria-label="La décoration à illuminer"></canvas><div class="gl-pied" id="glpied"><small class="gl-aide">Touche un morceau de câble pour le tourner</small></div></div>`,
    `${n + 1}. ${esc(t)}`,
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
  GJ.fond = gFond(G, GJ.dpr, 0);
  GJ.fond1 = gFond(G, GJ.dpr, 1);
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
  if (!debut && [...D.keys()].some((i) => gFeuille(i) && !avant.has(i)))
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
      p.innerHTML = `<p class="gl-bravo">Déjà illuminé ✨</p><div class="gl-bts">${
        GJ.n < GUIRN.length - 1 ? `<button onclick="guirJoue(${GJ.n + 1})">Suivant →</button>` : ''
      }<button class="alt sm" onclick="guirMenu()">☰ Toutes les décorations</button></div>`;
    return;
  }
  // gagné : la vague de lumière, l'étoile, les paillettes
  GJ.fini = performance.now();
  GJ.dmax = Math.max(...D.values());
  const n = GJ.n,
    NV = gNiv(),
    deja = NV[n + 1];
  NV[n + 1] = 1;
  if (!GTEST) ((S.guirl.niv = NV), save());
  // les 12 décorations illuminées : elle gagne les guirlandes lumineuses du calendrier
  const cadeau = !GTEST && Object.keys(NV).length >= GUIRN.length && !S.own.includes('guirdeco');
  if (cadeau) {
    S.own.push('guirdeco');
    save();
    slog('✨', 'Guirlandes de Noël : les 12 décorations illuminées, elle gagne les guirlandes du calendrier');
  }
  if (!deja && !GTEST) slog('✨', `Guirlandes de Noël : niveau ${n + 1} réussi (${Object.keys(NV).length}/12)`);
  const G = GJ.G,
    t0 = GJ.fini + GJ.dmax * 70 + 300;
  for (let j = 0; j < 70; j++) {
    const a = Math.random() * 7,
      v = 0.6 + Math.random() * 2.2;
    GJ.pail.push({
      x: G.x0 + gPt(n)[0] * G.s,
      y: G.y0 + gPt(n)[1] * G.s,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 0.6,
      r: 1.5 + Math.random() * 2.5,
      c: ['#fff6c8', '#ffd24a', '#ff8ac0', '#8ad8ff', '#a8ffb8'][j % 5],
      t0: t0 + Math.random() * 400,
      vie: 1400 + Math.random() * 900,
    });
  }
  setTimeout(
    () => {
      try {
        SFX('win');
      } catch (_) {}
      if (cadeau) setTimeout(gDecoGagnee, 1600);
      const p = document.getElementById('glpied');
      if (p)
        p.innerHTML = `<p class="gl-bravo">${n == GUIRN.length - 1 ? 'Notre sapin brille ✨<br><small>Joyeux Noël 🎄</small>' : 'Illuminé ✨'}</p><div class="gl-bts">${
          n < GUIRN.length - 1 ? `<button onclick="guirJoue(${n + 1})">Suivant →</button>` : ''
        }<button class="alt sm" onclick="guirMenu()">☰ Toutes les décorations</button></div>`;
    },
    GJ.dmax * 70 + 700,
  );
}

/* ---------- la récompense : les guirlandes lumineuses du calendrier ----------
   Gagnées quand les 12 décorations sont illuminées (S.own 'guirdeco', activées / désactivées dans Trésors →
   « Mes décorations », comme les autres décos : S.guirdeco === false = désactivée). Deux festons de fil vert torsadé
   tendus au-dessus du titre, accrochés par des nœuds rouges et du houx, avec des ampoules de verre qui pendent et
   scintillent doucement (seule l'opacité de leur halo bouge). Posées par guirDeco(), appelée par evDeco(). */
const GDECO = { id: 'guirdeco', ic: '✨', n: 'Les guirlandes lumineuses' };
const GDECOSVG = (() => {
  const W = 360,
    C = ['#ff4a5a', '#ffd24a', '#5ae07a', '#5ab4ff', '#ff7ac8', '#ffa64a'],
    pts = [8, 124, 236, 352];
  let fil = '',
    amp = '',
    noeuds = '',
    k = 0;
  const q = (a, m, b, t) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * m + t * t * b;
  for (let s = 0; s < 3; s++) {
    const x0 = pts[s],
      x1 = pts[s + 1],
      xm = (x0 + x1) / 2,
      y0 = 8,
      ym = 40;
    fil += `M${x0} ${y0}Q${xm} ${ym} ${x1} ${y0}`;
    for (let j = 1; j <= 7; j++) {
      const t = j / 8,
        x = q(x0, xm, x1, t),
        y = q(y0, ym, y0, t),
        a = Math.atan2(2 * (1 - t) * (ym - y0) + 2 * t * (y0 - ym), 2 * (1 - t) * (xm - x0) + 2 * t * (x1 - xm)) * 57.3,
        c = C[k % C.length];
      amp += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 0.35).toFixed(1)})"><circle class="gd-h" cx="0" cy="9" r="9" fill="url(#gdh${k % C.length})" style="animation-delay:-${((k * 0.37) % 2.6).toFixed(2)}s"/><rect x="-1.8" y="0.5" width="3.6" height="3.4" rx="0.8" fill="#c9b37a"/><path d="M0 3.5c3.3 0 4.4 3.2 4.4 5.8 0 3.1-2.3 5.6-4.4 6.6-2.1-1-4.4-3.5-4.4-6.6 0-2.6 1.1-5.8 4.4-5.8z" fill="${c}"/><ellipse cx="-1.5" cy="7.6" rx="1" ry="2" fill="#fff" opacity=".55"/></g>`;
      k++;
    }
  }
  // les nœuds rouges et le houx aux points d'accroche
  pts.forEach(x => {
    noeuds += `<g transform="translate(${x} 8)"><path d="M-7 -4l7 4-7 4zM7 -4l-7 4 7 4z" fill="#d42a3c"/><circle r="2.4" fill="#a81c2c"/><path d="M-2 2l-3 7M2 2l3 7" stroke="#d42a3c" stroke-width="2" stroke-linecap="round"/><path d="M-12 -2c3-3 6-2 8 1-3 2-6 2-8-1zM12 -2c-3-3-6-2-8 1 3 2 6 2 8-1z" fill="#2e7a3c"/><circle cx="-3" cy="-6" r="1.8" fill="#e0283c"/><circle cx="0" cy="-7.4" r="1.8" fill="#e0283c"/></g>`;
  });
  const grad = C.map(
    (c, i) => `<radialGradient id="gdh${i}"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`
  ).join('');
  return `<svg viewBox="-4 -12 ${W + 8} 72" aria-hidden="true"><defs>${grad}</defs><path d="${fil}" fill="none" stroke="#173d24" stroke-width="2.6" stroke-linecap="round"/><path d="${fil}" fill="none" stroke="#2f6a3e" stroke-width="1.2" stroke-dasharray="3 3" stroke-linecap="round"/>${amp}${noeuds}</svg>`;
})();
function guirDeco() {
  const on = typeof mcOn == 'function' && mcOn('guirdeco'),
    h = document.querySelector('#app h1.calh');
  document.documentElement.classList.toggle('guirdeco', !!on);
  if (!h) return;
  const e = h.querySelector('.gd-guir');
  if (!on) return e && e.remove();
  if (e) return;
  const d = document.createElement('div');
  d.className = 'gd-guir';
  d.innerHTML = GDECOSVG;
  h.prepend(d);
}
// annoncée par-dessus le jeu (le jeu est en plein écran, au-dessus des fenêtres habituelles)
function gDecoGagnee() {
  const o = document.getElementById('guir');
  if (!o) return;
  const c = document.createElement('div');
  c.className = 'gd-gagne';
  c.innerHTML = `<div class="gd-gagne-in"><div class="gd-pop">${GDECOSVG}</div><b>🎁 Nouvelle décoration !</b><p>Les 12 décorations brillent… alors le calendrier aussi : <b>les guirlandes lumineuses</b> sont maintenant accrochées au-dessus de son titre ✨</p><small>Tu peux les allumer ou les éteindre dans 🎁 Trésors → Mes décorations.</small><button class="gl-mp-go">Trop beau 😍</button></div>`;
  c.querySelector('button').onclick = () => c.remove();
  o.appendChild(c);
  try {
    SFX('win');
  } catch (_) {}
}

// triche du mode admin (js/admin.js) : le jeu débloqué et les 11 premières décorations illuminées, pour pouvoir
// faire « Notre sapin » et gagner les guirlandes lumineuses (la vraie partie, pas le mode test)
function guirTriche() {
  S.guirl = S.guirl || { ok: 1 };
  S.guirl.v = 2;
  S.guirl.niv = S.guirl.niv || {};
  for (let n = 1; n < GUIRN.length; n++) S.guirl.niv[n] = 1;
  save();
  closePop();
  toast('✨ 11 décorations illuminées : fais « Notre sapin » pour gagner la déco');
  guirMenu();
}
