/* ================= 🎬 CINÉ : moteur des cinématiques (décors, personnages, caméra, sons) ================= */
const CINE = (() => {
  const W = 480,
    H = 900;
  const sv = (body, vb, par) =>
    `<svg viewBox="${vb || '0 0 ' + W + ' ' + H}" preserveAspectRatio="${par || 'xMidYMax slice'}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const rnd = (a, b) => a + Math.random() * (b - a);
  /* ---------- éléments de décor réutilisables ---------- */
  const pine = (x, y, s, c, snow) => {
    c = c || '#123a2c';
    snow = snow || '#eaf2ff';
    const t = (k, w, h) =>
      `<path d="M${x} ${y - h * s} L${x + w * s} ${y - (h - k) * s} L${x - w * s} ${y - (h - k) * s}Z" fill="${c}"/><path d="M${x} ${y - h * s} L${x + w * s * 0.45} ${y - (h - k * 0.45) * s} Q${x} ${y - (h - k * 0.6) * s} ${x - w * s * 0.45} ${y - (h - k * 0.45) * s}Z" fill="${snow}"/>`;
    return `<rect x="${x - 4 * s}" y="${y - 14 * s}" width="${8 * s}" height="${14 * s}" fill="#4a2c1a"/>${t(46, 34, 60)}${t(40, 27, 92)}${t(34, 20, 118)}`;
  };

  const stars = n => {
    let o = '';
    for (let i = 0; i < n; i++)
      o += `<circle class="cn-tw" cx="${rnd(0, W).toFixed(0)}" cy="${rnd(H * 0.17, H * 0.6).toFixed(0)}" r="${rnd(0.6, 1.8).toFixed(1)}" fill="#fff" style="animation-delay:${rnd(0, 4).toFixed(1)}s;animation-duration:${rnd(2, 5).toFixed(1)}s"/>`;
    return o;
  };

  const ground = (y, c1, c2) =>
    `<path d="M0 ${y + 20} Q120 ${y - 14} 240 ${y + 6} T480 ${y} L480 ${H} L0 ${H}Z" fill="${c1}"/><path d="M0 ${y + 60} Q160 ${y + 30} 300 ${y + 58} T480 ${y + 48} L480 ${H} L0 ${H}Z" fill="${c2}"/>`;
  /* ---------- les 7 décors polar (couches : profondeur 0 = fond immobile → 1 = premier plan) ---------- */
  const guirl = (x1, y1, x2, y2, n, sag) => {
    let o = `<path d="M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag} ${x2} ${y2}" stroke="#1d4a2e" stroke-width="3" fill="none"/>`;
    for (let i = 1; i < n; i++) {
      const t = i / n,
        x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2,
        y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * ((y1 + y2) / 2 + sag) + t * t * y2;
      o += `<circle class="cn-bulb b${i % 3}" cx="${x.toFixed(0)}" cy="${(y + 5).toFixed(0)}" r="4.5" fill="${['#ff4f6b', '#ffd23f', '#5cd6ff'][i % 3]}"/>`;
    }
    return o;
  };
  const facade = (x, w, h, c, seed) => {
    let o = `<rect x="${x}" y="${H * 0.72 - h}" width="${w}" height="${h}" fill="${c}"/>`;
    const cols = Math.floor(w / 34),
      rows = Math.floor(h / 60);
    for (let r = 0; r < rows; r++)
      for (let k = 0; k < cols; k++) {
        const on = Math.sin(seed * 7 + r * 3.1 + k * 1.7) > 0.15;
        o += `<rect ${on ? `class="cn-win d${(r + k) % 3}"` : ''} x="${x + 10 + k * 34}" y="${H * 0.72 - h + 16 + r * 60}" width="18" height="30" rx="2" fill="${on ? '#ffcf6a' : '#1a2033'}"/>`;
      }
    return o;
  };
  // zone touchable invisible d'un objet du décor
  const hit = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" fill-opacity=".001"/>`;
  // une capsule de café (bureau de Pépin, placard sous la machine)
  const capsule = (x, y, k) =>
    `<path d="M${x} ${y} h6 l-1.2 -5.4 h-3.6z" fill="${['#c9a227', '#7a3fa0', '#1d1d24', '#2f6fd0', '#c8283c', '#3a9a5a'][k % 6]}"/><rect x="${x - 0.4}" y="${y - 0.8}" width="6.8" height="1.2" fill="#d8d8de"/>`;
  // un tiroir du classeur gris (bureau de Pépin) : la façade, et dedans (caché) ce qui dépasse quand il s'ouvre
  const tirC = i => {
    const y = 442 + i * 78,
      dep = [
        `<rect x="384" y="${y - 12}" width="40" height="13" fill="#f6efe2"/><rect x="386" y="${y - 10}" width="36" height="7" fill="#f2a65a"/><rect x="386" y="${y - 5}" width="36" height="2" fill="#c8507a"/><circle cx="404" cy="${y - 6}" r="2.2" fill="#ffe08a"/>`,
        `<rect x="390" y="${y - 12}" width="38" height="13" fill="#1c2340"/><rect x="391.5" y="${y - 10.5}" width="35" height="12" fill="none" stroke="#d9b45f" stroke-width=".9"/><text x="409" y="${y - 3.5}" font-size="4.2" text-anchor="middle" fill="#d9b45f" font-family="Georgia">GALA</text>`,
        `<rect x="384" y="${y - 12}" width="36" height="13" fill="#f4f6fa"/><rect x="384" y="${y - 12}" width="36" height="4" fill="#d8283c"/><rect x="384" y="${y - 3}" width="36" height="1.6" fill="#2f6fd0"/><text x="392" y="${y - 8.8}" font-size="3.2" font-weight="800" fill="#fff" font-family="system-ui">TCL</text>`
      ][i];
    return `<g class="cn-egg eg-tir" data-egg="tir${i + 1}" data-y="${y}"><g class="eg-tin" opacity="0"><path d="M366 ${y + 2} L456 ${y + 2} L450 ${y - 15} L372 ${y - 15}Z" fill="#4a535f"/><rect x="372" y="${y - 15}" width="78" height="5" fill="#2a3038"/><rect x="376" y="${y - 12}" width="10" height="10" fill="#d9bf80"/><rect x="438" y="${y - 12}" width="8" height="10" fill="#c9ad6a"/>${dep}<path d="M366 ${y + 2} L372 ${y - 15} M456 ${y + 2} L450 ${y - 15}" stroke="#97a1ae" stroke-width="2"/></g><g class="eg-tfr"><rect x="364" y="${y}" width="94" height="66" rx="2" fill="#7f8a98" stroke="#5a6472" stroke-width="3"/><rect x="364" y="${y + 63}" width="94" height="3" fill="#000" opacity=".12"/><rect x="398" y="${y + 28}" width="26" height="8" rx="3" fill="#c9d1dc"/><rect x="398" y="${y + 34}" width="26" height="2" rx="1" fill="#000" opacity=".2"/><rect x="403" y="${y + 14}" width="16" height="9" fill="#e8e2d2" stroke="#9aa4b2" stroke-width=".8"/><text x="411" y="${y + 20.6}" font-size="4.4" text-anchor="middle" fill="#5a5a5a" font-family="Georgia">${['A–F', 'G–O', 'P–Z'][i]}</text></g>${hit(362, y - 2, 98, 70)}</g>`;
  };
  // un tiroir du bureau de Pépin (devant) : façade, et dedans le bazar de flic
  const tirB = ([x, id]) => {
    const dedans =
      id == 'tirG'
        ? `<g transform="translate(${x + 50} 722)"><circle cx="0" cy="0" r="6.5" fill="none" stroke="#ff8fc0" stroke-width="3.4"/><circle cx="16" cy="0" r="6.5" fill="none" stroke="#ff8fc0" stroke-width="3.4"/><path d="M6 0 h4" stroke="#c9d1dc" stroke-width="1.6"/>${[0, 60, 120, 180, 240, 300].map(a => `<circle cx="${(6.5 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(6.5 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="1.6" fill="#ffb3d6"/>`).join('')}</g><g transform="translate(${x + 128} 722)"><circle r="8" fill="#d9b45f"/><circle r="6" fill="#7a4a24"/><path d="M0 -4 l1.2 2.6 2.8 .3 -2.1 1.9 .6 2.8 -2.5 -1.4 -2.5 1.4 .6 -2.8 -2.1 -1.9 2.8 -.3z" fill="#d9b45f"/></g>`
        : `<g transform="translate(${x + 54} 722)"><rect x="-10" y="-4" width="16" height="8" rx="4" fill="#c9d1dc"/><circle cx="7" cy="0" r="5.5" fill="#e2e6ec"/><rect x="-14" y="-1.5" width="5" height="3" fill="#9aa4b2"/><path d="M-16 0 q-8 6 -14 0" stroke="#d8283c" stroke-width="1.4" fill="none"/></g><g transform="translate(${x + 128} 722)"><circle r="8.5" fill="#d9a066"/><circle r="7.2" fill="#ff8fc0"/><circle r="2.8" fill="#2e1c10"/>${[0, 1, 2, 3, 4].map(k => `<rect x="${(-5 + k * 2.6).toFixed(1)}" y="${(k % 2 ? -4 : 2).toFixed(1)}" width="1.4" height="1" fill="${['#fff', '#5cd6ff', '#ffd23f'][k % 3]}"/>`).join('')}</g>`;
    return `<g class="cn-egg eg-btir" data-egg="${id}"><g class="eg-tin" opacity="0"><path d="M${x + 2} 733 L${x + 188} 733 L${x + 180} 712 L${x + 10} 712Z" fill="#2e1c10"/><rect x="${x + 10}" y="712" width="170" height="4" fill="#1e120a"/>${dedans}<path d="M${x + 2} 733 L${x + 10} 712 M${x + 188} 733 L${x + 180} 712" stroke="#7a5236" stroke-width="2.4"/></g><g class="eg-tfr"><rect x="${x}" y="730" width="190" height="74" rx="3" fill="#5a3a26" stroke="#4a2e1c" stroke-width="3"/><rect x="${x + 80}" y="760" width="30" height="7" rx="3" fill="#c9a66b"/><rect x="${x + 80}" y="765" width="30" height="2" rx="1" fill="#000" opacity=".25"/></g>${hit(x - 2, 708, 194, 100)}</g>`;
  };
  // une note épinglée sur le tableau en liège du bureau de Pépin (plan de Lyon, croquis du bracelet, suspect, post-it, page de calendrier)
  const noteLiege = (x, y, k) => {
    const omb = `<rect x="${x + 2}" y="${y + 3}" width="44" height="52" fill="#000" opacity=".18"/>`,
      pin = `<circle cx="${x + 22}" cy="${y + 2}" r="3.5" fill="#d8283c"/><circle cx="${x + 21}" cy="${y + 1}" r="1.2" fill="#ff9a9a"/>`;
    const d = {
      plan: `<rect x="${x}" y="${y}" width="44" height="52" fill="#f1ece0"/><rect x="${x + 4}" y="${y + 6}" width="36" height="40" fill="#e4dfcf"/><path d="M${x + 8} ${y + 6} q8 14 2 24 q-4 8 4 16" stroke="#6aa6d8" stroke-width="2.4" fill="none"/><path d="M${x + 30} ${y + 6} q-6 16 -2 26 q3 8 -6 14" stroke="#6aa6d8" stroke-width="2.4" fill="none"/><path d="M${x + 4} ${y + 18} h36 M${x + 4} ${y + 32} h36 M${x + 20} ${y + 6} v40" stroke="#c9c2ae" stroke-width="1"/><path d="M${x + 22} ${y + 23} l5 5 M${x + 27} ${y + 23} l-5 5" stroke="#d8283c" stroke-width="1.8"/><circle cx="${x + 24.5}" cy="${y + 25.5}" r="5.4" fill="none" stroke="#d8283c" stroke-width="1"/>`,
      bracelet: `<rect x="${x}" y="${y}" width="44" height="52" fill="#fff7d8"/><ellipse cx="${x + 22}" cy="${y + 22}" rx="14" ry="9" fill="none" stroke="#c9a227" stroke-width="2" stroke-dasharray="2.4 1.4"/><path d="M${x + 22} ${y + 37} c-5 -3.5 -7 -6 -5.6 -8.6 c1 -2 4 -2 5.6 .4 c1.6 -2.4 4.6 -2.4 5.6 -.4 c1.4 2.6 -.6 5.1 -5.6 8.6z" fill="#ff7aa8" stroke="#c8507a" stroke-width=".6"/><path d="M${x + 6} ${y + 44} h20 M${x + 6} ${y + 48} h14" stroke="#9a8a6a" stroke-width="1"/>`,
      suspect: `<rect x="${x}" y="${y}" width="44" height="52" fill="#eaf2ff"/><rect x="${x + 5}" y="${y + 5}" width="34" height="30" fill="#c9d4e4"/><circle cx="${x + 22}" cy="${y + 17}" r="6" fill="#5a6474"/><path d="M${x + 10} ${y + 35} q0 -11 12 -11 q12 0 12 11z" fill="#5a6474"/><text x="${x + 22}" y="${y + 22}" text-anchor="middle" font-size="13" font-weight="900" fill="#fff" font-family="Georgia">?</text><path d="M${x + 6} ${y + 42} h32 M${x + 6} ${y + 47} h22" stroke="#9aa6b8" stroke-width="1.2"/>`,
      postit: `<rect x="${x + 2}" y="${y + 4}" width="40" height="40" fill="#ffe680"/><rect x="${x + 2}" y="${y + 4}" width="40" height="7" fill="#f2d65a"/><path d="M${x + 7} ${y + 18} q4 -2 8 0 t8 0 t8 0 M${x + 7} ${y + 25} q4 -2 8 0 t8 0" stroke="#5a4a2a" stroke-width="1" fill="none"/><text x="${x + 22}" y="${y + 40}" text-anchor="middle" font-size="10" font-weight="700" fill="#c8283c" font-family="EgMain, cursive">Qui ??</text>`,
      cal: `<rect x="${x}" y="${y}" width="44" height="52" fill="#fbfaf6"/><rect x="${x}" y="${y}" width="44" height="13" fill="#c8283c"/><text x="${x + 22}" y="${y + 10}" text-anchor="middle" font-size="7" font-weight="800" fill="#fff" font-family="system-ui">DÉC.</text><text x="${x + 22}" y="${y + 40}" text-anchor="middle" font-size="24" font-weight="800" fill="#2a2a3a" font-family="Georgia">24</text><path d="M${x} ${y + 52} l4 -3 4 3 4 -3 4 3 4 -3 4 3 4 -3 4 3 4 -3 4 3 4 -3" fill="#fbfaf6"/>`
    }[k];
    return omb + d + pin;
  };
  // une rangée de produits de pharmacie posés sur une étagère (y = le dessus de l'étagère) : b = boîte, f = flacon, p = pot
  const pharmaRayon = (y, L) =>
    L.map(
      ([x, k, c, c2]) =>
        `<g class="cn-egg" data-egg="prod"><g class="eg-pr">${prodDessin(y, x, k, c, c2)}</g>${hit(x - 2, y - 33, 24, 34)}</g>`
    ).join('');
  const prodDessin = (y, x, k, c, c2) =>
      k == 'b'
        ? `<rect x="${x}" y="${y - 30}" width="18" height="30" fill="${c}"/><rect x="${x + 18}" y="${y - 30}" width="4" height="30" fill="#000" opacity=".18"/><rect x="${x}" y="${y - 22}" width="18" height="6" fill="${c2 || '#fff'}" opacity=".85"/>`
        : k == 'f'
          ? `<rect x="${x + 5}" y="${y - 30}" width="8" height="5" rx="1" fill="#fff"/><rect x="${x}" y="${y - 26}" width="18" height="26" rx="4" fill="${c}"/><rect x="${x + 3}" y="${y - 22}" width="3" height="16" rx="1.5" fill="#fff" opacity=".35"/><rect x="${x + 2}" y="${y - 15}" width="14" height="7" fill="#fff" opacity=".8"/>`
          : `<rect x="${x}" y="${y - 18}" width="20" height="18" rx="3" fill="${c}"/><rect x="${x - 1}" y="${y - 22}" width="22" height="5" rx="1.5" fill="#e8e0d0"/><rect x="${x + 3}" y="${y - 13}" width="14" height="6" fill="#d8457a" opacity=".6"/>`;
  const SC = {
    pole: {
      bg: '#1a2230',
      pt: { dust: 18 },
      L: [
        [
          0,
          sv(
            `<defs><linearGradient id="cnCw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3446"/><stop offset="1" stop-color="#3c4a5e"/></linearGradient><linearGradient id="cnCn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1226"/><stop offset="1" stop-color="#1d2a4a"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#cnCw)"/><rect x="0" y="560" width="${W}" height="${H - 560}" fill="#2e3849"/><rect x="0" y="554" width="${W}" height="7" fill="#4a5668"/><rect x="0" y="561" width="${W}" height="3" fill="#202835" opacity=".6"/><g class="cn-egg" data-egg="fenetre"><rect x="250" y="150" width="190" height="230" fill="url(#cnCn)" stroke="#9aa6b8" stroke-width="8"/><g class="eg-fourv"><ellipse class="eg-halo" cx="333" cy="262" rx="46" ry="20" fill="#ffd98a" opacity=".12"/><path d="M254 300 Q300 270 336 272 Q380 268 436 290 V376 H254Z" fill="#101830"/><g fill="#e8c878"><rect x="318" y="256" width="30" height="16"/><rect x="315" y="250" width="5" height="22"/><rect x="346" y="250" width="5" height="22"/><path d="M333 246 l4 10 h-8z"/><rect x="331" y="262" width="4" height="10" fill="#b8923a"/></g><path d="M396 276 v-36 M391 276 l5 -36 5 36" stroke="#8a94a6" stroke-width="1.2" fill="none"/><circle cx="396" cy="239" r="1.4" fill="#ff4f6b" class="cn-led"/></g>${Array.from({ length: 7 }, (_, i) => `<rect x="${270 + i * 24}" y="${H * 0.72 - 420 + (i % 3) * 30}" width="18" height="${120 - (i % 3) * 30}" fill="#141c30"/>`).join('')}${Array.from({ length: 14 }, (_, i) => `<rect class="cn-win d${i % 3}" x="${274 + ((i * 13) % 160)}" y="${270 + ((i * 29) % 90)}" width="5" height="7" fill="#ffcf6a"/>`).join('')}<g class="cn-wsnow">${Array.from({ length: 18 }, () => `<circle cx="${rnd(256, 436).toFixed(0)}" cy="${rnd(160, 370).toFixed(0)}" r="2" fill="#fff"/>`).join('')}</g><g class="cn-siren"><rect x="254" y="154" width="182" height="222" fill="#3d7bff" opacity=".0"/></g><g class="eg-stores">${Array.from({ length: 11 }, (_, i) => `<rect x="254" y="${158 + i * 20}" width="182" height="7" fill="#c9d1dc" opacity=".55"/>`).join('')}<rect x="254" y="154" width="182" height="5" fill="#aab4c2"/></g><path class="eg-cord" d="M432 158 V300" stroke="#c9d1dc" stroke-width="1"/><rect x="242" y="380" width="206" height="8" rx="1" fill="#aab4c2"/><rect x="246" y="388" width="198" height="4" fill="#000" opacity=".22"/>${hit(246, 146, 198, 246)}</g><g class="cn-egg" data-egg="liege" transform="translate(16 250) scale(.72) translate(-20 -150)"><rect x="20" y="150" width="200" height="150" rx="4" fill="#b88a5a" stroke="#6a4a2a" stroke-width="6"/>${[
              [36, 166, -4, 'plan'],
              [96, 172, 3, 'bracelet'],
              [150, 164, -2, 'suspect'],
              [52, 226, 5, 'postit'],
              [120, 232, -3, 'cal']
            ]
              .map(([x, y, r, k]) => `<g transform="rotate(${r} ${x + 22} ${y + 26})">${noteLiege(x, y, k)}</g>`)
              .join('')}<path d="M58 168 L118 174 L172 166 M74 228 L142 234 L118 174" stroke="#d8283c" stroke-width="1.6" fill="none"/>${hit(16, 146, 208, 158)}</g>${guirl(10, 140, 230, 140, 9, 22)}<rect x="150" y="60" width="180" height="12" rx="6" fill="#e9f4ff" class="cn-neon"/><g class="cn-egg" data-egg="plaque" transform="translate(-102 0)"><g class="eg-plq"><rect x="291" y="413" width="140" height="30" rx="3" fill="#000" opacity=".25"/><rect x="288" y="410" width="140" height="30" rx="3" fill="#1f3a7a" stroke="#e9eef6" stroke-width="2"/><rect x="294" y="416" width="5" height="18" fill="#2a4fb0"/><rect x="299" y="416" width="5" height="18" fill="#f4f6fa"/><rect x="304" y="416" width="5" height="18" fill="#d8283c"/><text x="366" y="423.5" text-anchor="middle" font-family="Georgia" font-size="8.6" font-weight="700" fill="#f4f6fa" letter-spacing="1">COMMISSARIAT</text><text x="366" y="434.5" text-anchor="middle" font-family="Georgia" font-size="8" fill="#c9d6f0" letter-spacing="1.5">LYON 8e</text><circle cx="292" cy="413.5" r="1.2" fill="#c9d1dc"/><circle cx="424" cy="413.5" r="1.2" fill="#c9d1dc"/><circle cx="292" cy="436.5" r="1.2" fill="#c9d1dc"/><circle cx="424" cy="436.5" r="1.2" fill="#c9d1dc"/></g>${hit(284, 404, 150, 42)}</g>`
          )
        ],
        [
          0.45,
          sv(
            `<defs><linearGradient id="cnCab" x1="0" x2="1"><stop offset="0" stop-color="#7f8a98"/><stop offset="1" stop-color="#66717f"/></linearGradient></defs><rect x="352" y="426" width="118" height="7" rx="1.5" fill="#9aa4b2"/><rect x="356" y="433" width="110" height="${H - 433}" fill="url(#cnCab)"/><rect x="356" y="433" width="110" height="5" fill="#000" opacity=".18"/>${[0, 1, 2].map(tirC).join('')}<ellipse cx="411" cy="427" rx="22" ry="2.2" fill="#000" opacity=".3"/><g class="cn-egg" data-egg="sapin"><g class="eg-sap"><g transform="translate(371 290)"><path d="M40 0 L76 120 L4 120Z" fill="#23784a"/><path d="M40 0 L66 86 L14 86Z" fill="#2a8a52"/><path d="M40 0 L56 52 L24 52Z" fill="#34a35a"/><path d="M40 0 L76 120 L40 120Z" fill="#000" opacity=".12"/>${Array.from({ length: 9 }, (_, i) => `<circle class="cn-bulb b${i % 3}" cx="${(40 + Math.sin(i * 2.2) * (8 + i * 3.2)).toFixed(0)}" cy="${(24 + i * 11).toFixed(0)}" r="3.4" fill="${['#ff4f6b', '#ffd23f', '#5cd6ff'][i % 3]}"/>`).join('')}<path d="M40 -11 l3.2 6.6 7.2 1 -5.2 5 1.2 7.2 -6.4 -3.4 -6.4 3.4 1.2 -7.2 -5.2 -5 7.2 -1z" fill="#ffd23f" stroke="#d9a520" stroke-width=".8"/><rect x="34" y="120" width="12" height="6" fill="#5a3218"/><path d="M28 124 h24 l-3 13 h-18z" fill="#c8243b"/><rect x="27" y="123" width="26" height="4" rx="1" fill="#e0405a"/></g></g><g class="eg-aig"></g>${hit(366, 274, 88, 156)}</g><rect x="24" y="560" width="78" height="${H - 560}" fill="#56606e"/><rect x="20" y="556" width="86" height="6" rx="1.5" fill="#6e7886"/><rect x="24" y="562" width="78" height="4" fill="#000" opacity=".2"/><g class="cn-egg" data-egg="placard"><rect x="31" y="574" width="64" height="${H - 574}" fill="#262b33"/>${[616, 652].map(y => `<rect x="33" y="${y}" width="60" height="3" fill="#6e7886"/>${Array.from({ length: 8 }, (_, k) => capsule(37 + k * 7, y, k + y)).join('')}`).join('')}<g class="eg-cap"></g><g class="eg-porte"><rect x="31" y="574" width="64" height="${H - 574}" rx="2" fill="#5e6876" stroke="#4a5462" stroke-width="2"/><rect x="84" y="606" width="4" height="22" rx="2" fill="#c9d1dc"/></g>${hit(28, 568, 70, 98)}</g><ellipse cx="63" cy="556" rx="30" ry="2" fill="#000" opacity=".3"/><g class="cn-egg" data-egg="cafe"><defs><clipPath id="egTasse"><path d="M57.8 530.8 h10.4 v8.4 q0 4.2 -4.2 4.2 h-2 q-4.2 0 -4.2 -4.2z"/></clipPath></defs><rect x="36" y="474" width="54" height="82" rx="4" fill="#3a404c"/><rect x="34" y="470" width="58" height="6" rx="1.5" fill="#2a2f38"/><rect x="36" y="474" width="6" height="82" fill="#fff" opacity=".05"/><rect x="42" y="482" width="42" height="18" rx="2" fill="#23272f"/><circle cx="50" cy="491" r="3" fill="#d9b45f"/><circle cx="60" cy="491" r="3" fill="#d9b45f"/><circle class="eg-led" cx="77" cy="491" r="1.8" fill="#7ae08a"/><rect x="58" y="502" width="10" height="7" rx="1" fill="#9aa3b0"/><rect x="61" y="509" width="4" height="4" fill="#6a7380"/><rect x="44" y="544" width="38" height="8" rx="1.5" fill="#9aa3b0"/><rect x="44" y="550" width="38" height="2" fill="#000" opacity=".25"/><path d="M57 530 h12 v9 q0 5 -5 5 h-2 q-5 0 -5 -5z" fill="#f2f2f6"/><path d="M69 532 q4 0 4 3.5 q0 3.5 -4 3.5" stroke="#f2f2f6" stroke-width="1.6" fill="none"/><ellipse cx="63" cy="530.8" rx="5.4" ry="1" fill="#c6c6ce"/><rect class="eg-niv" x="56" y="544" width="14" height="0" fill="#5a3214" clip-path="url(#egTasse)"/><rect class="eg-jet" x="62" y="513" width="2.2" height="0" fill="#5a3214"/><g class="eg-deb"></g>${hit(30, 464, 66, 94)}</g>`
          )
        ],
        [
          0.8,
          sv(
            `<defs><linearGradient id="cnDk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e4a2e"/><stop offset="1" stop-color="#8a5d3b"/></linearGradient></defs><rect x="0" y="664" width="${W}" height="36" fill="url(#cnDk)"/>${[672, 681, 691].map((y, i) => `<path d="M0 ${y} Q${120 + i * 40} ${y - 2} 240 ${y} T480 ${y}" stroke="#5e3e24" stroke-width=".8" fill="none" opacity=".5"/>`).join('')}<rect x="0" y="664" width="${W}" height="3" fill="#000" opacity=".25"/><rect x="0" y="700" width="${W}" height="9" fill="#a8744a"/><rect x="0" y="709" width="${W}" height="${H - 709}" fill="#5a3a26"/><rect x="0" y="709" width="${W}" height="5" fill="#000" opacity=".25"/>${[[28, 'tirG'], [262, 'tirD']].map(tirB).join('')}${'' /* machine à écrire */}<ellipse cx="100" cy="693" rx="66" ry="4" fill="#000" opacity=".32"/><g class="cn-egg" data-egg="machine"><g transform="translate(40 602)"><rect x="0" y="40" width="120" height="50" rx="6" fill="#2a2d33"/><rect x="0" y="40" width="120" height="6" rx="3" fill="#3e424a"/><rect x="10" y="14" width="100" height="32" rx="4" fill="#3a3e46"/><rect x="2" y="18" width="10" height="10" rx="3" fill="#4a4e56"/><rect x="108" y="18" width="10" height="10" rx="3" fill="#4a4e56"/>${Array.from({ length: 12 }, (_, i) => `<g class="eg-k"><circle cx="${16 + (i % 6) * 18}" cy="${58 + Math.floor(i / 6) * 14}" r="5" fill="#d8d8d8"/><circle cx="${16 + (i % 6) * 18}" cy="${59.2 + Math.floor(i / 6) * 14}" r="4.2" fill="#b8b8bc"/></g>`).join('')}<g class="eg-pap"><rect x="20" y="-30" width="80" height="48" fill="#f7f2e4"/><path class="eg-lig" d="M28 -18 h60 M28 -8 h52 M28 2 h56" stroke="#9a9a9a" stroke-width="2"/><g class="eg-txt" font-family="'Courier New', monospace" font-size="6.2" font-weight="700" fill="#2a2a3a"></g></g></g>${hit(58, 566, 84, 50)}${hit(36, 614, 128, 82)}</g>${'' /* dossiers */}<ellipse cx="270" cy="693" rx="58" ry="3.5" fill="#000" opacity=".32"/><g class="cn-egg" data-egg="dossiers"><g transform="translate(214 640)">${[0, 1, 2].map(i => `<rect x="${i * 3}" y="${40 - i * 12}" width="98" height="12" fill="${['#e9d29a', '#d9bf80', '#e9d29a', '#c9ad6a'][i]}" stroke="#a8874f"/><rect x="${i * 3 + 70}" y="${42 - i * 12}" width="16" height="3" fill="#d8283c" opacity=".7"/>`).join('')}<g class="eg-dtop"><rect x="9" y="4" width="98" height="12" fill="#c9ad6a" stroke="#a8874f"/><rect x="79" y="6" width="16" height="3" fill="#d8283c" opacity=".7"/><rect x="26" y="-6" width="56" height="16" fill="#d8283c" transform="rotate(-8 54 2)"/><text x="54" y="6" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" transform="rotate(-8 54 2)">CLASSÉ</text></g></g>${hit(208, 628, 116, 68)}</g>${'' /* plaque de Pépin */}<ellipse cx="405" cy="691" rx="38" ry="3" fill="#000" opacity=".32"/><g class="cn-egg" data-egg="nom"><g transform="translate(370 624)"><rect x="0" y="50" width="70" height="16" rx="3" fill="#2a2a2a"/><rect x="0" y="50" width="70" height="4" rx="2" fill="#3e3e3e"/><g class="eg-sgn"><rect x="6" y="30" width="58" height="22" fill="#e8e0c8"/><rect x="6" y="30" width="58" height="22" fill="none" stroke="#b9a77a" stroke-width="1.2"/><text x="35" y="46" text-anchor="middle" font-size="11" font-family="Georgia" fill="#3a2a1a">Lt PÉPIN</text></g></g>${hit(366, 648, 78, 46)}</g>`
          )
        ]
      ]
    },
    night: {
      bg: '#070b18',
      pt: { rain: 110 },
      L: [
        [
          0,
          sv(
            `<defs><linearGradient id="cnNs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05070f"/><stop offset="1" stop-color="#18223d"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#cnNs)"/>${facade(-10, 170, 430, '#232a3c', 1)}${facade(150, 180, 500, '#1e2536', 2)}${facade(320, 180, 450, '#262d40', 3)}<rect x="318" y="${H * 0.72 - 450}" width="7" height="450" fill="#5a6070"/>${guirl(-10, 300, 500, 300, 12, 40)}`
          )
        ],
        [
          0.45,
          sv(
            `<rect x="0" y="${H * 0.72}" width="${W}" height="${H}" fill="#0e1322"/><rect x="0" y="${H * 0.72}" width="${W}" height="10" fill="#2a3246"/><g class="cn-egg" data-egg="lampa"><g transform="translate(110 0)"><rect x="-4" y="300" width="8" height="${H * 0.72 - 300}" fill="#2a2f3a"/><rect x="-7" y="${H * 0.72 - 14}" width="14" height="14" rx="2" fill="#232833"/><path d="M-4 300 Q-4 280 20 280 L34 280" stroke="#2a2f3a" stroke-width="8" fill="none"/><path d="M24 280 L44 280 L40 292 L28 292Z" fill="#3a3f4a"/><g class="eg-lum"><rect x="29" y="290" width="10" height="3" rx="1" fill="#fff1c4"/><ellipse cx="34" cy="300" rx="60" ry="26" fill="#ffd98a" opacity=".16" class="cn-win"/><path d="M28 292 L-30 ${H * 0.72} L98 ${H * 0.72} L40 292Z" fill="#ffe2a0" opacity=".08"/><ellipse cx="34" cy="${H * 0.72 + 4}" rx="62" ry="6" fill="#ffe2a0" opacity=".1"/></g></g>${hit(96, 272, 66, 380)}</g>`
          )
        ],
        [
          0.8,
          sv(
            `<rect x="0" y="700" width="${W}" height="200" fill="#0a0e1a"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${i * 90} 780 h40" stroke="#5c6a8a" stroke-width="2" opacity=".5"/>`).join('')}${Array.from({ length: 9 }, (_, i) => {
              const x = 30 + i * 56,
                y = 760 + (i % 3) * 40,
                rx = 26 + (i % 2) * 14;
              return `<g class="cn-egg" data-egg="flaque" data-x="${x}" data-y="${y}" data-r="${rx}"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="5" fill="#ffd98a" opacity="${(0.08 + (i % 3) * 0.04).toFixed(2)}"/><g class="eg-rond"></g>${hit(x - rx - 4, y - 12, rx * 2 + 8, 24)}</g>`;
            }).join('')}`
          )
        ]
      ]
    },
    salon: {
      bg: '#3b1530',
      pt: { embers: 26 },
      L: [
        [
          0,
          sv(
            `<defs><pattern id="cnSw" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#6b2346"/><path d="M20 4 Q28 20 20 36 Q12 20 20 4Z" fill="#7c2d52"/></pattern><clipPath id="egSw"><rect x="255" y="165" width="160" height="200"/></clipPath></defs><rect width="${W}" height="${H}" fill="url(#cnSw)"/><g class="cn-egg" data-egg="fensal"><rect x="250" y="160" width="170" height="210" rx="6" fill="#132048" stroke="#f3d8a8" stroke-width="10"/><g clip-path="url(#egSw)"><circle cx="390" cy="200" r="12" fill="#f2f0e0" opacity=".9"/><g class="eg-trn" transform="translate(-260 0)"><g fill="#0a1024"><path d="M300 246 q6 -8 14 -2 l10 0 q4 -10 12 -4 l-2 6 q6 2 6 8 h-34z"/><path d="M302 246 l-4 8 M312 246 l2 8 M326 246 l-2 8 M334 246 l4 8" stroke="#0a1024" stroke-width="1.6"/><path d="M342 252 q8 -2 10 -10 l4 -4 l2 4 q-2 8 -8 12z"/><path d="M262 250 h30 q8 0 8 -8 v-6 h-6 v4 q0 4 -4 4 h-28z"/><circle cx="280" cy="236" r="5"/><path d="M276 240 h8 l2 10 h-12z"/><path d="M294 248 L300 246 M262 254 q-6 0 -8 -6" stroke="#0a1024" stroke-width="1.6" fill="none"/></g><circle cx="358" cy="241" r="1.4" fill="#ff4f6b"/></g></g><line x1="335" y1="160" x2="335" y2="370" stroke="#f3d8a8" stroke-width="6"/><line x1="250" y1="265" x2="420" y2="265" stroke="#f3d8a8" stroke-width="6"/><g class="cn-wsnow">${Array.from({ length: 18 }, () => `<circle cx="${rnd(258, 412).toFixed(0)}" cy="${rnd(170, 360).toFixed(0)}" r="2" fill="#fff"/>`).join('')}</g><rect x="244" y="370" width="182" height="8" rx="1" fill="#e0c294"/>${hit(244, 154, 182, 226)}</g><path d="M230 140 Q250 260 236 400 L210 400 Q226 260 214 140Z" fill="#b8355d"/><path d="M440 140 Q420 260 434 400 L460 400 Q444 260 456 140Z" fill="#b8355d"/><g class="cn-egg" data-egg="horloge"><circle cx="113" cy="323" r="34" fill="#000" opacity=".2"/><circle cx="110" cy="320" r="34" fill="#f8efe0" stroke="#7a4a20" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => `<rect x="109" y="${i % 3 ? 291 : 290}" width="2" height="${i % 3 ? 4 : 6}" fill="#7a4a20" transform="rotate(${i * 30} 110 320)"/>`).join('')}<line class="eg-hh" x1="110" y1="320" x2="110" y2="303" stroke="#333" stroke-width="4" stroke-linecap="round" transform="rotate(-3 110 320)"/><line class="eg-mm" x1="110" y1="320" x2="110" y2="296" stroke="#333" stroke-width="2.6" stroke-linecap="round" transform="rotate(-30 110 320)"/><circle cx="110" cy="320" r="3" fill="#c8243b"/>${hit(72, 282, 76, 76)}</g>`
          )
        ],
        [
          0.45,
          sv(
            `<rect x="20" y="430" width="180" height="250" fill="#7a5a4a"/><rect x="26" y="640" width="168" height="16" fill="#8f7262"/><rect x="26" y="640" width="168" height="3" fill="#a88a78"/><rect x="10" y="420" width="200" height="22" fill="#a07a62"/><rect x="10" y="440" width="200" height="4" fill="#000" opacity=".2"/><g class="cn-egg" data-egg="feu"><rect x="50" y="490" width="120" height="150" rx="8" fill="#1a0a06"/><rect x="68" y="630" width="84" height="8" rx="3" fill="#3a1a0a"/><g class="cn-fire"><path d="M70 640 Q80 560 110 520 Q104 570 130 548 Q150 590 150 640Z" fill="#ff7a1a"/><path d="M84 640 Q92 590 110 566 Q110 600 126 590 Q136 615 134 640Z" fill="#ffd23f"/></g><g class="eg-etinc"></g>${hit(48, 486, 124, 156)}</g>${[40, 90, 140]
              .map(
                (x, i) =>
                  `<g class="cn-egg" data-egg="chaus" data-i="${i}" data-x="${x + 9}"><g class="eg-chs"><g class="eg-surp" opacity="0">${[`<path d="M${x + 7} 446 v-14 q0 -5 5 -5 q5 0 5 5" stroke="#fff" stroke-width="3" fill="none"/><path d="M${x + 7} 446 v-14 q0 -5 5 -5 q5 0 5 5" stroke="#d8283c" stroke-width="3" stroke-dasharray="2.5 2.5" fill="none"/>`, `<rect x="${x + 4}" y="428" width="9" height="18" rx="3" fill="#fbf7ee" transform="rotate(-12 ${x + 8} 437)"/><path d="M${x + 6} 434 h5 M${x + 6} 438 h4" stroke="#c8507a" stroke-width=".8" transform="rotate(-12 ${x + 8} 437)"/>`, `<rect x="${x + 2}" y="430" width="14" height="13" fill="#2f6fd0"/><rect x="${x + 8}" y="430" width="2.4" height="13" fill="#ffd23f"/><path d="M${x + 9} 430 q-5 -6 -6 0 M${x + 9} 430 q5 -6 6 0" stroke="#ffd23f" stroke-width="1.6" fill="none"/>`][i]}</g><path d="M${x} 442 l18 0 l0 40 q0 14 -14 14 l-12 0 q-8 0 -8 -8 q0 -8 8 -8 l8 0Z" fill="${['#c0233a', '#2f8a4c', '#c0233a'][i]}"/><rect x="${x}" y="442" width="18" height="8" fill="#fff"/></g>${hit(x - 10, 426, 32, 72)}</g>`
              )
              .join(
                ''
              )}<g class="cn-egg eg-sap2" data-egg="sapin2"><g transform="translate(330 0)"><path d="M70 300 L130 640 L10 640Z" fill="#1d6b3c"/><path d="M70 300 L112 520 L28 520Z" fill="#23804a"/><path d="M70 300 L96 420 L44 420Z" fill="#2a9456"/><path d="M70 300 L130 640 L70 640Z" fill="#000" opacity=".1"/>${Array.from({ length: 16 }, (_, i) => `<circle class="cn-bulb eg-b${i % 4} b${i % 3}" cx="${(70 + Math.sin(i * 2.1) * (14 + i * 3.2)).toFixed(0)}" cy="${(340 + i * 18).toFixed(0)}" r="5" fill="${['#ff4f6b', '#ffd23f', '#5cd6ff'][i % 3]}"/>`).join('')}<g class="eg-etoile"><circle cx="70" cy="294" r="16" fill="#ffd23f" opacity=".0" class="eg-eglow"/><path d="M70 278 l4.6 9.4 10.4 1.5 -7.5 7.3 1.8 10.3 -9.3 -4.9 -9.3 4.9 1.8 -10.3 -7.5 -7.3 10.4 -1.5z" fill="#ffd23f" stroke="#d9a520" stroke-width="1"/></g><rect x="58" y="640" width="24" height="26" fill="#5a3218"/></g>${hit(340, 272, 140, 396)}</g>`
          )
        ],
        [
          0.8,
          sv(
            `<rect x="0" y="660" width="${W}" height="240" fill="#5a3218"/>${Array.from({ length: 8 }, (_, i) => `<line x1="${i * 64}" y1="660" x2="${i * 64 - 40}" y2="900" stroke="#4a2810" stroke-width="3"/>`).join('')}<rect x="0" y="660" width="${W}" height="4" fill="#000" opacity=".2"/><g class="cn-egg" data-egg="tapis"><ellipse cx="240" cy="760" rx="210" ry="60" fill="#8a2a3a"/><ellipse cx="240" cy="760" rx="170" ry="44" fill="none" stroke="#e9b35a" stroke-width="4" stroke-dasharray="10 8"/><ellipse class="eg-bosse" cx="120" cy="756" rx="0" ry="0" fill="#a8384c"/><g class="eg-chat" transform="translate(448 778) scale(1 0)"><path d="M-14 0 q0 -22 14 -22 q14 0 14 22z" fill="#6a6f7a"/><path d="M-12 -16 l2 -12 l8 8z M12 -16 l-2 -12 l-8 8z" fill="#6a6f7a"/><path d="M-9.5 -20 l1.4 -6 l3.6 3.6z M9.5 -20 l-1.4 -6 l-3.6 3.6z" fill="#e8a0b0"/><ellipse cx="-5" cy="-12" rx="2.4" ry="3" fill="#c8f080"/><ellipse cx="5" cy="-12" rx="2.4" ry="3" fill="#c8f080"/><ellipse cx="-5" cy="-12" rx=".9" ry="2.4" fill="#111"/><ellipse cx="5" cy="-12" rx=".9" ry="2.4" fill="#111"/><path d="M-1.4 -7 h2.8 l-1.4 1.6z" fill="#e8a0b0"/><path d="M-4 -6 h-10 M-4 -4.6 h-9 M4 -6 h10 M4 -4.6 h9" stroke="#ddd" stroke-width=".6"/></g>${hit(30, 700, 420, 120)}</g>`
          )
        ]
      ]
    },
    audit: {
      bg: '#14161c',
      pt: { dust: 22 },
      L: [
        [
          0,
          sv(
            `<defs><linearGradient id="egAm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e444c"/><stop offset="1" stop-color="#4c535c"/></linearGradient><linearGradient id="egAv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#121820"/><stop offset=".55" stop-color="#0c1016"/><stop offset="1" stop-color="#1a222c"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#egAm)"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${i * 96 - 1}" y="0" width="2" height="${H}" fill="#363b43" opacity=".7"/>`).join('')}<rect x="0" y="470" width="${W}" height="${H - 470}" fill="#30353c"/><rect x="0" y="464" width="${W}" height="7" fill="#5c636d"/><rect x="0" y="471" width="${W}" height="3" fill="#000" opacity=".25"/><g class="cn-egg" data-egg="miroir"><rect x="62" y="222" width="336" height="196" rx="3" fill="#5a616b"/><rect x="62" y="222" width="336" height="4" fill="#7a828d"/><rect x="70" y="230" width="320" height="180" fill="url(#egAv)"/><path d="M88 248 L196 248 L124 396 L88 396Z" fill="#fff" opacity=".05"/><path d="M220 230 L262 230 L190 410 L150 410Z" fill="#fff" opacity=".03"/><ellipse cx="240" cy="270" rx="70" ry="12" fill="#fff3c4" opacity=".05"/><rect x="70" y="392" width="320" height="18" fill="#000" opacity=".2"/>${[
              [68, 228],
              [392, 228],
              [68, 412],
              [392, 412]
            ]
              .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#8a929c"/>`)
              .join('')}<g class="eg-buee" opacity="0"><rect x="76" y="236" width="308" height="168" fill="#cfd8e4" opacity=".2"/><ellipse cx="230" cy="322" rx="120" ry="70" fill="#e8eef6" opacity=".16"/></g><g class="eg-mcoeur" fill="none" stroke="#eef4fa" stroke-width="3" stroke-linecap="round" opacity="0"><path pathLength="1" d="M230 382 C186 352 166 328 176 304 C184 284 214 284 230 308 C246 284 276 284 284 304 C294 328 274 352 230 382Z"/><path pathLength="1" d="M216 312 q-12 -1 -12 10 q0 11 12 10"/><path pathLength="1" d="M224 323 h10 M229 318 v10"/><path pathLength="1" d="M239 312 l6 20 l6 -20"/></g>${hit(60, 220, 340, 200)}</g><g class="cn-egg" data-egg="camera" transform="translate(0 52)"><path d="M418 226 v10 h14" stroke="#2a2e36" stroke-width="3" fill="none"/><rect x="402" y="206" width="30" height="20" rx="3" fill="#2a2e36"/><rect x="402" y="206" width="30" height="4" rx="2" fill="#3c424c"/><rect x="395" y="211" width="9" height="10" rx="2" fill="#20242a"/><circle class="eg-lens" cx="397" cy="216" r="4.4" fill="#111" stroke="#4a5060" stroke-width="1.2"/><circle cx="396" cy="215" r="1.2" fill="#5a6a8a"/><circle cx="426" cy="212" r="3" fill="#ff2a3a" class="cn-led"/><g class="eg-rec" opacity="0"><rect x="372" y="184" width="46" height="15" rx="3" fill="#000" opacity=".6"/><text x="395" y="195" text-anchor="middle" font-size="9" font-weight="800" fill="#ff3a4a" font-family="system-ui">REC ●</text></g>${hit(388, 180, 52, 62)}</g><rect x="146" y="428" width="168" height="22" rx="3" fill="#8a929c"/><rect x="148" y="430" width="164" height="18" rx="2" fill="#b8c0ca"/><text x="230" y="442.6" text-anchor="middle" font-family="Georgia" font-size="9" font-weight="700" fill="#2a2e36" letter-spacing=".4">SALLE D'AUDITION N°2</text><circle cx="153" cy="439" r="1.2" fill="#5a616b"/><circle cx="307" cy="439" r="1.2" fill="#5a616b"/>`
          )
        ],
        [
          0.45,
          sv(
            `<defs><linearGradient id="egCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".3"/><stop offset="1" stop-color="#fff3c4" stop-opacity=".04"/></linearGradient><linearGradient id="egSol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2e35"/><stop offset="1" stop-color="#1c1f24"/></linearGradient></defs><rect x="0" y="600" width="${W}" height="${H - 600}" fill="url(#egSol)"/><rect x="0" y="596" width="${W}" height="6" fill="#23272d"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${240 + (i - 4) * 40} 602 L${240 + (i - 4) * 120} ${H}" stroke="#30353c" stroke-width="1.4"/>`).join('')}${[640, 700, 790].map(y => `<path d="M0 ${y} H${W}" stroke="#30353c" stroke-width="1.4"/>`).join('')}<g transform="translate(240 0)"><rect x="-34" y="566" width="68" height="52" rx="5" fill="#3a3f47"/><rect x="-34" y="566" width="68" height="5" rx="2" fill="#4c525b"/><rect x="-30" y="574" width="60" height="38" rx="3" fill="#2c3036"/><rect x="-36" y="566" width="4" height="96" fill="#6a7078"/><rect x="32" y="566" width="4" height="96" fill="#6a7078"/></g><g class="cn-egg" data-egg="lampe"><g class="eg-lmp"><g class="cn-lamp"><line x1="240" y1="0" x2="240" y2="272" stroke="#1a1a1a" stroke-width="3"/><path d="M200 300 L280 300 L420 700 L60 700Z" fill="url(#egCone)"/><path d="M232 268 h16 v6 h-16z" fill="#1e2228"/><path d="M200 300 L280 300 L262 272 L218 272Z" fill="#2e333b"/><path d="M218 272 L262 272 L266 278 L214 278Z" fill="#4a505a"/><ellipse cx="240" cy="301" rx="40" ry="6" fill="#fff6d0"/><ellipse cx="240" cy="303" rx="22" ry="3" fill="#ffffff"/></g></g>${hit(194, 240, 92, 70)}</g>`
          )
        ],
        [
          0.8,
          sv(
            `<defs><linearGradient id="egTab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a9098"/><stop offset="1" stop-color="#a6acb4"/></linearGradient></defs><path d="M72 650 H408 L420 668 H60Z" fill="url(#egTab)"/><ellipse cx="240" cy="660" rx="120" ry="7" fill="#fff6d0" opacity=".18"/><rect x="60" y="668" width="360" height="12" fill="#6e747c"/><rect x="60" y="668" width="360" height="2" fill="#b8bec6"/><rect x="60" y="680" width="360" height="4" fill="#000" opacity=".3"/>${[84, 384].map(x => `<rect x="${x}" y="684" width="12" height="216" fill="#5e646c"/><rect x="${x}" y="684" width="4" height="216" fill="#7a8088"/>`).join('')}<g transform="translate(130 658)"><ellipse cx="0" cy="2" rx="9" ry="2.2" fill="#000" opacity=".3"/><rect x="-3" y="-2" width="6" height="4" fill="#6a7078"/><ellipse cx="0" cy="-5" rx="7" ry="5" fill="none" stroke="#c9d1dc" stroke-width="2.2"/></g><g class="cn-egg" data-egg="dossier"><ellipse cx="240" cy="661" rx="70" ry="2.4" fill="#000" opacity=".3"/><g class="eg-pho"><rect x="222" y="624" width="34" height="32" fill="#fbfaf6" transform="rotate(-4 240 640)"/><image href="${SCENEMED.cadre}" x="225" y="626" width="28" height="24" preserveAspectRatio="xMidYMid slice" transform="rotate(-4 240 640)"/></g><g transform="translate(170 620)"><rect x="0" y="0" width="140" height="40" fill="#e9d29a" stroke="#a8874f" transform="rotate(-4 70 20)"/><rect x="0" y="0" width="140" height="6" fill="#d9bf80" transform="rotate(-4 70 20)"/><text x="70" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#7a1f33" transform="rotate(-4 70 20)">DOSSIER 24</text><rect x="104" y="28" width="26" height="8" fill="none" stroke="#d8283c" stroke-width="1.2" transform="rotate(-4 70 20)"/><text x="117" y="34.4" text-anchor="middle" font-size="5" font-weight="800" fill="#d8283c" transform="rotate(-4 70 20)">URGENT</text></g>${hit(166, 610, 150, 56)}</g><g class="cn-egg" data-egg="gobelet"><ellipse cx="341" cy="661" rx="13" ry="2" fill="#000" opacity=".3"/><g class="eg-gob"><path d="M329 630 h24 l-3.4 30 h-17.2z" fill="#f4f4f4"/><path d="M345 630 h8 l-3.4 30 h-6z" fill="#d6d8de"/><path d="M329 630 h24 l-.4 4 h-23.2z" fill="#dcdce2"/><ellipse cx="341" cy="630" rx="12" ry="2" fill="#bcd4e6"/></g>${hit(322, 620, 38, 46)}</g>`
          )
        ]
      ]
    },
    ecully: {
      bg: '#0a1020',
      pt: { rain: 80 },
      L: [
        [
          0,
          sv(
            `<defs><linearGradient id="cnEs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b18"/><stop offset="1" stop-color="#26335a"/></linearGradient><radialGradient id="egLune"><stop offset="0" stop-color="#f2f0e0" stop-opacity=".35"/><stop offset="1" stop-color="#f2f0e0" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#cnEs)"/>${stars(30)}<circle cx="390" cy="150" r="70" fill="url(#egLune)"/><circle cx="390" cy="150" r="26" fill="#f2f0e0" opacity=".9"/><circle cx="382" cy="144" r="5" fill="#d8d4c0" opacity=".5"/><path d="M0 560 Q90 500 190 530 Q300 480 480 520 V${H} H0Z" fill="#1c2644"/><path d="M0 560 Q90 500 190 530 Q300 480 480 520 L480 528 Q300 490 190 538 Q90 508 0 568Z" fill="#c9d4e8" opacity=".6"/>${[30, 70, 118, 160, 410, 440].map((x, i) => `<rect x="${x}" y="${530 + (i % 3) * 8}" width="3" height="3" fill="#ffd98a" class="cn-win d${i % 3}"/>`).join('')}`
          )
        ],
        [
          0.45,
          sv(
            `<defs><linearGradient id="egMur" x1="0" x2="1"><stop offset="0" stop-color="#f3e7cf"/><stop offset="1" stop-color="#dccbaa"/></linearGradient><linearGradient id="egToit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a4232"/><stop offset="1" stop-color="#7a2e22"/></linearGradient><clipPath id="egPig"><path d="M40 390 L210 270 L380 390Z"/></clipPath></defs><rect x="292" y="282" width="26" height="60" fill="#8a6a5a"/><rect x="288" y="278" width="34" height="8" fill="#6e5244"/><path d="M286 279 q19 -10 38 0 v3 h-38z" fill="#f4f8ff"/><g class="cn-smoke">${[0, 1, 2].map(i => `<circle cx="305" cy="268" r="${5 + i * 2}" fill="#c9d1dc" opacity=".35" style="animation-delay:${i * 1.1}s"/>`).join('')}</g><rect x="60" y="380" width="300" height="290" fill="url(#egMur)"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i % 2 ? 60 : 60}" y="${392 + i * 34}" width="${i % 2 ? 18 : 26}" height="30" fill="#e2d2b2" stroke="#cdb994" stroke-width="1"/><rect x="${i % 2 ? 342 : 334}" y="${392 + i * 34}" width="${i % 2 ? 18 : 26}" height="30" fill="#e2d2b2" stroke="#cdb994" stroke-width="1"/>`).join('')}<path d="M40 390 L210 270 L380 390Z" fill="url(#egToit)"/><g clip-path="url(#egPig)" stroke="#6a2618" stroke-width="1.2" opacity=".6">${Array.from({ length: 9 }, (_, i) => `<path d="M30 ${284 + i * 13} H390"/>`).join('')}${Array.from({ length: 30 }, (_, i) => `<path d="M${40 + (i % 15) * 24 + (Math.floor(i / 15) % 2) * 12} ${330 + Math.floor(i / 15) * 26} v13"/>`).join('')}</g><circle cx="210" cy="338" r="13" fill="#5a2a1e"/><circle cx="210" cy="338" r="10" fill="#ffcf6a" class="cn-win"/><path d="M200 338 h20 M210 328 v20" stroke="#5a2a1e" stroke-width="2"/><path d="M36 393 L210 266 L384 393 L376 398 L210 279 L44 398Z" fill="#fff"/><path d="M44 398 L210 279 L376 398" stroke="#dfe8f4" stroke-width="3" fill="none"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${70 + i * 25} 398 l2.4 ${6 + (i % 3) * 4} l2.4 -${6 + (i % 3) * 4}z" fill="#e8f2ff"/>`).join('')}<rect x="60" y="398" width="300" height="6" fill="#000" opacity=".12"/><rect x="82" y="426" width="14" height="62" rx="1" fill="#4a7a8a"/><rect x="152" y="426" width="14" height="62" rx="1" fill="#4a7a8a"/>${[0, 1, 2, 3].map(i => `<path d="M84 ${434 + i * 14} h10 M154 ${434 + i * 14} h10" stroke="#3a6272" stroke-width="1.4"/>`).join('')}<rect x="92" y="426" width="64" height="68" fill="#7a5a3a"/><rect class="cn-win" x="96" y="430" width="56" height="60" fill="#ffcf6a"/><path d="M96 430 q14 22 2 60 h-2z M152 430 q-14 22 -2 60 h2z" fill="#e88a8a" opacity=".55"/><path d="M124 430 v60 M96 460 h56" stroke="#7a5a3a" stroke-width="3"/><g class="cn-egg" data-egg="garage"><rect x="250" y="440" width="96" height="230" fill="#1e1a18"/><g transform="translate(298 0)"><ellipse cx="0" cy="641" rx="44" ry="3" fill="#000" opacity=".5"/><path d="M-38 638 v-20 q0 -6 6 -8 l12 -3 l8 -14 h26 l10 14 l10 3 q6 2 6 8 v20z" fill="#c8283c"/><path d="M-16 606 l6 -11 h22 l7 11z" fill="#9fc3dc"/><rect x="-2" y="595" width="2" height="12" fill="#c8283c"/><circle cx="-24" cy="638" r="7" fill="#1a1a1a"/><circle cx="22" cy="638" r="7" fill="#1a1a1a"/><circle cx="-24" cy="638" r="3" fill="#888"/><circle cx="22" cy="638" r="3" fill="#888"/><rect x="-4" y="586" width="8" height="52" fill="#ffd23f" opacity=".9"/><path d="M0 588 q-16 -14 -18 -2 q2 8 18 2z M0 588 q16 -14 18 -2 q-2 8 -18 2z" fill="#ffd23f" stroke="#d9a520" stroke-width="1"/><circle cx="0" cy="588" r="3.4" fill="#d9a520"/></g><g class="eg-gp"><rect x="250" y="440" width="96" height="230" fill="#8a95a3"/>${Array.from({ length: 8 }, (_, i) => `<rect x="250" y="${440 + i * 26}" width="96" height="26" fill="url(#cnGar)"/><rect x="250" y="${464 + i * 26}" width="96" height="2" fill="#6a7482"/>`).join('')}<rect x="288" y="${452 + 6 * 26 + 8}" width="20" height="4" rx="2" fill="#5a6472"/></g><defs><linearGradient id="cnGar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa5b3"/><stop offset="1" stop-color="#7f8a98"/></linearGradient></defs><rect x="244" y="434" width="108" height="8" fill="#d6c8ac"/><rect x="244" y="434" width="6" height="236" fill="#d6c8ac"/><rect x="346" y="434" width="6" height="236" fill="#d6c8ac"/>${hit(244, 430, 108, 216)}</g><g class="cn-egg" data-egg="porte"><ellipse class="eg-halo2" cx="205" cy="560" rx="62" ry="92" fill="#ffe08a" opacity="0"/><rect x="162" y="492" width="66" height="8" rx="1" fill="#d6c8ac"/><rect x="164" y="500" width="62" height="170" fill="#d6c8ac"/><rect x="170" y="500" width="50" height="170" fill="#6a321c"/><rect x="175" y="540" width="17" height="50" rx="2" fill="none" stroke="#4e2412" stroke-width="2"/><rect x="198" y="540" width="17" height="50" rx="2" fill="none" stroke="#4e2412" stroke-width="2"/><rect x="175" y="600" width="17" height="56" rx="2" fill="none" stroke="#4e2412" stroke-width="2"/><rect x="198" y="600" width="17" height="56" rx="2" fill="none" stroke="#4e2412" stroke-width="2"/><rect x="180" y="508" width="30" height="22" rx="10" fill="#2a1408"/><rect class="eg-vit" x="180" y="508" width="30" height="22" rx="10" fill="#ffd98a" opacity="0"/><circle cx="212" cy="596" r="2.8" fill="#d9b45f"/><g transform="translate(195 558)"><circle r="13" fill="none" stroke="#1f6b3a" stroke-width="7"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${(13 * Math.cos(i * 0.628)).toFixed(1)}" cy="${(13 * Math.sin(i * 0.628)).toFixed(1)}" r="1.8" fill="${['#d8283c', '#ffd23f'][i % 2]}"/>`).join('')}<path d="M-5 12 l5 -4 5 4 -2 8 -3 -5 -3 5z" fill="#d8283c"/></g><rect x="231" y="500" width="8" height="12" rx="2" fill="#3a3a3a"/><circle class="eg-ampoule" cx="235" cy="515" r="3.6" fill="#7a7a6a"/>${hit(160, 488, 82, 184)}</g>${guirl(60, 400, 360, 400, 10, 14)}<g class="cn-egg" data-egg="arbre"><path d="M400 670 L400 470 M380 500 L420 470 M400 520 L428 494 M400 560 L372 534 M386 488 L374 476 M412 478 L418 462" stroke="#3a2a20" stroke-width="6" stroke-linecap="round"/><path d="M400 670 L400 470" stroke="#2a1e16" stroke-width="2" opacity=".5"/><path d="M378 498 l42 -29 M398 518 l30 -25 M374 533 l26 26" stroke="#f4f8ff" stroke-width="2.4" stroke-linecap="round" opacity=".9" transform="translate(0 -3)"/><g transform="translate(416 491)"><ellipse cx="0" cy="-8" rx="7.4" ry="9.4" fill="#6a5040"/><ellipse cx="0" cy="-5" rx="4.6" ry="5.6" fill="#a8906a"/><path d="M-6.4 -15 l-1.4 -5 l4 2.6z M6.4 -15 l1.4 -5 l-4 2.6z" fill="#6a5040"/><path class="eg-yf" d="M-5.4 -11.4 q2 1.4 4 0 M1.4 -11.4 q2 1.4 4 0" stroke="#2a1a10" stroke-width="1" fill="none"/><g class="eg-yo" opacity="0"><circle cx="-3.4" cy="-11.4" r="2.8" fill="#ffd23f"/><circle cx="3.4" cy="-11.4" r="2.8" fill="#ffd23f"/><circle cx="-3.4" cy="-11.4" r="1.3" fill="#111"/><circle cx="3.4" cy="-11.4" r="1.3" fill="#111"/></g><path d="M-1 -8.6 l1 1.8 1 -1.8z" fill="#e0a040"/><path d="M-3 0 v2 M3 0 v2" stroke="#e0a040" stroke-width="1.2"/></g>${hit(366, 456, 70, 214)}</g>`
          )
        ],
        [
          0.8,
          sv(
            `${ground(640, '#e8eef8', '#d2dcec')}<path d="M168 668 L222 668 L250 ${H} L140 ${H}Z" fill="#c7d2e4" opacity=".7"/>${[[176, 690], [206, 712], [180, 744], [212, 780], [184, 820]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="#aebbd2"/>`).join('')}<rect x="183" y="672" width="26" height="6" rx="2" fill="#7a3a2a"/>${[[60, 690, 1.1], [110, 700, 0.9], [330, 690, 1], [374, 702, 1.2]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="26" ry="18" fill="#2f5a3a"/><ellipse cx="-10" cy="-6" rx="14" ry="10" fill="#3a6a44"/><path d="M-24 -6 q12 -16 26 -12 q12 -6 22 8 q-10 -4 -22 0 q-14 -4 -26 4z" fill="#f4f8ff"/></g>`).join('')}<g transform="translate(250 666)"><rect x="-2" y="0" width="5" height="40" fill="#5a4030"/><rect x="-14" y="-14" width="28" height="18" rx="9" fill="#c8283c"/><path d="M-15 -8 q15 -14 30 0" fill="#f4f8ff"/><rect x="12" y="-12" width="2" height="10" fill="#ffd23f"/></g>`
          )
        ]
      ]
    },
    fac: {
      bg: '#dfe8ee',
      pt: { dust: 12 },
      L: [
        [
          0,
          sv(
            `<rect width="${W}" height="${H}" fill="#e7eef2"/><rect x="0" y="0" width="${W}" height="80" fill="#cfdbe2"/>${Array.from({ length: 4 }, (_, i) => {
              const x = 30 + i * 112;
              return `<g class="cn-egg" data-egg="fenfac" data-i="${i}"><defs><clipPath id="egFf${i}"><rect x="${x}" y="226" width="90" height="84"/></clipPath></defs><rect x="${x}" y="226" width="90" height="84" fill="#9fc3dc" stroke="#fff" stroke-width="6"/><path d="M${x + 10} 232 h22 l-22 34z" fill="#fff" opacity=".25"/><line x1="${x + 45}" y1="226" x2="${x + 45}" y2="310" stroke="#fff" stroke-width="3"/><g class="eg-flk" clip-path="url(#egFf${i})"></g><rect x="${x - 6}" y="310" width="102" height="6" fill="#fff"/>${hit(x - 4, 222, 98, 96)}</g>`;
            }).join('')}<g class="cn-egg" data-egg="panneau"><rect x="40" y="326" width="400" height="114" rx="6" fill="#2a3440"/><rect x="47" y="333" width="386" height="100" rx="4" fill="none" stroke="#3e4a58" stroke-width="2"/><text class="eg-ptx" x="240" y="390" text-anchor="middle" font-family="Georgia" font-size="16" fill="#e7eef2">FACULTÉ DE PHARMACIE · ROCKEFELLER</text><text class="eg-craie" x="240" y="392" text-anchor="middle" font-family="EgMain, 'Bradley Hand', cursive" font-size="30" fill="#f4f6f8"></text><rect x="384" y="425" width="24" height="5" rx="2" fill="#f4f6f8"/>${hit(36, 322, 408, 122)}</g>${guirl(10, 96, 470, 96, 12, 20)}`
          )
        ],
        [
          0.45,
          sv(
            `<rect x="0" y="560" width="${W}" height="40" fill="#f2f6f8"/><rect x="0" y="560" width="${W}" height="3" fill="#dfe8ee"/><rect x="0" y="600" width="${W}" height="20" fill="#2a3440"/>${[60, 110, 160, 300, 350, 400]
              .map(
                (x, i) =>
                  `<g class="cn-egg" data-egg="tube" data-i="${i}"><ellipse cx="${x + 9}" cy="560.5" rx="11" ry="1.6" fill="#000" opacity=".15"/><rect x="${x}" y="${510 - (i % 3) * 10}" width="18" height="${50 + (i % 3) * 10}" rx="4" fill="#cfe6ff" stroke="#7aa0c0"/><rect class="eg-liq" x="${x + 2}" y="${530 - (i % 3) * 10}" width="14" height="${28 + (i % 3) * 10}" fill="${['#ff8fb8', '#7be08a', '#ffd34d'][i % 3]}" opacity=".7"/><rect x="${x + 3.5}" y="${514 - (i % 3) * 10}" width="2.6" height="${40 + (i % 3) * 10}" rx="1.3" fill="#fff" opacity=".5"/><g class="eg-bul"></g>${hit(x - 5, 500 - (i % 3) * 10 - 10, 28, 72 + (i % 3) * 10)}</g>`
              )
              .join(
                ''
              )}<g class="cn-egg" data-egg="erlen"><ellipse cx="245" cy="560.5" rx="28" ry="2" fill="#000" opacity=".15"/><path d="M220 560 l18 -60 h14 l18 60z" fill="#e9f2f8" stroke="#7aa0c0"/><path class="eg-eliq" d="M226 560 l7.6 -25 h22.8 l7.6 25z" fill="#b48cff" opacity=".7"/><path d="M238 500 h14" stroke="#7aa0c0" stroke-width="2"/><g class="eg-fum"></g>${hit(212, 480, 66, 84)}</g>`
          )
        ],
        [
          0.8,
          sv(
            `<rect x="0" y="700" width="${W}" height="200" fill="#c7d3db"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${i * 70}" y="700" width="2" height="200" fill="#b0bec8"/>`).join('')}`
          )
        ]
      ]
    },
    pharma: {
      bg: '#1a0e0a',
      pt: { dust: 16 },
      L: [
        [0, sv(`<rect width="${W}" height="${H}" fill="#2a1a14"/>${facade(-10, 500, 620, '#3a2a22', 5)}`)],
        [
          0.45,
          sv(
            `<rect x="30" y="300" width="420" height="400" fill="#4a2414"/><path d="M20 300 L460 300 L440 260 L40 260Z" fill="#7a1f33"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${40 + i * 38} 300 q19 26 38 0" fill="${i % 2 ? '#f3e2b0' : '#7a1f33'}"/>`).join('')}<text x="240" y="290" text-anchor="middle" font-family="Georgia" font-size="22" font-weight="700" fill="#f3e2b0">PHARMACIE</text><rect x="52" y="334" width="376" height="242" fill="#2e140a"/><rect x="60" y="340" width="360" height="230" fill="#ffe6b0" opacity=".9" class="cn-win"/><rect x="60" y="340" width="360" height="12" fill="#000" opacity=".12"/><g class="cn-egg" data-egg="croix"><path d="M226 340 V368 M254 340 V368" stroke="#5a3a2a" stroke-width="1"/><ellipse cx="240" cy="394" rx="44" ry="40" fill="#2fd06b" opacity=".18"/><g class="eg-crx"><rect x="230" y="368" width="20" height="54" rx="2" fill="#2fd06b"/><rect x="213" y="385" width="54" height="20" rx="2" fill="#2fd06b"/><rect x="232" y="370" width="16" height="50" fill="#5cf08f" opacity=".5"/><rect x="215" y="387" width="50" height="16" fill="#5cf08f" opacity=".5"/></g><rect class="eg-cfd" x="215" y="387" width="50" height="16" fill="#0f5a2a" opacity="0"/><text class="eg-ctx" x="240" y="399.4" text-anchor="middle" font-family="'Courier New', monospace" font-size="10" font-weight="800" fill="#b8ffcc"></text>${hit(208, 362, 64, 66)}</g>${pharmaRayon(466, [[70, 'b', '#d8457a'], [92, 'f', '#4aa3d8'], [112, 'b', '#f2f2f2', '#2fa35a'], [140, 'p', '#f2c94c'], [164, 'f', '#9b6bd8'], [186, 'b', '#4aa3d8'], [214, 'p', '#f2f2f2'], [240, 'f', '#2fa35a'], [262, 'b', '#f2a65a'], [292, 'f', '#d8457a'], [314, 'b', '#f2f2f2', '#d8283c'], [342, 'p', '#7ad1c8'], [366, 'b', '#9b6bd8'], [394, 'f', '#f2c94c']])}<rect x="60" y="466" width="360" height="6" fill="#c9a66b"/><rect x="60" y="472" width="360" height="3" fill="#000" opacity=".18"/>${pharmaRayon(560, [[72, 'p', '#f2f2f2'], [98, 'b', '#4aa3d8'], [124, 'f', '#d8457a'], [148, 'b', '#f2c94c', '#2fa35a'], [176, 'f', '#7ad1c8'], [198, 'p', '#f2a65a'], [266, 'f', '#9b6bd8'], [290, 'b', '#f2f2f2', '#2fa35a'], [318, 'p', '#d8457a'], [344, 'f', '#4aa3d8'], [368, 'b', '#f2c94c'], [396, 'f', '#2fa35a']])}<rect x="60" y="560" width="360" height="10" fill="#c9a66b"/><rect x="30" y="576" width="420" height="124" fill="#3a1d10"/><rect x="30" y="576" width="420" height="5" fill="#5a3220"/><rect x="48" y="594" width="168" height="90" fill="none" stroke="#5a3220" stroke-width="3"/><rect x="264" y="594" width="168" height="90" fill="none" stroke="#5a3220" stroke-width="3"/><rect x="206" y="620" width="68" height="20" rx="2" fill="#c9a66b"/><text x="240" y="634" text-anchor="middle" font-family="Georgia" font-size="11" fill="#4a2414">Reyrieux</text>${guirl(30, 300, 450, 300, 12, 16)}`
          )
        ],
        [
          0.8,
          sv(`<rect x="0" y="700" width="${W}" height="200" fill="#d7dde8"/><rect x="0" y="700" width="${W}" height="8" fill="#aab4c4"/>`)
        ]
      ]
    },
    disco: {
      bg: '#14061f',
      pt: { spark: 40 },
      L: [
        [
          0,
          sv(
            `<defs><radialGradient id="cnDg" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#7b3ab6"/><stop offset=".6" stop-color="#2a0f45"/><stop offset="1" stop-color="#0c0414"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#cnDg)"/>`
          )
        ],
        [
          0.1,
          sv(
            `<g class="cn-beams" style="transform-origin:240px 90px">${['#ff3df2', '#3dd5ff', '#ffe03d', '#7dff6a', '#ff7a3d', '#9b7bff'].map((c, i) => `<path d="M240 90 L${-200 + i * 170} 900 L${-120 + i * 170} 900Z" fill="${c}" opacity=".16"/>`).join('')}</g>`
          )
        ],
        [
          0.3,
          sv(
            `<line x1="240" y1="0" x2="240" y2="40" stroke="#aaa" stroke-width="3"/><defs><clipPath id="cnDb"><circle cx="240" cy="90" r="50"/></clipPath></defs><g class="cn-ball" style="transform-origin:240px 90px"><circle cx="240" cy="90" r="50" fill="#c9c9d6"/><g clip-path="url(#cnDb)">${Array.from({ length: 7 }, (_, r) => Array.from({ length: 7 }, (_, k) => `<rect x="${198 + k * 12}" y="${48 + r * 12}" width="11" height="11" fill="${(r + k) % 3 ? '#e8e8f4' : '#8a8aa0'}"/>`).join('')).join('')}</g><circle cx="240" cy="90" r="50" fill="none" stroke="#fff" stroke-width="2"/></g><circle cx="222" cy="72" r="8" fill="#fff" opacity=".9" class="cn-tw"/>`,
            '0 0 480 900',
            'xMidYMin slice'
          )
        ],
        [
          0.7,
          sv(
            `<g class="cn-floor">${Array.from({ length: 6 }, (_, r) => Array.from({ length: 8 }, (_, k) => `<path d="M${k * 60 - r * 30 + r * 0} ${650 + r * 42} l60 0 l${8 + r * 6} 42 l-60 0Z" fill="${['#ff3df2', '#3dd5ff', '#ffe03d', '#7dff6a'][(r + k) % 4]}" class="cn-tile t${(r * 3 + k) % 4}"/>`).join('')).join('')}</g>`
          )
        ]
      ]
    },
    pizza: {
      bg: '#3a1a16',
      pt: { dust: 20 },
      L: [
        [
          0,
          sv(`<defs><linearGradient id="cnPw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a18"/><stop offset=".5" stop-color="#6e3426"/><stop offset="1" stop-color="#4a2220"/></linearGradient><linearGradient id="cnPn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#081430"/><stop offset="1" stop-color="#2a3a6a"/></linearGradient><radialGradient id="cnPl" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#cnPw)"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 36}" y="0" width="18" height="${H}" fill="#ffffff" opacity=".035"/>`).join('')}<rect x="0" y="560" width="${W}" height="16" fill="#2a1410" opacity=".6"/>
    <rect x="34" y="160" width="182" height="240" rx="6" fill="#2a1410"/><rect x="46" y="172" width="158" height="216" fill="url(#cnPn)"/><circle class="cn-tw" cx="86" cy="250" r="1.2" fill="#fff" style="animation-delay:1.8s"/><circle class="cn-tw" cx="142" cy="197" r="0.8" fill="#fff" style="animation-delay:2.5s"/><circle class="cn-tw" cx="89" cy="216" r="1.8" fill="#fff" style="animation-delay:1.4s"/><circle class="cn-tw" cx="172" cy="242" r="1.4" fill="#fff" style="animation-delay:0.5s"/><circle class="cn-tw" cx="143" cy="285" r="1.3" fill="#fff" style="animation-delay:2.2s"/><circle class="cn-tw" cx="149" cy="197" r="1.6" fill="#fff" style="animation-delay:1.8s"/><circle class="cn-tw" cx="95" cy="193" r="1.7" fill="#fff" style="animation-delay:1.4s"/><circle class="cn-tw" cx="156" cy="287" r="1.5" fill="#fff" style="animation-delay:2.8s"/><circle class="cn-tw" cx="109" cy="278" r="1.2" fill="#fff" style="animation-delay:2.8s"/><circle class="cn-tw" cx="179" cy="201" r="0.9" fill="#fff" style="animation-delay:0.7s"/><circle class="cn-tw" cx="191" cy="238" r="1.4" fill="#fff" style="animation-delay:0.9s"/><circle class="cn-tw" cx="125" cy="232" r="1.2" fill="#fff" style="animation-delay:1.8s"/><circle class="cn-tw" cx="136" cy="289" r="1.5" fill="#fff" style="animation-delay:2.8s"/><circle class="cn-tw" cx="175" cy="299" r="1.5" fill="#fff" style="animation-delay:0.5s"/><path d="M46 340 Q90 300 130 312 Q170 296 204 318 L204 388 L46 388Z" fill="#0e1830"/><g fill="#ffd98a"><rect x="150" y="292" width="26" height="14"/><rect x="147" y="284" width="5" height="22"/><rect x="174" y="284" width="5" height="22"/></g><ellipse cx="163" cy="300" rx="26" ry="14" fill="#ffd98a" opacity=".25"/><path d="M118 318 L116 286 L119 286 L118 272 L120 272 L121 286 L124 286Z" fill="#6a7aa0"/><circle class="cn-tw" cx="119.5" cy="270" r="1.6" fill="#ff4d6d"/><rect x="50" y="313" width="12" height="60" fill="#14213f"/><rect class="cn-win d0" x="53" y="346" width="3" height="4" fill="#ffd36b"/><rect x="64" y="310" width="12" height="60" fill="#14213f"/><rect class="cn-win d1" x="67" y="339" width="3" height="4" fill="#ffd36b"/><rect x="78" y="312" width="12" height="60" fill="#14213f"/><rect class="cn-win d2" x="81" y="338" width="3" height="4" fill="#ffd36b"/><rect x="92" y="322" width="12" height="60" fill="#14213f"/><rect class="cn-win d0" x="95" y="353" width="3" height="4" fill="#ffd36b"/><rect x="106" y="318" width="12" height="60" fill="#14213f"/><rect class="cn-win d1" x="109" y="336" width="3" height="4" fill="#ffd36b"/><rect x="120" y="334" width="12" height="60" fill="#14213f"/><rect class="cn-win d2" x="123" y="336" width="3" height="4" fill="#ffd36b"/><rect x="134" y="314" width="12" height="60" fill="#14213f"/><rect class="cn-win d0" x="137" y="338" width="3" height="4" fill="#ffd36b"/><rect x="148" y="332" width="12" height="60" fill="#14213f"/><rect class="cn-win d1" x="151" y="347" width="3" height="4" fill="#ffd36b"/><rect x="162" y="337" width="12" height="60" fill="#14213f"/><rect class="cn-win d2" x="165" y="354" width="3" height="4" fill="#ffd36b"/><rect x="176" y="325" width="12" height="60" fill="#14213f"/><rect class="cn-win d0" x="179" y="336" width="3" height="4" fill="#ffd36b"/><rect x="190" y="325" width="12" height="60" fill="#14213f"/><rect class="cn-win d1" x="193" y="354" width="3" height="4" fill="#ffd36b"/><rect x="122" y="172" width="6" height="216" fill="#2a1410"/><rect x="46" y="276" width="158" height="6" fill="#2a1410"/>
    <path d="M24 150 Q40 270 30 410 L64 410 Q58 280 70 150Z" fill="#8a1f28"/><path d="M226 150 Q210 270 220 410 L186 410 Q192 280 180 150Z" fill="#8a1f28"/><rect x="16" y="144" width="218" height="10" rx="5" fill="#c9a640"/>
    <g transform="translate(300 160) rotate(4)"><rect x="-6" y="-6" width="128" height="104" fill="#c9a640"/><rect width="116" height="92" fill="#fff6e6"/><rect x="8" y="8" width="100" height="62" fill="#2a3a6a"/><circle cx="58" cy="40" r="14" fill="#ffcf4a" opacity=".9"/><path d="M8 70 Q40 50 70 62 Q90 54 108 66 L108 70Z" fill="#14213f"/><text x="58" y="86" text-anchor="middle" font-family="Caveat,cursive" font-size="13" fill="#7a3b12">nous ♥</text></g>
    ${guirl(10, 110, 470, 110, 15, 46)}
    <path d="M240 0 L240 96" stroke="#1a1010" stroke-width="3"/><path d="M196 140 L284 140 L262 96 L218 96Z" fill="#1f1a18"/><path d="M196 140 L284 140" stroke="#c9a640" stroke-width="4"/><path d="M196 140 L284 140 L470 620 L10 620Z" fill="url(#cnPl)" opacity=".7"/><ellipse cx="240" cy="142" rx="22" ry="7" fill="#fff3c0" class="cn-win"/>`)
        ],
        [
          0.45,
          sv(`${pine(70, 660, 0.9, '#1b4a3a')}${Array.from({ length: 8 }, (_, i) => `<circle class="cn-bulb b${i % 3}" cx="${48 + (i % 4) * 14}" cy="${560 + i * 11}" r="4" fill="${['#ff4f6b', '#ffd23f', '#5cd6ff'][i % 3]}"/>`).join('')}<path d="M70 560 l5 -14 l5 14 l-14 -8 h18z" fill="#ffd23f"/>
    <rect x="330" y="470" width="160" height="22" rx="3" fill="#a8743c"/><rect x="336" y="492" width="150" height="160" fill="#5a3424"/><rect x="346" y="505" width="62" height="130" rx="3" fill="#4a2a1c"/><rect x="414" y="505" width="62" height="130" rx="3" fill="#4a2a1c"/><circle cx="400" cy="570" r="3" fill="#c9a640"/><circle cx="420" cy="570" r="3" fill="#c9a640"/>
    ${[0, 1, 2].map(i => `<g transform="translate(${350 + i * 3} ${448 - i * 16})"><rect width="84" height="16" rx="2" fill="#d6a868"/><rect y="0" width="84" height="4" fill="#e8c48a"/><circle cx="42" cy="9" r="5" fill="#c62f3a"/></g>`).join('')}
    <path d="M452 470 L452 418 Q452 404 460 400 L460 384 L468 384 L468 400 Q476 404 476 418 L476 470Z" fill="#1f4a2e"/><rect x="455" y="430" width="18" height="18" fill="#f3e2b0"/>`)
        ],
        [
          0.8,
          sv(`<path d="M90 610 L390 610 L470 900 L10 900Z" fill="#8a1f28"/><path d="M90 610 L120 610 L108 637 L74 637Z" fill="#fbf3e6"/><path d="M120 610 L150 610 L141 637 L108 637Z" fill="#c62f3a"/><path d="M150 610 L180 610 L174 637 L141 637Z" fill="#fbf3e6"/><path d="M180 610 L210 610 L207 637 L174 637Z" fill="#c62f3a"/><path d="M210 610 L240 610 L240 637 L207 637Z" fill="#fbf3e6"/><path d="M240 610 L270 610 L273 637 L240 637Z" fill="#c62f3a"/><path d="M270 610 L300 610 L306 637 L273 637Z" fill="#fbf3e6"/><path d="M300 610 L330 610 L339 637 L306 637Z" fill="#c62f3a"/><path d="M330 610 L360 610 L372 637 L339 637Z" fill="#fbf3e6"/><path d="M360 610 L390 610 L406 637 L372 637Z" fill="#c62f3a"/><path d="M74 637 L108 637 L92 669 L55 669Z" fill="#c62f3a"/><path d="M108 637 L141 637 L129 669 L92 669Z" fill="#fbf3e6"/><path d="M141 637 L174 637 L166 669 L129 669Z" fill="#c62f3a"/><path d="M174 637 L207 637 L203 669 L166 669Z" fill="#fbf3e6"/><path d="M207 637 L240 637 L240 669 L203 669Z" fill="#c62f3a"/><path d="M240 637 L273 637 L277 669 L240 669Z" fill="#fbf3e6"/><path d="M273 637 L306 637 L314 669 L277 669Z" fill="#c62f3a"/><path d="M306 637 L339 637 L351 669 L314 669Z" fill="#fbf3e6"/><path d="M339 637 L372 637 L388 669 L351 669Z" fill="#c62f3a"/><path d="M372 637 L406 637 L425 669 L388 669Z" fill="#fbf3e6"/><path d="M55 669 L92 669 L76 704 L35 704Z" fill="#fbf3e6"/><path d="M92 669 L129 669 L117 704 L76 704Z" fill="#c62f3a"/><path d="M129 669 L166 669 L158 704 L117 704Z" fill="#fbf3e6"/><path d="M166 669 L203 669 L199 704 L158 704Z" fill="#c62f3a"/><path d="M203 669 L240 669 L240 704 L199 704Z" fill="#fbf3e6"/><path d="M240 669 L277 669 L281 704 L240 704Z" fill="#c62f3a"/><path d="M277 669 L314 669 L322 704 L281 704Z" fill="#fbf3e6"/><path d="M314 669 L351 669 L363 704 L322 704Z" fill="#c62f3a"/><path d="M351 669 L388 669 L404 704 L363 704Z" fill="#fbf3e6"/><path d="M388 669 L425 669 L445 704 L404 704Z" fill="#c62f3a"/><path d="M35 704 L76 704 L59 741 L13 741Z" fill="#c62f3a"/><path d="M76 704 L117 704 L104 741 L59 741Z" fill="#fbf3e6"/><path d="M117 704 L158 704 L149 741 L104 741Z" fill="#c62f3a"/><path d="M158 704 L199 704 L195 741 L149 741Z" fill="#fbf3e6"/><path d="M199 704 L240 704 L240 741 L195 741Z" fill="#c62f3a"/><path d="M240 704 L281 704 L285 741 L240 741Z" fill="#fbf3e6"/><path d="M281 704 L322 704 L331 741 L285 741Z" fill="#c62f3a"/><path d="M322 704 L363 704 L376 741 L331 741Z" fill="#fbf3e6"/><path d="M363 704 L404 704 L421 741 L376 741Z" fill="#c62f3a"/><path d="M404 704 L445 704 L467 741 L421 741Z" fill="#fbf3e6"/><path d="M13 741 L59 741 L41 779 L-9 779Z" fill="#fbf3e6"/><path d="M59 741 L104 741 L91 779 L41 779Z" fill="#c62f3a"/><path d="M104 741 L149 741 L140 779 L91 779Z" fill="#fbf3e6"/><path d="M149 741 L195 741 L190 779 L140 779Z" fill="#c62f3a"/><path d="M195 741 L240 741 L240 779 L190 779Z" fill="#fbf3e6"/><path d="M240 741 L285 741 L290 779 L240 779Z" fill="#c62f3a"/><path d="M285 741 L331 741 L340 779 L290 779Z" fill="#fbf3e6"/><path d="M331 741 L376 741 L389 779 L340 779Z" fill="#c62f3a"/><path d="M376 741 L421 741 L439 779 L389 779Z" fill="#fbf3e6"/><path d="M421 741 L467 741 L489 779 L439 779Z" fill="#c62f3a"/><path d="M-9 779 L41 779 L22 818 L-32 818Z" fill="#c62f3a"/><path d="M41 779 L91 779 L77 818 L22 818Z" fill="#fbf3e6"/><path d="M91 779 L140 779 L131 818 L77 818Z" fill="#c62f3a"/><path d="M140 779 L190 779 L186 818 L131 818Z" fill="#fbf3e6"/><path d="M190 779 L240 779 L240 818 L186 818Z" fill="#c62f3a"/><path d="M240 779 L290 779 L294 818 L240 818Z" fill="#fbf3e6"/><path d="M290 779 L340 779 L349 818 L294 818Z" fill="#c62f3a"/><path d="M340 779 L389 779 L403 818 L349 818Z" fill="#fbf3e6"/><path d="M389 779 L439 779 L458 818 L403 818Z" fill="#c62f3a"/><path d="M439 779 L489 779 L512 818 L458 818Z" fill="#fbf3e6"/><path d="M-32 818 L22 818 L3 859 L-56 859Z" fill="#fbf3e6"/><path d="M22 818 L77 818 L63 859 L3 859Z" fill="#c62f3a"/><path d="M77 818 L131 818 L122 859 L63 859Z" fill="#fbf3e6"/><path d="M131 818 L186 818 L181 859 L122 859Z" fill="#c62f3a"/><path d="M186 818 L240 818 L240 859 L181 859Z" fill="#fbf3e6"/><path d="M240 818 L294 818 L299 859 L240 859Z" fill="#c62f3a"/><path d="M294 818 L349 818 L358 859 L299 859Z" fill="#fbf3e6"/><path d="M349 818 L403 818 L417 859 L358 859Z" fill="#c62f3a"/><path d="M403 818 L458 818 L477 859 L417 859Z" fill="#fbf3e6"/><path d="M458 818 L512 818 L536 859 L477 859Z" fill="#c62f3a"/><path d="M-56 859 L3 859 L-16 900 L-80 900Z" fill="#c62f3a"/><path d="M3 859 L63 859 L48 900 L-16 900Z" fill="#fbf3e6"/><path d="M63 859 L122 859 L112 900 L48 900Z" fill="#c62f3a"/><path d="M122 859 L181 859 L176 900 L112 900Z" fill="#fbf3e6"/><path d="M181 859 L240 859 L240 900 L176 900Z" fill="#c62f3a"/><path d="M240 859 L299 859 L304 900 L240 900Z" fill="#fbf3e6"/><path d="M299 859 L358 859 L368 900 L304 900Z" fill="#c62f3a"/><path d="M358 859 L417 859 L432 900 L368 900Z" fill="#fbf3e6"/><path d="M417 859 L477 859 L496 900 L432 900Z" fill="#c62f3a"/><path d="M477 859 L536 859 L560 900 L496 900Z" fill="#fbf3e6"/><path d="M90 610 L390 610" stroke="#fff" stroke-width="3" opacity=".4"/>
    <ellipse cx="150" cy="700" rx="56" ry="16" fill="#fff" opacity=".95"/><ellipse cx="150" cy="700" rx="40" ry="10" fill="#f3ece0"/><ellipse cx="330" cy="700" rx="56" ry="16" fill="#fff" opacity=".95"/><ellipse cx="330" cy="700" rx="40" ry="10" fill="#f3ece0"/>
    <g transform="translate(240 690)"><ellipse cx="0" cy="6" rx="22" ry="6" fill="#c9a640"/><rect x="-7" y="-46" width="14" height="50" rx="3" fill="#fffaf0"/><ellipse class="cn-win" cx="0" cy="-56" rx="6" ry="11" fill="#ffcf4a"/><ellipse cx="0" cy="-54" rx="3" ry="6" fill="#fff6d0"/><circle cx="0" cy="-54" r="34" fill="#ffcf4a" opacity=".16"/></g>
    ${[190, 290].map(x => `<g transform="translate(${x} 662)"><path d="M-12 -30 Q-14 -6 0 -2 Q14 -6 12 -30Z" fill="#ffffff55" stroke="#fff" stroke-width="1.5"/><path d="M-11 -16 Q0 -8 11 -16 Q12 -6 0 -3 Q-12 -6 -11 -16Z" fill="#8a1f3a"/><rect x="-1" y="-2" width="2" height="18" fill="#fff"/><ellipse cx="0" cy="16" rx="9" ry="3" fill="#fff"/></g>`).join('')}`)
        ]
      ]
    }
  };

  SC.lab = SC.pole;
  /* ---------- personnages dessinés ---------- */
  const mouth = (x, y, w) =>
    `<path class="m0" d="M${x - w} ${y} Q${x} ${y + w * 0.9} ${x + w} ${y}" fill="none" stroke="#5a1a1a" stroke-width="3" stroke-linecap="round"/><ellipse class="m1" cx="${x}" cy="${y + w * 0.35}" rx="${w * 0.7}" ry="${w * 0.55}" fill="#5a1a1a"/>`;
  const eyes = (x1, x2, y, r, col) =>
    `<g class="cn-eye">${[x1, x2].map(x => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="${col || '#1a1a2a'}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.38}" fill="#fff"/>`).join('')}</g>`;
  const ELF = sv(
    `<g class="cn-body"><path d="M40 150 l-2 9 h18 l0 -9Z M64 150 l0 9 h18 l-2 -9Z" fill="#17171d"/><rect x="44" y="126" width="12" height="26" fill="#2b2f3d"/><rect x="64" y="126" width="12" height="26" fill="#2b2f3d"/><path d="M28 136 L35 96 Q60 87 85 96 L92 136Z" fill="#c9a66b"/><path d="M60 98 L50 136 M60 98 L70 136" stroke="#a8874f" stroke-width="2"/><path d="M53 95 L60 113 L67 95Z" fill="#f2f2f2"/><path d="M58.5 97 L60 120 L61.5 97Z" fill="#7a1f33"/><rect x="30" y="116" width="60" height="5" fill="#a8874f"/><rect x="69" y="103" width="10" height="8" rx="1.5" fill="#ffd23f" stroke="#a8874f"/><g class="cn-arm"><path d="M83 100 Q99 104 99 88" stroke="#c9a66b" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="99" cy="86" r="6" fill="#f0c7a4"/><rect x="92" y="70" width="13" height="13" rx="2" fill="#fff" stroke="#5a5a5a"/><path d="M105 73 q6 3 0 7" stroke="#5a5a5a" stroke-width="1.6" fill="none"/><path d="M96 66 q2 -5 0 -9 M101 66 q2 -5 0 -9" stroke="#fff" stroke-width="1.4" fill="none" opacity=".7"/></g><path d="M37 100 Q23 112 27 124" stroke="#c9a66b" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="28" cy="126" r="6" fill="#f0c7a4"/>
  <rect x="55" y="84" width="10" height="11" fill="#e2b18e"/><ellipse cx="38" cy="68" rx="4" ry="6" fill="#e2b18e"/><ellipse cx="82" cy="68" rx="4" ry="6" fill="#e2b18e"/><ellipse cx="60" cy="66" rx="22" ry="24" fill="#f0c7a4"/><path d="M38 62 Q37 40 60 39 Q83 40 82 62 Q79 49 60 49 Q42 49 38 62Z" fill="#6e6e72"/><path d="M45 57 h11 M64 57 h11" stroke="#4a4a4e" stroke-width="3.2" stroke-linecap="round"/>${eyes(51, 69, 64, 3.2)}<path d="M60 66 q5 8 -2 9" stroke="#c99a7a" stroke-width="2" fill="none"/><path d="M46 78 Q53 72 60 76 Q67 72 74 78 Q67 83 60 80 Q53 83 46 78Z" fill="#59595d"/>${mouth(60, 85, 5)}</g>`,
    '0 0 120 160',
    'xMidYMax meet'
  );
  const BOSS = {
    '🧥': [
      'La silhouette',
      sv(
        `<g class="cn-body"><path d="M26 178 Q26 112 70 104 Q114 112 114 178Z" fill="#1c1f2a"/><path d="M44 52 Q44 20 70 18 Q96 20 96 52 L100 104 Q70 118 40 104Z" fill="#232735"/><ellipse cx="70" cy="66" rx="18" ry="24" fill="#07080c"/><path d="M54 100 L50 130 M86 100 L90 130" stroke="#2c3142" stroke-width="2" fill="none"/><path d="M40 150 h28 v14 h-28Z M72 150 h28 v14 h-28Z" fill="#161922"/><path d="M48 30 Q60 26 66 40" stroke="#3a4156" stroke-width="2" fill="none" opacity=".7"/></g>`,
        '0 0 140 180',
        'xMidYMax meet'
      )
    ]
  };
  /* l'ombre : silhouette de fumée animée (SVG autonome pour une <img>) */
  const SHADOW =
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 253"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f40"/><stop offset="1" stop-color="#0b0d14"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#9fc4ff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g><animateTransform attributeName="transform" type="rotate" values="-1.2 110 253;1.2 110 253;-1.2 110 253" dur="5s" repeatCount="indefinite"/><path d="M30 253 Q28 150 110 132 Q192 150 190 253Z" fill="url(#g)"/><path d="M64 70 Q62 18 110 14 Q158 18 156 70 L166 140 Q110 162 54 140Z" fill="url(#g)"/><ellipse cx="110" cy="92" rx="30" ry="40" fill="#030407"/><path d="M80 140 L74 200 M140 140 L146 200" stroke="#3a4156" stroke-width="3" fill="none"/><path d="M60 40 Q90 20 120 30" stroke="url(#w)" stroke-width="10" fill="none"/><path d="M40 170 Q110 150 180 170" stroke="url(#w)" stroke-width="14" fill="none"/></g></svg>`
    );
  /* ---------- sons synthétisés ---------- */
  const ac = () => {
    try {
      if (S.sound === false) return null;
      const A = window.__voxAC || (window.__voxAC = new (window.AudioContext || window.webkitAudioContext)());
      if (A.state == 'suspended') A.resume();
      return A;
    } catch (_) {
      return null;
    }
  };
  let NB = null;
  const noise = A => {
    if (NB) return NB;
    const n = A.sampleRate * 1.5,
      b = A.createBuffer(1, n, A.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return (NB = b);
  };
  const nz = (A, t, dur, f1, f2, q, vol, type) => {
    const s = A.createBufferSource(),
      f = A.createBiquadFilter(),
      g = A.createGain();
    s.buffer = noise(A);
    f.type = type || 'bandpass';
    f.Q.value = q || 1;
    f.frequency.setValueAtTime(f1, t);
    if (f2) f.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(A.destination);
    s.start(t, rnd(0, 1));
    s.stop(t + dur + 0.05);
  };
  const tn = (A, t, f, dur, type, vol, f2) => {
    const o = A.createOscillator(),
      g = A.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.08, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(A.destination);
    o.start(t);
    o.stop(t + dur + 0.05);
  };
  const SND = {
    whoosh: (A, t) => nz(A, t, 0.45, 300, 2400, 0.8, 0.18),
    swish: (A, t) => nz(A, t, 0.25, 1200, 4000, 1.2, 0.06),
    thud: (A, t) => {
      tn(A, t, 130, 0.3, 'sine', 0.25, 45);
      nz(A, t, 0.12, 200, 80, 1, 0.12, 'lowpass');
    },
    crack: (A, t) => {
      nz(A, t, 0.18, 2500, 600, 0.6, 0.5, 'highpass');
      tn(A, t, 90, 0.35, 'sine', 0.3, 40);
      nz(A, t + 0.08, 0.3, 900, 300, 0.8, 0.25);
    },
    pop: (A, t) => tn(A, t, 520, 0.12, 'sine', 0.12, 1200),
    ding: (A, t) => {
      [880, 1320, 1760].forEach((f, i) => tn(A, t + i * 0.06, f, 0.9, 'triangle', 0.07));
      nz(A, t, 0.6, 6000, 9000, 2, 0.03);
    },
    magic: (A, t) => {
      [0, 4, 7, 12, 16, 19].forEach((s, i) => tn(A, t + i * 0.05, 660 * Math.pow(2, s / 12), 0.5, 'sine', 0.05));
    },
    stamp: (A, t) => {
      tn(A, t, 180, 0.18, 'square', 0.08, 60);
      nz(A, t, 0.08, 1500, 400, 1, 0.2);
    },
    drone: (A, t) => {
      tn(A, t, 62, 1.6, 'sawtooth', 0.05, 48);
      tn(A, t, 93, 1.6, 'sine', 0.06, 70);
      nz(A, t, 1.2, 300, 120, 4, 0.05);
    },
    steps: (A, t) => {
      for (let i = 0; i < 5; i++) nz(A, t + i * 0.16, 0.07, 500, 300, 2, 0.18, 'lowpass');
    },
    engine: (A, t) => {
      tn(A, t, 55, 1.1, 'sawtooth', 0.06, 90);
      nz(A, t, 1, 200, 500, 3, 0.06);
      for (let i = 0; i < 2; i++) {
        tn(A, t + 1 + i * 0.28, 70, 0.12, 'square', 0.08, 40);
      }
    },
    splash: (A, t) => {
      nz(A, t, 0.7, 1800, 300, 0.6, 0.35, 'lowpass');
      tn(A, t, 300, 0.25, 'sine', 0.1, 90);
    },
    sneeze: (A, t) => {
      nz(A, t, 0.12, 1200, 1800, 3, 0.08);
      nz(A, t + 0.35, 0.35, 3000, 1200, 0.7, 0.3);
    },
    click: (A, t) => tn(A, t, 1800, 0.04, 'square', 0.08),
    paper: (A, t) => {
      for (let i = 0; i < 10; i++) nz(A, t + i * 0.05, 0.05, 3000, 2000, 2, 0.06);
    },
    door: (A, t) => {
      tn(A, t, 220, 0.5, 'sawtooth', 0.03, 320);
      nz(A, t, 0.4, 600, 1400, 2, 0.06);
    },
    fanfare: (A, t) => {
      [
        [0, 523],
        [0.12, 659],
        [0.24, 784],
        [0.36, 1047],
        [0.6, 1047]
      ].forEach(([d, f]) => {
        tn(A, t + d, f, d < 0.5 ? 0.18 : 0.7, 'square', 0.045);
        tn(A, t + d, f * 1.5, d < 0.5 ? 0.18 : 0.7, 'triangle', 0.03);
      });
    },
    sad: (A, t) => {
      [
        [0, 392],
        [0.3, 370],
        [0.6, 349],
        [0.9, 330]
      ].forEach(([d, f]) => tn(A, t + d, f, d < 0.8 ? 0.32 : 0.9, 'sawtooth', 0.035, d < 0.8 ? f : f * 0.92));
    }
  };
  const sfx = (n, d) => {
    const A = ac();
    if (!A || !SND[n]) return;
    try {
      SND[n](A, A.currentTime + (d || 0));
    } catch (_) {}
  };
  /* voix « charabia » : une syllabe chantée par lettre (voyelles imitées par des formants) */
  const FOR = { a: [800, 1250], e: [450, 1900], i: [300, 2300], o: [480, 850], u: [320, 1650] },
    VW = 'aeiou';
  const vowelOf = ch => {
    const c = ch.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    if (!/[a-z]/.test(c)) return null;
    if (VW.includes(c)) return c;
    if (c == 'y') return 'i';
    return VW[(c.charCodeAt(0) * 7) % 5];
  };
  const VOICE = { c: [330, 1.12], v: [150, 0.95], e: [440, 1.2], b: [125, 0.9], shadow: [105, 0.85], x: [210, 1] };
  const BOSSV = { '🧥': 95 };
  let lastV = -1;
  const blip = (w, j, ch, c) => {
    if (w == 'n' || !ch) return;
    const v = vowelOf(ch);
    if (!v) return;
    const A = ac();
    if (!A) return;
    const now = A.currentTime;
    if (now - lastV < 0.055) return;
    lastV = now;
    try {
      let base = VOICE[w] || VOICE.b,
        f0 = base[0];
      if (w == 'v' && c && c.querySelector('.vb-cv.st-shadow')) f0 = VOICE.shadow[0];
      if (w == 'b' && c && BOSSV[c.__boss]) f0 = BOSSV[c.__boss];
      if (w == 'b' && c && c.__person)
        f0 = { emma: 345, noemie: 385, edgar: 145, nora: 360, erika: 375, eya: 350, sandrine: 310, parents: 330 }[c.__person] || f0;
      const code = ch.charCodeAt(0),
        f = f0 * (1 + (((code * 13) % 7) - 3) * 0.035),
        [F1, F2] = FOR[v],
        k = base[1];
      const o = A.createOscillator(),
        g = A.createGain(),
        b1 = A.createBiquadFilter(),
        b2 = A.createBiquadFilter(),
        mx = A.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(f * 1.08, now);
      o.frequency.exponentialRampToValueAtTime(f * 0.94, now + 0.07);
      b1.type = b2.type = 'bandpass';
      b1.frequency.value = F1 * k;
      b2.frequency.value = F2 * k;
      b1.Q.value = 5;
      b2.Q.value = 7;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.55, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
      mx.gain.value = 0.6;
      o.connect(b1);
      o.connect(b2);
      b1.connect(g);
      b2.connect(g);
      g.connect(mx).connect(A.destination);
      o.start(now);
      o.stop(now + 0.09);
      if (/[sfzcj]/i.test(ch)) nz(A, now, 0.04, 4500, 6000, 2, 0.05);
    } catch (_) {}
  };
  /* ---------- particules ---------- */
  function parts(cv, cfg) {
    const x = cv.getContext('2d');
    let P = [],
      run = true;
    const R = () => {
      cv.width = cv.clientWidth;
      cv.height = cv.clientHeight;
    };
    R();
    const add = (k, n) => {
      for (let i = 0; i < n; i++) P.push({ k, x: Math.random(), y: Math.random(), z: rnd(0.4, 1), s: rnd(0, 6.28), v: rnd(0.5, 1) });
    };
    if (cfg.snow) add('snow', cfg.snow);
    if (cfg.embers) add('emb', cfg.embers);
    if (cfg.spark) add('spk', cfg.spark);
    if (cfg.hearts) add('hrt', cfg.hearts);
    if (cfg.dust) add('dst', cfg.dust);
    if (cfg.rain) add('rn', cfg.rain);
    const red = matchMedia('(prefers-reduced-motion:reduce)').matches;
    (function lp() {
      if (!run || !cv.isConnected) return;
      if (!cv.offsetParent) {
        setTimeout(() => requestAnimationFrame(lp), 400);
        return;
      }
      const w = cv.width,
        h = cv.height,
        sc = w / 400;
      x.clearRect(0, 0, w, h);
      const t = performance.now() / 1000;
      for (const p of P) {
        const z = p.z;
        if (p.k == 'snow') {
          p.y += 0.0012 * z * p.v;
          p.x += Math.sin(t * 0.8 + p.s) * 0.0006;
          if (p.y > 1.02) {
            p.y = -0.02;
            p.x = Math.random();
          }
          x.globalAlpha = 0.5 + z * 0.5;
          x.fillStyle = '#fff';
          x.beginPath();
          x.arc(p.x * w, p.y * h, (1 + z * 2.6) * sc, 0, 7);
          x.fill();
        } else if (p.k == 'emb') {
          p.y -= 0.0016 * p.v;
          p.x += Math.sin(t * 2 + p.s) * 0.0008;
          if (p.y < -0.02) {
            p.y = 1.02;
            p.x = rnd(0.05, 0.45);
          }
          x.globalAlpha = Math.max(0, Math.min(1, p.y)) * 0.9;
          x.fillStyle = p.s > 3 ? '#ffb03a' : '#ff6a1a';
          x.beginPath();
          x.arc(p.x * w, p.y * h, (1 + z * 2) * sc, 0, 7);
          x.fill();
        } else if (p.k == 'spk') {
          const a = (Math.sin(t * 3 + p.s * 5) + 1) / 2;
          x.globalAlpha = a;
          x.fillStyle = ['#ff3df2', '#3dd5ff', '#ffe03d', '#fff'][Math.floor(p.s) % 4];
          const r = (1 + z * 3) * sc;
          x.fillRect(p.x * w - r / 2, p.y * h * 0.75 - r / 2, r, r);
        } else if (p.k == 'hrt') {
          p.y -= 0.0011 * p.v;
          if (p.y < -0.05) {
            p.y = 1.05;
            p.x = Math.random();
          }
          x.globalAlpha = 0.75;
          x.font = `${(12 + z * 16) * sc}px serif`;
          x.fillText(p.s > 3 ? '💕' : '💗', p.x * w + Math.sin(t + p.s) * 10, p.y * h);
        } else if (p.k == 'rn') {
          p.y += 0.012 * p.v * (0.6 + z * 0.6);
          p.x -= 0.0018 * p.v;
          if (p.y > 1.02) {
            p.y = -0.04;
            p.x = Math.random() * 1.1;
          }
          x.globalAlpha = 0.25 + z * 0.45;
          x.strokeStyle = '#bcd3ff';
          x.lineWidth = (0.6 + z) * sc;
          x.beginPath();
          x.moveTo(p.x * w, p.y * h);
          x.lineTo(p.x * w - 3 * sc, p.y * h + (8 + z * 12) * sc);
          x.stroke();
        } else if (p.k == 'dst') {
          p.y += Math.sin(t * 0.5 + p.s) * 0.0004;
          p.x += 0.0003 * p.v;
          if (p.x > 1.02) p.x = -0.02;
          x.globalAlpha = 0.35 + 0.3 * Math.sin(t + p.s);
          x.fillStyle = '#fff6d8';
          x.beginPath();
          x.arc(p.x * w, p.y * h, (1 + z * 1.6) * sc, 0, 7);
          x.fill();
        }
      }
      x.globalAlpha = 1;
      if (!red) requestAnimationFrame(lp);
    })();
    return {
      stop() {
        run = false;
      }
    };
  }
  /* ---------- émotions sur les visages ---------- */
  const EMO = [
    ['angry', /😤|😠|💢|!!!/],
    ['shock', /😱|😳|\?!|!\?|CRAC|😨/],
    ['love', /💘|💖|❤|💕|t’aime/i],
    ['sad', /🥺|😢|😭|désolé/i],
    ['think', /🤔|Hmm|…\?/],
    ['happy', /😂|😁|😄|😇|😏|😋|😎|J’adore|🎉|😈/]
  ];
  const MARK = { angry: '💢', shock: '❗', love: '💗', sad: '💧', think: '❓', happy: '✨' };
  function mark(c, el, k) {
    if (!el || !el.isConnected) return;
    const a = el.getBoundingClientRect(),
      b = c.getBoundingClientRect();
    if (!a.width) return;
    const m = document.createElement('span');
    m.className = 'cn-mark ' + k;
    m.textContent = MARK[k];
    m.style.left = a.left - b.left + a.width * 0.82 + 'px';
    m.style.top = a.top - b.top + a.height * 0.06 + 'px';
    c.appendChild(m);
    setTimeout(() => m.remove(), 1600);
    if (k == 'love') {
      for (let i = 0; i < 5; i++) {
        const h = document.createElement('span');
        h.className = 'cn-mark rise';
        h.textContent = '💕';
        h.style.left = a.left - b.left + a.width * rnd(0.2, 0.8) + 'px';
        h.style.top = a.top - b.top + a.height * 0.3 + 'px';
        h.style.animationDelay = i * 0.15 + 's';
        c.appendChild(h);
        setTimeout(() => h.remove(), 2200);
      }
    }
  }
  function emote(c, el, t) {
    if (!el) return;
    const e = EMO.find(([k, r]) => r.test(t));
    ['angry', 'shock', 'love', 'sad', 'think', 'happy'].forEach(k => el.classList.remove('em-' + k));
    if (!e) return;
    void el.offsetWidth;
    el.classList.add('em-' + e[0]);
    mark(c, el, e[0]);
    setTimeout(() => el.classList.remove('em-' + e[0]), 1500);
  }
  /* ---------- mise en scène ---------- */
  const NAMES = { c: 'Célestine', e: 'Pépin' };
  /* ---------- 🥚 Secrets des scènes : objets du décor à toucher ----------
     EGGS[décor] = [[id, n° de la couche du décor (0 fond, 1 milieu, 2 devant), dessin SVG (viewBox 480×900)]].
     Le dessin est ajouté DANS la couche du décor (même profondeur, même lumière), avec une zone touchable (.cn-egg).
     Toucher ne fait pas avancer la scène. Trouvés : S.sEggs (compteur, succès « Œil de détective », note dans le suivi). */
  const EGGN = {
    cadre: 'le cadre de Pépin',
    mug: 'le café de Pépin',
    cal: 'le calendrier mural',
    postit: 'le post-it en cœur',
    radio: 'la radio',
    cv: '« C + V » à la fac',
    valentinol: 'le Valentinol',
    danse: 'la silhouette qui danse',
    pigeon: 'le pigeon à bonnet',
    valmiroir: 'Valentin derrière le miroir',
    chat: 'le chat de la grille d’aération',
    fichage: 'la photo de fichage de Pépin'
  };
  const EGGNB = Object.keys(EGGN).length;
  const omb = (cx, cy, rx, ry, o) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="${o || 0.28}"/>`;
  const mois = (y, m) => ({ deb: (new Date(y, m, 1).getDay() + 6) % 7, nb: new Date(y, m + 1, 0).getDate() });
  const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
  // vos dates, entourées dans l'agenda (mois de 0 à 11, année 2025)
  const AGENDA = [
    [2, [[10, 'Anniversaire d’Emma et Antoine : la première fois qu’on se voit 👀'], [31, 'Ton premier message 💬']]],
    [6, [[3, 'Le jour où tout a vraiment commencé ❤️']]],
    [11, [[24, 'Le bracelet au cœur rose 🎁']]]
  ];
  // le calendrier accroché au mur du commissariat (page de juillet 2025, le 3 entouré)
  const calMural = () => {
    const { deb, nb } = mois(2025, 6);
    let g = 'LMMJVSD'
      .split('')
      .map((l, i) => `<text x="${89.5 + i * 9.5}" y="369.5" font-size="3.4" text-anchor="middle" fill="#8a8578" font-weight="700">${l}</text>`)
      .join('');
    for (let d = 1; d <= nb; d++) {
      const i = deb + d - 1,
        x = 89.5 + (i % 7) * 9.5,
        y = 377 + Math.floor(i / 7) * 7.2;
      g += `<text x="${x}" y="${y}" font-size="4" text-anchor="middle" fill="${i % 7 > 4 ? '#a8303e' : '#55524c'}">${d}</text>`;
      if (d == 3) g += `<path d="M${x - 4.5} ${y - 0.6} c-.4 -3.8 8.6 -4.4 9 -.8 c.4 3.4 -8 4.2 -9.2 .8 c-.2 -.9 .4 -1.6 1.2 -2" fill="none" stroke="#c8283c" stroke-width=".85"/>`;
    }
    return g;
  };
  const coeur = (x, y, s) => `M${x} ${y} c${-10 * s} ${-7 * s} ${-14 * s} ${-12.5 * s} ${-11.5 * s} ${-18 * s} c${2 * s} ${-5 * s} ${9 * s} ${-5 * s} ${11.5 * s} ${0.5 * s} c${2.5 * s} ${-5.5 * s} ${9.5 * s} ${-5.5 * s} ${11.5 * s} ${-0.5 * s} c${2.5 * s} ${5.5 * s} ${-1.5 * s} ${11 * s} ${-11.5 * s} ${18 * s}z`;
  const CVP = `<path d="M196 591 c-9 -6 -14 -11 -12 -16 c1.6 -4.4 8 -4.6 12 .6 c4 -5.2 10.4 -5 12 -.6 c2 5 -3 10 -12 16z"/><path d="M192.6 577.4 q-3.2 -.3 -3.4 2.4 q-.1 2.8 3.2 2.6"/><path d="M194.8 580.2 h3.2 M196.4 578.6 v3.2"/><path d="M199.8 577.6 l1.5 4.6 l1.5 -4.6"/>`;
  const EGGS = {
    pole: [
      [
        0,
        `<g class="cn-egg" data-egg="cal" transform="translate(90 -22)"><path d="M120 305 L95 318 M120 305 L145 318" stroke="#141b28" stroke-width="1" fill="none"/><rect x="87" y="321" width="72" height="96" fill="#000" opacity=".26"/><rect x="84" y="318" width="72" height="96" rx="1.5" fill="#e9e3d3"/><rect x="84" y="318" width="72" height="37" fill="#22314f"/><circle cx="145" cy="327" r="3.6" fill="#efe9d2"/><circle cx="96" cy="325" r=".7" fill="#fff"/><circle cx="104" cy="331" r=".6" fill="#fff"/><circle cx="133" cy="323" r=".6" fill="#fff"/><path d="${coeur(119, 333, 0.32)}" fill="#e2709a"/><path d="M84 355 V346 Q100 337 116 340 Q134 334 156 344 V355Z" fill="#141d33"/><rect x="113" y="333" width="11" height="7" fill="#d9ccb0"/><rect x="112" y="330" width="2.4" height="4" fill="#d9ccb0"/><rect x="122.6" y="330" width="2.4" height="4" fill="#d9ccb0"/><rect x="117.6" y="329.2" width="1.8" height="4" fill="#e8c86a"/>${[93, 101, 128, 141, 149].map((x, i) => `<rect x="${x}" y="${349 - (i % 2) * 3}" width="1.4" height="1.6" fill="#ffd98a"/>`).join('')}<rect x="84" y="355" width="72" height="8.5" fill="#a8303e"/><text x="120" y="361.3" font-size="5.2" text-anchor="middle" fill="#f6efe0" font-weight="800" letter-spacing=".6">JUILLET 2025</text>${calMural()}<path d="M156 405 L147 414 L156 414Z" fill="#c9c2b0"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${89 + i * 8.6} 315.5 v5" stroke="#aeb4bf" stroke-width="1.3" stroke-linecap="round"/>`).join('')}<circle cx="120" cy="305" r="2.2" fill="#8a94a6"/>${hit(80, 300, 82, 118)}</g>`
      ],
      [
        1,
        `<defs><linearGradient id="egRb" x1="0" x2="1"><stop offset="0" stop-color="#a26c3c"/><stop offset=".55" stop-color="#7a4a24"/><stop offset="1" stop-color="#4c2c12"/></linearGradient></defs><g class="cn-egg eg-radio" data-egg="radio">${omb(63, 470.5, 24, 2.2, 0.35)}<path d="M42 470 V446 Q42 424 63 424 Q84 424 84 446 V470Z" fill="url(#egRb)" stroke="#3a2210" stroke-width="1.2"/><path d="M45 466 V447 Q45 428 60 426.4" stroke="#d0986a" stroke-width="1" fill="none" opacity=".55"/><path d="M48 456 V446 Q48 431 63 431 Q78 431 78 446 V456Z" fill="#2c1a0c"/><path class="eg-rglow" d="M48 456 V446 Q48 431 63 431 Q78 431 78 446 V456Z" fill="#ffb347" opacity="0"/>${[51, 55, 59, 63, 67, 71, 75].map(x => `<path d="M${x} 455.5 V${(446 - Math.sqrt(Math.max(0, 225 - (x - 63) ** 2)) * 0.97 + 1).toFixed(1)}" stroke="#b58a58" stroke-width="1.1"/>`).join('')}<rect class="eg-dial" x="52" y="459" width="22" height="5.6" rx="1.6" fill="#f2d48a"/>${[55, 59, 63, 67, 71].map(x => `<path d="M${x} 459.6 v1.6" stroke="#8a6a2a" stroke-width=".5"/>`).join('')}<path class="eg-needle" d="M60 459.4 v4.8" stroke="#c8283c" stroke-width=".8"/><circle cx="47.5" cy="466" r="2.7" fill="#d9b45f" stroke="#7a5a22" stroke-width=".7"/><circle cx="78.5" cy="466" r="2.7" fill="#d9b45f" stroke="#7a5a22" stroke-width=".7"/>${hit(36, 418, 54, 56)}</g>`
      ],
      [
        1,
        `<g class="cn-egg" data-egg="postit"><g transform="rotate(-7 381 536)"><path d="${coeur(382.4, 549.6, 1)}" fill="#000" opacity=".28"/><path d="${coeur(381, 548, 1)}" fill="#ee8cae"/><path d="M371 531 c1 -3.4 5.4 -4 8 -1" stroke="#f9bfd3" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M374.5 535.5 q2.5 -1.3 5 0 t5 0 M375.5 539.6 q2 -1 4 0 t4 0" stroke="#a8345e" stroke-width=".8" fill="none"/><path d="${coeur(385, 544.5, 0.13)}" fill="#a8345e"/></g>${hit(362, 516, 38, 38)}</g>`
      ],
      [
        2,
        `<defs><linearGradient id="egWd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c0915a"/><stop offset="1" stop-color="#6e4824"/></linearGradient><linearGradient id="egMg" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#ebebf1"/><stop offset="1" stop-color="#b3b6c4"/></linearGradient><filter id="egChaud"><feColorMatrix type="matrix" values=".96 .06 0 0 .02  .03 .9 .03 0 0  0 .05 .78 0 0  0 0 0 1 0"/></filter></defs><g class="cn-egg" data-egg="cadre" transform="translate(0 12)">${omb(190, 677, 21, 2.6, 0.34)}<path d="M199 676 L207 660" stroke="#3e2614" stroke-width="3" stroke-linecap="round"/><rect x="172" y="630" width="34" height="46" rx="1.5" fill="url(#egWd)" stroke="#4a2e14" stroke-width=".8"/><rect x="175" y="633" width="28" height="40" fill="#5e3c1c"/><rect x="176.2" y="634.2" width="25.6" height="37.6" fill="#efe5cf"/><image href="${SCENEMED.cadre}" x="177.4" y="635.4" width="23.2" height="30" preserveAspectRatio="xMidYMid slice" filter="url(#egChaud)"/><path d="M177.4 635.4 h11 l-11 16z" fill="#fff" opacity=".16"/>${hit(166, 624, 46, 58)}</g><g class="cn-egg" data-egg="mug" transform="translate(0 14)"><ellipse class="eg-mugo" cx="349" cy="677" rx="15" ry="2.5" fill="#000" opacity=".3"/><g class="eg-mug"><path d="M336 653 q-10 0 -10 8.5 q0 8.5 10 8.5" stroke="#d6d8e0" stroke-width="3.6" fill="none"/><path d="M336 648 h26 v23 q0 5 -5 5 h-16 q-5 0 -5 -5z" fill="url(#egMg)"/><ellipse cx="349" cy="648" rx="13" ry="2.6" fill="#f6f6fa"/><ellipse cx="349" cy="648.5" rx="10.8" ry="1.8" fill="#4a2810"/><path d="${coeur(349, 663.6, 0.34)}" fill="#d8283c"/><text x="349" y="671.4" font-size="4.6" font-weight="800" text-anchor="middle" fill="#2a3a6a" font-family="Georgia">N°1</text></g><g class="cn-smoke eg-vap">${[0, 1, 2].map(i => `<circle cx="349" cy="640" r="${4 + i * 2}" fill="#fff" opacity=".4" style="animation-delay:${i * 1.1}s"/>`).join('')}</g><g class="eg-cafe"></g>${hit(322, 630, 46, 50)}</g>`
      ]
    ],
    // salle d'audition : Valentin derrière le miroir, un chat dans la grille, la photo de fichage de Pépin jeune
    audit: [
      [
        0,
        `<g class="cn-egg" data-egg="valmiroir"><path d="M352 378 c-3 -1 -5 -6 -3 -9 c1 -2 3 -1 3 1 l1 -8 c0 -2 3 -2 3 0 l0 7 l1 -9 c0 -2 3 -2 3 0 l0 9 l1 -8 c0 -2 3 -2 3 0 l0 9 l1 -6 c0 -2 3 -2 3 0 l-1 10 c-1 4 -4 6 -8 6z" fill="#cfd8e4" opacity=".07"/><g class="eg-vs" opacity="0"><circle cx="346" cy="318" r="13" fill="#202a38" stroke="#4a5a74" stroke-width="1.2"/><path d="M322 410 q0 -38 24 -40 q24 2 24 40z" fill="#202a38" stroke="#4a5a74" stroke-width="1.2"/><path d="M338 312 q8 -10 18 -2" stroke="#4a5a74" stroke-width="3" fill="none"/><g class="eg-vbras"><path d="M366 386 q12 -16 14 -38" stroke="#202a38" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="380" cy="346" r="5" fill="#202a38" stroke="#4a5a74" stroke-width="1"/></g></g>${hit(318, 340, 72, 72)}</g><g class="cn-egg" data-egg="chat"><rect x="404" y="330" width="40" height="30" rx="2" fill="#15181d"/><g class="eg-yeux"><circle cx="418" cy="345" r="1.6" fill="#c8f080"/><circle cx="428" cy="345" r="1.6" fill="#c8f080"/></g><g class="eg-chat2" transform="translate(424 360) scale(0)"><path d="M-14 0 q0 -22 14 -22 q14 0 14 22z" fill="#d8893a"/><path d="M-12 -16 l2 -12 l8 8z M12 -16 l-2 -12 l-8 8z" fill="#d8893a"/><path d="M-4 -20 h8 M-6 -16 h12" stroke="#b8692a" stroke-width="1.4"/><ellipse cx="-5" cy="-11" rx="2.4" ry="3" fill="#c8f080"/><ellipse cx="5" cy="-11" rx="2.4" ry="3" fill="#c8f080"/><ellipse cx="-5" cy="-11" rx=".9" ry="2.4" fill="#111"/><ellipse cx="5" cy="-11" rx=".9" ry="2.4" fill="#111"/><path d="M-1.4 -6 h2.8 l-1.4 1.6z" fill="#e8a0b0"/><path d="M-4 -5 h-10 M4 -5 h10" stroke="#fff" stroke-width=".6"/></g><g class="eg-gril"><rect x="404" y="330" width="40" height="30" rx="2" fill="#2e333a"/>${Array.from({ length: 5 }, (_, i) => `<rect x="408" y="${334 + i * 5}" width="32" height="2" fill="#4a5058"/>`).join('')}<circle cx="407" cy="333" r="1" fill="#6a717c"/><circle cx="441" cy="357" r="1" fill="#6a717c"/></g>${hit(400, 326, 48, 38)}</g><g class="cn-egg" data-egg="fichage"><g transform="rotate(4 422 400)"><rect x="406" y="380" width="34" height="44" fill="#000" opacity=".25" transform="translate(2 2)"/><rect x="404" y="378" width="34" height="44" fill="#e8e2d2"/><rect x="407" y="381" width="28" height="30" fill="#9aa2ac"/>${[0, 1, 2, 3].map(i => `<path d="M407 ${385 + i * 7} h28" stroke="#b8c0ca" stroke-width=".6"/>`).join('')}<path d="M414 404 q7 -6 14 0 v7 h-14z" fill="#4a3a2a"/><circle cx="421" cy="395" r="5" fill="#e8b896"/><path d="M415 394 q-1 -8 6 -8 q7 0 6 8 l1 8 q-2 -4 -3 -7 q-4 -2 -8 0 q-1 3 -3 7z" fill="#6a4020"/><path d="M418 398 q3 1.4 6 0" stroke="#4a2a10" stroke-width="1.4" fill="none"/><rect x="412" y="405" width="18" height="5" fill="#222"/><text x="421" y="418" text-anchor="middle" font-size="3.4" font-family="Courier New" font-weight="700" fill="#333">N° 0042</text><circle cx="421" cy="379" r="1.8" fill="#d8283c"/></g>${hit(398, 372, 48, 56)}</g>`
      ]
    ],
    // « C + V » gravé sur la paillasse de la fac
    fac: [[1, `<g class="cn-egg" data-egg="cv"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#ffffff" stroke-width=".8" transform="translate(.5 .7)">${CVP}</g><g stroke="#9badba" stroke-width=".9">${CVP}</g><g class="eg-cvl" stroke="#ff5f9a" stroke-width="1.2" opacity="0">${CVP}</g></g>${hit(172, 560, 50, 40)}</g>`]],
    // la boîte de Valentinol, sur l'étagère de la vitrine
    pharma: [
      [
        1,
        `<g class="cn-egg" data-egg="valentinol">${omb(237, 561, 16, 1.8, 0.3)}<path d="M223 529 l6 -4 h20 l-6 4z" fill="#fff8ea"/><path d="M243 529 l6 -4 v31 l-6 4z" fill="#d8caa9"/><rect x="223" y="529" width="20" height="31" fill="#f8efdc"/><rect x="223" y="533" width="20" height="6.4" fill="#d8457a"/><path d="M243 533 l6 -4 v6.4 l-6 4z" fill="#a8345e"/><text x="233" y="537.6" font-size="3" font-weight="800" text-anchor="middle" fill="#fff" textLength="18" lengthAdjust="spacingAndGlyphs">VALENTINOL</text><path d="M233 543.4 v7.4 M229.3 547.1 h7.4" stroke="#2fa35a" stroke-width="2.4"/><text x="233" y="556.6" font-size="2.7" text-anchor="middle" fill="#7a1f33" font-weight="700">500 mg</text>${hit(216, 518, 38, 46)}</g>`
      ]
    ],
    // une fenêtre allumée de la rue, où une silhouette danse
    night: [
      [
        0,
        `<g class="cn-egg eg-fen" data-egg="danse"><rect x="228" y="344" width="18" height="30" rx="2" fill="#ffd27a"/>${['#ff5fa8', '#5fc8ff', '#b86bff'].map((f, i) => `<rect class="eg-dl d${i}" x="228" y="344" width="18" height="30" rx="2" fill="${f}" opacity="0"/>`).join('')}<g class="eg-s1" fill="#4a2438"><circle cx="237" cy="357" r="2.1"/><path d="M235.2 359.6 h3.6 l.9 7.4 h-1.6 l-.5 6 h-1 l-.6 -5.4 l-.6 5.4 h-1 l-.5 -6 h-1.6z"/></g><g class="eg-s2" fill="#4a2438"><circle cx="240.6" cy="357.6" r="2"/><path d="M238.9 360 h3.4 l1.4 7.2 h-6.2z M239.6 367 h1 l-.2 5.8 h-.8z M241.2 367 h1 l.2 5.8 h-.8z"/></g><path d="M228 344 h5 q-2.6 9 0 16 q-3 7 -1 14 h-4z" fill="#b8466e"/><path d="M246 344 h-5 q2.6 9 0 16 q3 7 1 14 h4z" fill="#b8466e"/><rect x="227" y="342.6" width="20" height="1.6" fill="#3a3040"/><rect x="227" y="373.6" width="20" height="1.8" fill="#3a4256"/>${hit(218, 334, 38, 48)}</g>`
      ]
    ],
    // un pigeon de Lyon à bonnet de Noël, sur le rebord de la fenêtre de la maison
    ecully: [
      [
        1,
        `<defs><linearGradient id="egPg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7b0c2"/><stop offset="1" stop-color="#788193"/></linearGradient></defs><path d="M90 490 h68 v5.4 h-68z" fill="#cdbf9f"/><path d="M90 495.4 h68 v1.4 h-68z" fill="#a8997a"/><path d="M89 490.6 q4 -3 9 -1 q6 -3 12 0 q7 -2 13 0 q6 -3 12 0 q7 -2 13 0 q5 -2 10 1z" fill="#f4f8ff"/><g class="cn-egg" data-egg="pigeon"><g class="eg-pigm">${omb(123, 490.4, 11, 1.5, 0.22)}<g class="eg-pig"><path d="M112.5 482 l-10.5 -2.6 l1.6 6.8z" fill="#4e5668"/><path d="M119 486 l-.6 4 M125 486 l.6 4" stroke="#d98a8a" stroke-width="1.3" stroke-linecap="round"/><ellipse cx="121" cy="481" rx="11" ry="7" fill="url(#egPg)"/><g class="eg-wing"><path d="M111 479 q9 -6 18 -1 q-7 7 -18 3z" fill="#7b8598"/><path d="M116 481 l7 -1 M117 483.4 l6 -.8" stroke="#3e4656" stroke-width="1.2"/></g><g class="eg-head"><ellipse cx="130" cy="475" rx="4.6" ry="5.4" fill="#5f8b78"/><ellipse cx="130.6" cy="476.6" rx="3.6" ry="3.4" fill="#8a5aa0" opacity=".55"/><circle cx="133" cy="469.5" r="4.2" fill="#a6afc0"/><circle cx="134.8" cy="468.8" r="1.05" fill="#ef8a2a"/><circle cx="135" cy="468.8" r=".5" fill="#111"/><path d="M137 469.6 l3.8 1 l-3.8 1.2z" fill="#3b3b44"/><circle cx="137.4" cy="469.2" r=".7" fill="#eee"/><path d="M129.2 467 q3 -9.5 10.5 -5.5 q-2.6 .8 -3.6 4.2z" fill="#c8283c"/><path d="M128.8 467.4 q4 -1.8 8.4 -.6" stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none"/><circle cx="140" cy="461.6" r="1.6" fill="#fff"/></g></g></g>${hit(102, 456, 44, 38)}</g>`
      ]
    ]
  };
  const POSTITS = [
    'Tu es ma plus belle enquête. 💕',
    'Je t’aime plus que la raclette. (Et c’est beaucoup.) 🧀',
    'Ton sourire, c’est ma pièce à conviction préférée. 😊',
    'Coupable d’être trop mignonne. 🚨',
    'Même Pépin trouve que tu es la meilleure détective.',
    'Pense à boire de l’eau et à me faire un câlin. 💧🤗',
    'Tu es la plus jolie personne de tout Lyon.',
    'Le meilleur moment de ma journée, c’est toi. ☀️',
    'Tu vas tout déchirer en pharma. 💊💪',
    'Merci d’être toi. Tout simplement. 💗',
    'J’ai de la chance de t’avoir. 🍀',
    'Tu es mon cœur rose préféré. 💖',
    'Ce soir, câlin obligatoire. C’est la loi.',
    'Rappel : tu es incroyable. 🌟',
    'Je suis fier de toi, tous les jours.',
    'Tu me fais rire comme personne. 😂',
    'Encore un jour de plus à t’aimer. ❤️',
    'Tu es mon endroit préféré.',
    'Avec toi, même la pluie de Lyon est jolie. 🌧️',
    'Tu as les plus beaux yeux (derrière les plus belles lunettes). 👓',
    'Je t’aime, mamour. 💕',
    'Plus que quelques cases… et toujours autant d’amour.',
    'Tu es mon plus beau cadeau de Noël. 🎁',
    'Joyeux Noël, mon amour. 🎄❤️'
  ];
  const NS = 'http://www.w3.org/2000/svg';
  const sEl = (t, a) => {
    const e = document.createElementNS(NS, t);
    for (const k in a) e.setAttribute(k, a[k]);
    return e;
  };
  // petite animation image par image (k va de 0 à 1)
  const tw = (ms, f, fin) => {
    const t0 = performance.now(),
      st = n => {
        const k = Math.min(1, (n - t0) / ms);
        f(k);
        if (k < 1) requestAnimationFrame(st);
        else if (fin) fin();
      };
    requestAnimationFrame(st);
  };
  // bruitages des secrets (synthétisés)
  const bruit = n => {
    const A = ac();
    if (!A) return;
    const t = A.currentTime;
    try {
      ({
        tinte: () => {
          tn(A, t, 2100, 0.08, 'triangle', 0.05);
          tn(A, t + 0.01, 3150, 0.06, 'sine', 0.03);
        },
        choc: () => {
          tn(A, t, 2400, 0.14, 'triangle', 0.07);
          tn(A, t, 180, 0.25, 'sine', 0.18, 70);
          nz(A, t, 0.12, 1800, 600, 0.8, 0.12);
        },
        verse: () => nz(A, t, 1.4, 700, 360, 2.5, 0.1),
        goutte: () => tn(A, t, 1300, 0.09, 'sine', 0.06, 520),
        rou: () => {
          tn(A, t, 310, 0.22, 'sine', 0.12, 250);
          tn(A, t + 0.26, 330, 0.32, 'sine', 0.12, 240);
          tn(A, t + 0.62, 300, 0.3, 'sine', 0.09, 230);
        },
        ailes: () => {
          for (let i = 0; i < 7; i++) nz(A, t + i * 0.085, 0.07, 900, 400, 1, 0.09);
        },
        tiroir: () => {
          nz(A, t, 0.3, 520, 240, 0.7, 0.13, 'lowpass');
          tn(A, t + 0.26, 90, 0.12, 'sine', 0.12);
        },
        sapin: () => {
          [1568, 2093, 2637, 2093].forEach((f, i) => tn(A, t + i * 0.07, f, 0.5, 'sine', 0.035));
          nz(A, t, 0.5, 3200, 1500, 1, 0.05);
        },
        machine: () => {
          nz(A, t, 1.6, 170, 260, 0.8, 0.14, 'lowpass');
          for (let i = 0; i < 7; i++) tn(A, t + 0.3 + i * 0.17, 260 + Math.random() * 220, 0.08, 'sine', 0.04, 140);
        },
        clac: () => {
          nz(A, t, 0.035, 3200, 1600, 1, 0.12, 'highpass');
          tn(A, t, 170, 0.04, 'square', 0.025);
        },
        retour: () => nz(A, t, 0.32, 1200, 4200, 1.5, 0.06),
        ding: () => {
          tn(A, t, 2637, 0.9, 'triangle', 0.06);
          tn(A, t, 3520, 0.6, 'sine', 0.03);
        },
        stores: () => {
          for (let i = 0; i < 9; i++) nz(A, t + i * 0.05, 0.035, 2600, 1800, 2, 0.06);
        },
        clink: () => {
          tn(A, t, 1800, 0.12, 'triangle', 0.05);
          tn(A, t + 0.05, 2400, 0.1, 'triangle', 0.04);
        },
        clonk: () => {
          tn(A, t, 220, 0.18, 'sine', 0.16, 120);
          nz(A, t, 0.08, 900, 400, 1, 0.1);
        },
        porte: () => tn(A, t, 150, 0.45, 'sawtooth', 0.02, 200),
        sifflet: () => {
          tn(A, t, 700, 0.32, 'sine', 0.12, 1700);
          tn(A, t + 0.32, 1700, 0.45, 'sine', 0.12, 420);
        },
        buee: () => nz(A, t, 1.2, 600, 300, 0.6, 0.06, 'lowpass'),
        rec: () => {
          tn(A, t, 880, 0.08, 'square', 0.03);
          nz(A, t + 0.05, 0.5, 1800, 2600, 4, 0.04);
        },
        grince: () => {
          tn(A, t, 320, 0.5, 'sawtooth', 0.015, 260);
          tn(A, t + 0.6, 300, 0.5, 'sawtooth', 0.012, 250);
        },
        bip: () => {
          tn(A, t, 1400, 0.12, 'square', 0.04);
          tn(A, t + 0.2, 1400, 0.12, 'square', 0.04);
          tn(A, t + 0.45, 160, 0.45, 'sawtooth', 0.06);
        },
        craie: () => nz(A, t, 0.06, 4200, 2400, 3, 0.04, 'highpass'),
        bulles: () => {
          for (let i = 0; i < 8; i++) tn(A, t + i * 0.09, 500 + Math.random() * 700, 0.06, 'sine', 0.04, 1400);
        },
        pouf: () => {
          nz(A, t, 0.5, 900, 200, 0.8, 0.16, 'lowpass');
          tn(A, t, 220, 0.2, 'sine', 0.1, 90);
        },
        hop: () => tn(A, t, 400, 0.15, 'sine', 0.08, 900),
        toc: () => {
          for (let i = 0; i < 3; i++) {
            tn(A, t + i * 0.28, 140, 0.1, 'sine', 0.2, 90);
            nz(A, t + i * 0.28, 0.05, 900, 400, 1, 0.12);
          }
        },
        garage: () => nz(A, t, 1.4, 160, 240, 0.8, 0.12, 'lowpass'),
        hibou: () => {
          tn(A, t, 420, 0.35, 'sine', 0.1, 360);
          tn(A, t + 0.5, 400, 0.6, 'sine', 0.1, 330);
        },
        gresil: () => nz(A, t, 0.6, 120, 120, 8, 0.08),
        ploc: () => tn(A, t, 1200, 0.12, 'sine', 0.08, 400),
        crepite: () => {
          for (let i = 0; i < 12; i++) nz(A, t + Math.random() * 0.9, 0.03, 2500, 1500, 1, 0.12);
        },
        cloche: () => {
          tn(A, t, 523, 1.6, 'sine', 0.08);
          tn(A, t, 1046, 1.2, 'sine', 0.03);
          tn(A, t, 1568, 0.8, 'sine', 0.02);
        },
        grelots: () => {
          for (let i = 0; i < 10; i++) tn(A, t + i * 0.08, 2600 + (i % 3) * 300, 0.15, 'triangle', 0.025);
        },
        miaou: () => {
          tn(A, t, 600, 0.25, 'sawtooth', 0.03, 1000);
          tn(A, t + 0.25, 1000, 0.35, 'sawtooth', 0.03, 520);
        },
        grav: () => {
          for (let i = 0; i < 5; i++) nz(A, t + i * 0.16, 0.12, 5200, 3000, 3, 0.05, 'highpass');
        }
      })[n]();
    } catch (_) {}
  };
  // position d'un objet du décor dans la scène (pour y poser des notes, un cœur…)
  const posIn = (c, el) => {
    const a = c.getBoundingClientRect(),
      b = el.getBoundingClientRect();
    return { x: b.left - a.left + b.width / 2, y: b.top - a.top, w: b.width };
  };
  // petits symboles qui s'envolent d'un objet (notes de musique, cœurs)
  const envol = (c, el, sym, cls) => {
    if (!el.isConnected) return;
    const p = posIn(c, el),
      d = document.createElement('div'),
      dx = (Math.random() - 0.5) * 60;
    d.className = 'eg-vol ' + (cls || '');
    d.textContent = sym;
    d.style.left = p.x + (Math.random() - 0.5) * p.w * 0.6 + 'px';
    d.style.top = p.y + 'px';
    c.appendChild(d);
    const an = d.animate(
      [
        { transform: 'translate(0,0) scale(.5) rotate(0deg)', opacity: 0 },
        { transform: `translate(${dx * 0.3}px,-22px) scale(1) rotate(${dx / 5}deg)`, opacity: 1, offset: 0.2 },
        { transform: `translate(${dx}px,-110px) scale(1.15) rotate(${dx / 2}deg)`, opacity: 0 }
      ],
      { duration: 2400, easing: 'ease-out', fill: 'forwards' }
    );
    an.onfinish = () => d.remove();
  };
  // fenêtre d'un secret : elle grandit depuis l'objet touché
  function eggPop(cls, html, from, ouvert, apres) {
    const o = document.createElement('div');
    o.className = 'eg-pop ' + cls;
    o.innerHTML = `<div class="eg-card">${html}</div><button class="eg-x" aria-label="Fermer">✕</button>`;
    const card = o.firstChild;
    let r = null;
    try {
      r = from.getBoundingClientRect();
    } catch (_) {}
    const dep = r ? `translate(${r.left + r.width / 2 - innerWidth / 2}px,${r.top + r.height / 2 - innerHeight / 2}px) scale(.06)` : 'scale(.6)';
    const ferme = () => {
      if (o.__f) return;
      o.__f = 1;
      o.classList.add('out');
      if (apres) apres();
      try {
        card.animate([{ transform: 'none', opacity: 1 }, { transform: dep, opacity: 0 }], { duration: 300, easing: 'ease-in', fill: 'forwards' });
      } catch (_) {}
      setTimeout(() => o.remove(), 300);
    };
    o.onclick = e => {
      e.stopPropagation();
      if (e.target == o || e.target.closest('.eg-x')) ferme();
    };
    document.body.appendChild(o);
    try {
      card.animate([{ transform: dep, opacity: 0.3 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.2,.9,.3,1.12)' });
    } catch (_) {}
    if (ouvert) ouvert(card, ferme);
  }
  // l'agenda 2025 : la couverture s'ouvre, puis on tourne les pages de chaque mois
  function agenda(from) {
    const cerc = '<svg viewBox="0 0 40 30" preserveAspectRatio="none"><path pathLength="1" d="M7 17 C3 6 31 1 36 12 C40 23 17 29 8 24 C4 21 6 14 13 11"/></svg>';
    const pages = AGENDA.map(([m, ds]) => {
      const { deb, nb } = mois(2025, m);
      let cs = '';
      for (let i = 0; i < deb; i++) cs += '<i></i>';
      for (let j = 1; j <= nb; j++) {
        const q = ds.find(z => z[0] == j);
        cs += `<i class="${q ? 'mq' : ''}${(deb + j - 1) % 7 > 4 ? ' we' : ''}">${j}${q ? cerc : ''}</i>`;
      }
      return `<div class="eg-pg"><div class="eg-pgm">${MOIS[m]} <small>2025</small></div><div class="eg-pgj">${'LMMJVSD'
        .split('')
        .map(x => `<b>${x}</b>`)
        .join('')}</div><div class="eg-pgg">${cs}</div><div class="eg-pgn">${ds.map(([j, t]) => `<p><b>${j}</b><span>${t}</span></p>`).join('')}</div></div>`;
    });
    const cov = '<div class="eg-pg eg-cov"><div class="eg-covt">2025</div><div class="eg-covh">♥</div><div class="eg-covs">C &amp; V</div><i class="eg-elas"></i></div>';
    const fin = '<div class="eg-pg eg-fin"><p>… et toutes les autres dates qu’on va écrire ensemble.</p><b>♥</b></div>';
    const all = [cov, ...pages, fin];
    eggPop(
      'eg-pop-ag',
      `<div class="eg-ag"><div class="eg-spir">${'<i></i>'.repeat(11)}</div><div class="eg-pages">${all.map((h, k) => h.replace('class="eg-pg', `style="z-index:${30 - k}" class="eg-pg`)).join('')}</div></div><div class="eg-agnav"><button class="eg-agp" aria-label="Page précédente">‹</button><span class="eg-agd">${all.map(() => '<i></i>').join('')}</span><button class="eg-agn" aria-label="Page suivante">›</button></div>`,
      from,
      card => {
        const P = [...card.querySelectorAll('.eg-pg')],
          D = [...card.querySelectorAll('.eg-agd i')];
        let k = 0;
        const maj = () => {
          P.forEach((p, i) => {
            p.classList.toggle('up', i < k);
            p.classList.toggle('cur', i == k);
          });
          D.forEach((d, i) => d.classList.toggle('on', i == k));
          card.querySelector('.eg-agp').disabled = k == 0;
          card.querySelector('.eg-agn').disabled = k == P.length - 1;
        };
        const va = s => {
          const n = Math.max(0, Math.min(P.length - 1, k + s));
          if (n == k) return;
          k = n;
          maj();
          try {
            sfx('paper');
          } catch (_) {}
        };
        card.querySelector('.eg-agp').onclick = () => va(-1);
        card.querySelector('.eg-agn').onclick = () => va(1);
        card.querySelector('.eg-pages').onclick = e => va(e.clientX - e.currentTarget.getBoundingClientRect().left < e.currentTarget.offsetWidth / 3 ? -1 : 1);
        let x0 = null;
        card.addEventListener('touchstart', e => (x0 = e.touches[0].clientX), { passive: true });
        card.addEventListener(
          'touchend',
          e => {
            if (x0 == null) return;
            const dx = e.changedTouches[0].clientX - x0;
            x0 = null;
            if (Math.abs(dx) > 40) va(dx < 0 ? 1 : -1);
          },
          { passive: true }
        );
        maj();
        setTimeout(() => va(1), 900);
      }
    );
  }
  // le mug de Pépin : il vacille à chaque toucher, puis tombe et le café se renverse
  function mugTap(g, c) {
    const M = g.querySelector('.eg-mug');
    if (g.__busy || g.__tombe) return;
    g.__n = (g.__n || 0) + 1;
    const n = g.__n,
      L = g.querySelector('.eg-cafe');
    const goutte = (x, y, vx, vy, r) => {
      const d = sEl('circle', { cx: x, cy: y, r: r || 1.3, fill: '#5a3214' });
      L.appendChild(d);
      tw(
        700,
        k => {
          const t = k * 0.7;
          d.setAttribute('cx', x + vx * t);
          d.setAttribute('cy', Math.min(677, y + vy * t + 260 * t * t));
        },
        () => d.remove()
      );
    };
    if (n < 5) {
      g.__busy = 1;
      bruit('tinte');
      const A = [5, 8, 12, 17][n - 1];
      if (n >= 3) for (let i = 0; i < n - 1; i++) goutte(349 + (Math.random() - 0.5) * 10, 647, (Math.random() - 0.5) * 30, -60 - Math.random() * 40);
      tw(
        560,
        k => {
          const a = A * Math.sin(k * Math.PI * 3) * (1 - k);
          M.setAttribute('transform', `rotate(${a.toFixed(2)} ${a > 0 ? 362 : 336} 676)`);
        },
        () => {
          M.removeAttribute('transform');
          g.__busy = 0;
        }
      );
      return;
    }
    // 5e toucher : il tombe
    g.__tombe = 1;
    const vap = g.querySelector('.eg-vap');
    vap.style.transition = 'opacity .5s';
    vap.style.opacity = 0;
    const O = g.querySelector('.eg-mugo');
    tw(
      520,
      k => M.setAttribute('transform', `rotate(${(90 * k * k).toFixed(2)} 362 676)`),
      () => {
        bruit('choc');
        O.setAttribute('cx', 376);
        O.setAttribute('rx', 17);
        for (let i = 0; i < 7; i++) goutte(390, 668, 20 + Math.random() * 70, -50 - Math.random() * 70, 0.8 + Math.random() * 0.9);
        tw(260, k => M.setAttribute('transform', `rotate(${(90 - Math.sin(k * Math.PI) * 7).toFixed(2)} 362 676)`));
        // le café coule, s'étale sur le bureau, puis goutte par le bord
        const fl = sEl('path', { d: 'M389 664 q3 6 4 13', stroke: '#5a3214', 'stroke-width': 3.2, 'stroke-linecap': 'round', fill: 'none', opacity: 0.95 }),
          fl2 = sEl('path', {
            d: 'M387 677 C395 675.4 414 675.8 428 676.8 C442 677.8 451 680.4 444.6 682.8 C434 685.2 404 684.8 392 683.2 C385 682.2 384 678.6 387 677Z',
            fill: '#5a3214',
            opacity: 0.93
          }),
          re = sEl('ellipse', { cx: 414, cy: 678.6, rx: 12, ry: 0.8, fill: '#fff', opacity: 0.18 }),
          co = sEl('path', { d: 'M432 683 v0', stroke: '#5a3214', 'stroke-width': 2.4, 'stroke-linecap': 'round' });
        L.append(fl2, re, fl, co);
        bruit('verse');
        tw(1300, k => {
          const s = 1 - Math.pow(1 - k, 2);
          fl2.setAttribute('transform', `translate(388 679) scale(${s.toFixed(3)}) translate(-388 -679)`);
          re.setAttribute('opacity', (0.18 * s).toFixed(3));
        });
        setTimeout(() => {
          tw(600, k => fl.setAttribute('opacity', (0.95 * (1 - k)).toFixed(2)));
          tw(900, k => co.setAttribute('d', `M432 683 v${(13 * k).toFixed(1)}`));
          let i = 0;
          const iv = setInterval(() => {
            if (!g.isConnected || i++ > 5) return clearInterval(iv);
            const d = sEl('ellipse', { cx: 432, cy: 698, rx: 1.3, ry: 1.7, fill: '#5a3214' });
            L.appendChild(d);
            bruit('goutte');
            tw(
              650,
              k => {
                d.setAttribute('cy', 698 + 80 * k * k);
                d.setAttribute('opacity', 1 - k * 0.8);
              },
              () => d.remove()
            );
          }, 700);
        }, 900);
        setTimeout(() => {
          toast('☕ Oups… le café de Pépin a fini sur le bureau !');
          eggFound('mug');
        }, 1500);
      }
    );
  }
  // la radio : « Dance Dance », avec des notes qui s'envolent tant qu'elle joue
  let radioA = null;
  function radioTap(g, c) {
    if (radioA && !radioA.paused) {
      radioA.pause();
      return;
    }
    if (S.sound === false) {
      toast('🔇 Le son est coupé dans les paramètres.');
      return;
    }
    try {
      radioA = radioA || new Audio(SCENEMED.radio);
      radioA.currentTime = 0;
      radioA.volume = 0.75;
      radioA.play().catch(() => {});
    } catch (_) {
      return;
    }
    g.classList.add('on');
    bruit('tinte');
    const np = document.createElement('div');
    np.className = 'eg-np';
    np.innerHTML = '<b>♪</b> Dance Dance <small>Cage The Elephant</small>';
    const p = posIn(c, g);
    np.style.left = Math.max(8, p.x - 30) + 'px';
    np.style.top = p.y + 'px';
    c.appendChild(np);
    setTimeout(() => np.classList.add('va'), 3200);
    setTimeout(() => np.remove(), 4000);
    let i = 0;
    const iv = setInterval(() => {
      if (!c.isConnected || !g.isConnected || radioA.paused || radioA.ended) {
        clearInterval(iv);
        g.classList.remove('on');
        try {
          if (!c.isConnected || !g.isConnected) radioA.pause();
        } catch (_) {}
        return;
      }
      envol(c, g, ['♪', '♫', '♬', '♩'][i % 4], i % 3 ? '' : 'rose');
      i++;
    }, 430);
  }
  // la fenêtre de la rue : lumières de fête, deux silhouettes dansent, puis un bisou
  function danseTap(g, c) {
    if (g.classList.contains('on')) return;
    g.classList.add('on');
    let i = 0;
    const iv = setInterval(() => {
      if (!g.isConnected || i > 12) return clearInterval(iv);
      envol(c, g, ['♪', '♫', '♬'][i % 3], i % 2 ? 'rose' : '');
      i++;
    }, 420);
    setTimeout(() => {
      g.classList.add('bisou');
      envol(c, g, '❤️', 'coeur');
    }, 5600);
    setTimeout(() => g.classList.remove('on', 'bisou'), 8000);
  }
  // le pigeon : il roucoule, s'envole avec son bonnet, puis revient se poser
  function pigeonTap(g, c) {
    if (g.__vol) return;
    g.__vol = 1;
    const m = g.querySelector('.eg-pigm'),
      p = g.querySelector('.eg-pig');
    bruit('rou');
    p.classList.add('rou');
    setTimeout(() => {
      p.classList.remove('rou');
      p.classList.add('vol');
      bruit('ailes');
      // une plume tombe doucement
      const pl = sEl('path', { d: 'M0 0 q2 -3 1 -7 q-3 3 -1 7z', fill: '#9aa3b5' });
      g.ownerSVGElement.appendChild(pl);
      tw(
        3200,
        k => pl.setAttribute('transform', `translate(${(124 + Math.sin(k * 9) * 6).toFixed(1)} ${(484 + k * 150).toFixed(1)}) rotate(${(Math.sin(k * 9) * 40).toFixed(0)})`),
        () => pl.remove()
      );
      tw(
        1700,
        k => m.setAttribute('transform', `translate(${(260 * Math.pow(k, 1.5)).toFixed(1)} ${(-300 * k + 18 * Math.sin(k * Math.PI)).toFixed(1)}) scale(${(1 + k * 0.4).toFixed(2)})`),
        () => {
          m.setAttribute('opacity', 0);
          setTimeout(() => {
            if (!g.isConnected) return;
            m.setAttribute('opacity', 1);
            bruit('ailes');
            tw(
              1900,
              k => {
                const q = 1 - (1 - k) * (1 - k);
                m.setAttribute('transform', `translate(${(-220 * (1 - q)).toFixed(1)} ${(-260 * (1 - q)).toFixed(1)}) scale(${(1.3 - q * 0.3).toFixed(2)})`);
              },
              () => {
                m.removeAttribute('transform');
                p.classList.remove('vol');
                bruit('rou');
                g.__vol = 0;
              }
            );
          }, 4500);
        }
      );
    }, 900);
  }
  /* ---------- 🖐️ Bureau de Pépin : chaque objet réagit quand on le touche ---------- */
  const MOTS = [
    ['Mamour,', 'je t’aime fort.', '— V. ♥'],
    ['Tu es mon', 'plus beau', 'dossier. ♥'],
    ['Toi + moi', '= pour toujours.', '♥'],
    ['Merci d’être', 'toi. Je t’aime.', '— V.'],
    ['Ce soir :', 'câlin obligé.', 'C’est la loi ♥']
  ];
  const AFF = [
    ['Le pull volé', 'Le pull préféré de Valentin a encore disparu. Retrouvé sur la suspecte, qui dort avec.', 'elle le garde (il lui va mieux).'],
    ['La dernière part de pizza', 'Disparue pendant la nuit. Traces de sauce tomate sur la suspecte.', 'pardonnée, cette fois.'],
    ['La couette volée', 'Chaque nuit, la couette glisse mystérieusement d’un seul côté du lit.', 'affaire non résolue.'],
    ['Le cœur volé', 'La victime, Valentin, déclare s’être fait voler son cœur le 3 juillet 2025.', 'la victime ne porte pas plainte. ♥']
  ];
  // ouvre / ferme un tiroir (la façade avance vers nous, l'intérieur apparaît au-dessus)
  const tiroir = (g, ouvert, cx, cy, dy, s) => {
    const F = g.querySelector('.eg-tfr'),
      I = g.querySelector('.eg-tin'),
      P = g.dataset.egg == 'tir2' && g.ownerSVGElement.querySelector('[data-egg="postit"]'),
      a = g.__o || 0,
      b = ouvert ? 1 : 0;
    g.__o = b;
    if (ouvert) {
      g.parentNode.appendChild(g);
      if (P) g.parentNode.appendChild(P);
    }
    bruit('tiroir');
    tw(320, k => {
      const v = a + (b - a) * (1 - (1 - k) * (1 - k)),
        t = `translate(${cx} ${cy + dy * v}) scale(${(1 + s * v).toFixed(3)}) translate(${-cx} ${-cy})`;
      F.setAttribute('transform', t);
      if (P) P.setAttribute('transform', t);
      I.setAttribute('opacity', v.toFixed(2));
    });
  };
  // Pépin dit quelque chose (petite bulle au-dessus de lui, sinon un message)
  const bulle = (c, txt) => {
    const e = c.querySelector('.st-elf'),
      r = e && e.getBoundingClientRect();
    if (!r || !r.width || e.classList.contains('off-b')) return toast(txt);
    const p = posIn(c, e),
      d = document.createElement('div');
    d.className = 'eg-bulle';
    d.textContent = txt;
    d.style.left = p.x + 'px';
    d.style.top = p.y + 'px';
    c.appendChild(d);
    setTimeout(() => d.classList.add('va'), 1700);
    setTimeout(() => d.remove(), 2300);
  };

  // les 3 souvenirs du classeur
  const SOUVENIR = {
    tir1: () => [
      'eg-pop-carte',
      `<div class="eg-carte"><div class="eg-cin"><div class="eg-cf"><svg viewBox="0 0 300 190"><defs><linearGradient id="egCs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a6a"/><stop offset=".45" stop-color="#c8507a"/><stop offset=".8" stop-color="#f2a65a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient><linearGradient id="egCm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d0607a"/><stop offset="1" stop-color="#4a2a5a"/></linearGradient><clipPath id="egCc"><rect width="300" height="128"/></clipPath></defs><rect width="300" height="128" fill="url(#egCs)"/><circle cx="168" cy="128" r="36" fill="#ffd27a" clip-path="url(#egCc)"/><circle cx="168" cy="128" r="48" fill="#ffd27a" opacity=".25" clip-path="url(#egCc)"/><rect y="128" width="300" height="62" fill="url(#egCm)"/>${[136, 146, 158, 172].map((y, i) => `<rect x="${150 - 26 + i * 4}" y="${y}" width="${36 - i * 6}" height="2.4" rx="1" fill="#ffd27a" opacity="${0.8 - i * 0.15}"/>`).join('')}<path d="M0 118 Q40 96 86 112 Q104 120 112 128 L0 128Z" fill="#2a1a3a"/><path d="M226 128 Q252 104 300 108 L300 128Z" fill="#2a1a3a"/><g fill="#1a0f24"><circle cx="58" cy="94" r="4.4"/><path d="M53 99 h10 l2 8 h-14z"/><circle cx="69" cy="95" r="4"/><path d="M64.5 99.5 h9 l2 7.5 h-13z"/></g><path d="M63.5 92.5 c-1.6 -1.6 -4 -.2 -2.6 1.6 l2.6 2.4 2.6 -2.4 c1.4 -1.8 -1 -3.2 -2.6 -1.6z" fill="#ff8fb4"/><path d="M210 50 q4 -4 8 0 q4 -4 8 0 M236 38 q3 -3 6 0 q3 -3 6 0" stroke="#3a2040" stroke-width="1.6" fill="none"/></svg></div><div class="eg-cb"><p class="eg-dos">Notre premier rendez-vous :<br>regarder le soleil se coucher,<br>tous les deux.<br><b>Le début de tout. ♥</b></p><div class="eg-timbre">♥<small>2025</small></div><div class="eg-adr">Célestine<br>Lyon</div></div></div></div><p class="eg-main">Notre premier rendez-vous 🌅</p><p class="eg-sous">Touche la carte pour la retourner</p>`,
      card => (card.querySelector('.eg-carte').onclick = e => (e.stopPropagation(), card.querySelector('.eg-cin').classList.toggle('flip'), sfx('paper')))
    ],
    tir2: () => [
      'eg-pop-gala',
      `<div class="eg-gala"><div class="eg-gi"><small>Vous êtes invités au</small><h3>Gala de Pharmacie</h3><div class="eg-gsep">✦ ⚕ ✦</div><p>Célestine <i>&amp;</i> Valentin</p><small>Tenue de soirée exigée · Champagne et danse</small></div></div><p class="eg-main">Notre gala de pharma, ensemble 🥂</p>`
    ],
    tir3: () => [
      'eg-pop-tcl',
      `<div class="eg-tcl"><div class="eg-tclh"><b>TCL</b><span>Métro · Tram · Bus</span></div><div class="eg-tclc"><small>Titre de transport</small><h3>Aller simple</h3><p>Valable pour <b>une vie à deux</b></p><p class="eg-tclt">Départ : <b>Célestine</b> → Arrivée : <b>Valentin</b></p></div><div class="eg-tclb"><i></i><span>Composté le 3 juillet 2025 ♥</span></div></div><p class="eg-main">Un ticket de métro gardé précieusement… sans retour possible 🚇</p>`
    ]
  };
  // la machine à café remplit la tasse, puis déborde
  function cafeTap(g) {
    if (g.__b) return;
    g.__b = 1;
    const n = (g.__n = (g.__n || 0) + 1),
      J = g.querySelector('.eg-jet'),
      N = g.querySelector('.eg-niv'),
      D = g.querySelector('.eg-deb'),
      led = g.querySelector('.eg-led'),
      L0 = Math.min(12.8, (n - 1) * 3.4),
      L1 = Math.min(12.8, n * 3.4),
      deb = n >= 5;
    led.setAttribute('fill', '#ffb347');
    bruit('machine');
    const surf = () => 544 - parseFloat(N.getAttribute('height'));
    tw(260, k => J.setAttribute('height', ((Math.min(surf(), 544) - 513) * k).toFixed(1)));
    setTimeout(() => {
      tw(1300, k => {
        const L = L0 + (L1 - L0) * k;
        N.setAttribute('y', (544 - L).toFixed(2));
        N.setAttribute('height', L.toFixed(2));
        J.setAttribute('height', (544 - L - 513).toFixed(1));
      });
      if (deb) {
        // ça déborde : ça coule le long de la tasse, sur la grille, puis par terre
        const g1 = sEl('path', { d: 'M57.6 531 v0', stroke: '#5a3214', 'stroke-width': 1.6, 'stroke-linecap': 'round' }),
          g2 = sEl('path', { d: 'M68.4 531 v0', stroke: '#5a3214', 'stroke-width': 1.6, 'stroke-linecap': 'round' }),
          fl = sEl('ellipse', { cx: 63, cy: 544.6, rx: 0, ry: 1.5, fill: '#5a3214', opacity: 0.92 }),
          f2 = sEl('ellipse', { cx: 66, cy: 556.8, rx: 0, ry: 1.3, fill: '#5a3214', opacity: 0.9 }),
          ec = sEl('path', { d: 'M74 552 v0', stroke: '#5a3214', 'stroke-width': 1.4, 'stroke-linecap': 'round' });
        D.append(fl, f2, g1, g2, ec);
        const r0 = Math.min(19, 8 + (n - 5) * 4),
          r2 = Math.min(26, 6 + (n - 5) * 6);
        tw(700, k => {
          g1.setAttribute('d', `M57.6 531 v${(13 * k).toFixed(1)}`);
          g2.setAttribute('d', `M68.4 531 v${(13 * k).toFixed(1)}`);
        });
        setTimeout(() => {
          tw(900, k => fl.setAttribute('rx', (r0 * k).toFixed(1)));
          tw(700, k => ec.setAttribute('d', `M74 552 v${(4 * k).toFixed(1)}`));
          setTimeout(() => tw(900, k => f2.setAttribute('rx', (r2 * k).toFixed(1))), 500);
        }, 600);
        if (n == 5) setTimeout(() => toast('☕ Ça déborde ! Pépin va adorer…'), 900);
      }
      setTimeout(() => {
        tw(220, k => {
          const s = surf();
          J.setAttribute('y', (513 + (s - 513) * k).toFixed(1));
          J.setAttribute('height', ((s - 513) * (1 - k)).toFixed(1));
        }, () => {
          J.setAttribute('y', 513);
          J.setAttribute('height', 0);
          led.setAttribute('fill', '#7ae08a');
          g.__b = 0;
        });
      }, 1350);
    }, 270);
  }
  const ACT = {
    // tiroirs du classeur : un souvenir dans chacun
    tir1: (g, c) => tirSouv(g, c),
    tir2: (g, c) => tirSouv(g, c),
    tir3: (g, c) => tirSouv(g, c),
    tirG: (g, c) => tirBaz(g, c),
    tirD: (g, c) => tirBaz(g, c),
    cafe: g => cafeTap(g),
    // le sapin : il tremble, ses boules brillent, il perd des aiguilles
    sapin: g => {
      const T = g.querySelector('.eg-sap'),
        A = g.querySelector('.eg-aig');
      bruit('sapin');
      g.classList.add('brille');
      clearTimeout(g.__t);
      g.__t = setTimeout(() => g.classList.remove('brille'), 1400);
      tw(1000, k => T.setAttribute('transform', `rotate(${(3.5 * Math.sin(k * Math.PI * 6) * (1 - k)).toFixed(2)} 411 427)`));
      for (let i = 0; i < 14; i++) {
        const y0 = 292 + Math.random() * 116,
          hw = ((y0 - 279) / 131) * 36,
          x0 = 411 + (Math.random() * 2 - 1) * hw * 0.85,
          a0 = Math.random() * 180,
          xf = x0 + (Math.random() - 0.5) * 16,
          d = sEl('path', { d: 'M-1.6 0 h3.2', stroke: ['#23784a', '#2a8a52', '#34a35a'][i % 3], 'stroke-width': 0.9, 'stroke-linecap': 'round' });
        d.setAttribute('transform', `translate(${x0.toFixed(1)} ${y0.toFixed(1)}) rotate(${a0.toFixed(0)})`);
        A.appendChild(d);
        while (A.childNodes.length > 90) A.firstChild.remove();
        const dur = 900 + Math.random() * 900;
        setTimeout(
          () =>
            tw(dur, k => {
              const y = y0 + (426.2 - y0) * k * k,
                x = x0 + (xf - x0) * k + Math.sin(k * 9 + i) * 2.4 * (1 - k);
              d.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a0 + k * 260).toFixed(0)})`);
            }),
          Math.random() * 250
        );
      }
    },
    // la machine à écrire tape un mot doux
    machine: (g, c) => {
      if (g.__b) return;
      g.__b = 1;
      const m = MOTS[(g.__i = g.__i || 0) % MOTS.length],
        T = g.querySelector('.eg-txt'),
        K = [...g.querySelectorAll('.eg-k')];
      g.__i++;
      g.querySelector('.eg-lig').setAttribute('opacity', 0);
      T.textContent = '';
      let t = 0;
      m.forEach((l, li) => {
        const e = sEl('text', { x: 26, y: -19 + li * 9 });
        T.appendChild(e);
        [...l].forEach((ch, ci) => {
          t += 70;
          setTimeout(() => {
            e.textContent = l.slice(0, ci + 1);
            if (ch != ' ') {
              bruit('clac');
              const k = K[(Math.random() * K.length) | 0];
              k.setAttribute('transform', 'translate(0 1.6)');
              setTimeout(() => k.removeAttribute('transform'), 80);
            }
          }, t);
        });
        t += 260;
        setTimeout(() => bruit(li == m.length - 1 ? 'ding' : 'retour'), t);
      });
      setTimeout(() => {
        g.__b = 0;
        eggPop('eg-pop-feuille', `<div class="eg-feuille"><p>${m.map(esc).join('<br>')}</p></div><p class="eg-sous">tapé à la machine par… devine qui 😏</p>`, g);
      }, t + 700);
    },
    // le tableau en liège en gros plan, avec vos photos de l'album
    liege: g => {
      sfx('swish');
      const N = [
        [14, 16, -5, 'plan'],
        [88, 10, 4, 'bracelet'],
        [160, 18, -3, 'suspect'],
        [40, 104, 5, 'postit'],
        [126, 106, -4, 'cal']
      ];
      eggPop(
        'eg-pop-liege',
        `<div class="eg-liege"><svg viewBox="0 0 220 176">${N.map(([x, y, r, k], i) => `<g class="eg-nt" style="animation-delay:${i * 0.1}s" transform="rotate(${r} ${x + 22} ${y + 26})">${noteLiege(x, y, k)}</g>`).join('')}<polyline class="eg-fil" pathLength="1" points="${[0, 1, 2, 4, 3, 0].map(i => `${N[i][0] + 22},${N[i][1] + 2}`).join(' ')}"/></svg></div><p class="eg-main">Le mur des preuves de Pépin… l’enquête avance 🕵️</p>`,
        g
      );
    },
    // la fenêtre : les stores remontent sur Fourvière illuminée
    fenetre: g => {
      if (g.__b) return;
      g.__b = 1;
      const St = g.querySelector('.eg-stores'),
        Co = g.querySelector('.eg-cord'),
        Ha = g.querySelector('.eg-halo'),
        anim = (a, b) =>
          tw(800, k => {
            const v = a + (b - a) * (1 - Math.pow(1 - k, 3));
            St.setAttribute('transform', `translate(0 154) scale(1 ${(1 - 0.9 * v).toFixed(3)}) translate(0 -154)`);
            Co.setAttribute('d', `M432 ${(158 + 0 * v).toFixed(0)} V${(300 + 60 * v).toFixed(0)}`);
            Ha.setAttribute('opacity', (0.12 + 0.4 * v).toFixed(2));
          });
      bruit('stores');
      anim(0, 1);
      setTimeout(() => {
        bruit('stores');
        anim(1, 0);
        setTimeout(() => (g.__b = 0), 820);
      }, 5200);
    },
    // la plaque bleue penche (un toucher), puis se redresse (le suivant)
    plaque: g => {
      const P = g.querySelector('.eg-plq'),
        a = g.__a || 0,
        b = a ? 0 : 9;
      g.__a = b;
      bruit('clink');
      tw(1500, k => {
        const v = b + (a - b) * Math.cos(k * Math.PI * 4) * Math.pow(1 - k, 2);
        P.setAttribute('transform', `rotate(${v.toFixed(2)} 292 413.5)`);
      });
    },
    // un dossier classé s'ouvre
    dossiers: g => {
      const T = g.querySelector('.eg-dtop'),
        n = (g.__i = g.__i || 0) % AFF.length,
        [ti, tx, ve] = AFF[n];
      g.__i++;
      sfx('paper');
      tw(260, k => T.setAttribute('transform', `translate(0 ${(-8 * k).toFixed(1)}) rotate(${(-5 * k).toFixed(1)} 58 10)`));
      eggPop(
        'eg-pop-dos',
        `<div class="eg-dos"><div class="eg-dtab">AFFAIRE N° ${n + 1}</div><div class="eg-dpap"><h3>${esc(ti)}</h3><p>${esc(tx)}</p><p class="eg-verd"><b>Verdict :</b> ${esc(ve)}</p><span class="eg-tampon">CLASSÉ</span></div></div>`,
        g,
        null,
        () => tw(260, k => T.setAttribute('transform', `translate(0 ${(-8 * (1 - k)).toFixed(1)}) rotate(${(-5 * (1 - k)).toFixed(1)} 58 10)`))
      );
    },
    // la plaque « Lt PÉPIN » tombe… et Pépin la remet
    nom: (g, c) => {
      if (g.__b) return;
      g.__b = 1;
      const P = g.querySelector('.eg-sgn');
      tw(
        280,
        k => P.setAttribute('transform', `translate(35 52) scale(1 ${(1 - 0.86 * k * k).toFixed(3)}) translate(-35 -52)`),
        () => {
          bruit('clonk');
          bulle(c, 'Hé ! Ma plaque ! 😤');
          setTimeout(() => {
            tw(
              520,
              k => {
                const v = 0.14 + 0.86 * (1 - Math.cos(k * Math.PI * 2.5) * Math.pow(1 - k, 2));
                P.setAttribute('transform', `translate(35 52) scale(1 ${Math.min(1.06, v).toFixed(3)}) translate(-35 -52)`);
              },
              () => {
                P.removeAttribute('transform');
                bulle(c, 'Voilà. Bien droite. 🧐');
                g.__b = 0;
              }
            );
          }, 1700);
        }
      );
    },
    // le placard sous la machine : la réserve de capsules (deux tombent)
    placard: g => {
      const Po = g.querySelector('.eg-porte'),
        Ca = g.querySelector('.eg-cap'),
        a = g.__o || 0,
        b = a ? 0 : 1;
      g.__o = b;
      bruit('porte');
      tw(450, k => {
        const v = a + (b - a) * (1 - (1 - k) * (1 - k));
        Po.setAttribute('transform', `translate(31 0) scale(${(1 - 0.84 * v).toFixed(3)} 1) translate(-31 0)`);
      });
      if (b && !g.__c) {
        g.__c = 1;
        [0, 1].forEach(i =>
          setTimeout(() => {
            const d = sEl('g', {});
            d.innerHTML = capsule(0, 0, i * 3 + 1);
            Ca.appendChild(d);
            bruit('clink');
            tw(
              700,
              k => d.setAttribute('transform', `translate(${(80 + i * 6 + k * 10).toFixed(1)} ${(616 + k * k * 70).toFixed(1)}) rotate(${(k * 300).toFixed(0)})`),
              () => d.remove()
            );
          }, 450 + i * 260)
        );
      }
    }
  };
  /* ---------- 🖐️ Autres scènes : objets qui réagissent ---------- */
  // un nom différent pour chacun des 26 produits de la vitrine (rien qui répète la notice du Valentinol)
  const PROD = [
    'Sirop anti-lundi',
    'Pastilles de bonne humeur',
    'Spray anti-ronflements (pour Valentin)',
    'Baume pour cœur fragile',
    'Vitamine C (comme Célestine)',
    'Comprimés de patience',
    'Gouttes pour yeux qui brillent',
    'Tisane du dimanche soir',
    'Patchs anti-stress',
    'Crème « encore 5 minutes »',
    'Sirop de motivation',
    'Gélules de courage',
    'Lotion anti-flemme',
    'Comprimés anti-dispute',
    'Poudre de paillettes',
    'Shampoing « jour de chance »',
    'Collyre anti-larmes de film',
    'Gel anti-coup de froid',
    'Vaporisateur de soleil',
    'Ampoules d’énergie (marché de Noël)',
    'Sirop au chocolat chaud',
    'Pastilles anti-ronchon',
    'Pommade pour genou cogné',
    'Brume de Fourvière',
    'Huile essentielle de sapin',
    'Granules « Bonne nuit »'
  ];
  const CHAUS = ['🍬 Un sucre d’orge !', '💌 « Je t’aime, mamour »', '🎁 Un petit cadeau… pour plus tard !'];
  // une étiquette qui apparaît au-dessus d'un objet de la scène
  const etiq = (c, el, txt) => {
    const p = posIn(c, el),
      d = document.createElement('div');
    d.className = 'eg-np eg-etq';
    d.textContent = txt;
    d.style.top = p.y + 'px';
    c.appendChild(d);
    const w = d.offsetWidth / 2 + 8;
    d.style.left = Math.max(w, Math.min(c.clientWidth - w, p.x)) + 'px';
    setTimeout(() => d.classList.add('va'), 2200);
    setTimeout(() => d.remove(), 2900);
  };
  // relance une animation CSS (enlève puis remet la classe)
  const rejoue = (e, cl) => {
    e.classList.remove(cl);
    void e.getBoundingClientRect();
    e.classList.add(cl);
  };
  Object.assign(ACT, {
    // salle d'audition : de la buée sur le miroir, et un cœur « C + V » qui se dessine
    miroir: g => {
      if (g.__b) return;
      g.__b = 1;
      const B = g.querySelector('.eg-buee'),
        C = g.querySelector('.eg-mcoeur');
      bruit('buee');
      tw(700, k => B.setAttribute('opacity', k.toFixed(2)));
      C.setAttribute('opacity', 0.8);
      rejoue(C, 'trace');
      setTimeout(() => {
        tw(1200, k => {
          B.setAttribute('opacity', (1 - k).toFixed(2));
          C.setAttribute('opacity', (0.8 * (1 - k)).toFixed(2));
        }, () => {
          C.classList.remove('trace');
          g.__b = 0;
        });
      }, 4800);
    },
    // la caméra zoome et filme
    camera: g => {
      const L = g.querySelector('.eg-lens'),
        R = g.querySelector('.eg-rec');
      bruit('rec');
      tw(600, k => L.setAttribute('r', (4.4 + 2 * Math.sin(k * Math.PI)).toFixed(2)));
      R.setAttribute('opacity', 1);
      rejoue(R, 'clig');
      clearTimeout(g.__t);
      g.__t = setTimeout(() => (R.setAttribute('opacity', 0), R.classList.remove('clig')), 3200);
    },
    // la lampe se balance
    lampe: g => {
      const L = g.querySelector('.eg-lmp');
      bruit('grince');
      tw(3200, k => L.setAttribute('transform', `rotate(${(11 * Math.sin(k * Math.PI * 5) * Math.pow(1 - k, 1.6)).toFixed(2)} 240 0)`));
    },
    // une photo glisse du dossier
    dossier: g => {
      if (g.__b) return;
      g.__b = 1;
      const P = g.querySelector('.eg-pho');
      sfx('paper');
      const va = (a, b, fin) => tw(500, k => {
        const v = a + (b - a) * (1 - (1 - k) * (1 - k));
        P.setAttribute('transform', `translate(${(58 * v).toFixed(1)} ${(-30 * v).toFixed(1)}) rotate(${(12 * v).toFixed(1)} 240 646)`);
      }, fin);
      va(0, 1);
      setTimeout(() => va(1, 0, () => (g.__b = 0)), 3000);
    },
    // le gobelet tremble au son du détecteur de mensonge
    gobelet: (g, c) => {
      const G = g.querySelector('.eg-gob');
      bruit('bip');
      tw(900, k => G.setAttribute('transform', `translate(${(1.6 * Math.sin(k * 60)).toFixed(2)} 0)`), () => G.removeAttribute('transform'));
      setTimeout(() => bulle(c, 'Bip bip… mensonge détecté ! 🤥'), 700);
    },
    // fac : il neige derrière la fenêtre touchée
    fenfac: g => {
      const F = g.querySelector('.eg-flk'),
        x = 30 + +g.dataset.i * 112;
      for (let i = 0; i < 26; i++)
        setTimeout(() => {
          if (!g.isConnected) return;
          const d = sEl('circle', { r: (1 + Math.random() * 1.6).toFixed(1), fill: '#fff', opacity: 0.9 }),
            x0 = x + Math.random() * 90,
            dur = 2200 + Math.random() * 1500;
          F.appendChild(d);
          tw(
            dur,
            k => {
              d.setAttribute('cx', (x0 + Math.sin(k * 7 + i) * 5).toFixed(1));
              d.setAttribute('cy', (222 + k * 92).toFixed(1));
            },
            () => d.remove()
          );
        }, i * 140);
    },
    // fac : le panneau devient un tableau, une formule s'écrit à la craie
    panneau: g => {
      if (g.__b) return;
      g.__b = 1;
      const T = g.querySelector('.eg-ptx'),
        Cr = g.querySelector('.eg-craie'),
        txt = 'Célestine + Valentin = ❤️';
      T.setAttribute('opacity', 0);
      [...txt].forEach((_, i) =>
        setTimeout(() => {
          Cr.textContent = [...txt].slice(0, i + 1).join('');
          if (i % 2 == 0) bruit('craie');
        }, 200 + i * 90)
      );
      setTimeout(() => {
        Cr.textContent = '';
        T.setAttribute('opacity', 1);
        g.__b = 0;
      }, 6500);
    },
    // fac : un tube fait des bulles et change de couleur
    tube: g => {
      const i = +g.dataset.i,
        L = g.querySelector('.eg-liq'),
        B = g.querySelector('.eg-bul'),
        x = +L.getAttribute('x'),
        y0 = +L.getAttribute('y'),
        h = +L.getAttribute('height'),
        COL = ['#ff8fb8', '#7be08a', '#ffd34d', '#8fd0ff', '#c69bff', '#ff9f5a'];
      g.__c = ((g.__c == null ? i % 3 : g.__c) + 1) % COL.length;
      L.setAttribute('fill', COL[g.__c]);
      bruit('bulles');
      for (let n = 0; n < 9; n++)
        setTimeout(() => {
          const d = sEl('circle', { cx: (x + 3 + Math.random() * 8).toFixed(1), cy: y0 + h - 2, r: (0.8 + Math.random() * 1.2).toFixed(1), fill: '#fff', opacity: 0.8 });
          B.appendChild(d);
          tw(700, k => d.setAttribute('cy', (y0 + h - 2 - k * (h - 2)).toFixed(1)), () => d.remove());
        }, n * 110);
    },
    // fac : l'erlenmeyer fume et fait « pouf », un petit nuage en cœur s'envole
    erlen: g => {
      const F = g.querySelector('.eg-fum');
      bruit('pouf');
      for (let n = 0; n < 6; n++) {
        const d = sEl('circle', { cx: 245, cy: 498, r: 3, fill: '#fff', opacity: 0.8 });
        F.appendChild(d);
        const dx = (Math.random() - 0.5) * 20;
        tw(1200, k => {
          d.setAttribute('cx', (245 + dx * k).toFixed(1));
          d.setAttribute('cy', (498 - 30 * k).toFixed(1));
          d.setAttribute('r', (3 + 6 * k).toFixed(1));
          d.setAttribute('opacity', (0.8 * (1 - k)).toFixed(2));
        }, () => d.remove());
      }
      const h = sEl('path', { d: `M0 6 c-6 -4 -9 -7 -7 -10 c1.4 -3 5 -3 7 0 c2 -3 5.6 -3 7 0 c2 3 -1 6 -7 10z`, fill: '#ffe1ec', opacity: 0.95 });
      F.appendChild(h);
      tw(2200, k => {
        h.setAttribute('transform', `translate(${(245 + Math.sin(k * 5) * 6).toFixed(1)} ${(490 - 80 * k).toFixed(1)}) scale(${(1 + k * 1.4).toFixed(2)})`);
        h.setAttribute('opacity', (0.95 * (1 - k * k)).toFixed(2));
      }, () => h.remove());
    },
    // pharmacie : la croix affiche l'heure, la température, puis un cœur
    croix: g => {
      if (g.__b) return;
      g.__b = 1;
      const T = g.querySelector('.eg-ctx'),
        F = g.querySelector('.eg-cfd'),
        d = new Date(),
        h = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      bruit('clink');
      F.setAttribute('opacity', 0.85);
      T.textContent = h;
      setTimeout(() => (T.textContent = '3°C'), 1500);
      setTimeout(() => (T.textContent = '♥ ♥ ♥'), 3000);
      setTimeout(() => {
        T.textContent = '';
        F.setAttribute('opacity', 0);
        g.__b = 0;
      }, 5000);
    },
    // pharmacie : un produit sautille et montre son étiquette
    prod: (g, c) => {
      if (g.__b) return;
      g.__b = 1;
      const P = g.querySelector('.eg-pr'),
        all = [...g.ownerSVGElement.querySelectorAll('[data-egg="prod"]')];
      bruit('hop');
      tw(500, k => P.setAttribute('transform', `translate(0 ${(-10 * Math.sin(k * Math.PI)).toFixed(1)})`), () => {
        P.removeAttribute('transform');
        g.__b = 0;
      });
      etiq(c, g, PROD[all.indexOf(g)] || PROD[0]);
    },
    // Reyrieux : on frappe, la lumière s'allume
    porte: g => {
      if (g.__b) return;
      g.__b = 1;
      bruit('toc');
      const A = g.querySelector('.eg-ampoule'),
        H = g.querySelector('.eg-halo2'),
        V = g.querySelector('.eg-vit');
      setTimeout(() => {
        A.setAttribute('fill', '#ffe9a0');
        tw(400, k => {
          H.setAttribute('opacity', (0.35 * k).toFixed(2));
          V.setAttribute('opacity', (0.9 * k).toFixed(2));
        });
      }, 1100);
      setTimeout(() => {
        tw(600, k => {
          H.setAttribute('opacity', (0.35 * (1 - k)).toFixed(2));
          V.setAttribute('opacity', (0.9 * (1 - k)).toFixed(2));
        }, () => {
          A.setAttribute('fill', '#7a7a6a');
          g.__b = 0;
        });
      }, 6000);
    },
    // Reyrieux : le garage s'ouvre sur une voiture avec un gros nœud
    garage: g => {
      if (g.__b) return;
      g.__b = 1;
      const P = g.querySelector('.eg-gp'),
        va = (a, b, fin) =>
          tw(1400, k => {
            const v = a + (b - a) * k;
            P.setAttribute('transform', `translate(0 440) scale(1 ${(1 - 0.94 * v).toFixed(3)}) translate(0 -440)`);
          }, fin);
      bruit('garage');
      va(0, 1);
      setTimeout(() => {
        bruit('garage');
        va(1, 0, () => (g.__b = 0));
      }, 6000);
    },
    // Reyrieux : un hibou ouvre les yeux dans l'arbre
    arbre: g => {
      if (g.__b) return;
      g.__b = 1;
      const O = g.querySelector('.eg-yo'),
        F = g.querySelector('.eg-yf');
      O.setAttribute('opacity', 1);
      F.setAttribute('opacity', 0);
      bruit('hibou');
      setTimeout(() => {
        O.setAttribute('opacity', 0);
        F.setAttribute('opacity', 1);
        setTimeout(() => (O.setAttribute('opacity', 1), F.setAttribute('opacity', 0)), 160);
      }, 1500);
      setTimeout(() => {
        O.setAttribute('opacity', 0);
        F.setAttribute('opacity', 1);
        g.__b = 0;
      }, 3600);
    },
    // rue : le lampadaire grésille, s'éteint, puis se rallume
    lampa: g => {
      if (g.__b) return;
      g.__b = 1;
      const L = g.querySelector('.eg-lum'),
        seq = [0, 1, 0, 1, 0.3, 1, 0];
      bruit('gresil');
      seq.forEach((v, i) => setTimeout(() => L.setAttribute('opacity', v), i * 110));
      setTimeout(() => {
        bruit('gresil');
        [0.4, 0, 1, 0.5, 1].forEach((v, i) => setTimeout(() => L.setAttribute('opacity', v), i * 120));
        setTimeout(() => (g.__b = 0), 700);
      }, 2200);
    },
    // rue : des ronds dans la flaque, et un cœur qui s'y reflète
    flaque: g => {
      const R = g.querySelector('.eg-rond'),
        x = +g.dataset.x,
        y = +g.dataset.y,
        r = +g.dataset.r;
      bruit('ploc');
      [0, 260, 520].forEach(t =>
        setTimeout(() => {
          const e = sEl('ellipse', { cx: x, cy: y, rx: 2, ry: 0.5, fill: 'none', stroke: '#ffe2a0', 'stroke-width': 1 });
          R.appendChild(e);
          tw(1100, k => {
            e.setAttribute('rx', (2 + r * 0.9 * k).toFixed(1));
            e.setAttribute('ry', (0.5 + 4 * k).toFixed(1));
            e.setAttribute('opacity', (1 - k).toFixed(2));
          }, () => e.remove());
        }, t)
      );
      const h = sEl('path', { d: 'M0 2 c-5 -2 -7 -3.6 -6 -5.4 c1 -1.6 4 -1.6 6 0 c2 -1.6 5 -1.6 6 0 c1 1.8 -1 3.4 -6 5.4z', fill: '#ff7aa8', opacity: 0 });
      R.appendChild(h);
      tw(2400, k => {
        h.setAttribute('transform', `translate(${x} ${y}) scale(${(1 + k * 0.6).toFixed(2)} ${(0.5 + k * 0.3).toFixed(2)})`);
        h.setAttribute('opacity', (0.8 * Math.sin(k * Math.PI)).toFixed(2));
      }, () => h.remove());
    },
    // salon : le feu crépite, des étincelles montent
    feu: g => {
      const E = g.querySelector('.eg-etinc');
      bruit('crepite');
      rejoue(g, 'fort');
      clearTimeout(g.__t);
      g.__t = setTimeout(() => g.classList.remove('fort'), 1600);
      for (let n = 0; n < 16; n++)
        setTimeout(() => {
          const d = sEl('circle', { r: (0.8 + Math.random() * 1.4).toFixed(1), fill: ['#ffd23f', '#ff7a1a', '#fff1a0'][n % 3] }),
            x0 = 90 + Math.random() * 40,
            dx = (Math.random() - 0.5) * 40;
          E.appendChild(d);
          tw(900 + Math.random() * 500, k => {
            d.setAttribute('cx', (x0 + dx * k).toFixed(1));
            d.setAttribute('cy', (600 - 110 * k).toFixed(1));
            d.setAttribute('opacity', (1 - k).toFixed(2));
          }, () => d.remove());
        }, n * 60);
    },
    // salon : une chaussette se balance et laisse dépasser sa surprise
    chaus: (g, c) => {
      if (g.__b) return;
      g.__b = 1;
      const C = g.querySelector('.eg-chs'),
        P = g.querySelector('.eg-surp'),
        x = +g.dataset.x;
      bruit('grelots');
      P.setAttribute('opacity', 1);
      tw(1600, k => C.setAttribute('transform', `rotate(${(12 * Math.sin(k * Math.PI * 4) * (1 - k)).toFixed(2)} ${x} 442)`), () => (g.__b = 0));
      etiq(c, g, CHAUS[+g.dataset.i]);
    },
    // salon : jeu de lumières dans le sapin
    sapin2: g => {
      bruit('sapin');
      rejoue(g, 'show');
      clearTimeout(g.__t);
      g.__t = setTimeout(() => g.classList.remove('show'), 4000);
    },
    // salon : l'horloge sonne minuit
    horloge: (g, c) => {
      if (g.__b) return;
      g.__b = 1;
      const H = g.querySelector('.eg-hh'),
        M = g.querySelector('.eg-mm');
      tw(1500, k => {
        M.setAttribute('transform', `rotate(${(-30 + 30 * k).toFixed(1)} 110 320)`);
        H.setAttribute('transform', `rotate(${(-3 + 3 * k).toFixed(1)} 110 320)`);
      }, () => {
        for (let i = 0; i < 12; i++) setTimeout(() => bruit('cloche'), i * 420);
        setTimeout(() => bulle(c, '🕛 Minuit… Joyeux Noël ! 🎄'), 600);
        setTimeout(() => {
          tw(800, k => {
            M.setAttribute('transform', `rotate(${(-30 * k).toFixed(1)} 110 320)`);
            H.setAttribute('transform', `rotate(${(-3 * k).toFixed(1)} 110 320)`);
          }, () => (g.__b = 0));
        }, 5600);
      });
    },
    // salon : un traîneau passe dans le ciel, derrière la fenêtre
    fensal: g => {
      if (g.__b) return;
      g.__b = 1;
      const T = g.querySelector('.eg-trn');
      bruit('grelots');
      tw(3400, k => T.setAttribute('transform', `translate(${(-260 + 360 * k).toFixed(1)} ${(-30 * k + 10 * Math.sin(k * 6)).toFixed(1)})`), () => {
        T.setAttribute('transform', 'translate(-260 0)');
        g.__b = 0;
      });
    },
    // salon : une bosse se promène sous le tapis, puis un chat sort la tête
    tapis: g => {
      if (g.__b) return;
      g.__b = 1;
      const B = g.querySelector('.eg-bosse'),
        Ch = g.querySelector('.eg-chat');
      tw(1600, k => {
        B.setAttribute('cx', (120 + 300 * k).toFixed(1));
        B.setAttribute('cy', (756 + 14 * Math.sin(k * Math.PI)).toFixed(1));
        B.setAttribute('rx', (22 * Math.sin(Math.min(1, k * 1.3) * Math.PI) + 6).toFixed(1));
        B.setAttribute('ry', (8 * Math.sin(Math.min(1, k * 1.3) * Math.PI) + 2).toFixed(1));
      }, () => {
        B.setAttribute('rx', 0);
        B.setAttribute('ry', 0);
        bruit('miaou');
        tw(300, k => Ch.setAttribute('transform', `translate(448 778) scale(1 ${k.toFixed(2)})`));
        setTimeout(() => tw(300, k => Ch.setAttribute('transform', `translate(448 778) scale(1 ${(1 - k).toFixed(2)})`), () => (g.__b = 0)), 2000);
      });
    }
  });
  // tiroir du classeur : il s'ouvre, on voit le souvenir, il se referme quand on le range
  function tirSouv(g, c) {
    if (g.__o) return tiroir(g, false, 411, +g.dataset.y + 33, 6, 0.05);
    tiroir(g, true, 411, +g.dataset.y + 33, 6, 0.05);
    const [cl, html, ouvert] = SOUVENIR[g.dataset.egg]();
    setTimeout(() => {
      sfx('paper');
      eggPop(cl, html, g, ouvert, () => tiroir(g, false, 411, +g.dataset.y + 33, 6, 0.05));
    }, 380);
  }
  // tiroirs du bureau : le bazar de Pépin
  function tirBaz(g, c) {
    const x = g.dataset.egg == 'tirG' ? 28 : 262,
      t = o => tiroir(g, o, x + 95, 767, 8, 0.04);
    if (g.__o) return t(false);
    t(true);
    const G = g.dataset.egg == 'tirG';
    setTimeout(() => {
      if (!G) bruit('sifflet');
      eggPop(
        'eg-pop-baz',
        G
          ? `<div class="eg-baz"><div><svg viewBox="0 0 120 70"><g fill="none" stroke-width="12"><circle cx="38" cy="36" r="22" stroke="#ff8fc0"/><circle cx="82" cy="36" r="22" stroke="#ff8fc0"/></g>${Array.from({ length: 22 }, (_, i) => {
              const a = (i / 11) * Math.PI * 2,
                cx = i < 11 ? 38 : 82;
              return `<circle cx="${(cx + 22 * Math.cos(a)).toFixed(1)}" cy="${(36 + 22 * Math.sin(a)).toFixed(1)}" r="7" fill="#ffb3d6"/>`;
            }).join('')}<rect x="56" y="31" width="8" height="10" rx="2" fill="#c9d1dc"/></svg><p><b>Menottes en peluche rose</b><br>pour les arrestations câlines</p></div><div><svg viewBox="0 0 120 70"><circle cx="60" cy="35" r="30" fill="#d9b45f"/><circle cx="60" cy="35" r="24" fill="#7a4a24"/><path d="M60 17 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#d9b45f"/><path d="M84 12 q8 6 4 16 q-6 -2 -10 2 q-2 -8 6 -18z" fill="#1a0f0a"/></svg><p><b>Badge en chocolat</b><br>déjà un peu mangé 🍫</p></div></div>`
          : `<div class="eg-baz"><div><svg viewBox="0 0 120 70"><rect x="22" y="26" width="52" height="24" rx="12" fill="#c9d1dc"/><circle cx="74" cy="38" r="18" fill="#e2e6ec"/><circle cx="74" cy="38" r="7" fill="#9aa4b2"/><rect x="10" y="33" width="16" height="10" rx="2" fill="#9aa4b2"/><path d="M10 38 q-8 18 10 26" stroke="#d8283c" stroke-width="3" fill="none"/></svg><p><b>Sifflet de police</b><br>il fait… pouet.</p><button class="eg-pouet">📣 Siffler</button></div><div><svg viewBox="0 0 120 70"><circle cx="60" cy="35" r="30" fill="#d9a066"/><circle cx="60" cy="35" r="25" fill="#ff8fc0"/><circle cx="60" cy="35" r="9" fill="#2e1c10"/>${Array.from({ length: 14 }, (_, i) => {
              const a = i * 2.39,
                r = 13 + (i % 3) * 4;
              return `<rect x="${(60 + r * Math.cos(a)).toFixed(1)}" y="${(35 + r * Math.sin(a)).toFixed(1)}" width="5" height="2" rx="1" transform="rotate(${i * 47} ${(60 + r * Math.cos(a)).toFixed(1)} ${(35 + r * Math.sin(a)).toFixed(1)})" fill="${['#fff', '#5cd6ff', '#ffd23f'][i % 3]}"/>`;
            }).join('')}</svg><p><b>Donut de secours</b><br>cliché, mais efficace 🍩</p></div></div>`,
        g,
        card => {
          const b = card.querySelector('.eg-pouet');
          if (b) b.onclick = e => (e.stopPropagation(), bruit('sifflet'));
        },
        () => t(false)
      );
    }, 380);
  }
  function eggFound(id) {
    S.sEggs = S.sEggs || {};
    if (S.sEggs[id]) return;
    S.sEggs[id] = Date.now();
    save();
    const n = Object.keys(S.sEggs).filter(k => EGGN[k]).length;
    try {
      SFX('ok');
    } catch (_) {}
    setTimeout(() => toast(`🥚 Secret des scènes trouvé ! (${n}/${EGGNB})`), 900);
    try {
      slog('🥚', `Secret des scènes : ${EGGN[id]} (${n}/${EGGNB})`);
    } catch (_) {}
    try {
      achCheck();
    } catch (_) {}
  }
  function eggTap(id, g, c) {
    if (ACT[id]) return ACT[id](g, c);
    if (id == 'mug') return mugTap(g, c);
    if (id == 'cadre') {
      sfx('swish');
      eggPop(
        'eg-pop-cadre',
        `<div class="eg-cadre"><div class="eg-passe"><img src="${SCENEMED.cadre}" alt=""><i class="eg-reflet"></i></div></div><p class="eg-main">Pépin garde une photo de vous deux sur son bureau… 🥹</p>`,
        g
      );
    } else if (id == 'cal') {
      sfx('paper');
      agenda(g);
    } else if (id == 'postit') {
      sfx('paper');
      const [, , d] = today(),
        j = Math.max(1, Math.min(24, d));
      eggPop(
        'eg-pop-post',
        `<div class="eg-post"><svg viewBox="0 0 200 180"><path d="M100 174 C40 132 6 100 14 60 C20 26 66 16 100 52 C134 16 180 26 186 60 C194 100 160 132 100 174Z" fill="#000" opacity=".2" transform="translate(4 5)"/><path d="M100 172 C40 130 6 98 14 58 C20 24 66 14 100 50 C134 14 180 24 186 58 C194 98 160 130 100 172Z" fill="#f29ab9"/><path d="M30 52 C38 32 62 30 80 44" stroke="#fbc6d8" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/></svg><div class="eg-postt"><small>${j == 1 ? '1er' : j} décembre</small><p>${POSTITS[j - 1]}</p></div></div><p class="eg-sous">Un nouveau mot chaque jour 💌</p>`,
        g
      );
    } else if (id == 'radio') radioTap(g, c);
    else if (id == 'cv') {
      g.classList.add('on');
      bruit('grav');
      eggPop(
        'eg-pop-cv',
        `<div class="eg-banc"><svg viewBox="0 0 200 150" fill="none" stroke-linecap="round" stroke-linejoin="round">${['eg-cvh', 'eg-cvg', 'eg-cvr']
          .map(
            cl =>
              `<g class="${cl}"><path pathLength="1" d="M100 128 C55 98 32 76 40 52 C47 30 80 30 100 56 C120 30 153 30 160 52 C168 76 145 98 100 128Z"/><path pathLength="1" d="M85 68 Q69 66 68 81 Q68 95 85 94"/><path pathLength="1" d="M94 81 h14"/><path pathLength="1" d="M101 74 v14"/><path pathLength="1" d="M115 67 L123 93 L131 67"/><path pathLength="1" d="M26 108 L174 40"/><path pathLength="1" d="M174 40 l-13 -1 M174 40 l-5 12"/><path pathLength="1" d="M26 108 l4 -10 M26 108 l10 2 M33 105 l4 -10 M33 105 l10 2"/></g>`
          )
          .join('')}</svg></div><p class="eg-main">Gravé au compas, pendant un TP… Qui a bien pu faire ça ? 😏</p>`,
        g
      );
    } else if (id == 'valentinol') {
      sfx('pop');
      eggPop(
        'eg-pop-med',
        `<div class="eg-boite"><svg viewBox="0 0 170 120"><ellipse cx="78" cy="112" rx="62" ry="5" fill="#000" opacity=".18"/><path d="M18 34 l32 -20 h100 l-32 20z" fill="#fff9ee"/><path d="M118 34 l32 -20 v72 l-32 20z" fill="#dccfb2"/><rect x="18" y="34" width="100" height="72" fill="#f8efdc"/><rect x="18" y="44" width="100" height="17" fill="#d8457a"/><path d="M118 44 l32 -20 v17 l-32 20z" fill="#a8345e"/><text x="68" y="57" font-size="11.5" font-weight="900" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" letter-spacing=".5">VALENTINOL®</text><path d="M44 72 v20 M34 82 h20" stroke="#2fa35a" stroke-width="7"/><text x="64" y="80" font-size="9" font-weight="800" fill="#7a1f33" font-family="system-ui,sans-serif">500 mg</text><text x="64" y="91" font-size="5.6" fill="#7a5a5a" font-family="system-ui,sans-serif">câlins pelliculés</text><text x="64" y="99" font-size="5.6" fill="#7a5a5a" font-family="system-ui,sans-serif">boîte de ∞</text><g transform="matrix(1 -.625 0 1 134 66)" font-family="system-ui,sans-serif" text-anchor="middle"><text x="0" y="0" font-size="3.9" font-weight="700" fill="#7a5a5a">Valentin Labs</text><text x="0" y="6" font-size="3.1" fill="#9a8070">Lyon · France</text></g></svg></div><div class="eg-notice"><h4>Notice : information de l’utilisatrice</h4><h3>VALENTINOL® 500 mg</h3><p class="eg-nsous">câlins pelliculés · voie amoureuse</p><p class="eg-nlire">Veuillez lire attentivement cette notice avant de prendre ce médicament.</p><ol><li><b>Qu’est-ce que Valentinol ?</b> Un remède 100 % Valentin, indiqué en cas de manque de câlins, de pieds froids, de partiels ou d’envie soudaine de raclette.</li><li><b>Posologie :</b> un câlin matin et soir. Les jours difficiles, la dose peut être doublée. Aucun risque de surdosage.</li><li><b>Effets indésirables :</b> sourire niais, fous rires, envie de bisous. Très fréquents (plus d’une personne sur une).</li><li><b>Contre-indications :</b> aucune. Ne pas tenir hors de portée de Valentin.</li><li><b>Conservation :</b> à garder au chaud, tout contre toi.</li></ol><p class="eg-nfin">Médicament soumis à prescription amoureuse ♥</p></div>`,
        g
      );
      setTimeout(() => {
        try {
          sfx('paper');
        } catch (_) {}
      }, 500);
    } else if (id == 'danse') danseTap(g, c);
    else if (id == 'pigeon') pigeonTap(g, c);
    else if (id == 'valmiroir') {
      if (g.__b) return;
      g.__b = 1;
      const V = g.querySelector('.eg-vs'),
        B = g.querySelector('.eg-vbras');
      bruit('buee');
      tw(700, k => V.setAttribute('opacity', (0.9 * k).toFixed(2)));
      setTimeout(() => {
        tw(1500, k => B.setAttribute('transform', `rotate(${(14 * Math.sin(k * Math.PI * 6)).toFixed(1)} 366 386)`));
        envol(c, g, '❤️', 'coeur');
      }, 700);
      setTimeout(() => tw(800, k => V.setAttribute('opacity', (0.9 * (1 - k)).toFixed(2)), () => (g.__b = 0)), 3200);
    } else if (id == 'chat') {
      if (g.__b) return;
      g.__b = 1;
      const G = g.querySelector('.eg-gril'),
        Ch = g.querySelector('.eg-chat2');
      bruit('grince');
      tw(400, k => G.setAttribute('transform', `translate(404 0) scale(${(1 - 0.85 * k).toFixed(3)} 1) translate(-404 0)`));
      setTimeout(() => {
        bruit('miaou');
        tw(300, k => Ch.setAttribute('transform', `translate(424 360) scale(${k.toFixed(2)})`));
        etiq(c, g, 'Le témoin clé 🐈');
      }, 420);
      setTimeout(() => {
        tw(300, k => Ch.setAttribute('transform', `translate(424 360) scale(${(1 - k).toFixed(2)})`));
        setTimeout(() => tw(400, k => G.setAttribute('transform', `translate(404 0) scale(${(0.15 + 0.85 * k).toFixed(3)} 1) translate(-404 0)`), () => (g.__b = 0)), 300);
      }, 2800);
    } else if (id == 'fichage') {
      sfx('swish');
      eggPop(
        'eg-pop-fich',
        `<div class="eg-fich"><div class="eg-fphoto"><svg viewBox="0 0 120 130"><rect width="120" height="130" fill="#a8b0ba"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M0 ${12 + i * 18} h120" stroke="#c8d0da" stroke-width="1"/><text x="4" y="${10 + i * 18}" font-size="6" fill="#d8e0ea" font-family="Courier New">${190 - i * 10}</text>`).join('')}<path d="M24 130 q0 -34 36 -36 q36 2 36 36z" fill="#6a4a2a"/><path d="M48 94 l12 14 12 -14" fill="#f4f0e6"/><path d="M48 94 l12 14 -8 -16z M72 94 l-12 14 8 -16z" fill="#e8e0cc"/><rect x="52" y="78" width="16" height="16" fill="#e8b896"/><ellipse cx="60" cy="62" rx="20" ry="23" fill="#e8b896"/><path d="M38 64 q-6 -38 22 -38 q28 0 22 38 l4 26 q-6 -10 -8 -22 q-2 -14 -18 -16 q-16 2 -18 16 q-2 12 -8 22z" fill="#6a4020"/><circle cx="52" cy="60" r="2.4" fill="#2a1a10"/><circle cx="68" cy="60" r="2.4" fill="#2a1a10"/><path d="M47 54 h9 M64 54 h9" stroke="#4a2a10" stroke-width="2"/><path d="M48 72 q6 -5 12 -2 q6 -3 12 2 q-6 4 -12 1 q-6 3 -12 -1z" fill="#4a2a10"/><path d="M55 79 q5 2 10 0" stroke="#a86a5a" stroke-width="1.2" fill="none"/><rect x="30" y="104" width="60" height="18" fill="#1a1a1a"/><text x="60" y="112" text-anchor="middle" font-size="6.4" fill="#fff" font-family="Courier New" font-weight="700">POLICE · LYON</text><text x="60" y="119.5" text-anchor="middle" font-size="6.4" fill="#fff" font-family="Courier New" font-weight="700">1987 · N° 0042</text></svg></div><div class="eg-ffiche"><p><b>Nom :</b> PÉPIN</p><p><b>Âge :</b> 22 ans (et déjà une moustache)</p><p><b>Motif :</b> a mangé le dernier croissant de la brigade</p><p><b>Signe particulier :</b> coupe mulet réglementaire</p><p class="eg-fst">Statut : réhabilité, devenu lieutenant</p></div></div><p class="eg-main">Pépin, avant d’être lieutenant… 👀</p>`,
        g
      );
    }
    eggFound(id);
  }
  // pose les secrets du décor dans ses couches, et les rend touchables
  function eggs(bg, c, sc) {
    if (!EGGS[sc] || c.classList.contains('cn-arena')) return;
    const Ls = [...bg.querySelectorAll('.cn-l svg')];
    EGGS[sc].forEach(([i, s]) => Ls[i] && Ls[i].insertAdjacentHTML('beforeend', s));
    bg.querySelectorAll('.cn-egg').forEach(g =>
      g.addEventListener('click', e => {
        e.stopPropagation();
        try {
          eggTap(g.dataset.egg, g, c);
        } catch (er) {
          console.error(er);
        }
      })
    );
  }
  function build(c, sc) {
    const S0 = SC[sc] || SC.pole;
    let bg = c.querySelector('.cn-bg');
    if (bg) {
      bg.__pt && bg.__pt.stop();
      bg.remove();
    }
    bg = document.createElement('div');
    bg.className = 'cn-bg';
    bg.style.background = S0.bg;
    bg.innerHTML =
      S0.L.map(([d, s]) => `<div class="cn-l" style="--d:${d}">${s}</div>`).join('') +
      '<canvas class="cn-pt"></canvas><div class="cn-spot"></div><div class="cn-vg"></div>';
    c.insertBefore(bg, c.firstChild);
    try {
      eggs(bg, c, sc);
    } catch (_) {}
    requestAnimationFrame(() => {
      try {
        bg.__pt = parts(bg.querySelector('.cn-pt'), S0.pt || {});
      } catch (_) {}
    });
    c.dataset.cn = sc;
  }
  function stage(c, sc, opt) {
    opt = opt || {};
    c.classList.add('cine');
    build(c, sc);
    const top = document.createElement('div');
    top.className = 'cn-lb t';
    const bot = document.createElement('div');
    bot.className = 'cn-lb b';
    const nm = document.createElement('div');
    nm.className = 'cn-name';
    const nx = document.createElement('div');
    nx.className = 'cn-next';
    nx.textContent = '▼';
    c.appendChild(top);
    c.appendChild(bot);
    c.appendChild(nm);
    c.appendChild(nx);
    const fd = document.createElement('div');
    fd.className = 'cn-fade';
    c.appendChild(fd);
    setTimeout(() => fd.remove(), 900);
    c.__boss = opt.boss;
    c.__person = opt.person;
    new MutationObserver(() => {
      const m = c.className.match(/\bsc-(\w+)/);
      if (m && m[1] != c.dataset.cn) {
        sfx('swish');
        c.classList.remove('cn-xf');
        void c.offsetWidth;
        c.classList.add('cn-xf');
        build(c, m[1]);
      }
    }).observe(c, { attributes: true, attributeFilter: ['class'] });
    sfx('swish');
  }
  function line(c, w, t) {
    const nm = c.querySelector('.cn-name');
    if (!nm) return;
    const CV = c.querySelector('.vb-cv');
    let n =
      w == 'n'
        ? ''
        : w == 'b'
          ? c.__person
            ? (SUSP.find(z => z.id == c.__person) || {}).n || ''
            : (BOSS[c.__boss] || [''])[0]
          : w == 'v'
            ? CV && CV.classList.contains('st-shadow')
              ? 'La silhouette'
              : 'Valentin'
            : (w == 'e' && c.classList.contains('sick') ? 'Gérald 🤧' : NAMES[w]) || '';
    nm.textContent = n;
    nm.className = 'cn-name ' + (n ? 'on ' : '') + 'w' + w;
    c.dataset.w = w;
    const el = { c: '.vb-cc', v: '.vb-cv', e: '.st-elf', b: '.st-boss' }[w];
    const E = el && c.querySelector(el);
    if (E && E.isConnected) {
      const a = E.getBoundingClientRect(),
        b = c.getBoundingClientRect();
      if (b.width) {
        const cx = (a.left + a.width / 2 - b.left) / b.width;
        c.style.setProperty('--sx', (cx * 100).toFixed(0) + '%');
        c.style.setProperty('--sy', (((a.top + a.height / 2 - b.top) / b.height) * 100).toFixed(0) + '%');
      }
    }
    c.classList.toggle('cn-focus', !!E);
    if (E) emote(c, E, t);
    if (/CRAC/.test(t)) sfx('crack');
    if (/PLOUF/.test(t)) sfx('splash');
    if (/ATCHOUM/.test(t)) sfx('sneeze');
    if (/CLIC|clic/.test(t)) sfx('click');
    if (/calé|cale deux/.test(t)) sfx('engine');
    if (/broyeur/.test(t) && /passé|passe/.test(t)) sfx('paper');
  }
  function fx(c, f) {
    if (!f) return;
    if (Array.isArray(f)) return f.forEach(g => fx(c, g));
    if (typeof f != 'string') return;
    const old = () =>
      c.querySelectorAll('.st-clue,.st-glow').forEach(e => {
        e.classList.add('cn-gone');
        setTimeout(() => e.remove(), 400);
      });
    if (f == 'shadow') {
      sfx('drone');
      sfx('whoosh', 0.2);
    } else if (f == 'peek' || f == 'vout') sfx('whoosh');
    else if (f == 'shake') sfx('thud');
    else if (f == 'clue') {
      old();
      sfx('ding');
      c.classList.remove('cn-flash');
      void c.offsetWidth;
      c.classList.add('cn-flash');
    } else if (f == 'glow') {
      old();
      sfx('magic');
    } else if (f == 'crumbs') [0, 0.15, 0.3, 0.45].forEach(d => sfx('pop', d));
    else if (f == 'unshadow') {
      sfx('magic');
      sfx('thud', 0.1);
    } else if (f.startsWith('pop:')) {
      old();
      sfx('pop');
    } else if (f.startsWith('sus:') || f.startsWith('out:')) {
      old();
      sfx('stamp', 0.25);
    } else if (f.startsWith('run:')) {
      /🚗|🚋|✈️|🛒/.test(f) ? sfx('engine') : (sfx('steps'), sfx('whoosh', 0.3));
    } else if (f == 'cin' || f == 'ein' || f == 'bin' || f == 'vin') sfx('swish');
  }
  const elf = () => `<i class="cn-char cn-elf">${ELF}</i>`;
  const boss = e => (BOSS[e] ? `<i class="cn-char cn-boss">${BOSS[e][1]}</i>` : e);
  return { stage, line, fx, blip, sfx, elf, boss, SHADOW, build, parts, SC, BOSS, EGGN };
})();
/* ================= 🎁 Ouverture de case, arène, confettis ================= */
function openAnim(d, cb) {
  const done = () => {
    if (!o.isConnected) return;
    clearTimeout(T);
    o.classList.add('out');
    setTimeout(() => o.remove(), 350);
    cb && cb();
  };
  let T = 0;
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
    cb && cb();
    return;
  }
  const o = document.createElement('div');
  o.id = 'cnOpen';
  const piece = (() => {
    try {
      return pcs(S.map[d - 1]);
    } catch (_) {
      return '';
    }
  })();
  o.innerHTML = `<div class="op-rays"></div><div class="op-box"><div class="op-in"><div class="pc op-pc" style="${piece}"></div></div><div class="op-door l"></div><div class="op-door r"></div><div class="op-rib v"></div><div class="op-rib h"></div><div class="op-num">${d}</div><div class="op-bow">🎀</div></div><div class="op-sp"></div><p class="op-t">Case ${d}</p>`;
  document.body.appendChild(o);
  o.onclick = done;
  try {
    CINE.sfx('door');
  } catch (_) {}
  setTimeout(() => {
    o.classList.add('open');
    try {
      CINE.sfx('magic');
      CINE.sfx('pop', 0.05);
    } catch (_) {}
    const sp = o.querySelector('.op-sp');
    for (let i = 0; i < 22; i++) {
      const e = document.createElement('i');
      const a = Math.random() * 6.28,
        r = 90 + Math.random() * 120;
      e.style.setProperty('--x', Math.cos(a) * r + 'px');
      e.style.setProperty('--y', Math.sin(a) * r + 'px');
      e.style.animationDelay = Math.random() * 0.2 + 's';
      e.textContent = ['✨', '⭐', '❄️', '✦'][i % 4];
      sp.appendChild(e);
    }
  }, 850);
  T = setTimeout(done, 2300);
}
function cnArena(o) {
  try {
    const ar = o.querySelector('.vb-ar');
    if (!ar) return;
    const w = document.createElement('div');
    w.className = 'cn-arena';
    ar.insertBefore(w, ar.firstChild);
    const M = { 1: 'salon', 2: 'disco', 3: 'pizza', 4: 'pizza', 5: 'pizza' },
      up = () => {
        const sc = M[o.dataset.part || '1'] || 'salon';
        if (w.dataset.cn != sc) CINE.build(w, sc);
      };
    up();
    new MutationObserver(up).observe(o, { attributes: true, attributeFilter: ['data-part'] });
    const hide = () => {
      w.style.display = o.querySelector(':scope > .vb-cut') ? 'none' : '';
    };
    hide();
    new MutationObserver(hide).observe(o, { childList: true });
  } catch (_) {}
}
const SHADE = CINE.SHADOW;
function story(id, cb, tst) {
  const D = STORY[id];
  if (!D) {
    cb && cb();
    return;
  }
  S.story = S.story || {};
  if (!tst && !S.story[id]) {
    S.story[id] = Date.now();
    save();
    try {
      slog('📖', 'Histoire : ' + D.t);
    } catch (_) {}
  }
  const o = document.createElement('div');
  o.id = 'storyo';
  const c = document.createElement('div');
  c.className = 'vb-cut sc-' + D.sc + (window.__sickOn ? ' sick' : '');
  o.appendChild(c);
  c.innerHTML = `<div class="vb-cdeco"></div><div class="vb-cfx"></div><img class="vb-cc off-l" src="${VIMG.c}" alt=""><img class="vb-cv off-r" src="${VIMG.v}" alt="">${D.p ? `<span class="st-boss st-pers off-r"><img src="${susSrc(SUSP.find(z => z.id == D.p))}" alt=""></span>` : D.b ? `<span class="st-boss off-r">${CINE.boss(D.b)}</span>` : ''}<span class="st-elf off-b">${CINE.elf()}</span><div class="vb-cfx2"></div><div class="st-title">📖 ${esc(D.t)}</div><div class="vb-nar"></div><div class="vb-bub"></div><button class="vb-skip">Passer ⏭</button><div class="vb-tap">👆</div>`;
  document.body.appendChild(o);
  try {
    CINE.stage(c, D.sc, { boss: D.b, person: D.p });
  } catch (_) {}
  const $$ = q => c.querySelector(q),
    N = $$('.vb-nar'),
    BU = $$('.vb-bub'),
    CC = $$('.vb-cc'),
    CV = $$('.vb-cv'),
    EL = $$('.st-elf'),
    BS = $$('.st-boss'),
    FX = $$('.vb-cfx2');
  let i = -1,
    iv = 0,
    typing = false,
    full = '';
  try {
    window.__vidOn = 1;
    MUS.stop();
  } catch (_) {}
  try {
    YTM.duck(1 / 40);
  } catch (_) {}
  let fin = 0;
  const done = () => {
    if (fin) return;
    fin = 1;
    clearInterval(iv);
    c.classList.add('out');
    try {
      CINE.sfx('swish');
    } catch (_) {}
    setTimeout(() => {
      o.remove();
      window.__vidOn = 0;
      try {
        YTM.duck(1);
      } catch (_) {}
      try {
        bgm();
      } catch (_) {}
      cb && cb();
    }, 400);
  };
  $$('.vb-skip').onclick = e => {
    e.stopPropagation();
    done();
  };
  const word = (t, x, y) => {
    const w = document.createElement('span');
    w.className = 'vb-cword';
    w.textContent = t;
    w.style.left = x;
    w.style.top = y;
    FX.appendChild(w);
    setTimeout(() => w.remove(), 1200);
  };
  const doFx = f => {
    if (!f) return;
    if (Array.isArray(f)) return f.forEach(doFx);
    try {
      CINE.fx(c, f);
    } catch (_) {}
    const R2 = x => {
      c.classList.remove(x);
      void c.offsetWidth;
      c.classList.add(x);
    };
    if (f == 'cin') CC.classList.remove('off-l');
    if (f == 'vin') {
      CV.classList.remove('off-r', 'st-shadow');
      CV.src = VIMG.v;
    }
    if (f == 'ein') EL.classList.remove('off-b');
    if (f == 'bin' && BS) {
      BS.classList.remove('off-r');
      CV.classList.add('off-r');
    }
    if (f == 'shadow') {
      CV.src = SHADE;
      CV.classList.add('st-shadow');
      CV.classList.add('off-r');
    }
    if (f == 'peek') CV.classList.remove('off-r');
    if (f == 'vout') CV.classList.add('off-r');
    if (f == 'unshadow') {
      CV.src = VIMG.v;
      CV.classList.remove('st-shadow');
      R2('flash');
    }
    if (f == 'glow') {
      const g = document.createElement('span');
      g.className = 'st-glow';
      g.textContent = '✨';
      FX.appendChild(g);
    }
    if (f == 'clue') {
      const g = document.createElement('span');
      g.className = 'st-clue';
      g.textContent = '🔍';
      FX.appendChild(g);
    }
    if (f == 'crumbs') {
      for (let q = 0; q < 7; q++) {
        const m = document.createElement('span');
        m.className = 'st-crumb';
        m.textContent = '👣';
        m.style.left = 15 + q * 11 + '%';
        m.style.animationDelay = q * 0.15 + 's';
        FX.appendChild(m);
      }
    }
    if (f == 'whistle') {
      word('🎵', '74%', '36%');
      setTimeout(() => word('🎶', '80%', '30%'), 400);
    }
    if (typeof f == 'string' && f.startsWith('run:')) {
      const r = document.createElement('span');
      r.className = 'st-run';
      r.textContent = f.slice(4);
      FX.appendChild(r);
      setTimeout(() => r.remove(), 2200);
    }
    if (typeof f == 'string' && (f.startsWith('out:') || f.startsWith('sus:'))) {
      const x = SUSP.find(z => z.id == f.slice(4));
      if (x) {
        FX.querySelectorAll('.st-sus').forEach(e => e.remove());
        const g = document.createElement('div');
        g.className = 'st-sus' + (f[0] == 'o' ? ' out' : '');
        g.innerHTML = susPic(x) + '<b>' + esc(x.n) + '</b>' + (f[0] == 'o' ? '<span>INNOCENT·E</span>' : '');
        FX.appendChild(g);
        try {
          bkT(f[0] == 'o' ? 300 : 500, 0.25, 'square', 0.05, f[0] == 'o' ? 120 : 700);
        } catch (_) {}
        setTimeout(() => g.classList.add('gone'), 2600);
      }
    }
    if (f == 'lineup') {
      const g = document.createElement('div');
      g.className = 'st-line';
      g.innerHTML =
        SUSP.filter(x => x.id != 'valentin')
          .map((x, q) => `<span style="animation-delay:${q * 0.12}s">${susPic(x)}</span>`)
          .join('') + `<span class="vv" style="animation-delay:1.1s"><img src="${VIMG.v}"></span>`;
      FX.appendChild(g);
      setTimeout(() => g.classList.add('gone'), 4200);
    }
    if (typeof f == 'string' && f.startsWith('pop:')) {
      const g = document.createElement('span');
      g.className = 'st-clue';
      g.textContent = f.slice(4);
      FX.appendChild(g);
    }
    if (f == 'shake') R2('shk');
    try {
      bkT(f == 'glow' ? 880 : f == 'shadow' ? 110 : f == 'unshadow' ? 660 : 300, 0.15, 'triangle', 0.04, f == 'unshadow' ? 990 : 300);
    } catch (_) {}
  };
  const show = () => {
    i++;
    if (i >= D.l.length) return done();
    if (D.l[i][0] == 'x') {
      try {
        funPub(() => show(), 1);
      } catch (_) {
        show();
      }
      return;
    }
    const [w, t, op] = D.l[i];
    full = t;
    try {
      if (window.__sickOn && w == 'e' && i % 2 == 0) full = FLUB[(i / 2) % FLUB.length](t);
    } catch (_) {}
    if (op) doFx(op.fx);
    if (w == 'c') CC.classList.remove('off-l');
    if (w == 'e') EL.classList.remove('off-b');
    if (w == 'b' && BS) BS.classList.remove('off-r');
    [
      [CC, 'c'],
      [CV, 'v'],
      [EL, 'e'],
      [BS, 'b']
    ].forEach(([e, k]) => {
      if (!e) return;
      e.classList.toggle('talk', w == k);
      e.classList.toggle('dim', w != 'n' && w != k);
    });
    try {
      CINE.line(c, w, full);
    } catch (_) {}
    const tgt = w == 'n' ? N : BU;
    N.classList.toggle('on', w == 'n');
    BU.className = 'vb-bub' + (w != 'n' ? ' on ' + (w == 'b' ? 'v' : w) : '');
    tgt.textContent = '';
    typing = true;
    let j = 0;
    clearInterval(iv);

    iv = setInterval(() => {
      j++;
      tgt.textContent = full.slice(0, j);
      try {
        CINE.blip(w, j, full[j - 1], c);
      } catch (_) {}
      if (j >= full.length) {
        clearInterval(iv);
        typing = false;
      }
    }, 22);
  };
  c.onclick = () => {
    if (typing) {
      clearInterval(iv);
      typing = false;
      (D.l[i][0] == 'n' ? N : BU).textContent = full;
      return;
    }
    show();
  };
  setTimeout(show, 600);
}
setInterval(() => {
  try {
    if (typeof view != 'undefined' && (view == 'cal' || view == 'me')) storyCheck();
  } catch (_) {}
}, 2500);
function storyAll() {
  const L = STORD.filter(k => k != 'epi');
  let i = 0;
  const nx = () => {
    if (i < L.length) {
      const k = L[i++];
      return story(k, nx, 1);
    }
    window.__afterCredits = () => story('epi', () => toast('📖 Fin de l’histoire (mode test)'), 1);
    vBoss(1, 1, 1);
  };
  nx();
}
function storyBusy() {
  return !!(
    instPend() ||
    document.querySelector('.fun-ov') ||
    document.getElementById('smo') ||
    document.getElementById('facch') ||
    document.getElementById('cgsh') ||
    document.getElementById('storyo') ||
    document.getElementById('boot') ||
    document.getElementById('vbo') ||
    (document.getElementById('gwin') && document.getElementById('gwin').offsetParent) ||
    ($('#pop') && $('#pop').innerHTML.trim()) ||
    document.getElementById('alnew') ||
    document.getElementById('vco') ||
    document.body.classList.contains('playing')
  );
}
const puzOk = () => Object.values(S.puzWon || {}).some(Boolean) || !!(S.done && (S.opened || []).length >= 24);
