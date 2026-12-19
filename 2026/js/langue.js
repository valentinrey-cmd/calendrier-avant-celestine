/* ---------- Le mode bébé du 21 décembre (le calendrier parle comme un bébé) ---------- */
window.I18N = (() => {
  // (l'anglais et le braille ont été retirés le 19/12 : elle joue toujours en français, et le dictionnaire pesait 240 Ko ;
  // les boutons restent, avec un petit message : setLang() dans js/parametres.js)
  let BB = false;
  // 👶 mode bébé (événement spécial du lundi 21 décembre 2026, voir js/evenements.js) : le fils de Pépin remplace son papa
  // et tout le calendrier parle comme un bébé ; version de test : ?test&evt=bebe
  try {
    BB =
      (VERSION_TEST && new URLSearchParams(location.search).get('evt') == 'bebe') ||
      localStorage.getItem('avent_evt') == 'bebe' ||
      new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date()) == '2026-12-21';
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
  const C = new Map();
  function tr(s) {
    if (!BB || typeof s !== 'string' || !s) return s;
    const c = C.get(s);
    if (c !== undefined) return c;
    const r = s.length > 2 && /[A-Za-zÀ-ÿ]{2}/.test(s) ? bebe(s) : s;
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
  if (BB) {
    document.documentElement.classList.add('bebe');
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
    const P = CanvasRenderingContext2D.prototype;
    for (const f of ['fillText', 'strokeText', 'measureText']) {
      const o = P[f];
      P[f] = function (t, ...a) {
        return o.call(this, typeof t == 'string' && !(BB && document.body.classList.contains('playing')) ? tr(t) : t, ...a);
      };
    }
    document.addEventListener('DOMContentLoaded', () => walk(document.body));
  }
  return { bebe: () => BB, tr };
})();
