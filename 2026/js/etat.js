/* ---------- État ---------- */
const SVSL = (() => {
    try {
      const n = +localStorage.getItem('avent_slot');
      return n >= 1 && n <= 3 ? n : 1;
    } catch (_) {
      return 1;
    }
  })(),
  slotKey = n => (n > 1 ? 'avent_v5_s' + n : CLE_SAUVEGARDE);
const KEY = slotKey(SVSL);
try {
  localStorage.removeItem('avent_v3');
  localStorage.removeItem('avent_v4');
} catch (e) {}
let S = {
  pts: 0,
  earned: 0,
  opened: [],
  map: [],
  days: {},
  carnet: {},
  streak: 0,
  lastStreak: 0,
  inv: { hint: 0, joker: 0, dbl: 0, early: 0, jeton: 0 },
  early: [],
  scr: 0,
  gem: 0,
  cap: 2,
  lab: {},
  own: [],
  bons: [],
  theme: 'sapin',
  sound: true,
  storm: false,
  wheel: '',
  sim: 0,
  lvl: 0,
  diff: null,
  perm: [],
  moves: 0,
  t: 0,
  started: false,
  done: false,
  auto: false,
  best: {},
  puzWon: {}
};
let view = 'cal',
  cur = 0,
  U = [],
  G = {};
try {
  // la sauvegarde n'est JAMAIS effacée toute seule : seulement si Célestine l'efface elle-même (menu des emplacements)
  // ou par la remise à zéro générale décidée par Valentin (REMISE_A_ZERO dans js/config.js)
  let o = JSON.parse(localStorage.getItem(KEY) || '{}');
  // si l'appareil n'arrive plus à écrire sa sauvegarde (stockage plein), la partie la plus récente est gardée le temps
  // de la session dans sessionStorage (une autre réserve) : on la prend si elle est plus récente
  try {
    const sp = sessionStorage.getItem('avent_secours_' + KEY);
    if (sp) {
      const so = JSON.parse(sp);
      if ((so._at || 0) >= (o._at || 0)) o = so;
      else sessionStorage.removeItem('avent_secours_' + KEY);
    }
  } catch (_) {}
  Object.assign(S, o);
  S.inv = Object.assign({ hint: 0, joker: 0, dbl: 0, early: 0, jeton: 0 }, o.inv || {});
} catch (e) {}
// demande au navigateur de ne jamais vider le stockage de l'appli, même s'il manque de place
try {
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
} catch (_) {}
let IMG = DEF_IMG;
try {
  IMG = localStorage.getItem('avent_img') || DEF_IMG;
} catch (e) {}
function save() {
  if (window.__noSave) return;
  // heure de la dernière vraie modification (pas avant d'avoir comparé avec la partie en ligne : voir nuaVerifie())
  // le temps de jeu (S.tj, qui avance tout seul) n'est pas une modification : sinon un appareil resté ouvert
  // se croirait toujours le plus récent et écraserait la partie jouée sur l'autre
  const j = nuaJ();
  if (NUA && j !== nuaDer) S._at = Date.now();
  nuaDer = j;
  const js = JSON.stringify(S);
  try {
    localStorage.setItem(KEY, js);
    if (sessionStorage.getItem('avent_secours_' + KEY)) sessionStorage.removeItem('avent_secours_' + KEY);
  } catch (e) {
    // stockage plein : la partie est gardée dans la réserve de la session (et elle part en ligne)
    try {
      sessionStorage.setItem('avent_secours_' + KEY, js);
    } catch (_) {}
    if (!save.dit) {
      save.dit = 1;
      setTimeout(() => slog('⚠️', 'Sauvegarde impossible sur l’appareil (stockage plein ?) · ' + nuaPlace() + ' · ' + appareil()), 2000);
    }
  }
  try {
    syncState();
  } catch (_) {}
  nuaEnvoie();
}
/* ---------- Suivi en direct (Firebase) ---------- */
const SYNCU = 'https://calendrier-celestine-default-rtdb.europe-west1.firebasedatabase.app/avent-c7v4k9q2/' + (CONTENU.syncRoom || 'c');
let syncT = 0;
// 📵 un appareil de Valentin (bouton du mode admin, gardé dans « avent_valentin », hors de la sauvegarde) n'envoie rien au
// suivi et ne prend ni les attaques ni les cadeaux : le suivi ne montre que les appareils de Célestine
function appValentin() {
  try {
    return localStorage.getItem('avent_valentin') == '1';
  } catch (_) {
    return false;
  }
}
// 📡 seuls les appareils Apple de Célestine (iPad, iPhone) parlent au suivi : jamais un appareil de Valentin, jamais une
// partie en jour simulé (mode admin), jamais un Android ou un ordinateur (dans la version de test, tous les appareils)
function suiviOk() {
  try {
    if (VERSION_TEST) return true;
    if (appValentin() || (typeof S != 'undefined' && S && S.sim)) return false;
    return typeof appareil == 'function' && /^(iPad|iPhone)/.test(appareil());
  } catch (_) {
    return false;
  }
}
function syncReq(p, m, b) {
  try {
    if (!/^https?:/.test(location.protocol) || !suiviOk()) return;
    fetch(SYNCU + '/' + p + '.json' + (m == 'POST' ? '' : '?x-http-method-override=' + m), {
      method: 'POST',
      body: JSON.stringify(b),
      keepalive: true,
      mode: 'no-cors'
    }).catch(() => {});
  } catch (_) {}
}
function instPend() {
  try {
    return !codeOk() || !!document.getElementById('inst') || (APP.web() && !APP.standalone() && !sessionStorage.getItem('instSkip'));
  } catch (_) {
    return false;
  }
}
function syncSnap() {
  let L = 0;
  try {
    L = lvl();
  } catch (_) {}
  let A = 0;
  try {
    A = Object.keys(achS()).length;
  } catch (_) {}
  let E = 0;
  try {
    E = eggs().length;
  } catch (_) {}
  const D = {};
  for (const k in S.days || {}) {
    const x = S.days[k] || {};
    D[k] = { d: x.done ? 1 : 0, l: x.lost ? 1 : 0, f: x.fails || 0, s: x.score || 0, e: x.extra || 0 };
  }
  return {
    at: Date.now(),
    acc: S.accTry || 0,
    enq: {
      x: Object.keys(S.enqX || {}).length,
      l: (S.enqL || []).length,
      n: Object.values(S.enqN || {}).filter(v => v && String(v).trim()).length
    },
    rev: (S.story || {}).rev || 0,
    sim: S.sim || 0,
    ap: appareil(),
    pts: S.pts,
    earned: S.earned,
    lvl: L + 1,
    lvlN: LEVELS[L][1],
    scr: S.scr || 0,
    gem: S.gem || 0,
    inv: S.inv || {},
    eggs: E,
    ach: A,
    achT: typeof ACHS != 'undefined' ? ACHS.length : 0,
    opened: S.opened || [],
    days: D,
    streak: S.streak || 0,
    bons: (S.bons || []).map(b => ({ ic: b.ic, n: b.n, u: b.used ? 1 : 0, at: b.at || 0 })),
    own: S.own || [],
    puz: {
      diff: S.diff || null,
      done: !!S.done,
      auto: !!S.auto,
      moves: S.moves || 0,
      t: S.t || 0,
      ok: (S.perm || []).filter((v, i) => v == i).length
    },
    secret: S.secret ? { done: !!S.secret.done, score: S.secret.score || 0 } : null,
    boss: S.boss || {},
    bossTry: S.bossTry || {},
    bossOk: S.bossOk || {},
    vids: (() => {
      try {
        return vidN();
      } catch (_) {
        return 0;
      }
    })(),
    vidT: (CONTENU.videos || []).length,
    alb: (() => {
      try {
        return alRev();
      } catch (_) {
        return 0;
      }
    })(),
    albT: (() => {
      try {
        return alTotal();
      } catch (_) {
        return 0;
      }
    })(),
    vb: S.vbDone || 0,
    machine: S.secretDone ? 1 : 0,
    puzWon: S.puzWon || {},
    lang: S.lang || 'fr',
    saves: Object.keys(S.vsave || {}),
    set: { lum: S.lum == null ? 100 : S.lum, fsz: S.fsz || 'n', warm: !!S.warm, snd: S.sound !== false, mus: S.music !== false }
  };
}
function syncState() {
  clearTimeout(syncT);
  syncT = setTimeout(() => syncReq('state', 'PUT', syncSnap()), 1500);
}
function syncLive(g) {
  try {
    const o = {
      at: Date.now(),
      view: typeof view != 'undefined' ? view : '',
      vis: document.hidden ? 0 : 1,
      sim: S.sim || 0,
      ap: appareil()
    };
    if (g !== undefined) window.__lg = g;
    if (window.__lg) o.game = window.__lg;
    syncReq('live', 'PUT', o);
  } catch (_) {}
}
function slog(ic, txt) {
  syncReq('log', 'POST', { at: Date.now(), ic, txt, sim: S.sim || 0 });
}
/* ---------- Partie en ligne : la même progression sur les appareils RELIÉS de Célestine ---------- */
// Seuls les appareils reliés entre eux (une seule fois, avec un code de 6 lettres : lienCode() / lienEntre() dans
// js/records-missions-transfert.js) partagent une partie. Le lien (identifiant au hasard) est gardé dans « avent_lien » sur
// l'appareil. Un appareil non relié (ceux de Valentin quand il teste) ne reprend et n'envoie jamais rien.
// Chaque appareil relié envoie sa partie (compressée, comme le code de transfert) dès qu'elle change, dans
// <salon>-partie/<lien>/s<emplacement> (à côté du salon du suivi, pour que l'appli de suivi ne télécharge pas les parties)
// ({ m: { at, raz, sc, del }, c: code }). À l'ouverture, au retour dans l'appli et toutes les minutes, il regarde
// la partie en ligne : si elle est plus récente (faite sur un autre appareil), il la reprend et se recharge.
// NUA : 0 = pas encore comparée (on ne date pas et on n'envoie rien : un appareil neuf n'écrase pas la vraie partie),
// 1 = comparée, 2 = pas de connexion (on continue à dater, la partie partira au retour d'Internet).
// La « base » (avent_nuab_<lien>_<emplacement>) = l'heure de la version que CET appareil a échangée en dernier avec le
// serveur (envoyée avec succès ou reprise). Si la partie en ligne n'a plus cette heure-là, c'est que l'autre appareil a
// joué depuis : on la reprend (ou, si les deux ont joué chacun de leur côté, on garde la plus avancée). On ne se fie
// donc plus aux horloges des appareils, et un appareil n'envoie jamais sa partie par-dessus celle d'un autre.
let NUA = 0,
  nuaT = 0,
  nuaDer = '';
let LIEN = '';
try {
  LIEN = localStorage.getItem('avent_lien') || '';
} catch (_) {}
// la partie, sans ce qui change tout seul (heure de la dernière modification, temps de jeu)
function nuaJ() {
  const { _at, tj, ...r } = S;
  return JSON.stringify(r);
}
nuaDer = nuaJ();
const nuaP = n => SYNCU + '-partie/' + LIEN + '/s' + n,
  nuaScore = o => (o ? Object.values(o.days || {}).filter(x => x && x.done).length * 1000 + (o.earned || 0) + (o.opened || []).length : 0),
  nuaBK = (l, n) => 'avent_nuab_' + l + '_' + n;
// la base est aussi gardée en mémoire : si l'appareil n'arrive plus à écrire dans son stockage (plein), la comparaison
// reste juste pendant la session (sinon l'appareil reprenait sa propre partie en boucle)
const NUAB = {};
function nuaBase() {
  const k = nuaBK(LIEN, SVSL);
  if (k in NUAB) return NUAB[k];
  try {
    return +localStorage.getItem(k) || 0;
  } catch (_) {
    return 0;
  }
}
// ce qui prend de la place dans le stockage de l'appareil (pour le suivi) : total et les 3 plus grosses clés, en Ko
function nuaPlace() {
  try {
    const t = Object.keys(localStorage)
      .map(k => [k, (k.length + (localStorage.getItem(k) || '').length) * 2])
      .sort((a, b) => b[1] - a[1]);
    const ko = n => Math.round(n / 1024);
    return (
      ko(t.reduce((a, x) => a + x[1], 0)) +
      ' Ko (' +
      t
        .slice(0, 3)
        .map(x => x[0] + ' ' + ko(x[1]))
        .join(', ') +
      ')'
    );
  } catch (_) {
    return '?';
  }
}
function nuaBaseMet(at, l, n) {
  const k = nuaBK(l || LIEN, n || SVSL);
  NUAB[k] = at || 0;
  try {
    localStorage.setItem(k, String(at || 0));
  } catch (_) {}
  // la base n'a pas pu être notée (stockage de l'appareil plein ?) : on le signale une fois au suivi
  try {
    if (localStorage.getItem(k) !== String(at || 0) && !nuaBaseMet.dit) {
      nuaBaseMet.dit = 1;
      slog('⚠️', 'Partie en ligne : impossible d’écrire sur l’appareil (stockage plein ?) · ' + nuaPlace() + ' · ' + appareil());
    }
  } catch (_) {}
}
// garde-fou contre une boucle de reprises : la version en ligne reprise en dernier (gardée le temps de la session ET sur l'appareil)
function nuaRepDer() {
  let a = 0,
    b = 0;
  try {
    a = +sessionStorage.getItem('nuaRep') || 0;
  } catch (_) {}
  try {
    b = +localStorage.getItem('avent_nuarep') || 0;
  } catch (_) {}
  return Math.max(a, b);
}
function nuaEnvoie() {
  if (NUA != 1 || !S._at || !LIEN) return;
  clearTimeout(nuaT);
  nuaT = setTimeout(nuaPousse, 1500);
}
// envoie la partie de cet appareil, seulement si personne d'autre n'a envoyé la sienne depuis notre dernier échange
async function nuaPousse(force) {
  clearTimeout(nuaT);
  nuaT = 0;
  try {
    if (!/^https?:/.test(location.protocol) || NUA != 1 || !LIEN) return;
    const base = nuaBase();
    if (!force) {
      const x = await fetch(nuaP(SVSL) + '/m.json', { cache: 'no-store' });
      if (!x.ok) return;
      const m = await x.json();
      // l'autre appareil a joué depuis : on ne l'écrase pas, on compare (et on reprend sa partie si besoin)
      if (m && m.raz === REMISE_A_ZERO && m.at !== base && m.at !== S._at) return nuaVerifie();
    }
    const at = S._at,
      o = { ...S };
    for (const k in o) if (typeof o[k] == 'string' && o[k].startsWith('data:') && o[k].length > 20000) delete o[k];
    const b = JSON.stringify({ m: { at, raz: REMISE_A_ZERO, sc: nuaScore(S) }, c: await packCode(o, 'AV1') });
    const r = await fetch(nuaP(SVSL) + '.json?x-http-method-override=PUT', { method: 'POST', body: b, keepalive: b.length < 60000 });
    if (r.ok) nuaBaseMet(at); // seulement une fois que le serveur l'a vraiment reçue
  } catch (_) {}
}
// emplacement effacé par Célestine : on l'efface aussi en ligne (sinon l'autre appareil le ferait revenir)
function nuaEfface(n) {
  if (!LIEN) return;
  const at = Date.now();
  try {
    fetch(nuaP(n) + '.json?x-http-method-override=PUT', {
      method: 'POST',
      body: JSON.stringify({ m: { at, raz: REMISE_A_ZERO, del: 1 } }),
      keepalive: true
    })
      .then(r => r.ok && nuaBaseMet(at, LIEN, n))
      .catch(() => {});
  } catch (_) {}
}
// en reprenant la partie de l'autre appareil, on garde les guirlandes de Noël allumées sur celui-ci (jeu bonus, sans étoiles)
function nuaFusion(o) {
  try {
    const g = S.guirl;
    if (!g) return;
    if (!o.guirl) return (o.guirl = g);
    o.guirl.niv = { ...(g.niv || {}), ...(o.guirl.niv || {}) };
    o.guirl.rc = { ...(g.rc || {}), ...(o.guirl.rc || {}) };
  } catch (_) {}
}
let nuaEnCours = 0;
// 🛑 la partie de l'autre appareil n'est reprise qu'à l'ouverture de l'appli (dans ses 20 premières secondes, avant qu'elle
// joue) : jamais en pleine partie, car reprendre recharge l'appli et ça ressemblait à un plantage (roue, guirlandes…).
// Sinon, elle sera reprise à la prochaine ouverture. Et jamais deux fois la même version : elle est notée dans l'adresse
// (rep=…), qui reste même quand le stockage de l'appareil est plein
const NUADEB = Date.now(),
  nuaOuverture = () => Date.now() - NUADEB < 20000 && !document.body.classList.contains('playing'),
  nuaRepURL = () => +new URLSearchParams(location.search).get('rep') || 0;
async function nuaVerifie() {
  // jamais pendant un jeu : reprendre la partie recharge l'appli (le jeu serait coupé), ça attendra la fin du jeu
  if (!LIEN || nuaEnCours || window.__noSave || !/^https?:/.test(location.protocol) || document.body.classList.contains('playing')) return;
  nuaEnCours = 1;
  try {
    let m;
    try {
      const x = await fetch(nuaP(SVSL) + '/m.json', { cache: 'no-store' });
      if (!x.ok) throw 0;
      m = await x.json();
    } catch (_) {
      if (!NUA) NUA = 2;
      return;
    }
    const la = S._at || 0,
      base = nuaBase();
    // rien en ligne (ou une partie d'avant la remise à zéro) : c'est cet appareil qui fait foi
    if (!m || m.raz !== REMISE_A_ZERO || (m.del && !la)) {
      NUA = 1;
      if (nuaScore(S)) {
        if (!la) S._at = Date.now();
        save();
        nuaPousse(1);
      }
      return;
    }
    // autre = l'autre appareil a envoyé une partie depuis notre dernier échange ; moi = on a joué depuis
    let autre, moi;
    if (base) ((autre = m.at !== base), (moi = la > base));
    else if (m.del) ((autre = m.at > la), (moi = !autre));
    else {
      // pas encore de base (1re fois avec cette version) : la plus avancée gagne, à égalité la plus récente
      const a = nuaScore(S),
        b = m.sc || 0;
      autre = b > a || (b == a && m.at > la);
      moi = !autre && (a > b || la > m.at);
    }
    if (autre && moi && !m.del && nuaScore(S) > (m.sc || 0)) autre = 0; // les deux ont joué : la plus avancée gagne
    if (!autre) {
      NUA = 1;
      if (moi) {
        if (la <= m.at) S._at = m.at + 1;
        nuaPousse(1);
      } else nuaBaseMet(m.at);
      return;
    }
    if (m.at === la) {
      // c'est déjà notre version (elle est partie, mais la base n'avait pas été notée)
      NUA = 1;
      return nuaBaseMet(m.at);
    }
    // garde-fou : jamais deux fois la reprise de la même version en ligne (ce serait une boucle : l'appli se rechargerait
    // sans fin et aurait l'air de se refermer toute seule) ; dans ce cas, c'est la partie de cet appareil qui fait foi
    if (nuaRepDer() === m.at) {
      NUA = 1;
      if (!nuaRepDer.dit)
        slog(
          '⚠️',
          `Partie en ligne : reprise bloquée (cette version a déjà été reprise) · ici ${la} / base ${base} / en ligne ${m.at} · ${appareil()}`
        );
      nuaRepDer.dit = 1;
      if (la <= m.at) S._at = m.at + 1;
      nuaBaseMet(m.at);
      return nuaPousse(1);
    }
    if (!nuaOuverture() || nuaRepURL() === m.at) {
      NUA = 1;
      if (!nuaVerifie.dit)
        slog(
          '⏸️',
          `Partie en ligne : l'autre appareil a avancé, reprise à la prochaine ouverture · ici ${la} / en ligne ${m.at} · ${appareil()}`
        );
      nuaVerifie.dit = 1;
      return;
    }
    let o = null;
    if (!m.del) {
      const x = await fetch(nuaP(SVSL) + '/c.json', { cache: 'no-store' }),
        c = await x.json(),
        r = await unpackCode(c);
      o = r.data;
      if (!o || !Array.isArray(o.opened)) throw 0;
      for (const k in S) if (typeof S[k] == 'string' && S[k].startsWith('data:') && !(k in o)) o[k] = S[k];
      nuaFusion(o);
      o._at = m.at;
    }
    // on écrit la partie reprise, et on vérifie qu'elle est vraiment écrite avant de recharger
    // (sinon l'appli rechargerait l'ancienne partie et recommencerait en boucle)
    let ok = 0;
    const js = o ? JSON.stringify(o) : null;
    try {
      if (o) localStorage.setItem(KEY, js);
      else localStorage.removeItem(KEY);
      ok = localStorage.getItem(KEY) === js;
    } catch (_) {}
    // stockage plein : la partie reprise passe par la réserve de la session (lue au rechargement)
    if (!ok && o)
      try {
        sessionStorage.setItem('avent_secours_' + KEY, js);
        ok = sessionStorage.getItem('avent_secours_' + KEY) === js;
      } catch (_) {}
    if (!ok) {
      NUA = 1;
      slog(
        '⚠️',
        'Partie en ligne : reprise impossible, la partie n’a pas pu être écrite sur l’appareil (stockage plein ?) · ' +
          nuaPlace() +
          ' · ' +
          appareil()
      );
      return;
    }
    window.__noSave = 1;
    nuaBaseMet(m.at);
    try {
      sessionStorage.setItem('nuaRep', String(m.at));
    } catch (_) {}
    try {
      localStorage.setItem('avent_nuarep', String(m.at));
    } catch (_) {}
    try {
      sessionStorage.setItem('nuaToast', o ? '1' : '2');
    } catch (_) {}
    slog('🔄', `Partie en ligne : reprise · ici ${la} / base ${base} / en ligne ${m.at} · ${appareil()}`);
    const u = new URL(location.href);
    u.searchParams.set('rep', m.at);
    location.replace(u.href);
  } catch (_) {
  } finally {
    nuaEnCours = 0;
  }
}
setTimeout(() => {
  nuaVerifie();
  try {
    const t = sessionStorage.getItem('nuaToast');
    if (t) {
      sessionStorage.removeItem('nuaToast');
      if (t != '3')
        slog(
          '🔄',
          (t == '1' ? 'Partie reprise depuis un autre appareil' : 'Emplacement effacé sur un autre appareil') + ' · ' + appareil()
        );
      // le message attend que l'écran titre soit fermé, pour qu'elle le voie
      const dit = setInterval(() => {
        if (document.getElementById('smo') || document.getElementById('inst')) return;
        clearInterval(dit);
        setTimeout(() => {
          try {
            toast(
              t == '3'
                ? '🔗 Appareils reliés ! Ta partie te suit maintenant d’un appareil à l’autre'
                : t == '1'
                  ? '🔄 Partie reprise là où tu l’avais laissée sur ton autre appareil'
                  : '🗑️ Cet emplacement a été effacé sur ton autre appareil'
            );
          } catch (_) {}
        }, 800);
      }, 500);
    }
  } catch (_) {}
}, 300);
setInterval(() => {
  if (!document.hidden) nuaVerifie();
}, 60000);
document.addEventListener('visibilitychange', () => {
  // en quittant l'appli, la partie part tout de suite ; en revenant, on regarde si l'autre appareil a avancé
  if (document.hidden) {
    if (nuaT) nuaPousse();
  } else nuaVerifie();
});
// en quittant l'appli (ou en la mettant de côté), elle envoie tout de suite ses compteurs : le suivi garde ce qu'elle avait en partant
const syncDepart = () => {
  try {
    clearTimeout(syncT);
    syncReq('state', 'PUT', syncSnap());
  } catch (_) {}
};
document.addEventListener('visibilitychange', () => (syncLive(), document.hidden && syncDepart()));
addEventListener('pagehide', syncDepart);
setInterval(() => {
  if (!document.hidden) syncLive();
}, 30000);
setTimeout(() => {
  syncLive();
  syncState();
}, 1200);
if (S.map.length != 24) {
  S.map = shuffle([...Array(24).keys()]);
  save();
}
/* ---------- Date (heure de Paris) ---------- */
// (le format est créé une seule fois : le recréer à chaque appel coûtait cher, today() est appelée très souvent)
const TODAYF = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' });
function today() {
  return TODAYF.format(new Date()).split('-').map(Number);
}
// la date d'aujourd'hui (heure de Paris) en un nombre AAAAMMJJ, pour comparer facilement (événements spéciaux, roue)
const solDate = () => {
  const [y, m, d] = today();
  return y * 10000 + m * 100 + d;
};
function unl() {
  if (S.sim) return Math.min(S.sim, 24);
  if (CONTENU.modeTest || S.casesTout) return 24; // S.casesTout : triche du mode admin (casesToggle() dans js/admin.js)
  const [y, m, d] = today();
  if (y > YEAR) return 24;
  if (y < YEAR || m < 12) return 0;
  return Math.min(d, 24);
}
const dayKey = () => (S.sim ? 'sim' + S.sim : today().join('-'));
const avail = d => d <= unl() || S.early.includes(d);
const feat = d => S.opened.includes(d);
/* Flammes : défis du jour réussis d'affilée (le jour même) */
const FLM = { 3: 10, 7: 25, 14: 50, 24: 100 };
const wheelEnd = () => {
  if (S.sim || CONTENU.modeTest) return false;
  const [y, m, d] = today();
  return y > YEAR || (y == YEAR && m == 12 && d > 24);
};
const flames = () => (CONTENU.modeTest || S.lastStreak >= unl() - 1 ? S.streak : 0);
function flameWin(d) {
  if (!(d == unl() || CONTENU.modeTest)) return;
  S.streak = S.lastStreak == d - 1 ? S.streak + 1 : 1;
  S.lastStreak = d;
  S.flm = S.flm || [];
  const n = S.streak,
    b = FLM[n];
  if (b && !S.flm.includes(n)) {
    S.flm.push(n);
    S.scr += FLMS[n] || 0;
    save();
    setTimeout(() => {
      award(b, `série de ${n} 🔥`);
      confetti();
      popup(
        `<h2>${n} flammes !</h2><span class="flm">🔥</span><p style="font-size:1.2rem;margin:.4em 0">${n} défis du jour réussis d'affilée${n == 24 ? ' : la série parfaite !' : ''}<br><b>+${b} ⭐ · +${FLMS[n] || 0} 🔩</b></p><button onclick="closePop()">Trop fort 🔥</button>`
      );
    }, 1800);
  }
}
function flameLost(d) {
  if (d == unl() || CONTENU.modeTest) S.streak = 0;
}
