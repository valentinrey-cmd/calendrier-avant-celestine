/* ---------- ⚡ Panne de courant (mardi 22, 21 h → minuit) : escape game dans le bureau de Pépin ----------
   Plein écran, tout est noir (un peu de lune par la fenêtre) ; la lampe torche suit le doigt / la souris, ses piles s'usent.
   Des éclairs illuminent la pièce de temps en temps (on aperçoit la silhouette du monstre). Bouton 📸 Flash : éclaire
   toute la pièce un instant et fait fuir le monstre (coûte des piles). Bouton 🟣 UV (lampe trouvée dans le tiroir) :
   révèle l'encre invisible sur les murs.
   Énigmes enchaînées : le cadenas du tableau électrique (code à 3 chiffres = l'heure où l'horloge s'est arrêtée,
   le nombre de tasses de café sur le bureau, le nombre de pattes du monstre : il faut l'éclairer pour les compter),
   la clé du tiroir cachée dans la plante (on la secoue), le fusible + la lampe UV dans le tiroir, puis les 3 disjoncteurs
   dans l'ordre écrit à l'encre invisible sur le mur (ordre tiré au hasard, EVPJ.ord). Pépin, coincé dans l'ascenseur,
   parle au talkie-walkie (indices si on bloque). Un monstre poilu avance dans le noir vers Célestine (de plus en plus
   vite, il peut aussi surgir de derrière le bureau) : éclairé, il fige puis s'enfuit ; s'il arrive jusqu'à elle, il vole
   des piles (cœur qui bat, bords rouges quand il est tout près). Pour le plaisir : 5 donuts de Pépin cachés dans le noir
   (EVPDON) et 3 mots d'amour à l'encre invisible (EVPUV). À la fin, les lumières se rallument une à une, le monstre
   enlève sa tête… c'était Valentin déguisé.
   Sons synthétisés : EPS (vent, horloge, tonnerre, pas, grognement, cœur, flash, UV), coupés si le son est désactivé.
   Récompense : 60 ⭐ (+20 si le monstre n'a jamais volé de piles), inchangée. Fait : S.evPanne = jour. État en mémoire : EVPJ. */
const EPW = 900,
  EPH = 760,
  EPQ = 0.7; // le noir est flou : une image de travail plus petite suffit (beaucoup plus fluide sur iPad)
let EVPJ = null;
const evPanneAFaire = () => evt('panne') && S.evPanne != evJour();
// donuts cachés : [x, y] dans la pièce
const EVPDON = [
  [598, 40],
  [118, 262],
  [252, 590],
  [770, 560],
  [470, 600]
];
// encre invisible (lampe UV) : [x, y, angle, texte, taille] ; le 1er est l'ordre des disjoncteurs (rempli au tirage)
const EVPUV = [
  [705, 268, -4, '', 26],
  [445, 664, 0, 'C ♥ V', 40],
  [490, 545, 0, 'Valentin était là 😘', 18],
  [112, 300, 6, 'je t’aime ♥', 20]
];
const EVPDJ = [
  ['💡', 'Lumières'],
  ['🎄', 'Sapin'],
  ['☕', 'Café']
];
function evPanneNouv() {
  const h = 2 + Math.floor(Math.random() * 8),
    n = 2 + Math.floor(Math.random() * 4),
    l = 4 + Math.floor(Math.random() * 5),
    ord = [0, 1, 2].sort(() => Math.random() - 0.5);
  EVPJ = {
    h,
    n,
    l,
    ord,
    bat: 100,
    x: EPW / 2,
    y: EPH / 2,
    pile1: 0,
    cle: 0,
    tiroir: 0,
    fusible: 0,
    uv: 0,
    uvOn: 0,
    pad: 0,
    fin: 0,
    insere: 0,
    dj: [],
    postit: 0,
    vol: 0,
    pause: 0,
    don: [],
    uvVu: [],
    flash: 0,
    eclair: 0,
    prochainEclair: 14 + Math.random() * 10,
    duree: 0,
    dernier: Date.now(),
    m: { x: -120, y: 640, st: 'cache', t: 0, att: 11, peur: 0 },
    pous: Array.from({ length: 44 }, () => [Math.random() * EPW, Math.random() * EPH, (Math.random() - 0.5) * 8, -2 - Math.random() * 6, 0.6 + Math.random() * 1.6]),
    roues: [0, 0, 0]
  };
}
/* ---------- Sons (synthétisés) ---------- */
const EPS = (() => {
  let A = null,
    M = null,
    vent = null;
  const ok = () => S.sound !== false;
  const ctx = () => {
    if (!ok()) return null;
    if (!A) {
      try {
        A = new (window.AudioContext || window.webkitAudioContext)();
        M = A.createGain();
        M.gain.value = 0.5;
        M.connect(A.destination);
      } catch (_) {
        A = null;
      }
    }
    if (A && A.state == 'suspended') A.resume();
    return A;
  };
  const bruit = d => {
    const n = A.createBuffer(1, Math.ceil(A.sampleRate * d), A.sampleRate),
      c = n.getChannelData(0);
    for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1;
    const s = A.createBufferSource();
    s.buffer = n;
    return s;
  };
  const env = (t, a, v, d) => {
    const g = A.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    return g;
  };
  const ton = (f, d, v, type, f2, t0 = 0) => {
    if (!ctx()) return;
    const t = A.currentTime + t0,
      o = A.createOscillator(),
      g = env(t, 0.01, v, d);
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    o.connect(g).connect(M);
    o.start(t);
    o.stop(t + d + 0.05);
  };
  const souffle = (d, v, fq, q, a, t0 = 0, type = 'lowpass') => {
    if (!ctx()) return;
    const t = A.currentTime + t0,
      s = bruit(d),
      f = A.createBiquadFilter(),
      g = env(t, a || 0.01, v, d);
    f.type = type;
    f.frequency.value = fq;
    f.Q.value = q || 1;
    s.connect(f).connect(g).connect(M);
    s.start(t);
  };
  return {
    // le vent dehors, en continu (bruit filtré qui ondule)
    vent() {
      if (!ctx() || vent) return;
      const s = bruit(4),
        f = A.createBiquadFilter(),
        g = A.createGain(),
        l = A.createOscillator(),
        lg = A.createGain();
      s.loop = true;
      f.type = 'bandpass';
      f.frequency.value = 420;
      f.Q.value = 0.7;
      g.gain.value = 0.05;
      l.frequency.value = 0.13;
      lg.gain.value = 220;
      l.connect(lg).connect(f.frequency);
      s.connect(f).connect(g).connect(M);
      s.start();
      l.start();
      vent = [s, l, g];
    },
    stop() {
      try {
        if (vent) vent.forEach(n => n.stop && n.stop());
      } catch (_) {}
      vent = null;
    },
    tic: () => ton(2400, 0.03, 0.03, 'square'),
    pas: () => (souffle(0.12, 0.22, 180, 2, 0.005), ton(70, 0.12, 0.12, 'sine', 45)),
    grogne: () => (ton(85, 0.7, 0.18, 'sawtooth', 60), ton(92, 0.6, 0.1, 'sawtooth', 70, 0.05), souffle(0.6, 0.12, 300, 1, 0.05)),
    rire: () => [0, 0.12, 0.24, 0.36].forEach((t, i) => ton(520 - i * 40, 0.1, 0.12, 'triangle', 380 - i * 30, t)),
    cri: () => (ton(900, 0.35, 0.14, 'sawtooth', 1500), ton(1200, 0.3, 0.08, 'square', 1900, 0.05)),
    coeur: () => (ton(62, 0.14, 0.35, 'sine', 40), ton(58, 0.12, 0.25, 'sine', 38, 0.2)),
    tonnerre: () => (souffle(2.6, 0.5, 160, 0.8, 0.02), souffle(1.2, 0.35, 700, 0.6, 0.005), ton(45, 2, 0.25, 'sine', 30)),
    flash: () => (souffle(0.08, 0.3, 4000, 1, 0.002, 0, 'highpass'), ton(1800, 0.5, 0.06, 'sine', 5200, 0.05)),
    uv: () => ton(110, 0.25, 0.08, 'sawtooth', 120),
    clic: () => souffle(0.04, 0.25, 2500, 4, 0.002, 0, 'bandpass'),
    clac: () => (souffle(0.1, 0.45, 1800, 2, 0.002), ton(140, 0.15, 0.2, 'square', 60)),
    etincelle: () => [0, 0.05, 0.11, 0.16].forEach(t => souffle(0.05, 0.3, 5000, 3, 0.002, t, 'highpass')),
    miam: () => (ton(660, 0.08, 0.1, 'triangle'), ton(880, 0.12, 0.1, 'triangle', 0, 0.08)),
    tiroir: () => (souffle(0.45, 0.22, 900, 0.8, 0.05), ton(180, 0.12, 0.08, 'square', 120, 0.38)),
    cliquetis: () => [0, 0.07, 0.15, 0.22].forEach(t => souffle(0.05, 0.25, 3000, 5, 0.002, t, 'bandpass')),
    vole: () => ton(520, 0.35, 0.08, 'sine', 1400),
    debloque: () => [523, 659, 784].forEach((f, i) => ton(f, 0.25, 0.12, 'triangle', 0, i * 0.09)),
    lumiere: () => [262, 330, 392, 523, 659].forEach((f, i) => ton(f, 0.6, 0.1, 'triangle', 0, i * 0.12)),
    glouglou: () => [0, 0.1, 0.2, 0.32, 0.45].forEach(t => ton(300 + Math.random() * 200, 0.08, 0.06, 'sine', 150, t))
  };
})();
/* ---------- Le décor du bureau de Pépin (repère 900 × 760) ---------- */
function evPanneDecor(J) {
  const tasses = Array.from(
      { length: J.n },
      (_, i) =>
        `<g transform="translate(${318 + i * 36} 402)"><ellipse cx="13" cy="37" rx="15" ry="3.5" fill="#000" opacity=".3"/><path d="M0 2 H26 V28 Q26 37 13 37 Q0 37 0 28 Z" fill="url(#evpTasse)"/><path d="M26 9 Q36 9 36 18 Q36 27 26 25" stroke="#e9e4d8" stroke-width="4" fill="none"/><ellipse cx="13" cy="2.5" rx="13" ry="3.5" fill="#4a2c16"/><path d="M5 12 V26" stroke="#fff" stroke-width="2.5" opacity=".7" stroke-linecap="round"/></g>`
    ).join(''),
    ang = J.h * 30,
    planches = Array.from({ length: 9 }, (_, i) => {
      const x0 = i * 112 - 60,
        x1 = 450 + (x0 - 450) * 1.9;
      return `<path d="M${x0} 576 L${x1} 760" stroke="#4a301b" stroke-width="2"/>`;
    }).join(''),
    donuts = EVPDON.map(
      ([x, y], i) =>
        `<g class="evp2-don" data-d="${i}" transform="translate(${x} ${y})"><ellipse cx="0" cy="8" rx="15" ry="4" fill="#000" opacity=".3"/><circle r="14" fill="#c98a4b"/><circle r="12" fill="${['#ff8fb8', '#7b4a2a', '#fff2c4', '#ff8fb8', '#9ad7ff'][i]}"/><circle r="4.5" fill="#5a3a22"/>${[0, 1, 2, 3, 4, 5]
          .map(k => `<rect x="${Math.cos(k * 1.1) * 8 - 1.5}" y="${Math.sin(k * 1.1) * 8 - 0.8}" width="3" height="1.6" rx=".8" fill="${['#fff', '#3fd77d', '#ffd23f'][k % 3]}" transform="rotate(${k * 47} ${Math.cos(k * 1.1) * 8} ${Math.sin(k * 1.1) * 8})"/>`)
          .join('')}</g>`
    ).join('');
  return `<svg class="evp2-salle" viewBox="0 0 ${EPW} ${EPH}" width="${EPW}" height="${EPH}"><defs>
  <linearGradient id="evpMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d5240"/><stop offset=".7" stop-color="#7d6d50"/><stop offset="1" stop-color="#6a5a40"/></linearGradient>
  <pattern id="evpPap" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M22 6 Q28 16 22 22 Q16 16 22 6 Z M0 28 Q6 38 0 44 M44 28 Q38 38 44 44" fill="#8f7e5c" opacity=".35"/><path d="M0 0 V44" stroke="#000" stroke-opacity=".06" stroke-width="2"/></pattern>
  <linearGradient id="evpLambris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4527"/><stop offset="1" stop-color="#4a2e18"/></linearGradient>
  <linearGradient id="evpSol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a20"/><stop offset="1" stop-color="#7a5030"/></linearGradient>
  <radialGradient id="evpTapis" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#a8323f"/><stop offset=".75" stop-color="#7f1f2b"/><stop offset="1" stop-color="#5a141d"/></radialGradient>
  <linearGradient id="evpBois" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a33"/><stop offset="1" stop-color="#5e3a1e"/></linearGradient>
  <linearGradient id="evpBoisF" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a381c"/><stop offset=".5" stop-color="#6e4626"/><stop offset="1" stop-color="#55341a"/></linearGradient>
  <linearGradient id="evpMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9bec6"/><stop offset=".5" stop-color="#8e949c"/><stop offset="1" stop-color="#6c727a"/></linearGradient>
  <linearGradient id="evpVert" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4e6050"/><stop offset=".5" stop-color="#6a7f6c"/><stop offset="1" stop-color="#4a5a4c"/></linearGradient>
  <linearGradient id="evpCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050c24"/><stop offset="1" stop-color="#1f3466"/></linearGradient>
  <linearGradient id="evpTasse" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#cfc8b8"/></linearGradient>
  <linearGradient id="evpPot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9673f"/><stop offset="1" stop-color="#8e4027"/></linearGradient>
  <radialGradient id="evpLune" cx=".4" cy=".4" r=".6"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#e6dcae"/></radialGradient>
  <linearGradient id="evpRideau" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a1a26"/><stop offset=".3" stop-color="#a62a38"/><stop offset=".6" stop-color="#7a1a26"/><stop offset="1" stop-color="#a62a38"/></linearGradient>
  <filter id="evpFlou"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>
  <rect width="${EPW}" height="576" fill="url(#evpMur)"/><rect width="${EPW}" height="430" fill="url(#evpPap)"/>
  <rect y="430" width="${EPW}" height="132" fill="url(#evpLambris)"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${14 + i * 112}" y="446" width="96" height="102" rx="3" fill="none" stroke="#3a2412" stroke-width="3" opacity=".6"/><path d="M${16 + i * 112} 448 H${108 + i * 112}" stroke="#a07040" stroke-width="1.5" opacity=".5"/>`).join('')}
  <rect y="424" width="${EPW}" height="10" fill="#7a5030"/><rect y="560" width="${EPW}" height="16" fill="#2e1d10"/>
  <rect y="576" width="${EPW}" height="${EPH - 576}" fill="url(#evpSol)"/>${planches}${[600, 640, 690].map(y => `<path d="M0 ${y} H900" stroke="#4a301b" stroke-width="1.5" opacity=".5"/>`).join('')}
  <ellipse cx="450" cy="672" rx="300" ry="62" fill="url(#evpTapis)"/><ellipse cx="450" cy="672" rx="270" ry="50" fill="none" stroke="#e0b25a" stroke-width="3" stroke-dasharray="12 7"/><ellipse cx="450" cy="672" rx="150" ry="26" fill="none" stroke="#e0b25a" stroke-width="2" opacity=".6"/>
  <g><rect x="28" y="44" width="176" height="232" rx="4" fill="#3b2614"/><rect x="40" y="56" width="152" height="204" fill="url(#evpCiel)"/><circle cx="148" cy="98" r="20" fill="url(#evpLune)"/><circle cx="140" cy="93" r="19" fill="#0d1838" opacity=".85"/>${Array.from({ length: 18 }, (_, i) => `<circle cx="${48 + ((i * 37) % 140)}" cy="${66 + ((i * 53) % 170)}" r="${i % 4 ? 1.3 : 2}" fill="#fff" opacity="${0.5 + (i % 3) * 0.2}"/>`).join('')}<path d="M40 228 Q80 214 120 226 Q160 216 192 224 V260 H40 Z" fill="#dfe8f5"/><path d="M60 228 L66 190 L72 228 Z M150 226 L158 182 L166 226 Z" fill="#14233f"/><g>${Array.from({ length: 22 }, (_, i) => `<circle cx="${44 + ((i * 41) % 146)}" cy="${(i * 67) % 200}" r="${1.2 + (i % 3) * 0.6}" fill="#fff"/>`).join('')}</g><path d="M116 56 V260 M40 156 H192" stroke="#3b2614" stroke-width="7"/><rect x="22" y="268" width="188" height="12" rx="3" fill="#5a3a22"/><path d="M18 36 Q40 160 22 290 L64 290 Q74 150 60 36 Z M214 36 Q192 160 210 290 L168 290 Q158 150 172 36 Z" fill="url(#evpRideau)"/><rect x="10" y="30" width="212" height="9" rx="4" fill="#c9a227"/></g>
  <g><circle cx="300" cy="122" r="50" fill="#2e1d10"/><circle cx="300" cy="122" r="44" fill="#6b4527"/><circle cx="300" cy="122" r="38" fill="#fbf5e4"/>${Array.from({ length: 12 }, (_, i) => `<rect x="298.5" y="87" width="3" height="${i % 3 ? 5 : 9}" fill="#333" transform="rotate(${i * 30} 300 122)"/>`).join('')}<text x="300" y="148" font-size="7" font-weight="800" fill="#7a6a5a" text-anchor="middle" font-family="Georgia">PÉPIN &amp; FILS</text><rect x="297" y="98" width="6" height="26" rx="3" fill="#222" transform="rotate(${ang} 300 122)"/><rect x="298.5" y="88" width="3" height="36" rx="1.5" fill="#222"/><circle cx="300" cy="122" r="4" fill="#a3182c"/><path d="M276 96 Q300 84 324 96" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/></g>
  <g><rect x="372" y="42" width="246" height="196" rx="6" fill="#4a2e18"/><rect x="382" y="52" width="226" height="176" fill="#c29660"/>${Array.from({ length: 40 }, (_, i) => `<circle cx="${386 + ((i * 47) % 218)}" cy="${56 + ((i * 29) % 168)}" r="1.4" fill="#8a6234" opacity=".6"/>`).join('')}<g transform="rotate(-5 425 90)"><rect x="396" y="66" width="58" height="46" fill="#fff"/><rect x="400" y="70" width="50" height="32" fill="#6a8fb0"/><circle cx="414" cy="82" r="6" fill="#f2c9a0"/><path d="M406 102 Q414 88 422 102" fill="#2a3a5a"/></g><g transform="rotate(4 486 95)"><rect x="460" y="62" width="52" height="62" fill="#fff"/><rect x="464" y="66" width="44" height="44" fill="#b06a6a"/><text x="486" y="120" font-size="6" text-anchor="middle" fill="#333">SUSPECT ?</text></g><path d="M425 72 L486 66 L440 156 L555 142" stroke="#c8203a" stroke-width="2" fill="none"/><g transform="rotate(-3 440 172)"><rect x="408" y="150" width="64" height="46" fill="#e6e1d0"/><path d="M414 160 H466 M414 168 H460 M414 176 H464 M414 184 H450" stroke="#999" stroke-width="1.5"/></g><g transform="rotate(5 555 172)"><rect x="520" y="138" width="70" height="66" fill="#ffe066"/><path d="M520 138 H590 V146 H520 Z" fill="#f2cf4a"/><path d="M528 158 H580 M528 170 H572 M528 182 H578 M528 194 H560" stroke="#7a6420" stroke-width="2"/></g>${[
    [425, 70],
    [486, 64],
    [440, 152],
    [555, 140]
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#c8203a"/><circle cx="${x - 1}" cy="${y - 1}" r="1.5" fill="#fff" opacity=".6"/>`)
    .join('')}</g>
  <g><rect x="634" y="56" width="108" height="150" fill="#f3e6c4"/><rect x="634" y="56" width="108" height="24" fill="#a3182c"/><text x="688" y="73" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">EMPLOYÉ DU MOIS</text><circle cx="688" cy="128" r="32" fill="#2a8f4a"/><circle cx="688" cy="134" r="23" fill="#f2c9a0"/><path d="M664 122 L688 92 L712 122 Z" fill="#2a8f4a"/><circle cx="688" cy="92" r="5" fill="#fff"/><circle cx="680" cy="130" r="3" fill="#222"/><circle cx="696" cy="130" r="3" fill="#222"/><path d="M680 142 Q688 148 696 142" stroke="#222" stroke-width="2" fill="none"/><text x="688" y="182" font-size="12" font-weight="800" fill="#3a2a1a" text-anchor="middle">PÉPIN</text><text x="688" y="197" font-size="8.5" fill="#6a5a4a" text-anchor="middle">(seul candidat)</text><path d="M634 56 L742 206 M742 56 L634 206" stroke="#000" opacity=".04" stroke-width="40"/></g>
  <g class="evp2-boite"><rect x="752" y="112" width="126" height="196" rx="8" fill="#5a5f67"/><rect x="756" y="116" width="118" height="188" rx="7" fill="url(#evpMetal)"/><rect x="764" y="124" width="102" height="172" rx="4" fill="none" stroke="#5a5f67" stroke-width="2"/><path d="M800 150 L790 176 H804 L794 204 L820 168 H806 L816 150 Z" fill="#ffd23f" stroke="#222" stroke-width="2"/><text x="815" y="236" font-size="12" font-weight="900" fill="#333" text-anchor="middle">DANGER</text><text x="815" y="252" font-size="8" font-weight="700" fill="#444" text-anchor="middle">HAUTE TENSION</text><path d="M770 280 H860" stroke="#5a5f67" stroke-width="2" stroke-dasharray="4 4"/><g class="evp2-cad"><path d="M856 196 Q856 176 868 176 Q880 176 880 196" stroke="#666" stroke-width="5" fill="none"/><rect x="849" y="194" width="38" height="34" rx="6" fill="#c9a227"/><rect x="849" y="194" width="38" height="8" rx="4" fill="#e3c14a"/><circle cx="868" cy="211" r="4" fill="#5a4a10"/><rect x="866.5" y="211" width="3" height="8" fill="#5a4a10"/></g><path d="M815 308 V330 Q815 340 805 340 H760" stroke="#222" stroke-width="5" fill="none"/></g>
  <g><path d="M450 0 V58" stroke="#222" stroke-width="3"/><path d="M412 92 Q450 48 488 92 Z" fill="#3c3f46"/><ellipse cx="450" cy="92" rx="38" ry="7" fill="#22252b"/><ellipse class="evp2-ampoule" cx="450" cy="94" rx="12" ry="7" fill="#5c5a4c"/></g>
  <g><rect x="34" y="316" width="122" height="256" rx="4" fill="url(#evpVert)"/>${[0, 1, 2].map(i => `<rect x="44" y="${328 + i * 80}" width="102" height="72" rx="3" fill="#6f8271" stroke="#4a5a4c" stroke-width="2"/><rect x="78" y="${356 + i * 80}" width="34" height="10" rx="4" fill="#d7ddd7"/><rect x="84" y="${340 + i * 80}" width="22" height="9" fill="#f3efe0"/>`).join('')}<g class="evp2-pile1"><rect x="70" y="291" width="44" height="24" rx="5" fill="#2a2a2a"/><rect x="70" y="291" width="18" height="24" rx="5" fill="#c9a227"/><rect x="114" y="297" width="5" height="12" rx="1" fill="#aaa"/><text x="98" y="307" font-size="9" font-weight="900" fill="#fff" text-anchor="middle">+</text></g></g>
  <g class="evp2-plante"><path d="M226 470 Q160 400 186 322 Q214 390 226 450 Q230 360 272 312 Q264 400 236 462 Q296 418 316 374 Q296 452 240 476 Z" fill="#2f7a3f"/><path d="M226 470 Q196 420 210 364 M236 462 Q252 398 266 344 M240 470 Q280 440 300 396" stroke="#1f5a2c" stroke-width="3" fill="none"/><path d="M200 380 Q186 350 196 330 M262 340 Q272 326 268 314" stroke="#4aa35c" stroke-width="2" fill="none"/><path d="M190 470 H272 L262 572 H200 Z" fill="url(#evpPot)"/><rect x="184" y="462" width="94" height="17" rx="5" fill="#d27a4f"/><path d="M206 500 H256" stroke="#fff" stroke-width="2" opacity=".2"/></g>
  <g><ellipse cx="490" cy="572" rx="230" ry="10" fill="#000" opacity=".35"/><rect x="282" y="436" width="416" height="26" rx="5" fill="url(#evpBois)"/><rect x="282" y="436" width="416" height="5" rx="2" fill="#a06a3c"/><rect x="296" y="462" width="388" height="104" fill="url(#evpBoisF)"/><rect x="306" y="472" width="230" height="84" rx="3" fill="none" stroke="#4a2e18" stroke-width="2" opacity=".6"/><rect x="556" y="476" width="114" height="52" rx="4" fill="#1a0f06"/><g class="evp2-tir"><rect x="556" y="476" width="114" height="52" rx="4" fill="#7a4e2c" stroke="#4a2e18" stroke-width="2"/><rect x="560" y="470" width="106" height="8" fill="#3a2412" class="evp2-tirb"/><rect x="596" y="496" width="34" height="7" rx="3" fill="#c9a227"/><circle cx="613" cy="512" r="3.5" fill="#2a1a0a"/></g><rect x="304" y="566" width="20" height="10" fill="#2e1d10"/><rect x="656" y="566" width="20" height="10" fill="#2e1d10"/>${tasses}<g transform="rotate(-4 500 420)"><rect x="466" y="410" width="58" height="30" fill="#e8e3d3"/><rect x="470" y="404" width="58" height="30" fill="#f4f0e3"/><path d="M476 412 H520 M476 418 H514 M476 424 H518" stroke="#aaa" stroke-width="1.2"/></g><g class="evp2-lampe"><ellipse cx="630" cy="438" rx="22" ry="5" fill="#2a5a3a"/><path d="M630 436 V398" stroke="#2a5a3a" stroke-width="5"/><path d="M606 402 H654 L642 372 H618 Z" fill="#2f7a4c"/><path d="M618 372 H642" stroke="#4aa35c" stroke-width="2"/></g><g transform="translate(560 420)"><circle r="12" fill="#e28aa8"/><circle r="4" fill="#7a4e2c"/></g></g>
  <g><rect x="708" y="456" width="120" height="110" fill="url(#evpBoisF)"/><rect x="708" y="456" width="120" height="8" fill="#8a5a33"/><rect x="722" y="350" width="92" height="108" rx="8" fill="#26272d"/><rect x="722" y="350" width="92" height="14" rx="7" fill="#3a3b43"/><rect x="732" y="368" width="72" height="30" rx="4" fill="#a3182c"/><text x="768" y="389" font-size="12" font-weight="900" fill="#fff" text-anchor="middle">PÉPIN</text><rect x="750" y="410" width="36" height="10" rx="2" fill="#111"/><g class="evp2-vap" opacity="0"><path d="M762 416 Q756 400 764 388 Q772 376 764 362" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><path d="M774 416 Q780 400 772 386" stroke="#fff" stroke-width="2.5" fill="none" opacity=".5"/></g><path d="M756 428 H780 V452 Q780 456 776 456 H760 Q756 456 756 452 Z" fill="#f4f1ea"/><circle class="evp2-ledcafe" cx="800" cy="412" r="4" fill="#3a1010"/></g>
  <g class="evp2-sapin"><path d="M864 404 L838 452 H852 L828 500 H846 L822 548 H906 L882 500 H900 L876 452 H890 Z" fill="#1f6a3a"/><rect x="856" y="548" width="16" height="22" fill="#6b4527"/><path d="M864 396 l4 9 l10 1 l-8 6 l3 10 l-9 -6 l-9 6 l3 -10 l-8 -6 l10 -1 z" fill="#ffd23f"/><g class="evp2-guir">${[
    [848, 446],
    [866, 458],
    [880, 448],
    [838, 494],
    [858, 506],
    [884, 496],
    [832, 540],
    [852, 552],
    [874, 544],
    [896, 538]
  ]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="4" fill="${['#ff4d6a', '#ffd23f', '#5ac8ff', '#3fd77d'][i % 4]}"/>`)
    .join('')}</g></g>
  ${donuts}
  </svg>`;
}
/* ---------- Le monstre : grosse boule de poils violette ; la tête est un costume (à la fin, Valentin l'enlève) ---------- */
function evPanneMonstre(l) {
  const poils = (cx, cy, rx, ry, n, r0, r1, c) =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2,
          r = i % 2 ? r0 : r1;
        return `${cx + Math.cos(a) * rx * r},${cy + Math.sin(a) * ry * r}`;
      }).join(' '),
    pattes = Array.from({ length: l }, (_, i) => {
      const x = 30 + (i * 90) / Math.max(1, l - 1);
      return `<g class="evp2-pat" style="animation-delay:${(i % 2) * -0.18}s"><path d="M${x} 112 Q${x + (i % 2 ? 7 : -7)} 128 ${x} 138" stroke="#3e1a66" stroke-width="10" stroke-linecap="round" fill="none"/><ellipse cx="${x}" cy="140" rx="9" ry="4.5" fill="#2a0f4a"/><path d="M${x - 6} 141 v3 M${x} 142 v3 M${x + 6} 141 v3" stroke="#e8dcff" stroke-width="1.6" stroke-linecap="round"/></g>`;
    }).join('');
  return `<svg viewBox="0 0 150 150" width="150" height="150" overflow="visible"><defs><radialGradient id="evpPoil" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#a06ee0"/><stop offset=".6" stop-color="#6b35a8"/><stop offset="1" stop-color="#3e1a66"/></radialGradient><radialGradient id="evpTeteG" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#b384ee"/><stop offset=".7" stop-color="#7a40bd"/><stop offset="1" stop-color="#4a2373"/></radialGradient><radialGradient id="evpOeil" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dcd2ff"/></radialGradient></defs>
  <ellipse cx="75" cy="144" rx="66" ry="9" fill="#000" opacity=".4"/>${pattes}
  <polygon points="${poils(75, 88, 62, 50, 56, 0.9, 1.04)}" fill="#3e1a66"/><polygon points="${poils(75, 86, 58, 46, 48, 0.88, 1)}" fill="url(#evpPoil)"/>
  <ellipse cx="75" cy="98" rx="32" ry="22" fill="#c9a8f0" opacity=".85"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${54 + i * 5} ${86 + (i % 2) * 4} q2 -5 4 0" stroke="#9a72d4" stroke-width="1.5" fill="none"/>`).join('')}
  <g class="evp2-bras"><path d="M16 84 Q-2 70 6 52" stroke="#4a2373" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="6" cy="50" r="8" fill="#6b35a8"/><path d="M134 84 Q152 70 144 52" stroke="#4a2373" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="144" cy="50" r="8" fill="#6b35a8"/></g>
  <g class="evp2-tete"><path d="M46 34 L34 2 L60 28 Z M104 34 L116 2 L90 28 Z" fill="#ffd76a"/><path d="M40 20 L34 2 L46 16 Z M110 20 L116 2 L104 16 Z" fill="#fff4c2"/><polygon points="${poils(75, 54, 50, 40, 40, 0.92, 1.05)}" fill="url(#evpTeteG)"/>
  <g class="evp2-o"><ellipse cx="57" cy="48" rx="15" ry="16" fill="url(#evpOeil)"/><ellipse cx="93" cy="48" rx="15" ry="16" fill="url(#evpOeil)"/><g class="evp2-pu"><circle cx="58" cy="50" r="7" fill="#1a0a2a"/><circle cx="55" cy="46" r="2.4" fill="#fff"/></g><g class="evp2-pu"><circle cx="94" cy="50" r="7" fill="#1a0a2a"/><circle cx="91" cy="46" r="2.4" fill="#fff"/></g><path class="evp2-pau" d="M42 40 Q57 30 72 40 M78 40 Q93 30 108 40" stroke="#4a2373" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  <path d="M50 70 Q75 92 100 70 Q75 80 50 70 Z" fill="#2a0a1e"/><path d="M58 73 L62 81 L66 75 M84 75 L88 81 L92 73" fill="#fff"/><ellipse cx="75" cy="82" rx="8" ry="3" fill="#ff7aa8" opacity=".8"/><circle cx="40" cy="64" r="6" fill="#ff8fc8" opacity=".45"/><circle cx="110" cy="64" r="6" fill="#ff8fc8" opacity=".45"/></g></svg><img class="evp2-val" src="${VIMG.v}" alt="">`;
}
/* ---------- Ouverture du jeu ---------- */
function evPanneJeu() {
  if (document.getElementById('evp2')) return;
  closePop();
  if (!EVPJ) evPanneNouv();
  const J = EVPJ;
  J.pause = 0;
  const o = document.createElement('div');
  o.id = 'evp2';
  o.innerHTML = `<div class="evp2-hud"><b class="evp2-tit">⚡ Panne de courant</b><span class="evp2-bat" title="Piles de la lampe"><i></i></span><span class="evp2-inv"></span><span class="evp2-dons" title="Donuts de Pépin retrouvés"></span><button class="evp2-tard">Plus tard</button></div><div class="evp2-but"></div>
  <div class="evp2-zone"><div class="evp2-w">${evPanneDecor(J)}<div class="evp2-mon">${evPanneMonstre(J.l)}</div><div class="evp2-lum"><i class="l1"></i><i class="l2"></i><i class="l3"></i></div><canvas class="evp2-noir"></canvas><div class="evp2-yeux"><i></i><i></i></div><div class="evp2-fx"></div><div class="evp2-main"><svg viewBox="0 0 120 200" width="120" height="200"><defs><linearGradient id="evpTorche" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2d33"/><stop offset=".5" stop-color="#5a6070"/><stop offset="1" stop-color="#2a2d33"/></linearGradient></defs><path d="M38 200 L44 122 Q60 108 76 122 L82 200 Z" fill="#a3182c"/><path d="M38 132 Q60 114 82 132 L82 146 Q60 130 38 146 Z" fill="#fff"/><ellipse cx="60" cy="104" rx="23" ry="21" fill="#f2c9a0"/><path d="M40 100 Q44 90 52 94 M80 100 Q76 90 68 94" stroke="#d9a87e" stroke-width="3" fill="none"/><rect x="47" y="30" width="26" height="78" rx="6" fill="url(#evpTorche)"/><rect x="42" y="12" width="36" height="26" rx="7" fill="#6a7080"/><ellipse cx="60" cy="13" rx="16" ry="5.5" fill="#fff6c8"/><rect x="55" y="56" width="10" height="16" rx="3" fill="#ffd23f"/><path d="M47 44 H73 M47 84 H73" stroke="#1a1c20" stroke-width="2"/></svg></div>${[
    ['horloge', 250, 70, 100, 104],
    ['postit', 372, 42, 246, 196],
    ['affiche', 634, 56, 108, 150],
    ['boite', 752, 112, 140, 196],
    ['classeur', 34, 286, 122, 286],
    ['plante', 176, 312, 142, 260],
    ['tiroir', 552, 472, 122, 60],
    ['tasses', 300, 396, 170, 50],
    ['cafe', 708, 350, 120, 216],
    ['fenetre', 22, 40, 196, 240],
    ['lampe', 600, 366, 70, 74],
    ['sapin', 820, 392, 80, 180],
    ['plafo', 400, 40, 100, 60]
  ]
    .map(([k, x, y, w, h]) => `<button class="evp2-h" data-h="${k}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" aria-label="${k}"></button>`)
    .join('')}${EVPDON.map(([x, y], i) => `<button class="evp2-h evp2-hd" data-don="${i}" style="left:${x - 24}px;top:${y - 24}px;width:48px;height:48px" aria-label="donut"></button>`).join('')}<div class="evp2-bul" hidden></div><div class="evp2-cle" hidden>🔑</div></div><div class="evp2-peur"></div></div>
  <div class="evp2-outils"><button class="evp2-bflash">📸<small>Flash</small></button><button class="evp2-buv" hidden>🟣<small>Lampe UV</small></button></div>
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
  if (J.tiroir) o.querySelector('.evp2-tir').classList.add('ouvre');
  J.don.forEach(i => o.querySelector(`.evp2-don[data-d="${i}"]`).remove());
  EVPUV[0][3] = J.ord.map(i => EVPDJ[i][0]).join(' → ');
  evPanneTaille();
  addEventListener('resize', evPanneTaille);
  const w = o.querySelector('.evp2-w'),
    bouge = e => {
      const r = w.getBoundingClientRect();
      J.tx = Math.max(0, Math.min(EPW, (e.clientX - r.left) / J.k));
      J.ty = Math.max(0, Math.min(EPH, (e.clientY - r.top) / J.k));
      if (e.type == 'pointerdown' && e.pointerType != 'mouse') (J.x = J.tx), (J.y = J.ty);
    };
  o.addEventListener('pointermove', bouge);
  o.addEventListener('pointerdown', e => {
    EPS.vent();
    if (e.target.closest('.evp2-hud,.evp2-outils,.evp2-pan,.evp2-talk')) return;
    bouge(e);
    const fx = o.querySelector('.evp2-fx'),
      r = document.createElement('i');
    r.className = 'evp2-onde';
    r.style.left = J.x + 'px';
    r.style.top = J.y + 'px';
    fx.appendChild(r);
    setTimeout(() => r.remove(), 600);
  });
  o.querySelectorAll('.evp2-h[data-h]').forEach(b => (b.onclick = () => evPanneTouche(b.dataset.h)));
  o.querySelectorAll('.evp2-hd').forEach(b => (b.onclick = () => evPanneDonut(+b.dataset.don)));
  o.querySelector('.evp2-tard').onclick = () => evPanneQuitte();
  o.querySelector('.evp2-bflash').onclick = () => evPanneFlash();
  o.querySelector('.evp2-buv').onclick = () => evPanneUV();
  J.clavier = e => {
    if (e.key == 'f' || e.key == 'F') evPanneFlash();
    if ((e.key == 'u' || e.key == 'U') && J.uv) evPanneUV();
  };
  addEventListener('keydown', J.clavier);
  evPanneHud();
  if (!J.intro) {
    J.intro = 1;
    o.classList.add('flic');
    try {
      SFX('bad');
    } catch (_) {}
    evPanneTalk('Kshhh… Célestine ? Ici Pépin. Je suis coincé dans l’ascenseur ! Le tableau électrique est dans mon bureau, sur le mur de droite. Kshhh…', 6500);
    setTimeout(() => evPanneTalk('Kshhh… Ah, et… si tu vois des yeux qui brillent dans le noir, éclaire-les. Il déteste ça. Ton flash 📸 aussi, mais ça use les piles. Kshhh.', 7000), 7500);
    setTimeout(() => evPanneTalk('Kshhh… Au fait, j’ai caché 5 donuts dans le bureau. Si tu les trouves… ne les mange pas. Kshhh.', 6000), 16500);
    slog('⚡', 'Panne de courant : l’escape game commence');
  }
  J.t0 = performance.now();
  requestAnimationFrame(evPanneBoucle2);
}
function evPanneTaille() {
  const o = document.getElementById('evp2');
  if (!o) return;
  // la pièce remplit toute la hauteur ; si elle est plus large que l'écran, la caméra suit la lampe (evPanneCam)
  const z = o.querySelector('.evp2-zone').getBoundingClientRect(),
    J = EVPJ,
    k = Math.min(z.height / EPH, Math.max(z.width / EPW, z.width / 430));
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
  if (EVPJ && EVPJ.clavier) removeEventListener('keydown', EVPJ.clavier);
  EPS.stop();
  document.body.classList.remove('evjeu');
  if (!fini) toast('🔦 Le commissariat est toujours dans le noir… (bouton « 🔦 Rallumer la lumière »)');
  try {
    render();
  } catch (_) {}
}
/* ---------- La boucle : piles, éclairs, monstre, horloge, noir ---------- */
function evPanneBoucle2(t) {
  const o = document.getElementById('evp2'),
    J = EVPJ;
  if (!o || !J) return;
  const dt = Math.min(0.1, (t - J.t0) / 1000);
  J.t0 = t;
  if (!J.pause && !J.fin && !document.hidden) {
    J.duree += dt;
    J.bat = Math.max(0, J.bat - (dt / 2.4) * (J.uvOn ? 1.8 : 1));
    evPanneMonstreMaj(dt);
    // un éclair de temps en temps
    J.prochainEclair -= dt;
    if (J.prochainEclair <= 0) {
      J.prochainEclair = 18 + Math.random() * 22;
      evPanneEclair();
    }
    // le tic-tac de l'horloge… qui est arrêtée (c'est une autre horloge, quelque part)
    J.tic = (J.tic || 0) + dt;
    if (J.tic > 1) {
      J.tic = 0;
      EPS.tic();
    }
    if (Date.now() - J.dernier > 40000) {
      J.dernier = Date.now();
      evPanneIndice();
    }
  }
  // la lampe suit le doigt en douceur (pas de saccades)
  if (J.tx != null) {
    const f = Math.min(1, dt * 16);
    J.x += (J.tx - J.x) * f;
    J.y += (J.ty - J.y) * f;
  }
  J.flash = Math.max(0, J.flash - dt * 2.2);
  J.eclair = Math.max(0, J.eclair - dt * 1.6);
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
  // tremblement quand le monstre vole les piles ou au tonnerre
  const tr = J.tremble > 0 ? (J.tremble -= 1) && Math.sin(J.tremble * 1.7) * 6 : 0;
  w.style.transform = `translate(${J.ox + tr}px,${J.oy}px) scale(${J.k})`;
}
const evPanneR = () => (EVPJ.bat <= 0 ? 42 : 60 + (100 * EVPJ.bat) / 100) * (EVPJ.uvOn ? 0.8 : 1);
function evPanneEclair() {
  const J = EVPJ,
    o = document.getElementById('evp2');
  J.eclair = 1;
  J.tremble = 18;
  EPS.tonnerre();
  if (J.m.st == 'approche') {
    J.m.st = 'fige';
    J.m.t = 0;
  }
  if (!J.ditEclair) {
    J.ditEclair = 1;
    setTimeout(() => evPanneTalk('Kshhh… C’était un éclair ?! Ou… tu as vu quelque chose bouger, toi aussi ? Kshhh.', 4500), 1400);
  }
}
function evPanneFlash() {
  const J = EVPJ;
  if (!J || J.pause || J.fin) return;
  if (J.bat < 8) return toast('📸 Plus assez de piles pour le flash…');
  if (performance.now() - (J.flashT || 0) < 2500) return;
  J.flashT = performance.now();
  J.flash = 1;
  J.bat = Math.max(0, J.bat - 15);
  EPS.flash();
  const m = J.m;
  if (m.st == 'approche' || m.st == 'fige' || m.st == 'peek') {
    m.st = 'fige';
    m.t = 0.5;
    evPanneBulle(['AAAH MES YEUX !', 'Pas les photos !!', 'Sans flash, merci !'][Math.floor(Math.random() * 3)], 1200);
  }
  J.dernier = Date.now();
}
function evPanneUV() {
  const J = EVPJ,
    o = document.getElementById('evp2');
  if (!J || !J.uv || J.fin) return;
  J.uvOn = !J.uvOn;
  EPS.uv();
  o.classList.toggle('uv', !!J.uvOn);
  o.querySelector('.evp2-buv').classList.toggle('on', !!J.uvOn);
  if (J.uvOn && !J.ditUV) {
    J.ditUV = 1;
    evPanneTalk('Kshhh… La lampe UV ! L’ordre des disjoncteurs est écrit à l’encre invisible… sur le mur, près du tableau. Kshhh.', 6000);
  }
}
function evPanneNoir(t) {
  const J = EVPJ,
    g = J.g;
  if (J.allume) return;
  const lum = Math.max(J.flash, J.eclair * (0.6 + 0.4 * Math.abs(Math.sin(t / 40)))),
    R = evPanneR() * (J.bat <= 0 && Math.sin(t / 60) > 0.6 ? 0.5 : 1) * (J.bat > 0 && J.bat < 15 && Math.sin(t / 37) > 0.85 ? 0.7 : 1) * (1 + Math.sin(t / 170) * 0.015);
  g.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, EPW, EPH);
  g.fillStyle = `rgba(3,4,14,${0.958 * (1 - lum * 0.85)})`;
  g.fillRect(0, 0, EPW, EPH);
  g.globalCompositeOperation = 'destination-out';
  const trou = (x, y, r, f, dur) => {
    const d = g.createRadialGradient(x, y, r * (dur || 0.1), x, y, r);
    d.addColorStop(0, `rgba(0,0,0,${f})`);
    d.addColorStop(0.55, `rgba(0,0,0,${f * 0.9})`);
    d.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = d;
    g.beginPath();
    g.arc(x, y, r, 0, 7);
    g.fill();
  };
  // la lune : la fenêtre et un rayon pâle sur le sol
  trou(116, 150, 95, 0.4);
  g.fillStyle = 'rgba(0,0,0,.13)';
  g.beginPath();
  g.moveTo(40, 260);
  g.lineTo(192, 260);
  g.lineTo(420, 740);
  g.lineTo(150, 760);
  g.fill();
  // la lampe torche
  trou(J.x, J.y, R, 1, 0.25);
  const hx = 450,
    hy = EPH + 20,
    a = Math.atan2(J.y - hy, J.x - hx),
    px = Math.cos(a + Math.PI / 2) * R * 0.8,
    py = Math.sin(a + Math.PI / 2) * R * 0.8;
  const fs = g.createLinearGradient(hx, hy, J.x, J.y);
  fs.addColorStop(0, 'rgba(0,0,0,.45)');
  fs.addColorStop(1, 'rgba(0,0,0,.18)');
  g.fillStyle = fs;
  g.beginPath();
  g.moveTo(hx - Math.cos(a + Math.PI / 2) * 12, hy - Math.sin(a + Math.PI / 2) * 12);
  g.lineTo(J.x - px, J.y - py);
  g.lineTo(J.x + px, J.y + py);
  g.lineTo(hx + Math.cos(a + Math.PI / 2) * 12, hy + Math.sin(a + Math.PI / 2) * 12);
  g.fill();
  const mn = document.querySelector('#evp2 .evp2-main');
  if (mn) mn.style.transform = `translate(${hx - 60}px,${EPH - 150}px) rotate(${(a * 180) / Math.PI + 90}deg)`;
  g.globalCompositeOperation = 'source-over';
  // la couleur de la lumière : chaude, ou violette en UV, avec un bord plus clair
  const h = g.createRadialGradient(J.x, J.y, 0, J.x, J.y, R);
  if (J.uvOn) {
    h.addColorStop(0, 'rgba(120,40,255,.32)');
    h.addColorStop(0.8, 'rgba(90,20,200,.22)');
    h.addColorStop(1, 'rgba(60,0,160,0)');
  } else {
    h.addColorStop(0, 'rgba(255,236,190,.16)');
    h.addColorStop(0.75, 'rgba(255,214,150,.06)');
    h.addColorStop(0.9, 'rgba(255,230,180,.12)');
    h.addColorStop(1, 'rgba(255,228,170,0)');
  }
  g.fillStyle = h;
  g.beginPath();
  g.arc(J.x, J.y, R, 0, 7);
  g.fill();
  // l'encre invisible : visible seulement dans la lumière UV
  if (J.uvOn)
    EVPUV.forEach(([x, y, ang, txt, sz], i) => {
      const d = Math.hypot(x - J.x, y - J.y);
      if (d > R + 60) return;
      const f = Math.max(0, 1 - d / (R + 20));
      if (f > 0.55 && !J.uvVu.includes(i)) {
        J.uvVu.push(i);
        if (i == 0) {
          EPS.debloque();
          toast('🟣 L’ordre des disjoncteurs apparaît sur le mur : ' + txt);
          J.ordVu = 1;
          evPanneHud();
        } else {
          EPS.miam();
          toast(['', '💜 Un message caché sur le tapis…', '💜 Quelqu’un a écrit sur le bureau…', '💜 Un mot doux sous la fenêtre…'][i]);
        }
      }
      g.save();
      g.translate(x, y);
      g.rotate((ang * Math.PI) / 180);
      g.font = `800 ${sz}px "Comic Sans MS", "Chalkboard SE", system-ui`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.shadowColor = '#c9ff3a';
      g.shadowBlur = 14;
      g.fillStyle = `rgba(214,255,120,${f})`;
      g.fillText(txt, 0, 0);
      g.restore();
    });
  // le flash de l'appareil photo / l'éclair : teinte froide
  if (lum > 0) {
    g.fillStyle = J.flash >= J.eclair ? `rgba(255,255,255,${J.flash * 0.25})` : `rgba(180,200,255,${lum * 0.18})`;
    g.fillRect(0, 0, EPW, EPH);
  }
  // la poussière qui flotte dans la lumière
  J.pous.forEach(p => {
    p[0] = (p[0] + p[2] * 0.03 + EPW) % EPW;
    p[1] = (p[1] + p[3] * 0.03 + EPH) % EPH;
    const d = Math.hypot(p[0] - J.x, p[1] - J.y);
    if (d < R) {
      g.fillStyle = J.uvOn ? `rgba(200,160,255,${0.5 * (1 - d / R)})` : `rgba(255,240,200,${0.55 * (1 - d / R)})`;
      g.beginPath();
      g.arc(p[0], p[1], p[4], 0, 7);
      g.fill();
    }
  });
}
/* ---------- Le monstre : il attend caché, avance dans le noir vers Célestine (en bas de l'écran), fige puis fuit si on l'éclaire.
   Parfois, il surgit de derrière le bureau (« peek ») : seuls ses yeux et le haut de sa tête dépassent. ---------- */
const EVPCACHE = [
  [-120, 640],
  [1020, 640],
  [1020, 420],
  [-120, 430]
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
    eclaire = Math.hypot(J.x - m.x, J.y - (m.y - 70)) < evPanneR() * 0.9 || J.flash > 0.5,
    vit = 34 + Math.min(32, J.duree / 8);
  m.t += dt;
  if (m.st == 'cache' && m.t > m.att) {
    m.t = 0;
    if (Math.random() < 0.3) {
      // il surgit de derrière le bureau
      m.st = 'peek';
      m.x = 330 + Math.random() * 300;
      m.y = 540;
      EPS.grogne();
    } else {
      const p = EVPCACHE[Math.floor(Math.random() * 4)];
      m.x = p[0];
      m.y = p[1];
      m.st = 'approche';
      EPS.grogne();
    }
  } else if (m.st == 'peek') {
    m.y = Math.max(486, m.y - dt * 120);
    if (eclaire) {
      m.st = 'fige';
      m.t = 0;
    } else if (m.t > 2.2) {
      // il sort de sa cachette et fonce vers elle
      m.st = 'approche';
      m.y = 600;
      m.t = 0;
    }
  } else if (m.st == 'approche') {
    m.pas = (m.pas || 0) + dt;
    if (m.pas > 0.42) {
      m.pas = 0;
      EPS.pas();
    }
    if (eclaire) {
      m.st = 'fige';
      m.t = 0;
      evPanneBulle(['Grrr ?!', 'Hein ?!', 'Oups.', 'Je… passais par là.', 'C’est pas moi !'][Math.floor(Math.random() * 5)], 1000);
    } else if (vers(450, 735, vit)) {
      J.bat = Math.max(0, J.bat - 35);
      J.vol++;
      J.tremble = 24;
      evPanneBulle(['Hihihi ! Tes piles ! 🔋', 'Miam, des piles !', 'Merci pour les piles 😈'][Math.floor(Math.random() * 3)], 1600);
      EPS.rire();
      el.classList.add('rit');
      setTimeout(() => el.classList.remove('rit'), 900);
      evPanneTalk('Kshhh… Il t’a piqué tes piles ? Il fait toujours ça. Éclaire-le dès que tu vois ses yeux ! Kshhh.', 4500);
      m.st = 'fuit';
      m.cible = EVPCACHE[Math.floor(Math.random() * 4)];
    }
  } else if (m.st == 'fige' && m.t > 0.75) {
    m.st = 'fuit';
    m.peur++;
    m.cible = EVPCACHE.slice().sort((a, b) => Math.hypot(b[0] - J.x, b[1] - J.y) - Math.hypot(a[0] - J.x, a[1] - J.y))[0];
    evPanneBulle(['IIIIK ! LA LUMIÈRE !', 'Je fonds, je fonds !', 'Maman !!', 'Ça pique les yeux !'][Math.floor(Math.random() * 4)], 1100);
    EPS.cri();
    evPannePouf(m.x, m.y);
  } else if (m.st == 'fuit' && vers(m.cible[0], m.cible[1], 280)) {
    m.st = 'cache';
    m.t = 0;
    m.att = Math.max(5, 10 + Math.random() * 7 - J.duree / 40);
  }
  const ech = 0.82 + (m.y - 420) / 900;
  el.style.transform = `translate(${m.x - 75}px,${m.y - 150}px) scale(${ech})` + (m.st == 'fige' ? ' scale(1.05,.95)' : '');
  el.classList.toggle('marche', m.st == 'approche' || m.st == 'fuit');
  el.classList.toggle('peek', m.st == 'peek');
  el.classList.toggle('fige', m.st == 'fige');
  y.style.transform = `translate(${m.x - 75}px,${m.y - 150}px) scale(${ech})`;
  y.classList.toggle('cache', m.st == 'cache' && m.t > 1);
  // ses pupilles suivent la lampe
  const a = Math.atan2(J.y - (m.y - 100), J.x - m.x);
  el.querySelectorAll('.evp2-pu').forEach(p => p.setAttribute('transform', `translate(${Math.cos(a) * 4} ${Math.sin(a) * 4})`));
  // la peur : bords rouges et cœur qui bat quand il est tout près sans être éclairé
  const pres = m.st == 'approche' ? Math.max(0, 1 - Math.hypot(m.x - 450, m.y - 735) / 360) : 0;
  o.querySelector('.evp2-peur').style.opacity = pres.toFixed(2);
  if (pres > 0.15) {
    J.coeur = (J.coeur || 0) + dt;
    if (J.coeur > 1.1 - pres * 0.6) {
      J.coeur = 0;
      EPS.coeur();
    }
  }
}
function evPannePouf(x, y, ic) {
  const fx = document.querySelector('#evp2 .evp2-fx');
  if (!fx) return;
  for (let i = 0; i < 12; i++) {
    const f = document.createElement('i'),
      a = (i / 12) * Math.PI * 2;
    f.className = ic ? 'evp2-coeur' : 'evp2-pouf';
    if (ic) f.textContent = ic;
    f.style.left = x + 'px';
    f.style.top = y - (ic ? 90 : 0) + 'px';
    f.style.setProperty('--dx', Math.cos(a) * (ic ? 130 : 80) + 'px');
    f.style.setProperty('--dy', Math.sin(a) * (ic ? 95 : 28) - (ic ? 40 : 12) + 'px');
    fx.appendChild(f);
    setTimeout(() => f.remove(), 1300);
  }
}
// des objets qui sautent d'un endroit de la pièce (tiroir, classeur) et filent vers le haut
function evPanneVole(ics, x, y) {
  const fx = document.querySelector('#evp2 .evp2-fx');
  if (!fx) return;
  EPS.vole();
  ics.forEach((ic, i) => {
    const f = document.createElement('i');
    f.className = 'evp2-vole';
    f.textContent = ic;
    f.style.left = x + 'px';
    f.style.top = y + 'px';
    f.style.setProperty('--dx', (i - (ics.length - 1) / 2) * 70 + 'px');
    f.style.animationDelay = i * 0.09 + 's';
    fx.appendChild(f);
    setTimeout(() => f.remove(), 1500 + i * 90);
  });
}
function evPanneBulle(t, ms) {
  const b = document.querySelector('.evp2-bul'),
    m = EVPJ.m;
  if (!b) return;
  b.textContent = t;
  b.style.left = Math.max(10, Math.min(EPW - 240, m.x - 60)) + 'px';
  b.style.top = Math.max(10, m.y - (EVPJ.fin ? 300 : 220)) + 'px';
  b.hidden = false;
  b.classList.remove('pop');
  void b.offsetWidth;
  b.classList.add('pop');
  clearTimeout(EVPJ.bT);
  EVPJ.bT = setTimeout(() => (b.hidden = true), ms || 1500);
}
function evPanneTalk(t, ms) {
  const b = document.querySelector('.evp2-talk');
  if (!b) return;
  b.querySelector('p').textContent = t;
  b.hidden = false;
  b.classList.remove('pop');
  void b.offsetWidth;
  b.classList.add('pop');
  EPS.clic();
  clearTimeout(EVPJ.tT);
  EVPJ.tT = setTimeout(() => (b.hidden = true), ms || 5000);
}
function evPanneIndice() {
  const J = EVPJ;
  evPanneTalk(
    !J.pad && !J.postit
      ? 'Kshhh… Le code du cadenas ? Je l’ai noté sur un post-it. Sur mon tableau en liège, je crois. Kshhh.'
      : !J.pad
        ? 'Kshhh… Les pattes du monstre ? Il faut l’éclairer en entier pour les compter. Un éclair ou ton flash peuvent aider. Kshhh.'
        : !J.cle
          ? 'Kshhh… La clé du tiroir ? Dans ma plante, voyons. Secoue-la un peu. Kshhh.'
          : !J.tiroir
            ? 'Kshhh… Le tiroir de mon bureau, à droite. Le fusible est dedans. Kshhh.'
            : !J.insere
              ? 'Kshhh… Remets le fusible dans le tableau électrique ! Kshhh.'
              : !J.ordVu
                ? 'Kshhh… Allume la lampe UV 🟣 et promène-la sur le mur, sous mon affiche. L’ordre est écrit là. Kshhh.'
                : 'Kshhh… Tu as l’ordre ! Relève les disjoncteurs dans le tableau. Kshhh.',
    7000
  );
}
function evPanneHudBat() {
  const b = document.querySelector('.evp2-bat');
  if (b) {
    b.querySelector('i').style.width = EVPJ.bat + '%';
    b.classList.toggle('bas', EVPJ.bat < 25);
  }
}
function evPanneHud() {
  const o = document.getElementById('evp2'),
    J = EVPJ;
  if (!o) return;
  o.querySelector('.evp2-inv').textContent = (J.cle && !J.tiroir ? '🔑' : '') + (J.fusible && !J.insere ? '🔌' : '');
  o.querySelector('.evp2-dons').textContent = `🍩 ${J.don.length}/${EVPDON.length}`;
  o.querySelector('.evp2-buv').hidden = !J.uv;
  const etapes = [J.pad, J.tiroir, J.insere, J.ordVu, J.dj.length == 3],
    fait = etapes.filter(Boolean).length;
  o.querySelector('.evp2-but').innerHTML =
    `<span class="evp2-et">${etapes.map(v => `<i class="${v ? 'ok' : ''}"></i>`).join('')}</span>` +
    (!J.pad
      ? '🔒 Ouvre le cadenas du tableau électrique (le code est caché quelque part…)'
      : !J.tiroir
        ? '🗄️ Il manque un fusible… le tiroir du bureau est fermé à clé'
        : !J.insere
          ? '🔌 Remets le fusible dans le tableau électrique'
          : !J.ordVu
            ? '🟣 Trouve l’ordre des disjoncteurs (encre invisible…)'
            : '🎚️ Relève les disjoncteurs dans le bon ordre') +
    `<small>${fait}/5</small>`;
}
const EVPMOT = {
  horloge: J => `🕰️ L’horloge s’est arrêtée pile à ${J.h} h. (Le tic-tac vient d’ailleurs… 😨)`,
  affiche: () => '🏆 « Employé du mois : Pépin. » Il était le seul candidat.',
  tasses: J => `☕ Tu comptes ${J.n} tasses de café sur le bureau. Pépin a un problème.`,
  cafe: () => '☕ Pas de courant, pas de café. C’est le drame. 😭',
  fenetre: () => '❄️ Il neige dehors, et il y a de l’orage. Même le monstre ne sortirait pas par ce temps.',
  lampe: () => '💡 La lampe de bureau ne marche pas. Sans courant, logique.',
  sapin: () => '🎄 Le sapin de Pépin. Ses guirlandes sont éteintes, il a l’air triste.',
  plafo: () => '💡 Le plafonnier est éteint… et il grésille tout seul. 👀'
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
      EPS.debloque();
      evPanneVole(['🔋'], 94, 300);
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
    EPS.debloque();
    evPanneHud();
    return toast('🔑 Une petite clé tombe de la plante ! Tu la ramasses.');
  }
  if (k == 'tiroir') {
    const t = o.querySelector('.evp2-tir');
    if (!J.cle) {
      t.classList.remove('coince');
      void t.getBoundingClientRect();
      t.classList.add('coince');
      EPS.cliquetis();
      return toast('🔒 Le tiroir du bureau est fermé à clé.');
    }
    if (J.tiroir) return toast('🗄️ Le tiroir est vide. Enfin… 12 sachets de sucre.');
    J.tiroir = 1;
    J.fusible = 1;
    J.uv = 1;
    J.bat = Math.min(100, J.bat + 50);
    J.pause = 1;
    EPS.cliquetis();
    // la clé tourne, le tiroir glisse vers elle, et ce qu'il y a dedans saute dehors
    setTimeout(() => {
      t.classList.add('ouvre');
      EPS.tiroir();
    }, 250);
    setTimeout(() => {
      evPanneVole(['🔌', '🔋', '🟣', '🍬'], 613, 470);
      EPS.debloque();
    }, 800);
    setTimeout(() => {
      evPanneHud();
      evPanneOuvre(
        `<div class="evp2-tir2"><span>🔌</span><span>🔋</span><span>🟣</span><span>🍬</span></div><p>Dans le tiroir : <b>un fusible</b>, <b>des piles neuves</b> (ta lampe se recharge), <b>une lampe UV</b> (bouton 🟣 en bas) et… 12 sachets de sucre.</p><button onclick="evPanneFerme()">Je prends tout</button>`
      );
    }, 1900);
    return;
  }
  if (k == 'boite') return J.pad ? evPanneTableau2() : evPanneCadenas();
}
// un donut de Pépin : seulement s'il est éclairé
function evPanneDonut(i) {
  const J = EVPJ,
    o = document.getElementById('evp2');
  if (!J || J.fin || J.pause || J.don.includes(i)) return;
  const [x, y] = EVPDON[i];
  if (Math.hypot(x - J.x, y - J.y) > evPanneR() * 0.9 && J.flash < 0.3 && J.eclair < 0.3) return toast('🫳 Tu touches quelque chose de mou dans le noir… éclaire-le !');
  J.don.push(i);
  J.dernier = Date.now();
  const d = o.querySelector(`.evp2-don[data-d="${i}"]`);
  if (d) d.remove();
  EPS.miam();
  evPannePouf(x, y + 90, '🍩');
  evPanneHud();
  toast(
    J.don.length == EVPDON.length
      ? '🍩 Les 5 donuts de Pépin ! Il va être tellement content… s’ils arrivent jusqu’à lui.'
      : ['🍩 Un donut ! Pépin l’avait caché là.', '🍩 Encore un donut… Pépin, sérieusement ?', '🍩 Un donut à la vanille. Il est encore frais !', '🍩 Un donut ! Il y a une trace de dent dessus…'][
          J.don.length - 1
        ]
  );
}
function evPanneOuvre(h) {
  const p = document.querySelector('.evp2-pan');
  EVPJ.pause = 1;
  p.innerHTML = h;
  p.hidden = false;
  p.classList.remove('pop');
  void p.offsetWidth;
  p.classList.add('pop');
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
        `<div class="evp2-cadh">🔒 Cadenas à code</div><div class="evp2-cadv"><svg viewBox="0 0 120 70" width="120" height="70"><path d="M30 64 V34 Q30 6 60 6 Q90 6 90 34 V64" stroke="#8a8f97" stroke-width="12" fill="none"/></svg></div><div class="evp2-mol">${J.roues
          .map((v, i) => `<div><button onclick="evPanneRoue(${i},1)">▲</button><b class="${J.rTourne == i ? 'r' + J.rSens : ''}"><span>${(v + 9) % 10}</span><span>${v}</span><span>${(v + 1) % 10}</span></b><button onclick="evPanneRoue(${i},-1)">▼</button></div>`)
          .join('')}</div><button onclick="evPanneCode()">Ouvrir</button><button class="alt" onclick="evPanneFerme()">Plus tard</button>`
      );
  J.vueCad = vue;
  vue();
}
function evPanneRoue(i, d) {
  EVPJ.roues[i] = (EVPJ.roues[i] + d + 10) % 10;
  EVPJ.rTourne = i;
  EVPJ.rSens = d > 0 ? 'h' : 'b';
  EPS.clic();
  EVPJ.vueCad();
  const p = document.querySelector('.evp2-pan');
  if (p) p.classList.remove('pop');
}
function evPanneCode() {
  const J = EVPJ;
  if (J.roues[0] == J.h && J.roues[1] == J.n && J.roues[2] == J.l) {
    J.pad = 1;
    // l'anse se lève dans la fenêtre, puis le cadenas tombe du tableau électrique
    const v = document.querySelector('.evp2-cadv');
    if (v) v.classList.add('ouvert');
    EPS.clac();
    try {
      SFX('perfect');
    } catch (_) {}
    setTimeout(() => {
      evPanneFerme();
      J.pause = 1;
      const c = document.querySelector('.evp2-cad');
      if (c) c.classList.add('tombe');
      EPS.cliquetis();
    }, 750);
    setTimeout(() => {
      const c = document.querySelector('.evp2-cad');
      if (c) c.style.display = 'none';
      EPS.clac();
      evPanneHud();
      evPanneTableau2();
    }, 1600);
    return;
  }
  const p = document.querySelector('.evp2-pan');
  p.classList.remove('non');
  void p.offsetWidth;
  p.classList.add('non');
  EPS.clac();
  toast('🔒 Raté… le cadenas ne bouge pas.');
  if (!J.rate) {
    J.rate = 1;
    evPanneTalk('Kshhh… Faux ! Moi aussi je me trompe tout le temps. C’est pour ça que je l’ai noté sur un post-it. Kshhh.', 5000);
  }
}
// le tableau électrique : le fusible, puis les 3 disjoncteurs dans l'ordre écrit à l'encre invisible
function evPanneTableau2() {
  const J = EVPJ;
  if (!J.insere && !J.fusible && !J.ditFus) {
    J.ditFus = 1;
    evPanneTalk('Kshhh… Il manque un fusible ?! Ils sont dans mon tiroir. Fermé à clé. La clé est dans ma plante. C’est logique, non ? Kshhh.', 7500);
  }
  if (!J.insere)
    return evPanneOuvre(
      `<div class="evp2-tab"><div class="evp2-tabh">⚡ Tableau électrique</div><div class="evp2-fusi"><span class="evp2-fus">🔌</span><span class="evp2-fus">🔌</span><span class="evp2-fus vide">${J.fusible ? '' : '?'}</span><span class="evp2-fus">🔌</span></div><p>${J.fusible ? 'Le fusible va juste là, dans l’emplacement vide.' : 'Un emplacement de fusible est <b>vide</b>…'}</p>${J.fusible ? '<button onclick="evPanneInsere()">Mettre le fusible 🔌</button>' : ''}<button class="alt" onclick="evPanneFerme()">Fermer</button></div>`
    );
  evPanneOuvre(
    `<div class="evp2-tab"><div class="evp2-tabh">⚡ Tableau électrique</div><div class="evp2-porte">L’ordre ? Écrit à l’encre invisible, sur le mur, pour que le monstre ne le voie pas. Malin, hein ? — P.${J.ordVu ? `<br><b>${EVPUV[0][3]}</b>` : ''}</div><div class="evp-dj">${EVPDJ.map(
      ([ic, n], i) =>
        `<button class="evp-d ${J.dj.includes(i) ? 'on' : ''}" onclick="evPanneDj(${i})"><span class="evp-led"></span><span class="evp-lev"><i></i></span><small>${ic} ${n}</small></button>`
    ).join('')}</div><button class="alt" onclick="evPanneFerme()">Fermer</button></div>`
  );
}
function evPanneInsere() {
  EVPJ.insere = 1;
  EPS.clac();
  try {
    SFX('perfect');
  } catch (_) {}
  evPanneHud();
  evPanneTableau2();
  if (!EVPJ.ordVu) setTimeout(() => evPanneTalk('Kshhh… Le fusible est en place ! Maintenant l’ordre des disjoncteurs… prends la lampe UV 🟣 et cherche sur le mur. Kshhh.', 6000), 600);
}
function evPanneDj(i) {
  const J = EVPJ;
  if (J.dj.includes(i)) return;
  J.dj.push(i);
  EPS.clac();
  if (J.dj.some((v, k) => v != J.ord[k])) {
    evPanneTableau2();
    setTimeout(() => {
      J.dj = [];
      evPanneTableau2();
      const p = document.querySelector('.evp2-pan');
      p.classList.remove('non');
      void p.offsetWidth;
      p.classList.add('non');
      toast(J.ordVu ? '💥 Clac ! Tout redisjoncte. Mauvais ordre…' : '💥 Clac ! Tout redisjoncte. Il faut trouver l’ordre (lampe UV 🟣)…');
      for (let k = 0; k < 16; k++) {
        const f = document.createElement('i'),
          a = Math.random() * 6.28;
        f.className = 'evp2-etin';
        f.style.setProperty('--dx', Math.cos(a) * (60 + Math.random() * 90) + 'px');
        f.style.setProperty('--dy', Math.sin(a) * (60 + Math.random() * 90) + 'px');
        p.appendChild(f);
        setTimeout(() => f.remove(), 700);
      }
      EPS.etincelle();
    }, 400);
    return;
  }
  evPanneTableau2();
  evPanneHud();
  if (J.dj.length == 3) setTimeout(evPanneLumiere, 500);
}
// la lumière revient pièce par pièce… et le monstre enlève sa tête
function evPanneLumiere() {
  const J = EVPJ,
    o = document.getElementById('evp2');
  J.fin = 1;
  evPanneFerme();
  J.pause = 1;
  J.allume = 1;
  J.uvOn = 0;
  o.classList.remove('uv');
  o.classList.add('allume');
  EPS.stop();
  EPS.lumiere();
  setTimeout(() => o.classList.add('sapin-on'), 900);
  setTimeout(() => {
    o.classList.add('cafe-on');
    EPS.glouglou();
  }, 1500);
  const m = J.m,
    el = o.querySelector('.evp2-mon');
  m.x = 450;
  m.y = 650;
  el.classList.remove('peek', 'fige', 'marche');
  el.style.transition = 'transform .8s ease-out';
  el.style.transform = `translate(${m.x - 75}px,${m.y - 150}px) scale(1.1)`;
  o.querySelector('.evp2-yeux').classList.add('cache');
  setTimeout(() => {
    evPanneBulle('BOUH !!! 👹', 1500);
    EPS.grogne();
  }, 1100);
  setTimeout(() => {
    el.classList.add('demasque');
    setTimeout(() => evPannePouf(m.x, m.y, '❤️'), 500);
    evPanneBulle('Surprise ! C’était moi 😘 Je voulais juste un câlin dans le noir…', 3600);
  }, 2800);
  setTimeout(() => evPanneTalk('Kshhh… L’ascenseur remarche ! Bravo Célestine ! …Attends, c’était qui le monstre ?! Et… où sont mes donuts ? Kshhh.', 4200), 4400);
  setTimeout(() => {
    S.evPanne = evJour();
    save();
    const g = 60 + (J.vol ? 0 : 20),
      mn = Math.floor(J.duree / 60),
      sc = Math.round(J.duree % 60);
    evPanneQuitte(1);
    popup(
      evCarte(
        'panne',
        '💡',
        'Et la lumière fut !',
        `<p>Tu as rallumé tout le commissariat et démasqué le monstre${J.vol ? '' : ', <b>sans te faire voler une seule pile</b>'}.</p><div class="evp2-bilan"><span>⏱️ <b>${mn} min ${String(sc).padStart(2, '0')}</b><small>dans le noir</small></span><span>🔋 <b>${J.vol}</b><small>piles volées</small></span><span>🍩 <b>${J.don.length}/${EVPDON.length}</b><small>donuts</small></span><span>💜 <b>${Math.max(0, J.uvVu.filter(i => i).length)}/${EVPUV.length - 1}</b><small>mots doux</small></span></div><div class="evgain">+${g} ⭐</div>`,
        '<button onclick="closePop()">Quelle soirée ⚡</button>',
        'Panne de courant'
      )
    );
    award(g, 'panne réparée 💡');
    confetti();
    slog('💡', `Panne de courant : lumière rallumée, monstre démasqué (+${g} ⭐, piles volées : ${J.vol}, donuts : ${J.don.length}/5, mots doux : ${J.uvVu.filter(i => i).length}/3, ${mn} min)`);
    EVPJ = null;
  }, 8200);
}
