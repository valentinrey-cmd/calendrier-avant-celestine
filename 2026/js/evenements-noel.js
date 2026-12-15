/* ---------- 🎅 Le réveillon (jeu. 24 décembre) : le calendrier met sa tenue de fête ----------
   Choisi par Valentin. Tout s'ajoute par-dessus ce qui existe (fond, décos du marché, guirlandes…), rien n'est enlevé.
   - scène d'ouverture STORY.reveillon (Pépin en pull de Noël), lancée par storyCheck() ;
   - bonnets sur toutes les têtes : VIMG / SIMG pointent vers media/noel/ (têtes avec bonnet, bois de renne pour Célestine,
     fabriquées par outils/noel/fabrique.py) : noelTetes() ;
   - Pépin en pull moche qui clignote + bonnet (Gérald : chapeau de lutin), dessiné dans son SVG : noelElf() ;
   - Valentin en Père Noël raté au boss final : fausse barbe en coton qui se décolle à chaque coup : noelBarbe() (appelée par hurt()) ;
   - gui au-dessus du titre (bisou « smack » + cœurs) : noelGui() ;
   - le chat en bonnet (funCat()) et le pickpocket déguisé en lutin qui vole des chocolats (rcRun()) : noelPk() ;
   - onglets du bas en paquets cadeaux, compteurs en boules de Noël : classe html.reveillon (styles en fin de css/12-gags.css) ;
   - grelots dans la musique du calendrier (MUS.play()) : noelGrelot() ;
   - fenêtres emballées : la 1re fois de chaque fenêtre (titre), papier cadeau à déchirer : noelPapier() (S.noelPap) ;
   - Pépin qui chante quand on le touche dans une scène : noelScene() / noelChante() ;
   - minuit en direct : compte à rebours en haut, puis feu d'artifice « Joyeux Noël Célestine » : noelMinuit() (S.noelMin). */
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
// chapeau de lutin (Gérald) : pointu, vert, avec un grelot
const NLUT = `<path d="M0 0 C 20 -30, 50 -60, 104 -52 C 84 -44, 72 -24, 100 0 Z" fill="#1e8f3e"/><path d="M14 -14 C 34 -36, 60 -50, 96 -50" stroke="#5fd17f" stroke-width="3" fill="none" opacity=".6"/><circle cx="106" cy="-52" r="7" fill="#ffd23f" stroke="#b8860b" stroke-width="2"/><rect x="-4" y="-6" width="108" height="12" rx="6" fill="#c0182a"/>`;
// 🎄 Pépin en pull moche (qui clignote) + bonnet ; dans les scènes « malade », c'est Gérald : chapeau de lutin
function noelElf(s) {
  return s
    .replace(/#c9a66b/g, '#c3202b')
    .replace(/#a8874f/g, '#8d141c')
    .replace(
      '<path d="M28 136 L35 96 Q60 87 85 96 L92 136Z" fill="#c3202b"/>',
      `<path d="M28 136 L35 96 Q60 87 85 96 L92 136Z" fill="#c3202b"/><path d="M33 110 l4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5" stroke="#fff" stroke-width="2.2" fill="none"/><path d="M31 126 l4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5 4 5 4 -5" stroke="#1e8f3e" stroke-width="2.2" fill="none"/><g fill="#fff"><circle cx="44" cy="99" r="1.6"/><circle cx="77" cy="101" r="1.6"/><circle cx="60" cy="129" r="1.6"/><circle cx="40" cy="131" r="1.4"/><circle cx="82" cy="130" r="1.4"/></g><g class="nl-lum"><circle class="a" cx="38" cy="117" r="2.6" fill="#ffd23f"/><circle class="b" cx="49" cy="119" r="2.6" fill="#3ec5ff"/><circle class="a" cx="72" cy="119" r="2.6" fill="#7dff8a"/><circle class="b" cx="83" cy="117" r="2.6" fill="#ff7ac0"/></g>`
    )
    .replace(
      /<\/g><\/svg>$/,
      `<g class="nl-pb" transform="translate(36 45) rotate(-7) scale(.48)">${NBON}</g><g class="nl-lh" transform="translate(36 44) rotate(-7) scale(.48)">${NLUT}</g></g></svg>`
    );
}
{
  const elf0 = CINE.elf;
  CINE.elf = () => (noelOn() ? noelElf(elf0()) : elf0());
}
// 🎅 la fausse barbe de Valentin au boss final : posée sur sa tête, elle se décolle un peu plus à chaque coup reçu
const NBARBE = `<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg"><path d="M6 14 C -2 40, 14 74, 40 84 C 52 90, 68 90, 80 84 C 106 74, 122 40, 114 14 C 104 30, 92 36, 80 30 C 70 40, 50 40, 40 30 C 28 36, 16 30, 6 14 Z" fill="#fbfbfb" stroke="#d9dee6" stroke-width="2"/><g fill="#e6ebf1"><circle cx="20" cy="48" r="7"/><circle cx="36" cy="64" r="8"/><circle cx="60" cy="74" r="8"/><circle cx="84" cy="64" r="8"/><circle cx="100" cy="48" r="7"/><circle cx="48" cy="50" r="6"/><circle cx="72" cy="50" r="6"/></g><path d="M18 16 C 30 2, 52 4, 60 16 C 68 4, 90 2, 102 16 C 92 26, 72 26, 60 20 C 48 26, 28 26, 18 16 Z" fill="#fff" stroke="#d9dee6" stroke-width="2"/><ellipse cx="60" cy="31" rx="13" ry="6" fill="#5a1a1a" opacity=".85"/><path d="M8 14 C 4 4, 2 -4, 6 -10 M112 14 C 116 4, 118 -4, 114 -10" stroke="#e9e9ef" stroke-width="2" fill="none"/></svg>`;
function noelBarbe(sp, coup) {
  if (!noelOn() || !sp) return;
  const im = sp.querySelector('img');
  let b = sp.querySelector('.nl-barbe');
  if (!b) {
    if (coup) return;
    b = document.createElement('div');
    b.className = 'nl-barbe';
    b.innerHTML = NBARBE;
    b.dataset.n = 0;
    sp.appendChild(b);
  }
  // placée sur le bas du visage (la tête fait 199 × 260, la bouche est vers 85 % de la hauteur)
  const pose = () => {
    if (!b.isConnected || !im) return;
    const r = im.getBoundingClientRect(),
      R = sp.getBoundingClientRect();
    if (!r.width) return;
    b.style.left = r.left - R.left + r.width * 0.15 + 'px';
    b.style.top = r.top - R.top + r.height * 0.64 + 'px';
    b.style.width = r.width * 0.7 + 'px';
  };
  pose();
  if (!b.__p) ((b.__p = 1), addEventListener('resize', pose), setTimeout(pose, 400), setTimeout(pose, 1500));
  if (!coup) return;
  const n = +b.dataset.n + 1;
  b.dataset.n = n;
  b.className = 'nl-barbe d' + Math.min(n, 5);
  if (n == 5) {
    try {
      toast('🎅 Sa fausse barbe est tombée. Valentin n’est pas le vrai Père Noël !');
    } catch (_) {}
    setTimeout(() => b.remove(), 1400);
  }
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
  p.innerHTML = '<i class="g"></i><i class="d"></i><b class="nl-noeud">🎀</b><span>Déchire le papier !</span>';
  card.appendChild(p);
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
  let e = document.getElementById('nlcpt');
  const libre = !document.getElementById('gwin') && !document.getElementById('storyo') && !document.getElementById('vbo');
  if (!noelOn() || !libre) return e && e.remove();
  if (!e) {
    e = document.createElement('div');
    e.id = 'nlcpt';
    document.body.appendChild(e);
  }
  const tp = document.getElementById('top');
  if (tp) e.style.top = tp.getBoundingClientRect().bottom + 6 + 'px'; // juste sous la barre du haut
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
  o.innerHTML = `<canvas></canvas><div class="nlm-t"><small>Minuit · 25 décembre</small><b>Joyeux Noël</b><em>Célestine</em><span>🎄❤️🎄</span></div><button class="nlm-x alt sm">Fermer</button>`;
  document.body.appendChild(o);
  const cv = o.querySelector('canvas'),
    x = cv.getContext('2d'),
    dpr = Math.min(2, devicePixelRatio || 1);
  const taille = () => ((cv.width = innerWidth * dpr), (cv.height = innerHeight * dpr));
  taille();
  const P = [];
  const fusee = () => {
    const cx = (0.15 + Math.random() * 0.7) * cv.width,
      cy = (0.12 + Math.random() * 0.35) * cv.height,
      h = Math.random() * 360,
      n = 70;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2,
        v = (2 + Math.random() * 3) * dpr;
      P.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, h: h + Math.random() * 40 });
    }
    noelBoum();
  };
  let fin = 0,
    n = 0;
  const T = setInterval(() => (++n > 16 ? clearInterval(T) : fusee()), 650);
  fusee();
  const boucle = () => {
    if (fin) return;
    x.fillStyle = 'rgba(6,8,22,.22)';
    x.fillRect(0, 0, cv.width, cv.height);
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04 * dpr;
      p.vx *= 0.985;
      p.l -= 0.012;
      if (p.l <= 0) {
        P.splice(i, 1);
        continue;
      }
      x.fillStyle = `hsla(${p.h},100%,65%,${p.l})`;
      x.beginPath();
      x.arc(p.x, p.y, 2.2 * dpr, 0, 7);
      x.fill();
    }
    requestAnimationFrame(boucle);
  };
  boucle();
  const ferme = () => {
    fin = 1;
    clearInterval(T);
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
