/* ---------- ⚡ Panne de courant (mardi 22, 21 h → minuit) : escape game dans le bureau de Pépin ----------
   Plein écran, tout est noir ; la lampe torche suit le doigt / la souris et ses piles s'usent (rayon qui rétrécit).
   Énigmes enchaînées : le cadenas du tableau électrique (code à 3 chiffres = l'heure où l'horloge s'est arrêtée,
   le nombre de tasses de café sur le bureau, le nombre de pattes du monstre : il faut l'éclairer pour les compter),
   la clé du tiroir cachée dans la plante (on la secoue), le fusible dans le tiroir, puis les 3 disjoncteurs dans l'ordre
   écrit sur la porte du tableau (💡 → 🎄 → ☕). Pépin, coincé dans l'ascenseur, parle au talkie-walkie (indices si on
   bloque). Un monstre poilu avance dans le noir vers Célestine : éclairé, il fige puis s'enfuit ; s'il arrive jusqu'à elle,
   il vole des piles. À la fin, la lumière revient : le monstre enlève sa tête… c'était Valentin déguisé.
   Récompense : 60 ⭐ (+20 si le monstre n'a jamais volé de piles). Fait : S.evPanne = jour. État en mémoire : EVPJ. */
const EPW = 900,
  EPH = 760,
  EPQ = 1.2;
let EVPJ = null;
const evPanneAFaire = () => evt('panne') && S.evPanne != evJour();
function evPanneNouv() {
  const h = 2 + Math.floor(Math.random() * 8),
    n = 2 + Math.floor(Math.random() * 4),
    l = 4 + Math.floor(Math.random() * 5);
  EVPJ = {
    h,
    n,
    l,
    bat: 100,
    x: EPW / 2,
    y: EPH / 2,
    pile1: 0,
    cle: 0,
    tiroir: 0,
    fusible: 0,
    pad: 0,
    fin: 0,
    insere: 0,
    dj: [],
    postit: 0,
    vol: 0,
    pause: 0,
    dernier: Date.now(),
    m: { x: -80, y: 640, st: 'cache', t: 0, att: 11 },
    pous: Array.from({ length: 34 }, () => [Math.random() * EPW, Math.random() * EPH, (Math.random() - 0.5) * 8, -2 - Math.random() * 6, 0.6 + Math.random() * 1.6]),
    roues: [0, 0, 0]
  };
}
// le décor du bureau de Pépin (repère 900 × 760)
function evPanneDecor(J) {
  const tasses = Array.from(
      { length: J.n },
      (_, i) =>
        `<g transform="translate(${322 + i * 38} 404)"><path d="M0 0 H24 V28 Q24 36 12 36 Q0 36 0 28 Z" fill="#f4f1ea"/><path d="M24 8 Q34 8 34 17 Q34 26 24 24" stroke="#f4f1ea" stroke-width="4" fill="none"/><ellipse cx="12" cy="2" rx="12" ry="3" fill="#5a3a22"/></g>`
    ).join(''),
    ang = J.h * 30;
  return `<svg class="evp2-salle" viewBox="0 0 ${EPW} ${EPH}" width="${EPW}" height="${EPH}"><defs><pattern id="evp2Pap" width="36" height="36" patternUnits="userSpaceOnUse"><rect width="36" height="36" fill="#7f6f52"/><rect width="4" height="36" fill="#8d7c5d"/><circle cx="22" cy="18" r="3" fill="#8f7e5f"/></pattern><pattern id="evp2Par" width="120" height="30" patternUnits="userSpaceOnUse"><rect width="120" height="30" fill="#6b4a2e"/><path d="M0 29 H120 M60 0 V30" stroke="#5a3d25" stroke-width="2"/></pattern></defs>
  <rect width="${EPW}" height="570" fill="url(#evp2Pap)"/><rect y="560" width="${EPW}" height="16" fill="#3e2a1a"/><rect y="576" width="${EPW}" height="${EPH - 576}" fill="url(#evp2Par)"/><ellipse cx="450" cy="690" rx="260" ry="46" fill="#8a2a33"/><ellipse cx="450" cy="690" rx="230" ry="36" fill="none" stroke="#d4a24a" stroke-width="3" stroke-dasharray="10 6"/>
  <g><rect x="36" y="56" width="152" height="196" fill="#5a3a22"/><rect x="48" y="68" width="128" height="172" fill="#13244a"/><circle cx="140" cy="104" r="18" fill="#f4efd0"/><circle cx="133" cy="99" r="18" fill="#13244a"/>${Array.from({ length: 16 }, (_, i) => `<circle cx="${56 + ((i * 37) % 118)}" cy="${80 + ((i * 53) % 150)}" r="2" fill="#fff"/>`).join('')}<path d="M112 68 V240 M48 154 H176" stroke="#5a3a22" stroke-width="6"/><path d="M30 50 Q40 160 26 262 L60 262 Q66 150 58 50 Z M196 50 Q186 160 200 262 L166 262 Q160 150 168 50 Z" fill="#9a2a35"/></g>
  <g><circle cx="300" cy="120" r="46" fill="#3a2a1a"/><circle cx="300" cy="120" r="39" fill="#f6f1e2"/>${Array.from({ length: 12 }, (_, i) => `<rect x="298.5" y="84" width="3" height="${i % 3 ? 5 : 9}" fill="#333" transform="rotate(${i * 30} 300 120)"/>`).join('')}<rect x="297" y="96" width="6" height="26" rx="3" fill="#222" transform="rotate(${ang} 300 120)"/><rect x="298.5" y="86" width="3" height="36" rx="1.5" fill="#222"/><circle cx="300" cy="120" r="4" fill="#a3182c"/></g>
  <g><rect x="376" y="46" width="238" height="188" rx="6" fill="#5a3a22"/><rect x="386" y="56" width="218" height="168" fill="#b98a55"/><rect x="398" y="70" width="54" height="40" fill="#fff" transform="rotate(-5 425 90)"/><rect x="402" y="74" width="46" height="28" fill="#6a8fb0" transform="rotate(-5 425 90)"/><rect x="462" y="66" width="48" height="58" fill="#fff" transform="rotate(4 486 95)"/><rect x="466" y="70" width="40" height="40" fill="#b06a6a" transform="rotate(4 486 95)"/><path d="M425 90 L486 95 L440 170 L560 160" stroke="#c8203a" stroke-width="2" fill="none"/><rect x="410" y="150" width="60" height="44" fill="#e6e1d0" transform="rotate(-3 440 172)"/><g transform="rotate(5 555 172)"><rect x="522" y="140" width="66" height="62" fill="#ffe066"/><path d="M528 156 H580 M528 168 H572 M528 180 H578 M528 192 H560" stroke="#7a6420" stroke-width="2"/></g>${[
    [425, 70],
    [486, 64],
    [440, 152],
    [555, 140]
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#c8203a"/>`)
    .join('')}</g>
  <g><rect x="636" y="58" width="104" height="146" fill="#f3e6c4"/><rect x="636" y="58" width="104" height="22" fill="#a3182c"/><text x="688" y="74" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">EMPLOYÉ DU MOIS</text><circle cx="688" cy="126" r="30" fill="#2a8f4a"/><circle cx="688" cy="132" r="22" fill="#f2c9a0"/><circle cx="680" cy="128" r="3" fill="#222"/><circle cx="696" cy="128" r="3" fill="#222"/><path d="M680 140 Q688 146 696 140" stroke="#222" stroke-width="2" fill="none"/><text x="688" y="180" font-size="12" font-weight="800" fill="#3a2a1a" text-anchor="middle">PÉPIN</text><text x="688" y="195" font-size="8.5" fill="#6a5a4a" text-anchor="middle">(seul candidat)</text></g>
  <g class="evp2-boite"><rect x="756" y="116" width="118" height="188" rx="8" fill="#8f949c"/><rect x="764" y="124" width="102" height="172" rx="4" fill="#a9aeb6"/><path d="M800 150 L790 176 H804 L794 204 L820 168 H806 L816 150 Z" fill="#ffd23f" stroke="#222" stroke-width="2"/><text x="815" y="236" font-size="12" font-weight="900" fill="#333" text-anchor="middle">DANGER</text><g class="evp2-cad"><path d="M856 196 Q856 178 868 178 Q880 178 880 196" stroke="#555" stroke-width="5" fill="none"/><rect x="850" y="194" width="36" height="32" rx="5" fill="#c9a227"/><circle cx="868" cy="208" r="4" fill="#5a4a10"/></g></g>
  <g><rect x="36" y="318" width="118" height="252" rx="4" fill="#5d6e5f"/>${[0, 1, 2].map(i => `<rect x="46" y="${330 + i * 80}" width="98" height="70" rx="3" fill="#6f8271"/><rect x="78" y="${358 + i * 80}" width="34" height="9" rx="3" fill="#c9cfc9"/>`).join('')}<g class="evp2-pile1"><rect x="72" y="292" width="40" height="22" rx="4" fill="#2a2a2a"/><rect x="72" y="292" width="16" height="22" rx="4" fill="#c9a227"/><rect x="112" y="298" width="5" height="10" fill="#999"/></g></g>
  <g class="evp2-plante"><path d="M226 470 Q170 400 190 330 Q214 390 226 450 Q232 370 270 320 Q262 400 236 462 Q290 420 310 380 Q290 450 240 476 Z" fill="#2f7a3f"/><path d="M226 470 Q200 420 214 370 M236 462 Q250 400 262 350" stroke="#1f5a2c" stroke-width="3" fill="none"/><path d="M190 470 H272 L262 572 H200 Z" fill="#b5563a"/><rect x="184" y="462" width="94" height="16" rx="4" fill="#c9673f"/></g>
  <g><rect x="286" y="440" width="408" height="22" rx="4" fill="#7a4e2c"/><rect x="298" y="462" width="384" height="104" fill="#6a4226"/><rect x="560" y="480" width="106" height="44" rx="3" fill="#7a4e2c" class="evp2-tir"/><circle cx="613" cy="502" r="5" fill="#2a1a0a"/><rect x="611" y="502" width="4" height="9" fill="#2a1a0a"/><rect x="306" y="566" width="18" height="10" fill="#3e2a1a"/><rect x="656" y="566" width="18" height="10" fill="#3e2a1a"/>${tasses}<rect x="470" y="410" width="54" height="30" fill="#e8e3d3"/><rect x="474" y="404" width="54" height="30" fill="#f4f0e3"/><circle cx="560" cy="430" r="12" fill="#e28aa8"/><circle cx="560" cy="430" r="4" fill="#7a4e2c"/><path d="M630 440 V400 M612 400 H650 L640 376 H622 Z" stroke="#2a5a3a" stroke-width="5" fill="#2f7a4c"/></g>
  <g><rect x="712" y="460" width="112" height="106" fill="#5a3a22"/><rect x="726" y="352" width="84" height="108" rx="6" fill="#2a2a30"/><rect x="736" y="364" width="64" height="30" rx="3" fill="#a3182c"/><text x="768" y="384" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">PÉPIN</text><rect x="752" y="412" width="32" height="10" fill="#111"/><rect x="756" y="430" width="24" height="26" rx="2" fill="#f4f1ea"/></g>
  </svg>`;
}
// le monstre : poilu, violet, des grands yeux ; la tête est un costume (à la fin, Valentin l'enlève)
function evPanneMonstre(l) {
  const fur = Array.from({ length: 40 }, (_, i) => {
      const a = (i / 40) * Math.PI * 2,
        r = i % 2 ? 54 : 62;
      return `${75 + Math.cos(a) * r * 1.05},${78 + Math.sin(a) * r * 0.78}`;
    }).join(' '),
    pattes = Array.from({ length: l }, (_, i) => {
      const x = 26 + (i * 98) / Math.max(1, l - 1);
      return `<path d="M${x} 112 Q${x + (i % 2 ? 6 : -6)} 126 ${x} 136" stroke="#4a2373" stroke-width="9" stroke-linecap="round" fill="none"/><ellipse cx="${x}" cy="137" rx="8" ry="4" fill="#3a1a5a"/>`;
    }).join('');
  return `<svg viewBox="0 0 150 150" width="150" height="150"><ellipse cx="75" cy="140" rx="62" ry="9" fill="#000" opacity=".35"/>${pattes}<polygon points="${fur}" fill="#6b35a8"/><ellipse cx="75" cy="92" rx="34" ry="22" fill="#9a6bd0"/><g class="evp2-tete"><path d="M44 36 L36 8 L56 30 Z M106 36 L114 8 L94 30 Z" fill="#ffd76a"/><polygon points="${Array.from({ length: 24 }, (_, i) => {
    const a = Math.PI + (i / 23) * Math.PI,
      r = i % 2 ? 46 : 52;
    return `${75 + Math.cos(a) * r},${62 + Math.sin(a) * r * 0.75}`;
  }).join(' ')} 121,62 29,62" fill="#7a40bd"/><circle cx="58" cy="48" r="14" fill="#fff"/><circle cx="92" cy="48" r="14" fill="#fff"/><circle class="evp2-pu" cx="60" cy="50" r="6" fill="#1a0a2a"/><circle class="evp2-pu" cx="94" cy="50" r="6" fill="#1a0a2a"/><path d="M52 70 Q75 86 98 70" stroke="#1a0a2a" stroke-width="4" fill="#3a0a2a"/><path d="M62 72 L66 80 L70 73 M82 73 L86 80 L90 72" fill="#fff"/></g><path d="M8 80 Q-4 66 6 56 M142 80 Q154 66 144 56" stroke="#4a2373" stroke-width="8" stroke-linecap="round" fill="none"/></svg><img class="evp2-val" src="${VIMG.v}" alt="">`;
}
function evPanneJeu() {
  if (document.getElementById('evp2')) return;
  closePop();
  if (!EVPJ) evPanneNouv();
  const J = EVPJ;
  J.pause = 0;
  const o = document.createElement('div');
  o.id = 'evp2';
  o.innerHTML = `<div class="evp2-hud"><b>⚡ Panne de courant</b><span class="evp2-bat"><i></i></span><span class="evp2-inv"></span><button class="evp2-tard">Plus tard</button></div><div class="evp2-but"></div>
  <div class="evp2-zone"><div class="evp2-w">${evPanneDecor(J)}<div class="evp2-mon">${evPanneMonstre(J.l)}</div><div class="evp2-lum"><i class="l1"></i><i class="l2"></i><i class="l3"></i></div><canvas class="evp2-noir"></canvas><div class="evp2-yeux"><i></i><i></i></div><div class="evp2-fx"></div><div class="evp2-main"><svg viewBox="0 0 120 200" width="120" height="200"><path d="M42 200 L46 120 Q60 108 74 120 L78 200 Z" fill="#a3182c"/><path d="M40 128 Q60 112 80 128 L80 140 Q60 128 40 140 Z" fill="#fff"/><ellipse cx="60" cy="104" rx="22" ry="20" fill="#f2c9a0"/><rect x="48" y="30" width="24" height="76" rx="6" fill="#3a3e46"/><rect x="44" y="14" width="32" height="24" rx="6" fill="#5a6070"/><ellipse cx="60" cy="15" rx="15" ry="5" fill="#fff6c8"/><rect x="56" y="56" width="8" height="14" rx="3" fill="#ffd23f"/></svg></div>${[
    ['horloge', 250, 70, 100, 100],
    ['postit', 376, 46, 238, 188],
    ['affiche', 636, 58, 104, 146],
    ['boite', 756, 116, 130, 188],
    ['classeur', 36, 286, 118, 284],
    ['plante', 176, 320, 140, 252],
    ['tiroir', 556, 476, 114, 52],
    ['tasses', 300, 396, 170, 50],
    ['cafe', 712, 350, 112, 216],
    ['fenetre', 30, 50, 172, 214],
    ['lampe', 600, 370, 70, 72]
  ]
    .map(([k, x, y, w, h]) => `<button class="evp2-h" data-h="${k}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" aria-label="${k}"></button>`)
    .join('')}<div class="evp2-bul" hidden></div><div class="evp2-cle" hidden>🔑</div></div></div>
  <div class="evp2-talk" hidden><span class="evp2-av">${CINE.elf()}</span><p></p></div><div class="evp2-pan" hidden></div>`;
  document.body.appendChild(o);
  document.body.classList.add('evjeu');
  const c = o.querySelector('.evp2-noir');
  c.width = EPW * EPQ;
  c.height = EPH * EPQ;
  J.g = c.getContext('2d');
  J.g.setTransform(EPQ, 0, 0, EPQ, 0, 0);
  if (J.pile1) o.querySelector('.evp2-pile1').style.display = 'none';
  if (J.pad) o.querySelector('.evp2-cad').style.display = 'none';
  evPanneTaille();
  addEventListener('resize', evPanneTaille);
  const w = o.querySelector('.evp2-w'),
    bouge = e => {
      const r = w.getBoundingClientRect();
      J.x = (e.clientX - r.left) / J.k;
      J.y = (e.clientY - r.top) / J.k;
    };
  o.addEventListener('pointermove', bouge);
  o.addEventListener('pointerdown', e => {
    bouge(e);
    const fx = o.querySelector('.evp2-fx'),
      r = document.createElement('i');
    r.className = 'evp2-onde';
    r.style.left = J.x + 'px';
    r.style.top = J.y + 'px';
    fx.appendChild(r);
    setTimeout(() => r.remove(), 600);
  });
  o.querySelectorAll('.evp2-h').forEach(b => (b.onclick = () => evPanneTouche(b.dataset.h)));
  o.querySelector('.evp2-tard').onclick = () => evPanneQuitte();
  evPanneHud();
  if (!J.intro) {
    J.intro = 1;
    o.classList.add('flic');
    try {
      SFX('bad');
    } catch (_) {}
    evPanneTalk('Kshhh… Célestine ? Ici Pépin. Je suis coincé dans l’ascenseur ! Le tableau électrique est dans mon bureau, sur le mur de droite. Kshhh…', 6500);
    setTimeout(() => evPanneTalk('Kshhh… Ah, et… si tu vois des yeux qui brillent dans le noir, éclaire-les. Il déteste ça. Rien de grave. Kshhh.', 6000), 7500);
    slog('⚡', 'Panne de courant : l’escape game commence');
  }
  J.t0 = performance.now();
  requestAnimationFrame(evPanneBoucle2);
}
function evPanneTaille() {
  const o = document.getElementById('evp2');
  if (!o) return;
  // sur un téléphone en hauteur, la pièce serait toute petite : on zoome et la caméra suit la lampe (evPanneCam)
  const z = o.querySelector('.evp2-zone').getBoundingClientRect(),
    J = EVPJ,
    k = Math.min(Math.max(z.width / EPW, Math.min(z.height / EPH, z.width / 560)), z.height / EPH);
  J.k = k;
  J.zw = z.width;
  J.oy = Math.max(0, (z.height - EPH * k) / 2);
  J.ox = EPW * k <= z.width ? (z.width - EPW * k) / 2 : Math.min(0, Math.max(z.width - EPW * k, z.width / 2 - J.x * k));
  evPanneCam(1);
}
function evPanneQuitte(fini) {
  const o = document.getElementById('evp2');
  if (o) o.remove();
  removeEventListener('resize', evPanneTaille);
  document.body.classList.remove('evjeu');
  if (!fini) toast('🔦 Le commissariat est toujours dans le noir… (bouton « 🔦 Rallumer la lumière »)');
  try {
    render();
  } catch (_) {}
}
// la boucle : piles qui s'usent, monstre, noir
function evPanneBoucle2(t) {
  const o = document.getElementById('evp2'),
    J = EVPJ;
  if (!o || !J) return;
  const dt = Math.min(0.1, (t - J.t0) / 1000);
  J.t0 = t;
  if (!J.pause && !J.fin && !document.hidden) {
    J.bat = Math.max(0, J.bat - dt / 2.4);
    evPanneMonstreMaj(dt);
    if (Date.now() - J.dernier > 40000) {
      J.dernier = Date.now();
      evPanneIndice();
    }
  }
  evPanneNoir(t);
  evPanneCam();
  evPanneHudBat();
  requestAnimationFrame(evPanneBoucle2);
}
function evPanneCam(net) {
  const J = EVPJ,
    w = document.querySelector('#evp2 .evp2-w');
  if (!w || !J.k) return;
  if (EPW * J.k > J.zw) {
    const c = Math.min(0, Math.max(J.zw - EPW * J.k, J.zw / 2 - J.x * J.k));
    J.ox += (c - J.ox) * (net ? 1 : 0.06);
  }
  w.style.transform = `translate(${J.ox}px,${J.oy}px) scale(${J.k})`;
}
const evPanneR = () => (EVPJ.bat <= 0 ? 42 : 58 + (95 * EVPJ.bat) / 100);
function evPanneNoir(t) {
  const J = EVPJ,
    g = J.g;
  if (J.allume) return;
  g.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, EPW, EPH);
  g.fillStyle = 'rgba(2,2,10,.975)';
  g.fillRect(0, 0, EPW, EPH);
  g.globalCompositeOperation = 'destination-out';
  const trou = (x, y, r, f) => {
    const d = g.createRadialGradient(x, y, r * 0.1, x, y, r);
    d.addColorStop(0, `rgba(0,0,0,${f})`);
    d.addColorStop(0.6, `rgba(0,0,0,${f * 0.85})`);
    d.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = d;
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  };
  const R = evPanneR() * (J.bat <= 0 && Math.sin(t / 60) > 0.6 ? 0.5 : 1) * (1 + Math.sin(t / 170) * 0.015);
  trou(J.x, J.y, R, 1);
  trou(112, 150, 70, 0.35); // un peu de lune par la fenêtre
  // le faisceau, de la lampe (en bas) jusqu'au cercle de lumière
  const hx = 450,
    hy = EPH + 20,
    a = Math.atan2(J.y - hy, J.x - hx),
    px = Math.cos(a + Math.PI / 2) * R * 0.85,
    py = Math.sin(a + Math.PI / 2) * R * 0.85;
  g.fillStyle = 'rgba(0,0,0,.32)';
  g.beginPath();
  g.moveTo(hx - Math.cos(a + Math.PI / 2) * 12, hy - Math.sin(a + Math.PI / 2) * 12);
  g.lineTo(J.x - px, J.y - py);
  g.lineTo(J.x + px, J.y + py);
  g.lineTo(hx + Math.cos(a + Math.PI / 2) * 12, hy + Math.sin(a + Math.PI / 2) * 12);
  g.fill();
  const mn = document.querySelector('#evp2 .evp2-main');
  if (mn) mn.style.transform = `translate(${hx - 60}px,${EPH - 150}px) rotate(${(a * 180) / Math.PI + 90}deg)`;
  g.globalCompositeOperation = 'source-over';
  const h = g.createRadialGradient(J.x, J.y, 0, J.x, J.y, R);
  h.addColorStop(0, 'rgba(255,228,170,.12)');
  h.addColorStop(1, 'rgba(255,228,170,0)');
  g.fillStyle = h;
  g.beginPath();
  g.arc(J.x, J.y, R, 0, 7);
  g.fill();
  // la poussière qui flotte dans la lumière
  J.pous.forEach(p => {
    p[0] = (p[0] + p[2] * 0.03 + EPW) % EPW;
    p[1] = (p[1] + p[3] * 0.03 + EPH) % EPH;
    const d = Math.hypot(p[0] - J.x, p[1] - J.y);
    if (d < R) {
      g.fillStyle = `rgba(255,240,200,${0.55 * (1 - d / R)})`;
      g.beginPath();
      g.arc(p[0], p[1], p[4], 0, 7);
      g.fill();
    }
  });
}
// le monstre : il attend caché, avance dans le noir vers Célestine (en bas de l'écran), fige puis fuit si on l'éclaire
const EVPCACHE = [
  [-70, 640],
  [970, 640],
  [970, 420],
  [-70, 430]
];
function evPanneMonstreMaj(dt) {
  const J = EVPJ,
    m = J.m,
    o = document.getElementById('evp2'),
    el = o.querySelector('.evp2-mon'),
    y = o.querySelector('.evp2-yeux'),
    vers = (tx, ty, v) => {
      const d = Math.hypot(tx - m.x, ty - m.y);
      if (d < 4) return 1;
      m.x += ((tx - m.x) / d) * Math.min(d, v * dt);
      m.y += ((ty - m.y) / d) * Math.min(d, v * dt);
      return 0;
    },
    eclaire = Math.hypot(J.x - m.x, J.y - (m.y - 70)) < evPanneR() * 0.9;
  m.t += dt;
  if (m.st == 'cache' && m.t > m.att) {
    const p = EVPCACHE[Math.floor(Math.random() * 4)];
    m.x = p[0];
    m.y = p[1];
    m.st = 'approche';
    m.t = 0;
    try {
      SFX('tap');
    } catch (_) {}
  } else if (m.st == 'approche') {
    if (eclaire) {
      m.st = 'fige';
      m.t = 0;
      evPanneBulle(['Grrr ?!', 'Hein ?!', 'Oups.'][Math.floor(Math.random() * 3)], 900);
    } else if (vers(450, 735, 34)) {
      J.bat = Math.max(0, J.bat - 35);
      J.vol++;
      evPanneBulle('Hihihi ! Tes piles ! 🔋', 1600);
      el.classList.add('rit');
      setTimeout(() => el.classList.remove('rit'), 900);
      evPanneTalk('Kshhh… Il t’a piqué tes piles ? Il fait toujours ça. Éclaire-le dès que tu vois ses yeux ! Kshhh.', 4500);
      try {
        SFX('bad');
      } catch (_) {}
      m.st = 'fuit';
      m.cible = EVPCACHE[Math.floor(Math.random() * 4)];
    }
  } else if (m.st == 'fige' && m.t > 0.7) {
    m.st = 'fuit';
    m.cible = EVPCACHE.slice().sort((a, b) => Math.hypot(b[0] - J.x, b[1] - J.y) - Math.hypot(a[0] - J.x, a[1] - J.y))[0];
    evPanneBulle('IIIIK ! LA LUMIÈRE !', 1100);
    evPannePouf(m.x, m.y);
  } else if (m.st == 'fuit' && vers(m.cible[0], m.cible[1], 260)) {
    m.st = 'cache';
    m.t = 0;
    m.att = 9 + Math.random() * 7;
  }
  el.style.transform = `translate(${m.x - 75}px,${m.y - 150}px)` + (m.st == 'fige' ? ' scale(1.05,.95)' : '');
  el.classList.toggle('marche', m.st == 'approche' || m.st == 'fuit');
  y.style.transform = `translate(${m.x - 75}px,${m.y - 150}px)`;
  y.classList.toggle('cache', m.st == 'cache' && m.t > 1);
  // ses pupilles suivent la lampe
  const a = Math.atan2(J.y - (m.y - 100), J.x - m.x);
  el.querySelectorAll('.evp2-pu').forEach(p => p.setAttribute('transform', `translate(${Math.cos(a) * 4} ${Math.sin(a) * 4})`));
}
function evPannePouf(x, y, ic) {
  const fx = document.querySelector('#evp2 .evp2-fx');
  if (!fx) return;
  for (let i = 0; i < 10; i++) {
    const f = document.createElement('i'),
      a = (i / 10) * Math.PI * 2;
    f.className = ic ? 'evp2-coeur' : 'evp2-pouf';
    if (ic) f.textContent = ic;
    f.style.left = x + 'px';
    f.style.top = y - (ic ? 90 : 0) + 'px';
    f.style.setProperty('--dx', Math.cos(a) * (ic ? 120 : 70) + 'px');
    f.style.setProperty('--dy', Math.sin(a) * (ic ? 90 : 25) - (ic ? 40 : 10) + 'px');
    fx.appendChild(f);
    setTimeout(() => f.remove(), 1200);
  }
}
function evPanneBulle(t, ms) {
  const b = document.querySelector('.evp2-bul'),
    m = EVPJ.m;
  if (!b) return;
  b.textContent = t;
  b.style.left = Math.max(10, Math.min(EPW - 230, m.x - 60)) + 'px';
  b.style.top = Math.max(10, m.y - (EVPJ.fin ? 290 : 210)) + 'px';
  b.hidden = false;
  clearTimeout(EVPJ.bT);
  EVPJ.bT = setTimeout(() => (b.hidden = true), ms || 1500);
}
function evPanneTalk(t, ms) {
  const b = document.querySelector('.evp2-talk');
  if (!b) return;
  b.querySelector('p').textContent = t;
  b.hidden = false;
  try {
    SFX('tap');
  } catch (_) {}
  clearTimeout(EVPJ.tT);
  EVPJ.tT = setTimeout(() => (b.hidden = true), ms || 5000);
}
function evPanneIndice() {
  const J = EVPJ;
  evPanneTalk(
    !J.pad && !J.postit
      ? 'Kshhh… Le code du cadenas ? Je l’ai noté sur un post-it. Sur mon tableau en liège, je crois. Kshhh.'
      : !J.pad
        ? 'Kshhh… Les pattes du monstre ? Il faut l’éclairer en entier pour les compter. Courage ! Kshhh.'
        : !J.cle
          ? 'Kshhh… La clé du tiroir ? Dans ma plante, voyons. Secoue-la un peu. Kshhh.'
          : !J.tiroir
            ? 'Kshhh… Le tiroir de mon bureau, à droite. Le fusible est dedans. Kshhh.'
            : !J.insere
              ? 'Kshhh… Remets le fusible dans le tableau électrique ! Kshhh.'
              : 'Kshhh… L’ordre des disjoncteurs est écrit à l’intérieur de la porte du tableau. Kshhh.',
    7000
  );
}
function evPanneHudBat() {
  const b = document.querySelector('.evp2-bat i');
  if (b) {
    b.style.width = EVPJ.bat + '%';
    b.parentNode.classList.toggle('bas', EVPJ.bat < 25);
  }
}
function evPanneHud() {
  const o = document.getElementById('evp2'),
    J = EVPJ;
  if (!o) return;
  o.querySelector('.evp2-inv').textContent = (J.cle && !J.tiroir ? '🔑' : '') + (J.fusible && !J.insere ? '🔌' : '');
  o.querySelector('.evp2-but').textContent = !J.pad
    ? '🔒 Ouvre le cadenas du tableau électrique (le code est caché quelque part…)'
    : !J.insere
      ? '🔌 Il manque un fusible dans le tableau électrique'
      : '🎚️ Relève les disjoncteurs dans le bon ordre';
}
const EVPMOT = {
  horloge: J => `🕰️ L’horloge s’est arrêtée pile à ${J.h} h.`,
  affiche: () => '🏆 « Employé du mois : Pépin. » Il était le seul candidat.',
  tasses: J => `☕ Tu comptes ${J.n} tasses de café sur le bureau. Pépin a un problème.`,
  cafe: () => '☕ Pas de courant, pas de café. C’est le drame. 😭',
  fenetre: () => '❄️ Il neige dehors. Même le monstre ne sortirait pas par ce temps.',
  lampe: () => '💡 La lampe de bureau ne marche pas. Sans courant, logique.'
};
function evPanneTouche(k) {
  const J = EVPJ,
    o = document.getElementById('evp2');
  if (J.fin || J.pause) return;
  J.dernier = Date.now();
  try {
    SFX('tap');
  } catch (_) {}
  if (EVPMOT[k]) return toast(EVPMOT[k](J));
  if (k == 'postit') {
    J.postit = 1;
    return evPanneOuvre(
      `<div class="evp2-postit"><b>CADENAS DU TABLEAU</b><br>1er chiffre : l’heure de l’horloge 🕰️<br>2e chiffre : les tasses de café ☕<br>3e chiffre : les pattes du… 👀<br><i>(ne pas montrer au monstre)</i></div><button onclick="evPanneFerme()">J’ai compris</button>`
    );
  }
  if (k == 'classeur') {
    if (!J.pile1) {
      J.pile1 = 1;
      J.bat = Math.min(100, J.bat + 50);
      o.querySelector('.evp2-pile1').style.display = 'none';
      return toast('🔋 Des piles sur le classeur ! Ta lampe repart de plus belle.');
    }
    return toast('🗂️ Des dossiers : « Affaire du bracelet », « Affaire du donut disparu », « Affaire du donut disparu (2) »…');
  }
  if (k == 'plante') {
    const p = o.querySelector('.evp2-plante');
    p.classList.remove('secoue');
    void p.getBoundingClientRect();
    p.classList.add('secoue');
    if (J.cle) return toast('🪴 La plante a assez souffert.');
    if (!J.pad) return toast('🪴 Tu secoues la plante… quelque chose tinte à l’intérieur.');
    J.cle = 1;
    const c = o.querySelector('.evp2-cle');
    c.hidden = false;
    c.classList.add('tombe');
    setTimeout(() => (c.hidden = true), 1300);
    evPanneHud();
    return toast('🔑 Une petite clé tombe de la plante ! Tu la ramasses.');
  }
  if (k == 'tiroir') {
    if (!J.cle) return toast('🔒 Le tiroir du bureau est fermé à clé.');
    if (J.tiroir) return toast('🗄️ Le tiroir est vide. Enfin… 12 sachets de sucre.');
    J.tiroir = 1;
    J.fusible = 1;
    J.bat = Math.min(100, J.bat + 50);
    evPanneHud();
    return evPanneOuvre(
      `<div class="evp2-tir2"><span>🔌</span><span>🔋</span><span>🍬</span></div><p>Dans le tiroir : <b>un fusible</b>, <b>des piles neuves</b> (ta lampe se recharge) et… 12 sachets de sucre.</p><button onclick="evPanneFerme()">Je prends tout</button>`
    );
  }
  if (k == 'boite') return J.pad ? evPanneTableau2() : evPanneCadenas();
}
function evPanneOuvre(h) {
  const p = document.querySelector('.evp2-pan');
  EVPJ.pause = 1;
  p.innerHTML = h;
  p.hidden = false;
}
function evPanneFerme() {
  const p = document.querySelector('.evp2-pan');
  if (p) p.hidden = true;
  EVPJ.pause = 0;
  EVPJ.dernier = Date.now();
}
// le cadenas : 3 molettes
function evPanneCadenas() {
  const J = EVPJ,
    vue = () =>
      evPanneOuvre(
        `<div class="evp2-cadh">🔒 Cadenas à code</div><div class="evp2-mol">${J.roues
          .map((v, i) => `<div><button onclick="evPanneRoue(${i},1)">▲</button><b class="${J.rTourne == i ? 'r' + J.rSens : ''}">${v}</b><button onclick="evPanneRoue(${i},-1)">▼</button></div>`)
          .join('')}</div><button onclick="evPanneCode()">Ouvrir</button><button class="alt" onclick="evPanneFerme()">Plus tard</button>`
      );
  J.vueCad = vue;
  vue();
}
function evPanneRoue(i, d) {
  EVPJ.roues[i] = (EVPJ.roues[i] + d + 10) % 10;
  EVPJ.rTourne = i;
  EVPJ.rSens = d > 0 ? 'h' : 'b';
  try {
    SFX('tap');
  } catch (_) {}
  EVPJ.vueCad();
}
function evPanneCode() {
  const J = EVPJ;
  if (J.roues[0] == J.h && J.roues[1] == J.n && J.roues[2] == J.l) {
    J.pad = 1;
    document.querySelector('.evp2-cad').style.display = 'none';
    try {
      SFX('perfect');
    } catch (_) {}
    evPanneHud();
    evPanneTableau2();
    return;
  }
  const p = document.querySelector('.evp2-pan');
  p.classList.remove('non');
  void p.offsetWidth;
  p.classList.add('non');
  try {
    SFX('bad');
  } catch (_) {}
  toast('🔒 Raté… le cadenas ne bouge pas.');
  if (!J.rate) {
    J.rate = 1;
    evPanneTalk('Kshhh… Faux ! Moi aussi je me trompe tout le temps. C’est pour ça que je l’ai noté sur un post-it. Kshhh.', 5000);
  }
}
// le tableau électrique : le fusible, puis 💡 → 🎄 → ☕
const EVPDJ = [
  ['💡', 'Lumières'],
  ['🎄', 'Sapin'],
  ['☕', 'Café']
];
function evPanneTableau2() {
  const J = EVPJ;
  if (!J.insere && !J.fusible && !J.ditFus) {
    J.ditFus = 1;
    evPanneTalk('Kshhh… Il manque un fusible ?! Ils sont dans mon tiroir. Fermé à clé. La clé est dans ma plante. C’est logique, non ? Kshhh.', 7500);
  }
  if (!J.insere)
    return evPanneOuvre(
      `<div class="evp2-tab"><div class="evp2-tabh">⚡ Tableau électrique</div><div class="evp2-fus ${J.fusible ? '' : 'vide'}">${J.fusible ? '🔌' : ''}</div><p>${J.fusible ? 'Le fusible va juste là.' : 'Un emplacement de fusible est <b>vide</b>…'}</p>${J.fusible ? '<button onclick="evPanneInsere()">Mettre le fusible 🔌</button>' : ''}<button class="alt" onclick="evPanneFerme()">Fermer</button></div>`
    );
  evPanneOuvre(
    `<div class="evp2-tab"><div class="evp2-tabh">⚡ Tableau électrique</div><div class="evp2-porte">Ordre : 💡 puis 🎄 puis ☕<br><i>sinon tout saute ! — P.</i></div><div class="evp-dj">${EVPDJ.map(
      ([ic, n], i) =>
        `<button class="evp-d ${J.dj.includes(i) ? 'on' : ''}" onclick="evPanneDj(${i})"><span class="evp-led"></span><span class="evp-lev"><i></i></span><small>${ic} ${n}</small></button>`
    ).join('')}</div><button class="alt" onclick="evPanneFerme()">Fermer</button></div>`
  );
}
function evPanneInsere() {
  EVPJ.insere = 1;
  try {
    SFX('perfect');
  } catch (_) {}
  evPanneHud();
  evPanneTableau2();
}
function evPanneDj(i) {
  const J = EVPJ;
  if (J.dj.includes(i)) return;
  J.dj.push(i);
  try {
    SFX('tap');
  } catch (_) {}
  if (J.dj.some((v, k) => v != k)) {
    evPanneTableau2();
    setTimeout(() => {
      J.dj = [];
      evPanneTableau2();
      const p = document.querySelector('.evp2-pan');
      p.classList.remove('non');
      void p.offsetWidth;
      p.classList.add('non');
      toast('💥 Clac ! Tout redisjoncte. Mauvais ordre…');
      const P = document.querySelector('.evp2-pan');
      for (let k = 0; k < 14; k++) {
        const f = document.createElement('i'),
          a = Math.random() * 6.28;
        f.className = 'evp2-etin';
        f.style.setProperty('--dx', Math.cos(a) * (60 + Math.random() * 80) + 'px');
        f.style.setProperty('--dy', Math.sin(a) * (60 + Math.random() * 80) + 'px');
        P.appendChild(f);
        setTimeout(() => f.remove(), 700);
      }
      try {
        SFX('bad');
      } catch (_) {}
    }, 400);
    return;
  }
  evPanneTableau2();
  if (J.dj.length == 3) setTimeout(evPanneLumiere, 500);
}
// la lumière revient… et le monstre enlève sa tête
function evPanneLumiere() {
  const J = EVPJ,
    o = document.getElementById('evp2');
  J.fin = 1;
  evPanneFerme();
  J.pause = 1;
  J.allume = 1;
  o.classList.add('allume');
  try {
    SFX('win');
  } catch (_) {}
  const m = J.m,
    el = o.querySelector('.evp2-mon');
  m.x = 450;
  m.y = 650;
  el.style.transition = 'transform .8s ease-out';
  el.style.transform = `translate(${m.x - 75}px,${m.y - 150}px)`;
  o.querySelector('.evp2-yeux').classList.add('cache');
  setTimeout(() => evPanneBulle('BOUH !!! 👹', 1500), 900);
  setTimeout(() => {
    el.classList.add('demasque');
    setTimeout(() => evPannePouf(m.x, m.y, '❤️'), 500);
    evPanneBulle('Surprise ! C’était moi 😘 Je voulais juste un câlin dans le noir…', 3600);
  }, 2600);
  setTimeout(() => evPanneTalk('Kshhh… L’ascenseur remarche ! Bravo Célestine ! …Attends, c’était qui le monstre ?! Kshhh.', 4000), 4200);
  setTimeout(() => {
    S.evPanne = evJour();
    save();
    const g = 60 + (J.vol ? 0 : 20);
    evPanneQuitte(1);
    popup(
      evCarte(
        'panne',
        '💡',
        'Et la lumière fut !',
        `<p>Tu as rallumé tout le commissariat et démasqué le monstre${J.vol ? '' : ', <b>sans te faire voler une seule pile</b>'}.</p><div class="evgain">+${g} ⭐</div>`,
        '<button onclick="closePop()">Quelle soirée ⚡</button>',
        'Panne de courant'
      )
    );
    award(g, 'panne réparée 💡');
    confetti();
    slog('💡', `Panne de courant : lumière rallumée, monstre démasqué (+${g} ⭐, piles volées : ${J.vol})`);
    EVPJ = null;
  }, 7600);
}
