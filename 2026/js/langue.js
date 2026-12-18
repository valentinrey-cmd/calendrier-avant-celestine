/* ---------- Langue (FR / EN) ---------- */
window.I18N = (() => {
  let on = false,
    BR = false,
    BB = false;
  try {
    const lg = JSON.parse(localStorage.getItem(CLE_SAUVEGARDE) || '{}').lang;
    on = lg === 'en' || lg === 'br';
    BR = lg === 'br';
  } catch (_) {}
  // 👶 mode bébé (événement spécial du lundi 21 décembre 2026, voir js/evenements.js) : en français seulement, le fils
  // de Pépin remplace son papa et tout le calendrier parle comme un bébé ; version de test : ?test&evt=bebe
  try {
    BB =
      !on &&
      ((VERSION_TEST && new URLSearchParams(location.search).get('evt') == 'bebe') ||
        localStorage.getItem('avent_evt') == 'bebe' ||
        new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date()) == '2026-12-21');
  } catch (_) {}
  const bebe = s =>
    s
      .replace(/ch/g, 's')
      .replace(/Ch/g, 'S')
      .replace(/CH/g, 'S')
      .replace(/j/g, 'z')
      .replace(/J/g, 'Z')
      .replace(/g([eéèêiïy])/g, 'z$1')
      .replace(/G([eéèêiïyEÉÈÊIY])/g, 'Z$1')
      .replace(/([bcdfgkptv])r/g, '$1w')
      .replace(/([BCDFGKPTV])r/g, '$1w')
      .replace(/([BCDFGKPTV])R/g, '$1W');
  const BM = '⠁⠃⠉⠙⠑⠋⠛⠓⠊⠚⠅⠇⠍⠝⠕⠏⠟⠗⠎⠞⠥⠧⠺⠭⠽⠵',
    brl = s =>
      s
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[a-z]/gi, c => BM[c.toLowerCase().charCodeAt(0) - 97])
        .replace(/[0-9]/g, d => BM[(+d + 9) % 10]);
  const D = window.TRADUCTIONS_EN || {}; // (chargé seulement en anglais / braille : enAnglais() dans js/fichiers.js)
  if (!window.TRADUCTIONS_EN && !BR) on = false; // (sans le dictionnaire, on reste en français plutôt que d'abîmer les textes)
  // les mots du dictionnaire, du plus long au plus court : triés seulement la première fois qu'on en a besoin
  let keys = null;
  const cles = () =>
    keys ||
    (keys = Object.keys(D)
      .filter(k => k.length >= 3)
      .sort((a, b) => b.length - a.length));
  const LT = /\p{L}/u,
    rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let RE = null;
  const C = new Map();
  function tr(s) {
    if (!(on || BB) || typeof s !== 'string' || !s) return s;
    const c = C.get(s);
    if (c !== undefined) return c;
    let r = s;
    const t = s.trim();
    if (BB) {
      r = s.length > 2 && /[A-Za-zÀ-ÿ]{2}/.test(s) ? bebe(s) : s;
      if (C.size > 6000) C.clear();
      C.set(s, r);
      return r;
    }
    if (BR) {
      r = brl(s);
      if (C.size > 6000) C.clear();
      C.set(s, r);
      return r;
    }
    if (t && D[t] !== undefined) r = s.replace(t, D[t]);
    else if (/[A-Za-zÀ-ÿ]{2}/.test(s)) {
      try {
        RE = RE || new RegExp(cles().map(rx).join('|'), 'g');
        r = s.replace(RE, (m, o, x) => {
          if (LT.test(m[0]) && o > 0 && LT.test(x[o - 1])) return m;
          const e = o + m.length;
          if (LT.test(m[m.length - 1]) && e < x.length && LT.test(x[e])) return m;
          return D[m];
        });
      } catch (_) {}
    }
    if (C.size > 6000) C.clear();
    C.set(s, r);
    return r;
  }
  const AT = ['placeholder', 'title', 'aria-label'];
  function walk(n) {
    if (n.nodeType === 3) {
      const p = n.parentNode;
      if (!p || p.nodeName == 'SCRIPT' || p.nodeName == 'STYLE' || p.nodeName == 'TEXTAREA' || (p.closest && p.closest('[data-notr]')))
        return;
      if (BB && p.closest && p.closest('#gwin,.vb-cut,input')) return;
      const v = n.nodeValue,
        w = tr(v);
      if (w !== v) n.nodeValue = w;
      return;
    }
    if (n.nodeType !== 1) return;
    const nm = n.nodeName;
    if (nm == 'SCRIPT' || nm == 'STYLE' || nm == 'TEXTAREA' || n.hasAttribute('data-notr')) return;
    if (BB && (n.id == 'gwin' || n.classList.contains('vb-cut'))) return;
    for (const a of AT)
      if (n.hasAttribute(a)) {
        const v = n.getAttribute(a),
          w = tr(v);
        if (w !== v) n.setAttribute(a, w);
      }
    for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
  }
  if (on || BB) {
    if (on) document.documentElement.lang = BR ? 'fr' : 'en';
    if (BR) document.documentElement.classList.add('brl');
    if (BB) document.documentElement.classList.add('bebe');
    new MutationObserver(L => {
      for (const m of L) {
        if (m.type == 'childList') m.addedNodes.forEach(walk);
        else if (m.type == 'characterData') walk(m.target);
        else if (m.type == 'attributes') {
          const v = m.target.getAttribute(m.attributeName),
            w = tr(v);
          if (v && w !== v) m.target.setAttribute(m.attributeName, w);
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AT });
    const fx = l => (!BR && typeof l == 'string' && /^fr/i.test(l) ? 'en-GB' : l);
    if (on)
      for (const f of ['toLocaleDateString', 'toLocaleString', 'toLocaleTimeString']) {
        const o = Date.prototype[f];
        Date.prototype[f] = function (l, ...a) {
          return o.call(this, fx(l), ...a);
        };
      }
    if (on) {
      const o = Number.prototype.toLocaleString;
      Number.prototype.toLocaleString = function (l, ...a) {
        return o.call(this, fx(l), ...a);
      };
    }
    const P = CanvasRenderingContext2D.prototype;
    for (const f of ['fillText', 'strokeText', 'measureText']) {
      const o = P[f];
      P[f] = function (t, ...a) {
        return o.call(this, typeof t == 'string' && !(BB && document.body.classList.contains('playing')) ? tr(t) : t, ...a);
      };
    }
    document.addEventListener('DOMContentLoaded', () => {
      walk(document.body);
      if (on) document.title = tr(document.title);
    });
  }
  return { on: () => on && !BR, br: () => BR, bebe: () => BB, tr };
})();
