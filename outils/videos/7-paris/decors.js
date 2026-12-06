// Décors de la vidéo de Paris, utilisés par paris-bd.html.
// Vidéo n°7 de l'album : « Notre voyage à Paris » (août 2025).
// Même style que la vidéo de Tenerife : paysages illustrés en couches, lumière, puis les vraies photos.
const W = 960, H = 640;
const main = document.getElementById('c'), M = main.getContext('2d');
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
const bufA = mk(), bufB = mk();
let x = M; // contexte de dessin courant (les scènes dessinent dans x)
const IMG = {};
function load(k, src) { return new Promise(r => { const i = new Image(); i.onload = () => { IMG[k] = i; r(); }; i.onerror = r; i.src = src; }); }
window.ready = Promise.all([document.fonts.load('italic 600 40px "Crimson Text"'), document.fonts.load('300 20px Inter'), document.fonts.load('600 20px Inter')]);

// ---------- outils ----------
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => (1 - Math.cos(Math.PI * clamp(k, 0, 1))) / 2;
const smooth = (a, b, v) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const hex = h => h.match(/\w\w/g).map(v => parseInt(v, 16));
const rgba = (h, a) => { const c = hex(h); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
function rand(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function vgrad(stops, y0 = 0, y1 = H) { const g = x.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function glow(X, Y, r, col, a = 1) { const g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); x.fillStyle = g; x.fillRect(X - r, Y - r, 2 * r, 2 * r); }
function circ(X, Y, r) { x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); }
function poly(P) { x.beginPath(); P.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); }
function nuages(y, u, sp, col, seed, n = 7) {
  const R = rand(seed); x.fillStyle = col;
  for (let i = 0; i < n; i++) { const X = ((R() * (W + 300) + u * sp) % (W + 300)) - 150, Y = y + R() * 60, s = 40 + R() * 50; circ(X, Y, s); circ(X + s * 0.9, Y + 8, s * 0.8); circ(X - s * 0.8, Y + 10, s * 0.7); }
}
function arbre(X, Y, s, col, sway = 0, graine = Math.floor(X * 7 + Y)) { // platane / arbre de parc (graine fixe pour un arbre qui défile : sinon son feuillage change à chaque image)
  x.fillStyle = '#6b5a48'; x.fillRect(X - 6 * s, Y - 120 * s, 12 * s, 120 * s);
  const R = rand(graine); x.fillStyle = col;
  for (let i = 0; i < 9; i++) circ(X + (R() - 0.5) * 110 * s + sway, Y - 140 * s - R() * 90 * s, (34 + R() * 26) * s);
}

// ---------- la tour Eiffel : X = centre, Y = pied, h = hauteur ; on = lumière dorée (0 → 1), sc = scintillement (0 → 1) ----------
function tour(X, Y, h, on, sc, t) {
  const w = h * 0.42, P1 = Y - h * 0.22, P2 = Y - h * 0.44, P3 = Y - h * 0.86;
  const half = yy => { // demi-largeur de la tour à la hauteur yy (courbe du pied au sommet)
    const k = (Y - yy) / h; if (k < 0.22) return lerp(w / 2, w * 0.3, Math.pow(k / 0.22, 0.8)); if (k < 0.44) return lerp(w * 0.27, w * 0.14, (k - 0.22) / 0.22);
    return lerp(w * 0.13, w * 0.02, Math.pow((k - 0.44) / 0.5, 0.7));
  };
  const or = (a) => `rgba(${Math.round(lerp(60, 255, on))},${Math.round(lerp(55, 196, on))},${Math.round(lerp(60, 92, on))},${a})`;
  x.save();
  if (on > 0) { x.globalCompositeOperation = 'lighter'; glow(X, Y - h * 0.4, h * 0.6, '#ffb547', 0.25 * on); x.globalCompositeOperation = 'source-over'; }
  // silhouette : deux jambes (avec l'arche) puis le fût
  x.fillStyle = or(0.85);
  x.beginPath(); x.moveTo(X - w / 2, Y);
  for (let yy = Y; yy >= Y - h * 0.94; yy -= 6) x.lineTo(X - half(yy), yy);
  for (let yy = Y - h * 0.94; yy <= Y; yy += 6) x.lineTo(X + half(yy), yy);
  x.lineTo(X + w / 2 - w * 0.17, Y);
  x.quadraticCurveTo(X, P1 - h * 0.02, X - w / 2 + w * 0.17, Y); x.closePath(); x.fill();
  // treillis (croisillons sombres)
  x.strokeStyle = 'rgba(60,35,10,.55)'; x.lineWidth = 1.2;
  for (let yy = Y - 8; yy > Y - h * 0.9; yy -= h * 0.035) {
    const a = half(yy), b = half(yy - h * 0.035); x.beginPath(); x.moveTo(X - a, yy); x.lineTo(X + b, yy - h * 0.035); x.moveTo(X + a, yy); x.lineTo(X - b, yy - h * 0.035); x.stroke();
  }
  // plateformes
  x.fillStyle = or(1);
  [[P1, 1.08], [P2, 1.2], [P3, 1.4]].forEach(([py, e]) => { const a = half(py) * e; x.fillRect(X - a, py - h * 0.018, 2 * a, h * 0.022); });
  // antenne + lampe du sommet
  x.fillRect(X - 1.5, Y - h, 3, h * 0.07);
  if (on > 0.5 && h > 200) { glow(X, Y - h * 0.99, 14, '#ffffff', 0.9); // phare qui tourne
    const a = t * 1.3; x.save(); x.globalCompositeOperation = 'lighter'; x.fillStyle = 'rgba(200,220,255,.10)';
    x.beginPath(); x.moveTo(X, Y - h * 0.99); x.lineTo(X + Math.cos(a) * 900, Y - h * 0.99 + Math.sin(a) * 90 - 40); x.lineTo(X + Math.cos(a) * 900, Y - h * 0.99 + Math.sin(a) * 90 + 40); x.fill(); x.restore(); }
  // le scintillement : 20 000 ampoules qui s'allument au hasard
  if (sc > 0) {
    const R = rand(Math.floor(t * 12) + 3); x.fillStyle = '#ffffff';
    for (let i = 0; i < 260 * sc; i++) { const k = Math.pow(R(), 1.3), yy = Y - k * h * 0.95, a = half(yy); const px = X + (R() * 2 - 1) * a; glow(px, yy, 5, '#ffffff', 0.9); }
  }
  x.restore();
}

// ---------- un immeuble haussmannien ----------
function haussmann(X, Y, w, h, seed, lum = 1) {
  const R = rand(seed), pierre = `rgb(${Math.round(232 * lum)},${Math.round(218 * lum)},${Math.round(190 * lum)})`;
  x.fillStyle = pierre; x.fillRect(X, Y - h, w, h);
  x.fillStyle = `rgb(${Math.round(110 * lum)},${Math.round(118 * lum)},${Math.round(132 * lum)})`; // toit en zinc
  x.beginPath(); x.moveTo(X - 4, Y - h); x.lineTo(X + 14, Y - h - 34); x.lineTo(X + w - 14, Y - h - 34); x.lineTo(X + w + 4, Y - h); x.fill();
  for (let i = 0; i < 3; i++) { x.fillStyle = `rgba(${Math.round(90 * lum)},${Math.round(98 * lum)},${Math.round(112 * lum)},1)`; x.fillRect(X + 22 + i * (w - 44) / 3, Y - h - 30, 14, 20); } // lucarnes
  const et = 5, fh = h / et, nf = Math.max(3, Math.floor(w / 46));
  for (let e = 0; e < et; e++) for (let f = 0; f < nf; f++) {
    const fx = X + 12 + f * (w - 24) / nf, fy = Y - h + e * fh + 12;
    x.fillStyle = lum < 0.6 && R() < 0.5 ? '#ffd27a' : `rgba(${Math.round(70 * lum)},${Math.round(84 * lum)},${Math.round(104 * lum)},1)`;
    x.fillRect(fx + 6, fy, (w - 24) / nf - 12, fh - 24);
    if (e == 1 || e == 4) { x.fillStyle = 'rgba(30,30,35,.85)'; x.fillRect(fx + 2, fy + fh - 26, (w - 24) / nf - 4, 3); for (let b = 0; b < 6; b++) x.fillRect(fx + 4 + b * ((w - 24) / nf - 8) / 5, fy + fh - 24, 1.5, 10); } // balcons
  }
  x.fillStyle = 'rgba(0,0,0,.08)'; x.fillRect(X, Y - 40, w, 40); // rez-de-chaussée
}

// ---------- un car / une voiture ----------
function car(X, Y, s, col, label, phare) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.ellipse(0, 4, 120, 10, 0, 0, 7); x.fill();
  x.fillStyle = col; x.beginPath(); x.roundRect(-110, -56, 220, 46, 14); x.fill();
  x.beginPath(); x.moveTo(-62, -54); x.lineTo(-34, -92); x.lineTo(48, -92); x.lineTo(76, -54); x.fill();
  x.fillStyle = '#9fc6e6'; x.beginPath(); x.moveTo(-52, -56); x.lineTo(-30, -86); x.lineTo(6, -86); x.lineTo(6, -56); x.fill(); x.beginPath(); x.moveTo(14, -56); x.lineTo(14, -86); x.lineTo(44, -86); x.lineTo(66, -56); x.fill();
  x.fillStyle = '#1d1d22'; circ(-64, -10, 22); circ(66, -10, 22); x.fillStyle = '#888'; circ(-64, -10, 9); circ(66, -10, 9);
  if (phare) { x.fillStyle = '#fff6c8'; circ(106, -38, 7); x.save(); x.globalCompositeOperation = 'lighter'; glow(140, -38, 70, '#fff3b0', 0.35); x.restore(); }
  x.fillStyle = '#ff3b3b'; x.fillRect(-112, -46, 6, 10);
  if (label) { x.fillStyle = '#fff'; x.font = '800 15px Inter'; x.textAlign = 'center'; x.fillText(label, -4, -26); }
  x.restore();
}
function autocar(X, Y, s, col) {
  x.save(); x.translate(X, Y); x.scale(s, s);
  x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.ellipse(0, 6, 250, 14, 0, 0, 7); x.fill();
  x.fillStyle = '#f4f6f8'; x.beginPath(); x.roundRect(-240, -170, 480, 160, 22); x.fill();
  x.fillStyle = col; x.fillRect(-240, -60, 480, 26); x.fillRect(-240, -168, 480, 10);
  x.fillStyle = '#2c3e55'; for (let i = 0; i < 6; i++) { x.beginPath(); x.roundRect(-220 + i * 70, -140, 60, 56, 8); x.fill(); }
  x.beginPath(); x.roundRect(200, -150, 36, 110, 8); x.fill();
  x.fillStyle = '#1d1d22'; circ(-150, -10, 28); circ(150, -10, 28); x.fillStyle = '#999'; circ(-150, -10, 11); circ(150, -10, 11);
  x.restore();
}

// ---------- la carte de visite d'une étape ----------
function placeCard(step, total, name, sub, u, D) {
  const a = smooth(0.3, 1.0, u) * (1 - smooth(D - 1.0, D - 0.35, u));
  if (a <= 0) return;
  x.save(); x.globalAlpha = a; const X = 44, Y = H - 92;
  x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 14; x.fillStyle = 'rgba(255,255,255,.92)'; x.font = '600 13px Inter'; x.letterSpacing = '3px';
  x.fillText(`PARIS  ·  ${String(step).padStart(2, '0')} / ${String(total).padStart(2, '0')}`, X, Y);
  x.letterSpacing = '0px'; x.font = 'italic 600 42px "Crimson Text"'; x.fillStyle = '#fff'; x.fillText(name, X, Y + 42);
  if (sub) { x.font = '300 16px Inter'; x.fillText(sub, X, Y + 66); }
  x.restore();
}

// =====================================================================
//  LES DÉCORS (u = temps dans la scène, D = durée)
// =====================================================================
function sIntro(u, D) {
  x.fillStyle = vgrad([[0, '#20304f'], [1, '#121a30']]); x.fillRect(0, 0, W, H);
  glow(480, 360, 420, '#4a5f9a', 0.3);
  x.save(); x.globalAlpha = smooth(0, 0.9, u);
  // la France (contour simplifié), Lyon en bas à droite, Paris en haut
  const FR = [[430, 160], [520, 150], [600, 185], [690, 215], [700, 300], [665, 360], [690, 440], [660, 520], [570, 560], [480, 545], [420, 590], [330, 560], [345, 450], [300, 360], [245, 305], [300, 270], [370, 250]];
  x.fillStyle = '#ece2c8'; x.shadowColor = 'rgba(0,0,0,.4)'; x.shadowBlur = 30; poly(FR); x.fill(); x.shadowBlur = 0;
  x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 2; poly(FR); x.stroke();
  x.strokeStyle = '#6fa2d6'; x.lineWidth = 3; x.lineCap = 'round';
  x.beginPath(); x.moveTo(440, 250); x.bezierCurveTo(470, 265, 495, 245, 520, 262); x.bezierCurveTo(545, 280, 560, 270, 585, 290); x.stroke(); // la Seine
  x.beginPath(); x.moveTo(585, 420); x.bezierCurveTo(590, 455, 575, 490, 590, 530); x.stroke(); // le Rhône
  const LY = [585, 425], PA = [500, 258], k = smooth(0.8, D - 0.8, u);
  // le train : une ligne de Lyon à Paris
  x.setLineDash([6, 8]); x.strokeStyle = '#e0283f'; x.lineWidth = 3; x.beginPath(); x.moveTo(...LY);
  for (let q = 0.05; q <= k + 1e-6; q += 0.05) { const cx = 600, cy = 330, m = 1 - q; x.lineTo(m * m * LY[0] + 2 * m * q * cx + q * q * PA[0], m * m * LY[1] + 2 * m * q * cy + q * q * PA[1]); }
  x.stroke(); x.setLineDash([]);
  if (k > 0 && k < 1) { const q = k, m = 1 - q, tx = m * m * LY[0] + 2 * m * q * 600 + q * q * PA[0], ty = m * m * LY[1] + 2 * m * q * 330 + q * q * PA[1]; x.font = '22px sans-serif'; x.textAlign = 'center'; x.fillText('🚄', tx, ty - 8); }
  for (const [p, n, dx] of [[LY, 'Lyon', 12], [PA, 'Paris', -58]]) { x.fillStyle = '#fff'; circ(...p, 7); x.fillStyle = '#e0283f'; circ(...p, 4.5); x.font = '600 15px Inter'; x.fillStyle = '#4a3a2a'; x.textAlign = 'left'; x.fillText(n, p[0] + dx, p[1] + 5); }
  if (k > 0.95) tour(PA[0] + 2, PA[1] - 8, 40, 1, 0, u);
  x.restore();
  x.save(); x.globalAlpha = smooth(0.2, 1.2, u); x.textAlign = 'center'; x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 18;
  x.font = 'italic 600 72px "Crimson Text"'; x.fillText('Paris', W / 2, 98);
  x.font = '300 18px Inter'; x.letterSpacing = '6px'; x.fillText('AOÛT 2025', W / 2, 132); x.restore();
}

// le TGV : sens = 1 (vers Paris, de gauche à droite, le matin) ou -1 (le retour vers Lyon)
function tgv(X, Y, s, sens) {
  x.save(); x.translate(X, Y); x.scale(s * sens, s);
  for (let v = 0; v < 4; v++) { // les voitures
    const vx = -v * 250 - 250; x.fillStyle = '#f2f2f4'; x.beginPath(); x.roundRect(vx, -90, 246, 80, 10); x.fill();
    x.fillStyle = '#3a4a6a'; x.fillRect(vx + 12, -70, 222, 24); x.fillStyle = '#7a1f4a'; x.fillRect(vx, -34, 246, 8);
    x.fillStyle = '#1d1d22'; circ(vx + 40, -6, 12); circ(vx + 206, -6, 12);
  }
  // la motrice, avec son long nez
  x.fillStyle = '#f2f2f4'; x.beginPath(); x.moveTo(0, -90); x.lineTo(120, -90); x.quadraticCurveTo(230, -70, 250, -12); x.lineTo(0, -10); x.closePath(); x.fill();
  x.fillStyle = '#3a4a6a'; x.beginPath(); x.moveTo(110, -84); x.quadraticCurveTo(170, -78, 205, -55); x.lineTo(120, -55); x.closePath(); x.fill();
  x.fillStyle = '#7a1f4a'; x.beginPath(); x.moveTo(0, -34); x.lineTo(232, -34); x.lineTo(240, -26); x.lineTo(0, -26); x.fill();
  x.fillStyle = '#1d1d22'; circ(40, -6, 12); circ(190, -6, 12);
  x.fillStyle = '#fff6c8'; circ(238, -20, 4);
  x.restore();
}
function sTrain(u, D, sens = 1) {
  const soir = sens < 0;
  x.fillStyle = soir ? vgrad([[0, '#f0a868'], [1, '#fde2c0']], 0, 400) : vgrad([[0, '#7fb6e8'], [1, '#e6f2fa']], 0, 400); x.fillRect(0, 0, W, H);
  glow(soir ? 200 : 780, 110, 220, '#fff6d0', 0.6); nuages(60, u, 12 * sens, 'rgba(255,255,255,.8)', 14, 5);
  // la campagne qui défile
  const dx = -u * 90 * sens;
  x.fillStyle = soir ? '#9a8a6a' : '#9fc27a'; x.beginPath(); x.moveTo(0, 420); for (let X = 0; X <= W; X += 10) x.lineTo(X, 400 - Math.sin((X - dx * 0.3) * 0.006) * 30); x.lineTo(W, H); x.lineTo(0, H); x.fill();
  for (let i = 0; i < 8; i++) { const X = ((i * 160 + dx * 0.6) % (W + 200) + W + 200) % (W + 200) - 100; arbre(X, 440, 0.55, soir ? '#6a6a3a' : '#5f9a4a', 0, 11 + i); }
  x.fillStyle = soir ? '#c9a868' : '#d9c26a'; x.fillRect(0, 450, W, 60); // champs de blé
  x.fillStyle = '#8a8a8a'; x.fillRect(0, 512, W, 16); x.fillStyle = '#5a4a3a'; for (let i = -1; i < 30; i++) x.fillRect(((i * 40 + dx * 2) % 40) + i * 40, 528, 10, 6);
  x.fillStyle = '#c9c9c9'; x.fillRect(0, 534, W, 106);
  // le TGV traverse l'image
  const tx = lerp(-260, W + 1200, u / D);
  tgv(sens > 0 ? tx : W - tx, 528, 0.9, sens);
}

// place de la Bastille : la colonne de Juillet et son génie doré, l'opéra, nos immeubles
function sBastille(u, D) {
  x.fillStyle = vgrad([[0, '#8fc0ea'], [1, '#eaf2f8']], 0, 400); x.fillRect(0, 0, W, H);
  nuages(50, u, 8, 'rgba(255,255,255,.85)', 21, 5);
  haussmann(-30, 470, 240, 300, 41); haussmann(200, 470, 200, 280, 42); haussmann(720, 470, 270, 310, 43);
  // l'opéra Bastille (façade de verre arrondie)
  x.fillStyle = '#c8d4dc'; x.fillRect(560, 250, 200, 220); x.fillStyle = '#9fb2c0'; for (let i = 0; i < 8; i++) x.fillRect(566 + i * 24, 260, 18, 200);
  x.fillStyle = '#e8eef2'; x.beginPath(); x.ellipse(660, 250, 100, 22, 0, 0, 7); x.fill();
  // la colonne de Juillet
  const CX = 470;
  x.fillStyle = '#d6cfc0'; x.fillRect(CX - 60, 430, 120, 40); x.fillRect(CX - 44, 395, 88, 38);
  x.fillStyle = vgrad([[0, '#4a5a4a'], [1, '#2e3a30']], 120, 400); x.fillRect(CX - 12, 140, 24, 258);
  x.fillStyle = '#8a9a7a'; for (let i = 0; i < 6; i++) x.fillRect(CX - 14, 160 + i * 42, 28, 4);
  x.fillStyle = '#3a4a3a'; x.fillRect(CX - 20, 128, 40, 14);
  // le génie de la Liberté, doré, sur une jambe
  x.save(); x.globalCompositeOperation = 'lighter'; glow(CX, 100, 50, '#ffd36b', 0.35); x.restore();
  x.fillStyle = '#e6b43c'; x.beginPath(); x.ellipse(CX, 104, 7, 20, 0.1, 0, 7); x.fill(); circ(CX + 2, 80, 6);
  x.beginPath(); x.moveTo(CX + 4, 96); x.lineTo(CX + 26, 66); x.lineTo(CX + 22, 64); x.fill(); x.fillRect(CX - 22, 96, 20, 3);
  x.beginPath(); x.moveTo(CX - 4, 100); x.lineTo(CX - 30, 88); x.lineTo(CX - 6, 108); x.fill(); // les ailes
  // la place, les pavés
  x.fillStyle = '#cfc6b4'; x.fillRect(0, 470, W, 170); x.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < 10; i++) x.fillRect(0, 480 + i * 16, W, 1);
}

// ---------- la visite de Paris en touristes : les Champs-Élysées et les monuments ----------
function sChamps(u, D) { // l'avenue en perspective, l'Arc de Triomphe tout au bout
  x.fillStyle = vgrad([[0, '#7fb6e6'], [1, '#e8f2fa']], 0, 330); x.fillRect(0, 0, W, H);
  nuages(40, u, 6, 'rgba(255,255,255,.85)', 17, 5);
  const VX = 480, VY = 300;
  // l'Arc de Triomphe
  x.fillStyle = '#e6dcc4'; x.fillRect(VX - 70, VY - 150, 140, 150); x.fillStyle = '#d6cbb0'; x.fillRect(VX - 76, VY - 162, 152, 16); x.fillRect(VX - 72, VY - 120, 144, 6);
  x.fillStyle = '#9ab4d0'; x.beginPath(); x.moveTo(VX - 26, VY); x.lineTo(VX - 26, VY - 70); x.arc(VX, VY - 70, 26, Math.PI, 0); x.lineTo(VX + 26, VY); x.fill();
  x.fillStyle = 'rgba(120,100,70,.35)'; x.fillRect(VX - 62, VY - 100, 22, 40); x.fillRect(VX + 40, VY - 100, 22, 40);
  x.fillStyle = '#1d4aa0'; x.fillRect(VX - 3, VY - 60, 2, 30); x.fillStyle = '#fff'; x.fillRect(VX - 1, VY - 60, 2, 30); x.fillStyle = '#e0283f'; x.fillRect(VX + 1, VY - 60, 2, 30); // le drapeau sous l'arche
  // l'avenue et les trottoirs qui fuient vers l'Arc
  x.fillStyle = '#b9b2a6'; x.beginPath(); x.moveTo(VX - 60, VY); x.lineTo(VX + 60, VY); x.lineTo(W + 300, H); x.lineTo(-300, H); x.fill();
  x.fillStyle = '#d8cfbe'; x.beginPath(); x.moveTo(0, VY + 10); x.lineTo(VX - 60, VY); x.lineTo(-300, H); x.lineTo(0, H); x.fill(); x.beginPath(); x.moveTo(W, VY + 10); x.lineTo(VX + 60, VY); x.lineTo(W + 300, H); x.lineTo(W, H); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 3; x.setLineDash([24, 26]); x.lineDashOffset = -u * 120; x.beginPath(); x.moveTo(VX, VY); x.lineTo(VX, H); x.stroke(); x.setLineDash([]);
  // les immeubles et les arbres des deux côtés, en perspective
  for (const sd of [-1, 1]) for (let k = 6; k >= 0; k--) {
    const z = 1 + k * 0.9, X = VX + sd * 520 / z, Y = VY + 300 / z;
    haussmann(sd < 0 ? X - 240 / z : X, Y - 10 / z, 240 / z, 300 / z, 60 + k + (sd > 0 ? 9 : 0));
  }
  for (const sd of [-1, 1]) for (let k = 7; k >= 0; k--) { const z = 0.9 + k * 0.8, X = VX + sd * 300 / z, Y = VY + 330 / z; arbre(X, Y, 1.1 / z, '#6b9a54', 0, 80 + k + (sd > 0 ? 20 : 0)); }
}
function sLouvre(u, D) { // le palais du Louvre et sa pyramide de verre
  x.fillStyle = vgrad([[0, '#8cc0ec'], [1, '#eef5fb']], 0, 360); x.fillRect(0, 0, W, H);
  nuages(46, u, 5, 'rgba(255,255,255,.85)', 23, 5);
  x.fillStyle = '#e4d8bc'; x.fillRect(0, 250, W, 200); x.fillStyle = '#5a6670'; x.beginPath(); x.moveTo(0, 250); x.lineTo(20, 210); x.lineTo(W - 20, 210); x.lineTo(W, 250); x.fill();
  for (let i = 0; i < 24; i++) { x.fillStyle = '#7a8a9a'; x.fillRect(14 + i * 40, 270, 18, 34); x.fillRect(14 + i * 40, 330, 18, 40); x.fillStyle = '#5a6670'; x.fillRect(16 + i * 40, 222, 14, 18); }
  x.fillStyle = '#d6c9aa'; x.fillRect(0, 380, W, 8);
  // la pyramide
  const PX = 480, PB = 470;
  x.fillStyle = 'rgba(150,200,235,.85)'; x.beginPath(); x.moveTo(PX - 170, PB); x.lineTo(PX, PB - 190); x.lineTo(PX + 170, PB); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = 1.5;
  for (let i = 1; i < 9; i++) { const k = i / 9; x.beginPath(); x.moveTo(PX - 170 * k, PB - 190 * (1 - k)); x.lineTo(PX + 170 * k, PB - 190 * (1 - k)); x.stroke(); x.beginPath(); x.moveTo(PX - 170 + 340 * k, PB); x.lineTo(PX, PB - 190); x.stroke(); }
  x.fillStyle = 'rgba(255,255,255,.25)'; x.beginPath(); x.moveTo(PX, PB - 190); x.lineTo(PX + 170, PB); x.lineTo(PX + 60, PB); x.fill();
  x.fillStyle = '#d9cfb8'; x.fillRect(0, PB, W, H - PB); x.fillStyle = '#7ab0d8'; x.fillRect(80, PB + 20, 200, 18); x.fillRect(680, PB + 20, 200, 18); // les bassins
}
function sNotreDame(u, D) { // Notre-Dame au bord de la Seine
  x.fillStyle = vgrad([[0, '#9cc6ea'], [1, '#f0f6fb']], 0, 380); x.fillRect(0, 0, W, H);
  nuages(40, u, 5, 'rgba(255,255,255,.85)', 29, 5);
  arbre(120, 430, 1.1, '#6b9a54', 0, 141); arbre(840, 430, 1.1, '#6b9a54', 0, 142);
  const NX = 480; x.fillStyle = '#d8ccb0';
  x.fillRect(NX - 150, 90, 100, 340); x.fillRect(NX + 50, 90, 100, 340); x.fillRect(NX - 50, 150, 100, 280); // les deux tours et le centre
  x.fillStyle = '#c4b698'; x.fillRect(NX - 156, 84, 112, 10); x.fillRect(NX + 44, 84, 112, 10); x.fillRect(NX - 156, 250, 312, 10);
  for (const tx of [NX - 100, NX + 100]) { x.fillStyle = '#6a6050'; for (let i = -1; i <= 1; i++) { x.fillRect(tx + i * 26 - 7, 110, 14, 60); } }
  x.fillStyle = '#3a5aa0'; circ(NX, 205, 38); const VC = ['#e04a5a', '#f2c35a', '#4a7ae0', '#9a6ad0']; for (let i = 0; i < 12; i++) { x.fillStyle = VC[i % 4]; x.beginPath(); x.moveTo(NX, 205); x.arc(NX, 205, 33, i * Math.PI / 6, (i + 1) * Math.PI / 6); x.fill(); } x.strokeStyle = '#c4b698'; x.lineWidth = 4; x.beginPath(); x.arc(NX, 205, 38, 0, 7); x.stroke();
  x.fillStyle = '#6a5a48'; for (const px of [NX - 100, NX, NX + 100]) { x.beginPath(); x.moveTo(px - 26, 430); x.lineTo(px - 26, 345); x.arc(px, 345, 26, Math.PI, 0); x.lineTo(px + 26, 430); x.fill(); }
  x.fillStyle = '#c9bea4'; x.fillRect(0, 430, W, 20); x.fillStyle = '#5f8ab0'; x.fillRect(0, 450, W, 52); x.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 12; i++) x.fillRect(((i * 97 + u * 30) % (W + 80)) - 40, 460 + (i % 3) * 13, 46, 3); // la Seine
  x.fillStyle = '#b8ad96'; x.fillRect(0, 502, W, 10); x.fillStyle = '#d9cfb8'; x.fillRect(0, 512, W, 128); // le quai où ils se tiennent
}
function sSacreCoeur(u, D) { // le Sacré-Cœur en haut de Montmartre
  x.fillStyle = vgrad([[0, '#7fb2e0'], [1, '#ffd9b0']], 0, 380); x.fillRect(0, 0, W, H);
  glow(800, 110, 180, '#fff2c0', 0.5); nuages(46, u, 4, 'rgba(255,255,255,.8)', 33, 4);
  x.fillStyle = '#7aa85e'; x.beginPath(); x.moveTo(0, 470); x.quadraticCurveTo(480, 300, W, 470); x.lineTo(W, H); x.lineTo(0, H); x.fill(); // la butte
  const SX = 480, SY = 360; x.shadowColor = 'rgba(80,60,40,.35)'; x.shadowBlur = 10; x.fillStyle = '#f6f2ea';
  x.fillRect(SX - 130, SY - 90, 260, 90); x.fillRect(SX - 46, SY - 170, 92, 90);
  x.beginPath(); x.ellipse(SX, SY - 170, 54, 70, 0, Math.PI, 0); x.fill(); x.fillRect(SX - 6, SY - 270, 12, 34); circ(SX, SY - 272, 7); // le grand dôme
  for (const d of [-1, 1]) { x.fillRect(SX + d * 100 - 24, SY - 130, 48, 40); x.beginPath(); x.ellipse(SX + d * 100, SY - 130, 28, 36, 0, Math.PI, 0); x.fill(); }
  x.shadowBlur = 0;
  x.fillStyle = '#d8d0c0'; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(SX - 70 + i * 70 - 16, SY); x.lineTo(SX - 70 + i * 70 - 16, SY - 40); x.arc(SX - 70 + i * 70, SY - 40, 16, Math.PI, 0); x.lineTo(SX - 70 + i * 70 + 16, SY); x.fill(); }
  x.fillStyle = '#e8e0d0'; for (let i = 0; i < 6; i++) x.fillRect(SX - 140 - i * 30, SY + 10 + i * 18, 280 + i * 60, 8); // les escaliers
}

// la gare routière de Bercy : quais couverts, le car qui part
function sGare(u, D) {
  x.fillStyle = vgrad([[0, '#9cc4e6'], [1, '#e8eef2']], 0, 360); x.fillRect(0, 0, W, H);
  nuages(70, u, 8, 'rgba(255,255,255,.8)', 4, 5);
  haussmann(-20, 360, 260, 230, 3); haussmann(700, 360, 300, 250, 5);
  // l'auvent en béton
  x.fillStyle = '#8a8f96'; x.fillRect(0, 150, W, 30); x.fillStyle = '#6d727a'; x.fillRect(0, 180, W, 12);
  x.fillStyle = '#7c8189'; for (let i = 0; i < 6; i++) x.fillRect(60 + i * 170, 192, 18, 260);
  x.fillStyle = '#5d6168'; x.fillRect(0, 440, W, 200); x.fillStyle = '#c9c9c9'; x.fillRect(0, 520, W, 120); x.fillStyle = '#e8d25a'; x.fillRect(0, 516, W, 5);
  // le panneau « Quai 12 »
  x.fillStyle = '#1d3e78'; x.beginPath(); x.roundRect(410, 205, 140, 44, 8); x.fill(); x.fillStyle = '#fff'; x.font = '700 20px Inter'; x.textAlign = 'center'; x.fillText('Quai 12', 480, 234);
  const dep = smooth(D - 2.0, D, u) * 900; autocar(470 + dep, 512, 0.95, '#2ec27e');
}

// le parc Astérix : huttes gauloises, menhir, et un grand huit en bois (wagon qui dévale)
function sAsterix(u, D) {
  x.fillStyle = vgrad([[0, '#5ba3e6'], [1, '#cfe8f7']], 0, 420); x.fillRect(0, 0, W, H);
  glow(150, 90, 200, '#fff6d0', 0.7); nuages(60, u, 10, 'rgba(255,255,255,.85)', 9, 5);
  // les arbres du fond
  x.fillStyle = '#4f8a4a'; for (let i = 0; i < 14; i++) circ(i * 75 + 10, 420 - (i % 3) * 14, 58);
  // le grand huit en bois : rails + poteaux en treillis
  const rail = q => [lerp(470, 960, q), 420 - Math.sin(q * Math.PI * 1.6 + 0.3) * 200 * (1 - q * 0.35)];
  x.strokeStyle = '#a5794a'; x.lineWidth = 2;
  for (let q = 0; q <= 1; q += 0.025) { const [a, b] = rail(q); x.beginPath(); x.moveTo(a, b); x.lineTo(a, 470); x.stroke(); x.beginPath(); x.moveTo(a - 10, 470); x.lineTo(a + 10, b + 20); x.stroke(); }
  x.strokeStyle = '#7a5530'; x.lineWidth = 7; x.beginPath(); for (let q = 0; q <= 1.001; q += 0.01) { const [a, b] = rail(q); q ? x.lineTo(a, b) : x.moveTo(a, b); } x.stroke();
  // le wagon (rouge), qui monte puis plonge
  const q = (u / D) * 0.95 % 1, [wx, wy] = rail(q), [wx2, wy2] = rail(q + 0.01), ang = Math.atan2(wy2 - wy, wx2 - wx);
  x.save(); x.translate(wx, wy - 10); x.rotate(ang); x.fillStyle = '#d6332f'; x.beginPath(); x.roundRect(-30, -18, 60, 20, 6); x.fill();
  x.fillStyle = '#f2c3a2'; circ(-14, -24, 7); circ(8, -24, 7); x.restore();
  // le village gaulois : huttes au toit de chaume, palissade, menhir
  x.fillStyle = '#8a6a3c'; for (let i = 0; i < 26; i++) { x.beginPath(); x.moveTo(i * 20, 470); x.lineTo(i * 20 + 8, 420); x.lineTo(i * 20 + 16, 470); x.fill(); }
  const hutte = (X, Y, s) => { x.fillStyle = '#e8d8b0'; x.fillRect(X - 50 * s, Y - 60 * s, 100 * s, 60 * s); x.fillStyle = '#b48a3c'; x.beginPath(); x.moveTo(X - 70 * s, Y - 50 * s); x.quadraticCurveTo(X, Y - 160 * s, X + 70 * s, Y - 50 * s); x.fill(); x.fillStyle = '#6b4a2a'; x.beginPath(); x.roundRect(X - 14 * s, Y - 40 * s, 28 * s, 40 * s, [14 * s, 14 * s, 0, 0]); x.fill(); };
  hutte(110, 500, 1.1); hutte(300, 490, 0.9);
  x.fillStyle = '#9aa0a8'; x.beginPath(); x.moveTo(400, 500); x.quadraticCurveTo(385, 400, 418, 360); x.quadraticCurveTo(448, 400, 436, 500); x.fill(); // menhir
  x.fillStyle = '#c9b48a'; x.fillRect(0, 490, W, 150); x.fillStyle = 'rgba(0,0,0,.05)'; for (let i = 0; i < 12; i++) x.fillRect(0, 500 + i * 12, W, 1);
}

// le soir : le BlaBlaCar qui s'en va sans nous, puis l'Uber qui arrive
function sRate(u, D) {
  x.fillStyle = vgrad([[0, '#2a2d5a'], [0.6, '#c46a6a'], [1, '#f2b36b']], 0, 420); x.fillRect(0, 0, W, H);
  glow(760, 380, 220, '#ffcf80', 0.5);
  x.fillStyle = '#2b2a40'; for (let i = 0; i < 10; i++) circ(i * 110, 420, 70); // arbres en ombre
  x.fillStyle = '#3d3f4a'; x.fillRect(0, 430, W, 210); x.fillStyle = '#f2d34a'; for (let i = 0; i < 12; i++) x.fillRect(i * 90 + ((u * 0) % 90), 532, 50, 6);
  // le lampadaire
  x.fillStyle = '#25262e'; x.fillRect(120, 230, 8, 210); x.fillRect(120, 230, 50, 6); x.save(); x.globalCompositeOperation = 'lighter'; glow(168, 244, 90, '#ffd88a', 0.6); x.restore();
  const part = u * 260; car(560 + part, 520, 0.8, '#2f7ad6', 'BlaBlaCar', 1); // il part sans nous…
  const ar = smooth(D * 0.55, D * 0.85, u); if (ar > 0) car(lerp(-200, 330, ar), 560, 0.85, '#141414', 'Uber', 1); // … et l'Uber arrive
}

// le bowling : pistes en perspective, néons roses, quilles au bout ; boule qui fait STRIKE
function sBowling(u, D) {
  x.fillStyle = '#1a1424'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#e94b8a'; x.fillRect(0, 140, W, 14); x.fillStyle = '#ff8a3c'; x.fillRect(0, 160, W, 8); // néons
  x.save(); x.globalCompositeOperation = 'lighter'; glow(240, 150, 200, '#ff4fa0', 0.35); glow(720, 150, 200, '#ff8a3c', 0.3); x.restore();
  // écrans au-dessus des pistes
  for (let i = 0; i < 4; i++) { x.fillStyle = '#111'; x.fillRect(80 + i * 220, 40, 150, 80); x.fillStyle = i % 2 ? '#3a6be0' : '#d43c8a'; x.fillRect(86 + i * 220, 46, 138, 68); }
  // 3 pistes qui fuient vers le fond
  const VX = 480, VY = 200;
  for (let l = -1; l <= 1; l++) {
    x.fillStyle = vgrad([[0, '#c99a5c'], [1, '#e8c28a']], VY, H);
    poly([[VX + l * 90 - 30, VY], [VX + l * 90 + 30, VY], [VX + l * 360 + 140, H], [VX + l * 360 - 140, H]]); x.fill();
    x.strokeStyle = 'rgba(120,80,40,.4)'; x.lineWidth = 1; for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(VX + l * 90 + k * 9, VY); x.lineTo(VX + l * 360 + k * 42, H); x.stroke(); }
    x.fillStyle = '#2a2230'; poly([[VX + l * 90 + 30, VY], [VX + l * 90 + 36, VY], [VX + l * 360 + 160, H], [VX + l * 360 + 140, H]]); x.fill(); // gouttière
  }
  // les quilles de la piste du milieu, et la boule
  const k = clamp((u - 0.8) / 1.6, 0, 1), boom = u > 2.4;
  const QS = [[0, 0], [-1, 1], [1, 1], [-2, 2], [0, 2], [2, 2], [-3, 3], [-1, 3], [1, 3], [3, 3]];
  QS.forEach(([a, b], i) => {
    let qx = VX + a * 7, qy = VY + 6 - b * 3, r = 0; if (boom) { const f = Math.min(1, (u - 2.4) / 0.8); qx += (a || (i % 2 ? 1 : -1)) * 60 * f; qy -= Math.sin(f * Math.PI) * 50 * (1 + b * 0.2); r = f * (a >= 0 ? 4 : -4); }
    x.save(); x.translate(qx, qy); x.rotate(r); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(0, -10, 4, 10, 0, 0, 7); x.fill(); x.fillStyle = '#e0283f'; x.fillRect(-3.5, -14, 7, 2); x.restore();
  });
  if (!boom) { const bx = lerp(520, VX + 4, ease(k)), by = lerp(620, VY + 12, Math.pow(k, 0.7)), r = lerp(34, 6, Math.pow(k, 0.6)); x.fillStyle = '#c42a5a'; circ(bx, by, r); x.fillStyle = 'rgba(255,255,255,.35)'; circ(bx - r * 0.35, by - r * 0.35, r * 0.3); }
}

// le basket d'arcade : borne bleue, panier, score en LED
function sBasket(u, D) {
  x.fillStyle = '#2a1e1a'; x.fillRect(0, 0, W, H); x.save(); x.globalCompositeOperation = 'lighter'; glow(480, 200, 360, '#ff8a3c', 0.2); x.restore();
  x.fillStyle = '#2346a8'; x.fillRect(250, 40, 460, 560); x.fillStyle = '#f3f4f7'; x.fillRect(290, 90, 380, 300);
  x.fillStyle = '#111'; x.fillRect(320, 110, 320, 60); x.fillStyle = '#ff3b3b'; x.font = '700 40px "Courier New", monospace'; x.textAlign = 'center';
  const sc = u > 3.1 ? 3 : u > 1.7 ? 2 : 1; x.fillText('SCORE  ' + String(sc).padStart(3, '0'), 480, 155);
  // filet de protection
  x.strokeStyle = 'rgba(80,110,220,.7)'; x.lineWidth = 2; for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(250 + i * 29, 40); x.lineTo(250 + i * 29, 600); x.stroke(); }
  // panneau + cercle
  x.fillStyle = '#ff6a2a'; x.fillRect(420, 250, 120, 6); x.strokeStyle = '#d8d8d8'; x.lineWidth = 3;
  for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(420 + i * 20, 256); x.lineTo(430 + i * 15, 320); x.stroke(); }
  // les ballons qui partent en cloche
  for (const t0 of [0.4, 1.8, 3.2]) {
    const k = (u - t0) / 1.2; if (k < 0 || k > 1.3) continue; const kk = Math.min(k, 1);
    const bx = lerp(480, 480, kk), by = k < 1 ? lerp(640, 250, kk) - Math.sin(kk * Math.PI) * 220 : 250 + (k - 1) * 400, r = lerp(46, 26, kk);
    x.fillStyle = '#d9682a'; circ(bx, by, r); x.strokeStyle = '#3a1a0a'; x.lineWidth = 2; x.beginPath(); x.arc(bx, by, r, 0, 7); x.moveTo(bx - r, by); x.lineTo(bx + r, by); x.moveTo(bx, by - r); x.lineTo(bx, by + r); x.stroke();
  }
  x.fillStyle = '#1b2f7a'; x.fillRect(250, 560, 460, 40);
}

// La Galerie Dior : l'escalier en colimaçon et les vitrines des miniatures en dégradé de couleurs
function sDior(u, D) {
  x.fillStyle = '#f4f1ee'; x.fillRect(0, 0, W, H);
  const COUL = ['#f7d64a', '#f3b23c', '#ee8a3a', '#e2603e', '#d64a52', '#e57a8a', '#f2a7b5', '#d88ac8', '#b14a8a', '#f6e9e2', '#ffffff'];
  // les vitrines : rangées de petites robes, sacs, chapeaux, chaussures
  const R = rand(31), dy = u * 6;
  for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) {
    const X = 20 + c * 47 + (r % 2) * 20, Y = 30 + r * 44 - dy, k = clamp((Y + c * 6) / 640, 0, 0.999), col = COUL[Math.floor(k * COUL.length)];
    x.fillStyle = col; const t = Math.floor(R() * 4);
    if (t == 0) { x.beginPath(); x.moveTo(X, Y - 14); x.lineTo(X + 7, Y - 4); x.lineTo(X + 14, Y + 14); x.lineTo(X - 14, Y + 14); x.lineTo(X - 7, Y - 4); x.fill(); } // robe
    else if (t == 1) { x.beginPath(); x.roundRect(X - 10, Y - 4, 20, 16, 3); x.fill(); x.strokeStyle = col; x.lineWidth = 2; x.beginPath(); x.arc(X, Y - 4, 6, Math.PI, 0); x.stroke(); } // sac
    else if (t == 2) { x.beginPath(); x.ellipse(X, Y + 6, 15, 5, 0, 0, 7); x.fill(); circ(X, Y, 8); } // chapeau
    else { x.beginPath(); x.moveTo(X - 10, Y + 8); x.lineTo(X + 10, Y + 8); x.lineTo(X + 10, Y - 4); x.fill(); } // escarpin
  }
  // les montants des vitrines
  x.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 6; i++) x.fillRect(i * 190 + 40, 0, 4, H);
  // l'escalier blanc en colimaçon et sa rampe dorée
  x.fillStyle = 'rgba(255,255,255,.96)'; x.beginPath(); x.ellipse(300, 620, 380, 170, -0.15, Math.PI, 0); x.fill();
  x.fillStyle = 'rgba(235,232,228,.95)'; for (let i = 0; i < 9; i++) { x.fillRect(80 + i * 50, 470 + i * 6, 70, 6); }
  x.strokeStyle = '#b48a3c'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(-20, 420); x.bezierCurveTo(300, 360, 620, 420, 700, 640); x.stroke();
  x.save(); x.globalCompositeOperation = 'lighter'; glow(480, 80, 300, '#fff8e8', 0.4); x.restore();
}

// une rue de Paris : immeubles haussmanniens, platanes, ciel gris d'août
function sRue(u, D) {
  x.fillStyle = vgrad([[0, '#a9b4c2'], [1, '#e4e6ea']], 0, 380); x.fillRect(0, 0, W, H);
  nuages(40, u, 6, 'rgba(255,255,255,.7)', 12, 6);
  const dx = -u * 12;
  for (let i = 0; i < 6; i++) haussmann(i * 230 - 40 + dx, 470, 220, 300, 20 + i);
  x.fillStyle = '#d9cfb8'; x.fillRect(0, 470, W, 170); x.fillStyle = 'rgba(0,0,0,.06)'; for (let i = 0; i < 10; i++) x.fillRect(0, 480 + i * 16, W, 1);
  for (let i = 0; i < 5; i++) arbre(i * 260 + 80 + dx * 1.3, 500, 1.3, i % 2 ? '#6b9a54' : '#7aa85e', Math.sin(u + i) * 4, 31 + i);
  // un banc et un lampadaire parisien
  x.fillStyle = '#2f4a3a'; x.fillRect(760, 470, 6, -150 + 150); x.fillRect(757, 330, 12, 140); x.beginPath(); x.moveTo(752, 330); x.lineTo(774, 330); x.lineTo(768, 310); x.lineTo(758, 310); x.fill();
}

// la tour Eiffel de nuit : elle s'allume, puis scintille (sc = début du scintillement, en secondes)
function sEiffel(u, D, scAt = 2.0) {
  x.fillStyle = vgrad([[0, '#0a0f24'], [1, '#26243e']]); x.fillRect(0, 0, W, H);
  const R = rand(5); x.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { x.globalAlpha = 0.3 + R() * 0.5; circ(R() * W, R() * 300, R() * 1.2 + 0.3); } x.globalAlpha = 1;
  x.fillStyle = '#121620'; for (let i = 0; i < 12; i++) circ(i * 90, 520, 70); // arbres du Champ-de-Mars
  tour(480, 560, 520, smooth(0, 0.8, u), u > scAt && u < scAt + 3.4 ? 1 : 0, u);
  x.fillStyle = '#1b1a22'; x.fillRect(0, 560, W, 80); x.fillStyle = 'rgba(255,190,90,.18)'; x.fillRect(0, 560, W, 80); // reflets sur le sol mouillé
  x.save(); x.globalCompositeOperation = 'lighter'; glow(480, 600, 220, '#ffb547', 0.25); x.restore();
}
