/* ================= 💬 « Nos messages » : le chapitre Instagram, dans le récap « Notre année » =================
   Il s'enchaîne tout seul après sa chanson préférée, avant « Et pour finir… » (pas de bouton), et raconte notre
   conversation comme une histoire : une seule idée par page, le temps de la lire (≈ 9 s).
   - page 0 : l'écran verrouillé. Sa chanson s'éteint et l'écran s'assombrit avec elle ; dans le silence, le téléphone
     s'allume, vibre, une notification tombe, « glisse pour déverrouiller »… et on déverrouille.
   - pages 1 à 8, sur « Golden Hour » (JVKE, RECAP.msg, le début de la chanson monté par outils/recap/messages.py) :
     le tout premier message → 34 587 messages depuis → elle écrit, il parle → notre jour record → nos mots → nos nuits
     → ce qu'on se dit → « et ça continue ». La chanson démarre au piano au déverrouillage, et les couleurs reviennent avec elle.
   - à la fin, la chanson s'éteint, l'écran s'endort avec elle, puis « Those Eyes » rallume la nuit d'« Et pour finir… ».
   La lumière suit la musique (--lum, recapOuvre() dans js/recap.js) : jamais deux chansons en même temps.
   Tout le reste (lecteur, décor, volets, bruitages) est celui du récap (js/recap.js), qui insère ces pages dans les siennes.
   Les chiffres (NMD) sont des statistiques de la conversation Instagram, déjà comptées : aucun message n'est gardé ici.
   Styles .rm-… en fin de css/14-recap.css. */

// les chiffres de notre conversation (compte fait sur l'export Instagram) ; [Célestine, Valentin] pour chaque duel
const NMD = {
  total: 34587,
  jours: 509,
  ecrits: [15680, 13425],
  vocaux: [55, 158],
  serie: 54,
  bavard: { j: 9, mois: 'juillet', an: 2025, n: 1505 },
  heure: { n: 5284 },
  moi: 1326,
  toi: 1088,
  emoji: ['😂', 880],
  desole: [87, 10],
  exclam: [191, 1],
  nuit: [41, 62],
  jtm: { v: 205, c: 115, prem: '3 août 2025 à 23 h 19' }, // « je t'aime » : lui, elle, et le tout premier (c'est elle)
  nn: [0, 667] // « nn » : elle, lui
};

/* ---------- le temps ----------
   NMLOCK = durée de l'écran verrouillé, en secondes (sa chanson s'y éteint, « Golden Hour » démarre à sa fin).
   « Golden Hour » commence au déverrouillage (son fichier commence là) ; tout est mesuré par outils/recap/messages.py :
   NMBT = ses temps (le décor bat dessus), NMDEB = le début de chaque page (sur une mesure ; une page dure plus longtemps
   quand il y a plus à lire : 24 temps pour le premier échange et pour la roue des « je t'aime », 16 sinon),
   NMFIN = la fin du chapitre (la fin d'une phrase de la chanson, ≈ 101 s ; elle s'éteint sur les 3,5 dernières secondes).
   La chanson est jouée d'un seul tenant, sans coupure : ce sont les pages qui se calent sur elle. */
const NMLOCK = 6,
  NMBT = [
    0.25, 0.877, 1.527, 2.154, 2.781, 3.431, 4.035, 4.592, 5.173, 5.8, 6.45, 7.077, 7.727, 8.354, 8.981, 9.608, 10.235, 10.862, 11.512,
    12.162, 12.882, 13.578, 14.228, 14.855, 15.482, 16.109, 16.759, 17.41, 18.013, 18.663, 19.29, 19.964, 20.707, 21.519, 22.146, 22.797,
    23.424, 24.05, 24.701, 25.328, 25.954, 26.581, 27.232, 27.859, 28.509, 29.136, 29.786, 30.436, 31.063, 31.69, 32.294, 32.944, 33.594,
    34.244, 34.871, 35.498, 36.148, 36.775, 37.402, 38.052, 38.702, 39.306, 39.956, 40.583, 41.187, 41.837, 42.441, 43.068, 43.671, 44.252,
    44.902, 45.529, 46.179, 46.806, 47.456, 48.083, 48.71, 49.337, 49.987, 50.568, 51.125, 51.705, 52.286, 52.866, 53.493, 54.12, 54.747,
    55.397, 56.024, 56.651, 57.301, 57.928, 58.555, 59.205, 59.832, 60.459, 61.086, 61.736, 62.387, 63.014, 63.64, 64.267, 64.918, 65.545,
    66.171, 66.798, 67.449, 68.075, 68.726, 69.353, 69.98, 70.606, 71.257, 71.884, 72.534, 73.161, 73.788, 74.438, 75.041, 75.529, 76.017,
    76.644, 77.271, 77.921, 78.571, 79.198, 79.825, 80.452, 81.079, 81.729, 82.356, 82.983, 83.633, 84.283, 84.91, 85.537, 86.025, 86.651,
    87.139, 87.766, 88.393, 89.02, 89.67, 90.297, 90.924, 91.574, 92.201, 92.851, 93.478, 94.105, 94.755, 95.382, 96.032, 96.659, 97.309,
    97.936, 98.563, 99.19, 99.817, 100.467, 101.094
  ],
  NMDEB = [0.25, 15.482, 25.954, 36.148, 46.179, 56.024, 71.257, 81.079, 90.924],
  NMFIN = 101.094;

const nmF = n => Number(n).toLocaleString('fr-FR');
// une bulle de conversation (c = Célestine, à gauche, rose ; v = Valentin, à droite, bleu)
const nmBulle = (q, txt, cl) => `<div class="rm-b rm-${q} ${cl || ''}">${txt}</div>`;
// « … en train d'écrire » : trois points qui sautent dans une bulle
const nmEcrit = q => `<div class="rm-b rm-${q} rm-ecrit"><i></i><i></i><i></i></div>`;
// 💬 notre tout premier échange (page 1), rejoué bulle par bulle : [qui ('v' = Valentin, 'c' = Célestine), texte, photo envoyée] ;
// NMCHATH = la date et l'heure au-dessus ; nmChatT(i) = quand le i-ième message commence à s'écrire (espacés pour tenir dans la page)
const NMCHAT = [
    ['v', 'Encore merci pour m’avoir ramené dans mon bled baumé à ecculy'],
    ['v', 'et bonne chance pour apprendre tes plantes, ça a l’air vrm passionnant 🤥'],
    ['v', 'd’ailleurs contrôle surprise : c’est quoi cette plante'],
    ['v', '', RECAP.plante], // la photo de la fameuse plante (celle de « Mon premier message » dans l'album)
    ['c', 'mmhhh je crois pas qu’elle soit dans ma liste celle là ça me dit rien 🤣']
  ],
  NMCHATH = 'Jeudi 1er mai 2025 · 10:11',
  nmChatT = i => 3.4 + i * Math.min(2.6, 9.8 / Math.max(1, NMCHAT.length)); // une bulle toutes les ≈ 2 s : le temps de la lire

/* ---------- les pages (insérées dans RECAPPAGES par js/recap.js) ----------
   même forme que celles du récap : { h: D => html, go: (el, décor, D, minuteurs, lecteur), cl: classe de la page } ;
   ici les délais sont en secondes depuis le début de la page, espacés pour laisser le temps de lire. */
const NMPAGES = [
  // 0 · l'écran verrouillé : sa chanson s'éteint, l'écran s'assombrit ; dans le silence, le téléphone s'allume et vibre
  {
    cl: 'rm-pverr',
    h: () => {
      const n = new Date(),
        hh = String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0'),
        j = n.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
      return `<div class="ra-c rm-verr">
      <div class="rm-tel ra-a ra-fondu" style="--d:2.2s">
        <p class="rm-heure">${hh}</p><p class="rm-date">${j[0].toUpperCase() + j.slice(1)}</p>
        <div class="rm-notif ra-a ra-drop" style="--d:3s"><i class="rm-app">💬</i><div><b>valentin</b><small>maintenant</small><p>Tu as 1 nouveau message 💌</p></div></div>
        <div class="rm-glisse ra-a ra-up" style="--d:3.9s"><span>︿</span><span>︿</span><span>︿</span><p>glisse pour déverrouiller</p></div>
      </div>
    </div>`;
    },
    go: (el, f, D, P, E) => {
      P.push(setTimeout(() => (E.sfx('buzz', 0.8), E.secoue(1)), 2600));
      P.push(setTimeout(() => E.sfx('ding', 0.8), 3150));
      // on déverrouille : l'écran glisse vers le haut, la page suivante monte par le bas
      P.push(setTimeout(() => (el.classList.add('deverr'), E.sfx('deverr', 0.9)), (NMLOCK - 0.8) * 1000));
    }
  },
  // 1 · le tout premier message
  {
    h: () => `<div class="ra-c">
      ${ra('ra-fondu', 0.3, '<p class="rk-k">Nos messages</p>')}
      ${rkMots('Tout a commencé', 0.8, 'rk-h2')}
      ${rkMots('par un message.', 1.7, 'rk-h2 rk-or')}
      <div class="rm-chat">
        ${ra('ra-fondu', 3, `<p class="rm-ts">${NMCHATH}</p>`)}
        ${NMCHAT.map(
          ([q, txt, ph], i) =>
            `<div class="rm-ligne${q == 'v' ? ' rm-lv' : ''}">${ra('ra-pop', nmChatT(i), nmEcrit(q), 'animation-fill-mode:both')}${ra('ra-pop', nmChatT(i) + 1.1, ph ? nmBulle(q, `<img src="${ph}" alt="">`, 'rm-photo') : nmBulle(q, esc(txt)))}</div>`
        ).join('')}
      </div>
      ${ra('ra-up', Math.max(7, nmChatT(NMCHAT.length) + 0.2), '<p class="rk-it rk-it-l">Et on ne s’est plus jamais arrêtés.</p>')}
    </div>`,
    // chaque message : « … en train d'écrire », puis la vraie bulle qui part (un bruit de touches, puis « envoyé »)
    go: (el, f, D, P, E) =>
      el.querySelectorAll('.rm-ligne').forEach((l, i) => {
        P.push(setTimeout(() => E.sfx('tape', 0.5), nmChatT(i) * 1000));
        P.push(setTimeout(() => (l.classList.add('envoye'), E.sfx('envoye', 0.8)), (nmChatT(i) + 1.1) * 1000));
      })
  },
  // 2 · depuis : 34 587 messages
  {
    h: () => `<div class="ra-c">
      ${rkMots('Depuis…', 0.3, 'rk-lead')}
      ${ra('ra-pop', 1.2, `<div class="rm-grosse"><p class="rk-gros">${rkRoll(NMD.total, 1.4)}</p><small>messages échangés</small></div>`)}
      ${ra('ra-up', 4.4, `<p class="rk-it rk-it-l">en ${nmF(NMD.jours)} jours</p>`)}
      ${ra('ra-slam', 6, `<p class="rk-bloc rk-fonce" style="--c:#ffd23f;--r:-2deg">Soit environ <b>${Math.round(NMD.total / NMD.jours)} messages par jour</b>, tous les jours</p>`)}
    </div>`,
    go: (el, f, D, P) => P.push(setTimeout(() => f.eclat(0.5, 0.42, 50, 'coeur'), 1600))
  },
  // 3 · elle écrit, il parle
  {
    h: () => `<div class="ra-c">
      <div class="rm-split">
        ${ra('ra-left', 0.6, `<div class="rm-moitie rm-c"><span class="rm-ico">✍️</span><p class="rk-lead">Elle écrit.</p><b>${rkRoll(NMD.ecrits[0], 1.4)}</b><small>messages écrits</small><em>lui : ${nmF(NMD.ecrits[1])}</em></div>`)}
        ${ra('ra-right', 3.4, `<div class="rm-moitie rm-v"><span class="rm-ico">🎙️</span><p class="rk-lead">Il parle.</p><b>${rkRoll(NMD.vocaux[1], 4.2)}</b><small>messages vocaux</small><em>elle : ${nmF(NMD.vocaux[0])}</em></div>`)}
      </div>
      ${ra('ra-up', 6.6, '<p class="rk-it rk-it-l">À chacun sa façon de dire « je pense à toi ».</p>')}
    </div>`
  },
  // 4 · notre jour record
  {
    h: () => `<div class="ra-c">
      ${rkMots('Notre jour record', 0.3, 'rk-lead')}
      ${ra('ra-flipin', 1.2, `<div class="rm-cal"><i>${NMD.bavard.mois}</i><b>${NMD.bavard.j}</b><small>${NMD.bavard.an}</small></div>`)}
      ${ra('ra-pop', 3, `<p class="rk-gros rk-bat">${rkRoll(NMD.bavard.n, 3.2)}</p><p class="rk-it rk-it-l">messages en une seule journée</p>`)}
      ${ra('ra-slam', 6, `<p class="rk-bloc" style="--c:#ff3d7f;--r:-2deg">Un message toutes les <b>${Math.round(86400 / NMD.bavard.n)} secondes</b>, 24 heures sur 24</p>`)}
    </div>`,
    go: (el, f, D, P, E) => P.push(setTimeout(() => E.sfx('tape', 0.5), 1300))
  },
  // 5 · nos mots : MOI et TOI
  {
    h: () => `<div class="ra-c">
      ${rkMots('Les deux mots qu’on s’écrit le plus', 0.3, 'rk-lead')}
      <div class="rm-moitoi">${ra('ra-left', 1.8, '<b class="rk-geant">MOI</b>')}${ra('ra-pop', 3.4, rkForme('coeur', '#ff3d7f', 'rm-plus rk-bat'))}${ra('ra-right', 2.6, '<b class="rk-geant">TOI</b>')}</div>
      ${ra('ra-slam', 4.8, `<p class="rk-bloc" style="--c:#7a1fa2;--r:-2deg"><b>${nmF(NMD.moi + NMD.toi)} fois</b>, à nous deux</p>`)}
      ${ra('ra-up', 6.6, '<p class="rk-it rk-it-l">Tout tourne autour de nous.</p>')}
    </div>`,
    go: (el, f, D, P) => P.push(setTimeout(() => f.eclat(0.5, 0.4, 40, 'coeur'), 3500))
  },
  // 6 · 💘 la question qui fâche : qui aime le plus l'autre ? La roue tourne, ralentit, s'arrête presque sur le perdant…
  //     puis passe d'un cran sur celui qui a dit le plus de « je t'aime » ; les deux compteurs, et qui l'a dit en premier
  {
    cl: 'rm-pjtm',
    h: () => {
      const J = NMD.jtm,
        g = J.v >= J.c ? 'v' : 'c', // le gagnant : il est sur la case 0 (là où la roue s'arrête)
        nom = { v: 'Valentin', c: 'Célestine' },
        tete = { v: VIMG.v, c: PHTETE.celestine },
        cases = Array.from({ length: 8 }, (_, k) => (k % 2 ? (g == 'v' ? 'c' : 'v') : g)),
        sv = cases
          .map((q, k) => {
            const a0 = ((k * 45 - 90) * Math.PI) / 180,
              a1 = (((k + 1) * 45 - 90) * Math.PI) / 180,
              am = (((k + 0.5) * 45 - 90) * Math.PI) / 180,
              P = a => `${(100 + 96 * Math.cos(a)).toFixed(2)},${(100 + 96 * Math.sin(a)).toFixed(2)}`;
            return `<path d="M100,100L${P(a0)}A96,96 0 0 1 ${P(a1)}Z" fill="${q == 'v' ? '#3d7bff' : '#ff3d7f'}" stroke="#fff" stroke-width="2"/>
              <image href="${tete[q]}" x="${(100 + 64 * Math.cos(am) - 17).toFixed(2)}" y="${(100 + 64 * Math.sin(am) - 19).toFixed(2)}" width="34" height="38" preserveAspectRatio="xMidYMid meet"/>`;
          })
          .join(''),
        moi = J.v,
        toi = J.c,
        mx = Math.max(moi, toi);
      return `<div class="ra-c">
      ${ra('ra-fondu', 0.3, '<p class="rk-k">La question qui fâche</p>')}
      ${rkMots('Qui aime le plus l’autre ?', 0.9, 'rk-h2')}
      ${ra('ra-up', 2.2, '<p class="rk-it">On a compté nos « je t’aime »… La roue va trancher.</p>')}
      <div class="rm-roue ra-a ra-pop" style="--d:2.8s"><i class="rm-rpt"></i><svg class="rm-rr" viewBox="0 0 200 200">${sv}<circle cx="100" cy="100" r="16" fill="#fff"/><text x="100" y="107" text-anchor="middle" font-size="20">💘</text></svg>
        <p class="rm-rgagne"><b>${nom[g].toUpperCase()}</b></p></div>
      <div class="rm-jtm">
        ${ra('ra-left', 10.2, `<p><span>Moi</span><i><u style="--w:${(moi / mx).toFixed(3)}"></u></i><b>${moi}</b></p>`)}
        ${ra('ra-left', 10.9, `<p class="rm-jc"><span>Toi</span><i><u style="--w:${(toi / mx).toFixed(3)}"></u></i><b>${toi}</b></p>`)}
      </div>
      ${ra('ra-slam', 12.3, `<p class="rk-bloc rk-fonce" style="--c:#ffd23f;--r:-2deg">Mais c’est <b>toi</b> qui l’as dit en premier 💘<small> · le ${J.prem}</small></p>`)}
    </div>`;
    },
    // la roue part à 3,6 s et s'arrête à 9,2 s ; ses « tic » ralentissent avec elle
    go: (el, f, D, P, E) => {
      [3.7, 3.9, 4.1, 4.35, 4.65, 5, 5.45, 6, 6.7, 7.5, 8.5, 9.2].forEach(t => P.push(setTimeout(() => E.sfx('tic', 0.5), t * 1000)));
      P.push(setTimeout(() => (el.classList.add('gagne'), E.sfx('tampon'), E.secoue(), f.eclat(0.5, 0.45, 90, 'coeur')), 9300));
    }
  },
  // 7 · nos nuits
  {
    h: () => `<div class="ra-c">
      ${rkMots('Et la nuit…', 0.3, 'rk-h2')}
      ${ra('ra-up', 1.4, '<div class="rm-heure2"><div class="rm-horl"><i class="rm-ah"></i><i class="rm-am"></i></div><p><b>23 h</b><small>l’heure des confidences</small></p></div>')}
      ${ra('ra-pop', 3.6, `<p class="rk-gros">${rkRoll(NMD.heure.n, 3.8)}</p><p class="rk-it rk-it-l">messages entre 23 h et minuit</p>`)}
      ${ra('ra-slam', 6.2, `<p class="rk-bloc rk-fonce" style="--c:#ffe07a;--r:2deg">Après 2 h du matin : <b>lui ${NMD.nuit[1]}, elle ${NMD.nuit[0]}</b>. Le veilleur, c’est lui 🌙</p>`)}
    </div>`
  },
  // 8 · ce qu'on se dit : trois cartes, l'une après l'autre
  {
    h: () => `<div class="ra-c">
      ${rkMots('Ce qu’on se dit le plus', 0.3, 'rk-lead')}
      <div class="rm-cartes2">
        ${ra('ra-flipin', 1.2, `<div class="rm-carte2"><b class="rm-e">${NMD.emoji[0]}</b><p><strong>${nmF(NMD.emoji[1])}</strong> fois<small>notre emoji n°1</small></p></div>`)}
        ${ra('ra-flipin', 3, `<div class="rm-carte2"><b class="rm-e">🙏</b><p>« Désolé »<small>elle : <strong>${NMD.desole[0]}</strong> · lui : <strong>${NMD.desole[1]}</strong></small></p></div>`)}
        ${ra('ra-flipin', 4.8, `<div class="rm-carte2"><b class="rm-e">❗</b><p>Les points d’exclamation<small>elle : <strong>${NMD.exclam[0]}</strong> · lui : <strong>${NMD.exclam[1]}</strong>. Il est précieux.</small></p></div>`)}
        ${ra('ra-flipin', 6.6, `<div class="rm-carte2"><b class="rm-e">🙅</b><p>« nn »<small>lui : <strong>${NMD.nn[1]}</strong> · elle : <strong>${NMD.nn[0]}</strong>. Le roi du « nn ».</small></p></div>`)}
      </div>
    </div>`
  },
  // 9 · et ça continue : 54 jours sans silence, et elle est en train d'écrire…
  {
    cl: 'rm-pfin',
    h: () => `<div class="ra-c">
      ${ra('ra-pop', 0.4, `<p class="rk-gros rk-bat">${rkRoll(NMD.serie, 0.6)}</p>`)}
      ${rkMots('jours d’affilée sans un seul silence.', 1.6, 'rk-lead')}
      <div class="rm-chat">${ra('ra-pop', 3.6, `<div class="rm-ligne">${nmEcrit('c')}</div><p class="rm-ts">Célestine est en train d’écrire…</p>`)}</div>
      ${ra('ra-sign', 5.4, '<p class="rk-main">À suivre… ❤️</p>')}
    </div>`,
    go: (el, f, D, P, E) => P.push(setTimeout(() => E.sfx('tape', 0.4), 3600))
  }
];
// toutes les pages du chapitre ont la classe rm-pg (tailles de texte du chapitre, css/14-recap.css)
NMPAGES.forEach(p => (p.cl = 'rm-pg' + (p.cl ? ' ' + p.cl : '')));
// le décor et le volet de chaque page du chapitre (ajoutés à RECAPSC et RECAPTR) : des couleurs plus douces que le reste du récap
const NMSC = [
  { m: 'notifs', c: ['#05040c', '#16102a', '#ff3d7f', '#ffd27a'], tx: '#fff' },
  { m: 'bulles', c: ['#1b1035', '#ff6f9c', '#5d8bff', '#fff1b8'], tx: '#fff' },
  { m: 'bulles', c: ['#ff6f9c', '#ff9ebf', '#b84dff', '#fff1b8'], tx: '#fff' },
  { m: 'ondes', c: ['#1b1035', '#ff6f9c', '#5d8bff', '#c6ff3d'], tx: '#fff' },
  { m: 'clavier', c: ['#2f43ff', '#2338d6', '#4655e8', '#ffd23f'], tx: '#fff' },
  { m: 'coeurs', c: ['#ffd6e5', '#ff9ebf', '#ff6f9c', '#b84dff'], tx: '#3a0a26' },
  { m: 'coeurs', c: ['#2a0f3d', '#7a1fa2', '#ff3d7f', '#ffd27a'], tx: '#fff' },
  { m: 'nuit', c: ['#070b2a', '#1a2a7a', '#6f5bff', '#ffe07a'], tx: '#eef0ff' },
  { m: 'emojis', c: ['#ffe9a8', '#ffd23f', '#ffb21f', '#fff1a8'], tx: '#1b1035' },
  { m: 'bulles', c: ['#2a0f24', '#ff6f9c', '#b84dff', '#ffd27a'], tx: '#fff4e6' }
];
const NMTR = ['balayage', 'monte', 'cercle', 'bulle', 'cercle', 'bulle', 'cercle', 'balayage', 'cercle', 'bulle'];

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
