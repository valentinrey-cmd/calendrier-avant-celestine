// Ajoute la trace de colle de Noémie sur le cœur 3D (2026/3d/coeur-recolle.glb).
// Ce n'est pas un objet posé dessus : on recopie les triangles du modèle autour du pied de la griffe arrière droite
// (la griffe et le bord de la pierre), on les décolle à peine de la surface, et on les recouvre d'un vernis miel
// translucide et brillant, au bord irrégulier, comme une colle qui a coulé puis séché.
// Relançable : l'ancienne colle (matériau « colle ») est retirée avant d'en remettre.
// Usage : node colle.mjs  (@gltf-transform/core et /extensions installés à côté, hors dépôt)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, KHRMaterialsClearcoat } from '@gltf-transform/extensions';
import { fileURLToPath } from 'url';
import path from 'path';

const f = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../2026/3d/coeur-recolle.glb');
// réglages (en mètres du modèle) : centre de la colle, rayon, épaisseur du décollement ; couleur et opacité du vernis
const CENTRE = [0.113, 0.06, -0.127],
  RAYON = 0.04,
  DECOLLE = 0.0009,
  TEINTE = [1, 0.9, 0.62, 0.7];

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(f);
const root = doc.getRoot(),
  buf = root.listBuffers()[0];
// retire l'ancienne colle (ancienne version : un nœud « colle » à part ; nouvelle : une primitive au matériau « colle »)
for (const n of root.listNodes()) if (n.getName() == 'colle') {
  const m = n.getMesh();
  n.dispose();
  if (m) m.dispose();
}
for (const m of root.listMeshes())
  for (const p of m.listPrimitives())
    if (p.getMaterial() && p.getMaterial().getName() == 'colle') {
      p.listAttributes().forEach(a => a.dispose());
      if (p.getIndices()) p.getIndices().dispose();
      p.dispose();
    }
for (const m of root.listMaterials()) if (m.getName() == 'colle') m.dispose();

const node = root.listNodes().find(n => n.getMesh()),
  prim = node.getMesh().listPrimitives()[0],
  [tx, ty, tz] = node.getTranslation(),
  sc = node.getScale()[0],
  P = prim.getAttribute('POSITION'),
  Nn = prim.getAttribute('NORMAL'),
  I = prim.getIndices();
// centre et rayon dans le repère du maillage
const c = [(CENTRE[0] - tx) / sc, (CENTRE[1] - ty) / sc, (CENTRE[2] - tz) / sc],
  R = RAYON / sc,
  eps = DECOLLE / sc;
// bord irrégulier : le rayon varie un peu selon la direction
const bruit = (x, z) => 1 + 0.22 * Math.sin(Math.atan2(z, x) * 3 + 0.7) + 0.12 * Math.sin(Math.atan2(z, x) * 7 + 2.1);
const v = [],
  n = [],
  pos = [],
  nor = [],
  idx = [],
  map = new Map();
const pris = i => {
  P.getElement(i, v);
  const dx = v[0] - c[0],
    dy = v[1] - c[1],
    dz = v[2] - c[2],
    d = Math.hypot(dx, dy, dz) / (R * bruit(dx, dz));
  return d;
};
const ajoute = i => {
  if (map.has(i)) return map.get(i);
  P.getElement(i, v);
  Nn.getElement(i, n);
  const l = Math.hypot(n[0], n[1], n[2]) || 1,
    k = pos.length / 3;
  pos.push(v[0] + (n[0] / l) * eps, v[1] + (n[1] / l) * eps, v[2] + (n[2] / l) * eps);
  nor.push(n[0] / l, n[1] / l, n[2] / l);
  map.set(i, k);
  return k;
};
for (let t = 0; t < I.getCount(); t += 3) {
  const a = I.getScalar(t),
    b = I.getScalar(t + 1),
    e = I.getScalar(t + 2);
  if (Math.min(pris(a), pris(b), pris(e)) < 1) idx.push(ajoute(a), ajoute(b), ajoute(e));
}

const cc = doc.createExtension(KHRMaterialsClearcoat);
const mat = doc
  .createMaterial('colle')
  .setBaseColorFactor(TEINTE)
  .setAlphaMode('BLEND')
  .setMetallicFactor(0)
  .setRoughnessFactor(0.04)
  .setExtension('KHR_materials_clearcoat', cc.createClearcoat().setClearcoatFactor(1).setClearcoatRoughnessFactor(0.02));
const film = doc
  .createPrimitive()
  .setMaterial(mat)
  .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(new Float32Array(pos)).setBuffer(buf))
  .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(new Float32Array(nor)).setBuffer(buf))
  .setIndices(doc.createAccessor().setType('SCALAR').setArray(new Uint32Array(idx)).setBuffer(buf));
node.getMesh().addPrimitive(film);
await io.write(f, doc);
console.log('colle :', idx.length / 3, 'triangles, écrit', f);
