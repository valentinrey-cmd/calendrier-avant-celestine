/* ➡️ Jour 9 : Flèches en fuite, en 3 niveaux (❄️ le dégel, 🌀 les portails, 🪞 les miroirs) */
GAMES.arrows = function (p, el, win, fail) {
  const id = RUN,
    NIV = p.niv,
    DV = [
      [-1, 0],
      [0, 1],
      [1, 0],
      [0, -1]
    ],
    COL = ['#ffc933', '#ff5c8a', '#1fd1c1', '#ff8c3a', '#a97cff', '#3fd77d', '#4f8dff', '#f06ce0', '#b5e43f'],
    PCOL = ['#c77dff', '#00e5ff', '#ffb703'], // couleurs des paires de portails
    M1 = { 0: 1, 1: 0, 2: 3, 3: 2 }, // miroir « / »
    M2 = { 0: 3, 3: 0, 1: 2, 2: 1 }; // miroir « \ »
  el.style.position = 'relative';
  let niv = 0,
    err = 0,
    combo = 0,
    tCombo = 0;
  // un seul chrono, remis au temps du niveau au début de chaque niveau
  const TM = timer(NIV[0].time, () => fail(`le temps est écoulé ⏱️ (niveau ${niv + 1} sur ${NIV.length})`), id);
  const snd = k => {
    try {
      SFX(k);
    } catch (_) {}
  };

  // ---------- un niveau ----------
  function manche(q, fin) {
    const n = q.n,
      inb = (r, c) => r >= 0 && r < n && c >= 0 && c < n,
      nb = i => {
        const r = Math.floor(i / n),
          c = i % n;
        return DV.filter(([a, b]) => inb(r + a, c + b)).map(([a, b]) => (r + a) * n + c + b);
      };
    // cases spéciales : portails (t 'p', j = la case jumelle) et miroirs (t 'm', m = '/' ou '\')
    let SP = {};
    const poseSpeciales = () => {
      SP = {};
      const libres = shuffle([...Array(n * n).keys()]),
        prend = () => libres.find(i => !SP[i] && nb(i).every(j => !SP[j]));
      for (let k = 0; k < (q.portails || 0); k++) {
        const a = prend();
        if (a == null) break;
        SP[a] = { t: 'p', c: PCOL[k % PCOL.length] };
        const b = libres.find(i => !SP[i] && nb(i).every(j => !SP[j]) && Math.abs(Math.floor(i / n) - Math.floor(a / n)) + Math.abs((i % n) - (a % n)) > 3);
        if (b == null) {
          delete SP[a];
          break;
        }
        SP[b] = { t: 'p', c: PCOL[k % PCOL.length], j: a };
        SP[a].j = b;
      }
      for (let k = 0; k < (q.miroirs || 0); k++) {
        const a = prend();
        if (a == null) break;
        SP[a] = { t: 'm', m: Math.random() < 0.5 ? '/' : '\\' };
      }
    };
    // le trajet d'une flèche depuis sa tête : cases à traverser (avec leur distance), points du dessin, boucle sans fin
    const trace = (h, d) => {
      let r = Math.floor(h / n),
        c = h % n,
        dd = d,
        s = 0,
        dist = 0;
      const cells = [],
        pts = [];
      for (;;) {
        r += DV[dd][0];
        c += DV[dd][1];
        if (!inb(r, c)) break;
        if (++s > 4 * n * n) return { boucle: 1, cells, pts };
        dist++;
        const i = r * n + c,
          sp = SP[i];
        if (!sp) {
          cells.push([i, dist]);
          pts.push([c + 0.5, r + 0.5, dd]);
        } else if (sp.t == 'm') {
          pts.push([c + 0.5, r + 0.5, dd]);
          dd = sp.m == '/' ? M1[dd] : M2[dd];
        } else {
          pts.push([c + 0.5, r + 0.5, dd]);
          r = Math.floor(sp.j / n);
          c = sp.j % n;
          pts.push([c + 0.5, r + 0.5, dd, 1]); // saut d'un portail à l'autre
        }
      }
      return { cells, pts, fin: [c + 0.5 - DV[dd][1] * 0.5, r + 0.5 - DV[dd][0] * 0.5, dd] };
    };
    const libre = (o, A, k) => {
      const a = A[k];
      if (a.gone) return false;
      if (a.cle >= 0 && !A[a.cle].gone) return false;
      if (a.gel > 0) return false;
      const t = trace(a.cells[0], a.d);
      return !t.boucle && t.cells.every(([x]) => o[x] == -1 || o[x] == k);
    };
    const FL = a => {
      a.d = (a.d + 1) % 4;
      a.rt++;
    };
    function gen() {
      poseSpeciales();
      const own = Array(n * n).fill(-1),
        AR = [];
      Object.keys(SP).forEach(i => (own[i] = -2));
      const pose = (h, d) => {
        const ry = new Set(trace(h, d).cells.map(([x]) => x)),
          L = q.min + Math.floor(Math.random() * (q.max - q.min + 1)),
          body = [h];
        let cu = h;
        for (let k = 1; k < L; k++) {
          const op = nb(cu).filter(x => own[x] == -1 && !body.includes(x) && !ry.has(x));
          if (!op.length) break;
          const nx = op[Math.floor(Math.random() * op.length)];
          body.push(nx);
          cu = nx;
        }
        AR.push({ d, d0: d, cells: body, c: COL[AR.length % COL.length], gone: false, rot: 0, rt: d, cle: -1 });
        body.forEach(x => (own[x] = AR.length - 1));
      };
      // d'abord des flèches qui visent les portails et les miroirs : elles sont obligées de passer par eux
      Object.keys(SP).forEach(i0 => {
        const i = +i0;
        let mis = 0;
        shuffle([0, 1, 2, 3]).forEach(d => {
          if (mis >= (q.vise || 2)) return;
          const r = Math.floor(i / n) - DV[d][0],
            c = (i % n) - DV[d][1];
          if (!inb(r, c)) return;
          const h = r * n + c;
          if (own[h] != -1) return;
          const tr = trace(h, d);
          if (tr.boucle || !tr.cells.every(([x]) => own[x] == -1 && x != h) || tr.cells.length < 2) return;
          pose(h, d);
          mis++;
        });
      });
      for (let t = 0; t < 20000; t++) {
        const em = [];
        own.forEach((v, i) => {
          if (v == -1) em.push(i);
        });
        if (!em.length) break;
        const h = em[Math.floor(Math.random() * em.length)];
        const ds = shuffle([0, 1, 2, 3]).filter(d => {
          const tr = trace(h, d);
          return !tr.boucle && tr.cells.every(([x]) => own[x] == -1 && x != h);
        });
        if (!ds.length) continue;
        const d = ds[0],
          ry = new Set(trace(h, d).cells.map(([x]) => x)),
          L = q.min + Math.floor(Math.random() * (q.max - q.min + 1)),
          body = [h];
        const fl = Math.random() < q.rot;
        let cu = h;
        if (!fl)
          for (let k = 1; k < L; k++) {
            const op = nb(cu).filter(x => own[x] == -1 && !body.includes(x) && !ry.has(x));
            if (!op.length) break;
            const nx = op[Math.floor(Math.random() * op.length)];
            body.push(nx);
            cu = nx;
          }
        if (body.length < 2 && !fl && t < 16000) continue;
        AR.push({ d, d0: d, cells: body, c: COL[AR.length % COL.length], gone: false, rot: fl ? 1 : 0, rt: d, cle: -1 });
        body.forEach(x => (own[x] = AR.length - 1));
      }
      // pièges : bombes, cadenas + clés, glace
      const early = [...AR.keys()]
        .reverse()
        .slice(1, Math.max(4, Math.floor(AR.length * 0.45)))
        .filter(k => !AR[k].rot);
      shuffle(early)
        .slice(0, q.bombs || 0)
        .forEach(k => (AR[k].bomb = 1));
      const simples = shuffle([...AR.keys()].filter(k => !AR[k].rot && !AR[k].bomb));
      for (let k = 0; k < (q.cadenas || 0) && simples.length >= 2; k++) {
        const fermee = simples.pop(),
          cle = simples.pop();
        AR[fermee].cle = cle;
        AR[cle].ouvre = fermee;
      }
      // glace : chaque flèche gelée a son propre niveau de gel, qui fond d'un cran à chaque flèche qui part
      const [g1, g2] = q.gel || [1, 3];
      shuffle([...AR.keys()].filter(k => !AR[k].rot && !AR[k].bomb))
        .slice(0, q.glace || 0)
        .forEach(k => (AR[k].gel = g1 + Math.floor(Math.random() * (g2 - g1 + 1))));
      return { own, AR };
    }
    // vérifie qu'une partie est faisable (recherche au hasard) et règle le compte à rebours des bombes
    const joue = (B, cdOk) => {
      const o = [...B.own],
        A = B.AR.map(a => ({ ...a, cells: [...a.cells] })),
        bt = {},
        ordre = [];
      let mv = 0;
      while (A.some(a => !a.gone)) {
        const fr = A.map((a, k) => k).filter(k => libre(o, A, k));
        if (!fr.length) return null;
        const bf = fr.filter(k => A[k].bomb).sort((x, y) => (A[x].cd || 0) - (A[y].cd || 0)),
          k = bf.length && Math.random() < 0.7 ? bf[0] : fr[Math.floor(Math.random() * fr.length)];
        A[k].gone = true;
        A[k].cells.forEach(x => (o[x] = -1));
        mv++;
        ordre.push(k);
        if (A[k].bomb) bt[k] = mv;
        A.forEach(a => {
          if (a.gone) return;
          if (a.rot) FL(a);
          if (a.gel > 0) a.gel--;
          if (cdOk && a.bomb) a.cd--;
        });
        if (cdOk && A.some(a => a.bomb && !a.gone && a.cd <= 0)) return null;
      }
      return { bt, ordre };
    };
    let B = null,
      bt = null;
    for (let g2 = 0; g2 < 60 && !bt; g2++) {
      B = gen();
      for (let tr = 0; tr < 200 && !bt; tr++) {
        const j = joue(B, false);
        if (j) bt = j.bt;
      }
    }
    if (!bt) {
      // filet de sécurité : sans les pièges, l'ordre inverse de création marche toujours
      B.AR.forEach(a => {
        a.rot = 0;
        a.bomb = 0;
        a.cle = -1;
        a.ouvre = undefined;
        a.gel = 0;
      });
      bt = {};
    }
    const own = B.own,
      AR = B.AR;
    AR.forEach((a, k) => {
      if (a.bomb) a.cd = bt[k] + p.slack;
    });
    // l'œuf (dernier niveau) : sous la flèche du milieu qui part en dernier
    let EGA = -1;
    if (q.oeuf) {
      const ls = new Set();
      for (let tr = 0; tr < 300; tr++) {
        const j = joue(B, true);
        if (j) {
          const lk = j.ordre[j.ordre.length - 1];
          if (!AR[lk].bomb && AR[lk].cells.length > 1) ls.add(lk);
        }
      }
      const mid = (n - 1) / 2,
        dist = k => Math.min(...AR[k].cells.map(c => Math.hypot(Math.floor(c / n) - mid, (c % n) - mid)));
      const cd = [...ls].sort((a, b) => dist(a) - dist(b));
      EGA = cd.length ? cd[0] : -1;
    }
    // couleurs : deux flèches voisines n'ont jamais la même couleur, et les couleurs sont réparties au mieux
    {
      const nb = COL.map(() => 0);
      AR.forEach((a, k) => {
        const pris = new Set();
        a.cells.forEach(i =>
          [
            [-1, 0],
            [1, 0],
            [0, -1],
            [0, 1]
          ].forEach(([dr, dc]) => {
            const r2 = Math.floor(i / n) + dr,
              c2 = (i % n) + dc;
            if (r2 >= 0 && r2 < n && c2 >= 0 && c2 < n && own[r2 * n + c2] >= 0 && own[r2 * n + c2] < k) pris.add(AR[own[r2 * n + c2]].c);
          })
        );
        if (a.cle >= 0) AR.forEach((b, j) => j < k && b.cle >= 0 && pris.add(b.c));
        const ok = COL.map((c, j) => j).filter(j => !pris.has(COL[j]));
        const j = (ok.length ? ok : COL.map((c, j2) => j2)).sort((x, y) => nb[x] - nb[y] || Math.random() - 0.5)[0];
        nb[j]++;
        a.c = COL[j];
      });
    }
    let busy = 0;
    const total = AR.length;
    G = { n, left: () => AR.filter(a => !a.gone).length };
    const ctr = i => [(i % n) + 0.5, Math.floor(i / n) + 0.5],
      QUEUE = 0.3;
    // le chemin complet d'une flèche (queue → tête → trajet → sortie), avec les distances, pour le dessin et le départ
    const route = a => {
      const t = trace(a.cells[0], a.d),
        L = a.cells.length - 1,
        [hx, hy] = ctr(a.cells[0]),
        R = [[hx, hy, a.d, 0, 0]];
      let s = 0,
        px = hx,
        py = hy;
      t.pts.forEach(([x2, y2, dd, saut]) => {
        if (!saut) s += Math.hypot(x2 - px, y2 - py);
        R.push([x2, y2, dd, s, saut]);
        px = x2;
        py = y2;
      });
      const [fx, fy, fd] = t.fin,
        ext = L + 2.5,
        ex = fx + DV[fd][1] * ext,
        ey = fy + DV[fd][0] * ext;
      s += Math.hypot(ex - px, ey - py);
      R.push([ex, ey, fd, s, 0]);
      const Q = QUEUE * !a.rot,
        [tx, ty] = ctr(a.cells[L]),
        [vx, vy] = L ? ctr(a.cells[L - 1]) : [tx + DV[a.d][1], ty + DV[a.d][0]];
      // un morceau de tracé par portail traversé : le pointillé repart de zéro à chaque morceau, donc chacun a son propre
      // décalage (o = distance depuis la queue), sinon un bout de flèche apparaîtrait à la sortie du portail
      const segs = [];
      let d = `M${tx - (vx - tx) * Q} ${ty - (vy - ty) * Q} L` + [...a.cells].reverse().map(ctr).map(v => v.join(' ')).join(' L'),
        o = 0;
      R.slice(1).forEach(([x2, y2, , s2, saut]) => {
        if (saut) {
          segs.push({ d, o });
          d = `M${x2} ${y2}`;
          o = Q + L + s2;
        } else d += ` L${x2} ${y2}`;
      });
      segs.push({ d, o });
      return { R, segs, da: `${Math.max(0.001, L + Q)} ${s + L + 6}`, tot: s };
    };
    // images clés de la tête le long du chemin, jusqu'à la distance smax (aller simple, ou aller-retour quand elle est bloquée)
    const cleTete = (a, smax, aller) => {
      const { R } = route(a),
        K = [];
      let an = 0;
      const vers = dd => {
        // angle de la tête, toujours par le plus court chemin
        let v = (dd - a.d) * 90 - an;
        while (v > 180) v -= 360;
        while (v < -180) v += 360;
        an += v;
        return an;
      };
      K.push([R[0][0], R[0][1], vers(a.d), 0]);
      for (let i = 1; i < R.length; i++) {
        const [x2, y2, dd, s, saut] = R[i];
        if (saut) {
          K.push([x2, y2, an, s]); // saut instantané d'un portail à l'autre
          continue;
        }
        if (s > smax) {
          const [x1, y1, , s1] = R[i - 1],
            f = (smax - s1) / Math.max(1e-6, s - s1);
          K.push([x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, vers(dd), smax]);
          break;
        }
        K.push([x2, y2, vers(dd), s]);
        if (R[i + 1] && !R[i + 1][4] && R[i + 1][2] != dd) K.push([x2, y2, vers(R[i + 1][2]), s]); // un miroir : elle tourne sur place
      }
      const fin = K[K.length - 1][3] || 1,
        kf = K.map(([x2, y2, ag, s]) => ({ transform: `translate(${x2}px,${y2}px) rotate(${ag}deg)`, offset: aller ? s / fin : (s / fin) * 0.5 }));
      if (!aller) [...kf].reverse().forEach(k2 => kf.push({ ...k2, offset: 1 - k2.offset }));
      return kf;
    };
    const blk = k => {
      const a = AR[k],
        t = trace(a.cells[0], a.d);
      if (t.boucle) return 1;
      for (const [x, d] of t.cells) if (own[x] >= 0 && own[x] != k) return d;
      return 0;
    };
    const glaceOp = g => Math.min(1, 0.55 + g * 0.09);
    // la flèche gelée est prise dans un tube de glace qui suit son corps : bord blanc brillant, givre sur le pourtour intérieur,
    // glace translucide (on voit la couleur de la flèche dessous), éclats de givre, étoiles qui scintillent
    const glace = (a, k) => {
      const pts = [...a.cells].reverse().map(ctr),
        d = 'M' + pts.map(v => v.join(' ')).join(' L') + (pts.length < 2 ? ' l.001 0' : ''),
        et = [a.cells[a.cells.length - 1], a.cells[Math.floor(a.cells.length / 2)]]
          .filter((x, i2, t) => t.indexOf(x) == i2)
          .map((x, i2) => {
            const [ex, ey] = ctr(x);
            return `<path class="agx" style="animation-delay:${-(k * 0.7 + i2 * 1.3)}s" transform="translate(${ex + 0.2} ${ey - 0.2})" d="M0 -.15Q0 0 .15 0Q0 0 0 .15Q0 0 -.15 0Q0 0 0 -.15Z"/>`;
          })
          .join('');
      const anneau = (id, w1, w2) =>
        `<mask id="${id}" maskUnits="userSpaceOnUse" x="-1" y="-1" width="${n + 2}" height="${n + 2}"><path d="${d}" fill="none" stroke="#fff" stroke-width="${w1}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#000" stroke-width="${w2}" stroke-linecap="round" stroke-linejoin="round"/></mask>`;
      return `${anneau('agm' + k, 0.88, 0.72)}${anneau('agn' + k, 0.74, 0.56)}<path class="agh" d="${d}"/><path class="agi" d="${d}"/><path class="agp" d="${d}"/><path class="agb" d="${d}" mask="url(#agm${k})"/><path class="ags" d="${d}" mask="url(#agn${k})"/>${et}`;
    };
    const tete = a =>
      `${a.rot ? '<circle class="rdisc" r=".44"/><path class="rarc" d="M.3 -.33 A.45 .45 0 0 1 .44 .1"/><path class="rarh" d="M.44 .22 L.33 .04 L.55 .05Z"/>' : ''}<path class="hd" d="${a.rot ? 'M0 -.28 L.22 .08 L-.22 .08Z' : 'M0 -.38 L.29 .03 L-.29 .03Z'}" transform="rotate(${a.d * 90})"/>`;
    const corps = P => P.segs.map(g => `<path class="ab" d="${g.d}" stroke-dasharray="${P.da}" stroke-dashoffset="${g.o}" data-o="${g.o}"/>`).join('');
    const svg = AR.map((a, k) => {
      const P = route(a),
        [hx, hy] = ctr(a.cells[0]),
        m = a.cells[Math.floor(a.cells.length / 2)],
        [mx, my] = ctr(m),
        badge = a.bomb
          ? `<g class="abomb" transform="translate(${mx} ${my})"><circle r=".32"/><text y=".03">${a.cd}</text></g>`
          : a.cle >= 0
            ? `<g class="alock" transform="translate(${mx} ${my})"><circle r=".32" style="fill:${a.c}"/><text y=".03">🔒</text></g>`
            : a.ouvre != null
              ? `<g class="akey" transform="translate(${mx} ${my})"><circle r=".32" style="fill:${AR[a.ouvre].c}"/><text y=".03">🔑</text></g>`
              : '';
      return `<g class="ag ${a.rot ? 'rotr' : ''} ${a.gel ? 'gel' : ''} ${a.cle >= 0 ? 'lockd' : ''}" data-a="${k}" style="--c:${a.c}">${corps(P)}<g class="ah" transform="translate(${hx} ${hy})">${tete(a)}</g>${badge}${a.gel ? `<g class="agel" style="opacity:${glaceOp(a.gel)}">${glace(a, k)}<g class="agn" transform="translate(${ctr(a.cells[a.cells.length - 1]).map(v => v + (a.cells.length > 1 ? 0 : -0.24)).join(' ')}) scale(${a.cells.length > 1 ? 1 : 0.75})"><circle r=".3"/><text y=".03">${a.gel}</text></g></g>` : ''}</g>`;
    }).join('');
    const spec = Object.entries(SP)
      .map(([i, s]) => {
        const [x2, y2] = ctr(+i);
        return s.t == 'p'
          ? `<g class="aport" transform="translate(${x2} ${y2})" style="--p:${s.c}"><circle class="apf" r=".42"/><circle class="aps" r=".32"/><circle class="api" r=".2"/><circle class="apc" r=".09"/></g>`
          : `<g class="amir" transform="translate(${x2} ${y2})"><rect x="-.42" y="-.42" width=".84" height=".84" rx=".12"/><line x1="${s.m == '/' ? -0.36 : -0.36}" y1="${s.m == '/' ? 0.36 : -0.36}" x2="${s.m == '/' ? 0.36 : 0.36}" y2="${s.m == '/' ? -0.36 : 0.36}"/></g>`;
      })
      .join('');
    const leg = [
      q.glace && `<span><i class="lg">❄️</i>flèche gelée : elle fond d’un cran à chaque flèche qui part, et ne peut partir qu’une fois dégelée</span>`,
      q.portails && `<span><i class="lp"></i>portail : la flèche ressort par le portail de la même couleur et continue tout droit</span>`,
      q.miroirs && `<span><i class="lm">⟋</i>miroir : la flèche tourne d’un quart de tour en passant dessus</span>`,
      q.cadenas && `<span><i class="lk">🔒</i>cadenas : la flèche part seulement après la flèche 🔑 de sa couleur</span>`,
      q.rot && `<span><i class="lr">↻</i>flèche dans un rond : tourne d’un quart de tour à chaque flèche qui part</span>`,
      q.bombs && `<span><i class="lb">5</i>💣 bombe : à faire partir avant la fin du compte à rebours</span>`
    ]
      .filter(Boolean)
      .join('');
    el.innerHTML = `<p class="center" id="arl"></p><div class="ashk" id="ashk"><div class="arw2 arsp" id="arw"><svg viewBox="-.1 -.1 ${n + 0.2} ${n + 0.2}" id="asv"><defs><pattern id="agelP" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M.08 .18 L.3 .4 L.26 .68 M.3 .4 L.58 .33 L.78 .52 L.92 .47 M.58 .33 L.55 .08 M.26 .68 L.5 .86 M.78 .52 L.72 .8" fill="none" stroke="#fff" stroke-width=".02" stroke-linecap="round" opacity=".7"/><path d="M.3 .4 L.58 .33 L.55 .6Z M.78 .52 L.72 .8 L.95 .75Z" fill="#fff" opacity=".18"/><circle cx=".15" cy=".8" r=".018" fill="#fff"/><circle cx=".66" cy=".16" r=".014" fill="#fff"/><circle cx=".88" cy=".9" r=".02" fill="#fff" opacity=".8"/><circle cx=".42" cy=".55" r=".012" fill="#fff"/></pattern></defs><g id="arot"><g class="acases">${Array.from({ length: n * n }, (_, i) => `<rect x="${(i % n) + 0.05}" y="${Math.floor(i / n) + 0.05}" width=".9" height=".9" rx=".2"/>`).join('')}</g>${spec}${
      EGA >= 0
        ? (() => {
            const a = AR[EGA],
              m = a.cells[Math.floor(a.cells.length / 2)];
            return `<image class="aegg" href="${eggSrc(9)}" x="${(m % n) + 0.1}" y="${Math.floor(m / n) + 0.1}" width=".8" height=".8"/>`;
          })()
        : ''
    }${svg}<g id="afx"></g></g></svg></div><div class="acombo" id="acombo"></div></div><div class="aleg">${leg}</div>`;
    const S = $('#asv');
    const lab = () =>
      ($('#arl').innerHTML =
        `<b>Niveau ${niv + 1}/${NIV.length}</b> · ${q.titre} · Flèches : <b>${AR.filter(a => !a.gone).length}</b> / ${total} · ${'❤️'.repeat(Math.max(0, p.err - err))}${'🤍'.repeat(Math.min(p.err, err))}`);
    lab();
    const refresh = k => {
      const a = AR[k],
        g = S.querySelector(`[data-a="${k}"]`);
      if (!g) return;
      g.querySelectorAll('.ab').forEach(x => x.remove());
      g.insertAdjacentHTML('afterbegin', corps(route(a)));
      if (a.rot) {
        const hd = g.querySelector('.ah .hd');
        hd.animate([{ transform: `rotate(${(a.rt - 1) * 90}deg)` }, { transform: `rotate(${a.rt * 90}deg)` }], { duration: 280, easing: 'ease-out' });
        hd.setAttribute('transform', `rotate(${a.d * 90})`);
      }
      const gl = g.querySelector('.agel');
      if (gl) {
        if (a.gel > 0) {
          gl.style.opacity = glaceOp(a.gel);
          gl.querySelector('.agn text').textContent = a.gel;
        } else {
          // la glace fond : la flèche est libérée
          g.classList.remove('gel');
          gl.animate([{ opacity: glaceOp(1), transform: 'scale(1)' }, { opacity: 0, transform: 'scale(1.12)' }], { duration: 380, fill: 'forwards' }).onfinish = () => gl.remove();
          a.cells.forEach(i => pouf(...ctr(i), '#cfeeff', 4));
        }
      }
      const bb = g.querySelector('.abomb text');
      if (bb) {
        bb.textContent = a.cd;
        g.querySelector('.abomb').classList.toggle('hot', a.cd <= 2);
      }
    };
    // petite explosion de couleur
    const pouf = (x2, y2, c, nb2 = 10) => {
      const fx = $('#afx');
      for (let i = 0; i < nb2; i++) {
        const an = (i / nb2) * 6.28 + Math.random() * 0.4,
          v = 0.6 + Math.random() * 0.8,
          ci = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        ci.setAttribute('r', 0.09 + Math.random() * 0.08);
        ci.setAttribute('fill', c);
        fx.appendChild(ci);
        ci.animate(
          [
            { transform: `translate(${x2}px,${y2}px)`, opacity: 1 },
            { transform: `translate(${x2 + Math.cos(an) * v}px,${y2 + Math.sin(an) * v}px)`, opacity: 0 }
          ],
          { duration: 520, easing: 'ease-out' }
        ).onfinish = () => ci.remove();
      }
    };
    const part = (k, aller, smax, dur) => {
      const g = S.querySelector(`[data-a="${k}"]`),
        a = AR[k],
        ah = g.querySelector('.ah'),
        o = aller ? { duration: dur, easing: 'cubic-bezier(.45,0,.85,.55)' } : { duration: dur, easing: 'ease-in-out' };
      g.querySelectorAll('.ab').forEach(ab => ab.animate((aller ? [0, -smax] : [0, -smax, 0]).map(v => ({ strokeDashoffset: +ab.dataset.o + v })), o));
      return ah.animate(cleTete(a, smax, aller), o);
    };
    const dit = t => {
      const c = $('#acombo');
      if (!c) return;
      c.textContent = t;
      c.classList.toggle('petit', t.length > 14);
      c.classList.remove('on');
      void c.offsetWidth;
      c.classList.add('on');
    };
    const showCombo = () => {
      const now = performance.now();
      combo = now - tCombo < 1600 ? combo + 1 : 1;
      tCombo = now;
      if (combo < 2) return;
      dit(`COMBO ×${combo}${combo >= 4 ? ' 🔥' : ''}`);
      try {
        bkT(440 + combo * 90, 0.08, 'triangle', 0.05);
      } catch (_) {}
    };
    let ANG = 0;
    if (q.spin) {
      let lt = performance.now();
      const W0 = $('#arw'),
        spin = now => {
          if (id != RUN || !document.body.contains(W0)) return;
          ANG = (ANG + ((now - lt) * (fastSpin() ? 540 : q.spin)) / 1000) % 360;
          lt = now;
          W0.style.transform = `rotate(${ANG.toFixed(2)}deg)`;
          requestAnimationFrame(spin);
        };
      requestAnimationFrame(spin);
    }
    const apres = () => {
      // après chaque départ : flèches tournantes, comptes à rebours, flèche plus possible
      AR.forEach((a, j) => {
        if (a.gone) return;
        if (a.rot) FL(a);
        if (a.gel > 0) a.gel--;
        if (a.bomb) a.cd--;
        refresh(j);
      });
      if (!AR.some((a, j) => libre(own, AR, j))) {
        busy = 1;
        setTimeout(() => {
          if (id == RUN) fail("plus aucune flèche ne peut s'envoler : mauvais ordre 🔁");
        }, 500);
        return;
      }
      const bo = AR.findIndex(a => a.bomb && !a.gone && a.cd <= 0);
      if (bo >= 0) {
        const bg = S.querySelector(`[data-a="${bo}"]`);
        if (bg) bg.classList.add('boom');
        snd('burn');
        busy = 1;
        setTimeout(() => {
          if (id == RUN) fail('une bombe a explosé 💣');
        }, 700);
      }
    };
    const erreur = () => {
      err++;
      lab();
      $('#ashk').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }], { duration: 320 });
      combo = 0;
    };
    S.onclick = e => {
      if (id != RUN || busy) return;
      const R0 = $('#arw').getBoundingClientRect(),
        a0 = (-ANG * Math.PI) / 180,
        dx0 = (e.clientX - (R0.left + R0.width / 2)) / TKX(),
        dy0 = (e.clientY - (R0.top + R0.height / 2)) / TKX(),
        ux = dx0 * Math.cos(a0) - dy0 * Math.sin(a0),
        uy = dx0 * Math.sin(a0) + dy0 * Math.cos(a0),
        sw = S.clientWidth,
        sh = S.clientHeight,
        c = Math.floor(((ux + sw / 2) / sw) * (n + 0.2) - 0.1),
        rr = Math.floor(((uy + sh / 2) / sh) * (n + 0.2) - 0.1);
      if (!inb(rr, c)) return;
      const k = own[rr * n + c];
      if (k < 0) return;
      const a = AR[k],
        g = S.querySelector(`[data-a="${k}"]`);
      // glace : elle ne part pas tant qu'elle n'a pas fondu (un cran par flèche qui part)
      if (a.gel > 0) {
        g.animate([{ opacity: 1 }, { opacity: 0.45 }, { opacity: 1 }], { duration: 300 });
        dit(`❄️ Encore ${a.gel} flèche${a.gel > 1 ? 's' : ''} avant le dégel`);
        snd('tap');
        return;
      }
      // cadenas : il faut d'abord faire partir la clé
      if (a.cle >= 0 && !AR[a.cle].gone) {
        const ky = S.querySelector(`[data-a="${a.cle}"] .akey`);
        g.animate([{ opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }], { duration: 300 });
        if (ky) ky.animate([{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], { duration: 900 });
        snd('key');
        return;
      }
      const b = blk(k);
      if (!b) {
        a.gone = true;
        a.cells.forEach(x2 => (own[x2] = -1));
        lab();
        showCombo();
        snd('ok');
        if (a.ouvre != null) {
          const lk = S.querySelector(`[data-a="${a.ouvre}"] .alock`),
            gf = S.querySelector(`[data-a="${a.ouvre}"]`);
          if (lk) lk.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: 'forwards' });
          if (gf) gf.classList.remove('lockd');
          snd('open');
        }
        if (k == EGA) {
          const eg = S.querySelector('.aegg');
          if (AR.every(z => z.gone)) {
            EGG(9);
            if (eg) eg.animate([{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: 1400, fill: 'forwards' });
          } else if (eg) eg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 300, fill: 'forwards' });
        }
        const P = route(a),
          dur = Math.max(340, P.tot * 55);
        g.classList.add('go');
        part(k, true, P.tot, dur).onfinish = () => g.remove();
        const R = P.R,
          [ex, ey] = R[R.length - 2];
        setTimeout(() => id == RUN && pouf(ex, ey, a.c), dur * 0.75);
        if (AR.every(z => z.gone)) {
          busy = 1;
          setTimeout(() => {
            if (id == RUN) fin();
          }, 700);
          return;
        }
        busy = 1;
        setTimeout(() => {
          busy = 0;
          if (id == RUN) apres();
        }, 260);
        return;
      }
      // bloquée : elle avance jusqu'à l'obstacle et revient
      erreur();
      busy = 1;
      g.classList.add('bad');
      snd('bad');
      part(k, false, Math.max(0.3, b - 0.68), Math.max(380, (b + 1) * 90)).onfinish = () => {
        busy = 0;
        g.classList.remove('bad');
        if (err >= p.err && id == RUN) fail(`${p.err} flèches bloquées : plus de cœurs 💔`);
      };
    };
    G.hint = () => {
      if (id != RUN || busy) return false;
      let best = -1;
      for (let tr = 0; tr < 500 && best < 0; tr++) {
        const j = joue({ own, AR }, true);
        if (j) best = j.ordre[0];
      }
      if (best < 0) return 'Je ne trouve plus de solution sûre… le mauvais ordre a peut-être déjà été joué';
      const g = S.querySelector(`[data-a="${best}"]`);
      if (g) {
        g.classList.add('ahint');
        setTimeout(() => g.classList.remove('ahint'), 4000);
      }
      return true;
    };
  }

  // ---------- l'enchaînement des 3 niveaux ----------
  // la grille s'affiche tout de suite, la bannière du niveau passe par-dessus ; le chrono du niveau démarre quand elle s'en va
  const banniere = q => {
    const b = document.createElement('div');
    b.className = 'aban';
    b.innerHTML = `<div><small>Niveau ${niv + 1} / ${NIV.length} · ⏱️ ${q.time} s</small><b>${q.titre}</b>${q.nouveau ? `<p>Nouveau : ${q.nouveau}</p>` : ''}<p class="aok">Touche pour commencer</p></div>`;
    el.appendChild(b);
    snd('perfect');
    TM.add(q.time - TM.left());
    let fait = 0;
    const go = () => {
      if (fait || id != RUN) return;
      fait = 1;
      b.remove();
      TM.add(q.time - TM.left());
    };
    b.onclick = go;
    setTimeout(go, q.nouveau ? 4500 : 2500);
  };
  const lance = () => {
    manche(NIV[niv], () => {
      niv++;
      if (niv >= NIV.length) {
        snd('win');
        win();
      } else lance();
    });
    banniere(NIV[niv]);
  };
  lance();
};
