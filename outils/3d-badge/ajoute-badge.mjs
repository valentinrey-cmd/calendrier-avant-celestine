// Épingle le badge (couleur.png, fait par badge.py) sur la blouse 3D, côté gauche de la poitrine (à droite quand on la
// regarde de face) : on cherche la surface de la blouse à cet endroit (le point le plus en avant près de la visée), on
// pose une plaquette mince, à plat contre le tissu.
// node ajoute-badge.mjs ../../../outils3d/out/blouse.glb ../../2026/3d/blouse.glb
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { textureCompress } from '@gltf-transform/functions';
import sharp from 'sharp';
import fs from 'fs';
const [, , inp, out] = process.argv;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const d = await io.read(inp);
// tous les sommets (dans le repère du monde)
const P = [];
for (const n of d.getRoot().listNodes()) {
  const m = n.getMesh();
  if (!m) continue;
  const W = n.getWorldMatrix();
  for (const pr of m.listPrimitives()) {
    const a = pr.getAttribute('POSITION'), e = [0, 0, 0];
    for (let i = 0; i < a.getCount(); i++) {
      a.getElement(i, e);
      P.push([W[0] * e[0] + W[4] * e[1] + W[8] * e[2] + W[12], W[1] * e[0] + W[5] * e[1] + W[9] * e[2] + W[13], W[2] * e[0] + W[6] * e[1] + W[10] * e[2] + W[14]]);
    }
  }
}
const mn = [0, 1, 2].map(k => Math.min(...P.map(p => p[k]))), mx = [0, 1, 2].map(k => Math.max(...P.map(p => p[k])));
const L = mx[0] - mn[0], Hh = mx[1] - mn[1], cxm = (mn[0] + mx[0]) / 2;
// la visée : à droite du milieu (côté cœur de celle qui la porte), à hauteur de poitrine
const vx = cxm + 0.2 * L, vy = mn[1] + 0.71 * Hh;
// la surface de devant près de la visée : la forme du tissu à cet endroit (plan des moindres carrés sur les points avant)
const pres = P.filter(p => Math.hypot(p[0] - vx, p[1] - vy) < 0.05 * Hh);
const zmax = Math.max(...pres.map(p => p[2]));
const av = pres.filter(p => p[2] > zmax - 0.03 * Hh);
const moy = k => av.reduce((s, p) => s + p[k], 0) / av.length;
const c = [vx, vy, moy(2)];
// pente du tissu (z selon x et y) → la normale
let sxx = 0, sxy = 0, syy = 0, sxz = 0, syz = 0;
for (const p of av) {
  const x = p[0] - moy(0), y = p[1] - moy(1), z = p[2] - moy(2);
  sxx += x * x; sxy += x * y; syy += y * y; sxz += x * z; syz += y * z;
}
const det = sxx * syy - sxy * sxy, gx = (sxz * syy - syz * sxy) / det, gy = (syz * sxx - sxz * sxy) / det;
let n = [-gx, -gy, 1];
const ln = Math.hypot(...n);
n = n.map(v => v / ln);
c[2] = moy(2) + gx * (vx - moy(0)) + gy * (vy - moy(1));
// repère du badge : u (vers la droite), v (vers le haut), n (vers l'avant)
const crois = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = a => { const l = Math.hypot(...a); return a.map(x => x / l); };
const u = nrm(crois([0, 1, 0], n)), v = nrm(crois(n, u));
// sa taille : un vrai badge fait 7,5 × 2,5 cm sur une blouse de 75 cm ; un peu plus grand, pour qu'on le lise
const bw = 0.135 * Hh, bh = bw * 340 / 1024, T = 0.006 * Hh, ec = 0.0035 * Hh, R = 0.12 * bh;
const pos = [], nor = [], uv = [], idx = [];
const add = (p, nn, t) => (pos.push(...p), nor.push(...nn), uv.push(...t), pos.length / 3 - 1);
const pt = (x, y, z) => [0, 1, 2].map(k => c[k] + u[k] * x + v[k] * y + n[k] * (z + ec));
const contour = [];
for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]]) {
  const ox = sx * (bw / 2 - R), oy = sy * (bh / 2 - R);
  for (let i = 0; i <= 8; i++) { const t = ((a0 + (90 * i) / 8) * Math.PI) / 180; contour.push([ox + R * Math.cos(t), oy + R * Math.sin(t)]); }
}
const N = contour.length;
for (const [z, s, flip] of [[T / 2, 1, false], [-T / 2, -1, true]]) {
  const nn = n.map(k => k * s), c0 = add(pt(0, 0, z), nn, [0.5, 0.5]);
  const ring = contour.map(([x, y]) => add(pt(x, y, z), nn, [x / bw + 0.5, 0.5 - y / bh]));
  for (let i = 0; i < N; i++) { const t = [c0, ring[i], ring[(i + 1) % N]]; idx.push(...(flip ? t.reverse() : t)); }
}
for (let i = 0; i < N; i++) {
  const [x0, y0] = contour[i], [x1, y1] = contour[(i + 1) % N], nx = y1 - y0, ny = -(x1 - x0), l = Math.hypot(nx, ny);
  const nn = [0, 1, 2].map(k => (u[k] * nx + v[k] * ny) / l), b = [0.004, 0.5];
  const a_ = add(pt(x0, y0, T / 2), nn, b), b_ = add(pt(x1, y1, T / 2), nn, b), c_ = add(pt(x1, y1, -T / 2), nn, b), d_ = add(pt(x0, y0, -T / 2), nn, b);
  idx.push(a_, d_, b_, b_, d_, c_);
}
const buf = d.getRoot().listBuffers()[0];
const mat = d.createMaterial('badge').setBaseColorFactor([1, 1, 1, 1]).setMetallicFactor(0).setRoughnessFactor(0.35)
  .setBaseColorTexture(d.createTexture('badge-couleur').setImage(fs.readFileSync('couleur.png')).setMimeType('image/png'));
const prim = d.createPrimitive().setMaterial(mat)
  .setAttribute('POSITION', d.createAccessor().setType('VEC3').setArray(new Float32Array(pos)).setBuffer(buf))
  .setAttribute('NORMAL', d.createAccessor().setType('VEC3').setArray(new Float32Array(nor)).setBuffer(buf))
  .setAttribute('TEXCOORD_0', d.createAccessor().setType('VEC2').setArray(new Float32Array(uv)).setBuffer(buf))
  .setIndices(d.createAccessor().setType('SCALAR').setArray(new Uint16Array(idx)).setBuffer(buf));
d.getRoot().listScenes()[0].addChild(d.createNode('badge').setMesh(d.createMesh('badge').addPrimitive(prim)));
await d.transform(textureCompress({ encoder: sharp, targetFormat: 'webp', slots: /badge/, quality: 92 }));
await io.write(out, d);
console.log('écrit', out, fs.statSync(out).size, 'badge au centre', c.map(x => +x.toFixed(4)), 'normale', n.map(x => +x.toFixed(3)));
