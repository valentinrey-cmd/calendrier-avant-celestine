/* ---------- Records, missions, coffres, album, tutos, transfert ---------- */
const VNAME = 'Valentin';
const GNAME = g => {
  const D = Object.values(DAYS).find(x => x && x.g == g);
  return D ? D.t : g;
};
const fmtS = t =>
  t == null ? '—' : t < 60 ? `${t.toFixed(1)} s` : `${Math.floor(t / 60)} min ${String(Math.round(t % 60)).padStart(2, '0')}`;
const fmtN = n => Math.round(n).toLocaleString('fr-FR');
function stG(g) {
  S.st = S.st && typeof S.st == 'object' ? S.st : {};
  return (S.st[g] = S.st[g] || { p: 0, w: 0 });
}
function vrec(g) {
  const a = (CONTENU.recordsValentin || {})[g],
    b = (S.vrec || {})[g];
  if (!a && !b) return null;
  return { ...(a || {}), ...(b || {}) };
}
let GSES = null;
function REC(v) {
  if (GSES && typeof v == 'number' && isFinite(v)) GSES.score = GSES.score == null ? v : Math.max(GSES.score, v);
}
function recStart(d, pr) {
  const D = DAYS[d];
  GSES = { g: D.g, d, t0: Date.now(), pr: !!pr, score: null };
  window.__hint = 0;
  stG(D.g).p++;
  save();
  EV('play');
  if (pr) EV('practice');
  tuto(D.g);
}
function recEnd(ok) {
  const s = GSES;
  if (!s) return;
  GSES = null;
  const st = stG(s.g),
    dt = (Date.now() - s.t0) / 1000,
    rec = [];
  st.tt = (st.tt || 0) + dt;
  if (ok) {
    st.w++;
    EV('win');
    if (!window.__hint) EV('winNoHint');
    if (st.bt == null || dt < st.bt) {
      if (st.bt != null) rec.push('temps');
      st.bt = dt;
    }
  }
  if (s.score != null && (st.bs == null || s.score > st.bs)) {
    if (st.bs != null && s.score > 0) rec.push('score');
    st.bs = s.score;
  }
  save();
  if (rec.length) {
    EV('record');
    setTimeout(() => toast(`🏆 Nouveau record (${rec.join(' et ')}) à ${GNAME(s.g)} !`), 1200);
  }
  const v = vrec(s.g);
  if (v) {
    const bs = v.s != null && s.score != null && s.score > v.s,
      bt = ok && v.t != null && dt < v.t;
    S.beatV = S.beatV || {};
    if ((bs || bt) && !S.beatV[s.g]) {
      S.beatV[s.g] = 1;
      save();
      setTimeout(
        () =>
          popup(
            `<h2>⚔️ Record battu !</h2><p style="font-size:3rem;margin:.1em 0">🏆</p><p>Tu as battu le record de <b>${VNAME}</b> à <b>${esc(GNAME(s.g))}</b> !</p><p class="muted">${bs ? `${fmtN(s.score)} contre ${fmtN(v.s)}` : `${fmtS(dt)} contre ${fmtS(v.t)}`}</p><button onclick="closePop()">Trop forte 😎</button>`
          ),
        2200
      );
    }
  }
}
function recLine(g) {
  const st = (S.st || {})[g],
    v = vrec(g);
  if (!st && !v) return '';
  const a = [];
  if (st && st.bs != null) a.push(`🏆 ${fmtN(st.bs)}`);
  if (st && st.bt != null) a.push(`⏱️ ${fmtS(st.bt)}`);
  let h = a.length ? `<span>Ton record : ${a.join(' · ')}</span>` : '';
  if (v) {
    const done = (S.beatV || {})[g];
    h += `<span class="vrec ${done ? 'ok' : ''}">⚔️ ${VNAME} : ${[v.s != null ? fmtN(v.s) : '', v.t != null ? fmtS(v.t) : ''].filter(Boolean).join(' · ')}${done ? ' · battu ✓' : ' · à battre !'}</span>`;
  }
  return h ? `<div class="recl">${h}</div>` : '';
}
function statsHTML() {
  const S2 = S.st || {},
    gs = Object.keys(S2).filter(g => S2[g].p > 0);
  const P = gs.reduce((a, g) => a + S2[g].p, 0),
    Wn = gs.reduce((a, g) => a + S2[g].w, 0),
    TT = gs.reduce((a, g) => a + (S2[g].tt || 0), 0);
  const fav = gs.slice().sort((a, b) => S2[b].p - S2[a].p)[0];
  return `<h2>📊 Statistiques</h2><div class="panel"><div class="stgrid"><span><b>${P}</b>parties</span><span><b>${Wn}</b>victoires</span><span><b>${P ? Math.round((Wn / P) * 100) : 0} %</b>de réussite</span><span><b>${Math.round(TT / 60)}</b>min de jeu</span></div>${fav ? `<p class="center muted" style="margin:6px 0">💖 Jeu préféré : <b>${esc(GNAME(fav))}</b></p>` : ''}
 ${gs.length ? '' : '<p class="muted center">Joue à un jeu pour voir tes statistiques.</p>'}</div>`;
}
/* missions du jour */
const MPOOL = [
  { id: 'play3', n: 'Joue 3 parties', ev: 'play', m: 3, r: ['st', 20] },
  { id: 'win2', n: 'Gagne 2 parties', ev: 'win', m: 2, r: ['sc', 20] },
  { id: 'nohint', n: 'Gagne une partie sans utiliser d’indice', ev: 'winNoHint', m: 1, r: ['st', 25] },
  { id: 'prac2', n: 'Rejoue 2 jeux pour le plaisir', ev: 'practice', m: 2, r: ['sc', 15] },
  { id: 'stars60', n: 'Gagne 60 ⭐', ev: 'stars', m: 60, r: ['sc', 20] },
  { id: 'wheel', n: 'Fais tourner la roue de la chance', ev: 'wheel', m: 1, r: ['st', 15], ok: () => feat(7) && !wheelEnd() },
  { id: 'shop', n: 'Achète quelque chose à la boutique', ev: 'buy', m: 1, r: ['st', 20] },
  { id: 'record', n: 'Bats un de tes records', ev: 'record', m: 1, r: ['st', 30] },
  { id: 'ach', n: 'Débloque un succès', ev: 'ach', m: 1, r: ['sc', 25] },
  { id: 'egg', n: 'Trouve un œuf caché', ev: 'egg', m: 1, r: ['gem', 1], ok: () => achEggs() < 24 }
];
function misOn() {
  return false;
}
function missions() {
  const k = dayKey();
  if (!S.mis || S.mis.k != k) {
    let h = 0;
    for (const c of String(k)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const rnd = () => {
      h = (h * 1103515245 + 12345) >>> 0;
      return h / 4294967296;
    };
    const pool = MPOOL.filter(m => !m.ok || m.ok()),
      l = [];
    while (l.length < 3 && pool.length) l.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0].id);
    S.mis = { k, l: l.map(id => ({ id, v: 0, got: 0 })), chest: 0 };
    save();
  }
  return S.mis;
}
function EV(name, n) {
  if (!misOn()) return;
  const M = missions();
  let ch = 0;
  M.l.forEach(x => {
    const m = MPOOL.find(q => q.id == x.id);
    if (!m || m.ev != name || x.v >= m.m) return;
    x.v = Math.min(m.m, x.v + (n || 1));
    ch = 1;
    if (x.v >= m.m) setTimeout(() => toast(`🎯 Mission accomplie : ${m.n} !`), 600);
  });
  if (ch) {
    save();
    misBadge();
  }
}
function misBadge() {
  const e = document.getElementById('mbdg');
  if (!e) return;
  if (!misOn()) {
    e.hidden = true;
    return;
  }
  const M = missions();
  e.hidden = !(
    M.l.some(x => {
      const m = MPOOL.find(q => q.id == x.id);
      return m && x.v >= m.m && !x.got;
    }) ||
    (M.l.every(x => x.got) && !M.chest)
  );
}
function giveRw(k, v, why) {
  if (k == 'st') award(v, why);
  else {
    if (k == 'sc') S.scr = (S.scr || 0) + v;
    else if (k == 'gem') S.gem = (S.gem || 0) + v;
    else if (k == 'hint') S.inv.hint = (S.inv.hint || 0) + v;
    toast(`+${v} ${RWI[k] || '💡'} ${why || ''}`);
  }
  save();
}
/* coffre */
function chest(title, rw, card) {
  popup(
    `<h2>🎁 ${esc(title)}</h2><div class="chest" id="chst"><span class="chl">🎁</span></div><p class="muted" id="chtx">Touche le coffre pour l'ouvrir !</p><div id="chrw"></div>`
  );
  const c = $('#chst');
  let opened = false;
  c.onclick = () => {
    if (opened) return;
    opened = true;
    c.classList.add('open');
    try {
      SFX('perfect');
    } catch (_) {}
    setTimeout(() => {
      try {
        confetti();
      } catch (_) {}
      const items = [];
      rw.forEach(([k, v]) => {
        giveRw(k, v, 'coffre');
        items.push(`<span class="chi">+${v} ${k == 'hint' ? '💡' : RWI[k]}</span>`);
      });
      if (card) {
        const r = albumGive();
        if (r)
          items.push(
            r.dup
              ? `<span class="chi">📸 Carte en double → +10 🔩</span>`
              : `<span class="chi new">📸 Nouvelle carte souvenir n°${r.i + 1} !</span>`
          );
      }
      $('#chtx').textContent = 'Tu as gagné :';
      $('#chrw').innerHTML = `<div class="chis">${items.join('')}</div><button onclick="closePop();render()">Super !</button>`;
      $('#chrw')
        .querySelectorAll('.chi')
        .forEach((e, i) =>
          e.animate(
            [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1.2)', opacity: 1, offset: 0.7 }, { transform: 'scale(1)' }],
            { duration: 420, delay: i * 160, fill: 'backwards' }
          )
        );
    }, 700);
  };
}
/* album souvenirs */
function albumGive() {
  const PH = CONTENU.photos || [];
  if (!PH.length) return null;
  S.alb = Array.isArray(S.alb) ? S.alb : [];
  const miss = PH.map((_, i) => i).filter(i => !S.alb.includes(i));
  if (!miss.length || (Math.random() < 0.15 && S.alb.length)) {
    S.scr = (S.scr || 0) + 10;
    save();
    return { dup: 1 };
  }
  const i = miss[Math.floor(Math.random() * miss.length)];
  S.alb.push(i);
  save();
  if (S.alb.length >= PH.length) ACH('albumAll');
  return { i };
}
/* tutoriels */
const TUTO = {
  memory: ['tap', 'Touche deux cartes pour les retourner'],
  colony: ['tap', 'Touche une boîte pour l’envoyer'],
  melee: ['drag', 'Glisse ton doigt sur les lettres d’un mot'],
  flappy: ['tap', 'Touche l’écran pour faire voler Célestine'],
  balls: ['tap2', 'Touche une fiole, puis celle où verser'],
  hockey: ['drag', 'Glisse le doigt pour bouger ta palette'],
  bubble: ['drag', 'Vise avec le doigt, puis lâche pour tirer'],
  zip: ['drag', 'Trace un chemin du 1 jusqu’au dernier numéro'],
  arrows: ['tap', 'Touche une flèche pour la libérer'],
  picross: ['drag', 'Touche ou glisse pour remplir les cases'],
  simon: ['tap', 'Écoute, puis répète la mélodie'],
  sudoku: ['tap2', 'Touche une case, puis un chiffre'],
  photo: ['tap', 'Observe bien la photo avant les questions'],
  stack: ['tap', 'Touche l’écran pour lâcher le cadeau'],
  blocks: ['drag', 'Fais glisser une pièce sur la grille'],
  fleche: ['tap', 'Touche une définition, puis écris le mot'],
  rush: ['drag', 'Fais glisser les véhicules pour libérer la voiture'],
  candy: ['swipe', 'Fais glisser un bonbon vers son voisin'],
  g2048: ['swipe', 'Glisse pour déplacer toutes les tuiles'],
  spot: ['tap', 'Touche les différences sur une des photos'],
  relier: ['drag', 'Relie les points de même couleur'],
  pins: ['tap', 'Touche une épingle pour la retirer'],
  quiz: ['tap', 'Écris ta réponse puis valide'],
  jigsaw: ['drag', 'Fais glisser les pièces, touche-les pour les tourner']
};
function tuto(g) {
  S.tuto = S.tuto || {};
  const t = TUTO[g];
  if (!t || S.tuto[g]) return;
  S.tuto[g] = 1;
  save();
  setTimeout(() => {
    const box = document.querySelector('#gwin .gwbox') || document.body;
    const o = document.createElement('div');
    o.className = 'tuto t-' + t[0];
    o.innerHTML = `<div class="tutoz"><span class="tuh">👆</span>${t[0] == 'drag' ? '<i class="tug"></i>' : ''}${t[0] != 'swipe' && t[0] != 'drag' ? '<i class="tur"></i>' : ''}</div><p>${esc(t[1])}</p><small>Touche pour commencer</small>`;
    const kill = e => {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
    };
    let gone = 0;
    const bye = () => {
      if (gone) return;
      gone = 1;
      o.style.transition = 'opacity .25s';
      o.style.opacity = 0;
      setTimeout(() => o.remove(), 450);
    };
    o.addEventListener('pointerdown', e => {
      kill(e);
      bye();
    });
    ['pointerup', 'click', 'touchstart', 'touchend', 'touchmove', 'mousedown', 'mouseup'].forEach(t =>
      o.addEventListener(t, kill, { passive: false })
    );
    box.appendChild(o);
    setTimeout(() => {
      if (o.isConnected && !gone) {
        gone = 1;
        o.style.pointerEvents = 'none';
        o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).onfinish = () => o.remove();
      }
    }, 3600);
  }, 150);
}
/* transfert de progression */
async function packCode(obj, prefix) {
  let js = JSON.stringify(obj);
  let b;
  try {
    if (window.CompressionStream) {
      const cs = new Blob([js]).stream().pipeThrough(new CompressionStream('gzip'));
      const buf = new Uint8Array(await new Response(cs).arrayBuffer());
      let s2 = '';
      for (let i = 0; i < buf.length; i += 8192) s2 += String.fromCharCode.apply(null, buf.subarray(i, i + 8192));
      b = 'z' + btoa(s2);
    }
  } catch (_) {}
  if (!b) b = 'j' + btoa(unescape(encodeURIComponent(js)));
  return prefix + '.' + b;
}
// gzip sans DecompressionStream (anciens iPad / iPhone avant iOS 16.4)
function gunzipJS(u) {
  let p = 10,
    bit = 0,
    bc = 0;
  const fl = u[3],
    out = [];
  if (fl & 4) p += 2 + (u[p] | (u[p + 1] << 8));
  if (fl & 8) while (u[p++]);
  if (fl & 16) while (u[p++]);
  if (fl & 2) p += 2;
  const rb = n => {
      let v = 0;
      for (let i = 0; i < n; i++) {
        if (!bc) {
          bit = u[p++];
          bc = 8;
        }
        v |= (bit & 1) << i;
        bit >>= 1;
        bc--;
      }
      return v;
    },
    mk = ls => {
      const cnt = new Uint16Array(16),
        sym = new Uint16Array(ls.length),
        off = new Uint16Array(16);
      for (const l of ls) cnt[l]++;
      cnt[0] = 0;
      for (let i = 1; i < 16; i++) off[i] = off[i - 1] + cnt[i - 1];
      ls.forEach((l, s) => {
        if (l) sym[off[l]++] = s;
      });
      return { cnt, sym };
    },
    dec = h => {
      let c = 0,
        f = 0,
        x = 0;
      for (let l = 1; l < 16; l++) {
        c |= rb(1);
        const n = h.cnt[l];
        if (c - n < f) return h.sym[x + (c - f)];
        x += n;
        f = (f + n) << 1;
        c <<= 1;
      }
      throw new Error('gzip');
    },
    LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258],
    LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0],
    DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577],
    DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  let fin;
  do {
    fin = rb(1);
    const t = rb(2);
    if (t == 0) {
      bc = 0;
      const n = u[p] | (u[p + 1] << 8);
      p += 4;
      for (let i = 0; i < n; i++) out.push(u[p++]);
      continue;
    }
    if (t == 3) throw new Error('gzip');
    let L, D;
    if (t == 1) {
      const l = [];
      for (let i = 0; i < 288; i++) l.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8);
      L = mk(l);
      D = mk(Array(30).fill(5));
    } else {
      const hl = rb(5) + 257,
        hd = rb(5) + 1,
        hc = rb(4) + 4,
        O = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15],
        cl = Array(19).fill(0),
        ls = [];
      for (let i = 0; i < hc; i++) cl[O[i]] = rb(3);
      const C = mk(cl);
      while (ls.length < hl + hd) {
        const s = dec(C);
        if (s < 16) ls.push(s);
        else if (s == 16) for (let r = 3 + rb(2), v = ls[ls.length - 1]; r--; ) ls.push(v);
        else for (let r = s == 17 ? 3 + rb(3) : 11 + rb(7); r--; ) ls.push(0);
      }
      L = mk(ls.slice(0, hl));
      D = mk(ls.slice(hl));
    }
    for (;;) {
      const s = dec(L);
      if (s < 256) out.push(s);
      else if (s == 256) break;
      else {
        const n = LB[s - 257] + rb(LE[s - 257]),
          d = dec(D),
          ds = DB[d] + rb(DE[d]);
        for (let k = 0; k < n; k++) out.push(out[out.length - ds]);
      }
    }
  } while (!fin);
  return new Uint8Array(out);
}
// type d'appareil, pour les messages du suivi quand quelque chose ne marche pas
function appareil() {
  const u = navigator.userAgent,
    v = (/OS (\d+[_.]\d+)/.exec(u) || /Android (\d+)/.exec(u) || [])[1] || '';
  // un vieil iPad (iOS 12 et avant) dit « iPad » dans son nom mais n'a pas maxTouchPoints : avant, il passait pour un ordinateur
  return (/iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /iPhone/.test(u) ? 'iPhone' : /Android/.test(u) ? 'Android' : 'PC') + (v ? ' ' + v.replace('_', '.') : '');
}
async function unpackCode(code) {
  code = code.trim().replace(/\s+/g, '');
  const m = /^(AV1|VR1)\.([zj])(.+)$/.exec(code);
  if (!m) throw new Error('code');
  let js;
  if (m[2] == 'z') {
    const bin = atob(m[3]),
      u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    if (window.DecompressionStream) {
      const ds = new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'));
      js = await new Response(ds).text();
    } else js = new TextDecoder().decode(gunzipJS(u));
  } else js = decodeURIComponent(escape(atob(m[3])));
  return { kind: m[1], data: JSON.parse(js) };
}
function syncHTML() {
  const relie = !!LIEN;
  return `<h2>📲 Jouer sur un autre appareil</h2><div class="panel"><p class="muted" style="margin:0 0 8px">${
    relie
      ? '✅ Cet appareil est relié : ta partie te suit toute seule sur tes appareils reliés (il suffit d’avoir Internet).'
      : 'Relie ta tablette, ton téléphone et ton PC une seule fois : ensuite, ta partie te suit toute seule de l’un à l’autre.'
  }</p><div class="row"><button onclick="lienCode()">🔗 ${relie ? 'Relier un autre appareil' : 'Afficher mon code'}</button><button class="alt" onclick="lienEntre()">⌨️ Entrer un code</button></div><p class="muted" style="margin:12px 0 6px;font-size:.8rem">Sans Internet, tu peux aussi copier ta progression ici et la coller sur l’autre appareil.</p><div class="row"><button class="alt" onclick="syncExport()">📤 Copier mon code</button><button class="alt" onclick="syncImport()">📥 Coller un code</button></div></div><h2>🎁 Fichier mystère</h2><div class="panel center"><p class="muted" style="margin:0 0 8px">${YTM.count() ? '✅ Fichier mystère ouvert… patience 😉' : "Si Valentin t'a envoyé un fichier mystère, ouvre-le ici."}</p>${mysBtn()}</div>`;
}
// au lancement d'une partie, sur un appareil pas encore relié : on propose de relier ses appareils (jusqu'à ce qu'il
// soit relié, ou qu'elle réponde « un seul appareil », retenu dans avent_lienno)
function lienRappel() {
  try {
    if (LIEN || localStorage.getItem('avent_lienno')) return;
  } catch (_) {
    return;
  }
  let n = 0;
  const essai = () => {
    if (LIEN) return;
    if (document.getElementById('storyo') || $('#pop').innerHTML || document.getElementById('smo')) return ++n < 40 && setTimeout(essai, 3000);
    popup(
      `<h2>📲 Tu joues sur plusieurs appareils ?</h2><p>Pour que ta partie te suive de ta tablette à ton téléphone, relie-les <b>une seule fois</b> :</p><p class="muted" style="font-size:.85rem">1. Sur un appareil, touche <b>🔗 Afficher mon code</b>.<br>2. Sur l’autre, touche <b>⌨️ Entrer un code</b> et tape-le.<br>L’appareil qui tape le code reprend la partie de l’autre.</p><div class="row"><button onclick="closePop();lienCode()">🔗 Afficher mon code</button><button class="alt" onclick="closePop();lienEntre()">⌨️ Entrer un code</button></div><p style="margin:10px 0 0"><button class="alt" onclick="try{localStorage.setItem('avent_lienno','1')}catch(_){};closePop()">Je joue sur un seul appareil</button> <button class="alt" onclick="closePop()">Plus tard</button></p>`
    );
    slog('🔗', 'Proposition de relier ses appareils affichée');
  };
  setTimeout(essai, 4000);
}
/* relier les appareils de Célestine (une seule fois) : un code de 6 lettres, valable 15 minutes, donne le lien de la partie en ligne */
const LIENU = SYNCU + '-lien/',
  LIENA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
// cet appareil ENVOIE sa partie : elle part en ligne avec le code (et l'emplacement), puis il est relié
async function lienCode() {
  const hasard = n => [...crypto.getRandomValues(new Uint8Array(n))].map(v => LIENA[v % LIENA.length]).join(''),
    l = LIEN || hasard(16),
    c = hasard(6),
    at = Date.now();
  toast('⏳ Envoi de ta partie…');
  try {
    const o = { ...S, _at: at };
    for (const k in o) if (typeof o[k] == 'string' && o[k].startsWith('data:') && o[k].length > 20000) delete o[k];
    const g = await packCode(o, 'AV1'),
      r = await fetch(LIENU + c + '.json?x-http-method-override=PUT', { method: 'POST', body: JSON.stringify({ l, at, s: SVSL, n: casesOk(S), g }) });
    if (!r.ok) throw new Error('serveur ' + r.status);
  } catch (e) {
    slog('⚠️', `Relier : envoi du code impossible (${(e && e.message) || e}) · ${appareil()}`);
    return toast('❌ Il faut Internet pour relier tes appareils');
  }
  LIEN = l;
  try {
    localStorage.setItem('avent_lien', l);
  } catch (_) {}
  NUA = 1;
  S._at = at;
  save();
  nuaPousse(1);
  slog('🔗', `Code pour relier un appareil affiché (${casesOk(S)} cases réussies) · ${appareil()}`);
  popup(
    `<h2>🔗 Relier un autre appareil</h2><p>Sur ton autre appareil, ouvre <b>⚙️ Paramètres → ⌨️ Entrer un code</b> et tape :</p><p class="lienc">${c}</p><p class="muted" style="font-size:.8rem">Valable 15 minutes. Ta partie (${casesOk(S)} cases réussies) arrivera sur l’autre appareil. Ensuite, elle te suivra toute seule d’un appareil à l’autre.</p><button onclick="closePop();render()">OK</button>`
  );
}
const casesOk = o => Object.values((o && o.days) || {}).filter(x => x && x.done).length;
function lienEntre() {
  popup(
    `<h2>⌨️ Entrer un code</h2><p>Tape le code de 6 lettres affiché sur ton autre appareil (<b>⚙️ Paramètres → 🔗 Afficher mon code</b>).</p><input id="lienin" class="lieni" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABC234"><p class="muted" style="font-size:.8rem">Cet appareil reprend la partie de l’autre appareil.</p><button onclick="lienDo()">Relier</button><button class="alt" onclick="closePop()">Annuler</button>`
  );
  setTimeout(() => {
    const i = $('#lienin');
    if (i) i.focus();
  }, 200);
}
// cet appareil REÇOIT la partie de l'appareil qui a affiché le code (garde = 1 : il garde la sienne, plus avancée, qui part sur l'autre)
let lienR = null;
async function lienDo(garde) {
  if (garde == null) {
    const c = (($('#lienin') || {}).value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (c.length != 6) return toast('Le code fait 6 lettres');
    let r = null;
    try {
      const x = await fetch(LIENU + c + '.json', { cache: 'no-store' });
      if (!x.ok) throw new Error('serveur ' + x.status);
      r = await x.json();
    } catch (e) {
      slog('⚠️', `Relier : lecture du code impossible (${(e && e.message) || e}) · ${appareil()}`);
      return toast('❌ Il faut Internet pour relier tes appareils');
    }
    if (!r || !r.l || !r.g || Date.now() - (r.at || 0) > 15 * 60000) {
      slog('⚠️', `Relier : code ${c} refusé (${!r ? 'inconnu' : 'trop vieux'}) · ${appareil()}`);
      return toast('❌ Ce code ne marche pas (ou il a plus de 15 minutes) : affiches-en un nouveau sur l’autre appareil');
    }
    try {
      r.o = (await unpackCode(r.g)).data;
      if (!r.o || !Array.isArray(r.o.opened)) throw new Error('partie vide');
    } catch (e) {
      slog('⚠️', `Relier : partie reçue illisible (${(e && e.message) || e}) · ${appareil()}`);
      return toast('❌ La partie n’a pas pu être lue : réessaie avec un nouveau code');
    }
    lienR = r;
    // celle de cet appareil est plus avancée : on lui demande laquelle garder
    if (casesOk(S) > casesOk(r.o))
      return popup(
        `<h2>🤔 Quelle partie garder ?</h2><p>Cet appareil a <b>${casesOk(S)} cases réussies</b>, l’autre <b>${casesOk(r.o)}</b>.</p><button onclick="lienDo(1)">Garder celle-ci (${casesOk(S)} cases)</button><button class="alt" onclick="lienDo(0)">Prendre celle de l’autre (${casesOk(r.o)} cases)</button>`
      );
  }
  const r = lienR;
  if (!r) return closePop();
  closePop();
  const o = garde ? { ...S, _at: Date.now() } : r.o;
  if (!garde) {
    for (const k in S) if (typeof S[k] == 'string' && S[k].startsWith('data:') && !(k in o)) o[k] = S[k];
    o._at = r.at;
  }
  // la partie gardée va dans le même emplacement que sur l'autre appareil, puis l'appli redémarre dessus
  window.__noSave = 1;
  try {
    const n = r.s >= 1 && r.s <= 3 ? r.s : SVSL;
    localStorage.setItem(slotKey(n), JSON.stringify(o));
    localStorage.setItem('avent_slot', n);
    localStorage.setItem('avent_lien', r.l);
    if (!garde) nuaBaseMet(r.at, r.l, n);
    sessionStorage.setItem('nuaToast', '3');
  } catch (_) {}
  slog('🔗', `Nouvel appareil relié · ${appareil()} · ${garde ? 'garde sa partie' : 'reprend celle de l’autre'} (${casesOk(o)} cases réussies)`);
  setTimeout(() => location.reload(), 400);
}
function syncCopie() {
  const t = $('#syncout');
  if (!t) return;
  const fini = ok => toast(ok ? '✅ Code copié !' : 'Garde le doigt sur le code puis « Tout sélectionner » et « Copier »');
  try {
    navigator.clipboard.writeText(t.value).then(() => fini(1), () => {
      t.select();
      t.setSelectionRange(0, t.value.length);
      fini(document.execCommand('copy'));
    });
  } catch (_) {
    t.select();
    t.setSelectionRange(0, t.value.length);
    fini(document.execCommand('copy'));
  }
}
async function syncExport() {
  const o = { ...S };
  for (const k in o) if (typeof o[k] == 'string' && o[k].startsWith('data:') && o[k].length > 20000) delete o[k];
  const code = await packCode(o, 'AV1');
  let ok = false;
  try {
    await navigator.clipboard.writeText(code);
    ok = true;
  } catch (_) {}
  popup(
    `<h2>📤 Ton code de progression</h2><p>${ok ? '✅ Code copié ! Colle-le sur ton autre appareil, dans « 📥 Coller un code ».' : 'Copie ce code, puis colle-le sur ton autre appareil.'}</p><textarea class="synct" id="syncout" readonly onclick="this.select()">${code}</textarea><button class="alt" onclick="syncCopie()">📋 Copier le code</button><p class="muted" style="font-size:.8rem">Le code contient tout : cases, étoiles, œufs, succès, album… (sauf une photo de puzzle personnalisée).</p><button onclick="closePop()">OK</button>`
  );
}
function syncImport() {
  popup(
    `<h2>📥 Coller un code</h2><p>Colle ici le code copié sur ton autre appareil.</p><textarea class="synct" id="syncin" placeholder="Colle ton code ici…"></textarea><p class="muted" style="font-size:.8rem">⚠️ La progression de cet appareil sera remplacée par celle du code.</p><button onclick="syncDo()">Importer</button><button class="alt" onclick="closePop()">Annuler</button>`
  );
}
async function syncDo() {
  const v = (($('#syncin') || {}).value || '').trim();
  // c'est le code de 6 lettres pour relier ses appareils (tapé ici par erreur) : on relie quand même
  if (/^[A-Za-z0-9]{6}$/.test(v)) {
    closePop();
    lienEntre();
    setTimeout(() => {
      const i = $('#lienin');
      if (i) ((i.value = v.toUpperCase()), lienDo());
    }, 250);
    return;
  }
  try {
    const r = /^AVENT-/.test(v)
      ? { kind: 'AV1', data: { ...S, ...JSON.parse(decodeURIComponent(escape(atob(v.slice(6))))), sim: 0 } }
      : await unpackCode(v);
    if (r.kind == 'VR1') {
      S.vrec = r.data;
      save();
      closePop();
      toast(`⚔️ Records de ${VNAME} importés !`);
      return render();
    }
    const o = r.data;
    if (!o || !Array.isArray(o.opened)) throw new Error('bad');
    for (const k in S) if (typeof S[k] == 'string' && S[k].startsWith('data:') && !(k in o)) o[k] = S[k];
    // plus aucune sauvegarde avant le redémarrage (sinon l'ancienne partie écraserait celle qu'on vient de coller)
    o._at = Date.now();
    window.__noSave = 1;
    localStorage.setItem(KEY, JSON.stringify(o));
    closePop();
    toast('✅ Progression importée !');
    slog('📥', `Code de progression collé (${casesOk(o)} cases réussies) · ${appareil()}`);
    setTimeout(() => location.reload(), 700);
  } catch (e) {
    slog('⚠️', `Code de progression refusé (${v.length} caractères, ${(e && e.message) || e}) · ${appareil()}`);
    toast('❌ Ce code ne fonctionne pas, vérifie qu’il est complet');
  }
}
async function vrecExport() {
  const o = {};
  Object.entries(S.st || {}).forEach(([g, x]) => {
    const r = {};
    if (x.bs != null) r.s = x.bs;
    if (x.bt != null) r.t = Math.round(x.bt * 10) / 10;
    if (Object.keys(r).length) o[g] = r;
  });
  const code = await packCode(o, 'VR1');
  try {
    await navigator.clipboard.writeText(code);
  } catch (_) {}
  popup(
    `<h2>⚔️ Code de tes records</h2><p>Envoie-lui ce code : elle le colle dans <b>🎮 menu de démarrage → ⚙️ Options → 📥 Coller un code</b>, et tes records apparaissent à battre dans chaque jeu.</p><textarea class="synct" readonly onclick="this.select()">${code}</textarea><p class="muted">${Object.keys(o).length} jeu(x) avec un record.</p><button onclick="closePop()">OK</button>`
  );
}
/* musique d'ambiance */
function bgmOn() {
  return S.bgm !== false && S.sound !== false && S.music !== false;
}
function bgm() {
  if (window.__vidOn) return;
  if (typeof ALBM != 'undefined' && ALBM.on) return;
  try {
    if (YTM.on()) return;
  } catch (_) {}
  try {
    if (!bgmOn() || document.getElementById('gwin')) return;
    const f = MUS.fond();
    if (MUS.cur == f) return;
    MUS.play(f, 0.025);
    MUS._bg = 1;
  } catch (_) {}
}
