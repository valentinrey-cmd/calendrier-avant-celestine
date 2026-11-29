/* ---------- Neige & confettis ---------- */
const cv = $('#fx'),
  cx = cv.getContext('2d');
let P = [],
  F = [];
const sz = () => {
  cv.width = innerWidth;
  cv.height = innerHeight;
};
sz();
addEventListener('resize', sz);
const HEART = () => S.coeurs !== false && (S.own.includes('coeurs') || !!S.vbDone);
const GIFT = (() => {
  const a = [];
  ['🎁', '🎁', '💝', '🎀'].forEach(e => {
    const c = document.createElement('canvas');
    c.width = c.height = 48;
    const x = c.getContext('2d');
    x.font = '38px serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(e, 24, 27);
    a.push(c);
  });
  return a;
})();
function snowCount() {
  const n = S.fxbg === false ? 0 : S.vbDone && S.coeurs !== false ? 150 : HEART() ? 70 : 0;
  while (F.length < n)
    F.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 1 + Math.random() * 2.2, s: 0.3 + Math.random() });
  F.length = n;
  hdr();
}
snowCount();
// les trois décos de l'atelier (fond rose, écriture dorée, cœurs) réunies : thème « Rose & Or »
const ROSEOR = () =>
  ['coeurs', 'fondrose', 'ordore'].every(k => S.own.includes(k)) && S.coeurs !== false && S.fondrose !== false && S.ordore !== false;
function roseOrVague() {
  const v = document.createElement('div');
  v.className = 'rog-vague';
  document.body.appendChild(v);
  setTimeout(() => v.remove(), 2000);
  try {
    confetti();
    toast('💗✨ Thème Rose & Or débloqué : toute l’appli se pare de rose et d’or !');
  } catch (_) {}
}
// paillettes dorées et petits cœurs sous le doigt (déco « Tempête de cœurs », hors mini-jeux)
// le cœur est dessiné une seule fois dans une petite image (dessiner un émoji à chaque image faisait ramer)
const SPKH = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const x = c.getContext('2d'),
    k = 12;
  x.fillStyle = '#ff5c9a';
  x.beginPath();
  x.moveTo(16, 8 + k * 0.35);
  x.bezierCurveTo(16, 8, 16 - k, 8, 16 - k, 8 + k * 0.35);
  x.bezierCurveTo(16 - k, 8 + k * 0.8, 16, 8 + k * 1.05, 16, 8 + k * 1.4);
  x.bezierCurveTo(16, 8 + k * 1.05, 16 + k, 8 + k * 0.8, 16 + k, 8 + k * 0.35);
  x.bezierCurveTo(16 + k, 8, 16, 8, 16, 8 + k * 0.35);
  x.fill();
  return c;
})();
let SPK = [];
addEventListener(
  'pointerdown',
  e => {
    try {
      if (!HEART() || document.body.classList.contains('playing') || document.getElementById('gwin') || document.querySelector('.mysl,#v3z,#vbo'))
        return;
      if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
      for (let i = 0; i < 10; i++) {
        const a = Math.random() * 6.28,
          v = 1.5 + Math.random() * 3.5;
        SPK.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1.5, t: 0, s: 2 + Math.random() * 3, h: i % 3 == 0 });
      }
      if (SPK.length > 60) SPK = SPK.slice(-60);
      fxReveil();
    } catch (_) {}
  },
  { passive: true }
);
function confetti() {
  const co = ROSEOR()
    ? ['#ffd76a', '#ff4f8b', '#ff9ec4', '#fff3c4', '#e0b44a', '#ffd1e3', '#c41f63']
    : ['#ffd76a', '#ff4f6b', '#5cd68a', '#6ab8ff', '#ffffff', '#ff9ec4', '#b48cff'];
  const W = cv.width,
    Hh = cv.height;
  for (let i = 0; i < 160; i++) {
    const k = i % 3,
      x0 = k == 0 ? W / 2 : k == 1 ? -10 : W + 10,
      y0 = k == 0 ? Hh * 0.42 : Hh * 0.75;
    P.push({
      x: x0,
      y: y0,
      vx: k == 0 ? (Math.random() - 0.5) * 16 : k == 1 ? 4 + Math.random() * 9 : -4 - Math.random() * 9,
      vy: -Math.random() * 16 - (k ? 8 : 3),
      c: co[i % co.length],
      s: 5 + Math.random() * 7,
      r: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.4,
      f: Math.random() * 6.28,
      sh: i % 4
    });
  }
  fxReveil();
}
// La boucle ne tourne que s'il y a quelque chose à dessiner (cœurs qui tombent, confettis, paillettes) : sinon elle
// s'endort, et l'écran n'est plus redessiné 60 fois par seconde pour rien (gros gain sur tablette). fxReveil() la relance.
const FXRED = matchMedia('(prefers-reduced-motion:reduce)');
let fxOn = false;
const fxCoeurs = () => HEART() && F.length && !document.body.classList.contains('playing') && !document.getElementById('v3z'); // pause pendant un objet 3D (js/vue-3d.js)
function fxReveil() {
  if (fxOn || document.hidden) return;
  fxOn = true;
  requestAnimationFrame(loop);
}
setInterval(() => {
  if (!FXRED.matches && fxCoeurs()) fxReveil();
}, 700);
addEventListener('visibilitychange', () => document.hidden || fxReveil());
// chaque couleur de cœur est dessinée une seule fois dans une petite image, puis simplement recopiée (bien plus léger
// que retracer les courbes de chaque cœur à chaque image)
const HSPR = {};
function coeurImg(col) {
  if (HSPR[col]) return HSPR[col];
  const c = document.createElement('canvas'),
    k = 24,
    x = 26,
    y = 2;
  c.width = 52;
  c.height = 38;
  const g = c.getContext('2d');
  g.fillStyle = col;
  g.beginPath();
  g.moveTo(x, y + k * 0.35);
  g.bezierCurveTo(x, y, x - k, y, x - k, y + k * 0.35);
  g.bezierCurveTo(x - k, y + k * 0.8, x, y + k * 1.05, x, y + k * 1.4);
  g.bezierCurveTo(x, y + k * 1.05, x + k, y + k * 0.8, x + k, y + k * 0.35);
  g.bezierCurveTo(x + k, y, x, y, x, y + k * 0.35);
  g.fill();
  return (HSPR[col] = c);
}
// quand seuls les cœurs tombent (pas de confettis ni de paillettes), l'écran est redessiné 30 fois par seconde au lieu
// de 60 : ils avancent deux fois plus à chaque image, donc ils tombent exactement à la même vitesse
let fxT = 0;
function loop(t) {
  const seul = !P.length && !SPK.length;
  if (seul && t - fxT < 28) return requestAnimationFrame(loop);
  const m = seul && fxT ? Math.min(3, (t - fxT) / 16.7) : 1;
  fxT = t;
  cx.clearRect(0, 0, cv.width, cv.height);
  if (document.hidden || !(P.length || SPK.length || (!FXRED.matches && fxCoeurs()))) {
    fxOn = false;
    fxT = 0;
    return;
  }
  if (!FXRED.matches) {
    const hz = fxCoeurs();
    cx.fillStyle = '#fffb';
    if (hz)
      F.forEach((f, i) => {
        f.y += f.s * 0.55 * m;
        f.x += Math.sin(f.y / 40) * 0.3 * m;
        if (f.y > cv.height) {
          f.y = -40;
          f.x = Math.random() * cv.width;
        }
        if (hz && S.vbDone && i % 6 == 0) {
          const z = 16 + f.r * 7;
          f.y += f.s * 0.25 * m;
          cx.globalAlpha = 0.8;
          cx.save();
          cx.translate(f.x, f.y);
          cx.rotate(Math.sin(f.y / 60 + i) * 0.35);
          cx.drawImage(GIFT[i % GIFT.length], -z / 2, -z / 2, z, z);
          cx.restore();
          cx.globalAlpha = 1;
        } else if (hz) {
          const V = !!S.vbDone,
            k = f.r * (V ? 2.9 : 1.6 + (i % 5) * 0.45),
            x = f.x,
            y = f.y;
          if (V) f.y += f.s * 0.35 * m;
          // un cœur sur 4 est doré, et chacun scintille doucement
          cx.globalAlpha = V ? 1 : 0.65 + 0.35 * Math.sin(performance.now() / 400 + i);
          const s = k / 24;
          cx.drawImage(
            coeurImg((V ? ['#ff4f8bbb', '#ff9ec4cc', '#e0283fa8', '#ffd1e3cc'] : ['#ff4f8b88', '#ff9ec499', '#ffd76aaa', '#ffd1e399'])[i % 4]),
            x - 26 * s,
            y - 2 * s,
            52 * s,
            38 * s
          );
          cx.globalAlpha = 1;
        } else {
          cx.beginPath();
          cx.arc(f.x, f.y, f.r, 0, 7);
          cx.fill();
        }
      });
  }
  // paillettes sous le doigt
  SPK = SPK.filter(s => s.t < 1);
  SPK.forEach(s => {
    s.t += 0.025;
    s.x += s.vx;
    s.y += s.vy;
    s.vy += 0.12;
    s.vx *= 0.97;
    cx.globalAlpha = 1 - s.t;
    if (s.h) {
      const z = 8 + s.s * 2.4;
      cx.drawImage(SPKH, s.x - z / 2, s.y - z / 2, z, z);
    } else {
      cx.fillStyle = s.t < 0.5 ? '#fff6d0' : '#ffd76a';
      cx.beginPath();
      for (let q = 0; q < 8; q++) {
        const rr = q % 2 ? s.s * 0.35 : s.s,
          a = (q * Math.PI) / 4 + s.t * 4;
        cx.lineTo(s.x + Math.cos(a) * rr, s.y + Math.sin(a) * rr);
      }
      cx.fill();
    }
    cx.globalAlpha = 1;
  });
  P = P.filter(p => p.y < cv.height + 20);
  P.forEach(p => {
    p.vy = Math.min(p.vy + 0.32, 5.5);
    p.vx *= 0.985;
    p.f = (p.f || 0) + 0.12;
    p.x += p.vx + Math.sin(p.f) * 0.6;
    p.y += p.vy;
    p.r = (p.r || 0) + (p.vr || 0.1);
    cx.save();
    cx.translate(p.x, p.y);
    cx.rotate(p.r);
    cx.scale(1, Math.cos(p.f * 1.3));
    cx.fillStyle = p.c;
    if (p.sh == 1) {
      cx.beginPath();
      cx.arc(0, 0, p.s * 0.45, 0, 7);
      cx.fill();
    } else if (p.sh == 2) {
      cx.fillRect(-p.s * 0.15, -p.s, p.s * 0.3, p.s * 2);
    } else if (p.sh == 3) {
      cx.beginPath();
      for (let q = 0; q < 10; q++) {
        const rr = q % 2 ? p.s * 0.3 : p.s * 0.7,
          a = (q * Math.PI) / 5;
        cx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      cx.fill();
    } else cx.fillRect(-p.s / 2, -p.s * 0.3, p.s, p.s * 0.6);
    cx.restore();
  });
  requestAnimationFrame(loop);
}
fxReveil();
