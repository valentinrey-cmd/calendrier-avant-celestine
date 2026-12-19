/* ================= 💬 « Nos messages » : la partie Instagram du récap =================
   Ouverte depuis la carte finale du récap (bouton « 💬 Nos messages »). Un lecteur plein écran comme le récap :
   16 pages qui défilent toutes seules (3 mesures chacune), touche à droite / à gauche, ✕ = fermer.
   - Les chiffres (NMD) sont des statistiques de la conversation Instagram, déjà comptées : aucun message n'est gardé ici.
   - La musique (nmMusique) est synthétisée dans le navigateur (aucun fichier) : une boucle douce, 92 battements par minute.
   - Rien n'est enregistré : cette partie ne touche ni à S ni au suivi. Styles .nm-… dans css/14-recap.css. */

// les chiffres de notre conversation (compte fait sur l'export Instagram, notifications retirées sauf pour le total)
// [Célestine, Valentin] pour chaque duel
const NMD = {
  total: 34587,
  ecrits: [15680, 13425],
  vocaux: [55, 158],
  photos: 316,
  videos: 17,
  jours: 509,
  serie: 54,
  bavard: { jour: '9 juillet 2025', n: 1505 },
  heure: { n: 5284 },
  mots: [
    ['moi', 1326],
    ['toi', 1088],
    ['bien', 860],
    ['trop', 796],
    ['j’ai', 720],
    ['fait', 711],
    ['alors', 696],
    ['faire', 661],
    ['tout', 651],
    ['comme', 646],
    ['vais', 628],
    ['aussi', 609]
  ],
  emojis: [
    ['😂', 880],
    ['😍', 610],
    ['🥲', 290],
    ['😭', 238],
    ['🤨', 229],
    ['🥰', 212],
    ['😘', 207],
    ['😔', 181]
  ],
  desole: [87, 10],
  pardon: [53, 10],
  exclam: [191, 1],
  interro: [1143, 816],
  nuit: [41, 62],
  rire: [424, 46],
  mdr: [325, 281],
  maj: [381, 172],
  dernier: [252, 177],
  unCar: [99, 249],
  long: 1000
};
const nmF = n => Number(n).toLocaleString('fr-FR');
// un duel : deux barres (Célestine en rose, Valentin en bleu), animées en premier
function nmDuel(titre, [c, v], d = 0.2) {
  const M = Math.max(c, v, 1);
  return `<div class="nm-ligne nm-in" style="--d:${d}s">
    <small><span>${titre}</span></small>
    <small><span>💗 Célestine</span><strong>${nmF(c)}</strong></small>
    <div class="nm-barre"><b class="nm-c" style="--d:${d + 0.2}s;width:${(c / M) * 100}%"></b></div>
    <small><span>💙 Valentin</span><strong>${nmF(v)}</strong></small>
    <div class="nm-barre"><b class="nm-v" style="--d:${d + 0.4}s;width:${(v / M) * 100}%"></b></div>
  </div>`;
}
// un chiffre qui compte jusqu'à sa valeur (data-cpt)
const nmCpt = (n, d = 0.5) => `<strong class="nm-cpt" data-cpt="${n}" style="--d:${d}s">0</strong>`;
const NMP = [
  {
    bars: 3,
    h: () => `<p class="nm-sous nm-in" style="--d:.1s">Depuis le 1er mai 2025</p>
      <h2 class="nm-h nm-in" style="--d:.3s">Nos messages 💬</h2>
      <div class="nm-gros nm-slam" style="--d:.6s"><span class="nm-cpt" data-cpt="${NMD.total}">0</span></div>
      <p class="nm-in" style="--d:1.4s">messages échangés, au total… et ça continue</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Qui écrit le plus ?</h2>
      <p class="nm-sous nm-in" style="--d:.3s">Messages écrits (sans les notifications)</p>
      ${nmDuel('', NMD.ecrits, 0.6)}
      <p class="nm-sous nm-in" style="--d:2.4s">Elle écrit plus, lui parle plus. On y revient 🎙️</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Le tout premier message</h2>
      <div class="nm-gros nm-slam" style="--d:.4s;font-size:clamp(40px,12vw,80px)">1er mai 2025</div>
      <p class="nm-in" style="--d:1.2s">à 10 h 11, envoyé par Valentin. Le début de tout ✨</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Le jour le plus bavard</h2>
      <div class="nm-gros nm-slam" style="--d:.4s;font-size:clamp(40px,12vw,80px)">${NMD.bavard.jour}</div>
      <p class="nm-in" style="--d:1.2s">${nmCpt(NMD.bavard.n, 1.3)} messages en une seule journée.<br>Ce jour-là, on n'avait pas fini de se parler.</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">L'heure des confidences</h2>
      <div class="nm-gros nm-slam" style="--d:.4s">23 h</div>
      <p class="nm-in" style="--d:1.2s">C'est entre 23 h et minuit que ça sort :<br>${nmCpt(NMD.heure.n, 1.4)} messages.</p>`
  },
  {
    bars: 3,
    h: () => {
      const max = NMD.mots[0][1];
      const cols = ['#ff8fb8', '#ffd23f', '#7aa7ff', '#7ee0b4'];
      return `<h2 class="nm-h nm-in" style="--d:.1s">Les mots qu'on répète</h2>
      <div class="nm-cloud">${NMD.mots
        .map(
          ([m, n], i) =>
            `<span style="--d:${0.4 + i * 0.12}s;--c:${cols[i % 4]};font-size:${(16 + ((n - 600) / (max - 600)) * 26).toFixed(0)}px">${m}</span>`
        )
        .join('')}</div>
      <p class="nm-sous nm-in" style="--d:2.6s">« moi » et « toi » gagnent, haut la main.</p>`;
    }
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Les emojis préférés</h2>
      <div class="nm-emo">${NMD.emojis
        .map(([e, n], i) => `<div class="nm-in" style="--d:${0.3 + i * 0.12}s"><b>${e}</b><small>${nmCpt(n, 0.6 + i * 0.12)}</small></div>`)
        .join('')}</div>
      <p class="nm-sous nm-in" style="--d:2.8s">Le 😂 règne sans partage.</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Les excuses</h2>
      ${nmDuel('« Désolé »', NMD.desole, 0.4)}
      ${nmDuel('« Pardon »', NMD.pardon, 1.6)}`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">La ponctuation</h2>
      <div class="nm-carte nm-in" style="--d:.5s">
        <p>Points d'exclamation !</p>
        <p class="nm-gros" style="font-size:clamp(48px,14vw,90px)">${nmCpt(NMD.exclam[0], 0.8)}<span class="nm-vs">contre</span>${nmCpt(NMD.exclam[1], 1.2)}</p>
        <p class="nm-sous">Valentin en a mis un seul. Il est précieux.</p>
      </div>
      <div class="nm-carte nm-in" style="--d:2.2s">
        <p>Points d'interrogation ?</p>
        <p class="nm-sous">${nmF(NMD.interro[0])} pour elle, ${nmF(NMD.interro[1])} pour lui. Elle relance.</p>
      </div>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Le micro 🎙️</h2>
      ${nmDuel('Messages vocaux', NMD.vocaux, 0.5)}
      <p class="nm-sous nm-in" style="--d:2.4s">${nmF(NMD.photos)} photos, ${NMD.videos} vidéos et ${nmF(NMD.vocaux[0] + NMD.vocaux[1])} vocaux en tout.<br>Il parle, elle écrit.</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Les noctambules 🌙</h2>
      <p class="nm-sous nm-in" style="--d:.3s">Entre 2 h et 5 h du matin</p>
      ${nmDuel('Messages de la nuit', NMD.nuit, 0.6)}
      <p class="nm-sous nm-in" style="--d:2.4s">Il tient la nuit. Elle a la relance.</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Le rire</h2>
      ${nmDuel('hahaha · hihi', NMD.rire, 0.4)}
      ${nmDuel('mdr', NMD.mdr, 1.8)}
      <p class="nm-sous nm-in" style="--d:3.2s">Le mdr est presque à égalité. Le hahaha, non.</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Les MESSAGES EN MAJUSCULES</h2>
      ${nmDuel('Tout en capitales', NMD.maj, 0.5)}
      <p class="nm-sous nm-in" style="--d:2.4s">Elle crie plus souvent. Pour la cause.</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Le dernier mot de la journée</h2>
      ${nmDuel('Le dernier message du soir', NMD.dernier, 0.5)}
      <p class="nm-sous nm-in" style="--d:2.4s">Elle a le dernier mot plus souvent.<br>Lui, il ne lâche jamais le fil.</p>`
  },
  {
    bars: 3,
    h: () => `<h2 class="nm-h nm-in" style="--d:.1s">Les records 🏆</h2>
      <div class="nm-carte nm-in" style="--d:.4s"><p>${nmCpt(NMD.jours, 0.6)} jours avec au moins un message</p></div>
      <div class="nm-carte nm-in" style="--d:1.2s"><p>${nmCpt(NMD.serie, 1.2)} jours d'affilée, sans un seul silence</p></div>
      <div class="nm-carte nm-in" style="--d:2s"><p>Un message de ${nmCpt(NMD.long, 2.4)} caractères, en une seule fois, signé Valentin (10 janvier 2026)</p></div>
      <div class="nm-carte nm-in" style="--d:2.8s"><p>${nmCpt(NMD.unCar[1], 3.4)} messages d'un seul caractère pour lui, ${nmCpt(NMD.unCar[0], 3.6)} pour elle</p></div>`
  },
  {
    bars: 3,
    h: () => `<div class="nm-coeur nm-in" style="--d:.2s">💕</div>
      <h2 class="nm-h nm-in" style="--d:.6s">${nmF(NMD.total)} messages</h2>
      <p class="nm-sous nm-in" style="--d:1.2s">Et on n'a pas encore fini.</p>
      <p class="nm-in" style="--d:2s">Merci d'avoir tout gardé, mon amour.</p>`
  }
];

// la musique : une boucle synthétisée (accords doux, basse, petite mélodie, claquettes). Aucun fichier.
function nmMusique(ac) {
  const B = 60 / 92 / 2; // une croche à 92 battements par minute
  const out = ac.createGain();
  out.gain.value = 0;
  out.connect(ac.destination);
  out.gain.linearRampToValueAtTime(0.5, ac.currentTime + 2);
  const pad = ac.createBiquadFilter();
  pad.type = 'lowpass';
  pad.frequency.value = 1100;
  pad.connect(out);
  const bruit = ac.createBuffer(1, ac.sampleRate * 0.2, ac.sampleRate),
    d = bruit.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const CH = [
      [50, 53, 57, 60],
      [46, 50, 53, 57],
      [43, 46, 50, 53],
      [45, 49, 52, 55]
    ],
    MEL = [74, 0, 72, 69, 0, 65, 69, 0, 67, 0, 65, 62, 0, 0, 62, 0];
  const ton = (type, f, t, dur, vol, dest) => {
    const o = ac.createOscillator(),
      g = ac.createGain();
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(dest);
    o.start(t);
    o.stop(t + dur + 0.05);
  };
  const pas = (k, t) => {
    const c = CH[Math.floor(k / 8) % 4],
      p = k % 8;
    if (p === 0) c.forEach(m => ton('triangle', hz(m), t, 8 * B, 0.045, pad));
    if (p === 0 || p === 3 || p === 4 || p === 6) ton('sine', hz(c[0] - 12), t, B * 1.6, 0.22, out);
    const m = MEL[k % 16];
    if (m) ton('triangle', hz(m), t, B * 1.5, 0.08, out);
    const h = ac.createBufferSource(),
      hp = ac.createBiquadFilter(),
      hg = ac.createGain();
    h.buffer = bruit;
    hp.type = 'highpass';
    hp.frequency.value = 7000;
    hg.gain.value = p % 2 ? 0.03 : 0.012;
    h.connect(hp);
    hp.connect(hg);
    hg.connect(out);
    h.start(t);
    h.stop(t + 0.1);
  };
  let k = 0,
    t = ac.currentTime + 0.3;
  const timer = setInterval(() => {
    while (t < ac.currentTime + 0.3) {
      pas(k, t);
      t += B;
      k++;
    }
  }, 80);
  return {
    stop() {
      clearInterval(timer);
      const n = ac.currentTime;
      out.gain.cancelScheduledValues(n);
      out.gain.setValueAtTime(out.gain.value, n);
      out.gain.linearRampToValueAtTime(0, n + 0.6);
    }
  };
}

let NMON = null;
function msgOuvre() {
  if (NMON || document.getElementById('nmsg')) return;
  let mus = null,
    ac = null;
  try {
    if (!(S.sound === false || S.music === false)) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state == 'suspended') ac.resume();
      mus = nmMusique(ac);
    }
  } catch (_) {
    mus = null;
  }
  let was = 0;
  try {
    was = YTM.hold();
  } catch (_) {}
  window.__vidOn = 1;
  try {
    ALBM.stop(0.15, 1);
  } catch (_) {}
  try {
    MUS.stop();
    MUS._bg = 0;
  } catch (_) {}
  const o = document.createElement('div');
  o.id = 'nmsg';
  o.innerHTML = `<div class="nm-fond"></div><div class="nm-pages"></div>
    <div class="nm-barres">${NMP.map(() => '<i><b></b></i>').join('')}</div>
    <div class="nm-haut"><span>💬 Nos messages</span><button class="nm-x" aria-label="Fermer">✕</button></div>`;
  document.body.appendChild(o);
  const PG = o.querySelector('.nm-pages'),
    BH = [...o.querySelectorAll('.nm-barres b')];
  const E = { i: -1, T: [], raf: [], fin: 0 };
  NMON = E;
  const duree = i => NMP[i].bars * 4 * (60 / 92) * 1000;
  const compte = (el, fin, ms) => {
    const t0 = performance.now(),
      step = now => {
        if (E.fin || !el.isConnected) return;
        const p = Math.min(1, (now - t0) / ms),
          v = Math.round(fin * (1 - Math.pow(1 - p, 3)));
        el.textContent = nmF(v);
        if (p < 1) E.raf.push(requestAnimationFrame(step));
      };
    E.raf.push(requestAnimationFrame(step));
  };
  const va = i => {
    if (i < 0 || i >= NMP.length || E.fin) return;
    E.T.forEach(clearTimeout);
    E.T = [];
    E.raf.forEach(cancelAnimationFrame);
    E.raf = [];
    E.i = i;
    PG.innerHTML = `<section class="nm-page">${NMP[i].h()}</section>`;
    // les barres du haut : celles d'avant sont pleines, celle de la page en cours se remplit pendant la page
    BH.forEach((b, k) => {
      b.style.transition = 'none';
      b.style.transform = k < i ? 'scaleX(1)' : 'scaleX(0)';
    });
    if (BH[i]) {
      const b = BH[i];
      E.raf.push(
        requestAnimationFrame(() => {
          b.style.transition = `transform ${duree(i)}ms linear`;
          b.style.transform = 'scaleX(1)';
        })
      );
    }
    PG.querySelectorAll('.nm-cpt').forEach(el => {
      const d = parseFloat(el.style.getPropertyValue('--d')) || 0;
      E.T.push(setTimeout(() => compte(el, +el.dataset.cpt, 1600), d * 1000));
    });
    if (i < NMP.length - 1) E.T.push(setTimeout(() => va(i + 1), duree(i)));
  };
  const ferme = () => {
    if (E.fin) return;
    E.fin = 1;
    NMON = null;
    E.T.forEach(clearTimeout);
    E.raf.forEach(cancelAnimationFrame);
    removeEventListener('keydown', clav);
    if (mus) mus.stop();
    setTimeout(() => {
      try {
        ac && ac.close();
      } catch (_) {}
    }, 1200);
    o.classList.add('out');
    setTimeout(() => o.remove(), 600);
    window.__vidOn = 0;
    if (was) {
      try {
        YTM.unhold();
      } catch (_) {}
    } else {
      try {
        bgm();
      } catch (_) {}
    }
  };
  const clav = e => {
    if (e.key == 'ArrowRight') va(E.i + 1);
    else if (e.key == 'ArrowLeft') va(E.i - 1);
    else if (e.key == 'Escape') ferme();
  };
  addEventListener('keydown', clav);
  o.addEventListener('click', e => {
    if (e.target.closest('button')) return;
    va(e.clientX > innerWidth / 2 ? E.i + 1 : E.i - 1);
  });
  o.querySelector('.nm-x').onclick = ferme;
  va(0);
}
