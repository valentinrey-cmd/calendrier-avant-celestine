/* ---------- Boutique ---------- */
// Soldes de Noël : du soir du 8 au 10 décembre 2026 inclus (heure de Paris). Après le 10, tout revient comme avant
// (les bons achetés restent).
const SOLDES = {
  du: 20261208,
  au: 20261210,
  fin: '2026-12-11T00:00:00+01:00',
  bons: {
    massage: { p: 75, tag: '-50 %', d: 'Offre limitée : les mains de Valentin fatiguent vite' },
    cine: { p: 175, tag: '-30 %' },
    escape: { p: 340, tag: '-25 %' },
    lego: { p: 280, tag: '-20 %', vu: 1 },
    repas: { p: 225, tag: '-10 %' },
    serie: { p: 142, tag: '-5 %' },
    ecosse: { p: 495, tag: '-1 %', d: 'On ne pourra pas dire qu’on n’a pas fait d’effort' },
    vaisselle: { tag: '2 achetés = le 3e offert', d: 'Valentin n’a pas été consulté' },
    resto: { pepin: 1, tag: 'Prix négocié par Pépin', d: 'Il a essayé' }
  },
  ecosse: { avant: '9 999', prix: '999 999', tag: '+9 900 %', d: 'Prix spécial soldes · paiement par carte' },
  extra: { id: 'crepes', ic: '🥞', n: 'Une soirée crêpes faites par Valentin', p: 100, tag: 'Seulement pendant les soldes' }
};
const solDate = () => {
  const [y, m, d] = today();
  return y * 10000 + m * 100 + d;
};
const soldes = () => (typeof EVF != 'undefined' && EVF ? EVF == 'soldes' : solDate() >= SOLDES.du && solDate() <= SOLDES.au);
// le goûter : en rupture jusqu'au 9 (Valentin a tout mangé), puis plus qu'un seul en stock le 10
const gouterAchete = () => S.bons.some(b => b.id == 'gouter' && b.at >= new Date('2026-12-10T00:00:00+01:00').getTime());
const gouterRupture = () => soldes() && (solDate() < 20261210 || gouterAchete());
const bonDe = id =>
  CONTENU.bons.find(b => b.id == id) || (soldes() && SOLDES.extra.id == id ? SOLDES.extra : null) || (id == 'cadeau' && evCadeauDispo() ? EVCADEAU : null);
const prix = x => {
  let p = (x.k == 'bon' && soldes() && SOLDES.bons[x.id] && SOLDES.bons[x.id].p) || x.p;
  // événements spéciaux (js/evenements.js) : Valentin en vacances (prix de Gérald), dé du destin (-30 % ou +30 %)
  if (x.k == 'bon' && typeof evt == 'function') {
    if (evt('vacances')) p = evGerald(x).p;
    p = Math.max(1, Math.round(p * evDePrix()));
  }
  // 🎟️ ticket -50 % gagné à la roue améliorée (js/roue-casino.js) : le prochain bon est à moitié prix
  if (x.k == 'bon' && S.ticket50 > 0) p = Math.max(1, Math.round(p / 2));
  return p;
};
function solTemps() {
  const t = Math.max(0, new Date(SOLDES.fin) - Date.now()),
    z = x => String(x).padStart(2, '0');
  return [z(Math.floor(t / 3600000)), z(Math.floor((t % 3600000) / 60000)), z(Math.floor((t % 60000) / 1000))];
}
const solCases = () => solTemps().map((x, i) => `<span class="solbx"><b>${x}</b><i>${['h', 'min', 's'][i]}</i></span>`).join('');
// prévenir Célestine : pastille « SOLDES » sur l'onglet Boutique, et une fois par jour de soldes une fenêtre qui les annonce
// (quand rien d'autre n'est ouvert : pas de scène, de fenêtre, de menu ni de jeu)
function solOnglet() {
  const b = document.getElementById('sbdg');
  if (b) b.hidden = !soldes();
  if (!soldes() || window.__solP) return;
  const k = today().join('-');
  if ((S.solVu || []).includes(k)) return;
  window.__solP = 1;
  let n = 0;
  const essai = () => {
    if (!soldes()) return (window.__solP = 0);
    if (
      document.getElementById('storyo') ||
      $('#pop').innerHTML ||
      document.getElementById('smo') ||
      document.body.classList.contains('playing') ||
      view == 'shop'
    )
      return ++n < 200 ? setTimeout(essai, 3000) : (window.__solP = 0);
    S.solVu = [...(S.solVu || []), k];
    save();
    window.__solP = 0;
    popup(
      `<div class="solban solpop"><div class="solsuc"></div><div class="solhd"><span class="soldeco">🎁</span><div class="soltt"><small>Opération spéciale</small><b>SOLDES DE NOËL</b><em>Dans la boutique · 48 h seulement</em></div><span class="soldeco">🎄</span></div><div class="solfin"><span>Fin des soldes dans</span><div id="solcpt" class="solcpt">${solCases()}</div></div><div class="solsuc"></div></div><p>Massage à <b>-50 %</b>, ciné à <b>-30 %</b>, escape game, Lego mystère… et un bon surprise qui n’existe que pendant les soldes 🥞</p><p class="muted" style="font-size:.85rem">Le patron est devenu fou. Ne lui dis pas.</p><button onclick="go('shop')">🛍️ Voir les soldes</button><button class="alt" onclick="closePop()">Plus tard</button>`
    );
    try {
      SFX('perfect');
    } catch (_) {}
    slog('🏷️', 'Voit l’annonce des soldes de Noël');
  };
  setTimeout(essai, 5000);
}
// le compte à rebours et les « personnes qui regardent » bougent tout seuls tant que la boutique est affichée
let solTic = 0;
setInterval(() => {
  const c = document.getElementById('solcpt');
  if (c) c.innerHTML = solCases();
  const v = document.getElementById('solvu');
  if (v && ++solTic % 3 == 0) v.textContent = Math.max(4, Math.min(23, +v.textContent + Math.round(Math.random() * 4 - 2)));
}, 1000);
function shopView() {
  if (feat(1) && typeof evCadOn == 'function' && evCadOn()) return (app.innerHTML = evCadEcran()); // dé du destin : boutique cadenassée
  if (!feat(1)) {
    app.innerHTML = `<h1>Boutique</h1><div class="panel center"><p style="font-size:2.5rem;margin:0">🔒</p><p>La boutique ouvre avec la case du 1er décembre.</p></div>`;
    return;
  }
  const it = x => {
    if (x.id == 'voix' && !(CONTENU.voix || []).length)
      return `<div class="item"><div class="ic">${x.ic}</div><div class="tx"><b>${esc(x.n)}</b><small>Bientôt disponible…</small></div><button class="alt sm" disabled>Bientôt</button></div>`;
    const lk = x.day && !feat(x.day),
      own = x.k == 'own' && S.own.includes(x.id),
      cnt = x.k == 'inv' ? S.inv[x.id] : 0,
      so = x.k == 'bon' && soldes() ? SOLDES.bons[x.id] || (x.id == SOLDES.extra.id ? SOLDES.extra : null) : null,
      px = prix(x);
    if (x.k == 'bon' && x.id == 'gouter' && gouterRupture())
      return `<div class="item solko"><div class="ic">${x.ic}</div><div class="tx"><b>${esc(x.n)}</b><small>Rupture de stock : Valentin a tout mangé 🧁 · Plus que 0 en stock</small></div><button class="alt sm" disabled>Épuisé</button></div>`;
    const sous = so
      ? `${so.tag ? `<span class="soltag">${esc(so.tag)}</span>` : ''}${so.d ? esc(so.d) : ''}${so.vu ? `Plus que 1 en stock ! 🔥 <span id="solvu" class="solvu">${8 + Math.floor(Math.random() * 8)}</span> personnes regardent cet article` : ''}`
      : x.k == 'bon' && x.id == 'gouter' && soldes()
        ? 'Réapprovisionné : plus que 1 en stock !'
        : x.k == 'bon' && typeof evt == 'function' && evt('vacances')
          ? `<span class="soltag evger">✍️ Étiquette de Gérald</span>${esc(evGerald(x).note)}${S.ticket50 > 0 ? ' · 🎟️ puis ton ticket -50 %' : ''}`
          : esc(x.d || 'Bon à échanger avec moi');
    const bt =
      so && so.p && so != SOLDES.extra
        ? `<s>${x.p}</s> ${px} ⭐`
        : so && so.pepin
          ? `<s>${x.p}</s> <span class="solpep">${x.p}</span> ⭐`
          : x.k == 'bon' && px != x.p
            ? `<s>${x.p}</s> ${typeof evt == 'function' && evt('vacances') ? `<span class="solpep">${px}</span>` : px} ⭐`
            : `${px} ⭐`;
    return `<div class="item${so ? ' solon' : ''}"><div class="ic">${x.ic}</div><div class="tx"><b>${esc(x.n)}</b><small>${sous}${cnt ? ` · tu en as ${cnt}` : ''}</small></div>${lk ? `<button class="alt sm" disabled>🔒 Jour ${x.day}</button>` : own ? `<button class="sm deco ${S[x.id] !== false ? '' : 'alt'}" onclick="togDeco('${x.id}')" aria-pressed="${S[x.id] !== false}">${S[x.id] !== false ? '✓ Activé' : 'Désactivé'}</button>` : `<button class="sm" ${S.pts < px ? 'disabled' : ''} onclick="buy('${x.id}')">${bt}</button>`}</div>`;
  };
  app.innerHTML = `<h1>Boutique</h1><p class="center">Tu as <b>${S.pts} ⭐</b> à dépenser.</p>
 ${
   soldes()
     ? `<div class="solban"><div class="solsuc"></div><div class="solhd"><span class="soldeco">🎁</span><div class="soltt"><small>Opération spéciale</small><b>SOLDES DE NOËL</b><em>Jusqu’à -50 % · 48 h seulement</em></div><span class="soldeco">🎄</span><i class="solet" style="left:14%;top:22%">✦</i><i class="solet" style="left:83%;top:18%;animation-delay:-.8s">✦</i><i class="solet" style="left:76%;top:70%;animation-delay:-1.5s">✦</i><i class="solet" style="left:22%;top:72%;animation-delay:-2.1s">✦</i></div><div class="solfin"><span>Fin des soldes dans</span><div id="solcpt" class="solcpt">${solCases()}</div></div><div class="solmq"><span>Le patron est devenu fou · Tout doit disparaître · Valentin n’a pas été consulté · Stocks très limités · </span><span>Le patron est devenu fou · Tout doit disparaître · Valentin n’a pas été consulté · Stocks très limités · </span></div><div class="solsuc"></div></div>`
     : ''
 }
 ${typeof evBoutiqueBan == 'function' ? evBoutiqueBan() : ''}
 ${S.ticket50 > 0 ? evBandeau('de', '🎟️', 'Ticket -50 % de la roue', `Ton prochain bon est à moitié prix${S.ticket50 > 1 ? ` (encore ${S.ticket50} tickets)` : ''}`) : ''}
 ${
   typeof evMarcheItems == 'function' && evMarcheItems().length
     ? `<h2>🎄 ${evt('marche') ? 'Marché de Noël · jusqu’au 18 au soir' : 'Tes trouvailles du Marché de Noël'}</h2>${evt('marche') ? `<div class="evchalet"><div class="evchalet-toit"></div><div class="evchalet-lum">${Array.from({ length: 14 }, (_, k) => `<i style="--k:${k}"></i>`).join('')}</div>${evBandeau('marche', '🎄', 'Le chalet du Marché de Noël', '5 décorations, en vente jusqu’au vendredi 18 au soir. Une fois achetées, elles restent à toi.')}</div>` : ''}<div class="shop evmarche">${evMarcheItems().map(it).join('')}</div>`
     : ''
 }
 ${typeof evDeShopItem == 'function' ? evDeShopItem() : ''}
 <h2>💌 Bons à échanger avec moi</h2><div class="shop">${[...(evCadeauDispo() ? [EVCADEAU] : []), ...(soldes() ? [SOLDES.extra, ...CONTENU.bons] : CONTENU.bons)].map(b => it({ ...b, k: 'bon' })).join('')}</div>
 <h2>🛒 Articles spéciaux</h2><div class="shop"><div class="item"><div class="ic">🏴󠁧󠁢󠁳󠁣󠁴󠁿</div><div class="tx"><b>Bon pour : Valentin ne part pas en Écosse</b><small>${soldes() ? `<span class="soltag solhaut">${SOLDES.ecosse.tag}</span>${SOLDES.ecosse.d}` : 'Offre exceptionnelle · paiement par carte'}</small></div><button class="sm" onclick="payEco()">${soldes() ? `<s>${SOLDES.ecosse.avant}</s> ${SOLDES.ecosse.prix}` : '9 999'} €</button></div><div class="item"><div class="ic">🧦</div><div class="tx"><b>Valentin qui ne laisse pas traîner ses vêtements sales par terre</b><small>999 999 ⭐ · épuisé depuis 2025</small></div><button class="alt sm" disabled>Épuisé</button></div>${unl() >= 1 ? `<div class="item"><div class="ic">🌙</div><div class="tx"><b>Une nuit sans que Valentin ne te demande de te mettre toute nue</b><small>Article introuvable</small></div><button class="alt sm" disabled>Introuvable</button></div>` : ''}<div class="item"><div class="ic">🕳️</div><div class="tx"><b>Rien</b><small>Vraiment rien. Garanti.</small></div><button class="sm" onclick="buyNothing()">0 ⭐</button></div></div>`;
}
const ecoPrix = () => (soldes() ? SOLDES.ecosse.prix : '9 999');
function payEco() {
  try {
    slog('💳', 'Regarde le bon Écosse');
  } catch (_) {}
  popup(`<div class="payx"><h2 style="margin:.1em 0">💳 Paiement sécurisé</h2><p class="muted" style="margin:0 0 6px;font-size:.85rem">Banque du 8e arrondissement 🏦 · Bon « Valentin ne part pas en Écosse »</p>
 <div class="payam">${ecoPrix()},00 €</div>
 <form id="payf" autocomplete="off" onsubmit="event.preventDefault();payGo()">
 <label>Nom sur la carte<input name="x1" autocomplete="off" placeholder="CÉLESTINE …" spellcheck="false"></label>
 <label>Numéro de carte<input name="x2" autocomplete="off" inputmode="numeric" placeholder="1234 5678 9012 3456" maxlength="23" oninput="this.value=this.value.replace(/\\D/g,'').slice(0,19).replace(/(.{4})(?=.)/g,'$1 ')"></label>
 <div class="payrow"><label>Expiration<input name="x3" autocomplete="off" inputmode="numeric" placeholder="MM/AA" maxlength="5" oninput="this.value=this.value.replace(/\\D/g,'').slice(0,4).replace(/^(\\d\\d)(?=.)/,'$1/')"></label><label>CVC<input name="x4" autocomplete="off" inputmode="numeric" placeholder="123" maxlength="3" oninput="this.value=this.value.replace(/\\D/g,'').slice(0,3)"></label></div>
 <p id="payerr" class="payerr" hidden></p>
 <button type="submit" id="payb" class="big">🔒 Payer ${ecoPrix()},00 €</button></form>
 <button class="alt" onclick="closePop()">Annuler</button></div>`);
}
function payGo() {
  const f = document.getElementById('payf'),
    b = document.getElementById('payb'),
    e = document.getElementById('payerr');
  if (!f || !b) return;
  const v = n => (f.elements[n].value || '').trim(),
    dg = n => v(n).replace(/\D/g, ''),
    bad = [];
  f.querySelectorAll('input').forEach(i => i.classList.remove('payko'));
  if (v('x1').length < 2) bad.push(['x1', 'le nom sur la carte']);
  if (dg('x2').length != 16) bad.push(['x2', 'le numéro de carte (16 chiffres)']);
  {
    const x = dg('x3'),
      m = +x.slice(0, 2);
    if (x.length != 4 || m < 1 || m > 12) bad.push(['x3', 'la date d’expiration (MM/AA)']);
  }
  if (dg('x4').length != 3) bad.push(['x4', 'le cryptogramme (3 chiffres)']);
  if (bad.length) {
    bad.forEach(([n]) => f.elements[n].classList.add('payko'));
    e.hidden = false;
    e.innerHTML = '⚠️ <b>Informations incomplètes.</b><br><small>Vérifie ' + bad.map(x => x[1]).join(', ') + '.</small>';
    try {
      SFX('bad');
    } catch (_) {}
    return;
  }
  b.disabled = true;
  b.textContent = '⏳ Traitement en cours…';
  e.hidden = true;
  setTimeout(() => {
    f.querySelectorAll('input').forEach(i => (i.value = ''));
    b.disabled = false;
    b.textContent = `🔒 Payer ${ecoPrix()},00 €`;
    e.hidden = false;
    e.innerHTML = '❌ <b>Paiement refusé : fonds insuffisants.</b><br><small>Valentin part donc bien en Écosse 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Désolé.</small>';
    try {
      SFX('bad');
    } catch (_) {}
    try {
      navigator.vibrate && navigator.vibrate([90, 50, 90]);
    } catch (_) {}
  }, 2200);
}
function buyNothing() {
  try {
    SFX('ok');
    slog('🕳️', 'Achète… rien');
  } catch (_) {}
  popup(
    `<h2>🕳️ Rien</h2><p>Félicitations, tu possèdes maintenant… <b>rien</b>.</p><p class="muted">Valentin aussi offre souvent ça.</p><button onclick="closePop()">Merci ?</button>`
  );
}
function togDeco(id) {
  S[id] = S[id] === false;
  save();
  snowCount();
  toast(S[id] ? 'Décoration activée ✨' : 'Décoration désactivée');
  if (id == 'voix' && S[id]) ding();
  render();
}
function buy(id) {
  const x = SHOP.find(s => s.id == id) || { ...bonDe(id), k: 'bon' };
  if (!x || !x.n || S.pts < prix(x) || (id == 'gouter' && gouterRupture())) return;
  if (x.k == 'bon')
    return popup(
      `<h2>${x.ic} ${esc(x.n)}</h2><p>Échanger <b>${prix(x)} ⭐</b> contre ce bon ?</p><button onclick="buyOk('${id}')">Oui, je le veux !</button><button class="alt" onclick="closePop()">Annuler</button>`
    );
  buyOk(id);
}
function buyOk(id) {
  const x = SHOP.find(s => s.id == id) || { ...bonDe(id), k: 'bon' };
  if (!x.n || S.pts < prix(x) || (id == 'gouter' && gouterRupture())) return;
  const px = prix(x),
    so = x.k == 'bon' && soldes();
  slog('🛍️', `Achète ${x.ic} ${x.n} (${px} ⭐${so ? ', pendant les soldes 🏷️' : ''})`);
  S.pts -= px;
  ACH('shop');
  EV('buy');
  if (x.k == 'inv') S.inv[id]++;
  else if (x.k == 'own') {
    S.own.push(id);
    S[id] = true;
    snowCount();
  } else {
    // dé du destin, boutique inversée : c'est elle qui doit le bon à Valentin
    const inv = typeof evInverse == 'function' && evInverse();
    S.bons.push({ id, ic: x.ic, n: inv ? 'Célestine doit à Valentin : ' + x.n : x.n, used: false, at: Date.now(), ...(inv ? { inv: 1 } : {}) });
    confetti();
  }
  // dé du destin (js/evenements.js) : l'effet de la boutique en cours (-30 %, +30 %, inversée) s'arrête après cet achat d'un bon
  // et le suivant commence ; retour à l'envoyeur en attente (elle n'avait pas de bon) : c'est celui-ci qui repart
  if (x.k == 'bon' && typeof evDeAchat == 'function') evDeAchat();
  if (x.k == 'bon' && S.ticket50 > 0) S.ticket50--; // le ticket -50 % de la roue est utilisé
  // vaisselle pendant les soldes : 2 achetés = le 3e offert
  let offert = 0;
  if (so && id == 'vaisselle') {
    const nb = S.bons.filter(b => b.id == 'vaisselle' && !b.offert && b.at >= new Date('2026-12-08T00:00:00+01:00').getTime()).length;
    if (nb % 2 == 0) {
      S.bons.push({ id, ic: x.ic, n: x.n, used: false, at: Date.now() + 1, offert: true });
      offert = 1;
      slog('🎁', 'Soldes : 3e bon vaisselle offert');
    }
  }
  save();
  ding();
  closePop();
  toast(offert ? '2 achetés = le 3e offert : 3e bon vaisselle ajouté 🎁' : x.k == 'bon' ? 'Bon ajouté dans tes Trésors 💌' : `${x.ic} ${x.n} acheté !`);
  render();
}
