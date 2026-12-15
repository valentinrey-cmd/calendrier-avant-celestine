/* ---------- Roue de la chance ----------
   Améliorable à partir du 15 décembre (ROUEAM : 60 🔩, 10 h d'atelier, S.roueAm = heure du début) : la roue améliorée WHEEL2
   (js/jours.js) a les mêmes 11 cases, avec de meilleurs lots et une case dorée légendaire (1 chance sur 11) qui débloque le
   mini-jeu « Les guirlandes de Noël » (js/jeux/bonus-guirlandes.js). */
const ROUEAM = { px: 60, h: 10, du: 20261215 };
const roueAmDispo = () => (typeof EVF != 'undefined' && EVF) || solDate() >= ROUEAM.du;
const roueAmFin = () => (S.roueAm ? S.roueAm + ROUEAM.h * 3600e3 : 0);
const roueAm = () => !!S.roueAm && Date.now() >= roueAmFin();
const roueW = () => (roueAm() ? WHEEL2 : WHEEL);
// 💎 relancer la roue avec des gemmes, une fois le tour gratuit du jour pris : 1 💎, puis 2, puis 3… (remis à 1 chaque jour)
const roueGemPx = () => (S.roueGem && S.roueGem.k == dayKey() ? S.roueGem.n : 0) + 1;
const roueLibre = () => S.wheel != dayKey() || S.roueBonus > 0; // tour gratuit (du jour, ou gagné)
const roueOuverte = () => roueLibre() || S.gem >= roueGemPx();
// les angles de chaque case [début, fin] en degrés, à partir du haut, dans le sens des aiguilles (toutes égales)
const roueAng = W => W.map((_, i) => [(i * 360) / W.length, ((i + 1) * 360) / W.length]);
// la ligne de la roue dans le calendrier : améliorer (dès le 15), atelier en cours, guirlandes débloquées
function roueAmLigne() {
  let h = '';
  if (roueAmDispo() && !S.roueAm)
    h += `<button class="alt sm" ${S.scr < ROUEAM.px ? 'disabled' : ''} onclick="roueAmAchat()">⚙️ Améliorer la roue · ${ROUEAM.px} 🔩</button>`;
  else if (S.roueAm && !roueAm()) {
    const r = roueAmFin() - Date.now();
    h += `<button class="alt sm" disabled>⚙️ Roue à l’atelier · encore ${Math.floor(r / 3600e3)} h ${String(Math.floor((r % 3600e3) / 60e3)).padStart(2, '0')}</button>`;
  }
  if (S.guirl) h += `<button class="alt sm" onclick="guirMenu()">✨ Les guirlandes de Noël</button>`;
  return h ? `<div class="row roueam">${h}</div>` : '';
}
function roueAmAchat() {
  if (!roueAmDispo() || S.roueAm) return;
  popup(
    `<h2>⚙️ Améliorer la roue</h2><p>Pour <b>${ROUEAM.px} 🔩</b>, la roue part <b>${ROUEAM.h} h</b> à l’atelier et revient avec de plus gros lots d’étoiles, un lancer de dé gratuit, un ticket -50 %, un tour gratuit, un trèfle porte-bonheur… et une case dorée <b>légendaire</b>.</p><button ${S.scr < ROUEAM.px ? 'disabled' : ''} onclick="roueAmOk()">⚙️ Envoyer à l’atelier</button><button class="alt" onclick="closePop()">Plus tard</button>`
  );
}
function roueAmOk() {
  if (!roueAmDispo() || S.roueAm || S.scr < ROUEAM.px) return closePop();
  S.scr -= ROUEAM.px;
  S.roueAm = Date.now();
  save();
  slog('⚙️', `Envoie la roue de la chance à l’atelier (${ROUEAM.px} 🔩, ${ROUEAM.h} h)`);
  closePop();
  toast(`⚙️ La roue est à l’atelier : elle revient dans ${ROUEAM.h} h`);
  render();
}
// la roue revenue de l'atelier : une annonce, une fois
setInterval(() => {
  if (!S || !S.roueAm || S.roueAmVu || !roueAm() || document.hidden) return;
  if (typeof evLibre == 'function' && !evLibre()) return;
  S.roueAmVu = Date.now();
  save();
  slog('⚙️', 'La roue améliorée est sortie de l’atelier');
  popup(
    `<h2>⚙️ La roue est de retour !</h2><p>Elle sort de l’atelier toute neuve : plus d’étoiles, un dé gratuit, un ticket -50 %, un trèfle… et une petite case dorée <b>légendaire</b>. Bonne chance !</p><button onclick="closePop();render()">🎡 Super !</button>`
  );
  try {
    confetti();
  } catch (_) {}
}, 20e3);
function wheel() {
  if (!feat(7) || wheelEnd() || !roueOuverte()) return; // S.roueBonus : tours gratuits (dé du destin, roue) ; sinon des gemmes
  const am = roueAm(),
    pz = typeof mcOn == 'function' && mcOn('mcpizza'); // 🍕 déco « Notre pizza des 1 an » : la roue est une pizza (js/evenements.js)
  popup(
    `<h2>${am ? 'Roue de la chance ⚙️' : 'Roue de la chance'}</h2>${pz ? `<div class="pin mcpz">${MCROULETTE}</div>` : '<div class="pin"></div>'}<canvas class="wheelc" id="wh" width="272" height="272"></canvas><div id="rouebt">${roueBouton()}</div>`
  );
  ROUEROT = 0;
  ROUEGAGNE = -1;
  roueImage(roueW(), am, pz);
}
/* La roue est dessinée une seule fois dans une image (ROUEIMG : cases, étiquettes, ou la pizza de la déco), puis
   recopiée tournée à chaque image (roueTrace()). Avant, c'était un élément de la page qui tournait avec ses emojis :
   il clignotait sur iPad et Android. */
let ROUEIMG = null,
  ROUEROT = 0, // l'angle actuel (degrés, sens des aiguilles d'une montre)
  ROUETOURNE = 0, // la roue est en train de tourner : un toucher en plus est ignoré
  ROUEGAGNE = -1, // la case gagnée, qui sort un peu de la roue
  ROUESORT = 0; // de combien elle sort (0 → 1)
const ROUEPX = 272; // taille de la roue à l'écran
function roueImage(W, am, pz) {
  const A = roueAng(W),
    dpr = Math.min(3, window.devicePixelRatio || 1),
    T = ROUEPX * dpr,
    c = document.createElement('canvas');
  c.width = c.height = T;
  const g = c.getContext('2d'),
    R = ROUEPX / 2,
    rad = d => ((d - 90) * Math.PI) / 180,
    police = getComputedStyle(document.body).fontFamily;
  g.scale(dpr, dpr);
  // les étiquettes, du centre vers l'extérieur (comme avant)
  const etiquettes = () =>
    W.forEach((w, i) => {
      g.save();
      g.translate(R, R);
      g.rotate(rad((A[i][0] + A[i][1]) / 2));
      g.font = `700 ${pz ? 14.5 : 16}px ${police}`;
      g.textBaseline = 'middle';
      const t = wLab(w),
        lx = pz ? 70 : 76;
      if (pz) {
        const lw = g.measureText(t).width + 12;
        g.fillStyle = '#4a1a0ccc';
        g.beginPath();
        g.roundRect ? g.roundRect(lx - 6, -11, lw, 22, 8) : g.rect(lx - 6, -11, lw, 22);
        g.fill();
      }
      g.fillStyle = '#fff';
      g.fillText(t, lx, 1);
      g.restore();
    });
  const fini = () => {
    ROUEIMG = { c, W, A, pz, R: pz ? 112 : R - 6 };
    roueTrace();
  };
  if (pz) {
    // la pizza de la déco : son dessin SVG devient une image
    const im = new Image();
    im.onload = () => {
      g.drawImage(im, 6, 6, ROUEPX - 12, ROUEPX - 12);
      etiquettes();
      fini();
    };
    im.src =
      'data:image/svg+xml;charset=utf-8,' +
      encodeURIComponent(mcRouePizza(A, W).replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="${ROUEPX - 12}" height="${ROUEPX - 12}" `));
    return;
  }
  const cols = ['#7a1f33', '#d9b45f', '#1c5240', '#b0456e'];
  g.beginPath();
  g.arc(R, R, R, 0, 7);
  g.fillStyle = am ? '#ffd24a' : getComputedStyle(document.documentElement).getPropertyValue('--o').trim() || '#d9b45f';
  g.fill();
  W.forEach((w, i) => {
    g.beginPath();
    g.moveTo(R, R);
    g.arc(R, R, R - 6, rad(A[i][0]), rad(A[i][1]));
    g.closePath();
    g.fillStyle = w == 'legende' ? '#ffd24a' : cols[i % 4];
    g.fill();
  });
  etiquettes();
  fini();
}
// dessine la roue à l'angle ROUEROT (et la case gagnée qui sort un peu, avec son ombre)
function roueTrace() {
  const cv = document.getElementById('wh');
  if (!cv || !ROUEIMG) return;
  const dpr = ROUEIMG.c.width / ROUEPX,
    T = ROUEPX * dpr;
  if (cv.width != T) (cv.width = cv.height = T), (cv.style.width = cv.style.height = ROUEPX + 'px');
  const g = cv.getContext('2d'),
    R = T / 2;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, T, T);
  g.translate(R, R);
  g.rotate((ROUEROT * Math.PI) / 180);
  g.drawImage(ROUEIMG.c, -R, -R);
  if (ROUEGAGNE >= 0 && ROUESORT > 0) {
    const [a0, a1] = ROUEIMG.A[ROUEGAGNE],
      rad = d => ((d - 90) * Math.PI) / 180,
      m = rad((a0 + a1) / 2),
      d = 14 * dpr * ROUESORT,
      r = ROUEIMG.R * dpr,
      part = () => (g.beginPath(), g.moveTo(0, 0), g.arc(0, 0, r, rad(a0), rad(a1)), g.closePath());
    // le creux qu'elle laisse, puis la part elle-même, déplacée vers l'extérieur
    part();
    g.fillStyle = `rgba(0,0,0,${0.35 * ROUESORT})`;
    g.fill();
    g.save();
    g.translate(Math.cos(m) * d, Math.sin(m) * d);
    part();
    g.shadowColor = 'rgba(0,0,0,.45)';
    g.shadowBlur = 10 * dpr * ROUESORT;
    g.fillStyle = '#000';
    g.fill();
    g.shadowColor = 'transparent';
    g.clip();
    g.drawImage(ROUEIMG.c, -R, -R);
    g.restore();
  }
}
// une animation sur la roue, image par image (f reçoit l'avancement 0 → 1, déjà adouci)
function roueAnime(ms, f, fin) {
  const t0 = performance.now(),
    // la même courbe qu'avant : cubic-bezier(0.15, 0.8, 0.2, 1)
    bez = x => {
      let t = x;
      for (let k = 0; k < 8; k++) {
        const bx = 3 * (1 - t) * (1 - t) * t * 0.15 + 3 * (1 - t) * t * t * 0.2 + t * t * t - x,
          dx = 3 * (1 - t) * (1 - t) * 0.15 + 6 * (1 - t) * t * (0.2 - 0.15) + 3 * t * t * (1 - 0.2);
        if (Math.abs(bx) < 1e-5 || !dx) break;
        t -= bx / dx;
      }
      t = Math.min(1, Math.max(0, t));
      return 3 * (1 - t) * (1 - t) * t * 0.8 + 3 * (1 - t) * t * t + t * t * t;
    },
    pas = now => {
      const x = Math.min(1, (now - t0) / ms);
      f(bez(x));
      roueTrace();
      if (x < 1 && document.getElementById('wh')) requestAnimationFrame(pas);
      else fin && fin();
    };
  requestAnimationFrame(pas);
}
// le bouton sous la roue (tour gratuit, ou relancer payé en gemmes)
const roueBouton = () =>
  `<button id="spin" onclick="spin()">${roueLibre() ? 'Tourner !' : `Relancer · ${roueGemPx()} 💎`}</button>${roueLibre() ? '' : `<p class="muted" style="font-size:.85rem">Le prochain relancer coûtera ${roueGemPx() + 1} 💎. Demain, ça repart à 1 💎.</p>`}`;
// relancer sans rouvrir la fenêtre : la roue repart de là où elle s'est arrêtée
function roueEncore() {
  const b = document.getElementById('rouebt');
  if (!b || ROUETOURNE || !roueOuverte()) return;
  ROUEGAGNE = -1; // la case gagnée rentre dans la roue
  roueTrace();
  b.innerHTML = roueBouton();
}
function spin() {
  const W = roueW(),
    A = roueAng(W),
    x = Math.random() * 360,
    k = Math.max(0, A.findIndex(a => x < a[1]));
  if (!document.getElementById('wh') || ROUETOURNE || !roueOuverte()) return;
  ROUETOURNE = 1;
  if (S.wheel == dayKey() && S.roueBonus > 0) S.roueBonus--; // un tour gratuit
  else if (S.wheel == dayKey()) {
    // un relancer payé en gemmes
    const px = roueGemPx();
    S.gem -= px;
    S.roueGem = { k: dayKey(), n: px };
    slog('💎', `Relance la roue de la chance (${px} 💎)`);
    hdr();
  }
  S.wheel = dayKey();
  save();
  EV('wheel');
  $('#spin').disabled = true;
  ROUEGAGNE = -1;
  // toujours vers l'avant, à partir de la position actuelle
  const de = ROUEROT,
    vers = Math.ceil(ROUEROT / 360) * 360 + 360 * 6 - (A[k][0] + A[k][1]) / 2,
    rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  roueAnime(rm ? 300 : 3400, p => (ROUEROT = de + (vers - de) * p), () => roueFin(W, k));
}
// la roue s'est arrêtée : la case gagnée sort un peu, le lot est donné
function roueFin(W, k) {
  ROUEGAGNE = k;
  ROUESORT = 0;
  roueAnime(500, p => (ROUESORT = p));
  const r = W[k],
    bo = typeof r == 'number' && typeof evCasinoBonus == 'function' ? evCasinoBonus(r) : 0; // Happy Hour
  if (r === Math.min(...W.filter(v => typeof v == 'number')))
    setTimeout(() => toast('La roue a été truquée par Valentin. Toutes nos excuses. (Non.)'), 1800);
  const t = roueGain(r, bo);
  slog('🎡', `Roue de la chance${roueAm() ? ' améliorée' : ''} : ${t}`);
  ROUETOURNE = 0;
  const bt = document.getElementById('rouebt');
  if (bt)
    bt.innerHTML =
      `<p><b>${t}</b></p>` +
      (r == 'tour'
        ? `<button onclick="roueEncore()">🔁 Retourner la roue</button>`
        : r == 'legende'
          ? `<button onclick="closePop();guirMenu()">✨ Découvrir</button>`
          : `<button onclick="go('cal')">Super !</button>${S.gem >= roueGemPx() && !roueLibre() ? `<button class="alt" onclick="roueEncore()">🎡 Relancer · ${roueGemPx()} 💎</button>` : ''}`);
}
// le lot gagné : il est donné, et son texte est renvoyé
function roueGain(r, bo) {
  if (typeof r == 'number') {
    award(r + bo, 'roue de la chance');
    return `+${r + bo} ⭐`;
  }
  let t = '';
  if (r == 's15' || r == 's30') (S.scr += +r.slice(1)), (t = `+${r.slice(1)} 🔩`);
  else if (r == 'gem') S.gem++, (t = 'Une gemme 💎 !');
  else if (r == 'gem2') (S.gem += 2), (t = 'Deux gemmes 💎💎 !');
  else if (r == 'hint' || r == 'joker') S.inv[r]++, (t = r == 'hint' ? 'Un indice 💡' : 'Un joker 🃏');
  else if (r == 'hj') S.inv.hint++, S.inv.joker++, (t = 'Un indice 💡 et un joker 🃏');
  else if (r == 'de') (S.evDeJeton = (S.evDeJeton || 0) + 1), (t = '🎲 Un lancer du dé du destin gratuit (à la boutique)');
  else if (r == 't50') (S.ticket50 = (S.ticket50 || 0) + 1), (t = '🎟️ Ticket -50 % : ton prochain bon est à moitié prix');
  else if (r == 'tour') (S.roueBonus = (S.roueBonus || 0) + 1), (t = '🔁 Un tour gratuit : la roue repart !');
  else if (r == 'trefle') (S.evTrefle = 1), (t = '🍀 Trèfle : ton prochain lancer du dé tombera sur un porte-bonheur');
  else if (r == 'legende') {
    if (!S.guirl) (S.guirl = { ok: Date.now(), niv: {} }), (t = '✨ LÉGENDAIRE ! Un mini-jeu surprise : les guirlandes de Noël');
    else (S.gem += 2), (t = '✨ Légendaire… déjà à toi ! À la place : deux gemmes 💎💎');
  }
  save();
  hdr();
  if (['gem', 'gem2', 'legende'].includes(r)) confetti();
  toast(t);
  return t;
}
/* ---------- Casino ---------- */
const RL = [
    0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
  ],
  RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const rCol = n => (n == 0 ? 'vert' : RED.has(n) ? 'rouge' : 'noir'),
  RPAY = { rouge: 2, noir: 2, vert: 36 },
  RHEX = { rouge: '#c8102e', noir: '#151515', vert: '#0f8a3c' };
const SLOT = [
  [1 / 4, 1.5, '#9aa3ad'],
  [1 / 10, 2.5, '#3ddc84'],
  [1 / 25, 4, '#3d8bff'],
  [1 / 80, 8, '#b77bff'],
  [1 / 400, 15, '#ff6fc8'],
  [1 / 5000, 100, '#ffd24a']
];
let cJet = false,
  cJetUsed = false,
  cBet = 10,
  cGame = 'roue',
  cBusy = false,
  cRot = 0,
  cCol = 'rouge',
  SF = null,
  cLastR = [0, 2, 4],
  cLastW = null;
function sFaces() {
  if (!SF) {
    const P = shuffle([...(CONTENU.photos || [])]);
    SF = SLOT.map((_, k) => P[k % Math.max(1, P.length)]);
  }
  return SF;
}
function cSym(k) {
  const u = sFaces()[k];
  return `<span class="sym fc" style="--t:${SLOT[k][2]}"><i style="background-image:url(${u})"></i><b>×${String(SLOT[k][1]).replace('.', ',')}</b></span>`;
}
function cPick() {
  return Math.floor(Math.random() * SLOT.length);
}
function cDraw() {
  let r = Math.random();
  for (let k = 0; k < SLOT.length; k++) {
    if ((r -= SLOT[k][0]) < 0) return [k, k, k];
  }
  let R;
  do {
    R = [cPick(), cPick(), cPick()];
  } while (R[0] == R[1] && R[1] == R[2]);
  return R;
}
function cPhoto() {
  const P = CONTENU.photos || [];
  if (!P.length) return '';
  const k = [5, 10, 25, 50, 100].indexOf(cBet);
  return P[((k < 0 ? 5 : k) * 7 + 2) % P.length];
}
function cSet(n) {
  if (cBusy) return;
  if (n != S.pts && n > S.pts) return;
  cBet = Math.max(1, Math.round(n));
  casinoView();
}
function cLog(t) {
  S.clog = [t, ...(S.clog || [])].slice(0, 6);
  save();
}
const _casinoFoot =
  '<p class="muted center" style="font-size:.72rem;margin-top:18px;opacity:.8">Jouer comporte des risques : endettement, isolement et dépendance aux bisous. Appelez le 09-BISOUS.</p>';
function casinoView() {
  setTimeout(() => {
    if (view == 'casino' && !document.getElementById('cfoot')) {
      const p = document.createElement('div');
      p.id = 'cfoot';
      p.innerHTML = _casinoFoot;
      $('#app').appendChild(p);
    }
  }, 0);
  if (!feat(14) && !(typeof evt == 'function' && evt('casino'))) {
    app.innerHTML = `<h1>Casino</h1><div class="panel center"><p style="font-size:2.5rem;margin:0">🔒</p><p>Le casino ouvre avec la case du 14 décembre.</p></div>`;
    return;
  }
  if (cBet > S.pts) {
    const ch = [100, 50, 25, 10, 5].find(v => v <= S.pts);
    cBet = ch || S.pts;
  }
  if (!(S.inv.jeton > 0)) cJet = false;
  const can = S.pts >= 5 || cJet;
  app.innerHTML = `<h1>🎰 Casino</h1>${typeof evCasinoBan == 'function' ? evCasinoBan() : ''}
 <div class="panel center csn"><div class="csolde">Ton solde <b>⭐ ${S.pts}</b></div>
  <div class="cgames"><button class="${cGame == 'roue' ? '' : 'alt'} sm" onclick="if(!cBusy){cGame='roue';casinoView()}">🎡 Roulette</button><button class="${cGame == 'slot' ? '' : 'alt'} sm" onclick="if(!cBusy){cGame='slot';casinoView()}">🎰 Machine à sous</button></div>
  <div class="cbet"><span>Ta mise</span><div class="cchips">${[5, 10, 25, 50, 100].map(v => `<button class="chip ${cBet == v ? 'on' : ''}" ${S.pts < v ? 'disabled' : ''} onclick="cSet(${v})">${v}</button>`).join('')}<button class="chip allin ${cBet == S.pts && S.pts > 100 ? 'on' : ''}" ${S.pts < 5 ? 'disabled' : ''} onclick="cSet(S.pts)">Tapis</button></div>
   <div class="cadj"><b id="cbet">⭐ ${can ? cBet : 0}</b></div></div>
  ${S.inv.jeton > 0 ? `<div class="row"><button class="${cJet ? '' : 'alt'} sm" onclick="if(!cBusy){cJet=!cJet;casinoView()}" aria-pressed="${cJet}">🎟️ ${cJet ? `Jeton activé : mise gratuite de ${jetVal()} ⭐` : 'Utiliser un jeton'} (${S.inv.jeton})</button></div>` : ''}
  <div id="cgame"></div>
  ${can ? '' : '<p class="muted">Il te faut au moins 5 ⭐ pour jouer. Va gagner des points dans le calendrier !</p>'}
  ${(S.clog || []).length ? `<div class="clog"><small>Derniers coups</small>${S.clog.map(t => `<div>${t}</div>`).join('')}</div>` : ''}
  <p class="muted" style="font-size:.8rem;margin-bottom:0">Les points gagnés au casino s'ajoutent à ton solde mais ne font pas monter ton niveau.</p></div>`;
  const G2 = $('#cgame');
  if (cGame == 'roue') {
    const n = RL.length,
      a = 360 / n,
      bg = `conic-gradient(${RL.map((v, i) => `${RHEX[rCol(v)]} ${i * a}deg ${(i + 1) * a}deg`).join(',')})`;
    G2.innerHTML = `<div class="cwrap"><div class="rball"></div><div class="cwheel rw" id="cwh" style="background:${bg};transform:rotate(${cRot}deg)">${RL.map((v, i) => `<span style="transform:rotate(${i * a + a / 2}deg)"><i>${v}</i></span>`).join('')}<div class="rin"></div><div class="chub rface" style="background-image:url(${cPhoto()})"></div></div></div>
  <div class="rbets">${['rouge', 'noir', 'vert'].map(c => `<button class="rb ${c} ${cCol == c ? 'on' : ''}" onclick="if(!cBusy){cCol='${c}';casinoView()}"><b>${c[0].toUpperCase() + c.slice(1)}</b><small>×${RPAY[c]}</small></button>`).join('')}</div>
  <button class="cgo" id="cgo" ${can ? '' : 'disabled'} onclick="cSpin()">Lancer la bille (${cJet ? '🎟️ jeton' : '−' + cBet + ' ⭐'})</button><p class="muted" style="font-size:.85rem">18 rouges, 18 noires et 1 verte (le 0). Rouge ou noir = ×2 · vert = ×36.</p>`;
  } else {
    G2.innerHTML = `<div class="slot"><div class="sltop">✨ 3 têtes pareilles = le multiplicateur ✨</div><div class="reels">${[0, 1, 2].map(i => `<div class="reel ${cLastW && cLastW[i] ? 'win' : ''}"><div class="strip" id="st${i}">${cSym(cLastR[i])}</div></div>`).join('')}</div><div class="sline"></div></div>
  <button class="cgo" id="cgo" ${can ? '' : 'disabled'} onclick="cPull()">🎰 Lancer (${cJet ? '🎟️ jeton' : '−' + cBet + ' ⭐'})</button>
  <div class="ptab">${SLOT.map((_, k) => k)
    .reverse()
    .map(k => `<span>${cSym(k).replace('sym fc', 'sym fc mini')}×3 = ×${String(SLOT[k][1]).replace('.', ',')}</span>`)
    .join('')}<span>Seules 3 têtes pareilles rapportent</span></div>`;
  }
}
function cTake() {
  if (cBusy) return false;
  if (cJet && S.inv.jeton > 0) {
    S.inv.jeton--;
    save();
    cJetUsed = true;
    cBusy = true;
    return jetVal();
  }
  cJetUsed = false;
  if (S.pts < 5) return false;
  const b = Math.min(cBet, S.pts);
  cBet = b;
  S.pts -= b;
  save();
  hdr();
  $('.csolde b').textContent = '⭐ ' + S.pts;
  cBusy = true;
  return b;
}
function cWin(b, m, label) {
  let g = Math.round(b * m);
  if (g > 0 && typeof evCasinoBonus == 'function') g += evCasinoBonus(g); // Happy Hour : gain doublé, dans la limite du bonus du jour
  cBusy = false;
  if (g > 0) {
    S.pts += g;
    save();
    hdr();
  }
  const net = g - (cJetUsed ? 0 : b);
  cLog(
    `${cJetUsed ? '🎟️ ' : ''}${label} · mise ${b} → ${g ? '+' + g : '0'} ⭐ <b class="${net > 0 ? 'cw' : net < 0 ? 'cl' : ''}">(${net > 0 ? '+' : ''}${net})</b>`
  );
  if (m >= 8) {
    confetti();
    toast(`🤑 JACKPOT ! +${g} ⭐`);
  } else if (net > 0) {
    toast(`🎉 Gagné ! +${g} ⭐`);
    if (m >= 3) confetti();
  } else if (g > 0) toast(`Tu récupères ${g} ⭐`);
  else {
    toast('Perdu… 😬');
    if (b >= 20)
      setTimeout(() => toast('Peut-être que si tu fais les yeux doux à Valentin, il trouvera un moyen de te rendre ton argent 🥺'), 1300);
  }
  setTimeout(casinoView, m >= 10 ? 1400 : 900);
}
function cSpin() {
  const b = cTake();
  if (!b) return;
  const n = RL.length,
    a = 360 / n,
    k = Math.floor(Math.random() * n),
    w = $('#cwh'),
    pick = cCol;
  $('#cgo').disabled = true;
  const target = 360 - (k * a + a / 2),
    cur = ((cRot % 360) + 360) % 360;
  cRot += 360 * 6 + ((target - cur + 360) % 360);
  const rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  w.style.transition = rm ? 'none' : 'transform 5s cubic-bezier(.1,.7,.12,1)';
  w.style.transform = `rotate(${cRot}deg)`;
  const bl = $('.rball');
  if (bl && !rm)
    bl.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-1440deg)' }], { duration: 4200, easing: 'cubic-bezier(.2,.6,.3,1)' });
  G = { casino: RL[k] };
  setTimeout(
    () => {
      const v = RL[k],
        c = rCol(v),
        m = c == pick ? RPAY[c] : 0;
      w.querySelectorAll('span')[k].classList.add('hit');
      toast(`La bille tombe sur le ${v} ${c == 'rouge' ? '🔴' : c == 'noir' ? '⚫' : '🟢'}`);
      setTimeout(() => cWin(b, m, `🎡 ${v} ${c} (misé ${pick})`), 700);
    },
    rm ? 200 : 5100
  );
}
function cPull() {
  const b = cTake();
  if (!b) return;
  $('#cgo').disabled = true;
  cLastW = null;
  document.querySelectorAll('.reel').forEach(e => e.classList.remove('win'));
  const R = cDraw(),
    rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  G = { casino: R };
  const H = $('.reel').getBoundingClientRect().height;
  let done = 0;
  R.forEach((r, i) => {
    const st = $('#st' + i),
      N = 18 + i * 6,
      seq = [];
    for (let j = 0; j < N; j++) seq.push(Math.floor(Math.random() * 6));
    seq.push(r);
    st.innerHTML = seq.map(k => cSym(k)).join('');
    st.style.transform = 'translateY(0)';
    const a = st.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-N * H}px)` }], {
      duration: rm ? 50 : 1100 + i * 450,
      easing: 'cubic-bezier(.2,.6,.25,1.06)',
      fill: 'forwards'
    });
    a.onfinish = () => {
      st.parentNode.classList.add('stop');
      setTimeout(() => st.parentNode.classList.remove('stop'), 250);
      if (++done < 3) return;
      const c = {};
      R.forEach(x => (c[x] = (c[x] || 0) + 1));
      const tri = Object.keys(c).find(x => c[x] == 3),
        pair = Object.keys(c).find(x => c[x] == 2);
      const m = tri != null ? SLOT[tri][1] : 0;
      cLastR = R;
      cLastW = R.map(() => m > 0);
      if (m) document.querySelectorAll('.reel').forEach(e => e.classList.add('win'));
      cWin(b, m, `🎰 ${tri != null ? '3 têtes ×' + String(SLOT[tri][1]).replace('.', ',') : 'rien'}`);
    };
  });
}
