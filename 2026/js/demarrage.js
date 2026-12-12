if (CONTENU.modeTest) $('#tst').hidden = false;
try {
  pcRetire(); // reprend les étoiles des niveaux bonus du Picross (js/jeux/j10-picross.js)
} catch (_) {}
render();
