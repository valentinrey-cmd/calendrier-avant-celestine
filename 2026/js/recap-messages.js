/* ================= 💬 « Nos messages » : le chapitre Instagram, dans le récap « Notre année » =================
   Il s'enchaîne tout seul après sa chanson préférée, avant « Et pour finir… » (pas de bouton) :
   - page 0 : l'écran verrouillé. Sa chanson s'éteint, le téléphone vibre, une notification tombe (34 587 messages),
     « glisse pour déverrouiller »… et l'écran se déverrouille : « Call Me Maybe » démarre sur la page suivante.
   - pages 1 à 10 : les chiffres de notre conversation, sur « Call Me Maybe » (RECAP.msg, montée par outils/recap/messages.py :
     l'intro aux cordes, puis le 2e pré-refrain, les refrains, le pont et le dernier refrain), calées sur ses temps (NMBT) :
     pré-refrain = pages 1-2, refrain = pages 3-6 (il éclate sur le jour le plus bavard), pont = pages 7-8 (la nuit, les records),
     dernier refrain = pages 9-10.
   - à la fin, l'écran du téléphone s'éteint (clic, ligne blanche) : silence, puis « Et pour finir… » sur « Those Eyes ».
   Tout le reste (lecteur, décor, volets, bruitages) est celui du récap (js/recap.js), qui insère ces pages dans les siennes :
   RECAPMSG (heure du chapitre), la piste « msg » de recapBande(), les décors NMM ajoutés à RECAPM.
   - Les chiffres (NMD) sont des statistiques de la conversation Instagram, déjà comptées : aucun message n'est gardé ici.
   - Styles .rm-… dans css/14-recap.css. */

// les chiffres de notre conversation (compte fait sur l'export Instagram, notifications retirées sauf pour le total)
// [Célestine, Valentin] pour chaque duel
const NMD = {
  total: 34587,
  ecrits: [15680, 13425],
  vocaux: [55, 158],
  photos: 316,
  videos: 17,
  jours: 509,
  serie: 54,
  bavard: { j: 9, mois: 'juillet', an: 2025, n: 1505 },
  heure: { n: 5284 },
  mots: [
    ['moi', 1326],
    ['toi', 1088],
    ['bien', 860],
    ['trop', 796],
    ['j’ai', 720],
    ['fait', 711],
    ['alors', 696],
    ['faire', 661],
    ['tout', 651],
    ['comme', 646],
    ['vais', 628],
    ['aussi', 609]
  ],
  emojis: [
    ['😂', 880],
    ['😍', 610],
    ['🥲', 290],
    ['😭', 238],
    ['🤨', 229],
    ['🥰', 212],
    ['😘', 207],
    ['😔', 181]
  ],
  desole: [87, 10],
  exclam: [191, 1],
  interro: [1143, 816],
  nuit: [41, 62],
  rire: [424, 46],
  maj: [381, 172],
  dernier: [252, 177],
  unCar: [99, 249],
  long: 1000
};

/* ---------- le temps ----------
   NMLOCK = durée de l'écran verrouillé (sur la fin de sa chanson préférée, en secondes).
   NMBT = les temps de « Call Me Maybe » dans son fichier (musique-messages.mp3, qui commence au déverrouillage : NMOFF = 0),
   mesurés par outils/recap/messages.py. NMPG = la longueur de chaque page en temps (pages 1 à 10). */
const NMLOCK = 4.4,
  NMOFF = 0,
  NMPG = [16, 24, 16, 16, 16, 16, 16, 16, 16, 16],
  NMBT = [
    0.03, 0.518, 1.028, 1.516, 2.027, 2.515, 3.025, 3.513, 4.001, 4.511, 4.999, 5.487, 5.998, 6.508, 7.019, 7.507, 8.018, 8.505, 9.016,
    9.504, 10.015, 10.502, 11.013, 11.501, 12.011, 12.499, 13.01, 13.498, 14.008, 14.496, 15.007, 15.518, 16.005, 16.493, 17.004, 17.515,
    18.002, 18.513, 19.001, 19.512, 19.999, 20.51, 21.021, 21.508, 21.996, 22.507, 23.018, 23.505, 24.016, 24.504, 25.015, 25.502, 26.013,
    26.501, 27.012, 27.522, 28.01, 28.498, 29.009, 29.519, 30.007, 30.518, 31.005, 31.516, 32.004, 32.515, 33.026, 33.513, 34.001, 34.512,
    35.022, 35.51, 35.998, 36.509, 37.019, 37.507, 37.995, 38.505, 39.016, 39.504, 40.015, 40.502, 41.013, 41.501, 42.012, 42.499, 43.01,
    43.521, 44.009, 44.519, 45.007, 45.518, 46.006, 46.516, 47.004, 47.515, 48.002, 48.513, 49.024, 49.512, 50.023, 50.51, 51.021, 51.509,
    52.019, 52.53, 53.064, 53.598, 54.132, 54.667, 55.201, 55.735, 56.246, 56.756, 57.267, 57.778, 58.266, 58.776, 59.264, 59.775, 60.263,
    60.773, 61.284, 61.772, 62.259, 62.77, 63.258, 63.769, 64.256, 64.767, 65.301, 65.835, 66.369, 66.903, 67.438, 67.972, 68.506, 68.993,
    69.504, 69.992, 70.503, 71.013, 71.501, 72.012, 72.523, 73.01, 73.521, 74.009, 74.52, 75.007, 75.518, 76.006, 76.517, 77.004, 77.515,
    78.003, 78.513, 79.024, 79.512, 80.023, 80.51, 81.021, 81.509, 82.02, 82.507, 83.018, 83.506, 84.017, 84.504
  ],
  NMN = NMPG.reduce((a, b) => a + b, 0); // nombre de temps du chapitre (après l'écran verrouillé) : 168
// le début de chaque page, en temps de la chanson (page 1 = 0)
const NMDEB = NMPG.map((_, i) => NMPG.slice(0, i).reduce((a, b) => a + b, 0));

const nmF = n => Number(n).toLocaleString('fr-FR');
// le vainqueur d'un duel [Célestine, Valentin]
const nmQui = ([c, v]) => (c >= v ? 'c' : 'v');
// une bulle de conversation (c = Célestine, à gauche, rose ; v = Valentin, à droite, bleu)
const nmBulle = (q, txt, cl) => `<div class="rm-b rm-${q} ${cl || ''}">${txt}</div>`;
// un duel en bulles : chaque bulle s'allonge selon sa part, puis son chiffre roule
function nmDuel(titre, D, d) {
  const M = Math.max(D[0], D[1], 1),
    g = nmQui(D);
  return `<div class="rm-duel">
    ${titre ? ra('ra-up', d, `<p class="rm-dt">${titre}</p>`) : ''}
    ${['c', 'v']
      .map(
        (q, i) =>
          `<div class="rm-dl rm-${q} ra-a ${q == 'c' ? 'ra-left' : 'ra-right'}${g == q ? ' rm-gagne' : ''}" style="--d:${(d + 0.15 + i * 0.25).toFixed(2)}s">
            <span class="rm-qui">${q == 'c' ? 'Célestine' : 'Valentin'}${g == q ? ' 👑' : ''}</span>
            <div class="rm-jauge"><u data-w="${(D[i] / M).toFixed(3)}" data-at="${(d + 0.4 + i * 0.25).toFixed(2)}"></u><b>${rkRoll(D[i], d + 0.4 + i * 0.25)}</b></div>
          </div>`
      )
      .join('')}
  </div>`;
}
// un message vocal (bouton lecture + onde) pour la page du micro
const nmVocal = (q, n, d) =>
  ra(
    q == 'c' ? 'ra-left' : 'ra-right',
    d,
    `<div class="rm-voc rm-${q}"><i class="rm-play">▶</i><span class="rm-onde">${Array.from(
      { length: 22 },
      (_, i) => `<s style="--h:${(0.25 + Math.abs(Math.sin(i * 1.7 + n)) * 0.75).toFixed(2)};--i:${i}"></s>`
    ).join('')}</span><b>${rkRoll(n, d + 0.3)}</b></div>`
  );

/* ---------- les pages (insérées dans RECAPPAGES par js/recap.js) ----------
   même forme que celles du récap : { h: D => html, go: (el, décor, D, minuteurs, lecteur), cl: classe de la page } ;
   les délais rb(n) / rh(n) sont comptés en temps de « Call Me Maybe » depuis le début de la page. */
const NMPAGES = [
  // 0 · l'écran verrouillé : sa chanson s'éteint, le téléphone vibre, la notification tombe, on déverrouille
  {
    cl: 'rm-pverr',
    h: () => {
      const n = new Date(),
        hh = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0'),
        j = n.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
        jour = j[0].toUpperCase() + j.slice(1);
      return `<div class="ra-c rm-verr">
      <div class="rm-tel ra-a ra-fondu" style="--d:.05s">
        <p class="rm-heure">${hh}</p><p class="rm-date">${jour}</p>
        <div class="rm-notif ra-a ra-drop" style="--d:1.1s"><i class="rm-app">💬</i><div><b>valentin</b><small>maintenant</small><p>34 587 messages non lus 😳</p></div><em>34 587</em></div>
        <div class="rm-glisse ra-a ra-up" style="--d:2.3s"><span>︿</span><span>︿</span><span>︿</span><p>glisse pour déverrouiller</p></div>
      </div>
    </div>`;
    },
    go: (el, f, D, P, E) => {
      P.push(setTimeout(() => (E.sfx('buzz', 1), E.secoue(1)), 700));
      P.push(setTimeout(() => E.sfx('ding', 1), 1150));
      P.push(setTimeout(() => E.sfx('buzz', 0.7), 1900));
      // le doigt glisse : l'écran se déverrouille (la page suivante monte par le bas)
      P.push(setTimeout(() => (el.classList.add('deverr'), E.sfx('deverr', 1)), (NMLOCK - 0.75) * 1000));
    }
  },
  // 1 · le titre : NOS MESSAGES, le total qui roule dans une grosse bulle, et le tout premier message
  {
    cl: 'rm-ptitre',
    h: () => `${rkBande('NOS MESSAGES 💬 CÉLESTINE ♥ VALENTIN 💬 ', 'rk-b1', 0.2)}${rkBande('MOI ✦ TOI ✦ MDR ✦ 😂 ✦ ', 'rk-b2', 0.45)}
    <div class="ra-c">
      ${ra('ra-pop', 0.1, '<p class="rk-pill">Chapitre bonus · Instagram</p>')}
      ${rkEcho('NOS', rh(1), 'rk-h1')}
      ${ra('ra-right', rh(2), '<p class="rk-geant rk-jaune rk-bat">MESSAGES</p>')}
      ${ra('ra-pop', rh(4), `<div class="rm-grosse"><p class="rk-gros">${rkRoll(NMD.total, rb(4))}</p><small>messages échangés</small></div>`)}
      ${ra('ra-left', rb(9), nmBulle('v', 'Le tout premier : <b>1er mai 2025, 10 h 11</b>', 'rm-premier'))}
      ${ra('ra-right', rb(11), nmBulle('c', 'Et depuis… <b>on ne s’est plus arrêtés</b> ✨'))}
      ${ra('ra-up', rb(12.5), '<p class="rm-vu">Vu ✓✓</p>')}
    </div>`,
    go: (el, f, D, P, E) => P.push(setTimeout(() => (E.secoue(), f.eclat(0.5, 0.45, 80)), rb(4) * 1000))
  },
  // 2 · qui écrit le plus ? … et qui parle le plus (les vocaux)
  {
    h: () => `<div class="ra-c">
      ${rkMots('Qui écrit le plus ?', 0.1, 'rk-h2')}
      ${nmDuel('Messages écrits', NMD.ecrits, rb(1))}
      ${ra('ra-slam', rh(8), '<p class="rk-bloc" style="--c:#ff3d7f;--r:-2deg">✍️ <b>Elle écrit.</b></p>')}
      ${rkMots('Mais au micro… 🎙️', rb(10), 'rk-lead')}
      <div class="rm-vocs">${nmVocal('c', NMD.vocaux[0], rb(12))}${nmVocal('v', NMD.vocaux[1], rb(13))}</div>
      ${ra('ra-slam', rh(18), '<p class="rk-bloc rk-fonce" style="--c:#7ad3ff;--r:2deg">🎙️ <b>Il parle.</b> Trois fois plus de vocaux</p>')}
    </div>`
  },
  // 3 · le jour le plus bavard (feuille de calendrier) et l'heure des confidences (horloge)
  {
    h: () => `<div class="ra-c">
      ${rkMots('Le jour le plus bavard', 0.1, 'rk-lead')}
      ${ra('ra-flipin', rb(1), `<div class="rm-cal"><i>${NMD.bavard.mois}</i><b>${NMD.bavard.j}</b><small>${NMD.bavard.an}</small></div>`)}
      ${ra('ra-pop', rh(4), `<p class="rk-gros rk-bat">${rkRoll(NMD.bavard.n, rb(4))}</p><p class="rk-it rk-it-l">messages en une seule journée</p>`)}
      ${ra('ra-slam', rh(10), '<p class="rk-bloc rk-fonce" style="--c:#ffd23f;--r:-2deg">Un message toutes les <b>57 secondes</b>, 24 heures sur 24</p>')}
      ${ra('ra-up', rb(12), '<p class="rk-it">Ce jour-là, on n’avait pas fini de se parler.</p>')}
    </div>`,
    // (le refrain éclate en arrivant sur cette page)
    go: (el, f, D, P, E) => (E.secoue(), f.eclat(0.5, 0.35, 90), P.push(setTimeout(() => E.sfx('tape', 1), rb(1) * 1000)))
  },
  // 4 · les mots qu'on répète : MOI et TOI s'entrechoquent, les autres mots apparaissent autour
  {
    h: () => {
      const cols = ['#ffd23f', '#7ad3ff', '#c6ff3d', '#fff', '#ffb3cf'];
      return `<div class="ra-c">
      ${rkMots('Les mots qu’on répète', 0.1, 'rk-lead')}
      <div class="rm-moitoi">${ra('ra-left', rh(2), '<b class="rk-geant rk-bat">MOI</b>')}${ra('ra-pop', rh(4), rkForme('coeur', '#ff3d7f', 'rm-plus'))}${ra('ra-right', rh(3), '<b class="rk-geant rk-bat">TOI</b>')}</div>
      ${ra('ra-slam', rh(6), `<p class="rk-bloc" style="--c:#7a1fa2;--r:-2deg">« moi » + « toi » = <b>${nmF(NMD.mots[0][1] + NMD.mots[1][1])} fois</b></p>`)}
      <div class="rm-nuage">${NMD.mots
        .slice(2)
        .map(([m, n], i) => ra('ra-pop', rb(8 + i * 0.5), `<span style="--c:${cols[i % 5]}">${m}<small>${nmF(n)}</small></span>`))
        .join('')}</div>
    </div>`;
    }
  },
  // 5 · les emojis préférés : le podium, et le 😂 qui règne
  {
    h: () => {
      const [e1, e2, e3] = NMD.emojis;
      return `<div class="ra-c">
      ${rkMots('Tes émotions, en emojis', 0.1, 'rk-lead')}
      <div class="rm-podium">
        ${ra('ra-drop', rh(3), `<div class="rm-pm rm-p2"><b>${e2[0]}</b><i><span>2</span><small>${nmF(e2[1])}</small></i></div>`)}
        ${ra('ra-drop', rh(5), `<div class="rm-pm rm-p1"><em>👑</em><b class="rk-bat">${e1[0]}</b><i><span>1</span><small>${nmF(e1[1])}</small></i></div>`)}
        ${ra('ra-drop', rh(2), `<div class="rm-pm rm-p3"><b>${e3[0]}</b><i><span>3</span><small>${nmF(e3[1])}</small></i></div>`)}
      </div>
      <div class="rm-emos">${NMD.emojis
        .slice(3)
        .map(([e, n], i) => ra('ra-pop', rb(9 + i * 0.5), `<span>${e}<small>${nmF(n)}</small></span>`))
        .join('')}</div>
      ${ra('ra-slam', rh(13), '<p class="rk-bloc rk-fonce" style="--c:#ffd23f;--r:-2deg">😂 Le rire règne <b>sans partage</b></p>')}
    </div>`;
    },
    go: (el, f, D, P) => P.push(setTimeout(() => f.eclat(0.5, 0.42, 60), rb(5) * 1000))
  },
  // 6 · les excuses, et LE point d'exclamation de Valentin
  {
    h: () => `<div class="ra-c">
      ${nmDuel('« Désolé » 🙏', NMD.desole, 0.1)}
      ${ra('ra-up', rb(5), '<p class="rk-it">Elle s’excuse. Lui… presque jamais.</p>')}
      <div class="rm-exclam">${ra('ra-slam', rh(8), '<b class="rm-ex">!</b>')}${ra('ra-up', rb(9), `<p class="rk-lead"><span class="rm-rose">${rkRoll(NMD.exclam[0], rb(9))}</span> points d’exclamation pour elle</p>`)}</div>
      ${ra('ra-slam', rh(12), `<p class="rk-bloc" style="--c:#2f43ff;--r:2deg">Et pour lui : <b>UN SEUL.</b> Il est précieux 💎</p>`)}
    </div>`,
    go: (el, f, D, P, E) => P.push(setTimeout(() => E.secoue(), rb(8) * 1000))
  },
  // 7 · la nuit (sur le pont de la chanson) : l'heure des confidences, les noctambules, le dernier mot du soir
  {
    h: () => `<div class="ra-c">
      ${rkMots('Et la nuit… 🌙', 0.1, 'rk-h2')}
      ${ra('ra-up', rb(1), `<div class="rm-heure2"><div class="rm-horl"><i class="rm-ah"></i><i class="rm-am"></i></div><p><b>23 h</b> · l’heure des confidences<small>${nmF(NMD.heure.n)} messages entre 23 h et minuit</small></p></div>`)}
      ${nmDuel('Entre 2 h et 5 h du matin', NMD.nuit, rb(5))}
      ${nmDuel('Le dernier message du soir', NMD.dernier, rb(9))}
    </div>`
  },
  // 8 · les records (la fin du pont : « Before you came into my life… »)
  {
    h: () => `<div class="ra-c">
      ${rkEcho('RECORDS', 0.1, 'rk-h1 rk-or')}
      ${ra('ra-slam', rh(2), `<p class="rk-bloc" style="--c:#ff3d7f;--r:-2deg"><b>${rkRoll(NMD.jours, rb(2))}</b> jours avec au moins un message</p>`)}
      ${ra('ra-slam', rh(4), `<p class="rk-bloc rk-fonce" style="--c:#c6ff3d;--r:2deg"><b>${rkRoll(NMD.serie, rb(4))}</b> jours d’affilée, sans un seul silence</p>`)}
      ${ra('ra-up', rb(6), `<div class="rm-long">${nmBulle('v', '<span class="rm-defile">Mon cœur, il faut que je te dise un truc… et aussi… et puis… bref, je t’aime, et…</span>')}<p><b>${nmF(NMD.long)} caractères</b> en un seul message · Valentin, 10 janvier 2026</p></div>`)}
      <div class="rm-pills">${[
        ['📸', NMD.photos, 'photos'],
        ['🎙️', NMD.vocaux[0] + NMD.vocaux[1], 'vocaux'],
        ['🎬', NMD.videos, 'vidéos']
      ]
        .map(([e, n, t], i) => ra('ra-pop', rh(10 + i), `<span class="rk-pill">${e} <b>${nmF(n)}</b> ${t}</span>`))
        .join('')}</div>
    </div>`
  },
  // 9 · les duels express (le dernier refrain) : quatre cartes qui se retournent, une toutes les 3 temps
  {
    h: () => {
      const C = [
        ['😂', 'Le fou rire', '« hahaha », « hihi »', NMD.rire],
        ['🔠', 'LES MAJUSCULES', 'messages tout en capitales', NMD.maj],
        ['❓', 'Les questions', 'points d’interrogation', NMD.interro],
        ['👌', 'Le minimaliste', 'messages d’un seul caractère', NMD.unCar]
      ];
      return `<div class="ra-c">
      ${rkMots('Duels express', 0.1, 'rk-h2')}
      <div class="rm-cartes">${C.map(([e, t, s, D], i) => {
        const g = nmQui(D);
        return ra(
          'ra-flipin',
          rh(2 + i * 3, 0.2),
          `<div class="rm-carte rm-g${g}"><p class="rm-ce">${e}</p><p class="rm-ct">${t}</p><small>${s}</small><p class="rm-cs"><span class="rm-c">${nmF(D[0])}</span><i>vs</i><span class="rm-v">${nmF(D[1])}</span></p><p class="rm-cw ra-a ra-pop" style="--d:${rh(3.5 + i * 3).toFixed(2)}s">👑 ${g == 'c' ? 'Célestine' : 'Valentin'}</p></div>`
        );
      }).join('')}</div>
    </div>`;
    }
  },
  // 10 · la fin du chapitre : le total en cœur, « call me, maybe ? », puis l'écran du téléphone s'éteint
  {
    cl: 'rm-pfin',
    h: () => `<div class="ra-c">
      <div class="rm-coeur ra-a ra-pop" style="--d:.1s">${rkForme('coeur', '#fff', 'rk-bat')}<b>${rkRoll(NMD.total, 0.4)}</b></div>
      ${rkMots('messages… et on n’a pas fini.', rb(3), 'rk-lead')}
      ${ra('ra-sign', rb(6), '<p class="rk-main">Alors… call me, maybe ? 📞</p>')}
    </div>`,
    go: (el, f, D, P, E) => {
      P.push(setTimeout(() => f.eclat(0.5, 0.4, 70, 'coeur'), 300));
      // l'écran s'éteint juste avant « Et pour finir… » (la musique se coupe avec le clic)
      P.push(setTimeout(() => (el.closest('#recap').classList.add('rm-off'), E.sfx('clic', 1)), (rb(NMPG[9]) - 0.55) * 1000));
    }
  }
];
// toutes les pages du chapitre ont la classe rm-pg (tailles de texte du chapitre, css/14-recap.css)
NMPAGES.forEach(p => (p.cl = 'rm-pg' + (p.cl ? ' ' + p.cl : '')));
// le décor et le volet de chaque page du chapitre (ajoutés à RECAPSC et RECAPTR)
const NMSC = [
  { m: 'notifs', c: ['#05040c', '#16102a', '#ff3d7f', '#ffd27a'], tx: '#fff' },
  { m: 'bulles', c: ['#ff3d7f', '#ff8a3d', '#7a1fa2', '#fff1b8'], tx: '#fff' },
  { m: 'ondes', c: ['#1b1035', '#ff3d7f', '#3dd6ff', '#c6ff3d'], tx: '#fff' },
  { m: 'clavier', c: ['#2f43ff', '#2338d6', '#5d6dff', '#ffd23f'], tx: '#fff' },
  { m: 'coeurs', c: ['#ffb3cf', '#ff74a6', '#ff3d7f', '#7a1fa2'], tx: '#3a0a26' },
  { m: 'emojis', c: ['#ffd23f', '#ffb21f', '#ff8a3d', '#fff1a8'], tx: '#1b1035' },
  { m: 'rayons', c: ['#12081f', '#1f1036', '#2f43ff', '#ff3d7f'], tx: '#fff' },
  { m: 'nuit', c: ['#070b2a', '#1a2a7a', '#6f5bff', '#ffe07a'], tx: '#eef0ff' },
  { m: 'confettis', c: ['#241300', '#f0a020', '#ffd23f', '#fff1b8'], tx: '#fff3d6' },
  { m: 'bulles', c: ['#c6ff3d', '#a6e22a', '#1b1035', '#ff3d7f'], tx: '#12081f' },
  { m: 'coeurs', c: ['#ff3d7f', '#ff6f9c', '#b0125a', '#ffd23f'], tx: '#fff' }
];
const NMTR = ['bulle', 'monte', 'rayures', 'pastilles', 'bulle', 'losange', 'stores', 'balayage', 'cercle', 'pastilles', 'bulle'];

/* ---------- les décors du chapitre (dessinés par recapScene, même forme que RECAPM) ---------- */
// un rectangle aux coins arrondis, avec la petite queue d'une bulle de conversation (q = -1 à gauche, 1 à droite)
function nmBul(x, bx, by, w, h, q) {
  const r = Math.min(h / 2, 18);
  x.beginPath();
  x.moveTo(bx + r, by);
  x.arcTo(bx + w, by, bx + w, by + h, r);
  x.arcTo(bx + w, by + h, bx, by + h, r);
  x.arcTo(bx, by + h, bx, by, r);
  x.arcTo(bx, by, bx + w, by, r);
  x.closePath();
  const qx = q < 0 ? bx + 6 : bx + w - 6;
  x.moveTo(qx, by + h - 10);
  x.lineTo(qx - q * 12, by + h + 8);
  x.lineTo(qx + q * 8, by + h - 2);
}
const NMM = {
  // des bulles de conversation qui montent, à gauche (elle) et à droite (lui), certaines avec les trois points « en train d'écrire »
  bulles(x, W, H, s, p, C, M) {
    const u = Math.min(W, H) / 100;
    if (!M.B)
      M.B = Array.from({ length: 14 }, (_, i) => ({
        q: i % 2 ? 1 : -1,
        y: Math.random(),
        w: 18 + Math.random() * 26,
        v: 0.025 + Math.random() * 0.03,
        t: i % 4 == 0
      }));
    M.B.forEach(b => {
      const y = ((((b.y - s * b.v) % 1.25) + 1.25) % 1.25) * H * 1.1 - H * 0.12,
        w = b.w * u * (1 + p * 0.06),
        h = 9 * u,
        bx = b.q < 0 ? 4 * u : W - w - 4 * u;
      x.fillStyle = b.q < 0 ? C[1] : C[2];
      x.globalAlpha = 0.45;
      nmBul(x, bx, y, w, h, b.q);
      x.fill();
      if (b.t) {
        x.fillStyle = C[3];
        for (let k = 0; k < 3; k++) {
          const ph = Math.sin(s * 6 - k * 0.8) * 0.5 + 0.5;
          x.globalAlpha = 0.4 + ph * 0.6;
          x.beginPath();
          x.arc(bx + w / 2 + (k - 1) * 3.2 * u, y + h / 2 - ph * u, 1.1 * u, 0, 7);
          x.fill();
        }
      }
      x.globalAlpha = 1;
    });
  },
  // une onde de message vocal qui traverse l'écran (deux couleurs : elle et lui), sur le temps
  ondes(x, W, H, s, p, C) {
    const n = 46,
      w = W / n;
    [
      [H * 0.06, C[1], 0],
      [H * 0.95, C[2], 2]
    ].forEach(([cy, c, ph]) => {
      x.fillStyle = c;
      for (let i = 0; i < n; i++) {
        const a = Math.abs(Math.sin(i * 0.55 + s * 2.2 + ph)) * Math.abs(Math.sin(i * 0.13 - s * 0.7 + ph)),
          h = (0.02 + a * 0.07 + p * 0.02) * H;
        x.beginPath();
        x.roundRect ? x.roundRect(i * w + w * 0.2, cy - h / 2, w * 0.6, h, w * 0.3) : x.rect(i * w + w * 0.2, cy - h / 2, w * 0.6, h);
        x.fill();
      }
    });
  },
  // un clavier de téléphone dont les touches s'allument comme si on tapait très vite
  clavier(x, W, H, s, p, C) {
    const L = ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN'],
      kw = W / 10.5,
      kh = kw * 1.25,
      y0 = H - kh * 3.6;
    x.font = `800 ${(kw * 0.42).toFixed(0)}px RkTitre, system-ui, sans-serif`;
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    L.forEach((r, j) =>
      [...r].forEach((ch, i) => {
        const bx = (W - r.length * kw) / 2 + i * kw,
          by = y0 + j * kh * 1.1,
          on = Math.sin(s * 9 + i * 2.3 + j * 5.1) > 0.82;
        x.fillStyle = on ? C[3] : C[2];
        x.beginPath();
        x.roundRect ? x.roundRect(bx + 3, by + (on ? 2 : 0), kw - 6, kh - 6, 8) : x.rect(bx + 3, by, kw - 6, kh - 6);
        x.fill();
        x.fillStyle = on ? C[0] : recapRgba('#ffffff', 0.7);
        x.fillText(ch, bx + kw / 2, by + kh / 2 - 2 + (on ? 2 : 0));
      })
    );
    // des lettres qui s'envolent du clavier
    for (let i = 0; i < 12; i++) {
      const k = (s * 0.35 + i / 12) % 1;
      x.globalAlpha = 1 - k;
      x.fillStyle = C[3];
      x.fillText(L[i % 3][(i * 7) % L[i % 3].length], W * (0.1 + ((i * 0.37) % 0.8)), y0 - k * H * 0.5);
    }
    x.globalAlpha = 1;
  },
  // des cœurs qui montent en ondulant, comme sous une story
  coeurs(x, W, H, s, p, C, M) {
    const u = Math.min(W, H) / 100;
    if (!M.C)
      M.C = Array.from({ length: 22 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        r: 3 + Math.random() * 7,
        v: 0.04 + Math.random() * 0.05,
        c: 1 + (i % 3)
      }));
    M.C.forEach((c, i) => {
      const y = (((c.y - s * c.v) % 1.2) + 1.2) % 1.2,
        cx = (c.x + Math.sin(s * 1.3 + i) * 0.03) * W,
        cy = y * H * 1.1 - H * 0.05,
        r = c.r * u * (1 + p * 0.12);
      x.fillStyle = C[c.c];
      x.globalAlpha = 0.75;
      x.beginPath();
      x.moveTo(cx, cy + r * 0.9);
      x.bezierCurveTo(cx - r * 1.4, cy, cx - r * 0.9, cy - r * 1.1, cx, cy - r * 0.4);
      x.bezierCurveTo(cx + r * 0.9, cy - r * 1.1, cx + r * 1.4, cy, cx, cy + r * 0.9);
      x.fill();
    });
    x.globalAlpha = 1;
  },
  // une pluie d'emojis 😂 qui tournent
  emojis(x, W, H, s, p, C, M) {
    const u = Math.min(W, H) / 100;
    if (!M.E)
      M.E = Array.from({ length: 18 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        r: 6 + Math.random() * 8,
        v: 0.05 + Math.random() * 0.06,
        a: Math.random() * 7,
        e: i % 5 ? '😂' : ['😍', '🥲', '😘'][i % 3]
      }));
    x.fillStyle = C[1];
    x.beginPath();
    x.arc(W / 2, H * 0.55, Math.min(W, H) * (0.36 + p * 0.02), 0, 7);
    x.fill();
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    M.E.forEach(e => {
      const y = (((e.y + s * e.v) % 1.2) + 1.2) % 1.2;
      x.save();
      x.translate(e.x * W, y * H * 1.1 - H * 0.08);
      x.rotate(e.a + s * 0.8);
      x.font = `${(e.r * u).toFixed(0)}px system-ui`;
      x.globalAlpha = 0.5;
      x.fillText(e.e, 0, 0);
      x.restore();
    });
    x.globalAlpha = 1;
  },
  // l'écran verrouillé : un fond de téléphone la nuit, avec des ronds de lumière qui respirent
  notifs(x, W, H, s, p, C) {
    const g = x.createRadialGradient(W * 0.5, H * 0.18, 0, W * 0.5, H * 0.18, Math.hypot(W, H) * 0.7);
    g.addColorStop(0, recapRgba(C[2], 0.55));
    g.addColorStop(0.5, recapRgba(C[1], 0.9));
    g.addColorStop(1, C[0]);
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    for (let i = 0; i < 5; i++) {
      const k = (s * 0.18 + i / 5) % 1;
      x.strokeStyle = recapRgba(C[3], (1 - k) * 0.35);
      x.lineWidth = 2;
      x.beginPath();
      x.arc(W * 0.5, H * 0.32, k * Math.min(W, H) * 0.9 + p * 6, 0, 7);
      x.stroke();
    }
  }
};
