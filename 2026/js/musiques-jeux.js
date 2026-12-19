/* ---------- Musiques YouTube des mini-jeux (une chanson par jour) ---------- */
const SONGS = {
  1: { t: 'Babydoll', a: 'Dominic Fike' },
  2: { t: 'Loser', a: 'Tame Impala' },
  3: { t: 'Stolen Dance', a: 'Milky Chance' },
  4: { t: 'The Fate of Ophelia', a: 'Taylor Swift' },
  5: { t: 'Lush Life', a: 'Zara Larsson' },
  6: { t: 'DtMF', a: 'Bad Bunny' },
  7: { t: "Gigi l'amoroso", a: 'Dalida' },
  8: { t: 'Le passé', a: 'TAL' },
  9: { t: "Dine N'Dash", a: 'The Strokes' },
  10: { t: 'Zoo (Zootopie 2)', a: 'Shakira' },
  11: { t: 'Dracula (ft. JENNIE)', a: 'Tame Impala' },
  12: { t: 'White Keys', a: 'Dominic Fike' },
  13: { t: 'Out of My League', a: 'Fitz and The Tantrums' },
  14: { t: 'Last Nite', a: 'The Strokes' },
  15: { t: 'Opalite', a: 'Taylor Swift' },
  16: { t: 'I Just Might', a: 'Bruno Mars' },
  17: { t: 'Self Aware', a: 'Temper City' },
  18: { t: 'Nothing Breaks Like a Heart', a: 'Mark Ronson ft. Miley Cyrus' },
  19: { t: 'I Feel It Coming', a: 'The Weeknd ft. Daft Punk' },
  20: { t: 'Diana', a: 'GIMS' },
  21: { t: 'Black Madonna', a: 'Cage The Elephant' },
  22: { t: "À l'international", a: 'TAL' },
  23: { t: 'Dance, Dance', a: 'Fall Out Boy' },
  24: { t: "I Was Made for Lovin' You", a: 'KISS' },
  b11: { t: 'Audition · Edgar', a: 'Musique au choix' },
  b4: { t: 'Audition · Noémie', a: 'Musique au choix' },
  b8: { t: 'Audition · Emma', a: 'Musique au choix' },
  b15: { t: 'Audition · Nora', a: 'Musique au choix' },
  b19: { t: 'Audition · Sandrine', a: 'Musique au choix' },
  b22: { t: 'Audition · Valentin', a: 'Musique au choix' },
  b24: { t: 'Combat final', a: 'Musique au choix' },
  b25: { t: 'Générique de fin', a: 'Musique au choix' },
  b26: { t: 'Album photo', a: 'Musique au choix' },
  b27: { t: 'Combat final · partie 2', a: 'Musique au choix' },
  b28: { t: 'Combat final · partie 3', a: 'Musique au choix' },
  b29: { t: 'Combat final · partie 4', a: 'Musique au choix' },
  b30: { t: 'Combat final · dialogues', a: 'Musique au choix' },
  b31: { t: 'Combat final · scène de fin', a: 'Musique au choix' },
  b32: { t: 'Les guirlandes de Noël', a: 'Musique au choix' }
};
/* Les fichiers audio (venus du fichier mystère, ou importés par Valentin en mode admin) sont gardés sur cet appareil (IndexedDB).
   Ils y sont rangés en données brutes (ArrayBuffer) et redeviennent des fichiers audio (Blob) à la lecture : sur iPad et
   iPhone, Safari n'arrive plus à lire un Blob rangé tel quel une fois l'appli fermée puis rouverte (bug de WebKit).
   Les musiques rangées à l'ancienne (en Blob) sont converties au premier chargement si elles sont encore lisibles,
   sinon elles sont retirées : le fichier mystère sera alors redemandé (voir mysGate, js/menu-demarrer.js). */
const MDB = (() => {
  let dbp = null;
  const db = () =>
    dbp ||
    (dbp = new Promise((res, rej) => {
      try {
        const r = indexedDB.open('avent_music', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('songs');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      } catch (e) {
        rej(e);
      }
    }));
  const tx = (m, f) =>
    db().then(
      d =>
        new Promise((res, rej) => {
          const t = d.transaction('songs', m),
            st = t.objectStore('songs');
          let out;
          Promise.resolve(f(st, v => (out = v))).catch(rej);
          t.oncomplete = () => res(out);
          t.onerror = () => rej(t.error);
        })
    );
  // le type du son, lu dans ses premiers octets (sinon d'après le nom) : sans type, Safari refuse de lancer la musique
  const mime = (buf, type, nom) => {
    try {
      const u = new Uint8Array(buf, 0, Math.min(12, buf.byteLength)),
        txt = (i, n) => String.fromCharCode(...u.slice(i, i + n));
      if (txt(0, 3) == 'ID3' || (u[0] == 0xff && (u[1] & 0xe0) == 0xe0 && (u[1] & 0x06) != 0)) return 'audio/mpeg';
      if (u[0] == 0xff && (u[1] & 0xf6) == 0xf0) return 'audio/aac';
      if (txt(4, 4) == 'ftyp') return 'audio/mp4';
      if (txt(0, 4) == 'RIFF') return 'audio/wav';
      if (txt(0, 4) == 'OggS') return 'audio/ogg';
      if (txt(0, 4) == 'fLaC') return 'audio/flac';
    } catch (_) {}
    if (/^audio\//.test(type || '')) return type;
    const x = (String(nom || '').match(/\.(\w+)$/) || [])[1];
    return { mp3: 'audio/mpeg', m4a: 'audio/mp4', mp4: 'audio/mp4', aac: 'audio/aac', wav: 'audio/wav', ogg: 'audio/ogg', flac: 'audio/flac' }[
      String(x).toLowerCase()
    ] || 'audio/mpeg';
  };
  const brut = async v => {
    if (!v || !v.blob) return v;
    const { blob, ...reste } = v;
    const buf = await blob.arrayBuffer();
    return { ...reste, buf, type: mime(buf, blob.type, v.name) };
  };
  const fichier = v => {
    const { buf, type, ...reste } = v;
    return { ...reste, blob: new Blob([buf], { type: mime(buf, type, v.name) }) };
  };
  let cache = null; // une seule lecture de toutes les musiques à la fois (sinon elles sont en double dans la mémoire)
  // Dans l'appli Android (assez récente), les musiques sont gardées par l'appli elle-même, dans ses fichiers :
  // le stockage de la page se vidait à certaines mises à jour (fichier mystère redemandé). Ailleurs : IndexedDB.
  const NAT = (() => {
    try {
      return window.AventAndroid && AventAndroid.musList ? AventAndroid : null;
    } catch (_) {
      return null;
    }
  })();
  const NURL = 'https://valentinrey-cmd.github.io/calendrier-avant-celestine/2026/__mus/';
  const natListe = () => {
    try {
      return JSON.parse(NAT.musList() || '[]');
    } catch (_) {
      return [];
    }
  };
  const natPut = async (k, blob, name) => {
    if (!NAT.musBegin(String(k), name || '', mime(await blob.slice(0, 12).arrayBuffer(), blob.type, name))) throw Error('musBegin');
    const CH = 786432;
    for (let o = 0; o < blob.size; o += CH) if (!NAT.musChunk(await b64(blob.slice(o, o + CH)))) throw Error('musChunk');
    if (!NAT.musEnd()) throw Error('musEnd');
  };
  const put = async (k, v) => {
    cache = null;
    try {
      localStorage.removeItem('avent_musnoms');
    } catch (_) {}
    if (NAT && v && v.blob) return natPut(k, v.blob, v.name);
    const b = await brut(v);
    return tx('readwrite', st => st.put(b, String(k)));
  };
  const del = k => {
    cache = null;
    try {
      localStorage.removeItem('avent_musnoms');
    } catch (_) {}
    if (NAT)
      try {
        NAT.musDel(String(k));
      } catch (_) {}
    return tx('readwrite', st => st.delete(String(k)));
  };
  // appli Android : les musiques encore dans IndexedDB (rangées avant) passent dans les fichiers de l'appli
  const natLire = async () => {
    let L = natListe();
    if (!L.length) {
      const o = await lireIdb().catch(() => ({}));
      for (const k in o)
        try {
          await natPut(k, o[k].blob, o[k].name);
        } catch (_) {}
      L = natListe();
      if (L.length) slog('🎵', `Musiques passées dans les fichiers de l’appli Android (${L.length})`);
    }
    const o = {};
    let pb = '';
    for (const it of L)
      try {
        const r = await fetch(NURL + encodeURIComponent(it.d), { cache: 'no-store' });
        if (!r.ok) {
          pb = pb || 'statut ' + r.status;
          continue;
        }
        const buf = await r.arrayBuffer();
        o[it.d] = { blob: new Blob([buf], { type: mime(buf, it.type, it.name) }), name: it.name, at: it.at };
      } catch (e) {
        pb = pb || (e && e.name) || 'erreur';
      }
    const nb = Object.keys(o).length;
    if (nb < L.length)
      slog(
        '⚠️',
        `Musiques de l’appli Android : ${nb}/${L.length} relues (${pb}${navigator.serviceWorker && navigator.serviceWorker.controller ? ', mode hors-ligne encore actif' : ''})`
      );
    return o;
  };
  const lireIdb = async () => {
    const o = await tx('readonly', (st, set) => {
      const r = {};
      const c = st.openCursor();
      c.onsuccess = () => {
        const x = c.result;
        if (x) {
          r[x.key] = x.value;
          x.continue();
        } else set(r);
      };
    });
    for (const k in o) {
      const v = o[k];
      if (!v) continue;
      if (v.buf) o[k] = fichier(v);
      else if (v.blob) {
        // rangée à l'ancienne : on la convertit si elle se lit encore, sinon on la retire
        try {
          const b = await brut(v);
          await tx('readwrite', st => st.put(b, String(k)));
          o[k] = fichier(b);
        } catch (_) {
          delete o[k];
          try {
            await tx('readwrite', st => st.delete(String(k)));
          } catch (_) {}
        }
      } else delete o[k];
    }
    return o;
  };
  const lire = () => (NAT ? natLire() : lireIdb());
  return {
    natif: !!NAT,
    put,
    del,
    all: () => {
      const c = cache || (cache = lire());
      c.catch(() => cache === c && (cache = null));
      return c;
    },
    // une seule musique (sans charger toutes les autres : sur tablette, le récap plantait en les gardant toutes en mémoire)
    one: async k => {
      k = String(k);
      if (NAT) {
        const it = natListe().find(x => String(x.d) == k);
        if (!it) return null;
        try {
          const r = await fetch(NURL + encodeURIComponent(it.d), { cache: 'no-store' });
          if (!r.ok) return null;
          const buf = await r.arrayBuffer();
          return { blob: new Blob([buf], { type: mime(buf, it.type, it.name) }), name: it.name, at: it.at };
        } catch (_) {
          return null;
        }
      }
      const v = await tx('readonly', (st, set) => {
        const r = st.get(k);
        r.onsuccess = () => set(r.result);
      });
      if (!v) return null;
      if (v.buf) return fichier(v);
      return v.blob ? v : null;
    },
    // appli Android : l'adresse de chaque musique, sans la charger (l'appli la lit dans ses fichiers quand on la joue) ;
    // avant, toutes les musiques étaient chargées en mémoire à chaque lancement de l'appli (très lourd juste après le démarrage)
    // ailleurs (IndexedDB) : juste « idb:<n°> » et le nom de chaque musique (noms gardés dans avent_musnoms) ; la musique est lue
    // au moment de la jouer (MDB.one) : avant, toutes étaient chargées en mémoire à chaque lancement (iPad : l'appli se fermait)
    liens: async () => {
      if (!NAT) {
        const ks = await MDB.keys();
        let nm = {};
        try {
          nm = JSON.parse(localStorage.getItem('avent_musnoms') || '{}');
        } catch (_) {}
        if (ks.some(k => !(k in nm))) {
          nm = {};
          await tx('readonly', (st, set) => {
            const c = st.openCursor();
            c.onsuccess = () => {
              const x = c.result;
              if (!x) return set(1);
              nm[String(x.key)] = (x.value && x.value.name) || '';
              x.continue();
            };
          });
          try {
            localStorage.setItem('avent_musnoms', JSON.stringify(nm));
          } catch (_) {}
        }
        const o = {};
        for (const k of ks) o[k] = { url: 'idb:' + k, name: nm[k] || '' };
        return o;
      }
      if (!natListe().length) await natLire(); // (les musiques encore dans IndexedDB passent d'abord dans les fichiers de l'appli)
      const o = {};
      for (const it of natListe()) o[String(it.d)] = { url: NURL + encodeURIComponent(it.d), name: it.name };
      return o;
    },
    // les numéros des musiques rangées, sans les charger
    keys: async () => {
      if (NAT) return natListe().map(x => String(x.d));
      return tx('readonly', (st, set) => {
        const r = st.getAllKeys();
        r.onsuccess = () => set((r.result || []).map(String));
      });
    },
    // combien de musiques sont rangées, sans les charger
    count: async () => {
      const n = await tx('readonly', (st, set) => {
        const r = st.count();
        r.onsuccess = () => set(r.result || 0);
      }).catch(() => 0);
      return NAT ? Math.max(n, natListe().length) : n;
    }
  };
})();
async function id3Cover(blob) {
  try {
    const b = new Uint8Array(await blob.slice(0, 3e6).arrayBuffer());
    if (b[0] != 73 || b[1] != 68 || b[2] != 51) return null;
    const v = b[3],
      end = 10 + (((b[6] & 127) << 21) | ((b[7] & 127) << 14) | ((b[8] & 127) << 7) | (b[9] & 127));
    let p = 10;
    if (b[5] & 64)
      p +=
        v == 4
          ? ((b[10] & 127) << 21) | ((b[11] & 127) << 14) | ((b[12] & 127) << 7) | (b[13] & 127)
          : ((b[10] << 24) | (b[11] << 16) | (b[12] << 8) | b[13]) + 4;
    while (p + 10 < end && p + 10 < b.length) {
      const id = String.fromCharCode(b[p], b[p + 1], b[p + 2], b[p + 3]);
      if (!/^[A-Z0-9]{4}$/.test(id)) break;
      const sz =
        v == 4
          ? ((b[p + 4] & 127) << 21) | ((b[p + 5] & 127) << 14) | ((b[p + 6] & 127) << 7) | (b[p + 7] & 127)
          : (b[p + 4] << 24) | (b[p + 5] << 16) | (b[p + 6] << 8) | b[p + 7];
      if (id == 'APIC') {
        let q = p + 10;
        const enc = b[q++];
        let m = '';
        while (b[q]) m += String.fromCharCode(b[q++]);
        q++;
        q++;
        if (enc == 1 || enc == 2) {
          while (q + 1 < b.length && !(b[q] == 0 && b[q + 1] == 0)) q += 2;
          q += 2;
        } else {
          while (b[q]) q++;
          q++;
        }
        const data = b.slice(q, p + 10 + sz);
        return URL.createObjectURL(new Blob([data], { type: m && m.includes('/') ? m : 'image/jpeg' }));
      }
      p += 10 + sz;
    }
  } catch (_) {}
  return null;
}
const YTM = (() => {
  const au = new Audio();
  au.preload = 'auto';
  // iPhone / iPad : la musique n'est PAS branchée sur le moteur audio de la page (AudioContext), car iOS coupe ce moteur
  // quand l'écran se verrouille (la chanson avançait sans son). Elle reste une musique « normale », qui continue écran
  // verrouillé ; le volume se règle avec les boutons de l'appareil (iOS ignore le volume d'une page), et pendant une
  // vidéo de l'album la musique se met en pause au lieu d'être baissée.
  const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform == 'MacIntel' && navigator.maxTouchPoints > 1);
  try {
    if (IOS && navigator.audioSession) navigator.audioSession.type = 'playback';
  } catch (_) {}
  let URLS = {},
    BL = {},
    COV = {},
    mode = '',
    li = 0,
    box = null,
    ready = false,
    key = '';
  let NM = {};
  function name(k) {
    return NM[String(k)] || '';
  }
  function refresh() {
    // on garde juste l'adresse de chaque musique (appli Android : lue dans ses fichiers ; ailleurs : « idb:<n°> », lue dans
    // IndexedDB) ; elle n'est chargée qu'au moment de la jouer (go())
    return MDB.liens()
      .then(o => {
        for (const k in URLS) if (URLS[k].startsWith('blob:')) URL.revokeObjectURL(URLS[k]);
        URLS = {};
        BL = {};
        NM = {};
        for (const k in o)
          if (o[k] && (o[k].url || o[k].blob)) {
            URLS[k] = o[k].url || URL.createObjectURL(o[k].blob);
            if (o[k].blob) BL[k] = o[k].blob;
            NM[k] = o[k].name || '';
          }
        ready = true;
      })
      .catch(() => {
        ready = true;
      });
  }
  refresh();
  try {
    navigator.storage && navigator.storage.persist && navigator.storage.persist();
  } catch (_) {}
  const fmt2 = t => (isFinite(t) ? Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0') : '0:00');
  function ui(sg, ctrl, k) {
    const big = !!(box && box.classList.contains('big'));
    if (box) box.remove();
    key = String(k || '');
    box = document.createElement('div');
    box.id = 'ytm';
    if (big) box.classList.add('big');
    box.innerHTML = `<div class="ytbig"><div class="ytcov"><span>🎵</span></div><div class="ytt"><b>${esc(sg.t)}</b><small>${esc(sg.a || '')}</small></div><input type="range" class="ytsk" min="0" max="1000" value="0" aria-label="Avancer dans la musique"><div class="yttm"><span class="ytcu">0:00</span><span class="ytdu">0:00</span></div>
   <div class="ytbtn">${ctrl ? `<button class="ytc ytsh ${S.shuf !== false ? 'on' : ''}" data-a="s" aria-label="Ordre aléatoire">🔀</button>` : ''}<button class="ytc" data-a="${ctrl ? '-1' : '-10'}">${ctrl ? '⏮' : '↺10'}</button><button class="ytc ytpp" data-a="p">${au.paused ? '▶' : '⏸'}</button><button class="ytc" data-a="${ctrl ? '1' : '10'}">${ctrl ? '⏭' : '10↻'}</button>${ctrl ? `<button class="ytc ytrp ${mrep() ? 'on' : ''}" data-a="r" aria-label="Répéter">${mrep() == 2 ? '🔂' : '🔁'}</button>` : ''}</div>${ctrl ? `<div class="ytx"><button class="ytc ytfv" data-a="f" aria-label="Favori">${isFav(k) ? '❤️' : '🤍'}</button><button class="ytc ytzb" data-a="z" aria-label="Minuteur de sommeil">🌙<small class="ytzz">${slpTxt()}</small></button><button class="ytc" data-a="q" aria-label="File d’attente">📃</button><button class="ytc" data-a="l" aria-label="Bibliothèque">📚</button><label class="ytvl">🔊${IOS ? '' : `<input type="range" class="ytvo" min="0" max="100" value="${Math.round(S.mvol == null ? 85 : S.mvol)}" aria-label="Volume">`}</label></div><div class="ytq" hidden></div>` : ''}</div>
   <div class="ytb"><button class="ytc" data-a="p">⏸</button><button class="ytl" title="Agrandir">🎵 ${esc(sg.t)} · ${esc(sg.a || '')}</button>${ctrl ? '<button class="ytc" data-a="-1">⏮</button><button class="ytc" data-a="1">⏭</button>' : ''}<button class="ytc" data-a="x">✕</button></div>`;
    document.body.appendChild(box);
    const tg = () => box.classList.toggle('big');
    box.querySelector('.ytl').onclick = tg;
    box.querySelector('.ytcov').onclick = tg;
    box.querySelector('.ytt').onclick = tg;
    box.querySelectorAll('.ytc').forEach(
      b =>
        (b.onclick = e => {
          e.stopPropagation();
          const a = b.dataset.a;
          if (a == 'x') {
            const m = mode;
            stop();
            if (m == 'list')
              try {
                bgm();
              } catch (_) {}
          } else if (a == 'p') {
            if (au.paused) lance();
            else {
              pz = 'bouton';
              au.pause();
            }
          } else if (a == 's') {
            S.shuf = S.shuf === false;
            save();
            seqNeuve(); // nouvel ordre (aléatoire ou normal), en partant de la musique en cours
            b.classList.toggle('on', S.shuf !== false);
            toast(
              S.shuf !== false ? '🔀 Lecture aléatoire' : "➡️ Lecture dans l'ordre"
            );
            qPaint();
          } else if (a == 'r') {
            S.mrep = (mrep() + 1) % 3;
            save();
            b.classList.toggle('on', !!S.mrep);
            b.textContent = S.mrep == 2 ? '🔂' : '🔁';
            toast(['➡️ Pas de répétition', '🔁 Répéter toute la playlist', '🔂 Répéter ce titre'][S.mrep]);
          } else if (a == 'f') {
            favTog(key);
            b.textContent = isFav(key) ? '❤️' : '🤍';
            try {
              plRefresh();
            } catch (_) {}
          } else if (a == 'z') {
            slpNext();
            const z = box.querySelector('.ytzz');
            if (z) z.textContent = slpTxt();
          } else if (a == 'q') {
            const q = box.querySelector('.ytq');
            q.hidden = !q.hidden;
            qPaint();
          } else if (a == 'l') {
            box.classList.remove('big');
            popup(plHTML());
          } else if (a == '10' || a == '-10') {
            try {
              au.currentTime = Math.max(0, Math.min((au.duration || 0) - 0.5, au.currentTime + +a));
            } catch (_) {}
          } else next(+a);
        })
    );
    const sk = box.querySelector('.ytsk');
    let drag = false;
    sk.oninput = () => {
      drag = true;
      const d = au.duration || 0;
      box.querySelector('.ytcu').textContent = fmt2((sk.value / 1000) * d);
    };
    sk.onchange = () => {
      const d = au.duration || 0;
      if (d) au.currentTime = (sk.value / 1000) * d;
      drag = false;
    };
    sk._drag = () => drag;
    const pb = box.querySelector('[data-a="p"]');
    if (pb && au.paused === false) pb.textContent = '⏸';
    const vo = box.querySelector('.ytvo');
    if (vo)
      vo.oninput = e => {
        e.stopPropagation();
        S.mvol = +vo.value;
        BV = S.mvol / 100;
        setV();
      };
    if (vo) vo.onchange = () => save();
    const setCov = u => {
      const c = box && box.querySelector('.ytcov');
      if (c && u) {
        c.style.backgroundImage = `url(${u})`;
        c.classList.add('img');
      }
    };
    if (COV[key] !== undefined) setCov(COV[key]);
    else if (BL[key] || (URLS[key] && !URLS[key].startsWith('blob:')))
      // (appli Android : la pochette est lue dans le début du fichier, demandé à l'appli)
      (BL[key]
        ? Promise.resolve(BL[key])
        : URLS[key].startsWith('idb:')
          ? MDB.one(key).then(v => v.blob)
          : fetch(URLS[key], { cache: 'no-store' }).then(r => r.blob()))
        .then(id3Cover)
        .then(u => {
          COV[key] = u;
          setCov(u);
        })
        .catch(() => {});
  }
  au.ontimeupdate = () => {
    if (mode == 'list') {
      if (Date.now() - lastSync > 15000) msync();
      if (slp && slp !== 'end' && Date.now() >= slp) {
        slp = 0;
        pz = 'jeu';
        au.pause();
        toast('🌙 Bonne nuit !');
      }
      if (box && slp) {
        const z = box.querySelector('.ytzz');
        if (z) z.textContent = slpTxt();
      }
    }
    if (!box) return;
    const sk = box.querySelector('.ytsk');
    if (!sk || (sk._drag && sk._drag())) return;
    const d = au.duration || 0;
    sk.value = d ? (au.currentTime / d) * 1000 : 0;
    box.querySelector('.ytcu').textContent = fmt2(au.currentTime);
    box.querySelector('.ytdu').textContent = fmt2(d);
  };
  au.onplay = () => {
    if (box) {
      box.querySelectorAll('[data-a="p"]').forEach(b => (b.textContent = '⏸'));
      box.classList.remove('tap');
    }
    msync();
  };
  au.onseeked = () => msync();
  au.onpause = () => {
    // coupée par l'appareil juste après le lancement (focus audio du téléphone…) : on note pourquoi et on relance une fois
    if (!pz && mode && au.getAttribute('src') && !au.ended && Date.now() - t0 < 4000) {
      slog('🎵', `Musique coupée juste après le lancement (état ${au.readyState}/${au.networkState}${rejoue ? ', après relance' : ''})`);
      if (!rejoue) {
        rejoue = 1;
        const p = au.play();
        if (p && p.catch) p.catch(() => {});
      }
    }
    pz = '';
    if (box) box.querySelectorAll('[data-a="p"]').forEach(b => (b.textContent = '▶'));
    msync();
    try {
      if (mode == 'list') {
        S.mlast = { j: (L_()[li] || {}).jour, p: au.currentTime || 0 };
        save();
      }
    } catch (_) {}
  };
  let finCb = null; // musique discrète (jeu des guirlandes) : appelée à la fin de la chanson
  au.onended = () => {
    if (mode == 'list') next(1, 1);
    else if (finCb) finCb();
  };
  let G = null,
    KZ = null, // [sans kazoo, avec kazoo] : les deux chemins du son, l'un ouvert, l'autre fermé (dé du destin)
    BV = 1,
    DK = 1,
    duckP = 0; // musique mise en pause par une vidéo de l'album (iOS)
  // Sur iPhone / iPad, la musique ne passe jamais par un AudioContext (iOS le coupe écran verrouillé),
  // sauf le jour du kazoo du dé du destin (sinon pas de kazoo possible) : ce jour-là seulement, jusqu'au prochain lancement de l'appli.
  function route() {
    if (G || (IOS && !kazooOn())) return;
    try {
      const C = window.__eggAC || (window.__eggAC = new (window.AudioContext || window.webkitAudioContext)());
      if (C.state === 'suspended') C.resume();
      const src = C.createMediaElementSource(au);
      G = C.createGain();
      KZ = [C.createGain(), C.createGain()];
      src.connect(KZ[0]).connect(G);
      kazooChaine(C, src, KZ[1]);
      KZ[1].connect(G);
      G.connect(C.destination);
    } catch (_) {
      G = null;
    }
  }
  function kazoo() {
    if (!KZ) return;
    const k = kazooOn() ? 1 : 0;
    KZ[0].gain.value = 1 - k;
    KZ[1].gain.value = k;
  }
  function setV() {
    const v = Math.max(0, Math.min(1, BV * DK));
    if (G) {
      au.volume = 1;
      try {
        G.gain.value = v;
      } catch (_) {}
    } else au.volume = v;
  }
  function go(url, vol, loop) {
    try {
      MUS.stop();
      MUS._bg = 0;
    } catch (_) {}
    try {
      if (ALBM.on) ALBM.stop(0.3);
    } catch (_) {}
    // appli Android : la musique est demandée à l'appli au moment de la jouer, et gardée en mémoire le temps de l'écouter
    // (une seule à la fois ; en mémoire, on peut avancer et reculer dedans)
    const n = ++goN;
    goP = null;
    const idb = !!url && url.startsWith('idb:');
    if (url && !url.startsWith('blob:') && (MDB.natif || idb)) {
      goP = [url, vol, loop];
      return (idb ? MDB.one(url.slice(4)).then(v => (v && v.blob) || Promise.reject(0)) : fetch(url, { cache: 'no-store' }))
        .then(r => (idb ? r : r.ok ? r.blob() : Promise.reject(r.status)))
        .then(b => {
          if (n !== goN) return;
          goP = null;
          if (goU) URL.revokeObjectURL(goU);
          goU = URL.createObjectURL(b);
          joue(goU, vol, loop);
        })
        .catch(() => n === goN && ((goP = null), idb || joue(url, vol, loop)));
    }
    joue(url, vol, loop);
  }
  let goN = 0, // numéro de la dernière musique demandée (une plus ancienne qui arrive en retard est ignorée)
    goU = null, // la musique Android en mémoire
    goP = null; // la musique Android en cours de chargement (pour la reprendre après une pause du récap, d'une vidéo…)
  function joue(url, vol, loop) {
    au.src = url;
    au.loop = !!loop;
    BV = vol;
    route();
    kazoo();
    setV();
    au.currentTime = 0;
    lance();
  }
  // lancer la lecture ; si l'appareil refuse, le bouton repasse sur ▶ (un nouveau toucher relance) et Valentin le voit dans le suivi
  let t0 = 0, // moment du dernier lancement
    rejoue = 0, // déjà relancée une fois après une coupure inexpliquée ?
    pz = ''; // qui a mis en pause (vide = l'appareil, sans qu'on le demande)
  function lance() {
    t0 = Date.now();
    rejoue = 0;
    pz = '';
    const p = au.play();
    if (p && p.catch)
      p.catch(e => {
        if (!box) return;
        box.classList.add('tap');
        box.querySelectorAll('[data-a="p"]').forEach(b => (b.textContent = '▶'));
        slog('🎵', `Musique refusée par l'appareil (${(e && e.name) || '?'}, état ${au.readyState}/${au.networkState})`);
      });
  }
  au.onerror = () => {
    if (!au.getAttribute('src')) return;
    if (box) box.querySelectorAll('[data-a="p"]').forEach(b => (b.textContent = '▶'));
    const c = au.error ? au.error.code : '?';
    toast('🎵 Cette musique ne se lit pas sur cet appareil');
    slog('🎵', `Musique illisible (erreur ${c}, ${NM[key] || key || '?'})`);
  };
  function stop() {
    if (mode == 'list') {
      try {
        S.mlast = { j: (L_()[li] || {}).jour, p: au.currentTime || 0 };
        save();
      } catch (_) {}
      mstop();
    }
    if (!document.getElementById('storyo')) DK = 1;
    goN++; // une musique Android encore en chargement ne démarrera pas
    goP = null;
    try {
      au.pause();
      au.removeAttribute('src');
      au.load();
    } catch (_) {}
    if (box) {
      box.remove();
      box = null;
    }
    const was = mode;
    mode = '';
    finCb = null;
    if (was == 'list') {
      try {
        plMark();
      } catch (_) {}
    }
  }
  const has = d => !!URLS[String(d)];
  function start(d) {
    if (mode == 'game' && key === String(d) && box) return true;
    if (mode == 'game') stop();
    if (S.music === false || !S.own.includes('playlist') || !has(d)) return false;
    if (mode == 'list') stop();
    mode = 'game';
    try {
      MUS.stop();
    } catch (_) {}
    const sg = songOf(d, SONGS[d] || { t: 'Musique', a: '' });
    ui(sg, 0, d);
    go(URLS[String(d)], DAYS[d] && DAYS[d].g == 'simon' ? 0.25 : 0.85, 1);
    return true;
  }
  function stopGame() {
    if (mode == 'game') stop();
  }
  function list(i, keep, fq) {
    if (!keep && ctx != 'all') {
      ctx = 'all';
      SEQ = [];
    }
    const L = CONTENU.playlist || [],
      x = L[i];
    if (!x || (x.jour && x.jour > unl())) return;
    if (!has(x.jour)) {
      toast("🎵 Cette chanson n'est pas encore sur cet appareil");
      return;
    }
    li = i;
    dansQ = !!fq;
    // une musique choisie à la main : on se place dessus dans l'ordre déjà tiré (l'ordre ne change pas)
    if (!fq) {
      seqMaj();
      if (!SEQ.includes(i)) SEQ.splice(pos + 1, 0, i);
      pos = SEQ.indexOf(i);
      S.mseq = SEQ.slice();
    }
    try {
      MUS.stop();
      MUS._bg = 0;
    } catch (_) {}
    mode = 'list';
    ui(songOf(x.jour, { t: x.titre, a: x.artiste }), 1, x.jour);
    go(URLS[String(x.jour)], S.mvol == null ? 0.85 : S.mvol / 100, 0);
    S.mplays = S.mplays || {};
    S.mplays[x.jour] = (S.mplays[x.jour] || 0) + 1;
    S.mlast = { j: x.jour, p: 0 };
    save();
    try {
      plMark();
    } catch (_) {}
    setTimeout(msync, 300);
    qPaint();
  }
  // L'ordre de lecture est tiré UNE fois (comme Spotify / Deezer) : SEQ = toute la liste dans l'ordre de lecture
  // (mélangée si l'aléatoire est mis), pos = où on en est. Suivant / Précédent avancent et reculent dedans,
  // donc deux en avant puis deux en arrière redonnent les mêmes musiques. Un nouvel ordre n'est tiré que si on
  // remet l'aléatoire (ou « Aléatoire » / « Tout lire »). La file « À suivre » (Q) passe avant, sans changer l'ordre.
  let SEQ = [],
    pos = 0,
    Q = [],
    dansQ = false,
    slp = 0,
    ctx = 'all';
  const mrep = () => (S.mrep == null ? 1 : S.mrep);
  const L_ = () => CONTENU.playlist || [];
  const okI = j => {
    const x = L_()[j];
    return x && has(x.jour) && x.jour <= unl() && (ctx != 'fav' || isFav(x.jour));
  };
  const avail = () => [...L_().keys()].filter(okI);
  const shuf = a => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  // un nouvel ordre, qui commence par la musique en cours (si elle en fait partie)
  function seqNeuve() {
    const A = avail(),
      reste = A.filter(j => j !== li);
    SEQ = S.shuf === false ? A.slice() : (A.includes(li) ? [li] : []).concat(shuf(reste));
    pos = SEQ.indexOf(li); // -1 si elle n'en fait pas partie : « Suivant » donne alors la 1re de l'ordre
    S.mseq = SEQ.slice();
    save();
  }
  // l'ordre gardé, mis à jour sans le mélanger : les nouvelles musiques (case ouverte) vont à la fin
  function seqMaj() {
    if (!SEQ.length && Array.isArray(S.mseq) && ctx == 'all') SEQ = S.mseq.filter(j => L_()[j]);
    const A = avail();
    if (!SEQ.length) return seqNeuve();
    if (S.shuf === false) {
      SEQ = A.slice();
    } else for (const j of A) if (!SEQ.includes(j)) SEQ.push(j);
    const p = SEQ.indexOf(li);
    if (p >= 0 && !dansQ) pos = p;
  }
  // la musique à l'écart d de la position (en sautant celles qui ne sont plus disponibles), ou -1
  function voisine(d, boucle) {
    seqMaj();
    const n = SEQ.length;
    let p = pos;
    for (let k = 0; k < n; k++) {
      p += d;
      if (p < 0 || p >= n) {
        if (!boucle) return -1;
        p = (p + n) % n;
      }
      if (okI(SEQ[p])) return p;
    }
    return -1;
  }
  function upcoming(n) {
    seqMaj();
    const out = [...Q],
      N = SEQ.length;
    for (let k = 1; k < N && out.length < n; k++) {
      const p = pos + k;
      if (p >= N && mrep() == 0) break;
      const j = SEQ[p % N];
      if (okI(j) && j !== li) out.push(j);
    }
    return out.slice(0, n);
  }
  function next(dir, auto) {
    if (!avail().length) return;
    if (auto && mrep() == 2) return list(li, 1, dansQ);
    if (auto && slp === 'end') {
      slp = 0;
      pz = 'jeu';
      au.pause();
      toast('🌙 Bonne nuit !');
      return;
    }
    if (dir < 0) {
      if (au.currentTime > 4) {
        au.currentTime = 0;
        return;
      }
      // depuis une musique de la file « À suivre » : on revient à celle de l'ordre
      if (dansQ && okI(SEQ[pos])) return list(SEQ[pos], 1);
      const p = voisine(-1, true);
      if (p < 0 || SEQ[p] === li) {
        au.currentTime = 0;
        return;
      }
      pos = p;
      return list(SEQ[p], 1);
    }
    if (Q.length) return list(Q.shift(), 1, 1);
    const p = voisine(1, !(auto && mrep() == 0));
    if (p < 0 || (p <= pos && auto && mrep() == 0)) {
      pz = 'jeu';
      au.pause();
      toast(S.shuf !== false ? '🎵 Tout a été écouté !' : '🎵 Fin de la playlist');
      return;
    }
    pos = p;
    return list(SEQ[p], 1);
  }
  function playCtx(c, first) {
    ctx = c || 'all';
    const A = avail();
    if (!A.length) {
      toast(ctx == 'fav' ? '🤍 Aucun favori pour l’instant' : '🎵 Aucune chanson disponible');
      return;
    }
    Q = [];
    if (first == null) {
      if (S.shuf === false) first = A[0];
      else first = A[Math.floor(Math.random() * A.length)];
    }
    li = first;
    seqNeuve();
    list(first, 1);
  }
  function qAdd(i) {
    if (!okI(i) && !has((L_()[i] || {}).jour)) return;
    Q.push(i);
    toast('➕ Ajouté à la file : ' + ((songOf(L_()[i].jour, { t: L_()[i].titre }) || {}).t || ''));
    qPaint();
  }
  function qPaint() {
    const q = box && box.querySelector('.ytq');
    if (!q || q.hidden) return;
    const U = upcoming(12);
    q.innerHTML = `<b>📃 À suivre${S.shuf !== false ? ' · 🔀' : ''}</b>${
      U.length
        ? U.map((j, n) => {
            const x = L_()[j],
              sg = songOf(x.jour, { t: x.titre, a: x.artiste || '' });
            return `<button class="ytqi" data-j="${j}"><span>${n < Q.length ? '➕' : n + 1}</span><b>${esc(sg.t)}</b><small>${esc(sg.a)}</small></button>`;
          }).join('')
        : '<small>Rien à suivre</small>'
    }`;
    q.querySelectorAll('.ytqi').forEach(
      e =>
        (e.onclick = ev => {
          ev.stopPropagation();
          const j = +e.dataset.j;
          if (Q.includes(j)) {
            Q = Q.filter(z => z !== j);
            list(j, 1, 1);
          } else {
            pos = Math.max(0, SEQ.indexOf(j));
            list(j, 1);
          }
        })
    );
  }
  const SLP = [0, 15, 30, 45, 60, 'end'];
  function slpNext() {
    const i = SLP.indexOf(slp === 0 ? 0 : slp === 'end' ? 'end' : slp._m);
    const nx = SLP[(i + 1) % SLP.length];
    if (nx === 0) {
      slp = 0;
      toast('🌙 Minuteur désactivé');
    } else if (nx === 'end') {
      slp = 'end';
      toast('🌙 Arrêt à la fin de ce titre');
    } else {
      slp = new Number(Date.now() + nx * 60000);
      slp._m = nx;
      toast(`🌙 Arrêt dans ${nx} min`);
    }
  }
  function slpTxt() {
    if (!slp) return '';
    if (slp === 'end') return ' fin';
    return ' ' + Math.max(1, Math.ceil((slp - Date.now()) / 60000)) + '′';
  }
  function isFav(j) {
    return !!(S.mfav || {})[String(j)];
  }
  function favTog(j) {
    S.mfav = S.mfav || {};
    j = String(j);
    if (S.mfav[j]) delete S.mfav[j];
    else S.mfav[j] = Date.now();
    save();
    toast(S.mfav[j] ? '❤️ Ajouté aux favoris' : '🤍 Retiré des favoris');
  }
  /* --- notification, écran verrouillé, casque --- */
  const CB64 = {};
  function cover64(k) {
    if (CB64[k] !== undefined) return Promise.resolve(CB64[k]);
    const u = COV[k];
    if (!u) {
      if (COV[k] === null) CB64[k] = '';
      return Promise.resolve('');
    }
    return new Promise(res => {
      const im = new Image();
      im.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = c.height = 256;
          const g = c.getContext('2d');
          const m = Math.min(im.width, im.height);
          g.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, 256, 256);
          CB64[k] = c.toDataURL('image/jpeg', 0.82).split(',')[1];
        } catch (_) {
          CB64[k] = '';
        }
        res(CB64[k]);
      };
      im.onerror = () => {
        CB64[k] = '';
        res('');
      };
      im.src = u;
    });
  }
  let lastSync = 0;
  function msync() {
    if (mode != 'list') return;
    lastSync = Date.now();
    const x = L_()[li];
    if (!x) return;
    const sg = songOf(x.jour, { t: x.titre, a: x.artiste || '' }),
      k = String(x.jour);
    try {
      if ('mediaSession' in navigator) {
        const art = COV[k] ? [{ src: COV[k], sizes: '512x512' }] : [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }];
        navigator.mediaSession.metadata = new MediaMetadata({ title: sg.t, artist: sg.a || '', album: 'Dossier n°24', artwork: art });
        navigator.mediaSession.playbackState = au.paused ? 'paused' : 'playing';
        if (au.duration && isFinite(au.duration))
          navigator.mediaSession.setPositionState({
            duration: au.duration,
            position: Math.min(au.currentTime, au.duration),
            playbackRate: 1
          });
      }
    } catch (_) {}
    try {
      if (window.AventAndroid && AventAndroid.mediaUpdate) {
        // l'ancienne appli Android (sans « AventFocus/0 ») vole le focus audio à la page quand on lui dit « ça joue » : la musique
        // se coupe aussitôt. Avec elle, on ne lui dit jamais « ça joue » (la musique s'arrête alors quand on quitte l'appli).
        const send = c =>
          AventAndroid.mediaUpdate(
            sg.t,
            sg.a || '',
            !au.paused && /AventFocus\/0/.test(navigator.userAgent),
            (au.currentTime || 0) * 1000,
            (isFinite(au.duration) ? au.duration : 0) * 1000,
            c
          );
        if (CB64[k] !== undefined) send(CB64[k]);
        else {
          send('');
          cover64(k).then(c => {
            if (c && mode == 'list' && String((L_()[li] || {}).jour) == k) send(c);
          });
        }
      }
    } catch (_) {}
  }
  function mstop() {
    try {
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = null;
        navigator.mediaSession.playbackState = 'none';
      }
    } catch (_) {}
    try {
      window.AventAndroid && AventAndroid.mediaStop && AventAndroid.mediaStop();
    } catch (_) {}
  }
  try {
    if ('mediaSession' in navigator) {
      const H = (a, f) => {
        try {
          navigator.mediaSession.setActionHandler(a, f);
        } catch (_) {}
      };
      H('play', () => window.__mediaCmd('play'));
      H('pause', () => window.__mediaCmd('pause'));
      H('nexttrack', () => window.__mediaCmd('next'));
      H('previoustrack', () => window.__mediaCmd('prev'));
      H('seekto', d => window.__mediaCmd('seek:' + Math.round((d.seekTime || 0) * 1000)));
      H('stop', () => window.__mediaCmd('pause'));
    }
  } catch (_) {}
  window.__mediaCmd = c => {
    c = String(c);
    if (c.startsWith('seek:')) {
      try {
        au.currentTime = +c.slice(5) / 1000;
        msync();
      } catch (_) {}
      return;
    }
    if (c == 'play') {
      if (mode) {
        const p = au.play();
        if (p && p.catch) p.catch(() => {});
      } else if (S.mlast) resume();
      return;
    }
    if (c == 'pause') {
      if (!mode) return;
      // le téléphone demande une pause juste après un lancement : c'est le lecteur du téléphone qui se bat avec la page, on ignore
      if (Date.now() - t0 < 3000) {
        slog('🎵', 'Pause du téléphone ignorée (juste après le lancement)');
        return;
      }
      pz = 'appareil';
      au.pause();
      return;
    }
    if (c == 'toggle') {
      if (au.paused) window.__mediaCmd('play');
      else window.__mediaCmd('pause');
      return;
    }
    if (c == 'next') {
      if (mode == 'list') next(1);
      return;
    }
    if (c == 'prev') {
      if (mode == 'list') next(-1);
      return;
    }
    if (c == 'stop') {
      if (mode == 'list') {
        stop();
        try {
          bgm();
        } catch (_) {}
      }
      return;
    }
  };
  function resume() {
    const m = S.mlast;
    if (!m) return;
    const L = L_();
    const i = L.findIndex(x => String(x.jour) == String(m.j));
    if (i < 0 || !okI(i)) return;
    list(i, 1);
    try {
      au.currentTime = m.p || 0;
    } catch (_) {}
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (mode == 'game') {
        stop();
        window.__ytmResume = key;
      } else if (mode == 'list') {
        msync();
        try {
          S.mlast = { j: (L_()[li] || {}).jour, p: au.currentTime || 0 };
          save();
        } catch (_) {}
      }
    } else if (window.__ytmResume) {
      const d = window.__ytmResume;
      window.__ytmResume = 0;
      if (view == 'day' && String(cur) == String(d)) start(d);
    }
  });
  addEventListener('pagehide', () => {
    if (mode == 'game') stop();
    else if (mode == 'list') {
      try {
        S.mlast = { j: (L_()[li] || {}).jour, p: au.currentTime || 0 };
        save();
      } catch (_) {}
    }
  });
  return {
    playCtx,
    qAdd,
    isFav,
    favTog,
    resume,
    upcoming,
    refreshUI() {
      if (box && mode == 'list') {
        const f = box.querySelector('.ytfv');
        if (f) f.textContent = isFav(key) ? '❤️' : '🤍';
      }
      qPaint();
    },
    boss(k) {
      k = String(k);
      if (S.music === false || !has(k)) return false;
      if (mode) stop();
      mode = 'game';
      key = k;
      try {
        MUS.stop();
      } catch (_) {}
      const sg = songOf(k, SONGS[k] || { t: 'Boss', a: '' });
      ui(sg, 0, k);
      go(URLS[k], 0.85, 1);
      return true;
    },
    // musique discrète, sans le lecteur à l'écran (jeu des guirlandes, qui a ses propres boutons) :
    // fin = appelée quand la chanson se termine (sinon elle tourne en boucle)
    discret(k, fin) {
      k = String(k);
      if (S.music === false || !has(k)) return false;
      if (mode) stop();
      mode = 'game';
      key = k;
      go(URLS[k], 0.8, !fin);
      finCb = fin || null;
      return true;
    },
    get paused() {
      return !mode || au.paused;
    },
    // où en est la chanson (secondes) et sa durée, et aller à un moment précis (jeu des guirlandes)
    pos() {
      return { t: mode ? au.currentTime || 0 : 0, d: mode && isFinite(au.duration) ? au.duration : 0 };
    },
    seek(t) {
      if (!mode) return;
      try {
        au.currentTime = Math.max(0, t);
      } catch (_) {}
    },
    duck(f) {
      DK = f;
      setV();
      if (G || !IOS) return;
      // iOS sans moteur audio : on ne peut pas baisser le son, alors on met en pause puis on reprend
      if (f < 1 && mode && !au.paused) {
        pz = 'video';
        au.pause();
        duckP = 1;
      } else if (f >= 1 && duckP) {
        duckP = 0;
        if (mode && au.getAttribute('src')) {
          const p = au.play();
          if (p && p.catch) p.catch(() => {});
        }
      }
    },
    hold() {
      // (musique Android encore en chargement : elle ne démarre pas maintenant, elle reprendra avec unhold)
      if (mode && goP) {
        goN++;
        pz = 'jeu';
        return 1;
      }
      if (mode && !au.paused) {
        pz = 'jeu';
        au.pause();
        return 1;
      }
      return 0;
    },
    unhold() {
      if (mode && goP) return go(...goP);
      if (mode) {
        const p = au.play();
        if (p && p.catch) p.catch(() => {});
      }
    },
    get gday() {
      return mode == 'game' ? key : null;
    },
    start,
    stop,
    stopGame,
    list,
    has,
    refresh,
    count: () => Object.keys(URLS).length,
    name,
    on: () => !!mode,
    get li() {
      return mode == 'list' ? li : -1;
    }
  };
})();
/* ---------- Fichier mystère : un seul fichier qui contient toutes les musiques ---------- */
function musMatch(name) {
  const n = nrm(name.replace(/\.[^.]+$/, ''));
  let best = null,
    bl = 0;
  for (const k in SONGS) {
    const t = nrm(SONGS[k].t.replace(/\(.*?\)/g, ''));
    if (t && (n.includes(t) || n.replace(/ /g, '').includes(t.replace(/ /g, ''))) && t.length > bl) {
      best = k;
      bl = t.length;
    }
  }
  return best;
}
async function mysBuild(items) {
  const head = JSON.stringify(items.map(x => ({ d: x.d, name: x.name, type: x.blob.type || 'audio/mpeg', size: x.blob.size }))),
    hb = new TextEncoder().encode(head);
  return new Blob([new TextEncoder().encode('AVENTMUS1' + String(hb.length).padStart(10, '0')), hb, ...items.map(x => x.blob)], {
    type: 'application/octet-stream'
  });
}
const b64 = bl =>
  new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(String(r.result).split(',')[1] || '');
    r.onerror = rej;
    r.readAsDataURL(bl);
  });
async function mysOut(blob, n, miss) {
  const name = 'fichier-mystere.avent',
    mo = (blob.size / 1048576).toFixed(0);
  if (window.AventAndroid && AventAndroid.fileBegin) {
    popup(`<h2>📦 Création…</h2><p id="mysq">0 %</p>`);
    if (!AventAndroid.fileBegin(name)) {
      popup('<h2>Oups</h2><p>Impossible de créer le fichier.</p><button onclick="admin()">OK</button>');
      return;
    }
    const CH = 786432;
    for (let o = 0; o < blob.size; o += CH) {
      if (!AventAndroid.fileChunk(await b64(blob.slice(o, o + CH)))) {
        popup('<h2>Oups</h2><p>Pas assez de place sur le téléphone ?</p><button onclick="admin()">OK</button>');
        return;
      }
      const q = $('#mysq');
      if (q) q.textContent = Math.round(Math.min(100, ((o + CH) / blob.size) * 100)) + ' %';
    }
    const r = AventAndroid.fileEnd();
    if (r.startsWith('err')) {
      popup(`<h2>Oups</h2><p>${esc(r)}</p><button onclick="admin()">OK</button>`);
      return;
    }
    popup(
      `<h2>📦 Fichier mystère prêt</h2><p>${n} chanson${n > 1 ? 's' : ''} dedans (${mo} Mo).${miss}</p><p>${r == 'ok' ? 'Il est enregistré dans <b>Téléchargements</b> sous le nom <b>fichier-mystere.avent</b>.' : 'Enregistré ici : <small>' + esc(r.slice(5)) + '</small>'}</p>${r == 'ok' ? '<button onclick="AventAndroid.fileShare()">📤 L\'envoyer maintenant</button>' : ''}<button class="alt" onclick="admin()">← Retour</button>`
    );
    return;
  }
  const file = new File([blob], name, { type: 'application/octet-stream' });
  popup(`<h2>📦 Fichier mystère prêt</h2><p>${n} chanson${n > 1 ? 's' : ''} dedans (${mo} Mo).${miss}</p><p>Envoie-le-lui (AirDrop, Messages, WhatsApp en « document », Drive…). Elle l'ouvrira dans l'appli avec le bouton 🎁 de ses Trésors.</p>
  ${navigator.canShare && navigator.canShare({ files: [file] }) ? '<button id="mysh">📤 Partager</button>' : ''}<button id="mydl" class="alt">💾 Enregistrer</button><button class="alt" onclick="admin()">← Retour</button>`);
  const sh = $('#mysh');
  if (sh) sh.onclick = () => navigator.share({ files: [file], title: 'Fichier mystère' }).catch(() => {});
  $('#mydl').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 4000);
  };
}
async function mysFromDevice() {
  let o = {};
  try {
    o = await MDB.all();
  } catch (_) {}
  const items = Object.keys(o)
    .filter(k => o[k] && o[k].blob)
    .sort((a, b) => a - b)
    .map(k => ({ d: k, name: o[k].name || 'jour' + k, blob: o[k].blob }));
  if (!items.length) {
    toast('Aucune musique sur cet appareil');
    return;
  }
  toast('📦 Création du fichier mystère…');
  await mysOut(await mysBuild(items), items.length, '');
}
async function mysMake(input) {
  const files = [...input.files];
  input.value = '';
  if (!files.length) return;
  const items = [],
    miss = [];
  for (const f of files) {
    const d = musMatch(f.name);
    if (d && !items.some(x => x.d == d)) items.push({ d, name: f.name, blob: f });
    else miss.push(f.name);
  }
  if (!items.length) {
    appAlert('Aucun fichier reconnu.');
    return;
  }
  toast('📦 Création du fichier mystère…');
  await mysOut(
    await mysBuild(items),
    items.length,
    miss.length ? `<br><small class="muted">Pas reconnus : ${miss.map(esc).join(', ')}</small>` : ''
  );
}
// 🏠 le jeu du toit est dans js/toit.js (avec js/toit-figurines-3d.js) : chargé seulement quand on monte sur le toit
function mysLancer(cb, fic) {
  chargerDemande()
    .then(() => mysLancerJeu(cb, fic))
    .catch(() => toast('Le toit ne se charge pas : vérifie ta connexion et réessaie 🙏'));
}

// le fichier choisi : d'abord le lancer dans la cheminée, puis on l'ouvre
// on monte directement sur le toit, les mains vides : Célestine prend le fichier dans la boîte aux lettres (voir mysLancer)
function mysToit() {
  mysLancer(g => mysLire(g));
}
async function mysLire(f) {
  try {
    const magic = new TextDecoder().decode(await f.slice(0, 19).arrayBuffer());
    if (!magic.startsWith('AVENTMUS1')) throw 0;
    const hl = +magic.slice(9),
      head = JSON.parse(new TextDecoder().decode(await f.slice(19, 19 + hl).arrayBuffer()));
    let off = 19 + hl,
      n = 0;
    popup(`<h2>🎁 Ouverture…</h2><p id="mysp">0 %</p>`);
    for (const it of head) {
      const b = f.slice(off, off + it.size, it.type);
      off += it.size;
      await MDB.put(it.d, { blob: new Blob([await b.arrayBuffer()], { type: it.type }), name: it.name, at: Date.now() });
      n++;
      const p = $('#mysp');
      if (p) p.textContent = Math.round((n / head.length) * 100) + ' %';
    }
    await YTM.refresh();
    try {
      confetti();
      ding();
    } catch (_) {}
    // il ne sera plus jamais redemandé sur cet appareil (mysGate, js/menu-demarrer.js)
    try {
      localStorage.setItem('avent_mysok', '1');
    } catch (_) {}
    slog('🎁', `Ouvre le fichier mystère (${n} chansons${MDB.natif ? ', gardées par l’appli Android' : ''})`);
    try {
      dispatchEvent(new Event('mysdone'));
    } catch (_) {}
    popup(
      `<div style="font-size:3rem">🎁</div><h2>C'est ouvert !</h2><p>Le fichier mystère est bien rangé dans ton calendrier.</p><p class="muted">Ce qu'il cache se dévoilera plus tard… 😉</p><button onclick="closePop();render()">J'ai hâte ❤️</button>`
    );
  } catch (e) {
    popup(
      `<h2>Oups</h2><p>Ce n'est pas le bon fichier, ou il est abîmé. Demande à Valentin de te le renvoyer.</p><button onclick="closePop()">OK</button>`
    );
  }
}
addEventListener('change', e => {
  const t = e.target;
  if (!t.classList) return;
  if (t.classList.contains('mysmk')) mysMake(t);
});
function mysBtn() {
  return `<label class="btn mysb" onclick="mysToit()">🎁 Ouvrir le fichier mystère de Valentin</label>`;
}
/* ---------- Mode admin : importer les MP3 ---------- */
const nrm = t =>
  String(t || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const MUSFOR = {
  b4: '👹 Combat mini-boss · Noémie (jour 4) · les ongles',
  b8: '👹 Combat mini-boss · Emma (jour 8) · le test de vue',
  b11: '👹 Combat mini-boss · Edgar (jour 10) · tacos express',
  b15: '👹 Combat mini-boss · Nora (jour 15) · les fiches de révision',
  b19: '👹 Combat mini-boss · Sandrine (jour 19) · le comptoir',
  b22: '👹 Combat mini-boss · Valentin (jour 22) · le métro Bellecour',
  b24: '😈 Combat final · partie 1 contre Valentin · le combat',
  b27: '😈 Combat final · partie 2 · le duel de rock',
  b28: '😈 Combat final · partie 3 · Pizza Mario',
  b29: '😈 Combat final · partie 4 · le cadenas',
  b30: '😈 Combat final · dialogues (intro et scènes entre les parties)',
  b31: '💖 Combat final · scène de fin (la gravure, « Je t’aime »)',
  b25: '🎬 Générique de fin',
  b26: '📖 Album photo (quand il est ouvert)',
  b32: '✨ Jeu bonus · Les guirlandes de Noël'
};
const musFor = d => MUSFOR[d] || (DAYS[+d] ? `📅 Jour ${d} du calendrier · ${DAYS[+d].t}` : '');
function musAdmin() {
  const rows = Object.keys(SONGS)
    .sort((a, b) => /^b/.test(a) - /^b/.test(b) || parseInt(a.replace('b', '')) - parseInt(b.replace('b', '')))
    .map(d => {
      const sg = songOf(d, SONGS[d]);
      return `<div class="mrow"><span class="mday">${/^b/.test(d) ? '👹' : d}</span><span class="mtt"><b>${esc(sg.t)}</b><em class="mfor">${esc(musFor(d))}</em>${sg.a ? `<small>${esc(sg.a)}</small>` : ''}</span>${YTM.has(d) ? '<span title="Fichier présent">✅</span>' : '<span class="muted">—</span>'}<label class="btn sm mbt">📂<input type="file" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg" class="fpick mpick" data-d="${d}"></label>${YTM.has(d) ? `<button class="sm alt mbt" onclick="musDel('${d}')">🗑</button>` : ''}</div>`;
    })
    .join('');
  popup(`<h2>🎵 Musiques des mini-jeux</h2><p class="muted" style="margin:0 0 8px">${YTM.count()}/${Object.keys(SONGS).length} fichiers sur cet appareil (👹 = combat final, générique de fin et album photo). Les fichiers restent uniquement sur cet appareil : importe-les directement sur sa tablette.</p>
 <p><button onclick="mysFromDevice()">📦 Créer le fichier mystère avec les ${YTM.count()} musiques de cet appareil</button></p>
 <p><label class="btn">📦 Fichier mystère à partir d'autres fichiers<input type="file" multiple accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg" class="fpick mysmk"></label></p><p>${mysBtn()}</p>
 <p><label class="btn">📂 Importer plusieurs fichiers d'un coup<input type="file" multiple accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg" class="fpick mpick" data-d="multi"></label></p><p class="muted" style="font-size:.8rem;margin:0 0 8px">Chaque fichier est rangé tout seul si son nom contient le titre de la chanson (ex. « Last Nite.mp3 »).</p><div class="mlist">${rows}</div><button class="alt" onclick="admin()">← Retour</button>`);
}
async function musImport(input) {
  const files = [...input.files];
  input.value = '';
  if (!files.length) return;
  let ok = 0,
    miss = [];
  toast('🎵 Import en cours…');
  for (const f of files) {
    let d = input.dataset.d;
    if (d == 'multi') d = musMatch(f.name);
    if (!d) {
      miss.push(f.name);
      continue;
    }
    try {
      await MDB.put(d, { blob: f, name: f.name, at: Date.now() });
      ok++;
    } catch (e) {
      miss.push(f.name + ' (trop gros ?)');
    }
  }
  await YTM.refresh();
  toast(`🎵 ${ok} fichier${ok > 1 ? 's' : ''} importé${ok > 1 ? 's' : ''}`);
  musAdmin();
  if (miss.length) setTimeout(() => appAlert('Pas reconnus (utilise le bouton 📂 de la bonne ligne) :\n' + miss.join('\n')), 300);
}
async function musDel(d) {
  try {
    await MDB.del(d);
  } catch (_) {}
  await YTM.refresh();
  musAdmin();
}
addEventListener('change', e => {
  if (e.target.classList && e.target.classList.contains('mpick')) musImport(e.target);
});
function plMark() {
  try {
    if (document.getElementById('plbox') && !document.activeElement?.classList?.contains('plq')) plRefresh();
  } catch (_) {}
  document.querySelectorAll('.plr').forEach((r, i) => {
    const on = YTM.li == i;
    r.classList.toggle('play', on);
    const b = r.querySelector('.plp');
    if (b) b.textContent = on ? '⏸' : '▶';
  });
}
function plTap(i) {
  if (YTM.li == i) {
    YTM.stop();
    try {
      bgm();
    } catch (_) {}
  } else YTM.list(i);
}
