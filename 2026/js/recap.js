/* ================= 📼 « Notre année » : le récap de l'aventure de Célestine =================
   Une rétrospective façon « récap de l'année » : 15 pages qui défilent toutes seules, calées sur la chanson
   (bande-son en 3 morceaux : « Levitating », sa chanson préférée, « Those Eyes » : voir recapBande() et outils/recap/LISEZMOI.md).
   - La surprise du 25 décembre (recapDispo() : après le boss final, à partir du 25 ; tout de suite en version de test) :
     Pépin l'annonce à la fin de l'épilogue (STORY.epi), annonce le 25 à l'ouverture (recapInvite(), une fois : S.recapAnn,
     depuis storyCheck()), carte dans les Trésors (recapCarte(), dans meView()), et triche « 📼 Voir le récap » du mode admin.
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

/* la bande-son : trois morceaux à la suite, sur la même horloge (les secondes du récap)
   1) « Levitating » (Dua Lipa, RECAP.mus) de 0 à RECAPFAV : toutes les pages de chiffres ;
   2) la chanson préférée de Célestine (sa plus écoutée, lue dans ses musiques sur l'appareil : recapFav()), pendant
      RECAPFAVD s, à partir de son passage le plus fort (cherché dans le fichier) : la page « Ta bande-son » ;
      si elle n'est pas sur l'appareil, Levitating continue ;
   3) « Those Eyes » (New West, RECAP.calme), qui arrive tout doucement pendant l'interlude « Et pour finir… » (l'intro à la
      guitare) : les photos sur le 1er couplet et le 1er refrain, le dernier chiffre sur le passage calme, puis la
      carte finale jusqu'à la fin du premier refrain. */
// les temps de Levitating (en secondes), mesurés sur le fichier (librosa), 103 battements par minute
const RECAPBL = [
  0.56, 1.16, 1.72, 2.32, 2.9, 3.48, 4.06, 4.64, 5.22, 5.8, 6.41, 6.99, 7.57, 8.15, 8.73, 9.26, 9.85, 10.43, 11.03, 11.59, 12.19, 12.77,
  13.35, 13.91, 14.51, 15.09, 15.67, 16.25, 16.83, 17.41, 18.02, 18.58, 19.18, 19.76, 20.34, 20.92, 21.52, 22.08, 22.66, 23.24, 23.85, 24.4,
  25.01, 25.57, 26.17, 26.75, 27.33, 27.89, 28.49, 29.07, 29.68, 30.23, 30.84, 31.42, 32, 32.58, 33.16, 33.74, 34.32, 34.9, 35.48, 36.08,
  36.66, 37.22, 37.83, 38.41, 38.99, 39.57, 40.15, 40.73, 41.33, 41.89, 42.49, 43.05, 43.65, 44.21, 44.79, 45.4, 45.98, 46.56, 47.14, 47.72,
  48.32, 48.88, 49.48, 50.06, 50.64, 51.22, 51.8, 52.38, 52.96, 53.55, 54.1, 54.71, 55.31, 55.87, 56.47, 57.07, 57.66, 58.24, 58.82, 59.4,
  59.98, 60.53, 61.11, 61.7, 62.3, 62.86, 63.46, 64.02, 64.62, 65.18, 65.78, 66.36, 66.94, 67.52, 68.1, 68.68, 69.29, 69.85, 70.43, 71.01,
  71.61, 72.17, 72.77, 73.35, 73.93, 74.51, 75.12, 75.67, 76.25, 76.83, 77.44, 78.02, 78.6, 79.16, 79.76, 80.34, 80.94, 81.5, 82.11, 82.66,
  83.27, 83.82, 84.43, 85.01, 85.59, 86.17, 86.75, 87.33, 87.91, 88.49, 89.07, 89.65, 90.26, 90.84, 91.42, 92, 92.58, 93.16, 93.74, 94.32,
  94.9, 95.48, 96.06, 96.66, 97.25, 97.8, 98.41, 98.99, 99.57, 100.15, 100.73, 101.31, 101.91, 102.47, 103.07, 103.63, 104.21, 104.79,
  105.37, 105.98, 106.56, 107.14, 107.74, 108.3, 108.9, 109.46, 110.06, 110.64, 111.22, 111.8, 112.38, 112.97, 113.55, 114.13, 114.71,
  115.29, 115.89, 116.45, 117.05, 117.61, 118.21, 118.79, 119.37, 119.95, 120.53, 121.12, 121.72, 122.28, 122.86, 123.44, 124.04, 124.62,
  125.2, 125.78, 126.36, 126.94, 127.52, 128.1, 128.71, 129.27, 129.85, 130.43, 131.03, 131.59, 132.17, 132.77, 133.35, 133.93, 134.51,
  135.09, 135.67, 136.25, 136.86, 137.44, 138.02, 138.6, 139.18, 139.76, 140.36, 140.92, 141.48, 142.08, 142.66, 143.27, 143.85, 144.4
];
// les temps de « Those Eyes » (dans musique-calme.mp3 = les 2:00 du début de la chanson), 117,5 battements par minute
const RECAPBY = [
  1.0, 1.51, 2.02, 2.53, 3.04, 3.55, 4.06, 4.57, 5.09, 5.57, 6.06, 6.55, 7.06, 7.55, 8.03, 8.52, 9.03, 9.52, 10.01, 10.52, 11.03, 11.54,
  12.05, 12.54, 13.05, 13.54, 14.05, 14.56, 15.05, 15.53, 16.02, 16.53, 17.02, 17.51, 18.02, 18.53, 19.04, 19.55, 20.04, 20.55, 21.04,
  21.52, 22.04, 22.52, 23.03, 23.55, 24.06, 24.54, 25.03, 25.54, 26.05, 26.56, 27.07, 27.56, 28.05, 28.56, 29.05, 29.56, 30.05, 30.53,
  31.05, 31.56, 32.07, 32.55, 33.07, 33.55, 34.06, 34.55, 35.06, 35.55, 36.04, 36.52, 37.04, 37.55, 38.06, 38.55, 39.03, 39.54, 40.05,
  40.54, 41.03, 41.49, 42.0, 42.49, 43.03, 43.54, 44.03, 44.54, 45.05, 45.56, 46.07, 46.56, 47.04, 47.58, 48.07, 48.58, 49.06, 49.55, 50.04,
  50.53, 51.04, 51.55, 52.06, 52.55, 53.03, 53.52, 54.01, 54.5, 55.01, 55.52, 56.03, 56.54, 57.05, 57.54, 58.05, 58.54, 59.03, 59.54, 60.02,
  60.53, 61.05, 61.53, 62.04, 62.53, 63.02, 63.53, 64.04, 64.55, 65.04, 65.53, 66.01, 66.53, 67.01, 67.52, 68.03, 68.55, 69.06, 69.54,
  70.05, 70.54, 71.03, 71.54, 72.03, 72.54, 73.03, 73.51, 74.03, 74.54, 75.05, 75.53, 76.02, 76.53, 77.02, 77.51, 78.02, 78.53, 79.04,
  79.53, 80.02, 80.53, 81.04, 81.53, 82.04, 82.52, 83.03, 83.55, 84.06, 84.57, 85.05, 85.54, 86.03, 86.54, 87.03, 87.52, 88.03, 88.54,
  89.03, 89.51, 90.02, 90.53, 91.02, 91.53, 92.04, 92.55, 93.04, 93.53, 94.04, 94.53, 95.04, 95.55, 96.04, 96.53, 97.04, 97.52, 98.03,
  98.52, 99.03, 99.52, 100.03, 100.52, 101.01, 101.49, 102.01, 102.52, 103.03, 103.54, 104.03, 104.54, 105.02, 105.53, 106.05, 106.53,
  107.04, 107.53, 108.04, 108.55, 109.04, 109.55, 110.04, 110.55, 111.04, 111.55, 112.06, 112.55, 113.03, 113.55, 114.03, 114.52, 115.03,
  115.54, 116.03, 116.54, 117.05, 117.54, 118.05, 118.54, 119.03, 119.54, 120.05, 120.53, 121.05, 121.53, 122.02, 122.53, 123.02, 123.53,
  124.04, 124.55
];
// les photos du diaporama : seulement nos « premières fois », dans l'ordre de notre histoire (une tous les RECAPPHB temps) :
// [photo (clé de ALIMG ou chemin de RECAP.premieres), légende, date] ; celle du dernier chiffre est RECAP.mot (Tenerife sous les étoiles),
// avec la mosaïque en cœur RECAP.mosaique (recapMosa())
const RECAPPH = [
  ['soiree', "La première fois qu'on s'est vus", '10 mars 2025'],
  ['message', 'Mon premier message', '1er mai 2025'],
  ['voiture', 'Notre premier date', 'Printemps 2025'],
  ['sombreros', 'Notre premier double date', '11 juin 2025'],
  ['eiffel', 'Notre premier voyage ensemble', '13 août 2025'],
  [RECAP.premieres.appartement, 'Notre premier appartement', '18 septembre 2025'],
  ['gala', 'Notre premier gala de pharmacie', 'Automne 2025'],
  ['halloween', 'Notre premier Halloween', '31 octobre 2025'],
  [RECAP.premieres.escape, 'Notre premier escape game', 'Décembre 2025'],
  [RECAP.premieres.nouvelAn, 'Notre premier Nouvel An', '31 décembre 2025'],
  [RECAP.premieres.anniversaire, 'Ton premier anniversaire fêté ensemble', 'Janvier 2026'],
  [RECAP.premieres.roadTrip, 'Notre premier voyage en voiture', '31 janvier 2026'],
  ['neige', 'Notre première Saint-Valentin', '15 février 2026'],
  ['costume', 'Notre première cousinade', '24 mai 2026'],
  ['tenerife', 'Notre premier grand voyage', 'Août 2026']
];
// après le profil (100,73) : son aura (110,06, 8 temps), puis « Devine ta chanson n°1 » (114,71, 16 temps) sur Levitating
const RECAPAURA = 110.06,
  RECAPQUIZ = 114.71;
const RECAPFAV = 124.04, // sa chanson préférée commence ici (la réponse du jeu, sur une mesure de Levitating)
  RECAPFAVD = 14, // et dure 14 s
  // 📖 la diapositive de liaison « Chapitre 2 · Nos messages » (RECAPCH2 s, sa chanson continue dessous)
  RECAPCH2 = 7,
  RECAPMSG = RECAPFAV + RECAPFAVD,
  // 💬 le chapitre « Nos messages » (js/recap-messages.js) : l'écran verrouillé à RECAPLOCK (sa chanson s'éteint dans le silence),
  // puis « Golden Hour » démarre au déverrouillage (RECAPMSG1) et ses pages commencent à NMDEB ; elle s'éteint à NMFIN
  RECAPLOCK = RECAPMSG + RECAPCH2,
  RECAPMSG1 = RECAPLOCK + NMLOCK,
  // la diapositive de liaison « Chapitre 3 · Nos premières fois » : « Golden Hour » vient de s'éteindre ; « Those Eyes » démarre
  // dessous depuis le début, tout doux ; l'interlude « Et pour finir… » au temps n° inter, les photos au temps n° ph,
  // la carte finale au temps n° fin (98 s : le grand refrain)
  RECAPINTER = +(RECAPMSG1 + NMFIN + 0.8).toFixed(3),
  RECAPCALME = { de: RECAPINTER + 1.2, off: 0, inter: 10, ph: 26, fin: 194 },
  RECAPPHB = 8; // une photo tous les 8 temps (≈ 4,1 s) : la dernière finit quand le passage calme commence (75 s)
const recapY = t => +(t - RECAPCALME.off + RECAPCALME.de).toFixed(2); // un moment de la chanson calme → l'heure du récap
// tous les temps du récap (refaits quand les temps de sa chanson préférée sont connus : recapTemps())
let RECAPB = [];
function recapTemps(fav) {
  const F = fav || Array.from({ length: 60 }, (_, i) => RECAPFAV + i * 0.5).filter(t => t < RECAPLOCK);
  RECAPB = RECAPBL.filter(t => t < RECAPFAV).concat(
    F.filter(t => t >= RECAPFAV && t < RECAPLOCK),
    NMBT.map(t => +(RECAPMSG1 + t).toFixed(3)).filter(t => t < RECAPINTER),
    RECAPBY.map(recapY).filter(t => t >= RECAPCALME.de)
  );
}
recapTemps();
// début de chaque page (en secondes), toujours sur une mesure, calé sur la structure des chansons :
// Levitating : intro 0 (le sommaire) → la batterie entre à 9,85 (« Chapitre 1 », tampon CLASSÉ) ; titre 14,51 ; les 24 jours 19,17 ; temps de jeu 30,82 → refrain
// 35,48 (révélation du temps de jeu) ; étoiles 42,49 ; ticket 49,48 ; cassure 56,47 → reprise 61,11 (révélation du jeu préféré) ;
// exploits 68,10 ; suspects 79,76 → 2e refrain 86,75 (le vrai coupable) ; trouvailles 91,42 ; profil 100,73 (titre sur 105,37) ;
// sa chanson préférée à 110,06 ; « Those Eyes » : les photos (couplet et 1er refrain), le dernier chiffre (et « Je t'aime,
// mon cœur ») sur le passage calme (45 temps), puis la carte finale quand le grand refrain explose (98 s), jusqu'à 1:56
const RECAPT = [
  0,
  9.85,
  14.51,
  19.17,
  30.82,
  42.49,
  49.48,
  56.47,
  68.1,
  79.76,
  91.42,
  100.73,
  RECAPAURA,
  RECAPQUIZ,
  RECAPFAV,
  RECAPMSG,
  RECAPLOCK,
  ...NMDEB.map(d => +(RECAPMSG1 + d).toFixed(3)),
  RECAPINTER,
  recapY(RECAPBY[RECAPCALME.inter]),
  recapY(RECAPBY[RECAPCALME.ph]),
  recapY(RECAPBY[RECAPCALME.ph + RECAPPH.length * RECAPPHB]),
  recapY(RECAPBY[RECAPCALME.fin])
];
const RECAPFIN = recapY(116.5); // fin : la chanson s'éteint pendant le grand refrain
const RECAPAV = 0.42; // le volet d'une page part un peu avant sa mesure : la page arrive pile dessus
const RECAPTB = 0.5815; // durée moyenne d'un temps de Levitating (103 battements par minute)
// couleurs du fond de chaque page : [fond, aurore 1, aurore 2, lumière]
// le décor de chaque page : motif (RECAPM) et couleurs [fond, 1, 2, 3], tx = couleur du texte (clair ou foncé)
const RECAPSC = [
  { m: 'nuit', c: ['#0d0614', '#22102a', '#5e1a4a', '#ffcf6b'], tx: '#fff2e0' },
  { m: 'rayons', c: ['#0d0614', '#22102a', '#5e1a4a', '#ffcf6b'], tx: '#fff2e0' },
  { m: 'anneaux', c: ['#ff3d7f', '#ff8a3d', '#7a1fa2', '#ffd23f'], tx: '#fff' },
  { m: 'grille', c: ['#0d5c44', '#1f8f63', '#f6e7c1', '#ffd23f'], tx: '#f8f1de' },
  { m: 'soleil', c: ['#1e2bd6', '#2f43ff', '#ff5ca8', '#c6ff3d'], tx: '#fff' },
  { m: 'confettis', c: ['#241300', '#f0a020', '#ffd23f', '#fff1b8'], tx: '#fff3d6' },
  { m: 'losanges', c: ['#ff8fb8', '#ff74a6', '#ffb3cf', '#7a1fa2'], tx: '#3a0a26' },
  { m: 'blobs', c: ['#ffd23f', '#ff8a3d', '#ff3d7f', '#fff1a8'], tx: '#1b1035' },
  { m: 'rayures', c: ['#1b1035', '#251747', '#ff3d7f', '#3dd6ff'], tx: '#fff' },
  { m: 'toise', c: ['#262f40', '#1b2230', '#9fb2cc', '#e4ecf7'], tx: '#fff' },
  { m: 'nuit', c: ['#070b2a', '#1a2a7a', '#6f5bff', '#ffe07a'], tx: '#eef0ff' },
  { m: 'vagues', c: ['#4e1380', '#7a1fa2', '#b44dff', '#ff8a3d'], tx: '#fff' },
  { m: 'nuit', c: ['#0a0714', '#140d24', '#2a1640', '#fff4e6'], tx: '#fff' },
  { m: 'rayons', c: ['#1b1035', '#251747', '#3d2a6e', '#c6ff3d'], tx: '#fff' },
  { m: 'egaliseur', c: ['#c6ff3d', '#1b1035', '#a6e22a', '#ff3d7f'], tx: '#12081f' },
  { m: 'rayons', c: ['#12081f', '#2a1446', '#4a2370', '#ff8fb8'], tx: '#fff' }, // 📖 chapitre 2
  ...NMSC, // 💬 le chapitre « Nos messages »
  { m: 'rayons', c: ['#0b0612', '#1d0f26', '#4a1d3c', '#ffd27a'], tx: '#fff4e6' }, // 📖 chapitre 3
  { m: 'nuit', c: ['#0b0612', '#1d0f26', '#4a1d3c', '#ffd27a'], tx: '#fff4e6' },
  { m: 'bokeh', c: ['#1c0e14', '#ff9e6b', '#ff6f9c', '#ffd27a'], tx: '#fff4e6' },
  { m: 'nuit', c: ['#05040c', '#1a0f2e', '#3a1a40', '#ffd76a'], tx: '#fff4e6' },
  { m: 'fleurs', c: ['#ff3d7f', '#ff6f9c', '#7a1fa2', '#ffd23f'], tx: '#fff' }
];
// le volet qui fait entrer chaque page (dans l'ordre des pages)
const RECAPTR = [
  'cercle',
  'losange',
  'cercle',
  'pastilles',
  'rayures',
  'balayage',
  'rayures',
  'stores',
  'losange',
  'stores',
  'pastilles',
  'balayage',
  'cercle',
  'stores',
  'cercle',
  'losange', // 📖 chapitre 2
  ...NMTR, // 💬 le chapitre « Nos messages »
  'losange', // 📖 chapitre 3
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

const recapNb = n => (typeof n == 'string' ? n : Math.round(n).toLocaleString('fr-FR')); // (un texte passe tel quel : « 05 »)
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
  // son aura de l'année (façon Spotify) : les couleurs de ses deux qualités les plus fortes
  const [a1, a2] = AX.slice().sort((a, b) => b.v - a.v),
    aura = {
      c1: RECAPAU[a1.k].c,
      c2: RECAPAU[a2.k].c,
      nom: RECAPAU[a1.k].n + ' ' + RECAPAU[a2.k].a,
      q: [RECAPAU[a1.k].de, RECAPAU[a2.k].de],
      ax: [a1, a2].map(a => ({ n: a.n, e: RECAPAU[a.k].e, v: Math.round(30 + Math.max(0, Math.min(1, a.v)) * 69) }))
    };
  // les photos et leurs légendes (cadrage de l'album)
  const leg = src => {
    for (const c of (CONTENU.album || {}).chapitres || []) for (const p of c.photos || []) if (p.src == src) return p;
    return {};
  };
  const PH = RECAPPH.map(([k, t, dt]) => ({ src: ALIMG[k] || k, t, dt, pos: leg(ALIMG[k]).pos || 'center' }));
  // (le temps d'avant le compteur est estimé une fois : tjInit(), js/succes.js)
  try {
    tjInit();
  } catch (_) {}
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
    aura,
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
// les délais d'une page sont comptés sur les vrais temps de la chanson, depuis le début de la page en construction (RECAPI)
let RECAPI = 0;
function rb(n) {
  const t0 = RECAPT[RECAPI] || 0,
    k = RECAPB.findIndex(b => b >= t0 - 0.05),
    j = Math.floor(n),
    a = RECAPB[k + j],
    b = RECAPB[k + j + 1];
  if (k < 0 || a == null) return n * RECAPTB;
  return (b == null ? a + (n - j) * RECAPTB : a + (b - a) * (n - j)) - t0;
}
// un élément qui doit frapper pile sur le temps n (il commence un peu avant : son animation met ~0,3 s à arriver)
const rh = (n, k) => Math.max(0, rb(n) - (k || 0.3));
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
// 📖 les trois chapitres du récap (le sommaire de l'ouverture, les diapositives de liaison, la carte finale) : [titre, sous-titre]
const RECAPCHAP = [
  ['Le calendrier', '24 jours d’enquête'],
  ['Nos messages', 'notre conversation'],
  ['Nos premières fois', 'tout ce qu’on a vécu']
];
// les débuts des 3 chapitres (et la fin du dernier) : la barre du haut en a une par chapitre
const recapChapT = () => [0, RECAPMSG, RECAPINTER, RECAPT[RECAPT.length - 1]];
// 🔏 l'ouverture : un vrai dossier de police en kraft (onglet, étiquette, Polaroïd du bracelet, tache de café) fermé par une bande
// de scellé et un cachet de cire « C ♥ V » ; elle glisse le doigt dessus (le cachet se fissure, la bande se tend : --ec),
// et au lâcher le cachet se brise, la bande se déchire, la couverture s'ouvre sur une lumière et tout démarre (go)
function recapScelle(o, E, go) {
  E.scelle = 1;
  const bd =
      '<span>SCELLÉ JUDICIAIRE ✦ PIÈCE À CONVICTION ✦ NE PAS OUVRIR ✦ SCELLÉ JUDICIAIRE ✦ PIÈCE À CONVICTION ✦ NE PAS OUVRIR ✦ </span>',
    // le cachet de cire : une goutte irrégulière, son anneau et « C ♥ V » en relief (la fissure suit le doigt : --ec)
    cire = `<svg viewBox="0 0 100 100"><defs><radialGradient id="rsw" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#e0394f"/><stop offset=".55" stop-color="#a5132a"/><stop offset="1" stop-color="#5e0612"/></radialGradient></defs>
      <path d="M50 3c9 0 13 6 21 7s14 9 15 17 9 12 9 22-6 13-8 21-10 13-19 16-13 9-22 9-12-5-20-7-15-9-17-17-10-12-10-21 6-13 8-21 9-14 17-17S41 3 50 3z" fill="url(#rsw)"/>
      <circle cx="50" cy="51" r="29" fill="none" stroke="#5e0612" stroke-width="3" opacity=".55"/><circle cx="50" cy="50" r="29" fill="none" stroke="#ff8a98" stroke-width="1.4" opacity=".45"/>
      <text x="50" y="59" text-anchor="middle" font-size="25" font-weight="800" fill="#6d0816" font-family="Georgia,serif">C♥V</text><text x="50" y="57.6" text-anchor="middle" font-size="25" font-weight="800" fill="#ff9aa6" opacity=".55" font-family="Georgia,serif">C♥V</text>
      <ellipse cx="34" cy="26" rx="12" ry="6" fill="#fff" opacity=".28" transform="rotate(-30 34 26)"/></svg>`,
    s = document.createElement('div');
  s.className = 'ra-scelle';
  s.innerHTML = `<i class="rs-lampe"></i><div class="rs-pile">
      <div class="rs-dos2"></div><div class="rs-feuilles"><i></i><i></i><i></i></div><i class="rs-lum"></i>
      <div class="rs-dos"><b class="rs-onglet">N° 24</b><i class="rs-cafe"></i>
        <p class="rs-n">Police judiciaire de Lyon · Affaire n°24</p>
        <p class="rs-t">Le récap de<br>notre relation</p>
        <div class="rs-etiq"><p><span>Affaire</span>Le bracelet au cœur rose</p><p><span>Enquêtrice</span><em>Célestine</em></p><p><span>Ouvert le</span>1er déc. 2026</p><p><span>Classé le</span>24 déc. 2026</p></div>
        <figure class="rs-pola"><img src="${RECAP.bracelet}" alt=""><figcaption>pièce n°1</figcaption><i class="rs-trombone"></i></figure><p class="rs-conf">CONFIDENTIEL</p>
      </div>
      <div class="rs-bande"><i class="rs-g">${bd}</i><i class="rs-d">${bd}</i></div>
      <div class="rs-cire"><i class="rs-cg">${cire}</i><i class="rs-cd">${cire}</i><svg class="rs-fis" viewBox="0 0 100 100"><path d="M50 4 46 22 53 34 45 50 54 64 47 80 51 97" pathLength="1"/></svg></div>
    </div><p class="rs-aide"><span class="rs-doigt">👆</span>Glisse ton doigt sur le scellé pour le briser</p>`;
  o.appendChild(s);
  let x0 = null,
    y0 = 0,
    fait = 0;
  const ec = v => s.style.setProperty('--ec', v.toFixed(3));
  const dechire = () => {
    if (fait) return;
    fait = 1;
    E.scelle = 0;
    ec(1);
    s.classList.add('ouvert');
    go();
    E.sfx('tampon', 1);
    setTimeout(() => E.sfx('swish', 1), 380);
    setTimeout(() => s.remove(), 2100);
  };
  E.dechire = dechire;
  s.addEventListener('pointerdown', e => (e.stopPropagation(), (x0 = e.clientX), (y0 = e.clientY), s.classList.add('tire')));
  s.addEventListener('pointermove', e => {
    if (x0 == null || fait) return;
    ec(Math.min(1, Math.hypot(e.clientX - x0, e.clientY - y0) / (Math.min(innerWidth, innerHeight) * 0.35)));
  });
  // (le son ne peut partir que sur un toucher terminé : on brise au lâcher, que le doigt ait glissé ou juste touché)
  s.addEventListener('pointerup', e => (e.stopPropagation(), dechire()));
  s.addEventListener('pointercancel', e => (e.stopPropagation(), (x0 = null), s.classList.remove('tire'), ec(0)));
}
// ⏱️ le temps de jeu en choses qui nous parlent (page 4) : [emoji, singulier, pluriel, durée d'une fois en secondes, couleur, fond clair ?]
const RECAPEQ = [
  ['🚗', 'aller-retour Écully ⇄ Trévoux', 'allers-retours Écully ⇄ Trévoux', 3600, '#ffd23f', 1],
  ['🎬', 'film de Noël', 'films de Noël', 7200, '#ff5ca8'],
  ['📺', 'épisode de Lupin', 'épisodes de Lupin', 2700, '#c6ff3d', 1]
];
// le haut d'une diapositive de chapitre : « Chapitre » + son grand numéro + son titre (délais en secondes)
const recapChapH = (n, d) =>
  `${ra('ra-slam', d, '<p class="rk-chk">Chapitre</p>')}${ra('ra-pop', d + 0.25, `<p class="rk-chn rk-bat">${n}</p>`)}${rkMots(RECAPCHAP[n - 1][0], d + 0.6, 'rk-h2 rk-cht')}`;
const RECAPPAGES = [
  // 0 · l'ouverture : « Le récap de notre relation » et son sommaire en trois chapitres (l'intro calme de Levitating)
  {
    cl: 'rk-pgouv',
    h: D => `<div class="ra-c">
      ${ra('ra-blur', 0.3, '<p class="rk-k">Célestine & Valentin · 2025 → 2026</p>')}
      ${rkMots('Le récap de', rb(1), 'rk-lead')}
      ${ra('ra-slam', rh(3), '<p class="rk-h1 rk-or rk-ouvt">notre relation</p>')}
      <div class="rk-somm">${RECAPCHAP.map((c, i) =>
        ra('ra-left', rh(6 + i * 2), `<p class="rk-somi"><span>${i + 1}</span><b>${c[0]}</b><small>${c[1]}</small></p>`)
      ).join('')}</div>
      ${ra('ra-up', rb(12.5), '<p class="rk-it">On commence ?</p>')}
    </div>`,
    go: (el, f, D, P) => P.push(setTimeout(() => f.eclat(0.5, 0.3, 40), rb(3) * 1000))
  },
  // 1 · 📖 chapitre 1 : le calendrier (la batterie entre) : le dossier classé
  {
    cl: 'rk-pgchap rk-pgch1',
    h: D => `<div class="ra-c rk-chap">
      ${recapChapH(1, 0.05)}
      ${ra('ra-br', rb(2), `<div class="rk-brac"><img src="${RECAP.bracelet}" alt=""><i class="rk-brille"></i></div>`)}
      ${ra('ra-up', rb(3), '<p class="rk-it rk-it-l">Dossier n°24 · le bracelet au cœur rose</p>')}
      ${ra('ra-tampon', rh(5, 0.42), '<b>CLASSÉ</b>')}
    </div>`,
    go: (el, f, D, P, E) => {
      E.secoue();
      f.eclat(0.5, 0.32, 90);
      P.push(setTimeout(() => (E.secoue(), f.eclat(0.5, 0.6, 60)), rb(5) * 1000));
    }
  },
  // 2 · le titre
  {
    cl: 'rk-pgtitre',
    h: D => `${rkBande('CÉLESTINE ✦ DOSSIER N°24 ✦ RÉCAP 2026 ✦ ', 'rk-b1', 0.2)}${rkBande('ENQUÊTRICE ♥ LYON ♥ DÉCEMBRE ♥ ', 'rk-b2', 0.45)}
    <div class="ra-c">
      ${ra('ra-pop', 0.1, '<p class="rk-pill">Récap · Décembre 2026</p>')}
      ${ra('ra-left', 0.05, '<p class="rk-geant">TON</p>')}
      ${ra('ra-right', rh(1), '<p class="rk-geant rk-jaune rk-bat">ANNÉE</p>')}
      ${ra('ra-up', rb(1.5), '<p class="rk-it rk-it-xl">d’enquêtrice</p>')}
      ${ra('ra-sign', rb(2.5), '<p class="rk-main">Célestine</p><svg class="rk-trait" viewBox="0 0 300 30"><path d="M6 20C70 4 150 30 294 10" pathLength="1"/></svg>')}
      <div class="rk-puces">${[
        [D.reussis, 'défis', '#ffd23f'],
        [D.earned, 'étoiles', '#fff'],
        [D.BO.filter(b => b.ok).length + (D.fin ? 1 : 0), 'suspects', '#ff8a3d']
      ]
        .map((x, i) =>
          ra('ra-slam', rh(4 + i), `<div class="rk-puce" style="--c:${x[2]}"><b>${recapNb(x[0])}</b><small>${x[1]}</small></div>`)
        )
        .join('')}</div>
    </div>`,
    go: (el, f) => f.eclat(0.5, 0.4, 80)
  },
  // 3 · les 24 jours
  {
    h: D => `<div class="ra-c">
      <div class="rk-ligne2">${rkMots('24 jours.', 0.1, 'rk-h2')}${rkMots('24 défis.', rh(1), 'rk-h2 rk-or')}</div>
      <div class="rk-jours">${D.J.map(
        (x, i) =>
          `<i class="rk-j rk-${x.k}" style="--d:${rb(2 + i / 3).toFixed(2)}s"><em>${x.k == 'ferme' ? '🔒' : RECAPJEU[DAYS[x.d].g] || '🎮'}</em><s>${{ top: '★', ok: '✓', perdu: '♥', cours: '…', ferme: '' }[x.k]}</s><span class="rk-porte"><b>${x.d}</b></span></i>`
      ).join('')}</div>
      ${ra('ra-pop', rh(11), `<p class="rk-gros rk-bat">${rkRoll(D.top, rb(11))}</p><p class="rk-it rk-it-l">défis réussis du premier coup</p>`)}
      ${D.dur ? ra('ra-slam', rh(14), `<p class="rk-bloc" style="--c:#ff4f5e;--r:-2deg">😤 Le plus coriace : <b>jour ${D.dur.d} · ${esc(recapNomJeu(DAYS[D.dur.d].g).n)}</b> (${recapPl(D.dur.f + (D.dur.k == 'perdu' ? 0 : 1), 'essai')})</p>`) : ''}
      ${ra('ra-up', rb(12), '<p class="rk-leg"><span><i class="rk-top"></i>du premier coup</span><span><i class="rk-ok"></i>réussi</span><span><i class="rk-perdu"></i>perdu</span></p>')}
    </div>`
  },
  // 4 · le temps de jeu
  {
    h: D => {
      const t = recapDuree(D.tj);
      return `<div class="ra-c">
      ${rkMots('Au total, tu as passé', 0.1, 'rk-lead')}
      <div class="rk-temps ra-a ra-pop" style="--d:${rb(2).toFixed(2)}s">${rkForme('fleur', '#c6ff3d', 'rk-tourne rk-fond-f')}
        <span class="rk-q ra-part" style="--d:${(rb(8) - 0.12).toFixed(2)}s">?</span>
        <div class="rk-tn ra-a ra-slam${t.h ? ' long' : ''}" style="--d:${rh(8).toFixed(2)}s"><div class="rk-bat">${t.h ? `${rkRoll(t.h, rb(8))}<small>h</small>${rkRoll(String(t.m).padStart(2, '0'), rb(8) + 0.3)}` : `${rkRoll(t.m, rb(8))}<small>min</small>`}</div></div></div>
      ${ra('ra-up', rb(10), '<p class="rk-it rk-it-l">à mener l’enquête</p>')}
      ${RECAPEQ.map((q, k) =>
        ra(
          'ra-slam',
          rh(11 + k * 2),
          `<p class="rk-bloc${q[5] ? ' rk-fonce' : ''}" style="--c:${q[4]};--r:${[-3, 2, -1.5][k]}deg">${q[0]} ${['Soit', 'Ou', 'Ou encore'][k]} <b>${recapPl(Math.max(1, Math.round(D.tj / q[3])), q[1], q[2])}</b></p>`
        )
      ).join('')}
    </div>`;
    },
    go: (el, f, D, P, E) => P.push(setTimeout(() => (E.secoue(), f.eclat(0.5, 0.42, 90)), rb(8) * 1000)) // le refrain
  },
  // 5 · les étoiles
  {
    h: D => {
      const mx = Math.max(40, ...D.J.map(x => x.sc)),
        dep = Math.max(0, D.earned - Math.max(0, S.pts || 0));
      return `<div class="ra-c">
      ${rkMots('Ta fortune', 0.05, 'rk-lead')}
      ${ra('ra-slam', 0, `<p class="rk-geant rk-or rk-etoiles">${rkRoll(D.earned, 0.05)}</p><p class="rk-it rk-it-l">étoiles gagnées</p>`)}
      <div class="rk-cols">${D.J.map((x, i) => {
        const n = x.sc ? Math.max(1, Math.round((8 * x.sc) / mx)) : 0;
        return `<i style="--k:${i}" class="${n ? '' : 'vide'}">${Array.from({ length: n }, (_, j) => `<s style="--d:${(rb(1.5 + i / 10) + j * 0.07).toFixed(2)}s">★</s>`).join('')}</i>`;
      }).join('')}</div>
      ${ra('ra-up', rb(2), '<p class="rk-leg"><span>Les étoiles de chaque jour, du 1er au 24</span></p>')}
      <div class="rk-puces">${ra('ra-slam', rh(5), `<div class="rk-puce" style="--c:#7ae8ff"><b>${D.gem}</b><small>💎 ${D.gem > 1 ? 'gemmes' : 'gemme'}</small></div>`)}${D.de ? ra('ra-slam', rh(6), `<div class="rk-puce" style="--c:#ffd23f"><b>${D.de}</b><small>🎲 ${D.de > 1 ? 'lancers de dé' : 'lancer de dé'}</small></div>`) : ''}</div>
      ${dep ? `<span class="rk-sac ra-a ra-pop" style="--d:${rh(6.5).toFixed(2)}s">🛍️</span>${ra('ra-slam', rh(8), `<p class="rk-bloc rk-dep" style="--c:#ff5ca8;--r:-2deg">🛍️ dont <b>${recapNb(dep)}</b> dépensées à la boutique</p>`)}` : ''}
    </div>`;
    },
    go: (el, f, D, P, E) => {
      P.push(setTimeout(() => (E.secoue(), f.eclat(0.5, 0.3, 120, 2)), 260));
      // la boutique aspire les étoiles dépensées : celles du haut des colonnes s'envolent dans le sac
      const sac = el.querySelector('.rk-sac');
      if (sac)
        P.push(
          setTimeout(
            () => {
              const S0 = [...el.querySelectorAll('.rk-cols s')].reverse(),
                dep = Math.max(0, D.earned - Math.max(0, S.pts || 0)),
                n = Math.round(S0.length * Math.min(1, dep / Math.max(1, D.earned))),
                b = sac.getBoundingClientRect();
              S0.sort((a, z) => a.getBoundingClientRect().top - z.getBoundingClientRect().top)
                .slice(0, n)
                .forEach((st, k) => {
                  const r = st.getBoundingClientRect();
                  st.classList.add('fige');
                  st.style.transitionDelay = (k * 0.012).toFixed(3) + 's';
                  st.offsetWidth;
                  st.classList.add('aspire');
                  st.style.transform = `translate(${b.left + b.width / 2 - r.left - r.width / 2}px,${b.top + b.height / 2 - r.top - r.height / 2}px) scale(.3)`;
                });
              P.push(setTimeout(() => (sac.classList.add('plein'), E.sfx('pop', 0.8)), 700 + n * 12));
            },
            rb(7) * 1000
          )
        );
    }
  },
  // 6 · la boutique : le ticket de caisse
  {
    h: D => {
      const n = (S.bons || []).length,
        dt = b => {
          const d = new Date(b.at || Date.now());
          return String(d.getDate()).padStart(2, '0') + '/12';
        };
      return `<div class="ra-c">
      ${rkMots('Ton ticket de caisse', 0.1, 'rk-lead')}
      <div class="rk-caisse ra-a ra-pop" style="--d:${rb(1).toFixed(2)}s"><i class="rk-fente"></i><div class="rk-tk"><div class="rk-tki">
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
        <p class="rk-tkm" style="--d:${rb(8).toFixed(2)}s">1 × câlin illimité <b>OFFERT</b><small>valable à vie ♥ V.</small></p>
      </div></div></div>
      ${D.deco ? ra('ra-slam', rh(8.5), `<p class="rk-bloc" style="--c:#7a1fa2;--r:-2deg">🎨 Et <b>${recapPl(D.deco, 'trésor')}</b> pour décorer ton calendrier</p>`) : ''}
    </div>`;
    }
  },
  // 7 · le jeu préféré, puis le top
  {
    h: D => {
      const L = D.parTemps.slice(0, 5),
        mx = (L[0] || {}).tt || 1,
        f = L[0];
      return `<div class="ra-c">
      ${rkMots('Ton jeu préféré…', 0.1, 'rk-lead')}
      ${f ? ra('ra-pop', rb(2), `<div class="rk-un">${rkForme('blob', '#ff3d7f', 'rk-tourne-l')}<span class="rk-q rk-tambour ra-part" style="--d:${(rb(8) - 0.12).toFixed(2)}s">🥁</span><span class="ra-a ra-slam" style="--d:${rh(8).toFixed(2)}s"><span class="rk-bat">${f.ic}</span></span></div>`) : ''}
      ${f ? ra('ra-up', rb(9), `<p class="rk-h2">${esc(f.n)}</p><p class="rk-pill rk-pill-f">${recapDureeT(f.tt)} · ${recapPl(f.p, 'partie')}</p>`) : ''}
      <div class="rk-top5">${L.slice(1)
        .map(
          (x, i) =>
            `<div class="rk-rang ra-a ra-left" style="--d:${rh(10 + i * 1.5).toFixed(2)}s"><span class="rk-num">${i + 2}</span><div><b>${x.ic} ${esc(x.n)}</b><i><u data-w="${(x.tt / mx).toFixed(3)}" data-at="${(rb(10 + i * 1.5) + 0.2).toFixed(2)}"></u></i></div><small>${Math.max(1, Math.round(x.tt / 60))} min</small></div>`
        )
        .join('')}</div>
      ${ra('ra-pop', rh(16.5), `<p class="rk-pill rk-pill-f">🎮 ${recapNb(D.parties)} parties jouées en tout</p>`)}
    </div>`;
    },
    go: (el, f, D, P, E) => P.push(setTimeout(() => (E.secoue(), f.eclat(0.5, 0.34, 80)), rb(8) * 1000)) // la musique repart
  },
  // 8 · les exploits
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
      ${rkEcho('EXPLOITS', 0.1, 'rk-h1')}
      <div class="rk-exploits">${C.map((c, i) =>
        ra(
          i % 2 ? 'ra-right' : 'ra-left',
          rh([2, 7, 12][i]),
          `<div class="rk-ex" style="--c:${coul[i]};--r:${[-3, 2.5, -1.5][i]}deg"><div class="rk-exi">${rkForme('etoile', '#1b1035', 'rk-tourne')}<span>${c[0]}</span></div><div><small>${c[1]}</small><b>${c[2]}</b><p>${c[3]}</p></div></div>`
        )
      ).join('')}</div>
    </div>`;
    }
  },
  // 9 · le tapissage : les 6 suspects alignés devant la toise, chacun sa pancarte ; puis la salle s'éteint,
  //     le projecteur grésille, flash : la photo d'identité judiciaire du vrai coupable
  {
    cl: 'rk-pgsus',
    h: D => `<div class="ra-c rk-tap">
      ${ra('ra-pop', 0.1, '<p class="rk-pill rk-tpill">Salle de tapissage · Lyon</p>')}
      ${rkEcho('SUSPECTS', 0.2, 'rk-h1')}
      ${rkMots(D.BO.every(b => b.ok) ? 'Tu les as tous fait craquer' : 'Tes auditions, une par une', rb(1), 'rk-it rk-it-l')}
      <div class="rk-sus">${D.BO.map(
        (b, i) =>
          `<div class="rk-s1 ra-a ra-drop${b.ok ? '' : ' nok'}" style="--d:${rh(1.5 + i * 1.5, 0.42).toFixed(2)}s"><div class="rk-ph"><span style="background-image:url(${b.img})"></span>${b.ok ? `<i class="rk-st" style="--d:${rh(2.5 + i * 1.5, 0.4).toFixed(2)}s">AVOUÉ</i>` : ''}</div><p class="rk-plaque"><span>N°${i + 1}</span><b>${esc(b.n)}</b><small>${b.ok ? (b.e > 1 ? recapPl(b.e, 'essai') : 'du 1er coup') : 'pas encore…'}</small></p></div>`
      ).join('')}</div>
    </div>
    <div class="rk-coup">
      ${rkMots('Et le vrai coupable…', rb(10.5) + 0.1, 'rk-lead')}
      ${ra(
        'ra-fondu',
        rh(12),
        `<div class="rk-mug"><div class="rk-mugph"><span style="background-image:url(${VIMG.v})"></span><i class="rk-st rk-st2" style="--d:${(rh(12) + 0.7).toFixed(2)}s">${D.fin ? 'COUPABLE' : 'EN FUITE'}</i><em class="rk-clin" style="--d:${rb(13.5).toFixed(2)}s">😉</em></div>
        <div class="rk-ardoise"><small>Police judiciaire · Lyon</small><b>VALENTIN</b><small>Dossier n°24 · 24·12·2026</small></div></div>`
      )}
      ${D.fin ? ra('ra-a', rh(15), '<svg class="rk-menot" viewBox="0 0 120 48"><g fill="none" stroke-width="7"><circle cx="24" cy="24" r="16" stroke="#c9ced8"/><circle cx="96" cy="24" r="16" stroke="#c9ced8"/><path d="M40 24h10m8 0h4m8 0h10" stroke="#9aa1ad" stroke-linecap="round"/></g><circle cx="24" cy="24" r="16" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/><circle cx="96" cy="24" r="16" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/></svg>') : ''}
      ${ra('ra-up', rb(13), `<p class="rk-it">${D.fin ? 'vaincu le 24 décembre, et pardonné 💘' : 'court toujours… 👀'}</p>`)}
      <i class="rk-flash"></i>
    </div>`,
    go: (el, f, D, P, E) => {
      D.BO.forEach((b, i) => b.ok && P.push(setTimeout(() => E.secoue(1), rb(2.5 + i * 1.5) * 1000)));
      P.push(setTimeout(() => el.classList.add('coup'), rb(10.5) * 1000));
      P.push(setTimeout(() => (el.classList.add('flash'), E.sfx('photo', 1), E.secoue()), rh(12) * 1000)); // le 2e refrain : clic-flash
      P.push(setTimeout(() => f.eclat(0.5, 0.45, 90, 'coeur'), (rh(12) + 0.8) * 1000));
      P.push(setTimeout(() => E.sfx('pop', 0.7), rb(13.5) * 1000)); // le clin d'œil
      if (D.fin) P.push(setTimeout(() => (E.sfx('tampon'), E.secoue()), rh(15) * 1000)); // clac : les menottes
    }
  },
  // 10 · les trouvailles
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
      ${rkMots('Ce que tu as déniché', 0.1, 'rk-lead')}
      <div class="rk-const"><svg viewBox="0 0 100 100" preserveAspectRatio="none">${P.slice(0, D.TR.length - 1)
        .map(
          (p, i) =>
            `<line x1="${p[0]}" y1="${p[1]}" x2="${P[i + 1][0]}" y2="${P[i + 1][1]}" pathLength="1" style="--d:${rb(1 + (i + 1) * 1.5).toFixed(2)}s"/>`
        )
        .join('')}</svg>
      ${D.TR.map((t, i) => {
        const z = (0.62 + 0.38 * Math.sqrt(Math.min(1, t.v / (t.m || 1)))).toFixed(2);
        return `<div class="rk-bul ra-a ra-pop" style="left:${P[i][0]}%;top:${P[i][1]}%;--d:${rh(1 + i * 1.5).toFixed(2)}s;--c:${coul[i]};--z:${z}"><div><span>${t.ic}</span><b>${rkRoll(t.v, rb(1 + i * 1.5))}<small>/${t.m}</small></b></div><em>${t.n}</em></div>`;
      }).join('')}</div>
      ${D.lock > 5 ? ra('ra-slam', rh(11), `<p class="rk-bloc" style="--c:#6f5bff;--r:-2deg">🔒 Tu as touché <b>${D.lock} fois</b> des cases encore fermées. On t’a vue 😏</p>`) : ''}
    </div>`;
    }
  },
  // 11 · le profil de détective
  {
    h: D => `<div class="ra-c">
      ${rkMots('Ton profil de détective', 0.1, 'rk-lead')}
      <div class="rk-radar ra-a ra-pop" style="--d:${rb(1).toFixed(2)}s"><svg viewBox="-135 -122 270 244"><defs><linearGradient id="rkrg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ff3d7f"/></linearGradient></defs>
        ${[0.33, 0.66, 1].map(r => `<polygon class="rk-rg" points="${D.AX.map((a, i) => recapPt(i, D.AX.length, r * 88).join(',')).join(' ')}"/>`).join('')}
        ${D.AX.map((a, i) => `<line class="rk-rg" x1="0" y1="0" x2="${recapPt(i, D.AX.length, 88)[0]}" y2="${recapPt(i, D.AX.length, 88)[1]}"/><text x="${recapPt(i, D.AX.length, 110)[0]}" y="${recapPt(i, D.AX.length, 110)[1] + 4}">${a.n}</text>`).join('')}
        <polygon class="rk-rv" points="0,0"/>${D.AX.map(() => '<circle class="rk-rp" r="4.5" cx="0" cy="0"/>').join('')}</svg></div>
      ${ra('ra-up', rb(6), '<p class="rk-k">Ton titre officiel</p>')}
      ${rkEcho(D.domi.t, rh(8, 0.15), 'rk-h2 rk-titre')}
      ${ra('ra-up', rb(10), `<p class="rk-it">${D.domi.x}</p>`)}
    </div>`,
    go: (el, f, D, P) => {
      const pg = el.querySelector('.rk-rv'),
        pts = [...el.querySelectorAll('.rk-rp')];
      if (!pg) return;
      const t0 = performance.now() + rb(2) * 1000; // le radar se déploie sur le 3e temps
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
      P.push(setTimeout(() => f.eclat(0.5, 0.66, 80), rb(8) * 1000));
    }
  },
  // 12 · son aura de l'année : une carte à collectionner holographique (façon carte rare), qui se retourne ;
  //      dans sa fenêtre, ses deux couleurs tournent autour de sa tête, nées de ses deux qualités les plus fortes
  {
    h: D => `<div class="ra-c rk-aura-p" style="--a1:${D.aura.c1};--a2:${D.aura.c2}">
      ${rkMots('Ton aura de l’année', 0.05, 'rk-lead')}
      <div class="rk-carte ra-a ra-fondu" style="--d:0.15s"><div class="rk-tilt"><div class="rk-ci">
        <div class="rk-cdos"><b>N°24</b><small>Dossier · Lyon</small></div>
        <div class="rk-cface">
          <div class="rk-cart"><div class="rk-aura"><i></i><i></i><i></i></div><i class="rk-crays"></i><span class="rk-ctete" style="background-image:url(${PHTETE.celestine})"></span><i class="rk-cspark"></i></div>
          <div class="rk-chead"><b>Célestine</b><span>PV <strong>24</strong> ♥</span></div>
          <p class="rk-crib">Commissaire · Dossier n°24 · Lyon</p>
          <div class="rk-cat">${D.aura.ax.map(a => `<p><i>${a.e}</i><b>${esc(a.n)}</b><em>${a.v}</em></p>`).join('')}</div>
          <div class="rk-cnomw">${ra('ra-slam', rh(3), `<p class="rk-aura-n">${esc(D.aura.nom)}</p>`)}</div>
          <p class="rk-cpied"><span>★ ULTRA RARE ★</span><span>024/024</span></p>
          <i class="rk-holo"></i><i class="rk-reflet"></i>
        </div>
      </div></div></div>
      ${ra('ra-up', rb(4.5), `<p class="rk-it">née de ${D.aura.q[0]} et de ${D.aura.q[1]}</p>`)}
    </div>`,
    // la carte suit l'inclinaison de la tablette (quand l'appareil la donne) ou le doigt qui glisse dessus ; sinon elle ondule seule
    go: (el, f, D, P) => {
      P.push(setTimeout(() => f.eclat(0.5, 0.45, 70), rh(3) * 1000));
      const c = el.querySelector('.rk-tilt');
      if (!c) return;
      const pose = (x, y) => (
        c.classList.add('main'),
        c.style.setProperty('--rx', x.toFixed(3)),
        c.style.setProperty('--ry', y.toFixed(3))
      );
      const inc = e =>
        e.gamma != null && el.isConnected && pose(Math.max(-1, Math.min(1, e.gamma / 30)), Math.max(-1, Math.min(1, (e.beta - 45) / 30)));
      addEventListener('deviceorientation', inc);
      P.push(setTimeout(() => removeEventListener('deviceorientation', inc), 30000));
      const carte = el.querySelector('.rk-carte');
      carte.addEventListener('pointerdown', e => e.stopPropagation());
      carte.addEventListener('pointerup', e => e.stopPropagation());
      carte.addEventListener('pointermove', e => {
        const r = carte.getBoundingClientRect();
        pose(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
      });
    }
  },
  // 13 · « Devine ta chanson n°1 » (façon Spotify) : elle touche une des 3 pochettes ; la réponse = sa chanson qui démarre
  {
    h: D => {
      const Q = recapQuizChoix(D);
      if (!Q.length)
        return `<div class="ra-c">${rkMots('Et maintenant…', 0.1, 'rk-lead')}${ra('ra-slam', rh(4), '<p class="rk-h2">ta bande-son 🎧</p>')}</div>`;
      return `<div class="ra-c rk-quiz">
      ${rkMots('Devine ta chanson n°1', 0.1, 'rk-lead')}
      ${ra('ra-up', rb(1), '<p class="rk-it">Touche la bonne pochette 👇</p>')}
      <div class="rk-qc">${Q.map(
        (c, i) =>
          `<button class="rk-qb ra-a ra-pop" data-j="${c.j}" style="--d:${rh(2 + i).toFixed(2)}s;--qc:${['#ff3d7f', '#3dd6ff', '#ffd23f'][i]}"><span class="rk-qp">${c.j}</span><span><b>${esc(c.titre)}</b><small>${esc(c.artiste)}</small></span></button>`
      ).join('')}</div>
      <p class="rk-qres"></p>
    </div>`;
    },
    go: (el, f, D, P, E) => {
      const fav = D.PL[0],
        L = [...el.querySelectorAll('.rk-qb')],
        res = el.querySelector('.rk-qres');
      if (!fav || !L.length) return;
      let fini = 0;
      const bonne = L.find(b => +b.dataset.j == fav.j);
      const repond = b => {
        if (fini) return;
        fini = 1;
        L.forEach(x => ((x.disabled = true), x.classList.add(x == bonne ? 'bon' : 'nul')));
        if (!b) res.textContent = '⏱️ Temps écoulé ! C’était celle-là 👆';
        else if (b == bonne) {
          res.textContent = '🎯 Exactement ! Tu te connais par cœur.';
          E.sfx('tampon');
          f.eclat(0.5, 0.5, 120);
        } else {
          b.classList.add('faux');
          res.textContent = `🙈 Raté ! C’était « ${fav.titre} »`;
          E.sfx('pop');
        }
        res.classList.add('vu');
        try {
          if (!E.demo) slog('📼', `Récap · devine sa chanson n°1 : ${!b ? 'pas répondu' : b == bonne ? 'trouvé 🎯' : 'raté'}`);
        } catch (_) {}
      };
      L.forEach(b => (b.onclick = e => (e.stopPropagation(), repond(b))));
      P.push(setTimeout(() => repond(null), rb(13) * 1000));
    }
  },
  // 14 · sa chanson préférée (elle passe pour de vrai : recapFav() ; sinon Levitating continue)
  {
    h: D => {
      const f = D.PL[0],
        joue = f && RECAPON && RECAPON.favOk;
      return `${f ? rkBande(esc(f.titre).toUpperCase() + ' ● ', 'rk-b3', rb(2)) : ''}<div class="ra-c">
      ${ra('ra-pop', 0, `<p class="rk-pill rk-pill-f">${joue ? '<i class="rk-eq"><u></u><u></u><u></u></i> En écoute : ta chanson n°1' : '🎧 Ta bande-son'}</p>`)}
      <div class="rk-vinyle ra-a ra-pop" style="--d:.05s">${joue ? `<div class="rk-eqr">${Array.from({ length: 32 }, (_, k) => `<u style="--a:${k * 11.25}deg"></u>`).join('')}</div>` : ''}<div class="rk-pochette rk-bat">${rkForme('fleur', '#ff3d7f', 'rk-tourne-l')}<b>${f ? f.j : 24}</b><small>${f ? 'jour' : 'chansons'}</small></div><div class="rk-disque"><i></i></div></div>
      ${f ? ra('ra-slam', 0.1, `<p class="rk-h2 rk-titre-ch">${esc(f.titre)}</p>`) + ra('ra-up', rb(1), `<p class="rk-it rk-it-l">${esc(f.artiste)}</p>`) : ra('ra-up', rb(1), '<p class="rk-h2">24 chansons, une par jour</p>')}
      ${f ? ra('ra-slam', rh(4), `<p class="rk-bloc rk-fonce" style="--c:#fff;--r:-2deg">🎧 <b>${recapPl(f.x, 'écoute')}</b> : ta plus écoutée du calendrier</p>`) : ''}
      ${
        D.PL.length > 1
          ? `<div class="rk-top5 rk-top3">${D.PL.slice(1, 4)
              .map(
                (c, i) =>
                  `<div class="rk-rang ra-a ra-left" style="--d:${rh(8 + i * 2).toFixed(2)}s"><span class="rk-num">${i + 2}</span><div><b>${esc(c.titre)}</b><small>${esc(c.artiste)}</small></div><small>${c.x}×</small></div>`
              )
              .join('')}</div>`
          : ''
      }
    </div>`;
    },
    go: (el, f, D, P, E) => {
      if (!E.favOk) return;
      P.push(setTimeout(() => (E.secoue(), f.eclat(0.5, 0.3, 100)), 120));
      // l'égaliseur suit l'énergie de sa chanson à l'instant joué (mesurée par recapFav), sinon il bat sur les temps
      const U = [...el.querySelectorAll('.rk-eqr u')],
        V = el.querySelector('.rk-vinyle'),
        nrj = (E.fav && E.fav.nrj) || '';
      if (!U.length) return;
      const lis = t => {
        const k = Math.round((t - RECAPFAV) * 100);
        return k >= 0 && k < nrj.length ? (nrj.charCodeAt(k) - 48) / 63 : null;
      };
      const pas = () => {
        if (!el.isConnected || E.fin) return;
        const t = E.t;
        let g = lis(t);
        if (g == null) {
          const b = RECAPB.filter(x => x <= t).pop() || 0;
          g = Math.max(0, 1 - (t - b) * 3);
        }
        U.forEach((u, k) => {
          const v = lis(t - (k % 8) * 0.03);
          u.style.transform = `rotate(var(--a)) translateY(var(--r)) scaleY(${(0.15 + 0.85 * (v == null ? g : v) * (0.55 + 0.45 * Math.abs(Math.sin(k * 1.7 + t * 2)))).toFixed(3)})`;
        });
        V.style.setProperty('--nrj', g.toFixed(3));
        requestAnimationFrame(pas);
      };
      requestAnimationFrame(pas);
    }
  },
  // 15 · 📖 la diapositive de liaison « Chapitre 2 · Nos messages » : sa chanson continue dessous (RECAPCH2 s), puis s'éteint
  //      sur l'écran verrouillé
  {
    cl: 'rk-pgchap',
    h: D => `<div class="ra-c rk-chap">
      ${ra('ra-fondu', 0.15, `<p class="rk-chfin">✓ Fin du chapitre 1 · ${RECAPCHAP[0][0]}</p>`)}
      ${rkMots('24 jours d’enquête…', 0.5, 'rk-lead')}
      ${ra('ra-up', 1.7, '<p class="rk-it rk-it-l">mais notre histoire, elle, s’écrit tous les jours.</p>')}
      <div class="rk-chsep ra-a ra-fondu" style="--d:3s"></div>
      ${recapChapH(2, 3.3)}
      ${ra('ra-up', 4.5, `<p class="rk-it">${nmF(NMD.total)} messages depuis le 1er mai 2025 💬</p>`)}
    </div>`,
    go: (el, f, D, P, E) => P.push(setTimeout(() => (E.secoue(), f.eclat(0.5, 0.55, 70)), 3600))
  },
  // 16 à 24 · 💬 le chapitre « Nos messages » (js/recap-messages.js) : l'écran verrouillé dans le silence, puis notre histoire sur « Golden Hour »
  ...NMPAGES,
  // 25 · 📖 la diapositive de liaison « Chapitre 3 · Nos premières fois » : l'écran du téléphone vient de s'éteindre avec
  //      « Golden Hour », et « Those Eyes » se lève tout doucement dessous
  {
    cl: 'rk-pgchap',
    h: D => `<div class="ra-c rk-chap">
      ${ra('ra-fondu', 0.3, `<p class="rk-chfin">✓ Fin du chapitre 2 · ${RECAPCHAP[1][0]}</p>`)}
      ${rkMots(nmF(NMD.total) + ' messages…', 0.8, 'rk-lead')}
      ${ra('ra-up', 2, '<p class="rk-it rk-it-l">mais certains moments ne s’écrivent pas : ils se vivent.</p>')}
      <div class="rk-chsep ra-a ra-fondu" style="--d:3.4s"></div>
      ${recapChapH(3, 3.7)}
    </div>`,
    go: (el, f, D, P) => P.push(setTimeout(() => f.eclat(0.5, 0.6, 50, 'coeur'), 4300))
  },
  // 26 · l'interlude : « Et pour finir… » ; « le dessin devient réel » : notre croquis se dessine, se colorie, puis devient
  //      la vraie photo (RECAP.dessin, faits par outils/recap/dessin.py), juste avant les photos de nos premières fois
  {
    h: D => `<div class="ra-c rk-inter">
      ${ra('ra-fondu', 0.4, '<p class="rk-it rk-it-xl">Et pour finir…</p>')}
      <div class="rk-dess ra-a ra-fondu" style="--d:.8s">
        <img class="rk-dess-t" src="${RECAP.dessin.trait}" alt=""><img class="rk-dess-c" src="${RECAP.dessin.couleur}" alt=""><img class="rk-dess-p" src="${RECAP.dessin.photo}" alt="">
      </div>
      ${ra('ra-blur', 5.2, '<p class="rk-h2 rk-or">voici toutes nos premières fois ❤️</p>')}
    </div>`,
    go: (el, f, D, P) => P.push(setTimeout(() => f.eclat(0.5, 0.45, 40, 'coeur'), 4900))
  },
  // 27 · nos premières fois, dans l'ordre de notre histoire : une photo tous les RECAPPHB temps de « Those Eyes », tout en douceur
  {
    h: D => `<div class="ra-c rk-souv">
      ${ra('ra-up', 0.1, '<p class="rk-k">Nos premières fois</p>')}
      <div class="rk-polas">${D.PH.map(
        (p, i) =>
          `<figure class="rk-pola" style="--d:${rb(i * RECAPPHB).toFixed(2)}s;--r:${[-4, 3.5, -2.5, 4.5, -1.5, 3][i % 6]}deg;--x:${[-10, 9, -6, 8, -3, 5][i % 6]}px"><span style="background-image:url(${p.src});background-position:${p.pos}"></span><figcaption>${esc(p.t)}<small>${esc(p.dt)}</small></figcaption></figure>`
      ).join('')}</div>
    </div>`
  },
  // 28 · le dernier chiffre : le temps passé ensemble depuis le 3 juin 2025 (la date gravée sur le bracelet), qui tourne en direct,
  //      sur la photo de Tenerife sous les étoiles, pendant le passage calme de « Those Eyes » (45 temps, jusqu'au grand refrain) ;
  //      puis les chiffres s'effacent et toutes nos photos volent se ranger en cœur (recapMosa()), et « Je t'aime, mon cœur »
  {
    cl: 'rk-pgch',
    h: D => {
      const e = recapEnsemble();
      return `<div class="rk-mot" style="background-image:url(${RECAP.mot})"></div><div class="ra-c rk-chiffre">
      ${ra('ra-up', 0.1, '<p class="rk-it rk-it-xl">Et un dernier chiffre…</p>')}
      ${ra('ra-pop', rh(3), `<p class="rk-geant rk-or">${rkRoll(e.j, rb(3))}</p><p class="rk-main">jours ensemble</p>`)}
      <div class="rk-ens">
        ${ra('ra-left', rh(7), `<p><b>${rkRoll(e.h, rb(7))}</b> heures</p>`)}
        ${ra('ra-right', rh(8), `<p><b>${rkRoll(e.m, rb(8))}</b> minutes</p>`)}
        ${ra('ra-left', rh(9), `<p><b class="rk-sec">${recapNb(e.s)}</b> secondes ⏳</p>`)}
      </div>
      ${ra('ra-up', rb(12), '<p class="rk-it rk-it-l">depuis le 3 juin 2025</p>')}
      ${ra('ra-slam', rh(18), '<p class="rk-bloc" style="--c:#ffd76a;--r:-3deg;color:#1b1035">📺 Prochain épisode : <b>2027</b></p>')}
    </div>
    ${recapMosa()}
    ${ra('ra-sign rk-taimep', rb(RECAPMT + 2), '<p class="rk-main rk-taime">Je t’aime, mon cœur ❤️</p>')}`;
    },
    // les secondes tournent pour de vrai ; les chiffres s'effacent, les photos arrivent, le cœur bat, des cœurs pour le « je t'aime »
    go: (el, f, D, P) => {
      P.push(setInterval(() => el.querySelector('.rk-sec') && (el.querySelector('.rk-sec').textContent = recapNb(recapEnsemble().s)), 250));
      P.push(setTimeout(() => el.classList.add('mosa'), rb(RECAPM0) * 1000));
      P.push(setTimeout(() => (el.classList.add('bat'), f.eclat(0.5, 0.42, 70)), rb(RECAPMT) * 1000));
      P.push(setTimeout(() => f.eclat(0.5, 0.84, 90, 'coeur'), rb(RECAPMT + 2) * 1000 + 500));
    }
  },
  // 29 · la carte finale
  {
    cl: 'rk-pgfin',
    h: D => `<div class="ra-c">
      <div class="rk-fin ra-a ra-flipin" style="--d:.5s">
        <div class="rk-finh">${rkForme('eclat', '#ffd23f', 'rk-tourne rk-fh1')}${rkForme('fleur', '#7a1fa2', 'rk-tourne-l rk-fh2')}${rkForme('coeur', '#ff3d7f', 'rk-fh3')}<img src="${RECAP.bracelet}" alt=""></div>
        <p class="rk-k">Le récap de notre relation</p>
        <p class="rk-h2">Célestine <span class="rk-or">&</span> Valentin</p>
        <p class="rk-aura-c" style="--a1:${D.aura.c1};--a2:${D.aura.c2}">Commissaire Célestine · aura ${esc(D.aura.nom)}</p>
        <p class="rk-finch"><span>1</span>${RECAPCHAP[0][0]}</p>
        <div class="rk-grille">
          <div><b>${recapDureeT(D.tj)}</b><small>de jeu</small></div>
          <div><b>${D.reussis}/24</b><small>défis</small></div>
          <div><b>${recapNb(D.earned)}</b><small>étoiles</small></div>
          <div><b>${D.BO.filter(b => b.ok).length + (D.fin ? 1 : 0)}/7</b><small>suspects</small></div>
          <div><b>${(D.TR[0] || {}).v || 0}/24</b><small>œufs</small></div>
          <div><b>${recapNb(D.parties)}</b><small>parties</small></div>
        </div>
        ${D.PL[0] ? `<p class="rk-finc">🎧 ${esc(D.PL[0].titre)} · ${esc(D.PL[0].artiste)}</p>` : ''}
        <p class="rk-finch"><span>2</span>${RECAPCHAP[1][0]}</p>
        <div class="rk-grille">
          <div><b>${nmF(NMD.total)}</b><small>messages</small></div>
          <div><b>${Math.round(NMD.total / NMD.jours)}</b><small>par jour</small></div>
          <div><b>${nmF(NMD.bavard.n)}</b><small>en un jour</small></div>
          <div><b>${NMD.vocaux[0] + NMD.vocaux[1]}</b><small>vocaux</small></div>
          <div><b>${NMD.emoji[0]} ×${nmF(NMD.emoji[1])}</b><small>emoji n°1</small></div>
          <div><b>${NMD.serie} j</b><small>sans silence</small></div>
        </div>
        <p class="rk-finch"><span>3</span>${RECAPCHAP[2][0]}</p>
        <div class="rk-grille rk-grille2">
          <div><b>${RECAPPH.length}</b><small>premières fois</small></div>
          <div><b>${recapNb(recapEnsemble().j)}</b><small>jours ensemble</small></div>
        </div>
        <p class="rk-main rk-main-p">Dossier classé · avec amour, Valentin</p>
      </div>
      <div class="rk-btns ra-a ra-up" style="--d:1.8s"><button class="rk-btn" data-f="video">🎬 Enregistrer la vidéo</button><button class="rk-btn alt" data-f="enreg">🖼️ Enregistrer l’image</button><button class="rk-btn alt" data-f="revoir">🔁 Revoir</button><button class="rk-btn alt" data-f="fermer">Fermer</button></div>
    </div>`,
    go: (el, f, D, P) => P.push(setTimeout(() => f.eclat(0.5, 0.35, 140), 900))
  }
];
// les couleurs de l'aura : une par qualité du profil (n = nom de la couleur, a = adjectif quand elle vient en 2e)
const RECAPAU = {
  pers: { c: '#ff6b3d', n: 'Corail', a: 'ardent', de: 'ta persévérance', e: '🔥' },
  prec: { c: '#3d7bff', n: 'Saphir', a: 'électrique', de: 'ta précision', e: '🎯' },
  obs: { c: '#2ee6a6', n: 'Menthe', a: 'mystique', de: 'ton sens de l’observation', e: '🔍' },
  cur: { c: '#b06bff', n: 'Lilas', a: 'pétillant', de: 'ta curiosité', e: '✨' },
  ch: { c: '#ffd23f', n: 'Or', a: 'scintillant', de: 'ta chance', e: '🍀' },
  sh: { c: '#ff3d9a', n: 'Rose', a: 'sucré', de: 'ton amour du shopping', e: '🛍️' }
};
// le jeu « Devine ta chanson n°1 » : sa n°1 + deux autres (ses suivantes, sinon d'autres chansons de la playlist), mélangées
function recapQuizChoix(D) {
  const f = D.PL[0];
  if (!f) return [];
  const autres = D.PL.slice(1, 3);
  const reste = (CONTENU.playlist || []).map((c, i) => ({ ...c, j: i + 1 })).filter(c => c.j != f.j && !autres.some(a => a.j == c.j));
  while (autres.length < 2 && reste.length) autres.push(reste.splice(Math.floor(Math.random() * reste.length), 1)[0]);
  return [f, ...autres].sort(() => Math.random() - 0.5);
}
// la mosaïque en cœur du dernier chiffre : nos 42 photos (media/recap/mosaique.jpg, 7 par ligne, faite par
// outils/recap/mosaique.py) rangées dans une grille de 9 × 8 cases en forme de cœur (51 cases : quelques photos reviennent) ;
// elles se retournent une à une comme des cartes, en remplissant le cœur depuis sa pointe, entre les temps RECAPM0 et RECAPMT
// de la page (--d compte depuis la classe mosa, posée au temps RECAPM0), sans bruitage ; le cœur bat au temps RECAPMT
const RECAPMN = 42,
  RECAPM0 = 20,
  RECAPMT = 28;
function recapMosa() {
  const C = 9,
    L = 8,
    cases = [];
  for (let r = 0; r < L; r++)
    for (let c = 0; c < C; c++) {
      const x = -1.17 + ((c + 0.5) * 2.34) / C,
        y = 1.25 - ((r + 0.5) * 2.3) / L;
      if ((x * x + y * y - 1) ** 3 - x * x * y ** 3 <= 0) cases.push([c, r]);
    }
  // le cœur se remplit depuis sa pointe : rangée par rangée vers le haut, du milieu vers les bords
  const rang = cases.map((_, k) => k).sort((a, b) => cases[b][1] - cases[a][1] || Math.abs(cases[a][0] - 4) - Math.abs(cases[b][0] - 4)),
    ordre = [],
    ph = [...Array(RECAPMN).keys()].sort(() => Math.random() - 0.5);
  rang.forEach((k, i) => (ordre[k] = i));
  return `<div class="rk-mo">${cases
    .map(([c, r], k) => {
      const n = ph[k % RECAPMN];
      return `<i style="left:${((c * 100) / C).toFixed(2)}%;top:${((r * 100) / L).toFixed(2)}%;background-position:${((n % 7) * 100) / 6}% ${(Math.floor(n / 7) * 100) / (Math.ceil(RECAPMN / 7) - 1)}%;--d:${(rb(RECAPM0 + 0.5) - rb(RECAPM0) + (ordre[k] / cases.length) * (rb(RECAPMT) - rb(RECAPM0 + 0.5) - 0.7)).toFixed(2)}s;--r:${(c - 4) * 6}deg"></i>`;
    })
    .join('')}</div>`;
}
// le temps passé ensemble depuis le 3 juin 2025 (jours, heures, minutes, secondes)
function recapEnsemble() {
  const ms = Math.max(0, Date.now() - new Date(2025, 5, 3).getTime());
  return { j: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5), m: Math.floor(ms / 6e4), s: Math.floor(ms / 1e3) };
}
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
    // de 1,00 m (en bas) à 2,20 m (en haut), une ligne tous les 10 cm, le chiffre tous les 20 cm
    for (let k = 0, dy = H / 12; k <= 12; k++) {
      const yy = H - k * dy;
      x.lineWidth = k % 2 ? 1 : 2.5;
      x.beginPath();
      x.moveTo(0, yy);
      x.lineTo(W, yy);
      x.stroke();
      if (k % 2 == 0 && k) (x.fillText(String(100 + k * 10), 8, yy - 6), x.fillText(String(100 + k * 10), W - 34, yy - 6));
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
  bokeh(x, W, H, s, p, C, M) {
    // de grosses lumières floues qui flottent doucement, comme une vieille photo de fête
    if (!M.B)
      M.B = Array.from({ length: 16 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.06 + Math.random() * 0.14,
        v: 0.004 + Math.random() * 0.01,
        ph: Math.random() * 7,
        c: C[1 + (i % 3)]
      }));
    const g0 = x.createLinearGradient(0, 0, 0, H);
    g0.addColorStop(0, recapRgba(C[1], 0.1));
    g0.addColorStop(1, recapRgba(C[2], 0.16));
    x.fillStyle = g0;
    x.fillRect(0, 0, W, H);
    const m = Math.max(W, H);
    for (const b of M.B) {
      const cx = (b.x + Math.sin(s * 0.1 + b.ph) * 0.05) * W,
        cy = ((((b.y - s * b.v) % 1.2) + 1.2) % 1.2) * H - 0.1 * H,
        r = b.r * m * (1 + p * 0.05),
        g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      g.addColorStop(0, recapRgba(b.c, 0.22 + 0.08 * Math.sin(s * 0.7 + b.ph)));
      g.addColorStop(0.6, recapRgba(b.c, 0.1));
      g.addColorStop(1, recapRgba(b.c, 0));
      x.fillStyle = g;
      x.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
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
Object.assign(RECAPM, NMM); // 💬 les décors du chapitre « Nos messages » (bulles, ondes, clavier, cœurs, emojis, écran verrouillé)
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
  } else if (ty == 'monte') {
    // l'écran qu'on déverrouille : la page monte par le bas, avec un bord arrondi
    const h = H * k * 1.08;
    if (x.roundRect) x.roundRect(0, H - h, W, h + 40, [40, 40, 0, 0]);
    else x.rect(0, H - h, W, h);
  } else if (ty == 'bulle') {
    // une bulle de conversation qui grandit depuis l'endroit touché (ou le bas à gauche)
    const r = k * L * 1.15,
      bx = ox - r * 0.55,
      by = oy - r * 0.8;
    if (x.roundRect) x.roundRect(bx, by, r * 1.5, r * 1.15, r * 0.35);
    else x.rect(bx, by, r * 1.5, r * 1.15);
    x.moveTo(bx + r * 0.25, by + r * 1.1);
    x.lineTo(bx + r * 0.05, by + r * 1.4);
    x.lineTo(bx + r * 0.6, by + r * 1.1);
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
    if (sc.img) return x.drawImage(sc.img, 0, 0, W, H);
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
        if (tr) {
          // (un volet était en cours : on fige l'image telle qu'elle est, et le nouveau volet part de là)
          const im = document.createElement('canvas');
          im.width = cv.width;
          im.height = cv.height;
          im.getContext('2d').drawImage(cv, 0, 0);
          old = { img: im };
        } else old = cur;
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
/* ---------- sa chanson préférée : retrouvée dans ses musiques, puis son passage le plus fort et ses temps ---------- */
// rend { url, off: où commencer dans le fichier (sur un temps), temps: [temps après off] }, ou null si elle n'est pas sur l'appareil
async function recapFav(D) {
  const f = D.PL[0];
  if (!f || typeof MDB == 'undefined') return null;
  const v = await MDB.one(f.j);
  if (!v || !v.blob) return null;
  const url = URL.createObjectURL(v.blob);
  try {
    // décodée en petit (11 025 Hz) : assez pour sentir l'énergie et les temps, sans remplir la mémoire
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
      oc = new OAC(1, 11025, 11025),
      buf = await v.blob.arrayBuffer(),
      ab = await new Promise((res, rej) => {
        const p = oc.decodeAudioData(buf, res, rej);
        if (p && p.then) p.then(res, rej);
      });
    const R = ab.sampleRate,
      c0 = ab.getChannelData(0),
      c1 = ab.numberOfChannels > 1 ? ab.getChannelData(1) : c0,
      hop = Math.round(R / 100), // une mesure d'énergie toutes les 10 ms
      n = Math.floor(c0.length / hop),
      en = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      let e = 0;
      for (let j = i * hop, J = j + hop; j < J; j++) {
        const x = (c0[j] + c1[j]) / 2;
        e += x * x;
      }
      en[i] = Math.sqrt(e / hop);
    }
    const cum = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) cum[i + 1] = cum[i] + en[i];
    const moy = (a, b) => (cum[Math.min(n, b)] - cum[Math.max(0, a)]) / Math.max(1, Math.min(n, b) - Math.max(0, a)),
      W = RECAPFAVD * 100,
      dur = n / 100;
    // le passage le plus fort (souvent le refrain), pas tout au début ni tout à la fin
    let best = -1,
      d0 = 0;
    for (
      let i = Math.round(Math.max(8, dur * 0.15) * 100), I = Math.round(Math.min(dur - RECAPFAVD - RECAPCH2 - 2, dur * 0.8) * 100);
      i <= I;
      i += 10
    ) {
      const m = moy(i, i + W);
      if (m > best) ((best = m), (d0 = i));
    }
    // … qui commence là où le son monte d'un coup (le début du refrain)
    let saut = -1;
    for (let i = Math.max(100, d0 - 500); i <= d0 + 100 && i < n - 100; i += 5) {
      const r = moy(i, i + 100) - moy(i - 100, i);
      if (r > saut) ((saut = r), (d0 = i));
    }
    // les temps : là où le son attaque, et leur écart (de 70 à 180 battements par minute)
    const on = new Float32Array(W + 400);
    for (let k = 1; k < on.length && d0 + k < n; k++) on[k] = Math.max(0, Math.log(en[d0 + k] + 1e-4) - Math.log(en[d0 + k - 1] + 1e-4));
    let lag = 50,
      bl = -1;
    for (let L = 33; L <= 86; L++) {
      let ac = 0;
      for (let k = 0; k + L < on.length; k++) ac += on[k] * on[k + L];
      ac *= Math.exp(-0.5 * Math.pow(Math.log2(L / 50) / 0.6, 2)); // de préférence autour de 120 battements par minute
      if (ac > bl) ((bl = ac), (lag = L));
    }
    let ph = 0,
      bp = -1;
    for (let p = 0; p < lag; p++) {
      let sm = 0;
      for (let k = p; k < on.length; k += lag) sm += on[k] + 0.5 * (on[k - 1] || 0) + 0.5 * (on[k + 1] || 0);
      if (sm > bp) ((bp = sm), (ph = p));
    }
    const off = (d0 + ph) / 100,
      temps = [];
    for (let t = 0; t < RECAPFAVD + RECAPCH2 + 1; t += lag / 100) temps.push(+t.toFixed(3)); // (aussi sous « Chapitre 2 »)
    // l'énergie du passage joué, toutes les 10 ms, de 0 à 63 (l'égaliseur de sa page danse dessus) : une lettre par mesure
    const nn = Math.round((RECAPFAVD + RECAPCH2 + 1) * 100),
      i0 = Math.round(off * 100),
      seg = Array.from({ length: nn }, (_, k) => en[i0 + k] || 0),
      haut = seg.slice().sort((a, b) => a - b)[Math.floor(nn * 0.97)] || 1,
      nrj = seg.map(x => String.fromCharCode(48 + Math.round(63 * Math.min(1, x / haut)))).join('');
    return { url, off, temps, nrj, blob: v.blob };
  } catch (_) {
    return { url, off: 45, temps: null, blob: v.blob };
  }
}

/* ---------- les bruitages du récap, calés sur les animations ----------
   recapSfx(ac) rend jouer(nom, force, durée) ; les noms : boum (un bloc qui s'écrase), tampon, pop (une bulle, une pastille),
   swish (un élément qui glisse), whoosh (le volet d'une page), tic (une case), roule (un compteur qui défile), imprime (le ticket
   de caisse), tambour (la montée du suspense), crash (la révélation), paillettes (les éclats), photo (une photo qui se pose),
   vinyle (le disque qui sort), et pour « Nos messages » : buzz, ding, deverr, tape, envoye, eteint. */
// les bruitages : de vrais sons, tous sous licence CC0 (« SFX Kit », versions douces, outils/recap/sons.py), dans
// media/recap/sons/<nom>-<n>.mp3 : plusieurs versions par bruitage, tirées au hasard ; discrets sous la musique
const RECAPSONS = {
    boum: 3,
    tampon: 2,
    pop: 3,
    swish: 3,
    whoosh: 2,
    tic: 2,
    roule: 1,
    imprime: 1,
    tambour: 2,
    crash: 1,
    paillettes: 2,
    photo: 2,
    scratch: 1,
    vinyle: 1,
    buzz: 1,
    ding: 1,
    deverr: 1,
    tape: 1,
    envoye: 1,
    eteint: 1
  },
  RECAPSONV = 0.7;
function recapSfx(ac) {
  if (!ac) return () => {};
  const M = ac.createGain();
  M.gain.value = RECAPSONV;
  M.connect(ac.destination);
  const B = {},
    file = [];
  // (lus un par un, pas tous en même temps : le récap saccadait à l'ouverture sur téléphone ; d'abord une version de chaque)
  for (const [k, n] of Object.entries(RECAPSONS)) ((B[k] = []), file.push([k, 1]));
  for (const [k, n] of Object.entries(RECAPSONS)) for (let i = 2; i <= n; i++) file.push([k, i]);
  // 3 à la fois, et un fichier qui ne se décode pas en 4 s est laissé de côté (avant, un seul fichier bloqué empêchait
  // tous les suivants : plus aucun bruitage)
  const un = async ([k, i]) => {
    try {
      const b = await recapLit(`${RECAP.sons}${k}-${i}.mp3`),
        buf = await Promise.race([
          new Promise((res, rej) => {
            // (décodé comme la musique, par un moteur hors ligne : c'est ce qui marche dans l'appli Android ; le son obtenu
            // se joue ensuite dans le moteur de la page)
            const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
              dc = OAC ? new OAC(1, 1, 44100) : ac,
              p = dc.decodeAudioData(b, res, rej);
            if (p && p.then) p.then(res, rej);
          }),
          new Promise((_, rej) => setTimeout(() => rej('trop long'), 4000))
        ]);
      B[k].push(buf);
    } catch (_) {}
  };
  setTimeout(() => {
    for (let n = 0; n < 3; n++)
      (async () => {
        while (file.length) await un(file.shift());
      })();
  }, 900);
  const joue = (nom, k, du) => {
    try {
      const L = B[nom];
      if (ac.state != 'running' || !L || !L.length) return;
      // (le suspense : la montée choisie est celle dont la durée va le mieux, et elle finit pile sur la révélation)
      const buf =
          nom == 'tambour' && du
            ? L.reduce((a, b) => (Math.abs(b.duration - du) < Math.abs(a.duration - du) ? b : a))
            : L[Math.floor(Math.random() * L.length)],
        src = ac.createBufferSource(),
        g = ac.createGain();
      src.buffer = buf;
      g.gain.value = k == null ? 1 : k;
      src.connect(g);
      g.connect(M);
      src.start(ac.currentTime + 0.005 + (nom == 'tambour' && du ? Math.max(0, du - buf.duration) : 0));
    } catch (_) {}
  };
  joue.nb = () => Object.values(B).reduce((n, L) => n + L.length, 0); // (bruitages prêts, pour le suivi)
  return joue;
}
// les bruitages d'une page, déduits de ses animations (classe → bruitage, et le moment où l'animation arrive)
const RECAPSFXCL = [
  ['ra-slam', 'boum', 0.3],
  ['ra-tampon', 'tampon', 0.42],
  ['rk-st', 'tampon', 0.4],
  ['ra-drop', 'swish', 0.15],
  ['ra-pop', 'pop', 0.12],
  ['ra-left', 'swish', 0.02],
  ['ra-right', 'swish', 0.02],
  ['rk-j', 'tic', 0.15],
  ['ra-flipin', 'whoosh', 0.1]
];
function recapSfxPage(el, i, son, P) {
  const quand = (x, dt) => {
    const d = parseFloat(x.style.getPropertyValue('--d'));
    return isNaN(d) ? null : d + dt;
  };
  const vu = new Set();
  RECAPSFXCL.forEach(([cl, nom, dt]) =>
    el.querySelectorAll('.' + cl).forEach(x => {
      const t = quand(x, dt);
      // (un seul bruitage par moment : les éléments qui arrivent ensemble ne s'additionnent pas)
      const cle = nom + Math.round((t || 0) * 10);
      if (t == null || vu.has(cle)) return;
      vu.add(cle);
      P.push(setTimeout(() => son(nom, nom == 'swish' || nom == 'tic' ? 0.8 : 1), t * 1000));
    })
  );
  el.querySelectorAll('.rk-roll').forEach(r => P.push(setTimeout(() => son('roule', 0.9), (+r.dataset.at || 0) * 1000)));
  // le roulement de tambour du suspense, jusqu'à la révélation (puis la cymbale)
  el.querySelectorAll('.ra-part').forEach(q => {
    const fin = parseFloat(q.style.getPropertyValue('--d')) + 0.12,
      de = Math.max(0.3, fin - 3.2);
    P.push(setTimeout(() => son('tambour', 1, fin - de), de * 1000));
    P.push(setTimeout(() => son('crash', 1), fin * 1000));
  });
  if (el.querySelector('.rk-tki')) P.push(setTimeout(() => son('imprime', 1), 1100));
  el.querySelectorAll('.rk-pola').forEach(p =>
    P.push(setTimeout(() => son('photo', 1), parseFloat(p.style.getPropertyValue('--d')) * 1000))
  );
  if (el.querySelector('.rk-disque')) P.push(setTimeout(() => son('vinyle', 0.8), 200));
}

// lit un fichier (musique, bruitage) → ArrayBuffer ; par XMLHttpRequest si fetch ne peut pas (copie hors-ligne de l'appli
// Android, ouverte en file:// : fetch y refuse les fichiers, XMLHttpRequest les lit)
async function recapLit(u) {
  try {
    const r = await fetch(u);
    if (r.ok) return await r.arrayBuffer();
  } catch (_) {}
  return new Promise((ok, ko) => {
    const x = new XMLHttpRequest();
    x.open('GET', u);
    x.responseType = 'arraybuffer';
    x.onload = () => (x.response && x.response.byteLength ? ok(x.response) : ko('vide ' + x.status));
    x.onerror = () => ko('lecture impossible');
    x.send();
  });
}
/* ---------- la bande-son ----------
   Deux moteurs, qui suivent les mêmes morceaux (recapSegs) :
   - recapBandeEl : des lecteurs audio de la page, partout (ils démarrent tout de suite) ;
   - recapBandeWA : le moteur son de la page (Web Audio), avec les morceaux décodés en mémoire (mono 32 000 Hz, ≈ 45 Mo) :
     seulement en secours, si la musique devrait jouer mais que rien ne bouge pendant 5 s (recapBande() passe tout seul
     sur lui, et Valentin le voit dans le suivi). Il a été le moteur d'Android un moment : il démarrait 4-5 s en retard
     (le temps de décoder) et faisait saccader le récap. (Le récap d'Android était muet parce que la musique du calendrier
     était coupée dans les réglages : réglé, voir E.son dans recapOuvre.) */
// les morceaux : s0 → s1 = leur part du récap (l'horloge suit celui-là), w0 → w1 = quand on les entend (avec les fondus),
// de = l'heure du récap où le fichier serait à 0, p = la piste
function recapSegs(E) {
  // Levitating se coupe vite (avec un scratch) et sa chanson tombe direct sur son refrain ; jamais deux chansons en même temps
  // ensuite : elle continue sous « Chapitre 2 », puis s'éteint sur l'écran verrouillé de « Nos messages » (2,5 s), silence, « Golden Hour » démarre au
  // déverrouillage et s'éteint à la fin du chapitre (3 s), court silence, puis « Those Eyes » monte doucement (3 s)
  const F = E.fav,
    C = RECAPCALME.de,
    L = [
      F
        ? { k: 'lev', s0: 0, s1: RECAPFAV, w0: -1, w1: RECAPFAV + 0.05, de: 0, fi: 0, fo: 0.55, p: 0 }
        : { k: 'lev', s0: 0, s1: RECAPMSG1, w0: -1, w1: RECAPLOCK + 2.5, de: 0, fi: 0, fo: 2.5, p: 0 }
    ];
  if (F)
    L.push({
      k: 'fav',
      s0: RECAPFAV,
      s1: RECAPMSG1,
      w0: RECAPFAV - 0.05,
      w1: RECAPLOCK + 2.5,
      de: RECAPFAV - F.off,
      fi: 0.15,
      fo: 2.5,
      p: 1
    });
  L.push({ k: 'msg', s0: RECAPMSG1, s1: C, w0: RECAPMSG1, w1: RECAPMSG1 + NMFIN + 0.5, de: RECAPMSG1, fi: 1.2, fo: 3, p: F ? 0 : 1 });
  L.push({ k: 'calme', s0: C, s1: RECAPFIN, w0: C, w1: RECAPFIN, de: C - RECAPCALME.off, fi: 3, fo: 3, p: F ? 1 : 0 });
  return L;
}
const recapEnv = (sg, t) => Math.min(sg.fi ? (t - sg.w0) / sg.fi : 1, (sg.w1 - t) / sg.fo);
// le niveau de la musique qu'on doit entendre à l'heure t (0 = silence, 1 = plein) : la lumière du décor le suit
const recapNiveau = (E, t) =>
  recapSegs(E).reduce((m, sg) => (t >= sg.w0 && t < sg.w1 ? Math.max(m, Math.max(0, Math.min(1, recapEnv(sg, t)))) : m), 0);
function recapBande(E, ac) {
  // (appli Android : ses lecteurs audio restent muets dans le récap → le moteur son de la page, qui part tout de suite grâce
  // au début de Levitating déjà découpé ; partout ailleurs : les lecteurs audio)
  let cur = ac && window.AventAndroid && !E.film ? recapBandeWA(E, ac) : recapBandeEl(E, ac),
    F = null,
    veut = 0,
    bloque = 0;
  const secours = () => {
    recapDiag('musique', 'muette : moteur Web Audio de secours');
    cur.stop();
    cur = recapBandeWA(E, ac);
    if (F) cur.fav(F);
    if (veut) cur.joue();
  };
  return {
    fav(x) {
      F = x;
      cur.fav(x);
    },
    segs: () => recapSegs(E),
    niveau: t => recapNiveau(E, t),
    etat: () => cur.etat(),
    attend: () => !!(cur.attend && cur.attend()),
    // (pour le suivi : quel moteur, l'état du son de la page, ce qui joue)
    diag: () =>
      `${cur.wa ? 'moteur page' : 'lecteurs'} · son ${E.son ? 'oui' : 'NON'} · page ${ac ? ac.state : 'aucun'} · ${JSON.stringify(cur.etat())}`,
    heure: () => cur.heure(),
    tic(t) {
      cur.tic(t);
      // la musique devrait jouer mais rien ne bouge depuis 5 s : on passe sur le moteur Web Audio
      if (cur.wa || !ac || !veut || !E.son || !E.jeu || E.film) return (bloque = 0);
      if (!cur.muet(t)) return (bloque = 0);
      const n = performance.now();
      if (!bloque) bloque = n;
      else if (n - bloque > 5000) secours();
    },
    va: t => cur.va(t),
    joue() {
      veut = 1;
      cur.joue();
    },
    pause() {
      veut = 0;
      cur.pause();
    },
    stop: () => cur.stop()
  };
}
// le moteur Web Audio : chaque morceau décodé une fois (l'un après l'autre, pour ne pas tout décoder en même temps),
// joué par un « tampon » qu'on relance au bon endroit quand on avance / recule
function recapBandeWA(E, ac) {
  const R = 32000,
    OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
    BUF = {}, // k → { b: le son (mono), de: là où il commence dans le morceau }
    J = {}, // k → ce qui joue : { s, g, t0: heure du moteur au départ, o: position de départ dans le son }
    M = ac.createGain();
  M.connect(ac.destination);
  let veut = 0,
    fin = 0,
    FV = null;
  // un fichier → son mono 32 000 Hz (à partir de de secondes, pendant du secondes ; tout s'il n'y a pas du)
  const mono = async (ab, de, du) => {
    const tmp = new OAC(1, R, R),
      d = await new Promise((ok, ko) => {
        const p = tmp.decodeAudioData(ab, ok, ko);
        if (p && p.then) p.then(ok, ko);
      }),
      st = Math.min(Math.max(0, de || 0), d.duration),
      n = Math.max(1, Math.ceil(Math.min(du || 1e9, d.duration - st) * R)),
      oc = new OAC(1, n, R),
      src = oc.createBufferSource();
    src.buffer = d;
    src.connect(oc.destination);
    src.start(0, st);
    return new Promise(ok => {
      oc.oncomplete = e => ok(e.renderedBuffer);
      const p = oc.startRendering();
      if (p && p.then) p.then(ok);
    });
  };
  const U = { lev0: RECAP.debut, lev: RECAP.mus, msg: RECAP.msg, calme: RECAP.calme };
  const charge = async k => {
    try {
      if (k == 'fav') {
        const de = Math.max(0, FV.off - 0.2),
          ab = FV.blob ? await FV.blob.arrayBuffer() : await recapLit(FV.url);
        BUF.fav = { b: await mono(ab, de, RECAPFAVD + RECAPCH2 + 3.5), de };
      } else {
        BUF[k] = { b: await mono(await recapLit(U[k])), de: 0 };
      }
    } catch (e) {
      recapDiag('musique ' + k + ' (Web Audio)', String((e && e.message) || e));
    }
  };
  // l'ordre : le début de Levitating (12 s, décodé en un instant : la musique part tout de suite), Levitating en entier,
  // sa chanson (dès qu'on la connaît), puis la suite ; un petit temps entre deux, pour que le récap reste fluide
  (async () => {
    const fait = {};
    for (;;) {
      if (fin) return;
      const k = !fait.lev0 ? 'lev0' : !fait.lev ? 'lev' : FV && !fait.fav ? 'fav' : !fait.msg ? 'msg' : !fait.calme ? 'calme' : null;
      if (!k) return;
      fait[k] = 1;
      await charge(k);
      if (k == 'lev') delete BUF.lev0;
      await new Promise(r => setTimeout(r, 300));
    }
  })();
  // le son d'un morceau : le début de Levitating sert en attendant qu'il soit prêt en entier
  const son = k => BUF[k] || (k == 'lev' && BUF.lev0) || null;
  const arrete = k => {
    const j = J[k];
    if (!j) return;
    try {
      j.s.stop();
    } catch (_) {}
    try {
      j.s.disconnect();
      j.g.disconnect();
    } catch (_) {}
    delete J[k];
  };
  const pos = k => J[k].o + (ac.currentTime - J[k].t0); // où on en est dans le son
  const part = (sg, t) => {
    const B = son(sg.k),
      o = t - sg.de - B.de;
    if (o < 0 || o >= B.b.duration - 0.05) return;
    const s = ac.createBufferSource(),
      g = ac.createGain();
    s.buffer = B.b;
    g.gain.value = 0;
    s.connect(g);
    g.connect(M);
    s.start(0, o);
    J[sg.k] = { s, g, t0: ac.currentTime, o, B };
  };
  const maitre = t => recapSegs(E).find(sg => t >= sg.s0 && t < sg.s1) || recapSegs(E).slice(-1)[0];
  const tout = () => Object.keys(J).forEach(arrete);
  const t0 = performance.now();
  return {
    wa: 1,
    // la musique du tout début n'est pas encore prête (le récap attend, 3,5 s au plus)
    attend: () => veut && !son('lev') && performance.now() - t0 < 3500,
    fav(F) {
      if (F && (F.blob || F.url)) FV = F;
    },
    etat: () => ({
      prets: Object.keys(BUF),
      joue: Object.keys(J).map(k => ({ k, ft: +(J[k].B.de + pos(k)).toFixed(2), vol: +J[k].g.gain.value.toFixed(2) }))
    }),
    heure() {
      const sg = maitre(E.t);
      if (ac.state != 'running' || !J[sg.k]) return null;
      return sg.de + J[sg.k].B.de + pos(sg.k);
    },
    tic(t) {
      if (!veut || fin || t >= RECAPFIN || ac.state != 'running') {
        if (ac.state != 'running' && veut)
          try {
            ac.resume();
          } catch (_) {}
        return tout();
      }
      const on = {};
      for (const sg of recapSegs(E)) {
        const B = son(sg.k);
        if (t < sg.w0 || t >= sg.w1 || !B) continue;
        on[sg.k] = 1;
        // (recalée si elle dérive ; passe sur le morceau entier dès qu'il est prêt)
        if (J[sg.k] && (J[sg.k].B !== B || Math.abs(sg.de + B.de + pos(sg.k) - t) > 0.3)) arrete(sg.k);
        if (!J[sg.k]) part(sg, t);
        if (J[sg.k]) J[sg.k].g.gain.value = Math.max(0, Math.min(1, recapEnv(sg, t)));
      }
      for (const k in J) if (!on[k]) arrete(k);
    },
    va: tout,
    joue() {
      veut = 1;
      try {
        if (ac.state != 'running') ac.resume();
      } catch (_) {}
    },
    pause() {
      veut = 0;
      tout();
    },
    stop() {
      veut = 0;
      fin = 1;
      try {
        M.gain.setTargetAtTime(0, ac.currentTime, 0.15);
      } catch (_) {}
      setTimeout(() => {
        tout();
        for (const k in BUF) delete BUF[k];
      }, 800);
    }
  };
}
// le moteur des lecteurs audio : deux pistes qui se relaient. Sur iPhone / iPad, les deux pistes sont « débloquées » par
// le toucher qui ouvre le récap (seule une piste lancée par un toucher a le droit de jouer), et leur volume passe par le
// moteur son de la page (le volume des pistes y est ignoré)
function recapBandeEl(E, ac) {
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform == 'MacIntel' && navigator.maxTouchPoints > 1),
    U = { lev: RECAP.mus, calme: RECAP.calme, msg: RECAP.msg, fav: null },
    liens = [];
  const P = [0, 1].map(() => {
    const a = new Audio(RECAP.mus),
      d = { a, g: null, u: RECAP.mus, pend: 0, vol: -1, sg: null };
    a.preload = 'auto';
    // une musique qui ne se charge pas : Valentin le voit dans le suivi (quel morceau, quelle erreur)
    a.addEventListener('error', () => recapDiag('musique ' + ((d.sg && d.sg.k) || '?'), a.error ? 'erreur ' + a.error.code : 'erreur'));
    if (ios && ac)
      try {
        d.g = ac.createGain();
        ac.createMediaElementSource(a).connect(d.g);
        d.g.connect(ac.destination);
      } catch (_) {
        d.g = null;
      }
    return d;
  });
  const gain = (d, v) => {
    v = Math.max(0, Math.min(1, v));
    if (Math.abs(v - d.vol) < 0.01) return;
    d.vol = v;
    if (d.g) d.g.gain.value = v;
    else d.a.volume = v;
  };
  P.forEach(d => gain(d, 0));
  const segs = () => recapSegs(E),
    env = recapEnv;
  let veut = 0;
  const lance = d => {
    try {
      if (ac && ac.state != 'running') ac.resume();
    } catch (_) {}
    const p = d.a.play();
    // (une lecture interrompue par un changement de fichier n'est pas un refus : seul « NotAllowed » coupe le son)
    if (p && p.catch) p.catch(e => e && e.name == 'NotAllowedError' && E.refus && E.refus());
  };
  const pose = (d, t) => {
    try {
      d.a.currentTime = Math.max(0, t - d.sg.de);
    } catch (_) {}
  };
  // met le morceau sg sur sa piste, à l'heure t du récap
  const charge = (d, sg, t) => {
    d.sg = sg;
    const u = U[sg.k] || RECAP.mus;
    if (d.u !== u) {
      d.u = u;
      d.pend = 1;
      d.a.src = u;
      d.a.addEventListener(
        'loadedmetadata',
        () => {
          if (d.u !== u) return;
          d.pend = 0;
          pose(d, E.t);
          if (veut) lance(d);
        },
        { once: true }
      );
    } else pose(d, t);
  };
  // chaque morceau est chargé en entier en mémoire : on peut avancer / reculer partout, même hors ligne
  const garde = (k, b) => {
    if (!b || E.fin) return;
    const u = URL.createObjectURL(b);
    liens.push(u);
    U[k] = u;
  };
  ['lev', 'msg', 'calme'].forEach(k =>
    fetch(U[k])
      .then(r => (r.ok ? r.blob() : null))
      .then(b => garde(k, b))
      .catch(() => {})
  );
  // le morceau qui tient l'horloge à l'heure t, et ceux qu'on entend
  const maitre = t => segs().find(sg => t >= sg.s0 && t < sg.s1) || segs()[segs().length - 1];
  return {
    // sa chanson préférée est prête
    fav(F) {
      if (F && F.url) (liens.push(F.url), (U.fav = F.url));
    },
    // vrai si une musique devrait s'entendre maintenant mais que son lecteur ne joue pas (pour recapBande)
    muet(t) {
      const L = segs();
      return P.some((d, i) => {
        const sg = L.find(x => x.p == i && t >= x.w0 + 1 && t < x.w1 - 1 && env(x, t) > 0.3);
        return sg && (d.pend || d.a.paused || d.a.readyState < 2 || d.a.error);
      });
    },
    // (pour les tests : ce qui joue)
    etat: () =>
      P.map(d => ({
        k: d.sg && d.sg.k,
        ft: +d.a.currentTime.toFixed(2),
        vol: +d.vol.toFixed(2),
        pause: d.a.paused,
        rs: d.a.readyState,
        err: d.a.error ? d.a.error.code : 0,
        pend: d.pend
      })),
    // l'heure du récap d'après la musique, ou null (l'horloge du récap prend alors le relais)
    heure() {
      const m = maitre(E.t),
        d = P[m.p];
      if (!d.sg || d.sg.k != m.k || d.pend || d.a.paused || d.a.readyState < 2 || d.a.seeking || d.a.ended) return null;
      return d.sg.de + d.a.currentTime;
    },
    tic(t) {
      const L = segs();
      P.forEach((d, i) => {
        // le morceau de cette piste qu'on doit entendre maintenant (s'il y en a un)
        const sg = L.find(x => x.p == i && t >= x.w0 && t < x.w1);
        if (!sg) {
          gain(d, 0);
          if (!d.a.paused) d.a.pause();
          // la piste se prépare déjà pour son prochain morceau
          const nx = L.find(x => x.p == i && x.w0 > t);
          if (nx && (!d.sg || d.sg.k != nx.k)) charge(d, nx, nx.w0);
          return;
        }
        // (un morceau qui joue reste sur son fichier : le passer sur sa copie en mémoire en pleine lecture coupait la musique
        // un instant ; il y passe seulement à l'arrêt, ou quand on avance / recule : va())
        if (!d.sg || d.sg.k != sg.k || (d.a.paused && !d.pend && U[sg.k] && d.u !== U[sg.k])) charge(d, sg, t);
        if (!d.pend && !d.a.paused && Math.abs(d.sg.de + d.a.currentTime - t) > 0.35) pose(d, t); // (recalée si elle dérive)
        gain(d, env(sg, t));
        if (veut && d.a.paused && !d.pend && t < RECAPFIN) lance(d);
        if (t >= RECAPFIN && !d.a.paused) d.a.pause();
      });
    },
    va(t) {
      P.forEach(d => d.sg && !d.pend && (U[d.sg.k] && d.u !== U[d.sg.k] ? charge(d, d.sg, t) : pose(d, t)));
    },
    // toutes les pistes sont lancées par le même toucher (iPhone / iPad), puis seules celles qu'on entend continuent
    joue() {
      veut = 1;
      P.forEach(d => !d.pend && lance(d));
    },
    pause() {
      veut = 0;
      P.forEach(d => d.a.pause());
    },
    // la musique s'éteint en douceur, puis tout est libéré
    stop() {
      veut = 0;
      let k = 1;
      const v0 = P.map(d => Math.max(0, d.vol)),
        fd = setInterval(() => {
          k -= 0.08;
          if (k <= 0) {
            clearInterval(fd);
            P.forEach(d => d.a.pause());
            liens.forEach(u => URL.revokeObjectURL(u));
          } else P.forEach((d, i) => gain(d, v0[i] * k));
        }, 50);
    }
  };
}

/* ---------- le lecteur ---------- */
let RECAPON = null;
// un souci pendant le récap (musique, photo) : envoyé une seule fois par sorte au suivi, avec l'appareil
const RECAPDIAG = {};
function recapDiag(k, d) {
  if (RECAPDIAG[k]) return;
  RECAPDIAG[k] = 1;
  try {
    slog('⚠️', `Récap : ${k} ne marche pas (${d}) · ${typeof appareil == 'function' ? appareil() : navigator.userAgent.slice(0, 60)}`);
  } catch (_) {}
}
// film = le récap filmé pour la vidéo (recapFilm(), outils/recap/video.py) : { fav: sa chanson n°1 { off, temps }, log: [] }
function recapOuvre(demo, film) {
  if (RECAPON || document.getElementById('recap')) return;
  // une fenêtre restée ouverte (annonce d'un événement…) se fermerait sinon par-dessus le récap
  try {
    closePop();
  } catch (_) {}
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
  o.innerHTML = `<canvas class="ra-fond"></canvas><div class="ra-nuit"></div><div class="ra-grain"></div><div class="ra-pages"></div>
    <div class="ra-barres-h">${RECAPCHAP.map(() => '<i><b></b></i>').join('')}</div>
    <div class="ra-haut"><span class="ra-chap">📼 Notre année</span><button class="ra-son" aria-label="Son">🔊</button><button class="ra-x" aria-label="Fermer">✕</button></div>
    <div class="ra-pause">❚❚</div><div class="ra-aide">Touche à droite pour avancer ›</div>`;
  document.body.appendChild(o);
  document.documentElement.classList.add('recap-on');
  const f = recapScene(o.querySelector('.ra-fond')),
    PG = o.querySelector('.ra-pages'),
    BH = [...o.querySelectorAll('.ra-barres-h b')];
  // (le récap a toujours sa musique au départ, même si la musique ou les sons du calendrier sont coupés dans les réglages :
  // avant, ils le rendaient muet du début à la fin ; seul son bouton 🔊 le coupe)
  const E = { t: 0, last: performance.now(), jeu: film ? 1 : 0, son: 1, i: -1, bi: 0, P: [], fin: 0, vu: 0 };
  RECAPON = E;
  // filmé : aucun son joué (la bande-son est refaite à part), les bruitages sont notés avec leur heure, l'interface est cachée
  if (film) ((E.film = film), (E.son = 0), o.classList.add('filme'));
  // la bande-son démarre tout de suite (sur le toucher qui a ouvert le récap, sinon iPhone / iPad refusent le son)
  E.refus = () => ((E.son = 0), majSon(), o.classList.add('muet'));
  // le moteur son de la page (créé sur ce toucher) : les bruitages, et les fondus de la musique sur iPhone / iPad
  let ac = null;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
  } catch (_) {}
  const sfx = recapSfx(ac);
  E.sfxNb = () => (sfx.nb ? sfx.nb() : 0);
  E.sfx = film
    ? (n, k, du) => film.log.push([+E.t.toFixed(3), n, k == null ? 1 : k, du || 0])
    : (n, k, du) => E.son && E.jeu && sfx(n, k, du);
  const ecl = f.eclat;
  f.eclat = (...a) => (E.sfx('paillettes'), ecl(...a));
  const A = recapBande(E, ac);
  E.A = A; // (pour les tests)
  // sa chanson préférée est cherchée pendant ce temps (elle passe à RECAPFAV, si elle est prête avant)
  recapTemps();
  // (cherchée 2 s après l'ouverture : la lire tout de suite faisait saccader le début du récap ; elle a jusqu'à RECAPFAV)
  (film ? Promise.resolve(film.fav) : new Promise(r => setTimeout(r, 2000)).then(() => recapFav(D)))
    .then(F => {
      if (!F || E.fin || E.t > RECAPFAV - 1.5) return;
      E.fav = F;
      E.favOk = 1;
      A.fav(F);
      if (F.temps) recapTemps(F.temps.map(x => +(RECAPFAV + x).toFixed(3)));
      E.bi = Math.max(
        0,
        RECAPB.findIndex(b => b > E.t)
      );
    })
    .catch(() => {});
  E.va = t => va(t); // (pour les tests : aller à un moment précis)
  E.tapT = 0;
  E.pre = -1;
  // l'écran tremble (tampon, aveu…) ; petit = 1 pour une petite secousse
  E.secoue = petit => {
    o.classList.remove('secoue', 'secoue2');
    o.offsetWidth;
    o.classList.add(petit ? 'secoue2' : 'secoue');
  };
  const jouer = () => E.son && E.jeu && A.joue();
  function majSon() {
    o.querySelector('.ra-son').textContent = E.son ? '🔊' : '🔇';
  }
  majSon();
  A.tic(0);
  jouer();
  // 🔊 8 s après l'ouverture : l'état du son part au suivi (pour comprendre une musique muette sur un appareil)
  if (!film)
    setTimeout(() => {
      try {
        if (!E.fin) slog('🔊', `Récap (v${APPV}, ${appareil()}) : ${A.diag()}`.slice(0, 480));
      } catch (_) {}
    }, 8000);
  // l'heure du récap : celle de la musique quand elle joue, sinon une horloge à nous
  const heure = now => {
    const h = E.son && E.jeu ? A.heure() : null;
    // (appli Android : tout au début, le récap attend sa musique, 3,5 s au plus, pour qu'elles partent ensemble)
    if (E.son && E.jeu && A.attend()) return ((E.last = now), E.t);
    if (h != null && Math.abs(h - E.t) < 2) E.t = h;
    else if (E.jeu) E.t += (now - E.last) / 1000;
    E.last = now;
    if (E.t > RECAPFIN) E.t = RECAPFIN;
    return E.t;
  };
  const va = t => {
    E.t = Math.max(0, Math.min(RECAPFIN, t));
    E.bi = RECAPB.findIndex(b => b > E.t);
    if (E.bi < 0) E.bi = RECAPB.length;
    A.va(E.t);
    jouer();
  };
  // le décor change par un volet, depuis l'endroit touché (s'il vient d'être touché), et l'ancienne page s'efface
  const volet = i => {
    // (le passage à sa chanson préférée : un scratch de DJ ; vers les photos, un souffle tout doux)
    E.sfx(RECAPT[i] == RECAPFAV && E.favOk ? 'scratch' : 'whoosh', RECAPT[i] >= RECAPINTER ? 0.35 : 0.9);
    const tap = performance.now() - E.tapT < 500;
    f.page(i, tap ? E.tapX : null, tap ? E.tapY : null);
    o.style.setProperty('--tx', RECAPSC[i].tx);
    o.style.setProperty('--bg', RECAPSC[i].c[0]);
    o.classList.toggle('clair', parseInt(RECAPSC[i].tx[1], 16) < 8); // texte foncé sur fond clair
    PG.querySelectorAll('.ra-p:not(.out)').forEach(old => {
      old.classList.add('out');
      setTimeout(() => old.remove(), 700);
    });
  };
  const montre = i => {
    E.P.forEach(clearTimeout);
    E.P = [];
    // (en lecture normale, le volet est parti un peu avant : la nouvelle page arrive pile sur la mesure, en plein volet)
    if (E.pre !== i) volet(i);
    E.pre = -1;
    RECAPI = i;
    const el = document.createElement('section');
    el.className = 'ra-p ra-p' + i + (RECAPPAGES[i].cl ? ' ' + RECAPPAGES[i].cl : '');
    el.innerHTML = RECAPPAGES[i].h(D);
    PG.appendChild(el);
    recapSfxPage(el, i, E.sfx, E.P);
    el.offsetWidth;
    el.classList.add('on');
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
    // une photo qui ne s'affiche pas : Valentin le voit dans le suivi
    el.querySelectorAll('[style*="background-image"]').forEach(x => {
      const m = /url\(["']?([^"')]+)/.exec(x.style.backgroundImage);
      if (!m) return;
      const im = new Image();
      im.onerror = () => recapDiag('photo', m[1].split('/').slice(-2).join('/'));
      im.src = m[1];
    });
    // les photos, une par mesure
    if (el.querySelector('.rk-polas'))
      el.querySelectorAll('.rk-pola').forEach((p, k, L) =>
        E.P.push(
          setTimeout(
            () => (L.forEach((q, j) => (q.classList.toggle('loin', j < k), q.classList.toggle('parti', j < k - 2))), p.classList.add('vu')),
            parseFloat(p.style.getPropertyValue('--d')) * 1000
          )
        )
      );
    if (RECAPPAGES[i].go) RECAPPAGES[i].go(el, f, D, E.P, E);
    el.querySelectorAll('.rk-btn').forEach(b => (b.onclick = e => (e.stopPropagation(), recapBouton(b.dataset.f, D, va, ferme))));
    if (i >= 1) o.querySelector('.ra-aide').classList.add('va');
    try {
      // (la dernière page : on envoie de quoi fabriquer sa vidéo, une seule fois ; en version de test, à chaque fois)
      if (i == RECAPPAGES.length - 1 && !E.vu && !film && (VERSION_TEST || !localStorage.getItem(recapVidCle())))
        recapVidEnvoie(demo, E.fav);
      if (i == RECAPPAGES.length - 1 && !E.vu && !demo) {
        E.vu = 1;
        if (!S.recapVu) ((S.recapVu = Date.now()), save());
        slog('📼', 'A regardé son récap « Notre année » jusqu’au bout');
      }
    } catch (_) {}
  };
  const boucle = now => {
    if (E.fin) return;
    const t = heure(now);
    A.tic(t);
    // la lumière suit la musique autour de « Nos messages » : quand une chanson s'éteint, l'écran s'assombrit avec elle ;
    // quand la suivante démarre, les couleurs reviennent (sans le son, tout reste allumé)
    const lum = !(E.son || E.film) || t < RECAPLOCK - 0.5 || t > RECAPCALME.de + 4 ? 1 : A.niveau(t);
    if (Math.abs(lum - (E.lum == null ? -1 : E.lum)) > 0.01) o.style.setProperty('--lum', (E.lum = lum).toFixed(3));
    let i = 0;
    while (i + 1 < RECAPT.length && t >= RECAPT[i + 1]) i++;
    // le volet de la page suivante part RECAPAV s avant sa mesure
    if (i + 1 < RECAPT.length && t >= RECAPT[i + 1] - RECAPAV && E.pre !== i + 1 && E.i == i && E.jeu) ((E.pre = i + 1), volet(i + 1));
    if (i != E.i) ((E.i = i), montre(i));
    // la barre du haut : une par chapitre, qui se remplit sur toute la durée du chapitre ; son nom en haut à gauche
    const CH = recapChapT();
    BH.forEach((b, k) => (b.style.transform = `scaleX(${Math.max(0, Math.min(1, (t - CH[k]) / (CH[k + 1] - CH[k]))).toFixed(4)})`));
    const ch = t < CH[1] ? 0 : t < CH[2] ? 1 : 2;
    if (ch !== E.ch) ((E.ch = ch), (o.querySelector('.ra-chap').textContent = `${ch + 1} · ${RECAPCHAP[ch][0]}`));
    // chaque temps de la chanson : le décor pulse, et les éléments .rk-bat battent la mesure
    while (E.bi < RECAPB.length && RECAPB[E.bi] <= t) (E.bi++, f.temps(), (o.dataset.b = E.bi % 2 ? 'a' : 'b'));
    requestAnimationFrame(boucle);
  };
  // 🔏 le dossier sous scellé : rien ne démarre (ni les pages, ni la musique) tant qu'elle n'a pas déchiré la bande rouge ;
  // la musique part pile sur ce geste (un vrai toucher : iPhone / iPad acceptent le son). Filmé : le dossier est déjà ouvert
  if (film) requestAnimationFrame(boucle);
  else recapScelle(o, E, () => ((E.last = performance.now()), (E.jeu = 1), jouer(), requestAnimationFrame(boucle)));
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
    if (E.scelle) return e.key == 'Escape' ? ferme() : (e.key == 'Enter' || e.key == ' ') && E.dechire();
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
    if (E.demo) E.demo(); // récap de démonstration : la vraie partie revient
    E.P.forEach(clearTimeout);
    removeEventListener('keydown', clav);
    A.stop();
    setTimeout(() => {
      try {
        ac && ac.close();
      } catch (_) {}
    }, 1200);
    o.classList.add('out');
    setTimeout(() => {
      f.stop();
      o.remove();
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
    if (!demo) slog('📼', 'Ouvre son récap « Notre année »');
  } catch (_) {}
  return E;
}
/* 🎬 Récap de démonstration (menu triche) : le récap d'une partie complète simulée, comme si quelqu'un avait vraiment
   tout joué (24 jours, tous les boss, des heures de jeu, des secrets trouvés, des bons achetés…), avec comme chanson
   préférée une chanson au hasard parmi celles présentes sur l'appareil. La vraie partie n'est jamais touchée : elle est
   mise de côté pendant le récap (rien n'est enregistré, rien n'est envoyé au suivi) et revient à la fermeture. */
function recapFaux(v, mus) {
  const r = n => Math.floor(Math.random() * n),
    o = JSON.parse(JSON.stringify(v)),
    cles = (n, pre) => Object.fromEntries(Array.from({ length: n }, (_, i) => [pre + i, Date.now()]));
  o.opened = Array.from({ length: 24 }, (_, i) => i + 1);
  o.days = {};
  for (let d = 1; d <= 24; d++) {
    const f = Math.random() < 0.55 ? 0 : 1 + r(Math.random() < 0.8 ? 2 : 5);
    o.days[d] = { done: true, fails: f, score: 400 + r(2600) };
  }
  o.boss = {};
  o.bossTry = {};
  BOSSD.forEach(d => ((o.boss[d] = Date.now()), (o.bossTry[d] = 1 + r(4))));
  o.vbDone = Date.now();
  o.st = {};
  [
    ...new Set(
      Object.values(DAYS)
        .map(x => x.g)
        .filter(Boolean)
    )
  ].forEach(g => {
    const p = 3 + r(26),
      w = Math.max(1, Math.round(p * (0.35 + Math.random() * 0.6)));
    o.st[g] = { p, w, tt: 300 + Math.random() * 3600, bt: 12 + Math.random() * 160 };
  });
  const bo = (CONTENU.bons || []).slice().sort(() => Math.random() - 0.5);
  o.bons = bo.slice(0, 4 + r(4)).map(b => ({ id: b.id, ic: b.ic, n: b.n, used: Math.random() < 0.4, at: Date.now() }));
  if (bo[0]) o.bons.push({ ...o.bons[0] }); // un bon acheté deux fois
  o.eggTroll = 0;
  o.eggs = Array.from({ length: 16 + r(9) }, (_, i) => i + 1);
  o.sEggs = cles(7 + r(6), 's');
  o.ach = {};
  (typeof ACHS != 'undefined' ? ACHS : []).forEach(a => Math.random() < 0.7 && (o.ach[a.id] = Date.now()));
  o.pcBon = cles(10 + r(23), 'p');
  o.guirl = { ...(o.guirl || {}), niv: cles(6 + r(7), 'g') };
  o.mysSec = cles(4 + r(9), 'm');
  // la chanson préférée : une des chansons de l'appareil, au hasard, beaucoup plus écoutée que les autres
  o.mplays = {};
  const m = mus.slice().sort(() => Math.random() - 0.5);
  m.forEach((j, i) => (o.mplays[j] = i ? 1 + r(9) : 18 + r(20)));
  o.evDeFaits = (typeof EVDE != 'undefined' ? EVDE : [])
    .map(f => f[0])
    .sort(() => Math.random() - 0.5)
    .slice(0, 8 + r(8));
  o.gem = 12 + r(40);
  o.earned = 2200 + r(2400);
  o.tj = (9 + r(9)) * 3600 + r(3600);
  o.lockTaps = 10 + r(60);
  o.funCatN = 3 + r(20);
  o.own = [...new Set([...(o.own || []), ...SHOP.filter(x => x.k == 'own').map(x => x.id)])].slice(0, 6 + r(8));
  return o;
}
async function recapDemo() {
  if (RECAPON || document.getElementById('recap')) return;
  let mus = [];
  try {
    mus = (await MDB.keys()).filter(k => (CONTENU.playlist || [])[+k - 1]).map(Number);
  } catch (_) {}
  const vrai = S;
  window.__noSave = 1;
  S = recapFaux(vrai, mus);
  let E = null;
  try {
    E = recapOuvre(1);
  } catch (_) {}
  const rend = () => ((S = vrai), (window.__noSave = 0));
  if (E) E.demo = rend;
  else rend();
}
function recapBouton(k, D, va, ferme) {
  if (k == 'revoir') return va(0);
  if (k == 'fermer') return ferme();
  if (k == 'video') return recapVidBouton(RECAPON && RECAPON.fav);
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
    RECAPM.fleurs(x, W, H, 2.2, 0, RECAPSC[RECAPSC.length - 1].c);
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
    rr(110, 230, 860, 330, 40);
    x.clip();
    x.fillStyle = '#ffd23f';
    x.fillRect(110, 230, 860, 330);
    x.fillStyle = '#ff8a3d';
    recapEtoile(x, 260, 300, 260, 180, 14, 0.2);
    x.fill();
    x.fillStyle = '#7a1fa2';
    x.beginPath();
    x.arc(900, 560, 200, 0, 7);
    x.fill();
    x.fillStyle = '#ff3d7f';
    x.beginPath();
    x.arc(980, 280, 100, 0, 7);
    x.fill();
    if (img) {
      const h = Math.min(290, (560 * img.height) / img.width),
        w = (h * img.width) / img.height;
      x.drawImage(img, 540 - w / 2, 395 - h / 2, w, h);
    }
    x.restore();
    x.textAlign = 'center';
    x.fillStyle = '#ffd23f';
    x.font = '800 30px RkTitre, system-ui, sans-serif';
    x.fillText('LE RÉCAP DE NOTRE RELATION', 540, 625);
    x.fillStyle = '#fff';
    x.font = '800 76px RkTitre, system-ui, sans-serif';
    x.fillText('CÉLESTINE', 540, 715);
    x.fillText('& VALENTIN', 540, 800);
    // les trois chapitres : un titre, puis leurs chiffres sur 3 colonnes
    const chap = (n, y) => {
      x.fillStyle = '#ff8fb8';
      x.font = '800 32px RkTitre, system-ui, sans-serif';
      x.fillText('CHAPITRE ' + n + ' · ' + RECAPCHAP[n - 1][0].toUpperCase(), 540, y);
      x.fillStyle = 'rgba(255,143,184,.35)';
      x.fillRect(190, y + 18, 700, 3);
    };
    const grille = (L, y) =>
      L.forEach(([v, l], i) => {
        const nc = Math.min(3, L.length),
          cx = 540 + ((i % nc) - (nc - 1) / 2) * 280,
          cy = y + Math.floor(i / nc) * 100;
        x.fillStyle = i % 2 ? '#ff8fb8' : '#ffd23f';
        x.font = '800 48px RkTitre, system-ui, sans-serif';
        x.fillText(v, cx, cy);
        x.fillStyle = 'rgba(255,255,255,.75)';
        x.font = '600 26px system-ui, sans-serif';
        x.fillText(l, cx, cy + 36);
      });
    chap(1, 900);
    grille(
      [
        [recapDureeT(D.tj), 'de jeu'],
        [D.reussis + '/24', 'défis'],
        [recapNb(D.earned), 'étoiles'],
        [D.BO.filter(b => b.ok).length + (D.fin ? 1 : 0) + '/7', 'suspects'],
        [((D.TR[0] || {}).v || 0) + '/24', 'œufs'],
        [recapNb(D.parties), 'parties']
      ],
      985
    );
    chap(2, 1200);
    grille(
      [
        [nmF(NMD.total), 'messages'],
        [Math.round(NMD.total / NMD.jours), 'par jour'],
        [nmF(NMD.bavard.n), 'en un jour'],
        [NMD.vocaux[0] + NMD.vocaux[1], 'vocaux'],
        [NMD.emoji[0] + ' ×' + nmF(NMD.emoji[1]), 'emoji n°1'],
        [NMD.serie + ' j', 'sans silence']
      ],
      1285
    );
    chap(3, 1500);
    grille(
      [
        [RECAPPH.length, 'premières fois'],
        [recapNb(recapEnsemble().j), 'jours ensemble']
      ],
      1585
    );
    const ch = D.PL[0];
    if (ch) {
      x.fillStyle = 'rgba(255,255,255,.1)';
      rr(170, 1650, 740, 66, 33);
      x.fill();
      x.fillStyle = '#fff';
      x.font = '600 28px system-ui, sans-serif';
      x.fillText('🎧 ' + ch.titre + ' · ' + ch.artiste, 540, 1693);
    }
    x.fillStyle = '#ffe0ec';
    x.font = '600 50px EgMain, cursive';
    x.fillText('Dossier classé · avec amour, Valentin 💘', 540, 1762);
    x.restore();
    return await new Promise(r => c.toBlob(r, 'image/png'));
  } catch (_) {
    return null;
  }
}

/* ---------- les entrées ---------- */
// le récap est la surprise du 25 décembre : disponible après le boss final, à partir du 25 (heure de Paris) ;
// dans la version de test, tout de suite (sans = 1 : seulement la date, pour la scène de Pépin)
function recapDispo(sans) {
  // (menu triche → « 🎉 Événements spéciaux » → 25 : le récap est forcé sur cet appareil, même sans avoir fini le jeu)
  const force = typeof evt == 'function' && evt('recap');
  if (!sans && !S.vbDone && !force) return false;
  if (CONTENU.modeTest || force) return true;
  const [y, m, d] = today();
  return y > YEAR || (y == YEAR && m == 12 && d >= 25);
}
// l'annonce de la surprise (le 25, à l'ouverture du calendrier, une seule fois : storyCheck(), js/menu-demarrer.js)
function recapInvite(n) {
  if (!recapDispo() || RECAPON) return;
  n = n || 0;
  if ((document.getElementById('pop') || {}).innerHTML || document.getElementById('vidov') || document.getElementById('vcr')) {
    if (n < 90) setTimeout(() => recapInvite(n + 1), 1000);
    return;
  }
  popup(
    `<div class="ra-inv"><img src="${RECAP.bracelet}" alt=""><h2>🎁 La surprise est arrivée !</h2><p class="center">Ton récap de décembre 2026 : ton année d’enquêtrice en musique, tes chiffres, tes exploits, tes suspects… et un dernier chiffre à la fin. Monte le son 🔊</p><button onclick="closePop();recapOuvre()">▶️ Le regarder</button><button class="alt" onclick="closePop()">Plus tard (il t’attend dans tes Trésors)</button></div>`
  );
}
// la carte des Trésors (à partir du 25)
function recapCarte() {
  if (!recapDispo()) return '';
  return `${S.recapVu ? '<button class="ra-carte-v" onclick="recapVidBouton()">🎬 Enregistrer la vidéo de mon récap</button>' : ''}<div class="ra-carte-t" onclick="recapOuvre()"><img src="${RECAP.bracelet}" alt=""><div><b>📼 Notre année</b><small>Ton récap de décembre 2026, en musique${S.recapVu ? '' : ' · nouveau ✨'}</small></div><span>▶</span></div>`;
}

/* ---------- 🎬 la vidéo du récap, à garder dans sa galerie ----------
   Un téléphone ne sait pas filmer le récap (ce sont des animations de page). Alors, à la fin de son récap, son appareil
   envoie de quoi le refaire à l'identique dans <salon>-film/<id> : sa partie (le même code que le transfert), l'heure où
   elle l'a regardé, et le passage de sa chanson n°1 qu'on entend (son, 32 000 Hz mono, + où il commence et ses temps).
   Un robot de GitHub (.github/workflows/video-recap.yml, toutes les 15 min) le voit, rejoue le récap image par image dans
   un navigateur (recapFilm(), outils/recap/video.py), refait la bande-son (musiques + bruitages, aux mêmes moments),
   et publie video-recap/<id>.mp4 sur le site (≈ 1 h après). Le bouton « 🎬 Enregistrer la vidéo » (carte finale, et carte
   du récap dans les Trésors) la met dans sa galerie avec galEnreg(), ou dit qu'elle est encore en fabrication.
   Seulement sa vraie partie (le jeu fini, pas de date simulée ni de récap forcé), ou n'importe quoi en version de test
   (salon de test, identifiant « t… »). */
const RECAPVID = '../video-recap/';
const recapVidCle = () => (VERSION_TEST ? 'avent_filmenv_t' : 'avent_filmenv');
function recapVidId() {
  const c = VERSION_TEST ? 'avent_filmid_t' : 'avent_filmid';
  let id = localStorage.getItem(c);
  if (!id) {
    id = (VERSION_TEST ? 't' : 'c') + ((!VERSION_TEST && LIEN) || Math.random().toString(36).slice(2, 12)).replace(/[^a-zA-Z0-9]/g, '');
    localStorage.setItem(c, id);
  }
  return id;
}
const recapVidPeut = demo => VERSION_TEST || (!demo && S.vbDone && !S.sim && !(typeof evt == 'function' && evt('recap')));
// le passage de sa chanson n°1 (à partir de de secondes, pendant du secondes), en 32 000 Hz mono, écrit en base64
async function recapVidPcm(blob, de, du) {
  const R = 32000,
    OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext,
    oc = new OAC(1, Math.ceil(du * R), R),
    buf = await blob.arrayBuffer(),
    ab = await new Promise((res, rej) => {
      const p = oc.decodeAudioData(buf, res, rej);
      if (p && p.then) p.then(res, rej);
    }),
    src = oc.createBufferSource();
  src.buffer = ab;
  src.connect(oc.destination);
  src.start(Math.max(0, -de), Math.max(0, de));
  const out = await new Promise(res => {
      oc.oncomplete = e => res(e.renderedBuffer);
      const p = oc.startRendering();
      if (p && p.then) p.then(res);
    }),
    f = out.getChannelData(0),
    u = new Uint8Array(f.length * 2),
    dv = new DataView(u.buffer);
  for (let i = 0; i < f.length; i++) dv.setInt16(i * 2, Math.max(-1, Math.min(1, f[i])) * 32767, true);
  let s = '';
  for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
  return btoa(s);
}
// envoie de quoi fabriquer la vidéo ; rend 1 si c'est parti
async function recapVidEnvoie(demo, F) {
  try {
    if (!recapVidPeut(demo) || appValentin()) return 0;
    const o = { ...S };
    for (const k in o) if (typeof o[k] == 'string' && o[k].startsWith('data:') && o[k].length > 20000) delete o[k];
    const pk = { at: Date.now(), code: await packCode(o, 'AV1'), app: appareil(), fav: null };
    if (F && F.blob)
      try {
        const de = F.off - 0.2;
        pk.fav = { off: F.off, temps: F.temps, nrj: F.nrj, de, sr: 32000, pcm: await recapVidPcm(F.blob, de, RECAPFAVD + RECAPCH2 + 3.5) };
      } catch (_) {}
    const r = await fetch(SYNCU + '-film/' + recapVidId() + '.json?x-http-method-override=PUT', {
      method: 'POST',
      body: JSON.stringify(pk)
    });
    if (!r.ok) return 0;
    localStorage.setItem(recapVidCle(), pk.at);
    if (!demo) slog('🎬', 'La vidéo de son récap est demandée (prête dans ≈ 1 h)');
    return 1;
  } catch (_) {
    return 0;
  }
}
// le bouton « 🎬 Enregistrer la vidéo »
async function recapVidBouton(F) {
  popup('<h2>🎬 Ta vidéo</h2><p class="center">Un instant…</p>');
  if (!recapVidPeut() && !VERSION_TEST)
    return popup(
      '<h2>🎬 Ta vidéo</h2><p class="center">La vidéo se fabrique seulement avec la vraie partie, une fois le jeu fini.</p><button onclick="closePop()">OK</button>'
    );
  const u = RECAPVID + recapVidId() + '.mp4';
  let ok = 0;
  try {
    ok = (await fetch(u + '?v=' + Date.now(), { method: 'HEAD', cache: 'no-store' })).ok;
  } catch (_) {}
  if (ok) return galEnreg([{ url: u + '?v=' + (localStorage.getItem(recapVidCle()) || 0), nom: 'Notre-annee-2026.mp4' }]);
  const env = localStorage.getItem(recapVidCle()) || (await recapVidEnvoie(0, F)) ? 1 : 0;
  popup(
    env
      ? '<h2>🎬 Ta vidéo est en fabrication</h2><p class="center">Elle se prépare avec tes vrais chiffres, ta musique et nos photos. Elle sera prête dans <b>environ une heure</b> : reviens toucher « 🎬 Enregistrer la vidéo » (à la fin du récap, ou dans tes Trésors) pour la mettre dans ta galerie ✨</p><button onclick="closePop()">OK</button>'
      : '<h2>Oups</h2><p class="center">Pas de connexion pour l’instant. Réessaie un peu plus tard.</p><button onclick="closePop()">OK</button>'
  );
}
// pour outils/recap/video.py : rejoue le récap filmé avec la partie et la chanson reçues (rien n'est enregistré)
async function recapFilm(pk) {
  const r = await unpackCode(pk.code);
  window.__noSave = 1;
  S = r.data;
  const film = { fav: pk.fav ? { off: pk.fav.off, temps: pk.fav.temps, nrj: pk.fav.nrj } : null, log: [] };
  recapOuvre(1, film);
  return film;
}
