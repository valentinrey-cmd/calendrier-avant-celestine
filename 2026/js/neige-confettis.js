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
// 🍕 déco « Notre pizza des 1 an » (js/evenements.js) : les confettis deviennent de la garniture qui retombe
// (rondelles de pepperoni, feuilles de basilic, fromage, olives) et un nuage de farine. Chaque garniture est dessinée
// une seule fois dans une petite image, puis recopiée.
const CFPZ = (() => {
  let a = null;
  return () => {
    if (a) return a;
    const mk = (w, h, f) => {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      f(c.getContext('2d'), w, h);
      return c;
    };
    a = [
      // pepperoni
      mk(32, 32, g => {
        g.fillStyle = '#b3261e';
        g.beginPath();
        g.arc(16, 16, 14, 0, 7);
        g.fill();
        g.fillStyle = '#d8402f';
        g.beginPath();
        g.arc(15, 15, 11, 0, 7);
        g.fill();
        g.fillStyle = '#8e1a14';
        [[10, 11], [20, 13], [13, 21], [21, 21], [16, 7]].forEach(([x, y]) => {
          g.beginPath();
          g.arc(x, y, 1.8, 0, 7);
          g.fill();
        });
      }),
      // basilic
      mk(36, 24, g => {
        g.fillStyle = '#2f8a3a';
        g.beginPath();
        g.moveTo(2, 12);
        g.quadraticCurveTo(16, -3, 34, 12);
        g.quadraticCurveTo(16, 27, 2, 12);
        g.fill();
        g.strokeStyle = '#7cc46f';
        g.lineWidth = 1.4;
        g.beginPath();
        g.moveTo(4, 12);
        g.lineTo(31, 12);
        g.stroke();
      }),
      // fromage râpé
      mk(30, 12, g => {
        g.fillStyle = '#ffd45c';
        g.beginPath();
        g.roundRect ? g.roundRect(1, 2, 28, 8, 4) : g.rect(1, 2, 28, 8);
        g.fill();
        g.fillStyle = '#fff0a8';
        g.fillRect(5, 4, 18, 2);
      }),
      // olive
      mk(24, 24, g => {
        g.strokeStyle = '#26221f';
        g.lineWidth = 6;
        g.beginPath();
        g.arc(12, 12, 7.5, 0, 7);
        g.stroke();
        g.strokeStyle = '#5a534c';
        g.lineWidth = 1.5;
        g.beginPath();
        g.arc(11, 11, 8, 3.6, 5);
        g.stroke();
      }),
      // farine (petit nuage flou)
      mk(40, 40, g => {
        const d = g.createRadialGradient(20, 20, 0, 20, 20, 20);
        d.addColorStop(0, '#fffdf6ee');
        d.addColorStop(0.5, '#fffaf0a0');
        d.addColorStop(1, '#fff8ec00');
        g.fillStyle = d;
        g.fillRect(0, 0, 40, 40);
      })
    ];
    return a;
  };
})();
function confetti() {
  const pz = typeof mcOn == 'function' && mcOn('mcpizza');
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
    if (pz) {
      const p = P[P.length - 1],
        k = i % 8,
        t = k < 2 ? 4 : k < 5 ? 0 : k == 5 ? 1 : k == 6 ? 2 : 3; // 2 farine, 3 pepperoni, puis basilic, fromage, olive
      p.im = CFPZ()[t];
      p.fa = t == 4;
      p.s = t == 4 ? 26 + Math.random() * 30 : t == 2 ? 12 + Math.random() * 5 : 14 + Math.random() * 8;
      if (p.fa) {
        p.vx *= 0.6;
        p.vy *= 0.6;
        p.t = 0;
      }
    }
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
  P = P.filter(p => p.y < cv.height + 20 && !(p.fa && p.t > 1));
  P.forEach(p => {
    if (p.fa) {
      // la farine : une poussière qui flotte, s'étale et s'efface
      p.t += 0.008;
      p.vy = Math.min(p.vy + 0.12, 1.3);
      p.vx *= 0.96;
      p.x += p.vx;
      p.y += p.vy;
      const z = p.s * (1 + p.t * 1.6);
      cx.globalAlpha = 0.75 * (1 - p.t);
      cx.drawImage(p.im, p.x - z / 2, p.y - z / 2, z, z);
      cx.globalAlpha = 1;
      return;
    }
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
    if (p.im) {
      const w = p.s * (p.im.width / p.im.height > 1.5 ? 1.6 : 1),
        h = (w * p.im.height) / p.im.width;
      cx.drawImage(p.im, -w / 2, -h / 2, w, h);
    } else if (p.sh == 1) {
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
