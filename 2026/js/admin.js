let taps = [];
$('#logo').onclick = () => {
  const n = Date.now();
  taps = taps.filter(x => n - x < 3000);
  taps.push(n);
  if (taps.length >= 7) {
    taps = [];
    popup(
      `<h2>🔐 Accès secret</h2><input type="text" id="pin" inputmode="numeric" placeholder="Code"><p><button onclick="if($('#pin').value==CONTENU.codeSecret)admin();else toast('Code faux')">Entrer</button><button class="alt" onclick="closePop()">Annuler</button></p>`
    );
  }
};
function askWipe() {
  popup(
    '<h2>Tout effacer ?</h2><p>Toute la progression de cet appareil sera supprimée.</p><button onclick="wipe()">Oui, tout effacer</button><button class="alt" onclick="admin()">Annuler</button>'
  );
}
function wipe() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem('avent_img');
  } catch (e) {}
  location.reload();
}
function demToggle() {
  S.demOn = !S.demOn;
  save();
  toast(S.demOn ? '⚖️ Accusation débloquée : possible tout de suite' : '🔒 Accusation rebloquée');
  try {
    slog('⚖️', 'Accusation (test) ' + (S.demOn ? 'ON' : 'OFF'));
  } catch (_) {}
  admin();
}
function demGo() {
  closePop();
  go('lab');
  setTimeout(() => {
    try {
      mOpen('secret');
    } catch (e) {
      console.error(e);
    }
  }, 350);
}
// triche : revoir l'ouverture des cases. Sur cet appareil seulement (avent_casesanim, hors de la sauvegarde) : les 24 cases
// redeviennent fermées à l'écran et chaque toucher rejoue l'animation d'ouverture, sans rien changer
// à la partie (ni case ouverte, ni étoiles, ni suivi). Utilisé par calView() et tapDay() (js/calendrier.js).
const casesAnim = () => {
  try {
    return localStorage.getItem('avent_casesanim') == '1';
  } catch (_) {
    return false;
  }
};
function casesAnimToggle() {
  try {
    if (casesAnim()) localStorage.removeItem('avent_casesanim');
    else localStorage.setItem('avent_casesanim', '1');
  } catch (_) {}
  toast(casesAnim() ? '🎬 Touche une case pour revoir son ouverture' : '📅 Cases revenues comme avant');
  admin();
}
// triche : tous les souvenirs de la vitrine 3D ouverts, même ceux des boss pas encore battus
// triche : ouvre vraiment les 24 cases d'un coup (comme si elle les avait touchées : morceaux du puzzle, labo, roue,
// casino, pièces du dossier…), sans changer la date. Sur OFF, on remet les cases ouvertes d'avant (S.casesAvant).
function casesToggle() {
  S.casesTout = !S.casesTout;
  if (S.casesTout) {
    S.casesAvant = [...S.opened];
    S.opened = Array.from({ length: 24 }, (_, i) => i + 1);
  } else if (S.casesAvant) S.opened = S.casesAvant.filter(d => d >= 1 && d <= 24);
  save();
  toast(S.casesTout ? '📅 Les 24 cases sont ouvertes' : '🔒 Cases revenues comme avant la triche');
  try {
    slog('📅', S.casesTout ? 'Triche : toutes les cases ouvertes' : 'Triche : cases revenues à la date');
  } catch (_) {}
  admin();
  try {
    render();
  } catch (_) {}
}
function vitToggle() {
  S.vitTout = !S.vitTout;
  save();
  toast(S.vitTout ? '🧊 Vitrine 3D : tous les objets ouverts' : '🔒 Vitrine 3D : objets selon les boss battus');
  try {
    slog('🧊', 'Vitrine 3D complète (test) ' + (S.vitTout ? 'ON' : 'OFF'));
  } catch (_) {}
  admin();
}
function bossTest(d) {
  closePop();
  go('day', d);
  setTimeout(() => {
    try {
      launchBoss(d, 1);
    } catch (e) {
      console.error(e);
      toast('Impossible de lancer ce boss');
    }
  }, 350);
}
// 📵 appareil de Valentin : le suivi ne montre plus que les appareils de Célestine (appValentin() dans js/etat.js)
function valToggle() {
  try {
    if (appValentin()) localStorage.removeItem('avent_valentin');
    else localStorage.setItem('avent_valentin', '1');
  } catch (_) {}
  toast(appValentin() ? '📵 Cet appareil n’apparaît plus dans le suivi' : '📡 Cet appareil apparaît de nouveau dans le suivi');
  admin();
}
function admin() {
  popup(`<h2>Mode test</h2><p>Jour simulé : <select id="sim" style="font:inherit;padding:6px">${Array.from({ length: 26 }, (_, i) => `<option value="${i}" ${S.sim == i ? 'selected' : ''}>${i ? 'Jour ' + i : CONTENU.modeTest ? 'Tous les jours' : 'Date réelle'}</option>`).join('')}</select></p>
 <button onclick="S.sim=+$('#sim').value;save();go('cal')">Appliquer</button><button onclick="award(100,'test');admin()">+100 ⭐</button><button onclick="S.scr+=100;S.gem+=5;save();admin();hdr()">+100 🔩 +5 💎</button>
 <p><button class="${S.eggTroll ? '' : 'alt'}" onclick="eggTroll()">🥚 Tous les œufs (troll) : <b>${S.eggTroll ? 'ON' : 'OFF'}</b></button></p>
 <p><button class="${S.arrowFolle ? '' : 'alt'}" onclick="arrowFolle()">🌀 Flèches en folie (troll) : <b>${S.arrowFolle ? 'ON' : 'OFF'}</b></button></p>
 <p><button class="${appValentin() ? '' : 'alt'}" onclick="valToggle()">📵 Cet appareil est à Valentin (invisible dans le suivi, ne reçoit ni attaques ni cadeaux) : <b>${appValentin() ? 'ON' : 'OFF'}</b></button></p>
 <p><button class="alt" onclick="vrecExport()">⚔️ Code de mes records (à lui envoyer)</button></p>
 <p><button class="alt" onclick="achReset()">🏆 Réinitialiser les succès</button></p>
 <p><button class="${S.demOn ? '' : 'alt'}" onclick="demToggle()">⚖️ Accusation débloquée (test) : <b>${S.demOn ? 'ON' : 'OFF'}</b></button>${S.demOn ? `<button class="alt" onclick="demGo()">⚖️ Aller au fax du procureur</button>` : ''}</p>
 ${typeof evAdmin == 'function' ? evAdmin() : ''}
 <p><button class="${S.casesTout ? '' : 'alt'}" onclick="casesToggle()">📅 Toutes les cases ouvertes (triche) : <b>${S.casesTout ? 'ON' : 'OFF'}</b></button></p>
 <p><button class="${casesAnim() ? '' : 'alt'}" onclick="casesAnimToggle()">🎬 Revoir l’ouverture des cases (sans rien changer) : <b>${casesAnim() ? 'ON' : 'OFF'}</b></button></p>
 <p><button class="alt" onclick="S.roueAm=Date.now()-ROUEAM.h*3600e3;S.roueAmVu=Date.now();S.wheel='';save();closePop();go('cal')">⚙️ Roue améliorée tout de suite</button></p>
 <p><span class="vbpk">🧪 Tester un jeu bonus (rien n'est enregistré) :</span><button class="alt sm" onclick="closePop();guirMenu(1)">✨ Les guirlandes de Noël</button></p>
 <p><button class="alt" onclick="guirTriche()">✨ Guirlandes : les 11 premières décorations faites (il reste « Notre sapin » pour gagner la déco)</button></p>
 <p><button class="${S.vitTout ? '' : 'alt'}" onclick="vitToggle()">🧊 Toute la vitrine 3D (triche) : <b>${S.vitTout ? 'ON' : 'OFF'}</b></button></p>
 <p><button class="alt" onclick="closePop();recapOuvre()">📼 Voir le récap « Notre année » (avec la partie actuelle)</button></p>
 <p><button class="alt" onclick="closePop();recapDemo()">🎬 Voir le récap avec une partie complète simulée (chanson préférée au hasard, rien n'est enregistré)</button></p>
 <p><span class="vbpk">👹 Tester un boss :</span>${BOSSD.map(d => {
   const B = bossCfg(d);
   return `<button class="alt sm" onclick="bossTest(${d})">${B.ic} Jour ${d}</button>`;
 }).join('')}</p>
 <p><span class="vbpk">😈 Tester le boss final :</span>${[1, 2, 3, 4].map(k => `<button class="alt sm" onclick="closePop();vBoss(1,${k})">Partie ${k}</button>`).join('')}<button class="alt" onclick="closePop();vCredits()">🎬 Voir le générique de fin</button><button class="alt" onclick="closePop();storyAll()">📖 Jouer toute l’histoire</button><button class="alt" onclick="closePop();smOpen(1)">🎮 Revoir le menu démarrer</button></p>
 <p><span class="vbpk">🎭 Revoir les fausses pistes :</span>${['noemie', 'emma', 'nora', 'erika', 'eya', 'edgar', 'parents', 'sandrine']
   .filter(k => STORY['acc_' + k])
   .map(
     k =>
       `<button class="alt sm" onclick="closePop();story('acc_${k}',()=>{try{render()}catch(_){}},1)">${esc(STORY['acc_' + k].t.replace('Fausse piste · ', ''))}</button>`
   )
   .join('')}</p>
 <p><button class="alt" onclick="bossReset()">👹 Réinitialiser les boss et les vidéos${Object.keys(S.boss || {}).length ? ' (' + Object.keys(S.boss || {}).length + ' vaincu' + (Object.keys(S.boss || {}).length > 1 ? 's' : '') + ')' : ''}</button></p>
 <p><button class="alt" onclick="secReset()">🌟 Réinitialiser le niveau secret${S.secret && S.secret.done ? ' (score ' + (S.secret.score || 0) + ')' : ''}</button></p>
 <p><button class="alt" onclick="musAdmin()">🎵 Musiques MP3 (${YTM.count()}/24)</button></p>
 <p><button class="${S.own.includes('playlist') ? '' : 'alt'}" onclick="if(S.own.includes('playlist'))S.own=S.own.filter(x=>x!='playlist');else S.own.push('playlist');save();admin()">🎵 Playlist débloquée (test) : <b>${S.own.includes('playlist') ? 'ON' : 'OFF'}</b></button></p>
 <p><span class="btn">📷 Changer l'image du puzzle<input type="file" accept="image/*" class="fpick" aria-label="Changer l'image du puzzle"></span></p>
 <p><button class="alt" onclick="resetPuz()">🧩 Réinitialiser le puzzle${S.diffLock ? ' (' + LV[S.diffLock].n + ')' : ''}</button></p>
 <p><button class="alt" onclick="askWipe()">🗑️ Tout réinitialiser</button></p><p class="muted">Pense à remettre « Date réelle » (ou à tout réinitialiser) avant de lui laisser l'appareil.</p><button class="alt" onclick="closePop()">Fermer</button>`);
}
