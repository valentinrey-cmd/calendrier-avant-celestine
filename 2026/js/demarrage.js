if (CONTENU.modeTest) $('#tst').hidden = false;
try {
  pcRetire(); // reprend les étoiles des niveaux bonus du Picross (js/jeux/j10-picross.js)
} catch (_) {}
setTimeout(imgAllege, 4000); // photo du puzzle trop lourde → réenregistrée plus légère (js/puzzle.js)
render();
// 💥 l'appli s'est-elle fermée toute seule la dernière fois ? (iPad / iPhone : quand la page prend trop de mémoire, iOS la
// ferme sans prévenir). Toutes les 5 s, on note où elle en est ; en la quittant normalement (ou en passant à une autre
// appli), on note que tout va bien. Au lancement suivant, si ce n'est pas noté, le suivi reçoit « 💥 … » avec l'endroit.
(() => {
  const K = 'avent_vie',
    ou = () => {
      const q = s => document.querySelector(s);
      let o = view;
      if (document.body.classList.contains('playing')) o = 'jeu : ' + ((q('#gwin h2') || q('#gwin h3') || {}).textContent || '?').slice(0, 40);
      if (q('#recap')) o = 'récap';
      if (q('#guir')) o = 'guirlandes';
      if (q('.mysl')) o = 'toit (fichier mystère)';
      if (q('model-viewer')) o = 'vue 3D';
      if (q('#ytm') && !YTM.paused) o += ' + musique';
      return o;
    },
    note = ok => {
      try {
        localStorage.setItem(K, JSON.stringify({ t: Date.now(), ok, o: ou() }));
      } catch (_) {}
    };
  try {
    const v = JSON.parse(localStorage.getItem(K) || 'null');
    if (v && !v.ok && Date.now() - v.t < 15 * 60e3) slog('💥', `L'appli s'est fermée toute seule (pendant : ${v.o}) · ${appareil()}`);
  } catch (_) {}
  note(0);
  setInterval(() => document.hidden || note(0), 5000);
  addEventListener('pagehide', () => note(1));
  document.addEventListener('visibilitychange', () => note(document.hidden ? 1 : 0));
})();
