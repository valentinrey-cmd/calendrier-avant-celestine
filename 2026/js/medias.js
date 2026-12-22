// Toutes les images, photos et voix du site (fichiers du dossier media/).
/* =====================================================================
   ✏️  CONTENU À PERSONNALISER — tout ce qui commence par ✏️ est à remplacer
   ===================================================================== */
const ALIMG = {
  f_diplome: 'media/album/f_diplome.jpg',
  f_vieux: 'media/album/f_vieux.jpg',
  f_officine: 'media/album/f_officine.jpg',
  f_demande: 'media/album/f_demande.jpg',
  f_mariage: 'media/album/f_mariage.jpg',
  f_reunion: 'media/album/f_reunion.jpg',
  f_enceinte: 'media/album/f_enceinte.jpg',
  f_jade: 'media/album/f_jade.jpg',
  f_maison: 'media/album/f_maison.jpg',
  f_axel: 'media/album/f_axel.jpg',
  f_jade18: 'media/album/f_jade18.jpg',
  f_papi: 'media/album/f_papi.jpg',
  f_tombes: 'media/album/f_tombes.jpg',
  message: 'media/album/message.jpg',
  pizza: 'media/album/pizza.jpg',
  costume: 'media/album/costume.jpg',
  neige: 'media/album/neige.jpg',
  resto: 'media/album/resto.jpg',
  halloween: 'media/album/halloween.jpg',
  gala: 'media/album/gala.jpg',
  bisou: 'media/album/bisou.jpg',
  eiffel: 'media/album/eiffel.jpg',
  sombreros: 'media/album/sombreros.jpg',
  voiture: 'media/album/voiture.jpg',
  bar: 'media/album/bar.jpg',
  soiree: 'media/album/soiree.jpg',
  tenerife: 'media/album/tenerife.jpg'
};
/* ===================================================================== */

const DEF_IMG = 'media/puzzle/formulaire-un-coeur.webp';
const IMG_BAR = 'media/jeux/bar-1.jpg',
  IMG_BAR2 = 'media/jeux/bar-2.jpg',
  IMG_CANYON = 'media/jeux/canyon.jpg';
const COUPLE = 'media/jeux/puzzle-final-couple.jpg';
/* ---------- 😈 Boss final : Valentin (machine secrète du 24) ---------- */
const VFIN = 'media/boss-final/fin.webp';
// 📼 le récap « Notre année » (js/recap.js) : la chanson montée et le bracelet détouré (outils/recap/)
const RECAP = {
  mus: 'media/recap/musique.mp3', // « Levitating » (Dua Lipa)
  debut: 'media/recap/musique-debut.mp3', // ses 12 premières secondes (appli Android : la musique part tout de suite)
  msg: 'media/recap/messages-golden-hour.mp3', // « Golden Hour » (JVKE) : le chapitre « Nos messages » (js/recap-messages.js)
  sons: 'media/recap/sons/', // les bruitages (vrais sons CC0, outils/recap/sons.py) : <nom>-<n>.mp3, liste RECAPSONS (js/recap.js)
  calme: 'media/recap/musique-calme.mp3', // « Those Eyes » (New West), les 2:00 du début (intro, couplet, refrain, passage calme, grand refrain)
  bracelet: 'media/recap/bracelet.webp',
  mot: 'media/recap/mot.jpg', // la photo de Tenerife sous les étoiles, sans le filigrane (derrière le dernier chiffre)
  dessin: {
    // « le dessin devient réel » (interlude) : notre photo de Tenerife en croquis, en couleurs, puis en vrai (outils/recap/dessin.py)
    trait: 'media/recap/dessin-trait.jpg',
    couleur: 'media/recap/dessin-couleur.jpg',
    photo: 'media/recap/dessin-photo.jpg'
  },
  plante: 'media/recap/plante.jpg', // la photo de la plante de notre premier échange (recadrée depuis media/album/message.jpg)
  mosaique: 'media/recap/mosaique.jpg', // nos 42 photos en petites cases (la mosaïque en cœur du dernier chiffre, outils/recap/mosaique.py)
  // nos « premières fois » qui ne sont pas dans l'album (photos de Valentin recadrées en carré)
  premieres: {
    appartement: 'media/recap/premieres/appartement.jpg',
    escape: 'media/recap/premieres/escape-game.jpg',
    nouvelAn: 'media/recap/premieres/nouvel-an.jpg',
    anniversaire: 'media/recap/premieres/anniversaire.jpg',
    roadTrip: 'media/recap/premieres/road-trip.jpg'
  }
};
const VIMG = { v: 'media/persos/valentin.webp', c: 'media/persos/celestine.webp' };
const VBPH = {
  gene: 'media/boss-final/photo-genante.jpg',
  bebe: 'media/boss-final/photo-bebe.jpg',
  patrickVoix: 'media/boss-final/patrick-voix.mp3',
  patrick: 'media/boss-final/patrick.webp'
};
// vraies têtes détourées, pour les photos-indices du dossier (PH dans js/enquete/suspects-pieces.js)
const PHTETE = {
  celestine: 'media/persos/detoures/celestine.webp',
  noemie: 'media/persos/detoures/noemie.webp',
  emma: 'media/persos/detoures/emma.webp',
  nora: 'media/persos/detoures/nora.webp',
  erika: 'media/persos/detoures/erika.webp',
  eya: 'media/persos/detoures/eya.webp'
};
const SIMG = {
  edgar: 'media/persos/edgar.webp',
  emma: 'media/persos/emma.webp',
  noemie: 'media/persos/noemie.webp',
  nora: 'media/persos/nora.webp',
  eya: 'media/persos/eya.webp',
  erika: 'media/persos/erika.webp',
  parents: 'media/persos/valerie.webp',
  sandrine: 'media/persos/sandrine.webp'
};
// secrets cachés dans les décors des scènes (js/cinematiques.js)
// bruitages des objets des scènes (un fichier par son : media/sons-scenes/<nom>.mp3)
const SONSCENE = 'media/sons-scenes/';
const SCENEMED = {
  cadre: 'media/scenes/cadre.webp',
  radio: 'media/scenes/radio-dance-dance.mp3'
};
