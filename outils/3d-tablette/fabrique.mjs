// Fabrique la tablette 3D (iPad + Apple Pencil) par programme, avec la vraie fiche de cours sur l'écran.
// node tablette.mjs <ecran.jpg> <sortie.glb>
import { Document, NodeIO } from '@gltf-transform/core';
import fs from 'fs';
const [, , img, out] = process.argv;
const mm = 0.001;
const W = 247.6 * mm, H = 178.5 * mm, T = 6.1 * mm, R = 18 * mm; // corps (iPad Air 11 pouces)
const SW = 232 * mm, SH = 162.2 * mm, SR = 11 * mm; // écran (proportions de la photo : 1430 x 1000)
const d = new Document();
const buf = d.createBuffer();
const sc = d.createScene('tablette');
const rr = (w, h, r, n = 10) => {
  // contour d'un rectangle arrondi, sens trigo, à partir du coin haut-droit
  const P = [],
    C = [
      [w / 2 - r, h / 2 - r, 0],
      [-w / 2 + r, h / 2 - r, 90],
      [-w / 2 + r, -h / 2 + r, 180],
      [w / 2 - r, -h / 2 + r, 270]
    ];
  for (const [cx, cy, a0] of C)
    for (let i = 0; i <= n; i++) {
      const a = ((a0 + (90 * i) / n) * Math.PI) / 180;
      P.push([cx + r * Math.cos(a), cy + r * Math.sin(a), Math.cos(a), Math.sin(a)]);
    }
  return P;
};
const prim = (G, mat) => {
  const p = d.createPrimitive().setMaterial(mat);
  const acc = (arr, type) => d.createAccessor().setType(type).setArray(arr).setBuffer(buf);
  p.setAttribute('POSITION', acc(new Float32Array(G.pos), 'VEC3'));
  p.setAttribute('NORMAL', acc(new Float32Array(G.nor), 'VEC3'));
  if (G.uv) p.setAttribute('TEXCOORD_0', acc(new Float32Array(G.uv), 'VEC2'));
  p.setIndices(acc(new Uint32Array(G.idx), 'SCALAR'));
  return p;
};
const G0 = () => ({ pos: [], nor: [], uv: [], idx: [] });
// face plate (éventail depuis le centre) d'un contour, à la hauteur z, tournée vers nz
const cap = (G, P, z, nz, uvf) => {
  const b = G.pos.length / 3;
  G.pos.push(0, 0, z);
  G.nor.push(0, 0, nz);
  G.uv.push(...(uvf ? uvf(0, 0) : [0, 0]));
  for (const p of P) {
    G.pos.push(p[0], p[1], z);
    G.nor.push(0, 0, nz);
    G.uv.push(...(uvf ? uvf(p[0], p[1]) : [0, 0]));
  }
  for (let i = 0; i < P.length; i++) {
    const a = b + 1 + i,
      c = b + 1 + ((i + 1) % P.length);
    nz > 0 ? G.idx.push(b, a, c) : G.idx.push(b, c, a);
  }
};
// bord : anneaux (décalage vers l'intérieur, z, inclinaison de la normale)
const bord = (G, w, h, r, rings) => {
  const n = rr(w, h, r).length,
    b = G.pos.length / 3;
  for (const [ins, z, nz] of rings) {
    const P = rr(w - 2 * ins, h - 2 * ins, r - ins);
    for (const p of P) {
      const l = Math.hypot(p[2], p[3], nz);
      G.pos.push(p[0], p[1], z);
      G.nor.push(p[2] / l, p[3] / l, nz / l);
      G.uv.push(0, 0);
    }
  }
  for (let k = 0; k < rings.length - 1; k++)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n,
        a = b + k * n + i,
        bb = b + k * n + j,
        c = b + (k + 1) * n + i,
        e = b + (k + 1) * n + j;
      G.idx.push(a, bb, e, a, e, c);
    }
};
const mat = (nom, col, met, rou) => d.createMaterial(nom).setBaseColorFactor(col).setMetallicFactor(met).setRoughnessFactor(rou);
const alu = mat('aluminium', [0.86, 0.86, 0.88, 1], 1, 0.38),
  verre = mat('verre', [0.02, 0.02, 0.025, 1], 0, 0.08),
  blanc = mat('pencil', [0.96, 0.96, 0.95, 1], 0, 0.45),
  gris = mat('pointe', [0.55, 0.55, 0.56, 1], 0, 0.5),
  noir = mat('objectif', [0.03, 0.03, 0.04, 1], 0.2, 0.15);
const tex = d.createTexture('fiche').setImage(fs.readFileSync(img)).setMimeType('image/jpeg');
const ecr = d
  .createMaterial('ecran')
  .setBaseColorTexture(tex)
  .setBaseColorFactor([0.55, 0.55, 0.55, 1])
  .setEmissiveTexture(tex)
  .setEmissiveFactor([0.6, 0.6, 0.6])
  .setMetallicFactor(0)
  .setRoughnessFactor(0.12);
// corps : bord arrondi en aluminium, dos alu, face avant en verre noir
const gA = G0();
bord(gA, W, H, R, [
  [1.2 * mm, -T / 2, -1.2],
  [0.35 * mm, -T / 2 + 0.25 * mm, -0.5],
  [0, -T / 2 + 1.2 * mm, -0.05],
  [0, T / 2 - 1.0 * mm, 0.05],
  [0.3 * mm, T / 2 - 0.2 * mm, 0.6],
  [0.6 * mm, T / 2, 1.2]
]);
cap(gA, rr(W - 2.4 * mm, H - 2.4 * mm, R - 1.2 * mm), -T / 2, -1);
const gV = G0();
cap(gV, rr(W - 1.2 * mm, H - 1.2 * mm, R - 0.6 * mm), T / 2 + 0.01 * mm, 1);
// écran : la fiche de cours (coins arrondis), à peine au-dessus du verre
const gE = G0();
cap(gE, rr(SW, SH, SR, 8), T / 2 + 0.05 * mm, 1, (x, y) => [x / SW + 0.5, 0.5 - y / SH]);
// bloc photo au dos (coin haut-gauche vu de dos) avec son objectif
const gC = G0(),
  cxp = W / 2 - 14 * mm,
  cyp = H / 2 - 14 * mm;
const lens = rr(9 * mm, 9 * mm, 4.5 * mm, 6).map(p => [p[0] + cxp, p[1] + cyp, p[2], p[3]]);
const bC = gC.pos.length / 3;
cap(gC, lens, -T / 2 - 0.8 * mm, -1);
// recentrer l'éventail du cap (cap() met son centre en 0,0) : on corrige le premier sommet
gC.pos[bC * 3] = cxp;
gC.pos[bC * 3 + 1] = cyp;
const corps = d.createMesh('tablette').addPrimitive(prim(gA, alu)).addPrimitive(prim(gV, verre)).addPrimitive(prim(gE, ecr)).addPrimitive(prim(gC, noir));
sc.addChild(d.createNode('tablette').setMesh(corps));
// Apple Pencil : collé (aimanté) le long du bord du haut
const PR = 4.45 * mm,
  PL = 150 * mm,
  PC = 16 * mm,
  N = 32;
const gP = G0(),
  gT = G0();
const tube = (G, x0, x1, r0, r1, nx) => {
  const b = G.pos.length / 3;
  for (const [x, r] of [
    [x0, r0],
    [x1, r1]
  ])
    for (let i = 0; i <= N; i++) {
      const a = (2 * Math.PI * i) / N,
        cy = Math.cos(a),
        cz = Math.sin(a),
        l = Math.hypot(1, nx);
      G.pos.push(x, cy * r, cz * r);
      G.nor.push(nx / l, cy / l, cz / l);
      G.uv.push(0, 0);
    }
  for (let i = 0; i < N; i++) {
    const a = b + i,
      c = b + N + 1 + i;
    G.idx.push(a, c, a + 1, a + 1, c, c + 1);
  }
};
const disque = (G, x, r, nx) => {
  const b = G.pos.length / 3;
  G.pos.push(x, 0, 0);
  G.nor.push(nx, 0, 0);
  G.uv.push(0, 0);
  for (let i = 0; i <= N; i++) {
    const a = (2 * Math.PI * i) / N;
    G.pos.push(x, Math.cos(a) * r, Math.sin(a) * r);
    G.nor.push(nx, 0, 0);
    G.uv.push(0, 0);
  }
  for (let i = 0; i < N; i++) nx > 0 ? G.idx.push(b, b + 1 + i, b + 2 + i) : G.idx.push(b, b + 2 + i, b + 1 + i);
};
const x0 = -(PL + PC) / 2;
disque(gP, x0, PR * 0.96, -1);
tube(gP, x0, x0 + 1 * mm, PR * 0.96, PR, -0.3);
tube(gP, x0 + 1 * mm, x0 + PL, PR, PR, 0);
tube(gP, x0 + PL, x0 + PL + PC * 0.85, PR, 1.6 * mm, (PR - 1.6 * mm) / (PC * 0.85));
tube(gT, x0 + PL + PC * 0.85, x0 + PL + PC, 1.6 * mm, 0.5 * mm, 0.6);
disque(gT, x0 + PL + PC, 0.5 * mm, 1);
const crayon = d.createMesh('pencil').addPrimitive(prim(gP, blanc)).addPrimitive(prim(gT, gris));
sc.addChild(
  d
    .createNode('pencil')
    .setMesh(crayon)
    .setTranslation([0, H / 2 + PR + 0.2 * mm, 0])
);
await new NodeIO().write(out, d);
console.log('ok', out, fs.statSync(out).size);
