/* ---------- ❄️ Tempête de neige (vendredi 11) : « Déneige la voiture de Pépin » ----------
   Un mini-jeu en plein écran (rien ne bouge derrière). Pépin est coincé dans sa voiture ensevelie.
   4 outils : 🧹 balai (neige du toit, du capot, du coffre), ⛏️ pelle (congères autour des roues),
   🪟 grattoir (givre des vitres), 🔥 dégivrant (rester appuyé sur la serrure gelée). Le mauvais outil fait réagir Pépin.
   La neige retombe doucement si on traîne. Sous la neige : les clés (obligatoires), le chat de Pépin et un mot de Valentin
   (bonus). À la fin, Pépin démarre… et cale. Récompense : 40 ⭐ + 10 ⭐ par surprise. Fait : S.evNg = jour.
   Le décor est dessiné dans un repère virtuel de 900 × 760 (NGW × NGH) mis à l'échelle de l'écran ; la voiture est dessinée
   dans son propre repère (décalé de NGO). */
const NGW = 900,
  NGH = 760,
  NGO = [-55, 130],
  NGQ = 1.5; // finesse des canvas
const NG = { on: 0 };
// zones de la voiture (repère de la voiture)
const ngZones = () => {
  const P = d => new Path2D(d);
  return {
    toit: P('M300 208 Q296 172 328 150 Q356 120 408 116 Q440 94 482 104 Q522 90 562 106 Q604 106 628 128 Q662 152 662 208 Z'),
    capot: P('M688 306 Q698 272 734 266 Q762 246 796 258 Q842 254 862 290 Q880 314 874 348 L700 320 Z'),
    coffre: P('M136 352 Q124 316 150 296 Q170 272 210 278 Q242 264 270 282 Q298 288 302 304 L150 348 Z'),
    roues: P(
      'M160 570 Q152 520 186 494 Q200 448 254 446 Q302 428 342 450 Q394 452 414 500 Q442 532 434 570 Z M566 570 Q558 516 590 492 Q608 450 660 446 Q706 430 744 454 Q794 460 812 502 Q840 532 832 570 Z'
    ),
    vitreA: P('M340 215 L465 215 L465 292 L312 292 Z'),
    vitreB: P('M480 215 L605 215 Q622 216 632 230 L675 292 L480 292 Z')
  };
};
const NGCARR =
  'M140 440 L150 340 Q160 310 200 305 L290 300 L330 210 Q340 195 360 195 L610 195 Q635 195 650 212 L700 300 L820 312 Q860 318 865 350 L870 440 Q870 455 855 455 L150 455 Q138 455 140 440 Z';
const NGLOCK = [560, 322];
const NGSURP = {
  cles: { x: 470, y: 182, ic: '🔑', z: 'toit' },
  chat: { x: 792, y: 292, ic: '🐈', z: 'capot' },
  mot: { x: 214, y: 506, ic: '💌', z: 'roues' }
};
const NGOUT = {
  balai: ['toit', 'capot', 'coffre'],
  pelle: ['roues'],
  grattoir: ['vitreA', 'vitreB']
};
function evNeigeJeu() {
  if (NG.on || document.getElementById('evng')) return;
  closePop();
  NG.on = 1;
  NG.outil = 'balai';
  NG.Z = ngZones();
  NG.hit = document.createElement('canvas').getContext('2d'); // tests « ce point est-il dans la zone ? » (repère de la voiture)
  NG.ech = null;
  NG.vu = 0;
  NG.der = null;
  NG.fait = { cles: 0, chat: 0, mot: 0 };
  NG.serrure = 0;
  NG.cov = {};
  NG.fin = 0;
  NG.msgT = 0;
  const o = document.createElement('div');
  o.id = 'evng';
  o.innerHTML = `<div class="evng-hud"><div class="evng-tt"><b>❄️ Déneige la voiture de Pépin</b><button class="evng-x">Plus tard</button></div><div class="evng-ch"></div></div>
  <div class="evng-zone"><div class="evng-w"><canvas class="evng-bg"></canvas><div class="evng-int"><span class="evng-pep">${CINE.elf()}</span></div><canvas class="evng-car"></canvas><canvas class="evng-sn"></canvas><canvas class="evng-gv"></canvas><div class="evng-lock"><i></i><b></b></div>${Object.entries(
    NGSURP
  )
    .map(([k, s]) => `<button class="evng-s" data-s="${k}" style="left:${s.x + NGO[0]}px;top:${s.y + NGO[1]}px" hidden>${s.ic}</button>`)
    .join('')}<div class="evng-phare"></div><div class="evng-fx"></div><div class="evng-cur" hidden></div><div class="evng-bul" hidden></div><div class="evng-fum"></div><div class="evng-boum" hidden></div></div></div>
  <div class="evng-tools">${[
    ['balai', '🧹', 'Balai'],
    ['pelle', '⛏️', 'Pelle'],
    ['grattoir', '🪟', 'Grattoir'],
    ['degivrant', '🔥', 'Dégivrant']
  ]
    .map(([k, ic, n]) => `<button data-o="${k}" class="${k == 'balai' ? 'on' : ''}"><i>${ic}</i>${n}</button>`)
    .join('')}</div>
  <div class="evng-flk loin">${Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 29) % 100}%;animation-duration:${8 + ((i * 7) % 6)}s;animation-delay:${-((i * 13) % 11)}s"></i>`).join('')}</div><div class="evng-flk pres">${Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 41) % 100}%;animation-duration:${3.5 + ((i * 5) % 4)}s;animation-delay:${-((i * 7) % 5)}s"></i>`).join('')}</div>`;
  document.body.appendChild(o);
  document.body.classList.add('evjeu');
  const w = o.querySelector('.evng-w');
  ['bg', 'car', 'sn', 'gv'].forEach(k => {
    const c = o.querySelector('.evng-' + k);
    c.width = NGW * NGQ;
    c.height = NGH * NGQ;
    NG[k] = c.getContext('2d');
    NG[k].setTransform(NGQ, 0, 0, NGQ, 0, 0);
  });
  ngFond(NG.bg);
  ngVoiture(NG.car);
  ngNeige(NG.sn);
  ngGivre(NG.gv);
  const L = o.querySelector('.evng-lock');
  L.style.left = NGLOCK[0] + NGO[0] + 'px';
  L.style.top = NGLOCK[1] + NGO[1] + 'px';
  ngTaille();
  addEventListener('resize', ngTaille);
  // outils
  o.querySelector('.evng-tools').onclick = e => {
    const b = e.target.closest('[data-o]');
    if (!b) return;
    NG.outil = b.dataset.o;
    o.querySelectorAll('.evng-tools button').forEach(x => x.classList.toggle('on', x == b));
    try {
      SFX('tap');
    } catch (_) {}
  };
  o.querySelector('.evng-x').onclick = () => ngFerme();
  // surprises
  o.querySelectorAll('.evng-s').forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        ngSurprise(b.dataset.s, b);
      })
  );
  // gestes sur la scène
  let bas = 0;
  const cur = o.querySelector('.evng-cur'),
    place = e => {
      const r = w.getBoundingClientRect();
      cur.style.transform = `translate(${(e.clientX - r.left) / NG.k}px,${(e.clientY - r.top) / NG.k}px)`;
      cur.textContent = { balai: '🧹', pelle: '⛏️', grattoir: '🪟', degivrant: '🔥' }[NG.outil];
      cur.hidden = false;
    };
  w.addEventListener('pointerdown', e => {
    if (e.target.closest('.evng-s')) return;
    bas = 1;
    w.setPointerCapture(e.pointerId);
    place(e);
    cur.classList.add('actif');
    ngGeste(e, 1);
  });
  w.addEventListener('pointermove', e => {
    if (e.pointerType == 'mouse' || bas) place(e);
    if (bas) ngGeste(e, 0);
  });
  const leve = e => {
    bas = 0;
    NG.der = null;
    cur.classList.remove('actif');
    if (e.pointerType != 'mouse') cur.hidden = true;
    ngMesure();
  };
  w.addEventListener('pointerup', leve);
  w.addEventListener('pointercancel', leve);
  // la neige retombe doucement si on traîne
  NG.chute = setInterval(ngRetombe, 4000);
  NG.mes = setInterval(() => NG.on && ngMesure(), 600);
  ngMesure();
  ngBulle('(une voix étouffée sort de la voiture) …Célestine ? C’est toi ? Ça fait 3 heures que je suis coincé là-dedans ! Sors-moi de là !', 5200);
  slog('❄️', 'Tempête de neige : commence à déneiger la voiture de Pépin');
}
function ngTaille() {
  const o = document.getElementById('evng');
  if (!o) return;
  const z = o.querySelector('.evng-zone'),
    w = o.querySelector('.evng-w'),
    r = z.getBoundingClientRect(),
    k = Math.min(r.width / 800, r.height / NGH); // on peut rogner un peu le décor sur les côtés (la voiture reste entière)
  NG.k = k;
  w.style.transform = `translate(${(r.width - NGW * k) / 2}px,${(r.height - NGH * k) / 2}px) scale(${k})`;
}
function ngFerme(fini) {
  const o = document.getElementById('evng');
  clearInterval(NG.chute);
  clearInterval(NG.mes);
  removeEventListener('resize', ngTaille);
  NG.on = 0;
  document.body.classList.remove('evjeu');
  if (o) o.remove();
  if (!fini) toast('❄️ Pépin t’attend dans sa voiture… (bouton « ❄️ La voiture de Pépin »)');
  try {
    render();
  } catch (_) {}
}
// le décor : nuit, immeubles, réverbère, sol enneigé
function ngFond(g) {
  const ciel = g.createLinearGradient(0, 0, 0, NGH);
  ciel.addColorStop(0, '#0c1d3a');
  ciel.addColorStop(0.6, '#24406b');
  ciel.addColorStop(1, '#3b5c88');
  g.fillStyle = ciel;
  g.fillRect(0, 0, NGW, NGH);
  // étoiles et lune
  for (let i = 0; i < 70; i++) {
    g.fillStyle = `rgba(255,255,255,${0.3 + Math.random() * 0.6})`;
    g.fillRect(Math.random() * NGW, Math.random() * 230, 1.6, 1.6);
  }
  const lu = g.createRadialGradient(140, 90, 10, 140, 90, 120);
  lu.addColorStop(0, 'rgba(255,250,220,.35)');
  lu.addColorStop(1, 'rgba(255,250,220,0)');
  g.fillStyle = lu;
  g.beginPath();
  g.arc(140, 90, 120, 0, 7);
  g.fill();
  g.fillStyle = '#fbf6dc';
  g.beginPath();
  g.arc(140, 90, 34, 0, 7);
  g.fill();
  g.fillStyle = 'rgba(200,190,150,.35)';
  [
    [130, 80, 7],
    [152, 100, 5],
    [146, 76, 4]
  ].forEach(([x, y, r]) => {
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  });
  // immeubles au loin
  g.fillStyle = '#16294a';
  [
    [0, 230, 130],
    [120, 180, 110],
    [230, 250, 150],
    [380, 200, 120],
    [500, 240, 140],
    [640, 170, 120],
    [760, 220, 140]
  ].forEach(([x, y, l]) => {
    g.fillRect(x, y, l, 420);
    g.fillStyle = '#f6d47a';
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) if ((x + i * 7 + j * 3) % 5 < 2) g.fillRect(x + 14 + j * (l / 3.2), y + 20 + i * 40, 12, 16);
    g.fillStyle = '#16294a';
  });
  // réverbère
  g.fillStyle = '#20262f';
  g.fillRect(820, 190, 9, 440);
  g.fillRect(790, 186, 50, 8);
  const h = g.createRadialGradient(795, 200, 4, 795, 200, 190);
  h.addColorStop(0, 'rgba(255,230,160,.55)');
  h.addColorStop(1, 'rgba(255,230,160,0)');
  g.fillStyle = h;
  g.beginPath();
  g.arc(795, 200, 190, 0, 7);
  g.fill();
  g.fillStyle = '#ffe9a6';
  g.beginPath();
  g.arc(795, 200, 9, 0, 7);
  g.fill();
  // cône de lumière du réverbère et un peu de neige sur sa tête
  const co = g.createLinearGradient(0, 200, 0, 640);
  co.addColorStop(0, 'rgba(255,230,160,.22)');
  co.addColorStop(1, 'rgba(255,230,160,0)');
  g.fillStyle = co;
  g.beginPath();
  g.moveTo(785, 205);
  g.lineTo(805, 205);
  g.lineTo(900, 640);
  g.lineTo(640, 640);
  g.fill();
  g.fillStyle = '#fff';
  g.beginPath();
  g.ellipse(815, 184, 32, 7, 0, Math.PI, 0);
  g.fill();
  // sol de neige
  const sol = g.createLinearGradient(0, 600, 0, NGH);
  sol.addColorStop(0, '#eef6fc');
  sol.addColorStop(1, '#c9dcec');
  g.fillStyle = sol;
  g.beginPath();
  g.moveTo(0, 610);
  g.quadraticCurveTo(450, 585, NGW, 612);
  g.lineTo(NGW, NGH);
  g.lineTo(0, NGH);
  g.fill();
  g.fillStyle = 'rgba(120,150,190,.25)';
  g.beginPath();
  g.ellipse(450, 600, 420, 20, 0, 0, 7);
  g.fill();
  // l'intérieur de la voiture (vu à travers les vitres une fois grattées)
  g.save();
  g.translate(...NGO);
  const it = g.createLinearGradient(0, 215, 0, 292);
  it.addColorStop(0, '#24323f');
  it.addColorStop(1, '#3a4a56');
  g.fillStyle = it;
  g.fill(new Path2D('M312 212 L470 212 L470 295 L312 295 Z M476 212 L610 212 L680 295 L476 295 Z'));
  g.restore();
}
// la petite voiture bleue de Pépin, vitres découpées
function ngVoiture(g) {
  g.save();
  g.translate(...NGO);
  const corps = new Path2D(NGCARR),
    c = g.createLinearGradient(0, 195, 0, 455);
  c.addColorStop(0, '#5aa9d6');
  c.addColorStop(0.45, '#3584b6');
  c.addColorStop(1, '#215a80');
  g.fillStyle = c;
  g.fill(corps);
  g.lineWidth = 3;
  g.strokeStyle = '#173e5a';
  g.stroke(corps);
  // vitres découpées (on voit l'intérieur derrière)
  g.globalCompositeOperation = 'destination-out';
  g.fill(new Path2D('M340 215 L465 215 L465 292 L312 292 Z M480 215 L605 215 Q622 216 632 230 L675 292 L480 292 Z'));
  g.globalCompositeOperation = 'source-over';
  g.strokeStyle = '#cfd8df';
  g.lineWidth = 4;
  g.stroke(new Path2D('M340 215 L465 215 L465 292 L312 292 Z M480 215 L605 215 Q622 216 632 230 L675 292 L480 292 Z'));
  // reflets de la carrosserie
  g.save();
  g.clip(corps);
  const re = g.createLinearGradient(0, 300, 0, 340);
  re.addColorStop(0, 'rgba(255,255,255,0)');
  re.addColorStop(0.5, 'rgba(255,255,255,.35)');
  re.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = re;
  g.fillRect(140, 300, 740, 40);
  g.fillStyle = 'rgba(255,255,255,.18)';
  g.beginPath();
  g.moveTo(360, 198);
  g.lineTo(610, 198);
  g.lineTo(600, 206);
  g.lineTo(360, 206);
  g.fill();
  g.restore();
  // portières, poignée, bas de caisse
  g.strokeStyle = '#1d4d6e';
  g.lineWidth = 2.5;
  g.stroke(new Path2D('M472 205 L472 440 M310 300 L300 440 M690 300 L700 440'));
  g.fillStyle = '#1d4d6e';
  g.fillRect(150, 418, 715, 22);
  g.fillStyle = '#d8dde2';
  g.fillRect(138, 400, 30, 14);
  g.fillRect(845, 395, 32, 16);
  g.fillStyle = '#cfd6dc';
  g.fillRect(NGLOCK[0] - 20, NGLOCK[1] - 5, 40, 10);
  // phares
  g.fillStyle = '#ffe9a6';
  g.beginPath();
  g.ellipse(855, 350, 9, 14, 0, 0, 7);
  g.fill();
  g.fillStyle = '#e8344a';
  g.fillRect(146, 345, 10, 24);
  // autocollant
  g.fillStyle = '#ffd23f';
  g.fillRect(170, 360, 92, 22);
  g.fillStyle = '#4a3200';
  g.font = 'bold 9px system-ui';
  g.fillText('Je freine pour', 176, 369);
  g.fillText('les pigeons 🐦', 176, 379);
  // antenne
  g.strokeStyle = '#2a2a2a';
  g.lineWidth = 2;
  g.beginPath();
  g.moveTo(600, 197);
  g.lineTo(640, 120);
  g.stroke();
  // pot d'échappement
  g.fillStyle = '#555';
  g.fillRect(118, 440, 30, 9);
  // roues
  [300, 700].forEach(x => {
    g.fillStyle = '#16283a';
    g.beginPath();
    g.arc(x, 455, 70, Math.PI, 0);
    g.fill();
    g.fillStyle = '#222';
    g.beginPath();
    g.arc(x, 458, 58, 0, 7);
    g.fill();
    const ja = g.createRadialGradient(x - 6, 452, 2, x, 458, 28);
    ja.addColorStop(0, '#f4f7f9');
    ja.addColorStop(1, '#9aa5ae');
    g.fillStyle = ja;
    g.beginPath();
    g.arc(x, 458, 28, 0, 7);
    g.fill();
    g.strokeStyle = '#7c8790';
    g.lineWidth = 3;
    for (let a = 0; a < 5; a++) {
      g.beginPath();
      g.moveTo(x, 458);
      g.lineTo(x + Math.cos(a * 1.257) * 24, 458 + Math.sin(a * 1.257) * 24);
      g.stroke();
    }
    g.fillStyle = '#9aa3ab';
    g.beginPath();
    g.arc(x, 458, 9, 0, 7);
    g.fill();
  });
  // les surprises, cachées sous la neige
  g.font = '34px system-ui';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  Object.values(NGSURP).forEach(s => g.fillText(s.ic, s.x, s.y));
  g.restore();
}
// la neige : gros tas doux, ombrés, avec des paillettes
function ngNeige(g) {
  g.save();
  g.translate(...NGO);
  const Z = NG.Z;
  // chaque tas : blanc, ombré en bas (bleuté), éclairé en haut, avec une ombre douce
  ['toit', 'capot', 'coffre', 'roues'].forEach(k => {
    g.save();
    g.shadowColor = 'rgba(20,40,80,.35)';
    g.shadowBlur = 14;
    g.shadowOffsetY = 6;
    g.fillStyle = '#f7fbff';
    g.fill(Z[k]);
    g.restore();
    g.save();
    g.clip(Z[k]);
    const d = g.createLinearGradient(0, 90, 0, 575);
    d.addColorStop(0, 'rgba(255,255,255,1)');
    d.addColorStop(0.55, 'rgba(236,245,252,.6)');
    d.addColorStop(1, 'rgba(170,200,228,.75)');
    g.fillStyle = d;
    g.fillRect(100, 80, 800, 520);
    // petites bosses de lumière
    for (let i = 0; i < 60; i++) {
      const x = 130 + Math.random() * 720,
        y = 100 + Math.random() * 460,
        r = 10 + Math.random() * 22,
        b = g.createRadialGradient(x, y - r * 0.4, 1, x, y, r);
      b.addColorStop(0, 'rgba(255,255,255,.9)');
      b.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = b;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
    }
    g.restore();
  });
  for (let i = 0; i < 1400; i++) {
    const x = 120 + Math.random() * 780,
      y = 90 + Math.random() * 480;
    if (['toit', 'capot', 'coffre', 'roues'].some(k => NG.hit.isPointInPath(Z[k], x, y))) {
      g.fillStyle = Math.random() < 0.5 ? 'rgba(160,190,225,.35)' : 'rgba(255,255,255,.95)';
      g.fillRect(x, y, 1.6, 1.6);
    }
  }
  g.restore();
}
// le givre sur les vitres : fougères de glace
function ngGivre(g) {
  g.save();
  g.translate(...NGO);
  const v = new Path2D();
  v.addPath(NG.Z.vitreA);
  v.addPath(NG.Z.vitreB);
  g.clip(v);
  g.fillStyle = 'rgba(228,241,250,.93)';
  g.fillRect(300, 205, 390, 95);
  g.lineCap = 'round';
  const br = (x, y, a, l, n) => {
    if (n <= 0) return;
    const x2 = x + Math.cos(a) * l,
      y2 = y + Math.sin(a) * l;
    g.strokeStyle = `rgba(255,255,255,${0.4 + n * 0.12})`;
    g.lineWidth = n * 0.45;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x2, y2);
    g.stroke();
    br(x2, y2, a + 0.5, l * 0.6, n - 1);
    br(x2, y2, a - 0.5, l * 0.6, n - 1);
  };
  for (let i = 0; i < 40; i++) br(310 + Math.random() * 370, i % 2 ? 292 : 215, i % 2 ? -1.57 + (Math.random() - 0.5) : 1.57 + (Math.random() - 0.5), 18 + Math.random() * 16, 4);
  g.restore();
}
// à quelle zone appartient un point (repère de la voiture)
const ngZoneDe = (x, y) => ['vitreA', 'vitreB', 'toit', 'capot', 'coffre', 'roues'].find(k => NG.hit.isPointInPath(NG.Z[k], x, y));
function ngGeste(e, debut) {
  if (NG.fin) return;
  const w = document.querySelector('#evng .evng-w').getBoundingClientRect(),
    vx = (e.clientX - w.left) / NG.k,
    vy = (e.clientY - w.top) / NG.k,
    x = vx - NGO[0],
    y = vy - NGO[1],
    z = ngZoneDe(x, y),
    o = NG.outil;
  if (o == 'degivrant') {
    if (Math.hypot(x - NGLOCK[0], y - NGLOCK[1]) < 48) ngDegivre();
    else if (debut) ngDit('Le dégivrant, c’est pour la serrure gelée de la portière !');
    return;
  }
  if (!z) return;
  if (!NGOUT[o].includes(z)) {
    if (!debut) return;
    if (o == 'pelle' && z != 'roues')
      ngBulle(z.startsWith('vitre') ? 'PAS LA PELLE SUR MES VITRES !!! 😱' : 'PAS LA PELLE SUR MA CARROSSERIE ! Prends le balai, voyons !', 2600);
    else if (o == 'balai' && z.startsWith('vitre')) ngDit('Le balai fait juste des traces sur le givre… prends le grattoir 🪟');
    else if (o == 'balai' && z == 'roues') ngDit('Les congères sont trop tassées pour le balai : il faut la pelle ⛏️');
    else if (o == 'grattoir') ngDit('Gratter toute cette neige avec un grattoir ? On y sera encore à Noël… prends le balai 🧹');
    return;
  }
  const g = o == 'grattoir' ? NG.gv : NG.sn,
    r = o == 'pelle' ? 50 : o == 'balai' ? 36 : 22,
    p = NG.der || [x, y];
  g.save();
  g.translate(...NGO);
  g.clip(NG.Z[z]);
  g.globalCompositeOperation = 'destination-out';
  // on efface le long du geste (pas seulement un point)
  const n = Math.max(1, Math.ceil(Math.hypot(x - p[0], y - p[1]) / (r * 0.4)));
  for (let i = 1; i <= n; i++) {
    const cx = p[0] + ((x - p[0]) * i) / n,
      cy = p[1] + ((y - p[1]) * i) / n,
      d = g.createRadialGradient(cx, cy, r * 0.35, cx, cy, r);
    d.addColorStop(0, 'rgba(0,0,0,' + (o == 'grattoir' ? 0.9 : 0.75) + ')');
    d.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = d;
    g.beginPath();
    if (o == 'pelle') for (let a = 0; a < 6.3; a += 0.6) g.lineTo(cx + Math.cos(a) * r * (0.8 + Math.random() * 0.3), cy + Math.sin(a) * r * (0.8 + Math.random() * 0.3));
    else g.arc(cx, cy, r, 0, 7);
    g.fill();
  }
  g.restore();
  NG.der = [x, y];
  // petits éclats de neige
  if (Math.random() < 0.6) ngEclat(vx, vy, o);
  if (!NG.son || Date.now() - NG.son > 260) {
    NG.son = Date.now();
    try {
      SFX('tap');
    } catch (_) {}
  }
}
function ngEclat(x, y, o) {
  const fx = document.querySelector('#evng .evng-fx');
  if (!fx || fx.childElementCount > 60) return;
  const n = o == 'pelle' ? 4 : 3;
  for (let i = 0; i < n; i++) {
    const f = document.createElement('i'),
      t = o == 'pelle' ? 16 + Math.random() * 14 : o == 'grattoir' ? 4 + Math.random() * 4 : 6 + Math.random() * 9;
    f.className = 'evng-ec ' + o;
    f.style.left = x + 'px';
    f.style.top = y + 'px';
    f.style.width = f.style.height = t + 'px';
    f.style.setProperty('--dx', (Math.random() - 0.5) * (o == 'pelle' ? 260 : 150) + 'px');
    f.style.setProperty('--dy', -40 - Math.random() * (o == 'pelle' ? 160 : 90) + 'px');
    f.style.setProperty('--r', (Math.random() - 0.5) * 540 + 'deg');
    fx.appendChild(f);
    setTimeout(() => f.remove(), 800);
  }
}
// une zone finie : petite gerbe d'étoiles et la pastille qui saute
function ngBravo(k) {
  const fx = document.querySelector('#evng .evng-fx'),
    c = { toit: [480, 160], capot: [780, 290], coffre: [215, 310], roues: [500, 510], vitres: [490, 255] }[k];
  if (!fx || !c) return;
  for (let i = 0; i < 12; i++) {
    const f = document.createElement('i'),
      a = (i / 12) * Math.PI * 2;
    f.className = 'evng-st';
    f.textContent = i % 2 ? '✦' : '✧';
    f.style.left = c[0] + NGO[0] + 'px';
    f.style.top = c[1] + NGO[1] + 'px';
    f.style.setProperty('--dx', Math.cos(a) * 110 + 'px');
    f.style.setProperty('--dy', Math.sin(a) * 80 + 'px');
    fx.appendChild(f);
    setTimeout(() => f.remove(), 1000);
  }
  try {
    SFX('perfect');
  } catch (_) {}
}
// rester appuyé sur la serrure avec le dégivrant
function ngDegivre() {
  if (NG.serrure >= 1) return;
  NG.serrure = Math.min(1, NG.serrure + 0.045);
  const L = document.querySelector('.evng-lock');
  if (L) {
    L.querySelector('i').style.opacity = 1 - NG.serrure;
    L.querySelector('b').style.setProperty('--p', NG.serrure * 360 + 'deg');
    L.classList.add('chauffe');
    clearTimeout(NG.chT);
    NG.chT = setTimeout(() => L.classList.remove('chauffe'), 250);
  }
  if (NG.serrure >= 1) {
    ngDit('🔓 La serrure est dégelée !');
    try {
      SFX('perfect');
    } catch (_) {}
    ngMesure();
  }
}
// la neige retombe doucement sur le toit, le capot et le coffre (et un peu de givre revient)
function ngRetombe() {
  if (!NG.on || NG.fin || document.hidden) return;
  const g = NG.sn;
  ['toit', 'capot', 'coffre'].forEach(k => {
    g.save();
    g.translate(...NGO);
    g.clip(NG.Z[k]);
    g.fillStyle = 'rgba(255,255,255,.85)';
    for (let i = 0; i < 14; i++) {
      g.beginPath();
      g.arc(140 + Math.random() * 740, 100 + Math.random() * 260, 3 + Math.random() * 5, 0, 7);
      g.fill();
    }
    g.restore();
  });
}
// part de neige restante par zone (échantillons dans chaque zone), et surprises découvertes
function ngMesure() {
  if (!NG.on) return;
  const W = NGW * NGQ,
    ds = NG.sn.getImageData(0, 0, W, NGH * NGQ).data,
    dg = NG.gv.getImageData(0, 0, W, NGH * NGQ).data,
    a = (d, x, y) => d[(Math.round((y + NGO[1]) * NGQ) * W + Math.round((x + NGO[0]) * NGQ)) * 4 + 3] / 255;
  if (!NG.ech) {
    NG.ech = {};
    ['toit', 'capot', 'coffre', 'roues', 'vitreA', 'vitreB'].forEach(k => {
      NG.ech[k] = [];
      for (let x = 120; x < 890; x += 9) for (let y = 90; y < 575; y += 9) if (NG.hit.isPointInPath(NG.Z[k], x, y)) NG.ech[k].push([x, y]);
    });
  }
  const part = (k, d) => NG.ech[k].reduce((s, [x, y]) => s + (a(d, x, y) > 0.35), 0) / NG.ech[k].length;
  NG.cov = {
    toit: part('toit', ds),
    capot: part('capot', ds),
    coffre: part('coffre', ds),
    roues: part('roues', ds),
    vitres: (part('vitreA', dg) + part('vitreB', dg)) / 2
  };
  // surprises : visibles quand la neige autour est partie
  Object.entries(NGSURP).forEach(([k, s]) => {
    const b = document.querySelector(`.evng-s[data-s="${k}"]`);
    if (!b || NG.fait[k]) return;
    let n = 0,
      t = 0;
    for (let dx = -18; dx <= 18; dx += 6)
      for (let dy = -18; dy <= 18; dy += 6) {
        t++;
        n += a(ds, s.x + dx, s.y + dy) > 0.35;
      }
    b.hidden = n / t > 0.35;
  });
  // Pépin apparaît quand sa vitre est grattée
  const vb = part('vitreB', dg);
  if (vb < 0.45 && !NG.vu) {
    NG.vu = 1;
    document.querySelector('.evng-pep').classList.add('vu');
    ngBulle('Ah ! ENFIN ! Je commençais à avoir faim. J’ai mangé le sapin désodorisant. 🌲', 3800);
  }
  ngHud();
}
const NGCH = [
  ['toit', '🏠', 'Toit', 0.1],
  ['capot', '🚗', 'Capot', 0.1],
  ['coffre', '🧳', 'Coffre', 0.1],
  ['roues', '🛞', 'Roues', 0.12],
  ['vitres', '🪟', 'Vitres', 0.12]
];
function ngHud() {
  const h = document.querySelector('.evng-ch');
  if (!h) return;
  const ok = k => (NG.cov[k] ?? 1) <= NGCH.find(c => c[0] == k)[3];
  NG.okAv = NG.okAv || {};
  const neuf = NGCH.filter(([k]) => ok(k) && !NG.okAv[k]).map(([k]) => k);
  neuf.forEach(k => ((NG.okAv[k] = 1), ngBravo(k)));
  h.innerHTML =
    NGCH.map(([k, ic, n]) => `<span class="${ok(k) ? 'ok' : ''}${neuf.includes(k) ? ' pop' : ''}">${ic} ${n} <b>${ok(k) ? '✓' : Math.round(100 - (NG.cov[k] ?? 1) * 100) + ' %'}</b></span>`).join('') +
    `<span class="${NG.serrure >= 1 ? 'ok' : ''}">🔒 Serrure <b>${NG.serrure >= 1 ? '✓' : Math.round(NG.serrure * 100) + ' %'}</b></span><span class="${NG.fait.cles ? 'ok' : ''}">🔑 Clés <b>${NG.fait.cles ? '✓' : '?'}</b></span>`;
  if (!NG.fin && NGCH.every(c => ok(c[0])) && NG.serrure >= 1 && NG.fait.cles) ngFinale();
}
function ngSurprise(k, b) {
  NG.fait[k] = 1;
  b.classList.add('pris');
  setTimeout(() => b.remove(), 500);
  try {
    SFX('perfect');
  } catch (_) {}
  if (k == 'cles') ngBulle('Mes clés !!! Je les cherchais depuis mardi. 🔑', 3000);
  if (k == 'chat') ngBulle('Miaou ! (le chat de Pépin dormait sur le capot encore tiède)', 3200);
  if (k == 'mot') {
    const o = document.getElementById('evng'),
      m = document.createElement('div');
    m.className = 'evng-mot';
    m.innerHTML = `<p>Si tu lis ça, c’est que tu as plus de courage que Pépin.<br>Je t’aime ❤️<br><i>— V.</i></p><button>Garder le mot 💌</button>`;
    m.querySelector('button').onclick = () => m.remove();
    o.appendChild(m);
  }
  ngMesure();
}
function ngDit(t) {
  if (Date.now() - NG.msgT < 2200) return;
  NG.msgT = Date.now();
  toast(t);
}
function ngBulle(t, ms) {
  const b = document.querySelector('.evng-bul');
  if (!b) return;
  b.textContent = t;
  b.hidden = false;
  clearTimeout(NG.bT);
  NG.bT = setTimeout(() => (b.hidden = true), ms || 3000);
}
// tout est dégagé : Pépin démarre… et cale
function ngFinale() {
  NG.fin = 1;
  const o = document.getElementById('evng'),
    w = o.querySelector('.evng-w');
  document.querySelector('.evng-pep').classList.add('vu');
  const boum = (t, c) => {
    const b = o.querySelector('.evng-boum');
    b.textContent = t;
    b.className = 'evng-boum ' + c;
    b.hidden = false;
    clearTimeout(NG.boumT);
    NG.boumT = setTimeout(() => (b.hidden = true), 1300);
  };
  const seq = [
    [0, () => ngBulle('MERCI Célestine ! Tu es la meilleure détective de Lyon. En voiture !', 2600)],
    [2400, () => w.classList.add('phares')],
    [2900, () => (w.classList.add('vroum'), boum('VROUM !', 'v'), ngFumee())],
    [4100, () => boum('VROOOUUUM !!', 'v2')],
    [5300, () => (w.classList.remove('vroum'), w.classList.remove('phares'), w.classList.add('cale'), boum('POF', 'p'))],
    [6600, () => ngBulle('…Il a calé. Bon. J’irai au commissariat à pied. 🚶', 2600)],
    [9300, ngGagne]
  ];
  seq.forEach(([t, f]) => setTimeout(() => NG.on && f(), t));
}
function ngFumee() {
  const f = document.querySelector('.evng-fum');
  if (!f) return;
  f.style.left = 118 + NGO[0] + 'px';
  f.style.top = 440 + NGO[1] + 'px';
  f.innerHTML = Array.from({ length: 8 }, (_, i) => `<i style="animation-delay:${i * 0.25}s"></i>`).join('');
}
function ngGagne() {
  S.evNg = evJour();
  save();
  const bonus = (NG.fait.chat ? 10 : 0) + (NG.fait.mot ? 10 : 0),
    g = 40 + bonus;
  ngFerme(1);
  popup(
    evCarte(
      'neige',
      '🚗',
      'Voiture déneigée !',
      `<p>Pépin est libre (même si sa voiture a calé). ${bonus ? 'Et tu as trouvé :' : ''}</p>${bonus ? `<p class="evp-fin">${NG.fait.chat ? '<span>🐈 le chat de Pépin</span>' : ''}${NG.fait.mot ? '<span>💌 le mot de Valentin</span>' : ''}</p>` : ''}<div class="evgain">+${g} ⭐</div>`,
      '<button onclick="closePop()">Merci la neige ❄️</button>',
      'Tempête de neige'
    )
  );
  award(g, 'voiture de Pépin déneigée 🚗');
  confetti();
  try {
    SFX('win');
  } catch (_) {}
  slog('🚗', `Tempête de neige : voiture de Pépin déneigée (+${g} ⭐, chat ${NG.fait.chat ? 'oui' : 'non'}, mot ${NG.fait.mot ? 'oui' : 'non'})`);
}
// petit bouton pour (re)lancer le jeu tant qu'il n'est pas fini
const evNeigeAFaire = () => evt('neige') && S.evNg != evJour();
